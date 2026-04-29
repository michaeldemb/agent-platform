// RunEvent shapes — each event is appended to the run_events table and fanned
// out to UI consumers via SSE. The RunEvent.body JSON is typed by `kind`.

import { z } from "zod";

const Base = {
  jobId: z.string(),
  ts: z.union([z.date(), z.string()]),
};

export const RunEventSchema = z.discriminatedUnion("kind", [
  z.object({ ...Base, kind: z.literal("job.started") }),

  z.object({
    ...Base,
    kind: z.literal("task.started"),
    taskId: z.string(),
    nodeId: z.string(),
    attempt: z.number().int(),
    workerId: z.string(),
  }),

  z.object({
    ...Base,
    kind: z.literal("task.heartbeat"),
    taskId: z.string(),
    nodeId: z.string(),
    bytes: z.number().int().nonnegative(),
    elapsedMs: z.number().int().nonnegative(),
  }),

  z.object({
    ...Base,
    kind: z.literal("task.tokens"),
    taskId: z.string(),
    nodeId: z.string(),
    inputTokens: z.number().int().nonnegative(),
    outputTokens: z.number().int().nonnegative(),
    cacheCreationInputTokens: z.number().int().nonnegative().default(0),
    cacheReadInputTokens: z.number().int().nonnegative().default(0),
    costUsd: z.number().nonnegative().default(0),
  }),

  z.object({
    ...Base,
    kind: z.literal("task.finished"),
    taskId: z.string(),
    nodeId: z.string(),
    status: z.enum(["succeeded", "failed", "skipped"]),
    durationMs: z.number().int().nonnegative(),
  }),

  z.object({
    ...Base,
    kind: z.literal("task.skipped-resume"),
    taskId: z.string(),
    nodeId: z.string(),
    reason: z.string(),
  }),

  z.object({
    ...Base,
    kind: z.literal("policy.denied"),
    taskId: z.string().optional(),
    nodeId: z.string().optional(),
    rule: z.string(),
    reason: z.string(),
  }),

  z.object({
    ...Base,
    kind: z.literal("job.finished"),
    status: z.enum(["succeeded", "failed", "cancelled", "paused"]),
    durationMs: z.number().int().nonnegative(),
  }),
]);
export type RunEvent = z.infer<typeof RunEventSchema>;
export type RunEventKind = RunEvent["kind"];
