Single-select on React Aria `Select`.

```tsx
import { Select, FormSelect } from '@ensi-platform/admin-ui/select';
```

## When to use

- one value from a dictionary / enum
- multiple values — see `MultiSelect`
- filter-as-you-type — see `Autocomplete`

## API (short)

### Select

| Prop           | Values                                      | Default | Description                       |
| -------------- | ------------------------------------------- | ------- | --------------------------------- |
| `options`      | `{ value, label, disabled?, prefix? }[]`    | —       | options; `prefix` is a fixed-size visual |
| `value`        | `string \| number \| null`                  | —       | controlled; `null` after clear    |
| `defaultValue` | `string \| number \| null`                  | —       | uncontrolled initial              |
| `onChange`     | `(value: string \| number \| null) => void` | —       | selection change; `null` on clear |
| `placeholder`  | `string`                                    | —       | placeholder                       |
| `clear`        | `boolean`                                   | `false` | clear button                      |
| `leftAddon`    | `ReactNode`                                 | —       | slot before the value             |
| `rightAddon`   | `ReactNode`                                 | —       | slot after clear, before chevron  |
| `size`         | `sm` \| `md` \| `lg`                        | `md`    | size                              |
| `invalid`      | `boolean`                                   | `false` | invalid state                     |
| `disabled`     | `boolean`                                   | `false` | disabled                          |
| `readOnly`     | `boolean`                                   | `false` | value is visible and not editable; text selection applies to `Autocomplete` only |
| `dataTestId`   | `string`                                    | —       | `data-test-id` for tests          |

No `as`. A label addon opens the list. `Select.Addon capturePointer` keeps the click on the addon.

### FormSelect

| Prop          | Values                          | Default | Description                      |
| ------------- | ------------------------------- | ------- | -------------------------------- |
| `name`        | `string`                        | —       | field name in `Form`             |
| `label`       | `ReactNode`                     | —       | `Field.Label`                    |
| `hint`        | `ReactNode`                     | —       | hint under the control           |
| `options`     | `{ value, label, disabled?, prefix? }[]` | —       | options list                     |
| `leftAddon`   | `ReactNode`                              | —       | slot before the value            |
| `rightAddon`  | `ReactNode`                              | —       | slot after clear, before chevron |
| `placeholder` | `string`                        | —       | placeholder                      |
| `clear`       | `boolean`                       | `false` | clear button; writes `''` to RHF |
| `size`        | `sm` \| `md` \| `lg`            | `md`    | size                             |
| `disabled`    | `boolean`                       | —       | disabled                         |
| `readOnly`    | `boolean`                       | —       | value is visible and not editable (see `Select`) |
| `dataTestId`  | `string`                        | —       | `data-test-id` for tests         |

Value / onChange / onBlur / validity come from `Form`. Primitive `Select.onChange(null)` on clear; `FormSelect` writes `''` (handy for `z.string()`).
