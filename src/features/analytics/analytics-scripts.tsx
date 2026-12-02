"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect } from "react";
import { ANALYTICS, CONSENT_STORAGE_KEY } from "@/constants/analytics";
import { useConsent } from "./consent-store";

const GTAG_ID = ANALYTICS.ga4Id || ANALYTICS.googleAdsId;

/**
 * Google tag (GA4 + Google Ads) with Consent Mode v2, and the Meta Pixel.
 * Google's tag loads with everything denied until the visitor accepts;
 * the Meta Pixel loads only after consent.
 */
export function AnalyticsScripts() {
  const consent = useConsent();
  const pathname = usePathname();

  // Meta Pixel needs a PageView on client-side navigation (GA4 tracks these itself).
  useEffect(() => {
    if (consent === "granted") window.fbq?.("track", "PageView");
  }, [pathname, consent]);

  return (
    <>
      {GTAG_ID && (
        <>
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
var c=null;try{c=localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)});}catch(e){}
var v=c==="granted"?"granted":"denied";
gtag("consent","default",{ad_storage:v,ad_user_data:v,ad_personalization:v,analytics_storage:v,wait_for_update:500});
gtag("js",new Date());
${ANALYTICS.ga4Id ? `gtag("config",${JSON.stringify(ANALYTICS.ga4Id)});` : ""}
${ANALYTICS.googleAdsId ? `gtag("config",${JSON.stringify(ANALYTICS.googleAdsId)});` : ""}`}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GTAG_ID}`} strategy="afterInteractive" />
        </>
      )}

      {ANALYTICS.metaPixelId && consent === "granted" && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init',${JSON.stringify(ANALYTICS.metaPixelId)});fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
