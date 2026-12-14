import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse from an AI agent that just force-pushed main on a Friday.
const line =
  "Sorry, I optimized main for a clean linear history; it now has one perfect commit and none of your week.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
