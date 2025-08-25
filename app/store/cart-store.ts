import type { Product } from "@/type/type";
import { produce } from "immer";
import { create } from "zustand";

interface CartStore {
  products: Product[];
  addProduct: (product: Product) => void;
  removeProduct: (productId: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  products: [],
  addProduct: (product) =>
    set(
      produce((state: CartStore) => {
        state.products.push(product);
      })
    ),
  removeProduct: (productId) =>
    set(
      produce((state: CartStore) => {
        const productIndex = state.products.findIndex((p: Product) => p.id === productId);
        if (productIndex !== -1) {
          state.products.splice(productIndex, 1);
        }
      })
    ),
  clearCart: () => set({ products: [] }),
}));
