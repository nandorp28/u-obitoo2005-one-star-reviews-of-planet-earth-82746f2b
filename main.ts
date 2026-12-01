// One-Star Reviews of Planet Earth — make.fun entry.
// Writes the chosen one-line review to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). Node 22 stdlib only, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The shipped line — 107 chars, one line, a 1-star review of Planet Earth.
// §36 elements: (1) timestamp "2:14 a.m.", (2) Earth reacts to the complaint,
// (3) dropped keys -> called maintenance -> more gravity, (5) sting last.
const ENTRY =
  "One star. At 2:14 a.m. gravity dropped my keys down a drain. I called maintenance; Earth sent more gravity.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = ENTRY.trim();

if (entry.length < 1 || entry.length > 159) {
  throw new Error(`entry must be 1-159 chars, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!/earth/i.test(entry)) {
  // Brief criterion 1 is a hard gate: the line must be a review of Planet Earth.
  throw new Error("entry must name Earth");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length}-char entry to ${join(outDir, "entry.txt")}`);
