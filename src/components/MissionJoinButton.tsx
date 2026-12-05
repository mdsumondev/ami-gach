"use client";
import { useState } from "react";
export default function MissionJoinButton({ missionId, title }: { missionId: string; title: string }) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function join() {
    setState("loading");
    const res = await fetch(`/api/missions/${missionId}/join`, { method: "POST" });
    const json = await res.json();
    if (!json.success) { setMsg(json.message); setState("error"); return; }
    setState("done"); setMsg(`Joined “${title}”. Good luck!`);
  }
  return (
    <div>
      <button onClick={join} disabled={state === "loading" || state === "done"} className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white hover:bg-forest-deep disabled:opacity-50">{state === "done" ? "Joined ✓" : "Join mission"}</button>
      {msg && <p className={`mt-2 text-sm ${state === "error" ? "text-red-700" : "text-forest"}`}>{msg}</p>}
    </div>
  );
}
