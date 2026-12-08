Императивный стек поверх `Modal` / `Drawer` через React Context.

```tsx
import { ModalProvider, ModalHub, useModal, useModalAsync } from '@ensi-platform/admin-ui/modal-hub';
```

## Когда использовать

- открыть окно из хелпера / меню / async-чанка без локального `useState`
- формы и подтверждения страницы — через стек (`useModal` / `useModalAsync`), а не локальный `useState` + условный рендер в `Page.tsx`

## API (кратко)

### ModalProvider / ModalHub

| API             | Описание                                                                  |
| --------------- | ------------------------------------------------------------------------- |
| `ModalProvider` | context-стор стека; mount один раз в root (отдельно от `AdminUiProvider`) |
| `ModalHub`      | рендер стека; один раз рядом с деревом приложения                         |

### useModal / useModalAsync

| API             | Аргументы                   | Возвращает                                                            |
| --------------- | --------------------------- | --------------------------------------------------------------------- |
| `useModal`      | `{ Component, props? }`     | `{ onOpenHandler, onCloseHandler }`                                   |
| `useModalAsync` | `{ loadComponent, props? }` | `{ onOpenHandler, onCloseHandler }` — lazy-загрузка и защита от гонок |

### IModalHubItemProps

Контракт компонента в стеке:

| Prop             | Значения                  | Описание                                            |
| ---------------- | ------------------------- | --------------------------------------------------- |
| `open`           | `boolean`                 | открыт ли                                           |
| `onOpenChange`   | `(open: boolean) => void` | смена состояния                                     |
| `onExitComplete` | `() => void`              | после анимации закрытия (нужен для снятия из стека) |

Закрытие — `onOpenChange(false)` (после успеха: `onSuccess: close`, где `close` из `useModalClose()` или колбэк мутации). Не оборачивайте `onOpenChange` в `next => !next && close()`: хаб сам ставит `open` в `false`.

Команды и `pending` — **внутри** диалога. Передайте в `Modal` проп `pending` и хабовские `open` / `onOpenChange` / `onExitComplete` без обёрток. Проп `pending` есть только у `Modal`; для `Drawer` и `BottomSheet` пока вручную `dismissable={!pending}`.
