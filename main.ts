// Last Slice, One Line — make.fun entry
// Writes a single one-liner, in the voice of the last slice of pizza
// nobody took, to /output/entry.txt (1-140 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = process.cwd();

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return env.startsWith("/") ? env : resolve(ROOT, env);
}

// The line: the slice is not a leftover, it is the alibi — the excuse
// everyone else hid behind when they swore they were too full. The
// midnight lid-close and the fridge light pin it to that abandoned slice.
const LINE =
  "They closed the lid at midnight, left me under the fridge light — I'm not a leftover, I'm the alibi for everyone who swore they were full.";

const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(out, "entry.txt")}`);
console.log(LINE);
