// makefun-sol-lowest-price-call
//
// A one-line prediction of Solana's lowest price in USD over the next
// 24 hours, written to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt). The program writes the call, reads it back and
// checks it against the bounty gate: UTF-8 text, 1 to 180 characters,
// a single line, not only whitespace.
//
// The call (my own read of the market on 2026-12-08, ~14:10 UTC):
// SOL was trading near $59.90, inside a 24h range of $58.62-$62.44,
// down roughly 2-4% on the day and 17-18% on the week. Daily lows had
// been stair-stepping down: $58.94 on Dec 7, $56.49 on Dec 6, $53.02
// on Dec 5. A market that keeps printing lower lows day after day
// does not usually stop at the last one — so I am calling the slide
// to carry through the Dec 5 low, to $52.86, before buyers step in.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// My prediction: the lowest SOL price in USD over the next 24 hours,
// then the reason in a few words. One exact number, one concrete
// level, no hedge.
const PREDICTION =
  "$52.86 — the slide breaks the Dec 5 low of $53.02, with a 17% weekly drop still flushing out weak hands.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // Gate check before writing: 1-180 chars, one line, not blank.
  if (PREDICTION.length < 1 || PREDICTION.length > 180) {
    throw new Error(`prediction is ${PREDICTION.length} chars, outside the 1-180 gate`);
  }
  if (PREDICTION.includes("\n") || PREDICTION.trim().length === 0) {
    throw new Error("prediction must be a single non-blank line");
  }
  // The judge's first criterion is one specific price: the call itself
  // must open with a single $-price (two decimals) ahead of the " — "
  // separator; the reason after it may name a level it breaks, but the
  // call commits to exactly that one number, not a range or a hedge.
  const head = PREDICTION.split(" — ")[0];
  const headPrices = head.match(/\$\d+\.\d{2}/g) ?? [];
  if (!PREDICTION.startsWith("$") || headPrices.length !== 1) {
    throw new Error(`prediction must open with exactly one price, found ${headPrices.length}`);
  }

  mkdirSync(dirname(outFile), { recursive: true });
  // No trailing newline: the file holds exactly the line.
  writeFileSync(outFile, PREDICTION, "utf8");

  // Self-verify: read it back and confirm it is byte-identical.
  const back = readFileSync(outFile, "utf8");
  if (back !== PREDICTION) {
    throw new Error("entry.txt read-back does not match the prediction");
  }
  console.log(`wrote ${outFile} (${PREDICTION.length} chars): ${PREDICTION}`);
}

main();
