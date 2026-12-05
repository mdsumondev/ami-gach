import { getSessionUser, type SessionUser } from "./auth";

export async function requireUser(): Promise<SessionUser | null> {
  return getSessionUser();
}
export async function requireAdminUser(): Promise<SessionUser | null> {
  const u = await getSessionUser();
  return u && u.role === "admin" ? u : null;
}
export async function requireModUser(): Promise<SessionUser | null> {
  const u = await getSessionUser();
  return u && (u.role === "admin" || u.role === "moderator") ? u : null;
}
