import { RESPONSE_TIME } from "../site";

export interface ServicePackage {
  name: string;
  title: string;
  description: string;
  features: readonly string[];
  badge?: string;
}

// ---- Website design ----

export const WEBSITE_PAGE = {
  eyebrow: "Website design",
  title: "A website that brings in local customers.",
  description: `Tell us about your business and what you need. Our team will review your request and get back to you within ${RESPONSE_TIME} with ideas, a timeline and a quote.`,
  primaryCta: "Request your website",
  packagesTitle: "Pick a starting point",
  packagesNote: "Every quote is tailored to your business. Pricing is shared after we review your request.",
  formTitle: "Request your website",
  formDescription: `Takes about 2 minutes. We'll reply within ${RESPONSE_TIME}.`,
  submitLabel: "Submit request",
  heroChips: ["Book now", "★★★★★", "Call"],
} as const;

export const WEBSITE_PACKAGES: readonly ServicePackage[] = [
  {
    name: "Starter",
    title: "One-Page Website",
    description: "Perfect for a new business that needs to look professional fast.",
    features: ["Mobile-friendly single page", "Services, hours, map and contact", "Call, WhatsApp and booking buttons", "Google Business Profile link"],
  },
  {
    name: "Business",
    title: "Multi-Page Website",
    description: "For businesses ready to rank on Google and run ads.",
    badge: "Most requested",
    features: [
      "Up to 6 pages: home, services, about, pricing, contact",
      "Ad-ready landing page for your offer",
      "Local SEO basics and fast loading",
      "Google Ads and Meta Pixel tracking set up",
    ],
  },
  {
    name: "Growth",
    title: "Booking or Online Store",
    description: "Let customers book or buy without calling.",
    features: ["Online booking or appointments", "Online payments or a small store", "Reviews and testimonials section", "Email or WhatsApp lead alerts"],
  },
];

export const WEBSITE_NEEDS = [
  "One-page website",
  "Multi-page website",
  "Online booking",
  "Online store or payments",
  "Landing page for ads",
  "Google Business Profile setup",
  "Logo or branding",
  "Redesign my current website",
] as const;

export const DOMAIN_OPTIONS = ["Not sure", "Yes", "No"] as const;

export const TIMELINE_OPTIONS = ["Within 2 weeks", "Within a month", "1–3 months", "Just exploring"] as const;

// ---- Ads setup ----

export const ADS_PAGE = {
  eyebrow: "First month free",
  title: "Ads that bring customers through your door.",
  description: `Tell us about your business and goals. Our team will set up your Google and Instagram ads, tracking and targeting, and get back to you within ${RESPONSE_TIME} with a plan and a quote.`,
  primaryCta: "Contact us for ads setup",
  formTitle: "Contact us for ads setup",
  formDescription: `Takes about 2 minutes. We'll reply within ${RESPONSE_TIME}.`,
  offerNote:
    "Your first month of ads setup and management is free. You only pay Google or Meta directly for the ads themselves. No contract. Cancel anytime.",
  submitLabel: "Send request",
  heroChips: ["Google Ads", "Instagram Ads", "Tracking"],
  featuresTitle: "What we set up for you",
} as const;

export const ADS_FEATURES: readonly ServicePackage[] = [
  {
    name: "Search",
    title: "Google Search & Maps",
    description: "Show up when people nearby search for what you sell.",
    features: ["Keyword research for your area", "Ad groups and responsive search ads", "Negative keywords to stop wasted spend", "Location and schedule targeting"],
  },
  {
    name: "Social",
    title: "Facebook & Instagram",
    description: "Reach locals scrolling their feeds and stories.",
    features: ["Audience built around your area", "Reel, story and feed ad creative", "Offer-led campaigns", "Retargeting past visitors"],
  },
  {
    name: "Tracking",
    title: "Calls, leads & reporting",
    description: "Know exactly what your ad money brings back.",
    features: ["Conversion tracking and Meta Pixel", "Call and form lead tracking", "Simple monthly results summary", "Ongoing optimization"],
  },
];

export const AD_TYPES = [
  "Google Search ads",
  "Google Maps and local ads",
  "Facebook and Instagram ads",
  "Retargeting ads",
  "Call and lead tracking",
  "Landing page for ads",
] as const;

export const AD_GOALS = ["More calls", "More bookings", "More walk-ins", "More online sales", "More leads"] as const;

export const AD_EXPERIENCE = ["No, first time", "Yes, but results were poor", "Yes, running now"] as const;

export const START_OPTIONS = ["As soon as possible", "Within a month", "1–3 months", "Just exploring"] as const;

export const REQUEST_CONSENT_TEXT = "I agree that NearLift can contact me about this request.";
