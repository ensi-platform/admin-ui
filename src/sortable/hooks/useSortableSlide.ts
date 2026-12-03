import { type RefObject, useLayoutEffect, useRef } from 'react';

import { cssDurationMs, isSameOrder, slideOffset } from '../utils';

const rowNodes = (list: HTMLElement) => [...list.querySelectorAll<HTMLElement>('[role="row"][data-key]')];

const hasRunningAnimation = (row: HTMLElement) => (row.getAnimations?.().length ?? 0) > 0;

/**
 * Slides rows from their previous places after the order changes.
 * The collection renders the new order after the commit that changed `items`,
 * so rows are measured when the list DOM changes, not in the effect of that commit.
 */
export const useSortableSlide = (listRef: RefObject<HTMLDivElement | null>) => {
    const tops = useRef(new Map<string, number>());

    useLayoutEffect(() => {
        const list = listRef.current;

        if (!list) {
            return;
        }

        const sync = () => {
            const rows = rowNodes(list);
            const previous = tops.current;
            const keys = rows.map(row => row.dataset.key ?? '');
            const orderChanged = !isSameOrder([...previous.keys()], keys);

            // A running slide moves the rects, and nothing else changed: the stored places are still right.
            if (!orderChanged && rows.some(hasRunningAnimation)) {
                return;
            }

            // Writes first, then reads, so the browser lays out once.
            rows.forEach(row => row.getAnimations?.().forEach(animation => animation.cancel()));

            const listTop = list.getBoundingClientRect().top;
            const next = new Map<string, number>();

            rows.forEach((row, index) => {
                next.set(keys[index], row.getBoundingClientRect().top - listTop);
            });

            tops.current = next;

            if (
                !orderChanged ||
                previous.size === 0 ||
                window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
            ) {
                return;
            }

            const style = getComputedStyle(list);
            const duration = cssDurationMs(style.getPropertyValue('--aui-sortable-duration-normal'));
            const easing = style.getPropertyValue('--aui-sortable-ease-out').trim() || 'ease-out';

            rows.forEach((row, index) => {
                const offset = slideOffset(previous.get(keys[index]), next.get(keys[index]) ?? 0);

                if (offset === 0 || typeof row.animate !== 'function') {
                    return;
                }

                // No forwards fill: a finished slide leaves nothing on the row and drops out of getAnimations().
                row.animate([{ transform: `translateY(${offset}px)` }, { transform: 'translateY(0)' }], {
                    duration,
                    easing,
                    fill: 'backwards',
                });
            });
        };

        sync();

        const mutations = new MutationObserver(sync);

        mutations.observe(list, { childList: true, subtree: true });

        const resizes = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(sync);

        resizes?.observe(list);

        return () => {
            mutations.disconnect();
            resizes?.disconnect();
        };
    }, [listRef]);
};
