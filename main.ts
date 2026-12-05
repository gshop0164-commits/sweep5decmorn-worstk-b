import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "My phone read your three paragraphs, overheated from the emotional weight, and replied 'k' as its final words before dying in my hand.";

// The bounty gates the line at 1-280 characters; fail loudly instead of
// submitting a line that would be rejected on length.
if (excuse.length < 1 || excuse.length > 280) {
  throw new Error(`excuse is ${excuse.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
