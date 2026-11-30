import { useCallback } from 'react';

import { useRowMenu } from '@/context-menu';

import { DataTable } from '../Component';
import { type IUseTableRowMenuParams } from '../types';

export const useTableRowMenu = <Row,>({ label, dataTestId }: IUseTableRowMenuParams = {}) => {
    const menu = useRowMenu<Row>();
    const { openAt, openUnder } = menu;
    const renderUtility = useCallback(
        (row: Row) => (
            <DataTable.Actions
                {...(dataTestId != null ? { dataTestId } : {})}
                {...(label != null ? { label } : {})}
                onClick={event => openUnder(event, row)}
            />
        ),
        [dataTestId, label, openUnder]
    );

    return {
        ...menu,
        onRowContextMenu: openAt,
        renderUtility,
    };
};
