import { nextWeeks } from "@/lib/dates";
import { profileLines, type ToolInput } from "@/features/business-profile/run-tool";

export function buildInstagramPlanPrompt(input: ToolInput): string {
  const weeks = nextWeeks(4)
    .map((dates, i) => `Week ${i + 1}: ${dates}`)
    .join("; ");

  return `Act as an Instagram growth coach. The owner has NO budget: no ads, no paid boosts, no paid tools. Build a practical free (organic) Instagram plan.

${profileLines(input, { includeBudget: false })}
The 4 weeks: ${weeks}

Account for holidays, season and local culture in this country during these weeks. Focus on reels, stories, collabs with local businesses, location tags, local hashtags and daily engagement. Everything must be doable with just a phone and free. Use placeholders like [name] instead of inventing names.`;
}
