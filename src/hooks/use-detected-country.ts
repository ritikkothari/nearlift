"use client";

import { useSyncExternalStore } from "react";
import { COUNTRIES, DEFAULT_COUNTRY_CODE, TIMEZONE_COUNTRY, type CountryCode } from "@/constants/countries";

function detectCountry(): CountryCode {
  const known = new Set<string>(COUNTRIES.map((c) => c.code));
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const language of languages) {
    const region = /[-_]([A-Za-z]{2})$/.exec(language ?? "")?.[1]?.toUpperCase();
    if (region && known.has(region)) return region as CountryCode;
  }
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  if (TIMEZONE_COUNTRY[timeZone]) return TIMEZONE_COUNTRY[timeZone];
  if (timeZone.startsWith("Australia/")) return "AU";
  if (timeZone.startsWith("Pacific/Auckland")) return "NZ";
  return DEFAULT_COUNTRY_CODE;
}

let cached: CountryCode | undefined;
const getSnapshot = () => (cached ??= detectCountry());
const getServerSnapshot = () => DEFAULT_COUNTRY_CODE as CountryCode;
const subscribe = () => () => {};

/** Visitor's likely country from browser language and time zone (US on the server). */
export function useDetectedCountry(): CountryCode {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
