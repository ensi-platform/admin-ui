import { type ComponentPropsWithRef, type Ref } from 'react';

import { type IDataTestIdProps } from '@ds/common';

/** Own / chrome props (not from DOM). */
export interface ITableExpandOwnProps extends IDataTestIdProps {
    /** Detail row is open. */
    expanded: boolean;
    /** Next open state. */
    onExpandedChange: (expanded: boolean) => void;
    /** Accessible name of the icon button. */
    label: string;
    /** Id of the detail row. */
    controls?: string;
    /** Non-interactive button. */
    disabled?: boolean;
    /** Ref to the button (React 19 prop). */
    ref?: Ref<HTMLButtonElement>;
}

export interface ITableExpandProps
    extends Omit<ComponentPropsWithRef<'button'>, keyof ITableExpandOwnProps | 'children'>, ITableExpandOwnProps {}
