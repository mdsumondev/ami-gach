import { adoptionSchema } from "@/lib/validators";
import { createAdoptionRecord } from "@/lib/api-helpers";
import { listAdoptionsAdmin } from "@/lib/data";
import { requireUser, requireAdminUser } from "@/lib/route-auth";
import { ok, fail } from "@/lib/response";
export async function GET() {
  const user = await requireAdminUser();
  if (!user) return fail("Admin access required", 403);
  return ok(await listAdoptionsAdmin());
}
export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  const body = await req.json().catch(() => null);
  const parsed = adoptionSchema.safeParse(body);
  if (!parsed.success) return fail("Invalid adoption request", 400);
  const result = await createAdoptionRecord(user.id, parsed.data.treeId, parsed.data.message);
  if (!result.ok) return fail(result.error, result.status || 400);
  return ok(result.adoption, "Adoption request submitted — pending admin review", 201);
}
