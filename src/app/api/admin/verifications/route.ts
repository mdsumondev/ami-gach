import { listVerificationHistory } from "@/lib/data";
import { requireAdminUser } from "@/lib/route-auth";
import { ok, fail } from "@/lib/response";
export async function GET() {
  const user = await requireAdminUser();
  if (!user) return fail("Admin access required", 403);
  return ok(await listVerificationHistory());
}
