"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function VerifyButtons({ treeId, treeName }: { treeId: string; treeName: string }) {
  const router = useRouter();
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  async function act(action: "approved" | "rejected" | "evidence_requested") {
    if (action === "rejected" && !reason.trim()) { setMsg("Please give a reason for rejection — the planter needs to know what to fix."); return; }
    const res = await fetch(`/api/admin/trees/${treeId}/verify`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, reason }) });
    const json = await res.json();
    if (!json.success) { setMsg(json.message); return; }
    setDone(true); setMsg(`“${treeName}” ${action.replace("_", " ")}.`);
    router.refresh();
  }
  if (done) return <p className="text-sm font-semibold text-forest">{msg}</p>;
  return (
    <div className="mt-3 space-y-2">
      <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason / note (optional for approval)" className="w-full rounded-xl border border-forest/20 px-3 py-2 text-sm" />
      <div className="flex flex-wrap gap-2">
        <button onClick={() => act("approved")} className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white">Approve</button>
        <button onClick={() => act("rejected")} className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white">Reject</button>
        <button onClick={() => act("evidence_requested")} className="rounded-full border border-forest/30 px-4 py-2 text-sm font-semibold text-forest">Request evidence</button>
      </div>
      {msg && <p className="text-sm text-red-700">{msg}</p>}
    </div>
  );
}
