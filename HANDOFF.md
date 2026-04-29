# Handoff — agent-platform v0.1 in progress

This is the canonical "where we are" doc. Memory in `~/.claude/projects/.../memory/` has the same content keyed by topic; this file is the redundant copy that travels with the code.

## Where we are
- 47 files scaffolded across 7 packages (apps/web, apps/worker, packages/{core,db,executors-common,memory,policy})
- Schema, types, policy resolver, token parsers, memory interface, and seed are **complete**
- Worker + web are **skeletons only** — the worker stubs every task as `not_implemented`
- The seed (`packages/db/src/seed.ts`) imports the 5 prompt files from `../CompetitorsAghents/` and builds the full 8-stage Arkona workflow as a `WorkflowVersion`. This is the v0.1 regression baseline.
- `pnpm install` has not been run yet (deferred for review + Drive-sync concerns on macOS)

## Linux bring-up
```bash
cd /path/to/agent-platform
cp .env.example .env
# Edit .env: AUTH_SECRET, ANTHROPIC_API_KEY, OPENAI_API_KEY, BASH_PROJECT (path to CompetitorsAghents/)
corepack enable pnpm
pnpm install
docker compose -f infra/docker-compose.yml up -d
pnpm db:generate
pnpm db:migrate                  # name first migration "init"
pnpm db:seed
pnpm dev                         # web :3000, worker logs to console
pnpm --filter @agent-platform/db exec prisma studio   # browse :5555
```

Expected after seed: 1 Policy (`system-default`), 5 Tools, 5 Skills (each with v1), 11 Agents, 1 Workflow with 1 WorkflowVersion (13 nodes, 16 edges).

## Locked decisions (do not relitigate without explicit ask)
- **Stack**: TS/Node end-to-end, Postgres truth, Redis+BullMQ derived, Next.js 15 + React Flow (v0.2)
- **Engine**: custom scheduler ~800–1500 LoC. Rejected Temporal, Inngest, LangGraph TS, BullMQ flows.
- **Mental model**: typed dataflow graph where every node is a state machine with inbox+outbox. Linear, parallel, and (v0.2) loops are all the same primitive.
- **Policy**: three-layer enforcement (pre-flight admission → executor sandbox → post-flight accounting). Snapshot at job creation, immutable for job's lifetime.
- **Resume**: content-addressable. Task identity = (jobId, nodeId, attempt). `inputDigest` = sha256 of canonicalized inputs. `node.minOutputBytes` (default 500) ports the bash garbage-detector.
- **Workflow + Skill versioning**: parent + version children, immutable per version, jobs pin to a specific version.

## Resume implementation here (worker-first)

### v0.1 worker correctness path
1. **CLI executor** (`apps/worker/src/executors/cli.ts`) — spawn child_process; stdout to outfile, stderr to log; apply CLI quirks (codex needs `--skip-git-repo-check`; claude needs `--no-session-persistence` + `--output-format json`); call `parseClaudeJson` or `parseCodexStderr` from `@agent-platform/executors-common` for token capture.
2. **SDK executor** (`apps/worker/src/executors/sdk.ts`) — implement `LLMClient` for Anthropic + OpenAI. Single choke point for SDK calls; usage parsed from response.
3. **Scheduler** (`apps/worker/src/scheduler/`) — topological walk; resume rules using `Task.inputDigest`; admission via `@agent-platform/policy`; emit `RunEvent`s.
4. **Heartbeat + RunEvent emission** — every ~30s while a task runs; track output growth.
5. **Object storage** (`apps/worker/src/storage/local.ts`) — `${STORAGE_LOCAL_PATH}/<jobId>/<nodeId>/<attempt>.<ext>`.
6. **JobReconciler cron** — re-enqueue tasks with stale heartbeats or missing BullMQ jobs.
7. **Job creation API** (`apps/web/src/app/api/jobs/route.ts`) — validate inputs, snapshot policy, create Job, kick scheduler.

### v0.1 web surface (after worker)
8. **Auth.js** — Credentials provider + Prisma adapter, bcrypt password hashes (User.passwordHash already in schema).
9. **CRUD pages** — `/agents`, `/tools`, `/skills`, `/policies` with server actions and Zod validation.
10. **Workflow JSON editor** — `/workflows/[id]/versions/[v]/edit` with live Zod parse against `WorkflowGraphSchema`.
11. **Live job view** — `/jobs/[id]` with SSE from `run_events` via Postgres LISTEN/NOTIFY.
12. **End-to-end verification** — run seeded Arkona workflow; compare to bash baseline; force kill+resume; trip budget cap.

### v0.2 (after v0.1 lands)
- React Flow visual builder
- Loop + Human nodes + halt predicates
- tinyproxy egress allowlist + cgroup sandbox
- Output cache (cross-job memoization via `inputDigest`)

## Known gotchas
- **Codex CLI**: `--enable web_search` is the deprecated form (web search default-on); `--skip-git-repo-check` required outside git repos; `-o FILE` writes only the last message — use stdout redirect.
- **Codex side-saves to disk** if a prompt says "save". The seed's research prompt was rewritten to forbid file writes; preserve that.
- **Claude `-p`** parallel calls collide on session state — `--no-session-persistence` is mandatory.
- **Token asymmetry**: codex exposes only a total on stderr. Treat the `inputTokens` field on codex rows as "the total" (the parser stores it there).
- **macOS sandbox-exec** vs **Linux cgroups** — v0.2 sandbox needs both code paths.
- **bash baseline path** lives in `BASH_PROJECT` env var; the seed reads prompt files at run time.

## File map
```
agent-platform/
├── package.json, pnpm-workspace.yaml, turbo.json, tsconfig.base.json, .gitignore, .env.example, README.md
├── HANDOFF.md (this file)
├── apps/
│   ├── web/  (Next.js 15 skeleton; placeholder pages)
│   └── worker/  (BullMQ wiring + stub handler)
├── packages/
│   ├── core/  (workflow.ts, agent.ts, policy.ts, events.ts, digest.ts — Zod-validated types)
│   ├── db/  (Prisma schema + client + seed.ts that builds the Arkona workflow)
│   ├── executors-common/  (parsers.ts ports bash token logic + llm-client.ts interface)
│   ├── policy/  (resolve.ts + admission.ts)
│   └── memory/  (MemoryStore interface + InMemoryStub)
└── infra/
    └── docker-compose.yml  (postgres 16 + redis 7)
```
