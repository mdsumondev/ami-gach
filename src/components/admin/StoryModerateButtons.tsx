"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function StoryModerateButtons({ storyId, title, status }: { storyId: string; title: string; status: string }) {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  async function act(moderationStatus: "approved" | "rejected") {
    const res = await fetch(`/api/admin/stories/${storyId}/moderate`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ moderationStatus }) });
    const json = await res.json();
    if (!json.success) { setMsg(json.message); return; }
    setDone(true); setMsg(`“${title}” ${moderationStatus}.`);
    router.refresh();
  }
  if (done) return <p className="text-sm font-semibold text-forest">{msg}</p>;
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      {status !== "approved" && <button onClick={() => act("approved")} className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white">Approve</button>}
      {status !== "rejected" && <button onClick={() => act("rejected")} className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white">Reject</button>}
      {msg && <span className="text-sm text-red-700">{msg}</span>}
    </div>
  );
}
