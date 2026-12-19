import { create } from 'zustand';
import { ServiceOption } from '@/typescript/types/common.types';

interface ModalState {
  isOpen: boolean;
  preselectedService: ServiceOption | '';
  openModal: (service?: ServiceOption | '') => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  isOpen: false,
  preselectedService: '',
  openModal: (service = '') =>
    set({
      isOpen: true,
      preselectedService: service,
    }),
  closeModal: () =>
    set({
      isOpen: false,
    }),
}));
