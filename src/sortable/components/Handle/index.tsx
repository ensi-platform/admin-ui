import { useContext } from 'react';

import cn from 'classnames';
import { Button as RacButton } from 'react-aria-components';

import { supportRef } from '@ds/common/support-ref';

import { GripVertical } from '@/icons';
import { AuiContext, defaultLabels } from '@/provider/context';

import { SortableItemContext } from '../../context';
import { type ISortableHandleProps } from '../../types';

import styles from './styles.module.css';

export const SortableHandle = supportRef(({ ref, className, dataTestId, ...props }: ISortableHandleProps) => {
    const aui = useContext(AuiContext);
    const { disabled } = useContext(SortableItemContext);
    const label = (aui?.labels ?? defaultLabels).sortableReorder;

    return (
        <RacButton
            {...props}
            ref={ref}
            slot="drag"
            aria-label={label}
            isDisabled={disabled}
            className={cn(styles.root, className)}
            data-test-id={dataTestId}
        >
            <GripVertical className={styles.grip} />
        </RacButton>
    );
});

SortableHandle.displayName = 'Sortable.Handle';
