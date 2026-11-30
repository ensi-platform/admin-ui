import cn from 'classnames';

import { supportRef } from '@ds/common/support-ref';
import { typographyStyles } from '@ds/typography';

import { Tooltip } from '@/tooltip';

import { useContextMenu } from '../../context';
import { type IContextMenuItemProps } from '../../types';

import { contextMenuItemVariants } from './theme';

import styles from './styles.module.css';

const itemTypography = {
    sm: typographyStyles.bodyXs,
    md: typographyStyles.bodySTight,
    lg: typographyStyles.bodyM,
} as const;

const ContextMenuItemButton = supportRef(
    ({
        ref,
        children,
        icon: Icon,
        disabled = false,
        variant = 'primary',
        className,
        dataTestId,
        onClick,
        ...props
    }: Omit<IContextMenuItemProps, 'hint'>) => {
        const { size } = useContextMenu();

        return (
            <button
                {...props}
                ref={ref}
                type="button"
                role="menuitem"
                disabled={disabled}
                className={cn(contextMenuItemVariants({ size, variant }), itemTypography[size], className)}
                data-variant={variant}
                data-test-id={dataTestId}
                onClick={onClick}
            >
                {Icon ? <Icon className={styles.icon} aria-hidden focusable={false} /> : null}
                {children}
            </button>
        );
    }
);

ContextMenuItemButton.displayName = 'ContextMenu.Item';

export const ContextMenuItem = ({ hint, disabled, ...props }: IContextMenuItemProps) => {
    if (!hint) return <ContextMenuItemButton disabled={disabled} {...props} />;

    if (!disabled) {
        return (
            <Tooltip>
                <Tooltip.Trigger>
                    <ContextMenuItemButton disabled={disabled} {...props} />
                </Tooltip.Trigger>
                <Tooltip.Content>{hint}</Tooltip.Content>
            </Tooltip>
        );
    }

    const label = typeof props.children === 'string' ? props.children : undefined;

    return (
        <Tooltip>
            <Tooltip.Trigger>
                <span className={styles.trigger} role="menuitem" aria-disabled="true" aria-label={label}>
                    <ContextMenuItemButton disabled aria-hidden {...props} />
                </span>
            </Tooltip.Trigger>
            <Tooltip.Content>{hint}</Tooltip.Content>
        </Tooltip>
    );
};

ContextMenuItem.displayName = 'ContextMenu.Item';
