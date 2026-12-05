/**
 * Bootstrap the first admin account. Requires env vars — never hardcode a production password.
 * Usage:  ADMIN_EMAIL="you@example.com" ADMIN_PASSWORD="a-strong-password" MONGODB_URI="..." npm run bootstrap-admin
 * In demo mode (no MONGODB_URI) the seeded admin@amigach.demo / demo1234 already exists in-memory.
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { User } from "../src/lib/models";

async function main() {
  const { ADMIN_EMAIL, ADMIN_PASSWORD, MONGODB_URI } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) { console.error("ADMIN_EMAIL and ADMIN_PASSWORD are required."); process.exit(1); }
  if (ADMIN_PASSWORD.length < 8) { console.error("ADMIN_PASSWORD must be at least 8 characters."); process.exit(1); }
  if (!MONGODB_URI) { console.log("No MONGODB_URI — demo mode already includes admin@amigach.demo (password demo1234). Nothing to do."); return; }
  await mongoose.connect(MONGODB_URI);
  const hash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  const admin = await User.findOneAndUpdate(
    { email: ADMIN_EMAIL.toLowerCase() },
    { $set: { name: "Ami Gach Admin", passwordHash: hash, role: "admin" }, $setOnInsert: { xp: 0, streak: 0 } },
    { upsert: true, new: true },
  );
  console.log(`Admin ready: ${admin.email} (role: admin)`);
  await mongoose.disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
