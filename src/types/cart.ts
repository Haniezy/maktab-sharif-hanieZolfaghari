export type CartItem = {
  productId: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
};

export type AddToCartPayload = {
  productId: string;
  name: string;
  price: number;
  image?: string;
  quantity?: number;
};

export type CartStore = {
  itemsByUserId: Record<string, CartItem[]>;

  getCartItems: (userKey: string) => CartItem[];
  addToCart: (userKey: string, payload: AddToCartPayload) => void;
  increaseQuantity: (userKey: string, productId: string) => void;
  decreaseQuantity: (userKey: string, productId: string) => void;
  removeFromCart: (userKey: string, productId: string) => void;
  clearCart: (userKey: string) => void;

  totalItems: (userKey: string) => number;
  totalPrice: (userKey: string) => number;
};