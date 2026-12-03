import { TableActionBar } from './components/ActionBar';
import { TableBody } from './components/Body';
import { TableCell } from './components/Cell';
import { TableCheckboxCell } from './components/CheckboxCell';
import { TableDetail } from './components/Detail';
import { TableExpand } from './components/Expand';
import { TableFooter } from './components/Footer';
import { TableHeader } from './components/Header';
import { TableHeaderCell } from './components/HeaderCell';
import { TableHeaderCheckboxCell } from './components/HeaderCheckboxCell';
import { TablePageSize } from './components/PageSize';
import { TablePagination } from './components/Pagination';
import { TableRow } from './components/Row';
import { TableScroll } from './components/Scroll';
import { TableSortIndicator } from './components/SortIndicator';
import { TableElement } from './components/TableElement';

/**
 * Compound parts of `Table`. Not re-exported from the package: `DataTable` inherits from this record,
 * so a new part reaches `DataTable` without a second list.
 */
export const tableParts = {
    Scroll: TableScroll,
    Table: TableElement,
    Header: TableHeader,
    Body: TableBody,
    Footer: TableFooter,
    Row: TableRow,
    Expand: TableExpand,
    Detail: TableDetail,
    Cell: TableCell,
    HeaderCell: TableHeaderCell,
    CheckboxCell: TableCheckboxCell,
    HeaderCheckboxCell: TableHeaderCheckboxCell,
    ActionBar: TableActionBar,
    SortIndicator: TableSortIndicator,
    Pagination: TablePagination,
    PageSize: TablePageSize,
};

export type TTableParts = typeof tableParts;
