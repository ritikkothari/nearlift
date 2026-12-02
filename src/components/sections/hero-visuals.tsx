import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Decorative illustrations for the tool and service page heroes.
// Pure CSS shapes, hidden from assistive tech.

function Stage({ className, chips, children }: { className?: string; chips: readonly string[]; children: ReactNode }) {
  return (
    <div aria-hidden="true" className={cn("relative aspect-[16/11] overflow-hidden rounded-xl", className)}>
      {children}
      {chips.map((chip, i) => (
        <span
          key={chip}
          className={cn(
            "absolute z-10 inline-flex animate-float items-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-lg sm:text-sm",
            ["left-[6%] top-[12%]", "right-[6%] top-[42%] [animation-delay:1.2s]", "left-[10%] bottom-[12%] [animation-delay:2.2s]"][i % 3],
          )}
        >
          <span className={cn("size-2 rounded-full", ["bg-brand", "bg-gold", "bg-sky-strong"][i % 3])} />
          {chip}
        </span>
      ))}
    </div>
  );
}

export function PhoneVisual({ chips }: { chips: readonly string[] }) {
  return (
    <Stage chips={chips} className="bg-[radial-gradient(circle_at_75%_30%,#fde3dd_0,transparent_55%)] bg-surface-soft">
      <div className="absolute left-1/2 top-1/2 h-[78%] w-[34%] min-w-36 -translate-1/2 animate-float rounded-[26px] border-[6px] border-ink bg-white p-3 shadow-lift">
        <div className="mb-2 flex items-center gap-2">
          <span className="size-7 rounded-full bg-[conic-gradient(#e85d4a,#f6b26b,#e85d4a)] shadow-[inset_0_0_0_3px_#fff]" />
          <span className="flex flex-1 flex-col gap-1">
            <b className="h-1.5 w-3/4 rounded bg-ink" />
            <b className="h-1.5 w-1/2 rounded bg-line" />
          </span>
          <span className="rounded bg-brand px-1.5 py-1 text-[9px] font-semibold text-white">Follow</span>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 9 }, (_, i) => (
            <b key={i} className={cn("aspect-square rounded-sm", [0, 5, 7].includes(i) ? "bg-brand" : [1, 8].includes(i) ? "bg-ink" : i % 2 ? "bg-brand-soft" : "bg-sky")} />
          ))}
        </div>
      </div>
    </Stage>
  );
}

export function FlyerVisual({ chips }: { chips: readonly string[] }) {
  return (
    <Stage chips={chips} className="dot-grid bg-sand">
      <div className="absolute left-1/2 top-1/2 h-[64%] w-[30%] min-w-32 -translate-x-[35%] -translate-y-[46%] rotate-6 rounded-md bg-gold/80" />
      <div className="absolute left-1/2 top-1/2 flex h-[64%] w-[30%] min-w-32 -translate-1/2 -rotate-3 flex-col gap-2 rounded-md bg-white p-4 shadow-lift">
        <b className="h-4 w-4/5 rounded bg-ink" />
        <b className="h-1.5 w-full rounded bg-line" />
        <b className="h-1.5 w-2/3 rounded bg-line" />
        <span className="mt-1 self-start rounded bg-brand px-2 py-1 text-[10px] font-bold text-white">10% off</span>
        <div className="mt-auto flex items-end justify-between">
          <b className="size-9 rounded bg-[repeating-linear-gradient(90deg,#14213d_0_4px,transparent_4px_7px),repeating-linear-gradient(0deg,#14213d_0_4px,transparent_4px_7px)] opacity-80" />
          <b className="h-4 w-12 rounded-full bg-brand" />
        </div>
      </div>
    </Stage>
  );
}

export function BrowserVisual({ chips }: { chips: readonly string[] }) {
  return (
    <Stage chips={chips} className="bg-[radial-gradient(circle_at_25%_75%,#dfe8ff_0,transparent_55%)] bg-surface-soft">
      <div className="absolute left-1/2 top-1/2 w-[58%] min-w-56 -translate-1/2 animate-float overflow-hidden rounded-lg bg-white shadow-lift">
        <div className="flex h-6 items-center gap-1.5 bg-sky px-3">
          {[0, 1, 2].map((i) => (
            <i key={i} className="size-2 rounded-full bg-white/80" />
          ))}
          <b className="ml-2 h-2.5 flex-1 rounded-full bg-white" />
        </div>
        <div className="flex flex-col gap-2 p-4">
          <b className="h-3.5 w-3/4 rounded bg-ink" />
          <b className="h-1.5 w-full rounded bg-line" />
          <b className="h-1.5 w-3/5 rounded bg-line" />
          <div className="mt-1 flex items-center gap-2">
            <b className="h-6 w-20 rounded-full bg-brand" />
            <b className="h-6 w-8 rounded-md bg-sky" />
          </div>
          <div className="mt-1 grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <b key={i} className="h-8 rounded-md bg-surface-soft" />
            ))}
          </div>
        </div>
      </div>
    </Stage>
  );
}

export function AdsVisual({ chips }: { chips: readonly string[] }) {
  return (
    <Stage chips={chips} className="bg-[radial-gradient(circle_at_70%_75%,#fde3dd_0,transparent_55%)] bg-surface-soft">
      <div className="absolute left-1/2 top-1/2 w-[56%] min-w-56 -translate-1/2 space-y-2 rounded-lg bg-white p-4 shadow-lift">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-ink">
          <span className="rounded border border-ink px-1">Ad</span> Sponsored
        </div>
        <b className="block h-3 w-4/5 rounded bg-sky-strong" />
        <b className="block h-1.5 w-full rounded bg-line" />
        <b className="block h-1.5 w-2/3 rounded bg-line" />
        <p className="text-xs text-gold">★★★★★</p>
        <div className="flex items-end gap-1.5 pt-2">
          {[30, 45, 38, 60, 72, 90].map((h, i) => (
            <b key={i} className="w-full origin-bottom rounded-t bg-brand/80" style={{ height: `${h * 0.5}px` }} />
          ))}
        </div>
      </div>
    </Stage>
  );
}
