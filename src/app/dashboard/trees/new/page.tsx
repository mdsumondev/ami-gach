"use client";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Input, Label, Button, Card } from "@/components/ui";
import { DIVISIONS } from "@/lib/demo";

interface SpeciesOption { id?: string; _id?: string; name: string; banglaName?: string }

export default function NewTreePage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [preview, setPreview] = useState("");
  const [species, setSpecies] = useState<SpeciesOption[]>([]);
  const [speciesError, setSpeciesError] = useState("");

  // Species come from the live catalogue API — never a hardcoded list.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/species")
      .then((r) => r.json())
      .then((json) => {
        if (cancelled) return;
        if (json?.success && Array.isArray(json.data)) setSpecies(json.data);
        else setSpeciesError("Could not load the species list. Please try again.");
      })
      .catch(() => { if (!cancelled) setSpeciesError("Could not load the species list. Please try again."); });
    return () => { cancelled = true; };
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(""); setLoading(true);
    const fd = new FormData(e.currentTarget);
    const body: Record<string, unknown> = Object.fromEntries(fd.entries());
    if (body.latitude) body.latitude = Number(body.latitude);
    if (body.longitude) body.longitude = Number(body.longitude);
    const res = await fetch("/api/trees", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const json = await res.json();
    setLoading(false);
    if (!json.success) { setError(json.message || "Could not save the tree"); return; }
    router.push("/dashboard/trees"); router.refresh();
  }
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">Add a tree</h1>
      <p className="text-muted">Your tree is saved with verification status <strong>pending</strong>. An admin will review the photo and location before it counts as verified.</p>
      <Card>
        <form onSubmit={submit} className="space-y-4">
          <div><Label>Tree name</Label><Input name="name" required placeholder="e.g. Mango by the pond" /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Species</Label>
              <select name="speciesId" required disabled={species.length === 0} className="w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm disabled:opacity-60">
                <option value="">{species.length === 0 ? "Loading species…" : "Choose a species…"}</option>
                {species.map((s) => <option key={String(s.id || s._id)} value={String(s.id || s._id)}>{s.name}{s.banglaName ? ` (${s.banglaName})` : ""}</option>)}
              </select>
              {speciesError && <p role="alert" className="mt-1 text-xs text-red-700">{speciesError}</p>}
            </div>
            <div><Label>Planting date</Label><Input name="plantingDate" type="date" required /></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Division</Label>
              <select name="division" required className="w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm">
                <option value="">Choose…</option>{DIVISIONS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div><Label>District</Label><Input name="district" required placeholder="e.g. Dhaka" /></div>
          </div>
          <div><Label>Upazila (optional)</Label><Input name="upazila" placeholder="e.g. Savar" /></div>
          <div><Label>Detailed location</Label><Input name="location" required placeholder="e.g. Near the school gate, village road" /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Latitude (optional)</Label><Input name="latitude" type="number" step="any" placeholder="e.g. 23.8103" /></div>
            <div><Label>Longitude (optional)</Label><Input name="longitude" type="number" step="any" placeholder="e.g. 90.4125" /></div>
          </div>
          <div>
            <Label>Tree photo URL (Cloudinary or any image URL)</Label>
            <Input name="imageUrl" type="url" value={imageUrl} onChange={(e) => { setImageUrl(e.target.value); setPreview(e.target.value); }} placeholder="https://… (optional)" />
            <p className="mt-1 text-xs text-muted">Cloudinary upload is configured via CLOUDINARY_* env vars — see README. Paste an image URL for now, or upload a file below for a local preview.</p>
            <input type="file" accept="image/*" className="mt-2 text-sm" onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => setPreview(String(r.result)); r.readAsDataURL(f); }} />
            {preview && <img src={preview} alt="Tree preview" className="mt-3 max-h-48 rounded-2xl object-cover" />}
          </div>
          <div><Label>Description</Label><textarea name="description" rows={3} className="w-full rounded-xl border border-forest/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest" placeholder="Why did you plant this tree?" /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Plantation type</Label>
              <select name="plantationType" className="w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm"><option>Homestead</option><option>Community</option><option>Roadside</option><option>Institutional</option><option>Rooftop</option></select>
            </div>
            <div><Label>Visibility</Label>
              <select name="visibility" className="w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm"><option value="public">Public</option><option value="private">Private</option></select>
            </div>
          </div>
          {error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <Button type="submit" disabled={loading || species.length === 0} className="w-full">{loading ? "Saving…" : "Save tree (pending verification)"}</Button>
        </form>
      </Card>
    </div>
  );
}
