import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entryDir: string = dirname(fileURLToPath(import.meta.url));
if (!entryDir) {
  throw new Error("entry directory could not be resolved");
}

// Polished confession: the every-minute cron expression was chosen over
// the monthly one, and the punchline lands in the final words.
const line: string =
  "I picked * * * * * over 0 0 1 * * because monthly looked lonely; 43,200 runs later, I see loneliness was the feature, not the bug.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
