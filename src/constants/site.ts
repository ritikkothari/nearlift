/** Brand and site-wide settings. Anything environment-specific comes from env vars. */

const VERCEL_ENV = process.env.VERCEL_ENV; // "production" | "preview" | "development" | undefined

function resolveSiteUrl(): string {
  // Staging (preview) builds use their own branch URL so canonical links and
  // the sitemap never point at production.
  const previewUrl =
    VERCEL_ENV === "preview" && process.env.VERCEL_BRANCH_URL ? `https://${process.env.VERCEL_BRANCH_URL}` : undefined;
  const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined;
  const url = previewUrl ?? process.env.NEXT_PUBLIC_SITE_URL ?? productionUrl ?? "http://localhost:3000";
  return url.replace(/\/$/, "");
}

/** Only production may be indexed; staging/preview builds are hidden from search engines. */
export const IS_INDEXABLE = VERCEL_ENV === undefined || VERCEL_ENV === "production";

export const SITE = {
  name: "NearLift",
  tagline: "Grow with the people near you",
  title: "NearLift – Local Marketing for Small Businesses",
  description:
    "Free local market reports, Google & Instagram ad plans, offline marketing ideas and websites that bring in customers from your area.",
  url: resolveSiteUrl(),
  locale: "en_US",
  language: "en",
  themeColor: "#123f35",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@nearlift.live",
  twitterHandle: process.env.NEXT_PUBLIC_TWITTER_HANDLE ?? "",
  keywords: [
    "local marketing",
    "small business marketing",
    "local SEO",
    "Google Ads for small business",
    "Instagram marketing plan",
    "offline marketing ideas",
    "market research report",
    "website for local business",
  ],
  /** Copyright year. A constant, so prerendered pages stay deterministic. */
  copyrightYear: 2026,
} as const;

export const RESPONSE_TIME = "24–48 hours";
