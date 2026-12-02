import { AdsVisual } from "@/components/sections/hero-visuals";
import { PageHero } from "@/components/sections/page-hero";
import { ServicePackages } from "@/components/sections/service-packages";
import { JsonLd } from "@/components/seo/json-ld";
import { Section, SectionHeading } from "@/components/ui/section";
import { ADS_FEATURES, ADS_PAGE } from "@/constants/content/services";
import { ROUTES } from "@/constants/routes";
import { PAGE_SEO } from "@/constants/seo";
import { AdsRequestForm } from "@/features/lead-requests/components/ads-request-form";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo/structured-data";

export const metadata = buildMetadata(ROUTES.adsSetup);

const FORM_ANCHOR = "#request";

export default function AdsSetupPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Ads Setup", path: ROUTES.adsSetup }]),
          serviceSchema({
            name: "Google and Instagram ads setup",
            description: PAGE_SEO[ROUTES.adsSetup].description,
            path: ROUTES.adsSetup,
            serviceType: "Online advertising management",
          }),
        ]}
      />
      <PageHero
        eyebrow={ADS_PAGE.eyebrow}
        title={ADS_PAGE.title}
        description={ADS_PAGE.description}
        primaryAction={{ label: ADS_PAGE.primaryCta, href: FORM_ANCHOR }}
        visual={<AdsVisual chips={ADS_PAGE.heroChips} />}
      />
      <Section tone="soft" aria-labelledby="ads-features-title">
        <SectionHeading id="ads-features-title" title={ADS_PAGE.featuresTitle} description={ADS_PAGE.offerNote} />
        <div className="mt-12">
          <ServicePackages packages={ADS_FEATURES} />
        </div>
      </Section>
      <section id="request" aria-label={ADS_PAGE.formTitle} className="container-page scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <AdsRequestForm />
        </div>
      </section>
    </>
  );
}
