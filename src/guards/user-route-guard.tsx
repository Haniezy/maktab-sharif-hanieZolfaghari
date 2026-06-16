"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuthStore } from "@/store/auth";

type UserRouteGuardProps = {
  children: React.ReactNode;
};

export default function UserRouteGuard({
  children,
}: UserRouteGuardProps) {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  useEffect(() => {
    if (!hasHydrated) return;

    if (!isAuthenticated || !user) {
      router.replace("/user-login");
    }
  }, [hasHydrated, isAuthenticated, user, router]);

  if (!hasHydrated) return null;

  if (!isAuthenticated || !user) {
    return null;
  }

  return <>{children}</>;
}