// Demo-safe reset tokens (in-memory). In production, email the token via a mail provider.
const tokens = new Map<string, { email: string; expires: number }>();
export function issueResetToken(email: string) {
  const token = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  tokens.set(token, { email: email.toLowerCase(), expires: Date.now() + 60 * 60 * 1000 });
  return token;
}
export function consumeResetToken(token: string): string | null {
  const rec = tokens.get(token);
  if (!rec || rec.expires < Date.now()) return null;
  tokens.delete(token);
  return rec.email;
}
