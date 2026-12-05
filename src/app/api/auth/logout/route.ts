import { clearAuthCookie } from "@/lib/auth";
import { ok } from "@/lib/response";
export async function POST() { clearAuthCookie(); return ok(null, "Logged out"); }
