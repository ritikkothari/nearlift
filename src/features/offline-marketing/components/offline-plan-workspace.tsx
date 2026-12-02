"use client";

import { ResultRegion } from "@/components/tool/result-region";
import { TOOL_PAGES } from "@/constants/content/tools";
import { SAMPLE_OFFLINE_PLAN } from "@/constants/samples/offline-marketing";
import { SAMPLE_OFFLINE_PLAN_FREE } from "@/constants/samples/offline-marketing-free";
import { generateOfflinePlan } from "@/features/ai-tools/actions";
import { BusinessProfileForm } from "@/features/business-profile/business-profile-form";
import { useToolRunner } from "@/hooks/use-tool-runner";
import type { OfflinePlan } from "../schema";
import { OfflinePlanView } from "./offline-plan-view";

const COPY = TOOL_PAGES.offlineMarketing;

export function OfflinePlanWorkspace() {
  const tool = useToolRunner<OfflinePlan>("offline_plan");
  return (
    <>
      <BusinessProfileForm
        budgetMode="zero-allowed"
        pending={tool.isPending}
        error={tool.error}
        fieldErrors={tool.fieldErrors}
        sampleLabel={COPY.sampleLabel}
        onSample={(zeroBudget) => tool.showSample(zeroBudget ? SAMPLE_OFFLINE_PLAN_FREE : SAMPLE_OFFLINE_PLAN)}
        actions={[{ id: "offline", label: COPY.submitLabel, onRun: (profile) => tool.run(generateOfflinePlan, profile) }]}
      />
      <ResultRegion
        pending={tool.isPending}
        loadingText={COPY.loading}
        resultKey={tool.output ? `${tool.output.context.city}-${tool.output.context.budget}-${tool.output.isSample}` : null}
      >
        {tool.output && <OfflinePlanView output={tool.output} />}
      </ResultRegion>
    </>
  );
}
