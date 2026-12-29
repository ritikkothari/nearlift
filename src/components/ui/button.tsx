import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Spinner } from "./spinner";

const VARIANTS = {
  primary:
    "border border-emerald-deep bg-[linear-gradient(180deg,#1a5546,#123f35)] text-cream shadow-[inset_0_0_0_1px_rgb(233_220_194/0.25),0_12px_26px_-16px_rgb(18_63_53/0.8)] hover:bg-[linear-gradient(180deg,#1f6352,#15493d)] hover:shadow-[inset_0_0_0_1px_rgb(233_220_194/0.45),0_16px_30px_-16px_rgb(18_63_53/0.85)]",
  secondary: "border border-gold bg-transparent text-emerald hover:bg-gold-light",
  /** Champagne button for dark emerald surfaces. */
  gold: "border border-[#c9a86b] bg-[linear-gradient(180deg,#f3e6c8,#d9be8a)] text-emerald hover:brightness-105",
  /** Outline button for dark emerald surfaces. */
  "outline-light": "border border-gold-bright bg-transparent text-cream hover:bg-gold-bright hover:text-emerald",
  ghost: "text-emerald hover:bg-surface-soft",
  link: "rounded-none px-0 text-emerald underline decoration-gold decoration-1 underline-offset-[6px] hover:text-brand",
} as const;

const SIZES = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[15px]",
  lg: "h-13 px-8 text-base",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;
export type ButtonSize = keyof typeof SIZES;

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function buttonStyles({ variant = "primary", size = "md" }: StyleProps = {}, className?: string) {
  return cn(
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[0.04em] transition-[background-color,color,box-shadow,transform] duration-200 ease-out-expo active:translate-y-px disabled:pointer-events-none disabled:opacity-55",
    variant !== "link" && SIZES[size],
    VARIANTS[variant],
    className,
  );
}

interface ButtonProps extends ComponentProps<"button">, StyleProps {
  loading?: boolean;
}

export function Button({ variant, size, loading = false, className, children, disabled, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size }, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner className="size-4" />}
      {children}
    </button>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & StyleProps;

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonStyles({ variant, size }, className)} {...props} />;
}
