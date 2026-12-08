// The GPS Has No Idea Where You Are — one-line entry for make.fun.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 122 characters, within the 200-character cap in RULES.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "Recalculating... and honestly, I'm just guessing now too — turn left at the cow, then ask someone who actually lives here.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
