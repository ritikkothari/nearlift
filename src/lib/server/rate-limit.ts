import "server-only";
import { headers } from "next/headers";

interface RateLimitOptions {
  /** Bucket name, so different features don't share a limit. */
  key: string;
  limit: number;
  windowMs: number;
}

const buckets = new Map<string, number[]>();

/**
 * Sliding-window limit per client IP, kept in memory.
 * Good enough for one server instance; for many instances use a shared
 * store (e.g. Redis / Upstash) with the same interface.
 */
export async function isRateLimited({ key, limit, windowMs }: RateLimitOptions): Promise<boolean> {
  const ip = await clientIp();
  const bucketKey = `${key}:${ip}`;
  const now = Date.now();
  const recent = (buckets.get(bucketKey) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  buckets.set(bucketKey, recent);
  return recent.length > limit;
}

export async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
}
