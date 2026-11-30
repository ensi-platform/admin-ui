import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Form } from '@/form';
import { axe } from '@/test/axe';

import { FieldList } from '../index';

const renderList = ({
    min = 1,
    disabled = false,
    items = ['a'],
    onSubmit = () => undefined,
}: {
    min?: number;
    disabled?: boolean;
    items?: string[];
    onSubmit?: () => void;
} = {}) =>
    render(
        <Form initialValues={{ items }} onSubmit={onSubmit}>
            <FieldList
                name="items"
                empty={() => ''}
                addLabel="Add"
                removeLabel="Remove"
                min={min}
                disabled={disabled}
                dataTestId="field-list"
            >
                {({ name }) => <span>{name}</span>}
            </FieldList>
        </Form>
    );

describe('FieldList', () => {
    it('names each row from the field path', () => {
        renderList({ items: ['a', 'b'] });

        expect(screen.getByText('items.0')).toBeInTheDocument();
        expect(screen.getByText('items.1')).toBeInTheDocument();
    });

    it('adds a row without submitting the form', async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn();

        renderList({ onSubmit });

        await user.click(screen.getByRole('button', { name: 'Add' }));

        expect(screen.getByText('items.1')).toBeInTheDocument();
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('keeps remove disabled until there are more rows than min', () => {
        renderList({ items: ['a'], min: 1 });

        expect(screen.getByRole('button', { name: 'Remove' })).toBeDisabled();
    });

    it('removes a row when the list is above min', async () => {
        const user = userEvent.setup();

        renderList({ items: ['a', 'b'], min: 1 });

        await user.click(screen.getAllByRole('button', { name: 'Remove' })[0]);

        expect(screen.getAllByText(/^items\.\d$/)).toHaveLength(1);
        expect(screen.getByText('items.0')).toBeInTheDocument();
    });

    it('disables add and remove', () => {
        renderList({ items: ['a', 'b'], disabled: true, min: 1 });

        expect(screen.getByRole('button', { name: 'Add' })).toBeDisabled();
        expect(screen.getAllByRole('button', { name: 'Remove' })[0]).toBeDisabled();
    });

    it('shifts the scroll parent by the added row height', async () => {
        const user = userEvent.setup();
        const scrollBy = vi.fn();

        render(
            <div
                data-test-id="scroller"
                style={{ overflowY: 'auto' }}
                ref={node => {
                    if (node) node.scrollBy = scrollBy;
                }}
            >
                <Form initialValues={{ items: ['a'] }} onSubmit={() => undefined}>
                    <FieldList name="items" empty={() => ''} addLabel="Add" removeLabel="Remove">
                        {({ name }) => <span>{name}</span>}
                    </FieldList>
                </Form>
            </div>
        );

        const anchor = screen.getByRole('button', { name: 'Add' }).parentElement;

        expect(anchor).not.toBeNull();

        const tops = [100, 140];
        let call = 0;

        vi.spyOn(anchor as HTMLElement, 'getBoundingClientRect').mockImplementation(() => {
            const top = tops[Math.min(call, tops.length - 1)] ?? 140;

            call += 1;

            return { top } as DOMRect;
        });

        await user.click(screen.getByRole('button', { name: 'Add' }));

        expect(scrollBy).toHaveBeenCalledWith({ top: 40 });
    });

    it('sets data-test-id from dataTestId', () => {
        renderList();

        expect(screen.getByTestId('field-list')).toBeInTheDocument();
    });

    it('has no axe violations', async () => {
        const { container } = renderList();

        expect(await axe(container)).toHaveNoViolations();
    });
});
