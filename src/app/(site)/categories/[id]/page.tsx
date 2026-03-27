"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import ProductCard from "@/components/site/product/productCard";
import { categoryAPI, productAPI, subcategoryAPI } from "@/service/admin";
import type {
  CategoryOption,
  Product,
  SubcategoryOption,
} from "@/types/admin";

export default function CategoryPage() {
  const params = useParams();
  const categoryId = params?.id as string;

  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [subcategories, setSubcategories] = useState<SubcategoryOption[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getCategoryId = (category: CategoryOption) => {
    return category._id ?? category.id ?? "";
  };

  const getCategoryName = (category: CategoryOption) => {
    return category.name ?? category.title ?? "بدون نام";
  };

  const getSubcategoryId = (subcategory: SubcategoryOption) => {
    return subcategory._id ?? subcategory.id ?? "";
  };

  const getSubcategoryName = (subcategory: SubcategoryOption) => {
    return subcategory.name ?? subcategory.title ?? "بدون نام";
  };

  const getProductSubcategoryId = (product: Product) => {
    if (typeof product.subcategory === "string") return product.subcategory;

    if (product.subcategory && typeof product.subcategory === "object") {
      return product.subcategory._id ?? product.subcategory.id ?? "";
    }

    return product.subcategoryId ?? "";
  };

  useEffect(() => {
    if (!categoryId) return;

    const fetchCategoryPageData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [categoriesRes, subcategoriesRes, productsRes] = await Promise.all([
          categoryAPI.getAll(),
          subcategoryAPI.getAll({ category: categoryId, page: 1, limit: 100 }),
          productAPI.getAll({ category: categoryId, page: 1, limit: 100 }),
        ]);

        const categoryItems = Array.isArray(categoriesRes?.data?.categories)
          ? categoriesRes.data.categories
          : [];

        const subcategoryItems = Array.isArray(subcategoriesRes?.data?.subcategories)
          ? subcategoriesRes.data.subcategories
          : Array.isArray(subcategoriesRes?.subcategories)
          ? subcategoriesRes.subcategories
          : Array.isArray(subcategoriesRes?.data)
          ? subcategoriesRes.data
          : [];

        const productItems = Array.isArray(productsRes?.data?.products)
          ? productsRes.data.products
          : [];

        setCategories(categoryItems);
        setSubcategories(subcategoryItems);
        setProducts(productItems);
      } catch {
        setError("دریافت اطلاعات دسته‌بندی ناموفق بود");
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryPageData();
  }, [categoryId]);

  const currentCategory = useMemo(() => {
    return categories.find((category) => getCategoryId(category) === categoryId) ?? null;
  }, [categories, categoryId]);

  const filteredProducts = useMemo(() => {
    if (!selectedSubcategoryId) return products;

    return products.filter((product) => {
      return getProductSubcategoryId(product) === selectedSubcategoryId;
    });
  }, [products, selectedSubcategoryId]);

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
      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="mb-4 text-right text-lg font-bold">دسته‌بندی‌ها</h2>

          <div className="space-y-6 text-right">
            <div>
              <div className="space-y-2">
                {categories.map((category) => {
                  const id = getCategoryId(category);
                  const name = getCategoryName(category);
                  const isActive = id === categoryId;

                  return (
                    <Link
                      key={id || name}
                      href={`/categories/${id}`}
                      className={`block rounded-xl px-3 py-2 transition ${
                        isActive
                          ? "bg-black text-white"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {name}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-base font-bold">زیرگروه‌ها</h3>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setSelectedSubcategoryId(null)}
                  className={`block w-full rounded-xl px-3 py-2 text-right transition ${
                    selectedSubcategoryId === null
                      ? "bg-gray-900 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  همه محصولات
                </button>

                {subcategories.map((subcategory) => {
                  const id = getSubcategoryId(subcategory);
                  const name = getSubcategoryName(subcategory);
                  const isActive = selectedSubcategoryId === id;

                  return (
                    <button
                      key={id || name}
                      type="button"
                      onClick={() => setSelectedSubcategoryId(id)}
                      className={`block w-full rounded-xl px-3 py-2 text-right transition ${
                        isActive
                          ? "bg-gray-900 text-white"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-right text-2xl font-bold">
              کالاهای گروه {currentCategory ? getCategoryName(currentCategory) : "دسته‌بندی"}
            </h1>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 p-10 text-center text-gray-500">
              محصولی برای این دسته‌بندی پیدا نشد
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => {
                const id = product._id ?? product.id ?? "";
                const name = product.name ?? "بدون نام";

                return <ProductCard key={id || name} product={product} />;
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}