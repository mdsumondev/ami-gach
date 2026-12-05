import Link from "next/link";
import { listForests, getLeaderboard, listStories } from "@/lib/data";
import { Card, Badge } from "@/components/ui";
import { Users, MapPin } from "lucide-react";
export const dynamic = "force-dynamic";
export const metadata = { title: "Community — Ami Gach" };
export default async function CommunityPage() {
  const forests = await listForests();
  const leaders = await getLeaderboard(5);
  const stories = await listStories();
  return (
    <div className="space-y-8 py-8">
      <h1 className="text-3xl font-extrabold text-forest">Community</h1>
      <section>
        <div className="flex items-end justify-between"><h2 className="text-2xl font-bold text-forest">Community forests</h2><Link href="/dashboard" className="text-sm font-semibold text-forest hover:underline">Create one from your dashboard →</Link></div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {forests.map((f: Record<string, unknown>) => (
            <Card key={String(f.id || f._id)}>
              <h3 className="font-bold">{String(f.name)}</h3>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin className="h-4 w-4" />{String(f.district)}, {String(f.division)}</p>
              <p className="mt-2 text-sm text-muted">{String(f.description || "")}</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-forest-mint"><div className="h-full bg-forest-fresh" style={{ width: `${Math.min(100, Math.round((Number(f.plantedTrees || 0) / Number(f.goalTrees || 1)) * 100))}%` }} /></div>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted"><Users className="h-3.5 w-3.5" />{String(f.members || 0)} members · {String(f.plantedTrees || 0)} / {String(f.goalTrees || 0)} trees</p>
            </Card>
          ))}
        </div>
      </section>
      <section className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-forest">Top planters</h2>
          <Card><ol className="space-y-2">{leaders.map((u: Record<string, unknown>, i: number) => (<li key={String(u.id)} className="flex items-center justify-between text-sm"><span><strong>#{i + 1}</strong> {String(u.name)}</span><Badge>{String(u.xp)} XP · {String(u.verifiedTrees)} verified</Badge></li>))}</ol></Card>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-forest">Recent stories</h2>
          <div className="mt-4 space-y-3">{stories.slice(0, 3).map((s: Record<string, unknown>) => (<Card key={String(s.id || s._id)}><h3 className="font-bold">{String(s.title)}</h3><p className="mt-1 line-clamp-2 text-sm text-muted">{String(s.content)}</p></Card>))}</div>
        </div>
      </section>
    </div>
  );
}
