import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";
import { MAIN_NAV } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="container-page flex-1 py-24 text-center">
        <p className="font-serif text-7xl text-brand">404</p>
        <h1 className="mt-4 text-4xl font-medium">We couldn&apos;t find that page</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">It may have moved. Try one of these instead:</p>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {MAIN_NAV.map((item) => (
            <li key={item.href}>
              <ButtonLink href={item.href} variant="secondary" size="sm">
                {item.label}
              </ButtonLink>
            </li>
          ))}
        </ul>
        <ButtonLink href={ROUTES.home} className="mt-8">
          Back to home
        </ButtonLink>
      </main>
      <SiteFooter />
    </>
  );
}
