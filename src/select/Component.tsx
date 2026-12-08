import { useRef } from 'react';

import cn from 'classnames';
import { Select as RacSelect } from 'react-aria-components';

import { supportRef } from '@ds/common/support-ref';

import { ComboboxList, ComboboxTrigger } from '@/combobox';
import { Addon } from '@/input/components/Addon';

import { selectVariants } from './theme';
import { type ISelectProps, type TComboboxValue } from './types';
import { toSelectedKey } from './utils';

const SelectRoot = supportRef(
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
        ...props
    }: ISelectProps) => {
        const triggerRef = useRef<HTMLDivElement>(null);
        const selectedKey = toSelectedKey(value);
        const defaultSelectedKey = toSelectedKey(defaultValue);

        return (
            <RacSelect
                {...props}
                ref={ref}
                selectedKey={selectedKey}
                defaultSelectedKey={defaultSelectedKey}
                onSelectionChange={key => {
                    if (readOnly) {
                        return;
                    }

                    onChange?.(key as TComboboxValue | null);
                }}
                placeholder={placeholder ?? ''}
                isDisabled={disabled}
                isInvalid={invalid}
                isOpen={readOnly ? false : props.isOpen}
                onOpenChange={readOnly ? undefined : props.onOpenChange}
                onBlur={onBlur}
                data-invalid={invalid || undefined}
                data-test-id={dataTestId}
                className={cn(selectVariants({ block }), className)}
            >
                {({ isFocusVisible, isOpen, isDisabled: isSelectDisabled, isInvalid: isSelectInvalid }) => (
                    <>
                        <ComboboxTrigger
                            mode="select"
                            triggerRef={triggerRef}
                            options={options}
                            leftAddon={leftAddon}
                            rightAddon={rightAddon}
                            size={size}
                            variant={variant}
                            clear={clear}
                            isFocusVisible={isFocusVisible}
                            isOpen={isOpen}
                            isDisabled={isSelectDisabled}
                            isReadOnly={readOnly}
                            isInvalid={isSelectInvalid}
                        />
                        <ComboboxList triggerRef={triggerRef} options={options} size={size} variant={variant} />
                    </>
                )}
            </RacSelect>
        );
    }
);

SelectRoot.displayName = 'Select';

export const Select = Object.assign(SelectRoot, { Addon });
