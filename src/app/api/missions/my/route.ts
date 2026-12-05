import { requireUser } from "@/lib/route-auth";
import { hasDb, connectDB } from "@/lib/db";
import { UserMission } from "@/lib/models";
import { store } from "@/lib/store";
import { ok, fail } from "@/lib/response";
export async function GET() {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  if (await hasDb()) { await connectDB(); return ok(JSON.parse(JSON.stringify(await UserMission.find({ user: user.id }).populate("mission").lean()))); }
  return ok(store.missionJoins.filter((j) => j.userId === user.id));
}
