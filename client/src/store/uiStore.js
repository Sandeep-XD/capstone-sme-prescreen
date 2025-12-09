import { create } from 'zustand';

const useUIStore = create((set) => ({
  toast: null,
  setToast: (toast) => set({ toast }),
}));

export default useUIStore;

