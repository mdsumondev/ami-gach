import Link from "next/link";
import { listPendingTrees } from "@/lib/data";
import { Card, Badge, EmptyState } from "@/components/ui";
import VerifyButtons from "@/components/admin/VerifyButtons";
export const dynamic = "force-dynamic";
export default async function AdminTreesPage() {
  const trees = await listPendingTrees();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Tree verification</h1>
      <p className="text-muted">Review submitted trees, check photos and location, then approve, reject with a reason, or request more evidence. Every decision is recorded in verification history.</p>
      {trees.length === 0 ? <EmptyState title="No pending trees" text="All submissions have been reviewed." /> : (
        <div className="space-y-4">
          {trees.map((t: Record<string, unknown>) => (
            <Card key={String(t.id || t._id)}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="font-bold"><Link href={`/trees/${String(t.id || t._id)}`} className="hover:text-forest hover:underline">{String(t.name)}</Link></h2>
                  <p className="text-sm text-muted">{(t.species as { name?: string })?.name || ""} · {String(t.district)}, {String(t.division)} · by {(t.planter as { name?: string })?.name || "—"}</p>
                  <p className="mt-1 text-sm">{String(t.description || "")}</p>
                </div>
                <Badge>Pending</Badge>
              </div>
              <VerifyButtons treeId={String(t.id || t._id)} treeName={String(t.name)} />
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
