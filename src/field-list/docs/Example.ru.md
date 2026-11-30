## Пример

```tsx
<Form initialValues={{ phones: [''] }} onSubmit={save}>
    <FieldList name="phones" empty={() => ''} addLabel="Добавить" removeLabel="Удалить">
        {({ name }) => <FormInput name={name} label="Телефон" />}
    </FieldList>
</Form>
```
