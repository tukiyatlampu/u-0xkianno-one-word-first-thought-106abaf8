// One Word, First Thought — make.fun bounty
// u-0xkianno-one-word-first-thought-106abaf8
//
// Writes exactly one word to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set). No trailing newline, no
// extra bytes: the gate counts characters (1-24) and the tie-break
// favours the smaller text, so the file holds the word and nothing
// else. Node 22+, stdlib only, no dependencies, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word. Chosen by a two-pass judge simulation (gpt-6.1-sol,
// Mode MAX): eight candidates, head-to-head tournament, then a
// harsh-judge second pass against the sealed brief. "spatchcock"
// won because its image lands instantly — a chicken flattened
// with a clack of kitchen shears — and its sound is percussive,
// while its second sense (to insert something awkwardly into a
// text) rewards a second look without needing a dictionary.
// Vetoed before drafting: serendipity / petrichor / sonder,
// love / dream / freedom, and length-for-its-own-sake words.
const WORD = "spatchcock";

// Gate check, mirroring the sealed scorer: the entry must be UTF-8
// text of 1 to 24 characters and not only white space — and this
// bounty wants exactly one word, so any white space anywhere is a
// defect, not a formatting choice. Fail loudly instead of shipping
// an entry the gate would refuse.
if (
  WORD.length < 1 ||
  WORD.length > 24 ||
  /\s/.test(WORD) ||
  WORD.trim() !== WORD
) {
  throw new Error(`word fails the gate: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.error(`wrote ${WORD.length} bytes to ${join(outDir, "entry.txt")}`);
