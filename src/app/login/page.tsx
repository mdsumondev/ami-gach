import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
import { Card } from "@/components/ui";
export const metadata = { title: "Log in — Ami Gach" };
export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md py-10">
      <Card>
        <h1 className="text-2xl font-extrabold text-forest">Welcome back</h1>
        <p className="mt-1 text-sm text-muted">Log in to tend your garden.</p>
        <div className="mt-5"><AuthForm mode="login" /></div>
        <p className="mt-4 text-center text-sm text-muted"><Link href="/forgot-password" className="font-semibold text-forest hover:underline">Forgot your password?</Link> · No account? <Link href="/register" className="font-semibold text-forest hover:underline">Register</Link></p>
      </Card>
    </div>
  );
}
