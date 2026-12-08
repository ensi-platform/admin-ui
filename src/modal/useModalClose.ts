import { useCallback, useContext } from 'react';

import { OverlayTriggerStateContext } from 'react-aria-components';

import { useModalOnOpenChange } from './close-context';

/** Calls `onOpenChange(false)` for the enclosing Modal. No-op outside Modal. */
export const useModalClose = () => {
    const state = useContext(OverlayTriggerStateContext);
    const onOpenChange = useModalOnOpenChange();

    return useCallback(() => {
        if (state) {
            state.close();

            return;
        }

        onOpenChange?.(false);
    }, [onOpenChange, state]);
};
