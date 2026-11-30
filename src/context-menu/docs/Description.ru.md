Фиксированное меню у курсора (ПКМ / координаты): portal, закрытие снаружи, по Escape, при скролле страницы или контейнера и при resize окна.

```tsx
import { ContextMenu } from '@ensi-platform/admin-ui/context-menu';
```

## Когда использовать

- действия по правому клику на строке, пункте навигации, ячейке
- короткий список команд (закрепить, открыть в новой вкладке, удалить)
- не для меню от кнопки-триггера — см. `Popover`

`useRowMenu` хранит точку и строку. `openAt` берёт координаты нажатия. `openUnder` ставит меню под строкой. `RowMenu` рисует `ContextMenu` из этого состояния.

## API (кратко)

### ContextMenu

| Prop           | Значения             | По умолчанию | Описание                                |
| -------------- | -------------------- | ------------ | --------------------------------------- |
| `open`         | `boolean`            | `false`      | открыто ли меню                         |
| `x`            | `number`             | —            | позиция left (viewport, px)             |
| `y`            | `number`             | —            | позиция top (viewport, px)              |
| `onClose`      | `() => void`         | —            | закрытие (снаружи / Escape / скролл / resize) |
| `size`         | `sm` \| `md` \| `lg` | `md`         | размер                                  |
| `variant`      | `primary`            | `primary`    | визуальный вариант                      |
| `children`     | `ReactNode`          | —            | пункты `ContextMenu.Item` / `Separator` |
| `onMouseEnter` | `() => void`         | —            | наведение на поверхность меню           |
| `dataTestId`   | `string`             | —            | атрибут `data-test-id`                  |

### ContextMenu.Item

| Prop         | Значения    | По умолчанию | Описание               |
| ------------ | ----------- | ------------ | ---------------------- |
| `children`   | `ReactNode` | —            | подпись                |
| `icon`       | SVGR        | —            | иконка слева           |
| `hint`       | `string`    | —            | подсказка; открывается и у недоступного пункта |
| `disabled`   | `boolean`   | `false`      | недоступный пункт      |
| `variant`    | `primary` \| `danger` | `primary` | тон пункта        |
| `onClick`    | handler     | —            | действие               |
| `dataTestId` | `string`    | —            | атрибут `data-test-id` |

### ContextMenu.Separator

| Prop         | Значения | По умолчанию | Описание               |
| ------------ | -------- | ------------ | ---------------------- |
| `dataTestId` | `string` | —            | атрибут `data-test-id` |
