import { z } from "zod";
import { findUserByEmail } from "@/lib/auth";
import { issueResetToken } from "@/lib/reset-tokens";
import { ok, fail } from "@/lib/response";
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = z.object({ email: z.string().email() }).safeParse(body);
  if (!parsed.success) return fail("Enter a valid email", 400);
  const user = await findUserByEmail(parsed.data.email);
  if (!user) return ok(null, "If an account exists for this email, a reset link was sent.");
  const token = issueResetToken(user.email);
  // Demo build: return the token so the flow can be tested without an email provider.
  return ok({ resetToken: token }, "If an account exists for this email, a reset link was sent.");
}
