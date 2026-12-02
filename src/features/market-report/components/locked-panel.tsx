"use client";

import { Lock } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { REPORT_COPY } from "@/constants/content/tools";

interface LockedPanelProps {
  locked: boolean;
  onUnlock: () => void;
  unlockLabel: string;
  children: ReactNode;
}

/** Blurs paid content and overlays an unlock prompt. Content stays out of the a11y tree while locked. */
export function LockedPanel({ locked, onUnlock, unlockLabel, children }: LockedPanelProps) {
  if (!locked) return <>{children}</>;
  return (
    <div className="relative min-h-48">
      <div aria-hidden="true" inert className="pointer-events-none select-none opacity-70 blur-[5px]">
        {children}
      </div>
      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="max-w-xs rounded-lg border border-line bg-surface/95 p-5 text-center shadow-lift">
          <Lock aria-hidden="true" className="mx-auto size-5 text-brand" />
          <p className="mt-2 font-semibold">{REPORT_COPY.lockedLabel}</p>
          <Button size="sm" className="mt-3" onClick={onUnlock}>
            {unlockLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
