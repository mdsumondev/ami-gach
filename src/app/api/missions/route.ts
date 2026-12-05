import { listMissions } from "@/lib/data";
import { missionSchema } from "@/lib/validators";
import { requireAdminUser } from "@/lib/route-auth";
import { hasDb, connectDB } from "@/lib/db";
import { Mission } from "@/lib/models";
import { ok, fail } from "@/lib/response";
export async function GET() { return ok(await listMissions()); }
export async function POST(req: Request) {
  const user = await requireAdminUser();
  if (!user) return fail("Admin access required", 403);
  const body = await req.json().catch(() => null);
  const parsed = missionSchema.safeParse(body);
  if (!parsed.success) return fail("Invalid mission", 400);
  if (await hasDb()) {
    await connectDB();
    const m = await Mission.create({ ...parsed.data, endDate: new Date(parsed.data.endDate), status: parsed.data.status || "active" });
    return ok(JSON.parse(JSON.stringify(m)), "Mission created", 201);
  }
  return fail("Missions require a live MongoDB connection to create", 503);
}
