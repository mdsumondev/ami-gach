import { listAllUsers } from "@/lib/data";
import { Card, Badge } from "@/components/ui";
import UserAdminActions from "@/components/admin/UserAdminActions";
export const dynamic = "force-dynamic";
export default async function AdminUsersPage() {
  const users = await listAllUsers();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Users</h1>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-forest/10 text-muted"><th className="py-2 pr-2">Name</th><th className="py-2 pr-2">Email</th><th className="py-2 pr-2">Role</th><th className="py-2 pr-2">XP</th><th className="py-2 pr-2">Status</th><th className="py-2">Actions</th></tr></thead>
            <tbody>
              {users.map((u: Record<string, unknown>) => (
                <tr key={String(u.id || u._id)} className="border-b border-forest/5"><td className="py-2 pr-2 font-semibold">{String(u.name)}</td><td className="py-2 pr-2">{String(u.email)}</td><td className="py-2 pr-2"><Badge>{String(u.role)}</Badge></td><td className="py-2 pr-2">{String(u.xp ?? 0)}</td><td className="py-2 pr-2">{u.suspended ? <Badge>Suspended</Badge> : "Active"}</td><td className="py-2"><UserAdminActions userId={String(u.id || u._id)} name={String(u.name)} role={String(u.role)} suspended={Boolean(u.suspended)} /></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">Change a role or suspend an account with PATCH /api/admin/users/:id (admin-only). Suspended users cannot log in and are excluded from the leaderboard. You cannot change your own role or suspend yourself. Demo users are marked in the seed data.</p>
      </Card>
    </div>
  );
}
