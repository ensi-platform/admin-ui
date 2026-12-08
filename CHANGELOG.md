## 0.17.3 - 2026-12-08

### Bug Fixes
- fix clear button

## 0.17.2 - 2026-12-08

### Bug Fixes
- fix readonly state + modal hub

## 0.17.1 - 2026-12-07

### Bug Fixes
- fix dropzone

## 0.17.0 - 2026-12-03

### Features
- add new features

## 0.16.1 - 2026-11-30

### Bug Fixes
- fix table actions

## 0.16.0 - 2026-11-30

### Features
- add new components + fixes

## 0.15.1 - 2026-11-27

### Bug Fixes
- fix table

## 0.15.0 - 2026-11-24

### Features
- add tree

## 0.14.1 - 2026-11-23

### Bug Fixes
- fix errors

## 0.14.0 - 2026-11-22

### Features
- remove text-editor
- add new features + components

### Bug Fixes
- fix errors

## 0.13.2 - 2026-11-13

### Bug Fixes
- fix styles

## 0.13.1 - 2026-11-11

### Bug Fixes
- fix autocomplete

## 0.13.0 - 2026-11-11

### Features
- add new components + new skills + fixes

### Bug Fixes
- undefined

## 0.12.0 - 2026-11-09

### Features

- add `Password` / `FormPassword`
- add `leftAddon` / `rightAddon` and `AddonButton` on `Input`, `TextArea`, `NumberInput`
- add new componets + fixes
- add `ColorField` / `FormColorField`
- add `Mask` / `FormMask` (IMask)
- add `Button` `loading`

### BREAKING CHANGES

- `FlexLayout` and `GridLayout` no longer have a `hidden` prop. The native `hidden` attribute on the root still works
- `Select` and `MultiSelect` no longer re-export `TComboboxSize` / `TComboboxVariant`. Use `TSelectSize` / `TSelectVariant` and `TMultiSelectSize` / `TMultiSelectVariant`
- `CascadeMenu` no longer exports menu helpers or `useHoverMenu` / `usePinnedCodes`
- `Combobox` no longer exports `useSelectedOptionsCache` / `useTagOverflow`
- `Table` no longer exports `getNextSortDirection`
- `ColorField` and `ColorPicker` take `className` from the root `div` attributes
- `NumberInput` `prefix` / `suffix` are now `leftAddon` / `rightAddon`
- `ColorPicker` is now a headless palette (no `size`, `variant`, `invalid`, `clear`, `onBlur`, `inputRef`, `id`, `aria-*` field props); `FormColorPicker` and `TColorPickerSize` are removed. Use `ColorField` / `FormColorField` for the hex field.

## 0.11.0 - 2026-11-09

### Features

- add dropzone + color-picker

## 0.10.0 - 2026-10-17

### Features

- update tests + fix components

## 0.9.0 - 2026-10-14

### Features

- update tests + fixes

### Bug Fixes

- fix component

## 0.8.5 - 2026-10-12

### Bug Fixes

- fix provider

## 0.8.4 - 2026-10-12

### Bug Fixes

- fix ai skill

## 0.8.3 - 2026-10-12

### Bug Fixes

- fix provider + ai skills

## 0.8.2 - 2026-10-08

- chore(deps): sync @ensi-platform/eslint-config-a11y to ^0.1.2
- chore(deps): sync @ensi-platform/eslint-config-react to ^0.1.3

## 0.8.1 - 2026-10-05

### Bug Fixes

- minor fixes

## 0.8.0 - 2026-10-05

### Features

- new components
- `FlexLayout` for a row or a stack (`direction`, `gap`, `align`, `justify`, `FlexLayout.Item` `grow`). Equal field columns stay `GridLayout`
- `CopyButton` copies its text and shows a tooltip: the copied value on success, an error if the clipboard rejects. The check icon and tooltip stay for `timeout` (default 1000 ms)

## 0.7.0 - 2026-10-05

### Features

- add new components
- `VerticalTabs`: a column on the left and a panel on the right. Page sections stay `Tabs`
- `GridLayout` for fields and column splits (`cols`, `gap`, `GridLayout.Item` with `col` or `col="full"`). List filters are `Filters` (`Body` / `Footer`); the field grid is `GridLayout`

## 0.6.0 - 2026-10-04

### Features

- add new components + fix components and ai skills
- `Form` `disabled` and `readOnly` accept a boolean or a map of exact field names
- `readOnly` on `Input`, `TextArea`, and `NumberInput` (value stays focusable and copyable)
- `Button` `hidden` hides only the text; the icon stays. Pass `aria-label`

### Bug Fixes

- fix deps

## 0.5.0 - 2026-10-01

### Features

- fixes + new features

## 0.4.2 - 2026-09-25

### Bug Fixes

- fix root styles

## 0.4.1 - 2026-09-24

### Bug Fixes

- fix tests and packages

## 0.4.0 - 2026-09-24

### Features

- new components

## 0.3.0 - 2026-08-05

### Features

- update theme + add new components

## 0.2.0 - 2026-07-31

### Features

- update build + docs
- add toast
- add tabs + ci
- add table
- add datepicker fields
- add Autocomplete and MultiAutocomplete (sync/async)
- add modals + tooltip + popover + modal hub
- new components + fixes
- add new components + themes
- add new component + storybook/ai rules/settings

### Bug Fixes

- fix storybook static
- undefined
- fix stories
- fix table
- fix keyboard cases
- formating

## 0.1.0 - 2026-07-31

### Features

- Initial public release of `@ensi-platform/admin-ui`
