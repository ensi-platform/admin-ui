import { createContext, useContext } from 'react';

/** List drag state shared with rows. */
export interface ISortableContextValue {
    disabled: boolean;
}

export const SortableContext = createContext<ISortableContextValue | undefined>(undefined);

export const useSortableContext = (): ISortableContextValue => {
    const context = useContext(SortableContext);

    if (!context) {
        throw new Error('This component must be used within a <Sortable> component');
    }

    return context;
};

/** Row drag state shared with the handle. */
export const SortableItemContext = createContext({ disabled: false });
