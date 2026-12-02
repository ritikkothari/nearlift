import "server-only";
import type { z } from "zod";
import { getCountry } from "@/constants/countries";
import { ERRORS, VALIDATION } from "@/constants/validation";
import { titleCase } from "@/lib/format";
import { AiError, generateStructured } from "@/lib/server/ai";
import { isRateLimited } from "@/lib/server/rate-limit";
import { fieldErrorsFrom } from "@/lib/validation";
import type { ToolResult } from "@/types/tool";
import { businessProfileSchema, type BusinessProfile, type ResultContext } from "./schema";

/** Profile after validation, with the country resolved. */
export interface ToolInput extends BusinessProfile {
  countryName: string;
}

interface RunToolOptions<Schema extends z.ZodType> {
  rawInput: unknown;
  schema: Schema;
  buildPrompt: (input: ToolInput) => string;
  /** "required": budget > 0. "zero-allowed": > 0 unless Zero budget is on. "ignored": no budget. */
  budget: "required" | "zero-allowed" | "ignored";
}

const AI_RATE_LIMIT = { key: "ai", limit: 8, windowMs: 60_000 } as const;

/** Validate the profile, rate-limit, call Claude and wrap the result for the client. */
export async function runTool<Schema extends z.ZodType>({
  rawInput,
  schema,
  buildPrompt,
  budget,
}: RunToolOptions<Schema>): Promise<ToolResult<z.infer<Schema>>> {
  const parsed = businessProfileSchema.safeParse(rawInput);
  if (!parsed.success) {
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors: fieldErrorsFrom(parsed.error) };
  }

  const profile = parsed.data;
  const zero = budget === "zero-allowed" && profile.zeroBudget;
  if (budget !== "ignored" && !zero && profile.budget <= 0) {
    return { ok: false, error: VALIDATION.budgetRequired, fieldErrors: { budget: VALIDATION.budgetRequired } };
  }

  if (await isRateLimited(AI_RATE_LIMIT)) return { ok: false, error: ERRORS.rateLimited };

  const input: ToolInput = {
    ...profile,
    city: titleCase(profile.city),
    budget: zero || budget === "ignored" ? 0 : profile.budget,
    zeroBudget: zero,
    countryName: getCountry(profile.countryCode)?.name ?? profile.countryCode,
  };

  try {
    const data = await generateStructured(schema, buildPrompt(input));
    const context: ResultContext = {
      businessType: input.businessType,
      city: input.city,
      countryName: input.countryName,
      currency: input.currency,
      budget: input.budget,
    };
    return { ok: true, context, data };
  } catch (error) {
    return { ok: false, error: error instanceof AiError ? error.userMessage : ERRORS.generic };
  }
}

/** The lines every prompt starts with. */
export function profileLines(input: ToolInput, { includeBudget = true } = {}): string {
  return [
    `Business type: ${input.businessType}`,
    `City/area: ${input.city}`,
    `Country: ${input.countryName}`,
    includeBudget ? `Local currency: ${input.currency}` : null,
    includeBudget ? `Monthly budget: ${input.zeroBudget ? "0 (free ideas only)" : `${input.budget} ${input.currency}`}` : null,
    `What makes them different: ${input.differentiator || "not given"}`,
    `Competitors the owner named: ${input.competitors || "none given"}`,
  ]
    .filter(Boolean)
    .join("\n");
}
