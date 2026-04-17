"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { checkoutSchema } from "@/lib/validation/checkout";
import { useCartStore } from "@/store/cart";
import { useAuthStore } from "@/store/auth";
import { getCartUserKey } from "@/lib/cart";

import FormField from "@/components/UI/FormField";
import UserRouteGuard from "@/guards/user-route-guard";

type CheckoutField =
  | "firstName"
  | "lastName"
  | "address"
  | "phoneNumber"
  | "deliveryDate";

type FieldErrors = Partial<Record<CheckoutField, string>>;

export default function CheckoutPage() {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  const itemsByUserId = useCartStore((state) => state.itemsByUserId);
  const totalPriceFn = useCartStore((state) => state.totalPrice);

  const cartUserKey = getCartUserKey(user);
  const items = hasHydrated ? itemsByUserId[cartUserKey] ?? [] : [];
  const totalPrice = hasHydrated ? totalPriceFn(cartUserKey) : 0;

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    phoneNumber: "",
    deliveryDate: "",
  });

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!hasHydrated || !user) return;

    setForm((prev) => ({
      ...prev,
      firstName: user.firstname ?? "",
      lastName: user.lastname ?? "",
      address: user.address ?? "",
      phoneNumber: user.phoneNumber ?? "",
    }));
  }, [hasHydrated, user]);

  const handleChange = (key: CheckoutField, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError(null);

    if (items.length === 0) {
      toast.error("سبد خرید شما خالی است");
      router.replace("/cart");
      return;
    }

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

    sessionStorage.setItem(
      "checkout-data",
      JSON.stringify({
        customer: parsed.data,
        items,
        totalPrice,
      })
    );

    toast.success("اطلاعات سفارش ثبت شد");
    router.push("/payment");
  };

  if (!hasHydrated) {
    return (
      <UserRouteGuard>
        <section className="section-shell">
          <div className="app-card p-12 text-center text-muted-foreground">
            در حال بارگذاری...
          </div>
        </section>
      </UserRouteGuard>
    );
  }

  return (
    <UserRouteGuard>
      <section className="section-shell">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="app-card p-6 md:p-8 lg:col-span-2">
            <h1 className="mb-8 text-right text-2xl font-bold">
              نهایی کردن خرید
            </h1>

            {items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border p-8 text-center">
                <p className="text-muted-foreground">
                  سبد خرید شما خالی است.
                </p>

                <button
                  type="button"
                  onClick={() => router.push("/cart")}
                  className="app-button-primary mt-4 px-6 py-3"
                >
                  بازگشت به سبد خرید
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid gap-6 md:grid-cols-2"
              >
                <FormField label="نام" error={fieldErrors.firstName}>
                  <input
                    value={form.firstName}
                    onChange={(e) =>
                      handleChange("firstName", e.target.value)
                    }
                    className={`app-input ${
                      fieldErrors.firstName ? "border-red-500" : ""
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
                      fieldErrors.lastName ? "border-red-500" : ""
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
                      fieldErrors.address ? "border-red-500" : ""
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
                      fieldErrors.phoneNumber ? "border-red-500" : ""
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
                      fieldErrors.deliveryDate ? "border-red-500" : ""
                    }`}
                  />
                </FormField>

                {formError && (
                  <div className="text-sm text-red-500 md:col-span-2">
                    {formError}
                  </div>
                )}

                <div className="md:col-span-2">
                  <button className="app-button-primary w-full py-3">
                    ادامه و پرداخت
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="app-card h-fit p-6">
            <h2 className="mb-6 text-lg font-bold">خلاصه سفارش</h2>

            <div className="mb-4 space-y-3 text-sm">
              {items.length > 0 ? (
                items.map((item) => (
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
                ))
              ) : (
                <p className="text-muted-foreground">سبد خرید خالی است</p>
              )}
            </div>

            <div className="flex justify-between border-t pt-4 font-bold">
              <span>جمع کل</span>
              <span>{totalPrice.toLocaleString("fa-IR")} تومان</span>
            </div>
          </div>
        </div>
      </section>
    </UserRouteGuard>
  );
}