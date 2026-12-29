import { Plus } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { Section, SectionHeading } from "@/components/ui/section";
import type { FaqItem } from "@/constants/content/faq";
import { faqSchema } from "@/lib/seo/structured-data";

interface FaqSectionProps {
  items: readonly FaqItem[];
  title?: string;
  /** Emit FAQPage structured data (only once per page). */
  withSchema?: boolean;
}

/** Native <details> keeps answers in the HTML for search engines and works without JS. */
export function FaqSection({ items, title = "Frequently asked questions", withSchema = true }: FaqSectionProps) {
  return (
    <Section aria-labelledby="faq-title">
      {withSchema && <JsonLd data={faqSchema(items)} />}
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading id="faq-title" title={title} />
        <Reveal className="divide-y divide-line border-y border-gold-light">
          {items.map((item) => (
            <details key={item.question} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-serif text-xl text-emerald">
                {item.question}
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold-light text-gold transition-transform duration-300 group-open:rotate-45">
                  <Plus aria-hidden="true" className="size-4" />
                </span>
              </summary>
              <p className="pb-5 pr-12 leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
