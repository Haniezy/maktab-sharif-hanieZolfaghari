"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { categoryAPI } from "@/service/admin";
import type { CategoryOption } from "@/types/admin";

export default function CategoriesSection() {
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getCategoryId = (category: CategoryOption) => {
    return category._id ?? category.id ?? "";
  };

  const getCategoryName = (category: CategoryOption) => {
    return category.name ?? category.title ?? "بدون نام";
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await categoryAPI.getAll();

        const items = Array.isArray(res?.data?.categories)
          ? res.data.categories
          : [];

        setCategories(items);
      } catch {
        setError("دریافت دسته‌بندی‌ها ناموفق بود");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="section-shell">
      <div className="mb-8 flex flex-col gap-3 text-right sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-medium text-primary">
            دسته‌بندی‌های فروشگاه
          </p>
          <h2 className="section-title">با خیال راحت انتخاب کن</h2>
          <p className="section-subtitle mt-2 max-w-2xl">
            دسته‌بندی‌های متنوع را مرور کن و سریع‌تر به محصولی که لازم داری برس.
          </p>
        </div>

        <Link
          href="/shop/products"
          className="app-button-secondary w-fit self-start sm:self-auto"
        >
          مشاهده همه محصولات
        </Link>
      </div>

      {loading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="soft-card animate-pulse p-6"
            >
              <div className="mb-4 h-12 w-12 rounded-2xl bg-secondary" />
              <div className="mb-3 h-5 w-28 rounded bg-secondary" />
              <div className="h-4 w-20 rounded bg-secondary" />
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
          {error}
        </div>
      )}

      {!loading && !error && categories.length === 0 && (
        <div className="rounded-3xl border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
          دسته‌بندی‌ای پیدا نشد
        </div>
      )}

      {!loading && !error && categories.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category, index) => {
            const id = getCategoryId(category);
            const name = getCategoryName(category);

            const icons = ["🏠", "✨", "📱", "🛍️", "🍽️", "💄", "🎧", "🎁"];
            const icon = icons[index % icons.length];

            return (
              <Link
                key={id || name}
                href={`/categories/${id}`}
                className="group soft-card block p-6 text-right transition duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl transition group-hover:bg-primary/15">
                    {icon}
                  </div>

                  <span className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">
                    مشاهده
                  </span>
                </div>

                <h3 className="mb-2 text-lg font-bold text-foreground">
                  {name}
                </h3>

                <p className="text-sm text-muted-foreground">
                  ورود به دسته‌بندی و مشاهده محصولات مرتبط
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}