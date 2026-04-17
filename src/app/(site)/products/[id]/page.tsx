"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";

import { useAuthStore } from "@/store/auth";
import { getCartUserKey } from "@/lib/cart";
import { productAPI } from "@/service/admin";
import type { Product } from "@/types/admin";
import { useCartStore } from "@/store/cart";
import {
  getCategoryName,
  getProductImage,
  getProductPrice,
  getSubcategoryName,
} from "@/lib/product";

export default function ProductDetailsPage() {
  const params = useParams();
  const productId = params?.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(1);

  const user = useAuthStore((state) => state.user);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  const safeUser = hasHydrated ? user : null;
  const cartUserKey = getCartUserKey(safeUser);

  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    if (!productId) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await productAPI.getById(productId);
        setProduct(res?.data?.product ?? null);
      } catch {
        setError("دریافت اطلاعات محصول ناموفق بود");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;
    if (!hasHydrated) return;

    addToCart(cartUserKey, {
      productId: product._id ?? product.id ?? "",
      name: product.name ?? "بدون نام",
      price: Number(product.price ?? 0),
      image: getProductImage(product) ?? undefined,
      quantity: count,
    });

    toast.success("محصول به سبد خرید اضافه شد");
  };

  const increaseCount = () => setCount((prev) => prev + 1);
  const decreaseCount = () => setCount((prev) => (prev > 1 ? prev - 1 : 1));

  if (loading) {
    return (
      <section className="section-shell">
        <div className="app-card p-10 text-center text-muted-foreground">
          در حال بارگذاری محصول...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="section-shell">
        <div className="rounded-3xl border border-red-200 bg-red-50 p-5 text-red-600">
          {error}
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="section-shell">
        <div className="rounded-3xl border border-dashed border-border p-10 text-center text-muted-foreground">
          محصول یافت نشد
        </div>
      </section>
    );
  }

  const productImage = getProductImage(product);
  const categoryName = getCategoryName(product);
  const subcategoryName = getSubcategoryName(product);
  const price = getProductPrice(product);

  return (
    <section className="section-shell">
      <div className="app-card p-6 md:p-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex items-center justify-center">
            <div className="relative aspect-square w-full max-w-[420px] rounded-[28px] border border-border bg-[linear-gradient(180deg,#ffffff_0%,#f7faf7_100%)] p-4">
              {productImage ? (
                <Image
                  src={productImage}
                  alt={product.name ?? "product"}
                  fill
                  className="rounded-[24px] object-contain p-6 transition duration-300 hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-[24px] text-muted-foreground">
                  بدون تصویر
                </div>
              )}
            </div>
          </div>

          <div className="text-right">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-primary">
                خانه
              </Link>
              <span>/</span>
              <span>{categoryName}</span>
              <span>/</span>
              <span>{subcategoryName}</span>
            </div>

            <h1 className="mb-4 text-2xl font-bold leading-8 text-foreground">
              {product.name ?? "بدون نام"}
            </h1>

            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">قیمت محصول</span>

              <span className="text-2xl font-bold text-primary">
                {price} تومان
              </span>
            </div>

            <div className="mb-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center overflow-hidden rounded-2xl border border-border">
                <button
                  type="button"
                  onClick={increaseCount}
                  className="px-4 py-2 text-lg font-bold hover:bg-secondary"
                >
                  +
                </button>

                <span className="min-w-12 border-x border-border px-4 py-2 text-center">
                  {count}
                </span>

                <button
                  type="button"
                  onClick={decreaseCount}
                  className="px-4 py-2 text-lg font-bold hover:bg-secondary"
                >
                  -
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!hasHydrated}
                className="app-button-primary h-12 px-6 disabled:opacity-60"
              >
                افزودن به سبد خرید
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-8 text-right">
          <h2 className="mb-4 text-xl font-bold text-foreground">
            توضیحات محصول
          </h2>

          <p className="leading-8 text-muted-foreground">
            {product.description ?? "توضیحاتی برای این محصول ثبت نشده است."}
          </p>
        </div>
      </div>
    </section>
  );
}