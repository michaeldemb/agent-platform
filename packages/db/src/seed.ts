// Seed — populates the platform with the existing competitive-intel pipeline:
//   - Default policy (system-wide)
//   - Tool registry
//   - 5 Skills imported from CompetitorsAghents/prompt_*.md files
//   - 11 Agents (one per role × executor pairing)
//   - The 8-stage Workflow as a single WorkflowVersion graph
//
// Running this populates the DB with the canonical regression baseline. After it
// completes, the existing bash pipeline can be reproduced through the platform
// once the worker scheduler/executors ship.

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { prisma } from "./index.js";
import type {
  AgentExecutor,
  CliExecutor,
  PolicyDocument,
  WorkflowGraph,
  WorkflowEdge,
  WorkflowNode,
} from "@agent-platform/core";

// Existing bash pipeline lives next door; prompt files are imported as Skills.
const BASH_PROJECT =
  process.env.BASH_PROJECT ??
  resolve(import.meta.dirname, "../../../../CompetitorsAghents");

function readPrompt(name: string): string {
  return readFileSync(resolve(BASH_PROJECT, name), "utf8");
}

// ---------------- Default policy ----------------
// Mirrors the bash pipeline's permissive defaults but with sensible cost/runtime caps.
const DEFAULT_POLICY: PolicyDocument = {
  security: {
    allowedTools: ["web_search", "fs_read", "fs_write", "http_fetch"],
    deniedTools: [],
    network: {
      allowedDomains: [], // empty = no allow-list enforcement (deny-only mode)
      deniedDomains: [],
    },
    filesystem: {
      allowedReadPaths: [],
      allowedWritePaths: [],
    },
    allowedModels: [],
    deniedModels: [],
  },
  cost: {
    maxCostUsdPerJob: 25, // generous; user can tighten per-workflow
    maxCostUsdPerTask: 10,
  },
  runtime: {
    maxDurationSecondsPerTask: 60 * 30, // 30 min per task
    maxRetries: 2,
    minOutputBytesDefault: 500,
  },
};

// ---------------- Executor templates ----------------
// Mirror the bash run_codex / run_claude functions exactly.
const CODEX_CLI: CliExecutor = {
  kind: "cli",
  bin: process.env.CODEX_CLI_BIN ?? "codex",
  args: ["exec", "--skip-git-repo-check"],
  envWhitelist: ["HOME", "PATH", "OPENAI_API_KEY"],
  tokenParser: "codex-stderr",
  outputStream: "stdout",
};

const CLAUDE_CLI: CliExecutor = {
  kind: "cli",
  bin: process.env.CLAUDE_CLI_BIN ?? "claude",
  args: ["-p", "--output-format", "json", "--no-session-persistence"],
  envWhitelist: ["HOME", "PATH", "ANTHROPIC_API_KEY"],
  tokenParser: "claude-json",
  outputStream: "json-stdout-result",
};

// ---------------- Agent definitions ----------------
// One agent per role × CLI pairing in the bash pipeline.
const agents: Array<{
  name: string;
  displayName: string;
  description: string;
  executor: AgentExecutor;
  skills: string[]; // Skill.name values, in order
}> = [
  {
    name: "codex-researcher",
    displayName: "Codex Researcher",
    description: "Generates the initial competitive analysis report via codex CLI",
    executor: CODEX_CLI,
    skills: ["competitive-research"],
  },
  {
    name: "claude-researcher",
    displayName: "Claude Researcher",
    description: "Generates the initial competitive analysis report via claude CLI",
    executor: CLAUDE_CLI,
    skills: ["competitive-research"],
  },
  {
    name: "codex-qc",
    displayName: "Codex QC",
    description: "Audits a competitor analysis report via codex CLI",
    executor: CODEX_CLI,
    skills: ["competitive-qc"],
  },
  {
    name: "claude-qc",
    displayName: "Claude QC",
    description: "Audits a competitor analysis report via claude CLI",
    executor: CLAUDE_CLI,
    skills: ["competitive-qc"],
  },
  {
    name: "codex-revisor",
    displayName: "Codex Revisor",
    description: "Revises a report using QA findings via codex CLI",
    executor: CODEX_CLI,
    skills: ["competitive-revisor"],
  },
  {
    name: "claude-revisor",
    displayName: "Claude Revisor",
    description: "Revises a report using QA findings via claude CLI",
    executor: CLAUDE_CLI,
    skills: ["competitive-revisor"],
  },
  {
    name: "codex-merger",
    displayName: "Codex Merger",
    description: "Merges two revised reports into one unified report",
    executor: CODEX_CLI,
    skills: ["competitive-research"], // uses the same structural rules
  },
  {
    name: "codex-finalizer",
    displayName: "Codex Finalizer",
    description: "Applies dual QC results to the unified report for the final output",
    executor: CODEX_CLI,
    skills: ["competitive-revisor"],
  },
  {
    name: "claude-battle-card",
    displayName: "Claude Battle Card Author",
    description: "Distills a long report into a 3-page sales battle card",
    executor: CLAUDE_CLI,
    skills: ["competitive-battle-card"],
  },
  {
    name: "codex-doc-converter",
    displayName: "Codex DOCX Converter",
    description: "Converts the final markdown + battle card into polished DOCX files",
    executor: { ...CODEX_CLI, args: ["exec", "--full-auto", "--skip-git-repo-check"] },
    skills: ["doc-convert"],
  },
];

// ---------------- The 8-stage workflow graph ----------------
// Channels mirror the bash variable names so the mapping is trivially auditable.
const wfNodes: WorkflowNode[] = [
  // Stage 1: parallel research
  {
    id: "research_codex",
    kind: "agent",
    agent: "codex-researcher",
    inputs: ["competitor", "workflow", "competitors_md"],
    outputs: ["codex_research_md"],
    config: { minOutputBytes: 1000 },
    label: "Stage 1a · Research (codex)",
  },
  {
    id: "research_claude",
    kind: "agent",
    agent: "claude-researcher",
    inputs: ["competitor", "workflow", "competitors_md"],
    outputs: ["claude_research_md"],
    config: { minOutputBytes: 1000 },
    label: "Stage 1b · Research (claude)",
  },
  // Stage 2: cross-verification (codex QCs claude's output, claude QCs codex's output)
  {
    id: "qc_codex_on_claude",
    kind: "agent",
    agent: "codex-qc",
    inputs: ["competitor", "workflow", "claude_research_md"],
    outputs: ["codex_qc_on_claude_md"],
    config: { minOutputBytes: 1000 },
    label: "Stage 2a · QC (codex → claude)",
  },
  {
    id: "qc_claude_on_codex",
    kind: "agent",
    agent: "claude-qc",
    inputs: ["competitor", "workflow", "codex_research_md"],
    outputs: ["claude_qc_on_codex_md"],
    config: { minOutputBytes: 1000 },
    label: "Stage 2b · QC (claude → codex)",
  },
  // Stage 3: revisions (each agent revises its own report using opposing QC)
  {
    id: "revise_codex",
    kind: "agent",
    agent: "codex-revisor",
    inputs: ["codex_research_md", "claude_qc_on_codex_md"],
    outputs: ["codex_revised_md"],
    config: { minOutputBytes: 1000 },
    label: "Stage 3a · Revise (codex)",
  },
  {
    id: "revise_claude",
    kind: "agent",
    agent: "claude-revisor",
    inputs: ["claude_research_md", "codex_qc_on_claude_md"],
    outputs: ["claude_revised_md"],
    config: { minOutputBytes: 1000 },
    label: "Stage 3b · Revise (claude)",
  },
  // Stage 4: merge revised reports into one unified
  {
    id: "merge_codex",
    kind: "agent",
    agent: "codex-merger",
    inputs: ["codex_revised_md", "claude_revised_md", "competitor", "workflow"],
    outputs: ["unified_md"],
    config: { minOutputBytes: 1000 },
    label: "Stage 4 · Merge (codex)",
  },
  // Stage 5: dual verification of unified
  {
    id: "qc_codex_on_unified",
    kind: "agent",
    agent: "codex-qc",
    inputs: ["competitor", "workflow", "unified_md"],
    outputs: ["codex_qc_on_unified_md"],
    config: { minOutputBytes: 1000 },
    label: "Stage 5a · QC unified (codex)",
  },
  {
    id: "qc_claude_on_unified",
    kind: "agent",
    agent: "claude-qc",
    inputs: ["competitor", "workflow", "unified_md"],
    outputs: ["claude_qc_on_unified_md"],
    config: { minOutputBytes: 1000 },
    label: "Stage 5b · QC unified (claude)",
  },
  // Stage 6: final revision using BOTH QC outputs
  {
    id: "final_codex",
    kind: "agent",
    agent: "codex-finalizer",
    inputs: ["unified_md", "codex_qc_on_unified_md", "claude_qc_on_unified_md"],
    outputs: ["final_md"],
    config: { minOutputBytes: 1000 },
    label: "Stage 6 · Final revision (codex)",
  },
  // Stage 7: battle card from final
  {
    id: "battle_card_claude",
    kind: "agent",
    agent: "claude-battle-card",
    inputs: ["competitor", "workflow", "final_md"],
    outputs: ["battle_card_md"],
    config: { minOutputBytes: 500 },
    label: "Stage 7 · Battle card (claude)",
  },
  // Stage 8: DOCX conversion of final + battle card
  {
    id: "docx_conversion",
    kind: "agent",
    agent: "codex-doc-converter",
    inputs: ["final_md", "battle_card_md"],
    outputs: ["final_docx_path", "battle_card_docx_path"],
    config: { minOutputBytes: 1 },
    label: "Stage 8 · DOCX conversion (codex)",
  },
];

const wfEdges: WorkflowEdge[] = [
  // Stage 1 → Stage 2 (the cross-pattern)
  { id: "e1", from: { node: "research_claude", channel: "claude_research_md" }, to: { node: "qc_codex_on_claude", channel: "claude_research_md" }, kind: "data" },
  { id: "e2", from: { node: "research_codex",  channel: "codex_research_md"  }, to: { node: "qc_claude_on_codex", channel: "codex_research_md"  }, kind: "data" },
  // Stage 2 + Stage 1 → Stage 3
  { id: "e3", from: { node: "research_codex",     channel: "codex_research_md"     }, to: { node: "revise_codex",  channel: "codex_research_md"     }, kind: "data" },
  { id: "e4", from: { node: "qc_claude_on_codex", channel: "claude_qc_on_codex_md" }, to: { node: "revise_codex",  channel: "claude_qc_on_codex_md" }, kind: "data" },
  { id: "e5", from: { node: "research_claude",    channel: "claude_research_md"    }, to: { node: "revise_claude", channel: "claude_research_md"    }, kind: "data" },
  { id: "e6", from: { node: "qc_codex_on_claude", channel: "codex_qc_on_claude_md" }, to: { node: "revise_claude", channel: "codex_qc_on_claude_md" }, kind: "data" },
  // Stage 3 → Stage 4 (merge)
  { id: "e7", from: { node: "revise_codex",  channel: "codex_revised_md"  }, to: { node: "merge_codex", channel: "codex_revised_md"  }, kind: "data" },
  { id: "e8", from: { node: "revise_claude", channel: "claude_revised_md" }, to: { node: "merge_codex", channel: "claude_revised_md" }, kind: "data" },
  // Stage 4 → Stage 5 (dual QC of unified)
  { id: "e9",  from: { node: "merge_codex", channel: "unified_md" }, to: { node: "qc_codex_on_unified",  channel: "unified_md" }, kind: "data" },
  { id: "e10", from: { node: "merge_codex", channel: "unified_md" }, to: { node: "qc_claude_on_unified", channel: "unified_md" }, kind: "data" },
  // Stage 5 + Stage 4 → Stage 6
  { id: "e11", from: { node: "merge_codex",          channel: "unified_md"               }, to: { node: "final_codex", channel: "unified_md"               }, kind: "data" },
  { id: "e12", from: { node: "qc_codex_on_unified",  channel: "codex_qc_on_unified_md"   }, to: { node: "final_codex", channel: "codex_qc_on_unified_md"   }, kind: "data" },
  { id: "e13", from: { node: "qc_claude_on_unified", channel: "claude_qc_on_unified_md"  }, to: { node: "final_codex", channel: "claude_qc_on_unified_md"  }, kind: "data" },
  // Stage 6 → Stage 7 + Stage 8
  { id: "e14", from: { node: "final_codex",         channel: "final_md"        }, to: { node: "battle_card_claude", channel: "final_md"        }, kind: "data" },
  { id: "e15", from: { node: "final_codex",         channel: "final_md"        }, to: { node: "docx_conversion",    channel: "final_md"        }, kind: "data" },
  { id: "e16", from: { node: "battle_card_claude",  channel: "battle_card_md"  }, to: { node: "docx_conversion",    channel: "battle_card_md"  }, kind: "data" },
];

const arkonaGraph: WorkflowGraph = {
  nodes: wfNodes,
  edges: wfEdges,
  inputChannels: ["competitor", "workflow", "competitors_md"],
  outputChannels: ["final_md", "battle_card_md", "final_docx_path", "battle_card_docx_path"],
};

// ---------------- Seed runner ----------------

async function main() {
  console.log(`[seed] reading prompts from ${BASH_PROJECT}`);

  // 1. Default policy
  const defaultPolicy = await prisma.policy.upsert({
    where: { name: "system-default" },
    update: { body: DEFAULT_POLICY },
    create: {
      name: "system-default",
      scope: "SYSTEM",
      isDefault: true,
      body: DEFAULT_POLICY,
    },
  });
  console.log(`[seed] policy: ${defaultPolicy.name}`);

  // 2. Tools
  const tools = [
    { name: "web_search", category: "search", displayName: "Web Search" },
    { name: "fs_read", category: "fs", displayName: "Filesystem Read" },
    { name: "fs_write", category: "fs", displayName: "Filesystem Write" },
    { name: "http_fetch", category: "http", displayName: "HTTP Fetch" },
    { name: "shell", category: "shell", displayName: "Shell Exec" },
  ];
  for (const t of tools) {
    await prisma.tool.upsert({
      where: { name: t.name },
      update: {},
      create: { ...t, schema: {}, enabled: true },
    });
  }
  console.log(`[seed] tools: ${tools.length}`);

  // 3. Skills (imported from prompt_*.md)
  const skillSpecs: Array<{
    name: string;
    displayName: string;
    file: string;
  }> = [
    { name: "competitive-research", displayName: "Competitive Research Report", file: "prompt.md" },
    { name: "competitive-qc", displayName: "Competitive Report QC", file: "prompt_qc.md" },
    { name: "competitive-revisor", displayName: "Competitive Report Revisor", file: "prompt_revisor.md" },
    { name: "competitive-battle-card", displayName: "Battle Card Generator", file: "prompt_bc.md" },
    { name: "doc-convert", displayName: "Markdown → DOCX Converter", file: "prompt_doc_convert.md" },
  ];
  for (const s of skillSpecs) {
    const skill = await prisma.skill.upsert({
      where: { name: s.name },
      update: {},
      create: { name: s.name, displayName: s.displayName },
    });
    const body = readPrompt(s.file);
    await prisma.skillVersion.upsert({
      where: { skillId_version: { skillId: skill.id, version: 1 } },
      update: { body },
      create: { skillId: skill.id, version: 1, body, changelog: `Imported from ${s.file}` },
    });
  }
  console.log(`[seed] skills: ${skillSpecs.length}`);

  // 4. Agents
  for (const a of agents) {
    const agent = await prisma.agent.upsert({
      where: { name: a.name },
      update: { displayName: a.displayName, description: a.description, executor: a.executor },
      create: {
        name: a.name,
        displayName: a.displayName,
        description: a.description,
        executor: a.executor,
      },
    });
    // Wire up skills (replace existing AgentSkill rows so reseed is idempotent)
    await prisma.agentSkill.deleteMany({ where: { agentId: agent.id } });
    for (let i = 0; i < a.skills.length; i++) {
      const skillName = a.skills[i];
      if (!skillName) continue;
      const skill = await prisma.skill.findUnique({ where: { name: skillName } });
      if (!skill) throw new Error(`missing skill: ${skillName}`);
      await prisma.agentSkill.create({
        data: { agentId: agent.id, skillId: skill.id, ordering: i, version: 1 },
      });
    }
    // Default tool grants: web_search for everyone (the bash pipeline uses it)
    await prisma.agentTool.deleteMany({ where: { agentId: agent.id } });
    const ws = await prisma.tool.findUnique({ where: { name: "web_search" } });
    if (ws) {
      await prisma.agentTool.create({
        data: { agentId: agent.id, toolId: ws.id },
      });
    }
  }
  console.log(`[seed] agents: ${agents.length}`);

  // 5. The 8-stage workflow
  const wf = await prisma.workflow.upsert({
    where: { name: "arkona-competitive-analysis" },
    update: { displayName: "Arkona / Manifold Competitive Analysis" },
    create: {
      name: "arkona-competitive-analysis",
      displayName: "Arkona / Manifold Competitive Analysis",
      description:
        "Mirrors run_competitive_pipeline.sh: parallel research → cross-QC → revise → merge → dual QC of unified → final → battle card → DOCX",
    },
  });
  // Always create a fresh v1 if it doesn't exist (don't overwrite history)
  const existingV1 = await prisma.workflowVersion.findUnique({
    where: { workflowId_version: { workflowId: wf.id, version: 1 } },
  });
  if (!existingV1) {
    await prisma.workflowVersion.create({
      data: {
        workflowId: wf.id,
        version: 1,
        graph: arkonaGraph as unknown as object,
        changelog: "Initial port of run_competitive_pipeline.sh",
      },
    });
  }
  console.log(`[seed] workflow: ${wf.name} v1`);

  console.log("[seed] done.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
