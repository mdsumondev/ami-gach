"use client";
import { useMemo } from "react";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";

const MapInner = dynamic(() => import("./TreeMapInner"), { ssr: false, loading: () => <div className="flex h-[420px] items-center justify-center rounded-2xl bg-forest-mint text-sm text-muted">Loading map…</div> });

export interface MapTree { id: string; name: string; latitude?: number; longitude?: number; district: string; division: string; speciesName?: string; }
export default function TreeMap({ trees }: { trees: MapTree[] }) {
  const points = useMemo(() => trees.filter((t) => typeof t.latitude === "number" && typeof t.longitude === "number"), [trees]);
  if (points.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-forest/25 bg-white p-8">
        <p className="font-semibold text-forest">No mapped trees yet</p>
        <p className="mt-1 text-sm text-muted">Trees appear on the map once planters add valid coordinates. Browse the list below instead.</p>
      </div>
    );
  }
  return <MapInner trees={points} />;
}
