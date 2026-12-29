import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import type { AppRoute } from "@/constants/routes";

interface CtaBannerProps {
  title: string;
  description: string;
  cta: { label: string; href: AppRoute };
}

export function CtaBanner({ title, description, cta }: CtaBannerProps) {
  return (
    <section className="container-page py-16 sm:py-24" aria-labelledby="cta-title">
      <Reveal className="emerald-panel relative overflow-hidden rounded-xl border border-[#c9a86b] px-6 py-16 text-center text-cream shadow-emerald sm:px-12">
        <h2 id="cta-title" className="mx-auto max-w-2xl text-[2rem] font-light leading-tight text-cream sm:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-[#cfdcd5]">{description}</p>
        <ButtonLink href={cta.href} variant="gold" size="lg" className="mt-9">
          {cta.label}
        </ButtonLink>
      </Reveal>
    </section>
  );
}
