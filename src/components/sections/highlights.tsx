import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Section, SectionHeading } from "@/components/ui/section";

interface Highlight {
  title: string;
  description: string;
}

export function Highlights({ title, items }: { title: string; items: readonly Highlight[] }) {
  return (
    <Section tone="soft" aria-labelledby="highlights-title">
      <SectionHeading id="highlights-title" title={title} />
      <Stagger className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <StaggerItem key={item.title} className="border-t border-gold-light pt-5">
            <span className="font-serif text-2xl font-light text-gold">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-2 text-[1.4rem]">{item.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.description}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
