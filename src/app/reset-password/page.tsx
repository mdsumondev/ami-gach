"use client";
import { useState, type FormEvent } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import { Input, Label, Button, Card } from "@/components/ui";

function ResetForm() {
  const params = useSearchParams();
  const router = useRouter();
  const [msg, setMsg] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    const res = await fetch("/api/auth/reset-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, token: params.get("token") || body.token }) });
    const json = await res.json();
    if (!json.success) { setMsg(json.message); return; }
    router.push("/login");
  }
  return (
    <form onSubmit={submit} className="mt-5 space-y-4">
      <div><Label>Reset token</Label><Input name="token" required defaultValue={params.get("token") || ""} placeholder="Paste the token from your email" /></div>
      <div><Label>New password</Label><Input name="password" type="password" required placeholder="At least 8 characters" /></div>
      <Button type="submit" className="w-full">Reset password</Button>
      {msg && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{msg}</p>}
    </form>
  );
}
export default function ResetPasswordPage() {
  return (
    <div className="mx-auto max-w-md py-10">
      <Card>
        <h1 className="text-2xl font-extrabold text-forest">Reset password</h1>
        <p className="mt-1 text-sm text-muted">Enter the token from your reset link and choose a new password.</p>
        <Suspense><ResetForm /></Suspense>
      </Card>
    </div>
  );
}
