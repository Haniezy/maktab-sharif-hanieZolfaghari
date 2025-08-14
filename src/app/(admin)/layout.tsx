"use client"
import { usePathname } from 'next/navigation';
import Header from "@/components/admin/Header";


export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showHeader = !pathname.includes('/admin-login');
  return (
    <>
     {showHeader && <Header />}
      <main>{children}</main>
    </>
  );
}

  