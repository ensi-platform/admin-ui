import { type ComponentPropsWithRef, type ReactNode, type Ref } from 'react';

import { type ButtonProps as RacButtonProps, type GridListItemProps } from 'react-aria-components';

import { type IDataTestIdProps } from '@ds/common';

/** Item identity. Extra fields stay on the caller's object. */
export interface ISortableItem {
    id: string;
}

/** Own / chrome props (not from DOM). */
export interface ISortableOwnProps<T extends ISortableItem> extends IDataTestIdProps {
    /** Items in the current order. */
    items: readonly T[];
    /** Next id order after a drop. */
    onReorder: (ids: string[]) => void;
    /** Accessible name of the list. */
    label: string;
    /** Non-draggable list. */
    disabled?: boolean;
    /** One row per item. */
    children: (item: T) => ReactNode;
    /** Ref to the list (React 19 prop). */
    ref?: Ref<HTMLDivElement>;
}

export interface ISortableProps<T extends ISortableItem = ISortableItem>
    extends Omit<ComponentPropsWithRef<'div'>, keyof ISortableOwnProps<T> | 'children'>, ISortableOwnProps<T> {}

/** Own / chrome props (not from DOM). */
export interface ISortableItemOwnProps extends IDataTestIdProps {
    /** Item id. Matches `items`. */
    id: string;
    /** Accessible text of the row. */
    textValue: string;
    /** Non-draggable row. */
    disabled?: boolean;
    children?: ReactNode;
    /** Ref to the row (React 19 prop). */
    ref?: Ref<HTMLDivElement>;
}

/** RAC keys omitted because names differ from ours. */
export type TSortableItemRacOmit = 'isDisabled';

export interface ISortableItemProps
    extends ISortableItemOwnProps, Omit<GridListItemProps, keyof ISortableItemOwnProps | TSortableItemRacOmit> {}

/** Own / chrome props (not from DOM). */
export interface ISortableHandleOwnProps extends IDataTestIdProps {
    /** Ref to the drag button (React 19 prop). */
    ref?: Ref<HTMLButtonElement>;
}

/** RAC keys omitted because names differ from ours. */
export type TSortableHandleRacOmit = 'isDisabled' | 'children';

export interface ISortableHandleProps
    extends ISortableHandleOwnProps, Omit<RacButtonProps, keyof ISortableHandleOwnProps | TSortableHandleRacOmit> {}
