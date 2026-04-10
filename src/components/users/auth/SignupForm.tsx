"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { register } from "@/lib/auth";
import { registerSchema } from "@/lib/validation/auth";
import AuthShell from "./AuthShell";

type RegisterField =
  | "firstname"
  | "lastname"
  | "username"
  | "password"
  | "phoneNumber"
  | "address";

type FieldErrors = Partial<Record<RegisterField, string>>;

export default function SignupForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    username: "",
    password: "",
    phoneNumber: "",
    address: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (key: RegisterField, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const parsed = registerSchema.safeParse(form);

    if (!parsed.success) {
      const errors: FieldErrors = {};
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0] as RegisterField;
        errors[key] = issue.message;
      });
      setFieldErrors(errors);
      return;
    }

    try {
      setLoading(true);

      await register({
        firstname: form.firstname.trim(),
        lastname: form.lastname.trim(),
        username: form.username.trim(),
        password: form.password,
        phoneNumber: form.phoneNumber.trim(),
        address: form.address.trim(),
      });

      toast.success("ثبت نام با موفقیت انجام شد، حالا وارد حساب خود شوید");
      router.replace("/user-login");
    } catch (err: any) {
      const msg = err?.response?.data?.message || "ثبت نام ناموفق بود.";
      setFormError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      badge="ایجاد حساب کاربری"
      title="ثبت نام در کاستومی"
      subtitle="حساب خود را بسازید و تجربه خریدتان را سریع‌تر و شخصی‌تر کنید"
      footerText="قبلاً ثبت نام کرده‌اید؟"
      footerLinkText="ورود به حساب"
      footerHref="/user-login"
      sideTitle="شروع یک تجربه خرید شیک"
      sideDescription="با ساخت حساب کاربری، سفارش‌ها را راحت‌تر مدیریت کن و سریع‌تر به خرید برگرد."
      sideButtonText="ورود به حساب"
      sideButtonHref="/user-login"
    >
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <label className="block text-sm font-medium text-muted-foreground">
              نام
            </label>
            <input
              type="text"
              value={form.firstname}
              onChange={(e) => handleChange("firstname", e.target.value)}
              className={`app-input ${
                fieldErrors.firstname ? "border-red-500" : ""
              }`}
              placeholder="نام"
            />
            {fieldErrors.firstname && (
              <p className="text-xs text-red-500">{fieldErrors.firstname}</p>
            )}
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-muted-foreground">
              نام خانوادگی
            </label>
            <input
              type="text"
              value={form.lastname}
              onChange={(e) => handleChange("lastname", e.target.value)}
              className={`app-input ${
                fieldErrors.lastname ? "border-red-500" : ""
              }`}
              placeholder="نام خانوادگی"
            />
            {fieldErrors.lastname && (
              <p className="text-xs text-red-500">{fieldErrors.lastname}</p>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-muted-foreground">
            نام کاربری
          </label>
          <input
            type="text"
            value={form.username}
            onChange={(e) => handleChange("username", e.target.value)}
            className={`app-input ${
              fieldErrors.username ? "border-red-500" : ""
            }`}
            placeholder="نام کاربری"
          />
          {fieldErrors.username && (
            <p className="text-xs text-red-500">{fieldErrors.username}</p>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-muted-foreground">
              کلمه عبور
            </label>

            <button
              type="button"
              onClick={() => setShowPass((s) => !s)}
              className="text-xs text-primary"
            >
              {showPass ? "مخفی" : "نمایش"}
            </button>
          </div>

          <input
            type={showPass ? "text" : "password"}
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
            className={`app-input ${
              fieldErrors.password ? "border-red-500" : ""
            }`}
            placeholder="کلمه عبور"
          />

          {fieldErrors.password && (
            <p className="text-xs text-red-500">{fieldErrors.password}</p>
          )}
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-muted-foreground">
            شماره تماس
          </label>
          <input
            type="text"
            value={form.phoneNumber}
            onChange={(e) => handleChange("phoneNumber", e.target.value)}
            className={`app-input ${
              fieldErrors.phoneNumber ? "border-red-500" : ""
            }`}
            placeholder="09xxxxxxxxx"
          />
          {fieldErrors.phoneNumber && (
            <p className="text-xs text-red-500">{fieldErrors.phoneNumber}</p>
          )}
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-muted-foreground">
            آدرس
          </label>
          <textarea
            value={form.address}
            onChange={(e) => handleChange("address", e.target.value)}
            className={`app-input min-h-[110px] ${
              fieldErrors.address ? "border-red-500" : ""
            }`}
            placeholder="آدرس خود را وارد کنید"
          />
          {fieldErrors.address && (
            <p className="text-xs text-red-500">{fieldErrors.address}</p>
          )}
        </div>

        {formError && <p className="text-sm text-red-500">{formError}</p>}

        <button
          type="submit"
          disabled={loading}
          className="app-button-primary w-full py-3 disabled:opacity-60"
        >
          {loading ? "در حال ثبت نام..." : "ثبت نام"}
        </button>
      </form>
    </AuthShell>
  );
}