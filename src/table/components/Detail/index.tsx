import { useRef, type CSSProperties } from 'react';

import cn from 'classnames';

import { supportRef } from '@ds/common/support-ref';

import { useTableDetailLayout } from '../../hooks/useTableDetailLayout';
import { useTableDetailPresence } from '../../hooks/useTableDetailPresence';
import { assignRef } from '../../utils';

import { type ITableDetailProps, type TTableDetailIndent } from './types';

import styles from './styles.module.css';

const getIndent = (indent: TTableDetailIndent, measured: number | undefined) => {
    if (indent === 'auto') return measured == null ? undefined : `${measured}px`;
    if (indent === 'none') return '0px';
    if (typeof indent === 'number') return `${indent}px`;

    return indent;
};

export const TableDetail = supportRef(
    ({
        ref,
        id,
        expanded = true,
        keepMounted = false,
        colSpan,
        indent = 'auto',
        label,
        children,
        className,
        dataTestId,
        ...props
    }: ITableDetailProps) => {
        const rowRef = useRef<HTMLTableRowElement>(null);
        const collapseRef = useRef<HTMLDivElement>(null);
        const { present, open, animating, onTransitionEnd } = useTableDetailPresence(expanded, collapseRef);
        const mounted = present || keepMounted;
        const layout = useTableDetailLayout(rowRef, mounted);

        if (!mounted) return null;

        const contentStyle = {
            '--aui-table-detail-indent': getIndent(indent, layout.indent),
            '--aui-table-detail-width': layout.width == null ? undefined : `${layout.width}px`,
        } as CSSProperties;

        return (
            <tr
                {...props}
                ref={node => {
                    rowRef.current = node;
                    assignRef(ref, node);
                }}
                id={id}
                hidden={!present || undefined}
                className={cn(styles.root, className)}
                data-detail=""
                data-state={open ? 'open' : 'closed'}
                data-test-id={dataTestId}
            >
                <td colSpan={colSpan ?? layout.columns ?? 1} className={styles.cell}>
                    <div
                        className={styles.content}
                        style={contentStyle}
                        role={label ? 'region' : undefined}
                        aria-label={label}
                    >
                        <div
                            ref={collapseRef}
                            className={styles.collapse}
                            data-open={open || undefined}
                            data-animating={animating || undefined}
                            onTransitionEnd={onTransitionEnd}
                        >
                            <div className={styles.clip}>
                                <div className={styles.inner}>{children}</div>
                            </div>
                        </div>
                    </div>
                </td>
            </tr>
        );
    }
);

TableDetail.displayName = 'Table.Detail';
