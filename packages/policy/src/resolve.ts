// Resolve a stack of source policies into one frozen ResolvedPolicy.
//
// Order: System → Workspace → Workflow → Node (most general → most specific).
// Within each pass:
//   - allow* sets are unioned (more permissive specific can extend general)
//   - deny* sets are unioned (deny is sticky: any deny anywhere blocks)
//   - cost / runtime caps take the MOST RESTRICTIVE value (min of positive numbers)

import {
  type PolicyDocument,
  type ResolvedPolicy,
  PolicyDocumentSchema,
} from "@agent-platform/core";

function unionStrings(...lists: (string[] | undefined)[]): string[] {
  const set = new Set<string>();
  for (const l of lists) if (l) for (const v of l) set.add(v);
  return [...set];
}

function minDefined(...vals: (number | undefined)[]): number | undefined {
  let out: number | undefined;
  for (const v of vals) {
    if (v === undefined) continue;
    out = out === undefined ? v : Math.min(out, v);
  }
  return out;
}

export function resolvePolicies(
  policies: ReadonlyArray<PolicyDocument | undefined | null>,
): ResolvedPolicy {
  const docs = policies.filter((p): p is PolicyDocument => !!p);

  // Start from defaults so every field is set
  const base = PolicyDocumentSchema.parse({});

  for (const p of docs) {
    base.security.allowedTools = unionStrings(
      base.security.allowedTools,
      p.security?.allowedTools,
    );
    base.security.deniedTools = unionStrings(
      base.security.deniedTools,
      p.security?.deniedTools,
    );
    base.security.allowedModels = unionStrings(
      base.security.allowedModels,
      p.security?.allowedModels,
    );
    base.security.deniedModels = unionStrings(
      base.security.deniedModels,
      p.security?.deniedModels,
    );
    base.security.network = {
      allowedDomains: unionStrings(
        base.security.network?.allowedDomains,
        p.security?.network?.allowedDomains,
      ),
      deniedDomains: unionStrings(
        base.security.network?.deniedDomains,
        p.security?.network?.deniedDomains,
      ),
    };
    base.security.filesystem = {
      allowedReadPaths: unionStrings(
        base.security.filesystem?.allowedReadPaths,
        p.security?.filesystem?.allowedReadPaths,
      ),
      allowedWritePaths: unionStrings(
        base.security.filesystem?.allowedWritePaths,
        p.security?.filesystem?.allowedWritePaths,
      ),
    };

    base.cost.maxInputTokensPerTask = minDefined(
      base.cost.maxInputTokensPerTask,
      p.cost?.maxInputTokensPerTask,
    );
    base.cost.maxOutputTokensPerTask = minDefined(
      base.cost.maxOutputTokensPerTask,
      p.cost?.maxOutputTokensPerTask,
    );
    base.cost.maxCostUsdPerTask = minDefined(
      base.cost.maxCostUsdPerTask,
      p.cost?.maxCostUsdPerTask,
    );
    base.cost.maxCostUsdPerJob = minDefined(
      base.cost.maxCostUsdPerJob,
      p.cost?.maxCostUsdPerJob,
    );

    base.runtime.maxDurationSecondsPerTask = minDefined(
      base.runtime.maxDurationSecondsPerTask,
      p.runtime?.maxDurationSecondsPerTask,
    );
    base.runtime.maxRetries = minDefined(
      base.runtime.maxRetries,
      p.runtime?.maxRetries,
    );
    base.runtime.minOutputBytesDefault = minDefined(
      base.runtime.minOutputBytesDefault,
      p.runtime?.minOutputBytesDefault,
    );
  }

  return base;
}
