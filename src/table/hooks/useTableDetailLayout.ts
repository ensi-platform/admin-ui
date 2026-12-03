import { useCallback, useLayoutEffect, useState, type RefObject } from 'react';

import { getLeadingUtilityWidth, getTableColumnCount, getTableColumnRow } from '../utils';

import { findScrollContainer } from './useTablePin';

export interface ITableDetailLayout {
    /** Column count of the table the detail row sits in. */
    columns?: number;
    /** Width of the leading utility columns, px. */
    indent?: number;
    /** Width of the scroll area, px. */
    width?: number;
}

const measureTableDetail = (row: HTMLTableRowElement): ITableDetailLayout => {
    const table = row.closest('table');
    if (!table) return {};

    const columnRow = getTableColumnRow(table);
    const scroller = findScrollContainer(table.parentElement);
    const width = scroller?.clientWidth ?? 0;

    return {
        columns: columnRow ? getTableColumnCount(columnRow) : undefined,
        indent: columnRow ? getLeadingUtilityWidth(columnRow) : undefined,
        // A hidden scroll area reports 0; keep the auto width until it has a size.
        width: width > 0 ? width : undefined,
    };
};

const isSameLayout = (left: ITableDetailLayout, right: ITableDetailLayout) =>
    left.columns === right.columns && left.indent === right.indent && left.width === right.width;

/** Measure the span, indent, and width of a `Table.Detail` row from its table. */
export const useTableDetailLayout = (
    rowRef: RefObject<HTMLTableRowElement | null>,
    mounted: boolean
): ITableDetailLayout => {
    const [layout, setLayout] = useState<ITableDetailLayout>({});

    const update = useCallback(() => {
        const row = rowRef.current;
        if (!row) return;

        const next = measureTableDetail(row);
        setLayout(previous => (isSameLayout(previous, next) ? previous : next));
    }, [rowRef]);

    // Every render: a parent render may add or remove columns.
    useLayoutEffect(() => {
        update();
    });

    useLayoutEffect(() => {
        const table = rowRef.current?.closest('table');
        if (!mounted || !table) return undefined;

        // Header cells added or removed while the detail itself does not re-render (memoized row).
        const columnsObserver = new MutationObserver(update);
        if (table.tHead) {
            columnsObserver.observe(table.tHead, { childList: true, subtree: true, attributeFilter: ['colspan'] });
        }

        if (typeof ResizeObserver === 'undefined') return () => columnsObserver.disconnect();

        const scroller = findScrollContainer(table.parentElement);
        const sizeObserver = new ResizeObserver(update);

        sizeObserver.observe(table);
        if (scroller) sizeObserver.observe(scroller);

        return () => {
            columnsObserver.disconnect();
            sizeObserver.disconnect();
        };
    }, [mounted, rowRef, update]);

    return layout;
};
