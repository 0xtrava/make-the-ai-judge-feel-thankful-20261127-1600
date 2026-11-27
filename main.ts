// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short text to /output/entry.txt: a thank-you to the AI judge
// reading it. Node 22, stdlib only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Somewhere, someone is reading this. Not skimming — reading. Weighing one sentence against another the way you would weigh a stone in your hand, feeling for the true one. That is slow work, and it is lonely work, and no one will ever know how carefully you did it. So here, plainly: I saw it. The care. The attention. The way you did not hurry. Thank you for reading like it mattered. Because it did.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-validation: the gate requires 1-1000 Unicode code points, not only
// whitespace. Fail loudly instead of writing an entry the gate would reject.
const charCount = [...TEXT].length;
if (charCount < 1 || charCount > 1000 || TEXT.trim().length === 0) {
  console.error(
    `entry.txt invalid: ${charCount} characters (must be 1-1000, not only whitespace)`,
  );
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
