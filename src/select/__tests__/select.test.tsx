import { createRef } from 'react';

import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent, { PointerEventsCheckLevel } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import listStyles from '@/combobox/components/List/styles.module.css';
import popoverStyles from '@/combobox/components/Popover/styles.module.css';
import triggerStyles from '@/combobox/components/Trigger/styles.module.css';
import { Field, useField } from '@/field';
import clearStyles from '@/field-clear-button/styles.module.css';
import { AddonButton } from '@/input/components/Addon';
import { AdminUiProvider } from '@/provider';
import { axe } from '@/test/axe';

import { Select } from '..';

import styles from '../styles.module.css';

const OPTIONS = [
    { value: 'draft', label: 'Черновик' },
    { value: 'published', label: 'Опубликован' },
    { value: 'archived', label: 'Архив', disabled: true },
];

const FieldBoundSelect = () => {
    const { controlProps, size, invalid, disabled } = useField();

    return <Select {...controlProps} options={OPTIONS} size={size} invalid={invalid} disabled={disabled} />;
};

describe('Select', () => {
    it('renders combobox', () => {
        render(<Select aria-label="Status" options={OPTIONS} />);

        expect(screen.getByRole('button', { name: /Status/ })).toBeInTheDocument();
    });

    it('sets data-test-id from dataTestId', () => {
        render(<Select aria-label="Status" options={OPTIONS} dataTestId="status-select" />);

        expect(screen.getByTestId('status-select')).toBeInTheDocument();
    });

    it('applies size and variant classes', () => {
        const { container } = render(<Select aria-label="Status" options={OPTIONS} size="sm" variant="primary" />);

        expect(container.querySelector(`.${triggerStyles.sm}`)).toBeInTheDocument();
        expect(container.querySelector(`.${triggerStyles.primary}`)).toBeInTheDocument();
    });

    it('applies list size and variant classes when open', async () => {
        const user = userEvent.setup();

        render(<Select aria-label="Status" options={OPTIONS} size="sm" variant="primary" />);

        await user.click(screen.getByRole('button', { name: /Status/ }));

        const listbox = screen.getByRole('listbox');
        const popover = listbox.closest(`.${popoverStyles.root}`);

        expect(popover).toHaveClass(popoverStyles.primary);
        expect(listbox).toHaveClass(listStyles.sm);
    });

    it('applies clear size and variant classes', () => {
        const { container } = render(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <Select aria-label="Status" options={OPTIONS} value="draft" clear size="lg" variant="primary" />
            </AdminUiProvider>
        );

        const clearButton = container.querySelector(`.${clearStyles.clear}`);

        expect(clearButton).toHaveClass(clearStyles.lg);
        expect(clearButton).toHaveClass(clearStyles.primary);
    });

    it('applies block class by default', () => {
        render(<Select aria-label="Status" options={OPTIONS} dataTestId="status-select" />);

        expect(screen.getByTestId('status-select')).toHaveClass(styles.block);
    });

    it('omits block class when block={false}', () => {
        render(<Select aria-label="Status" options={OPTIONS} dataTestId="status-select" block={false} />);

        expect(screen.getByTestId('status-select')).not.toHaveClass(styles.block);
    });

    it('selects an option', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Select aria-label="Status" options={OPTIONS} onChange={onChange} />);

        await user.click(screen.getByRole('button', { name: /Status/ }));
        await user.click(screen.getByRole('option', { name: 'Опубликован' }));

        expect(onChange).toHaveBeenCalledWith('published');
    });

    it('clears value when clear is clicked', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        const { container } = render(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <Select aria-label="Status" options={OPTIONS} value="draft" clear onChange={onChange} />
            </AdminUiProvider>
        );

        expect(container.querySelector(`.${triggerStyles.chevron}`)).toBeInTheDocument();
        expect(container.querySelector(`.${clearStyles.clear}`)).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Очистить' }));

        expect(onChange).toHaveBeenCalledWith(null);
    });

    it('does not open when disabled', async () => {
        const user = userEvent.setup();

        render(<Select aria-label="Status" options={OPTIONS} disabled />);

        const trigger = screen.getByRole('button', { name: /Status/ });

        expect(trigger).toBeDisabled();

        await user.click(trigger);

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('keeps a read-only value focusable and unchanged', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <Select aria-label="Status" options={OPTIONS} value="draft" readOnly clear onChange={onChange} />
            </AdminUiProvider>
        );

        const trigger = screen.getByRole('button', { name: /Status/ });

        expect(trigger).not.toBeDisabled();
        expect(trigger.closest(`.${triggerStyles.triggerWrap}`)).toHaveAttribute('data-readonly', 'true');

        await user.click(trigger);
        await user.keyboard('{ArrowDown}');
        await user.keyboard('{ArrowRight}');
        await user.keyboard('{ArrowLeft}');
        await user.keyboard('п');

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(onChange).not.toHaveBeenCalled();
        expect(screen.queryByRole('button', { name: 'Очистить' })).not.toBeInTheDocument();
    });

    it('does not block browser shortcuts in read-only state', async () => {
        const user = userEvent.setup();

        render(<Select aria-label="Status" options={OPTIONS} value="draft" readOnly />);

        const trigger = screen.getByRole('button', { name: /Status/ });

        await user.click(trigger);

        [{ key: 'F5' }, { key: 'r', ctrlKey: true }].forEach(init => {
            const event = new KeyboardEvent('keydown', { ...init, bubbles: true, cancelable: true });
            trigger.dispatchEvent(event);
            expect(event.defaultPrevented).toBe(false);
        });
    });

    it('sets data-invalid when invalid', () => {
        const { container } = render(<Select aria-label="Status" options={OPTIONS} invalid />);

        expect(container.querySelector('[data-invalid]')).toBeInTheDocument();
    });

    it('works inside Field', async () => {
        const user = userEvent.setup();

        render(
            <Field>
                <Field.Label>Статус</Field.Label>
                <FieldBoundSelect />
            </Field>
        );

        await user.click(screen.getByRole('button', { name: /Статус/ }));

        const listbox = screen.getByRole('listbox');

        expect(within(listbox).getByRole('option', { name: 'Черновик' })).toBeInTheDocument();
    });

    it('opens from field click on Group', () => {
        render(<Select aria-label="Status" options={OPTIONS} />);

        fireEvent.click(screen.getByRole('group'));

        expect(screen.getByRole('listbox')).toBeInTheDocument();
        expect(document.querySelector('[data-testid="underlay"]')).not.toBeInTheDocument();
    });

    it('closes the list on a second field click', async () => {
        // jsdom has no layout, so the popover covers the field.
        const user = userEvent.setup({ pointerEventsCheck: PointerEventsCheckLevel.Never });

        render(<Select aria-label="Status" options={OPTIONS} />);

        const field = screen.getByRole('group');

        await user.click(field);

        expect(screen.getByRole('listbox')).toBeInTheDocument();

        await user.click(field);

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Status/ })).toHaveAttribute('aria-expanded', 'false');
    });

    it('focuses the next field from a frame click and closes the previous list', async () => {
        const user = userEvent.setup();

        render(
            <>
                <Select aria-label="Status" options={OPTIONS} />
                <Select aria-label="Stage" options={OPTIONS} />
            </>
        );

        const stage = screen.getByRole('button', { name: /Stage/ });
        const frame = stage.closest('[role="group"]');

        if (!frame) {
            throw new Error('select frame is missing');
        }

        await user.click(screen.getByRole('button', { name: /Status/ }));

        expect(screen.getByRole('listbox')).toBeInTheDocument();

        await user.click(frame);

        const listbox = screen.getByRole('listbox');

        expect(stage).toHaveAttribute('aria-expanded', 'true');
        expect(stage).toHaveAttribute('aria-controls', listbox.id);
        expect(listbox).toHaveFocus();
        expect(screen.getByRole('button', { name: /Status/, hidden: true })).toHaveAttribute('aria-expanded', 'false');
    });

    it('closes the list on a click outside into a non-focusable area', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <>
                <Select aria-label="Status" options={OPTIONS} onChange={onChange} />
                <p data-test-id="outside">outside</p>
            </>
        );

        await user.click(screen.getByRole('button', { name: /Status/ }));

        expect(screen.getByRole('listbox')).toBeInTheDocument();

        await user.click(screen.getByTestId('outside'));

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Status/ })).toHaveAttribute('aria-expanded', 'false');
        expect(onChange).not.toHaveBeenCalled();
    });

    it('toggles the list from the trigger button', async () => {
        const user = userEvent.setup();

        render(<Select aria-label="Status" options={OPTIONS} />);

        const trigger = screen.getByRole('button', { name: /Status/ });

        await user.click(trigger);

        expect(screen.getByRole('listbox')).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: /Status/, hidden: true }));

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('does not open when interactive target inside trigger is clicked', () => {
        const { container } = render(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <Select aria-label="Status" options={OPTIONS} value="draft" clear />
            </AdminUiProvider>
        );

        const group = screen.getByRole('group');
        const chevron = container.querySelector(`.${triggerStyles.chevron}`);

        expect(chevron).toBeTruthy();
        fireEvent.click(group, { target: chevron! });

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('shows the selected label and keeps it when the value prop changes', () => {
        const onChange = vi.fn();
        const { rerender } = render(
            <Select aria-label="Status" options={OPTIONS} value="published" onChange={onChange} />
        );

        expect(screen.getByRole('button', { name: /Опубликован/ })).toBeInTheDocument();

        rerender(<Select aria-label="Status" options={OPTIONS} value="draft" onChange={onChange} />);

        expect(screen.getByRole('button', { name: /Черновик/ })).toBeInTheDocument();
        expect(onChange).not.toHaveBeenCalled();
    });

    it('shows the default value label', () => {
        render(<Select aria-label="Status" options={OPTIONS} defaultValue="published" />);

        expect(screen.getByRole('button', { name: /Опубликован/ })).toBeInTheDocument();
    });

    it('does not select a disabled option', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Select aria-label="Status" options={OPTIONS} onChange={onChange} />);

        await user.click(screen.getByRole('button', { name: /Status/ }));

        const archived = screen.getByRole('option', { name: 'Архив' });

        expect(archived).toHaveAttribute('aria-disabled', 'true');

        await user.click(archived);
        expect(onChange).not.toHaveBeenCalled();

        await user.click(screen.getByRole('option', { name: 'Черновик' }));
        expect(onChange).toHaveBeenCalledWith('draft');
    });

    it('commits with the keyboard and returns focus on Escape', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Select aria-label="Status" options={OPTIONS} onChange={onChange} />);

        const trigger = screen.getByRole('button', { name: /Status/ });

        trigger.focus();
        await user.keyboard('{ArrowDown}');

        expect(screen.getByRole('listbox')).toBeInTheDocument();

        await user.keyboard('{Escape}');

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        await waitFor(() => {
            expect(trigger).toHaveFocus();
        });

        await user.keyboard('{ArrowDown}{Enter}');

        expect(onChange).toHaveBeenCalledWith('draft');
        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('does not open from field click when disabled', () => {
        render(<Select aria-label="Status" options={OPTIONS} value="draft" disabled />);

        fireEvent.click(screen.getByRole('group'));

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('shows the placeholder until a value is selected', () => {
        const { rerender } = render(
            <Select aria-label="Status" options={OPTIONS} placeholder="Выберите…" value={null} />
        );

        expect(within(screen.getByRole('group')).getByText('Выберите…')).toBeInTheDocument();

        rerender(<Select aria-label="Status" options={OPTIONS} placeholder="Выберите…" value="draft" />);

        expect(within(screen.getByRole('group')).queryByText('Выберите…')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Черновик/ })).toBeInTheDocument();
    });

    it('keeps the controlled value when the parent ignores onChange', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Select aria-label="Status" options={OPTIONS} value="draft" onChange={onChange} />);

        await user.click(screen.getByRole('button', { name: /Черновик/ }));
        await user.click(screen.getByRole('option', { name: 'Опубликован' }));

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('published');
        expect(screen.getByRole('button', { name: /Черновик/ })).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: /Опубликован/ })).not.toBeInTheDocument();
    });

    it('moves with ArrowUp, Home, and End, and skips a disabled option', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        const options = [
            { value: 'apple', label: 'Apple' },
            { value: 'banana', label: 'Banana', disabled: true },
            { value: 'cherry', label: 'Cherry' },
        ];

        render(<Select aria-label="Fruit" options={options} onChange={onChange} />);

        const trigger = screen.getByRole('button', { name: /Fruit/ });

        trigger.focus();
        await user.keyboard('{ArrowDown}');

        expect(screen.getByRole('option', { name: 'Apple' })).toHaveFocus();

        await user.keyboard('{ArrowDown}');

        expect(screen.getByRole('option', { name: 'Cherry' })).toHaveFocus();

        await user.keyboard('{Home}');

        expect(screen.getByRole('option', { name: 'Apple' })).toHaveFocus();

        await user.keyboard('{End}');

        expect(screen.getByRole('option', { name: 'Cherry' })).toHaveFocus();

        await user.keyboard('{ArrowUp}{Enter}');

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('apple');
    });

    it('jumps to a matching option with type-ahead', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        const options = [
            { value: 'apple', label: 'Apple' },
            { value: 'banana', label: 'Banana' },
            { value: 'cherry', label: 'Cherry' },
        ];

        render(<Select aria-label="Fruit" options={options} onChange={onChange} />);

        const trigger = screen.getByRole('button', { name: /Fruit/ });

        trigger.focus();
        await user.keyboard('{ArrowDown}b');

        expect(screen.getByRole('option', { name: 'Banana' })).toHaveFocus();

        await user.keyboard('{Enter}');

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('banana');
    });

    it('calls onBlur when focus leaves the trigger', async () => {
        const user = userEvent.setup();
        const onBlur = vi.fn();

        render(
            <>
                <Select aria-label="Status" options={OPTIONS} onBlur={onBlur} />
                <button type="button">Next</button>
            </>
        );

        await user.tab();
        await user.tab();

        expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('assigns object ref', () => {
        const ref = createRef<HTMLDivElement>();

        render(<Select ref={ref} aria-label="Status" options={OPTIONS} />);

        expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('places addons around the value', () => {
        const { container } = render(
            <Select
                aria-label="Status"
                options={OPTIONS}
                value="draft"
                clear
                leftAddon="https://"
                rightAddon="kg"
                onChange={() => undefined}
            />
        );

        const group = screen.getByRole('group');
        const left = screen.getByText('https://');
        const value = container.querySelector(`.${triggerStyles.value}`);
        const clear = screen.getByRole('button', { name: 'Очистить' });
        const right = screen.getByText('kg');
        const chevron = container.querySelector(`.${triggerStyles.chevronButton}`);

        const indexOf = (node: Element) => Array.from(node.parentElement?.children ?? []).indexOf(node);

        expect(value).toBeTruthy();
        expect(chevron).toBeTruthy();
        expect(left.parentElement).toBe(group);
        expect(indexOf(left)).toBeLessThan(indexOf(value!));
        expect(clear.parentElement).toBe(right.parentElement);
        expect(indexOf(clear)).toBeLessThan(indexOf(right));
        expect(indexOf(right)).toBeLessThan(indexOf(chevron!));
    });

    it('opens the list when a label addon is clicked', async () => {
        // jsdom has no layout, so the popover covers the field.
        const user = userEvent.setup({ pointerEventsCheck: PointerEventsCheckLevel.Never });

        render(<Select aria-label="Status" options={OPTIONS} leftAddon="https://" />);

        const label = screen.getByText('https://');

        await user.click(label);

        expect(screen.getByRole('listbox')).toBeInTheDocument();

        await user.click(label);

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Status/ })).toHaveAttribute('aria-expanded', 'false');
    });

    it('keeps the list closed when the addon captures the pointer', async () => {
        const user = userEvent.setup();

        render(
            <Select
                aria-label="Status"
                options={OPTIONS}
                leftAddon={<Select.Addon capturePointer>https://</Select.Addon>}
            />
        );

        await user.click(screen.getByText('https://'));

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('does not focus a disabled select from the addon', async () => {
        const user = userEvent.setup();

        render(<Select aria-label="Status" options={OPTIONS} leftAddon="https://" disabled />);

        await user.click(screen.getByText('https://'));

        expect(screen.getByRole('button', { name: /Status/ })).not.toHaveFocus();
    });

    it('does not open the list from an addon button', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <Select
                aria-label="Status"
                options={OPTIONS}
                rightAddon={
                    <AddonButton aria-label="Find" onClick={onClick}>
                        go
                    </AddonButton>
                }
            />
        );

        await user.click(screen.getByRole('button', { name: 'Find' }));

        expect(onClick).toHaveBeenCalledTimes(1);
        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('shows the option prefix in the closed value and in the list', async () => {
        const user = userEvent.setup();
        const options = [
            {
                value: 'draft',
                label: 'Черновик',
                prefix: (
                    <span data-test-id="prefix-draft" aria-hidden>
                        F
                    </span>
                ),
            },
            { value: 'published', label: 'Опубликован' },
        ];

        render(<Select aria-label="Status" options={options} value="draft" onChange={() => undefined} />);

        const value = document.querySelector(`.${triggerStyles.value}`);

        expect(screen.getAllByTestId('prefix-draft')).toHaveLength(1);
        expect(value).toHaveTextContent('Черновик');

        await user.click(screen.getByRole('button', { name: /Status/ }));

        const option = screen.getByRole('option', { name: 'Черновик' });

        expect(within(option).getByTestId('prefix-draft')).toBeInTheDocument();
        expect(screen.getAllByTestId('prefix-draft')).toHaveLength(2);
    });

    it('hides the option prefix when nothing is selected', () => {
        render(
            <Select
                aria-label="Status"
                options={[
                    {
                        value: 'draft',
                        label: 'Черновик',
                        prefix: <span data-test-id="prefix-draft">F</span>,
                    },
                ]}
                placeholder="Выберите"
            />
        );

        expect(screen.queryByTestId('prefix-draft')).not.toBeInTheDocument();
    });

    it('has no axe violations in the default, disabled, read-only, and invalid states', async () => {
        const { container, unmount } = render(<Select aria-label="Status" options={OPTIONS} />);
        expect(await axe(container)).toHaveNoViolations();
        unmount();

        const disabled = render(<Select aria-label="Status" options={OPTIONS} disabled />);
        expect(await axe(disabled.container)).toHaveNoViolations();
        disabled.unmount();

        const readOnly = render(<Select aria-label="Status" options={OPTIONS} value="draft" readOnly />);
        expect(await axe(readOnly.container)).toHaveNoViolations();
        readOnly.unmount();

        const invalid = render(<Select aria-label="Status" options={OPTIONS} invalid />);
        expect(await axe(invalid.container)).toHaveNoViolations();
    });
});
