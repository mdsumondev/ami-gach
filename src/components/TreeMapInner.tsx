"use client";
import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import type { MapTree } from "./TreeMap";

export default function TreeMapInner({ trees }: { trees: MapTree[] }) {
  useEffect(() => {
    // Fix default marker icons in Next.js bundling
    delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
      iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
      shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    });
  }, []);
  const center: [number, number] = [trees[0].latitude!, trees[0].longitude!];
  return (
    <MapContainer center={center} zoom={7} scrollWheelZoom={false} className="h-[420px] w-full">
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {trees.map((t) => (
        <Marker key={t.id} position={[t.latitude!, t.longitude!]}>
          <Popup>
            <strong>{t.name}</strong><br />{t.speciesName || "Tree"} · {t.district}, {t.division}<br />
            <a href={`/trees/${t.id}`}>View tree</a>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
