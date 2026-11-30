import { type ReactNode } from 'react';

import { type IDataTestIdProps } from '@ds/common';

/** One row path passed to the row render. */
export interface IFieldListRow {
    /** RHF field name. */
    name: string;
}

/** Own / chrome props (not from DOM). */
export interface IFieldListProps extends IDataTestIdProps {
    /** RHF field name. */
    name: string;
    /** Value appended as a new row. */
    empty: () => unknown;
    /** Row control. Receives the field path. */
    children: (row: IFieldListRow) => ReactNode;
    /** Disables add and remove. */
    disabled?: boolean;
    /**
     * Remove stays off until there are more rows than this.
     * @default 1
     */
    min?: number;
    /** Add button label. */
    addLabel: string;
    /** Remove button name. */
    removeLabel: string;
}
