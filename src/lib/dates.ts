const DAY_MS = 86_400_000;
const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });

/**
 * Labels for the next `count` weeks starting this Monday, e.g. "Dec 1 – Dec 7".
 * Call at request time only (never during prerender).
 */
export function nextWeeks(count: number, from: Date = new Date()): string[] {
  const start = new Date(from);
  const daysSinceMonday = (start.getDay() + 6) % 7;
  start.setHours(0, 0, 0, 0);
  start.setTime(start.getTime() - daysSinceMonday * DAY_MS);

  return Array.from({ length: count }, (_, i) => {
    const weekStart = new Date(start.getTime() + i * 7 * DAY_MS);
    const weekEnd = new Date(weekStart.getTime() + 6 * DAY_MS);
    return `${shortDate.format(weekStart)} – ${shortDate.format(weekEnd)}`;
  });
}

export function monthYear(date: Date = new Date()): string {
  return date.toLocaleString("en-US", { month: "long", year: "numeric" });
}

export const MONTH_LABELS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"] as const;
export const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;
