import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { getDashboard, getNotifications } from "@/lib/data";
import { isDbConfigured } from "@/lib/db";
import { levelForXp } from "@/lib/gamification";
import { formatDate } from "@/lib/utils";
import { Card, Badge } from "@/components/ui";
import TreeCard from "@/components/TreeCard";

export const dynamic = "force-dynamic";

export default async function DashboardOverview() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const d = await getDashboard(user.id);
  const notifs = await getNotifications(user.id);
  const recentActivity = notifs.slice(0, 3);
  const level = levelForXp(user.xp);
  const demoMode = !isDbConfigured();
  const earnedCount = d.achievements.earned.length;
  const totalBadges = d.achievements.all.length;
  const badgeProgress = totalBadges > 0 ? Math.round((earnedCount / totalBadges) * 100) : 0;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Welcome back, {user.name.split(" ")[0]}</h1>
        <div className="flex items-center gap-2">
          {demoMode && <Badge>DEMO data</Badge>}
          <Link href="/dashboard/trees/new" className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-deep">+ Plant a tree</Link>
        </div>
      </div>
      {demoMode && <p className="text-xs text-muted">Showing DEMO data — sample trees and activity, not real verified impact.</p>}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <Card><p className="text-3xl font-extrabold text-forest">{d.totalTrees}</p><p className="text-sm text-muted">Trees planted</p></Card>
        <Card><p className="text-3xl font-extrabold text-forest">{d.verifiedTrees}</p><p className="text-sm text-muted">Verified trees</p></Card>
        <Card><p className="text-3xl font-extrabold text-forest">{d.adoptedTrees}</p><p className="text-sm text-muted">Adopted trees</p></Card>
        <Card><p className="text-3xl font-extrabold text-forest">{user.streak}</p><p className="text-sm text-muted">Day care streak</p></Card>
        <Card><p className="text-3xl font-extrabold text-forest">{user.xp} XP</p><p className="text-sm text-muted">Level {level.level} · {level.name}</p></Card>
      </div>
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-bold text-forest">Level progress</h2><Badge>{level.xpToNext > 0 ? `${level.xpToNext} XP to ${level.next?.name}` : "Top level reached"}</Badge></div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-forest-mint"><div className="h-full bg-forest-fresh" style={{ width: `${level.progress}%` }} /></div>
        <p className="mt-2 text-sm text-muted">Level {level.level} — {level.name}. {level.progress}% toward the next level.</p>
      </Card>
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-bold text-forest">Achievement progress</h2><Badge>{earnedCount} of {totalBadges} badges</Badge></div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-forest-mint"><div className="h-full bg-forest-fresh" style={{ width: `${badgeProgress}%` }} /></div>
        <p className="mt-2 text-sm text-muted">
          {earnedCount > 0
            ? `Earned: ${(d.achievements.earned as Array<{ achievement: { name: string } }>).map((a) => a.achievement?.name).filter(Boolean).join(", ")}.`
            : "No badges yet — plant your first tree to earn one."}{" "}
          <Link href="/dashboard/achievements" className="font-semibold text-forest underline">See all badges</Link>
        </p>
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 text-xl font-bold text-forest">Recent trees</h2>
          {d.recentTrees.length === 0 ? <p className="text-sm text-muted">No trees yet. Plant your first one!</p> : (
            <div className="grid gap-4 sm:grid-cols-2">{(d.recentTrees as Array<Record<string, unknown>>).map((t) => <TreeCard key={String(t.id || t._id)} tree={t as never} />)}</div>
          )}
        </div>
        <div>
          <h2 className="mb-3 text-xl font-bold text-forest">Upcoming missions</h2>
          <div className="space-y-3">
            {d.missions.length === 0 && <p className="text-sm text-muted">No active missions right now.</p>}
            {d.missions.map((m: Record<string, unknown>) => (
              <Card key={String(m.id || m._id)}><div className="flex items-start justify-between gap-2"><div><h3 className="font-bold">{String(m.title)}</h3><p className="text-sm text-muted">{String(m.description)}</p></div><Badge>{String(m.xpReward)} XP</Badge></div></Card>
            ))}
            {d.unreadNotifications > 0 && <Card><p className="text-sm"><strong className="text-forest">{d.unreadNotifications} unread notification{d.unreadNotifications === 1 ? "" : "s"}</strong> — see them in your profile.</p></Card>}
          </div>
          <h2 className="mb-3 mt-6 text-xl font-bold text-forest">Recent activity</h2>
          {recentActivity.length === 0 ? <p className="text-sm text-muted">No recent activity yet.</p> : (
            <div className="space-y-2">{recentActivity.map((n: Record<string, unknown>) => (
              <Card key={String(n.id || n._id)}><p className="text-sm font-semibold">{String(n.title)}</p><p className="text-sm text-muted">{String(n.message)}</p><p className="mt-1 text-xs text-muted">{n.createdAt ? formatDate(String(n.createdAt)) : ""}</p></Card>
            ))}</div>
          )}
        </div>
      </div>
    </div>
  );
}
