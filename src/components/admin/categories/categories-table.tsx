"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/UI/Button";
import CategoryModal from "./category-modal";
import DeleteCategoryModal from "./delete-category-modal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/UI/table";
import { categoryAPI } from "@/service/admin";
import { CategoryRow } from "@/types/admin";

export default function CategoriesTable() {
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryRow | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingCategory, setDeletingCategory] = useState<CategoryRow | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await categoryAPI.getAll();

      const rawList =
        res?.data?.categories ??
        res?.data?.items ??
        res?.data ??
        res?.categories ??
        res?.items ??
        [];

      const normalized: CategoryRow[] = (Array.isArray(rawList) ? rawList : []).map(
        (item: any) => ({
          id: String(item._id ?? item.id ?? ""),
          name: item.name ?? "—",
        })
      );

      setCategories(normalized);
    } catch (err) {
      console.error("Error fetching categories:", err);
      setError("خطا در دریافت دسته‌بندی‌ها");
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleEditCategory = (category: CategoryRow) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleOpenDelete = (category: CategoryRow) => {
    setDeletingCategory(category);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deletingCategory?.id) return;

    try {
      setDeleteLoading(true);
      await categoryAPI.delete(deletingCategory.id);

      toast.success("دسته‌بندی با موفقیت حذف شد");

      setIsDeleteOpen(false);
      setDeletingCategory(null);

      await fetchCategories();
    } catch (err: any) {
      console.error("Failed to delete category:", err);
      toast.error("خطا در حذف دسته‌بندی");

      if (err?.response?.status === 400) {
        alert("برای حذف این دسته‌بندی، ابتدا زیردسته‌ها یا وابستگی‌های آن را حذف کنید");
      } else if (err?.response?.status === 404) {
        alert("دسته‌بندی موردنظر پیدا نشد");
      } else {
        alert("خطا در حذف دسته‌بندی");
      }
    } finally {
      setDeleteLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-card flex items-center justify-center p-10">
        <div className="text-sm font-medium text-slate-500">
          در حال بارگذاری دسته‌بندی‌ها...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-card flex flex-col items-center justify-center gap-4 p-10">
        <div className="text-sm font-medium text-red-600">{error}</div>
        <Button
          onClick={fetchCategories}
          className="!bg-[#59C087] !text-white hover:!bg-[#4eac79]"
        >
          تلاش مجدد
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="admin-card flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            مدیریت دسته‌بندی‌ها
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            نمایش و مدیریت دسته‌بندی‌های فروشگاه
          </p>
        </div>

        <Button
          onClick={handleAddCategory}
          className="rounded-xl !bg-[#59C087] px-5 py-2.5 font-medium !text-white hover:!bg-[#4eac79]"
        >
          + افزودن دسته‌بندی
        </Button>
      </div>

      <div className="admin-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-border bg-slate-50">
              <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                نام دسته‌بندی
              </TableHead>
              <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                عملیات
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {categories.length > 0 ? (
              categories.map((category, index) => (
                <TableRow
                  key={category.id || index}
                  className={`border-b border-border transition-colors duration-200 hover:bg-slate-50 ${
                    index % 2 === 0 ? "bg-white" : "bg-slate-50/40"
                  }`}
                >
                  <TableCell className="p-4">
                    <span className="text-sm font-semibold text-slate-800">
                      {category.name}
                    </span>
                  </TableCell>

                  <TableCell className="p-4">
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditCategory(category)}
                        className="rounded-xl border-border bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-none hover:bg-slate-50"
                      >
                        ویرایش
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOpenDelete(category)}
                        className="rounded-xl border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 shadow-none hover:bg-red-50"
                      >
                        حذف
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={2} className="py-16 text-center">
                  <div className="text-base font-semibold text-slate-600">
                    دسته‌بندی‌ای یافت نشد
                  </div>
                  <div className="mt-2 text-sm text-slate-400">
                    برای شروع، یک دسته‌بندی جدید اضافه کن
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <CategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={fetchCategories}
        category={editingCategory}
      />

      <DeleteCategoryModal
        isOpen={isDeleteOpen}
        handleClose={() => (deleteLoading ? null : setIsDeleteOpen(false))}
        onConfirm={handleConfirmDelete}
        isLoading={deleteLoading}
      />
    </div>
  );
}