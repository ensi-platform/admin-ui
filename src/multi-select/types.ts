import { type Ref } from 'react';

import { type SelectProps as RacSelectProps } from 'react-aria-components';

import { type IDataTestIdProps } from '@ds/common';

import { type IComboboxOption, type TComboboxSize, type TComboboxValue, type TComboboxVariant } from '@/combobox/types';
import { type IFieldStateProps } from '@/field/types';
import { type IFormFieldLayoutProps } from '@/form/types';
import { type IControlAddonProps } from '@/input';

/** MultiSelect size. */
export type TMultiSelectSize = TComboboxSize;

/** Visual variant. */
export type TMultiSelectVariant = TComboboxVariant;

export type { IComboboxOption, TComboboxValue };

/** Theme inputs. */
export interface IMultiSelectThemeProps {
    /** MultiSelect size. */
    size?: TMultiSelectSize;
    /** Visual variant. */
    variant?: TMultiSelectVariant;
}

/** Control state (our names, not RAC). */
export interface IMultiSelectControlProps {
    /** Controlled value. `[]` means empty (after clear). */
    value?: TComboboxValue[];
    /** Uncontrolled initial value. */
    defaultValue?: TComboboxValue[];
    /** Selection change. Receives `[]` on clear. */
    onChange?: (value: TComboboxValue[]) => void;
    /** Show a clear button for the entire selection. */
    clear?: boolean;
    /** Visible and copyable, but not editable. Not `disabled`. */
    readOnly?: boolean;
}

/** Own / chrome props (not from RAC). */
export interface IMultiSelectOwnProps extends IDataTestIdProps, IControlAddonProps {
    /** Options list. */
    options: IComboboxOption[];
    /** Ref to the Select root (React 19 prop). */
    ref?: Ref<HTMLDivElement>;
}

/** Content slice for FormMultiSelect. */
export interface IMultiSelectContentProps extends IControlAddonProps {
    options: IComboboxOption[];
    clear?: boolean;
    placeholder?: string;
    readOnly?: boolean;
}

export interface IMultiSelectBaseProps
    extends IMultiSelectThemeProps, IFieldStateProps, IMultiSelectControlProps, IMultiSelectOwnProps {}

/** RAC keys omitted because names differ from ours or already live in Base. */
export type TMultiSelectRacOmit =
    | 'children'
    | 'isDisabled'
    | 'isReadOnly'
    | 'isInvalid'
    | 'selectedKey'
    | 'defaultSelectedKey'
    | 'onSelectionChange'
    | 'value'
    | 'defaultValue'
    | 'onChange'
    | 'selectionMode';

export interface IMultiSelectProps
    extends
        IMultiSelectBaseProps,
        Omit<RacSelectProps<object, 'multiple'>, keyof IMultiSelectBaseProps | TMultiSelectRacOmit> {}

export interface IFormMultiSelectProps
    extends IFormFieldLayoutProps, Pick<IMultiSelectThemeProps, 'variant'>, IMultiSelectContentProps {}
