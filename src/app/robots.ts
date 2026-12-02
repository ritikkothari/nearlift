import type { MetadataRoute } from "next";
import { ROUTES } from "@/constants/routes";
import { IS_INDEXABLE, SITE } from "@/constants/site";

export default function robots(): MetadataRoute.Robots {
  if (!IS_INDEXABLE) {
    // Staging / preview: keep everything out of search engines.
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: [ROUTES.admin, "/api/"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
