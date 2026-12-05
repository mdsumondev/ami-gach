import { registerSchema } from "@/lib/validators";
import { createUser, signToken, setAuthCookie, toSession } from "@/lib/auth";
import { ok, fail } from "@/lib/response";
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message || "Invalid input", 400);
  const user = await createUser(parsed.data.name, parsed.data.email, parsed.data.password);
  if (!user) return fail("An account with this email already exists", 409);
  const session = toSession(user);
  setAuthCookie(signToken(session));
  return ok({ id: session.id, name: session.name, email: session.email, role: session.role, xp: session.xp }, "Account created", 201);
}
