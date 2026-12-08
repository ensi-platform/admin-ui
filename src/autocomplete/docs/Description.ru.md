Одиночный автокомплит на React Aria `ComboBox`.

```tsx
import { Autocomplete, FormAutocomplete } from '@ensi-platform/admin-ui/autocomplete';
```

## Когда использовать

- одно значение с фильтрацией по локальному списку
- подсказки с бэкенда — см. `AutocompleteAsync`
- несколько значений — см. `MultiAutocomplete`

## API (кратко)

### Autocomplete

| Prop                | Значения                                    | По умолчанию | Описание                                                |
| ------------------- | ------------------------------------------- | ------------ | ------------------------------------------------------- |
| `options`           | `{ value, label, disabled?, prefix? }[]`    | —            | список опций; `prefix` — картинка фиксированного размера |
| `value`             | `string \| number \| null`                  | —            | управляемое значение; `null` после clear                |
| `defaultValue`      | `string \| number \| null`                  | —            | начальное значение                                      |
| `onChange`          | `(value: string \| number \| null) => void` | —            | смена выбора; `null` при clear                          |
| `inputValue`        | `string`                                    | —            | управляемый текст ввода                                 |
| `defaultInputValue` | `string`                                    | —            | начальный текст ввода                                   |
| `onInputChange`     | `(value: string) => void`                   | —            | смена текста ввода                                      |
| `clientFilter`      | `boolean`                                   | `true`       | локальный contains-filter; `false` для controlled items |
| `isLoading`         | `boolean`                                   | —            | статус загрузки списка                                  |
| `isError`           | `boolean`                                   | —            | статус ошибки списка                                    |
| `placeholder`       | `string`                                    | —            | плейсхолдер                                             |
| `clear`             | `boolean`                                   | `false`      | кнопка очистки                                          |
| `leftAddon`         | `ReactNode`                                 | —            | слот слева от значения                                  |
| `rightAddon`        | `ReactNode`                                 | —            | слот после clear, перед шевроном                        |
| `size`              | `sm` \| `md` \| `lg`                        | `md`         | размер                                                  |
| `invalid`           | `boolean`                                   | `false`      | ошибка                                                  |
| `disabled`          | `boolean`                                   | `false`      | недоступен                                              |
| `readOnly`          | `boolean`                                   | `false`      | видно и можно скопировать, изменить нельзя              |
| `block`             | `boolean`                                   | —            | на всю ширину                                           |
| `dataTestId`        | `string`                                    | —            | атрибут `data-test-id` для тестов                       |

Клик по полю открывает список. Повторный клик его не закрывает.

### FormAutocomplete

| Prop          | Значения                        | По умолчанию | Описание                          |
| ------------- | ------------------------------- | ------------ | --------------------------------- |
| `name`        | `string`                        | —            | имя поля в `Form`                 |
| `label`       | `ReactNode`                     | —            | подпись `Field.Label`             |
| `hint`        | `ReactNode`                     | —            | подсказка под контролом           |
| `options`     | `{ value, label, disabled?, prefix? }[]` | —            | список опций                      |
| `leftAddon`   | `ReactNode`                              | —            | слот слева от значения            |
| `rightAddon`  | `ReactNode`                              | —            | слот после clear, перед шевроном  |
| `placeholder` | `string`                        | —            | плейсхолдер                       |
| `clear`       | `boolean`                       | `false`      | кнопка очистки; в RHF пишет `''`  |
| `size`        | `sm` \| `md` \| `lg`            | `md`         | размер                            |
| `disabled`    | `boolean`                       | —            | недоступен                        |
| `readOnly`    | `boolean`                       | —            | видно и можно скопировать, изменить нельзя |
| `dataTestId`  | `string`                        | —            | атрибут `data-test-id` для тестов |

Value / onChange / onBlur / валидность — из `Form`.
