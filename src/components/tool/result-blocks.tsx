import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { AI_DISCLAIMER, SAMPLE_BADGE } from "@/constants/content/tools";
import type { ResultContext } from "@/features/business-profile/schema";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Title row above every result: business, city, budget, sample badge. */
export function ResultHeader({ title, context, isSample, showBudget = true }: { title: string; context: ResultContext; isSample: boolean; showBudget?: boolean }) {
  const details = [context.city, context.countryName, showBudget && context.budget > 0 ? `${formatMoney(context.budget, context.currency)}/month` : null].filter(Boolean);
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">{context.businessType}</p>
        <h2 className="mt-1 text-3xl font-medium sm:text-4xl">{title}</h2>
        <p className="mt-2 text-muted">{details.join(" · ")}</p>
      </div>
      {isSample && <Badge tone="warning">{SAMPLE_BADGE}</Badge>}
    </header>
  );
}

export function ResultCard({ title, children, className, action }: { title?: string; children: ReactNode; className?: string; action?: ReactNode }) {
  return (
    <section className={cn("rounded-lg border border-line bg-surface p-5 shadow-card sm:p-6", className)}>
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {title && <h3 className="font-sans text-base font-semibold text-ink">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function BulletList({ items, marker = "dot", className }: { items: readonly string[]; marker?: "dot" | "check" | "number"; className?: string }) {
  if (marker === "number") {
    return (
      <ol className={cn("space-y-2.5", className)}>
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
            <span className="grid size-6 shrink-0 place-items-center rounded-md bg-brand-soft text-xs font-semibold text-brand">{i + 1}</span>
            {item}
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ul className={cn("space-y-2", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed">
          <span aria-hidden="true" className={cn("shrink-0", marker === "check" ? "text-brand" : "mt-2.5 size-1.5 rounded-full bg-brand")}>
            {marker === "check" ? "✓" : null}
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line bg-surface-soft px-3 py-1 text-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Disclaimer() {
  return <p className="text-xs leading-relaxed text-muted">{AI_DISCLAIMER}</p>;
}
