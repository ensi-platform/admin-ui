import { type ComponentPropsWithRef, type ReactNode, type Ref } from 'react';

import { type IDataTestIdProps } from '@ds/common';

/** Content shift: `auto` = leading utility columns, `none` = 0, number = px, string = CSS length. */
export type TTableDetailIndent = 'auto' | 'none' | number | string;

/** Own / chrome props (not from DOM). */
export interface ITableDetailOwnProps extends IDataTestIdProps {
    /** Row id. Pass the same value to `controls` of `Table.Expand`. */
    id: string;
    /** Row is open. Without the prop the row is open, so a conditional render still works. */
    expanded?: boolean;
    /**
     * Keep the content mounted while closed. The closed row gets `hidden` once the close transition ends.
     * Open and close animate the height and opacity (`--aui-table-duration-normal`); nothing moves under
     * `prefers-reduced-motion`. A row that mounts open does not animate; a conditional render stays instant.
     */
    keepMounted?: boolean;
    /** Columns to span. By default the column count of the table. */
    colSpan?: number;
    /** Shift of the content from the inline start, added to the cell padding. */
    indent?: TTableDetailIndent;
    /** Accessible name. With it the content is a `region`. */
    label?: string;
    /** Any content: a nested `Table` / `DataTable`, a form, text. */
    children?: ReactNode;
    /** Ref to the row (React 19 prop). */
    ref?: Ref<HTMLTableRowElement>;
}

export interface ITableDetailProps
    extends Omit<ComponentPropsWithRef<'tr'>, keyof ITableDetailOwnProps | 'children'>, ITableDetailOwnProps {}
