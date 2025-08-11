
"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/auth";
import toast from "react-hot-toast";

export default function AuthPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await login(username, password); 
      toast.success("ورود موفقیت‌آمیز بود 🎉");   
      router.replace("/");
    } catch (err: any) {
      setError(err?.response?.data?.message || "ورود ناموفق بود.");
      console.log(err)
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
              <h1 className="text-2xl md:text-3xl font-bold">به کاستومی خوش آمدید</h1>
              <p className="text-neutral-500">ورود / ثبت نام</p>
            </div>

            <div className="mx-auto lg:mx-0 max-w-md">
              <form className="bg-white p-5 md:p-6 space-y-5" onSubmit={onSubmit}>
             
                <div className="space-y-2">
                  <label htmlFor="username" className="block text-sm font-medium">
                    نام کاربری
                  </label>
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full rounded-xl border border-neutral-300 focus:border-rose-600 focus:ring-rose-600 px-4 py-3 outline-none placeholder:text-xs"
                    placeholder="نام کاربری خود را وارد کنید"
                    autoComplete="username"
                    required
                  />
                </div>

             
                <div className="space-y-2">
                  <label htmlFor="password" className="block text-sm font-medium">
                    کلمه عبور
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-neutral-300 focus:border-rose-600 focus:ring-rose-600 px-4 py-3 outline-none placeholder:text-xs"
                      placeholder="پسوورد خود را وارد کنید"
                      autoComplete="current-password"
                      required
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

                  <div className="text-left">
                    <a href="#" className="text-sm text-emerald-600 hover:underline">
                      فراموشی رمز عبور
                    </a>
                  </div>
                </div>

             
                {error && <p className="text-sm text-red-600">{error}</p>}

           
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
                <a href="#" className="text-rose-700 hover:text-rose-800 hover:underline">
                  ثبت نام در سایت
                </a>
              </div>
            </div>
          </div>

        
          <div className="lg:hidden order-last">
            <img
              src="/illustrations/login-hero.png"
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
