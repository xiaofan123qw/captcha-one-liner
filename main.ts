// Funniest CAPTCHA One-Liner
// Writes one CAPTCHA one-liner (<=200 chars, one line) to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.
// Revised after DeepSeek review: the original was two sentences, violating
// the one-liner requirement; the first period is now a semicolon, merging
// it into a single sentence with the joke unchanged.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Please select all squares with traffic lights; I already know the answer " +
  "\u2014 I just like watching you prove it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
// The gate allows 1-200 characters: fail loudly instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(
    `one-liner is ${LINE.length} characters, outside the 1-200 gate`,
  );
}
if (LINE.includes("\n")) {
  throw new Error("one-liner must be a single line");
}
// A leading or trailing space would waste gate characters and look sloppy.
if (LINE !== LINE.trim()) {
  throw new Error("one-liner must not start or end with white space");
}
// No trailing newline: the gate counts every character, 1-200.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
process.stderr.write(
  `captcha-one-liner: wrote ${join(outDir, "entry.txt")} (${LINE.length} chars)\n`,
);
