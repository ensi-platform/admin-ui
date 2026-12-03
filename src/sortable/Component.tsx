import { useCallback, useMemo, useRef } from 'react';

import cn from 'classnames';
import { DropIndicator, GridList, useDragAndDrop } from 'react-aria-components';

import { supportRef } from '@ds/common/support-ref';

import { SortableHandle } from './components/Handle';
import { SortableItem } from './components/Item';
import { SortablePreview } from './components/Preview';
import { SortableContext } from './context';
import { useSortableSlide } from './hooks/useSortableSlide';
import { type ISortableItem, type ISortableProps } from './types';
import { reorderItemIds } from './utils';

import styles from './styles.module.css';

const SortableRoot = supportRef(
    <T extends ISortableItem>({
        ref,
        items,
        onReorder,
        label,
        disabled = false,
        children,
        className,
        dataTestId,
        ...props
    }: ISortableProps<T>) => {
        const listRef = useRef<HTMLDivElement | null>(null);
        const setListRef = useCallback(
            (node: HTMLDivElement | null) => {
                listRef.current = node;

                if (typeof ref === 'function') {
                    ref(node);

                    return;
                }

                if (ref) {
                    ref.current = node;
                }
            },
            [ref]
        );

        useSortableSlide(listRef);

        const { dragAndDropHooks } = useDragAndDrop({
            isDisabled: disabled,
            getItems: keys => [...keys].map(key => ({ 'text/plain': String(key) })),
            renderDragPreview: dragged => {
                const id = dragged[0]?.['text/plain'] ?? '';
                const source = listRef.current?.querySelector<HTMLElement>(
                    `[role="row"][data-key="${CSS.escape(id)}"]`
                );

                return source ? <SortablePreview source={source} /> : <div />;
            },
            renderDropIndicator: target => <DropIndicator target={target} className={styles.indicator} />,
            onReorder: event => {
                if (event.target.type !== 'item' || event.target.dropPosition === 'on') {
                    return;
                }

                onReorder(
                    reorderItemIds(
                        items.map(item => item.id),
                        [...event.keys].map(String),
                        String(event.target.key),
                        event.target.dropPosition
                    )
                );
            },
        });
        const contextValue = useMemo(() => ({ disabled }), [disabled]);

        return (
            <SortableContext.Provider value={contextValue}>
                <GridList
                    {...props}
                    ref={setListRef}
                    aria-label={label}
                    selectionMode="none"
                    items={items}
                    dragAndDropHooks={dragAndDropHooks}
                    className={cn(styles.root, className)}
                    data-disabled={disabled || undefined}
                    data-test-id={dataTestId}
                >
                    {children}
                </GridList>
            </SortableContext.Provider>
        );
    }
);

SortableRoot.displayName = 'Sortable';

export const Sortable = Object.assign(SortableRoot, {
    Item: SortableItem,
    Handle: SortableHandle,
});
