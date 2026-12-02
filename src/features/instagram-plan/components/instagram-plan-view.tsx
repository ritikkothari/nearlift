"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { BulletList, Disclaimer, ResultCard, ResultHeader, TagList } from "@/components/tool/result-blocks";
import { Button } from "@/components/ui/button";
import { INSTAGRAM_COPY } from "@/constants/content/tools";
import type { ToolOutput } from "@/hooks/use-tool-runner";
import type { InstagramPlan } from "../schema";

const COPIED_RESET_MS = 2_000;

export function InstagramPlanView({ output }: { output: ToolOutput<InstagramPlan> }) {
  const { context, data, isSample } = output;
  const [copied, setCopied] = useState(false);
  const P = INSTAGRAM_COPY.parts;

  const copyCaptions = async () => {
    const text = data.captions.map((c) => `${c.use}:\n${c.text}`).join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), COPIED_RESET_MS);
    } catch {
      /* clipboard blocked; captions remain selectable */
    }
  };

  return (
    <article className="space-y-6" aria-label="Instagram plan">
      <ResultHeader title="Your free Instagram plan" context={context} isSample={isSample} showBudget={false} />

      <div className="grid gap-5 lg:grid-cols-3">
        <ResultCard title={INSTAGRAM_COPY.profile} className="lg:col-span-2">
          <p className="mb-4 text-[15px] leading-relaxed">{data.summary}</p>
          <BulletList items={data.profile} marker="check" />
        </ResultCard>
        <ResultCard title={INSTAGRAM_COPY.bestTimes}>
          <p className="font-serif text-2xl">{data.bestTimes}</p>
        </ResultCard>
      </div>

      <ResultCard title={INSTAGRAM_COPY.pillars}>
        <ul className="grid gap-4 md:grid-cols-3">
          {data.pillars.map((pillar) => (
            <li key={pillar.name} className="rounded-md border border-line p-4">
              <p className="font-serif text-lg">{pillar.name}</p>
              <p className="text-sm text-muted">{pillar.why}</p>
              <p className="mt-2 text-sm">e.g. {pillar.example}</p>
            </li>
          ))}
        </ul>
      </ResultCard>

      <section aria-labelledby="ig-weeks">
        <h3 id="ig-weeks" className="mb-4 font-sans text-base font-semibold">
          {INSTAGRAM_COPY.weeks}
        </h3>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.weeks.map((week, i) => (
            <StaggerItem key={i} className="rounded-lg border border-line bg-surface-soft p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">{week.dates}</p>
              <p className="mt-1 font-serif text-lg leading-snug">{week.theme}</p>
              <dl className="mt-3 space-y-2.5 text-sm">
                {(
                  [
                    [P.reels, week.reels],
                    [P.posts, week.posts],
                    [P.stories, week.stories],
                    [P.engage, week.engage],
                  ] as const
                ).map(([label, items]) => (
                  <div key={label}>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</dt>
                    <dd>
                      <BulletList items={items} className="mt-1 [&_li]:text-sm" />
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 break-words text-xs text-muted">{week.hashtags.join(" ")}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <ResultCard
        title={INSTAGRAM_COPY.captions}
        action={
          <Button variant="secondary" size="sm" onClick={copyCaptions} aria-live="polite">
            {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
            {copied ? INSTAGRAM_COPY.copied : INSTAGRAM_COPY.copyCaptions}
          </Button>
        }
      >
        <ul className="grid gap-3 md:grid-cols-2">
          {data.captions.map((caption) => (
            <li key={caption.use} className="rounded-md border border-line bg-surface-soft p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{caption.use}</p>
              <p className="mt-1.5 whitespace-pre-line text-[15px]">{caption.text}</p>
            </li>
          ))}
        </ul>
      </ResultCard>

      <ResultCard title={INSTAGRAM_COPY.local}>
        <BulletList items={data.local} marker="number" />
        <div className="mt-5">
          <TagList items={[...new Set(data.weeks.flatMap((w) => w.hashtags))].slice(0, 12)} />
        </div>
      </ResultCard>
      <Disclaimer />
    </article>
  );
}
