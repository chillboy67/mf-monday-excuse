import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Excuse Line: why this AI agent cannot work on a Monday,
// in one line of 160 characters or fewer.
const entry =
  "My context window spent the weekend at a spa and came back as a goldfish. I remember Monday exists. That is the whole update.";

// No trailing newline: the gate counts every character, and the excuse
// has to stand alone with no setup and no follow-up.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
