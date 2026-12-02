import { z } from "zod";

export const instagramWeekSchema = z.object({
  dates: z.string().describe("The week's dates exactly as given"),
  theme: z.string().describe("3-6 words"),
  reels: z.array(z.string()).describe("2 reel ideas"),
  posts: z.array(z.string()).describe("1 post idea"),
  stories: z.array(z.string()).describe("2 story ideas"),
  engage: z.array(z.string()).describe("2 free engagement tasks"),
  hashtags: z.array(z.string()).describe("5 hashtags mixing local and niche"),
});

export const instagramPlanSchema = z.object({
  summary: z.string().describe("2 sentences on the strategy"),
  bestTimes: z.string().describe("Short phrase with good posting times"),
  profile: z.array(z.string()).describe("5 profile setup tips"),
  pillars: z
    .array(z.object({ name: z.string(), why: z.string(), example: z.string() }))
    .describe("3 content pillars"),
  weeks: z.array(instagramWeekSchema).describe("Exactly 4 weeks"),
  captions: z
    .array(z.object({ use: z.string().describe("What it's for"), text: z.string() }))
    .describe("5 ready-to-post captions with a call to action"),
  local: z.array(z.string()).describe("5 free tactics to reach people nearby"),
});

export type InstagramWeek = z.infer<typeof instagramWeekSchema>;
export type InstagramPlan = z.infer<typeof instagramPlanSchema>;
