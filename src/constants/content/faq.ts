export interface FaqItem {
  question: string;
  answer: string;
}

/** Rendered on the home and pricing pages, and as FAQPage structured data. */
export const FAQ: readonly FaqItem[] = [
  {
    question: "Is the market report really free?",
    answer:
      "Yes. The free preview shows your market fit score, who to target, your busiest months and your top keywords, with no sign-up. The full report with all 35 keywords, competitors and a ready-to-launch Google Ads campaign is a one-time purchase.",
  },
  {
    question: "Where do the numbers come from?",
    answer:
      "Reports are AI-generated estimates based on general knowledge of your industry, your type of market and seasonality in your country. They are not live search or ad data. Before you spend, check keywords in Google Keyword Planner and competitors on Google Maps and the Meta Ad Library.",
  },
  {
    question: "I have no marketing budget. Can NearLift still help?",
    answer:
      "Yes. The Instagram plan is built for a zero budget, and the offline ideas tool has a Zero budget switch that only suggests free tactics like partnerships, referrals and community events.",
  },
  {
    question: "What does “first month free” mean for ads setup?",
    answer:
      "We set up and manage your Google and Instagram ads for the first month at no charge. You only pay Google or Meta directly for the ads themselves. There's no contract and you can cancel anytime.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "Every quote is tailored to your business. Tell us what you need and we'll reply within 24–48 hours with ideas, a timeline and a price.",
  },
  {
    question: "Which countries do you support?",
    answer:
      "NearLift works for local businesses in over 45 countries and uses your local currency for budgets, costs and prices.",
  },
];
