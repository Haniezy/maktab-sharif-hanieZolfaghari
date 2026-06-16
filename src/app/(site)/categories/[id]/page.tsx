"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import ProductCard from "@/components/site/product/productCard";
import CategorySidebar from "@/components/site/category/CategorySidebar";
import { categoryAPI, productAPI, subcategoryAPI } from "@/service/admin";
import type {
  CategoryOption,
  Product,
  SubcategoryOption,
} from "@/types/admin";
import {
  getCategoryId,
  getCategoryName,
  getProductSubcategoryId,
} from "@/lib/category";

export default function CategoryPage() {
  const params = useParams();
  const categoryId = params?.id as string;

  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [subcategories, setSubcategories] = useState<SubcategoryOption[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  const subcategoryProductMap = useMemo(() => {
    const map = new Map<string, Product[]>();

    products.forEach((product) => {
      const subcategoryId = getProductSubcategoryId(product);
      if (!subcategoryId) return;

      if (!map.has(subcategoryId)) {
        map.set(subcategoryId, []);
      }

      map.get(subcategoryId)!.push(product);
    });

    return map;
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (!selectedSubcategoryId) return products;
    return subcategoryProductMap.get(selectedSubcategoryId) ?? [];
  }, [products, selectedSubcategoryId, subcategoryProductMap]);

  if (loading) {
    return (
      <section className="section-shell">
        <div className="app-card p-8 text-center text-muted-foreground">
          در حال بارگذاری دسته‌بندی...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="section-shell">
        <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-center text-red-600">
          {error}
        </div>
      </section>
    );
  }

  return (
    <section className="section-shell">
      <div className="mb-8 text-right">
        <p className="mb-2 text-sm font-medium text-primary">مرور دسته‌بندی‌ها</p>
        <h1 className="section-title">
          کالاهای گروه {currentCategory ? getCategoryName(currentCategory) : "دسته‌بندی"}
        </h1>
        <p className="section-subtitle mt-2">
          دسته‌بندی موردنظر خودت را انتخاب کن و محصولات مرتبط را سریع‌تر پیدا کن.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <CategorySidebar
          categories={categories}
          subcategories={subcategories}
          categoryId={categoryId}
          selectedSubcategoryId={selectedSubcategoryId}
          onSelectSub={setSelectedSubcategoryId}
        />

        <div className="app-card p-5 md:p-6">
          <div className="mb-6 flex flex-col gap-3 text-right sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground">
                {currentCategory ? getCategoryName(currentCategory) : "دسته‌بندی"}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {selectedSubcategoryId
                  ? "نمایش محصولات زیرگروه انتخاب‌شده"
                  : "نمایش همه محصولات این دسته"}
              </p>
            </div>

            <Link
              href="/shop/products"
              className="app-button-secondary w-fit self-start sm:self-auto"
            >
              همه محصولات
            </Link>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border p-10 text-center text-muted-foreground">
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