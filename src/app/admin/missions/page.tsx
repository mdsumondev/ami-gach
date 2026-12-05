import { listMissions } from "@/lib/data";
import { Card, Badge } from "@/components/ui";
import MissionCreateForm from "@/components/admin/MissionCreateForm";
export const dynamic = "force-dynamic";
export default async function AdminMissionsPage() {
  const missions = await listMissions();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Missions</h1>
      <p className="text-muted">Create missions with POST /api/admin/missions (admin-only). Seeded missions are listed below.</p>
      <MissionCreateForm />
      <div className="grid gap-4 md:grid-cols-2">{missions.map((m: Record<string, unknown>) => (<Card key={String(m.id || m._id)}><div className="flex justify-between gap-2"><h2 className="font-bold">{String(m.title)}</h2><Badge>{String(m.status)}</Badge></div><p className="mt-1 text-sm text-muted">{String(m.description)}</p><p className="mt-2 text-xs text-muted">Reward: {String(m.xpReward)} XP</p></Card>))}</div>
    </div>
  );
}
