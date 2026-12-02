import type { BreadcrumbList, FAQPage, Organization, Service, WebApplication, WebSite, WithContext } from "schema-dts";
import type { FaqItem } from "@/constants/content/faq";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { absoluteUrl } from "@/lib/utils";

const url = (path: string) => absoluteUrl(path, SITE.url);
const ORG_ID = url("/#organization");

export function organizationSchema(): WithContext<Organization> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    url: SITE.url,
    logo: url("/icon.svg"),
    slogan: SITE.tagline,
    ...(SITE.contactEmail ? { email: SITE.contactEmail } : {}),
  };
}

export function websiteSchema(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    inLanguage: SITE.language,
    publisher: { "@id": ORG_ID },
  };
}

export function faqSchema(items: readonly FaqItem[]): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbSchema(items: ReadonlyArray<{ name: string; path: string }>): WithContext<BreadcrumbList> {
  const trail = [{ name: "Home", path: ROUTES.home }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: url(item.path),
    })),
  };
}

export function serviceSchema(input: { name: string; description: string; path: string; serviceType: string }): WithContext<Service> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    url: url(input.path),
    provider: { "@id": ORG_ID },
    areaServed: "Worldwide",
  };
}

export function webAppSchema(input: { name: string; description: string; path: string }): WithContext<WebApplication> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: input.name,
    description: input.description,
    url: url(input.path),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": ORG_ID },
  };
}
