"use client";

import { useCallback, useState, useTransition } from "react";
import type { ResultContext } from "@/features/business-profile/schema";
import { trackEvent, trackToolGenerated } from "@/features/analytics/track";
import { ANALYTICS_EVENTS } from "@/constants/analytics";
import { ERRORS } from "@/constants/validation";
import type { ToolResult, ToolSample } from "@/types/tool";

export interface ToolOutput<T> {
  context: ResultContext;
  data: T;
  isSample: boolean;
}

/**
 * State for one AI tool: runs the server action, keeps the latest result or
 * error, and shows samples. <ResultRegion> scrolls new results into view.
 */
export function useToolRunner<T>(toolName: string) {
  const [output, setOutput] = useState<ToolOutput<T> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isPending, startTransition] = useTransition();
  const run = useCallback(
    (action: (input: unknown) => Promise<ToolResult<T>>, input: unknown) => {
      setError(null);
      setFieldErrors({});
      startTransition(async () => {
        try {
          const result = await action(input);
          if (result.ok) {
            setOutput({ context: result.context, data: result.data, isSample: false });
            trackToolGenerated(toolName);
          } else {
            setError(result.error);
            setFieldErrors(result.fieldErrors ?? {});
          }
        } catch {
          setError(ERRORS.generic);
        }
      });
    },
    [toolName],
  );

  const showSample = useCallback(
    (sample: ToolSample<T>) => {
      setError(null);
      setFieldErrors({});
      setOutput({ context: sample.context, data: structuredClone(sample.result), isSample: true });
      trackEvent(ANALYTICS_EVENTS.sampleViewed, { tool: toolName });
    },
    [toolName],
  );

  return { output, error, fieldErrors, isPending, run, showSample };
}
