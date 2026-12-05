import { listMissions } from "@/lib/data";
import { requireAdminUser } from "@/lib/route-auth";
import { hasDb, connectDB } from "@/lib/db";
import { Mission } from "@/lib/models";
import { missionSchema } from "@/lib/validators";
import { DEMO_MISSIONS } from "@/lib/demo";
import { ok, fail } from "@/lib/response";

export async function GET() {
  const user = await requireAdminUser();
  if (!user) return fail("Admin access required", 403);
  return ok(await listMissions());
}

export async function POST(req: Request) {
  const user = await requireAdminUser();
  if (!user) return fail("Admin access required", 403);
  const body = await req.json().catch(() => null);
  const parsed = missionSchema.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues.map((i) => i.message).join(", ") || "Invalid mission", 400);
  const d = parsed.data;
  if (await hasDb()) {
    await connectDB();
    const m = await Mission.create({
      title: d.title, description: d.description || "", type: d.type || "plant",
      startDate: new Date(), endDate: new Date(d.endDate),
      xpReward: d.xpReward ?? 30, requirements: d.requirements || "",
      status: d.status || "active", isDemo: false,
    });
    return ok(JSON.parse(JSON.stringify(m)), "Mission created", 201);
  }
  // Demo mode: append to the in-memory demo mission list for this server session.
  const m = { id: `m${Date.now()}`, title: d.title, description: d.description || "", type: d.type || "plant", endDate: d.endDate, xpReward: d.xpReward ?? 30, requirements: d.requirements || "", status: d.status || "active" as const };
  DEMO_MISSIONS.push(m);
  return ok(m, "Mission created (demo mode — kept in memory for this session)", 201);
}
