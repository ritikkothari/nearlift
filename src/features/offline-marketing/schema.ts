import { z } from "zod";

export const OFFLINE_CHANNELS = [
  "Flyers",
  "Partnerships",
  "Events",
  "Signage",
  "Referrals",
  "Community",
  "Local media",
  "Direct mail",
] as const;

const level = z.enum(["Low", "Medium", "High"]);

export const offlineIdeaSchema = z.object({
  title: z.string(),
  channel: z.enum(OFFLINE_CHANNELS),
  what: z.string().describe("1 sentence"),
  how: z.array(z.string()).describe("3 short steps"),
  cost: z.string().describe("Estimated cost range in local currency, or Free"),
  effort: level,
  impact: level,
  bestTime: z.string().describe("When to do it"),
});

export const offlinePlanSchema = z.object({
  summary: z.string().describe("2 sentences on the offline strategy"),
  ideas: z.array(offlineIdeaSchema).describe("8 ideas, best first"),
  flyer: z.object({
    headline: z.string().describe("Max 6 words"),
    subhead: z.string().describe("1 line"),
    bullets: z.array(z.string()).describe("3 benefits"),
    offer: z.string().describe("Short offer or call to action"),
    cta: z.string().describe("Address and phone placeholder line"),
  }),
  connect: z.array(z.string()).describe("3 tips to track offline results online"),
});

export type OfflineChannel = (typeof OFFLINE_CHANNELS)[number];
export type OfflineIdea = z.infer<typeof offlineIdeaSchema>;
export type OfflinePlan = z.infer<typeof offlinePlanSchema>;
