"use client";
import { useEffect, useState, type FormEvent } from "react";
import { Input, Label, Button, Card } from "./ui";

interface ProfileData {
  name?: string; avatarUrl?: string;
  profile?: { bio?: string; division?: string; district?: string; upazila?: string; phone?: string; website?: string } | null;
  bio?: string; division?: string; district?: string; upazila?: string; phone?: string; website?: string;
}

/** Edit the user's own profile through PATCH /api/users/me. */
export default function ProfileEditForm() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({ name: "", avatarUrl: "", bio: "", division: "", district: "", upazila: "", phone: "", website: "" });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/users/me")
      .then((r) => r.json())
      .then((json) => {
        if (cancelled || !json?.success || !json.data) return;
        const d = json.data as ProfileData;
        const p = d.profile || {};
        setForm({
          name: d.name || "", avatarUrl: d.avatarUrl || "",
          bio: p.bio || d.bio || "", division: p.division || d.division || "",
          district: p.district || d.district || "", upazila: p.upazila || d.upazila || "",
          phone: p.phone || d.phone || "", website: p.website || d.website || "",
        });
      })
      .catch(() => { if (!cancelled) setError("Could not load your profile."); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(""); setSuccess(""); setSaving(true);
    const res = await fetch("/api/users/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const json = await res.json().catch(() => null);
    setSaving(false);
    if (!res.ok || !json?.success) { setError(json?.message || "Could not save your profile"); return; }
    setSuccess("Profile updated.");
  }

  if (loading) return <Card><p className="text-sm text-muted">Loading your profile…</p></Card>;

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value }));
  return (
    <Card>
      <h2 className="font-bold text-forest">Edit profile</h2>
      <form onSubmit={submit} className="mt-4 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><Label>Full name</Label><Input value={form.name} onChange={set("name")} required maxLength={100} /></div>
          <div><Label>Avatar image URL</Label><Input type="url" value={form.avatarUrl} onChange={set("avatarUrl")} placeholder="https://… (optional)" /></div>
        </div>
        <div><Label>Bio</Label><textarea value={form.bio} onChange={set("bio")} rows={3} maxLength={500} className="w-full rounded-xl border border-forest/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest" placeholder="Tell the community about yourself and your trees." /></div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div><Label>Division</Label><Input value={form.division} onChange={set("division")} /></div>
          <div><Label>District</Label><Input value={form.district} onChange={set("district")} /></div>
          <div><Label>Upazila</Label><Input value={form.upazila} onChange={set("upazila")} /></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><Label>Phone (optional)</Label><Input type="tel" value={form.phone} onChange={set("phone")} /></div>
          <div><Label>Website (optional)</Label><Input type="url" value={form.website} onChange={set("website")} placeholder="https://…" /></div>
        </div>
        {error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        {success && <p role="status" className="rounded-xl bg-forest-mint px-3 py-2 text-sm text-forest">{success}</p>}
        <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save profile"}</Button>
      </form>
    </Card>
  );
}
