"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useCartStore } from "@/store/cart";
import { Input } from "@/components/UI/Input";
import { useAuthStore } from "@/store/auth";
import LogoutButton from "@/components/auth/LogoutButton";
import { getCartUserKey } from "@/lib/cart";

export default function Header() {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  const itemsByUserId = useCartStore((state) => state.itemsByUserId);

  const [searchValue, setSearchValue] = useState("");

  const safeUser = hasHydrated ? user : null;
  const cartUserKey = getCartUserKey(safeUser);

  const currentCartItems = hasHydrated ? itemsByUserId[cartUserKey] ?? [] : [];
  const safeTotalItems = currentCartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();

    const value = searchValue.trim();

    if (!value) {
      router.push("/shop/products");
      return;
    }

    router.push(`/shop/products?search=${encodeURIComponent(value)}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="border-b border-border/60 bg-secondary/60">
        <div className="section-shell py-2">
          <p className="text-center text-xs text-muted-foreground">
            با عضویت در کاستومی، اولین سفارش خود را رایگان تحویل بگیرید
          </p>
        </div>
      </div>

      <div className="section-shell py-4">
        <div className="app-card flex flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-6">
          <div className="flex items-center justify-between gap-3 lg:min-w-fit">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary shadow-sm">
                <Image
                  src="/image/Vector.svg"
                  alt="appLogo"
                  width={22}
                  height={22}
                  className="h-auto w-auto"
                />
              </div>

              <div className="text-right">
                <p className="text-lg font-bold text-foreground sm:text-xl">
                  کاستومی
                </p>
                <p className="text-xs text-muted-foreground">
                  فروشگاه اینترنتی
                </p>
              </div>
            </Link>
          </div>

          <form onSubmit={handleSearch} className="w-full lg:max-w-xl">
            <Input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="دنبال چه چیزی می‌گردی؟"
              className="app-input h-12 rounded-2xl border-input bg-white pr-4"
            />
          </form>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            {safeUser ? (
              <div className="flex items-center gap-2">
                <span className="text-sm">{safeUser.firstname}</span>

                <LogoutButton
                  redirectTo="/user-login"
                  className="app-button-secondary h-12 rounded-2xl px-4"
                />
              </div>
            ) : (
              <Link
                href="/user-login"
                className="app-button-secondary h-12 min-w-[132px] rounded-2xl px-4"
              >
                <span className="text-sm font-medium">ورود | ثبت نام</span>
              </Link>
            )}

            <Link
              href="/cart"
              className="relative inline-flex h-12 min-w-[110px] items-center justify-center rounded-2xl border border-border bg-card px-4 text-sm font-medium text-foreground transition hover:bg-secondary"
            >
              <span>سبد خرید</span>

              {safeTotalItems > 0 && (
                <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-primary-foreground shadow-sm">
                  {safeTotalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}