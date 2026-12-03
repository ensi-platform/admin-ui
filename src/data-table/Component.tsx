import { Children, isValidElement, useMemo, type ReactNode } from 'react';

import { supportRef } from '@ds/common/support-ref';

import { Table } from '@/table';
import { tableParts, type TTableParts } from '@/table/parts';

import { DataTableActions } from './components/Actions';
import { DataTableFilter } from './components/Filter';
import { DataTableHeaderCell } from './components/HeaderCell';
import { DataTableRow } from './components/Row';
import { DataTableSortContext } from './context';
import { type IDataTableProps } from './types';

const isFooter = (node: ReactNode) => isValidElement(node) && node.type === Table.Footer;

const DataTableRoot = supportRef(({ ref, children, sort, onSortChange, size = 'md', ...props }: IDataTableProps) => {
    const value = useMemo(() => ({ sort, onSortChange }), [sort, onSortChange]);
    const tableChildren: ReactNode[] = [];
    const footerChildren: ReactNode[] = [];

    Children.forEach(children, child => {
        if (isFooter(child)) {
            footerChildren.push(child);
            return;
        }

        tableChildren.push(child);
    });

    return (
        <DataTableSortContext.Provider value={value}>
            <Table {...props} ref={ref} size={size}>
                <Table.Scroll>
                    <Table.Table>{tableChildren}</Table.Table>
                </Table.Scroll>
                {footerChildren}
            </Table>
        </DataTableSortContext.Provider>
    );
});

DataTableRoot.displayName = 'DataTable';

/** `Table` parts that `DataTable` renders itself (`Scroll`, `Table`), replaces (`Row`, `HeaderCell`), or keeps hidden. */
const NOT_INHERITED_PARTS = ['Scroll', 'Table', 'ActionBar', 'SortIndicator', 'Row', 'HeaderCell'] as const;

type TInheritedParts = Omit<TTableParts, (typeof NOT_INHERITED_PARTS)[number]>;

/** Every other `Table` part, so a new one (`Expand`, `Detail`, …) reaches `DataTable` without a second list. */
const inheritedParts = Object.fromEntries(
    Object.entries(tableParts).filter(([key]) => !(NOT_INHERITED_PARTS as readonly string[]).includes(key))
) as TInheritedParts;

export const DataTable = Object.assign(DataTableRoot, {
    ...inheritedParts,
    Row: DataTableRow,
    HeaderCell: DataTableHeaderCell,
    Filter: DataTableFilter,
    Actions: DataTableActions,
});
