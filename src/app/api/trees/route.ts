import { listTrees } from "@/lib/data";
import { treeSchema } from "@/lib/validators";
import { createTreeRecord } from "@/lib/api-helpers";
import { requireUser } from "@/lib/route-auth";
import { ok, fail } from "@/lib/response";
export async function GET(req: Request) {
  const url = new URL(req.url);
  const result = await listTrees({
    search: url.searchParams.get("search") || undefined, species: url.searchParams.get("species") || undefined,
    division: url.searchParams.get("division") || undefined, district: url.searchParams.get("district") || undefined,
    upazila: url.searchParams.get("upazila") || undefined, verification: url.searchParams.get("verification") || undefined,
    stage: url.searchParams.get("stage") || undefined, sort: url.searchParams.get("sort") || "newest",
    page: Number(url.searchParams.get("page") || 1), limit: Number(url.searchParams.get("limit") || 12),
  });
  return ok(result);
}
export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  const body = await req.json().catch(() => null);
  const parsed = treeSchema.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message || "Invalid tree data", 400);
  const result = await createTreeRecord(user.id, parsed.data as unknown as Record<string, unknown>);
  if (!result.ok) return fail(result.error, 400);
  return ok(result.tree, "Tree created successfully — pending verification", 201);
}
