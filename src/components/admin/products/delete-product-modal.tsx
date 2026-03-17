"use client";

import { Button } from "@/components/UI/Button";
import { DeleteProductModalProps } from "@/types/admin";
import { X } from "lucide-react";

export default function DeleteProductModal({
  isOpen,
  title = "حذف محصول",
  description = "آیا از حذف این محصول مطمئنی؟ این عملیات قابل بازگشت نیست.",
  isLoading = false,
  handleClose,
  onConfirm,
}: DeleteProductModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-slate-900/35 backdrop-blur-[2px]"
        onClick={isLoading ? undefined : handleClose}
      />

      <div className="relative mx-4 w-full max-w-md overflow-hidden rounded-3xl border border-border bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="text-lg font-bold text-slate-800">{title}</h2>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            disabled={isLoading}
            className="h-9 w-9 rounded-full p-0 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Body */}
        <div className="space-y-5 p-6">
          <p className="text-sm leading-7 text-slate-600">{description}</p>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={isLoading}
              className="rounded-xl px-5 py-2"
            >
              انصراف
            </Button>

            <Button
              onClick={onConfirm}
              disabled={isLoading}
              className="rounded-xl bg-red-600 px-6 py-2 text-white hover:bg-red-700"
            >
              {isLoading ? "در حال حذف..." : "حذف محصول"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}