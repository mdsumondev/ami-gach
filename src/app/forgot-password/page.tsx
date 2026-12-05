"use client";
import { useState, type FormEvent } from "react";
import { Input, Label, Button, Card } from "@/components/ui";
export default function ForgotPasswordPage() {
  const [msg, setMsg] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    const res = await fetch("/api/auth/forgot-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const json = await res.json();
    setMsg(json.message + (json.data?.resetToken ? ` Demo reset token: ${json.data.resetToken}` : ""));
  }
  return (
    <div className="mx-auto max-w-md py-10">
      <Card>
        <h1 className="text-2xl font-extrabold text-forest">Forgot password</h1>
        <p className="mt-1 text-sm text-muted">Enter your email and we will send a reset link. In this demo build the reset token is shown on screen — in production it is emailed.</p>
        <form onSubmit={submit} className="mt-5 space-y-4">
          <div><Label>Email</Label><Input name="email" type="email" required placeholder="you@example.com" /></div>
          <Button type="submit" className="w-full">Send reset link</Button>
          {msg && <p className="rounded-xl bg-forest-mint px-3 py-2 text-sm text-forest">{msg}</p>}
        </form>
      </Card>
    </div>
  );
}
