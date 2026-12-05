import { getForest } from "@/lib/data";
import { ok, fail } from "@/lib/response";
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const f = await getForest(params.id);
  if (!f) return fail("Forest not found", 404);
  return ok(f);
}
