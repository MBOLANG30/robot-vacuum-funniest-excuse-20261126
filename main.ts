import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The robot vacuum's funniest excuse for missing a spot, in its own voice:
// the rug ate its wheel, and the rug looked hungry. One line, 85 chars.
const line =
  "I missed that spot because the rug ate my wheel, " +
  "and honestly, the rug looked hungry.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate: the entry must be one non-blank line of 1-120 characters.
if (!line || line.length > 120 || /\r|\n/.test(line)) {
  throw new Error(`entry line must be 1-120 chars, single line (got ${line.length})`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} chars (${Buffer.byteLength(line, "utf8")} bytes) to ${join(outDir, "entry.txt")}`);
