import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { z } from "zod";
import { ERRORS } from "@/constants/validation";
import { serverEnv } from "./env";

export const AI_MODEL = "claude-opus-5-5";
const MAX_TOKENS = 16_000;

const SYSTEM_PROMPT =
  "You are NearLift's local-marketing strategist for small businesses. " +
  "Use general knowledge of the industry, this kind of local market and seasonality in the given country. " +
  "Your numbers are estimates, not live data. Never invent specific local business names, people or statistics. " +
  "Keep every item short, specific and doable by a busy owner. Write search terms, hashtags and captions the way people in that area actually write them.";

export class AiError extends Error {
  constructor(public readonly userMessage: string) {
    super(userMessage);
    this.name = "AiError";
  }
}

let client: Anthropic | undefined;
function getClient(): Anthropic {
  const apiKey = serverEnv().ANTHROPIC_API_KEY;
  if (!apiKey) throw new AiError(ERRORS.aiUnavailable);
  client ??= new Anthropic({ apiKey });
  return client;
}

/**
 * Ask Claude for a result that matches `schema`. The schema is sent as a
 * structured-output format, so the reply is valid JSON of that shape.
 */
export async function generateStructured<Schema extends z.ZodType>(
  schema: Schema,
  prompt: string,
): Promise<z.infer<Schema>> {
  try {
    const message = await getClient().beta.messages.parse({
      model: AI_MODEL,
      max_tokens: MAX_TOKENS,
      output_config: { effort: "medium", format: betaZodOutputFormat(schema) },
      // If a safety classifier declines, the API retries on a fallback model.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: prompt }],
    });

    if (message.stop_reason === "refusal") throw new AiError(ERRORS.aiRefused);
    if (message.stop_reason === "max_tokens" || !message.parsed_output) throw new AiError(ERRORS.aiIncomplete);
    return message.parsed_output as z.infer<Schema>;
  } catch (error) {
    if (error instanceof AiError) throw error;
    if (error instanceof Anthropic.RateLimitError) throw new AiError(ERRORS.rateLimited);
    if (error instanceof Anthropic.AuthenticationError) {
      console.error("[ai] Invalid ANTHROPIC_API_KEY");
      throw new AiError(ERRORS.aiUnavailable);
    }
    if (error instanceof Anthropic.APIError) {
      console.error("[ai] API error", error.status, error.message);
      throw new AiError(ERRORS.generic);
    }
    console.error("[ai] Unexpected error", error);
    throw new AiError(ERRORS.generic);
  }
}
