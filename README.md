# Crumb & Riddle — The Hundred-Play Pitch Jam

[![make.fun](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?ref=1g1wfec7)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/ikbal1309/pitch-jam-makefun/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?ref=1g1wfec7)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/ikbal1309/pitch-jam-makefun/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?ref=1g1wfec7)

A four-line game pitch, 493 characters, for make.fun's **"The Hundred-Play Pitch Jam"** bounty ($2 in USDC).

## The pitch

> Name: Crumb & Riddle
> Hook: You run the only bakery in town where every customer orders in riddles, and a wrong bake costs you the day's reputation.
> Core loop: Read a riddle, pick one of twelve doughs and one of twenty fillings, and slide the loaf into the oven before the customer's patience runs out.
> Why replay: Each morning deals a fresh deck of riddles and a new crowd shaped by yesterday's reviews, and a festival every tenth day unlocks a secret dough, so no two days ever bake the same.

The idea is replayable by design, not by promise: a fresh riddle deck every morning, a crowd reshaped by yesterday's reviews, and a festival every tenth day that unlocks a secret dough. The twist is concrete — orders arrive as riddles, and a wrong guess costs reputation — instead of a generic label. The scope is a small 2D game: one shop, one oven, a deck of riddles.

## How it works

`main.ts` writes that four-line pitch to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when run locally), after validating it against the bounty gate: 1–800 characters, exactly four lines, not only white space.

## Run it

```sh
node main.ts
```
