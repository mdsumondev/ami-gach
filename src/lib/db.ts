import mongoose from "mongoose";

let cached: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } =
  (global as unknown as { __mongoose?: typeof cached }).__mongoose || { conn: null, promise: null };

export function isDbConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI);
}

/** Connect to MongoDB when MONGODB_URI is set; returns null in demo mode. */
export async function connectDB(): Promise<typeof mongoose | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, { bufferCommands: false });
    (global as unknown as { __mongoose?: typeof cached }).__mongoose = cached;
  }
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }
  return cached.conn;
}

/** True when a live MongoDB connection is available. */
export async function hasDb(): Promise<boolean> {
  if (!isDbConfigured()) return false;
  try {
    const conn = await connectDB();
    return Boolean(conn && mongoose.connection.readyState === 1);
  } catch {
    return false;
  }
}

export function toId(v: unknown): string {
  return String(v);
}
