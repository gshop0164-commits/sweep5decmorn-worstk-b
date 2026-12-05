import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "My phone read your three paragraphs, overheated from the emotional weight, and replied 'k' as its final words before dying in my hand.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
