"use client";

import { useState } from "react";
import { PAYMENT_LINKS } from "@/constants/content/pricing";
import { REPORT_COPY } from "@/constants/content/tools";
import { trackCheckout } from "@/features/analytics/track";

/**
 * Full-report unlock. With a payment link configured it opens checkout;
 * without one it unlocks a demo preview so the flow can be tested.
 */
export function useUnlock() {
  const [unlocked, setUnlocked] = useState(false);
  const paymentLink = PAYMENT_LINKS.report;

  const unlock = () => {
    trackCheckout("report");
    if (paymentLink) window.open(paymentLink, "_blank", "noopener,noreferrer");
    else setUnlocked(true);
  };

  return {
    unlocked,
    unlock,
    reset: () => setUnlocked(false),
    unlockLabel: paymentLink ? REPORT_COPY.unlockCta : REPORT_COPY.demoUnlockCta,
  };
}
