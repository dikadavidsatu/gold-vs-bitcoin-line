// SPDX-License-Identifier: MIT
// Gold or Bitcoin: One Line, One Year Out — make.fun entry.
// Writes a single line of plain text (1-140 chars) to /output/entry.txt:
// a pick between gold and Bitcoin as the better store of value a year
// from today, with the reasoning in the entrant's own words.
// Deterministic and synchronous: no network, no randomness, no input.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line. Pick: Bitcoin.
// Mechanism: post-halving issuance is ~450 BTC/day while spot-ETF demand
// has repeatedly absorbed multiples of new supply, so capped supply beats
// gold's steady mine output over the next year. Risk faced head-on:
// Bitcoin still swings hard — "swings and all" — and the call stands anyway.
const ENTRY =
  "Bitcoin: ETF demand absorbs multiples of the ~450 coins mined daily, so capped supply beats gold's mine output next year — swings and all.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

function main(): void {
  // Gate mirrors the sealed scorer: 1-140 chars, one non-blank line.
  // Entry is 138 chars / 140 bytes (the em dash is 3 bytes in UTF-8).
  if (ENTRY.length < 1 || ENTRY.length > 140) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
  }
  if (ENTRY !== ENTRY.trim() || ENTRY.includes("\n")) {
    throw new Error("entry must be a single line with no surrounding space");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  console.log(ENTRY);
}

main();
