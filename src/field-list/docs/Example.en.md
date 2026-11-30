## Example

```tsx
<Form initialValues={{ phones: [''] }} onSubmit={save}>
    <FieldList name="phones" empty={() => ''} addLabel="Add" removeLabel="Remove">
        {({ name }) => <FormInput name={name} label="Phone" />}
    </FieldList>
</Form>
```
