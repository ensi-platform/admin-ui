Single autocomplete with an injected suggest hook.

```tsx
import { AutocompleteAsync, FormAutocompleteAsync } from '@ensi-platform/admin-ui/autocomplete-async';
```

## When to use

- backend suggestions (request lives in the app: React Query / `fetch`)
- local list without a request — see `Autocomplete`

## API (short)

### `useSuggest` contract

```ts
interface IUseAutocompleteSuggest {
    (input: { query: string; enabled?: boolean; page: number }): {
        options: IComboboxOption[];
        isLoading: boolean;
        isError?: boolean;
        error?: Error | null;
        hasMore: boolean;
    };
}
```

Pass a stable module hook reference (not inline or conditional).

- `debounceMs` / `minLength` live in `AutocompleteAsync`; UI loading = debounce-pending **or** hook `isLoading`
- merging the selected value with the server response is the hook's job (otherwise the selected label disappears)
- hook `isLoading` covers the whole in-flight request (React Query: `isFetching`); do not duplicate debounce in the hook when `debounceMs` is set
- the hook returns one page (`page` starts at 0). The package appends pages and drops duplicate `value`s. `hasMore: false` stops further loads. A new `query` resets to page 0

### AutocompleteAsync

| Prop           | Values                                      | Default | Description                                |
| -------------- | ------------------------------------------- | ------- | ------------------------------------------ |
| `useSuggest`   | `IUseAutocompleteSuggest`                   | —       | suggest hook (required); one page per call |
| `minLength`    | `number`                                    | `0`     | min query length before fetch              |
| `debounceMs`   | `number`                                    | `300`   | input debounce                             |
| `value`        | `string \| number \| null`                  | —       | controlled value                           |
| `defaultValue` | `string \| number \| null`                  | —       | uncontrolled initial                       |
| `onChange`     | `(value: string \| number \| null) => void` | —       | selection change; `null` on clear          |
| `placeholder`  | `string`                                    | —       | placeholder                                |
| `clear`        | `boolean`                                   | `false` | clear button                               |
| `size`         | `sm` \| `md` \| `lg`                        | `md`    | size                                       |
| `invalid`      | `boolean`                                   | `false` | invalid state                              |
| `disabled`     | `boolean`                                   | `false` | disabled                                   |
| `readOnly`     | `boolean`                                   | `false` | visible and copyable, not editable; `useSuggest` never runs with `enabled: true` |
| `block`        | `boolean`                                   | —       | full width                                 |
| `dataTestId`   | `string`                                    | —       | `data-test-id` for tests                   |

Backspace keeps the typed remainder and does not change `value`. Tab and one Escape restore the selected label without `onChange`. A click on another option changes `value`. A click on the field opens the list.

No external `options` / `isLoading`.

### FormAutocompleteAsync

| Prop          | Values                    | Default | Description                      |
| ------------- | ------------------------- | ------- | -------------------------------- |
| `name`        | `string`                  | —       | field name in `Form`             |
| `label`       | `ReactNode`               | —       | `Field.Label`                    |
| `hint`        | `ReactNode`               | —       | hint under the control           |
| `useSuggest`  | `IUseAutocompleteSuggest` | —       | suggest hook                     |
| `minLength`   | `number`                  | `0`     | min query length                 |
| `debounceMs`  | `number`                  | `300`   | input debounce                   |
| `placeholder` | `string`                  | —       | placeholder                      |
| `clear`       | `boolean`                 | `false` | clear button; writes `''` to RHF |
| `size`        | `sm` \| `md` \| `lg`      | `md`    | size                             |
| `disabled`    | `boolean`                 | —       | disabled                         |
| `readOnly`    | `boolean`                 | —       | visible and copyable, not editable |
| `dataTestId`  | `string`                  | —       | `data-test-id` for tests         |

Value / onChange / onBlur / validity come from `Form`.
