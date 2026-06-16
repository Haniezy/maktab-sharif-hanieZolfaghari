"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { categoryAPI, productAPI } from "@/service/admin";
import type { CategoryOption, Product } from "@/types/admin";
import ProductCard from "../product/productCard";
import { GroupedProducts } from "@/types/product";


const getCategoryId = (c: CategoryOption) => c._id ?? c.id ?? "";
const getCategoryName = (c: CategoryOption) =>
  c.name ?? c.title ?? "بدون نام";

const getProductCategoryId = (p: Product) => {
  if (typeof p.category === "string") return p.category;

  if (p.category && typeof p.category === "object") {
    return p.category._id ?? p.category.id ?? "";
  }

  return p.categoryId ?? "";
};

export default function ProductsSection() {
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [categoriesRes, productsRes] = await Promise.all([
          categoryAPI.getAll(),
          productAPI.getAll({ page: 1, limit: 100 }),
        ]);

        setCategories(categoriesRes?.data?.categories ?? []);
        setProducts(productsRes?.data?.products ?? []);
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

   
    const map = new Map<string, Product[]>();

    products.forEach((product) => {
      const catId = getProductCategoryId(product);
      if (!catId) return;

      if (!map.has(catId)) {
        map.set(catId, []);
      }

      map.get(catId)!.push(product);
    });

  
    return categories
      .map((category) => {
        const categoryId = getCategoryId(category);
        const categoryName = getCategoryName(category);

        const categoryProducts = map.get(categoryId) ?? [];

        return {
          categoryId,
          categoryName,
          products: categoryProducts.slice(0, 6),
        };
      })
      .filter((g) => g.products.length > 0);
  }, [categories, products]);

  // ---------------- UI ----------------

  if (loading) {
    return (
      <section className="section-shell">
        <p className="text-muted-foreground text-sm text-right">
          در حال بارگذاری...
        </p>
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

  if (!groupedProducts.length) {
    return (
      <section className="section-shell">
        <div className="rounded-3xl border border-dashed p-8 text-center text-muted-foreground">
          محصولی یافت نشد
        </div>
      </section>
    );
  }

  return (
    <section className="section-shell">
      <div className="mb-8 flex justify-between items-end">
        <div className="text-right">
          <p className="text-sm text-primary">منتخب دسته‌بندی‌ها</p>
          <h2 className="section-title">محصولات پیشنهادی</h2>
        </div>

        <Link href="/shop/products" className="app-button-secondary">
          مشاهده همه
        </Link>
      </div>

      <div className="space-y-8">
        {groupedProducts.map((group) => (
          <div key={group.categoryId} className="app-card p-6">
            <div className="mb-6 flex justify-between items-center">
              <h3 className="font-bold text-lg">
                {group.categoryName}
              </h3>

              <Link
                href={`/categories/${group.categoryId}`}
                className="text-sm text-primary"
              >
                مشاهده همه
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
              {group.products.map((product) => (
                <ProductCard
                  key={product._id ?? product.id}
                  product={product}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}