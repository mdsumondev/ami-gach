import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { getUserAchievements } from "@/lib/data";
import { isDbConfigured } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { Card, Badge } from "@/components/ui";
import { Award } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AchievementsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const { earned, all } = await getUserAchievements(user.id);
  const earnedBySlug = new Map(
    (earned as Array<{ achievement: { slug: string }; earnedAt?: string | Date }>).map((e) => [e.achievement?.slug, e.earnedAt])
  );
  const demoMode = !isDbConfigured();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Achievements</h1>
        {demoMode && <Badge>DEMO data</Badge>}
      </div>
      <p className="text-muted">You have earned {earned.length} of {all.length} badges. Badges are unlocked server-side when you meet the requirement — they cannot be claimed by hand.</p>
      {demoMode && <p className="text-xs text-muted">Showing DEMO data — sample badges, not real verified impact.</p>}
      {all.length === 0 ? <p className="text-sm text-muted">No badges defined yet.</p> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {all.map((a: Record<string, unknown>) => {
            const earnedAt = earnedBySlug.get(String(a.slug));
            const got = earnedAt !== undefined;
            return (
              <Card key={String(a.slug)} className={got ? "border-forest/40 bg-forest-mint/50" : "opacity-70"}>
                <Award className="h-6 w-6 text-forest" />
                <h2 className="mt-2 font-bold">{String(a.name)}</h2>
                <p className="text-sm text-muted">{String(a.description)}</p>
                <p className="mt-2 text-xs text-muted">Requires: {String(a.requirement)} · +{String(a.xpReward)} XP</p>
                {got ? <Badge className="mt-3 bg-forest text-white">Earned{earnedAt ? ` · ${formatDate(String(earnedAt))}` : ""}</Badge> : <Badge className="mt-3">Locked</Badge>}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
