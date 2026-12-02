"use client";

import { SplitBar } from "@/components/charts/charts";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { BulletList, Disclaimer, ResultCard, ResultHeader, TagList } from "@/components/tool/result-blocks";
import { PLAN_COPY } from "@/constants/content/tools";
import type { ToolOutput } from "@/hooks/use-tool-runner";
import { formatMoney } from "@/lib/format";
import type { MarketingPlan, PlanWeek } from "../schema";

const CHANNEL_DOT = { google: "bg-sky-strong", facebook: "bg-ink", instagram: "bg-brand" } as const;

function WeekCard({ week, index, currency }: { week: PlanWeek; index: number; currency: string }) {
  const ig = week.instagram;
  const igParts = [
    [PLAN_COPY.instagramParts.ads, ig.ads],
    [PLAN_COPY.instagramParts.posts, ig.posts],
    [PLAN_COPY.instagramParts.reels, ig.reels],
    [PLAN_COPY.instagramParts.stories, ig.stories],
  ] as const;

  return (
    <ResultCard className="h-full">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
        Week {index + 1} · {week.dates}
      </p>
      <h3 className="mt-1 text-xl font-medium">{week.theme}</h3>
      <p className="mt-1 text-sm text-muted">
        {week.goal} · <b className="font-semibold text-ink">{formatMoney(week.budget, currency)}</b>
      </p>

      <div className="mt-5 space-y-4 border-t border-line pt-4">
        {(["google", "facebook"] as const).map((channel) => (
          <div key={channel}>
            <h4 className="mb-1.5 flex items-center gap-2 text-sm font-semibold">
              <span aria-hidden="true" className={`size-2 rounded-full ${CHANNEL_DOT[channel]}`} />
              {PLAN_COPY.channels[channel]}
            </h4>
            <BulletList items={week[channel]} />
          </div>
        ))}
        <div>
          <h4 className="mb-1.5 flex items-center gap-2 text-sm font-semibold">
            <span aria-hidden="true" className={`size-2 rounded-full ${CHANNEL_DOT.instagram}`} />
            {PLAN_COPY.channels.instagram}
          </h4>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-[15px]">
            {igParts.map(([label, items]) => (
              <div key={label} className="contents">
                <dt className="pt-0.5 text-xs font-semibold uppercase tracking-wide text-muted">{label}</dt>
                <dd>{items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-2">
            <TagList items={ig.hashtags} />
          </div>
        </div>
      </div>
      <p className="mt-4 rounded-md bg-surface-soft px-3 py-2 text-sm">
        <b className="font-semibold">{PLAN_COPY.check}: </b>
        {week.check}
      </p>
    </ResultCard>
  );
}

export function MarketingPlanView({ output }: { output: ToolOutput<MarketingPlan> }) {
  const { context, data, isSample } = output;
  return (
    <article className="space-y-6" aria-label={PLAN_COPY.title}>
      <ResultHeader title={PLAN_COPY.title} context={context} isSample={isSample} />
      <ResultCard title={PLAN_COPY.split}>
        <p className="mb-4 text-[15px] leading-relaxed">{data.summary}</p>
        <SplitBar
          segments={[
            { label: PLAN_COPY.channels.google, value: data.split.google, className: CHANNEL_DOT.google },
            { label: PLAN_COPY.channels.facebook, value: data.split.facebook, className: CHANNEL_DOT.facebook },
            { label: PLAN_COPY.channels.instagram, value: data.split.instagram, className: CHANNEL_DOT.instagram },
          ]}
        />
      </ResultCard>
      <Stagger className="grid gap-5 md:grid-cols-2">
        {data.weeks.map((week, i) => (
          <StaggerItem key={i}>
            <WeekCard week={week} index={i} currency={context.currency} />
          </StaggerItem>
        ))}
      </Stagger>
      <ResultCard title={PLAN_COPY.tips}>
        <BulletList items={data.tips} marker="check" />
      </ResultCard>
      <Disclaimer />
    </article>
  );
}
