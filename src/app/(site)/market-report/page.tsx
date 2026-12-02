import { CtaBanner } from "@/components/sections/cta-banner";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroMap } from "@/components/sections/hero-map";
import { Highlights } from "@/components/sections/highlights";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { FAQ } from "@/constants/content/faq";
import { HOME_HERO } from "@/constants/content/home";
import { ADS_PAGE } from "@/constants/content/services";
import { TOOL_PAGES } from "@/constants/content/tools";
import { ROUTES } from "@/constants/routes";
import { PAGE_SEO } from "@/constants/seo";
import { MarketReportWorkspace } from "@/features/market-report/components/market-report-workspace";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, webAppSchema } from "@/lib/seo/structured-data";

export const metadata = buildMetadata(ROUTES.marketReport);

const COPY = TOOL_PAGES.marketReport;
const SEO = PAGE_SEO[ROUTES.marketReport];

export default function MarketReportPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Market Report", path: ROUTES.marketReport }]),
          webAppSchema({ name: "NearLift Market Report", description: SEO.description, path: ROUTES.marketReport }),
        ]}
      />
      <PageHero
        eyebrow={COPY.eyebrow}
        title={COPY.title}
        description={COPY.description}
        visual={<HeroMap chips={HOME_HERO.mapChips} hint={HOME_HERO.mapHint} />}
      />
      <section id="tool" aria-label="Market report tool" className="container-page -mt-4 pb-16 sm:pb-24">
        <MarketReportWorkspace />
      </section>
      <Highlights title={COPY.highlightsTitle} items={COPY.highlights} />
      <FaqSection items={FAQ.slice(0, 3)} />
      <CtaBanner title={ADS_PAGE.title} description={ADS_PAGE.offerNote} cta={{ label: ADS_PAGE.primaryCta, href: ROUTES.adsSetup }} />
    </>
  );
}
