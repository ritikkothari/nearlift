/** Tracking IDs. Leave empty to disable a tag. */
export const ANALYTICS = {
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID ?? "",
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "",
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  /** Google Ads conversion labels (Tools → Conversions → Tag setup). */
  conversionLabels: {
    lead: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? "",
    report: process.env.NEXT_PUBLIC_GOOGLE_ADS_REPORT_LABEL ?? "",
  },
} as const;

export const hasAnyAnalytics = Boolean(ANALYTICS.ga4Id || ANALYTICS.googleAdsId || ANALYTICS.metaPixelId);

export const CONSENT_STORAGE_KEY = "nl_consent_v1";

export const COOKIE_BANNER = {
  title: "We use cookies",
  description:
    "We use cookies to measure our ads and improve NearLift. You can accept or decline analytics and advertising cookies.",
  accept: "Accept",
  decline: "Decline",
  settings: "Cookie settings",
  policyLink: "Privacy policy",
} as const;

/** Events we report to analytics and ad platforms. */
export const ANALYTICS_EVENTS = {
  leadSubmitted: "generate_lead",
  toolGenerated: "tool_generated",
  sampleViewed: "sample_viewed",
  checkoutStarted: "begin_checkout",
} as const;
