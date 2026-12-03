// One Line Only: The Late-for-Work Excuse Contest
// Writes a single excuse line to /output/entry.txt (gate: UTF-8, 1-120 chars,
// one line, not only whitespace). Deterministic, no network, exit 0.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late \u2014 my neighbour's parrot learned my alarm tone and has been cancelling it all week.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// Gate guard: the sealed scorer requires 1-120 characters, a single line.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-120`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

// Create /output if missing; never remove the directory itself.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUT_PATH}`);
