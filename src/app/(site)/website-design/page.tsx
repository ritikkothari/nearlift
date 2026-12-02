import { BrowserVisual } from "@/components/sections/hero-visuals";
import { PageHero } from "@/components/sections/page-hero";
import { ServicePackages } from "@/components/sections/service-packages";
import { JsonLd } from "@/components/seo/json-ld";
import { Section, SectionHeading } from "@/components/ui/section";
import { WEBSITE_PACKAGES, WEBSITE_PAGE } from "@/constants/content/services";
import { ROUTES } from "@/constants/routes";
import { PAGE_SEO } from "@/constants/seo";
import { WebsiteRequestForm } from "@/features/lead-requests/components/website-request-form";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo/structured-data";

export const metadata = buildMetadata(ROUTES.websiteDesign);

const FORM_ANCHOR = "#request";

export default function WebsiteDesignPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Website Design", path: ROUTES.websiteDesign }]),
          serviceSchema({
            name: "Website design for local businesses",
            description: PAGE_SEO[ROUTES.websiteDesign].description,
            path: ROUTES.websiteDesign,
            serviceType: "Web design",
          }),
        ]}
      />
      <PageHero
        eyebrow={WEBSITE_PAGE.eyebrow}
        title={WEBSITE_PAGE.title}
        description={WEBSITE_PAGE.description}
        primaryAction={{ label: WEBSITE_PAGE.primaryCta, href: FORM_ANCHOR }}
        visual={<BrowserVisual chips={WEBSITE_PAGE.heroChips} />}
      />
      <Section tone="soft" aria-labelledby="packages-title">
        <SectionHeading id="packages-title" title={WEBSITE_PAGE.packagesTitle} description={WEBSITE_PAGE.packagesNote} />
        <div className="mt-12">
          <ServicePackages packages={WEBSITE_PACKAGES} />
        </div>
      </Section>
      <section id="request" aria-label={WEBSITE_PAGE.formTitle} className="container-page scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <WebsiteRequestForm />
        </div>
      </section>
    </>
  );
}
