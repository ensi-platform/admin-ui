Таблица списка: сортировка и фильтр колонки собраны внутри. Меню действий — `ContextMenu` рядом, его открывает сборка. Хром берётся из `Table`.

```tsx
import { ContextMenu } from '@ensi-platform/admin-ui/context-menu';
import { DataTable } from '@ensi-platform/admin-ui/data-table';
```

## Когда использовать

- список сущностей, где сортировка и фильтр колонки живут в шапке
- строка с меню действий
- голый хром без этой склейки — `Table`

## API (кратко)

| Prop           | Значения                | По умолчанию | Описание                             |
| -------------- | ----------------------- | ------------ | ------------------------------------ |
| `size`         | `sm` \| `md` \| `lg`    | `md`         | плотность строк                      |
| `block`        | `boolean`               | `true`       | ширина 100% родителя                 |
| `hasChecked`   | `boolean`               | `false`      | резерв под колонку чекбоксов         |
| `zebra`        | `boolean`               | `false`      | слабый фон чётных строк              |
| `nested`       | `boolean`               | `false`      | прозрачная оболочка внутри `Detail`  |
| `sort`         | `{ column, direction }` | —            | одна активная колонка                |
| `onSortChange` | функция                 | —            | следующая сортировка или `undefined` |
| `dataTestId`   | `string`                | —            | атрибут `data-test-id` для тестов    |

Слоты: `Header` / `Body` / `Footer` / `Row` / `Expand` / `Detail` / `Cell` / `HeaderCell` / `CheckboxCell` / `HeaderCheckboxCell` / `Filter` / `Actions` / `Pagination` / `PageSize`.

- Корень сам рисует область прокрутки и `<table>`. `Header` и `Body` внутри таблицы, `Footer` снаружи
- `HeaderCell`: `column` и `sortable`. Без `Filter` сортировка — нажатие по заголовку (`none` → `asc` → `desc` → `none`). Смена колонки сбрасывает предыдущую
- `Filter` — тело дропа внутри `HeaderCell`. `active` красит иконку. Нет слота — дропа нет. Если колонка `sortable`, пункты сортировки под фильтром
- `Cell` / `HeaderCell` `pin` и `Row` `pin` — как у `Table`. Ячейки чекбокса всегда липнут влево
- `Row` `onContextMenu` — правый клик, тот же проп, что у строки `Table`. Строка сама меню не открывает. `active` держит `--aui-table-bg-hover`, в том числе у выбранной строки, пока сборка держит меню открытым
- `Actions` — тихая кнопка «⋯» с `onClick`. Всегда видна, без заливки. Что открывать, решает сборка строки
- `useTableRowMenu` возвращает `renderUtility` (кнопка действий) и `onRowContextMenu`. Результат передаётся в `RowMenu` из `context-menu`
- `Pagination` и `PageSize` — как у `Table`, обычно внутри `Footer`
- `Expand` и `Detail` — те же части, что у `Table`. В `Detail` кладётся что угодно, в том числе `DataTable` с `nested`: у вложенной таблицы своя сортировка, выбор строк и `pin`
- части `DataTable` берутся из `Table` сами, кроме `Scroll` и `Table` (их рисует корень), `ActionBar` и `SortIndicator`. `Row` и `HeaderCell` — свои
