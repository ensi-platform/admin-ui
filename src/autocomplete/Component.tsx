import { useRef } from 'react';

import cn from 'classnames';
import { ComboBox as RacComboBox } from 'react-aria-components';

import { supportRef } from '@ds/common/support-ref';

import { ComboboxList, ComboboxTrigger } from '@/combobox';
import { Addon } from '@/input/components/Addon';

import { autocompleteVariants } from './theme';
import { type IAutocompleteProps, type TComboboxValue } from './types';
import { toSelectedKey } from './utils';

const AutocompleteRoot = supportRef(
    ({
        ref,
        options,
        value,
        defaultValue,
        onChange,
        inputValue,
        defaultInputValue,
        onInputChange,
        placeholder,
        clear = false,
        leftAddon,
        rightAddon,
        clientFilter = true,
        isLoading = false,
        isError = false,
        hasMore = false,
        onLoadMore,
        isLoadingMore = false,
        size = 'md',
        variant = 'primary',
        block = true,
        invalid = false,
        disabled = false,
        readOnly = false,
        className,
        dataTestId,
        onBlur,
        ...props
    }: IAutocompleteProps) => {
        const triggerRef = useRef<HTMLDivElement>(null);
        const selectedKey = toSelectedKey(value);
        const defaultSelectedKey = toSelectedKey(defaultValue);

        return (
            <RacComboBox
                {...props}
                ref={ref}
                selectionMode="single"
                value={selectedKey}
                defaultValue={defaultSelectedKey}
                onChange={key => {
                    if (readOnly) {
                        return;
                    }

                    onChange?.(key as TComboboxValue | null);
                }}
                inputValue={inputValue}
                defaultInputValue={defaultInputValue}
                onInputChange={onInputChange}
                defaultItems={clientFilter ? options : undefined}
                items={clientFilter ? undefined : options}
                allowsEmptyCollection={!clientFilter || isLoading || isError || options.length === 0}
                isDisabled={disabled}
                isReadOnly={readOnly}
                isInvalid={invalid}
                onBlur={onBlur}
                data-invalid={invalid || undefined}
                data-test-id={dataTestId}
                className={cn(autocompleteVariants({ block }), className)}
            >
                {({ isOpen, isDisabled: isComboDisabled, isInvalid: isComboInvalid }) => (
                    <>
                        <ComboboxTrigger
                            mode="combobox"
                            triggerRef={triggerRef}
                            options={options}
                            leftAddon={leftAddon}
                            rightAddon={rightAddon}
                            size={size}
                            variant={variant}
                            clear={clear}
                            placeholder={placeholder ?? ''}
                            isOpen={isOpen}
                            isDisabled={isComboDisabled}
                            isReadOnly={readOnly}
                            isInvalid={isComboInvalid}
                        />
                        <ComboboxList
                            triggerRef={triggerRef}
                            options={options}
                            size={size}
                            variant={variant}
                            isLoading={isLoading}
                            isError={isError}
                            hasMore={hasMore}
                            onLoadMore={onLoadMore}
                            isLoadingMore={isLoadingMore}
                            showEmptyStatus
                        />
                    </>
                )}
            </RacComboBox>
        );
    }
);

AutocompleteRoot.displayName = 'Autocomplete';

export const Autocomplete = Object.assign(AutocompleteRoot, { Addon });
