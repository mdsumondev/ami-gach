import { hasDb, connectDB } from "@/lib/db";
import { User } from "@/lib/models";
import { store, userPublic } from "@/lib/store";
import { ok, fail } from "@/lib/response";
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  if (await hasDb()) {
    await connectDB();
    const u = await User.findById(params.id).select("name email role xp createdAt").lean();
    if (!u) return fail("User not found", 404);
    return ok(JSON.parse(JSON.stringify(u)));
  }
  const u = store.users.find((x) => x.id === params.id);
  if (!u) return fail("User not found", 404);
  return ok(userPublic(u));
}
