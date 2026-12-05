"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function AdoptionReviewButtons({ adoptionId }: { adoptionId: string }) {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  async function act(status: "approved" | "rejected") {
    const res = await fetch(`/api/admin/adoptions/${adoptionId}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    const json = await res.json();
    if (!json.success) { setMsg(json.message); return; }
    router.refresh();
  }
  return (
    <div className="flex items-center gap-2">
      <button onClick={() => act("approved")} className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white">Approve</button>
      <button onClick={() => act("rejected")} className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white">Reject</button>
      {msg && <span className="text-sm text-red-700">{msg}</span>}
    </div>
  );
}
