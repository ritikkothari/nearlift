import { CtaBanner } from "@/components/sections/cta-banner";
import { PhoneVisual } from "@/components/sections/hero-visuals";
import { Highlights } from "@/components/sections/highlights";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { CTA_BANNER } from "@/constants/content/home";
import { TOOL_PAGES } from "@/constants/content/tools";
import { ROUTES } from "@/constants/routes";
import { PAGE_SEO } from "@/constants/seo";
import { InstagramPlanWorkspace } from "@/features/instagram-plan/components/instagram-plan-workspace";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, webAppSchema } from "@/lib/seo/structured-data";

export const metadata = buildMetadata(ROUTES.instagramPlan);

const COPY = TOOL_PAGES.instagramPlan;
const SEO = PAGE_SEO[ROUTES.instagramPlan];

export default function InstagramPlanPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Instagram Plan", path: ROUTES.instagramPlan }]),
          webAppSchema({ name: "NearLift Instagram Plan", description: SEO.description, path: ROUTES.instagramPlan }),
        ]}
      />
      <PageHero eyebrow={COPY.eyebrow} title={COPY.title} description={COPY.description} visual={<PhoneVisual chips={COPY.heroChips} />} />
      <section id="tool" aria-label="Instagram plan tool" className="container-page -mt-4 pb-16 sm:pb-24">
        <InstagramPlanWorkspace />
      </section>
      <Highlights title={COPY.highlightsTitle} items={COPY.highlights} />
      <CtaBanner {...CTA_BANNER} />
    </>
  );
}
