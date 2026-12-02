"use client";

import { useSyncExternalStore } from "react";
import { CONSENT_STORAGE_KEY } from "@/constants/analytics";

export type ConsentChoice = "granted" | "denied";

const listeners = new Set<() => void>();
const OPEN_EVENT = "nl:open-cookie-settings";

function read(): ConsentChoice | null {
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(choice: ConsentChoice): void {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    /* storage blocked: choice lasts for this page view */
  }
  window.gtag?.("consent", "update", consentParams(choice));
  listeners.forEach((notify) => notify());
}

export function consentParams(choice: ConsentChoice) {
  return {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  } as const;
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

/** null = not decided yet (show the banner). `undefined` during SSR. */
export function useConsent(): ConsentChoice | null | undefined {
  return useSyncExternalStore(subscribe, read, () => undefined);
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(handler: () => void): () => void {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}
