import { profileLines, type ToolInput } from "@/features/business-profile/run-tool";

const ZERO_BUDGET_RULE = `IMPORTANT: The owner has NO money to spend. Every idea must cost nothing: free partnerships and cross-promotions, referrals and word of mouth, free community events and listings, volunteering, free talks or workshops (libraries, community centres, schools), local groups and notice boards, hand-made chalkboard or window signs, local media pitches. Set "cost" to "Free" or "Free (your time)". For the flyer, suggest free ways to share it (print at home, partner counters, notice boards, WhatsApp/community groups).`;

export function buildOfflinePrompt(input: ToolInput): string {
  return `Help this small business owner win customers offline.

${profileLines(input)}
Today: ${new Date().toDateString()}
${input.zeroBudget ? `\n${ZERO_BUDGET_RULE}\n` : ""}
Suggest practical offline marketing that fits this country's culture, local habits, upcoming holidays and season. Cover a mix of flyers or door hangers, local partnerships, events, signage, referrals, community sponsorships and local media. Costs must be realistic for this area in ${input.currency}. Remind them to get permission where needed.`;
}
