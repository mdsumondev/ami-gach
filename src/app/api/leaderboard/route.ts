import { getLeaderboard } from "@/lib/data";
import { ok } from "@/lib/response";
export async function GET() { return ok(await getLeaderboard(20)); }
