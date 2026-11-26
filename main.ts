// Fortune Cookie Wisdom for Developers — v2 entry program.
// Reads the single fortune line from entry.txt next to this script and
// writes it byte-for-byte to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Plain JavaScript, no dependencies, no network, deterministic.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 120;

// Gate: the house scorer accepts UTF-8 text of 1 to 120 characters, not
// only whitespace. A single line keeps it a fortune cookie, not a paragraph.
function validateEntry(text) {
  if (text.length === 0) throw new Error("entry.txt is empty");
  if (text.trim().length === 0) throw new Error("entry.txt is only whitespace");
  if (text.includes("\n") || text.includes("\r")) throw new Error("entry must be a single line");
  if ([...text].length > MAX_CHARS) throw new Error("entry exceeds " + MAX_CHARS + " characters");
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(scriptDir, "entry.txt"), "utf8");
validateEntry(text);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
