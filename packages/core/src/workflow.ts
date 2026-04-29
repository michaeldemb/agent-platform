// Workflow definition types — the JSON shape persisted in WorkflowVersion.graph.
// Validated by Zod on save; deserialized by the worker scheduler at job start.

import { z } from "zod";

// Branded primitive types so we don't accidentally swap node ids and channel names.
export type NodeId = string & { readonly __brand: "NodeId" };
export type ChannelName = string & { readonly __brand: "ChannelName" };
export type AgentRef = string & { readonly __brand: "AgentRef" };

// ---------------- Halt predicates (for v0.2 loop nodes) ----------------

export const HaltPredicateSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("maxTurns") }),
  z.object({
    kind: z.literal("lastMessageMatches"),
    schema: z.string(),
    field: z.string(),
    equals: z.unknown(),
  }),
  z.object({
    kind: z.literal("expr"),
    jsonLogic: z.unknown(),
  }),
]);
export type HaltPredicate = z.infer<typeof HaltPredicateSchema>;

// ---------------- Per-node config ----------------

export const AgentNodeConfigSchema = z.object({
  // Override the agent's system prompt for this node, if any
  systemPromptOverride: z.string().optional(),
  // Tool whitelist for this node specifically (intersected with agent + policy)
  enabledTools: z.array(z.string()).optional(),
  // Skill version pins for this node only
  skillVersionPins: z.record(z.string(), z.number()).optional(),
  // Min output bytes for resume "is this output substantive?" check
  minOutputBytes: z.number().int().nonnegative().default(500),
  // Per-node policy override (rare; usually inherit)
  policyOverrides: z.unknown().optional(),
});
export type AgentNodeConfig = z.infer<typeof AgentNodeConfigSchema>;

// ---------------- Node kinds ----------------
// v0 ships `agent` + `transform`. `loop` and `human` are reserved in the union
// so persisted graphs containing them will round-trip; runtime support comes in v0.2.

export const WorkflowNodeSchema = z.discriminatedUnion("kind", [
  z.object({
    id: z.string().min(1),
    kind: z.literal("agent"),
    agent: z.string().min(1),
    inputs: z.array(z.string()).default([]),
    outputs: z.array(z.string()).default([]),
    config: AgentNodeConfigSchema.default({ minOutputBytes: 500 }),
    label: z.string().optional(),
    // For UI layout (filled by visual builder)
    position: z.object({ x: z.number(), y: z.number() }).optional(),
  }),
  z.object({
    id: z.string().min(1),
    kind: z.literal("transform"),
    fn: z.enum(["merge", "select", "jq"]),
    expr: z.string(),
    inputs: z.array(z.string()).default([]),
    outputs: z.array(z.string()).default([]),
    label: z.string().optional(),
    position: z.object({ x: z.number(), y: z.number() }).optional(),
  }),
  // Reserved — v0.2
  z.object({
    id: z.string().min(1),
    kind: z.literal("loop"),
    participants: z.array(z.string().min(1)).min(2),
    halt: HaltPredicateSchema,
    maxTurns: z.number().int().positive(),
    inputs: z.array(z.string()).default([]),
    outputs: z.array(z.string()).default([]),
    label: z.string().optional(),
    position: z.object({ x: z.number(), y: z.number() }).optional(),
  }),
  // Reserved — v0.2
  z.object({
    id: z.string().min(1),
    kind: z.literal("human"),
    promptTemplate: z.string(),
    timeoutSec: z.number().int().positive(),
    inputs: z.array(z.string()).default([]),
    outputs: z.array(z.string()).default([]),
    label: z.string().optional(),
    position: z.object({ x: z.number(), y: z.number() }).optional(),
  }),
]);
export type WorkflowNode = z.infer<typeof WorkflowNodeSchema>;

export const WorkflowEdgeSchema = z.object({
  id: z.string().min(1),
  from: z.object({ node: z.string(), channel: z.string() }),
  to: z.object({ node: z.string(), channel: z.string() }),
  // "data" or "control" — affects rendering and (in v0.2) loop semantics
  kind: z.enum(["data", "control"]).default("data"),
});
export type WorkflowEdge = z.infer<typeof WorkflowEdgeSchema>;

// ---------------- Whole workflow graph ----------------

export const WorkflowGraphSchema = z
  .object({
    nodes: z.array(WorkflowNodeSchema),
    edges: z.array(WorkflowEdgeSchema),
    // The Policy.id used as the workflow-level default; resolved at job creation
    defaultPolicyId: z.string().optional(),
    // Channels expected as workflow-level inputs (provided in Job.inputs)
    inputChannels: z.array(z.string()).default([]),
    // Channels considered the workflow's final outputs
    outputChannels: z.array(z.string()).default([]),
  })
  .refine(
    (g) => {
      // Node ids must be unique
      const seen = new Set<string>();
      for (const n of g.nodes) {
        if (seen.has(n.id)) return false;
        seen.add(n.id);
      }
      return true;
    },
    { message: "Duplicate node id in workflow graph" },
  )
  .refine(
    (g) => {
      // Every edge endpoint must reference an existing node
      const ids = new Set(g.nodes.map((n) => n.id));
      return g.edges.every((e) => ids.has(e.from.node) && ids.has(e.to.node));
    },
    { message: "Edge references unknown node id" },
  );
export type WorkflowGraph = z.infer<typeof WorkflowGraphSchema>;
