import { requireUser } from "@/lib/route-auth";
import { hasDb, connectDB } from "@/lib/db";
import { TreeAdoption } from "@/lib/models";
import { store } from "@/lib/store";
import { ok, fail } from "@/lib/response";
export async function PATCH(_req: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  if (await hasDb()) {
    await connectDB();
    const a = await TreeAdoption.findById(params.id);
    if (!a) return fail("Adoption not found", 404);
    if (String(a.adopter) !== user.id) return fail("Not allowed", 403);
    if (a.status !== "pending") return fail("Only pending requests can be cancelled", 400);
    a.status = "cancelled"; await a.save();
    return ok(JSON.parse(JSON.stringify(a)), "Adoption request cancelled");
  }
  const a = store.adoptions.find((x) => x.id === params.id);
  if (!a) return fail("Adoption not found", 404);
  if (a.adopterId !== user.id) return fail("Not allowed", 403);
  if (a.status !== "pending") return fail("Only pending requests can be cancelled", 400);
  a.status = "cancelled";
  return ok(a, "Adoption request cancelled");
}
