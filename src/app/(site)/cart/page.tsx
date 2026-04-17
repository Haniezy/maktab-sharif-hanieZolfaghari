"use client";

import Image from "next/image";
import Link from "next/link";

import { useCartStore } from "@/store/cart";
import { useAuthStore } from "@/store/auth";
import { getCartUserKey } from "@/lib/cart";

export default function CartPage() {
  const user = useAuthStore((state) => state.user);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  const itemsByUserId = useCartStore((state) => state.itemsByUserId);
  const totalPriceFn = useCartStore((state) => state.totalPrice);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);

  if (!hasHydrated) {
    return (
      <section className="section-shell">
        <div className="app-card p-12 text-center text-muted-foreground">
          در حال بارگذاری سبد خرید...
        </div>
      </section>
    );
  }

  const cartUserKey = getCartUserKey(user);
  const items = itemsByUserId[cartUserKey] ?? [];
  const totalPrice = totalPriceFn(cartUserKey);

  if (items.length === 0) {
    return (
      <section className="section-shell">
        <div className="app-card p-12 text-center">
          <h1 className="mb-4 text-2xl font-bold">سبد خرید</h1>
          <p className="text-muted-foreground">سبد خرید شما خالی است</p>

          <Link href="/" className="app-button-primary mt-6 inline-block">
            بازگشت به فروشگاه
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section-shell">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <h1 className="text-right text-2xl font-bold text-foreground">
            سبد خرید
          </h1>

          {items.map((item) => {
            const rowTotal = item.price * item.quantity;

            return (
              <div
                key={item.productId}
                className="app-card flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-muted">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-contain p-3"
                        sizes="100px"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
                        بدون تصویر
                      </div>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="mb-1 font-semibold text-foreground">
                      {item.name}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {item.price.toLocaleString("fa-IR")} تومان
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 md:justify-end">
                  <div className="flex items-center overflow-hidden rounded-2xl border border-border">
                    <button
                      type="button"
                      onClick={() => increaseQuantity(cartUserKey, item.productId)}
                      className="px-3 py-1 hover:bg-secondary"
                    >
                      +
                    </button>

                    <span className="px-4">{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() => decreaseQuantity(cartUserKey, item.productId)}
                      className="px-3 py-1 hover:bg-secondary"
                    >
                      -
                    </button>
                  </div>

                  <div className="text-right font-bold text-foreground">
                    {rowTotal.toLocaleString("fa-IR")} تومان
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(cartUserKey, item.productId)}
                    className="text-sm text-red-500 hover:underline"
                  >
                    حذف
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="app-card h-fit p-6">
          <h2 className="mb-6 text-lg font-bold text-foreground">
            خلاصه سفارش
          </h2>

          <div className="mb-4 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">جمع کل</span>
            <span className="font-bold">
              {totalPrice.toLocaleString("fa-IR")} تومان
            </span>
          </div>

          <Link
            href="/checkout"
            className="app-button-primary mt-4 block w-full text-center"
          >
            ادامه فرایند خرید
          </Link>
        </div>
      </div>
    </section>
  );
}