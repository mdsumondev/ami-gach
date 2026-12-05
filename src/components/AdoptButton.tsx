"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";

export default function AdoptButton({ treeId, treeName }: { treeId: string; treeName: string }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function adopt() {
    setState("loading");
    const res = await fetch("/api/adoptions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ treeId }) });
    const json = await res.json();
    if (!json.success) {
      setMsg(json.message || "Could not submit adoption request.");
      if (res.status === 401) router.push("/login");
      setState("error"); return;
    }
    setState("done"); setMsg("Adoption request sent! An admin will review it.");
  }
  return (
    <div>
      <button onClick={adopt} disabled={state === "loading" || state === "done"} className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-deep disabled:opacity-50">
        <Heart className="h-4 w-4" />{state === "done" ? "Request sent" : "Adopt this tree"}
      </button>
      {msg && <p className={`mt-2 text-sm ${state === "error" ? "text-red-700" : "text-forest"}`}>{msg}</p>}
      <p className="mt-1 max-w-sm text-xs text-muted">Adoption means committing to care for “{treeName}”. It does not transfer land or tree ownership.</p>
    </div>
  );
}
