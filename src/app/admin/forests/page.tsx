import { listForests } from "@/lib/data";
import { Card } from "@/components/ui";
export const dynamic = "force-dynamic";
export default async function AdminForestsPage() {
  const forests = await listForests();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Community forests</h1>
      <div className="grid gap-4 md:grid-cols-2">{forests.map((f: Record<string, unknown>) => (<Card key={String(f.id || f._id)}><h2 className="font-bold">{String(f.name)}</h2><p className="text-sm text-muted">{String(f.district)}, {String(f.division)} · {String(f.members || 0)} members · {String(f.plantedTrees || 0)}/{String(f.goalTrees || 0)} trees</p></Card>))}</div>
    </div>
  );
}
