import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { CartStore } from "@/types/cart";

export const GUEST_CART_KEY = "guest";

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      itemsByUserId: {},

      getCartItems: (userKey) => {
        return get().itemsByUserId[userKey] ?? [];
      },

      addToCart: (userKey, payload) => {
        const { productId, name, price, image, quantity = 1 } = payload;
        if (!productId) return;

        const currentItems = get().itemsByUserId[userKey] ?? [];
        const existingItem = currentItems.find(
          (item) => item.productId === productId
        );

        if (existingItem) {
          const updatedItems = currentItems.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );

          set({
            itemsByUserId: {
              ...get().itemsByUserId,
              [userKey]: updatedItems,
            },
          });

          return;
        }

        set({
          itemsByUserId: {
            ...get().itemsByUserId,
            [userKey]: [
              ...currentItems,
              {
                productId,
                name,
                price,
                image,
                quantity,
              },
            ],
          },
        });
      },

      increaseQuantity: (userKey, productId) => {
        const currentItems = get().itemsByUserId[userKey] ?? [];

        const updatedItems = currentItems.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );

        set({
          itemsByUserId: {
            ...get().itemsByUserId,
            [userKey]: updatedItems,
          },
        });
      },

      decreaseQuantity: (userKey, productId) => {
        const currentItems = get().itemsByUserId[userKey] ?? [];
        const targetItem = currentItems.find(
          (item) => item.productId === productId
        );

        if (!targetItem) return;

        const updatedItems =
          targetItem.quantity <= 1
            ? currentItems.filter((item) => item.productId !== productId)
            : currentItems.map((item) =>
                item.productId === productId
                  ? { ...item, quantity: item.quantity - 1 }
                  : item
              );

        set({
          itemsByUserId: {
            ...get().itemsByUserId,
            [userKey]: updatedItems,
          },
        });
      },

      removeFromCart: (userKey, productId) => {
        const currentItems = get().itemsByUserId[userKey] ?? [];

        set({
          itemsByUserId: {
            ...get().itemsByUserId,
            [userKey]: currentItems.filter(
              (item) => item.productId !== productId
            ),
          },
        });
      },

      clearCart: (userKey) => {
        set({
          itemsByUserId: {
            ...get().itemsByUserId,
            [userKey]: [],
          },
        });
      },

      totalItems: (userKey) => {
        const currentItems = get().itemsByUserId[userKey] ?? [];
        return currentItems.reduce((sum, item) => sum + item.quantity, 0);
      },

      totalPrice: (userKey) => {
        const currentItems = get().itemsByUserId[userKey] ?? [];
        return currentItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
      },
    }),
    {
      name: "cart-storage",
    }
  )
);