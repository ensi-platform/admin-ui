import { type ReactNode } from 'react';

import { ContextMenu } from './Component';
import { type IContextMenuControlProps } from './types';

export interface IRowMenuProps {
    /** Open state and position from `useRowMenu`. */
    menu: { menuProps: IContextMenuControlProps };
    /** Menu items. */
    children?: ReactNode;
}

export const RowMenu = ({ menu, children }: IRowMenuProps) => <ContextMenu {...menu.menuProps}>{children}</ContextMenu>;

RowMenu.displayName = 'RowMenu';
