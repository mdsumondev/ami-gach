import { listAdoptionsAdmin } from "@/lib/data";
import { Card, Badge, EmptyState } from "@/components/ui";
import AdoptionReviewButtons from "@/components/admin/AdoptionReviewButtons";
export const dynamic = "force-dynamic";
export default async function AdminAdoptionsPage() {
  const list = await listAdoptionsAdmin();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Adoption requests</h1>
      {list.length === 0 ? <EmptyState title="No adoption requests" text="Requests will appear here when users adopt a tree." /> : (
        <div className="space-y-3">
          {list.map((a: Record<string, unknown>) => (
            <Card key={String(a.id || a._id)}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><p className="font-bold">{(a.tree as { name?: string })?.name || "Tree"}</p><p className="text-sm text-muted">Requested by {(a.adopter as { name?: string; email?: string })?.name || ""} ({(a.adopter as { email?: string })?.email || ""})</p>{a.message ? <p className="mt-1 text-sm">“{String(a.message)}”</p> : null}</div>
                <Badge>{String(a.status)}</Badge>
              </div>
              {String(a.status) === "pending" && <div className="mt-3"><AdoptionReviewButtons adoptionId={String(a.id || a._id)} /></div>}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
