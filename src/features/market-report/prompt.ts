import { monthYear } from "@/lib/dates";
import { profileLines, type ToolInput } from "@/features/business-profile/run-tool";

export function buildMarketReportPrompt(input: ToolInput): string {
  return `Analyze this local business for someone about to run Google Ads and Meta ads.

${profileLines(input)}
Current month: ${monthYear()}

Account for local holidays, school calendar, climate and hemisphere in this country.
Keywords: 35 phrases in the language people in this area actually search in, ordered best opportunity first (high intent, good volume, lower competition), mixing core service terms, "near me" terms, city terms, niche/service terms and seasonal or offer terms. Round volumes like Keyword Planner (10, 20, 50, 90, 140, 260, 390, 590, 880, 1300, 1900, 2400, 3600, 5400, 8100, 12100…). Write CPC ranges in ${input.currency} with its symbol.
Competitors: describe competitor categories and well-known national chains only. If the owner named competitors, include each by name (up to 4, categories fill the rest) with specific ways to beat them.
Tailor everything to how customers in this industry choose a provider (urgency, price sensitivity, trust signals, booking habits). Ad groups must reuse keywords from your keyword list. The plan should consider upcoming holidays and seasonality this month.`;
}
