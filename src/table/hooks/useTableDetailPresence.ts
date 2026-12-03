import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject, type TransitionEvent } from 'react';

import { getTransitionDurationMs } from '../utils';

/** `closed`: not shown. `enter`: shown, still collapsed (one frame). `opening` / `closing`: transition runs. */
export type TTableDetailPhase = 'closed' | 'enter' | 'opening' | 'open' | 'closing';

/** Time to wait for `transitionend` before the row is settled anyway, on top of the duration. */
const SETTLE_GRACE_MS = 100;
const UNKNOWN_DURATION_MS = 200;

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

const readDurationMs = (node: HTMLElement | null) =>
    node ? getTransitionDurationMs(getComputedStyle(node).transitionDuration) : undefined;

/** True when no transition would run, so no `transitionend` is coming. */
const isInstant = (node: HTMLElement | null) => prefersReducedMotion() || readDurationMs(node) === 0;

export interface ITableDetailPresence {
    phase: TTableDetailPhase;
    /** The row takes part in the layout (not unmounted, not `hidden`). */
    present: boolean;
    /** The target of the height transition is the open state. */
    open: boolean;
    /** A transition is running or about to run: the content is clipped. */
    animating: boolean;
    onTransitionEnd: (event: TransitionEvent<HTMLElement>) => void;
}

/**
 * Keeps a detail row in the DOM while its height transition runs.
 * A second toggle mid-transition only flips the target: the browser reverses the transition from where it is.
 */
export const useTableDetailPresence = (
    expanded: boolean,
    collapseRef: RefObject<HTMLElement | null>
): ITableDetailPresence => {
    const [phase, setPhase] = useState<TTableDetailPhase>(expanded ? 'open' : 'closed');
    const previous = useRef(expanded);

    useLayoutEffect(() => {
        if (previous.current === expanded) return;
        previous.current = expanded;

        if (expanded) {
            // `enter` renders the row collapsed so the next phase has a start frame to move from.
            setPhase(current => {
                if (current === 'closed') return prefersReducedMotion() ? 'open' : 'enter';

                return current === 'closing' ? 'opening' : current;
            });

            return;
        }

        setPhase(current => (current !== 'closed' && isInstant(collapseRef.current) ? 'closed' : 'closing'));
    }, [expanded, collapseRef]);

    useLayoutEffect(() => {
        if (phase !== 'enter') return;

        // Flush the collapsed style, then open: the browser starts the transition from 0fr.
        collapseRef.current?.getBoundingClientRect();
        setPhase(isInstant(collapseRef.current) ? 'open' : 'opening');
    }, [phase, collapseRef]);

    useEffect(() => {
        if (phase !== 'opening' && phase !== 'closing') return undefined;

        const duration = readDurationMs(collapseRef.current) ?? UNKNOWN_DURATION_MS;
        const timer = window.setTimeout(
            () => setPhase(phase === 'opening' ? 'open' : 'closed'),
            duration + SETTLE_GRACE_MS
        );

        return () => window.clearTimeout(timer);
    }, [phase, collapseRef]);

    const onTransitionEnd = useCallback((event: TransitionEvent<HTMLElement>) => {
        if (event.target !== event.currentTarget || event.propertyName !== 'grid-template-rows') return;

        setPhase(current => {
            if (current === 'opening') return 'open';

            return current === 'closing' ? 'closed' : current;
        });
    }, []);

    return {
        phase,
        present: phase !== 'closed',
        open: phase === 'enter' ? false : phase !== 'closing' && phase !== 'closed',
        animating: phase === 'enter' || phase === 'opening' || phase === 'closing',
        onTransitionEnd,
    };
};
