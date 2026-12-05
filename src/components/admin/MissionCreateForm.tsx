"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MissionCreateForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("plant");
  const [endDate, setEndDate] = useState("2027-06-30");
  const [xpReward, setXpReward] = useState(30);
  const [requirements, setRequirements] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg("");
    const res = await fetch("/api/admin/missions", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, type, endDate, xpReward, requirements, status: "active" }),
    });
    const json = await res.json();
    setBusy(false);
    if (!json.success) { setMsg(json.message); return; }
    setMsg(`Mission “${title}” created.`);
    setTitle(""); setDescription(""); setRequirements("");
    router.refresh();
  }

  const input = "w-full rounded-xl border border-forest/20 px-3 py-2 text-sm";
  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl border border-forest/10 bg-white p-4">
      <h2 className="font-bold">Create a mission</h2>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title (e.g. Plant 5 Native Trees)" required minLength={3} className={input} />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" rows={2} className={input} />
      <div className="grid gap-3 sm:grid-cols-3">
        <select value={type} onChange={(e) => setType(e.target.value)} className={input} aria-label="Mission type">
          <option value="plant">Plant</option>
          <option value="care">Care</option>
          <option value="adopt">Adopt</option>
          <option value="community">Community</option>
        </select>
        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required className={input} aria-label="End date" />
        <input type="number" value={xpReward} onChange={(e) => setXpReward(Number(e.target.value))} min={0} max={1000} className={input} aria-label="XP reward" />
      </div>
      <input value={requirements} onChange={(e) => setRequirements(e.target.value)} placeholder="Requirements (e.g. 5 verified native trees)" className={input} />
      <button type="submit" disabled={busy} className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
        {busy ? "Creating…" : "Create mission"}
      </button>
      {msg && <p className="text-sm text-forest">{msg}</p>}
    </form>
  );
}
