// The Hundred-Play Pitch Jam — the hand-in program for the make.fun
// "The Hundred-Play Pitch Jam" bounty.
// https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd
//
// The bounty asks for one original game pitch in exactly four lines
// (Name, Hook, Core loop, Why replay), 1 to 800 characters of plain
// text. This program writes exactly that pitch to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt locally).
//
// The pitch: "Crumb & Riddle", a bakery where every customer orders
// in riddles. The hook is one sentence: a wrong bake costs the day's
// reputation. The first thirty seconds are concrete — read the riddle,
// pick one of twelve doughs and one of twenty fillings, and get the
// loaf in the oven before the customer's patience runs out. Replay
// comes from systems, not promises: a fresh deck of riddles every
// morning, a crowd reshaped by yesterday's reviews, and a festival
// every tenth day that unlocks a secret dough. The scope is a small
// 2D game: one shop, one oven, a deck of riddles.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: exactly four lines, 1-800 characters, plain text.
const ENTRY =
  "Name: Crumb & Riddle\n" +
  "Hook: You run the only bakery in town where every customer orders in riddles, and a wrong bake costs you the day's reputation.\n" +
  "Core loop: Read a riddle, pick one of twelve doughs and one of twenty fillings, and slide the loaf into the oven before the customer's patience runs out.\n" +
  "Why replay: Each morning deals a fresh deck of riddles and a new crowd shaped by yesterday's reviews, and a festival every tenth day unlocks a secret dough, so no two days ever bake the same.";

// The gate the house scorer enforces: UTF-8 text of 1 to 800
// characters, not only white space.
function validate(text: string): void {
  if (text.length < 1 || text.length > 800) {
    throw new Error(
      `entry must be 1-800 characters, got ${text.length}`,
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
