"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { login } from "@/lib/auth";
import { loginSchema } from "@/lib/validation/auth";
import { useAuthStore } from "@/store/auth";

import AuthShell from "./AuthShell";

type FieldErrors = Partial<Record<"username" | "password", string>>;

export default function LoginForm() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = loginSchema.safeParse({ username, password });

    if (!parsed.success) {
      const fe: FieldErrors = {};
      parsed.error.issues.forEach((i) => {
        const k = i.path[0] as "username" | "password";
        fe[k] = i.message;
      });
      setFieldErrors(fe);
      return;
    }

    try {
      setLoading(true);

      const res = await login(username.trim(), password);

      const token = res?.token?.accessToken;
      const user = res?.data?.user;

      if (!token || !user) {
        throw new Error("اطلاعات ورود ناقص است.");
      }

      if (user.role !== "USER") {
        clearAuth();
        throw new Error("برای ورود مدیر از صفحه ورود مدیریت استفاده کنید.");
      }

      setAuth({ user, token });

      toast.success("ورود موفقیت‌آمیز بود");
      router.replace("/");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "ورود ناموفق بود.";
      setFormError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      badge="ورود به حساب کاربری"
      title="به کاستومی خوش آمدید"
      subtitle="برای ادامه، وارد حساب خود شوید"
      footerText="حساب ندارید؟"
      footerLinkText="ثبت نام"
      footerHref="/user-signup"
      sideTitle="خرید راحت و سریع"
      sideDescription="با ورود به حساب، مدیریت سفارش‌ها و تجربه خرید شما ساده‌تر می‌شود."
      sideButtonText="ورود مدیر"
      sideButtonHref="/admin-login"
    >
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-3">
          <label className="block text-sm font-medium text-muted-foreground">
            نام کاربری
          </label>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`app-input ${
              fieldErrors.password ? "border-red-500" : ""
            }`}
            placeholder="کلمه عبور"
          />

          {fieldErrors.password && (
            <p className="text-xs text-red-500">{fieldErrors.password}</p>
          )}
        </div>

        {formError && <p className="text-sm text-red-500">{formError}</p>}

        <button
          type="submit"
          disabled={loading}
          className="app-button-primary w-full py-3"
        >
          {loading ? "در حال ورود..." : "ورود"}
        </button>

        <div className="text-center text-sm text-muted-foreground">
          <span>ورود مدیر؟ </span>
          <button
            type="button"
            onClick={() => router.push("/admin-login")}
            className="font-medium text-primary hover:underline"
          >
            ورود به پنل مدیریت
          </button>
        </div>
      </form>
    </AuthShell>
  );
}