import { type TButtonProps } from '@/button';

/** Button props plus an optional tooltip. */
export type TButtonHintProps = TButtonProps & {
    /** Tooltip text. Without it the control is a plain button. */
    hint?: string;
};
