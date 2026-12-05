import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { getGarden } from "@/lib/data";
import { isDbConfigured } from "@/lib/db";
import { GROWTH_STAGES } from "@/lib/gamification";
import { formatDate } from "@/lib/utils";
import GardenTree from "@/components/GardenTree";
import { Card, Badge, EmptyState } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function GardenPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const garden = await getGarden(user.id);
  const demoMode = !isDbConfigured();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">My Garden</h1>
        {demoMode && <Badge>DEMO data</Badge>}
      </div>
      <p className="text-muted">Your virtual trees grow as your real trees are cared for. Stage is calculated from verified care activity and tree age — never from page visits.</p>
      {demoMode && <p className="text-xs text-muted">Showing DEMO data — sample trees, not real verified impact.</p>}
      <Card>
        <h2 className="font-bold text-forest">Growth stages</h2>
        <ol className="mt-2 flex flex-wrap gap-2">
          {GROWTH_STAGES.map((s, i) => (
            <li key={s}><Badge>{i + 1}. {s}</Badge></li>
          ))}
        </ol>
        <p className="mt-2 text-sm text-muted">Each verified care update and each month of age moves a tree forward. Watering, fertilising and health updates all count — log them from My Trees.</p>
      </Card>
      {garden.trees.length === 0 ? <EmptyState title="Your garden is empty" text="Plant your first tree and it will appear here as a seed." /> : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {garden.trees.map((t: Record<string, unknown>) => (
            <Card key={String(t.id)} className="text-center">
              <GardenTree stage={String(t.stage)} name={String(t.name)} />
              <p className="mt-2 text-xs text-muted">{(t.species as { name?: string })?.name || ""}</p>
              <p className="text-xs text-muted">Planted {t.plantedAt ? formatDate(String(t.plantedAt)) : "—"} · Health: {String(t.health || "Healthy")}</p>
              <p className="text-xs text-muted">{String(t.xpContributed)} XP contributed</p>
              <Link href={`/trees/${String(t.id)}`} className="mt-2 inline-block text-xs font-semibold text-forest underline">View real tree</Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
