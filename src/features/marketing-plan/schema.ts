import { z } from "zod";

export const planWeekSchema = z.object({
  dates: z.string().describe("The week's dates exactly as given"),
  theme: z.string().describe("3-6 words"),
  goal: z.string().describe("Short goal"),
  budget: z.number().describe("Ad spend for this week in local currency"),
  google: z.array(z.string()).describe("2-3 specific Google Ads tasks"),
  facebook: z.array(z.string()).describe("2 specific Facebook ads or page tasks"),
  instagram: z.object({
    ads: z.array(z.string()).describe("1-2 Instagram ad tasks"),
    posts: z.array(z.string()).describe("1-2 post ideas"),
    reels: z.array(z.string()).describe("1-2 reel ideas"),
    stories: z.array(z.string()).describe("2 story ideas"),
    hashtags: z.array(z.string()).describe("3-5 hashtags"),
  }),
  check: z.string().describe("The one metric to check at the end of the week"),
});

export const marketingPlanSchema = z.object({
  summary: z.string().describe("2 sentences on the strategy for these 4 weeks"),
  split: z.object({
    google: z.number().describe("Integer percent of ad budget"),
    facebook: z.number().describe("Integer percent of ad budget"),
    instagram: z.number().describe("Integer percent of ad budget; the three sum to 100"),
  }),
  weeks: z.array(planWeekSchema).describe("Exactly 4 weeks"),
  tips: z.array(z.string()).describe("3 short tips for the month"),
});

export type PlanWeek = z.infer<typeof planWeekSchema>;
export type MarketingPlan = z.infer<typeof marketingPlanSchema>;
