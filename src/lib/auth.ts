import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { hasDb, connectDB } from "./db";
import { User } from "./models";
import { store } from "./store";

export const COOKIE_NAME = "ami-gach-token";
const JWT_SECRET = process.env.JWT_SECRET || "ami-gach-dev-secret-change-me";

export interface SessionUser { id: string; name: string; email: string; role: "user" | "moderator" | "admin"; xp: number; streak: number; }

export async function hashPassword(pw: string) { return bcrypt.hash(pw, 10); }
export async function verifyPassword(pw: string, hash: string) { return bcrypt.compare(pw, hash); }

export function signToken(user: SessionUser) {
  return jwt.sign({ sub: user.id, name: user.name, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
}
export function setAuthCookie(token: string) {
  cookies().set(COOKIE_NAME, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production",
    path: "/", maxAge: 60 * 60 * 24 * 7,
  });
}
export function clearAuthCookie() { cookies().delete(COOKIE_NAME); }

export async function getSessionUser(): Promise<SessionUser | null> {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { sub: string; name: string; email: string; role: SessionUser["role"] };
    if (await hasDb()) {
      await connectDB();
      const u = await User.findById(payload.sub).lean();
      if (!u || u.suspended) return null;
      return { id: String(u._id), name: u.name, email: u.email, role: u.role, xp: u.xp, streak: u.streak || 0 };
    }
    const u = store.users.find((x) => x.id === payload.sub);
    if (!u || u.suspended) return null;
    return { id: u.id, name: u.name, email: u.email, role: u.role, xp: u.xp, streak: u.streak || 0 };
  } catch { return null; }
}

export async function findUserByEmail(email: string) {
  if (await hasDb()) {
    await connectDB();
    const u = await User.findOne({ email: email.toLowerCase() }).lean();
    return u ? { id: String(u._id), name: u.name, email: u.email, role: u.role, xp: u.xp, passwordHash: u.passwordHash, suspended: u.suspended } : null;
  }
  const u = store.users.find((x) => x.email.toLowerCase() === email.toLowerCase());
  return u ? { id: u.id, name: u.name, email: u.email, role: u.role, xp: u.xp, passwordHash: u.passwordHash, suspended: u.suspended } : null;
}

export async function createUser(name: string, email: string, password: string) {
  const passwordHash = await hashPassword(password);
  if (await hasDb()) {
    await connectDB();
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return null;
    const u = await User.create({ name, email: email.toLowerCase(), passwordHash, role: "user", xp: 0 });
    return { id: String(u._id), name: u.name, email: u.email, role: u.role as SessionUser["role"], xp: 0, streak: 0 };
  }
  if (store.users.some((x) => x.email.toLowerCase() === email.toLowerCase())) return null;
  const id = `u${Date.now()}`;
  store.users.push({ id, name, email: email.toLowerCase(), role: "user", xp: 0, streak: 0, division: "Dhaka", district: "Dhaka", passwordHash, suspended: false });
  return { id, name, email: email.toLowerCase(), role: "user" as const, xp: 0, streak: 0 };
}

export function toSession(u: { id: string; name: string; email: string; role: string; xp: number; streak?: number }): SessionUser {
  return { id: u.id, name: u.name, email: u.email, role: u.role as SessionUser["role"], xp: u.xp, streak: u.streak || 0 };
}