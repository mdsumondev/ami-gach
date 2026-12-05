"use client";
import { useState, type FormEvent } from "react";
import { Input, Label, Button, Card } from "@/components/ui";
export default function ContactPage() {
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg("");
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const json = await res.json();
    if (!json.success) { setMsg(json.message); return; }
    setDone(true);
  }
  return (
    <div className="mx-auto max-w-2xl space-y-6 py-8">
      <h1 className="text-3xl font-extrabold text-forest">Contact us</h1>
      <p className="text-muted">Questions, partnerships, or a community forest idea? Write to us — every message is saved and reviewed.</p>
      <Card>
        {done ? <p className="py-6 text-center font-semibold text-forest">Thank you! Your message was received. We will get back to you soon.</p> : (
          <form onSubmit={submit} className="space-y-4">
            <div><Label>Your name</Label><Input name="name" required placeholder="Full name" /></div>
            <div><Label>Email</Label><Input name="email" type="email" required placeholder="you@example.com" /></div>
            <div><Label>Subject</Label><Input name="subject" placeholder="What is this about?" /></div>
            <div><Label>Message</Label><textarea name="message" required minLength={10} rows={5} className="w-full rounded-xl border border-forest/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest focus:ring-2 focus:ring-forest/15" placeholder="Write your message…" /></div>
            {msg && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{msg}</p>}
            <Button type="submit" className="w-full">Send message</Button>
          </form>
        )}
      </Card>
    </div>
  );
}
