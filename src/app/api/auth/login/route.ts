import { loginSchema } from "@/lib/validators";
import { findUserByEmail, verifyPassword, signToken, setAuthCookie, toSession } from "@/lib/auth";
import { ok, fail } from "@/lib/response";
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) return fail("Enter a valid email and password", 400);
  const user = await findUserByEmail(parsed.data.email);
  if (!user || user.suspended) return fail("Invalid email or password", 401);
  if (!(await verifyPassword(parsed.data.password, user.passwordHash))) return fail("Invalid email or password", 401);
  const session = toSession(user);
  setAuthCookie(signToken(session));
  return ok({ id: session.id, name: session.name, email: session.email, role: session.role, xp: session.xp }, "Logged in");
}
