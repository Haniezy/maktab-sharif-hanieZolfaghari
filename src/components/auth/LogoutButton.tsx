"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth";

type LogoutButtonProps = {
  redirectTo?: string;
  className?: string;
};

export default function LogoutButton({
  redirectTo = "/user-login",
  className = "",
}: LogoutButtonProps) {
  const router = useRouter();
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const handleLogout = () => {
    clearAuth();
    router.replace(redirectTo);
  };

  return (
    <button type="button" onClick={handleLogout} className={className}>
      خروج
    </button>
  );
}