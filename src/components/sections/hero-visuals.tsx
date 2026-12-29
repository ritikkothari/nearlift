import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Decorative hero scenes for the tool and service pages, matching the
// NearLift design: wide "gallery print" frames with bright illustrations.
// Pure CSS shapes, hidden from assistive tech.

const CHIP_POSITIONS = [
  "left-[4%] top-[8%]",
  "right-[4%] bottom-[22%] [animation-delay:1.2s]",
  "left-[5%] bottom-[8%] [animation-delay:2.2s]",
] as const;

interface StageProps {
  className?: string;
  chips: readonly string[];
  chipDots: readonly [string, string, string];
  children: ReactNode;
}

function Stage({ className, chips, chipDots, children }: StageProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("gallery-frame relative aspect-[4/3] overflow-hidden rounded-[28px] sm:aspect-[16/9] lg:aspect-[21/9]", className)}
    >
      {children}
      {chips.map((chip, i) => (
        <span
          key={chip}
          className={cn(
            "absolute z-20 inline-flex animate-float items-center gap-2 whitespace-nowrap rounded-full border border-gold-light bg-white px-3.5 py-2 text-xs font-medium tracking-[0.02em] text-navy shadow-lg sm:text-sm",
            CHIP_POSITIONS[i % CHIP_POSITIONS.length],
          )}
        >
          <span className={cn("size-2 rounded-full", chipDots[i % chipDots.length])} />
          {chip}
        </span>
      ))}
    </div>
  );
}

/** Small floating card used across scenes. */
function FloatCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("absolute rounded-xl border border-[#e3e7ef] bg-white p-2.5 shadow-[0_18px_32px_-18px_rgb(20_33_61/0.45)]", className)}>
      {children}
    </div>
  );
}

const Bar = ({ className }: { className?: string }) => <b className={cn("block h-1.5 rounded", className)} />;

const IG_GRID = ["#f58529", "#dd2a7b", "#8134af", "#515bd4", "#feda75", "#22c1c3", "#ff6f61", "#7fd1b6", "#fd1d1d"] as const;

export function PhoneVisual({ chips }: { chips: readonly string[] }) {
  return (
    <Stage
      chips={chips}
      chipDots={["bg-[#e1306c]", "bg-[#f58529]", "bg-[#8134af]"]}
      className="bg-[radial-gradient(circle_at_18%_22%,#ffd3e6_0,transparent_45%),radial-gradient(circle_at_85%_78%,#ffe2bf_0,transparent_50%),radial-gradient(circle_at_80%_15%,#e6dcff_0,transparent_40%)] bg-[#fff6fa]"
    >
      {/* phone */}
      <div className="absolute left-1/2 top-1/2 z-10 h-[82%] max-h-80 w-[30%] min-w-36 max-w-52 -translate-1/2 animate-float rounded-[26px] border-[6px] border-[#2b1b3d] bg-white p-3 shadow-[0_24px_44px_-20px_rgb(43_27_61/0.5)]">
        <div className="mb-2 flex items-center gap-2">
          <span className="size-7 shrink-0 rounded-full bg-[conic-gradient(#f58529,#dd2a7b,#8134af,#515bd4,#f58529)] shadow-[inset_0_0_0_3px_#fff]" />
          <span className="flex flex-1 flex-col gap-1">
            <Bar className="w-3/4 bg-[#2b1b3d]" />
            <Bar className="w-1/2 bg-[#ece6f2]" />
          </span>
          <span className="rounded bg-[#e1306c] px-1.5 py-1 text-[9px] font-semibold text-white">Follow</span>
        </div>
        <div className="mb-2 flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <b key={i} className="h-3.5 flex-1 rounded bg-[#f6f1f8]" />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1">
          {IG_GRID.map((color) => (
            <b key={color} className="aspect-square rounded-sm" style={{ background: color }} />
          ))}
        </div>
      </div>
      {/* reel */}
      <FloatCard className="right-[9%] top-[16%] hidden w-32 rotate-[5deg] sm:block">
        <div className="relative grid h-28 place-items-center overflow-hidden rounded-lg bg-[linear-gradient(160deg,#8134af,#dd2a7b_55%,#f58529)]">
          <i className="absolute right-3 top-3 size-5 rounded-full bg-[#feda75]" />
          <span className="grid size-6 place-items-center rounded-full bg-white/90 text-[10px] text-[#e1306c]">▶</span>
        </div>
        <Bar className="mt-2 w-4/5 bg-[#2b1b3d]" />
        <Bar className="mt-1.5 w-1/2 bg-[#ece6f2]" />
      </FloatCard>
      {/* caption */}
      <FloatCard className="left-[9%] top-[40%] hidden w-36 -rotate-[4deg] sm:flex sm:gap-2">
        <i className="size-6 shrink-0 rounded-full bg-[linear-gradient(135deg,#feda75,#dd2a7b)]" />
        <span className="flex flex-1 flex-col gap-1.5">
          <Bar className="bg-[#2b1b3d]" />
          <Bar className="w-3/5 bg-[#ece6f2]" />
        </span>
      </FloatCard>
      {/* notifications */}
      <span className="absolute right-[24%] top-[8%] z-10 hidden animate-float items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#2b1b3d] shadow-lg [animation-delay:0.6s] md:inline-flex">
        <span className="text-[#e1306c]">♥</span> New follower
      </span>
      <span className="absolute bottom-[7%] right-[24%] z-10 hidden animate-float items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#2b1b3d] shadow-lg [animation-delay:1.8s] md:inline-flex">
        <span className="size-2 rounded-full bg-[#8134af]" /> Saved
      </span>
    </Stage>
  );
}

export function BrowserVisual({ chips }: { chips: readonly string[] }) {
  return (
    <Stage
      chips={chips}
      chipDots={["bg-[#ea4335]", "bg-[#2b5fd9]", "bg-[#ff8a00]"]}
      className="bg-[radial-gradient(circle_at_22%_78%,#d4e6ff_0,transparent_50%),radial-gradient(circle_at_82%_18%,#fff0b8_0,transparent_45%)] bg-[#f6f9ff]"
    >
      {/* Google search bar */}
      <div className="absolute left-1/2 top-[7%] z-10 hidden h-9 w-64 -translate-x-[60%] items-center gap-2 rounded-full border border-[#e3e7ef] bg-white px-4 shadow-[0_12px_24px_-16px_rgb(20_33_61/0.45)] sm:flex">
        <span className="text-sm text-[#1d2b5c]">⌕</span>
        <b className="h-1.5 w-3/5 rounded bg-[#dbe1ec]" />
        <i className="h-3.5 w-px animate-pulse bg-[#ea4335]" />
      </div>
      {/* browser */}
      <div className="absolute left-[45%] top-[56%] z-[5] w-[52%] min-w-60 max-w-sm -translate-1/2 animate-float overflow-hidden rounded-xl bg-white shadow-[0_24px_44px_-20px_rgb(29_43_92/0.45)]">
        <div className="flex h-6 items-center gap-1.5 bg-[#2b5fd9] px-3">
          {[0, 1, 2].map((i) => (
            <i key={i} className="size-2 rounded-full bg-white/70" />
          ))}
          <b className="ml-2 h-2.5 flex-1 rounded-full bg-white/90" />
        </div>
        <div className="p-3.5">
          <div className="mb-3 flex gap-2">
            <Bar className="w-10 bg-[#1d2b5c]" />
            {[0, 1, 2].map((i) => (
              <Bar key={i} className="w-7 bg-[#e3e7ef]" />
            ))}
          </div>
          <div className="flex gap-3">
            <div className="flex flex-1 flex-col gap-2">
              <b className="h-3 w-full rounded bg-[#1d2b5c]" />
              <b className="h-3 w-2/3 rounded bg-[#1d2b5c]" />
              <Bar className="bg-[#e3e7ef]" />
              <Bar className="w-3/4 bg-[#e3e7ef]" />
              <span className="mt-1 w-fit rounded-full bg-[#ff8a00] px-3 py-1 text-[10px] font-semibold text-white">Book now</span>
            </div>
            <div className="relative h-24 w-28 overflow-hidden rounded-lg bg-[linear-gradient(180deg,#8ec5ff,#cfe6ff)]">
              <i className="absolute right-3 top-3 size-5 rounded-full bg-sun" />
              <i className="absolute -bottom-6 -left-4 h-14 w-24 rounded-[50%] bg-[#3ddc97]" />
              <i className="absolute -bottom-8 -right-6 h-14 w-24 rounded-[50%] bg-[#1fa36b]" />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {["#ffe3ec", "#e3f6ff", "#fff3cc"].map((color) => (
              <b key={color} className="h-7 rounded-md" style={{ background: color }} />
            ))}
          </div>
        </div>
      </div>
      {/* Google Business card */}
      <FloatCard className="right-[5%] top-[18%] hidden w-40 md:block">
        <div className="flex items-center gap-1.5">
          <span className="text-sm text-[#ea4335]">●</span>
          <Bar className="w-3/4 bg-[#1d2b5c]" />
        </div>
        <p className="mt-1.5 text-xs text-sun">★★★★★</p>
        <Bar className="mt-1 bg-[#e3e7ef]" />
        <Bar className="mt-1.5 w-2/3 bg-[#e3e7ef]" />
      </FloatCard>
      {/* mobile */}
      <div className="absolute bottom-[6%] right-[12%] z-10 hidden h-36 w-20 flex-col gap-1.5 rounded-2xl border-4 border-[#1d2b5c] bg-white p-2 pt-4 shadow-lg md:flex">
        <Bar className="bg-[#1d2b5c]" />
        <Bar className="w-2/3 bg-[#e3e7ef]" />
        <span className="mt-auto rounded-full bg-[#ff8a00] py-1 text-center text-[9px] font-semibold text-white">Call</span>
      </div>
    </Stage>
  );
}

export function AdsVisual({ chips }: { chips: readonly string[] }) {
  return (
    <Stage
      chips={chips}
      chipDots={["bg-tangerine", "bg-violet", "bg-[#00b894]"]}
      className="bg-[radial-gradient(circle_at_75%_78%,#ffdccb_0,transparent_50%),radial-gradient(circle_at_15%_20%,#d6f5ee_0,transparent_45%),radial-gradient(circle_at_88%_12%,#e8e2ff_0,transparent_40%)] bg-[#fffaf6]"
    >
      {/* Google search ad */}
      <div className="absolute left-[30%] top-[46%] z-10 w-[44%] min-w-56 max-w-xs -translate-1/2 animate-float space-y-2 rounded-xl bg-white p-4 shadow-[0_24px_44px_-20px_rgb(31_31_58/0.45)]">
        <div className="flex items-center gap-2">
          <span className="rounded bg-tangerine px-1.5 py-0.5 text-[10px] font-bold text-white">Ad</span>
          <Bar className="w-1/2 bg-[#e3e7ef]" />
        </div>
        <b className="block h-3 w-4/5 rounded bg-[#1f1f3a]" />
        <Bar className="bg-[#e3e7ef]" />
        <Bar className="w-2/3 bg-[#e3e7ef]" />
        <div className="flex items-center justify-between pt-1">
          <b className="h-5 w-16 rounded-full bg-tangerine" />
          <span className="text-xs text-sun">★★★★★</span>
        </div>
      </div>
      {/* Instagram sponsored */}
      <FloatCard className="right-[6%] top-[8%] hidden w-40 md:block">
        <div className="mb-2 flex items-center gap-1.5">
          <i className="size-5 rounded-full bg-[conic-gradient(#f58529,#dd2a7b,#8134af,#515bd4,#f58529)]" />
          <Bar className="w-1/3 bg-[#1f1f3a]" />
          <span className="ml-auto text-[9px] text-muted">Sponsored</span>
        </div>
        <div className="relative h-24 overflow-hidden rounded-lg bg-sun">
          <i className="absolute -left-4 top-6 size-16 rounded-full bg-tangerine" />
          <i className="absolute -right-3 -top-3 size-14 rounded-full bg-violet" />
        </div>
        <div className="mt-2 flex items-center justify-between rounded-md bg-violet px-2 py-1 text-[10px] font-semibold text-white">
          Learn more <span>›</span>
        </div>
      </FloatCard>
      {/* results */}
      <div className="absolute bottom-[9%] left-[6%] hidden h-24 items-end gap-2 sm:flex">
        {[
          ["h-[40%]", "bg-sun"],
          ["h-[58%]", "bg-[#ffa94d]"],
          ["h-[78%]", "bg-tangerine"],
          ["h-full", "bg-violet"],
        ].map(([height, color]) => (
          <i key={color} className={cn("w-5 rounded-t-md", height, color)} />
        ))}
      </div>
      <FloatCard className="bottom-[8%] right-[8%] hidden w-40 sm:block">
        <div className="mb-1 flex items-center justify-between">
          <Bar className="w-3/5 bg-[#1f1f3a]" />
          <span className="text-sm font-bold text-[#00b894]">↑</span>
        </div>
        <svg viewBox="0 0 120 40" className="block h-auto w-full">
          <polyline points="0,34 20,30 40,32 60,22 80,18 100,10 120,4 120,40 0,40" fill="rgb(0 184 148 / 0.15)" />
          <polyline points="0,34 20,30 40,32 60,22 80,18 100,10 120,4" fill="none" stroke="#00b894" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </FloatCard>
    </Stage>
  );
}

function Pin({ className }: { className: string }) {
  return <i className={cn("absolute -top-2 left-1/2 z-10 size-4 -translate-x-1/2 rounded-full shadow-md", className)} />;
}

export function FlyerVisual({ chips }: { chips: readonly string[] }) {
  return (
    <Stage chips={chips} chipDots={["bg-tangerine", "bg-violet", "bg-[#ffb000]"]} className="dot-grid bg-sand">
      {/* polaroid */}
      <div className="absolute left-[10%] top-[24%] hidden w-28 -rotate-[7deg] bg-white p-2 pb-6 shadow-[0_16px_28px_-16px_rgb(20_33_61/0.5)] sm:block">
        <Pin className="bg-[radial-gradient(circle_at_35%_35%,#9fc2ff,#2b5fd9_60%,#1d2b5c)]" />
        <div className="relative h-20 overflow-hidden bg-[linear-gradient(180deg,#8ec5ff,#cfe6ff)]">
          <i className="absolute right-3 top-3 size-4 rounded-full bg-sun" />
          <i className="absolute -bottom-6 -left-4 h-12 w-20 rounded-[50%] bg-[#3ddc97]" />
          <i className="absolute -bottom-7 -right-5 h-12 w-20 rounded-[50%] bg-[#1fa36b]" />
        </div>
      </div>
      {/* flyer */}
      <div className="absolute left-[42%] top-1/2 z-10 flex h-[74%] max-h-72 w-[28%] min-w-36 max-w-48 -translate-1/2 -rotate-3 flex-col gap-2 bg-white p-4 pt-5 shadow-lift">
        <Pin className="bg-[radial-gradient(circle_at_35%_35%,#ff9d8f,#ff3b30_60%,#b3261e)]" />
        <span className="font-serif text-base font-semibold leading-tight text-tangerine">Grand opening</span>
        <b className="h-3 w-4/5 rounded bg-violet" />
        <Bar className="w-full bg-[#ece6dc]" />
        <Bar className="w-2/3 bg-[#ece6dc]" />
        <Bar className="w-full bg-[#ece6dc]" />
        <div className="mt-auto flex items-end justify-between">
          <b className="size-9 bg-[repeating-linear-gradient(90deg,#16211e_0_4px,transparent_4px_7px),repeating-linear-gradient(0deg,#16211e_0_4px,transparent_4px_7px)] opacity-80" />
          <b className="h-4 w-12 rounded-full bg-[#ffb000]" />
        </div>
      </div>
      {/* business card */}
      <div className="absolute right-[8%] top-[12%] hidden h-20 w-36 rotate-6 flex-col gap-1.5 rounded-md bg-violet p-3.5 shadow-lg md:flex">
        <Pin className="bg-[radial-gradient(circle_at_35%_35%,#9fc2ff,#2b5fd9_60%,#1d2b5c)]" />
        <b className="h-2 w-3/4 rounded bg-white" />
        <b className="h-1 w-5/6 rounded bg-white/40" />
        <b className="h-1 w-1/2 rounded bg-white/40" />
      </div>
      {/* coupon */}
      <div className="absolute bottom-[18%] right-[10%] hidden w-36 -rotate-[5deg] flex-col gap-1 rounded-lg border-2 border-dashed border-tangerine bg-white px-3 pb-2.5 pt-4 text-center shadow-lg sm:flex">
        <Pin className="bg-[radial-gradient(circle_at_35%_35%,#fff0a0,#ffc400_60%,#c79100)]" />
        <span className="font-serif text-xl font-semibold text-tangerine">10% off</span>
        <span className="text-[10px] text-muted">Show this coupon</span>
      </div>
      {/* event ticket */}
      <div className="absolute bottom-[7%] left-[46%] hidden h-14 w-40 rotate-3 flex-col justify-center gap-1.5 rounded-md bg-tangerine px-3.5 shadow-lg lg:flex">
        <b className="h-1.5 w-2/3 rounded bg-white" />
        <b className="h-1.5 w-1/2 rounded bg-white/40" />
        <i className="absolute inset-y-0 right-9 border-l-2 border-dashed border-white/40" />
      </div>
    </Stage>
  );
}
