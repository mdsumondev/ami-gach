"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UserAdminActions({ userId, name, role, suspended }: { userId: string; name: string; role: string; suspended: boolean }) {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function patch(body: Record<string, unknown>) {
    setBusy(true); setMsg("");
    const res = await fetch(`/api/admin/users/${userId}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    const json = await res.json();
    setBusy(false);
    if (!json.success) { setMsg(json.message); return; }
    router.refresh();
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={role}
        disabled={busy}
        onChange={(e) => patch({ role: e.target.value })}
        className="rounded-full border border-forest/20 px-2 py-1 text-xs"
        aria-label={`Role for ${name}`}
      >
        <option value="user">user</option>
        <option value="moderator">moderator</option>
        <option value="admin">admin</option>
      </select>
      <button
        onClick={() => patch({ suspended: !suspended })}
        disabled={busy}
        className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${suspended ? "bg-forest" : "bg-red-600"}`}
      >
        {suspended ? "Unsuspend" : "Suspend"}
      </button>
      {msg && <span className="text-xs text-red-700">{msg}</span>}
    </div>
  );
}
