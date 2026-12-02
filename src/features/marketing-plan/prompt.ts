import { nextWeeks } from "@/lib/dates";
import { profileLines, type ToolInput } from "@/features/business-profile/run-tool";

export function buildMarketingPlanPrompt(input: ToolInput): string {
  const weeks = nextWeeks(4)
    .map((dates, i) => `Week ${i + 1}: ${dates}`)
    .join("; ");

  return `Build a practical week-by-week marketing plan for the next 4 weeks covering Google Ads, Facebook and Instagram (organic content plus Instagram ads).

${profileLines(input)}
The 4 weeks: ${weeks}

Account for holidays, shopping events, school calendar, season and climate in this country during these exact weeks. Each week builds on the last (awareness, then offers, then retargeting and conversion). Weekly budgets in ${input.currency} should add up to about ${input.budget}.`;
}
