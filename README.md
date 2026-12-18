# House of the Ninth Bell — 48 Cards · 6 Schools · 12 Relics · 9 House Rules · 8 Wardens

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/yl2531792661-debug/ninth-bell-card-house/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/yl2531792661-debug/ninth-bell-card-house/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A complete, original deck-building card game. You climb a bell tower against
**8 Wardens**, drafting from **48 cards in 6 schools** (Ember, Tide, Thorn,
Gilt, Echo, Void — eight cards each), claiming **12 rule-bending relics**, and
reading each round's **house rule** before you commit a single card.

## The house rule layer

Every duel is played under one of **9 house rules** that change what your
cards are worth: *Mirror Night* flips costs (0-cost cards cost 1, 3-cost cards
cost 1), *The Glass Table* adds +3 damage but halves block, *Silent Choir*
doubles Echo and dulls everything else, *Thorn Market* makes poison permanent
and forbids healing, *Borrowed Bells* grants +2 energy at 1 ♥ per card played.
The rule is announced in the HUD and again on the draft screen, so drafting
and sequencing decisions genuinely change round to round.

## How it plays

- **Deck-building core** — start with 10 cards, draft 1 of 3 after duels, claim
  1 of 3 relics after others (Brass Key +1 energy, Cracked Mirror discounts the
  first card each turn, Echo Shell doubles Echo chains…).
- **Same-school chains** — the second Ember card in a turn deals bonus damage,
  Tide draws, Thorn blocks, Gilt scores, Echo refunds energy, Void weakens.
  Chain level multiplies score, so sequencing is a real decision.
- **Enemy intent + forecast** — the Warden's next move is telegraphed, and a
  forecast strip prices ending your turn right now: damage through your block,
  poison ticks first. No hidden arithmetic.
- **Dense HUD** — life, block, energy, chain, score, relics, the house rule,
  draw/discard piles, per-school deck counts and codex completion, plus a live
  table ledger of everything that just happened.
- **School Codex (C)** — all 48 cards classified by school, seen vs
  undiscovered, with per-card play counts and two completion layers
  (schools filled, total seen).
- **Settlement ledger** — win or lose, the house itemises damage, block,
  chains, codex and relic bonuses into a final score. Both endings have their
  own screen.
- **Easter egg** — ring the title bell nine times. The house notices.

## Controls

Mouse, or keys **1–7** to play cards, **E** to end turn, **C** for the codex,
**M** to mute. Static files, no network: open `game/index.html` in desktop
Chrome. Card-flip animation is GSAP (vendored, MIT); all art is emoji and CSS,
all sound is an original WebAudio synth.

## Hand-in

`node main.ts` (with `MAKEFUN_OUTPUT_DIR` outside the grader) copies `game/`
and `screenshots/` to the output and writes `dossier.json` via the kit's
`vendor/makefun-game.ts`.
