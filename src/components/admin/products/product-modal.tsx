"use client";

import type React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  X,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link as LinkIcon,
  Smile,
} from "lucide-react";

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

import type {
  Product,
  ProductFormState,
  ProductFormErrors,
  ProductRelation,
  ProductModalProps,
  CategoryOption,
  SubcategoryOption,
} from "@/types/admin";

import {
  productAPI,
  categoryAPI,
  subcategoryAPI,
} from "@/service/admin";

import {
  getRequiredErrors,
  validateProductForm,
} from "@/lib/validation/product.validation";
import { API_BASE_URL } from "@/service/api";

const INITIAL_FORM_STATE: ProductFormState = {
  name: "",
  image: "",
  categoryId: "",
  subcategoryId: "",
  description: "",
  price: "",
  brand: "",
  quantity: "",
};

const commonEmojis = [
  "😀",
  "😃",
  "😄",
  "😁",
  "😆",
  "😅",
  "😂",
  "🤣",
  "😊",
  "😇",
  "🙂",
  "🙃",
  "😉",
  "😌",
  "😍",
  "🥰",
  "😘",
  "😗",
  "😙",
  "😚",
  "😋",
  "😛",
  "😝",
  "😜",
  "🤪",
  "🤨",
  "🧐",
  "🤓",
  "😎",
  "🤩",
  "🥳",
  "😏",
  "😒",
  "😞",
  "😔",
  "😟",
  "😕",
  "🙁",
  "☹️",
  "😣",
  "👍",
  "👎",
  "👌",
  "✌️",
  "🤞",
  "🤟",
  "🤘",
  "🤙",
  "👈",
  "👉",
  "👆",
  "👇",
  "☝️",
  "👋",
  "🤚",
  "🖐",
  "✋",
  "🖖",
  "👏",
];

const toId = (value: ProductRelation): string => {
  if (value == null) return "";
  if (typeof value === "object") {
    return String(value._id ?? value.id ?? "");
  }
  return String(value);
};

const getProductId = (product?: Product | null) =>
  String(product?._id ?? product?.id ?? "");

const buildThumbSrc = (value?: string) => {
  if (!value) return "/placeholder.svg";
  if (value.startsWith("blob:")) return value;
  if (value.startsWith("http://") || value.startsWith("https://")) return value;
  if (value.startsWith("/")) return `${API_BASE_URL}${value}`;
  return `${API_BASE_URL}/images/products/thumbnails/${value}`;
};

const getInitialFormFromProduct = (
  product?: Product | null
): ProductFormState => {
  if (!product) return INITIAL_FORM_STATE;

  return {
    name: product.name ?? "",
    image: product.thumbnail ?? product.image ?? "",
    categoryId: toId(product.category ?? product.categoryId),
    subcategoryId: toId(product.subcategory ?? product.subcategoryId),
    description: product.description ?? "",
    price: product.price != null ? String(product.price) : "",
    brand: product.brand ?? "",
    quantity: product.quantity != null ? String(product.quantity) : "",
  };
};

export default function ProductModal({
  isOpen,
  onClose,
  onSave,
  product,
}: ProductModalProps) {
  const [formData, setFormData] =
    useState<ProductFormState>(INITIAL_FORM_STATE);
  const [formErrors, setFormErrors] = useState<ProductFormErrors>({});
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [subcategories, setSubcategories] = useState<SubcategoryOption[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const descriptionRef = useRef<HTMLTextAreaElement | null>(null);

  const isEditMode = useMemo(() => Boolean(getProductId(product)), [product]);

  useEffect(() => {
    if (!isOpen) return;

    const loadCategories = async () => {
      try {
        const response = await categoryAPI.getAll();

        const list =
          response?.data?.categories ??
          response?.data?.items ??
          response?.data ??
          response?.categories ??
          response?.items ??
          [];

        setCategories(Array.isArray(list) ? list : []);
      } catch (err) {
        console.error("Failed to load categories:", err);
        setError("خطا در بارگذاری دسته‌بندی‌ها");
      }
    };

    loadCategories();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const nextForm = getInitialFormFromProduct(product);
    const nextPreview = product?.thumbnail ?? product?.image ?? "";

    setFormData(nextForm);
    setPreviewUrl(nextPreview);
    setSelectedFile(null);
    setError("");
    setFormErrors({});
    setShowEmojiPicker(false);
  }, [product, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const loadSubcategories = async () => {
      if (!formData.categoryId) {
        setSubcategories([]);
        return;
      }

      try {
        const res = await subcategoryAPI.getAll({
          category: formData.categoryId,
          page: 1,
          limit: 200,
        });

        const list =
          res?.data?.subcategories ??
          res?.data?.items ??
          res?.data ??
          res?.subcategories ??
          res?.items ??
          [];

        const safeList = Array.isArray(list) ? list : [];
        setSubcategories(safeList);

        setFormData((prev) => {
          const exists = safeList.some(
            (sub) => String(sub._id ?? sub.id ?? "") === prev.subcategoryId
          );

          return exists || !prev.subcategoryId
            ? prev
            : { ...prev, subcategoryId: "" };
        });
      } catch (err) {
        console.error("Failed to load subcategories:", err);
        setSubcategories([]);
      }
    };

    loadSubcategories();
  }, [formData.categoryId, isOpen]);

  useEffect(() => {
    return () => {
      if (previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const updateField = (field: keyof ProductFormState, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setFormErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };

  const insertTextAtCursor = (textarea: HTMLTextAreaElement, text: string) => {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const value = textarea.value;
    const newValue = value.substring(0, start) + text + value.substring(end);

    setFormData((prev) => ({ ...prev, description: newValue }));

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + text.length, start + text.length);
    }, 0);
  };

  const formatText = (format: string) => {
    const textarea = descriptionRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);

    let formattedText = "";

    switch (format) {
      case "bold":
        formattedText = `**${selectedText || "متن پررنگ"}**`;
        break;
      case "italic":
        formattedText = `*${selectedText || "متن کج"}*`;
        break;
      case "underline":
        formattedText = `__${selectedText || "متن زیرخط‌دار"}__`;
        break;
      case "list":
        formattedText = `\n• ${selectedText || "آیتم لیست"}`;
        break;
      case "orderedList":
        formattedText = `\n1. ${selectedText || "آیتم شماره‌دار"}`;
        break;
      case "link": {
        const url = window.prompt("لینک را وارد کنید:");
        if (url) {
          formattedText = `[${selectedText || "متن لینک"}](${url})`;
        }
        break;
      }
      default:
        break;
    }

    if (formattedText) {
      insertTextAtCursor(textarea, formattedText);
    }
  };

  const insertEmoji = (emoji: string) => {
    const textarea = descriptionRef.current;
    if (textarea) {
      insertTextAtCursor(textarea, emoji);
    }
    setShowEmojiPicker(false);
  };

  const handleInputChange =
    (field: keyof ProductFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      updateField(field, e.target.value);
    };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setFormErrors((prev) => ({ ...prev, image: undefined }));

    const url = URL.createObjectURL(file);

    setPreviewUrl((prev) => {
      if (prev && prev.startsWith("blob:")) {
        URL.revokeObjectURL(prev);
      }
      return url;
    });
  };

  const handleCategoryChange = (categoryId: string) => {
    setFormData((prev) => ({
      ...prev,
      categoryId,
      subcategoryId: "",
    }));

    setSubcategories([]);
    setFormErrors((prev) => ({
      ...prev,
      categoryId: undefined,
      subcategoryId: undefined,
    }));
  };

  const handleSubcategoryChange = (subcategoryId: string) => {
    setFormData((prev) => ({
      ...prev,
      subcategoryId,
    }));

    setFormErrors((prev) => ({
      ...prev,
      subcategoryId: undefined,
    }));
  };

  const handleClose = () => {
    if (isLoading) return;
    onClose();
  };

  const handleSave = async () => {
    const requiredErrors = getRequiredErrors(formData);
    const validationErrors = validateProductForm(formData);

    const mergedErrors: ProductFormErrors = {
      ...requiredErrors,
      ...validationErrors,
    };

    if (!isEditMode && !selectedFile) {
      mergedErrors.image = "لطفاً تصویر محصول را انتخاب کنید";
    }

    setFormErrors(mergedErrors);

    if (Object.keys(mergedErrors).length > 0) {
      setError("لطفاً خطاهای فرم را برطرف کنید");
      return;
    }

    const productId = getProductId(product);

    setIsLoading(true);
    setError("");

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name.trim());
      formDataToSend.append("category", formData.categoryId);
      formDataToSend.append("subcategory", formData.subcategoryId);
      formDataToSend.append("description", formData.description.trim());
      formDataToSend.append("price", String(formData.price).trim());
      formDataToSend.append("quantity", String(formData.quantity).trim());
      formDataToSend.append("brand", formData.brand.trim());

      if (selectedFile) {
        formDataToSend.append("thumbnail", selectedFile);
      }

      if (isEditMode && productId) {
        await productAPI.update(productId, formDataToSend);
        await onSave("edit");
      } else {
        await productAPI.create(formDataToSend);
        await onSave("create");
      }

      onClose();
    } catch (err) {
      console.error("Failed to save product:", err);
      setError("خطا در ذخیره محصول. لطفاً دوباره تلاش کنید.");
    } finally {
      setIsLoading(false);
    }
  };

  const thumbSrc = buildThumbSrc(previewUrl);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-slate-900/35 backdrop-blur-[2px]"
        onClick={isLoading ? undefined : handleClose}
      />

      <div className="relative mx-4 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-border bg-white px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {isEditMode ? "ویرایش کالا" : "افزودن کالا"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              اطلاعات محصول را کامل و دقیق وارد کن
            </p>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            disabled={isLoading}
            className="h-10 w-10 rounded-full p-0 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="space-y-6 p-6">
          {error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="space-y-3">
            <Label className="text-sm font-semibold text-slate-700">
              تصویر کالا
            </Label>

            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <Button
                type="button"
                variant="outline"
                className="rounded-xl border-dashed border-border bg-slate-50 px-6 py-3 hover:bg-slate-100"
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading}
              >
                انتخاب تصویر
              </Button>

              <input
                ref={fileInputRef}
                id="file-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                disabled={isLoading}
              />

              <div className="flex-1 rounded-xl border border-border bg-slate-50 px-4 py-3 text-sm text-slate-500">
                {selectedFile
                  ? selectedFile.name
                  : formData.image || "فایلی انتخاب نشده"}
              </div>
            </div>

            {formErrors.image && (
              <p className="text-sm text-red-600">{formErrors.image}</p>
            )}

            {previewUrl && (
              <div className="mt-4">
                <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-2xl border border-border bg-slate-50">
                  <Image
                    src={thumbSrc}
                    alt="پیش‌نمایش"
                    width={120}
                    height={120}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = "none";
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML =
                          '<div class="flex h-full w-full items-center justify-center bg-slate-100 text-sm font-medium text-slate-500">تصویر</div>';
                      }
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-semibold text-slate-700">
              نام کالا
            </Label>
            <Input
              value={formData.name}
              onChange={handleInputChange("name")}
              className="h-12 rounded-xl border-border text-sm focus-visible:ring-2 focus-visible:ring-ring/40"
              placeholder="نام محصول را وارد کنید"
              disabled={isLoading}
            />
            {formErrors.name && (
              <p className="text-sm text-red-600">{formErrors.name}</p>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <Label className="text-sm font-semibold text-slate-700">
                قیمت
              </Label>
              <Input
                type="number"
                value={formData.price}
                onChange={handleInputChange("price")}
                className="h-12 rounded-xl border-border text-sm focus-visible:ring-2 focus-visible:ring-ring/40"
                placeholder="مثلاً 120000"
                disabled={isLoading}
              />
              {formErrors.price && (
                <p className="text-sm text-red-600">{formErrors.price}</p>
              )}
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold text-slate-700">
                موجودی
              </Label>
              <Input
                type="number"
                value={formData.quantity}
                onChange={handleInputChange("quantity")}
                className="h-12 rounded-xl border-border text-sm focus-visible:ring-2 focus-visible:ring-ring/40"
                placeholder="مثلاً 50"
                disabled={isLoading}
              />
              {formErrors.quantity && (
                <p className="text-sm text-red-600">{formErrors.quantity}</p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-semibold text-slate-700">
              برند
            </Label>
            <Input
              value={formData.brand}
              onChange={handleInputChange("brand")}
              className="h-12 rounded-xl border-border text-sm focus-visible:ring-2 focus-visible:ring-ring/40"
              placeholder="مثلاً Samsung / Nike / ..."
              disabled={isLoading}
            />
            {formErrors.brand && (
              <p className="text-sm text-red-600">{formErrors.brand}</p>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <Label className="text-sm font-semibold text-slate-700">
                دسته‌بندی
              </Label>
              <Select
                value={formData.categoryId}
                onValueChange={handleCategoryChange}
                disabled={isLoading}
              >
                <SelectTrigger className="h-12 rounded-xl border-border text-sm">
                  <SelectValue placeholder="دسته‌بندی را انتخاب کنید" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => {
                    const categoryId = String(category.id ?? category._id ?? "");
                    return (
                      <SelectItem key={categoryId} value={categoryId}>
                        {category.name}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
              {formErrors.categoryId && (
                <p className="text-sm text-red-600">{formErrors.categoryId}</p>
              )}
            </div>

            {formData.categoryId && (
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-slate-700">
                  زیردسته
                </Label>
                <Select
                  value={formData.subcategoryId}
                  onValueChange={handleSubcategoryChange}
                  disabled={isLoading}
                >
                  <SelectTrigger className="h-12 rounded-xl border-border text-sm">
                    <SelectValue placeholder="زیردسته را انتخاب کنید" />
                  </SelectTrigger>
                  <SelectContent>
                    {subcategories.map((sub) => {
                      const subId = String(sub._id ?? sub.id ?? "");
                      return (
                        <SelectItem key={subId} value={subId}>
                          {sub.name}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
                {formErrors.subcategoryId && (
                  <p className="text-sm text-red-600">
                    {formErrors.subcategoryId}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-semibold text-slate-700">
              توضیحات
            </Label>

            <div className="overflow-hidden rounded-2xl border border-border">
              <div className="flex items-center gap-1 border-b border-border bg-slate-50 p-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => formatText("bold")}
                  className="h-8 w-8 p-0 hover:bg-slate-200"
                  title="پررنگ"
                  disabled={isLoading}
                >
                  <Bold className="h-4 w-4" />
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => formatText("italic")}
                  className="h-8 w-8 p-0 hover:bg-slate-200"
                  title="کج"
                  disabled={isLoading}
                >
                  <Italic className="h-4 w-4" />
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => formatText("underline")}
                  className="h-8 w-8 p-0 hover:bg-slate-200"
                  title="زیرخط‌دار"
                  disabled={isLoading}
                >
                  <Underline className="h-4 w-4" />
                </Button>

                <div className="mx-1 h-6 w-px bg-border" />

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => formatText("list")}
                  className="h-8 w-8 p-0 hover:bg-slate-200"
                  title="لیست"
                  disabled={isLoading}
                >
                  <List className="h-4 w-4" />
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => formatText("orderedList")}
                  className="h-8 w-8 p-0 hover:bg-slate-200"
                  title="لیست شماره‌دار"
                  disabled={isLoading}
                >
                  <ListOrdered className="h-4 w-4" />
                </Button>

                <div className="mx-1 h-6 w-px bg-border" />

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => formatText("link")}
                  className="h-8 w-8 p-0 hover:bg-slate-200"
                  title="لینک"
                  disabled={isLoading}
                >
                  <LinkIcon className="h-4 w-4" />
                </Button>

                <div className="relative">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowEmojiPicker((prev) => !prev)}
                    className="h-8 w-8 p-0 hover:bg-slate-200"
                    title="ایموجی"
                    disabled={isLoading}
                  >
                    <Smile className="h-4 w-4" />
                  </Button>

                  {showEmojiPicker && (
                    <div className="absolute left-0 top-10 z-10 w-64 rounded-xl border border-border bg-white p-2 shadow-lg">
                      <div className="grid max-h-32 grid-cols-10 gap-1 overflow-y-auto">
                        {commonEmojis.map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => insertEmoji(emoji)}
                            className="flex h-7 w-7 items-center justify-center rounded text-lg hover:bg-slate-100"
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <textarea
                ref={descriptionRef}
                id="description-textarea"
                value={formData.description}
                onChange={handleInputChange("description")}
                className="min-h-[140px] w-full resize-none bg-white p-4 text-right text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-ring/30"
                placeholder="توضیحات محصول را وارد کنید..."
                dir="rtl"
                disabled={isLoading}
              />
            </div>

            {formErrors.description && (
              <p className="text-sm text-red-600">{formErrors.description}</p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isLoading}
              className="rounded-xl px-6 py-2.5"
            >
              انصراف
            </Button>

            <Button
              onClick={handleSave}
              disabled={isLoading}
              className="rounded-xl !bg-[#59C087] px-8 py-2.5 font-medium !text-white hover:!bg-[#4eac79]"
            >
              {isLoading ? "در حال ذخیره..." : "ذخیره محصول"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}