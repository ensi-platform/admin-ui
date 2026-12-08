import { type Ref } from 'react';

import { type SelectProps as RacSelectProps } from 'react-aria-components';

import { type IDataTestIdProps } from '@ds/common';

import { type IComboboxOption, type TComboboxSize, type TComboboxValue, type TComboboxVariant } from '@/combobox/types';
import { type IFieldStateProps } from '@/field/types';
import { type IFormFieldLayoutProps } from '@/form/types';
import { type IControlAddonProps } from '@/input';

/** Select size. */
export type TSelectSize = TComboboxSize;

/** Visual variant. */
export type TSelectVariant = TComboboxVariant;

export type { IComboboxOption, TComboboxValue };

/** Theme inputs. */
export interface ISelectThemeProps {
    /** Select size. */
    size?: TSelectSize;
    /** Visual variant. */
    variant?: TSelectVariant;
}

/** Control state (our names, not RAC). */
export interface ISelectControlProps {
    /** Controlled value. `null` means empty (after clear). */
    value?: TComboboxValue | null;
    /** Uncontrolled initial value. */
    defaultValue?: TComboboxValue | null;
    /** Selection change. Receives `null` on clear. */
    onChange?: (value: TComboboxValue | null) => void;
    /** Show a clear button for the selected value. */
    clear?: boolean;
    /** Visible and copyable, but not editable. Not `disabled`. */
    readOnly?: boolean;
}

/** Own / chrome props (not from RAC). */
export interface ISelectOwnProps extends IDataTestIdProps, IControlAddonProps {
    /** Options list. */
    options: IComboboxOption[];
    /** Ref to the Select root (React 19 prop). */
    ref?: Ref<HTMLDivElement>;
}

/** Content slice for FormSelect. */
export interface ISelectContentProps extends IControlAddonProps {
    options: IComboboxOption[];
    clear?: boolean;
    placeholder?: string;
    readOnly?: boolean;
}

export interface ISelectBaseProps extends ISelectThemeProps, IFieldStateProps, ISelectControlProps, ISelectOwnProps {}

/** RAC keys omitted because names differ from ours or already live in Base. */
export type TSelectRacOmit =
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

export interface ISelectProps
    extends ISelectBaseProps, Omit<RacSelectProps<object, 'single'>, keyof ISelectBaseProps | TSelectRacOmit> {}

export interface IFormSelectProps
    extends IFormFieldLayoutProps, Pick<ISelectThemeProps, 'variant'>, ISelectContentProps {}
