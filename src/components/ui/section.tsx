import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const TONES = {
  default: "bg-surface",
  soft: "bg-surface-soft",
  dark: "bg-ink text-white",
} as const;

interface SectionProps extends ComponentProps<"section"> {
  tone?: keyof typeof TONES;
}

export function Section({ tone = "default", className, children, ...props }: SectionProps) {
  return (
    <section className={cn("py-16 sm:py-24", TONES[tone], className)} {...props}>
      <div className="container-page">{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  /** Heading level; the page's h1 lives in the hero. */
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "left", as: Heading = "h2", id, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand">{eyebrow}</p>}
      <Heading id={id} className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
        {title}
      </Heading>
      {description && <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>}
    </div>
  );
}
