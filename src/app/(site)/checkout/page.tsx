"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";

import { checkoutSchema } from "@/lib/validation/checkout";

type CheckoutField =
  | "firstName"
  | "lastName"
  | "address"
  | "phoneNumber"
  | "deliveryDate";

type FieldErrors = Partial<Record<CheckoutField, string>>;

export default function CheckoutPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    phoneNumber: "",
    deliveryDate: "",
  });

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const handleChange = (key: CheckoutField, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const parsed = checkoutSchema.safeParse(form);

    if (!parsed.success) {
      const errors: FieldErrors = {};

      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0] as CheckoutField;
        errors[key] = issue.message;
      });

      setFieldErrors(errors);
      setFormError("لطفاً فرم را درست تکمیل کنید");
      return;
    }

    console.log("CHECKOUT FORM:", form);
    toast.success("اطلاعات سفارش ثبت شد");
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
        <h1 className="mb-8 text-right text-2xl font-bold">نهایی کردن خرید</h1>

        <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="firstName" className="block text-right text-sm font-medium">
              نام
            </label>
            <input
              id="firstName"
              type="text"
              value={form.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              className={`w-full rounded-xl border px-4 py-3 outline-none ${
                fieldErrors.firstName
                  ? "border-red-500"
                  : "border-gray-300 focus:border-black"
              }`}
            />
            {fieldErrors.firstName && (
              <p className="text-right text-xs text-red-600">{fieldErrors.firstName}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="lastName" className="block text-right text-sm font-medium">
              نام خانوادگی
            </label>
            <input
              id="lastName"
              type="text"
              value={form.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              className={`w-full rounded-xl border px-4 py-3 outline-none ${
                fieldErrors.lastName
                  ? "border-red-500"
                  : "border-gray-300 focus:border-black"
              }`}
            />
            {fieldErrors.lastName && (
              <p className="text-right text-xs text-red-600">{fieldErrors.lastName}</p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <label htmlFor="address" className="block text-right text-sm font-medium">
              آدرس
            </label>
            <textarea
              id="address"
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              className={`min-h-[120px] w-full rounded-xl border px-4 py-3 outline-none ${
                fieldErrors.address
                  ? "border-red-500"
                  : "border-gray-300 focus:border-black"
              }`}
            />
            {fieldErrors.address && (
              <p className="text-right text-xs text-red-600">{fieldErrors.address}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="phoneNumber" className="block text-right text-sm font-medium">
              تلفن همراه
            </label>
            <input
              id="phoneNumber"
              type="text"
              value={form.phoneNumber}
              onChange={(e) => handleChange("phoneNumber", e.target.value)}
              className={`w-full rounded-xl border px-4 py-3 outline-none ${
                fieldErrors.phoneNumber
                  ? "border-red-500"
                  : "border-gray-300 focus:border-black"
              }`}
              placeholder="09xxxxxxxxx"
            />
            {fieldErrors.phoneNumber && (
              <p className="text-right text-xs text-red-600">{fieldErrors.phoneNumber}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="deliveryDate" className="block text-right text-sm font-medium">
              تاریخ تحویل
            </label>
            <input
              id="deliveryDate"
              type="date"
              value={form.deliveryDate}
              onChange={(e) => handleChange("deliveryDate", e.target.value)}
              className={`w-full rounded-xl border px-4 py-3 outline-none ${
                fieldErrors.deliveryDate
                  ? "border-red-500"
                  : "border-gray-300 focus:border-black"
              }`}
            />
            {fieldErrors.deliveryDate && (
              <p className="text-right text-xs text-red-600">
                {fieldErrors.deliveryDate}
              </p>
            )}
          </div>

          {formError && (
            <div className="md:col-span-2">
              <p className="text-right text-sm text-red-600">{formError}</p>
            </div>
          )}

          <div className="md:col-span-2 flex justify-center pt-4">
            <button
              type="submit"
              className="rounded-xl bg-green-600 px-10 py-3 font-medium text-white transition hover:bg-green-700"
            >
              پرداخت
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}