
import UserRouteGuard from "@/guards/user-route-guard";
import ProfileView from "@/components/site/profile/page";

export default function ProfilePage() {
  return (
    <UserRouteGuard>
      <ProfileView />
    </UserRouteGuard>
  );
}