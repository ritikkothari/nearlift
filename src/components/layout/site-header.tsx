"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { HEADER_CTA, MAIN_NAV } from "@/constants/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const SCROLLED_AFTER_PX = 12;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > SCROLLED_AFTER_PX));

  // Close the mobile menu on navigation (adjusting state during render, not in an effect).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  // ...and with Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={cn("sticky top-0 z-40 transition-shadow duration-300", (scrolled || menuOpen) && "shadow-[0_10px_24px_-18px_rgb(15_50_41/0.8)]")}>
      <div className={cn("border-b border-line transition-colors duration-300", scrolled || menuOpen ? "bg-page/95 backdrop-blur-md" : "bg-page")}>
        <div className="container-page flex h-16 items-center justify-between gap-6">
          <Logo />
          <div className="flex items-center gap-2">
            <ButtonLink href={HEADER_CTA.href} size="sm" className="hidden sm:inline-flex">
              {HEADER_CTA.label}
            </ButtonLink>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full text-emerald hover:bg-surface-soft lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Dark emerald tab bar with a champagne edge (desktop) */}
      <nav aria-label="Main" className="emerald-panel hidden border-b border-[#c9a86b] lg:block">
        <ul className="container-page flex items-center justify-center gap-2">
          {MAIN_NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="relative block px-4 py-3.5 text-[12.5px] font-medium uppercase tracking-[0.16em] text-[#cfdcd5] transition-colors hover:text-cream focus-visible:outline-none focus-visible:underline focus-visible:decoration-gold-bright focus-visible:underline-offset-[6px] aria-[current=page]:text-cream"
              >
                {item.label}
                {isActive(item.href) && (
                  <motion.span layoutId="nav-underline" className="absolute inset-x-4 bottom-2 h-[1.5px] bg-gold-bright" />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="emerald-panel overflow-hidden border-b border-[#c9a86b] lg:hidden"
          >
            <ul className="container-page space-y-1 py-4">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex flex-col rounded-xl px-3 py-2.5 hover:bg-white/5 aria-[current=page]:bg-white/10"
                  >
                    <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-cream">{item.label}</span>
                    {item.description && <span className="text-sm text-[#b9c9c2]">{item.description}</span>}
                  </Link>
                </li>
              ))}
              <li className="pt-2 sm:hidden">
                <ButtonLink href={HEADER_CTA.href} variant="gold" className="w-full">
                  {HEADER_CTA.label}
                </ButtonLink>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
