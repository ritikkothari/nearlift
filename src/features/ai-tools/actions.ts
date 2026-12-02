"use server";

import { runTool } from "@/features/business-profile/run-tool";
import { buildInstagramPlanPrompt } from "@/features/instagram-plan/prompt";
import { instagramPlanSchema, type InstagramPlan } from "@/features/instagram-plan/schema";
import { buildMarketReportPrompt } from "@/features/market-report/prompt";
import { marketReportSchema, type MarketReport } from "@/features/market-report/schema";
import { buildMarketingPlanPrompt } from "@/features/marketing-plan/prompt";
import { marketingPlanSchema, type MarketingPlan } from "@/features/marketing-plan/schema";
import { buildOfflinePrompt } from "@/features/offline-marketing/prompt";
import { offlinePlanSchema, type OfflinePlan } from "@/features/offline-marketing/schema";
import type { ToolResult } from "@/types/tool";

// Server actions for the AI tools. Prompts are built on the server from the
// validated profile, so the API key can't be used for arbitrary prompts.

export async function generateMarketReport(input: unknown): Promise<ToolResult<MarketReport>> {
  return runTool({ rawInput: input, schema: marketReportSchema, buildPrompt: buildMarketReportPrompt, budget: "required" });
}

export async function generateMarketingPlan(input: unknown): Promise<ToolResult<MarketingPlan>> {
  return runTool({ rawInput: input, schema: marketingPlanSchema, buildPrompt: buildMarketingPlanPrompt, budget: "required" });
}

export async function generateInstagramPlan(input: unknown): Promise<ToolResult<InstagramPlan>> {
  return runTool({ rawInput: input, schema: instagramPlanSchema, buildPrompt: buildInstagramPlanPrompt, budget: "ignored" });
}

export async function generateOfflinePlan(input: unknown): Promise<ToolResult<OfflinePlan>> {
  return runTool({ rawInput: input, schema: offlinePlanSchema, buildPrompt: buildOfflinePrompt, budget: "zero-allowed" });
}
