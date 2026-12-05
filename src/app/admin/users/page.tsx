import { listAllUsers } from "@/lib/data";
import { Card, Badge } from "@/components/ui";
export const dynamic = "force-dynamic";
export default async function AdminUsersPage() {
  const users = await listAllUsers();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Users</h1>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-forest/10 text-muted"><th className="py-2 pr-2">Name</th><th className="py-2 pr-2">Email</th><th className="py-2 pr-2">Role</th><th className="py-2">XP</th></tr></thead>
            <tbody>
              {users.map((u: Record<string, unknown>) => (
                <tr key={String(u.id || u._id)} className="border-b border-forest/5"><td className="py-2 pr-2 font-semibold">{String(u.name)}</td><td className="py-2 pr-2">{String(u.email)}</td><td className="py-2 pr-2"><Badge>{String(u.role)}</Badge></td><td className="py-2">{String(u.xp ?? 0)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">This table is read-only for now. Role changes and account suspension are not wired yet — the admin users API only supports listing users, so there is no endpoint to change a role or suspend an account from here. Demo users are marked in the seed data.</p>
      </Card>
    </div>
  );
}
