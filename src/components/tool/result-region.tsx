"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useRef, type ReactNode } from "react";
import { Spinner } from "@/components/ui/spinner";

const SCROLL_OFFSET = -96;

interface ResultRegionProps {
  pending: boolean;
  loadingText: string;
  /** Changes whenever a new result is shown, to replay the entrance animation. */
  resultKey: string | null;
  children: ReactNode;
}

/** Live region for tool output: announces loading, animates new results in and scrolls to them. */
export function ResultRegion({ pending, loadingText, resultKey, children }: ResultRegionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const el = ref.current;
    if (!el || (!pending && !resultKey)) return;
    const frame = requestAnimationFrame(() => {
      if (lenis) lenis.scrollTo(el, { offset: SCROLL_OFFSET });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
      if (!pending) el.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
    // Scroll when loading starts or a new result arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending, resultKey]);

  return (
    <div ref={ref} tabIndex={-1} className="scroll-mt-28 outline-none">
      <p aria-live="polite" className="sr-only">
        {pending ? loadingText : ""}
      </p>
      <AnimatePresence mode="wait">
        {pending ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-10 flex items-center justify-center gap-3 rounded-lg border border-dashed border-line-strong p-10 text-muted"
          >
            <Spinner className="size-5 text-brand" />
            {loadingText}
          </motion.div>
        ) : resultKey ? (
          <motion.div key={resultKey} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-12">
            {children}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
