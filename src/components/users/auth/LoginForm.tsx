"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/auth";
import { loginSchema } from "@/lib/validation/auth";
import Link from "next/link";
import toast from "react-hot-toast";

type FieldErrors = Partial<Record<"username" | "password", string>>;

export default function AuthPage() {
  const router = useRouter();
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
      await login(username.trim(), password);
      toast.success("ورود موفقیت‌آمیز بود 🎉");
      router.replace("/");
    } catch (err: any) {
      const msg = err?.response?.data?.message || "ورود ناموفق بود.";
      setFormError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-white">
      <div className="container mx-auto px-4 py-10">
        <div
          className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-2 items-center"
          dir="rtl"
        >
          <div className="w-full">
            <div className="text-center lg:text-right space-y-2 mb-8">
              <h1 className="text-2xl md:text-3xl font-bold">
                به کاستومی خوش آمدید
              </h1>
              <p className="text-neutral-500">ورود / ثبت نام</p>
            </div>

            <div className="mx-auto lg:mx-0 max-w-md">
              <form
                className="bg-white p-5 md:p-6 space-y-5"
                onSubmit={onSubmit}
              >
                <div className="space-y-2">
                  <label
                    htmlFor="username"
                    className="block text-sm font-medium"
                  >
                    نام کاربری
                  </label>
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className={`w-full rounded-xl border px-4 py-3 outline-none placeholder:text-xs
                    ${
                      fieldErrors.username
                        ? "border-red-500"
                        : "border-neutral-300 focus:border-rose-600 focus:ring-rose-600"
                    }`}
                    placeholder="نام کاربری خود را وارد کنید"
                    autoComplete="username"
                  />
                  {fieldErrors.username && (
                    <p className="text-xs text-red-600">
                      {fieldErrors.username}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium"
                  >
                    کلمه عبور
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`w-full rounded-xl border px-4 py-3 pr-12 outline-none placeholder:text-xs
                      ${
                        fieldErrors.password
                          ? "border-red-500"
                          : "border-neutral-300 focus:border-rose-600 focus:ring-rose-600"
                      }`}
                      placeholder="پسوورد خود را وارد کنید"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((s) => !s)}
                      aria-label="toggle password visibility"
                      className="absolute inset-y-0 left-3 flex items-center justify-center"
                    >
                      <div className="w-4 h-4 border-2 border-rose-600 rounded-[4px] flex items-center justify-center text-[9px] font-bold">
                        {showPass ? "A" : "•"}
                      </div>
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <p className="text-xs text-red-600">
                      {fieldErrors.password}
                    </p>
                  )}
                </div>

                {formError && (
                  <p className="text-sm text-red-600">{formError}</p>
                )}

                <p className="text-xs text-neutral-500 leading-5">
                  ورود و عضویت شما به منزله پذیرش قوانین و مقررات می‌باشد.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-rose-700 hover:bg-rose-800 disabled:opacity-60 text-white rounded-xl py-3 font-medium transition"
                >
                  {loading ? "در حال ورود…" : "ورود به سایت"}
                </button>
              </form>

              <div className="text-center mt-6">
                <Link
                  href="/user-signup"
                  className="text-rose-700 hover:text-rose-800 hover:underline"
                >
                  ثبت نام در سایت
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:hidden order-last">
            <img
              src="/image/photo.png"
              alt="illustration"
              className="w-full h-auto mt-8"
            />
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
