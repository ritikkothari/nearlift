import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-7", className)}>
      <path d="M32 3C19.8 3 10 12.6 10 24.6 10 40.4 32 61 32 61S54 40.4 54 24.6C54 12.6 44.2 3 32 3Z" className="fill-ink" />
      <path d="M32 12.5 43 24h-6.6v11.5h-8.8V24H21Z" fill="#fff" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href={ROUTES.home} className={cn("group inline-flex items-center gap-2 rounded-md", className)} aria-label={`${SITE.name} home`}>
      <LogoMark className="transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className="font-serif text-[1.4rem] font-medium tracking-tight text-ink">
        Near<span className="text-brand">Lift</span>
      </span>
    </Link>
  );
}
