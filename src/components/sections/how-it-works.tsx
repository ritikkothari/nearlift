import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { HOW_IT_WORKS } from "@/constants/content/home";

export function HowItWorks() {
  return (
    <Section aria-labelledby="how-title">
      <SectionHeading id="how-title" title={HOW_IT_WORKS.title} align="center" />
      <Stagger className="mt-12 grid border-t border-line md:grid-cols-3 md:divide-x md:divide-line">
        {HOW_IT_WORKS.steps.map((step, index) => (
          <StaggerItem key={step.title} className="border-b border-line px-2 py-8 md:border-b-0 md:px-8 md:first:pl-0">
            <span className="font-serif text-5xl font-light text-gold">{index + 1}</span>
            <h3 className="mt-4 text-[1.4rem]">{step.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.description}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
