"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

const LENIS_OPTIONS = {
  lerp: 0.1,
  duration: 1.15,
  smoothWheel: true,
  anchors: { offset: -88 },
} as const;

/** Jump to the top when the route changes (Lenis keeps its own scroll position). */
function ScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();
  useEffect(() => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);
  return null;
}

/**
 * Lenis smooth scrolling + site-wide motion settings.
 * Both are turned off for visitors who prefer reduced motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.6 }}>
      {prefersReducedMotion ? (
        children
      ) : (
        <ReactLenis root options={LENIS_OPTIONS}>
          <ScrollReset />
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  );
}
