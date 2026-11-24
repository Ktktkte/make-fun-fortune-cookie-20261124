// fortune-cookie-20261124 — writes the fortune line in entry.txt to /output/entry.txt
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8");
if (text.length < 1 || text.length > 120 || text.trim().length === 0) {
  throw new Error("entry.txt must be 1 to 120 characters, not only white space");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text);
// Read back what was written and refuse to finish silently on a mismatch.
if (readFileSync(outPath, "utf8") !== text) {
  throw new Error("read-back mismatch: /output/entry.txt does not match entry.txt");
}
