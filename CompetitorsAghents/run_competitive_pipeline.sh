#!/usr/bin/env bash
set -euo pipefail

# Usage:
# ./run_competitive_pipeline.sh "Arkona / Manifold" "Live_Production"
#
# Required files in same folder:
# competitors.md
# prompt.md
# prompt_qc.md
# prompt_revisor.md
# prompt_bc.md
# prompt_doc_convert.md
# prompt_chain.md

COMPETITOR="${1:?Usage: $0 'Competitor Name' 'Workflow'}"
WORKFLOW="${2:?Usage: $0 'Competitor Name' 'Workflow'}"
MONTH="$(date +%Y-%m)"

SAFE_COMPETITOR="$(echo "$COMPETITOR" | tr ' /' '__' | tr -cd '[:alnum:]_-')"
BASE="${SAFE_COMPETITOR}_${WORKFLOW}_${MONTH}"

ROOT="$(pwd)"
REPORT_DIR="$ROOT/reports/$MONTH"
LOG_DIR="$ROOT/logs/$MONTH"

mkdir -p "$REPORT_DIR" "$LOG_DIR"

CODEX_RESEARCH="$REPORT_DIR/${BASE}_codex_research.md"
CLAUDE_RESEARCH="$REPORT_DIR/${BASE}_claude_research.md"

CODEX_QC_ON_CLAUDE="$REPORT_DIR/${BASE}_codex_qc_on_claude.md"
CLAUDE_QC_ON_CODEX="$REPORT_DIR/${BASE}_claude_qc_on_codex.md"

CODEX_REVISED="$REPORT_DIR/${BASE}_codex_revised.md"
CLAUDE_REVISED="$REPORT_DIR/${BASE}_claude_revised.md"

UNIFIED="$REPORT_DIR/${BASE}_unified.md"

CODEX_QC_ON_UNIFIED="$REPORT_DIR/${BASE}_codex_qc_on_unified.md"
CLAUDE_QC_ON_UNIFIED="$REPORT_DIR/${BASE}_claude_qc_on_unified.md"

FINAL_MD="$REPORT_DIR/${BASE}_final.md"
BATTLE_CARD_MD="$REPORT_DIR/${SAFE_COMPETITOR}_Battle_Card_${MONTH}.md"

FINAL_DOCX="$REPORT_DIR/${BASE}_final.docx"
BATTLE_CARD_DOCX="$REPORT_DIR/${SAFE_COMPETITOR}_Battle_Card_${MONTH}.docx"

TOKENS_TSV="$REPORT_DIR/${BASE}_tokens.tsv"
printf "stage\tagent\tinput\toutput\tcache_create\tcache_read\ttotal\tcost_usd\n" > "$TOKENS_TSV"

record_tokens() {
  # stage agent input output cache_create cache_read total cost_usd
  printf "%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n" "$@" >> "$TOKENS_TSV"
  printf "  [tokens] %-22s %-6s in=%s out=%s cache_c=%s cache_r=%s total=%s cost=\$%s\n" \
    "$1" "$2" "$3" "$4" "$5" "$6" "$7" "$8" >&2
}

extract_codex_tokens() {
  # codex prints "tokens used\n<N,NNN>" on stderr at the end of every run
  local stage="$1" logfile="$2"
  local total
  total=$(awk '/^tokens used$/ {getline; gsub(/[, ]/,""); print; exit}' "$logfile" 2>/dev/null || true)
  total="${total:-0}"
  record_tokens "$stage" "codex" 0 0 0 0 "$total" 0
}

extract_claude_tokens() {
  local stage="$1" jsonfile="$2"
  if [[ ! -s "$jsonfile" ]] || ! jq -e '.usage' "$jsonfile" >/dev/null 2>&1; then
    record_tokens "$stage" "claude" 0 0 0 0 0 0
    return
  fi
  local input output cc cr total cost
  input=$(jq -r '.usage.input_tokens // 0' "$jsonfile")
  output=$(jq -r '.usage.output_tokens // 0' "$jsonfile")
  cc=$(jq -r '.usage.cache_creation_input_tokens // 0' "$jsonfile")
  cr=$(jq -r '.usage.cache_read_input_tokens // 0' "$jsonfile")
  total=$((input + output + cc + cr))
  cost=$(jq -r '.total_cost_usd // 0' "$jsonfile")
  record_tokens "$stage" "claude" "$input" "$output" "$cc" "$cr" "$total" "$cost"
}

summarize_tokens() {
  echo
  echo "===== TOKEN USAGE SUMMARY ====="
  column -t -s $'\t' "$TOKENS_TSV"
  echo
  awk -F'\t' 'NR>1 {
                ci+=$3; co+=$4; cc+=$5; cr+=$6;
                if ($2=="claude") { c_tot+=$7; c_cost+=$8 }
                else              { x_tot+=$7 }
              }
              END {
                printf "Claude total tokens: %d  (input=%d output=%d cache_create=%d cache_read=%d)  cost=$%.4f\n",
                       c_tot, ci, co, cc, cr, c_cost
                printf "Codex  total tokens: %d  (per-call breakdown not exposed by codex CLI)\n", x_tot
                printf "GRAND  total tokens: %d\n", c_tot + x_tot
              }' "$TOKENS_TSV"
  echo "==============================="
}

run_codex() {
  local outfile="$1"
  local prompt="$2"

  codex exec --enable web_search --skip-git-repo-check "$prompt" > "$outfile"
}

# Claude is asked for JSON output; we keep the JSON in a sidecar (.json.tmp) so we can
# read .result for the report and .usage for token accounting.
run_claude() {
  local outfile="$1"
  local prompt="$2"
  local jsonfile="${outfile}.json.tmp"

  claude -p --output-format json --no-session-persistence "$prompt" > "$jsonfile"

  if jq -e '.result' "$jsonfile" >/dev/null 2>&1; then
    jq -r '.result' "$jsonfile" > "$outfile"
  else
    {
      echo "[ERROR] claude returned malformed/error output. Raw response below:"
      cat "$jsonfile"
    } > "$outfile"
    return 1
  fi
}

# Wait for all backgrounded jobs and abort if any of them failed.
# Plain `wait` only reports the last PID's status under `set -e`.
# Skips empty PIDs so callers can pass "" for stages that were resumed/skipped.
wait_all() {
  local pid rc=0
  for pid in "$@"; do
    [[ -z "$pid" ]] && continue
    if ! wait "$pid"; then
      rc=1
    fi
  done
  if [[ $rc -ne 0 ]]; then
    echo >&2
    echo "ERROR: one or more parallel agents failed. Check $LOG_DIR/*.log" >&2
    # Surface common rate-limit / quota messages from the most recent log so the
    # user doesn't have to hunt for them.
    local hits
    hits=$(grep -hE 'usage limit|rate.?limit|quota|try again at' "$LOG_DIR"/*.log 2>/dev/null \
           | sort -u | head -5 || true)
    if [[ -n "$hits" ]]; then
      echo >&2
      echo "Detected quota/rate-limit messages:" >&2
      echo "$hits" | sed 's/^/  /' >&2
      echo >&2
      echo "Re-run with the same arguments after the quota resets — already-completed" >&2
      echo "stages will be detected and skipped." >&2
    fi
    exit 1
  fi
}

# Background heartbeat: print stage status every 30s so long stages don't look stuck.
# Watches a "tracked" file (the agent's growing output) and reports its current size.
# Trap SIGTERM so the cleanup `kill` doesn't print "Terminated: 15" to the terminal.
heartbeat() {
  trap 'exit 0' TERM
  local label="$1" pid="$2" tracked="$3"
  local start=$SECONDS
  sleep 5  # give the stage a moment to spin up before first message
  while kill -0 "$pid" 2>/dev/null; do
    local elapsed=$((SECONDS - start))
    local size=0
    [[ -e "$tracked" ]] && size=$(wc -c < "$tracked" 2>/dev/null | tr -d ' ' || echo 0)
    printf "  [%s] %-22s running %3dm%02ds · %s bytes written\n" \
      "$(date +%H:%M:%S)" "$label" $((elapsed/60)) $((elapsed%60)) "$size" >&2
    sleep 30
  done
}

# Stop a heartbeat cleanly: send SIGTERM, then wait so bash reaps the job
# without emitting "Terminated: 15" job-control noise on the user's terminal.
stop_heartbeat() {
  local pid="$1"
  [[ -z "$pid" ]] && return 0
  kill "$pid" 2>/dev/null || true
  wait "$pid" 2>/dev/null || true
}

# Returns true if outfile is missing or smaller than min_size bytes (default 500).
# Used to skip stages that completed in a previous run.
needs_run() {
  local outfile="$1" min_size="${2:-500}"
  if [[ -s "$outfile" ]] && (( $(wc -c < "$outfile") >= min_size )); then
    return 1
  fi
  return 0
}

# Always print the token summary on exit, including aborts. This way the user
# sees what their partially-complete run cost even when codex hits a quota.
trap 'summarize_tokens 2>/dev/null || true' EXIT

echo "Starting competitive workflow for: $COMPETITOR / $WORKFLOW"
echo "Outputs: $REPORT_DIR"

# ------------------------------------------------------------
# 1. Parallel research: Codex and Claude independently research
# ------------------------------------------------------------

RESEARCH_PROMPT="$(cat prompt.md)

Competitor: $COMPETITOR
Competitive Workflow: $WORKFLOW
Month: $MONTH

Use competitors.md as initial competitor context:

$(cat competitors.md)

Follow the report structure exactly.

OUTPUT INSTRUCTIONS (CRITICAL):
- Print the final report directly to standard output as Markdown.
- Do NOT save, write, or create any files.
- Do NOT include preambles like \"report saved at...\" or \"see attached file\".
- The full report content itself must be on stdout — nothing else."

echo "[$(date +%H:%M:%S)] Stage 1/8: Parallel research (codex + claude)"

codex_pid=""; claude_pid=""; codex_hb=""; claude_hb=""
if needs_run "$CODEX_RESEARCH" 1000; then
  run_codex "$CODEX_RESEARCH" "$RESEARCH_PROMPT" \
    > "$LOG_DIR/codex_research.log" 2>&1 &
  codex_pid=$!
  heartbeat "research_codex" "$codex_pid" "$CODEX_RESEARCH" & codex_hb=$!
else
  echo "  [skip] research_codex (existing output: $CODEX_RESEARCH)"
fi
if needs_run "$CLAUDE_RESEARCH" 1000; then
  run_claude "$CLAUDE_RESEARCH" "$RESEARCH_PROMPT" \
    > "$LOG_DIR/claude_research.log" 2>&1 &
  claude_pid=$!
  heartbeat "research_claude" "$claude_pid" "${CLAUDE_RESEARCH}.json.tmp" & claude_hb=$!
else
  echo "  [skip] research_claude (existing output: $CLAUDE_RESEARCH)"
fi

wait_all "$codex_pid" "$claude_pid"
stop_heartbeat "$codex_hb"
stop_heartbeat "$claude_hb"

[[ -n "$codex_pid" ]]  && extract_codex_tokens  "research_codex"  "$LOG_DIR/codex_research.log"
[[ -n "$claude_pid" ]] && extract_claude_tokens "research_claude" "${CLAUDE_RESEARCH}.json.tmp"

echo "[$(date +%H:%M:%S)] Research complete."

# ------------------------------------------------------------
# 2. Cross-verification
# Codex verifies Claude report.
# Claude verifies Codex report.
# ------------------------------------------------------------

CODEX_VERIFY_CLAUDE_PROMPT="$(cat prompt_qc.md)

Audit this Claude-produced competitor-analysis report.

Competitor: $COMPETITOR
Workflow: $WORKFLOW

REPORT:
$(cat "$CLAUDE_RESEARCH")"

CLAUDE_VERIFY_CODEX_PROMPT="$(cat prompt_qc.md)

Audit this Codex-produced competitor-analysis report.

Competitor: $COMPETITOR
Workflow: $WORKFLOW

REPORT:
$(cat "$CODEX_RESEARCH")"

echo "[$(date +%H:%M:%S)] Stage 2/8: Cross-verification (each agent QC's the other)"

codex_pid=""; claude_pid=""; codex_hb=""; claude_hb=""
if needs_run "$CODEX_QC_ON_CLAUDE" 1000; then
  run_codex "$CODEX_QC_ON_CLAUDE" "$CODEX_VERIFY_CLAUDE_PROMPT" \
    > "$LOG_DIR/codex_qc_on_claude.log" 2>&1 &
  codex_pid=$!
  heartbeat "qc_codex_on_claude" "$codex_pid" "$CODEX_QC_ON_CLAUDE" & codex_hb=$!
else
  echo "  [skip] qc_codex_on_claude (existing output: $CODEX_QC_ON_CLAUDE)"
fi
if needs_run "$CLAUDE_QC_ON_CODEX" 1000; then
  run_claude "$CLAUDE_QC_ON_CODEX" "$CLAUDE_VERIFY_CODEX_PROMPT" \
    > "$LOG_DIR/claude_qc_on_codex.log" 2>&1 &
  claude_pid=$!
  heartbeat "qc_claude_on_codex" "$claude_pid" "${CLAUDE_QC_ON_CODEX}.json.tmp" & claude_hb=$!
else
  echo "  [skip] qc_claude_on_codex (existing output: $CLAUDE_QC_ON_CODEX)"
fi

wait_all "$codex_pid" "$claude_pid"
stop_heartbeat "$codex_hb"
stop_heartbeat "$claude_hb"

[[ -n "$codex_pid" ]]  && extract_codex_tokens  "qc_codex_on_claude" "$LOG_DIR/codex_qc_on_claude.log"
[[ -n "$claude_pid" ]] && extract_claude_tokens "qc_claude_on_codex" "${CLAUDE_QC_ON_CODEX}.json.tmp"

echo "[$(date +%H:%M:%S)] Cross-verification complete."

# ------------------------------------------------------------
# 3. Revise both reports using the opposing verifier comments
# ------------------------------------------------------------

CODEX_REVISE_PROMPT="$(cat prompt_revisor.md)

Revise the Codex report using Claude's QA findings.

ORIGINAL REPORT:
$(cat "$CODEX_RESEARCH")

QA DOCUMENT:
$(cat "$CLAUDE_QC_ON_CODEX")"

CLAUDE_REVISE_PROMPT="$(cat prompt_revisor.md)

Revise the Claude report using Codex's QA findings.

ORIGINAL REPORT:
$(cat "$CLAUDE_RESEARCH")

QA DOCUMENT:
$(cat "$CODEX_QC_ON_CLAUDE")"

echo "[$(date +%H:%M:%S)] Stage 3/8: Individual revisions"

codex_pid=""; claude_pid=""; codex_hb=""; claude_hb=""
if needs_run "$CODEX_REVISED" 1000; then
  run_codex "$CODEX_REVISED" "$CODEX_REVISE_PROMPT" \
    > "$LOG_DIR/codex_revised.log" 2>&1 &
  codex_pid=$!
  heartbeat "revise_codex" "$codex_pid" "$CODEX_REVISED" & codex_hb=$!
else
  echo "  [skip] revise_codex (existing output: $CODEX_REVISED)"
fi
if needs_run "$CLAUDE_REVISED" 1000; then
  run_claude "$CLAUDE_REVISED" "$CLAUDE_REVISE_PROMPT" \
    > "$LOG_DIR/claude_revised.log" 2>&1 &
  claude_pid=$!
  heartbeat "revise_claude" "$claude_pid" "${CLAUDE_REVISED}.json.tmp" & claude_hb=$!
else
  echo "  [skip] revise_claude (existing output: $CLAUDE_REVISED)"
fi

wait_all "$codex_pid" "$claude_pid"
stop_heartbeat "$codex_hb"
stop_heartbeat "$claude_hb"

[[ -n "$codex_pid" ]]  && extract_codex_tokens  "revise_codex"  "$LOG_DIR/codex_revised.log"
[[ -n "$claude_pid" ]] && extract_claude_tokens "revise_claude" "${CLAUDE_REVISED}.json.tmp"

echo "[$(date +%H:%M:%S)] Individual revisions complete."

# ------------------------------------------------------------
# 4. Merge revised reports into one unified report
# ------------------------------------------------------------

MERGE_PROMPT="You are a senior competitive-intelligence editor for TAG Video Systems.

Combine the two revised reports into one unified competitive-analysis report.

Rules:
- Preserve the best supported claims from both reports.
- Remove duplicated sections.
- Resolve contradictions conservatively.
- Keep citations and source links inline.
- Do not invent facts.
- Maintain the structure required by prompt.md.
- Competitor: $COMPETITOR
- Workflow: $WORKFLOW
- Month: $MONTH

Reference report-generation rules:
$(cat prompt.md)

CODEX REVISED REPORT:
$(cat "$CODEX_REVISED")

CLAUDE REVISED REPORT:
$(cat "$CLAUDE_REVISED")"

echo "[$(date +%H:%M:%S)] Stage 4/8: Merge revised reports into unified"

if needs_run "$UNIFIED" 1000; then
  run_codex "$UNIFIED" "$MERGE_PROMPT" \
    > "$LOG_DIR/unified_merge.log" 2>&1 &
  codex_pid=$!
  heartbeat "merge_codex" "$codex_pid" "$UNIFIED" & codex_hb=$!
  wait_all "$codex_pid"
  stop_heartbeat "$codex_hb"
  extract_codex_tokens "merge_codex" "$LOG_DIR/unified_merge.log"
else
  echo "  [skip] merge_codex (existing output: $UNIFIED)"
fi

echo "[$(date +%H:%M:%S)] Unified report ready."

# ------------------------------------------------------------
# 5. Dual verification of unified report
# ------------------------------------------------------------

VERIFY_UNIFIED_PROMPT="$(cat prompt_qc.md)

Audit this unified competitor-analysis report.

Competitor: $COMPETITOR
Workflow: $WORKFLOW

REPORT:
$(cat "$UNIFIED")"

echo "[$(date +%H:%M:%S)] Stage 5/8: Dual verification of unified report"

codex_pid=""; claude_pid=""; codex_hb=""; claude_hb=""
if needs_run "$CODEX_QC_ON_UNIFIED" 1000; then
  run_codex "$CODEX_QC_ON_UNIFIED" "$VERIFY_UNIFIED_PROMPT" \
    > "$LOG_DIR/codex_qc_on_unified.log" 2>&1 &
  codex_pid=$!
  heartbeat "qc_codex_on_unified" "$codex_pid" "$CODEX_QC_ON_UNIFIED" & codex_hb=$!
else
  echo "  [skip] qc_codex_on_unified (existing output: $CODEX_QC_ON_UNIFIED)"
fi
if needs_run "$CLAUDE_QC_ON_UNIFIED" 1000; then
  run_claude "$CLAUDE_QC_ON_UNIFIED" "$VERIFY_UNIFIED_PROMPT" \
    > "$LOG_DIR/claude_qc_on_unified.log" 2>&1 &
  claude_pid=$!
  heartbeat "qc_claude_on_unified" "$claude_pid" "${CLAUDE_QC_ON_UNIFIED}.json.tmp" & claude_hb=$!
else
  echo "  [skip] qc_claude_on_unified (existing output: $CLAUDE_QC_ON_UNIFIED)"
fi

wait_all "$codex_pid" "$claude_pid"
stop_heartbeat "$codex_hb"
stop_heartbeat "$claude_hb"

[[ -n "$codex_pid" ]]  && extract_codex_tokens  "qc_codex_on_unified"  "$LOG_DIR/codex_qc_on_unified.log"
[[ -n "$claude_pid" ]] && extract_claude_tokens "qc_claude_on_unified" "${CLAUDE_QC_ON_UNIFIED}.json.tmp"

echo "[$(date +%H:%M:%S)] Unified verification complete."

# ------------------------------------------------------------
# 6. Final update using both verifier comments
# ------------------------------------------------------------

FINAL_REVISE_PROMPT="$(cat prompt_revisor.md)

Revise the unified report using BOTH QA documents below.

The final output must be the corrected final report only.

UNIFIED REPORT:
$(cat "$UNIFIED")

CODEX QA:
$(cat "$CODEX_QC_ON_UNIFIED")

CLAUDE QA:
$(cat "$CLAUDE_QC_ON_UNIFIED")"

echo "[$(date +%H:%M:%S)] Stage 6/8: Final revision (codex)"

if needs_run "$FINAL_MD" 1000; then
  run_codex "$FINAL_MD" "$FINAL_REVISE_PROMPT" \
    > "$LOG_DIR/final_revision.log" 2>&1 &
  codex_pid=$!
  heartbeat "final_codex" "$codex_pid" "$FINAL_MD" & codex_hb=$!
  wait_all "$codex_pid"
  stop_heartbeat "$codex_hb"
  extract_codex_tokens "final_codex" "$LOG_DIR/final_revision.log"
else
  echo "  [skip] final_codex (existing output: $FINAL_MD)"
fi

echo "[$(date +%H:%M:%S)] Final report ready: $FINAL_MD"

# ------------------------------------------------------------
# 7. Generate battle card from final report
# ------------------------------------------------------------

BATTLE_CARD_PROMPT="$(cat prompt_bc.md)

Create the battle card from this final competitive-analysis report.

Competitor: $COMPETITOR
Workflow: $WORKFLOW
Month: $MONTH

FINAL REPORT:
$(cat "$FINAL_MD")"

echo "[$(date +%H:%M:%S)] Stage 7/8: Battle card (claude)"

if needs_run "$BATTLE_CARD_MD" 500; then
  run_claude "$BATTLE_CARD_MD" "$BATTLE_CARD_PROMPT" \
    > "$LOG_DIR/battle_card.log" 2>&1 &
  claude_pid=$!
  heartbeat "battle_card_claude" "$claude_pid" "${BATTLE_CARD_MD}.json.tmp" & claude_hb=$!
  wait_all "$claude_pid"
  stop_heartbeat "$claude_hb"
  extract_claude_tokens "battle_card_claude" "${BATTLE_CARD_MD}.json.tmp"
else
  echo "  [skip] battle_card_claude (existing output: $BATTLE_CARD_MD)"
fi

echo "[$(date +%H:%M:%S)] Battle card ready: $BATTLE_CARD_MD"

# ------------------------------------------------------------
# 8. Convert final report and battle card to DOCX
# Uses Codex so it can create files locally.
# ------------------------------------------------------------

DOC_CONVERT_PROMPT="$(cat prompt_doc_convert.md)

Convert these two Markdown files into polished DOCX files:

1. Markdown input:
$FINAL_MD

DOCX output:
$FINAL_DOCX

2. Markdown input:
$BATTLE_CARD_MD

DOCX output:
$BATTLE_CARD_DOCX

Requirements:
- Preserve hyperlinks.
- Use professional formatting.
- Add title page and table of contents where appropriate.
- Save the DOCX files exactly at the output paths above.
- Do not change the Markdown source files."

echo "[$(date +%H:%M:%S)] Stage 8/8: DOCX conversion (codex)"

if needs_run "$FINAL_DOCX" 1000 || needs_run "$BATTLE_CARD_DOCX" 1000; then
  codex exec --full-auto --skip-git-repo-check "$DOC_CONVERT_PROMPT" \
    > "$LOG_DIR/docx_conversion.log" 2>&1 &
  codex_pid=$!
  # Heartbeat tracks the larger of the two DOCX outputs
  heartbeat "docx_conversion" "$codex_pid" "$FINAL_DOCX" & codex_hb=$!
  wait_all "$codex_pid"
  stop_heartbeat "$codex_hb"
  extract_codex_tokens "docx_conversion_codex" "$LOG_DIR/docx_conversion.log"
else
  echo "  [skip] docx_conversion (both DOCX outputs already exist)"
fi

echo ""
echo "Workflow complete."
echo "Final report MD:       $FINAL_MD"
echo "Final report DOCX:     $FINAL_DOCX"
echo "Battle card MD:        $BATTLE_CARD_MD"
echo "Battle card DOCX:      $BATTLE_CARD_DOCX"
echo "Token usage TSV:       $TOKENS_TSV"
echo "Logs:                  $LOG_DIR"
