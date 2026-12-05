import Link from "next/link";
import { Sprout, TreePine, Trophy, Users, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { getStats, listTrees, listForests, listStories, listMissions } from "@/lib/data";
import TreeCard from "@/components/TreeCard";
import TreeMap from "@/components/TreeMap";
import { Card, Badge, Button } from "@/components/ui";
import { DEMO_TESTIMONIALS } from "@/lib/demo";

export const dynamic = "force-dynamic";

export default async function Home() {
  const stats = await getStats();
  const featured = await listTrees({ verification: "verified", limit: 4 });
  const forests = await listForests();
  const stories = await listStories();
  const missions = await listMissions();
  const mapTrees = (featured.items as Array<Record<string, unknown>>).map((t) => ({
    id: String(t.id || t._id), name: String(t.name), latitude: t.latitude as number | undefined, longitude: t.longitude as number | undefined,
    district: String(t.district), division: String(t.division), speciesName: (t.species as { name?: string } | null)?.name,
  }));
  return (
    <div className="space-y-16 py-8">
      {/* Hero */}
      <section className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <Badge><Sprout className="mr-1 h-3 w-3" />For Bangladesh · Community grown</Badge>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-forest sm:text-5xl">একটি গাছ,<br />একটি নতুন পৃথিবী</h1>
          <p className="mt-4 max-w-lg text-lg text-muted">Plant a tree, grow a world. Ami Gach turns tree plantation into a habit you love — plant real trees, grow a digital garden, earn achievements, and build community forests together.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white hover:bg-forest-deep">গাছ লাগানো শুরু করুন <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/trees" className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-white px-6 py-3 text-sm font-semibold text-forest hover:bg-forest-mint">আমাদের গাছগুলো দেখুন</Link>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-4xl bg-forest p-8 text-white">
          <TreePine className="h-24 w-24 text-forest-fresh" />
          <p className="mt-4 text-2xl font-bold">Every tree has a story.</p>
          <p className="mt-2 text-white/80">Give your tree a digital identity, watch it grow stage by stage, and share its journey with the community.</p>
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-white/10 p-3"><p className="text-xl font-bold">{stats.totalTrees}</p><p className="text-xs text-white/70">Trees planted</p></div>
            <div className="rounded-2xl bg-white/10 p-3"><p className="text-xl font-bold">{stats.verifiedTrees}</p><p className="text-xs text-white/70">Verified</p></div>
            <div className="rounded-2xl bg-white/10 p-3"><p className="text-xl font-bold">{stats.communityForests}</p><p className="text-xs text-white/70">Forests</p></div>
          </div>
        </div>
      </section>

      {/* Live impact */}
      <section>
        <h2 className="text-2xl font-bold text-forest">Live impact</h2>
        <p className="text-sm text-muted">Live from the database — only verified trees count toward public impact.</p>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Trees planted", value: stats.totalTrees },
            { label: "Verified trees", value: stats.verifiedTrees },
            { label: "Active planters", value: stats.activePlanters },
            { label: "Community forests", value: stats.communityForests },
          ].map((s) => (
            <Card key={s.label}><p className="text-3xl font-extrabold text-forest">{s.value}</p><p className="mt-1 text-sm text-muted">{s.label}</p></Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section>
        <h2 className="text-2xl font-bold text-forest">How it works</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {["Join the community", "Plant or adopt a tree", "Track its growth", "Earn achievements", "Grow a greener Bangladesh"].map((step, i) => (
            <Card key={step} className="text-center">
              <p className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-forest-mint font-bold text-forest">{i + 1}</p>
              <p className="mt-3 text-sm font-semibold">{step}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured trees */}
      <section>
        <div className="flex items-end justify-between"><h2 className="text-2xl font-bold text-forest">Featured trees</h2><Link href="/trees" className="text-sm font-semibold text-forest hover:underline">View all →</Link></div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(featured.items as Array<Record<string, unknown>>).map((t) => <TreeCard key={String(t.id || t._id)} tree={t as never} />)}
        </div>
      </section>

      {/* Gamification preview */}
      <section className="rounded-4xl bg-forest-mint p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-forest">Grow, earn, level up</h2>
        <p className="mt-1 text-muted">Verified care earns XP. Climb from Seed Starter to Earth Protector and unlock badges along the way.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <Card><Trophy className="h-6 w-6 text-forest" /><p className="mt-2 font-bold">XP &amp; levels</p><p className="text-sm text-muted">First verified tree: 100 XP. Verified care update: 10 XP. Survival milestone: 50 XP.</p></Card>
          <Card><Sprout className="h-6 w-6 text-forest" /><p className="mt-2 font-bold">Virtual garden</p><p className="text-sm text-muted">Your digital trees grow from Seed to Mature Tree as your real trees thrive.</p></Card>
          <Card><Users className="h-6 w-6 text-forest" /><p className="mt-2 font-bold">Community forests</p><p className="text-sm text-muted">Plant together, reach collective goals, and share the progress.</p></Card>
        </div>
      </section>

      {/* Community forests */}
      <section>
        <h2 className="text-2xl font-bold text-forest">Community forests</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {forests.slice(0, 3).map((f: Record<string, unknown>) => (
            <Card key={String(f.id || f._id)}>
              <h3 className="font-bold">{String(f.name)}</h3>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin className="h-4 w-4" />{String(f.district)}, {String(f.division)}</p>
              <p className="mt-2 text-sm text-muted">{String(f.description || "")}</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-forest-mint"><div className="h-full bg-forest-fresh" style={{ width: `${Math.min(100, Math.round((Number(f.plantedTrees || 0) / Number(f.goalTrees || 1)) * 100))}%` }} /></div>
              <p className="mt-1 text-xs text-muted">{String(f.plantedTrees || 0)} of {String(f.goalTrees || 0)} trees · {String(f.members || 0)} members</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Stories + challenges */}
      <section className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-forest">Featured tree stories</h2>
          <div className="mt-4 space-y-3">
            {stories.slice(0, 3).map((s: Record<string, unknown>) => (
              <Card key={String(s.id || s._id)}><h3 className="font-bold">{String(s.title)}</h3><p className="mt-1 line-clamp-2 text-sm text-muted">{String(s.content)}</p><p className="mt-2 text-xs text-muted">by {(s.author as { name?: string })?.name || "Community"}</p></Card>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-forest">Active challenges</h2>
          <div className="mt-4 space-y-3">
            {missions.filter((m: { status: string }) => m.status === "active").slice(0, 3).map((m: Record<string, unknown>) => (
              <Card key={String(m.id || m._id)}><div className="flex items-start justify-between gap-3"><div><h3 className="font-bold">{String(m.title)}</h3><p className="mt-1 text-sm text-muted">{String(m.description)}</p></div><Badge>{String(m.xpReward)} XP</Badge></div></Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map preview */}
      <section>
        <h2 className="text-2xl font-bold text-forest">Where trees are growing</h2>
        <p className="text-sm text-muted">Verified plantation locations across Bangladesh. Only trees with real coordinates are shown — never random points.</p>
        <div className="mt-4"><TreeMap trees={mapTrees} /></div>
      </section>

      {/* Testimonials */}
      <section>
        <h2 className="text-2xl font-bold text-forest">What planters say</h2>
        <p className="text-xs text-muted">Demo testimonials — real community stories will appear here as planters share them.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {DEMO_TESTIMONIALS.map((t) => (
            <Card key={t.name}><p className="text-sm text-ink">“{t.text}”</p><p className="mt-3 flex items-center gap-2 text-sm font-semibold text-forest"><CheckCircle2 className="h-4 w-4" />{t.name} <span className="font-normal text-muted">· {t.role}</span></p></Card>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="rounded-4xl bg-forest p-8 text-center text-white">
        <h2 className="text-2xl font-bold sm:text-3xl">Your first tree is waiting.</h2>
        <p className="mx-auto mt-2 max-w-md text-white/80">Join Ami Gach today and plant a tree that your grandchildren will sit under.</p>
        <Link href="/register" className="mt-5 inline-block"><Button className="bg-white text-forest hover:bg-forest-mint">Create your free account</Button></Link>
      </section>
    </div>
  );
}
