"use client";

import { Download } from "lucide-react";
import Link from "next/link";
import { MonthBars, ScoreRing, SplitBar } from "@/components/charts/charts";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { BulletList, Disclaimer, ResultCard, ResultHeader, TagList } from "@/components/tool/result-blocks";
import { Button } from "@/components/ui/button";
import { REPORT_COPY } from "@/constants/content/tools";
import { LAUNCH_CHECKLIST } from "@/constants/launch-checklist";
import type { ToolOutput } from "@/hooks/use-tool-runner";
import { keywordsToCsv, downloadText, slugify } from "../csv";
import type { MarketReport } from "../schema";
import { KeywordTable } from "./keyword-table";
import { LockedPanel } from "./locked-panel";

const FREE_KEYWORD_COUNT = 3;
const { sections: S } = REPORT_COPY;

interface MarketReportViewProps {
  output: ToolOutput<MarketReport>;
  unlocked: boolean;
  onUnlock: () => void;
  unlockLabel: string;
}

export function MarketReportView({ output, unlocked, onUnlock, unlockLabel }: MarketReportViewProps) {
  const { context, data, isSample } = output;
  const locked = !unlocked;
  const lockProps = { locked, onUnlock, unlockLabel };
  const visibleKeywords = locked ? data.keywords.slice(0, FREE_KEYWORD_COUNT) : data.keywords;

  const downloadCsv = () =>
    downloadText(`nearlift-keywords-${slugify(`${context.businessType}-${context.city}`)}.csv`, keywordsToCsv(data));

  return (
    <article className="space-y-6" aria-label={`Market report for ${context.businessType} in ${context.city}`}>
      <ResultHeader title="Your market report" context={context} isSample={isSample} />

      {locked && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-brand/30 bg-brand-soft p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">{REPORT_COPY.previewEyebrow}</p>
            <p className="mt-1 font-serif text-xl">{REPORT_COPY.unlockTitle}</p>
            <p className="mt-1 text-sm text-muted">{REPORT_COPY.unlockDescription}</p>
          </div>
          <Button onClick={onUnlock}>{unlockLabel}</Button>
        </div>
      )}

      <Stagger className="grid gap-5 lg:grid-cols-3">
        <StaggerItem className="lg:col-span-2">
          <ResultCard title={S.fit} className="h-full">
            <div className="flex items-center gap-5">
              <ScoreRing score={data.fit.score} label={S.fit} />
              <div>
                <p className="font-serif text-2xl">{data.fit.label}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{data.fit.summary}</p>
              </div>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="mb-2 text-sm font-semibold text-success">{S.strengths}</h4>
                <BulletList items={data.fit.strengths} marker="check" />
              </div>
              <div>
                <h4 className="mb-2 text-sm font-semibold text-brand">{S.risks}</h4>
                <BulletList items={data.fit.risks} />
              </div>
            </div>
          </ResultCard>
        </StaggerItem>
        <StaggerItem>
          <ResultCard title={S.audience} className="h-full">
            <p className="text-[15px] leading-relaxed">{data.audience.who}</p>
            <BulletList items={data.audience.motivations} className="mt-4" />
          </ResultCard>
        </StaggerItem>
      </Stagger>

      <ResultCard title={S.demand}>
        <div className="grid gap-6 md:grid-cols-[1.6fr_1fr] md:items-end">
          <MonthBars values={data.demand.months} caption={`${S.demand} by month`} />
          <div>
            <p className="font-serif text-xl">{data.demand.peak}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{data.demand.note}</p>
          </div>
        </div>
      </ResultCard>

      <ResultCard
        title={S.keywords}
        action={
          !locked && (
            <Button variant="secondary" size="sm" onClick={downloadCsv}>
              <Download aria-hidden="true" className="size-4" />
              {REPORT_COPY.downloadKeywords}
            </Button>
          )
        }
      >
        <KeywordTable keywords={visibleKeywords} caption={S.keywords} />
        {locked && (
          <div className="mt-4">
            <LockedPanel {...lockProps}>
              <KeywordTable keywords={data.keywords.slice(FREE_KEYWORD_COUNT, FREE_KEYWORD_COUNT + 5)} caption={S.keywords} />
            </LockedPanel>
          </div>
        )}
        {!locked && data.negatives.length > 0 && (
          <div className="mt-6">
            <h4 className="mb-2 text-sm font-semibold">{S.negatives}</h4>
            <TagList items={data.negatives} />
          </div>
        )}
      </ResultCard>

      <div className="grid gap-5 lg:grid-cols-2">
        <ResultCard title={S.competitors}>
          <LockedPanel {...lockProps}>
            <ul className="space-y-3">
              {data.competitors.map((c) => (
                <li key={c.name} className="rounded-md border border-line p-4">
                  <p className="font-semibold">
                    {c.name} <span className="font-normal text-muted">· {c.type}</span>
                  </p>
                  <p className="mt-1 text-sm text-muted">{c.angle}</p>
                  <p className="mt-2 text-sm">
                    <b className="font-semibold text-brand">How to win: </b>
                    {c.how}
                  </p>
                </li>
              ))}
            </ul>
          </LockedPanel>
        </ResultCard>
        <ResultCard title={S.budgetSplit}>
          <LockedPanel {...lockProps}>
            <SplitBar
              segments={[
                { label: "Google", value: data.budgetSplit.google, className: "bg-sky-strong" },
                { label: "Meta", value: data.budgetSplit.meta, className: "bg-brand" },
              ]}
            />
            <p className="mt-4 text-[15px] text-muted">{data.budgetSplit.why}</p>
            <h4 className="mb-2 mt-6 text-sm font-semibold">{S.adIdeas}</h4>
            <BulletList items={[...data.ads.offers, ...data.ads.meta]} />
          </LockedPanel>
        </ResultCard>
      </div>

      <ResultCard title={`${S.adGroups} & ${S.headlines.toLowerCase()}`}>
        <LockedPanel {...lockProps}>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              {data.adGroups.map((group) => (
                <div key={group.name}>
                  <h4 className="mb-2 text-sm font-semibold">{group.name}</h4>
                  <TagList items={group.keywords} />
                </div>
              ))}
            </div>
            <div>
              <h4 className="mb-2 text-sm font-semibold">{S.headlines}</h4>
              <ol className="list-decimal space-y-1 pl-5 text-[15px]">
                {data.rsa.headlines.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ol>
              <h4 className="mb-2 mt-5 text-sm font-semibold">{S.descriptions}</h4>
              <BulletList items={data.rsa.descriptions} />
            </div>
          </div>
        </LockedPanel>
      </ResultCard>

      <div className="grid gap-5 lg:grid-cols-2">
        <ResultCard title={S.plan}>
          <LockedPanel {...lockProps}>
            <BulletList items={data.plan} marker="number" />
          </LockedPanel>
        </ResultCard>
        <ResultCard title={S.checklist}>
          <ul className="space-y-3">
            {LAUNCH_CHECKLIST.map((item) => (
              <li key={item.title} className="text-[15px]">
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </ResultCard>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-surface-soft p-5">
        <Disclaimer />
        <Link href={REPORT_COPY.nextStep.href} className="shrink-0 text-sm font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">
          {REPORT_COPY.nextStep.label}
        </Link>
      </div>
    </article>
  );
}
