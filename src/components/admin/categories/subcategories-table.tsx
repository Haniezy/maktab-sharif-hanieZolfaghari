"use client";

import { useEffect, useState } from "react";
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
import SubcategoryModal from "./subcategory-modal";
import DeleteSubcategoryModal from "./delete-subcategory-modal";
import { categoryAPI, subcategoryAPI } from "@/service/admin";
import { SubcategoryRow } from "@/types/admin";

export default function SubcategoriesTable() {
  const [subcategories, setSubcategories] = useState<SubcategoryRow[]>([]);
  const [categoryMap, setCategoryMap] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubcategory, setEditingSubcategory] =
    useState<SubcategoryRow | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingSubcategory, setDeletingSubcategory] =
    useState<SubcategoryRow | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleAddSubcategory = () => {
    setEditingSubcategory(null);
    setIsModalOpen(true);
  };

  const handleEditSubcategory = (subcategory: SubcategoryRow) => {
    setEditingSubcategory(subcategory);
    setIsModalOpen(true);
  };

  const handleOpenDelete = (subcategory: SubcategoryRow) => {
    setDeletingSubcategory(subcategory);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deletingSubcategory?.id) return;

    try {
      setDeleteLoading(true);
      await subcategoryAPI.delete(deletingSubcategory.id);

      toast.success("زیردسته با موفقیت حذف شد");

      setIsDeleteOpen(false);
      setDeletingSubcategory(null);

      await fetchData();
    } catch (err: any) {
      console.error("Failed to delete subcategory:", err);

      if (err?.response?.status === 400) {
        toast.error("برای حذف این زیردسته، ابتدا محصولات وابسته را حذف کنید");
      } else if (err?.response?.status === 404) {
        toast.error("زیردسته موردنظر پیدا نشد");
      } else {
        toast.error("خطا در حذف زیردسته");
      }
    } finally {
      setDeleteLoading(false);
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [catRes, subRes] = await Promise.all([
        categoryAPI.getAll(),
        subcategoryAPI.getAll({ page: 1, limit: 1000 }),
      ]);

      const rawCategories =
        catRes?.data?.categories ??
        catRes?.data?.items ??
        catRes?.data ??
        catRes?.categories ??
        catRes?.items ??
        [];

      const rawSubcategories =
        subRes?.data?.subcategories ??
        subRes?.data?.items ??
        subRes?.data ??
        subRes?.subcategories ??
        subRes?.items ??
        [];

      const catMap: Record<string, string> = {};
      (Array.isArray(rawCategories) ? rawCategories : []).forEach(
        (item: any) => {
          const id = String(item._id ?? item.id ?? "");
          if (id) catMap[id] = item.name ?? "—";
        }
      );
      setCategoryMap(catMap);

      const normalized: SubcategoryRow[] = (
        Array.isArray(rawSubcategories) ? rawSubcategories : []
      ).map((item: any) => ({
        id: String(item._id ?? item.id ?? ""),
        name: item.name ?? "—",
        categoryId: String(
          typeof item.category === "object"
            ? item.category?._id ?? item.category?.id ?? ""
            : item.category ?? item.categoryId ?? ""
        ),
      }));

      setSubcategories(normalized);
    } catch (err) {
      console.error("Error fetching subcategories:", err);
      setError("خطا در دریافت زیردسته‌ها");
      setSubcategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const categoryOptions = Object.entries(categoryMap).map(([id, name]) => ({
    id,
    name,
  }));

  if (loading) {
    return (
      <div className="admin-card flex items-center justify-center p-10">
        <div className="text-sm font-medium text-slate-500">
          در حال بارگذاری زیردسته‌ها...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-card flex flex-col items-center justify-center gap-4 p-10">
        <div className="text-sm font-medium text-red-600">{error}</div>
        <Button
          onClick={fetchData}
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
            مدیریت زیردسته‌ها
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            نمایش و مدیریت زیردسته‌های فروشگاه
          </p>
        </div>

        <Button
          onClick={handleAddSubcategory}
          className="rounded-xl !bg-[#59C087] px-5 py-2.5 font-medium !text-white hover:!bg-[#4eac79]"
        >
          + افزودن زیردسته
        </Button>
      </div>

      <div className="admin-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-border bg-slate-50">
              <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                نام زیردسته
              </TableHead>
              <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                دسته‌بندی والد
              </TableHead>
              <TableHead className="p-4 text-right text-sm font-bold text-slate-700">
                عملیات
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {subcategories.length > 0 ? (
              subcategories.map((subcategory, index) => (
                <TableRow
                  key={subcategory.id || index}
                  className={`border-b border-border transition-colors duration-200 hover:bg-slate-50 ${
                    index % 2 === 0 ? "bg-white" : "bg-slate-50/40"
                  }`}
                >
                  <TableCell className="p-4">
                    <span className="text-sm font-semibold text-slate-800">
                      {subcategory.name}
                    </span>
                  </TableCell>

                  <TableCell className="p-4">
                    <span className="text-sm text-slate-600">
                      {categoryMap[subcategory.categoryId] ?? "—"}
                    </span>
                  </TableCell>

                  <TableCell className="p-4">
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditSubcategory(subcategory)}
                        className="rounded-xl border-border bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-none hover:bg-slate-50"
                      >
                        ویرایش
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOpenDelete(subcategory)}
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
                <TableCell colSpan={3} className="py-16 text-center">
                  <div className="text-base font-semibold text-slate-600">
                    زیردسته‌ای یافت نشد
                  </div>
                  <div className="mt-2 text-sm text-slate-400">
                    برای شروع، یک زیردسته جدید اضافه کن
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <SubcategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={fetchData}
        categories={categoryOptions}
        subcategory={editingSubcategory}
      />

      <DeleteSubcategoryModal
        isOpen={isDeleteOpen}
        handleClose={() => (deleteLoading ? null : setIsDeleteOpen(false))}
        onConfirm={handleConfirmDelete}
        isLoading={deleteLoading}
      />
    </div>
  );
}