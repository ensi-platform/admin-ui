## Пример

```tsx
const [items, setItems] = useState([
    { id: 'name', label: 'Имя' },
    { id: 'city', label: 'Город' },
    { id: 'status', label: 'Статус' },
]);

<Sortable items={items} onReorder={ids => setItems(ids.map(id => items.find(item => item.id === id)!))} label="Колонки">
    {item => (
        <Sortable.Item id={item.id} textValue={item.label}>
            {item.label}
            <Sortable.Handle />
        </Sortable.Item>
    )}
</Sortable>;
```
