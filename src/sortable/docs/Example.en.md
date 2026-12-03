## Example

```tsx
const [items, setItems] = useState([
    { id: 'name', label: 'Name' },
    { id: 'city', label: 'City' },
    { id: 'status', label: 'Status' },
]);

<Sortable items={items} onReorder={ids => setItems(ids.map(id => items.find(item => item.id === id)!))} label="Columns">
    {item => (
        <Sortable.Item id={item.id} textValue={item.label}>
            {item.label}
            <Sortable.Handle />
        </Sortable.Item>
    )}
</Sortable>;
```
