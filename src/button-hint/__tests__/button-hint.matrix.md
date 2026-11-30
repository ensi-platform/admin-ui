# ButtonHint

| Scenario | Proof |
| --- | --- |
| No `hint` is a plain button | `it('renders a button when hint is omitted')` |
| `hint` shows on focus | `it('shows the hint on focus')` |
| Disabled button still shows the hint | `it('shows the hint when the button is disabled')` |
| Click still fires | `it('calls onClick')` |
| `dataTestId` | `it('sets data-test-id from dataTestId')` |
| axe | `it('has no axe violations')` |
| `size` / `variant` | n/a — painted by `Button`; proof lives in `button.test.tsx` |
| Form | n/a — no `FormButtonHint` |
