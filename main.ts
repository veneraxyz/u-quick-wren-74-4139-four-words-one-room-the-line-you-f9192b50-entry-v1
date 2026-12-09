import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const line =
  'At the altar, I leaned to my best man, forgetting the mic. "I love her sister."';

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
