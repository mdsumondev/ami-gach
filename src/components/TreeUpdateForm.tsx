"use client";
import { useState, type FormEvent } from "react";
import { Button } from "./ui";

const UPDATE_TYPES = [
  { value: "watering", label: "Watering" },
  { value: "fertilizer", label: "Fertiliser / care" },
  { value: "health", label: "Health update" },
  { value: "photo", label: "Growth photo" },
  { value: "survival", label: "Survival confirmation" },
  { value: "note", label: "Note" },
] as const;

/** Log a care update for one of the user's own trees. XP is awarded server-side
 *  (10 XP per verified update, at most one per type per tree per 6 hours). */
export default function TreeUpdateForm({ treeId, treeName }: { treeId: string; treeName: string }) {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<string>("watering");
  const [note, setNote] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(""); setSuccess(""); setLoading(true);
    const res = await fetch(`/api/trees/${treeId}/updates`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, note: note || undefined, imageUrl: imageUrl || undefined }),
    });
    const json = await res.json().catch(() => null);
    setLoading(false);
    if (!res.ok || !json?.success) { setError(json?.message || "Could not save the update"); return; }
    setSuccess(json.xpAwarded > 0 ? `Update saved — +${json.xpAwarded} XP.` : "Update saved.");
    setNote(""); setImageUrl("");
  }

  return (
    <div className="mt-3 border-t border-forest/10 pt-3">
      <button type="button" onClick={() => setOpen((v) => !v)} className="text-sm font-semibold text-forest underline" aria-expanded={open}>
        {open ? "Hide care update form" : `Log a care update for ${treeName}`}
      </button>
      {open && (
        <form onSubmit={submit} className="mt-3 space-y-3">
          <div>
            <label htmlFor={`update-type-${treeId}`} className="mb-1.5 block text-sm font-semibold text-ink">Update type</label>
            <select id={`update-type-${treeId}`} value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded-xl border border-forest/20 bg-white px-3 py-2.5 text-sm">
              {UPDATE_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor={`update-note-${treeId}`} className="mb-1.5 block text-sm font-semibold text-ink">Note</label>
            <textarea id={`update-note-${treeId}`} value={note} onChange={(e) => setNote(e.target.value)} rows={2} maxLength={1000} className="w-full rounded-xl border border-forest/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest" placeholder="How is the tree doing?" />
          </div>
          <div>
            <label htmlFor={`update-photo-${treeId}`} className="mb-1.5 block text-sm font-semibold text-ink">Photo URL (optional)</label>
            <input id={`update-photo-${treeId}`} type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://…" className="w-full rounded-xl border border-forest/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest" />
          </div>
          {error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          {success && <p role="status" className="rounded-xl bg-forest-mint px-3 py-2 text-sm text-forest">{success}</p>}
          <Button type="submit" disabled={loading} className="w-full sm:w-auto">{loading ? "Saving…" : "Save update"}</Button>
        </form>
      )}
    </div>
  );
}
