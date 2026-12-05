import { z } from "zod";
import { verifyTreeRecord } from "@/lib/api-helpers";
import { requireAdminUser } from "@/lib/route-auth";
import { ok, fail } from "@/lib/response";
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const user = await requireAdminUser();
  if (!user) return fail("Admin access required", 403);
  const body = await req.json().catch(() => null);
  const parsed = z.object({ action: z.enum(["approved", "rejected", "evidence_requested"]), reason: z.string().max(1000).optional() }).safeParse(body);
  if (!parsed.success) return fail("Invalid verification action", 400);
  const result = await verifyTreeRecord(user.id, params.id, parsed.data.action, parsed.data.reason);
  if (!result.ok) return fail(result.error, result.status || 400);
  return ok(result.tree, "Verification recorded");
}
