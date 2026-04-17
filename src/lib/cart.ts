import type { AuthUser } from "@/types/auth";
import { GUEST_CART_KEY } from "@/store/cart";

export function getCartUserKey(user: AuthUser | null | undefined): string {
  return user?._id ?? user?.id ?? GUEST_CART_KEY;
}