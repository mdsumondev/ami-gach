import { getSessionUser } from "@/lib/auth";
import { ok, fail } from "@/lib/response";
export async function GET() {
  const user = await getSessionUser();
  if (!user) return fail("Not logged in", 401);
  return ok(user);
}
