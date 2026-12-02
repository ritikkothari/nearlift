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
            "relative flex flex-col rounded-lg border bg-surface p-7 transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-lift",
            plan.featured ? "border-ink shadow-lift" : "border-line shadow-card",
          )}
        >
          {plan.featured && (
            <span className="absolute -top-3 left-7 rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              {PRICING_SECTION.featuredBadge}
            </span>
          )}
          <h3 className="text-xl font-medium">{plan.name}</h3>
          <p className="mt-1 text-sm text-muted">{plan.description}</p>
          <p className="mt-5 font-serif text-4xl font-medium tracking-tight" suppressHydrationWarning>
            {priceFor(plan.id)}
            {plan.period && <span className="ml-1.5 font-sans text-sm font-medium text-muted">{plan.period}</span>}
          </p>
          <ul className="mt-6 flex-1 space-y-2.5">
            {plan.features.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-[15px]">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
                {feature}
              </li>
            ))}
          </ul>
          <ButtonLink href={plan.cta.href} variant={plan.featured ? "primary" : "secondary"} className="mt-7 w-full">
            {plan.cta.label}
          </ButtonLink>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
