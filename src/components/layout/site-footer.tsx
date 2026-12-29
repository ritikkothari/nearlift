import Link from "next/link";
import { FOOTER_NAV } from "@/constants/navigation";
import { SITE } from "@/constants/site";
import { AI_DISCLAIMER } from "@/constants/content/tools";
import { CookieSettingsButton } from "@/features/analytics/cookie-settings-button";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-gold bg-[linear-gradient(180deg,#123f35,#0c2a23)] text-[#b9c9c2]">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Logo tone="dark" />
          <p className="mt-3 font-serif text-lg italic text-gold-light">{SITE.tagline}</p>
          {SITE.contactEmail && (
            <a
              href={`mailto:${SITE.contactEmail}`}
              className="mt-4 inline-block text-sm text-cream underline decoration-gold underline-offset-4 hover:text-mint"
            >
              {SITE.contactEmail}
            </a>
          )}
        </div>
        {FOOTER_NAV.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gold-bright">{group.title}</h2>
            <ul className="mt-4 space-y-3">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[12px] uppercase tracking-[0.14em] text-[#c9dcd5] transition-colors hover:text-mint"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container-page border-t border-white/10 py-6">
        <p className="text-xs leading-relaxed text-[#9cb8ae]">{AI_DISCLAIMER}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#9cb8ae]">
          <p translate="no">
            © {SITE.copyrightYear} {SITE.name}. All rights reserved.
          </p>
          <CookieSettingsButton />
        </div>
      </div>
    </footer>
  );
}
