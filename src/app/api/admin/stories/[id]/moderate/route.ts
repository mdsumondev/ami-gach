import { z } from "zod";
import { requireModUser } from "@/lib/route-auth";
import { hasDb, connectDB } from "@/lib/db";
import { Story } from "@/lib/models";
import { store } from "@/lib/store";
import { ok, fail } from "@/lib/response";
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const user = await requireModUser();
  if (!user) return fail("Moderator access required", 403);
  const body = await req.json().catch(() => null);
  const parsed = z.object({ moderationStatus: z.enum(["approved", "rejected"]) }).safeParse(body);
  if (!parsed.success) return fail("Invalid moderation status", 400);
  if (await hasDb()) {
    await connectDB();
    const s = await Story.findById(params.id);
    if (!s) return fail("Story not found", 404);
    s.moderationStatus = parsed.data.moderationStatus; await s.save();
    return ok(JSON.parse(JSON.stringify(s)), "Story moderated");
  }
  const s = store.stories.find((x) => x.id === params.id);
  if (!s) return fail("Story not found", 404);
  s.moderationStatus = parsed.data.moderationStatus;
  return ok(s, "Story moderated");
}
