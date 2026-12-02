import { ROUTES, type AppRoute } from "../routes";

export const HOME_HERO = {
  eyebrow: "Local marketing, made simple",
  title: "Grow with the customers near you.",
  description:
    "Tell us your business, city and budget. In under a minute you'll see who your local customers are, who you're up against and exactly what to do first.",
  primaryCta: { label: "Analyze my market, free", href: ROUTES.marketReport },
  secondaryCta: { label: "See pricing", href: ROUTES.pricing },
  trustPoints: ["Free report, no sign-up needed", "Ready in under a minute", "Made for small local businesses"],
  mapChips: ["Market fit", "Keywords", "Competitors"],
  mapHint: "Tap the map to add a customer",
} as const;

export const MARQUEE_TITLE = "Made for local businesses like yours";

export const HOW_IT_WORKS = {
  title: "From idea to first customers in three steps",
  steps: [
    { title: "Tell us about you", description: "Your business type, city and monthly budget. Add what makes you different for sharper results." },
    { title: "Get your free report", description: "Market fit, seasonal demand, the keywords people search and who you're up against." },
    { title: "Start with confidence", description: "A launch checklist, ad copy and a plan for this month, so you know exactly what to do first." },
  ],
} as const;

export type ToolIcon = "chart" | "instagram" | "globe" | "megaphone" | "flyer";

export interface ToolCard {
  title: string;
  description: string;
  href: AppRoute;
  icon: ToolIcon;
  badge?: string;
  cta: string;
}

export const TOOLS_SECTION = {
  title: "Everything you need to get found nearby",
  description: "Five simple tools. One goal: more customers from your area.",
  tools: [
    { title: "Market Report", description: "See demand, keywords and competitors in your city before you spend a cent.", href: ROUTES.marketReport, icon: "chart", badge: "Free", cta: "Try it" },
    { title: "Instagram Plan", description: "Four weeks of reels, posts, stories and captions. No ads, no budget.", href: ROUTES.instagramPlan, icon: "instagram", badge: "Free", cta: "Build my plan" },
    { title: "Website", description: "A fast, mobile-first site built to turn local searches into calls and bookings.", href: ROUTES.websiteDesign, icon: "globe", cta: "Request a quote" },
    { title: "Ads Setup", description: "We set up Google and Instagram ads that bring local calls. First month free.", href: ROUTES.adsSetup, icon: "megaphone", badge: "First month free", cta: "Get started" },
    { title: "Offline Ideas", description: "Flyers, events and partnerships that bring people through your door.", href: ROUTES.offlineMarketing, icon: "flyer", badge: "Free", cta: "Get ideas" },
  ] satisfies ToolCard[],
} as const;

export const CTA_BANNER = {
  title: "Find out if your market is worth it, today.",
  description: "Your free report is ready in under a minute. No sign-up, no credit card.",
  cta: { label: "Get my free report", href: ROUTES.marketReport },
} as const;
