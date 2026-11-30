import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';

import { type Key } from 'react-aria-components';

import { type IComboboxOption, type TComboboxValue } from './types';

/**
 * Resolves selected keys to options in key order.
 * Missing keys fall back to `{ value, label: String(key) }`.
 */
export const resolveSelectedOptions = (
    keys: readonly Key[],
    optionsByValue: ReadonlyMap<TComboboxValue, IComboboxOption>
): IComboboxOption[] =>
    keys.map(key => {
        const value = key as TComboboxValue;
        const found = optionsByValue.get(value);

        if (found) {
            return found;
        }

        return { value, label: String(key) };
    });

/** True when click originated from remove / nested button chrome (not tag body). */
export const isInteractiveTarget = (target: EventTarget | null) => {
    if (!(target instanceof HTMLElement)) {
        return false;
    }

    return Boolean(target.closest('[slot="remove"], button'));
};

/** Normalize RAC value to a key list for tag remove / clear. */
export const toKeyList = (value: unknown): Key[] => (Array.isArray(value) ? value : []);

/** Fresh copy so one option prefix can render in the list, the value, and the tag measure row. */
export const duplicateNode = (node: ReactNode): ReactNode => {
    if (Array.isArray(node)) {
        return node.map(child => duplicateNode(child));
    }

    if (!isValidElement(node)) {
        return node;
    }

    const element = node as ReactElement<{ children?: ReactNode }>;
    const { children } = element.props;

    if (children == null) {
        return cloneElement(element);
    }

    return cloneElement(element, undefined, duplicateNode(children));
};
