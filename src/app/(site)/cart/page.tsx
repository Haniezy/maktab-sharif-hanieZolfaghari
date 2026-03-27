"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { API_BASE_URL } from "@/service/api";
import type { Product } from "@/types/admin";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const totalPrice = useCartStore((state) => state.totalPrice());

  const getProductImage = (product: Product) => {
    if (typeof product.thumbnail === "string" && product.thumbnail.trim()) {
      if (product.thumbnail.startsWith("http")) return product.thumbnail;
      return `${API_BASE_URL}/images/products/thumbnails/${product.thumbnail}`;
    }

    const productWithImages = product as Product & { images?: string[] };
    const firstImage =
      Array.isArray(productWithImages.images) &&
      productWithImages.images.length > 0
        ? productWithImages.images[0]
        : "";

    if (typeof firstImage === "string" && firstImage.trim()) {
      if (firstImage.startsWith("http")) return firstImage;
      return `${API_BASE_URL}/images/products/images/${firstImage}`;
    }

    return "";
  };

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-10">
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
          <h1 className="mb-4 text-2xl font-bold">سبد خرید</h1>
          <p className="text-gray-500">سبد خرید شما خالی است.</p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-black px-6 py-3 text-white"
          >
            بازگشت به فروشگاه
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
        <h1 className="mb-8 text-right text-2xl font-bold">سبد خرید</h1>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse">
            <thead>
              <tr className="border-b bg-gray-50 text-sm">
                <th className="p-3 text-right">کالا</th>
                <th className="p-3 text-center">قیمت واحد</th>
                <th className="p-3 text-center">تعداد</th>
                <th className="p-3 text-center">قیمت نهایی</th>
                <th className="p-3 text-center">عملیات</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => {
                const image = getProductImage(item.product);
                const rowTotal = item.price * item.quantity;

                return (
                  <tr key={item.productId} className="border-b text-sm">
                    <td className="p-3">
                      <div className="flex items-center gap-4">
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                          {image ? (
                            <Image
                              src={image}
                              alt={item.name}
                              fill
                              className="object-contain p-2"
                              sizes="80px"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                              بدون تصویر
                            </div>
                          )}
                        </div>

                        <div className="text-right">
                          <p className="font-medium text-gray-900">
                            {item.name}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="p-3 text-center">
                      {item.price.toLocaleString("fa-IR")} تومان
                    </td>

                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => increaseQuantity(item.productId)}
                          className="rounded border px-2 py-1 hover:bg-gray-100"
                        >
                          +
                        </button>

                        <span className="min-w-6 text-center">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => decreaseQuantity(item.productId)}
                          className="rounded border px-2 py-1 hover:bg-gray-100"
                        >
                          -
                        </button>
                      </div>
                    </td>

                    <td className="p-3 text-center font-medium">
                      {rowTotal.toLocaleString("fa-IR")} تومان
                    </td>

                    <td className="p-3 text-center">
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="text-red-500 hover:underline"
                      >
                        حذف
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-4 md:flex-row md:items-center">
          <Link
            href="/checkout"
            className="rounded-xl bg-green-600 px-6 py-3 font-medium text-white transition hover:bg-green-700"
          >
            نهایی کردن خرید
          </Link>

          <div className="text-xl font-bold">
            جمع: {totalPrice.toLocaleString("fa-IR")} تومان
          </div>
        </div>
      </div>
    </section>
  );
}
