import { Fragment, useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';

import { type ArgTypes, type Meta, type StoryObj } from '@storybook/react';
import { VisuallyHidden } from 'react-aria';

import { type IUseAutocompleteSuggest } from '@/autocomplete-async/types';
import { Button } from '@/button';
import { ContextMenu } from '@/context-menu';
import { DataTable } from '@/data-table';
import { Loader } from '@/loader';
import { SuggestChecklist } from '@/suggest-checklist';

import { Table } from '../Component';
import { useTableRowSelection } from '../hooks/useTableRowSelection';
import { type ITableBaseProps, type TTableSortDirection } from '../types';

import { docsCssVariables } from './cssVariables';
import DescriptionEn from './Description.en.md';
import DescriptionRu from './Description.ru.md';
import ExampleEn from './Example.en.md';
import ExampleRu from './Example.ru.md';

import { TableStoryComponent } from '.';

const CITIES = ['Moscow', 'SPb', 'Kazan', 'Novosibirsk', 'Yekaterinburg', 'Nizhny Novgorod', 'Samara', 'Rostov'];
const STATUSES = ['New', 'In progress', 'Paid', 'Shipped', 'Cancelled'] as const;
const NAMES = [
    'Alice Petrova',
    'Bob Ivanov',
    'Clara Smirnova',
    'Dmitry Kozlov',
    'Elena Volkova',
    'Fedor Sokolov',
    'Galina Orlova',
    'Ivan Morozov',
    'Julia Belova',
    'Kirill Novikov',
];

interface IDemoRow {
    id: number;
    order: string;
    name: string;
    email: string;
    city: string;
    status: (typeof STATUSES)[number];
    qty: number;
    amount: string;
    updatedAt: string;
    manager: string;
    warehouse: string;
    channel: string;
    note: string;
}

const DEMO_ROWS: IDemoRow[] = Array.from({ length: 48 }, (_, i) => {
    const id = i + 1;
    const name = NAMES[i % NAMES.length];
    const city = CITIES[i % CITIES.length];
    const status = STATUSES[i % STATUSES.length];
    const qty = ((i * 3) % 40) + 1;
    const amountValue = (qty * (1200 + (i % 7) * 350)).toLocaleString('ru-RU');

    return {
        id,
        order: `ORD-${String(10_000 + id)}`,
        name,
        email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
        city,
        status,
        qty,
        amount: amountValue,
        updatedAt: `2026-07-${String((i % 28) + 1).padStart(2, '0')} ${String(8 + (i % 10)).padStart(2, '0')}:30`,
        manager: NAMES[(i + 3) % NAMES.length],
        warehouse: `WH-${(i % 5) + 1}`,
        channel: i % 2 === 0 ? 'Site' : 'Offline',
        note: i % 5 === 0 ? 'Priority client, confirm delivery window' : '—',
    };
});

type TSortKey = 'order' | 'name' | 'city' | 'status' | 'qty' | 'amount' | 'updatedAt';

const useCitySuggest: IUseAutocompleteSuggest = ({ query, enabled }) => {
    const [result, setResult] = useState<{
        options: { value: string; label: string }[];
        isLoading: boolean;
        hasMore: boolean;
    }>({
        options: [],
        isLoading: false,
        hasMore: false,
    });

    useEffect(() => {
        if (!enabled) {
            setResult({ options: [], isLoading: false, hasMore: false });

            return;
        }

        setResult(current => ({ ...current, isLoading: true, hasMore: false }));

        const timer = window.setTimeout(() => {
            const options = CITIES.filter(city => city.toLowerCase().includes(query.toLowerCase())).map(city => ({
                value: city,
                label: city,
            }));

            setResult({ options, isLoading: false, hasMore: false });
        }, 200);

        return () => window.clearTimeout(timer);
    }, [enabled, query]);

    return result;
};

const DEFAULT_ARGS: ITableBaseProps = {
    children: null,
    size: 'md',
    block: true,
    hasChecked: true,
    zebra: true,
};

const DEFAULT_ARG_TYPES: ArgTypes<Partial<ITableBaseProps>> = {
    size: { control: { type: 'select' } },
    block: { control: { type: 'boolean' } },
    hasChecked: { control: { type: 'boolean' } },
    zebra: { control: { type: 'boolean' } },
};

export default {
    title: 'Base/Table',
    component: TableStoryComponent,
    parameters: {
        docsDescriptionByLocale: {
            ru: DescriptionRu,
            en: DescriptionEn,
        },
        docsExampleByLocale: {
            ru: ExampleRu,
            en: ExampleEn,
        },
        docsCssVariables,
        controls: {
            expanded: true,
        },
    },
    args: DEFAULT_ARGS,
    argTypes: DEFAULT_ARG_TYPES,
} satisfies Meta<typeof TableStoryComponent>;

/** Kitchen-sink: selection, multi-sort UI, sticky, numeric, noWrap, actions, clickable rows, scroll, pagination. */
export const Default: StoryObj<ITableBaseProps> = {
    render: function DefaultStory(args) {
        const [sortKey, setSortKey] = useState<TSortKey | undefined>('updatedAt');
        const [sortDirection, setSortDirection] = useState<TTableSortDirection | undefined>('desc');
        const [page, setPage] = useState(1);
        const [pageSize, setPageSize] = useState(5);

        const sortedRows = useMemo(() => {
            if (!sortKey || !sortDirection) return DEMO_ROWS;

            const copy = [...DEMO_ROWS];
            copy.sort((a, b) => {
                const left = a[sortKey];
                const right = b[sortKey];
                const cmp =
                    typeof left === 'number' && typeof right === 'number'
                        ? left - right
                        : String(left).localeCompare(String(right), 'ru', { numeric: true });
                return sortDirection === 'asc' ? cmp : -cmp;
            });
            return copy;
        }, [sortKey, sortDirection]);

        const pageCount = Math.max(1, Math.ceil(sortedRows.length / pageSize));
        const currentPage = Math.min(page, pageCount);
        const pageRows = sortedRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);
        const pageIds = useMemo(() => pageRows.map(r => r.id), [pageRows]);
        const { isSelected, toggle, isAllSelected, isIndeterminate, setAllOnPage, clearAll, selected } =
            useTableRowSelection(pageIds);

        const from = sortedRows.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
        const to = Math.min(currentPage * pageSize, sortedRows.length);

        const handlePageChange = (next: number) => {
            clearAll();
            setPage(next);
        };

        const handlePageSizeChange = (size: number) => {
            clearAll();
            setPageSize(size);
            setPage(1);
        };

        const handleSort = (key: TSortKey) => (direction: TTableSortDirection | undefined) => {
            clearAll();
            setSortKey(direction ? key : undefined);
            setSortDirection(direction);
            setPage(1);
        };

        const directionFor = (key: TSortKey) => (sortKey === key ? sortDirection : undefined);

        return (
            <div style={{ height: 520, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <p style={{ margin: 0, color: 'var(--aui-page-fg-muted)' }}>
                    Selected: {selected.size} · Sort: {sortKey ?? 'none'} {sortDirection ?? ''}
                </p>
                <Table {...args} hasChecked={args.hasChecked ?? true}>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Header sticky>
                                <Table.Row>
                                    <Table.HeaderCheckboxCell
                                        checked={isAllSelected}
                                        indeterminate={isIndeterminate}
                                        onChange={setAllOnPage}
                                        aria-label="Select all"
                                    />
                                    <Table.HeaderCell
                                        noWrap
                                        sortable
                                        sortDirection={directionFor('order')}
                                        onSort={handleSort('order')}
                                    >
                                        Order
                                    </Table.HeaderCell>
                                    <Table.HeaderCell
                                        noWrap
                                        sortable
                                        sortDirection={directionFor('name')}
                                        onSort={handleSort('name')}
                                    >
                                        Customer
                                    </Table.HeaderCell>
                                    <Table.HeaderCell noWrap>Email</Table.HeaderCell>
                                    <Table.HeaderCell
                                        noWrap
                                        sortable
                                        sortDirection={directionFor('city')}
                                        onSort={handleSort('city')}
                                    >
                                        City
                                    </Table.HeaderCell>
                                    <Table.HeaderCell
                                        noWrap
                                        sortable
                                        sortDirection={directionFor('status')}
                                        onSort={handleSort('status')}
                                    >
                                        Status
                                    </Table.HeaderCell>
                                    <Table.HeaderCell
                                        numeric
                                        noWrap
                                        sortable
                                        sortDirection={directionFor('qty')}
                                        onSort={handleSort('qty')}
                                    >
                                        Qty
                                    </Table.HeaderCell>
                                    <Table.HeaderCell
                                        numeric
                                        noWrap
                                        sortable
                                        sortDirection={directionFor('amount')}
                                        onSort={handleSort('amount')}
                                    >
                                        Amount, ₽
                                    </Table.HeaderCell>
                                    <Table.HeaderCell
                                        noWrap
                                        sortable
                                        sortDirection={directionFor('updatedAt')}
                                        onSort={handleSort('updatedAt')}
                                    >
                                        Updated
                                    </Table.HeaderCell>
                                    <Table.HeaderCell noWrap>Manager</Table.HeaderCell>
                                    <Table.HeaderCell noWrap>Warehouse</Table.HeaderCell>
                                    <Table.HeaderCell noWrap>Channel</Table.HeaderCell>
                                    <Table.HeaderCell noWrap width={220}>
                                        Note
                                    </Table.HeaderCell>
                                    <Table.HeaderCell pin="end" utility>
                                        Actions
                                    </Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                {pageRows.map(row => {
                                    const isDisabled = row.id === 5;

                                    return (
                                        <Table.Row
                                            key={row.id}
                                            checked={isSelected(row.id)}
                                            disabled={isDisabled}
                                            onClick={isDisabled ? undefined : () => undefined}
                                        >
                                            <Table.CheckboxCell
                                                checked={isSelected(row.id)}
                                                onChange={() => toggle(row.id)}
                                                aria-label={`Select ${row.order}`}
                                            />
                                            <Table.Cell noWrap>{row.order}</Table.Cell>
                                            <Table.Cell noWrap>{row.name}</Table.Cell>
                                            <Table.Cell noWrap>{row.email}</Table.Cell>
                                            <Table.Cell noWrap>{row.city}</Table.Cell>
                                            <Table.Cell noWrap>{row.status}</Table.Cell>
                                            <Table.Cell numeric noWrap>
                                                {row.qty}
                                            </Table.Cell>
                                            <Table.Cell numeric noWrap>
                                                {row.amount}
                                            </Table.Cell>
                                            <Table.Cell noWrap>{row.updatedAt}</Table.Cell>
                                            <Table.Cell noWrap>{row.manager}</Table.Cell>
                                            <Table.Cell noWrap>{row.warehouse}</Table.Cell>
                                            <Table.Cell noWrap>{row.channel}</Table.Cell>
                                            <Table.Cell noWrap>{row.note}</Table.Cell>
                                            <Table.Cell pin="end" utility>
                                                <Table.ActionBar
                                                    visibleCount={1}
                                                    items={[
                                                        { text: 'Open', onClick: () => undefined },
                                                        { text: 'Edit', onClick: () => undefined },
                                                        { text: 'Duplicate', onClick: () => undefined },
                                                        { text: 'Delete', onClick: () => undefined, danger: true },
                                                    ]}
                                                />
                                            </Table.Cell>
                                        </Table.Row>
                                    );
                                })}
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                    <Table.Footer>
                        <Table.PageSize value={pageSize} onChange={handlePageSizeChange} />
                        <Table.Pagination
                            page={currentPage}
                            pageCount={pageCount}
                            onPageChange={handlePageChange}
                            from={from}
                            to={to}
                            total={sortedRows.length}
                        />
                    </Table.Footer>
                </Table>
            </div>
        );
    },
};

const SIMPLE_ROWS = [
    { id: 1, name: 'Alice', amount: '1 200' },
    { id: 2, name: 'Bob', amount: '3 400' },
    { id: 3, name: 'Clara', amount: '890' },
];

/** Loader wraps table inside Scroll; Footer stays outside the veil. */
export const WithLoader: StoryObj<ITableBaseProps> = {
    render: function WithLoaderStory(args) {
        const [active, setActive] = useState(true);

        return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: 280 }}>
                <Button size="sm" variant="secondary" onClick={() => setActive(v => !v)}>
                    {active ? 'Stop fetching' : 'Start fetching'}
                </Button>
                <Table {...args} hasChecked={false}>
                    <Table.Scroll>
                        <Loader active={active}>
                            <Table.Table>
                                <Table.Header sticky>
                                    <Table.Row>
                                        <Table.HeaderCell>Name</Table.HeaderCell>
                                        <Table.HeaderCell numeric>Amount</Table.HeaderCell>
                                    </Table.Row>
                                </Table.Header>
                                <Table.Body>
                                    {SIMPLE_ROWS.map(row => (
                                        <Table.Row key={row.id}>
                                            <Table.Cell>{row.name}</Table.Cell>
                                            <Table.Cell numeric>{row.amount}</Table.Cell>
                                        </Table.Row>
                                    ))}
                                </Table.Body>
                            </Table.Table>
                        </Loader>
                    </Table.Scroll>
                    <Table.Footer>
                        <span>3 rows</span>
                    </Table.Footer>
                </Table>
            </div>
        );
    },
};

/** Empty body (no rows) — app markup; no Loader. */
export const Empty: StoryObj<ITableBaseProps> = {
    render: function EmptyStory(args) {
        return (
            <div style={{ height: 280 }}>
                <Table {...args} hasChecked={false}>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Header sticky>
                                <Table.Row>
                                    <Table.HeaderCell>Name</Table.HeaderCell>
                                    <Table.HeaderCell numeric>Amount</Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                <Table.Row>
                                    <Table.Cell colSpan={2} align="center" style={{ padding: 48 }}>
                                        <p style={{ margin: 0, fontWeight: 600 }}>Nothing found</p>
                                        <p style={{ margin: '8px 0 0', color: 'var(--aui-page-fg-muted)' }}>
                                            Change filters or add records
                                        </p>
                                    </Table.Cell>
                                </Table.Row>
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                    <Table.Footer>
                        <span>No rows</span>
                    </Table.Footer>
                </Table>
            </div>
        );
    },
};

/** Sort and an inline async checklist share one header drop. */
export const HeaderFilter: StoryObj<ITableBaseProps> = {
    render: function HeaderFilterStory(args) {
        const [sortDirection, setSortDirection] = useState<TTableSortDirection>();
        const [cities, setCities] = useState<string[]>([]);

        const rows = DEMO_ROWS.filter(row => (cities.length === 0 ? true : cities.includes(row.city))).slice(0, 8);

        return (
            <Table {...args} hasChecked={false}>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header sticky>
                            <Table.Row>
                                <Table.HeaderCell
                                    noWrap
                                    sortable
                                    sortDirection={sortDirection}
                                    onSort={setSortDirection}
                                    filterActive={cities.length > 0}
                                    filter={
                                        <SuggestChecklist
                                            aria-label="City"
                                            placeholder="Search"
                                            useSuggest={useCitySuggest}
                                            value={cities}
                                            onChange={next => setCities(next.map(String))}
                                        />
                                    }
                                >
                                    City
                                </Table.HeaderCell>
                                <Table.HeaderCell noWrap>Customer</Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            {rows.map(row => (
                                <Table.Row key={row.id}>
                                    <Table.Cell>{row.city}</Table.Cell>
                                    <Table.Cell>{row.name}</Table.Cell>
                                </Table.Row>
                            ))}
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );
    },
};

const pinSummary = (key: keyof IDemoRow, shown: number) => {
    if (key === 'order') return 'Shown';
    if (key === 'amount') return shown;
    return '';
};

const PIN_COLUMNS: {
    key: keyof IDemoRow;
    label: string;
    width: number;
    numeric?: boolean;
}[] = [
    { key: 'order', label: 'Order', width: 140 },
    { key: 'name', label: 'Name', width: 200 },
    { key: 'email', label: 'Email', width: 260 },
    { key: 'city', label: 'City', width: 180 },
    { key: 'status', label: 'Status', width: 160 },
    { key: 'qty', label: 'Qty', width: 100, numeric: true },
    { key: 'manager', label: 'Manager', width: 200 },
    { key: 'warehouse', label: 'Warehouse', width: 160 },
    { key: 'channel', label: 'Channel', width: 140 },
    { key: 'updatedAt', label: 'Updated', width: 200 },
    { key: 'note', label: 'Note', width: 320 },
    { key: 'amount', label: 'Amount', width: 140, numeric: true },
];

type TColumnPinMap = Partial<Record<keyof IDemoRow, 'start' | 'end'>>;
type TRowPinMap = Partial<Record<string, 'top' | 'bottom'>>;

interface IPinMenu {
    x: number;
    y: number;
    columnKey?: keyof IDemoRow;
    rowId?: string;
}

const columnKeyFromEvent = (event: ReactMouseEvent) => {
    const cell = event.target instanceof Element ? event.target.closest('td, th') : null;

    if (!(cell instanceof HTMLTableCellElement) || cell.cellIndex === 0) return undefined;

    return PIN_COLUMNS[cell.cellIndex - 1]?.key;
};

/** Pinned columns and body rows inside a scroll area. Right-click pins or unpins. */
export const Pin: StoryObj<ITableBaseProps> = {
    render: function PinStory(args) {
        const rows = DEMO_ROWS;
        const [columnPins, setColumnPins] = useState<TColumnPinMap>({
            order: 'start',
            name: 'start',
            amount: 'end',
        });
        const [rowPins, setRowPins] = useState<TRowPinMap>({ top: 'top', bottom: 'bottom' });
        const [menu, setMenu] = useState<IPinMenu | null>(null);

        const openMenu = (event: ReactMouseEvent, next: Omit<IPinMenu, 'x' | 'y'>) => {
            event.preventDefault();
            setMenu({ x: event.clientX, y: event.clientY, ...next });
        };

        const openColumnMenu = (key: keyof IDemoRow) => (event: ReactMouseEvent) => {
            openMenu(event, { columnKey: key });
        };

        const openRowMenu = (rowId: string) => (event: ReactMouseEvent) => {
            openMenu(event, { columnKey: columnKeyFromEvent(event), rowId });
        };

        const setColumnPin = (key: keyof IDemoRow, pin: 'start' | 'end' | undefined) => {
            setColumnPins(current => {
                const next = { ...current };
                if (!pin) {
                    delete next[key];
                    return next;
                }
                next[key] = pin;
                return next;
            });
            setMenu(null);
        };

        const setRowPin = (id: string, pin: 'top' | 'bottom' | undefined) => {
            setRowPins(current => {
                const next = { ...current };
                if (!pin) {
                    delete next[id];
                    return next;
                }
                next[id] = pin;
                return next;
            });
            setMenu(null);
        };

        return (
            <div style={{ height: 420, width: 880 }}>
                <Table {...args} hasChecked style={{ height: '100%' }}>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Header sticky>
                                <Table.Row>
                                    <Table.HeaderCheckboxCell
                                        checked={false}
                                        onChange={() => undefined}
                                        aria-label="Select all"
                                    />
                                    {PIN_COLUMNS.map(column => (
                                        <Table.HeaderCell
                                            key={column.key}
                                            pin={columnPins[column.key]}
                                            numeric={column.numeric}
                                            width={column.width}
                                            onContextMenu={openColumnMenu(column.key)}
                                        >
                                            {column.label}
                                        </Table.HeaderCell>
                                    ))}
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                <Table.Row pin={rowPins.top} onContextMenu={openRowMenu('top')}>
                                    <Table.CheckboxCell
                                        checked={false}
                                        onChange={() => undefined}
                                        aria-label="Select total"
                                    />
                                    {PIN_COLUMNS.map(column => (
                                        <Table.Cell
                                            key={column.key}
                                            pin={columnPins[column.key]}
                                            numeric={column.numeric}
                                            width={column.width}
                                        >
                                            {pinSummary(column.key, rows.length)}
                                        </Table.Cell>
                                    ))}
                                </Table.Row>
                                {rows.map(row => (
                                    <Table.Row
                                        key={row.id}
                                        pin={rowPins[String(row.id)]}
                                        onContextMenu={openRowMenu(String(row.id))}
                                    >
                                        <Table.CheckboxCell
                                            checked={false}
                                            onChange={() => undefined}
                                            aria-label={`Select ${row.order}`}
                                        />
                                        {PIN_COLUMNS.map(column => (
                                            <Table.Cell
                                                key={column.key}
                                                pin={columnPins[column.key]}
                                                numeric={column.numeric}
                                                width={column.width}
                                            >
                                                {row[column.key]}
                                            </Table.Cell>
                                        ))}
                                    </Table.Row>
                                ))}
                                <Table.Row pin={rowPins.bottom} onContextMenu={openRowMenu('bottom')}>
                                    <Table.CheckboxCell
                                        checked={false}
                                        onChange={() => undefined}
                                        aria-label="Select sum"
                                    />
                                    {PIN_COLUMNS.map(column => (
                                        <Table.Cell
                                            key={column.key}
                                            pin={columnPins[column.key]}
                                            numeric={column.numeric}
                                            width={column.width}
                                        >
                                            {column.key === 'order' ? 'Sum' : ''}
                                        </Table.Cell>
                                    ))}
                                </Table.Row>
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
                {menu ? (
                    <ContextMenu open x={menu.x} y={menu.y} onClose={() => setMenu(null)}>
                        {menu.columnKey ? (
                            <>
                                <ContextMenu.Item onClick={() => setColumnPin(menu.columnKey!, 'start')}>
                                    Pin left
                                </ContextMenu.Item>
                                <ContextMenu.Item onClick={() => setColumnPin(menu.columnKey!, 'end')}>
                                    Pin right
                                </ContextMenu.Item>
                                <ContextMenu.Item
                                    disabled={columnPins[menu.columnKey] == null}
                                    onClick={() => setColumnPin(menu.columnKey!, undefined)}
                                >
                                    Unpin column
                                </ContextMenu.Item>
                            </>
                        ) : null}
                        {menu.columnKey && menu.rowId ? <ContextMenu.Separator /> : null}
                        {menu.rowId ? (
                            <>
                                <ContextMenu.Item onClick={() => setRowPin(menu.rowId!, 'top')}>
                                    Pin to top
                                </ContextMenu.Item>
                                <ContextMenu.Item onClick={() => setRowPin(menu.rowId!, 'bottom')}>
                                    Pin to bottom
                                </ContextMenu.Item>
                                <ContextMenu.Item
                                    disabled={rowPins[menu.rowId] == null}
                                    onClick={() => setRowPin(menu.rowId!, undefined)}
                                >
                                    Unpin row
                                </ContextMenu.Item>
                            </>
                        ) : null}
                    </ContextMenu>
                ) : null}
            </div>
        );
    },
};

const NESTED_ORDERS = DEMO_ROWS.slice(0, 6);

const getOrderLines = (order: IDemoRow) => [
    { sku: `SKU-${order.id + 10_000}-1`, title: 'Desk lamp', qty: 2 },
    { sku: `SKU-${order.id + 10_000}-2`, title: 'Office chair', qty: 1 },
    { sku: `SKU-${order.id + 10_000}-3`, title: 'Monitor arm', qty: 3 },
];

const NestedRowsDemo = () => {
    const [open, setOpen] = useState<number[]>([NESTED_ORDERS[0].id]);

    const setRowOpen = (id: number, next: boolean) =>
        setOpen(current => (next ? [...current, id] : current.filter(item => item !== id)));

    return (
        <DataTable zebra>
            <DataTable.Header>
                <DataTable.Row>
                    <DataTable.HeaderCell utility>
                        <VisuallyHidden>Line items</VisuallyHidden>
                    </DataTable.HeaderCell>
                    <DataTable.HeaderCell>Order</DataTable.HeaderCell>
                    <DataTable.HeaderCell>Name</DataTable.HeaderCell>
                    <DataTable.HeaderCell>City</DataTable.HeaderCell>
                    <DataTable.HeaderCell numeric>Amount</DataTable.HeaderCell>
                </DataTable.Row>
            </DataTable.Header>
            <DataTable.Body>
                {NESTED_ORDERS.map(row => {
                    const expanded = open.includes(row.id);
                    const detailId = `order-${row.id}-lines`;

                    return (
                        <Fragment key={row.id}>
                            <DataTable.Row>
                                <DataTable.Cell utility>
                                    <DataTable.Expand
                                        expanded={expanded}
                                        onExpandedChange={next => setRowOpen(row.id, next)}
                                        controls={detailId}
                                        label={`Line items of ${row.order}`}
                                    />
                                </DataTable.Cell>
                                <DataTable.Cell>{row.order}</DataTable.Cell>
                                <DataTable.Cell>{row.name}</DataTable.Cell>
                                <DataTable.Cell>{row.city}</DataTable.Cell>
                                <DataTable.Cell numeric>{row.amount}</DataTable.Cell>
                            </DataTable.Row>
                            <DataTable.Detail id={detailId} expanded={expanded} label={`Line items of ${row.order}`}>
                                <DataTable nested size="sm">
                                    <DataTable.Header>
                                        <DataTable.Row>
                                            <DataTable.HeaderCell>SKU</DataTable.HeaderCell>
                                            <DataTable.HeaderCell>Item</DataTable.HeaderCell>
                                            <DataTable.HeaderCell numeric>Qty</DataTable.HeaderCell>
                                        </DataTable.Row>
                                    </DataTable.Header>
                                    <DataTable.Body>
                                        {getOrderLines(row).map(line => (
                                            <DataTable.Row key={line.sku}>
                                                <DataTable.Cell>{line.sku}</DataTable.Cell>
                                                <DataTable.Cell>{line.title}</DataTable.Cell>
                                                <DataTable.Cell numeric>{line.qty}</DataTable.Cell>
                                            </DataTable.Row>
                                        ))}
                                    </DataTable.Body>
                                </DataTable>
                            </DataTable.Detail>
                        </Fragment>
                    );
                })}
            </DataTable.Body>
        </DataTable>
    );
};

/** A nested `DataTable` inside `DataTable.Detail`. */
export const Nested: StoryObj = {
    render: () => <NestedRowsDemo />,
};

const DetailContentDemo = () => {
    const [open, setOpen] = useState<number | undefined>(NESTED_ORDERS[0].id);
    const expandRefs = useRef(new Map<number, HTMLButtonElement>());

    const setExpandRef = (id: number, node: HTMLButtonElement | null) => {
        if (!node) {
            expandRefs.current.delete(id);
            return;
        }

        expandRefs.current.set(id, node);
    };

    const close = (id: number) => {
        setOpen(undefined);
        // Detail does not move focus: the button that closed the row was inside it.
        expandRefs.current.get(id)?.focus();
    };

    return (
        <Table hasChecked={false}>
            <Table.Scroll>
                <Table.Table>
                    <Table.Header>
                        <Table.Row>
                            <Table.HeaderCell utility>
                                <VisuallyHidden>Details</VisuallyHidden>
                            </Table.HeaderCell>
                            <Table.HeaderCell>Order</Table.HeaderCell>
                            <Table.HeaderCell>Name</Table.HeaderCell>
                            <Table.HeaderCell numeric>Amount</Table.HeaderCell>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        {NESTED_ORDERS.slice(0, 3).map(row => {
                            const detailId = `order-${row.id}-details`;

                            return (
                                <Fragment key={row.id}>
                                    <Table.Row>
                                        <Table.Cell utility>
                                            <Table.Expand
                                                ref={node => setExpandRef(row.id, node)}
                                                expanded={open === row.id}
                                                onExpandedChange={next => setOpen(next ? row.id : undefined)}
                                                controls={detailId}
                                                label={`Details of ${row.order}`}
                                            />
                                        </Table.Cell>
                                        <Table.Cell>{row.order}</Table.Cell>
                                        <Table.Cell>{row.name}</Table.Cell>
                                        <Table.Cell numeric>{row.amount}</Table.Cell>
                                    </Table.Row>
                                    <Table.Detail id={detailId} expanded={open === row.id} keepMounted>
                                        <dl style={{ display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: 8 }}>
                                            <dt>Email</dt>
                                            <dd style={{ margin: 0 }}>{row.email}</dd>
                                            <dt>Manager</dt>
                                            <dd style={{ margin: 0 }}>{row.manager}</dd>
                                            <dt>Note</dt>
                                            <dd style={{ margin: 0 }}>{row.note}</dd>
                                        </dl>
                                        <Button size="sm" variant="secondary" onClick={() => close(row.id)}>
                                            Close
                                        </Button>
                                    </Table.Detail>
                                </Fragment>
                            );
                        })}
                    </Table.Body>
                </Table.Table>
            </Table.Scroll>
        </Table>
    );
};

/** Any content in `Table.Detail`: lined up with the first data column, closed rows stay mounted. */
export const DetailContent: StoryObj = {
    render: () => <DetailContentDemo />,
};
