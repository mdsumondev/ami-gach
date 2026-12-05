"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Input, Label, Button } from "./ui";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(""); setLoading(true);
    const fd = new FormData(e.currentTarget);
    const body = Object.fromEntries(fd.entries());
    const res = await fetch(mode === "login" ? "/api/auth/login" : "/api/auth/register", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    const json = await res.json();
    setLoading(false);
    if (!json.success) { setError(json.message || "Something went wrong"); return; }
    router.push("/dashboard"); router.refresh();
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      {mode === "register" && (
        <div><Label>Full name</Label><Input name="name" required autoComplete="name" placeholder="Your full name" /></div>
      )}
      <div><Label>Email</Label><Input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></div>
      <div><Label>Password</Label><Input name="password" type="password" required autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder="At least 8 characters" /></div>
      {mode === "register" && (
        <div><Label>Confirm password</Label><Input name="confirmPassword" type="password" required autoComplete="new-password" placeholder="Repeat your password" /></div>
      )}
      {error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <Button type="submit" disabled={loading} className="w-full">{loading ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}</Button>
      {mode === "login" && <p className="text-center text-xs text-muted">Demo account: rahima@amigach.demo — created by the demo seed (see README).</p>}
    </form>
  );
}
