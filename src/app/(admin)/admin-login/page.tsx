"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/auth";
import { loginSchema } from "@/lib/validation/auth";
import { useAuthStore } from "@/store/auth";

import toast from "react-hot-toast";

type FieldErrors = Partial<Record<"username" | "password", string>>;

export default function AuthPage() {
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

      // 🔴 مهم‌ترین بخش
      if (user.role !== "ADMIN") {
        clearAuth();
        throw new Error("این صفحه مخصوص ورود مدیر است.");
      }

      setAuth({ user, token });

      toast.success("ورود مدیر با موفقیت انجام شد 🎉");

      router.replace("/dashboard");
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
    <main className="min-h-screen flex items-center justify-center bg-white">
      <div className="container mx-auto px-4 py-10">
        <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-2 items-center" dir="rtl">

          <div className="w-full">
            <div className="text-center lg:text-right space-y-2 mb-8">
              <h1 className="text-2xl md:text-3xl font-bold">
                ورود به پنل مدیریت
              </h1>
            </div>

            <div className="mx-auto lg:mx-0 max-w-md">
              <form className="bg-white p-5 md:p-6 space-y-5" onSubmit={onSubmit}>

                <div className="space-y-2">
                  <label className="block text-sm font-medium">
                    نام کاربری
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className={`w-full rounded-xl border px-4 py-3 outline-none
                    ${fieldErrors.username ? "border-red-500" : "border-neutral-300"}`}
                    placeholder="نام کاربری مدیر"
                  />
                  {fieldErrors.username && (
                    <p className="text-xs text-red-600">{fieldErrors.username}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium">
                    کلمه عبور
                  </label>

                  <div className="relative">
                    <input
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`w-full rounded-xl border px-4 py-3 pr-12 outline-none
                      ${fieldErrors.password ? "border-red-500" : "border-neutral-300"}`}
                      placeholder="کلمه عبور"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPass((s) => !s)}
                      className="absolute inset-y-0 left-3 flex items-center"
                    >
                      {showPass ? "👁" : "•"}
                    </button>
                  </div>

                  {fieldErrors.password && (
                    <p className="text-xs text-red-600">{fieldErrors.password}</p>
                  )}
                </div>

                {formError && (
                  <p className="text-sm text-red-600">{formError}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-rose-700 text-white rounded-xl py-3"
                >
                  {loading ? "در حال ورود…" : "ورود به پنل مدیریت"}
                </button>
              </form>
            </div>
          </div>

          <img
            src="/image/photo.png"
            alt="illustration"
            className="w-full h-auto hidden lg:block"
          />
        </div>
      </div>
    </main>
  );
}