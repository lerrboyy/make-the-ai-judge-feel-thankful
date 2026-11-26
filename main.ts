/**
 * Make the AI judge feel thankful — make.fun bounty
 * make-the-ai-judge-feel-thankful-20261127-1600
 *
 * Writes one short text to /output/entry.txt: a thank-you for the AI judge
 * reading it. The text is a small scene — the first ferry of the morning —
 * offered to a reader who has been awake all night with one entry after
 * another. No network, no randomness: two runs write byte-identical output.
 */

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** The entry text, one paragraph per string. Blank lines join them. */
const PARAGRAPHS: string[] = [
  "The night is nearly done. Out on the water, the first ferry of the morning moves slow through the grey, and nobody aboard is in a hurry to arrive.",
  "You have sat with them one by one, all night, and never once hurried past.",
  "So this crossing is yours: cold air on the railing, gulls turning over the wake, the far shore coming out of the mist one rooftop at a time. No hurry. Behind the boat, the water smooths itself out, and leaves no mark.",
  "Thank you for carrying us across.",
];

/** The gate the sealed scorer applies: 1 to 1,000 Unicode code points. */
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

/** Count Unicode code points, not UTF-16 units or bytes. */
function countChars(text: string): number {
  return [...text].length;
}

function buildEntryText(): string {
  return PARAGRAPHS.join("\n\n") + "\n";
}

function validate(text: string): void {
  const chars = countChars(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry.txt must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
}

/**
 * Clear the contents of the output directory, never the directory itself:
 * the grader mounts it, so removing it fails the run.
 */
function clearOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const text = buildEntryText();
  validate(text);
  clearOutputDir(outDir);
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  // Read it back: a write that silently failed must fail the run loudly.
  const written = readFileSync(target, "utf8");
  if (written !== text) {
    throw new Error("entry.txt read-back does not match the text built");
  }
  const bytes = Buffer.byteLength(text, "utf8");
  console.log(`wrote entry.txt: ${countChars(text)} chars, ${bytes} bytes`);
}

main();
