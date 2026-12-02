import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { HOW_IT_WORKS } from "@/constants/content/home";

export function HowItWorks() {
  return (
    <Section aria-labelledby="how-title">
      <SectionHeading id="how-title" title={HOW_IT_WORKS.title} align="center" />
      <Stagger className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
        {HOW_IT_WORKS.steps.map((step, index) => (
          <StaggerItem key={step.title} className="bg-surface p-7">
            <span className="font-serif text-4xl text-brand">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-4 text-xl font-medium">{step.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.description}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
