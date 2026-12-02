import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { Sparkline } from "@/components/charts/charts";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { REPORT_COPY } from "@/constants/content/tools";
import { formatNumber, formatPercentChange } from "@/lib/format";
import type { Keyword, Level, Trend } from "../schema";

const LEVEL_TONE: Record<Level, BadgeTone> = { High: "danger", Medium: "warning", Low: "success" };
const INTENT_TONE: Record<Level, BadgeTone> = { High: "success", Medium: "warning", Low: "neutral" };
const TREND_ICON: Record<Trend, typeof ArrowUpRight> = { up: ArrowUpRight, flat: ArrowRight, down: ArrowDownRight };
const TREND_CLASS: Record<Trend, string> = { up: "text-success", flat: "text-muted", down: "text-brand" };

/** Responsive keyword table: scrolls horizontally on small screens. */
export function KeywordTable({ keywords, caption }: { keywords: readonly Keyword[]; caption: string }) {
  const [kw, searches, trend, intent, competition, cpc] = REPORT_COPY.keywordColumns;
  return (
    <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" data-lenis-prevent-wheel>
      <table className="w-full min-w-[640px] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
            <th scope="col" className="py-2.5 pr-3 font-semibold">{kw}</th>
            <th scope="col" className="py-2.5 pr-3 font-semibold">{searches}</th>
            <th scope="col" className="py-2.5 pr-3 font-semibold">{trend}</th>
            <th scope="col" className="py-2.5 pr-3 font-semibold">{intent}</th>
            <th scope="col" className="py-2.5 pr-3 font-semibold">{competition}</th>
            <th scope="col" className="py-2.5 font-semibold">{cpc}</th>
          </tr>
        </thead>
        <tbody>
          {keywords.map((k) => {
            const TrendIcon = TREND_ICON[k.trend];
            return (
              <tr key={k.kw} className="border-b border-line/70 last:border-0">
                <th scope="row" className="py-3 pr-3 font-medium">{k.kw}</th>
                <td className="py-3 pr-3 tabular-nums">{formatNumber(k.volume)}</td>
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-2">
                    <Sparkline values={k.months} className="w-16" />
                    <span className={`inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums ${TREND_CLASS[k.trend]}`}>
                      <TrendIcon aria-hidden="true" className="size-3.5" />
                      {formatPercentChange(k.yoy)}
                      <span className="sr-only"> year over year</span>
                    </span>
                  </span>
                </td>
                <td className="py-3 pr-3"><Badge tone={INTENT_TONE[k.intent]}>{k.intent}</Badge></td>
                <td className="py-3 pr-3"><Badge tone={LEVEL_TONE[k.competition]}>{k.competition}</Badge></td>
                <td className="whitespace-nowrap py-3 tabular-nums">{k.cpc}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
