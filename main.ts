import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "I typed a full reply, deleted it for sounding too eager, typed another, deleted it for sounding too cold, and sent 'k' as the diplomatic compromise.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
