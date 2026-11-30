import { type ReactNode } from 'react';

import { Check } from '@/icons';

import { duplicateNode } from '../../utils';

import styles from './styles.module.css';

export { comboboxItemVariants } from './theme';

export interface IComboboxItemContentProps {
    label: string;
    /** Leading visual. Sized to the combobox icon. */
    prefix?: ReactNode;
}

export const ComboboxItemContent = ({ label, prefix }: IComboboxItemContentProps) => (
    <>
        {prefix != null ? <span className={styles.prefix}>{duplicateNode(prefix)}</span> : null}
        <span className={styles.label}>{label}</span>
        <Check className={styles.check} />
    </>
);

ComboboxItemContent.displayName = 'ComboboxItemContent';
