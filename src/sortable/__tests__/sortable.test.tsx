import { createRef, useState, type ReactElement } from 'react';

import { act, render, screen } from '@testing-library/react';
import { render as renderPure } from '@testing-library/react/pure';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminUiProvider } from '@/provider';
import { axe } from '@/test/axe';

import { SortablePreview } from '../components/Preview';
import { Sortable } from '../index';
import { type ISortableItem } from '../types';

import previewStyles from '../components/Preview/styles.module.css';

interface IColumn extends ISortableItem {
    label: string;
}

const columns: IColumn[] = [
    { id: 'name', label: 'Name' },
    { id: 'date', label: 'Date' },
];

const List = ({ disabled, itemDisabled }: { disabled?: boolean; itemDisabled?: string }) => (
    <Sortable items={columns} onReorder={() => undefined} label="Columns" disabled={disabled}>
        {item => (
            <Sortable.Item id={item.id} textValue={item.label} disabled={item.id === itemDisabled}>
                {item.label}
                <Sortable.Handle />
            </Sortable.Item>
        )}
    </Sortable>
);

const renderWithProvider = (ui: ReactElement) => render(<AdminUiProvider>{ui}</AdminUiProvider>);

describe('Sortable', () => {
    it('renders items in order under the list name', () => {
        renderWithProvider(<List />);

        expect(screen.getByRole('grid', { name: 'Columns' })).toBeInTheDocument();
        expect(screen.getAllByRole('row').map(row => row.textContent)).toEqual(['Name', 'Date']);
    });

    it('sets data-test-id and ref on the list', () => {
        const ref = createRef<HTMLDivElement>();

        renderWithProvider(
            <Sortable ref={ref} items={columns} onReorder={() => undefined} label="Columns" dataTestId="columns">
                {item => (
                    <Sortable.Item id={item.id} textValue={item.label}>
                        {item.label}
                        <Sortable.Handle />
                    </Sortable.Item>
                )}
            </Sortable>
        );

        expect(screen.getByTestId('columns')).toBe(ref.current);
        expect(ref.current).toHaveAccessibleName('Columns');
    });

    it('names the handle from default labels without a provider', () => {
        renderPure(
            <Sortable items={columns} onReorder={() => undefined} label="Columns">
                {item => (
                    <Sortable.Item id={item.id} textValue={item.label}>
                        {item.label}
                        <Sortable.Handle />
                    </Sortable.Item>
                )}
            </Sortable>
        );

        expect(screen.getAllByRole('button', { name: 'Изменить порядок' })).toHaveLength(2);
    });

    it('renames the handle from provider labels', () => {
        render(
            <AdminUiProvider labels={{ sortableReorder: 'Move' }}>
                <List />
            </AdminUiProvider>
        );

        expect(screen.getAllByRole('button', { name: 'Move' })).toHaveLength(2);
    });

    it('does not drag when the list is disabled', () => {
        renderWithProvider(<List disabled />);

        expect(screen.getByRole('row', { name: 'Name' })).toHaveAttribute('aria-disabled', 'true');
        expect(screen.getByRole('row', { name: 'Name' })).not.toHaveAttribute('draggable', 'true');
        expect(screen.getByRole('row', { name: 'Date' })).toHaveAttribute('aria-disabled', 'true');
    });

    it('does not drag a disabled item', () => {
        renderWithProvider(<List itemDisabled="name" />);

        expect(screen.getByRole('row', { name: 'Name' })).toHaveAttribute('aria-disabled', 'true');
        expect(screen.getByRole('row', { name: 'Name' })).not.toHaveAttribute('draggable', 'true');
        expect(screen.getByRole('row', { name: 'Date' })).toHaveAttribute('draggable', 'true');
        expect(screen.getByRole('row', { name: 'Date' })).not.toHaveAttribute('aria-disabled');
    });

    describe('row slide after a reorder', () => {
        const ids = ['a', 'b', 'c'];
        const items: IColumn[] = ids.map(id => ({ id, label: id.toUpperCase() }));
        const LIST_TOP = 100;
        const ROW_STEP = 48;

        interface ISlide {
            key: string;
            transform: string;
            options: KeyframeAnimationOptions;
        }

        const state = { scroll: 0, slides: [] as ISlide[] };
        const originalRect = HTMLElement.prototype.getBoundingClientRect;
        const originalAnimate = HTMLElement.prototype.animate;
        const originalMatchMedia = window.matchMedia;

        /** Row tops follow the real position of the row in the DOM, like a layout would. */
        beforeEach(() => {
            state.scroll = 0;
            state.slides = [];

            HTMLElement.prototype.getBoundingClientRect = function getBoundingClientRect() {
                const grid = this.closest('[role="grid"]');

                if (this.getAttribute('role') === 'grid') {
                    return new DOMRect(0, LIST_TOP - state.scroll, 120, 200);
                }

                if (grid && this.getAttribute('role') === 'row' && this.dataset.key) {
                    const rows = [...grid.querySelectorAll('[role="row"][data-key]')];

                    return new DOMRect(0, LIST_TOP + rows.indexOf(this) * ROW_STEP - state.scroll, 120, 40);
                }

                return new DOMRect();
            };
            HTMLElement.prototype.animate = function animate(keyframes, options) {
                const first = (keyframes as Keyframe[])[0];

                state.slides.push({
                    key: this.dataset.key ?? '',
                    transform: String(first?.transform),
                    options: options as KeyframeAnimationOptions,
                });

                return { cancel: () => undefined } as unknown as Animation;
            };
        });

        afterEach(() => {
            HTMLElement.prototype.getBoundingClientRect = originalRect;
            HTMLElement.prototype.animate = originalAnimate;
            window.matchMedia = originalMatchMedia;
        });

        const Harness = () => {
            const [order, setOrder] = useState(items);

            return (
                <>
                    <button type="button" onClick={() => setOrder(current => [current[2], current[0], current[1]])}>
                        Rotate
                    </button>
                    <Sortable items={order} onReorder={() => undefined} label="Columns">
                        {item => (
                            <Sortable.Item id={item.id} textValue={item.label}>
                                {item.label}
                                <Sortable.Handle />
                            </Sortable.Item>
                        )}
                    </Sortable>
                </>
            );
        };

        const nextFrame = () =>
            act(async () => {
                await new Promise(resolve => {
                    requestAnimationFrame(() => resolve(undefined));
                });
            });

        const slidesByKey = () => Object.fromEntries(state.slides.map(slide => [slide.key, slide.transform]));

        it('slides every row from the place it had in the DOM before the reorder', async () => {
            const user = userEvent.setup();

            renderWithProvider(<Harness />);
            await nextFrame();

            await user.click(screen.getByRole('button', { name: 'Rotate' }));
            await nextFrame();

            expect(screen.getAllByRole('row').map(row => row.textContent)).toEqual(['C', 'A', 'B']);
            expect(slidesByKey()).toEqual({
                a: 'translateY(-48px)',
                b: 'translateY(-48px)',
                c: 'translateY(96px)',
            });
        });

        it('animates the first drop right after mount', async () => {
            const user = userEvent.setup();

            renderWithProvider(<Harness />);

            await user.click(screen.getByRole('button', { name: 'Rotate' }));
            await nextFrame();

            expect(state.slides).toHaveLength(3);
        });

        it('does not animate on the first render or on a rerender with the same order', async () => {
            const { rerender } = renderWithProvider(<List />);

            await nextFrame();

            expect(state.slides).toEqual([]);

            rerender(
                <AdminUiProvider>
                    <List />
                </AdminUiProvider>
            );
            await nextFrame();

            expect(state.slides).toEqual([]);
        });

        it('does not depend on how far the page scrolled between two reorders', async () => {
            const user = userEvent.setup();

            renderWithProvider(<Harness />);
            await nextFrame();

            await user.click(screen.getByRole('button', { name: 'Rotate' }));
            await nextFrame();

            state.slides = [];
            state.scroll = 300;

            await user.click(screen.getByRole('button', { name: 'Rotate' }));
            await nextFrame();

            expect(screen.getAllByRole('row').map(row => row.textContent)).toEqual(['B', 'C', 'A']);
            expect(slidesByKey()).toEqual({
                a: 'translateY(-48px)',
                b: 'translateY(96px)',
                c: 'translateY(-48px)',
            });
        });

        it('does not keep a finished slide on the row', async () => {
            const user = userEvent.setup();

            renderWithProvider(<Harness />);
            await nextFrame();

            await user.click(screen.getByRole('button', { name: 'Rotate' }));
            await nextFrame();

            expect(state.slides.length).toBeGreaterThan(0);
            state.slides.forEach(slide => {
                expect([undefined, 'none', 'backwards']).toContain(slide.options.fill);
            });
        });

        it('does not write inline styles to the rows while measuring', async () => {
            const user = userEvent.setup();

            renderWithProvider(<Harness />);
            await nextFrame();

            await user.click(screen.getByRole('button', { name: 'Rotate' }));
            await nextFrame();

            screen.getAllByRole('row').forEach(row => {
                expect(row).not.toHaveAttribute('style');
            });
        });

        it('does not slide when the user prefers reduced motion', async () => {
            const user = userEvent.setup();

            window.matchMedia = ((query: string) => ({
                matches: query.includes('prefers-reduced-motion'),
                media: query,
                addEventListener: () => undefined,
                removeEventListener: () => undefined,
            })) as unknown as typeof window.matchMedia;

            renderWithProvider(<Harness />);
            await nextFrame();

            await user.click(screen.getByRole('button', { name: 'Rotate' }));
            await nextFrame();

            expect(screen.getAllByRole('row').map(row => row.textContent)).toEqual(['C', 'A', 'B']);
            expect(state.slides).toEqual([]);
        });
    });

    describe('drag preview', () => {
        it('copies the row into an elevated preview with the row width', () => {
            const source = document.createElement('div');

            source.innerHTML = '<span>Name</span><button id="handle" type="button">h</button>';
            Object.defineProperty(source, 'offsetWidth', { value: 240 });

            const { container } = render(<SortablePreview source={source} />);
            const preview = container.querySelector<HTMLElement>(`.${previewStyles.root}`);

            if (!preview) {
                throw new Error('preview is missing');
            }

            expect(preview).toHaveStyle({ width: '240px' });
            expect(preview).toHaveTextContent('Name');
            expect(preview.querySelector('[id]')).toBeNull();
        });
    });

    it('has no axe violations', async () => {
        const { container } = renderWithProvider(<List />);

        expect(await axe(container)).toHaveNoViolations();
    });
});
