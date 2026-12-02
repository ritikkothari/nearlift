"use client";

import { ResultRegion } from "@/components/tool/result-region";
import { TOOL_PAGES } from "@/constants/content/tools";
import { SAMPLE_INSTAGRAM_PLAN } from "@/constants/samples/instagram-plan";
import { generateInstagramPlan } from "@/features/ai-tools/actions";
import { BusinessProfileForm } from "@/features/business-profile/business-profile-form";
import { useToolRunner } from "@/hooks/use-tool-runner";
import type { InstagramPlan } from "../schema";
import { InstagramPlanView } from "./instagram-plan-view";

const COPY = TOOL_PAGES.instagramPlan;

export function InstagramPlanWorkspace() {
  const tool = useToolRunner<InstagramPlan>("instagram_plan");
  return (
    <>
      <BusinessProfileForm
        budgetMode="ignored"
        pending={tool.isPending}
        error={tool.error}
        fieldErrors={tool.fieldErrors}
        sampleLabel={COPY.sampleLabel}
        onSample={() => tool.showSample(SAMPLE_INSTAGRAM_PLAN)}
        actions={[{ id: "instagram", label: COPY.submitLabel, onRun: (profile) => tool.run(generateInstagramPlan, profile) }]}
      />
      <ResultRegion pending={tool.isPending} loadingText={COPY.loading} resultKey={tool.output ? `${tool.output.context.city}-${tool.output.isSample}` : null}>
        {tool.output && <InstagramPlanView output={tool.output} />}
      </ResultRegion>
    </>
  );
}
