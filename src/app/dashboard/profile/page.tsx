import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { getNotifications } from "@/lib/data";
import { levelForXp } from "@/lib/gamification";
import { Card } from "@/components/ui";
import NotificationList from "@/components/NotificationList";
import ProfileEditForm from "@/components/ProfileEditForm";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const notifs = await getNotifications(user.id);
  const level = levelForXp(user.xp);
  const unread = notifs.filter((n: { read: boolean }) => !n.read).length;
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Profile &amp; Settings</h1>
      <Card>
        <p className="text-sm"><strong>Name:</strong> {user.name}</p>
        <p className="text-sm"><strong>Email:</strong> {user.email}</p>
        <p className="text-sm"><strong>Role:</strong> {user.role}</p>
        <p className="text-sm"><strong>XP:</strong> {user.xp} · Level {level.level} — {level.name}</p>
        <p className="text-sm"><strong>Care streak:</strong> {user.streak} day{user.streak === 1 ? "" : "s"}</p>
        <p className="text-sm"><strong>Notifications:</strong> {unread} unread of {notifs.length}</p>
        <p className="mt-3 text-xs text-muted">Your email and role cannot be changed here. Avatar upload uses Cloudinary when configured — paste an avatar image URL in the form below.</p>
      </Card>
      <ProfileEditForm />
      <div>
        <h2 className="mb-3 text-xl font-bold text-forest">Notifications</h2>
        <NotificationList initial={notifs} />
      </div>
    </div>
  );
}
