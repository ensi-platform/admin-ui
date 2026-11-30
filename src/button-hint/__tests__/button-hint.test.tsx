import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { axe } from '@/test/axe';

import { ButtonHint } from '../index';

describe('ButtonHint', () => {
    it('renders a button when hint is omitted', async () => {
        const user = userEvent.setup();

        render(<ButtonHint>Save</ButtonHint>);

        await user.tab();

        expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus();
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('shows the hint on focus', async () => {
        const user = userEvent.setup();

        render(<ButtonHint hint="Saves the draft">Save</ButtonHint>);

        await user.tab();

        await waitFor(() => {
            expect(screen.getByRole('tooltip')).toHaveTextContent('Saves the draft');
        });
    });

    it('shows the hint when the button is disabled', async () => {
        const user = userEvent.setup();

        render(
            <ButtonHint disabled hint="Cannot save">
                Save
            </ButtonHint>
        );

        await user.tab();

        await waitFor(() => {
            expect(screen.getByRole('tooltip')).toHaveTextContent('Cannot save');
        });
        expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('aria-disabled', 'true');
    });

    it('calls onClick', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <ButtonHint hint="Saves the draft" onClick={onClick}>
                Save
            </ButtonHint>
        );

        await user.click(screen.getByRole('button', { name: 'Save' }));

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('sets data-test-id from dataTestId', () => {
        render(<ButtonHint dataTestId="save">Save</ButtonHint>);

        expect(screen.getByTestId('save')).toBeInTheDocument();
    });

    it('has no axe violations', async () => {
        const { container } = render(<ButtonHint hint="Saves the draft">Save</ButtonHint>);

        expect(await axe(container)).toHaveNoViolations();
    });
});
