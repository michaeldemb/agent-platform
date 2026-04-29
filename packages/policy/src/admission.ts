// Pre-flight admission: decide whether a Task may run before any tokens are spent.
// Called by the scheduler immediately before enqueueing each Task.

import type { ResolvedPolicy } from "@agent-platform/core";

export interface AdmissionContext {
  policy: ResolvedPolicy;
  /** Tools the task plans to invoke. */
  requestedTools: string[];
  /** Model the task will call (for SDK executors) or the CLI binary name. */
  model: string;
  /** Already-accumulated job cost in USD. */
  jobCostUsdSoFar: number;
  /** Coarse pre-estimate of this task's cost (input_tokens × rate). */
  estimatedTaskCostUsd: number;
}

export type AdmissionResult =
  | { ok: true }
  | { ok: false; rule: string; reason: string };

export function admit(ctx: AdmissionContext): AdmissionResult {
  const { policy, requestedTools, model } = ctx;

  // Tool deny wins
  for (const t of requestedTools) {
    if (policy.security.deniedTools?.includes(t)) {
      return {
        ok: false,
        rule: "security.deniedTools",
        reason: `tool '${t}' is denied`,
      };
    }
  }
  // Tool allow-list (only enforced if non-empty)
  if (policy.security.allowedTools && policy.security.allowedTools.length > 0) {
    for (const t of requestedTools) {
      if (!policy.security.allowedTools.includes(t)) {
        return {
          ok: false,
          rule: "security.allowedTools",
          reason: `tool '${t}' not in allow-list`,
        };
      }
    }
  }

  // Model deny wins
  if (policy.security.deniedModels?.includes(model)) {
    return {
      ok: false,
      rule: "security.deniedModels",
      reason: `model '${model}' is denied`,
    };
  }
  if (
    policy.security.allowedModels &&
    policy.security.allowedModels.length > 0 &&
    !policy.security.allowedModels.includes(model)
  ) {
    return {
      ok: false,
      rule: "security.allowedModels",
      reason: `model '${model}' not in allow-list`,
    };
  }

  // Cost cap (job-level)
  const cap = policy.cost.maxCostUsdPerJob;
  if (cap !== undefined) {
    const projected = ctx.jobCostUsdSoFar + ctx.estimatedTaskCostUsd;
    if (projected > cap) {
      return {
        ok: false,
        rule: "cost.maxCostUsdPerJob",
        reason: `projected $${projected.toFixed(4)} > cap $${cap.toFixed(4)}`,
      };
    }
  }

  // Per-task cost cap
  const perTask = policy.cost.maxCostUsdPerTask;
  if (perTask !== undefined && ctx.estimatedTaskCostUsd > perTask) {
    return {
      ok: false,
      rule: "cost.maxCostUsdPerTask",
      reason: `estimated $${ctx.estimatedTaskCostUsd.toFixed(4)} > cap $${perTask.toFixed(4)}`,
    };
  }

  return { ok: true };
}
