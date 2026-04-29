// LLMClient — a thin adapter that the SDK executor uses to call Anthropic/OpenAI.
// All SDK calls flow through here so policy enforcement has a single choke point.
// Never call `@anthropic-ai/sdk` or `openai` directly from worker code — go via this.
//
// v0.1: minimal shape, no streaming. Streaming arrives in v0.2 with the SSE loop.

import type {
  AgentExecutor,
  SdkExecutor,
  TokenUsage,
} from "@agent-platform/core";

export interface LLMRequest {
  // Composed by the worker: agent system prompt + skills + node prompt + inputs
  system: string;
  user: string;
  // The resolved policy decides max_tokens / temperature ceilings; this is the request.
  maxTokens?: number;
  temperature?: number;
}

export interface LLMResponse {
  text: string;
  usage: TokenUsage;
}

export interface LLMClient {
  call(req: LLMRequest): Promise<LLMResponse>;
}

/**
 * Factory: pick the right client implementation for an SDK-flavored executor.
 * Implementation lives in apps/worker/src/executors/sdk.ts (where the SDK deps install).
 * This file only declares the contract.
 */
export type LLMClientFactory = (executor: SdkExecutor) => LLMClient;

/** Type guard: does this executor target the SDK path? */
export function isSdkExecutor(e: AgentExecutor): e is SdkExecutor {
  return e.kind === "sdk";
}
