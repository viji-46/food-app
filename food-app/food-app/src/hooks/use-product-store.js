import { create } from "zustand";

const useProductStore = create((set) => ({
  products: [],
  setProducts: (items) => set({ products: items }),
  clearProducts: () => set({ products: [] }),
}));

export default useProductStore;
