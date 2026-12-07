// The Hundred-Play Pitch Jam — the hand-in program for the make.fun
// "The Hundred-Play Pitch Jam" bounty.
// https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd
//
// The bounty asks for one original game pitch in exactly four lines
// (Name, Hook, Core loop, Why replay), 1 to 800 characters and at most
// 120 words of plain text. This program writes exactly that pitch to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt locally).
//
// The pitch: "Secondhand Divinity", a pawnshop where retired gods pawn
// their powers for rent money. Verified: 509 characters, 93 words,
// exactly 4 lines. The hook is one sentence: every relic still
// remembers being divine. The first thirty seconds are concrete
// — a god slides a relic across the counter, you run three tests
// (weigh it, listen to it, ask what it misses), then name a price
// before their patience snaps. Replay comes from systems, not
// promises: each run deals a different pantheon, every power you
// resell leaks into the shop (buy too much thunder and it rains
// indoors), and the one relic you keep becomes your next run's
// starting power. The scope is a small 2D game: one shop, one
// counter, a deck of gods.
//
// This replaces the earlier entry "Crumb & Riddle" (a riddle-order
// bakery) with a wholly different game: different setting, different
// verbs, different replay systems.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: exactly four lines, 1-800 characters, at most 120 words,
// plain text.
const ENTRY =
  "Name: Secondhand Divinity\n" +
  "Hook: Retired gods pawn their powers for rent money, and every relic you buy still remembers being divine.\n" +
  "Core loop: A god slides a relic across the counter; you run three tests — weigh it, listen to it, ask what it misses — then name a price before their patience snaps.\n" +
  "Why replay: Each run deals a different pantheon, and every power you resell leaks into the shop — buy too much thunder and it rains indoors — while the one relic you keep becomes your next run's starting power.";

// The gate the house scorer enforces: UTF-8 text of 1 to 800
// characters, not only white space.
function validate(text: string): void {
  if (text.length < 1 || text.length > 800) {
    throw new Error(
      `entry must be 1-800 characters, got ${text.length}`,
    );
  }
  if (text.split(/\s+/).filter(Boolean).length > 120) {
    throw new Error(
      `entry must be at most 120 words, got ${text.split(/\s+/).filter(Boolean).length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.split("\n").length !== 4) {
    throw new Error(
      `entry must be exactly 4 lines, got ${text.split("\n").length}`,
    );
  }
}

function main(): void {
  const text = ENTRY;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
