import { type MouseEvent } from 'react';

import cn from 'classnames';

import { supportRef } from '@ds/common/support-ref';

import { ChevronDown } from '@/icons';

import { type ITableExpandProps } from './types';

import styles from './styles.module.css';

export const TableExpand = supportRef(
    ({
        ref,
        expanded,
        onExpandedChange,
        label,
        controls,
        disabled = false,
        className,
        dataTestId,
        onClick,
        ...props
    }: ITableExpandProps) => {
        const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
            onClick?.(event);
            if (event.defaultPrevented || disabled) return;

            onExpandedChange(!expanded);
        };

        return (
            <button
                {...props}
                ref={ref}
                type="button"
                aria-expanded={expanded}
                aria-controls={controls}
                aria-label={label}
                disabled={disabled}
                className={cn(styles.root, className)}
                data-expanded={expanded || undefined}
                data-test-id={dataTestId}
                onClick={handleClick}
            >
                <ChevronDown className={styles.icon} />
            </button>
        );
    }
);

TableExpand.displayName = 'Table.Expand';
