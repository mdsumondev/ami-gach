import Link from "next/link";
import { listTrees, listSpecies } from "@/lib/data";
import TreeCard from "@/components/TreeCard";
import { Input, Card, EmptyState } from "@/components/ui";
import { DIVISIONS } from "@/lib/demo";
import { GROWTH_STAGES as STAGES } from "@/lib/gamification";

export const dynamic = "force-dynamic";
export const metadata = { title: "Explore Trees — Ami Gach" };

export default async function TreesPage({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const species = await listSpecies();
  const page = Number(searchParams.page || 1);
  const result = await listTrees({
    search: searchParams.search, species: searchParams.species, division: searchParams.division,
    district: searchParams.district, verification: searchParams.verification, stage: searchParams.stage,
    sort: searchParams.sort, page,
  });
  const q = (over: Record<string, string>) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...searchParams, ...over })) if (v) p.set(k, v);
    return `/trees?${p.toString()}`;
  };
  return (
    <div className="space-y-6 py-8">
      <h1 className="text-3xl font-extrabold text-forest">Explore trees</h1>
      <Card>
        <form method="get" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Input name="search" placeholder="Search by name…" defaultValue={searchParams.search || ""} />
          <select name="species" defaultValue={searchParams.species || ""} className="w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm">
            <option value="">All species</option>
            {species.map((s: { name: string }) => <option key={s.name} value={s.name}>{s.name}</option>)}
          </select>
          <select name="division" defaultValue={searchParams.division || ""} className="w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm">
            <option value="">All divisions</option>
            {DIVISIONS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select name="verification" defaultValue={searchParams.verification || ""} className="w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm">
            <option value="">Any status</option><option value="verified">Verified</option><option value="pending">Pending</option><option value="rejected">Rejected</option>
          </select>
          <select name="stage" defaultValue={searchParams.stage || ""} className="w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm">
            <option value="">Any growth stage</option>
            {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select name="sort" defaultValue={searchParams.sort || "newest"} className="w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm">
            <option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="name">Name A–Z</option>
          </select>
          <button type="submit" className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-deep">Search &amp; filter</button>
          <Link href="/trees" className="rounded-full border border-forest/30 px-5 py-2.5 text-center text-sm font-semibold text-forest">Clear</Link>
        </form>
      </Card>
      <p className="text-sm text-muted">{result.total} tree{result.total === 1 ? "" : "s"} found · page {result.page} of {result.pages}</p>
      {result.items.length === 0 ? (
        <EmptyState title="No trees match these filters" text="Try clearing a filter or searching a different name." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {(result.items as Array<Record<string, unknown>>).map((t) => <TreeCard key={String(t.id || t._id)} tree={t as never} />)}
        </div>
      )}
      {result.pages > 1 && (
        <div className="flex items-center justify-center gap-3">
          {result.page > 1 && <Link href={q({ page: String(result.page - 1) })} className="rounded-full border border-forest/30 px-4 py-2 text-sm font-semibold text-forest">← Previous</Link>}
          {result.page < result.pages && <Link href={q({ page: String(result.page + 1) })} className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white">Next →</Link>}
        </div>
      )}
    </div>
  );
}
