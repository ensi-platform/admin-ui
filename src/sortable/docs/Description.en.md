A sortable list: drag the handle to change item order.

```tsx
import { Sortable } from '@ensi-platform/admin-ui/sortable';
```

## When to use

- user-defined order of columns, fields, or steps
- not for file upload — see `Dropzone`
- not for showing and hiding table columns — see `ArrangementSettings`

## API (short)

| Prop         | Values                    | Default | Description                                                          |
| ------------ | ------------------------- | ------- | -------------------------------------------------------------------- |
| `items`      | `{ id: string }[]`        | —       | items in the current order; extra fields stay on the caller's object |
| `onReorder`  | `(ids: string[]) => void` | —       | next id order after a drop                                           |
| `label`      | `string`                  | —       | accessible name of the list                                          |
| `disabled`   | `boolean`                 | `false` | the list cannot be dragged                                           |
| `dataTestId` | `string`                  | —       | `data-test-id` on the root                                           |

Slots: `Item` / `Handle`.

- `Item`: `id`, `textValue`, `disabled?`. `textValue` is the accessible row text
- `Handle` is the drag button. Its name comes from `labels.sortableReorder` (“Изменить порядок”). Without `AdminUiProvider` the same string is used
- Pointer and keyboard drags draw an insertion indicator. The preview is an elevated copy of the row (`--aui-sortable-preview-*`). The insertion line does not move rows. After the drop, rows slide into the new order; with `prefers-reduced-motion` they jump straight there
