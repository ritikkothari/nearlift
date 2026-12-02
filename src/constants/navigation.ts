import { ROUTES, type AppRoute } from "./routes";

export interface NavItem {
  label: string;
  href: AppRoute;
  description?: string;
}

export const MAIN_NAV: readonly NavItem[] = [
  { label: "Market Report", href: ROUTES.marketReport, description: "Demand, keywords and competitors in your city" },
  { label: "Instagram", href: ROUTES.instagramPlan, description: "A free 4-week posting plan with captions" },
  { label: "Website", href: ROUTES.websiteDesign, description: "A site built to get local calls" },
  { label: "Ads Setup", href: ROUTES.adsSetup, description: "Google and Instagram ads, first month free" },
  { label: "Offline", href: ROUTES.offlineMarketing, description: "Flyers, events and partnerships" },
  { label: "Pricing", href: ROUTES.pricing },
];

export const HEADER_CTA: NavItem = { label: "Get my free report", href: ROUTES.marketReport };

export const FOOTER_NAV: ReadonlyArray<{ title: string; items: readonly NavItem[] }> = [
  {
    title: "Free tools",
    items: [
      { label: "Market Report", href: ROUTES.marketReport },
      { label: "Instagram Plan", href: ROUTES.instagramPlan },
      { label: "Offline Marketing", href: ROUTES.offlineMarketing },
    ],
  },
  {
    title: "Services",
    items: [
      { label: "Website Design", href: ROUTES.websiteDesign },
      { label: "Ads Setup", href: ROUTES.adsSetup },
      { label: "Pricing", href: ROUTES.pricing },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", href: ROUTES.privacy },
      { label: "Terms of Service", href: ROUTES.terms },
    ],
  },
];
