"use client";

import { ANALYTICS, ANALYTICS_EVENTS } from "@/constants/analytics";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Send an event to GA4 (and anything else listening on gtag). No-op without tags. */
export function trackEvent(name: string, params: Params = {}): void {
  window.gtag?.("event", name, params);
}

/** A request form was submitted: GA4 lead, Google Ads conversion and Meta "Lead". */
export function trackLead(kind: "website" | "ads"): void {
  trackEvent(ANALYTICS_EVENTS.leadSubmitted, { lead_type: kind });
  const label = ANALYTICS.conversionLabels.lead;
  if (ANALYTICS.googleAdsId && label) {
    window.gtag?.("event", "conversion", { send_to: `${ANALYTICS.googleAdsId}/${label}` });
  }
  window.fbq?.("track", "Lead", { content_category: kind });
}

/** An AI tool produced a result. */
export function trackToolGenerated(tool: string): void {
  trackEvent(ANALYTICS_EVENTS.toolGenerated, { tool });
  const label = ANALYTICS.conversionLabels.report;
  if (tool === "market_report" && ANALYTICS.googleAdsId && label) {
    window.gtag?.("event", "conversion", { send_to: `${ANALYTICS.googleAdsId}/${label}` });
  }
  window.fbq?.("trackCustom", "ToolGenerated", { tool });
}

export function trackCheckout(plan: string): void {
  trackEvent(ANALYTICS_EVENTS.checkoutStarted, { plan });
  window.fbq?.("track", "InitiateCheckout", { content_name: plan });
}
