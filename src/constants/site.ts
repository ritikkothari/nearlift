/** Brand and site-wide settings. Anything environment-specific comes from env vars. */

function resolveSiteUrl(): string {
  const fromEnv =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);
  return (fromEnv ?? "http://localhost:3000").replace(/\/$/, "");
}

export const SITE = {
  name: "NearLift",
  tagline: "Grow with the people near you",
  title: "NearLift – Local Marketing for Small Businesses",
  description:
    "Free local market reports, Google & Instagram ad plans, offline marketing ideas and websites that bring in customers from your area.",
  url: resolveSiteUrl(),
  locale: "en_US",
  language: "en",
  themeColor: "#14213d",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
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
