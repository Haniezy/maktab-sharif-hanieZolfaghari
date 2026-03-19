"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

import { register } from "@/lib/auth";
import { registerSchema } from "@/lib/validation/auth";

type RegisterField =
  | "firstname"
  | "lastname"
  | "username"
  | "password"
  | "phoneNumber"
  | "address";

type FieldErrors = Partial<Record<RegisterField, string>>;

export default function UserSignupPage() {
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

      toast.success("ثبت نام با موفقیت انجام شد، حالا وارد حساب خود شوید 🎉");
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
    <main className="min-h-screen flex items-center justify-center bg-white">
      <div className="container mx-auto px-4 py-10">
        <div
          className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-2 items-center"
          dir="rtl"
        >
          <div className="w-full">
            <div className="text-center lg:text-right space-y-2 mb-8">
              <h1 className="text-2xl md:text-3xl font-bold">ثبت نام در کاستومی</h1>
              <p className="text-neutral-500">ایجاد حساب کاربری</p>
            </div>

            <div className="mx-auto lg:mx-0 max-w-md">
              <form className="bg-white p-5 md:p-6 space-y-4" onSubmit={onSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="firstname" className="block text-sm font-medium">
                      نام
                    </label>
                    <input
                      id="firstname"
                      type="text"
                      value={form.firstname}
                      onChange={(e) => handleChange("firstname", e.target.value)}
                      className={`w-full rounded-xl border px-4 py-3 outline-none ${
                        fieldErrors.firstname
                          ? "border-red-500"
                          : "border-neutral-300 focus:border-rose-600"
                      }`}
                      placeholder="نام"
                    />
                    {fieldErrors.firstname && (
                      <p className="text-xs text-red-600">{fieldErrors.firstname}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="lastname" className="block text-sm font-medium">
                      نام خانوادگی
                    </label>
                    <input
                      id="lastname"
                      type="text"
                      value={form.lastname}
                      onChange={(e) => handleChange("lastname", e.target.value)}
                      className={`w-full rounded-xl border px-4 py-3 outline-none ${
                        fieldErrors.lastname
                          ? "border-red-500"
                          : "border-neutral-300 focus:border-rose-600"
                      }`}
                      placeholder="نام خانوادگی"
                    />
                    {fieldErrors.lastname && (
                      <p className="text-xs text-red-600">{fieldErrors.lastname}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="username" className="block text-sm font-medium">
                    نام کاربری
                  </label>
                  <input
                    id="username"
                    type="text"
                    value={form.username}
                    onChange={(e) => handleChange("username", e.target.value)}
                    className={`w-full rounded-xl border px-4 py-3 outline-none ${
                      fieldErrors.username
                        ? "border-red-500"
                        : "border-neutral-300 focus:border-rose-600"
                    }`}
                    placeholder="نام کاربری"
                  />
                  {fieldErrors.username && (
                    <p className="text-xs text-red-600">{fieldErrors.username}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="block text-sm font-medium">
                    کلمه عبور
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPass ? "text" : "password"}
                      value={form.password}
                      onChange={(e) => handleChange("password", e.target.value)}
                      className={`w-full rounded-xl border px-4 py-3 pr-12 outline-none ${
                        fieldErrors.password
                          ? "border-red-500"
                          : "border-neutral-300 focus:border-rose-600"
                      }`}
                      placeholder="کلمه عبور"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((s) => !s)}
                      className="absolute inset-y-0 left-3 flex items-center justify-center"
                    >
                      <div className="w-4 h-4 border-2 border-rose-600 rounded-[4px] flex items-center justify-center text-[9px] font-bold">
                        {showPass ? "A" : "•"}
                      </div>
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <p className="text-xs text-red-600">{fieldErrors.password}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="phoneNumber" className="block text-sm font-medium">
                    شماره تماس
                  </label>
                  <input
                    id="phoneNumber"
                    type="text"
                    value={form.phoneNumber}
                    onChange={(e) => handleChange("phoneNumber", e.target.value)}
                    className={`w-full rounded-xl border px-4 py-3 outline-none ${
                      fieldErrors.phoneNumber
                        ? "border-red-500"
                        : "border-neutral-300 focus:border-rose-600"
                    }`}
                    placeholder="شماره تماس"
                  />
                  {fieldErrors.phoneNumber && (
                    <p className="text-xs text-red-600">{fieldErrors.phoneNumber}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="address" className="block text-sm font-medium">
                    آدرس
                  </label>
                  <textarea
                    id="address"
                    value={form.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    className={`w-full rounded-xl border px-4 py-3 outline-none min-h-[100px] ${
                      fieldErrors.address
                        ? "border-red-500"
                        : "border-neutral-300 focus:border-rose-600"
                    }`}
                    placeholder="آدرس خود را وارد کنید"
                  />
                  {fieldErrors.address && (
                    <p className="text-xs text-red-600">{fieldErrors.address}</p>
                  )}
                </div>

                {formError && <p className="text-sm text-red-600">{formError}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-rose-700 hover:bg-rose-800 disabled:opacity-60 text-white rounded-xl py-3 font-medium transition"
                >
                  {loading ? "در حال ثبت نام…" : "ثبت نام"}
                </button>
              </form>

              <div className="text-center mt-6">
                <Link
                  href="/user-login"
                  className="text-rose-700 hover:text-rose-800 hover:underline"
                >
                  قبلاً ثبت نام کرده‌اید؟ ورود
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