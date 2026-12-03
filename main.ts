import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A warning label for the box a human being comes in: plain text, funny,
// and painfully true about being human.
const LINE =
  "WARNING: Contains one (1) human. Will procrastinate, overthink, and blame the instructions. Do not shake. Do not expect it to read the manual.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const text = LINE.trim();
const words = text.split(/\s+/).length;
if (text.length < 1 || text.length > 180) {
  throw new Error(`entry is ${text.length} characters, must be 1-180`);
}
if (words > 25) {
  throw new Error(`entry is ${words} words, must be at most 25`);
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} characters, ${words} words)`);
