# House of the Ninth Bell — 432 Cards · 6 Schools · 12 Relics · 9 House Rules · 8 Wardens

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/yl2531792661-debug/ninth-bell-card-house/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/yl2531792661-debug/ninth-bell-card-house/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A complete, original deck-building card game. You climb a bell tower against
**8 Wardens**, drafting from **432 cards** — 48 bases in **6 schools** (Ember,
Tide, Thorn, Gilt, Echo, Void), each in nine affixed forms (Keen, Sturdy,
Venomous, Gilded, Mending, Resonant, Heavy, Light, and plain) — claiming
**12 rule-bending relics**, and reading each round's **house rule** before you
commit a single card. Every turn the Warden **marks the priciest card in your
hand**: play it to save it (+20), or end the turn holding it and it shatters
(−30, shards cut 3 ♥, gone for the duel). The intent is a rescue decision,
not just information.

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
- **The mark** — each turn the Warden hunts one card in your hand (red frame,
  MARKED badge). Playing it saves it for +20; ending the turn holding it
  shatters it for −30 and removes it for the rest of the duel, with a particle
  burst. Every hand asks: spend energy on the rescue, or take the loss?
- **Affixed forms** — drafts offer real forms of the 48 bases, so a Keen or
  Light variant changes cost and effects; the codex counts bases and forms
  separately (48 bases, 432 forms, 72 per school).
- **Enemy intent + forecast** — the Warden's next move is telegraphed, and a
  forecast strip prices ending your turn right now: damage through your block,
  poison ticks first, and the marked card's shatter. No hidden arithmetic.
- **Dense HUD** — life, block, energy, chain, score, relics, the house rule,
  draw/discard piles, per-school deck counts and codex completion, plus a live
  table ledger of everything that just happened.
- **School Codex (C)** — all 48 bases classified by school with per-base form
  counts (x/9) and play counts; completion tracked at base and form level.
- **Settlement ledger** — win or lose, the house itemises damage, block,
  chains, codex and relic bonuses into a final score. Both endings have their
  own screen.
- **Easter egg** — ring the title bell nine times. The house notices.

## Balance simulation

A bot player (save the marked card first, then best value; draft by value +
school synergy) played the real game logic headlessly. First 1,000 runs:
51.4% clears, Thorn-dominant decks at 71.5% vs Ember/Gilt near 39%, and the
mark almost never shattered. After tuning (late Wardens strengthened, Thorn
chain 5→3 block, Ember chain 3→4 damage, Gilt chain also blocks, weak cards
buffed, the mark now hunts the priciest card and shards cut 3 ♥, and a
12-cards-per-turn cap closes draw/energy loops the simulation found), the
final 2,000 runs: **49.8% clears**, dominant-school win rates 37.0% (Ember)
to 70.0% (Thorn, small sample), deaths concentrated at the final Warden
(42.3% of runs), marked cards saved 25.6 vs shattered 0.15 per run, no
one-turn boss kills, max single-card damage 47.

## Controls

Mouse, or keys **1–7** to play cards, **E** to end turn, **C** for the codex,
**M** to mute. Static files, no network: open `game/index.html` in desktop
Chrome. Presentation is vendored and offline: PixiJS paints the bell-tower
night scene in code, tsParticles runs ambient dust and shatter bursts, Lucide
provides the professional line icons (schools told apart by colour and icon),
GSAP animates the cards. Sound effects are an original WebAudio synth.
Background music is real recorded music, scene-scored (title / battle /
boss / victory / defeat crossfades): "Mystic Force", "Mystery Bazaar"
and "Black Vortex" by Kevin MacLeod (incompetech.com), licensed under
Creative Commons: By Attribution 4.0 License
(http://creativecommons.org/licenses/by/4.0/). Tracks are excerpted to
92-second seamless loops, loudness-matched and compressed for the web;
victory and defeat reuse the title and battle themes with brighter /
sunk treatments. A sparse synth bell tolls over the music as ambience.
Art pass: 23 original AI-painted illustrations in one deep-indigo-and-
gold palette — eight full character-in-scene Warden paintings (each
Warden standing inside their own bell-tower chamber: foreground props,
midground figure, background architecture, moonlight and candle-glow
interacting on the character), eight Warden portraits, six school
card illustrations, and a bell-tower night backdrop — composited with
Rough.js hand-inked arena framing, tsParticles bursts and a PixiJS
layer of fog, embers and vignette for depth. The battle arena is the
painting itself, with intent, forecast and the marked-card warning
overlaid on its calmer lower edge. Combat is animated in code: every
Warden attacks with a signature move (Vesper's feathers, the Gilt
Fox's coin audit, Mother Undertow's bubbles, the Thorn Hart's briars,
Canon Echo's moonlit claw slashes, the Ember Wolf's pyre, the Void
Confessor's eclipse shards) with scene shake, slash streaks and a
matching synth voice; each school hits in its own element. The final
Warden's heaviest strike, The Ninth Toll, is a two-beat ultimate —
telegraphed in red on the intent and forecast strips during your
turn, then released with a full-screen bell toll, flash and
shockwave rings. Subject lit a step brighter than
the background; one palette across HUD, cards and scenes. No
third-party art assets are used.

## Hand-in

`node main.ts` (with `MAKEFUN_OUTPUT_DIR` outside the grader) copies `game/`
and `screenshots/` to the output and writes `dossier.json` via the kit's
`vendor/makefun-game.ts`.
