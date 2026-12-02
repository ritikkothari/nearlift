import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge class names, letting later Tailwind classes override earlier ones. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Absolute URL for a path on this site. */
export function absoluteUrl(path: string, baseUrl: string): string {
  return new URL(path, `${baseUrl}/`).toString();
}
