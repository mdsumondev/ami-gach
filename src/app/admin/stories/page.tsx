import { listStories } from "@/lib/data";
import { Card, Badge } from "@/components/ui";
import StoryModerateButtons from "@/components/admin/StoryModerateButtons";
export const dynamic = "force-dynamic";
export default async function AdminStoriesPage() {
  const stories = await listStories();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Stories</h1>
      <p className="text-muted">Approved public stories. Approve or reject a story via PATCH /api/admin/stories/:id/moderate (moderators and admins). Note: stories still awaiting moderation do not appear here yet — the story list only returns approved stories, so a moderation queue still needs a backend list for pending stories.</p>
      <div className="space-y-3">{stories.map((s: Record<string, unknown>) => (<Card key={String(s.id || s._id)}><div className="flex flex-wrap items-start justify-between gap-2"><h2 className="font-bold">{String(s.title)}</h2><Badge>{String(s.moderationStatus || "approved")}</Badge></div><p className="mt-1 line-clamp-2 text-sm text-muted">{String(s.content)}</p><StoryModerateButtons storyId={String(s.id || s._id)} title={String(s.title)} status={String(s.moderationStatus || "approved")} /></Card>))}</div>
    </div>
  );
}
