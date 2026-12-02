import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { serverEnv } from "./env";

// The owner signs in at /admin with ADMIN_KEY. The cookie stores a salted hash
// of the key (never the key itself); changing ADMIN_KEY signs everyone out.

export const ADMIN_COOKIE = "nl_admin";
const COOKIE_MAX_AGE_S = 60 * 60 * 24 * 30;

const hashKey = (key: string) => createHash("sha256").update(`nearlift-admin:${key}`).digest("hex");

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function isAdminConfigured(): boolean {
  return Boolean(serverEnv().ADMIN_KEY);
}

export function adminKeyMatches(candidate: string): boolean {
  const key = serverEnv().ADMIN_KEY;
  return Boolean(key && candidate) && safeEqual(hashKey(candidate), hashKey(key!));
}

export async function startAdminSession(): Promise<void> {
  const key = serverEnv().ADMIN_KEY;
  if (!key) return;
  (await cookies()).set(ADMIN_COOKIE, hashKey(key), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE_S,
  });
}

export async function endAdminSession(): Promise<void> {
  (await cookies()).delete(ADMIN_COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  const key = serverEnv().ADMIN_KEY;
  if (!key) return false;
  const value = (await cookies()).get(ADMIN_COOKIE)?.value;
  return Boolean(value) && safeEqual(value!, hashKey(key));
}
