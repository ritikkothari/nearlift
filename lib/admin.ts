import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// The request inbox is shown only to the site owner. Set ADMIN_KEY in .env.local,
// then sign in at /admin. The cookie holds a hash of the key, never the key.

export const ADMIN_COOKIE = "nl_admin";

export const hashKey = (key: string) => createHash("sha256").update(`nearlift:${key}`).digest("hex");

export function keyMatches(candidate: string): boolean {
  const key = process.env.ADMIN_KEY;
  if (!key || !candidate) return false;
  const a = Buffer.from(hashKey(candidate));
  const b = Buffer.from(hashKey(key));
  return timingSafeEqual(a, b);
}

export async function isAdmin(): Promise<boolean> {
  const key = process.env.ADMIN_KEY;
  if (!key) return false;
  const value = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!value) return false;
  const a = Buffer.from(value);
  const b = Buffer.from(hashKey(key));
  return a.length === b.length && timingSafeEqual(a, b);
}
