A button with a tooltip. Without `hint` it is a plain `Button`. The tooltip also opens on a disabled button.

```tsx
import { ButtonHint } from '@ensi-platform/admin-ui/button-hint';
```

## When to use

- an action that needs one short explanation
- the explanation must stay available when the button is disabled

A button without an explanation is `Button`. A hint on other content is `Tooltip`.

## API (short)

`ButtonHint` takes every `Button` prop, plus:

| Prop   | Values   | Default | Description                                      |
| ------ | -------- | ------- | ------------------------------------------------ |
| `hint` | `string` | —       | tooltip text; omitted renders `Button` as-is    |

`size`, `variant`, `icon`, `disabled`, `loading`, and `dataTestId` match `Button`.
