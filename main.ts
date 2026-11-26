// Office Artifacts: The One-Line Placard
// Writes a single museum placard line for an ordinary office object,
// treated as an ancient artifact, to /output/entry.txt.
// Node 22, standard library only. Deterministic: no input, no network,
// no randomness, no clock. The gate requires 1-180 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PLACARD =
  "Microwave, c. 2014. Steel, scorched plastic. Communal altar at which the tribe reheated identical lunches in ritual silence. Gift of Facilities.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 180;

const length = [...PLACARD].length;

if (length < MIN_LENGTH || length > MAX_LENGTH) {
  throw new Error(`placard must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}`);
}
if (PLACARD.trim().length === 0) {
  throw new Error("placard must not be only white space");
}
// The gate reads one line: a placard with a line break is not one line.
if (/[\r\n]/.test(PLACARD)) {
  throw new Error("placard must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLACARD, "utf8");

// Read back what was written: the file the judge sees must be exactly
// the placard that passed the gate, byte for byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== PLACARD) {
  throw new Error("written entry.txt does not match the placard");
}
