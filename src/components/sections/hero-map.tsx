"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useCallback, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

// Positions are percentages of the map; each dot is a customer.
const DOT_COLORS = {
  mint: "bg-mint shadow-[0_0_0_4px_rgb(127_209_182/0.18)]",
  sun: "bg-sun shadow-[0_0_0_4px_rgb(255_210_63/0.22)]",
  rose: "bg-rose shadow-[0_0_0_4px_rgb(255_111_145/0.22)]",
  sky: "bg-[#7cb8ff] shadow-[0_0_0_4px_rgb(124_184_255/0.22)]",
  orange: "bg-[#ffa94d] shadow-[0_0_0_4px_rgb(255_169_77/0.22)]",
} as const;

const CUSTOMER_DOTS: ReadonlyArray<{ x: number; y: number; color: keyof typeof DOT_COLORS }> = [
  { x: 10, y: 30, color: "mint" }, { x: 26, y: 72, color: "sun" }, { x: 40, y: 18, color: "rose" },
  { x: 74, y: 26, color: "sky" }, { x: 88, y: 58, color: "mint" }, { x: 62, y: 80, color: "orange" },
  { x: 18, y: 52, color: "sun" }, { x: 93, y: 16, color: "rose" }, { x: 48, y: 86, color: "sky" },
];
const CHIP_DOTS = ["bg-mint", "bg-sun", "bg-rose"] as const;

const CHIP_POSITIONS = ["left-[5%] top-[12%]", "right-[5%] top-[38%]", "left-[12%] bottom-[12%]"] as const;
const MAX_ADDED_DOTS = 14;
const PARALLAX_PX = 14;

interface AddedDot {
  id: number;
  x: number;
  y: number;
}

interface HeroMapProps {
  chips: readonly string[];
  hint: string;
  className?: string;
}

/** Decorative city map: parallax on pointer move, click or Enter adds a customer. */
export function HeroMap({ chips, hint, className }: HeroMapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const [added, setAdded] = useState<AddedDot[]>([]);
  const [count, setCount] = useState(0);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 18 });
  const sy = useSpring(py, { stiffness: 120, damping: 18 });
  const chipX = useTransform(sx, (v) => v * PARALLAX_PX);
  const chipY = useTransform(sy, (v) => v * PARALLAX_PX);
  const dotX = useTransform(sx, (v) => v * 6);
  const dotY = useTransform(sy, (v) => v * 6);
  const pinX = useTransform(sx, (v) => v * -5);
  const pinY = useTransform(sy, (v) => v * -5);

  const onPointerMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const addCustomer = useCallback((x: number, y: number) => {
    const id = nextId.current++;
    setAdded((dots) => [...dots.slice(-(MAX_ADDED_DOTS - 1)), { id, x, y }]);
    setCount((c) => c + 1);
  }, []);

  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    addCustomer(((event.clientX - rect.left) / rect.width) * 100, ((event.clientY - rect.top) / rect.height) * 100);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    addCustomer(15 + ((nextId.current * 37) % 70), 15 + ((nextId.current * 53) % 70));
  };

  return (
    <figure className={cn("relative", className)}>
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label={`${hint}. ${count} customers added.`}
        onPointerMove={onPointerMove}
        onPointerLeave={() => {
          px.set(0);
          py.set(0);
        }}
        onClick={onClick}
        onKeyDown={onKeyDown}
        className="map-grid gallery-frame relative aspect-[4/3] cursor-crosshair overflow-hidden rounded-[28px] bg-navy sm:aspect-[16/9] lg:aspect-[21/9]"
      >
        {/* streets */}
        <span aria-hidden="true" className="absolute -inset-x-[10%] top-[62%] h-3.5 -rotate-[4deg] bg-white/6" />
        <span aria-hidden="true" className="absolute -inset-y-[10%] left-[31%] w-3 rotate-6 bg-white/6" />
        <span aria-hidden="true" className="absolute -inset-y-[10%] left-[72%] w-2.5 -rotate-[14deg] bg-white/6" />

        <motion.div aria-hidden="true" style={{ x: dotX, y: dotY }} className="absolute inset-0">
          {CUSTOMER_DOTS.map((dot, i) => (
            <span
              key={i}
              className={cn(
                "absolute size-3 -translate-1/2 animate-pop rounded-full lg:size-3.5",
                DOT_COLORS[dot.color],
              )}
              style={{ left: `${dot.x}%`, top: `${dot.y}%`, animationDelay: `${i * 0.45}s` }}
            />
          ))}
        </motion.div>

        <AnimatePresence>
          {added.map((dot) => (
            <motion.span
              key={dot.id}
              aria-hidden="true"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.3, 1], opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute size-3.5 -translate-1/2 rounded-full bg-mint shadow-[0_0_0_6px_rgb(127_209_182/0.25)]"
              style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
            />
          ))}
        </AnimatePresence>

        {/* central pin with pulse rings */}
        <motion.div aria-hidden="true" style={{ x: pinX, y: pinY }} className="absolute left-1/2 top-1/2 -ml-8 -mt-11 size-16 lg:scale-125">
          <span className="absolute left-1/2 top-[92%] -ml-3.5 -mt-3.5 size-7 animate-ping-slow rounded-full border-2 border-mint" />
          <span className="absolute left-1/2 top-[92%] -ml-3.5 -mt-3.5 size-7 animate-ping-slow rounded-full border-2 border-mint [animation-delay:1.3s]" />
          <svg viewBox="0 0 64 64" className="relative animate-float drop-shadow-[0_10px_14px_rgb(0_0_0/0.35)]">
            <path d="M32 3C19.8 3 10 12.6 10 24.6 10 40.4 32 61 32 61S54 40.4 54 24.6C54 12.6 44.2 3 32 3Z" className="fill-mint" />
            <path d="M32 12.5 43 24h-6.6v11.5h-8.8V24H21Z" className="fill-navy" />
          </svg>
        </motion.div>

        {chips.map((chip, i) => (
          <motion.span
            key={chip}
            aria-hidden="true"
            style={{ x: chipX, y: chipY }}
            className={cn(
              "absolute z-10 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gold-light bg-white px-3.5 py-2 text-xs font-medium tracking-[0.02em] text-navy shadow-lg sm:text-sm",
              CHIP_POSITIONS[i % CHIP_POSITIONS.length],
            )}
          >
            <span className={cn("size-2 rounded-full", CHIP_DOTS[i % CHIP_DOTS.length])} />
            {chip}
          </motion.span>
        ))}

        <AnimatePresence>
          {count > 0 && (
            <motion.span
              key={count}
              aria-hidden="true"
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute bottom-3 right-3 z-10 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink"
            >
              +{count} {count === 1 ? "customer" : "customers"}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <figcaption className="mt-3 flex items-center gap-2 text-sm text-muted">
        <span aria-hidden="true" className="size-2 rounded-full bg-brand shadow-[0_0_0_3px_rgb(31_111_92/0.2)]" />
        {hint}
      </figcaption>
    </figure>
  );
}
