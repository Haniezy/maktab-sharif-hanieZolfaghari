import { create } from "zustand";

import type { Product } from "@/types/admin";

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
  product: Product;
};

type CartStore = {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
};

const getProductId = (product: Product) => product._id ?? product.id ?? "";

const getProductName = (product: Product) => product.name ?? "بدون نام";

const getProductPrice = (product: Product) => Number(product.price ?? 0);

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addToCart: (product, quantity = 1) => {
    const productId = getProductId(product);
    if (!productId) return;

    const existingItem = get().items.find((item) => item.productId === productId);

    if (existingItem) {
      set({
        items: get().items.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ),
      });
      return;
    }

    set({
      items: [
        ...get().items,
        {
          productId,
          name: getProductName(product),
          price: getProductPrice(product),
          quantity,
          product,
        },
      ],
    });
  },

  increaseQuantity: (productId) => {
    set({
      items: get().items.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    });
  },

  decreaseQuantity: (productId) => {
    const targetItem = get().items.find((item) => item.productId === productId);
    if (!targetItem) return;

    if (targetItem.quantity <= 1) {
      set({
        items: get().items.filter((item) => item.productId !== productId),
      });
      return;
    }

    set({
      items: get().items.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ),
    });
  },

  removeFromCart: (productId) => {
    set({
      items: get().items.filter((item) => item.productId !== productId),
    });
  },

  clearCart: () => {
    set({ items: [] });
  },

  totalItems: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },

  totalPrice: () => {
    return get().items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  },
}));