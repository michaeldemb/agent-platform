// PolicyDocument — what's stored in Policy.body and PolicySnapshot.body.
// Snapshots are *resolved* (System → Workspace → Workflow → Node merged into one doc).
// Source policies are *partial* — any field may be omitted and inherited.

import { z } from "zod";

// Each rule list uses set semantics: allow = union, deny = union (deny wins).
const StringSetSchema = z.array(z.string()).default([]);

export const SecurityPolicySchema = z
  .object({
    allowedTools: StringSetSchema,
    deniedTools: StringSetSchema,
    network: z
      .object({
        allowedDomains: StringSetSchema,
        deniedDomains: StringSetSchema,
      })
      .default({ allowedDomains: [], deniedDomains: [] }),
    filesystem: z
      .object({
        allowedReadPaths: StringSetSchema,
        allowedWritePaths: StringSetSchema,
      })
      .default({ allowedReadPaths: [], allowedWritePaths: [] }),
    allowedModels: StringSetSchema,
    deniedModels: StringSetSchema,
  })
  .partial();
export type SecurityPolicy = z.infer<typeof SecurityPolicySchema>;

export const CostPolicySchema = z
  .object({
    maxInputTokensPerTask: z.number().int().positive().optional(),
    maxOutputTokensPerTask: z.number().int().positive().optional(),
    maxCostUsdPerTask: z.number().positive().optional(),
    maxCostUsdPerJob: z.number().positive().optional(),
  })
  .partial();
export type CostPolicy = z.infer<typeof CostPolicySchema>;

export const RuntimePolicySchema = z
  .object({
    maxDurationSecondsPerTask: z.number().int().positive().optional(),
    maxRetries: z.number().int().nonnegative().optional(),
    minOutputBytesDefault: z.number().int().nonnegative().optional(),
  })
  .partial();
export type RuntimePolicy = z.infer<typeof RuntimePolicySchema>;

export const PolicyDocumentSchema = z.object({
  security: SecurityPolicySchema.default({}),
  cost: CostPolicySchema.default({}),
  runtime: RuntimePolicySchema.default({}),
});
export type PolicyDocument = z.infer<typeof PolicyDocumentSchema>;

// Resolved snapshots set every field (defaults filled in).
export const ResolvedPolicySchema = PolicyDocumentSchema;
export type ResolvedPolicy = PolicyDocument;
