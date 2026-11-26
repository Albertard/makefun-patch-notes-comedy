// Real-Life Patch Notes: The Comedy Changelog
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output),
// with no trailing newline. Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v2.7.4: fixed a bug where the brain replayed your most embarrassing moment from 2014 in HD every night at 2 a.m., with no option to skip or mute.";

/**
 * Throws unless `text` fits the bounty gate: 1-160 Unicode code points,
 * a single line, and not whitespace-only. Code points are counted with
 * the spread operator so astral characters count as one, not two.
 */
function assertFitsGate(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 160) {
    throw new Error(`Entry must be 1-160 code points, got ${codePoints}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only");
  }
}

function main(): void {
  assertFitsGate(ENTRY);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Verify the file on disk round-trips exactly: same bytes, still gated.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt on disk does not match the entry text");
  }
  assertFitsGate(written);
}

main();
