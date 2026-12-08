import { useRef } from 'react';

import cn from 'classnames';
import { type Key, ComboBox as RacComboBox } from 'react-aria-components';

import { supportRef } from '@ds/common/support-ref';

import { ComboboxList, ComboboxMultiTrigger } from '@/combobox';
import { Addon } from '@/input/components/Addon';

import { multiAutocompleteVariants } from './theme';
import { type IMultiAutocompleteProps } from './types';
import { fromMultiValue, toMultiValue } from './utils';

const MultiAutocompleteRoot = supportRef(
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
        'aria-label': ariaLabel,
        'aria-labelledby': ariaLabelledby,
        ...props
    }: IMultiAutocompleteProps) => {
        const triggerRef = useRef<HTMLDivElement>(null);

        return (
            <RacComboBox
                {...props}
                ref={ref}
                selectionMode="multiple"
                value={toMultiValue(value)}
                defaultValue={toMultiValue(defaultValue)}
                onChange={(keys: Key[]) => {
                    if (readOnly) {
                        return;
                    }

                    onChange?.(fromMultiValue(keys));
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
                aria-label={ariaLabel}
                aria-labelledby={ariaLabelledby}
                data-invalid={invalid || undefined}
                data-test-id={dataTestId}
                className={cn(multiAutocompleteVariants({ block }), className)}
            >
                {({ isOpen, isDisabled: isComboDisabled, isInvalid: isComboInvalid }) => (
                    <>
                        <ComboboxMultiTrigger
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
                            aria-label={ariaLabel}
                            aria-labelledby={ariaLabelledby}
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

MultiAutocompleteRoot.displayName = 'MultiAutocomplete';

export const MultiAutocomplete = Object.assign(MultiAutocompleteRoot, { Addon });
