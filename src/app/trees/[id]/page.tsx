import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, BadgeCheck, Clock, XCircle, Calendar, Leaf, TreePine } from "lucide-react";
import { getTreeById } from "@/lib/data";
import { Card, Badge } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import TreeMap from "@/components/TreeMap";
import AdoptButton from "@/components/AdoptButton";

export const dynamic = "force-dynamic";

export default async function TreeDetail({ params }: { params: { id: string } }) {
  const tree = await getTreeById(params.id);
  if (!tree) notFound();
  const t = tree as Record<string, unknown>;
  const species = t.species as { name?: string; banglaName?: string; scientificName?: string; description?: string } | null;
  const planter = t.planter as { name?: string } | null;
  const status = String(t.verificationStatus);
  return (
    <div className="space-y-6 py-8">
      <Link href="/trees" className="text-sm font-semibold text-forest hover:underline">← All trees</Link>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="relative h-72 w-full overflow-hidden rounded-3xl bg-forest-mint sm:h-96">
          {t.imageUrl ? <Image src={String(t.imageUrl)} alt={String(t.name)} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" /> : <div className="flex h-full items-center justify-center"><TreePine className="h-20 w-20 text-forest" /></div>}
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {status === "verified" ? <Badge className="bg-forest text-white"><BadgeCheck className="mr-1 h-3 w-3" />Verified</Badge> : status === "rejected" ? <Badge className="bg-red-100 text-red-700"><XCircle className="mr-1 h-3 w-3" />Rejected</Badge> : <Badge className="bg-amber-100 text-amber-800"><Clock className="mr-1 h-3 w-3" />Pending verification</Badge>}
            <Badge>{String(t.growthStage)}</Badge>
            <Badge>{String(t.healthStatus)}</Badge>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold text-forest">{String(t.name)}</h1>
          <p className="mt-1 text-lg text-muted">{species?.name}{species?.banglaName ? ` (${species.banglaName})` : ""}{species?.scientificName ? ` · ${species.scientificName}` : ""}</p>
          <p className="mt-3 text-sm text-ink">{String(t.description || "")}</p>
          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-forest" /><span>{String(t.location)} — {String(t.upazila || "")} {String(t.district)}, {String(t.division)}</span></div>
            <div className="flex gap-2"><Calendar className="h-4 w-4 shrink-0 text-forest" /><span>Planted {formatDate(String(t.plantingDate))}</span></div>
            <div className="flex gap-2"><Leaf className="h-4 w-4 shrink-0 text-forest" /><span>Planter: {planter?.name || "Community"} · Type: {String(t.plantationType)}</span></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <AdoptButton treeId={String(t.id || t._id)} treeName={String(t.name)} />
            <Link href="/dashboard/trees/new" className="rounded-full border border-forest/30 px-5 py-2.5 text-sm font-semibold text-forest">Plant a similar tree</Link>
          </div>
          {status !== "verified" && <p className="mt-3 text-xs text-muted">This tree is awaiting verification. Only verified trees count toward public impact statistics.</p>}
        </div>
      </div>
      {species?.description && <Card><h2 className="font-bold text-forest">About this species</h2><p className="mt-2 text-sm text-muted">{species.description}</p></Card>}
      {typeof t.latitude === "number" && typeof t.longitude === "number" && (
        <div><h2 className="mb-3 text-xl font-bold text-forest">Location</h2><TreeMap trees={[{ id: String(t.id || t._id), name: String(t.name), latitude: t.latitude as number, longitude: t.longitude as number, district: String(t.district), division: String(t.division), speciesName: species?.name }]} /></div>
      )}
      <Card>
        <h2 className="font-bold text-forest">Care history</h2>
        {Array.isArray(t.updates) && t.updates.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {(t.updates as Array<Record<string, unknown>>).map((u, i) => (
              <li key={i} className="rounded-xl bg-forest-mint/60 px-3 py-2 text-sm"><strong>{String(u.type)}</strong> — {String(u.note || "")} <span className="text-muted">· {formatDate(String(u.createdAt))}</span>{Number(u.xpAwarded) > 0 && <span className="ml-2 font-semibold text-forest">+{String(u.xpAwarded)} XP</span>}</li>
            ))}
          </ul>
        ) : <p className="mt-2 text-sm text-muted">No care updates yet. The planter can log watering, health and growth updates from their dashboard.</p>}
      </Card>
    </div>
  );
}
