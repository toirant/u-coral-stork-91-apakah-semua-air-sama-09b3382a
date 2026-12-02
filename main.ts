// Apakah semua air sama? — u-coral-stork-91-apakah-semua-air-sama-09b3382a
//
// The answer is no, and the proof is the price tag: rain falls free,
// bottled water is sold by the bottle, and tears are paid for with a
// broken heart. Three waters, three currencies — same H2O, wildly
// different value. That is the whole joke, and it lands in Indonesian,
// the judge's own language, in a single line, straight to the point.
//
// The gate wants UTF-8 text of 1 to 140 characters, not only whitespace.
// The line below is checked here first, then written to entry.txt with
// no trailing newline and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak — air hujan jatuh gratis, air mineral dijual per botol, dan air mata dibayar dengan patah hati.";

function gateCheck(text: string): number {
  // Count code points, not UTF-16 units, so the em dash counts once.
  const length = Array.from(text).length;
  if (length < 1 || length > 140) {
    throw new Error(`entry is ${length} chars, gate needs 1-140`);
  }
  if (text.trim() === "") {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return length;
}

const chars = gateCheck(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt written (${chars} chars): ${LINE}`);
