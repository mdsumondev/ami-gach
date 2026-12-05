import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { listMissions, listMyMissions } from "@/lib/data";
import { isDbConfigured } from "@/lib/db";
import MissionJoinButton from "@/components/MissionJoinButton";
import { Card, Badge } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function MissionsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const missions = await listMissions();
  const mine = await listMyMissions(user.id);
  const joined = new Map<string, Record<string, unknown>>();
  for (const j of mine as Array<Record<string, unknown>>) {
    const mid = String(j.missionId || (j.mission as { id?: string; _id?: string } | undefined)?.id || (j.mission as { _id?: string } | undefined)?._id || "");
    if (mid) joined.set(mid, j);
  }
  const demoMode = !isDbConfigured();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Missions</h1>
        {demoMode && <Badge>DEMO data</Badge>}
      </div>
      <p className="text-muted">Join a mission and complete it — rewards are verified on the server before XP is awarded.</p>
      {demoMode && <p className="text-xs text-muted">Showing DEMO data — sample missions, not real verified impact.</p>}
      {missions.length === 0 ? <p className="text-sm text-muted">No missions yet. Check back soon.</p> : (
        <div className="grid gap-4 md:grid-cols-2">
          {missions.map((m: Record<string, unknown>) => {
            const id = String(m.id || m._id);
            const join = joined.get(id);
            const status = join ? String(join.status || "joined") : null;
            return (
              <Card key={id}>
                <div className="flex items-start justify-between gap-2"><h2 className="font-bold">{String(m.title)}</h2><Badge>{String(m.xpReward)} XP</Badge></div>
                <p className="mt-2 text-sm text-muted">{String(m.description)}</p>
                <p className="mt-2 text-xs text-muted">Requirements: {String(m.requirements || "—")} · Status: {String(m.status)}{m.endDate ? ` · Ends ${String(m.endDate).slice(0, 10)}` : ""}</p>
                {status && <p className="mt-2 text-sm font-semibold text-forest">You have {status === "completed" ? "completed" : "joined"} this mission{typeof join?.progress === "number" ? ` — ${join.progress}% progress` : ""}.</p>}
                <div className="mt-4">
                  {status ? <Badge className="bg-forest text-white">{status === "completed" ? "Completed" : "Joined"}</Badge> : <MissionJoinButton missionId={id} title={String(m.title)} />}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
