import { getSessionUser } from "@/lib/auth";
import { hasDb, connectDB } from "@/lib/db";
import { User, UserProfile } from "@/lib/models";
import { store, userPublic } from "@/lib/store";
import { ok, fail } from "@/lib/response";
export async function GET() {
  const user = await getSessionUser();
  if (!user) return fail("Not logged in", 401);
  if (await hasDb()) {
    await connectDB();
    const u = await User.findById(user.id).select("-passwordHash").lean();
    const profile = await UserProfile.findOne({ user: user.id }).lean();
    return ok({ ...JSON.parse(JSON.stringify(u)), profile: profile ? JSON.parse(JSON.stringify(profile)) : null });
  }
  const u = store.users.find((x) => x.id === user.id);
  return ok(u ? userPublic(u) : null);
}
export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user) return fail("Not logged in", 401);
  const body = await req.json().catch(() => ({}));
  const allowed = ["name", "avatarUrl", "bio", "division", "district", "upazila", "phone", "website"] as const;
  if (await hasDb()) {
    await connectDB();
    const userPatch: Record<string, unknown> = {};
    if (typeof body.name === "string") userPatch.name = body.name.slice(0, 100);
    if (typeof body.avatarUrl === "string") userPatch.avatarUrl = body.avatarUrl;
    if (Object.keys(userPatch).length) await User.findByIdAndUpdate(user.id, userPatch);
    const profilePatch: Record<string, unknown> = {};
    for (const k of ["bio", "division", "district", "upazila", "phone", "website"] as const) if (typeof body[k] === "string") profilePatch[k] = body[k];
    if (Object.keys(profilePatch).length) await UserProfile.findOneAndUpdate({ user: user.id }, { $set: profilePatch }, { upsert: true, new: true });
    return ok(null, "Profile updated");
  }
  const u = store.users.find((x) => x.id === user.id);
  if (!u) return fail("User not found", 404);
  if (typeof body.name === "string") u.name = body.name.slice(0, 100);
  if (typeof body.division === "string") u.division = body.division;
  if (typeof body.district === "string") u.district = body.district;
  return ok(userPublic(u), "Profile updated");
}
