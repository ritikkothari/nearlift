"use client";

import { Check } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { getCountry } from "@/constants/countries";
import { PRICING_PLANS, PRICING_SECTION, type PlanId } from "@/constants/content/pricing";
import { LOCAL_PRICES, PRICE_FALLBACK_CURRENCY } from "@/constants/local-prices";
import { useDetectedCountry } from "@/hooks/use-detected-country";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export function usePlanPrice() {
  const country = getCountry(useDetectedCountry());
  const currency = country && LOCAL_PRICES[country.currency] ? country.currency : PRICE_FALLBACK_CURRENCY;
  const [report, monthly] = LOCAL_PRICES[currency]!;
  return (plan: PlanId) => (plan === "free" ? PRICING_SECTION.freeLabel : formatPrice(plan === "report" ? report : monthly, currency));
}

export function PricingPlans({ className }: { className?: string }) {
  const priceFor = usePlanPrice();

  return (
    <Stagger className={cn("grid gap-5 lg:grid-cols-3", className)}>
      {PRICING_PLANS.map((plan) => (
        <StaggerItem
          key={plan.id}
          className={cn(
            "emerald-panel relative flex flex-col rounded-lg border px-7 py-9 text-cream shadow-emerald transition-transform duration-300 ease-out-expo hover:-translate-y-1",
            plan.featured ? "border-[#c9a86b] ring-1 ring-[#c9a86b]/35" : "border-emerald-deep",
          )}
        >
          {plan.featured && (
            <span className="mb-3 w-fit rounded-full border border-gold-light/35 bg-gold-light/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
              {PRICING_SECTION.featuredBadge}
            </span>
          )}
          <h3 className="text-2xl text-cream">{plan.name}</h3>
          <p className="mt-1 text-sm text-[#cfdcd5]">{plan.description}</p>
          <p className="mt-6 font-serif text-[2.6rem] font-light leading-none tracking-tight text-cream" suppressHydrationWarning>
            {priceFor(plan.id)}
            {plan.period && <span className="ml-1.5 font-sans text-sm font-medium text-[#cfdcd5]">{plan.period}</span>}
          </p>
          <ul className="mt-6 flex-1 space-y-2.5">
            {plan.features.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-[15px] text-cream">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold-bright" />
                {feature}
              </li>
            ))}
          </ul>
          <ButtonLink href={plan.cta.href} variant={plan.featured ? "gold" : "outline-light"} className="mt-7 w-full">
            {plan.cta.label}
          </ButtonLink>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
