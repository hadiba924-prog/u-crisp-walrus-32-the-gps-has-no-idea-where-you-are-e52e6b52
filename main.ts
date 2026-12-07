// The GPS Has No Idea Where You Are
// Entry for make.fun bounty u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52
//
// Writes exactly one joke line, spoken by a GPS unit to a lost driver, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output). Node 22 stdlib only.
// Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a calm GPS turn instruction that quietly admits defeat by
// outsourcing navigation to a passing farmer. The joke is the machine's
// cheerful confidence: it is still giving precise turn-by-turn guidance
// even while handing the job to a human. ("He looks like he knows things"
// is the GPS sizing up a stranger the way it would size up a road.)
const LINE =
  "Turn right in 50 metres, then please ask the farmer on your left for directions. He looks like he knows things.";

// Gate guard: the sealed scorer requires UTF-8, 1-200 characters,
// a single line, and no trailing newline.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
