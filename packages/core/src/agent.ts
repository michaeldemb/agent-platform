// Agent executor — discriminated union persisted as Agent.executor JSON.
// Two flavors today: spawn a CLI subprocess, or call a provider SDK directly.

import { z } from "zod";

// ---------------- Token usage shape (post-flight accounting) ----------------

export const TokenUsageSchema = z.object({
  inputTokens: z.number().int().nonnegative().default(0),
  outputTokens: z.number().int().nonnegative().default(0),
  cacheCreationInputTokens: z.number().int().nonnegative().default(0),
  cacheReadInputTokens: z.number().int().nonnegative().default(0),
  // USD cost. SDK responses include this; CLI may not (codex). Default 0.
  costUsd: z.number().nonnegative().default(0),
});
export type TokenUsage = z.infer<typeof TokenUsageSchema>;

// ---------------- CLI executor ----------------

export const CliExecutorSchema = z.object({
  kind: z.literal("cli"),
  // Path or PATH-resolvable name (e.g. "claude", "codex", "/usr/local/bin/foo")
  bin: z.string().min(1),
  // Static argv prepended on every invocation. Per-task argv is built by the executor.
  args: z.array(z.string()).default([]),
  // Environment variables the child may receive. Default = empty allow-list, the executor
  // injects only what's needed (HTTP_PROXY, API keys gated by policy, etc.).
  envWhitelist: z.array(z.string()).default([]),
  // How to extract token usage from the run.
  // - "claude-json": last line is JSON with {usage, total_cost_usd} (claude --output-format json)
  // - "codex-stderr": stderr ends with "tokens used\n<N,NNN>" (codex exec)
  // - "none": no token capture (zeros recorded)
  tokenParser: z.enum(["claude-json", "codex-stderr", "none"]).default("none"),
  // What stream to capture as the "output" (the report content).
  // claude --output-format json puts JSON on stdout; we extract .result with jq-equivalent.
  // codex puts the response on stdout. "stdout" is right for both today.
  outputStream: z.enum(["stdout", "json-stdout-result"]).default("stdout"),
});
export type CliExecutor = z.infer<typeof CliExecutorSchema>;

// ---------------- SDK executor ----------------

export const SdkProviderSchema = z.enum(["anthropic", "openai"]);
export type SdkProvider = z.infer<typeof SdkProviderSchema>;

export const SdkExecutorSchema = z.object({
  kind: z.literal("sdk"),
  provider: SdkProviderSchema,
  model: z.string().min(1),
  options: z
    .object({
      maxTokens: z.number().int().positive().optional(),
      temperature: z.number().min(0).max(2).optional(),
      // Whether to stream the response (worker still aggregates before commit)
      stream: z.boolean().default(false),
      // For Anthropic: enable extended thinking, cache control, etc.
      extra: z.record(z.string(), z.unknown()).optional(),
    })
    .default({ stream: false }),
});
export type SdkExecutor = z.infer<typeof SdkExecutorSchema>;

// ---------------- Tagged union ----------------

export const AgentExecutorSchema = z.discriminatedUnion("kind", [
  CliExecutorSchema,
  SdkExecutorSchema,
]);
export type AgentExecutor = z.infer<typeof AgentExecutorSchema>;
