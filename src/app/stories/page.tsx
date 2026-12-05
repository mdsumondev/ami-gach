import { listStories } from "@/lib/data";
import { Card, EmptyState } from "@/components/ui";
export const dynamic = "force-dynamic";
export const metadata = { title: "Stories — Ami Gach" };
export default async function StoriesPage() {
  const stories = await listStories();
  return (
    <div className="space-y-6 py-8">
      <h1 className="text-3xl font-extrabold text-forest">Tree stories</h1>
      <p className="text-muted">Stories from the community — published stories are moderated before they appear here.</p>
      {stories.length === 0 ? <EmptyState title="No stories yet" text="Plant a tree and share its story from your dashboard." /> : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((s: Record<string, unknown>) => (
            <Card key={String(s.id || s._id)}><h2 className="font-bold">{String(s.title)}</h2><p className="mt-2 line-clamp-4 text-sm text-muted">{String(s.content)}</p><p className="mt-3 text-xs text-muted">by {(s.author as { name?: string })?.name || "Community"}</p></Card>
          ))}
        </div>
      )}
    </div>
  );
}
