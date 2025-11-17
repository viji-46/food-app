import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],

      // Add item to cart
      addToCart: (product) => {
        const cart = get().cart;
        const exists = cart.find((item) => item.id === product.id);

        if (exists) {
          // If item exists, increase quantity
          const updated = cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
          set({ cart: updated });
        } else {
          // Add new item with quantity 1
          set({ cart: [...cart, { ...product, quantity: 1 }] });
        }
      },

      // Remove item completely
      removeFromCart: (id) => {
        set({
          cart: get().cart.filter((item) => item.id !== id),
        });
      },

      // Update quantity
      updateQty: (id, qty) => {
        const updated = get().cart.map((item) =>
          item.id === id ? { ...item, quantity: qty } : item
        );
        set({ cart: updated });
      },

      // Clear entire cart
      clearCart: () => set({ cart: [] }),

      // Get total quantity
      cartCount: () => get().cart.reduce((sum, item) => sum + item.quantity, 0),

      // Get total price
      cartTotal: () =>
        get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),

    {
      name: "cart-storage", // key in localStorage
    }
  )
);

export default useCartStore;
