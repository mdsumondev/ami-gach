"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, User } from "lucide-react";
import Logo from "./Logo";
import type { SessionUser } from "@/lib/auth";

const LINKS = [
  { href: "/trees", label: "Trees" },
  { href: "/adopt", label: "Adopt" },
  { href: "/community", label: "Community" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/stories", label: "Stories" },
  { href: "/challenges", label: "Challenges" },
  { href: "/about", label: "About" },
];

export default function Navbar({ user }: { user: SessionUser | null }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main">
          {LINKS.map((l) => (<Link key={l.href} href={l.href} className="text-sm font-medium text-ink/80 hover:text-forest">{l.label}</Link>))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <>
              <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white hover:bg-forest-deep"><User className="h-4 w-4" />{user.name.split(" ")[0]} · {user.xp} XP</Link>
              {user.role === "admin" && <Link href="/admin" className="rounded-full border border-forest/30 px-4 py-2 text-sm font-semibold text-forest">Admin</Link>}
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-full px-4 py-2 text-sm font-semibold text-forest hover:bg-forest-mint">Log in</Link>
              <Link href="/register" className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white hover:bg-forest-deep">Join free</Link>
            </>
          )}
        </div>
        <button className="rounded-lg p-2 text-forest lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-forest/10 bg-cream px-4 py-3 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (<Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-forest-mint">{l.label}</Link>))}
            {user ? (
              <Link href="/dashboard" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-forest px-4 py-2 text-center text-sm font-semibold text-white">Dashboard · {user.xp} XP</Link>
            ) : (
              <div className="mt-2 flex gap-2">
                <Link href="/login" onClick={() => setOpen(false)} className="flex-1 rounded-full border border-forest/30 px-4 py-2 text-center text-sm font-semibold text-forest">Log in</Link>
                <Link href="/register" onClick={() => setOpen(false)} className="flex-1 rounded-full bg-forest px-4 py-2 text-center text-sm font-semibold text-white">Join free</Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
