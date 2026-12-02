"use client";

import { Printer } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { BulletList, Disclaimer, ResultCard, ResultHeader } from "@/components/tool/result-blocks";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { OFFLINE_COPY } from "@/constants/content/tools";
import type { ToolOutput } from "@/hooks/use-tool-runner";
import type { OfflinePlan } from "../schema";

const IMPACT_TONE = { High: "success", Medium: "warning", Low: "neutral" } as const satisfies Record<string, BadgeTone>;
const EFFORT_TONE = { Low: "success", Medium: "warning", High: "danger" } as const satisfies Record<string, BadgeTone>;

export function OfflinePlanView({ output }: { output: ToolOutput<OfflinePlan> }) {
  const { context, data, isSample } = output;
  const { flyer } = data;

  return (
    <article className="space-y-6" aria-label="Offline marketing ideas">
      <ResultHeader title="Your offline marketing ideas" context={context} isSample={isSample} />
      <p className="max-w-3xl text-lg leading-relaxed">{data.summary}</p>

      <section aria-labelledby="offline-ideas">
        <h3 id="offline-ideas" className="mb-4 font-sans text-base font-semibold">
          {OFFLINE_COPY.ideas}
        </h3>
        <Stagger className="grid gap-4 md:grid-cols-2">
          {data.ideas.map((idea, i) => (
            <StaggerItem key={idea.title} className="flex h-full flex-col rounded-lg border border-line bg-surface p-5 shadow-card">
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-lg font-medium">
                  <span className="mr-2 text-brand">{i + 1}.</span>
                  {idea.title}
                </h4>
                <Badge tone="brand">{idea.channel}</Badge>
              </div>
              <p className="mt-2 text-[15px] text-muted">{idea.what}</p>
              <BulletList items={idea.how} marker="number" className="mt-4 [&_li]:text-sm" />
              <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-line pt-4 text-sm sm:grid-cols-4">
                <div>
                  <dt className="text-xs text-muted">{OFFLINE_COPY.cost}</dt>
                  <dd className="font-medium">{idea.cost}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">{OFFLINE_COPY.effort}</dt>
                  <dd><Badge tone={EFFORT_TONE[idea.effort]}>{idea.effort}</Badge></dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">{OFFLINE_COPY.impact}</dt>
                  <dd><Badge tone={IMPACT_TONE[idea.impact]}>{idea.impact}</Badge></dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">{OFFLINE_COPY.bestTime}</dt>
                  <dd className="font-medium">{idea.bestTime}</dd>
                </div>
              </dl>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <ResultCard
          title={OFFLINE_COPY.flyer}
          action={
            <Button variant="secondary" size="sm" onClick={() => window.print()}>
              <Printer aria-hidden="true" className="size-4" />
              {OFFLINE_COPY.print}
            </Button>
          }
        >
          <div className="rounded-lg border-2 border-dashed border-line-strong bg-surface-soft p-8 text-center">
            <p className="font-serif text-3xl font-medium leading-tight">{flyer.headline}</p>
            <p className="mt-2 text-muted">{flyer.subhead}</p>
            <ul className="my-5 space-y-1">
              {flyer.bullets.map((b) => (
                <li key={b}>✓ {b}</li>
              ))}
            </ul>
            <p className="inline-block rounded-md bg-brand px-4 py-2 font-bold text-white">{flyer.offer}</p>
            <p className="mt-4 text-sm text-muted">{flyer.cta}</p>
          </div>
        </ResultCard>
        <ResultCard title={OFFLINE_COPY.connect}>
          <BulletList items={data.connect} marker="check" />
        </ResultCard>
      </div>
      <Disclaimer />
    </article>
  );
}
