import { listForests } from "@/lib/data";
import { forestSchema } from "@/lib/validators";
import { createForestRecord } from "@/lib/api-helpers";
import { requireUser } from "@/lib/route-auth";
import { ok, fail } from "@/lib/response";
export async function GET() { return ok(await listForests()); }
export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  const body = await req.json().catch(() => null);
  const parsed = forestSchema.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message || "Invalid forest data", 400);
  const result = await createForestRecord(user.id, parsed.data as unknown as Record<string, unknown>);
  return ok(result.forest, "Community forest created", 201);
}
