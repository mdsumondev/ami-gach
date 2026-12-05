import { z } from "zod";
import { getXpRules } from "@/lib/data";
import { requireAdminUser } from "@/lib/route-auth";
import { hasDb, connectDB } from "@/lib/db";
import { PlatformSetting } from "@/lib/models";
import { ok, fail } from "@/lib/response";
export async function GET() {
  const user = await requireAdminUser();
  if (!user) return fail("Admin access required", 403);
  return ok(await getXpRules());
}
export async function PATCH(req: Request) {
  const user = await requireAdminUser();
  if (!user) return fail("Admin access required", 403);
  const body = await req.json().catch(() => null);
  const parsed = z.object({
    firstVerifiedTree: z.number().int().min(0).max(1000).optional(),
    verifiedCareUpdate: z.number().int().min(0).max(100).optional(),
    survivalMilestone: z.number().int().min(0).max(1000).optional(),
    missionComplete: z.number().int().min(0).max(1000).optional(),
    communityContribution: z.number().int().min(0).max(1000).optional(),
  }).safeParse(body);
  if (!parsed.success) return fail("Invalid XP rules", 400);
  if (!(await hasDb())) return fail("XP rules require a live MongoDB connection", 503);
  await connectDB();
  const current = await getXpRules();
  const merged = { ...current, ...parsed.data };
  await PlatformSetting.findOneAndUpdate({ key: "xpRules" }, { key: "xpRules", value: merged }, { upsert: true, new: true });
  return ok(merged, "XP rules updated");
}
