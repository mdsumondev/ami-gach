import { listStories } from "@/lib/data";
import { ok, fail } from "@/lib/response";
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const stories = await listStories();
  const s = stories.find((x: Record<string, unknown>) => String(x.id || x._id) === params.id);
  if (!s) return fail("Story not found", 404);
  return ok(s);
}
