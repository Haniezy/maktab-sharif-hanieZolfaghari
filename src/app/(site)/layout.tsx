"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/UI/Header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const hideHeaderRoutes = ["/user-login", "/user-signup"];

  const shouldHideHeader = hideHeaderRoutes.includes(pathname);

  return (
    <>
      {!shouldHideHeader && <Header />}
      <main>{children}</main>
    </>
  );
}