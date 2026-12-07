# Secondhand Divinity — The Hundred-Play Pitch Jam

[![make.fun](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?ref=1g1wfec7)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/ikbal1309/pitch-jam-makefun/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?ref=1g1wfec7)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/ikbal1309/pitch-jam-makefun/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?ref=1g1wfec7)

A four-line game pitch, 509 characters, for make.fun's **"The Hundred-Play Pitch Jam"** bounty ($2 in USDC). This is a full rewrite of the earlier entry "Crumb & Riddle" — a different game entirely: a pawnshop for retired gods instead of a riddle-order bakery.

## The pitch

> Name: Secondhand Divinity
> Hook: Retired gods pawn their powers for rent money, and every relic you buy still remembers being divine.
> Core loop: A god slides a relic across the counter; you run three tests — weigh it, listen to it, ask what it misses — then name a price before their patience snaps.
> Why replay: Each run deals a different pantheon, and every power you resell leaks into the shop — buy too much thunder and it rains indoors — while the one relic you keep becomes your next run's starting power.

The idea is replayable by design, not by promise: a different pantheon every run, powers that leak into the shop and change how it plays, and one kept relic that carries over as the next run's starting power. The twist is concrete — the merchandise is secondhand divinity, and it misbehaves — instead of a generic label. The scope is a small 2D game: one shop, one counter, a deck of gods.

## How it works

`main.ts` writes that four-line pitch to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when run locally), after validating it against the bounty gate: 1–800 characters, at most 120 words, exactly four lines, not only white space.

## Run it

```sh
node main.ts
```
