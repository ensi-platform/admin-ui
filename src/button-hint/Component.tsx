import { type ComponentProps } from 'react';

import { Button } from '@/button';
import { Tooltip } from '@/tooltip';

import { type TButtonHintProps } from './types';

import styles from './styles.module.css';

const triggerName = (props: ComponentProps<typeof Button>) => {
    if (typeof props['aria-label'] === 'string') return props['aria-label'];
    if (typeof props.children === 'string') return props.children;

    return undefined;
};

const HintTrigger = (props: ComponentProps<typeof Button>) => {
    if (!props.disabled) {
        return (
            <Tooltip.Trigger>
                <Button {...props} />
            </Tooltip.Trigger>
        );
    }

    return (
        <Tooltip.Trigger>
            <span className={styles.trigger} role="button" aria-disabled="true" aria-label={triggerName(props)}>
                <Button {...props} aria-hidden />
            </span>
        </Tooltip.Trigger>
    );
};

export const ButtonHint = ({ hint, ...props }: TButtonHintProps) => {
    if (!hint) return <Button {...props} />;

    return (
        <Tooltip>
            <HintTrigger {...props} />
            <Tooltip.Content>{hint}</Tooltip.Content>
        </Tooltip>
    );
};

ButtonHint.displayName = 'ButtonHint';
