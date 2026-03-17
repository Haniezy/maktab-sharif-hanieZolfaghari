"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Boxes,
  Store,
} from "lucide-react";

const menuItems = [
  {
    title: "داشبورد",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "محصولات",
    href: "/products",
    icon: Package,
  },
  {
    title: "سفارشات",
    href: "/orders",
    icon: ShoppingCart,
  },
  {
    title: "قیمت و موجودی",
    href: "/stock",
    icon: Boxes,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-[270px] min-h-screen bg-white border-l border-border flex-col">
      <div className="px-5 py-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#59C087]/15 text-[#59C087]">
            <Store className="h-5 w-5" />
          </div>

          <div>
            <h2 className="text-base font-bold text-slate-800">پنل مدیریت</h2>
            <p className="text-sm text-slate-500">فروشگاه</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-5">
        <p className="mb-3 px-2 text-xs font-medium text-slate-400">
          منوی اصلی
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-sidebar-primary text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
