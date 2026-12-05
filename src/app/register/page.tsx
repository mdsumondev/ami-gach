import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
import { Card } from "@/components/ui";
export const metadata = { title: "Register — Ami Gach" };
export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md py-10">
      <Card>
        <h1 className="text-2xl font-extrabold text-forest">Create your account</h1>
        <p className="mt-1 text-sm text-muted">Join Ami Gach and plant your first tree.</p>
        <div className="mt-5"><AuthForm mode="register" /></div>
        <p className="mt-4 text-center text-sm text-muted">Already have an account? <Link href="/login" className="font-semibold text-forest hover:underline">Log in</Link></p>
      </Card>
    </div>
  );
}
