import { joinForestRecord } from "@/lib/api-helpers";
import { requireUser } from "@/lib/route-auth";
import { ok, fail } from "@/lib/response";
export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  const result = await joinForestRecord(user.id, params.id);
  if (!result.ok) return fail(result.error, result.status || 400);
  return ok(null, "Joined the community forest");
}
