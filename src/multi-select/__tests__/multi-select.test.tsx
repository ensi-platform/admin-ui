import { createRef } from 'react';

import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SelectStateContext } from 'react-aria-components';
import { describe, expect, it, vi } from 'vitest';

import listStyles from '@/combobox/components/List/styles.module.css';
import triggerStyles from '@/combobox/components/MultiTrigger/styles.module.css';
import popoverStyles from '@/combobox/components/Popover/styles.module.css';
import * as tagOverflow from '@/combobox/hooks/useTagOverflow';
import { Field, useField } from '@/field';
import { FieldMultiSelectClearButton } from '@/field-clear-button';
import clearStyles from '@/field-clear-button/styles.module.css';
import { AdminUiProvider } from '@/provider';
import { axe } from '@/test/axe';

import { MultiSelect } from '..';

import styles from '../styles.module.css';

const OPTIONS = [
    { value: 'vip', label: 'vip' },
    { value: 'regular', label: 'постоянный клиент' },
    { value: 'wholesale', label: 'опт', disabled: true },
];

const FieldBoundMultiSelect = () => {
    const { controlProps, size, invalid, disabled } = useField();

    return <MultiSelect {...controlProps} options={OPTIONS} size={size} invalid={invalid} disabled={disabled} />;
};

describe('MultiSelect', () => {
    it('renders combobox button', () => {
        render(<MultiSelect aria-label="Метки" options={OPTIONS} />);

        expect(screen.getByRole('button', { name: /Метки/ })).toBeInTheDocument();
    });

    it('marks the trigger when focus comes from the keyboard', async () => {
        const user = userEvent.setup();

        render(<MultiSelect aria-label="Метки" options={OPTIONS} />);

        await user.tab();

        expect(screen.getByRole('button', { name: /Метки/ }).closest(`.${triggerStyles.triggerWrap}`)).toHaveAttribute(
            'data-focus-visible',
            'true'
        );
    });

    it('sets data-test-id from dataTestId', () => {
        render(<MultiSelect aria-label="Метки" options={OPTIONS} dataTestId="tags-select" />);

        expect(screen.getByTestId('tags-select')).toBeInTheDocument();
    });

    it('applies size and variant classes', () => {
        const { container } = render(<MultiSelect aria-label="Метки" options={OPTIONS} size="sm" variant="primary" />);

        expect(container.querySelector(`.${triggerStyles.sm}`)).toBeInTheDocument();
        expect(container.querySelector(`.${triggerStyles.primary}`)).toBeInTheDocument();
    });

    it('applies tagSm class for selected tags when size is sm', () => {
        const { container } = render(<MultiSelect aria-label="Метки" options={OPTIONS} size="sm" value={['vip']} />);

        expect(container.querySelector(`.${triggerStyles.tagSm}`)).toBeInTheDocument();
    });

    it('applies list size and variant classes when open', async () => {
        const user = userEvent.setup();

        render(<MultiSelect aria-label="Метки" options={OPTIONS} size="sm" variant="primary" />);

        await user.click(screen.getByRole('button', { name: /Метки/ }));

        const listbox = screen.getByRole('listbox');
        const popover = listbox.closest(`.${popoverStyles.root}`);

        expect(popover).toHaveClass(popoverStyles.primary);
        expect(listbox).toHaveClass(listStyles.sm);
    });

    it('applies clear size and variant classes', () => {
        const { container } = render(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <MultiSelect aria-label="Метки" options={OPTIONS} value={['vip']} clear size="lg" variant="primary" />
            </AdminUiProvider>
        );

        const clearButton = container.querySelector(`.${clearStyles.clear}`);

        expect(clearButton).toHaveClass(clearStyles.lg);
        expect(clearButton).toHaveClass(clearStyles.primary);
    });

    it('applies block class by default', () => {
        render(<MultiSelect aria-label="Метки" options={OPTIONS} dataTestId="tags-select" />);

        expect(screen.getByTestId('tags-select')).toHaveClass(styles.block);
    });

    it('omits block class when block={false}', () => {
        render(<MultiSelect aria-label="Метки" options={OPTIONS} dataTestId="tags-select" block={false} />);

        expect(screen.getByTestId('tags-select')).not.toHaveClass(styles.block);
    });

    it('selects multiple options', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<MultiSelect aria-label="Метки" options={OPTIONS} onChange={onChange} />);

        await user.click(screen.getByRole('button', { name: /Метки/ }));
        await user.click(screen.getByRole('option', { name: 'vip' }));
        await user.click(screen.getByRole('option', { name: 'постоянный клиент' }));

        expect(onChange).toHaveBeenLastCalledWith(['vip', 'regular']);
    });

    it('clears all values when clear is clicked', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        const { container } = render(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <MultiSelect
                    aria-label="Метки"
                    options={OPTIONS}
                    value={['vip', 'regular']}
                    clear
                    onChange={onChange}
                />
            </AdminUiProvider>
        );

        expect(container.querySelector(`.${triggerStyles.chevron}`)).toBeInTheDocument();
        expect(container.querySelector(`.${clearStyles.clear}`)).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Очистить' }));

        expect(onChange).toHaveBeenCalledWith([]);
    });

    it('opens listbox when placeholder is clicked', async () => {
        const user = userEvent.setup();

        render(<MultiSelect aria-label="Метки" options={OPTIONS} placeholder="Выберите…" />);

        await user.click(screen.getByText('Выберите…'));

        expect(screen.getByRole('listbox')).toBeInTheDocument();
    });

    it('removes one tag', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <AdminUiProvider>
                <MultiSelect aria-label="Метки" options={OPTIONS} value={['vip', 'regular']} onChange={onChange} />
            </AdminUiProvider>
        );

        const tags = screen.getAllByRole('row');
        expect(tags.length).toBeGreaterThanOrEqual(1);

        const removeButtons = screen.getAllByRole('button').filter(btn => btn.getAttribute('slot') === 'remove');
        expect(removeButtons.length).toBeGreaterThanOrEqual(1);

        await user.click(removeButtons[0]!);

        expect(onChange).toHaveBeenCalled();
        const next = onChange.mock.calls.at(-1)?.[0] as string[];
        expect(next).toHaveLength(1);
        expect(next).not.toContain('vip');
    });

    it('opens listbox when tag label is clicked without removing', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <AdminUiProvider>
                <MultiSelect aria-label="Метки" options={OPTIONS} value={['vip', 'regular']} onChange={onChange} />
            </AdminUiProvider>
        );

        const vipTag = screen.getAllByRole('row').find(row => row.textContent?.includes('vip'));
        expect(vipTag).toBeTruthy();

        await user.click(within(vipTag!).getByText('vip'));

        expect(onChange).not.toHaveBeenCalled();
        expect(screen.getByRole('listbox')).toBeInTheDocument();
    });

    it('does not open when disabled', async () => {
        const user = userEvent.setup();

        render(<MultiSelect aria-label="Метки" options={OPTIONS} disabled />);

        const trigger = screen.getByRole('button', { name: /Метки/ });

        expect(trigger).toBeDisabled();

        await user.click(trigger);

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('keeps a read-only selection without remove controls or an open list', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <MultiSelect
                    aria-label="Метки"
                    options={OPTIONS}
                    value={['vip', 'regular']}
                    readOnly
                    clear
                    onChange={onChange}
                />
            </AdminUiProvider>
        );

        const trigger = screen.getByRole('button', { name: /Метки/ });

        expect(trigger).not.toBeDisabled();
        expect(trigger.closest(`.${triggerStyles.triggerWrap}`)).toHaveAttribute('data-readonly', 'true');
        expect(screen.queryByRole('button', { name: 'Очистить' })).not.toBeInTheDocument();
        expect(document.querySelectorAll(`button.${triggerStyles.tagRemove}`)).toHaveLength(0);

        await user.click(trigger);

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(onChange).not.toHaveBeenCalled();
    });

    it('keeps a disabled selection without tag remove controls', () => {
        render(<MultiSelect aria-label="Метки" options={OPTIONS} value={['vip', 'regular']} disabled />);

        expect(screen.getByRole('button', { name: /Метки/ })).toBeDisabled();
        expect(document.querySelectorAll(`button.${triggerStyles.tagRemove}`)).toHaveLength(0);
    });

    it('disables the overflow chip when disabled', () => {
        vi.spyOn(tagOverflow, 'useTagOverflow').mockReturnValue({
            visibleCount: 1,
            containerRef: { current: null },
            measureRef: { current: null },
            overflowMeasureRef: { current: null },
        });

        render(
            <AdminUiProvider labels={{ moreSelected: 'ещё выбрано' }}>
                <MultiSelect aria-label="Метки" options={OPTIONS} value={['vip', 'regular']} disabled />
            </AdminUiProvider>
        );

        const overflowChip = screen.getByRole('button', { name: /ещё выбрано/ });

        expect(overflowChip).toBeDisabled();

        vi.restoreAllMocks();
    });

    it('sets data-invalid when invalid', () => {
        const { container } = render(<MultiSelect aria-label="Метки" options={OPTIONS} invalid />);

        expect(container.querySelector('[data-invalid]')).toBeInTheDocument();
    });

    it('works inside Field', async () => {
        const user = userEvent.setup();

        render(
            <Field>
                <Field.Label>Метки</Field.Label>
                <FieldBoundMultiSelect />
            </Field>
        );

        await user.click(screen.getByRole('button', { name: /Метки/ }));

        const listbox = screen.getByRole('listbox');

        expect(within(listbox).getByRole('option', { name: 'vip' })).toBeInTheDocument();
    });

    it('closes the list on a click outside into a non-focusable area and keeps the tags', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <>
                <MultiSelect aria-label="Метки" options={OPTIONS} defaultValue={['vip']} onChange={onChange} />
                <p data-test-id="outside">outside</p>
            </>
        );

        await user.click(screen.getByRole('button', { name: /Метки/ }));

        expect(screen.getByRole('listbox')).toBeInTheDocument();

        await user.click(screen.getByTestId('outside'));

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Метки/ })).toHaveAttribute('aria-expanded', 'false');
        expect(screen.getByRole('row', { name: 'vip' })).toBeInTheDocument();
        expect(onChange).not.toHaveBeenCalled();
    });

    it('toggles the list from the trigger button', async () => {
        const user = userEvent.setup();

        render(<MultiSelect aria-label="Метки" options={OPTIONS} />);

        const trigger = screen.getByRole('button', { name: /Метки/ });

        await user.click(trigger);

        expect(screen.getByRole('listbox')).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: /Метки/, hidden: true }));

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('does not open when interactive target inside trigger is clicked', () => {
        render(
            <AdminUiProvider>
                <MultiSelect aria-label="Метки" options={OPTIONS} value={['vip']} />
            </AdminUiProvider>
        );

        const group = screen.getByRole('group');
        const row = screen.getByRole('row');

        fireEvent.click(group, { target: row });

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('does not open from field click when disabled', () => {
        render(
            <AdminUiProvider>
                <MultiSelect aria-label="Метки" options={OPTIONS} value={['vip']} disabled />
            </AdminUiProvider>
        );

        fireEvent.click(screen.getByRole('group'));

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('hides clear button for empty or non-array select values', () => {
        const { rerender, container } = render(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <SelectStateContext.Provider value={{ value: null, setValue: vi.fn() } as never}>
                    <FieldMultiSelectClearButton isDisabled={false} size="md" variant="primary" />
                </SelectStateContext.Provider>
            </AdminUiProvider>
        );

        expect(container.querySelector(`.${clearStyles.clear}`)).not.toBeInTheDocument();

        rerender(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <SelectStateContext.Provider value={{ value: 'vip', setValue: vi.fn() } as never}>
                    <FieldMultiSelectClearButton isDisabled={false} size="md" variant="primary" />
                </SelectStateContext.Provider>
            </AdminUiProvider>
        );

        expect(container.querySelector(`.${clearStyles.clear}`)).toBeInTheDocument();

        rerender(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <SelectStateContext.Provider value={{ value: [], setValue: vi.fn() } as never}>
                    <FieldMultiSelectClearButton isDisabled={false} size="md" variant="primary" />
                </SelectStateContext.Provider>
            </AdminUiProvider>
        );

        expect(container.querySelector(`.${clearStyles.clear}`)).not.toBeInTheDocument();
    });

    it('shows selected tags from value and from defaultValue', () => {
        const onChange = vi.fn();
        const { rerender, unmount } = render(
            <MultiSelect aria-label="Метки" options={OPTIONS} value={['vip', 'regular']} onChange={onChange} />
        );

        expect(screen.getByRole('row', { name: 'vip' })).toBeInTheDocument();
        expect(screen.getByRole('row', { name: 'постоянный клиент' })).toBeInTheDocument();

        rerender(<MultiSelect aria-label="Метки" options={OPTIONS} value={['regular']} onChange={onChange} />);

        expect(screen.queryByRole('row', { name: 'vip' })).not.toBeInTheDocument();
        expect(onChange).not.toHaveBeenCalled();
        unmount();

        render(<MultiSelect aria-label="Метки" options={OPTIONS} defaultValue={['vip']} />);

        expect(screen.getByRole('row', { name: 'vip' })).toBeInTheDocument();
    });

    it('does not select a disabled option', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<MultiSelect aria-label="Метки" options={OPTIONS} onChange={onChange} />);

        await user.click(screen.getByRole('button', { name: /Метки/ }));

        const blocked = screen.getByRole('option', { name: 'опт' });

        expect(blocked).toHaveAttribute('aria-disabled', 'true');

        await user.click(blocked);
        expect(onChange).not.toHaveBeenCalled();

        await user.click(screen.getByRole('option', { name: 'vip' }));
        expect(onChange).toHaveBeenCalledWith(['vip']);
    });

    it('commits with the keyboard and returns focus on Escape', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<MultiSelect aria-label="Метки" options={OPTIONS} onChange={onChange} />);

        const trigger = screen.getByRole('button', { name: /Метки/ });

        trigger.focus();
        await user.keyboard('{ArrowDown}');

        expect(screen.getByRole('listbox')).toBeInTheDocument();

        await user.keyboard('{Escape}');

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        await waitFor(() => {
            expect(trigger).toHaveFocus();
        });

        await user.keyboard('{ArrowDown}{Enter}');

        expect(onChange).toHaveBeenCalledWith(['vip']);
    });

    it('removes the focused tag with Backspace', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <AdminUiProvider>
                <MultiSelect aria-label="Метки" options={OPTIONS} value={['vip', 'regular']} onChange={onChange} />
            </AdminUiProvider>
        );

        const vip = screen.getByRole('row', { name: 'vip' });

        vip.focus();
        await user.keyboard('{Backspace}');

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith(['regular']);
    });

    it('does not add the same option twice', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<MultiSelect aria-label="Метки" options={OPTIONS} onChange={onChange} />);

        await user.click(screen.getByRole('button', { name: /Метки/ }));
        await user.click(screen.getByRole('option', { name: 'vip' }));
        await user.click(screen.getByRole('option', { name: 'vip' }));

        expect(onChange).toHaveBeenNthCalledWith(1, ['vip']);
        expect(onChange).toHaveBeenLastCalledWith([]);
        expect(
            onChange.mock.calls.every(call => new Set(call[0] as string[]).size === (call[0] as string[]).length)
        ).toBe(true);
    });

    it('assigns object ref', () => {
        const ref = createRef<HTMLDivElement>();

        render(<MultiSelect ref={ref} aria-label="Метки" options={OPTIONS} />);

        expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('shows the option prefix in the tag and the measure row', () => {
        const options = [
            {
                value: 'vip',
                label: 'vip',
                prefix: (
                    <span data-test-id="prefix-vip" aria-hidden>
                        V
                    </span>
                ),
            },
        ];

        render(<MultiSelect aria-label="Метки" options={options} value={['vip']} onChange={() => undefined} />);

        const tag = screen.getByRole('row', { name: 'vip' });

        expect(within(tag).getByTestId('prefix-vip')).toBeInTheDocument();
        expect(screen.getAllByTestId('prefix-vip')).toHaveLength(2);
    });

    it('has no axe violations in the default, disabled, and invalid states', async () => {
        const { container, unmount } = render(<MultiSelect aria-label="Метки" options={OPTIONS} />);
        expect(await axe(container)).toHaveNoViolations();
        unmount();

        const disabled = render(<MultiSelect aria-label="Метки" options={OPTIONS} disabled />);
        expect(await axe(disabled.container)).toHaveNoViolations();
        disabled.unmount();

        const invalid = render(<MultiSelect aria-label="Метки" options={OPTIONS} invalid />);
        expect(await axe(invalid.container)).toHaveNoViolations();
    });
});
