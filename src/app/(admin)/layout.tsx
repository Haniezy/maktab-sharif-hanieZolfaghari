"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

import Header from "@/components/admin/layout/Header";
import AdminSidebar from "@/components/admin/layout/AdminSidebar";
import AdminRouteGuard from "@/guards/admin-route-guard";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const isAdminLoginPage = pathname.includes("/admin-login");

  if (isAdminLoginPage) {
    return <main>{children}</main>;
  }

  return (
    <AdminRouteGuard>
      <div className="min-h-screen bg-slate-50">
        <div className="flex min-h-screen">
          <AdminSidebar
            mobileOpen={mobileSidebarOpen}
            onClose={() => setMobileSidebarOpen(false)}
          />

          <div className="flex min-w-0 flex-1 flex-col">
            <Header onOpenSidebar={() => setMobileSidebarOpen(true)} />
            <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
          </div>
        </div>
      </div>
    </AdminRouteGuard>
  );
}