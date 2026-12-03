# Sortable

| Scenario                                                                              | Proof                                                                             |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| List name and item order                                                              | `it('renders items in order under the list name')`                                |
| `dataTestId` and ref on the list                                                      | `it('sets data-test-id and ref on the list')`                                     |
| Handle name from default labels without a provider                                    | `it('names the handle from default labels without a provider')`                   |
| `labels.sortableReorder` override                                                     | `it('renames the handle from provider labels')`                                   |
| Disabled list is not draggable                                                        | `it('does not drag when the list is disabled')`                                   |
| Disabled item is not draggable                                                        | `it('does not drag a disabled item')`                                             |
| `reorderItemIds` before, after, drop on self, unknown id                              | `utils.test.ts`                                                                   |
| Pointer or keyboard drag                                                              | n/a — jsdom has no layout — story `Reorder`                                       |
| Rows slide from their real previous places after the collection renders the new order | `it('slides every row from the place it had in the DOM before the reorder')`      |
| First drop right after mount slides                                                   | `it('animates the first drop right after mount')`                                 |
| No slide on first render or a rerender with the same order                            | `it('does not animate on the first render or on a rerender with the same order')` |
| Slide does not depend on page scroll between two reorders                             | `it('does not depend on how far the page scrolled between two reorders')`         |
| Finished slide leaves no fill on the row                                              | `it('does not keep a finished slide on the row')`                                 |
| Measuring writes no inline styles to rows                                             | `it('does not write inline styles to the rows while measuring')`                  |
| `prefers-reduced-motion` skips the slide                                              | `it('does not slide when the user prefers reduced motion')`                       |
| Drag preview copies the row, keeps its width, uses preview tokens                     | `it('copies the row into an elevated preview with the row width')`                |
| `isSameOrder`                                                                         | `utils.test.ts`                                                                   |
| Insertion line does not move rows; preview shadow and fill                            | n/a — needs browser (jsdom has no layout) — story `Reorder`                       |
| axe on the default list                                                               | `it('has no axe violations')`                                                     |
| Form                                                                                  | n/a — no `FormX`                                                                  |
