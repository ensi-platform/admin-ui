import { type ArgTypes, type Meta, type StoryObj } from '@storybook/react';

import { type TButtonHintProps } from '../types';

import DescriptionEn from './Description.en.md';
import DescriptionRu from './Description.ru.md';
import ExampleEn from './Example.en.md';
import ExampleRu from './Example.ru.md';

import { ButtonHintStoryComponent } from '.';

const DEFAULT_ARGS: TButtonHintProps = {
    children: 'Publish',
    hint: 'Publishes the page',
    size: 'md',
    variant: 'secondary',
    disabled: false,
};

const DEFAULT_ARG_TYPES: ArgTypes<Partial<TButtonHintProps>> = {
    hint: { control: { type: 'text' } },
    size: { control: { type: 'select' } },
    variant: { control: { type: 'select' } },
    disabled: { control: { type: 'boolean' } },
};

export default {
    title: 'Base/ButtonHint',
    component: ButtonHintStoryComponent,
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
} satisfies Meta<typeof ButtonHintStoryComponent>;

export const Default: StoryObj<TButtonHintProps> = {};

export const Disabled: StoryObj<TButtonHintProps> = {
    args: {
        disabled: true,
        hint: 'Cannot publish',
    },
};

export const WithoutHint: StoryObj<TButtonHintProps> = {
    args: {
        hint: undefined,
    },
};
