import { listMissions } from "@/lib/data";
import { Card, Badge } from "@/components/ui";
import { formatDate } from "@/lib/utils";
export const dynamic = "force-dynamic";
export const metadata = { title: "Challenges — Ami Gach" };
export default async function ChallengesPage() {
  const missions = await listMissions();
  return (
    <div className="space-y-6 py-8">
      <h1 className="text-3xl font-extrabold text-forest">Missions &amp; challenges</h1>
      <p className="text-muted">Join a mission from your dashboard. Rewards are verified on the server — you cannot claim XP without completing the requirements.</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {missions.map((m: Record<string, unknown>) => (
          <Card key={String(m.id || m._id)}>
            <div className="flex items-start justify-between gap-2"><h2 className="font-bold">{String(m.title)}</h2><Badge>{String(m.status)}</Badge></div>
            <p className="mt-2 text-sm text-muted">{String(m.description)}</p>
            <p className="mt-3 text-xs text-muted">Requirements: {String(m.requirements || "—")}</p>
            <p className="mt-1 text-xs text-muted">Ends {formatDate(String(m.endDate))} · Reward: <strong className="text-forest">{String(m.xpReward)} XP</strong></p>
          </Card>
        ))}
      </div>
    </div>
  );
}
