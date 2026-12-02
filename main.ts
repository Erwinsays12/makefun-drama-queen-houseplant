import { mkdirSync, writeFileSync } from "node:fs";

// Drama Queen Houseplant — make.fun competition
// u-adzinsyariif-drama-queen-houseplant-8e43dba3
//
// The entry is a single dramatic, funny line spoken by a neglected
// houseplant that nobody has watered. This program writes the chosen
// line — the champion of an internal 12-candidate head-to-head
// tournament judged against the competition's own rubric (on-subject
// complaint first, then drama, then humor, then voice, then freshness)
// — to /output/entry.txt.
//
// Champion line (116 characters, inside the 1–140 gate):
// "Day nine without water. I have begun writing my will in dust on the
// windowsill — the spider has agreed to witness it."
// Doom (a will, written in dust) + absurd precision (the spider as
// witness) + one clear voice: a plant treating its neglect as a
// formal, final grievance.

const LINE =
  "Day nine without water. I have begun writing my will in dust on the windowsill \u2014 the spider has agreed to witness it.";

const MAX_CHARS = 140;

function main(): void {
  if (LINE.length === 0 || LINE.length > MAX_CHARS) {
    throw new Error(
      `entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`,
    );
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (LINE.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
