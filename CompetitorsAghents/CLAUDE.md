# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this project is

A prompt-orchestration pipeline (no application code) that produces TAG Video Systems competitive-analysis reports by running the `claude` and `codex` CLIs against each other in an adversarial cross-verification loop. The repo is a bash script + a set of Markdown prompt files; "running" the project means invoking the shell pipeline, not building software.

## Running the pipeline

```bash
./run_competitive_pipeline.sh "Competitor Name" "Workflow"
# example: ./run_competitive_pipeline.sh "Arkona / Manifold" "Live_Production"
```

Both `codex` and `claude` must be on `PATH`. The script runs each stage's two agents in parallel and uses `wait_all` to abort if either fails; per-stage stderr is captured in `logs/YYYY-MM/<stage>.log`.

CLI quirks the script accommodates (codex-cli ≥ 0.125):
- Web search for `codex exec` is `--enable web_search`, **not** `--search` (that flag exists only on the TUI).
- This repo lives on Google Drive and is not a git checkout, so `codex exec` needs `--skip-git-repo-check` to run at all.
- `codex exec -o FILE` only writes the agent's *last* message; the script captures the full transcript via `> "$outfile"` instead.
- Parallel `claude -p` calls in the same project can collide on session state and emit a bare `Execution error` on stdout; `--no-session-persistence` avoids it.
- **Codex with `workspace-write` will side-save to disk if a prompt says "save".** The research stage's prompt is now phrased "print to stdout, do NOT save any files" because earlier wording made codex write the report to a file it picked itself, leaving the pipeline with only a one-line *"report saved at..."* pointer. Any new prompt that asks codex to "produce" a report must be explicit about stdout-only output.

## Resume / partial-completion handling

Each stage is wrapped in `needs_run "$outfile" <min_bytes>`; if the prior run already produced a substantive output file, the stage is skipped and the user sees `[skip] <stage> (existing output: ...)`. Re-running the script with the same args after a quota/rate-limit abort picks up where it left off rather than re-paying for completed stages.

Failure handling:
- `wait_all` aborts the script when any backgrounded agent exits non-zero, and greps `$LOG_DIR/*.log` for "usage limit", "rate limit", "quota", "try again at" — surfacing the actual cause inline.
- An `EXIT` trap calls `summarize_tokens` on every exit (success or abort), so partial token spend is always visible.

## Progress visibility

Each stage prints a banner with `[HH:MM:SS] Stage N/8: ...`, then a `heartbeat` background process prints `[HH:MM:SS] <stage> running 2m 17s · 245 KB written` every 30 seconds while the agent runs, watching the agent's growing output file. `stop_heartbeat` is used to clean up so killed heartbeats don't print bash's `Terminated: 15` job-control noise.

There is no build, lint, or test step — this repo has no source code.

## Pipeline architecture (8 stages)

`run_competitive_pipeline.sh` executes these stages sequentially; within each stage the two agents run in parallel:

1. **Parallel research** — `codex` and `claude` each independently produce a report from `prompt.md` + `competitors.md` context.
2. **Cross-verification** — each agent QA's the *other's* report using `prompt_qc.md` (Codex audits Claude's output and vice versa).
3. **Individual revision** — each agent revises its own report using the *opposing* agent's QA, driven by `prompt_revisor.md`.
4. **Merge** — Codex unifies both revised reports into a single report (merge prompt is inlined in the script, not a file).
5. **Dual verification of unified** — both agents QA the unified report.
6. **Final revision** — Codex applies *both* QA documents to produce the final Markdown.
7. **Battle card** — Claude generates a 3-page sales battle card from the final report using `prompt_bc.md`.
8. **DOCX conversion** — Codex (only — needs local file write) converts final + battle card to DOCX using `prompt_doc_convert.md`.

The adversarial design is intentional: each agent's output is always reviewed by the other model before being trusted. Don't collapse the two-agent structure into one — losing it removes the cross-check that the prompts assume.

## Prompt files and their contracts

Each prompt is a contract consumed by a specific stage. Edits ripple — changing one usually requires re-reading the script to see which stage(s) load it.

- `prompt.md` — master report-generation spec for TAG Video Systems competitive analysis. Defines the required report sections, the workflow-scoping rules (Live Production / Playout / Contribution / OTT / Hybrid), and the "no hallucinations / cite everything" operating rules. Loaded in stages 1, 4 (as merge reference).
- `prompt_qc.md` — fact-checking auditor spec. Output must follow the exact Markdown skeleton (`# FACT_CHECK_SUMMARY`, `# CLAIM_REVIEW`, `# REVISION_INSTRUCTIONS_FOR_EDITOR`, etc.) — the revisor stage parses these section names. Loaded in stages 2, 5.
- `prompt_revisor.md` — applies QA findings to a report. Treats the QA document as authoritative over the original. Output must be *only* the revised report (no commentary). Loaded in stages 3, 6.
- `prompt_bc.md` — battle card generator. Hard constraint: 3 pages max, exactly 8 sections in fixed order, tables not prose. Loaded in stage 7.
- `prompt_doc_convert.md` — Markdown → DOCX with title page, TOC, preserved hyperlinks. Loaded in stage 8 (Codex only — needs local file write).
- `prompt_chain.md` — manual/interactive variant of the same chain (load prompt.md → run → qc → bc → docx); useful when invoking the chain by hand from a Claude session rather than via the shell script.
- `competitors.md` — seed context: TAG's product list and the canonical competitor roster (Evertz, Grass Valley, Imagine, Lawo, etc.) with product URLs. Read-only input; do not write generated content here.

## Output layout

```
reports/YYYY-MM/<SafeCompetitor>_<Workflow>_<Month>_<stage>.md
reports/YYYY-MM/<SafeCompetitor>_<Workflow>_<Month>_<stage>.md.json.tmp  # claude JSON sidecar (usage data)
reports/YYYY-MM/<base>_tokens.tsv                                         # per-stage + total token usage
logs/YYYY-MM/<stage>.log
```

Each Claude stage uses `--output-format json`; the `.json.tmp` sidecar holds the full Claude response (`.result` is extracted into the `.md`, `.usage` and `.total_cost_usd` feed the tokens TSV). Codex token totals are scraped from the `tokens used` line on stderr — codex CLI does not expose an input/output/cache breakdown. The pipeline prints a per-step token line as each stage completes and a summary table at the end.

Filename construction in the script:
- `SAFE_COMPETITOR` = competitor name with spaces and `/` mapped to `_`, then non-alphanumeric stripped (e.g., `"Arkona / Manifold"` → `Arkona___Manifold`).
- `BASE` = `<SafeCompetitor>_<Workflow>_<YYYY-MM>`.
- Battle card uses a different stem: `<SafeCompetitor>_Battle_Card_<YYYY-MM>.md` (no workflow suffix).

If you change the naming scheme, every downstream reference in the script breaks — update all `*_MD` / `*_DOCX` variables together.

## Editorial constraints (TAG voice)

These apply to anything generated by this pipeline — and to any prompt you edit:

- TAG is **100% software-only**, IP-native, runs on COTS/cloud. Do not describe it as a hardware vendor.
- Every claim about a competitor needs an inline source link with date. "Not publicly documented" ≠ "does not exist" — `prompt_qc.md` explicitly flags this hallucination pattern.
- Battle card style rules (from `prompt_bc.md`): no em dashes, no triads, no cover-up words ("actually," "really," "truly"), customer-as-hero framing, no competitor trashing.
- Workflow scoping is mandatory: a Live Production report should not lead with OTT QoE metrics, and vice versa. See `prompt.md` "Workflow Scoping Rules."

## Common edit patterns

- **Adding a new pipeline stage**: add `run_codex` / `run_claude` calls + a new prompt file + new output path variables. Mirror the existing parallel-then-`wait` idiom.
- **Tightening the QC**: edit `prompt_qc.md`, but preserve the section headers — `prompt_revisor.md` references them by name (`Keep unchanged`, `Rewrite`, `Remove`, `Add nuance`, `Add sourcing`, `Recommended Replacement Text`, `Revised Executive Summary`).
- **Changing report structure**: edit `prompt.md`'s "Report Structure" section. The merge stage (step 4) re-loads `prompt.md` as the structural reference, so changes propagate automatically to the unified report.
