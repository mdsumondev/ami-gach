import Link from "next/link";
import Logo from "./Logo";
export default function Footer() {
  return (
    <footer className="mt-16 border-t border-forest/10 bg-forest-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5"><Logo /></div>
          <p className="mt-4 max-w-xs text-sm text-white/70">Plant a tree, grow a world. A gamified tree plantation community for Bangladesh — and beyond.</p>
        </div>
        <div>
          <h3 className="text-sm font-bold tracking-wide">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><Link href="/trees" className="hover:text-white">Explore trees</Link></li>
            <li><Link href="/adopt" className="hover:text-white">Adopt a tree</Link></li>
            <li><Link href="/community" className="hover:text-white">Community forests</Link></li>
            <li><Link href="/leaderboard" className="hover:text-white">Leaderboard</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold tracking-wide">Platform</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><Link href="/challenges" className="hover:text-white">Challenges</Link></li>
            <li><Link href="/stories" className="hover:text-white">Stories</Link></li>
            <li><Link href="/dashboard" className="hover:text-white">Dashboard</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold tracking-wide">About</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><Link href="/about" className="hover:text-white">Our mission</Link></li>
            <li><span>Adoption is care, not land ownership.</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">© 2026 Ami Gach — Plant a Tree, Grow a World.</div>
    </footer>
  );
}
