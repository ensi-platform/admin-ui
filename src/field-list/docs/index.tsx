import { Form } from '@/form';
import { FormInput } from '@/input';

import { FieldList } from '../Component';
import { type IFieldListProps } from '../types';

/** Story wrapper for react-docgen-typescript. */
export const FieldListStoryComponent = (props: IFieldListProps) => (
    <Form initialValues={{ phones: [''] }} onSubmit={() => undefined}>
        <FieldList {...props}>{({ name }) => <FormInput name={name} label="Phone" />}</FieldList>
    </Form>
);

FieldListStoryComponent.displayName = 'FieldList';
