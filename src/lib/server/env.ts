import "server-only";
import { z } from "zod";

/** Server-only environment variables, validated once on first use. */
const serverEnvSchema = z.object({
  ANTHROPIC_API_KEY: z.string().optional(),
  ADMIN_KEY: z.string().min(12, "ADMIN_KEY must be at least 12 characters").optional(),
  LEADS_WEBHOOK_URL: z.url().optional(),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cached: ServerEnv | undefined;

export function serverEnv(): ServerEnv {
  if (!cached) {
    const parsed = serverEnvSchema.safeParse({
      ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY || undefined,
      ADMIN_KEY: process.env.ADMIN_KEY || undefined,
      LEADS_WEBHOOK_URL: process.env.LEADS_WEBHOOK_URL || undefined,
    });
    if (!parsed.success) {
      throw new Error(`Invalid environment variables:\n${z.prettifyError(parsed.error)}`);
    }
    cached = parsed.data;
  }
  return cached;
}
