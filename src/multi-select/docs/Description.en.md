Multi-select on React Aria `Select` (`selectionMode="multiple"`).

```tsx
import { MultiSelect, FormMultiSelect } from '@ensi-platform/admin-ui/multi-select';
```

## When to use

- several values from a dictionary / enum
- single value — see `Select`
- status in a table — see `Badge`

## API (short)

### MultiSelect

| Prop           | Values                                  | Default | Description                     |
| -------------- | --------------------------------------- | ------- | ------------------------------- |
| `options`      | `{ value, label, disabled?, prefix? }[]` | —       | options; `prefix` is a fixed-size visual |
| `value`        | `(string \| number)[]`                  | —       | controlled; `[]` after clear    |
| `defaultValue` | `(string \| number)[]`                  | —       | uncontrolled initial            |
| `onChange`     | `(value: (string \| number)[]) => void` | —       | selection change; `[]` on clear |
| `placeholder`  | `string`                                | —       | placeholder                     |
| `clear`        | `boolean`                               | `false` | clear entire selection          |
| `leftAddon`    | `ReactNode`                             | —       | slot before the tags            |
| `rightAddon`   | `ReactNode`                             | —       | slot after clear, before chevron |
| `size`         | `sm` \| `md` \| `lg`                    | `md`    | size                            |
| `invalid`      | `boolean`                               | `false` | invalid state                   |
| `disabled`     | `boolean`                               | `false` | disabled                        |
| `readOnly`     | `boolean`                               | `false` | visible and copyable, not editable |
| `dataTestId`   | `string`                                | —       | `data-test-id` for tests        |

Trigger shows tags with per-tag remove. No `as` / compound `Item`.

### FormMultiSelect

| Prop          | Values                          | Default | Description              |
| ------------- | ------------------------------- | ------- | ------------------------ |
| `name`        | `string`                        | —       | field name in `Form`     |
| `label`       | `ReactNode`                     | —       | `Field.Label`            |
| `hint`        | `ReactNode`                     | —       | hint under the control   |
| `options`     | `{ value, label, disabled?, prefix? }[]` | —       | options list             |
| `leftAddon`   | `ReactNode`                              | —       | slot before the tags     |
| `rightAddon`  | `ReactNode`                              | —       | slot after clear, before chevron |
| `placeholder` | `string`                        | —       | placeholder              |
| `clear`       | `boolean`                       | `false` | clear entire selection   |
| `size`        | `sm` \| `md` \| `lg`            | `md`    | size                     |
| `disabled`    | `boolean`                       | —       | disabled                 |
| `readOnly`    | `boolean`                       | —       | visible and copyable, not editable |
| `dataTestId`  | `string`                        | —       | `data-test-id` for tests |

Value / onChange / onBlur / validity come from `Form`.
