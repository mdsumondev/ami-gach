import { getGarden } from "@/lib/data";
import { requireUser } from "@/lib/route-auth";
import { ok, fail } from "@/lib/response";
export async function GET() {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  const g = await getGarden(user.id);
  return ok(g.trees);
}
