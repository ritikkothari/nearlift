import { CtaBanner } from "@/components/sections/cta-banner";
import { FlyerVisual } from "@/components/sections/hero-visuals";
import { Highlights } from "@/components/sections/highlights";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { CTA_BANNER } from "@/constants/content/home";
import { TOOL_PAGES } from "@/constants/content/tools";
import { ROUTES } from "@/constants/routes";
import { PAGE_SEO } from "@/constants/seo";
import { OfflinePlanWorkspace } from "@/features/offline-marketing/components/offline-plan-workspace";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, webAppSchema } from "@/lib/seo/structured-data";

export const metadata = buildMetadata(ROUTES.offlineMarketing);

const COPY = TOOL_PAGES.offlineMarketing;
const SEO = PAGE_SEO[ROUTES.offlineMarketing];

export default function OfflineMarketingPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Offline Marketing", path: ROUTES.offlineMarketing }]),
          webAppSchema({ name: "NearLift Offline Marketing Ideas", description: SEO.description, path: ROUTES.offlineMarketing }),
        ]}
      />
      <PageHero eyebrow={COPY.eyebrow} title={COPY.title} description={COPY.description} visual={<FlyerVisual chips={COPY.heroChips} />} />
      <section id="tool" aria-label="Offline marketing tool" className="container-page -mt-4 pb-16 sm:pb-24">
        <OfflinePlanWorkspace />
      </section>
      <Highlights title={COPY.highlightsTitle} items={COPY.highlights} />
      <CtaBanner {...CTA_BANNER} />
    </>
  );
}
