import UserRouteGuard from "@/guards/user-route-guard";

export default function OrdersPage() {
  return (
    <UserRouteGuard>
      <div>...</div>
    </UserRouteGuard>
  );
}