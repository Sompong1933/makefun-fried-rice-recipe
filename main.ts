import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 1000;

const recipePath = join(dirname(fileURLToPath(import.meta.url)), "recipe.txt");
const text = readFileSync(recipePath, "utf8").trim();

if (text.length < 1 || text.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry must not be only whitespace");
}
for (const section of ["RICE:", "SAUCE:", "PROTEIN:", "VEG:", "VARIATIONS:", "TIPS:"]) {
  if (!text.includes(section)) {
    throw new Error(`entry is missing required section ${section}`);
  }
}
for (let step = 1; step <= 5; step += 1) {
  if (!text.includes(`${step}. `)) {
    throw new Error(`entry is missing cooking step ${step}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text + "\n", "utf8");
console.log(`wrote ${text.length} chars to ${outPath}`);
