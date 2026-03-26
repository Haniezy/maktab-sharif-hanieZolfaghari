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
        // console.log("CATEGORIES RES:", res);

        const items = Array.isArray(res?.data?.categories)
          ? res.data.categories
          : [];

        setCategories(items);
      } catch (err) {
        setError("دریافت دسته‌بندی‌ها ناموفق بود");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold">دسته‌بندی‌ها</h2>
      </div>

      {loading && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-gray-200 p-6 text-center"
            >
              در حال بارگذاری...
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {!loading && !error && categories.length === 0 && (
        <div className="rounded-2xl border border-gray-200 p-6 text-center text-sm text-gray-500">
          دسته‌بندی‌ای پیدا نشد
        </div>
      )}

      {!loading && !error && categories.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => {
            const id = getCategoryId(category);
            const name = getCategoryName(category);

            return (
              <Link
                key={id || name}
                href={`/categories/${id}`}
                className="rounded-2xl border border-gray-200 p-6 text-center transition hover:border-black hover:shadow-sm"
              >
                {name}
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
