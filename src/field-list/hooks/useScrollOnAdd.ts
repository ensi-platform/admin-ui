import { useLayoutEffect, useRef } from 'react';

const scrollParent = (node: HTMLElement | null): HTMLElement | null => {
    const current = node?.parentElement ?? null;

    if (current == null) return null;

    const { overflowY } = getComputedStyle(current);

    if (overflowY === 'auto' || overflowY === 'scroll') return current;

    return scrollParent(current);
};

/** Remembers the anchor and scrolls the nearest overflow parent by the growth. */
export const useScrollOnAdd = (length: number) => {
    const anchorRef = useRef<HTMLDivElement>(null);
    const pendingTop = useRef<number | null>(null);
    const lengthRef = useRef(length);
    const mark = () => {
        pendingTop.current = anchorRef.current?.getBoundingClientRect().top ?? null;
    };

    useLayoutEffect(() => {
        const before = pendingTop.current;
        const grew = length > lengthRef.current;

        lengthRef.current = length;
        pendingTop.current = null;

        if (!grew || before == null || anchorRef.current == null) return;

        const delta = anchorRef.current.getBoundingClientRect().top - before;

        if (delta === 0) return;

        scrollParent(anchorRef.current)?.scrollBy({ top: delta });
    }, [length]);

    return { anchorRef, mark };
};
