import { useState } from 'react';

import { type Meta, type StoryObj } from '@storybook/react';

import { Sortable } from '../Component';

import { docsCssVariables } from './cssVariables';
import DescriptionEn from './Description.en.md';
import DescriptionRu from './Description.ru.md';
import ExampleEn from './Example.en.md';
import ExampleRu from './Example.ru.md';

const seed = [
    { id: 'name', label: 'Name' },
    { id: 'city', label: 'City' },
    { id: 'status', label: 'Status' },
];

const SortableDemo = ({ disabled = false }: { disabled?: boolean }) => {
    const [items, setItems] = useState(seed);

    return (
        <Sortable
            items={items}
            disabled={disabled}
            label="Columns"
            onReorder={ids => setItems(ids.map(id => items.find(item => item.id === id)!))}
        >
            {item => (
                <Sortable.Item id={item.id} textValue={item.label}>
                    {item.label}
                    <Sortable.Handle />
                </Sortable.Item>
            )}
        </Sortable>
    );
};

SortableDemo.displayName = 'Sortable';

export default {
    title: 'Base/Sortable',
    component: SortableDemo,
    parameters: {
        docsDescriptionByLocale: {
            ru: DescriptionRu,
            en: DescriptionEn,
        },
        docsExampleByLocale: {
            ru: ExampleRu,
            en: ExampleEn,
        },
        docsCssVariables,
        controls: {
            expanded: true,
        },
    },
} satisfies Meta<typeof SortableDemo>;

export const Default: StoryObj<typeof SortableDemo> = {};

export const Disabled: StoryObj<typeof SortableDemo> = {
    args: {
        disabled: true,
    },
};

export const Reorder: StoryObj<typeof SortableDemo> = {};
