import {
    createContext,
    type KeyboardEvent,
    type MouseEvent,
    type PointerEvent,
    type ReactNode,
    type RefObject,
    useContext,
    useRef,
} from 'react';

import cn from 'classnames';
import {
    Button as RacButton,
    ComboBoxStateContext,
    Group,
    Input,
    SelectStateContext,
    SelectValue,
} from 'react-aria-components';

import { FieldComboBoxClearButton, FieldSelectClearButton } from '@/field-clear-button';
import { ChevronDown } from '@/icons';
import { ControlAddon, isCapturePointerTarget } from '@/input/components/Addon';

import { useSelectedOptionsCache } from '../../hooks/useSelectedOptionsCache';
import { type IComboboxOption, type TComboboxSize, type TComboboxVariant } from '../../types';
import { duplicateNode, isInteractiveTarget } from '../../utils';

import { comboboxTriggerVariants } from './theme';

import styles from './styles.module.css';

// Parents set this to false when Tab must leave the field without committing the highlight.
export const CommitHighlightedOnTabContext = createContext(true);

export interface IComboboxTriggerProps {
    triggerRef: RefObject<HTMLDivElement | null>;
    options: IComboboxOption[];
    size: TComboboxSize;
    variant: TComboboxVariant;
    clear: boolean;
    isOpen: boolean;
    isDisabled: boolean;
    isReadOnly?: boolean;
    isInvalid: boolean;
    /** Select uses focus-visible; combobox uses focus-within on Group. */
    mode: 'select' | 'combobox';
    /** Select-only. */
    isFocusVisible?: boolean;
    /** Combobox placeholder for Input. */
    placeholder?: string;
    /** Content before the value. */
    leftAddon?: ReactNode;
    /** Content after the clear button, before the chevron. */
    rightAddon?: ReactNode;
}

export const ComboboxTrigger = ({
    triggerRef,
    options,
    size,
    variant,
    clear,
    isOpen,
    isDisabled,
    isReadOnly = false,
    isInvalid,
    mode,
    isFocusVisible = false,
    placeholder = '',
    leftAddon,
    rightAddon,
}: IComboboxTriggerProps) => {
    const selectState = useContext(SelectStateContext);
    const comboState = useContext(ComboBoxStateContext);
    const commitHighlightedOnTab = useContext(CommitHighlightedOnTabContext);
    const inputRef = useRef<HTMLInputElement>(null);
    /** Label addon cancels the click, so the following open must be ignored. */
    const skipOpenAfterAddon = useRef(false);
    const selectedKey = mode === 'select' ? (selectState?.selectedKey ?? null) : (comboState?.selectedKey ?? null);
    const selected = useSelectedOptionsCache(selectedKey == null ? [] : [selectedKey], options)[0];
    const selectedPrefix =
        selected?.prefix != null && (mode === 'select' || comboState?.inputValue === selected.label)
            ? selected.prefix
            : null;

    const focusChevron = () => {
        triggerRef.current?.querySelector<HTMLButtonElement>(`.${styles.chevronButton}`)?.focus();
    };

    const focusControl = () => {
        if (mode === 'select') {
            if (!selectState?.isOpen) {
                focusChevron();
            }

            return;
        }

        inputRef.current?.focus();
    };

    const showClear = clear && !isDisabled && !isReadOnly;

    const primeSelectFocus = (event: PointerEvent<HTMLDivElement>) => {
        if (
            mode !== 'select' ||
            isDisabled ||
            isReadOnly ||
            isCapturePointerTarget(event.target) ||
            isInteractiveTarget(event.target)
        ) {
            return;
        }

        if (selectState?.isOpen) {
            if (event.target instanceof Element && event.target.closest('[data-slot="addon"]')) {
                selectState.close();
                skipOpenAfterAddon.current = true;
            }

            return;
        }

        skipOpenAfterAddon.current = false;
        focusChevron();
    };

    const openFromField = (event: MouseEvent) => {
        if (isDisabled || isReadOnly || isCapturePointerTarget(event.target) || isInteractiveTarget(event.target)) {
            return;
        }

        if (mode === 'select') {
            if (skipOpenAfterAddon.current) {
                skipOpenAfterAddon.current = false;

                return;
            }

            if (selectState?.isOpen) {
                selectState.close();

                return;
            }

            focusChevron();
            selectState?.open();

            return;
        }

        comboState?.open();
        inputRef.current?.focus();
    };

    const ClearButton = mode === 'select' ? FieldSelectClearButton : FieldComboBoxClearButton;

    const blockReadOnlySelectKeys = (event: KeyboardEvent<HTMLDivElement>) => {
        if (mode !== 'select' || !isReadOnly) {
            return;
        }

        if (event.key === 'Tab' || event.metaKey || event.ctrlKey || event.altKey) {
            return;
        }

        const blocksSelection =
            event.key === 'Enter' ||
            event.key === ' ' ||
            event.key === 'ArrowLeft' ||
            event.key === 'ArrowRight' ||
            event.key === 'ArrowUp' ||
            event.key === 'ArrowDown' ||
            event.key === 'Home' ||
            event.key === 'End' ||
            event.key === 'PageUp' ||
            event.key === 'PageDown' ||
            event.key.length === 1;

        if (!blocksSelection) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();
    };

    const keepSelectionOnTab = (event: KeyboardEvent<HTMLDivElement>) => {
        if (!comboState || mode !== 'combobox' || commitHighlightedOnTab || event.key !== 'Tab' || !comboState.isOpen) {
            return;
        }

        const { value, selectedItems, inputValue } = comboState;
        const selectedValue = Array.isArray(value) ? value[0] : value;

        if (selectedValue == null || selectedValue === '') {
            return;
        }

        const selectedText = selectedItems[0]?.textValue;

        if (selectedText != null && inputValue === selectedText) {
            return;
        }

        event.stopPropagation();
        comboState.close();
    };

    const onKeyDownCapture = (event: KeyboardEvent<HTMLDivElement>) => {
        blockReadOnlySelectKeys(event);
        keepSelectionOnTab(event);
    };

    return (
        <div
            className={styles.triggerWrap}
            data-focus-visible={mode === 'select' && isFocusVisible ? true : undefined}
            data-open={isOpen || undefined}
            data-disabled={isDisabled || undefined}
            data-readonly={isReadOnly || undefined}
            data-invalid={isInvalid || undefined}
        >
            <Group
                ref={triggerRef}
                className={cn(
                    comboboxTriggerVariants({ size, variant }),
                    mode === 'combobox' && styles.triggerCombobox
                )}
                isDisabled={isDisabled}
                isReadOnly={isReadOnly}
                onPointerDown={primeSelectFocus}
                onClick={openFromField}
                onKeyDownCapture={onKeyDownCapture}
            >
                {leftAddon ? (
                    <ControlAddon disabled={isDisabled} onFocusControl={focusControl}>
                        {leftAddon}
                    </ControlAddon>
                ) : null}
                {selectedPrefix != null ? <span className={styles.prefix}>{duplicateNode(selectedPrefix)}</span> : null}
                {mode === 'select' ? (
                    <SelectValue className={styles.value}>
                        {({ selectedText, isPlaceholder }) => (isPlaceholder ? null : selectedText)}
                    </SelectValue>
                ) : (
                    <Input
                        ref={inputRef}
                        className={styles.input}
                        placeholder={placeholder}
                        disabled={isDisabled}
                        readOnly={isReadOnly}
                    />
                )}
                <span className={styles.actions}>
                    {showClear ? <ClearButton isDisabled={isDisabled} size={size} variant={variant} /> : null}
                    {rightAddon ? (
                        <ControlAddon disabled={isDisabled} onFocusControl={focusControl}>
                            {rightAddon}
                        </ControlAddon>
                    ) : null}
                    <RacButton className={styles.chevronButton} isDisabled={isDisabled}>
                        <ChevronDown className={styles.chevron} />
                    </RacButton>
                </span>
            </Group>
        </div>
    );
};

ComboboxTrigger.displayName = 'ComboboxTrigger';
