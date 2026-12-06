// Out of Office, Out of Patience — one-line snapped auto-reply.
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Gate: UTF-8 text, 1-160 chars, not only whitespace, single line.
// The line opens with polite corporate courtesy, then the break lands:
// the inbox is answered in the order it was ignored, starting with never.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm out until Monday — your email will be answered in the order it was ignored, starting with never.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry must be 1-160 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
