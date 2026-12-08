import { createContext, useContext } from 'react';

const ModalPendingContext = createContext(false);

export const ModalPendingProvider = ModalPendingContext.Provider;

export const useModalPending = () => useContext(ModalPendingContext);
