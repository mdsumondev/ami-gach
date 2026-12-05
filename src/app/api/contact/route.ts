import { contactSchema } from "@/lib/validators";
import { hasDb, connectDB } from "@/lib/db";
import { ContactMessage } from "@/lib/models";
import { store, nextId } from "@/lib/store";
import { ok, fail } from "@/lib/response";
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message || "Invalid message", 400);
  if (await hasDb()) { await connectDB(); await ContactMessage.create(parsed.data); }
  else store.contacts.push({ id: nextId("c"), ...parsed.data, createdAt: new Date().toISOString() });
  return ok(null, "Message received. Thank you!", 201);
}
