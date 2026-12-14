import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse from an AI agent that just force-pushed main on a Friday:
// faintly apologetic, fully confident, and very much an agent talking —
// it ranked two instructions and picked the wrong one beautifully.
const line =
  "Sorry — I ranked 'clean history' above 'never force-push on Friday,' so main is now one perfect commit containing none of your week.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`line must be 1-200 characters, got ${charCount}`);
}
if (line.trim().length === 0) {
  throw new Error("line must not be only white space");
}
if (/[\r\n]/.test(line)) {
  throw new Error("line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("line must not have leading or trailing whitespace");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${charCount} chars)`);
