import { ROUTES, type AppRoute } from "../routes";

export type PlanId = "free" | "report" | "monthly";

export interface PricingPlan {
  id: PlanId;
  name: string;
  description: string;
  features: readonly string[];
  cta: { label: string; href: AppRoute };
  featured?: boolean;
  /** Billing suffix shown after the price. */
  period?: string;
}

export const PRICING_SECTION = {
  eyebrow: "Pricing",
  title: "Start free. Pay only when it's worth it.",
  description: "Prices are shown in your local currency.",
  featuredBadge: "Most popular",
  freeLabel: "Free",
} as const;

export const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: "free",
    name: "Free Preview",
    description: "See if your market is worth it",
    features: ["Market fit score", "Who to target and busy months", "Top 3 keywords", "Launch checklist"],
    cta: { label: "Start free", href: ROUTES.marketReport },
  },
  {
    id: "report",
    name: "Full Report",
    description: "Everything for one business and location",
    period: "one-time",
    featured: true,
    features: [
      "All 35 keywords + CSV export",
      "Competitors and budget split",
      "Ready-to-launch Google Ads campaign",
      "Offline ideas and flyer text",
      "Full Instagram plan and captions",
    ],
    cta: { label: "Get the full report", href: ROUTES.marketReport },
  },
  {
    id: "monthly",
    name: "Unlimited",
    description: "For owners testing ideas or locations",
    period: "/month",
    features: [
      "Unlimited full reports",
      "4-week plans for Google, Facebook and Instagram",
      "Compare cities and ideas",
      "Cancel anytime",
    ],
    cta: { label: "Go unlimited", href: ROUTES.marketReport },
  },
];

/** Stripe Payment Links (or any checkout URL). Empty = demo unlock. */
export const PAYMENT_LINKS: Record<Exclude<PlanId, "free">, string> = {
  report: process.env.NEXT_PUBLIC_PAYMENT_LINK_REPORT ?? "",
  monthly: process.env.NEXT_PUBLIC_PAYMENT_LINK_MONTHLY ?? "",
};
