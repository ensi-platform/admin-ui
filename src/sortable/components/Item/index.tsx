import { useMemo } from 'react';

import cn from 'classnames';
import { GridListItem } from 'react-aria-components';

import { supportRef } from '@ds/common/support-ref';

import { SortableItemContext, useSortableContext } from '../../context';
import { type ISortableItemProps } from '../../types';

import styles from './styles.module.css';

export const SortableItem = supportRef(
    ({ ref, id, textValue, disabled = false, children, className, dataTestId, ...props }: ISortableItemProps) => {
        const list = useSortableContext();
        const isDisabled = disabled || list.disabled;
        const itemContext = useMemo(() => ({ disabled: isDisabled }), [isDisabled]);

        return (
            <SortableItemContext.Provider value={itemContext}>
                <GridListItem
                    {...props}
                    ref={ref}
                    id={id}
                    textValue={textValue}
                    isDisabled={isDisabled}
                    className={cn(styles.root, className)}
                    data-disabled={isDisabled || undefined}
                    data-test-id={dataTestId}
                >
                    {children}
                </GridListItem>
            </SortableItemContext.Provider>
        );
    }
);

SortableItem.displayName = 'Sortable.Item';
