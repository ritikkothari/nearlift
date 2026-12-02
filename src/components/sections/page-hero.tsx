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
    <section className={cn("relative overflow-hidden pb-14 pt-10 sm:pb-20 sm:pt-16", className)}>
      <div className={cn("container-page grid items-center gap-10", visual && "lg:grid-cols-[1fr_1.1fr] lg:gap-14")}>
        <Reveal>
          {eyebrow && <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-brand">{eyebrow}</p>}
          <h1 className="text-[2.6rem] font-medium leading-[1.05] tracking-tight sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{description}</p>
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
                  <Check aria-hidden="true" className="size-4 text-brand" />
                  {point}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
        {visual && <Reveal delay={0.15}>{visual}</Reveal>}
      </div>
    </section>
  );
}
