Modal dialog on React Aria `ModalOverlay` + `Dialog`.

```tsx
import { Modal } from '@ensi-platform/admin-ui/modal';
```

## When to use

- confirmation dialog / form over the page

## API (short)

| Prop                  | Values                    | Default   | Description                             |
| --------------------- | ------------------------- | --------- | --------------------------------------- |
| `open`                | `boolean`                 | —         | whether open (controlled only)          |
| `onOpenChange`        | `(open: boolean) => void` | —         | open state change                       |
| `onExitComplete`      | `() => void`              | —         | after close animation (for `ModalHub`)  |
| `size`                | `sm` \| `md` \| `lg`      | `md`      | dialog width; ignored when `fullscreen` |
| `fullscreen`          | `boolean`                 | `false`   | full viewport                           |
| `variant`             | `primary`                 | `primary` | visual variant                          |
| `dismissable`         | `boolean`                 | `true`    | close on outside click                  |
| `keyboardDismissable` | `boolean`                 | `true`    | close on Escape                         |
| `pending`             | `boolean`                 | `false`   | command running: dismiss and close icon disabled |
| `dataTestId`          | `string`                  | —         | `data-test-id` for tests                |

While `pending`, outside click and Escape do not close; `Modal.CloseButton` is disabled. Cancel and success — `useModalClose()` inside `Modal` (calls `onOpenChange(false)`).

Slots: `Modal.Header` / `Title` / `Body` / `Footer` / `CloseButton`. For `CloseButton` — `size`: `sm` \| `md` \| `lg` (default `md`; not tied to `Modal.size`).
