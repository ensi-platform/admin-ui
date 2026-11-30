A form list: one control per row, remove, and add. The array is `useFieldArray`.

```tsx
import { FieldList } from '@ensi-platform/admin-ui/field-list';
```

## When to use

- several values of the same kind in one form
- the screen passes the empty row and the row control
- button labels come from the screen

One field does not need a list. Use `FormInput` or another `Form*` control.

## API (short)

| Prop         | Values     | Default | Description                                      |
| ------------ | ---------- | ------- | ------------------------------------------------ |
| `name`       | `string`   | —       | field-array path                                 |
| `empty`      | `() => unknown` | —  | value appended on add                            |
| `children`   | function   | —       | row control; argument is `{ name }`              |
| `disabled`   | `boolean`  | `false` | disables add and remove                          |
| `min`        | `number`   | `1`     | remove stays off until there are more rows       |
| `addLabel`   | `string`   | —       | add button label                                 |
| `removeLabel`| `string`   | —       | remove button name                               |
| `dataTestId` | `string`   | —       | `data-test-id`                                   |

`FieldList` must sit inside `Form`. Add does not focus the new row. After add, the nearest scroll parent shifts by the height of the new row so the add button stays put.
