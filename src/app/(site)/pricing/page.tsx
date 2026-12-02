import { CtaBanner } from "@/components/sections/cta-banner";
import { FaqSection } from "@/components/sections/faq-section";
import { PricingPlans } from "@/components/sections/pricing-plans";
import { JsonLd } from "@/components/seo/json-ld";
import { Section, SectionHeading } from "@/components/ui/section";
import { FAQ } from "@/constants/content/faq";
import { CTA_BANNER } from "@/constants/content/home";
import { PRICING_SECTION } from "@/constants/content/pricing";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata = buildMetadata(ROUTES.pricing);

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Pricing", path: ROUTES.pricing }])} />
      <Section className="pt-12 sm:pt-16">
        <SectionHeading
          as="h1"
          eyebrow={PRICING_SECTION.eyebrow}
          title={PRICING_SECTION.title}
          description={PRICING_SECTION.description}
          align="center"
        />
        <PricingPlans className="mt-14" />
      </Section>
      <FaqSection items={FAQ} />
      <CtaBanner {...CTA_BANNER} />
    </>
  );
}
