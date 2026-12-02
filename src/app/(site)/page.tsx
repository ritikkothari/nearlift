import { Marquee } from "@/components/motion/marquee";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroMap } from "@/components/sections/hero-map";
import { HowItWorks } from "@/components/sections/how-it-works";
import { PageHero } from "@/components/sections/page-hero";
import { PricingPlans } from "@/components/sections/pricing-plans";
import { ToolsGrid } from "@/components/sections/tools-grid";
import { Section, SectionHeading } from "@/components/ui/section";
import { MARQUEE_BUSINESS_TYPES } from "@/constants/business-types";
import { FAQ } from "@/constants/content/faq";
import { CTA_BANNER, HOME_HERO, MARQUEE_TITLE } from "@/constants/content/home";
import { PRICING_SECTION } from "@/constants/content/pricing";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata(ROUTES.home);

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow={HOME_HERO.eyebrow}
        title={HOME_HERO.title}
        description={HOME_HERO.description}
        primaryAction={HOME_HERO.primaryCta}
        secondaryAction={HOME_HERO.secondaryCta}
        trustPoints={HOME_HERO.trustPoints}
        visual={<HeroMap chips={HOME_HERO.mapChips} hint={HOME_HERO.mapHint} />}
      />

      <section aria-label={MARQUEE_TITLE} className="border-y border-line py-7">
        <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-muted">{MARQUEE_TITLE}</p>
        <Marquee items={MARQUEE_BUSINESS_TYPES} />
      </section>

      <HowItWorks />
      <ToolsGrid />

      <Section aria-labelledby="pricing-title">
        <SectionHeading
          id="pricing-title"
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
