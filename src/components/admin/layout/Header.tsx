"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Menu, Search, X } from "lucide-react";
import { useEffect, useState } from "react";

import { useAuthStore } from "@/store/auth";
import LogoutButton from "@/components/auth/LogoutButton";

const pageContent: Record<string, { title: string; description: string }> = {
  "/dashboard": {
    title: "داشبورد",
    description: "نمای کلی از وضعیت فروشگاه و بخش‌های مدیریتی",
  },
  "/products": {
    title: "محصولات",
    description: "مدیریت محصولات، دسته‌بندی‌ها و اطلاعات هر کالا",
  },
  "/orders": {
    title: "سفارشات",
    description: "بررسی و مدیریت سفارش‌های ثبت‌شده کاربران",
  },
  "/stock": {
    title: "قیمت و موجودی",
    description: "مدیریت قیمت‌ها و موجودی کالاهای فروشگاه",
  },
};

type HeaderProps = {
  onOpenSidebar?: () => void;
};

export default function Header({ onOpenSidebar }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const user = useAuthStore((state) => state.user);

  const currentPage = pageContent[pathname] ?? {
    title: "پنل مدیریت",
    description: "مدیریت بخش‌های مختلف فروشگاه",
  };

  const currentQuery = searchParams.get("q") ?? "";
  const [searchValue, setSearchValue] = useState(currentQuery);

  useEffect(() => {
    setSearchValue(currentQuery);
  }, [currentQuery]);

  useEffect(() => {
    if (pathname !== "/products") return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      const trimmed = searchValue.trim();

      if (trimmed) {
        params.set("q", trimmed);
      } else {
        params.delete("q");
      }

      params.delete("page");

      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    }, 400);

    return () => clearTimeout(timer);
  }, [searchValue, pathname, router, searchParams]);

  const clearSearch = () => {
    setSearchValue("");

    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    params.delete("page");

    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  const showSearch = pathname === "/products";

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white/95 backdrop-blur-sm">
      <div className="flex flex-col gap-4 px-4 py-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <button
              type="button"
              onClick={onOpenSidebar}
              className="mt-1 rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="min-w-0">
              <h1 className="text-xl font-bold text-slate-800 md:text-2xl">
                {currentPage.title}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                {currentPage.description}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            {showSearch && (
              <div className="relative w-full md:w-[320px] lg:w-[380px]">
                <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="جستجوی محصول بر اساس نام، برند، توضیحات..."
                  className="h-11 w-full rounded-xl border border-border bg-white pr-10 pl-10 text-sm text-slate-700 outline-none transition focus:border-[#59C087]"
                />

                {searchValue && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" />
                بازگشت به سایت
              </Link>

              {user && (
                <LogoutButton
                  redirectTo="/admin-login"
                  className="inline-flex items-center justify-center self-start rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-100"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}