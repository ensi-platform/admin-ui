import { type ReactNode } from 'react';

import { Button } from '@/button';
import { GridLayout } from '@/grid-layout';
import { Trash } from '@/icons';

interface IFieldListRowProps {
    children: ReactNode;
    disabled: boolean;
    removeLabel: string;
    onRemove: () => void;
}

export const FieldListRow = ({ children, disabled, removeLabel, onRemove }: IFieldListRowProps) => (
    <GridLayout align="end" cols={['minmax(0, 1fr)', 'auto']} gap={8}>
        {children}
        <Button
            aria-label={removeLabel}
            disabled={disabled}
            hidden
            icon={{ Component: Trash }}
            type="button"
            variant="secondary"
            onClick={onRemove}
        >
            {removeLabel}
        </Button>
    </GridLayout>
);
