# FieldList

| Scenario | Proof |
| --- | --- |
| Row path is `` `${name}.${index}` `` | `it('names each row from the field path')` |
| Add appends a row and does not submit | `it('adds a row without submitting the form')` |
| Remove stays off at `min` | `it('keeps remove disabled until there are more rows than min')` |
| Remove drops a row above `min` | `it('removes a row when the list is above min')` |
| `disabled` blocks add and remove | `it('disables add and remove')` |
| Scroll parent shifts by the added height | `it('shifts the scroll parent by the added row height')` |
| `dataTestId` | `it('sets data-test-id from dataTestId')` |
| axe | `it('has no axe violations')` |
| `size` / `variant` | n/a — no chrome of its own; buttons keep Button defaults |
| `ref` / `as` | n/a — not in the API |
| Controlled value | n/a — the array lives in `Form` |
| Keyboard on the list | n/a — add and remove are buttons |
