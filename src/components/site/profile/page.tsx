"use client";

import { useAuthStore } from "@/store/auth";

export default function ProfileView() {
  const user = useAuthStore((state) => state.user);

  if (!user) return null;

  return (
    <div className="section-shell py-8">
      <div className="app-card max-w-2xl mx-auto p-6 space-y-6">

        <h2 className="text-xl font-bold">اطلاعات حساب کاربری</h2>

        <div className="grid gap-4">

          <div>
            <p className="text-sm text-muted-foreground">نام</p>
            <p className="font-medium">{user.firstname}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">نام خانوادگی</p>
            <p className="font-medium">{user.lastname}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">نام کاربری</p>
            <p className="font-medium">{user.username}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">شماره تماس</p>
            <p className="font-medium">{user.phoneNumber}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">آدرس</p>
            <p className="font-medium">{user.address}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">نقش</p>
            <p className="font-medium">{user.role}</p>
          </div>

        </div>
      </div>
    </div>
  );
}