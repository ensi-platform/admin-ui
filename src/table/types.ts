import { type ComponentPropsWithRef, type CSSProperties, type ReactNode, type Ref } from 'react';

import { type IDataTestIdProps } from '@ds/common';

/** Table density. */
export type TTableSize = 'sm' | 'md' | 'lg';

/** Controlled sort direction. */
export type TTableSortDirection = 'asc' | 'desc';

/** Cell horizontal alignment. */
export type TTableAlign = 'start' | 'end' | 'center';

/** Column pin edge. */
export type TTablePin = 'start' | 'end';

/** Theme inputs. */
export interface ITableThemeProps {
    /** Row density. */
    size?: TTableSize;
}

/** Own / chrome props (not from DOM). */
export interface ITableOwnProps extends IDataTestIdProps {
    /** Scroll, table element, footer, and optional Loader composition. */
    children: ReactNode;
    /** Stretch to 100% of the parent width. */
    block?: boolean;
    /** Reserves layout for a leading checkbox column. */
    hasChecked?: boolean;
    /** Subtle even-row background (overridden by checked / hover). */
    zebra?: boolean;
    /** Transparent shell for a table inside `Table.Detail`. */
    nested?: boolean;
    /** Ref to the scroll shell (React 19 prop). */
    ref?: Ref<HTMLDivElement>;
}

export interface ITableBaseProps extends ITableThemeProps, ITableOwnProps {}

export interface ITableProps
    extends Omit<ComponentPropsWithRef<'div'>, keyof ITableBaseProps | 'children'>, ITableBaseProps {}

/** Table context value. */
export interface ITableContextValue {
    size: TTableSize;
    hasChecked: boolean;
    /** Zebra rows on this table's own body (not on a nested table). */
    zebra: boolean;
}

/** Shared cell chrome. */
export interface ITableCellChromeProps {
    /** Right-align + tabular figures (amounts, quantities). */
    numeric?: boolean;
    /** Explicit text alignment (overrides numeric default). */
    align?: TTableAlign;
    /** Prevent wrapping. */
    noWrap?: boolean;
    /** Fixed / preferred width. */
    width?: CSSProperties['width'];
    /** Utility column (checkbox / actions / settings). */
    utility?: boolean;
    /** Stick to the inline start or end while the shell scrolls. */
    pin?: TTablePin;
}

export type { ITableHeaderProps } from './components/Header/types';
export type { ITableBodyProps } from './components/Body/types';
export type { ITableFooterProps } from './components/Footer/types';
export type { ITableScrollProps } from './components/Scroll/types';
export type { ITableElementProps } from './components/TableElement/types';
export type { ITableRowProps, TTableRowPin } from './components/Row/types';
export type { ITableExpandProps } from './components/Expand/types';
export type { ITableDetailProps } from './components/Detail/types';
export type { ITableCellProps } from './components/Cell/types';
export type { ITableHeaderCellProps } from './components/HeaderCell/types';
export type { ITableCheckboxCellProps } from './components/CheckboxCell/types';
export type { ITableHeaderCheckboxCellProps } from './components/HeaderCheckboxCell/types';
export type { ITableActionBarProps, ITableActionItem } from './components/ActionBar/types';
export type { ITableSortIndicatorProps } from './components/SortIndicator/types';
export type { ITablePaginationProps } from './components/Pagination/types';
export type { ITablePageSizeProps } from './components/PageSize/types';
export type {
    IUseTableRowSelectionOptions,
    IUseTableRowSelectionResult,
    TTableRowId,
} from './hooks/useTableRowSelection';
