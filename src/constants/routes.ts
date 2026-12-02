/** Every route in one place, so links and the sitemap can't drift apart. */
export const ROUTES = {
  home: "/",
  marketReport: "/market-report",
  instagramPlan: "/instagram-plan",
  offlineMarketing: "/offline-marketing",
  websiteDesign: "/website-design",
  adsSetup: "/ads-setup",
  pricing: "/pricing",
  privacy: "/privacy",
  terms: "/terms",
  admin: "/admin",
  adminInbox: "/admin/inbox",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

/** Public, indexable pages with their sitemap priority. */
export const SITEMAP_ROUTES: ReadonlyArray<{ path: AppRoute; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }> = [
  { path: ROUTES.home, priority: 1, changeFrequency: "weekly" },
  { path: ROUTES.marketReport, priority: 0.9, changeFrequency: "monthly" },
  { path: ROUTES.adsSetup, priority: 0.9, changeFrequency: "monthly" },
  { path: ROUTES.websiteDesign, priority: 0.9, changeFrequency: "monthly" },
  { path: ROUTES.instagramPlan, priority: 0.8, changeFrequency: "monthly" },
  { path: ROUTES.offlineMarketing, priority: 0.8, changeFrequency: "monthly" },
  { path: ROUTES.pricing, priority: 0.7, changeFrequency: "monthly" },
  { path: ROUTES.privacy, priority: 0.2, changeFrequency: "yearly" },
  { path: ROUTES.terms, priority: 0.2, changeFrequency: "yearly" },
];
