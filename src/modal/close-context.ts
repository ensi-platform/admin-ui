import { createContext, useContext } from 'react';

import { type IModalControlProps } from './types';

type TModalOnOpenChange = NonNullable<IModalControlProps['onOpenChange']>;

const ModalCloseContext = createContext<TModalOnOpenChange | undefined>(undefined);

export const ModalOnOpenChangeProvider = ModalCloseContext.Provider;

export const useModalOnOpenChange = () => useContext(ModalCloseContext);
