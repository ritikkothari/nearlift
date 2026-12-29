import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import type { AppRoute } from "@/constants/routes";
import { cn } from "@/lib/utils";

interface HeroAction {
  label: string;
  href: AppRoute | `#${string}`;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  trustPoints?: readonly string[];
  /** Illustration shown beside (desktop) or below (mobile) the text. */
  visual?: ReactNode;
  className?: string;
}

/** The top of every page. Holds the page's single <h1>. */
export function PageHero({ eyebrow, title, description, primaryAction, secondaryAction, trustPoints, visual, className }: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden pb-12 pt-12 sm:pb-16 sm:pt-16", className)}>
      <div className="container-page">
        <Reveal>
          {eyebrow && (
            <p className="eyebrow mb-5 inline-block border-b border-gold pb-1.5 tracking-[0.2em]">{eyebrow}</p>
          )}
          <h1 className="max-w-[18ch] text-[2.7rem] font-light leading-[1.04] sm:text-6xl lg:text-[4.75rem]">{title}</h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-[1.75] text-muted sm:text-lg">{description}</p>
          {(primaryAction || secondaryAction) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {primaryAction && (
                <ButtonLink href={primaryAction.href} size="lg">
                  {primaryAction.label}
                </ButtonLink>
              )}
              {secondaryAction && (
                <ButtonLink href={secondaryAction.href} variant="secondary" size="lg">
                  {secondaryAction.label}
                </ButtonLink>
              )}
            </div>
          )}
          {trustPoints && (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-1.5">
                  <Check aria-hidden="true" className="size-4 text-gold" />
                  {point}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
        {visual && (
          <Reveal delay={0.15} className="mt-10 sm:mt-12">
            {visual}
          </Reveal>
        )}
      </div>
    </section>
  );
}
