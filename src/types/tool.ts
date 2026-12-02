import type { ResultContext } from "@/features/business-profile/schema";

/** A canned example result for a tool, shown with "See a sample". */
export interface ToolSample<T> {
  context: ResultContext;
  result: T;
}

/** What every AI tool's server action returns. */
export type ToolResult<T> =
  | { ok: true; context: ResultContext; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };
