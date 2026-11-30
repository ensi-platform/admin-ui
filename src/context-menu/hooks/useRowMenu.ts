import { type MouseEvent, useCallback, useState } from 'react';

interface IRowMenuPoint<TRow> {
    x: number;
    y: number;
    row: TRow;
}

export const useRowMenu = <TRow>() => {
    const [point, setPoint] = useState<IRowMenuPoint<TRow> | null>(null);

    const openAt = useCallback((event: MouseEvent, row: TRow) => {
        event.preventDefault();
        setPoint({ x: event.clientX, y: event.clientY, row });
    }, []);

    const openUnder = useCallback((event: MouseEvent<HTMLElement>, row: TRow) => {
        event.preventDefault();
        const triggerRect = event.currentTarget.getBoundingClientRect();
        const rowRect = event.currentTarget.closest('tr')?.getBoundingClientRect();

        setPoint({
            x: triggerRect.left,
            y: rowRect?.bottom ?? triggerRect.bottom,
            row,
        });
    }, []);

    const close = useCallback(() => {
        setPoint(null);
    }, []);

    return {
        x: point?.x,
        y: point?.y,
        row: point?.row,
        open: point !== null,
        openAt,
        openUnder,
        close,
        menuProps: {
            open: point !== null,
            x: point?.x ?? 0,
            y: point?.y ?? 0,
            onClose: close,
        },
    };
};
