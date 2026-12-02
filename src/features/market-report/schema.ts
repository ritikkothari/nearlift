import { z } from "zod";

// Claude's structured output for the market report. Field descriptions are
// sent to the model as part of the JSON schema, so they double as instructions.

const level = z.enum(["High", "Medium", "Low"]);
const trend = z.enum(["up", "flat", "down"]);
const twelveMonths = z
  .array(z.number())
  .describe("12 integers Jan..Dec, relative interest where the peak month = 100");

export const keywordSchema = z.object({
  kw: z.string().describe("Search phrase, including the city where natural"),
  intent: level,
  competition: level,
  cpc: z.string().describe("Estimated cost-per-click range in local currency with its symbol, e.g. $2–5"),
  trend,
  volume: z.number().describe("Estimated monthly searches in this area, rounded like Keyword Planner"),
  yoy: z.number().describe("Estimated year-over-year change in percent"),
  threeMonth: z.number().describe("Estimated 3-month change in percent"),
  months: twelveMonths,
});

export const marketReportSchema = z.object({
  fit: z.object({
    score: z.number().describe("Market fit score, integer 0-100"),
    label: z.string().describe("3-5 words"),
    summary: z.string().describe("2 sentences"),
    strengths: z.array(z.string()).describe("3 short items"),
    risks: z.array(z.string()).describe("3 short items"),
  }),
  audience: z.object({
    who: z.string().describe("1 sentence"),
    motivations: z.array(z.string()).describe("3 short items"),
  }),
  demand: z.object({
    months: twelveMonths,
    peak: z.string().describe("Short phrase"),
    note: z.string().describe("1-2 sentences on when to spend more or less"),
  }),
  keywords: z.array(keywordSchema).describe("35 items, best opportunity first"),
  negatives: z.array(z.string()).describe("8 negative keywords"),
  competitors: z
    .array(
      z.object({
        name: z.string().describe("Competitor category or chain type"),
        type: z.string(),
        angle: z.string().describe("What they sell on"),
        how: z.string().describe("How to beat them, 1 sentence"),
      }),
    )
    .describe("4 items"),
  ads: z.object({
    google: z.array(z.string()).describe("3 headlines, max 30 characters each"),
    meta: z.array(z.string()).describe("3 primary texts, 1 sentence each"),
    offers: z.array(z.string()).describe("3 offers"),
  }),
  budgetSplit: z.object({
    google: z.number().describe("Integer percent"),
    meta: z.number().describe("Integer percent; google + meta = 100"),
    why: z.string().describe("1 sentence"),
  }),
  plan: z.array(z.string()).describe("5 concrete steps for this month"),
  adGroups: z
    .array(z.object({ name: z.string(), keywords: z.array(z.string()) }))
    .describe("3-5 ad groups using keywords from the list above"),
  rsa: z.object({
    headlines: z.array(z.string()).describe("15 responsive search ad headlines, each 30 characters or fewer"),
    descriptions: z.array(z.string()).describe("4 descriptions, each 90 characters or fewer"),
  }),
});

export type Keyword = z.infer<typeof keywordSchema>;
export type MarketReport = z.infer<typeof marketReportSchema>;
export type Level = z.infer<typeof level>;
export type Trend = z.infer<typeof trend>;
