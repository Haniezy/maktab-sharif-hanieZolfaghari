"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";


import { categoryAPI, productAPI } from "@/service/admin";
import type { CategoryOption, Product } from "@/types/admin";
import ProductCard from "../product/productCard";

type GroupedProducts = {
  categoryId: string;
  categoryName: string;
  products: Product[];
};

export default function ProductsSection() {
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getCategoryId = (category: CategoryOption) => {
    return category._id ?? category.id ?? "";
  };

  const getCategoryName = (category: CategoryOption) => {
    return category.name ?? category.title ?? "بدون نام";
  };

  const getProductId = (product: Product) => {
    return product._id ?? product.id ?? "";
  };

  const getProductName = (product: Product) => {
    return product.name ?? "بدون نام";
  };

  const getProductCategoryId = (product: Product) => {
    if (typeof product.category === "string") return product.category;

    if (product.category && typeof product.category === "object") {
      return product.category._id ?? product.category.id ?? "";
    }

    return product.categoryId ?? "";
  };

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [categoriesRes, productsRes] = await Promise.all([
          categoryAPI.getAll(),
          productAPI.getAll({ page: 1, limit: 100 }),
        ]);

        const categoryItems = Array.isArray(categoriesRes?.data?.categories)
          ? categoriesRes.data.categories
          : [];

        const productItems = Array.isArray(productsRes?.data?.products)
          ? productsRes.data.products
          : [];

        setCategories(categoryItems);
        setProducts(productItems);
      } catch {
        setError("دریافت محصولات صفحه اصلی ناموفق بود");
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const groupedProducts = useMemo<GroupedProducts[]>(() => {
    if (!categories.length || !products.length) return [];

    return categories
      .map((category) => {
        const categoryId = getCategoryId(category);
        const categoryName = getCategoryName(category);

        const categoryProducts = products.filter((product) => {
          return getProductCategoryId(product) === categoryId;
        });

        return {
          categoryId,
          categoryName,
          products: categoryProducts.slice(0, 6),
        };
      })
      .filter((group) => group.categoryId && group.products.length > 0);
  }, [categories, products]);

  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="rounded-2xl border border-gray-200 p-6 text-center">
          در حال بارگذاری محصولات...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      </section>
    );
  }

  if (groupedProducts.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="rounded-2xl border border-gray-200 p-6 text-center text-sm text-gray-500">
          محصولی برای نمایش در صفحه اصلی پیدا نشد
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="space-y-12">
        {groupedProducts.map((group) => (
          <div key={group.categoryId}>
            <div className="mb-6 flex items-center justify-between">
              <Link
                href={`/categories/${group.categoryId}`}
                className="text-xl font-bold transition hover:text-sky-600"
              >
                کالاهای گروه {group.categoryName}
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {group.products.map((product) => {
                const id = getProductId(product);
                const name = getProductName(product);

                return <ProductCard key={id || name} product={product} />;
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}