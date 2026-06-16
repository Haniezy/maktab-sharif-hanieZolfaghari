"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/UI/Button";
import { Input } from "@/components/UI/Input";
import { Label } from "@/components/UI/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/UI/select";
import { subcategoryAPI } from "@/service/admin";

type CategoryOption = {
  id: string;
  name: string;
};

interface SubcategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  categories: CategoryOption[];
  subcategory?: {
    id: string;
    name: string;
    categoryId: string;
  } | null;
}

export default function SubcategoryModal({
  isOpen,
  onClose,
  onSave,
  categories,
  subcategory,
}: SubcategoryModalProps) {
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (subcategory) {
      setName(subcategory.name ?? "");
      setCategoryId(subcategory.categoryId ?? "");
    } else {
      setName("");
      setCategoryId("");
    }
    setError("");
  }, [subcategory, isOpen]);

  const handleSave = async () => {
    if (!name.trim()) {
      setError("لطفاً نام زیردسته را وارد کنید");
      return;
    }

    if (!categoryId) {
      setError("لطفاً دسته‌بندی والد را انتخاب کنید");
      return;
    }

    try {
      setIsLoading(true);
      setError("");

      const payload = {
        name: name.trim(),
        category: categoryId,
      };

      if (subcategory?.id) {
        await subcategoryAPI.update(subcategory.id, payload);
        toast.success("زیردسته با موفقیت ویرایش شد");
      } else {
        await subcategoryAPI.create(payload);
        toast.success("زیردسته با موفقیت اضافه شد");
      }

      onSave();
      onClose();
    } catch (err: any) {
      console.error("Failed to save subcategory:", err);

      if (err?.response?.status === 409) {
        setError("این زیردسته قبلاً ثبت شده است");
        toast.error("این زیردسته قبلاً ثبت شده است");
      } else {
        setError("خطا در ذخیره زیردسته");
        toast.error("خطا در ذخیره زیردسته");
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-xl mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-red-800 to-red-700">
          <h2 className="text-2xl font-bold text-white">
            {subcategory ? "ویرایش زیردسته" : "افزودن زیردسته"}
          </h2>

          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-2"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="space-y-3">
            <Label className="text-lg font-semibold text-gray-800">
              دسته‌بندی والد:
            </Label>
            <Select value={categoryId} onValueChange={setCategoryId}>
              <SelectTrigger className="w-full p-4 text-lg border-2 border-gray-300 rounded-lg">
                <SelectValue placeholder="دسته‌بندی را انتخاب کنید" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-lg font-semibold text-gray-800">
              نام زیردسته:
            </Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-4 text-lg border-2 border-gray-300 rounded-lg focus:border-red-500 focus:ring-2 focus:ring-red-200"
              placeholder="مثلاً لوازم آرایشی"
            />
          </div>

          <div className="flex justify-center pt-4">
            <Button
              onClick={handleSave}
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-12 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              {isLoading ? "در حال ذخیره..." : "ذخیره"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
