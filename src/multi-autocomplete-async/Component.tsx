import { supportRef } from '@ds/common/support-ref';

import { useAutocompleteAsyncInput, useAutocompleteAsyncSuggest } from '@/autocomplete-async/hooks/useAsyncSuggest';
import { isAsyncSuggestLoading } from '@/autocomplete-async/utils';
import { MultiAutocomplete } from '@/multi-autocomplete';

import { type IMultiAutocompleteAsyncProps } from './types';

export const MultiAutocompleteAsync = supportRef(
    ({
        useSuggest,
        minLength = 0,
        debounceMs = 300,
        disabled = false,
        readOnly = false,
        ...props
    }: IMultiAutocompleteAsyncProps) => {
        const { inputValue, setInputValue, debouncedQuery } = useAutocompleteAsyncInput(debounceMs);
        const enabled = !disabled && !readOnly && debouncedQuery.length >= minLength;
        const { options, isLoading, isLoadingMore, isError, hasMore, loadMore } = useAutocompleteAsyncSuggest({
            useSuggest,
            query: debouncedQuery,
            enabled,
        });

        return (
            <MultiAutocomplete
                {...props}
                disabled={disabled}
                readOnly={readOnly}
                options={options}
                clientFilter={false}
                isLoading={isAsyncSuggestLoading({
                    disabled: disabled || readOnly,
                    inputValue,
                    debouncedQuery,
                    minLength,
                    isLoading,
                })}
                isError={Boolean(isError)}
                hasMore={hasMore}
                onLoadMore={loadMore}
                isLoadingMore={isLoadingMore}
                inputValue={inputValue}
                onInputChange={setInputValue}
            />
        );
    }
);

MultiAutocompleteAsync.displayName = 'MultiAutocompleteAsync';
