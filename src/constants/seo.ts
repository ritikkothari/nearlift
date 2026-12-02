import { ROUTES, type AppRoute } from "./routes";

export interface PageSeo {
  title: string;
  description: string;
  keywords?: readonly string[];
}

/** Title (≤ 60 chars) and description (≤ 160 chars) for every indexable page. */
export const PAGE_SEO = {
  [ROUTES.home]: {
    title: "NearLift – Local Marketing for Small Businesses",
    description:
      "Free local market reports, Google & Instagram ad plans, offline marketing ideas and websites that bring in customers from your area.",
  },
  [ROUTES.marketReport]: {
    title: "Free Local Market Report for Small Businesses",
    description:
      "See demand, top keywords, competitors and a launch plan for your business in your city. Free, AI-powered and ready in under a minute.",
    keywords: ["local market report", "keyword research small business", "competitor analysis", "Google Ads keywords"],
  },
  [ROUTES.instagramPlan]: {
    title: "Free 4-Week Instagram Plan for Local Businesses",
    description:
      "Get a free Instagram growth plan: reels, posts, stories, ready-to-post captions and local hashtags for your business. No ads needed.",
    keywords: ["Instagram plan", "Instagram content calendar", "Instagram for small business", "local hashtags"],
  },
  [ROUTES.offlineMarketing]: {
    title: "Offline Marketing Ideas & Flyer Text for Local Shops",
    description:
      "Partnerships, events, flyers and referral ideas that bring local customers through your door, plus printable flyer text. Free.",
    keywords: ["offline marketing ideas", "flyer ideas", "local business promotion", "referral marketing"],
  },
  [ROUTES.websiteDesign]: {
    title: "Website Design for Local Businesses",
    description:
      "Fast, mobile-first websites built to turn local searches into calls and bookings. Local SEO and ad tracking included. Get a quote.",
    keywords: ["small business website", "local business website design", "landing page for ads", "local SEO website"],
  },
  [ROUTES.adsSetup]: {
    title: "Google & Instagram Ads Setup – First Month Free",
    description:
      "We set up and manage Google and Instagram ads that bring local calls and bookings. First month free, no contract. Request a plan.",
    keywords: ["Google Ads setup", "Instagram ads for local business", "Facebook ads management", "local ads agency"],
  },
  [ROUTES.pricing]: {
    title: "Pricing – Free Preview, Full Report & Unlimited",
    description:
      "Start with a free market preview. Unlock the full report once, or go unlimited for 4-week Google, Facebook and Instagram plans.",
  },
  [ROUTES.privacy]: {
    title: "Privacy Policy",
    description: "How NearLift collects, uses and protects your information.",
  },
  [ROUTES.terms]: {
    title: "Terms of Service",
    description: "The terms that apply when you use NearLift.",
  },
} satisfies Partial<Record<AppRoute, PageSeo>>;

export type SeoRoute = keyof typeof PAGE_SEO;
