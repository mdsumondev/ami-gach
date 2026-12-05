import { listTrees } from "@/lib/data";
import TreeCard from "@/components/TreeCard";
import { Card, EmptyState } from "@/components/ui";
export const dynamic = "force-dynamic";
export const metadata = { title: "Adopt a Tree — Ami Gach" };
export default async function AdoptPage() {
  const result = await listTrees({ verification: "verified", limit: 12 });
  return (
    <div className="space-y-6 py-8">
      <h1 className="text-3xl font-extrabold text-forest">Adopt a tree</h1>
      <p className="max-w-2xl text-muted">Some trees need a caretaker. Adopt one and commit to watering, checking on it, and sharing its journey. Adoption is care — not legal ownership of the land or the tree.</p>
      <Card>
        <h2 className="font-bold text-forest">How adoption works</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted">
          <li>Choose a verified tree below and click “Adopt this tree”.</li>
          <li>Your request is stored and reviewed by an admin.</li>
          <li>If approved, the tree is linked to your account and appears in your dashboard.</li>
          <li>You can cancel a pending request any time from your dashboard.</li>
        </ol>
      </Card>
      {result.items.length === 0 ? <EmptyState title="No trees available for adoption yet" text="Check back soon — new verified trees are added regularly." /> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {(result.items as Array<Record<string, unknown>>).map((t) => <TreeCard key={String(t.id || t._id)} tree={t as never} />)}
        </div>
      )}
    </div>
  );
}
