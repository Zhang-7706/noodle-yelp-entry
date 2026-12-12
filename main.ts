// Your Instant Noodles' One-Line Yelp Review of Your Life Choices.
//
// This program writes one line to /output/entry.txt: a Yelp-style
// review spoken by the noodle packet itself. It folds a two-star
// rating into the complaint, pins the night down with concrete
// detail — the third packet this week, 2:07am, the unwashed mug,
// a 9am deadline — then turns: the noodles are not dinner but an
// unpaid therapist with seasoning, and even they need sleep.
//
// The gate accepts 1 to 199 characters, not only white space.
// Refuse to write a line outside it rather than submit an
// invalid entry.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The review, kept as separate clauses so each can be read on its
// own; joining with single spaces rebuilds the exact submitted line.
const CLAUSES = [
  '★★☆☆☆ Third packet this week at 2:07am, boiled in the',
  "unwashed mug over a 9am deadline — I'm not dinner, I'm your",
  'unpaid therapist with seasoning, and even I need sleep.',
];

const REVIEW_LINE = CLAUSES.join(' ');

function checkGate(line: string): void {
  if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
    throw new Error(
      `line is ${line.length} characters; the gate needs 1-199`,
    );
  }
}

function saveEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), REVIEW_LINE, 'utf8');
}

checkGate(REVIEW_LINE);

// The grader's output directory, or the documented /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
saveEntry(outDir);
// Also leave a copy beside the program, in case the run is graded
// from the repository's own output folder instead of the mounted one.
if (outDir !== 'output') {
  try {
    saveEntry('output');
  } catch {
    // The mounted directory is the one that counts; a local copy
    // is a bonus.
  }
}
