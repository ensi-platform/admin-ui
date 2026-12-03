Compound data-table chrome for admin lists.

```tsx
import { Table, useTableRowSelection } from '@ensi-platform/admin-ui/table';
```

## When to use

- entity lists (orders, products, …)

## API (short)

| Prop         | Values               | Default | Description                                                                                                                       |
| ------------ | -------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `size`       | `sm` \| `md` \| `lg` | `md`    | row density                                                                                                                       |
| `block`      | `boolean`            | `true`  | stretch to 100% of parent width                                                                                                   |
| `hasChecked` | `boolean`            | `false` | reserve layout for a leading checkbox column                                                                                      |
| `zebra`      | `boolean`            | `false` | subtle even-row background (checked / hover win; a checked row hovers with `--aui-table-bg-hover`). A `Detail` row is not counted |
| `nested`     | `boolean`            | `false` | transparent shell for a table inside `Detail`                                                                                     |
| `dataTestId` | `string`             | —       | `data-test-id` for tests                                                                                                          |

Slots: `Scroll` / `Table` / `Header` / `Body` / `Footer` / `Row` / `Expand` / `Detail` / `Cell` / `HeaderCell` / `CheckboxCell` / `HeaderCheckboxCell` / `ActionBar` / `SortIndicator` / `Pagination` / `PageSize`.

- `Scroll` — scroll area; `Footer` is a sibling (not inside `Table.Table` / `<table>`)
- `Table` — native `<table>`: only `Header` / `Body` / `Row` / cells
- `Header`: `sticky?`; `Footer`: `sticky?` (default `true`); left `PageSize`, right `Pagination`
- `Cell` / `HeaderCell`: `numeric?`, `align?`, `utility?`, `noWrap?`, `width?`, `pin?` (`start` | `end`); `HeaderCell` also has `sortable?`, `sortDirection?`, `onSort?`, `filter?`, `filterActive?`
- the same `pin` goes on every cell of that column, including the header. Several columns on one edge stack their offsets. Checkbox cells are always `start`. The edge seam shows only while that edge is stuck to the scroll area
- `Row`: `pin?` (`top` | `bottom`) for body rows. Several rows on one edge stack under the sticky header or up from the bottom of the scroll area. `active` keeps `--aui-table-bg-hover`, including on a checked row; the row does not open a menu
- `Expand` sits in a utility cell: `expanded`, `onExpandedChange`, a required `label`, optional `controls` and `disabled`. `controls` takes the `id` of the next `Detail` row
- `Detail` is the open row with any content: a `Table` or `DataTable` with `nested`, a form, text. `id` is required. `expanded` defaults to `true`, so a conditional render works too. `keepMounted` keeps a closed row in the DOM with `hidden`, set after the close animation ends
- `Detail` `colSpan` defaults to every column of the table: the first header row, or the first body row without a header. An explicit `colSpan` wins
- `Detail` `indent`: `auto` (default) is the width of the leading utility columns (checkbox, chevron), so the content lines up with the first data column; `none`; a number in px or a CSS length. The shift adds to the cell padding. `label` makes the content a `region` with that name
- `Detail` content sticks to the scroll area: it stays in place while the outer table scrolls sideways, its width is the visible area, and a nested table scrolls on its own. The component writes `--aui-table-detail-indent` and `--aui-table-detail-width`
- a nested table keeps its own zebra, `pin`, and seams. One nesting level: a second `Expand` inside the detail is not a supported case.
- `Detail` opens and closes smoothly: the height of an inner wrapper plus opacity, lasting `--aui-table-duration-normal`. A closing row stays in the DOM until the animation ends, and a click in the middle of it reverses the animation. A row that mounts open does not animate; `prefers-reduced-motion` and a zero duration skip the animation. A conditional render (`{open ? <Detail /> : null}`) gets no close animation: the row disappears at once, so pass `expanded` for a smooth close
- `Detail` does not move focus. When a button inside the row closes it, move focus back to `Expand` in that handler
- `filter` is the drop body in the column header. The trigger is a floating pill. When the column is `sortable`, sort actions sit under the filter. Without `filter`, sorting stays a click on the header. `filterActive` colors the filter icon
- `Pagination`: controlled `page` + `pageCount` + `onPageChange` + `from` + `to` + `total`; numbered pages (window, first and last always present); optional `rangeLabel?`, `prevLabel?` / `nextLabel?`, `disabled?`
- `PageSize`: controlled `value` + `onChange`; `options?` (default `[5, 10, 25, 50, 100]`); `label?`; `disabled?`
- `ActionBar`: `items`, `visibleCount?`
- Package `Loader` — external composition (often wrap `Table.Table` inside `Scroll`); `Table` has no built-in loading
- `useTableRowSelection(pageRowIds)` — select the **current** page (`setAllOnPage`); call `clearAll` when page / pageSize changes. A cell click toggles that row's checkbox; a click on a button, link, or header does not
