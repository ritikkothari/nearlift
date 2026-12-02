import { Check } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import type { ServicePackage } from "@/constants/content/services";
import { cn } from "@/lib/utils";

export function ServicePackages({ packages }: { packages: readonly ServicePackage[] }) {
  return (
    <Stagger className="grid gap-5 md:grid-cols-3">
      {packages.map((pkg) => (
        <StaggerItem
          key={pkg.title}
          className={cn(
            "relative flex flex-col rounded-lg border bg-surface p-6 shadow-card",
            pkg.badge ? "border-ink" : "border-line",
          )}
        >
          {pkg.badge && (
            <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              {pkg.badge}
            </span>
          )}
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand">{pkg.name}</p>
          <h3 className="mt-2 text-xl font-medium">{pkg.title}</h3>
          <p className="mt-2 text-[15px] text-muted">{pkg.description}</p>
          <ul className="mt-5 space-y-2.5">
            {pkg.features.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-[15px]">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
                {feature}
              </li>
            ))}
          </ul>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
