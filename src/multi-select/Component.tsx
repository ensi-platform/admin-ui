import { useRef } from 'react';

import cn from 'classnames';
import { type Key, Select as RacSelect } from 'react-aria-components';

import { supportRef } from '@ds/common/support-ref';

import { ComboboxList, ComboboxMultiTrigger } from '@/combobox';
import { Addon } from '@/input/components/Addon';

import { multiSelectVariants } from './theme';
import { type IMultiSelectProps } from './types';
import { fromMultiValue, toMultiValue } from './utils';

const MultiSelectRoot = supportRef(
    ({
        ref,
        options,
        value,
        defaultValue,
        onChange,
        placeholder,
        clear = false,
        leftAddon,
        rightAddon,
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
    }: IMultiSelectProps) => {
        const triggerRef = useRef<HTMLDivElement>(null);

        return (
            <RacSelect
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
                placeholder={placeholder ?? ''}
                isDisabled={disabled}
                isInvalid={invalid}
                isOpen={readOnly ? false : props.isOpen}
                onOpenChange={readOnly ? undefined : props.onOpenChange}
                onBlur={onBlur}
                aria-label={ariaLabel}
                aria-labelledby={ariaLabelledby}
                data-invalid={invalid || undefined}
                data-test-id={dataTestId}
                className={cn(multiSelectVariants({ block }), className)}
            >
                {({ isFocusVisible, isOpen, isDisabled: isSelectDisabled, isInvalid: isSelectInvalid }) => (
                    <>
                        <ComboboxMultiTrigger
                            mode="select"
                            triggerRef={triggerRef}
                            options={options}
                            leftAddon={leftAddon}
                            rightAddon={rightAddon}
                            size={size}
                            variant={variant}
                            clear={clear}
                            placeholder={placeholder ?? ''}
                            isFocusVisible={isFocusVisible}
                            isOpen={isOpen}
                            isDisabled={isSelectDisabled}
                            isReadOnly={readOnly}
                            isInvalid={isSelectInvalid}
                            aria-label={ariaLabel}
                            aria-labelledby={ariaLabelledby}
                        />
                        <ComboboxList triggerRef={triggerRef} options={options} size={size} variant={variant} />
                    </>
                )}
            </RacSelect>
        );
    }
);

MultiSelectRoot.displayName = 'MultiSelect';

export const MultiSelect = Object.assign(MultiSelectRoot, { Addon });
