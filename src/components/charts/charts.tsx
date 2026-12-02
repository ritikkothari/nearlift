"use client";

import { motion } from "motion/react";
import { MONTH_LABELS, MONTH_NAMES } from "@/lib/dates";
import { toTwelveMonths } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Circular 0–100 score with an animated stroke. */
export function ScoreRing({ score, label }: { score: number; label: string }) {
  const value = Math.max(0, Math.min(100, Math.round(score)));
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="relative size-24 shrink-0">
      <svg viewBox="0 0 86 86" className="size-full -rotate-90" role="img" aria-label={`${label}: ${value} out of 100`}>
        <circle cx="43" cy="43" r={radius} fill="none" strokeWidth="8" className="stroke-surface-sunken" />
        <motion.circle
          cx="43"
          cy="43"
          r={radius}
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          className={value >= 70 ? "stroke-success" : value >= 45 ? "stroke-gold" : "stroke-brand"}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: circumference * (1 - value / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />
      </svg>
      <span aria-hidden="true" className="absolute inset-0 grid place-items-center font-serif text-3xl font-medium">
        {value}
      </span>
    </div>
  );
}

/** 12 vertical bars for seasonal demand, with an accessible data table. */
export function MonthBars({ values, caption }: { values: readonly number[]; caption: string }) {
  const months = toTwelveMonths(values);
  const peak = Math.max(...months, 1);
  return (
    <figure>
      <div aria-hidden="true" className="flex h-36 items-end gap-1.5">
        {months.map((value, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <motion.div
              className={cn("w-full rounded-t-sm", value === peak ? "bg-brand" : "bg-sky-strong/70")}
              initial={{ height: 0 }}
              whileInView={{ height: `${(value / peak) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.04 }}
            />
            <span className="text-[11px] text-muted">{MONTH_LABELS[i]}</span>
          </div>
        ))}
      </div>
      <table className="sr-only">
        <caption>{caption}</caption>
        <tbody>
          {months.map((value, i) => (
            <tr key={i}>
              <th scope="row">{MONTH_NAMES[i]}</th>
              <td>{Math.round(value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** Tiny line chart for a keyword's 12-month interest. */
export function Sparkline({ values, className }: { values: readonly number[]; className?: string }) {
  const months = toTwelveMonths(values);
  const max = Math.max(...months, 1);
  const min = Math.min(...months);
  const range = max - min || 1;
  const points = months.map((v, i) => `${(i / 11) * 100},${28 - ((v - min) / range) * 24 - 2}`).join(" ");
  const rising = months[11]! >= months[0]!;
  return (
    <svg viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true" className={cn("h-7 w-24", className)}>
      <polyline points={points} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" className={rising ? "stroke-success" : "stroke-brand"} />
    </svg>
  );
}

interface SplitSegment {
  label: string;
  value: number;
  className: string;
}

/** Horizontal stacked bar (budget splits) with a legend. */
export function SplitBar({ segments }: { segments: readonly SplitSegment[] }) {
  const total = segments.reduce((sum, s) => sum + Math.max(0, s.value), 0) || 1;
  return (
    <div>
      <div className="flex h-3 overflow-hidden rounded-full bg-surface-sunken" aria-hidden="true">
        {segments.map((s) => (
          <motion.div
            key={s.label}
            className={s.className}
            initial={{ width: 0 }}
            whileInView={{ width: `${(Math.max(0, s.value) / total) * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-2">
            <span aria-hidden="true" className={cn("size-2.5 rounded-full", s.className)} />
            {s.label} <b className="font-semibold">{Math.round(s.value)}%</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
