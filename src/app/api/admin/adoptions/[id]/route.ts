import { z } from "zod";
import { reviewAdoptionRecord } from "@/lib/api-helpers";
import { requireAdminUser } from "@/lib/route-auth";
import { ok, fail } from "@/lib/response";
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const user = await requireAdminUser();
  if (!user) return fail("Admin access required", 403);
  const body = await req.json().catch(() => null);
  const parsed = z.object({ status: z.enum(["approved", "rejected"]), reviewNote: z.string().max(1000).optional() }).safeParse(body);
  if (!parsed.success) return fail("Invalid review", 400);
  const result = await reviewAdoptionRecord(user.id, params.id, parsed.data.status, parsed.data.reviewNote);
  if (!result.ok) return fail(result.error, result.status || 400);
  return ok(result.adoption, `Adoption ${parsed.data.status}`);
}
