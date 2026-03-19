"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

import { Button } from "@/components/UI/Button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/UI/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/UI/select";

import {
  productAPI,
  categoryAPI,
  subcategoryAPI,
} from "@/service/admin";

import type {
  FetchArgs,
  NameableItem,
  Product,
  ProductsTableProps,
} from "@/types/admin";

import ProductModal from "./product-modal";
import DeleteProductModal from "./delete-product-modal";
import { API_BASE_URL } from "@/service/api";

const DEFAULT_LIMIT = 10;

const getProductId = (product: Product): string =>
  String(product._id ?? product.id ?? "");

const getRelationId = (
  value?: string | { _id?: string; id?: string } | null
): string => {
  if (!value) return "";
  if (typeof value === "object") {
    return String(value._id ?? value.id ?? "");
  }
  return String(value);
};

const buildProductImageSrc = (value?: string) => {
  if (!value) return "/placeholder.svg";
  if (value.startsWith("http://") || value.startsWith("https://")) return value;
  if (value.startsWith("/")) return `${API_BASE_URL}${value}`;
  return `${API_BASE_URL}/images/products/thumbnails/${value}`;
};

export default function ProductsTable({
  selectedCategoryId,
  selectedSubcategoryId,
  searchQuery,
  onSelectCategory,
  onSelectSubcategory,
  onResetFilters,
}: ProductsTableProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [categories, setCategories] = useState<NameableItem[]>([]);
  const [subcategories, setSubcategories] = useState<NameableItem[]>([]);

  const [categoryMap, setCategoryMap] = useState<Record<string, string>>({});
  const [subcategoryMap, setSubcategoryMap] = useState<Record<string, string>>(
    {}
  );

  const normalizedSearchQuery = searchQuery?.trim() || "";
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const isFirstFetchRef = useRef(true);
  const latestRequestIdRef = useRef(0);
  const prevDebouncedSearchRef = useRef("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(normalizedSearchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [normalizedSearchQuery]);

  const currentFilters = useMemo(
    () => ({
      category: selectedCategoryId ?? undefined,
      subcategory: selectedSubcategoryId ?? undefined,
      search: debouncedSearch || undefined,
    }),
    [selectedCategoryId, selectedSubcategoryId, debouncedSearch]
  );

  const fetchProducts = useCallback(
    async ({
      page: nextPage = 1,
      limit = DEFAULT_LIMIT,
      category,
      subcategory,
      search,
    }: FetchArgs = {}) => {
      const requestId = ++latestRequestIdRef.current;

      try {
        if (isFirstFetchRef.current) {
          setInitialLoading(true);
        } else {
          setIsFetching(true);
        }

        setError(null);

        const res = await productAPI.getAll({
          page: nextPage,
          limit,
          ...(category ? { category } : {}),
          ...(subcategory ? { subcategory } : {}),
          ...(search ? { search } : {}),
        });

        if (requestId !== latestRequestIdRef.current) return;

        const list =
          res?.data?.products ??
          res?.data?.data?.products ??
          res?.products ??
          [];

        setProducts(Array.isArray(list) ? list : []);
        setTotalPages(
          Number(res?.total_pages ?? res?.data?.total_pages ?? 1) || 1
        );
        setTotal(Number(res?.total ?? res?.data?.total ?? 0) || 0);
      } catch (err) {
        if (requestId !== latestRequestIdRef.current) return;

        console.error("Error fetching products:", err);
        setError("خطا در دریافت محصولات");
        setProducts([]);
        setTotalPages(1);
        setTotal(0);
      } finally {
        if (requestId !== latestRequestIdRef.current) return;

        setInitialLoading(false);
        setIsFetching(false);
        isFirstFetchRef.current = false;
      }
    },
    []
  );

  useEffect(() => {
    const loadCategoriesAndMaps = async () => {
      try {
        const [catRes, subRes] = await Promise.all([
          categoryAPI.getAll(),
          subcategoryAPI.getAll({ page: 1, limit: 1000 }),
        ]);

        const cats =
          catRes?.data?.categories ??
          catRes?.data?.items ??
          catRes?.data ??
          catRes?.categories ??
          catRes?.items ??
          [];

        const safeCats = Array.isArray(cats) ? cats : [];
        setCategories(safeCats);

        const nextCategoryMap: Record<string, string> = {};
        safeCats.forEach((item: NameableItem) => {
          const id = String(item._id ?? item.id ?? "");
          if (id) {
            nextCategoryMap[id] = item.name ?? item.title ?? id;
          }
        });
        setCategoryMap(nextCategoryMap);

        const subs =
          subRes?.data?.subcategories ??
          subRes?.data?.items ??
          subRes?.data ??
          subRes?.subcategories ??
          subRes?.items ??
          [];

        const safeSubs = Array.isArray(subs) ? subs : [];

        const nextSubcategoryMap: Record<string, string> = {};
        safeSubs.forEach((item: NameableItem) => {
          const id = String(item._id ?? item.id ?? "");
          if (id) {
            nextSubcategoryMap[id] = item.name ?? item.title ?? id;
          }
        });
        setSubcategoryMap(nextSubcategoryMap);
      } catch (err) {
        console.error("Failed to load categories/subcategories:", err);
      }
    };

    loadCategoriesAndMaps();
  }, []);

  useEffect(() => {
    const loadFilteredSubcategories = async () => {
      if (!selectedCategoryId) {
        setSubcategories([]);
        return;
      }

      try {
        const subRes = await subcategoryAPI.getAll({
          category: selectedCategoryId,
          page: 1,
          limit: 1000,
        });

        const subs =
          subRes?.data?.subcategories ??
          subRes?.data?.items ??
          subRes?.data ??
          subRes?.subcategories ??
          subRes?.items ??
          [];

        setSubcategories(Array.isArray(subs) ? subs : []);
      } catch (err) {
        console.error("Failed to load filtered subcategories:", err);
        setSubcategories([]);
      }
    };

    loadFilteredSubcategories();
  }, [selectedCategoryId]);

  useEffect(() => {
    const prevSearch = prevDebouncedSearchRef.current;
    const searchChanged = prevSearch !== debouncedSearch;

    if (searchChanged && page !== 1) {
      prevDebouncedSearchRef.current = debouncedSearch;
      setPage(1);
      return;
    }

    prevDebouncedSearchRef.current = debouncedSearch;

    fetchProducts({
      page,
      limit: DEFAULT_LIMIT,
      category: currentFilters.category,
      subcategory: currentFilters.subcategory,
      search: currentFilters.search,
    });
  }, [page, debouncedSearch, currentFilters, fetchProducts]);

  const getCategoryLabel = useCallback(
    (product: Product) => {
      const categoryId = product.categoryId ?? getRelationId(product.category);

      return (
        product.categoryName ??
        categoryMap[String(categoryId ?? "")] ??
        String(categoryId ?? "—")
      );
    },
    [categoryMap]
  );

  const getSubcategoryLabel = useCallback(
    (product: Product) => {
      const subcategoryId =
        product.subcategoryId ?? getRelationId(product.subcategory);

      return (
        product.subcategoryName ??
        subcategoryMap[String(subcategoryId ?? "")] ??
        String(subcategoryId ?? "—")
      );
    },
    [subcategoryMap]
  );

  const handlePrev = () => {
    if (page > 1 && !isFetching) {
      setPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (page < totalPages && !isFetching) {
      setPage((prev) => prev + 1);
    }
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const openDeleteModal = (id: string) => {
    setDeletingId(id);
    setIsDeleteOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingId) return;

    try {
      setDeleteLoading(true);
      await productAPI.delete(deletingId);

      const isLastItemOnPage = products.length === 1;
      const nextPage = isLastItemOnPage && page > 1 ? page - 1 : page;

      if (nextPage !== page) {
        setPage(nextPage);
      } else {
        await fetchProducts({
          page,
          limit: DEFAULT_LIMIT,
          category: currentFilters.category,
          subcategory: currentFilters.subcategory,
          search: currentFilters.search,
        });
      }

      setIsDeleteOpen(false);
      setDeletingId(null);
      toast.success("محصول با موفقیت حذف شد");
    } catch (err) {
      console.error("Delete product error:", err);
      toast.error("خطا در حذف محصول");
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleModalSave = async (mode: "create" | "edit") => {
    await fetchProducts({
      page,
      limit: DEFAULT_LIMIT,
      category: currentFilters.category,
      subcategory: currentFilters.subcategory,
      search: currentFilters.search,
    });

    toast.success(
      mode === "create"
        ? "محصول با موفقیت اضافه شد"
        : "محصول با موفقیت ویرایش شد"
    );
  };

  if (initialLoading) {
    return (
      <div className="admin-card flex items-center justify-center p-10">
        <div className="text-sm font-medium text-slate-500">
          در حال بارگذاری محصولات...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="admin-card flex flex-col gap-4 p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">مدیریت کالاها</h2>
            <p className="mt-1 text-sm text-slate-500">
              مدیریت و نمایش محصولات فروشگاه
            </p>
          </div>

          <Button
            onClick={handleAddProduct}
            className="rounded-xl !bg-[#59C087] px-5 py-2.5 font-medium !text-white hover:!bg-[#4eac79]"
          >
            + افزودن کالا
          </Button>
        </div>

        {normalizedSearchQuery && (
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            نتیجه جستجو برای:
            <span className="mr-2 font-bold">{normalizedSearchQuery}</span>
          </div>
        )}

        <div className="grid gap-3 md:grid-cols-3">
          <Select
            value={selectedCategoryId ?? "__all__"}
            onValueChange={(value) => {
              setPage(1);

              if (value === "__all__") {
                onResetFilters?.();
                return;
              }

              onSelectCategory?.(value);
              onSelectSubcategory?.(null as never);
            }}
            disabled={isFetching}
          >
            <SelectTrigger className="h-11 rounded-xl border-border bg-white text-sm">
              <SelectValue placeholder="دسته‌بندی را انتخاب کنید" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__all__">همه دسته‌بندی‌ها</SelectItem>
              {categories.map((category) => {
                const categoryId = String(category._id ?? category.id ?? "");
                return (
                  <SelectItem key={categoryId} value={categoryId}>
                    {category.name ?? category.title ?? "—"}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>

          <Select
            value={selectedSubcategoryId ?? "__all__"}
            onValueChange={(value) => {
              setPage(1);

              if (value === "__all__") {
                onSelectSubcategory?.(null as never);
                return;
              }

              onSelectSubcategory?.(value);
            }}
            disabled={!selectedCategoryId || isFetching}
          >
            <SelectTrigger className="h-11 rounded-xl border-border bg-white text-sm">
              <SelectValue placeholder="زیردسته را انتخاب کنید" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__all__">همه زیردسته‌ها</SelectItem>
              {subcategories.map((subcategory) => {
                const subcategoryId = String(
                  subcategory._id ?? subcategory.id ?? ""
                );

                return (
                  <SelectItem key={subcategoryId} value={subcategoryId}>
                    {subcategory.name ?? subcategory.title ?? "—"}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            onClick={() => {
              setPage(1);
              onResetFilters?.();
            }}
            disabled={isFetching}
            className="h-11 rounded-xl border-border bg-white text-slate-700 hover:bg-slate-50"
          >
            نمایش همه کالاها
          </Button>
        </div>
      </div>

      {error && (
        <div className="admin-card flex flex-col items-center justify-center gap-4 p-6">
          <div className="text-sm font-medium text-destructive">{error}</div>
          <Button
            onClick={() =>
              fetchProducts({
                page,
                limit: DEFAULT_LIMIT,
                category: currentFilters.category,
                subcategory: currentFilters.subcategory,
                search: currentFilters.search,
              })
            }
            className="!bg-[#59C087] !text-white hover:!bg-[#4eac79]"
          >
            تلاش مجدد
          </Button>
        </div>
      )}

      <div className="admin-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-border bg-slate-50 px-4 py-3">
          <div className="text-sm font-medium text-slate-600">
            {isFetching ? "در حال بروزرسانی لیست..." : "لیست محصولات"}
          </div>

          {isFetching && (
            <div className="text-xs text-slate-400">لطفا کمی صبر کنید...</div>
          )}
        </div>

        <div
          className={`transition-opacity duration-200 ${
            isFetching ? "opacity-70" : "opacity-100"
          }`}
        >
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border bg-slate-50">
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  تصویر
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  نام کالا
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  دسته بندی
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  زیر دسته بندی
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  برند
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  قیمت
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  موجودی
                </TableHead>
                <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                  عملیات
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {products.length > 0 ? (
                products.map((product, index) => {
                  const productId = getProductId(product);
                  const imageSrc = buildProductImageSrc(
                    product.thumbnail ?? product.image
                  );
                  const quantity = Number(product.quantity ?? 0);
                  const price =
                    product.price != null && product.price !== ""
                      ? Number(product.price).toLocaleString("fa-IR")
                      : "—";

                  return (
                    <TableRow
                      key={productId || index}
                      className={`border-b border-border transition-colors duration-200 hover:bg-slate-50 ${
                        index % 2 === 0 ? "bg-white" : "bg-slate-50/40"
                      }`}
                    >
                      <TableCell className="pr-2">
                        <Image
                          src={imageSrc}
                          alt={product.name ?? "product"}
                          width={80}
                          height={80}
                          className="h-20 w-20 rounded-xl border border-border bg-slate-50 object-cover"
                        />
                      </TableCell>

                      <TableCell className="p-6">
                        <span className="text-sm font-semibold text-slate-800">
                          {product.name ?? "—"}
                        </span>
                      </TableCell>

                      <TableCell className="p-6">
                        <span className="text-sm text-slate-600">
                          {getCategoryLabel(product)}
                        </span>
                      </TableCell>

                      <TableCell className="p-6">
                        <span className="text-sm text-slate-600">
                          {getSubcategoryLabel(product)}
                        </span>
                      </TableCell>

                      <TableCell className="p-6">
                        <span className="text-sm text-slate-600">
                          {product.brand ?? "—"}
                        </span>
                      </TableCell>

                      <TableCell className="p-6">
                        <span className="font-medium text-slate-600">
                          {price} تومان
                        </span>
                      </TableCell>

                      <TableCell className="p-6">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            quantity > 0
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {product.quantity ?? "0"} عدد
                        </span>
                      </TableCell>

                      <TableCell className="p-6">
                        <div className="flex gap-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditProduct(product)}
                            className="rounded-xl border-border bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-none hover:bg-slate-50"
                          >
                            ویرایش
                          </Button>

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openDeleteModal(productId)}
                            className="rounded-xl border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 shadow-none hover:bg-red-50"
                          >
                            حذف
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="py-16 text-center">
                    <div className="text-base font-semibold text-slate-600">
                      محصولی یافت نشد
                    </div>
                    <div className="mt-2 text-sm text-slate-400">
                      {normalizedSearchQuery
                        ? "عبارت جستجوی دیگری را امتحان کنید"
                        : "برای شروع، محصول جدید اضافه کنید"}
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="admin-card p-5">
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium text-slate-600">
            تعداد محصولات نمایش داده شده:
            <span className="mr-2 text-lg font-bold text-slate-800">
              {products.length}
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-border bg-white p-4 md:flex-row md:items-center md:justify-between">
          <div className="text-sm text-slate-600">
            صفحه <span className="font-bold">{page}</span> از{" "}
            <span className="font-bold">{totalPages}</span>
            <span className="mx-2 text-gray-400">|</span>
            کل محصولات: <span className="font-bold">{total}</span>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={page === 1 || isFetching}
            >
              قبلی
            </Button>
            <Button
              variant="outline"
              onClick={handleNext}
              disabled={page === totalPages || isFetching}
            >
              بعدی
            </Button>
          </div>
        </div>
      </div>

      <ProductModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleModalSave}
        product={editingProduct}
      />

      <DeleteProductModal
        isOpen={isDeleteOpen}
        handleClose={() => (deleteLoading ? null : setIsDeleteOpen(false))}
        onConfirm={handleConfirmDelete}
        isLoading={deleteLoading}
      />
    </div>
  );
}