import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useModalStore = defineStore('modal', {
  state: () => ({
    pendingAppointmentModal: false,
    createAppointMentModal: false,
    createEquipmentModal: false,
    createMedicineModal: false,
  }),
  actions: {
    openModal(modalName) {
      this[modalName] = true
    },
    closeModal(modalName) {
      this[modalName] = false
    },
    toggleModal(modalName) {
      this[modalName] = !this[modalName]
    },
  },
})