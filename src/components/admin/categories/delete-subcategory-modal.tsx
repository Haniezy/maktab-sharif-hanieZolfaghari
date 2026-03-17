"use client";

import { Button } from "@/components/UI/Button";
import { DeleteSubcategoryModalProps } from "@/types/admin";

export default function DeleteSubcategoryModal({
  isOpen,
  handleClose,
  onConfirm,
  isLoading = false,
}: DeleteSubcategoryModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
          حذف زیردسته
        </h2>

        <p className="text-gray-600 text-center mb-6 leading-7">
          آیا از حذف این زیردسته مطمئن هستید؟
        </p>

        <div className="flex items-center justify-center gap-3">
          <Button variant="outline" onClick={handleClose} disabled={isLoading}>
            انصراف
          </Button>

          <Button
            onClick={onConfirm}
            disabled={isLoading}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            {isLoading ? "در حال حذف..." : "حذف"}
          </Button>
        </div>
      </div>
    </div>
  );
}
