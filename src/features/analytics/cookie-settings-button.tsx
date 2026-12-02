"use client";

import { COOKIE_BANNER, hasAnyAnalytics } from "@/constants/analytics";
import { openCookieSettings } from "./consent-store";

export function CookieSettingsButton() {
  if (!hasAnyAnalytics) return null;
  return (
    <button type="button" onClick={openCookieSettings} className="underline underline-offset-4 hover:text-ink">
      {COOKIE_BANNER.settings}
    </button>
  );
}
