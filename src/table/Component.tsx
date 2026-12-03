import { useMemo } from 'react';

import cn from 'classnames';

import { supportRef } from '@ds/common/support-ref';

import { TableContext } from './context';
import { tableParts } from './parts';
import { tableShellVariants } from './theme';
import { type ITableProps } from './types';

const TableRoot = supportRef(
    ({
        ref,
        children,
        size = 'md',
        block = true,
        hasChecked = false,
        zebra = false,
        nested = false,
        className,
        dataTestId,
        ...props
    }: ITableProps) => {
        const value = useMemo(() => ({ size, hasChecked, zebra }), [size, hasChecked, zebra]);

        return (
            <TableContext.Provider value={value}>
                <div
                    {...props}
                    ref={ref}
                    className={cn(tableShellVariants({ size, block, hasChecked, zebra }), className)}
                    data-size={size}
                    data-has-checked={hasChecked || undefined}
                    data-zebra={zebra || undefined}
                    data-nested={nested || undefined}
                    data-test-id={dataTestId}
                >
                    {children}
                </div>
            </TableContext.Provider>
        );
    }
);

TableRoot.displayName = 'Table';

export const Table = Object.assign(TableRoot, tableParts);
