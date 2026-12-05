import Link from "next/link";
import Image from "next/image";
import { MapPin, BadgeCheck, Clock, TreePine } from "lucide-react";
import { Badge } from "./ui";
import { formatDate } from "@/lib/utils";

export interface TreeCardData {
  id?: string; _id?: string; name: string; imageUrl?: string; division: string; district: string;
  verificationStatus: string; growthStage: string; plantingDate: string;
  species?: { name: string; banglaName?: string } | null;
  planter?: { name: string } | null;
}
export default function TreeCard({ tree }: { tree: TreeCardData }) {
  const id = tree.id || tree._id;
  return (
    <Link href={`/trees/${id}`} className="group overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative h-44 w-full overflow-hidden bg-forest-mint">
        {tree.imageUrl ? (
          <Image src={tree.imageUrl} alt={tree.name} fill className="object-cover transition group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
        ) : (
          <div className="flex h-full items-center justify-center"><TreePine className="h-12 w-12 text-forest" /></div>
        )}
        <div className="absolute left-3 top-3 flex gap-2">
          {tree.verificationStatus === "verified" ? <Badge className="bg-forest text-white"><BadgeCheck className="mr-1 h-3 w-3" />Verified</Badge> : <Badge className="bg-amber-100 text-amber-800"><Clock className="mr-1 h-3 w-3" />Pending</Badge>}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-ink group-hover:text-forest">{tree.name}</h3>
        <p className="mt-0.5 text-sm text-muted">{tree.species?.name}{tree.species?.banglaName ? ` · ${tree.species.banglaName}` : ""} · {tree.growthStage}</p>
        <p className="mt-2 flex items-center gap-1 text-xs text-muted"><MapPin className="h-3.5 w-3.5" />{tree.district}, {tree.division}</p>
        <p className="mt-1 text-xs text-muted">Planted {formatDate(tree.plantingDate)}{tree.planter ? ` · by ${tree.planter.name}` : ""}</p>
      </div>
    </Link>
  );
}
