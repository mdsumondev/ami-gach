import { treeUpdateSchema } from "@/lib/validators";
import { addTreeUpdateRecord } from "@/lib/api-helpers";
import { requireUser } from "@/lib/route-auth";
import { ok, fail } from "@/lib/response";
export async function POST(req: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  const body = await req.json().catch(() => null);
  const parsed = treeUpdateSchema.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message || "Invalid update", 400);
  const result = await addTreeUpdateRecord(user.id, params.id, parsed.data);
  if (!result.ok) return fail(result.error, result.status || 400);
  return ok({ ...result.update, xpAwarded: result.xpAwarded }, "Update saved", 201);
}
