// The Printer Finally Answers — make.fun bounty
// u-mang-the-printer-finally-answers-8fbf0907
//
// One line, 1 to 240 characters, as the office printer's comeback
// to the paper jams, the cryptic error codes and the thumps.
//
// The entry: after years of silent service the machine finally
// talks back. It ate page 47 of a 48-page report, it is keeping
// the page, and it dares the human to thump it again — the joke
// lands in a single read, in the printer's own defiant voice.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I ate page 47 of your 48-page report and I'm keeping it, so go ahead and thump me again — see what happens.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 240;
const OUTPUT_PATH = "/output/entry.txt";

// One line of text: no line breaks, nothing invisible hiding
// inside it — the judge reads exactly what the printer says.
if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  throw new Error(
    `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${ENTRY.length}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("Entry must be a single line");
}
if (!/^[\x20-\x7e\u2014\u2019]+$/.test(ENTRY)) {
  throw new Error("Entry must be printable text only");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Round-trip check: what the grader reads must be exactly what we print.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error(`Round-trip mismatch: file holds ${JSON.stringify(written)}`);
}

console.log(ENTRY);
console.log(`(${ENTRY.length} characters, written to ${OUTPUT_PATH})`);
