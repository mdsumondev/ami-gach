"use client";
import { useState } from "react";
type Rules = { firstVerifiedTree: number; verifiedCareUpdate: number; survivalMilestone: number; missionComplete: number; communityContribution: number };
const FIELDS: Array<{ key: keyof Rules; label: string }> = [
  { key: "firstVerifiedTree", label: "First verified tree" },
  { key: "verifiedCareUpdate", label: "Verified care update" },
  { key: "survivalMilestone", label: "Survival milestone" },
  { key: "missionComplete", label: "Mission complete" },
  { key: "communityContribution", label: "Community contribution" },
];
export default function XpRulesForm({ initial }: { initial: Rules }) {
  const [values, setValues] = useState<Rules>(initial);
  const [msg, setMsg] = useState("");
  const [saved, setSaved] = useState(false);
  async function save() {
    setMsg(""); setSaved(false);
    const res = await fetch("/api/admin/settings/xp-rules", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    const json = await res.json();
    if (!json.success) { setMsg(json.message); return; }
    setSaved(true);
  }
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <label key={f.key} className="block text-sm font-medium text-ink">
            {f.label} (XP)
            <input type="number" min={0} max={1000} value={values[f.key]} onChange={(e) => setValues({ ...values, [f.key]: Number(e.target.value) })} className="mt-1 w-full rounded-xl border border-forest/20 px-3 py-2 text-sm" />
          </label>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button onClick={save} className="rounded-full bg-forest px-5 py-2 text-sm font-semibold text-white">Save XP rules</button>
        {saved && <span className="text-sm font-semibold text-forest">Saved.</span>}
        {msg && <span className="text-sm text-red-700">{msg}</span>}
      </div>
      <p className="mt-3 text-xs text-muted">Changes apply to future XP awards only and are stored in the PlatformSetting collection. In demo mode (no live database) saving is unavailable.</p>
    </div>
  );
}
