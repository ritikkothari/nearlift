import type { MarketReport } from "./schema";

const KEYWORD_HEADERS = ["Keyword", "Monthly searches", "Intent", "Competition", "Est. CPC", "Trend", "YoY %", "3-month %"] as const;

const escapeCell = (value: string | number) => {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

export function keywordsToCsv(report: MarketReport): string {
  const rows = report.keywords.map((k) => [k.kw, k.volume, k.intent, k.competition, k.cpc, k.trend, k.yoy, k.threeMonth]);
  return [KEYWORD_HEADERS, ...rows].map((row) => row.map(escapeCell).join(",")).join("\n");
}

/** Trigger a browser download for text content. */
export function downloadText(filename: string, content: string, mime = "text/csv;charset=utf-8"): void {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const link = Object.assign(document.createElement("a"), { href: url, download: filename });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4_000);
}

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
