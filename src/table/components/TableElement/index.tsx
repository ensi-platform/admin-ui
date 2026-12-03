import { useContext, useRef } from 'react';

import cn from 'classnames';

import { supportRef } from '@ds/common/support-ref';

import { TableContext } from '../../context';
import { useTablePin } from '../../hooks/useTablePin';
import { tableElementClassName } from '../../theme';
import { assignRef } from '../../utils';

import { type ITableElementProps } from './types';

export const TableElement = supportRef(({ ref, children, className, dataTestId, ...props }: ITableElementProps) => {
    const tableRef = useRef<HTMLTableElement>(null);
    const zebra = useContext(TableContext)?.zebra ?? false;
    useTablePin(tableRef);

    return (
        <table
            {...props}
            ref={node => {
                tableRef.current = node;
                assignRef(ref, node);
            }}
            className={cn(tableElementClassName, className)}
            data-zebra={zebra || undefined}
            data-test-id={dataTestId}
        >
            {children}
        </table>
    );
});

TableElement.displayName = 'Table.Table';
