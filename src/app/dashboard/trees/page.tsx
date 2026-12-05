import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { listTrees, listMyAdoptions } from "@/lib/data";
import { isDbConfigured } from "@/lib/db";
import TreeCard from "@/components/TreeCard";
import TreeUpdateForm from "@/components/TreeUpdateForm";
import { EmptyState, Card, Badge } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function MyTreesPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const mine = await listTrees({ planterId: user.id, limit: 50 });
  const adoptions = await listMyAdoptions(user.id);
  const demoMode = !isDbConfigured();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">My Trees</h1>
        <div className="flex items-center gap-2">
          {demoMode && <Badge>DEMO data</Badge>}
          <Link href="/dashboard/trees/new" className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white">+ Add a tree</Link>
        </div>
      </div>
      {demoMode && <p className="text-xs text-muted">Showing DEMO data — sample trees, not real verified impact.</p>}
      {mine.items.length === 0 ? <EmptyState title="No trees yet" text="Add your first tree — it will be pending verification until an admin approves it." /> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(mine.items as Array<Record<string, unknown>>).map((t) => {
            const id = String(t.id || t._id);
            return (
              <div key={id} className="rounded-3xl border border-forest/10 bg-white p-3 shadow-sm">
                <TreeCard tree={t as never} />
                <TreeUpdateForm treeId={id} treeName={String(t.name)} />
              </div>
            );
          })}
        </div>
      )}
      <div>
        <h2 className="mb-3 text-xl font-bold text-forest">Adopted trees</h2>
        {adoptions.length === 0 ? <p className="text-sm text-muted">No adoption requests yet. Browse trees available for adoption on the Adopt page.</p> : (
          <div className="space-y-2">{adoptions.map((a: Record<string, unknown>) => (
            <Card key={String(a.id || a._id)}>
              <p className="text-sm"><strong>{(a.tree as { name?: string })?.name || "Tree"}</strong> — status: <strong>{String(a.status)}</strong>{a.reviewNote ? ` · ${String(a.reviewNote)}` : ""}</p>
              <p className="mt-1 text-xs text-muted">Adoption is a care commitment, not legal ownership of the land or the tree.</p>
            </Card>
          ))}</div>
        )}
      </div>
    </div>
  );
}
