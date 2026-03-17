"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/UI/Button";
import { Input } from "@/components/UI/Input";
import toast from "react-hot-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/UI/table";
import { productAPI } from "@/service/api";
import type {
  ChangedProduct,
  EditableFields,
  EditedProductsState,
  FetchArgs,
  Product,
} from "@/types/admin";

const DEFAULT_LIMIT = 10;

const normalizeNumberString = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) return "";
  const numericValue = Number(trimmed);
  if (Number.isNaN(numericValue)) return trimmed;
  return String(numericValue);
};

const getProductId = (product: Product) => product._id ?? product.id ?? "";

const getInitialEditableValues = (product: Product) => ({
  price:
    product.price != null ? normalizeNumberString(String(product.price)) : "",
  quantity:
    product.quantity != null
      ? normalizeNumberString(String(product.quantity))
      : "",
});

export default function PriceInventoryTable() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editedProducts, setEditedProducts] = useState<EditedProductsState>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [saveLoading, setSaveLoading] = useState(false);

  const fetchProducts = async (args: FetchArgs = {}) => {
    try {
      setLoading(true);
      setError(null);

      const res = await productAPI.getAll({
        page: args.page ?? 1,
        limit: args.limit ?? DEFAULT_LIMIT,
      });

      const list = res?.data?.products ?? [];
      const safeProducts = Array.isArray(list) ? list : [];

      setProducts(safeProducts);
      setTotalPages(res?.total_pages ?? 1);
      setTotal(res?.total ?? 0);

      const initialEditedState: EditedProductsState = {};
      safeProducts.forEach((product) => {
        const productId = getProductId(product);
        if (!productId) return;

        initialEditedState[productId] = getInitialEditableValues(product);
      });

      setEditedProducts(initialEditedState);
      setIsDirty(false);
    } catch (err) {
      console.error(err);
      setError("خطا در دریافت محصولات");
      setProducts([]);
      setTotalPages(1);
      setTotal(0);
      setEditedProducts({});
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts({ page, limit: DEFAULT_LIMIT });
  }, [page]);

  useEffect(() => {
    const hasChanges = products.some((product) => {
      const productId = getProductId(product);
      const initialValues = getInitialEditableValues(product);
      const currentValues = editedProducts[productId];

      if (!currentValues) return false;

      return (
        normalizeNumberString(currentValues.price) !== initialValues.price ||
        normalizeNumberString(currentValues.quantity) !== initialValues.quantity
      );
    });

    setIsDirty(hasChanges);
  }, [products, editedProducts]);

  const handleFieldChange = (
    productId: string,
    field: keyof EditableFields,
    value: string
  ) => {
    const cleanedValue = value.replace(/[^\d]/g, "");

    setEditedProducts((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [field]: cleanedValue,
      },
    }));
  };

  const handleSaveChanges = async () => {
    const changedProducts = products
      .map((product) => {
        const productId = getProductId(product);
        const initial = getInitialEditableValues(product);
        const current = editedProducts[productId];

        if (!current) return null;

        if (
          normalizeNumberString(current.price) !== initial.price ||
          normalizeNumberString(current.quantity) !== initial.quantity
        ) {
          return {
            productId,
            price: current.price,
            quantity: current.quantity,
          };
        }

        return null;
      })
      .filter(Boolean) as ChangedProduct[];

    if (changedProducts.length === 0) {
      toast("تغییری برای ذخیره وجود ندارد");
      return;
    }

    try {
      setSaveLoading(true);

      await Promise.all(
        changedProducts.map((item) =>
          productAPI.update(item.productId, {
            price: item.price,
            quantity: item.quantity,
          })
        )
      );

      await fetchProducts({ page, limit: DEFAULT_LIMIT });

      toast.success("قیمت و موجودی ذخیره شد");
    } catch (err) {
      console.error(err);
      toast.error("خطا در ذخیره اطلاعات");
    } finally {
      setSaveLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-card flex items-center justify-center p-12">
        <div className="text-sm text-slate-500">
          در حال بارگذاری قیمت و موجودی...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-card flex flex-col items-center gap-4 p-12">
        <div className="text-red-600">{error}</div>
        <Button onClick={() => fetchProducts({ page: 1 })}>تلاش مجدد</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="admin-card flex items-center justify-between p-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            مدیریت قیمت و موجودی
          </h2>
          <p className="text-sm text-slate-500">
            مشاهده و مدیریت سریع قیمت و موجودی محصولات
          </p>
        </div>

        <Button
          onClick={handleSaveChanges}
          disabled={!isDirty || saveLoading}
          className={`rounded-xl px-6 ${
            !isDirty
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-red-700 hover:bg-red-600"
          }`}
        >
          {saveLoading ? "در حال ذخیره..." : "ذخیره تغییرات"}
        </Button>
      </div>

      <div className="admin-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50 border-b border-border">
              <TableHead className="p-4 text-right font-bold text-slate-700">
                نام کالا
              </TableHead>
              <TableHead className="p-4 text-right font-bold text-slate-700">
                قیمت
              </TableHead>
              <TableHead className="p-4 text-right font-bold text-slate-700">
                موجودی
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {products.map((product, index) => {
              const productId = getProductId(product);
              const edited = editedProducts[productId];

              return (
                <TableRow
                  key={productId || index}
                  className="border-b border-border hover:bg-slate-50"
                >
                  <TableCell className="font-semibold">
                    {product.name ?? "—"}
                  </TableCell>

                  <TableCell>
                    <Input
                      type="number"
                      value={edited?.price ?? ""}
                      onChange={(e) =>
                        handleFieldChange(productId, "price", e.target.value)
                      }
                      className="w-32 text-center"
                    />
                  </TableCell>

                  <TableCell>
                    <Input
                      type="number"
                      value={edited?.quantity ?? ""}
                      onChange={(e) =>
                        handleFieldChange(productId, "quantity", e.target.value)
                      }
                      className="w-24 text-center"
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <div className="admin-card flex items-center justify-between p-5">
        <div className="text-sm text-slate-600">
          صفحه <span className="font-bold">{page}</span> از{" "}
          <span className="font-bold">{totalPages}</span>
          <span className="mx-2 text-gray-400">|</span>
          کل محصولات: <span className="font-bold">{total}</span>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 1}
          >
            قبلی
          </Button>

          <Button
            variant="outline"
            onClick={() => setPage((p) => p + 1)}
            disabled={page === totalPages}
          >
            بعدی
          </Button>
        </div>
      </div>
    </div>
  );
}