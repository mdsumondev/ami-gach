import { z } from "zod";
import { requireAdminUser } from "@/lib/route-auth";
import { hasDb, connectDB } from "@/lib/db";
import { User } from "@/lib/models";
import { store, userPublic } from "@/lib/store";
import { ok, fail } from "@/lib/response";

const patchSchema = z.object({
  role: z.enum(["user", "moderator", "admin"]).optional(),
  suspended: z.boolean().optional(),
}).refine((d) => d.role !== undefined || d.suspended !== undefined, { message: "Provide role or suspended" });

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const admin = await requireAdminUser();
  if (!admin) return fail("Admin access required", 403);
  // Admins cannot change their own role or suspend themselves (prevents lockout).
  if (params.id === admin.id) return fail("You cannot change your own role or suspend your own account", 400);
  const body = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues.map((i) => i.message).join(", ") || "Invalid update", 400);
  const updates: Record<string, unknown> = {};
  if (parsed.data.role !== undefined) updates.role = parsed.data.role;
  if (parsed.data.suspended !== undefined) updates.suspended = parsed.data.suspended;
  if (await hasDb()) {
    await connectDB();
    const u = await User.findByIdAndUpdate(params.id, updates, { new: true }).select("-passwordHash").lean();
    if (!u) return fail("User not found", 404);
    return ok(JSON.parse(JSON.stringify(u)), "User updated");
  }
  const u = store.users.find((x) => x.id === params.id);
  if (!u) return fail("User not found", 404);
  if (updates.role !== undefined) u.role = updates.role as "user" | "moderator" | "admin";
  if (updates.suspended !== undefined) u.suspended = updates.suspended as boolean;
  return ok({ ...userPublic(u), suspended: u.suspended }, "User updated (demo mode)");
}
