"use client";

import { useState } from "react";
import { ResultRegion } from "@/components/tool/result-region";
import { TOOL_PAGES } from "@/constants/content/tools";
import { SAMPLE_MARKET_REPORT } from "@/constants/samples/market-report";
import { SAMPLE_MARKETING_PLAN } from "@/constants/samples/marketing-plan";
import { generateMarketingPlan, generateMarketReport } from "@/features/ai-tools/actions";
import { BusinessProfileForm } from "@/features/business-profile/business-profile-form";
import { MarketingPlanView } from "@/features/marketing-plan/components/marketing-plan-view";
import type { MarketingPlan } from "@/features/marketing-plan/schema";
import { useToolRunner } from "@/hooks/use-tool-runner";
import type { MarketReport } from "../schema";
import { useUnlock } from "../use-unlock";
import { MarketReportView } from "./market-report-view";

const COPY = TOOL_PAGES.marketReport;
type View = "report" | "plan";

/** Form + results for the market report and the 4-week plan. */
export function MarketReportWorkspace() {
  const report = useToolRunner<MarketReport>("market_report");
  const plan = useToolRunner<MarketingPlan>("marketing_plan");
  const { unlocked, unlock, reset, unlockLabel } = useUnlock();
  const [view, setView] = useState<View>("report");

  const active = view === "report" ? report : plan;
  const pending = report.isPending || plan.isPending;

  return (
    <>
      <BusinessProfileForm
        budgetMode="required"
        pending={pending}
        error={active.error}
        fieldErrors={active.fieldErrors}
        sampleLabel={COPY.sampleLabel}
        trustPoints={COPY.trustPoints}
        onSample={() => {
          // "See a sample" follows whichever result is on screen.
          if (view === "plan") return plan.showSample(SAMPLE_MARKETING_PLAN);
          reset();
          report.showSample(SAMPLE_MARKET_REPORT);
        }}
        actions={[
          {
            id: "report",
            label: COPY.submitLabel,
            onRun: (profile) => {
              setView("report");
              reset();
              report.run(generateMarketReport, profile);
            },
          },
          {
            id: "plan",
            label: COPY.secondaryLabel,
            onRun: (profile) => {
              setView("plan");
              plan.run(generateMarketingPlan, profile);
            },
          },
        ]}
      />

      {view === "report" ? (
        <ResultRegion pending={report.isPending} loadingText={COPY.loading} resultKey={report.output ? `r-${report.output.context.city}-${report.output.isSample}` : null}>
          {report.output && <MarketReportView output={report.output} unlocked={unlocked} onUnlock={unlock} unlockLabel={unlockLabel} />}
        </ResultRegion>
      ) : (
        <ResultRegion pending={plan.isPending} loadingText={COPY.planLoading} resultKey={plan.output ? `p-${plan.output.context.city}` : null}>
          {plan.output && <MarketingPlanView output={plan.output} />}
        </ResultRegion>
      )}
    </>
  );
}
