import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
const NAV = [
  { href: "/admin", label: "Overview" }, { href: "/admin/users", label: "Users" },
  { href: "/admin/trees", label: "Tree Verification" }, { href: "/admin/adoptions", label: "Adoptions" },
  { href: "/admin/forests", label: "Forests" }, { href: "/admin/missions", label: "Missions" },
  { href: "/admin/stories", label: "Stories" }, { href: "/admin/reports", label: "Reports" },
  { href: "/admin/settings", label: "Settings" },
];
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/dashboard");
  return (
    <div className="grid gap-6 py-8 lg:grid-cols-[220px_1fr]">
      <aside className="h-fit rounded-3xl border border-forest/10 bg-forest-deep p-4 text-white lg:sticky lg:top-20">
        <p className="px-2 text-sm font-bold">Admin Panel</p>
        <p className="px-2 text-xs text-white/60">{user.name}</p>
        <nav className="mt-4 flex flex-row flex-wrap gap-1 lg:flex-col" aria-label="Admin">
          {NAV.map((n) => (<Link key={n.href} href={n.href} className="rounded-xl px-3 py-2 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white">{n.label}</Link>))}
        </nav>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
