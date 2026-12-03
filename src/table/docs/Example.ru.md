## Пример

```tsx
const ids = pageRows.map(r => r.id);
const { isSelected, toggle, isAllSelected, isIndeterminate, setAllOnPage, clearAll } = useTableRowSelection(ids);

const onPageChange = (next: number) => {
    clearAll();
    setPage(next);
};

const onPageSizeChange = (size: number) => {
    clearAll();
    setPageSize(size);
    setPage(1);
};

<Table size="md" hasChecked>
    <Table.Scroll>
        <Loader active={isFetching}>
            <Table.Table>
                <Table.Header sticky>
                    <Table.Row>
                        <Table.HeaderCheckboxCell
                            checked={isAllSelected}
                            indeterminate={isIndeterminate}
                            onChange={setAllOnPage}
                            aria-label="Выбрать все"
                        />
                        <Table.HeaderCell pin="start" width={180} sortable sortDirection={sort} onSort={setSort}>
                            Имя
                        </Table.HeaderCell>
                        <Table.HeaderCell width={160}>Город</Table.HeaderCell>
                        <Table.HeaderCell width={140}>Статус</Table.HeaderCell>
                        <Table.HeaderCell width={180}>Менеджер</Table.HeaderCell>
                        <Table.HeaderCell width={160}>Склад</Table.HeaderCell>
                        <Table.HeaderCell width={180}>Канал</Table.HeaderCell>
                        <Table.HeaderCell numeric width={120}>
                            Сумма
                        </Table.HeaderCell>
                        <Table.HeaderCell pin="end" utility />
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {pageRows.map(row => (
                        <Table.Row key={row.id} checked={isSelected(row.id)}>
                            <Table.CheckboxCell
                                checked={isSelected(row.id)}
                                onChange={() => toggle(row.id)}
                                aria-label={`Выбрать ${row.name}`}
                            />
                            <Table.Cell pin="start" width={180}>
                                {row.name}
                            </Table.Cell>
                            <Table.Cell width={160}>{row.city}</Table.Cell>
                            <Table.Cell width={140}>{row.status}</Table.Cell>
                            <Table.Cell width={180}>{row.manager}</Table.Cell>
                            <Table.Cell width={160}>{row.warehouse}</Table.Cell>
                            <Table.Cell width={180}>{row.channel}</Table.Cell>
                            <Table.Cell numeric width={120}>
                                {row.amount}
                            </Table.Cell>
                            <Table.Cell pin="end" utility>
                                <Table.ActionBar visibleCount={0} items={[{ text: 'Изменить', onClick: () => {} }]} />
                            </Table.Cell>
                        </Table.Row>
                    ))}
                </Table.Body>
            </Table.Table>
        </Loader>
    </Table.Scroll>
    <Table.Footer>
        <Table.PageSize value={pageSize} onChange={onPageSizeChange} />
        <Table.Pagination
            page={page}
            pageCount={pageCount}
            onPageChange={onPageChange}
            from={from}
            to={to}
            total={total}
        />
    </Table.Footer>
</Table>;
```

```tsx
const [open, setOpen] = useState(false);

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
                            label="Позиции"
                        />
                    </Table.Cell>
                    <Table.Cell>Заказ 1042</Table.Cell>
                </Table.Row>
                <Table.Detail id="order-lines" expanded={open}>
                    <Table nested size="sm">
                        <Table.Scroll>
                            <Table.Table>
                                <Table.Body>
                                    <Table.Row>
                                        <Table.Cell>Артикул</Table.Cell>
                                        <Table.Cell numeric>2</Table.Cell>
                                    </Table.Row>
                                </Table.Body>
                            </Table.Table>
                        </Table.Scroll>
                    </Table>
                </Table.Detail>
            </Table.Body>
        </Table.Table>
    </Table.Scroll>
</Table>;
```
