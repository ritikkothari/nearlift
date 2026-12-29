import { ArrowRight, Camera, ChartColumn, Globe, Megaphone, StickyNote, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Section, SectionHeading } from "@/components/ui/section";
import { TOOLS_SECTION, type ToolIcon } from "@/constants/content/home";
import { cn } from "@/lib/utils";

const ICONS: Record<ToolIcon, { Icon: LucideIcon; tint: string }> = {
  chart: { Icon: ChartColumn, tint: "bg-[#dff1ea] text-brand" },
  instagram: { Icon: Camera, tint: "bg-[#fde7ef] text-[#b0306a]" },
  globe: { Icon: Globe, tint: "bg-[#e3ecfd] text-sky-strong" },
  megaphone: { Icon: Megaphone, tint: "bg-[#fdece6] text-[#c2502f]" },
  flyer: { Icon: StickyNote, tint: "bg-[#fdf3d3] text-warning" },
};

export function ToolsGrid() {
  return (
    <Section aria-labelledby="tools-title">
      <SectionHeading id="tools-title" title={TOOLS_SECTION.title} description={TOOLS_SECTION.description} />
      <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS_SECTION.tools.map((tool, index) => {
          const { Icon, tint } = ICONS[tool.icon];
          return (
            <StaggerItem key={tool.href} className={index === 0 ? "sm:col-span-2" : undefined}>
              <Link
                href={tool.href}
                className="gold-edge group flex h-full flex-col rounded-lg border border-line bg-surface px-6 py-7 shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-out-expo hover:-translate-y-1 hover:border-gold-light hover:shadow-lift"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className={cn("grid size-13 place-items-center rounded-full border border-gold-light transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105", tint)}>
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  {tool.badge && <Badge tone="brand">{tool.badge}</Badge>}
                </div>
                <h3 className="mt-5 text-[1.4rem]">{tool.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{tool.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold tracking-[0.08em] text-gold">
                  {tool.cta}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
