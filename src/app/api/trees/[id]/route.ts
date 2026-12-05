import { getTreeById } from "@/lib/data";
import { requireUser } from "@/lib/route-auth";
import { hasDb, connectDB } from "@/lib/db";
import { Tree } from "@/lib/models";
import { store } from "@/lib/store";
import { ok, fail } from "@/lib/response";
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const tree = await getTreeById(params.id);
  if (!tree) return fail("Tree not found", 404);
  return ok(tree);
}
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  const body = await req.json().catch(() => ({}));
  const allowed = ["name", "description", "location", "visibility", "healthStatus"] as const;
  const patch: Record<string, unknown> = {};
  for (const k of allowed) if (body[k] !== undefined) patch[k] = body[k];
  if (await hasDb()) {
    await connectDB();
    const tree = await Tree.findById(params.id);
    if (!tree) return fail("Tree not found", 404);
    if (String(tree.planter) !== user.id && user.role !== "admin") return fail("Not allowed", 403);
    Object.assign(tree, patch); await tree.save();
    return ok(JSON.parse(JSON.stringify(tree)), "Tree updated");
  }
  const tree = store.trees.find((t) => t.id === params.id);
  if (!tree) return fail("Tree not found", 404);
  if (tree.planterId !== user.id && user.role !== "admin") return fail("Not allowed", 403);
  Object.assign(tree, patch);
  return ok(tree, "Tree updated");
}
export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  if (await hasDb()) {
    await connectDB();
    const tree = await Tree.findById(params.id);
    if (!tree) return fail("Tree not found", 404);
    if (String(tree.planter) !== user.id && user.role !== "admin") return fail("Not allowed", 403);
    await tree.deleteOne();
    return ok(null, "Tree deleted");
  }
  const idx = store.trees.findIndex((t) => t.id === params.id);
  if (idx < 0) return fail("Tree not found", 404);
  if (store.trees[idx].planterId !== user.id && user.role !== "admin") return fail("Not allowed", 403);
  store.trees.splice(idx, 1);
  return ok(null, "Tree deleted");
}
