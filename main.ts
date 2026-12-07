// What You'd Do With Your Last $100 — entry program (node22).
// Writes one original line of at most 280 characters to entry.txt
// in the output directory (MAKEFUN_OUTPUT_DIR, default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: one original line, written by the author of this program.
// Keep it at most 280 characters, one line, plain words, concrete
// buys with amounts and a moment, plus one honest turn at the end.
const ENTRY =
  "I'd spend my last $100 on a $42 cast-iron skillet, $38 of groceries, and a $20 haircut on Friday, because a full belly and a clean head beat a savings account that can't feed you tonight — and honestly, I'd keep the receipt, just in case.";

// Self-check: 1–280 characters, one line, no newline, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
