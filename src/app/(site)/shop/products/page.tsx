"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import ProductCard from "@/components/site/product/productCard";
import { productAPI } from "@/service/admin";
import type { Product } from "@/types/admin";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search")?.trim() ?? "";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await productAPI.getAll({
          page: 1,
          limit: 100,
          ...(search ? { search } : {}),
        });

        const items = Array.isArray(res?.data?.products)
          ? res.data.products
          : [];

        setProducts(items);
      } catch {
        setError("دریافت محصولات ناموفق بود");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search]);

  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
          در حال بارگذاری...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-600">
          {error}
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 text-right">
        <h1 className="text-2xl font-bold">
          {search ? `نتایج جستجو برای "${search}"` : "همه محصولات"}
        </h1>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
          محصولی پیدا نشد
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => {
            const id = product._id ?? product.id ?? "";
            const name = product.name ?? "بدون نام";

            return <ProductCard key={id || name} product={product} />;
          })}
        </div>
      )}
    </section>
  );
}