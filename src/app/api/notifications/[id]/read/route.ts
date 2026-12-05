import { requireUser } from "@/lib/route-auth";
import { hasDb, connectDB } from "@/lib/db";
import { Notification } from "@/lib/models";
import { store } from "@/lib/store";
import { ok, fail } from "@/lib/response";
export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  if (!user) return fail("Please log in first", 401);
  if (await hasDb()) {
    await connectDB();
    const n = await Notification.findById(params.id);
    if (!n) return fail("Notification not found", 404);
    if (String(n.user) !== user.id) return fail("Not allowed", 403);
    n.read = true; await n.save();
    return ok(null, "Marked as read");
  }
  const n = store.notifications.find((x) => x.id === params.id);
  if (!n) return fail("Notification not found", 404);
  if (n.userId !== user.id) return fail("Not allowed", 403);
  n.read = true;
  return ok(null, "Marked as read");
}
