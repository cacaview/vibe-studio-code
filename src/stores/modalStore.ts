import { create } from 'zustand'
import type { ModalType, ModalPayload } from '@/types/modal'

interface ModalSlice {
  activeModal: ModalType | null
  modalData: ModalPayload
  openModal: (type: ModalType, data?: ModalPayload) => void
  closeModal: () => void
}

export const useModalStore = create<ModalSlice>()((set) => ({
  activeModal: null,
  modalData: {},

  openModal: (type, data = {}) =>
    set({
      activeModal: type,
      modalData: data,
    }),

  closeModal: () =>
    set({
      activeModal: null,
      modalData: {},
    }),
}))
