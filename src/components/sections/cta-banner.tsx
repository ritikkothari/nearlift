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
      <Reveal className="map-grid relative overflow-hidden rounded-xl bg-ink px-6 py-14 text-center text-white sm:px-12">
        <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-medium leading-tight sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">{description}</p>
        <ButtonLink href={cta.href} size="lg" className="mt-8">
          {cta.label}
        </ButtonLink>
      </Reveal>
    </section>
  );
}
