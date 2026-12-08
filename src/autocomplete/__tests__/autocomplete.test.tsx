import { createRef } from 'react';

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import listStyles from '@/combobox/components/List/styles.module.css';
import triggerStyles from '@/combobox/components/Trigger/styles.module.css';
import { Field, useField } from '@/field';
import clearStyles from '@/field-clear-button/styles.module.css';
import { AdminUiProvider } from '@/provider';
import { axe } from '@/test/axe';

import { Autocomplete } from '..';

import styles from '../styles.module.css';

const OPTIONS = [
    { value: 'msk', label: 'Москва' },
    { value: 'spb', label: 'Санкт-Петербург' },
    { value: 'kzn', label: 'Казань', disabled: true },
];

class LoadMoreObserver {
    observe() {
        return undefined;
    }

    unobserve() {
        return undefined;
    }

    disconnect() {
        return undefined;
    }

    takeRecords() {
        return [];
    }
}

const FieldBoundAutocomplete = () => {
    const { controlProps, size, invalid, disabled } = useField();

    return <Autocomplete {...controlProps} options={OPTIONS} size={size} invalid={invalid} disabled={disabled} />;
};

describe('Autocomplete', () => {
    it('renders combobox', () => {
        render(<Autocomplete aria-label="City" options={OPTIONS} />);

        expect(screen.getByRole('combobox', { name: /City/ })).toBeInTheDocument();
    });

    it('sets data-test-id from dataTestId', () => {
        render(<Autocomplete aria-label="City" options={OPTIONS} dataTestId="city-autocomplete" />);

        expect(screen.getByTestId('city-autocomplete')).toBeInTheDocument();
    });

    it('applies size and variant classes', () => {
        const { container } = render(<Autocomplete aria-label="City" options={OPTIONS} size="sm" variant="primary" />);

        expect(container.querySelector(`.${triggerStyles.sm}`)).toBeInTheDocument();
        expect(container.querySelector(`.${triggerStyles.primary}`)).toBeInTheDocument();
    });

    it('applies block class by default', () => {
        render(<Autocomplete aria-label="City" options={OPTIONS} dataTestId="city-autocomplete" />);

        expect(screen.getByTestId('city-autocomplete')).toHaveClass(styles.block);
    });

    it('filters and selects an option', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Autocomplete aria-label="City" options={OPTIONS} onChange={onChange} />);

        const input = screen.getByRole('combobox', { name: /City/ });

        await user.click(input);
        await user.type(input, 'Санкт');

        const listbox = await screen.findByRole('listbox');

        expect(listbox).toHaveClass(listStyles.md);
        await user.click(screen.getByRole('option', { name: 'Санкт-Петербург' }));

        expect(onChange).toHaveBeenCalledWith('spb');
    });

    it('shows the next-page loader', async () => {
        const user = userEvent.setup();

        vi.stubGlobal('IntersectionObserver', LoadMoreObserver);

        render(
            <AdminUiProvider>
                <Autocomplete
                    aria-label="City"
                    options={OPTIONS}
                    clientFilter={false}
                    hasMore
                    isLoadingMore
                    onLoadMore={() => undefined}
                />
            </AdminUiProvider>
        );

        const input = screen.getByRole('combobox', { name: /City/ });

        await user.click(input);
        await user.type(input, 'М');

        expect(await screen.findByRole('option', { name: 'Загрузка подсказок' })).toBeInTheDocument();
    });

    it('keeps a load-more sentinel without the page loader', async () => {
        const user = userEvent.setup();

        vi.stubGlobal('IntersectionObserver', LoadMoreObserver);

        render(
            <AdminUiProvider>
                <Autocomplete
                    aria-label="City"
                    options={OPTIONS}
                    clientFilter={false}
                    hasMore
                    onLoadMore={() => undefined}
                />
            </AdminUiProvider>
        );

        const input = screen.getByRole('combobox', { name: /City/ });

        await user.click(input);
        await user.type(input, 'М');

        expect(await screen.findByRole('option', { name: 'Москва' })).toBeInTheDocument();
        expect(screen.queryByRole('option', { name: 'Загрузка подсказок' })).not.toBeInTheDocument();
    });

    it('shows an error status when suggest fails', async () => {
        const user = userEvent.setup();

        render(
            <AdminUiProvider>
                <Autocomplete aria-label="City" options={[]} isError clientFilter={false} />
            </AdminUiProvider>
        );

        await user.click(screen.getByRole('button', { name: /предложени|Show suggestions|suggestions/i }));

        expect(await screen.findByRole('status')).toHaveTextContent('Не удалось загрузить подсказки');
    });

    it('clears value when clear is clicked', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <Autocomplete aria-label="City" options={OPTIONS} value="msk" clear onChange={onChange} />
            </AdminUiProvider>
        );

        expect(document.querySelector(`.${clearStyles.clear}`)).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Очистить' }));

        expect(onChange).toHaveBeenCalledWith(null);
    });

    it('shows loading status', async () => {
        const user = userEvent.setup();

        render(
            <AdminUiProvider>
                <Autocomplete aria-label="City" options={[]} isLoading clientFilter={false} />
            </AdminUiProvider>
        );

        await user.click(screen.getByRole('button', { name: /предложени|Show suggestions|suggestions/i }));

        expect(await screen.findByRole('status')).toHaveAttribute('aria-label', 'Загрузка подсказок');
    });

    it('opens the list from a field click', async () => {
        const user = userEvent.setup();

        render(<Autocomplete aria-label="City" options={OPTIONS} />);

        const input = screen.getByRole('combobox', { name: /City/ });

        await user.click(input);

        expect(screen.getByRole('listbox')).toBeInTheDocument();
        expect(input).toHaveValue('');

        await user.click(input);

        expect(screen.getByRole('listbox')).toBeInTheDocument();
    });

    it('focuses the field when the frame is clicked and closes the previous list', async () => {
        const user = userEvent.setup();

        render(
            <>
                <Autocomplete aria-label="City" options={OPTIONS} />
                <Autocomplete aria-label="Town" options={OPTIONS} />
            </>
        );

        const town = screen.getByRole('combobox', { name: 'Town' });
        const frame = town.parentElement;

        if (!frame) {
            throw new Error('combobox frame is missing');
        }

        await user.click(screen.getByRole('combobox', { name: 'City' }));

        expect(screen.getByRole('listbox')).toBeInTheDocument();

        await user.click(frame);

        expect(town).toHaveFocus();
        expect(town).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getAllByRole('listbox')).toHaveLength(1);
    });

    it('does not open the list when clear is clicked', async () => {
        const user = userEvent.setup();

        render(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <Autocomplete aria-label="City" options={OPTIONS} value="msk" clear />
            </AdminUiProvider>
        );

        await user.click(screen.getByRole('button', { name: 'Очистить' }));

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('does not open when disabled', async () => {
        const user = userEvent.setup();

        render(<Autocomplete aria-label="City" options={OPTIONS} disabled />);

        await user.click(screen.getByRole('combobox', { name: /City/ }));

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('keeps a read-only value focusable and unchanged', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <AdminUiProvider labels={{ clear: 'Очистить' }}>
                <Autocomplete
                    aria-label="City"
                    options={OPTIONS}
                    value="msk"
                    inputValue="Москва"
                    readOnly
                    clear
                    onChange={onChange}
                />
            </AdminUiProvider>
        );

        const input = screen.getByRole('combobox', { name: /City/ });

        expect(input).toHaveAttribute('readonly');
        expect(input.closest(`.${triggerStyles.triggerWrap}`)).toHaveAttribute('data-readonly', 'true');

        await user.click(input);
        await user.keyboard('{ArrowDown}');

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        expect(onChange).not.toHaveBeenCalled();
        expect(screen.queryByRole('button', { name: 'Очистить' })).not.toBeInTheDocument();
    });

    it('wires Field control props', () => {
        render(
            <Field>
                <Field.Label>Город</Field.Label>
                <FieldBoundAutocomplete />
            </Field>
        );

        expect(screen.getByRole('combobox', { name: 'Город' })).toBeInTheDocument();
    });

    it('shows the selected label from value and from defaultValue', () => {
        const onChange = vi.fn();
        const { rerender, unmount } = render(
            <Autocomplete aria-label="City" options={OPTIONS} value="msk" onChange={onChange} />
        );

        const input = screen.getByRole('combobox', { name: /City/ });

        expect(input).toHaveValue('Москва');

        rerender(<Autocomplete aria-label="City" options={OPTIONS} value="spb" onChange={onChange} />);

        expect(input).toHaveValue('Санкт-Петербург');
        expect(onChange).not.toHaveBeenCalled();
        unmount();

        render(<Autocomplete aria-label="City" options={OPTIONS} defaultValue="spb" />);

        expect(screen.getByRole('combobox', { name: /City/ })).toHaveValue('Санкт-Петербург');
    });

    it('does not select a disabled option', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Autocomplete aria-label="City" options={OPTIONS} onChange={onChange} />);

        const input = screen.getByRole('combobox', { name: /City/ });

        await user.click(input);
        await user.keyboard('{ArrowDown}');

        const blocked = screen.getByRole('option', { name: 'Казань' });

        expect(blocked).toHaveAttribute('aria-disabled', 'true');

        await user.click(blocked);
        expect(onChange).not.toHaveBeenCalled();

        await user.click(screen.getByRole('option', { name: 'Москва' }));
        expect(onChange).toHaveBeenCalledWith('msk');
    });

    it('commits a filtered option with the keyboard and closes on Escape', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Autocomplete aria-label="City" options={OPTIONS} onChange={onChange} />);

        const input = screen.getByRole('combobox', { name: /City/ });

        await user.click(input);
        await user.type(input, 'Санкт');
        await user.keyboard('{Escape}');

        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
        await waitFor(() => {
            expect(input).toHaveFocus();
        });
        expect(onChange).not.toHaveBeenCalled();

        await user.clear(input);
        await user.type(input, 'Санкт');
        await user.keyboard('{ArrowDown}{Enter}');

        expect(onChange).toHaveBeenCalledWith('spb');
    });

    it('moves to the previous option with ArrowUp and commits it', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Autocomplete aria-label="City" options={OPTIONS} onChange={onChange} />);

        const input = screen.getByRole('combobox', { name: /City/ });

        await user.click(input);
        await user.keyboard('{ArrowDown}{ArrowDown}{ArrowUp}{Enter}');

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('msk');
    });

    it('shows the placeholder', () => {
        render(<Autocomplete aria-label="City" options={OPTIONS} placeholder="Город…" />);

        expect(screen.getByRole('combobox', { name: /City/ })).toHaveAttribute('placeholder', 'Город…');
    });

    it('reports typed text and keeps a controlled inputValue', async () => {
        const user = userEvent.setup();
        const onInputChange = vi.fn();

        render(<Autocomplete aria-label="City" options={OPTIONS} inputValue="" onInputChange={onInputChange} />);

        const input = screen.getByRole('combobox', { name: /City/ });

        await user.type(input, 'М');

        expect(onInputChange).toHaveBeenCalledWith('М');
        expect(input).toHaveValue('');
    });

    it('shows defaultInputValue', () => {
        render(<Autocomplete aria-label="City" options={OPTIONS} defaultInputValue="Мос" />);

        expect(screen.getByRole('combobox', { name: /City/ })).toHaveValue('Мос');
    });

    it('keeps the controlled value when the parent ignores onChange', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(<Autocomplete aria-label="City" options={OPTIONS} value="msk" onChange={onChange} />);

        const input = screen.getByRole('combobox', { name: /City/ });

        await user.click(input);

        if (input instanceof HTMLInputElement) {
            input.setSelectionRange(0, input.value.length);
        }

        await user.keyboard('Санкт');
        await user.click(await screen.findByRole('option', { name: 'Санкт-Петербург' }));

        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('spb');
        expect(input).toHaveValue('Санкт');
    });

    it('calls onBlur when focus leaves the field', async () => {
        const user = userEvent.setup();
        const onBlur = vi.fn();

        render(
            <>
                <Autocomplete aria-label="City" options={OPTIONS} onBlur={onBlur} />
                <button type="button">Next</button>
            </>
        );

        await user.tab();
        await user.tab();

        expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('assigns object ref', () => {
        const ref = createRef<HTMLDivElement>();

        render(<Autocomplete ref={ref} aria-label="City" options={OPTIONS} />);

        expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('shows the option prefix only while the input matches the selected label', async () => {
        const user = userEvent.setup();
        const options = [
            {
                value: 'msk',
                label: 'Москва',
                prefix: (
                    <span data-test-id="prefix-msk" aria-hidden>
                        M
                    </span>
                ),
            },
            { value: 'spb', label: 'Санкт-Петербург' },
        ];

        render(<Autocomplete aria-label="City" options={options} value="msk" onChange={() => undefined} />);

        const input = screen.getByRole('combobox', { name: /City/ });

        expect(input).toHaveValue('Москва');
        expect(screen.getByTestId('prefix-msk')).toBeInTheDocument();

        await user.type(input, 'x');

        expect(input).toHaveValue('Москваx');
        expect(screen.queryByTestId('prefix-msk')).not.toBeInTheDocument();
    });

    it('has no axe violations in the default, disabled, read-only, and invalid states', async () => {
        const { container, unmount } = render(<Autocomplete aria-label="City" options={OPTIONS} />);
        expect(await axe(container)).toHaveNoViolations();
        unmount();

        const disabled = render(<Autocomplete aria-label="City" options={OPTIONS} disabled />);
        expect(await axe(disabled.container)).toHaveNoViolations();
        disabled.unmount();

        const readOnly = render(
            <Autocomplete aria-label="City" options={OPTIONS} value="msk" inputValue="Москва" readOnly />
        );
        expect(await axe(readOnly.container)).toHaveNoViolations();
        readOnly.unmount();

        const invalid = render(<Autocomplete aria-label="City" options={OPTIONS} invalid />);
        expect(await axe(invalid.container)).toHaveNoViolations();
    });
});
