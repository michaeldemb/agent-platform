// Canonicalize + sha256 → inputDigest for content-addressable Task identity.
//
// Two callers must produce the SAME digest for SAME logical inputs:
//   1. The scheduler when creating a Task row (idempotency key)
//   2. The future cross-job memoization layer when looking up cached outputs
//
// Therefore canonicalization rules must be deterministic and total. We:
//   - sort object keys
//   - replace large file inputs with sha256 placeholders (caller's responsibility)
//   - serialize as JSON without whitespace
//   - hash with sha256

import { createHash } from "node:crypto";

export function canonicalizeJson(value: unknown): string {
  return JSON.stringify(canonicalize(value));
}

function canonicalize(v: unknown): unknown {
  if (v === null || typeof v !== "object") return v;
  if (Array.isArray(v)) return v.map(canonicalize);
  const obj = v as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(obj).sort()) {
    out[k] = canonicalize(obj[k]);
  }
  return out;
}

export function sha256Hex(data: string | Uint8Array): string {
  return createHash("sha256").update(data).digest("hex");
}

export function digestInputs(inputs: unknown): string {
  return sha256Hex(canonicalizeJson(inputs));
}
