Одиночный автокомплит с подсказками через переданный хук `useSuggest`.

```tsx
import { AutocompleteAsync, FormAutocompleteAsync } from '@ensi-platform/admin-ui/autocomplete-async';
```

## Когда использовать

- подсказки с бэкенда (запрос живёт в приложении: React Query / `fetch`)
- локальный список без запроса — см. `Autocomplete`

## API (кратко)

### Контракт `useSuggest`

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

Передавайте стабильную ссылку на хук модуля (не inline и не условную).

- `debounceMs` / `minLength` — в `AutocompleteAsync`; индикатор загрузки в UI — ожидание debounce **или** `isLoading` из хука
- объединение выбранного значения с ответом сервера — обязанность хука (иначе пропадёт подпись выбранного)
- в хуке `isLoading` — на весь активный запрос (в React Query: `isFetching`); debounce в хуке не дублировать, если задан `debounceMs`
- хук отдаёт одну страницу (`page` с 0). Пакет дописывает страницы и отбрасывает повторные `value`. `hasMore: false` останавливает догрузку. Новый `query` снова запрашивает страницу 0

### AutocompleteAsync

| Prop           | Значения                                    | По умолчанию | Описание                          |
| -------------- | ------------------------------------------- | ------------ | --------------------------------- |
| `useSuggest`   | `IUseAutocompleteSuggest`                   | —            | хук подсказок (обязателен)        |
| `minLength`    | `number`                                    | `0`          | мин. длина запроса перед запросом |
| `debounceMs`   | `number`                                    | `300`        | задержка ввода                    |
| `value`        | `string \| number \| null`                  | —            | управляемое значение              |
| `defaultValue` | `string \| number \| null`                  | —            | начальное значение                |
| `onChange`     | `(value: string \| number \| null) => void` | —            | смена выбора; `null` при очистке  |
| `placeholder`  | `string`                                    | —            | плейсхолдер                       |
| `clear`        | `boolean`                                   | `false`      | кнопка очистки                    |
| `size`         | `sm` \| `md` \| `lg`                        | `md`         | размер                            |
| `invalid`      | `boolean`                                   | `false`      | ошибка                            |
| `disabled`     | `boolean`                                   | `false`      | недоступен                        |
| `readOnly`     | `boolean`                                   | `false`      | видно и можно скопировать, изменить нельзя; `useSuggest` не вызывается с `enabled: true` |
| `block`        | `boolean`                                   | —            | на всю ширину                     |
| `dataTestId`   | `string`                                    | —            | атрибут `data-test-id` для тестов |

Backspace оставляет набранный остаток и не меняет `value`. Tab и один Escape возвращают подпись выбранного пункта без `onChange`. Клик по другому пункту меняет `value`. Клик по полю открывает список.

Без внешних `options` / `isLoading`.

### FormAutocompleteAsync

| Prop          | Значения                  | По умолчанию | Описание                           |
| ------------- | ------------------------- | ------------ | ---------------------------------- |
| `name`        | `string`                  | —            | имя поля в `Form`                  |
| `label`       | `ReactNode`               | —            | подпись `Field.Label`              |
| `hint`        | `ReactNode`               | —            | подсказка под контролом            |
| `useSuggest`  | `IUseAutocompleteSuggest` | —            | хук подсказок                      |
| `minLength`   | `number`                  | `0`          | мин. длина запроса                 |
| `debounceMs`  | `number`                  | `300`        | задержка ввода                     |
| `placeholder` | `string`                  | —            | плейсхолдер                        |
| `clear`       | `boolean`                 | `false`      | кнопка очистки; в форму пишет `''` |
| `size`        | `sm` \| `md` \| `lg`      | `md`         | размер                             |
| `disabled`    | `boolean`                 | —            | недоступен                         |
| `readOnly`    | `boolean`                 | —            | видно и можно скопировать, изменить нельзя |
| `dataTestId`  | `string`                  | —            | атрибут `data-test-id` для тестов  |

value / onChange / onBlur / валидность — из `Form`.
