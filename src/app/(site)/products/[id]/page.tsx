"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { productAPI } from "@/service/admin";
import { API_BASE_URL } from "@/service/api";
import type { Product } from "@/types/admin";
import { useCartStore } from "@/store/cart";
import toast from "react-hot-toast";

export default function ProductDetailsPage() {
  const params = useParams();
  const productId = params?.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(1);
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

  const productImage = useMemo(() => {
    if (!product) return "";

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
  }, [product]);

  const handleAddToCart = () => {
    if (!product) return;

    addToCart(product, count);
    toast.success("محصول به سبد خرید اضافه شد");
  };

  const categoryName = useMemo(() => {
    if (!product) return "دسته‌بندی";
    if (typeof product.category === "object" && product.category) {
      return product.category.name ?? product.category.title ?? "دسته‌بندی";
    }
    return product.categoryName ?? "دسته‌بندی";
  }, [product]);

  const subcategoryName = useMemo(() => {
    if (!product) return "زیرگروه";
    if (typeof product.subcategory === "object" && product.subcategory) {
      return product.subcategory.name ?? product.subcategory.title ?? "زیرگروه";
    }

    return product.subcategoryName ?? "زیرگروه";
  }, [product]);

  const price = useMemo(() => {
    return Number(product?.price ?? 0).toLocaleString("fa-IR");
  }, [product]);

  const increaseCount = () => {
    setCount((prev) => prev + 1);
  };

  const decreaseCount = () => {
    setCount((prev) => (prev > 1 ? prev - 1 : 1));
  };

  if (loading) {
    return <div className="p-10 text-center">در حال بارگذاری...</div>;
  }

  if (error) {
    return <div className="p-10 text-red-500">{error}</div>;
  }

  if (!product) {
    return <div className="p-10 text-gray-500">محصول یافت نشد</div>;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="order-2 text-right md:order-1">
            <h1 className="mb-4 text-2xl font-bold text-gray-900">
              {product.name ?? "بدون نام"}
            </h1>

            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
              <Link href="/" className="hover:text-sky-600">
                خانه
              </Link>
              <span>/</span>
              <span>{categoryName}</span>
              <span>/</span>
              <span>{subcategoryName}</span>
            </div>

            <p className="mb-6 text-2xl font-bold text-gray-900">
              {price} تومان
            </p>

            <div className="mb-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center overflow-hidden rounded-xl border border-gray-300">
                <button
                  type="button"
                  onClick={increaseCount}
                  className="px-4 py-2 text-lg font-bold text-gray-700 hover:bg-gray-100"
                >
                  +
                </button>

                <span className="min-w-12 border-x border-gray-300 px-4 py-2 text-center">
                  {count}
                </span>

                <button
                  type="button"
                  onClick={decreaseCount}
                  className="px-4 py-2 text-lg font-bold text-gray-700 hover:bg-gray-100"
                >
                  -
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="rounded-xl bg-green-600 px-6 py-3 font-medium text-white transition hover:bg-green-700"
              >
                افزودن به سبد خرید
              </button>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative aspect-square w-full max-w-[500px] rounded-2xl bg-gray-100">
              <Image
                src={productImage}
                alt={product.name ?? "product"}
                fill
                className="object-contain rounded-2xl"
                sizes="(max-width: 768px) 100vw, 400px"
                priority
              />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-8 text-right">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            توضیحات محصول
          </h2>
          <p className="leading-8 text-gray-600">
            {product.description ?? "توضیحاتی برای این محصول ثبت نشده است."}
          </p>
        </div>
      </div>
    </section>
  );
}
