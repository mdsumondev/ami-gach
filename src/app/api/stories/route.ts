import { listStories } from "@/lib/data";
import { storySchema } from "@/lib/validators";
import { createStoryRecord } from "@/lib/api-helpers";
import { requireUser } from "@/lib/route-auth";
import { ok, fail } from "@/lib/response";
export async function GET() { return ok(await listStories()); }
export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  const body = await req.json().catch(() => null);
  const parsed = storySchema.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message || "Invalid story", 400);
  const result = await createStoryRecord(user.id, parsed.data as unknown as Record<string, unknown>);
  return ok(result.story, "Story submitted — pending moderation", 201);
}
