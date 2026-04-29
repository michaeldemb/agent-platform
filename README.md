# Agent Platform

Self-hosted, TypeScript/Node web app for composing AI agents and workflows.

Generalizes the bash competitive-intel pipeline at `../CompetitorsAghents/run_competitive_pipeline.sh` into a flexible system where users define agents (model + executor + tools + skills + policy), compose them into workflows (linear, parallel, agent-to-agent), and run jobs with live progress, token tracking, and resume.

See plan: `~/.claude/plans/i-would-like-to-flickering-rose.md`.

## Status

**v0.1 — under construction.** Backend scaffolding in progress.

## Stack

- pnpm workspaces + Turborepo
- Next.js 14 (App Router) + tRPC + React Flow (v0.2)
- Prisma + Postgres 16
- BullMQ + Redis
- Auth.js (NextAuth)

## Local development

Prerequisites: Node 20+, Docker, pnpm (`corepack enable pnpm`).

```bash
cp .env.example .env
pnpm install
pnpm infra:up           # postgres + redis
pnpm db:migrate         # apply schema
pnpm db:seed            # import existing prompts as Skills + Arkona workflow
pnpm dev                # web + worker
```

## Layout

```
apps/web/      — Next.js frontend + tRPC API
apps/worker/   — BullMQ consumer; scheduler; executors
packages/core/         — shared types (Workflow, Job, Task, RunEvent, Policy)
packages/db/           — Prisma schema + client
packages/executors-common/ — token parsers, LLMClient adapter
packages/policy/       — resolver + admission checks + snapshot serializer
packages/memory/       — MemoryStore interface (stub in v0)
infra/         — docker-compose for postgres + redis
```

## Drive sync note

This project lives in Google Drive. After running `pnpm install`, exclude `node_modules/` from Drive's selective-sync to avoid 50K-file sync overhead. (`.gitignore` already excludes it from git.)
