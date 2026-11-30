import { Button } from '@/button';
import { useFieldArray } from '@/form';
import { GridLayout } from '@/grid-layout';
import { Plus } from '@/icons';

import { FieldListRow } from './components/Row';
import { useScrollOnAdd } from './hooks/useScrollOnAdd';
import { type IFieldListProps } from './types';

export const FieldList = ({
    name,
    empty,
    children,
    disabled = false,
    min = 1,
    addLabel,
    removeLabel,
    dataTestId,
}: IFieldListProps) => {
    const { fields, append, remove } = useFieldArray({ name: name as never });
    const { anchorRef, mark } = useScrollOnAdd(fields.length);
    const add = () => {
        mark();
        append(empty() as never, { shouldFocus: false });
    };

    return (
        <GridLayout cols={1} gap={8} dataTestId={dataTestId}>
            {fields.map((field, index) => (
                <FieldListRow
                    key={field.id}
                    disabled={disabled || fields.length <= min}
                    removeLabel={removeLabel}
                    onRemove={() => remove(index)}
                >
                    {children({ name: `${name}.${index}` })}
                </FieldListRow>
            ))}
            <div ref={anchorRef}>
                <Button
                    disabled={disabled}
                    icon={{ Component: Plus }}
                    size="sm"
                    type="button"
                    variant="secondary"
                    onClick={add}
                >
                    {addLabel}
                </Button>
            </div>
        </GridLayout>
    );
};

FieldList.displayName = 'FieldList';
