import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

// AI generation for the market report, 4-week plan, Instagram, offline,
// website ideas and translations. The page sends a prompt that ends with the
// exact JSON shape it wants back; Claude replies with that JSON only.

export const maxDuration = 300;

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

const SYSTEM =
  "You are NearLift's local-marketing analyst for small businesses. " +
  "Reply with a single valid JSON value that matches the shape the user asks for. " +
  "Output only the JSON: no markdown fences, no commentary before or after it.";

// Small per-IP limit so a public deployment can't run up the API bill.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 12;
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function fail(code: string, message: string, status: number) {
  return NextResponse.json({ code, message }, { status });
}

function parseJSON(text: string): unknown {
  const trimmed = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/```$/, "").trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    // Fall back to the outermost object/array in the reply.
    const start = trimmed.search(/[[{]/);
    const end = Math.max(trimmed.lastIndexOf("}"), trimmed.lastIndexOf("]"));
    if (start >= 0 && end > start) return JSON.parse(trimmed.slice(start, end + 1));
    throw new Error("No JSON in reply");
  }
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return fail("unavailable", "Live analysis isn't set up yet (missing ANTHROPIC_API_KEY). Try the sample report.", 503);
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return fail("rate_limited", "Too many requests right now. Please wait a minute and try again.", 429);

  let prompt: string;
  try {
    const body = await req.json();
    prompt = typeof body?.prompt === "string" ? body.prompt : "";
  } catch {
    return fail("bad_request", "Invalid request.", 400);
  }
  if (!prompt || prompt.length > 40_000) return fail("bad_request", "Invalid request.", 400);

  try {
    const message = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      output_config: { effort: "medium" },
      // If a safety classifier declines, the API retries on a fallback model.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: SYSTEM,
      messages: [{ role: "user", content: prompt }],
    });

    if (message.stop_reason === "refusal") {
      return fail("refused", "This request couldn't be completed. Try rewording the business details.", 422);
    }
    if (message.stop_reason === "max_tokens") {
      return fail("incomplete", "The answer came back incomplete. Please try again.", 502);
    }

    const text = message.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("");

    try {
      return NextResponse.json({ json: parseJSON(text) });
    } catch {
      return fail("bad_output", "The answer came back in the wrong format. Please try again.", 502);
    }
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) {
      return fail("rate_limited", "Too many requests right now. Please wait a minute and try again.", 429);
    }
    if (err instanceof Anthropic.AuthenticationError) {
      return fail("unavailable", "Live analysis isn't configured correctly (check ANTHROPIC_API_KEY).", 503);
    }
    if (err instanceof Anthropic.APIConnectionError) {
      return fail("network", "Couldn't reach the AI service. Please try again.", 502);
    }
    if (err instanceof Anthropic.APIError) {
      console.error("Claude API error", err.status, err.message);
      return fail("server_error", "The analysis service had a problem. Please try again.", 502);
    }
    console.error(err);
    return fail("server_error", "Something went wrong. Please try again.", 500);
  }
}
