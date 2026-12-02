"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { COOKIE_BANNER, hasAnyAnalytics } from "@/constants/analytics";
import { ROUTES } from "@/constants/routes";
import { onOpenCookieSettings, setConsent, useConsent } from "./consent-store";

/** Shown until the visitor accepts or declines; reopened from the footer. */
export function CookieBanner() {
  const consent = useConsent();
  const [forcedOpen, setForcedOpen] = useState(false);

  useEffect(() => onOpenCookieSettings(() => setForcedOpen(true)), []);

  if (!hasAnyAnalytics) return null;
  const open = forcedOpen || consent === null;

  const choose = (choice: "granted" | "denied") => {
    setConsent(choice);
    setForcedOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-labelledby="cookie-title"
          aria-describedby="cookie-desc"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-lg border border-line bg-surface p-5 shadow-lift sm:inset-x-6"
          data-print-hide
        >
          <h2 id="cookie-title" className="font-sans text-base font-semibold">
            {COOKIE_BANNER.title}
          </h2>
          <p id="cookie-desc" className="mt-1 text-sm text-muted">
            {COOKIE_BANNER.description}{" "}
            <Link href={ROUTES.privacy} className="font-medium text-ink underline underline-offset-4">
              {COOKIE_BANNER.policyLink}
            </Link>
          </p>
          <div className="mt-4 flex gap-2">
            <Button size="sm" onClick={() => choose("granted")}>
              {COOKIE_BANNER.accept}
            </Button>
            <Button size="sm" variant="secondary" onClick={() => choose("denied")}>
              {COOKIE_BANNER.decline}
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
