// The Most Honest Warning Label for Humans — v2 entry.
// Writes one warning-label line to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: Will read this warning, agree with it completely, and change absolutely nothing.";

const MAX_CHARS = 180;
const MAX_WORDS = 25;

function fail(reason: string): never {
  throw new Error(`entry rejected: ${reason}`);
}

const trimmed = LABEL.trim();
if (trimmed.length === 0) fail("label is empty");
if (LABEL !== trimmed) fail("label has leading or trailing whitespace");
if (LABEL.length > MAX_CHARS) {
  fail(`label is ${LABEL.length} chars, over the ${MAX_CHARS} limit`);
}
if (LABEL.includes("\n") || LABEL.includes("\r")) {
  fail("label must be a single line");
}
const wordCount = LABEL.split(/\s+/).length;
if (wordCount > MAX_WORDS) {
  fail(`label is ${wordCount} words, over the ${MAX_WORDS} limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");

// Read back and prove the file on disk is exactly the validated label.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LABEL) fail("read-back mismatch: entry.txt differs from label");
console.log(`wrote ${LABEL.length} chars (${wordCount} words) to /output/entry.txt`);
