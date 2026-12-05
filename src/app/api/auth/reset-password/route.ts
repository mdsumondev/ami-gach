import { z } from "zod";
import { consumeResetToken } from "@/lib/reset-tokens";
import { hashPassword } from "@/lib/auth";
import { hasDb, connectDB } from "@/lib/db";
import { User } from "@/lib/models";
import { store } from "@/lib/store";
import { ok, fail } from "@/lib/response";
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = z.object({ token: z.string().min(1), password: z.string().min(8) }).safeParse(body);
  if (!parsed.success) return fail("A valid token and a password of at least 8 characters are required", 400);
  const email = consumeResetToken(parsed.data.token);
  if (!email) return fail("Reset token is invalid or expired", 400);
  const hash = await hashPassword(parsed.data.password);
  if (await hasDb()) { await connectDB(); await User.updateOne({ email }, { passwordHash: hash }); }
  else { const u = store.users.find((x) => x.email === email); if (u) u.passwordHash = hash; }
  return ok(null, "Password reset. You can now log in.");
}
