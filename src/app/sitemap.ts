import type { MetadataRoute } from "next";
import { SITEMAP_ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { absoluteUrl } from "@/lib/utils";

/** Bump when page content changes meaningfully. */
const CONTENT_UPDATED = new Date("2026-12-02");

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: absoluteUrl(path, SITE.url),
    lastModified: CONTENT_UPDATED,
    changeFrequency,
    priority,
  }));
}
