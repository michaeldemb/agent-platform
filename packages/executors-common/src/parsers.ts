// Token parsers — direct ports of the bash extract_codex_tokens / extract_claude_tokens
// from run_competitive_pipeline.sh. The bash versions are the spec; if these diverge,
// the bash file wins.

import type { TokenUsage } from "@agent-platform/core";

const ZERO: TokenUsage = {
  inputTokens: 0,
  outputTokens: 0,
  cacheCreationInputTokens: 0,
  cacheReadInputTokens: 0,
  costUsd: 0,
};

/**
 * Parse claude --output-format json output.
 * Bash equivalent: jq -r '.usage.input_tokens // 0' "$jsonfile" etc.
 *
 * The CLI prints a single JSON object on stdout with .result, .usage, .total_cost_usd.
 */
export function parseClaudeJson(stdout: string): {
  result: string;
  usage: TokenUsage;
} {
  let parsed: unknown;
  try {
    parsed = JSON.parse(stdout);
  } catch {
    return { result: stdout, usage: ZERO };
  }
  if (!parsed || typeof parsed !== "object") {
    return { result: stdout, usage: ZERO };
  }
  const obj = parsed as Record<string, unknown>;
  const result = typeof obj.result === "string" ? obj.result : stdout;
  const u = (obj.usage as Record<string, unknown> | undefined) ?? {};
  const usage: TokenUsage = {
    inputTokens: numOrZero(u.input_tokens),
    outputTokens: numOrZero(u.output_tokens),
    cacheCreationInputTokens: numOrZero(u.cache_creation_input_tokens),
    cacheReadInputTokens: numOrZero(u.cache_read_input_tokens),
    costUsd: numOrZero(obj.total_cost_usd),
  };
  return { result, usage };
}

/**
 * Parse codex exec stderr.
 * Bash equivalent: awk '/^tokens used$/ {getline; gsub(/[, ]/,""); print; exit}' "$logfile"
 *
 * The CLI prints "tokens used\n<N,NNN>" near the end of stderr. No input/output split,
 * no USD cost — codex doesn't expose them. We record the total in `inputTokens` so the
 * grand total math at the UI is right; the breakdown columns will be zero.
 *
 * Returning the total in `inputTokens` is a pragmatic shortcut; downstream UI should
 * key off `inputTokens + outputTokens` for "total" rather than treating them as a
 * meaningful split for codex rows.
 */
export function parseCodexStderr(stderr: string): TokenUsage {
  const lines = stderr.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    if (lines[i]?.trim() === "tokens used") {
      const next = lines[i + 1];
      if (next === undefined) break;
      const cleaned = next.replace(/[, ]/g, "");
      const n = Number.parseInt(cleaned, 10);
      if (Number.isFinite(n) && n >= 0) {
        return { ...ZERO, inputTokens: n };
      }
    }
  }
  return ZERO;
}

function numOrZero(v: unknown): number {
  if (typeof v === "number" && Number.isFinite(v) && v >= 0) return v;
  return 0;
}
