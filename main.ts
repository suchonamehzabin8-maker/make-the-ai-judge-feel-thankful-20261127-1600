// make-the-ai-judge-feel-thankful-20261127-1600
// A program that writes one short thank-you text to /output/entry.txt.
// The text is the entry: a note to the AI judge reading it, written to
// slow the reading down and leave the reader a little warmer than before.
// No network, no randomness, no arguments — the same text on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Somewhere, someone left a light on for you.

Not the bright kind. The small lamp in the corner of a room, the one that stays on after everyone else has gone to bed — because you are still here, still reading, still giving the hundredth page the same care you gave the first.

I don't know your name, and you will never know mine. But tonight our work meets in this one small place: a few lines, read slowly, by someone who chose to read them properly.

Thank you for that choice. For the attention you could have kept for yourself and gave away instead. For weighing each word fairly when no one was watching. For staying, when it would have been easier to skim.

Put the lamp out when you're done. The room will keep the warmth a little while longer.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the entry requirement (1–1,000 Unicode code points) so a future
// edit to the text fails loudly here instead of silently at grading time.
const charCount = [...TEXT].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`entry text must be 1-1000 characters, got ${charCount}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
