const compactNumber = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const plainNumber = new Intl.NumberFormat("en-US");

export function formatMoney(amount: number, currency = "USD", maximumFractionDigits = 0): string {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits }).format(amount);
  } catch {
    return `${currency} ${Math.round(amount)}`;
  }
}

/** Prices keep their cents (e.g. $2.99) unless they're whole numbers. */
export function formatPrice(amount: number, currency: string): string {
  return formatMoney(amount, currency, Number.isInteger(amount) ? 0 : 2);
}

export function formatNumber(value: number): string {
  return plainNumber.format(Math.round(value));
}

export function formatCompact(value: number): string {
  return compactNumber.format(value);
}

export function formatPercentChange(value: number): string {
  const rounded = Math.round(value);
  return `${rounded > 0 ? "+" : ""}${rounded}%`;
}

/** Capitalise the first letter of each word ("austin, tx" → "Austin, Tx"). */
export function titleCase(text: string): string {
  return text.replace(/\b\p{Ll}/gu, (ch) => ch.toUpperCase());
}

/** Exactly 12 finite numbers, padding or trimming as needed. */
export function toTwelveMonths(values: readonly number[]): number[] {
  const clean = values.map(Number).filter(Number.isFinite);
  if (clean.length === 0) return Array.from({ length: 12 }, () => 50);
  const padded = [...clean];
  while (padded.length < 12) padded.push(padded[padded.length - 1] ?? 50);
  return padded.slice(0, 12);
}
