import Link from "next/link";
import { FOOTER_NAV } from "@/constants/navigation";
import { SITE } from "@/constants/site";
import { AI_DISCLAIMER } from "@/constants/content/tools";
import { CookieSettingsButton } from "@/features/analytics/cookie-settings-button";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-surface-soft">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-3 text-sm text-muted">{SITE.tagline}.</p>
          {SITE.contactEmail && (
            <a href={`mailto:${SITE.contactEmail}`} className="mt-4 inline-block text-sm font-medium text-ink underline decoration-brand underline-offset-4">
              {SITE.contactEmail}
            </a>
          )}
        </div>
        {FOOTER_NAV.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="font-sans text-sm font-semibold text-ink">{group.title}</h2>
            <ul className="mt-3 space-y-2.5">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container-page border-t border-line py-6">
        <p className="text-xs leading-relaxed text-muted">{AI_DISCLAIMER}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
          <p>
            © {SITE.copyrightYear} {SITE.name}. All rights reserved.
          </p>
          <CookieSettingsButton />
        </div>
      </div>
    </footer>
  );
}
