import { createRef, type ReactElement, type ReactNode, useState } from 'react';

import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Loader } from '@/loader';
import { AdminUiProvider } from '@/provider';
import { axe } from '@/test/axe';

import { Table, useTableRowSelection } from '..';

import cellStyles from '../components/Cell/styles.module.css';
import checkboxCellStyles from '../components/CheckboxCell/styles.module.css';
import detailStyles from '../components/Detail/styles.module.css';
import headerStyles from '../components/Header/styles.module.css';
import headerCellStyles from '../components/HeaderCell/styles.module.css';
import shellStyles from '../styles.module.css';

const rows = [
    { id: 1, name: 'Alice', amount: '1 200' },
    { id: 2, name: 'Bob', amount: '340' },
];

const renderWithProvider = (ui: ReactElement) => render(<AdminUiProvider>{ui}</AdminUiProvider>);

describe('Table', () => {
    it('renders header and body cells', () => {
        render(
            <Table dataTestId="table">
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCell>Name</Table.HeaderCell>
                                <Table.HeaderCell numeric>Amount</Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell>Alice</Table.Cell>
                                <Table.Cell numeric dataTestId="amount-cell">
                                    1 200
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByTestId('table')).toHaveClass(shellStyles.root);
        expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument();
        expect(screen.getByTestId('amount-cell')).toHaveClass(cellStyles.numeric);
        expect(screen.getByText('Alice')).toBeInTheDocument();
    });

    it('marks sticky header', () => {
        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header sticky dataTestId="thead">
                            <Table.Row>
                                <Table.HeaderCell>Name</Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell>A</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByTestId('thead')).toHaveAttribute('data-sticky');
        expect(screen.getByTestId('thead')).toHaveClass(headerStyles.sticky);
        expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveClass(headerCellStyles.sticky);
    });

    it('marks pinned cells', () => {
        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCell pin="start">Name</Table.HeaderCell>
                                <Table.HeaderCell pin="end" dataTestId="actions-head" />
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell pin="start" dataTestId="name-cell">
                                    Alice
                                </Table.Cell>
                                <Table.Cell pin="end">Edit</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute('data-pin', 'start');
        expect(screen.getByTestId('actions-head')).toHaveAttribute('data-pin', 'end');
        expect(screen.getByTestId('name-cell')).toHaveAttribute('data-pin', 'start');
        expect(screen.getByRole('cell', { name: 'Edit' })).toHaveAttribute('data-pin', 'end');
    });

    it('pins checkbox cells to the start', () => {
        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCheckboxCell
                                    checked={false}
                                    onChange={() => undefined}
                                    aria-label="Select all"
                                    dataTestId="head-check"
                                />
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            <Table.Row>
                                <Table.CheckboxCell
                                    checked={false}
                                    onChange={() => undefined}
                                    aria-label="Select row"
                                    dataTestId="row-check"
                                />
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByTestId('head-check')).toHaveAttribute('data-pin', 'start');
        expect(screen.getByTestId('row-check')).toHaveAttribute('data-pin', 'start');
    });

    it('marks a pinned row', () => {
        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row pin="top" dataTestId="top-row">
                                <Table.Cell>Total</Table.Cell>
                            </Table.Row>
                            <Table.Row pin="bottom" dataTestId="bottom-row">
                                <Table.Cell>Sum</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByTestId('top-row')).toHaveAttribute('data-pin', 'top');
        expect(screen.getByTestId('bottom-row')).toHaveAttribute('data-pin', 'bottom');
    });

    it('marks the outer pinned cell as the seam', () => {
        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header sticky>
                            <Table.Row>
                                <Table.HeaderCell pin="start" dataTestId="pin-a">
                                    Name
                                </Table.HeaderCell>
                                <Table.HeaderCell pin="start" dataTestId="pin-b">
                                    City
                                </Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            <Table.Row pin="top">
                                <Table.Cell pin="start" dataTestId="top-a">
                                    Alice
                                </Table.Cell>
                                <Table.Cell pin="start" dataTestId="top-b">
                                    Moscow
                                </Table.Cell>
                            </Table.Row>
                            <Table.Row pin="top">
                                <Table.Cell pin="start">Bob</Table.Cell>
                                <Table.Cell pin="start" dataTestId="lower-top">
                                    Kazan
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByTestId('pin-a')).not.toHaveAttribute('data-pin-seam');
        expect(screen.getByTestId('pin-b')).toHaveAttribute('data-pin-seam', 'start');
        expect(screen.getByTestId('top-a')).not.toHaveAttribute('data-pin-seam');
        expect(screen.getByTestId('top-b')).toHaveAttribute('data-pin-seam', 'start');
        expect(screen.getByTestId('lower-top')).toHaveAttribute('data-pin-seam', 'start top');
    });

    it('applies checked state on row', () => {
        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row checked dataTestId="row">
                                <Table.Cell>A</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByTestId('row')).toHaveAttribute('data-checked');
    });

    it('marks the row active', () => {
        const { rerender } = render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row active dataTestId="row">
                                <Table.Cell>A</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        const row = screen.getByTestId('row');
        expect(row).toHaveAttribute('data-active');
        expect(row).not.toHaveAttribute('active');

        rerender(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row dataTestId="row">
                                <Table.Cell>A</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByTestId('row')).not.toHaveAttribute('data-active');
    });

    it('marks zebra on shell', () => {
        render(
            <Table zebra dataTestId="zebra-table">
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell>A</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByTestId('zebra-table')).toHaveAttribute('data-zebra');
        expect(screen.getByTestId('zebra-table')).toHaveClass(shellStyles.zebra);
    });

    it('applies disabled state on row', () => {
        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row disabled onClick={() => undefined} dataTestId="disabled-row">
                                <Table.Cell>B</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        const disabledRow = screen.getByTestId('disabled-row');
        expect(disabledRow).toHaveAttribute('data-disabled');
        expect(disabledRow).toHaveAttribute('aria-disabled', 'true');
        expect(disabledRow).not.toHaveAttribute('data-clickable');
    });

    it('cycles sort direction from HeaderCell', async () => {
        const user = userEvent.setup();
        const onSort = vi.fn();

        const SortDemo = () => {
            const [direction, setDirection] = useState<'asc' | 'desc' | undefined>();

            return (
                <Table>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Header>
                                <Table.Row>
                                    <Table.HeaderCell
                                        sortable
                                        sortDirection={direction}
                                        onSort={next => {
                                            onSort(next);
                                            setDirection(next);
                                        }}
                                    >
                                        Name
                                    </Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );
        };

        render(<SortDemo />);

        const sortButton = screen.getByRole('button', { name: 'Name' });
        await user.click(sortButton);
        expect(onSort).toHaveBeenLastCalledWith('asc');
        await user.click(sortButton);
        expect(onSort).toHaveBeenLastCalledWith('desc');
        await user.click(sortButton);
        expect(onSort).toHaveBeenLastCalledWith(undefined);
    });

    it('cycles sort direction from the keyboard', async () => {
        const user = userEvent.setup();
        const onSort = vi.fn();

        const SortDemo = () => {
            const [direction, setDirection] = useState<'asc' | 'desc' | undefined>();

            return (
                <Table>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Header>
                                <Table.Row>
                                    <Table.HeaderCell
                                        sortable
                                        sortDirection={direction}
                                        onSort={next => {
                                            onSort(next);
                                            setDirection(next);
                                        }}
                                    >
                                        Name
                                    </Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );
        };

        render(<SortDemo />);

        const header = screen.getByRole('columnheader', { name: 'Name' });
        const sortButton = screen.getByRole('button', { name: 'Name' });

        sortButton.focus();
        await user.keyboard('{Enter}');
        expect(onSort).toHaveBeenLastCalledWith('asc');
        expect(header).toHaveAttribute('aria-sort', 'ascending');

        await user.keyboard(' ');
        expect(onSort).toHaveBeenLastCalledWith('desc');
        expect(header).toHaveAttribute('aria-sort', 'descending');

        await user.keyboard('{Enter}');
        expect(onSort).toHaveBeenLastCalledWith(undefined);
        expect(header).toHaveAttribute('aria-sort', 'none');
    });

    it('keeps aria-sort when the parent ignores onSort', async () => {
        const user = userEvent.setup();
        const onSort = vi.fn();

        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCell sortable onSort={onSort}>
                                    Name
                                </Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        const header = screen.getByRole('columnheader', { name: 'Name' });
        const sortButton = screen.getByRole('button', { name: 'Name' });

        await user.click(sortButton);
        expect(onSort).toHaveBeenCalledTimes(1);
        expect(onSort).toHaveBeenCalledWith('asc');
        expect(header).toHaveAttribute('aria-sort', 'none');

        sortButton.focus();
        await user.keyboard('{Enter}');
        expect(onSort).toHaveBeenCalledTimes(2);
        expect(header).toHaveAttribute('aria-sort', 'none');
    });

    it('applies size, block, and checkbox-column classes', () => {
        const { rerender } = render(
            <Table size="sm" hasChecked dataTestId="table">
                <span>rows</span>
            </Table>
        );

        const shell = screen.getByTestId('table');

        expect(shell).toHaveClass(shellStyles.sm);
        expect(shell).toHaveClass(shellStyles.block);
        expect(shell).toHaveClass(shellStyles.hasChecked);
        expect(shell).toHaveAttribute('data-has-checked');

        rerender(
            <Table block={false} dataTestId="table">
                <span>rows</span>
            </Table>
        );

        expect(screen.getByTestId('table')).not.toHaveClass(shellStyles.block);
        expect(screen.getByTestId('table')).not.toHaveAttribute('data-has-checked');
    });

    it('applies align and noWrap classes', () => {
        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCell align="end" noWrap dataTestId="head">
                                    Amount
                                </Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell align="center" noWrap dataTestId="cell">
                                    10
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByTestId('head')).toHaveClass(headerCellStyles.alignEnd, headerCellStyles.noWrap);
        expect(screen.getByTestId('cell')).toHaveClass(cellStyles.alignCenter, cellStyles.noWrap);
    });

    it('sets the cell width', () => {
        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCell width="8rem" dataTestId="head">
                                    Name
                                </Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell width="8rem" dataTestId="cell">
                                    Alice
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByTestId('head')).toHaveStyle({ width: '8rem' });
        expect(screen.getByTestId('cell')).toHaveStyle({ width: '8rem' });
    });

    it('assigns object ref', () => {
        const ref = createRef<HTMLDivElement>();

        render(
            <Table ref={ref} dataTestId="table">
                <span>rows</span>
            </Table>
        );

        expect(ref.current).toBe(screen.getByTestId('table'));
    });

    it('collapses ActionBar overflow into kebab popover', async () => {
        const user = userEvent.setup();
        const onEdit = vi.fn();
        const onDelete = vi.fn();

        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell utility>
                                    <Table.ActionBar
                                        dataTestId="actions"
                                        visibleCount={1}
                                        items={[
                                            { text: 'Edit', onClick: onEdit },
                                            { text: 'Delete', onClick: onDelete, danger: true },
                                        ]}
                                    />
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Ещё действия' }));
        await user.click(await screen.findByRole('button', { name: 'Delete' }));
        expect(onDelete).toHaveBeenCalledTimes(1);
    });

    it('wires checkbox selection with useTableRowSelection', async () => {
        const user = userEvent.setup();

        const SelectionDemo = () => {
            const ids = rows.map(r => r.id);
            const { isSelected, toggle, isAllSelected, isIndeterminate, setAllOnPage } = useTableRowSelection(ids);

            return (
                <Table hasChecked dataTestId="selection-table">
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Header>
                                <Table.Row>
                                    <Table.HeaderCheckboxCell
                                        checked={isAllSelected}
                                        indeterminate={isIndeterminate}
                                        onChange={setAllOnPage}
                                        aria-label="Select all"
                                    />
                                    <Table.HeaderCell>Name</Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                {rows.map(row => (
                                    <Table.Row key={row.id} checked={isSelected(row.id)}>
                                        <Table.CheckboxCell
                                            checked={isSelected(row.id)}
                                            onChange={() => toggle(row.id)}
                                            aria-label={`Select ${row.name}`}
                                            dataTestId={`select-${row.name}`}
                                        />
                                        <Table.Cell>{row.name}</Table.Cell>
                                    </Table.Row>
                                ))}
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );
        };

        render(<SelectionDemo />);

        expect(screen.getByTestId('select-Alice')).toHaveClass(checkboxCellStyles.root);

        await user.click(screen.getByRole('checkbox', { name: 'Select Alice' }));
        expect(screen.getByRole('checkbox', { name: 'Select Alice' })).toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'Select all' })).toBePartiallyChecked();

        await user.click(screen.getByRole('checkbox', { name: 'Select all' }));
        expect(screen.getByRole('checkbox', { name: 'Select Alice' })).toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'Select Bob' })).toBeChecked();
    });

    it('toggles row selection on a single cell click', async () => {
        const user = userEvent.setup();

        const SelectionDemo = () => {
            const ids = rows.map(r => r.id);
            const { isSelected, toggle, isAllSelected, setAllOnPage } = useTableRowSelection(ids);

            return (
                <Table hasChecked>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Header>
                                <Table.Row>
                                    <Table.HeaderCheckboxCell
                                        checked={isAllSelected}
                                        onChange={setAllOnPage}
                                        aria-label="Select all"
                                    />
                                    <Table.HeaderCell>Name</Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                {rows.map(row => (
                                    <Table.Row key={row.id} checked={isSelected(row.id)}>
                                        <Table.CheckboxCell
                                            checked={isSelected(row.id)}
                                            onChange={() => toggle(row.id)}
                                            aria-label={`Select ${row.name}`}
                                        />
                                        <Table.Cell>{row.name}</Table.Cell>
                                        <Table.Cell utility>
                                            <Table.ActionBar
                                                visibleCount={1}
                                                items={[{ text: 'Edit', onClick: () => undefined }]}
                                            />
                                        </Table.Cell>
                                    </Table.Row>
                                ))}
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );
        };

        render(<SelectionDemo />);

        await user.click(screen.getByText('Alice'));
        expect(screen.getByRole('checkbox', { name: 'Select Alice' })).toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'Select Bob' })).not.toBeChecked();

        await user.click(screen.getByText('Alice'));
        expect(screen.getByRole('checkbox', { name: 'Select Alice' })).not.toBeChecked();

        await user.click(screen.getAllByRole('button', { name: 'Edit' })[0]);
        expect(screen.getByRole('checkbox', { name: 'Select Alice' })).not.toBeChecked();

        await user.click(screen.getByText('Name'));
        expect(screen.getByRole('checkbox', { name: 'Select all' })).not.toBeChecked();
    });

    it('honors row onClick, preventDefault, and non-body rows for selection', async () => {
        const user = userEvent.setup();
        const onRowClick = vi.fn((event: { preventDefault: () => void }) => {
            event.preventDefault();
        });

        const SelectionDemo = () => {
            const ids = rows.map(r => r.id);
            const { isSelected, toggle } = useTableRowSelection(ids);

            return (
                <Table hasChecked>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Header>
                                <Table.Row dataTestId="header-row">
                                    <Table.HeaderCell>Name</Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                {rows.map(row => (
                                    <Table.Row
                                        key={row.id}
                                        checked={isSelected(row.id)}
                                        onClick={onRowClick}
                                        dataTestId={`row-${row.name}`}
                                    >
                                        <Table.CheckboxCell
                                            checked={isSelected(row.id)}
                                            onChange={() => toggle(row.id)}
                                            aria-label={`Select ${row.name}`}
                                        />
                                        <Table.Cell>{row.name}</Table.Cell>
                                    </Table.Row>
                                ))}
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );
        };

        render(<SelectionDemo />);

        await user.click(screen.getByText('Alice'));
        expect(onRowClick).toHaveBeenCalled();
        expect(screen.getByRole('checkbox', { name: 'Select Alice' })).not.toBeChecked();

        await user.click(screen.getByTestId('header-row'));
        expect(screen.getByRole('checkbox', { name: 'Select Alice' })).not.toBeChecked();
    });

    it('skips selection when the click target is interactive', async () => {
        const user = userEvent.setup();

        const SelectionDemo = () => {
            const ids = rows.map(r => r.id);
            const { isSelected, toggle } = useTableRowSelection(ids);

            return (
                <Table hasChecked>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Body>
                                {rows.map(row => (
                                    <Table.Row key={row.id} checked={isSelected(row.id)}>
                                        <Table.CheckboxCell
                                            checked={isSelected(row.id)}
                                            onChange={() => toggle(row.id)}
                                            aria-label={`Select ${row.name}`}
                                        />
                                        <Table.Cell>{row.name}</Table.Cell>
                                        <Table.Cell>
                                            <a href="#edit">Open</a>
                                        </Table.Cell>
                                    </Table.Row>
                                ))}
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );
        };

        render(<SelectionDemo />);

        await user.click(screen.getAllByRole('link', { name: 'Open' })[0]);
        expect(screen.getByRole('checkbox', { name: 'Select Alice' })).not.toBeChecked();
    });

    it('keeps Footer outside Loader veil when composed by the app', () => {
        renderWithProvider(
            <Table>
                <Table.Scroll>
                    <Loader active dataTestId="table-loader">
                        <Table.Table>
                            <Table.Header>
                                <Table.Row>
                                    <Table.HeaderCell>Name</Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                <Table.Row>
                                    <Table.Cell>Alice</Table.Cell>
                                </Table.Row>
                            </Table.Body>
                        </Table.Table>
                    </Loader>
                </Table.Scroll>
                <Table.Footer dataTestId="table-footer">status</Table.Footer>
            </Table>
        );

        const loader = screen.getByTestId('table-loader');
        expect(loader).toContainElement(screen.getByText('Alice'));
        expect(loader.querySelector('table')).toBeInTheDocument();
        expect(screen.getByRole('status')).toBeInTheDocument();
        expect(screen.getByTestId('table-footer')).toBeInTheDocument();
        expect(loader).not.toContainElement(screen.getByTestId('table-footer'));
    });

    it('throws when context consumers render outside Table', () => {
        expect(() =>
            render(
                <table>
                    <tbody>
                        <tr>
                            <Table.CheckboxCell checked={false} onChange={() => undefined} aria-label="Select" />
                        </tr>
                    </tbody>
                </table>
            )
        ).toThrow(/must be used within/);
    });

    it('maps ActionBar buttons to md size when Table size is lg', async () => {
        const user = userEvent.setup();
        const onDelete = vi.fn();

        render(
            <Table size="lg">
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell utility>
                                    <Table.ActionBar
                                        visibleCount={1}
                                        items={[
                                            { text: 'Edit', onClick: () => undefined },
                                            { text: 'Delete', onClick: onDelete, danger: true },
                                        ]}
                                    />
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument();
        await user.click(screen.getByRole('button', { name: 'Ещё действия' }));
        await user.click(await screen.findByRole('button', { name: 'Delete' }));
        expect(onDelete).toHaveBeenCalledTimes(1);
    });

    it('renders ActionBar without overflow when all items are visible', () => {
        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell utility>
                                    <Table.ActionBar
                                        visibleCount={2}
                                        items={[
                                            { key: 'edit', text: 'Edit', onClick: () => undefined },
                                            { key: 'copy', text: 'Copy', onClick: () => undefined },
                                        ]}
                                    />
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Copy' })).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Ещё действия' })).not.toBeInTheDocument();
    });

    it('stops row click when checkbox cells are clicked', async () => {
        const user = userEvent.setup();
        const onRowClick = vi.fn();
        const onHeaderCellClick = vi.fn();
        const onCellClick = vi.fn();

        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCheckboxCell
                                    checked={false}
                                    onChange={() => undefined}
                                    aria-label="Select all"
                                    onClick={onHeaderCellClick}
                                    dataTestId="header-check"
                                />
                                <Table.HeaderCell>Name</Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            <Table.Row onClick={onRowClick} dataTestId="clickable-row">
                                <Table.CheckboxCell
                                    checked={false}
                                    onChange={() => undefined}
                                    aria-label="Select Alice"
                                    onClick={onCellClick}
                                    dataTestId="row-check"
                                />
                                <Table.Cell>Alice</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        await user.click(screen.getByTestId('header-check'));
        expect(onHeaderCellClick).toHaveBeenCalledTimes(1);

        await user.click(screen.getByTestId('row-check'));
        expect(onCellClick).toHaveBeenCalledTimes(1);
        expect(onRowClick).not.toHaveBeenCalled();
    });

    it('marks non-sticky footer and clickable row without bottom border', async () => {
        const user = userEvent.setup();
        const onRowClick = vi.fn();

        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row onClick={onRowClick} bottomBorder={false} dataTestId="click-row">
                                <Table.Cell>Alice</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
                <Table.Footer sticky={false} dataTestId="non-sticky-footer">
                    footer
                </Table.Footer>
            </Table>
        );

        const row = screen.getByTestId('click-row');
        expect(row).toHaveAttribute('data-clickable');
        expect(row).toHaveAttribute('tabIndex', '0');
        expect(row).toHaveAttribute('data-bottom-border', 'false');

        await user.click(row);
        expect(onRowClick).toHaveBeenCalledTimes(1);

        const footer = screen.getByTestId('non-sticky-footer');
        expect(footer).not.toHaveAttribute('data-sticky');
    });

    it('opens a header filter and toggles sort inside the drop', async () => {
        const user = userEvent.setup();
        const onSort = vi.fn();

        const FilterDemo = () => {
            const [direction, setDirection] = useState<'asc' | 'desc' | undefined>();

            return (
                <Table>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Header>
                                <Table.Row>
                                    <Table.HeaderCell
                                        sortable
                                        sortDirection={direction}
                                        onSort={next => {
                                            onSort(next);
                                            setDirection(next);
                                        }}
                                        filter={<span>Query</span>}
                                    >
                                        Status
                                    </Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );
        };

        renderWithProvider(<FilterDemo />);

        const trigger = screen.getByRole('button', { name: 'Status' });
        expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
        expect(trigger.querySelector('[data-trigger-chevron]')).not.toBeNull();
        expect(trigger.querySelector('[data-active]')).toBeNull();

        await user.click(trigger);

        const dialog = screen.getByRole('dialog');
        expect(dialog).toHaveTextContent('Query');
        expect(dialog.textContent?.indexOf('Query')).toBeLessThan(dialog.textContent?.indexOf('По возрастанию') ?? -1);
        expect(trigger).toHaveAttribute('data-open');

        const ascending = screen.getByRole('button', { name: 'По возрастанию' });
        await user.click(ascending);
        expect(onSort).toHaveBeenLastCalledWith('asc');
        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(trigger.querySelector('[data-sort-mark="asc"]')).not.toBeNull();
        expect(trigger.querySelector('[data-trigger-chevron]')).toBeNull();

        await user.click(ascending);
        expect(onSort).toHaveBeenLastCalledWith('asc');

        const descending = screen.getByRole('button', { name: 'По убыванию' });
        await user.click(descending);
        expect(onSort).toHaveBeenLastCalledWith('desc');
        expect(trigger.querySelector('[data-sort-mark="desc"]')).not.toBeNull();
        expect(trigger.querySelector('[data-sort-mark="asc"]')).toBeNull();
        expect(ascending).not.toHaveAttribute('aria-pressed');
        expect(descending).not.toHaveAttribute('aria-pressed');

        await user.click(document.body);

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('marks the filter icon when filterActive', () => {
        renderWithProvider(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCell filter={<span>Query</span>} filterActive>
                                    Status
                                </Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        const trigger = screen.getByRole('button', { name: 'Status' });
        expect(trigger.querySelector('[data-active]')).not.toBeNull();
        expect(trigger.querySelector('[data-trigger-chevron]')).toBeNull();
    });

    it('has no axe violations in the default state and on a disabled row', async () => {
        const { container, unmount } = render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCell>Name</Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell>Alice</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(await axe(container)).toHaveNoViolations();
        unmount();

        const disabled = render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row disabled>
                                <Table.Cell>Alice</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(await axe(disabled.container)).toHaveNoViolations();
    });

    it('expands a row without toggling its checkbox', async () => {
        const user = userEvent.setup();

        const Demo = () => {
            const ids = rows.map(row => row.id);
            const { isSelected, toggle } = useTableRowSelection(ids);
            const [open, setOpen] = useState(false);
            const row = rows[0];

            return (
                <Table hasChecked>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Body>
                                <Table.Row checked={isSelected(row.id)}>
                                    <Table.CheckboxCell
                                        checked={isSelected(row.id)}
                                        onChange={() => toggle(row.id)}
                                        aria-label={`Select ${row.name}`}
                                    />
                                    <Table.Cell utility>
                                        <Table.Expand
                                            expanded={open}
                                            onExpandedChange={setOpen}
                                            controls="order-lines"
                                            label="Line items"
                                        />
                                    </Table.Cell>
                                    <Table.Cell>{row.name}</Table.Cell>
                                </Table.Row>
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );
        };

        render(<Demo />);

        const chevron = screen.getByRole('button', { name: 'Line items' });

        expect(chevron).toHaveAttribute('aria-expanded', 'false');
        expect(chevron).toHaveAttribute('aria-controls', 'order-lines');

        await user.click(chevron);

        expect(chevron).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByRole('checkbox', { name: 'Select Alice' })).not.toBeChecked();
    });

    it('does not expand a row from a disabled chevron', async () => {
        const user = userEvent.setup();
        const onExpandedChange = vi.fn();

        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell utility>
                                    <Table.Expand
                                        expanded={false}
                                        onExpandedChange={onExpandedChange}
                                        disabled
                                        label="Line items"
                                    />
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        await user.click(screen.getByRole('button', { name: 'Line items' }));

        expect(onExpandedChange).not.toHaveBeenCalled();
    });

    it('renders a nested table in the detail row', () => {
        render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Detail id="order-lines" colSpan={3} dataTestId="detail">
                                <Table nested dataTestId="nested">
                                    <Table.Scroll>
                                        <Table.Table>
                                            <Table.Body>
                                                <Table.Row>
                                                    <Table.Cell>SKU-1</Table.Cell>
                                                </Table.Row>
                                            </Table.Body>
                                        </Table.Table>
                                    </Table.Scroll>
                                </Table>
                            </Table.Detail>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        const detail = screen.getByTestId('detail');

        expect(detail).toHaveAttribute('data-detail');
        expect(detail.querySelector('td')).toHaveAttribute('colspan', '3');
        expect(screen.getByText('SKU-1')).toBeInTheDocument();
        expect(screen.getByTestId('nested')).toHaveAttribute('data-nested');
    });

    it('marks a nested table shell', () => {
        render(
            <Table nested dataTestId="nested">
                <Table.Scroll>
                    <Table.Table>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell>SKU-1</Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByTestId('nested')).toHaveAttribute('data-nested');
    });

    it('has no axe violations on an expanded row', async () => {
        const { container } = render(
            <Table>
                <Table.Scroll>
                    <Table.Table>
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCell>Order</Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell utility>
                                    <Table.Expand
                                        expanded
                                        controls="order-lines"
                                        onExpandedChange={() => undefined}
                                        label="Line items"
                                    />
                                </Table.Cell>
                                <Table.Cell>ORD-1042</Table.Cell>
                            </Table.Row>
                            <Table.Detail id="order-lines" colSpan={2}>
                                <Table nested>
                                    <Table.Scroll>
                                        <Table.Table>
                                            <Table.Body>
                                                <Table.Row>
                                                    <Table.Cell>SKU-1</Table.Cell>
                                                </Table.Row>
                                            </Table.Body>
                                        </Table.Table>
                                    </Table.Scroll>
                                </Table>
                            </Table.Detail>
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        expect(screen.getByRole('button', { name: 'Line items' })).toHaveAttribute('aria-expanded', 'true');
        expect(await axe(container)).toHaveNoViolations();
    });

    describe('Detail', () => {
        type TResizeCallback = () => void;
        const resizeObservers = new Map<Element, TResizeCallback[]>();

        // jsdom: no layout — widths come from data-w / data-cw, see story `Nested`.
        const mockLayout = () => {
            const widthSpy = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockImplementation(function getWidth(
                this: HTMLElement
            ) {
                if (this.tagName === 'TD' && this.parentElement?.hasAttribute('data-detail')) return 1000;

                return Number(this.dataset.w ?? 0);
            });
            const clientSpy = vi
                .spyOn(Element.prototype, 'clientWidth', 'get')
                .mockImplementation(function getClientWidth(this: Element) {
                    return this instanceof HTMLElement ? Number(this.dataset.cw ?? 0) : 0;
                });

            return () => {
                widthSpy.mockRestore();
                clientSpy.mockRestore();
            };
        };

        const stubResizeObserver = () => {
            resizeObservers.clear();
            vi.stubGlobal(
                'ResizeObserver',
                class {
                    constructor(private readonly callback: () => void) {}

                    observe = (target: Element) => {
                        resizeObservers.set(target, [...(resizeObservers.get(target) ?? []), this.callback]);
                    };

                    unobserve = vi.fn();

                    disconnect = vi.fn();
                }
            );
        };

        /** Fire only the observers that watch this element. */
        const resize = (target: Element) => act(() => resizeObservers.get(target)?.forEach(callback => callback()));

        const OrdersTable = ({
            detail,
            header = true,
            extraColumn = false,
        }: {
            detail: ReactNode;
            header?: boolean;
            extraColumn?: boolean;
        }) => (
            <Table>
                {/* jsdom: no layout — computed `overflow` is not split into `overflowX`, see story `Nested`. */}
                <Table.Scroll style={{ overflowX: 'auto' }} data-cw="640" dataTestId="scroll">
                    <Table.Table>
                        {header ? (
                            <Table.Header>
                                <Table.Row>
                                    <Table.HeaderCell utility data-w="40" />
                                    <Table.HeaderCell data-w="200">Order</Table.HeaderCell>
                                    <Table.HeaderCell colSpan={2}>City</Table.HeaderCell>
                                    {extraColumn ? <Table.HeaderCell>Status</Table.HeaderCell> : null}
                                </Table.Row>
                            </Table.Header>
                        ) : null}
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell utility data-w="40" />
                                <Table.Cell>ORD-1042</Table.Cell>
                                <Table.Cell>Moscow</Table.Cell>
                                <Table.Cell>Center</Table.Cell>
                                {extraColumn ? <Table.Cell>New</Table.Cell> : null}
                            </Table.Row>
                            {detail}
                        </Table.Body>
                    </Table.Table>
                </Table.Scroll>
            </Table>
        );

        const getContent = () => screen.getByTestId('detail').querySelector('td')!.firstElementChild as HTMLElement;

        it('spans the detail row across the header columns', () => {
            render(
                <OrdersTable
                    detail={
                        <Table.Detail id="lines" dataTestId="detail">
                            Lines
                        </Table.Detail>
                    }
                />
            );

            expect(screen.getByTestId('detail').querySelector('td')).toHaveAttribute('colspan', '4');
        });

        it('spans the detail row across the first data row without a header', () => {
            render(
                <OrdersTable
                    header={false}
                    detail={
                        <Table.Detail id="lines" dataTestId="detail">
                            Lines
                        </Table.Detail>
                    }
                />
            );

            expect(screen.getByTestId('detail').querySelector('td')).toHaveAttribute('colspan', '4');
        });

        it('updates the detail span when a column is added', async () => {
            // The same element: a memoized detail does not re-render when the header changes.
            const detail = (
                <Table.Detail id="lines" dataTestId="detail">
                    Lines
                </Table.Detail>
            );
            const { rerender } = render(<OrdersTable detail={detail} />);

            expect(screen.getByTestId('detail').querySelector('td')).toHaveAttribute('colspan', '4');

            rerender(<OrdersTable detail={detail} extraColumn />);

            await waitFor(() =>
                expect(screen.getByTestId('detail').querySelector('td')).toHaveAttribute('colspan', '5')
            );
        });

        it('renders the detail only while expanded', () => {
            const detail = (expanded: boolean) => (
                <Table.Detail id="lines" expanded={expanded} dataTestId="detail">
                    Lines
                </Table.Detail>
            );
            const { rerender } = render(<OrdersTable detail={detail(false)} />);

            expect(screen.queryByTestId('detail')).not.toBeInTheDocument();
            expect(screen.queryByText('Lines')).not.toBeInTheDocument();

            rerender(<OrdersTable detail={detail(true)} />);

            expect(screen.getByTestId('detail')).toHaveTextContent('Lines');
        });

        it('keeps a collapsed detail mounted and hidden', () => {
            const detail = (expanded: boolean) => (
                <Table.Detail id="lines" expanded={expanded} keepMounted dataTestId="detail">
                    <button type="button">Reload</button>
                </Table.Detail>
            );
            const { rerender } = render(<OrdersTable detail={detail(false)} />);

            expect(screen.getByTestId('detail')).toHaveAttribute('id', 'lines');
            expect(screen.getByTestId('detail')).toHaveAttribute('hidden');
            expect(screen.getByText('Reload')).not.toBeVisible();

            rerender(<OrdersTable detail={detail(true)} />);

            expect(screen.getByTestId('detail')).not.toHaveAttribute('hidden');
            expect(screen.getByRole('button', { name: 'Reload' })).toBeVisible();
        });

        it('links the chevron to the detail row it opens', async () => {
            const user = userEvent.setup();

            const Demo = () => {
                const [open, setOpen] = useState(false);

                return (
                    <Table>
                        <Table.Scroll>
                            <Table.Table>
                                <Table.Body>
                                    <Table.Row>
                                        <Table.Cell utility>
                                            <Table.Expand
                                                expanded={open}
                                                onExpandedChange={setOpen}
                                                controls="order-lines"
                                                label="Line items"
                                            />
                                        </Table.Cell>
                                        <Table.Cell>ORD-1042</Table.Cell>
                                    </Table.Row>
                                    <Table.Detail id="order-lines" expanded={open}>
                                        SKU-1
                                    </Table.Detail>
                                </Table.Body>
                            </Table.Table>
                        </Table.Scroll>
                    </Table>
                );
            };

            render(<Demo />);

            const chevron = screen.getByRole('button', { name: 'Line items' });

            expect(chevron).toHaveAttribute('aria-expanded', 'false');
            expect(document.getElementById('order-lines')).toBeNull();

            await user.click(chevron);

            expect(chevron).toHaveAttribute('aria-expanded', 'true');
            expect(document.getElementById(chevron.getAttribute('aria-controls')!)).toHaveTextContent('SKU-1');
        });

        it('indents the detail by the leading utility columns', () => {
            const restore = mockLayout();

            render(
                <Table>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Header>
                                <Table.Row>
                                    <Table.HeaderCell utility data-w="40" />
                                    <Table.HeaderCell utility data-w="32" />
                                    <Table.HeaderCell data-w="200">Order</Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                <Table.Detail id="lines" dataTestId="detail">
                                    Lines
                                </Table.Detail>
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );

            expect(getContent().style.getPropertyValue('--aui-table-detail-indent')).toBe('72px');
            restore();
        });

        it.each([
            ['none', '0px'],
            [24, '24px'],
            ['2rem', '2rem'],
        ] as const)('sets the detail indent from the indent prop: %s', (indent, expected) => {
            const restore = mockLayout();

            render(
                <OrdersTable
                    detail={
                        <Table.Detail id="lines" indent={indent} dataTestId="detail">
                            Lines
                        </Table.Detail>
                    }
                />
            );

            expect(getContent().style.getPropertyValue('--aui-table-detail-indent')).toBe(expected);
            restore();
        });

        it('sizes the detail content to the scroll area', () => {
            const restore = mockLayout();
            stubResizeObserver();

            render(
                <OrdersTable
                    detail={
                        <Table.Detail id="lines" dataTestId="detail">
                            Lines
                        </Table.Detail>
                    }
                />
            );

            expect(getContent().style.getPropertyValue('--aui-table-detail-width')).toBe('640px');

            screen.getByTestId('scroll').dataset.cw = '480';
            resize(screen.getByTestId('scroll'));

            expect(getContent().style.getPropertyValue('--aui-table-detail-width')).toBe('480px');
            vi.unstubAllGlobals();
            restore();
        });

        it('names the detail content as a region', () => {
            render(
                <OrdersTable
                    detail={
                        <Table.Detail id="lines" label="Order lines">
                            SKU-1
                        </Table.Detail>
                    }
                />
            );

            expect(screen.getByRole('region', { name: 'Order lines' })).toHaveTextContent('SKU-1');
        });

        it('keeps arbitrary detail content in the tab order', async () => {
            const user = userEvent.setup();

            render(
                <OrdersTable
                    detail={
                        <Table.Detail id="lines">
                            <button type="button">Reload</button>
                            <input aria-label="Comment" />
                        </Table.Detail>
                    }
                />
            );

            await user.tab();
            expect(screen.getByRole('button', { name: 'Reload' })).toHaveFocus();

            await user.tab();
            expect(screen.getByRole('textbox', { name: 'Comment' })).toHaveFocus();
        });

        it('has no axe violations on a collapsed detail', async () => {
            const { container } = render(
                <Table>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Header>
                                <Table.Row>
                                    <Table.HeaderCell>Order</Table.HeaderCell>
                                    <Table.HeaderCell>Lines</Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                <Table.Row>
                                    <Table.Cell>ORD-1042</Table.Cell>
                                    <Table.Cell>
                                        <Table.Expand
                                            expanded={false}
                                            controls="order-lines"
                                            onExpandedChange={() => undefined}
                                            label="Line items"
                                        />
                                    </Table.Cell>
                                </Table.Row>
                                <Table.Detail id="order-lines" expanded={false} keepMounted label="Order lines">
                                    SKU-1
                                </Table.Detail>
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );

            expect(document.getElementById('order-lines')).toHaveAttribute('hidden');
            expect(await axe(container)).toHaveNoViolations();
        });

        it('keeps nested pin offsets when the outer table lays out', () => {
            const nestedTable = (
                <Table nested>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Header>
                                <Table.Row>
                                    <Table.HeaderCell pin="start" dataTestId="nested-head">
                                        SKU
                                    </Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                <Table.Row>
                                    <Table.Cell pin="start" dataTestId="nested-cell">
                                        SKU-1
                                    </Table.Cell>
                                </Table.Row>
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );
            const { rerender } = render(
                <OrdersTable
                    detail={
                        <Table.Detail id="lines" colSpan={4}>
                            {nestedTable}
                        </Table.Detail>
                    }
                />
            );

            expect(screen.getByTestId('nested-head').style.left).toBe('0px');
            expect(screen.getByTestId('nested-cell').style.left).toBe('0px');

            rerender(
                <OrdersTable
                    extraColumn
                    detail={
                        <Table.Detail id="lines" colSpan={5}>
                            {nestedTable}
                        </Table.Detail>
                    }
                />
            );

            expect(screen.getByTestId('nested-cell').style.left).toBe('0px');
        });

        it('ignores the detail row when measuring pinned columns', () => {
            const restore = mockLayout();

            render(
                <Table>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Body>
                                <Table.Detail id="summary" colSpan={2}>
                                    Summary
                                </Table.Detail>
                                <Table.Row>
                                    <Table.Cell pin="start" data-w="100">
                                        ORD-1042
                                    </Table.Cell>
                                    <Table.Cell pin="start" data-w="50" dataTestId="second">
                                        Moscow
                                    </Table.Cell>
                                </Table.Row>
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );

            expect(screen.getByTestId('second').style.left).toBe('100px');
            restore();
        });

        it('marks zebra on its own table only', () => {
            const { container } = render(
                <Table zebra>
                    <Table.Scroll>
                        <Table.Table>
                            <Table.Body>
                                <Table.Row>
                                    <Table.Cell>ORD-1042</Table.Cell>
                                </Table.Row>
                                <Table.Detail id="lines" colSpan={1}>
                                    <Table nested>
                                        <Table.Scroll>
                                            <Table.Table>
                                                <Table.Body>
                                                    <Table.Row>
                                                        <Table.Cell>SKU-1</Table.Cell>
                                                    </Table.Row>
                                                </Table.Body>
                                            </Table.Table>
                                        </Table.Scroll>
                                    </Table>
                                </Table.Detail>
                            </Table.Body>
                        </Table.Table>
                    </Table.Scroll>
                </Table>
            );

            const [outer, nested] = container.querySelectorAll('table');

            expect(outer).toHaveAttribute('data-zebra');
            expect(nested).not.toHaveAttribute('data-zebra');
        });

        describe('animation', () => {
            const getCollapse = () =>
                screen.getByTestId('detail').querySelector<HTMLElement>(`.${detailStyles.collapse}`)!;

            const endTransition = (target: Element, propertyName = 'grid-template-rows') => {
                // jsdom has no TransitionEvent: build the event by hand.
                const event = new Event('transitionend', { bubbles: true });
                Object.assign(event, { propertyName });
                act(() => {
                    target.dispatchEvent(event);
                });
            };

            const detail = (expanded: boolean, keepMounted = false) => (
                <Table.Detail id="lines" expanded={expanded} keepMounted={keepMounted} dataTestId="detail">
                    <button type="button">Reload</button>
                </Table.Detail>
            );

            const stubReducedMotion = (reduced: boolean) => {
                vi.stubGlobal(
                    'matchMedia',
                    (query: string) =>
                        ({
                            matches: reduced && query.includes('prefers-reduced-motion'),
                            media: query,
                            addEventListener: vi.fn(),
                            removeEventListener: vi.fn(),
                        }) as unknown as MediaQueryList
                );
            };

            // jsdom loads no CSS and reports `0s`: give the collapse wrapper the duration the stylesheet sets.
            let transitionDuration = '200ms';

            beforeEach(() => {
                transitionDuration = '200ms';
                const original = window.getComputedStyle.bind(window);
                vi.spyOn(window, 'getComputedStyle').mockImplementation((element, pseudo) => {
                    const style = original(element, pseudo);

                    if (!(element instanceof HTMLElement) || !element.className.includes(detailStyles.collapse)) {
                        return style;
                    }

                    return new Proxy(style, {
                        get: (target, key) =>
                            key === 'transitionDuration' ? transitionDuration : Reflect.get(target, key, target),
                    });
                });
            });

            afterEach(() => {
                vi.unstubAllGlobals();
                vi.useRealTimers();
                vi.restoreAllMocks();
            });

            it('keeps a closing detail in the DOM until the transition ends', () => {
                const { rerender } = render(<OrdersTable detail={detail(true)} />);

                rerender(<OrdersTable detail={detail(false)} />);

                expect(screen.getByTestId('detail')).toHaveAttribute('data-state', 'closed');
                expect(getCollapse()).toHaveAttribute('data-animating');
                expect(screen.getByRole('button', { name: 'Reload' })).toBeInTheDocument();

                endTransition(getCollapse());

                expect(screen.queryByTestId('detail')).not.toBeInTheDocument();
            });

            it('ignores other transitions while a detail closes', () => {
                const { rerender } = render(<OrdersTable detail={detail(true)} />);

                rerender(<OrdersTable detail={detail(false)} />);
                endTransition(getCollapse(), 'opacity');
                endTransition(screen.getByRole('button', { name: 'Reload' }));

                expect(screen.getByTestId('detail')).toBeInTheDocument();

                endTransition(getCollapse());

                expect(screen.queryByTestId('detail')).not.toBeInTheDocument();
            });

            it('removes a closing detail when the transition never ends', () => {
                vi.useFakeTimers();
                const { rerender } = render(<OrdersTable detail={detail(true)} />);

                rerender(<OrdersTable detail={detail(false)} />);
                act(() => {
                    vi.advanceTimersByTime(100);
                });

                expect(screen.getByTestId('detail')).toBeInTheDocument();

                act(() => {
                    vi.advanceTimersByTime(1000);
                });

                expect(screen.queryByTestId('detail')).not.toBeInTheDocument();
            });

            it('hides a closing keepMounted detail after the transition ends', () => {
                const { rerender } = render(<OrdersTable detail={detail(true, true)} />);

                rerender(<OrdersTable detail={detail(false, true)} />);

                expect(screen.getByTestId('detail')).not.toHaveAttribute('hidden');

                endTransition(getCollapse());

                expect(screen.getByTestId('detail')).toHaveAttribute('hidden');
                expect(screen.getByText('Reload')).toBeInTheDocument();
            });

            it('turns a closing detail around when it opens again', () => {
                const { rerender } = render(<OrdersTable detail={detail(true)} />);

                rerender(<OrdersTable detail={detail(false)} />);
                rerender(<OrdersTable detail={detail(true)} />);

                expect(screen.getByTestId('detail')).toHaveAttribute('data-state', 'open');

                // The close transition was cancelled by the browser; a late end must not remove the row.
                endTransition(getCollapse());

                expect(screen.getByTestId('detail')).toBeInTheDocument();
                expect(getCollapse()).not.toHaveAttribute('data-animating');

                rerender(<OrdersTable detail={detail(false)} />);
                endTransition(getCollapse());

                expect(screen.queryByTestId('detail')).not.toBeInTheDocument();
            });

            it('opens a closed detail with a transition', () => {
                const { rerender } = render(<OrdersTable detail={detail(false)} />);

                rerender(<OrdersTable detail={detail(true)} />);

                expect(screen.getByTestId('detail')).toHaveAttribute('data-state', 'open');
                expect(getCollapse()).toHaveAttribute('data-animating');

                endTransition(getCollapse());

                expect(getCollapse()).not.toHaveAttribute('data-animating');
                expect(screen.getByRole('button', { name: 'Reload' })).toBeVisible();
            });

            it('does not animate a detail that mounts open', () => {
                render(<OrdersTable detail={detail(true)} />);

                expect(screen.getByTestId('detail')).toHaveAttribute('data-state', 'open');
                expect(getCollapse()).not.toHaveAttribute('data-animating');
            });

            it('opens and closes at once under reduced motion', () => {
                stubReducedMotion(true);
                const { rerender } = render(<OrdersTable detail={detail(false)} />);

                rerender(<OrdersTable detail={detail(true)} />);

                expect(screen.getByTestId('detail')).toHaveAttribute('data-state', 'open');
                expect(getCollapse()).not.toHaveAttribute('data-animating');

                rerender(<OrdersTable detail={detail(false)} />);

                expect(screen.queryByTestId('detail')).not.toBeInTheDocument();
            });

            it('closes at once when the transition duration is zero', () => {
                transitionDuration = '0s';
                const { rerender } = render(<OrdersTable detail={detail(true)} />);

                rerender(<OrdersTable detail={detail(false)} />);

                expect(screen.queryByTestId('detail')).not.toBeInTheDocument();
            });
        });
    });
});
