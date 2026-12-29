import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

type LogoTone = "light" | "dark";

export function LogoMark({ className, tone = "light" }: { className?: string; tone?: LogoTone }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-7", className)}>
      <path
        d="M32 3C19.8 3 10 12.6 10 24.6 10 40.4 32 61 32 61S54 40.4 54 24.6C54 12.6 44.2 3 32 3Z"
        className={tone === "dark" ? "fill-mint" : "fill-brand"}
      />
      <path d="M32 12.5 43 24h-6.6v11.5h-8.8V24H21Z" fill={tone === "dark" ? "#123f35" : "#fff"} />
    </svg>
  );
}

/** Logo lockup: "Near" (500) + "Lift" (800, brand green). `dark` is for emerald backgrounds. */
export function Logo({ className, tone = "light" }: { className?: string; tone?: LogoTone }) {
  return (
    <Link href={ROUTES.home} className={cn("group inline-flex items-center gap-2 rounded-md", className)} aria-label={`${SITE.name} home`}>
      <LogoMark tone={tone} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span
        translate="no"
        className={cn("font-brand text-[1.35rem] font-medium tracking-[-0.035em]", tone === "dark" ? "text-cream" : "text-ink")}
      >
        Near<span className={cn("font-extrabold", tone === "dark" ? "text-mint" : "text-brand")}>Lift</span>
      </span>
    </Link>
  );
}
