# Table

| Scenario                                                                | Proof                                                                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Header and body text                                                    | `it('renders header and body cells')`                                                                             |
| `numeric` (class is the proof)                                          | `it('renders header and body cells')`                                                                             |
| Sticky header attribute                                                 | `it('marks sticky header')`                                                                                       |
| `checked` row                                                           | `it('applies checked state on row')`                                                                              |
| Active row while the caller keeps it highlighted                        | `it('marks the row active')`                                                                                      |
| `zebra`                                                                 | `it('marks zebra on shell')`                                                                                      |
| Disabled row is not clickable                                           | `it('applies disabled state on row')`                                                                             |
| Sort click: none → asc → desc → none                                    | `it('cycles sort direction from HeaderCell')`                                                                     |
| Sort keyboard: Enter and Space, same cycle                              | `it('cycles sort direction from the keyboard')`                                                                   |
| Parent ignores `onSort`                                                 | `it('keeps aria-sort when the parent ignores onSort')`                                                            |
| ActionBar overflow and danger item                                      | `it('collapses ActionBar overflow into kebab popover')`                                                           |
| ActionBar without overflow                                              | `it('renders ActionBar without overflow when all items are visible')`                                             |
| `size="lg"` still activates an overflow item                            | `it('maps ActionBar buttons to md size when Table size is lg')`                                                   |
| Checkbox select, partial, select-all                                    | `it('wires checkbox selection with useTableRowSelection')`                                                        |
| Cell click toggles; button and header do not                            | `it('toggles row selection on a single cell click')`                                                              |
| `onClick` + `preventDefault` skips the checkbox                         | `it('honors row onClick, preventDefault, and non-body rows for selection')`                                       |
| Link click does not select                                              | `it('skips selection when the click target is interactive')`                                                      |
| Checkbox cell click does not fire the row `onClick`                     | `it('stops row click when checkbox cells are clicked')`                                                           |
| Footer stays outside an external `Loader`                               | `it('keeps Footer outside Loader veil when composed by the app')`                                                 |
| Clickable row and non-sticky footer                                     | `it('marks non-sticky footer and clickable row without bottom border')`                                           |
| Filter drop: sort under the filter, outside click closes                | `it('opens a header filter and toggles sort inside the drop')`                                                    |
| `filterActive`                                                          | `it('marks the filter icon when filterActive')`                                                                   |
| `size` / `block` / `hasChecked` (class or attribute is the proof)       | `it('applies size, block, and checkbox-column classes')`                                                          |
| `align` / `noWrap` (class is the proof)                                 | `it('applies align and noWrap classes')`                                                                          |
| `width`                                                                 | `it('sets the cell width')`                                                                                       |
| `dataTestId`                                                            | `it('renders header and body cells')`                                                                             |
| `ref` on the shell                                                      | `it('assigns object ref')`                                                                                        |
| Context required                                                        | `it('throws when context consumers render outside Table')`                                                        |
| `PageSize` label, options, disabled                                     | `page-size.test.tsx`                                                                                              |
| `PageSize` keyboard commit                                              | `it('changes the page size from the keyboard')`                                                                   |
| `PageSize` parent ignores `onChange`                                    | `it('keeps the page size when the parent ignores onChange')`                                                      |
| Pagination range, prev/next, page jump, disabled ends                   | `pagination.test.tsx`                                                                                             |
| axe default table, disabled row, `PageSize`                             | `it('has no axe violations…')` in `table.test.tsx` and `page-size.test.tsx`                                       |
| `utility`                                                               | n/a — layout class; behavior is the actions and checkbox tests                                                    |
| Clear of `PageSize`                                                     | n/a — `clear` is off, so the user cannot emit `null`                                                              |
| `pin` on a cell and a header cell                                       | `it('marks pinned cells')`                                                                                        |
| Checkbox cells stay pinned to the start                                 | `it('pins checkbox cells to the start')`                                                                          |
| `pin` on a body row                                                     | `it('marks a pinned row')`                                                                                        |
| Outer cell of a pin group carries the seam                              | `it('marks the outer pinned cell as the seam')`                                                                   |
| Several `start` / `end` offsets and the seam                            | `it('sums start and end pin offsets and marks the outer seam')`                                                   |
| `top` rows sit under the sticky header                                  | `it('places top pin rows under the sticky header')`                                                               |
| 1px overlap closes the hairline above start pins                        | `it('places top pin rows under the sticky header')`, `it('keeps the first top pin at 0 without a sticky header')` |
| Several `bottom` rows stack from the scroll end                         | `it('sums bottom pin offsets from the scroll end')`                                                               |
| Pin seam is stuck only after that edge leaves its rest position         | `it('reports a pin edge as stuck only after scroll leaves its rest position')`                                    |
| `data-pin-stuck` on the scrollport                                      | n/a — jsdom has no layout — story `Pin`                                                                           |
| Sticky pixel offset, column overflow                                    | n/a — jsdom has no layout — story `Pin`                                                                           |
| Form                                                                    | n/a — no `FormX`                                                                                                  |
| Expand opens the detail and does not toggle the row checkbox            | `it('expands a row without toggling its checkbox')`                                                               |
| `aria-expanded` follows `expanded`                                      | `it('expands a row without toggling its checkbox')`                                                               |
| Disabled expand does not open                                           | `it('does not expand a row from a disabled chevron')`                                                             |
| Explicit `colSpan` on `Detail` wins and shows the nested table          | `it('renders a nested table in the detail row')`                                                                  |
| `nested` clears the shell fill                                          | `it('marks a nested table shell')`                                                                                |
| axe on an expanded row                                                  | `it('has no axe violations on an expanded row')`                                                                  |
| `Detail` spans every column of the header row by default                | `it('spans the detail row across the header columns')`                                                            |
| Without a header the span comes from the first data row                 | `it('spans the detail row across the first data row without a header')`                                           |
| A column added later widens the span                                    | `it('updates the detail span when a column is added')`                                                            |
| `expanded` is open by default; `false` renders nothing                  | `it('renders the detail only while expanded')`                                                                    |
| `keepMounted` keeps the content in a hidden row with the same id        | `it('keeps a collapsed detail mounted and hidden')`                                                               |
| `Expand` `aria-controls` points at the open detail row                  | `it('links the chevron to the detail row it opens')`                                                              |
| `indent="auto"` = width of the leading utility columns                  | `it('indents the detail by the leading utility columns')`                                                         |
| `indent` `none` / number / CSS length                                   | `it('sets the detail indent from the indent prop')`                                                               |
| Content width = scroll area width, follows its resize                   | `it('sizes the detail content to the scroll area')`                                                               |
| `label` makes the content a named region                                | `it('names the detail content as a region')`                                                                      |
| Any content inside the detail stays in the tab order                    | `it('keeps arbitrary detail content in the tab order')`                                                           |
| axe on a collapsed `keepMounted` detail                                 | `it('has no axe violations on a collapsed detail')`                                                               |
| Nested pin offsets survive the outer table layout                       | `it('keeps nested pin offsets when the outer table lays out')`                                                    |
| A detail row is not measured as a pinned column                         | `it('ignores the detail row when measuring pinned columns')`                                                      |
| Zebra marks its own `<table>` only, not a nested one                    | `it('marks zebra on its own table only')`                                                                         |
| Zebra fill and pin seam shadows do not reach a nested table             | n/a — jsdom has no layout — story `Nested`                                                                        |
| Content sticks to the scroll area on horizontal scroll, RTL             | n/a — jsdom has no layout — story `Nested`                                                                        |
| Closing keeps the row until the height transition ends, then removes it | `it('keeps a closing detail in the DOM until the transition ends')`                                               |
| Only the height transition of the detail itself ends the close          | `it('ignores other transitions while a detail closes')`                                                           |
| A transition that never ends still removes the row                      | `it('removes a closing detail when the transition never ends')`                                                   |
| Closed `keepMounted` row gets `hidden` only after the transition        | `it('hides a closing keepMounted detail after the transition ends')`                                              |
| Opening again mid-close reverses; a stale end is ignored                | `it('turns a closing detail around when it opens again')`                                                         |
| Opening mounts the row and marks it open                                | `it('opens a closed detail with a transition')`                                                                   |
| A detail that mounts open has no animation                              | `it('does not animate a detail that mounts open')`                                                                |
| `prefers-reduced-motion`: open and close are instant                    | `it('opens and closes at once under reduced motion')`                                                             |
| Zero transition duration: close is instant                              | `it('closes at once when the transition duration is zero')`                                                       |
| Duration list parsing (`0.2s`, `200ms`, lists, junk)                    | `it('parses a transition duration list')` in `utils.test.ts`                                                      |
| Collapsed start frame, height and opacity curve, clip while animating   | n/a — jsdom has no layout — story `Nested`                                                                        |
| Outer columns do not move while the detail animates                     | n/a — jsdom has no layout — story `Nested`                                                                        |
| Focus inside a detail that collapses                                    | n/a — `Detail` does not move focus; the caller keeps focus on `Expand` (docs)                                     |
| A second expand inside the detail                                       | n/a — one level only — story `Nested`                                                                             |
