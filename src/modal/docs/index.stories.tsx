import { useEffect, useRef, useState } from 'react';

import { type ArgTypes, type Meta, type StoryObj } from '@storybook/react';

import { Button } from '@/button';

import { Modal } from '../Component';
import { type IModalProps } from '../types';

import { docsCssVariables } from './cssVariables';
import DescriptionEn from './Description.en.md';
import DescriptionRu from './Description.ru.md';
import ExampleEn from './Example.en.md';
import ExampleRu from './Example.ru.md';

import { ModalStoryComponent } from '.';

const DEFAULT_ARGS: Partial<IModalProps> = {
    size: 'md',
    variant: 'primary',
    fullscreen: false,
    dismissable: true,
    keyboardDismissable: true,
    pending: false,
};

const DEFAULT_ARG_TYPES: ArgTypes<Partial<IModalProps>> = {
    size: { control: { type: 'select' } },
    variant: { control: { type: 'select' } },
    fullscreen: { control: { type: 'boolean' } },
    dismissable: { control: { type: 'boolean' } },
    keyboardDismissable: { control: { type: 'boolean' } },
    pending: { control: { type: 'boolean' } },
};

const ModalDemo = ({
    triggerLabel,
    ...props
}: Omit<IModalProps, 'open' | 'onOpenChange' | 'children'> & {
    triggerLabel?: string;
}) => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>{triggerLabel ?? 'Open Modal'}</Button>
            <Modal {...props} open={open} onOpenChange={setOpen}>
                <Modal.Header>
                    <Modal.Title>Title</Modal.Title>
                    <Modal.CloseButton />
                </Modal.Header>
                <Modal.Body>Modal content.</Modal.Body>
                <Modal.Footer>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={() => setOpen(false)}>Save</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default {
    title: 'Overlays/Modal',
    component: ModalStoryComponent,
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
    args: DEFAULT_ARGS,
    argTypes: DEFAULT_ARG_TYPES,
} satisfies Meta<typeof ModalStoryComponent>;

export const Default: StoryObj<IModalProps> = {
    render: args => <ModalDemo {...args} />,
};

export const Sizes: StoryObj<IModalProps> = {
    render: () => (
        <div style={{ display: 'flex', gap: 8 }}>
            <ModalDemo size="sm" triggerLabel="Open Modal sm" />
            <ModalDemo size="md" triggerLabel="Open Modal md" />
            <ModalDemo size="lg" triggerLabel="Open Modal lg" />
        </div>
    ),
};

export const Fullscreen: StoryObj<IModalProps> = {
    render: () => <ModalDemo fullscreen />,
};

const PendingDemo = () => {
    const [open, setOpen] = useState(false);
    const [pending, setPending] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(
        () => () => {
            if (timerRef.current != null) {
                clearTimeout(timerRef.current);
            }
        },
        []
    );

    const save = () => {
        setPending(true);
        timerRef.current = setTimeout(() => {
            setPending(false);
            setOpen(false);
        }, 1500);
    };

    return (
        <>
            <Button onClick={() => setOpen(true)}>Open (pending demo)</Button>
            <Modal open={open} pending={pending} onOpenChange={setOpen}>
                <Modal.Header>
                    <Modal.Title>Save simulation</Modal.Title>
                    <Modal.CloseButton />
                </Modal.Header>
                <Modal.Body>Escape and outside click are blocked while saving.</Modal.Body>
                <Modal.Footer>
                    <Button disabled={pending} type="button" variant="secondary" onClick={() => setOpen(false)}>
                        Cancel
                    </Button>
                    <Button loading={pending} type="button" onClick={save}>
                        Save
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export const Pending: StoryObj<IModalProps> = {
    render: () => <PendingDemo />,
};
