import { getLeaderboard } from "@/lib/data";
import { Card, Badge } from "@/components/ui";
import { Trophy } from "lucide-react";
export const dynamic = "force-dynamic";
export const metadata = { title: "Leaderboard — Ami Gach" };
export default async function LeaderboardPage() {
  const leaders = await getLeaderboard(20);
  return (
    <div className="space-y-6 py-8">
      <h1 className="flex items-center gap-2 text-3xl font-extrabold text-forest"><Trophy className="h-8 w-8" /> Leaderboard</h1>
      <p className="max-w-2xl text-muted">Ranked by XP and verified planted trees. Unverified planting claims never count toward ranking.</p>
      <Card>
        <ol className="divide-y divide-forest/10">
          {leaders.map((u: Record<string, unknown>, i: number) => (
            <li key={String(u.id)} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <span className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-mint font-bold text-forest">{i + 1}</span><span><strong>{String(u.name)}</strong><span className="block text-xs text-muted">{String(u.level)}</span></span></span>
              <span className="flex gap-2"><Badge>{String(u.verifiedTrees)} verified trees</Badge><Badge>{String(u.xp)} XP</Badge></span>
            </li>
          ))}
        </ol>
        {leaders.length === 0 && <p className="text-sm text-muted">No planters yet — be the first.</p>}
      </Card>
    </div>
  );
}
