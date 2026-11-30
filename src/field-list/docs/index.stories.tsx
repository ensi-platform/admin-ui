import { type ArgTypes, type Meta, type StoryObj } from '@storybook/react';

import { type IFieldListProps } from '../types';

import DescriptionEn from './Description.en.md';
import DescriptionRu from './Description.ru.md';
import ExampleEn from './Example.en.md';
import ExampleRu from './Example.ru.md';

import { FieldListStoryComponent } from '.';

const DEFAULT_ARGS: IFieldListProps = {
    name: 'phones',
    empty: () => '',
    addLabel: 'Add',
    removeLabel: 'Remove',
    disabled: false,
    min: 1,
    children: () => null,
};

const DEFAULT_ARG_TYPES: ArgTypes<Partial<IFieldListProps>> = {
    disabled: { control: { type: 'boolean' } },
    min: { control: { type: 'number' } },
    addLabel: { control: { type: 'text' } },
    removeLabel: { control: { type: 'text' } },
};

export default {
    title: 'Form/FieldList',
    component: FieldListStoryComponent,
    parameters: {
        docsDescriptionByLocale: {
            ru: DescriptionRu,
            en: DescriptionEn,
        },
        docsExampleByLocale: {
            ru: ExampleRu,
            en: ExampleEn,
        },
        controls: {
            expanded: true,
        },
    },
    args: DEFAULT_ARGS,
    argTypes: DEFAULT_ARG_TYPES,
} satisfies Meta<typeof FieldListStoryComponent>;

export const Default: StoryObj<IFieldListProps> = {};

export const Disabled: StoryObj<IFieldListProps> = {
    args: {
        disabled: true,
    },
};
