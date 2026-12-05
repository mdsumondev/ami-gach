import { DEMO_ACHIEVEMENTS } from "@/lib/demo";
import { hasDb, connectDB } from "@/lib/db";
import { Achievement } from "@/lib/models";
import { ok } from "@/lib/response";
export async function GET() {
  if (await hasDb()) { await connectDB(); return ok(JSON.parse(JSON.stringify(await Achievement.find().lean()))); }
  return ok(DEMO_ACHIEVEMENTS);
}
