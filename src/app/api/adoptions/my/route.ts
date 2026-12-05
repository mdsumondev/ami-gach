import { listMyAdoptions } from "@/lib/data";
import { requireUser } from "@/lib/route-auth";
import { ok, fail } from "@/lib/response";
export async function GET() {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  return ok(await listMyAdoptions(user.id));
}
