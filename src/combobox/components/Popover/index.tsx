import { type ReactNode, type RefObject, useContext, useRef } from 'react';

import { useInteractOutside } from 'react-aria';
import { Popover as RacPopover, SelectStateContext } from 'react-aria-components';

import { type TComboboxVariant } from '../../types';

import { comboboxPopoverVariants } from './theme';

export interface IComboboxPopoverProps {
    triggerRef: RefObject<HTMLElement | null>;
    variant: TComboboxVariant;
    children: ReactNode;
}

export const ComboboxPopover = ({ triggerRef, variant, children }: IComboboxPopoverProps) => {
    const popoverRef = useRef<HTMLElement>(null);
    const selectState = useContext(SelectStateContext);

    // isNonModal lets a click reach a neighbour field, but React Aria then skips outside-click dismissal,
    // and a click into a non-focusable area moves focus to body, which its blur check ignores.
    // A press on the field toggles the list itself. A button in the trigger still closes here.
    useInteractOutside({
        ref: popoverRef,
        isDisabled: !selectState?.isOpen,
        onInteractOutside: event => {
            const { target } = event;
            const inTrigger = target instanceof Node && Boolean(triggerRef.current?.contains(target));
            const onButton = target instanceof Element && Boolean(target.closest('button'));

            if (inTrigger && !onButton) {
                return;
            }

            selectState?.close();
        },
    });

    return (
        <RacPopover
            ref={popoverRef}
            triggerRef={triggerRef}
            className={comboboxPopoverVariants({ variant })}
            offset={4}
            isNonModal
        >
            {children}
        </RacPopover>
    );
};

ComboboxPopover.displayName = 'ComboboxPopover';
