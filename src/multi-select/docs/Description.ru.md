Мультивыбор на React Aria `Select` (`selectionMode="multiple"`).

```tsx
import { MultiSelect, FormMultiSelect } from '@ensi-platform/admin-ui/multi-select';
```

## Когда использовать

- несколько значений из справочника / enum
- одно значение — см. `Select`
- статус в таблице — см. `Badge`

## API (кратко)

### MultiSelect

| Prop           | Значения                                | По умолчанию | Описание                               |
| -------------- | --------------------------------------- | ------------ | -------------------------------------- |
| `options`      | `{ value, label, disabled?, prefix? }[]` | —            | список опций; `prefix` — картинка фиксированного размера |
| `value`        | `(string \| number)[]`                  | —            | управляемое значение; `[]` после clear |
| `defaultValue` | `(string \| number)[]`                  | —            | начальное значение                     |
| `onChange`     | `(value: (string \| number)[]) => void` | —            | смена выбора; `[]` при clear           |
| `placeholder`  | `string`                                | —            | плейсхолдер                            |
| `clear`        | `boolean`                               | `false`      | очистить всё выделение                 |
| `leftAddon`    | `ReactNode`                             | —            | слот слева от тегов                    |
| `rightAddon`   | `ReactNode`                             | —            | слот после clear, перед шевроном       |
| `size`         | `sm` \| `md` \| `lg`                    | `md`         | размер                                 |
| `invalid`      | `boolean`                               | `false`      | ошибка                                 |
| `disabled`     | `boolean`                               | `false`      | недоступен                             |
| `readOnly`     | `boolean`                               | `false`      | видно и можно скопировать, изменить нельзя |
| `dataTestId`   | `string`                                | —            | атрибут `data-test-id` для тестов      |

В триггере — теги с remove по одному. Без `as` / compound `Item`.

### FormMultiSelect

| Prop          | Значения                        | По умолчанию | Описание                          |
| ------------- | ------------------------------- | ------------ | --------------------------------- |
| `name`        | `string`                        | —            | имя поля в `Form`                 |
| `label`       | `ReactNode`                     | —            | подпись `Field.Label`             |
| `hint`        | `ReactNode`                     | —            | подсказка под контролом           |
| `options`     | `{ value, label, disabled?, prefix? }[]` | —            | список опций                      |
| `leftAddon`   | `ReactNode`                              | —            | слот слева от тегов               |
| `rightAddon`  | `ReactNode`                              | —            | слот после clear, перед шевроном  |
| `placeholder` | `string`                        | —            | плейсхолдер                       |
| `clear`       | `boolean`                       | `false`      | очистить всё выделение            |
| `size`        | `sm` \| `md` \| `lg`            | `md`         | размер                            |
| `disabled`    | `boolean`                       | —            | недоступен                        |
| `readOnly`    | `boolean`                       | —            | видно и можно скопировать, изменить нельзя |
| `dataTestId`  | `string`                        | —            | атрибут `data-test-id` для тестов |

Value / onChange / onBlur / валидность — из `Form`.
