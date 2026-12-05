"use client";
import { useState } from "react";
import { Card, Badge } from "./ui";
export default function NotificationList({ initial }: { initial: Array<Record<string, unknown>> }) {
  const [items, setItems] = useState(initial);
  async function markRead(id: string) {
    await fetch(`/api/notifications/${id}/read`, { method: "POST" });
    setItems((xs) => xs.map((x) => (String(x.id || x._id) === id ? { ...x, read: true } : x)));
  }
  if (items.length === 0) return <p className="text-sm text-muted">No notifications yet.</p>;
  return (
    <div className="space-y-2">
      {items.map((n) => (
        <Card key={String(n.id || n._id)} className={n.read ? "opacity-70" : ""}>
          <div className="flex items-start justify-between gap-3">
            <div><p className="font-semibold">{String(n.title)}</p><p className="text-sm text-muted">{String(n.message)}</p></div>
            {n.read ? <Badge>Read</Badge> : <button onClick={() => markRead(String(n.id || n._id))} className="shrink-0 rounded-full bg-forest px-3 py-1 text-xs font-semibold text-white">Mark read</button>}
          </div>
        </Card>
      ))}
    </div>
  );
}
