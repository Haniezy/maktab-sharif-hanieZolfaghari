"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";

import { checkoutSchema } from "@/lib/validation/checkout";
import { useCartStore } from "@/store/cart";
import FormField from "@/components/UI/FormField";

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

  const items = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.totalPrice());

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

    toast.success("سفارش با موفقیت ثبت شد");
  };

  return (
    <section className="section-shell">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* FORM */}
        <div className="app-card p-6 md:p-8 lg:col-span-2">
          <h1 className="mb-8 text-right text-2xl font-bold">
            نهایی کردن خرید
          </h1>

          <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
            <FormField label="نام" error={fieldErrors.firstName}>
              <input
                value={form.firstName}
                onChange={(e) =>
                  handleChange("firstName", e.target.value)
                }
                className={`app-input ${
                  fieldErrors.firstName && "border-red-500"
                }`}
              />
            </FormField>

            <FormField label="نام خانوادگی" error={fieldErrors.lastName}>
              <input
                value={form.lastName}
                onChange={(e) =>
                  handleChange("lastName", e.target.value)
                }
                className={`app-input ${
                  fieldErrors.lastName && "border-red-500"
                }`}
              />
            </FormField>

            <FormField label="آدرس" error={fieldErrors.address}>
              <textarea
                value={form.address}
                onChange={(e) =>
                  handleChange("address", e.target.value)
                }
                className={`app-input min-h-[120px] ${
                  fieldErrors.address && "border-red-500"
                }`}
              />
            </FormField>

            <FormField label="تلفن همراه" error={fieldErrors.phoneNumber}>
              <input
                value={form.phoneNumber}
                onChange={(e) =>
                  handleChange("phoneNumber", e.target.value)
                }
                placeholder="09xxxxxxxxx"
                className={`app-input ${
                  fieldErrors.phoneNumber && "border-red-500"
                }`}
              />
            </FormField>

            <FormField label="تاریخ تحویل" error={fieldErrors.deliveryDate}>
              <input
                type="date"
                value={form.deliveryDate}
                onChange={(e) =>
                  handleChange("deliveryDate", e.target.value)
                }
                className={`app-input ${
                  fieldErrors.deliveryDate && "border-red-500"
                }`}
              />
            </FormField>

            {formError && (
              <div className="md:col-span-2 text-sm text-red-500">
                {formError}
              </div>
            )}

            <div className="md:col-span-2">
              <button className="app-button-primary w-full py-3">
                پرداخت
              </button>
            </div>
          </form>
        </div>

        {/* SUMMARY */}
        <div className="app-card h-fit p-6">
          <h2 className="mb-6 text-lg font-bold">خلاصه سفارش</h2>

          <div className="space-y-3 text-sm mb-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex justify-between text-muted-foreground"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>
                  {(item.price * item.quantity).toLocaleString("fa-IR")}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t pt-4 flex justify-between font-bold">
            <span>جمع کل</span>
            <span>{totalPrice.toLocaleString("fa-IR")} تومان</span>
          </div>
        </div>
      </div>
    </section>
  );
}