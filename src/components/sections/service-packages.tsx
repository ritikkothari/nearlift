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
            "emerald-panel relative flex flex-col rounded-lg border px-7 py-8 text-cream shadow-emerald",
            pkg.badge ? "border-[#c9a86b] ring-1 ring-[#c9a86b]/35" : "border-emerald-deep",
          )}
        >
          {pkg.badge && (
            <span className="mb-3 w-fit rounded-full border border-gold-light/35 bg-gold-light/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
              {pkg.badge}
            </span>
          )}
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gold-light">{pkg.name}</p>
          <h3 className="mt-2 text-2xl text-cream">{pkg.title}</h3>
          <p className="mt-2 text-[15px] text-[#cfdcd5]">{pkg.description}</p>
          <ul className="mt-5 space-y-2.5">
            {pkg.features.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-[15px] text-cream">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold-bright" />
                {feature}
              </li>
            ))}
          </ul>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
