import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { levelForXp } from "@/lib/gamification";
import LogoutButton from "@/components/LogoutButton";

const NAV = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/garden", label: "My Garden" },
  { href: "/dashboard/trees", label: "My Trees" },
  { href: "/dashboard/trees/new", label: "Add a Tree" },
  { href: "/dashboard/missions", label: "Missions" },
  { href: "/dashboard/achievements", label: "Achievements" },
  { href: "/dashboard/profile", label: "Profile & Settings" },
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const level = levelForXp(user.xp);
  return (
    <div className="grid gap-6 py-8 lg:grid-cols-[240px_1fr]">
      <aside className="h-fit rounded-3xl border border-forest/10 bg-white p-4 shadow-sm lg:sticky lg:top-20">
        <p className="px-2 text-sm font-bold text-forest">{user.name}</p>
        <p className="px-2 text-xs text-muted">{user.email}</p>
        <p className="px-2 pt-1 text-xs text-muted">
          Level {level.level} · {level.name} · {user.xp} XP · {user.streak}-day streak
        </p>
        <nav className="mt-4 flex flex-row flex-wrap gap-1 lg:flex-col" aria-label="Dashboard">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-xl px-3 py-2 text-sm font-medium text-ink/80 hover:bg-forest-mint hover:text-forest">{n.label}</Link>
          ))}
        </nav>
        <div className="mt-4 px-2"><LogoutButton /></div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
