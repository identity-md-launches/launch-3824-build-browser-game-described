# Goose Tax: design and validation

Stage 3 of 3: finish. Loud, silly and complete: every event has a motion, a sound, a light and a caption, under a
continuous sound bed. This describes what is in `src/game` now.

## Overview

A 45-second arcade joke for anyone who opens a link: you are a goose in a bowler hat, and lunch is
taxable. The look is a sunny toy park made of simple painted shapes. The goose is the whitest thing on
screen, the keeper the bluest, and sandwiches are large enough to read as the thing you want. The pile
on the goose's back is the score, so the joke and the readout are the same object.

One mechanic: honk near a picnic, lunch flies, pick it up, do not get netted. Any action button honks.

The depth is that one mechanic pushed further every nine seconds. A round has five tax brackets
(`BRACKETS` in `src/game/tuning.ts`): TAX SEASON!, TAX HIKE!, PICNIC RUSH!, MEGA HONK! and TOTAL GOOSE
TAX!. Each makes the goose bigger (1.25 to 2.85) and faster, the honk wider (4.9 to 11) and louder,
each picnicker's dropped lunch bigger (2 to 5 sandwiches, drawn up to 1.8 times the size), the baskets
quicker to refill (6.5 s to 2.4 s) and the keeper's net bigger (1 to 1.5). At PICNIC RUSH four more
blankets fall out of the sky. The sky warms toward a tax-season sunset. The pile on the goose's back
grows into a leaning tower.

The game's name is in the world twice: chalked across the middle of the lawn (`GOOSE TAX`, 13 units
wide, in view from the start position) and on the red sign by the start (`park.ts`).

Ranks (`RANKS` in `tuning.ts`), worst to best, by sandwiches: Gosling 0, Crumb Inspector 6, Junior
Honker 14, Bread Bailiff 25, Sandwich Auditor 40, Chief of Beak Staff 58, Tax Authority 80. The end
screen's heading is the rank; the reason gives the count and the gap to the next rank.

The platform kit (`src/platform`, read-only) draws every menu and readout. The game gives it colours,
words and the picture behind them, and writes only on `kit.hud.canvas`.

## Colors

Interface colours are `THEME` and `DANGER_TEXT` in `src/game/tuning.ts`.

| Token | Value | Job |
| --- | --- | --- |
| `THEME.accent` | `#ffc04a` | Kit's primary button, tagline and meter; hints, rank-ups, the arrow to lunch |
| `THEME.ink` | `#fff6dc` | All other text |
| `THEME.surface` | `#12301f` | Kit's screen wash and buttons; the outline of everything written over the park |
| `DANGER_TEXT` | `#ff6a5c` | Keeper's arrow, hits, "BAGGED!", the last bracket's banner, the red rim on a hit |

Light colours are `LIGHT` in `src/game/effects.ts`: honk `#fff1a8`, grab `#ffc04a`, hit `#ff3b30`,
hike `#ffe9c2`. One point light blooms at the place of each action or hit and fades in about 0.15 s.
The sky runs from `COLOR.sky` `#9fdcf5` toward `SUNSET` `#ffb36b` (`park.ts`), 80% of the way by
the last bracket. The sign is cream `#f6eccb` on `COLOR.tie` red with ink `#1d1a22`; the lawn chalk is
`rgba(255, 250, 235, 0.92)` outlined in the surface green at 45%.

World colours are `COLOR` in the same file. The lawn (`grass`, `grassDark`) is kept dark so the kit's
small cream labels can be read on it; check contrast again before lightening it.

## Typography

The kit's face is the system sans stack in `src/platform/shell.css`. The overlay uses
`ui-sans-serif, system-ui, -apple-system, sans-serif` at weight 900 in three sizes (`SIZES` in
`src/game/overlay.ts`): small 16, medium 24, large 44, and one banner size for the bracket
captions: 72 (`BANNER`), or 48 on a phone on its side (`BANNER_SHORT`). With the main hint at 0.8 of
large (35) that is six sizes in use, inside the bar of six; upright phones use 0.82 of each.
The in-world name is the same face at 900 weight, painted on canvas textures (`words` in `park.ts`). Copy is sentence case for sentences and capitals for shouts. A line wider than the free
area is scaled down to fit, never cut.

## Sound

All in `src/game/audio.ts`, built from oscillators and noise and routed through one compressor into
`kit.audio.out`.

- Bed, always on (title, play and end): three layers of looped brown noise (a 420 Hz low-passed park air,
  a 330 Hz band of far-off picnic chatter, a 900 Hz rustle), each swelling on its own slow LFO (0.11, 0.73
  and 1.3 Hz), at 0.9 gain on menus and 0.55 under the march. Birds chirp every 1.2 to 4.2 s on top.
- Music, during play: a tuba-and-clarinet march, 232 bpm, speeding to 316 bpm in the last 12 seconds.
- Effects: honk (a formant-filtered saw that drops and echoes as the goose grows), grab (climbs with
  the streak), scream, wasted honk, whistle (keeper spots you), trombone wind-up, swipe, hit, bagged, win,
  bracket stab, picnic landing, rank-up, streak, splash, last-call siren, countdown tick, basket refill,
  and a foot slap every step (lower for a bigger goose; a paddle in the pond).

## Event table

Every event the player causes or meets, with its motion, sound, light and caption (`round.ts`):

| Event | Motion | Sound | Caption |
| --- | --- | --- | --- |
| Waddle | Leg stride, body sway, dust puffs | Foot slap per step | Hint "LUNCH / Waddle over here" until the first grab |
| Honk | Neck stretch, wings flap, rings to range, camera shake | Honk (deeper and echoing by bracket) | HONK! to HOOOOOOONK!!! (never the same words as a banner) |
| Honk hits picnics | Picnickers jump and flail, lunch flies, crumbs | Scream | A picnicker cry; N PICNICS AT ONCE! for 3+ |
| Honk hits nobody | Rings | Wasted-honk thud | NOBODY HEARD, HONK? HELLO?, WASTED HONK, TAX-FREE ZONE |
| Grab | Squash, crumbs, pile grows on the back | Rising pickup | +N |
| Streak of 5, 10, 15... | Confetti | Arpeggio and shimmer | STREAK xN! |
| Rank up | Confetti | Fanfare | The rank, in capitals |
| Into or out of the pond | Goose sinks, 4 splash bursts, small shake | Splash | SPLOSH! / DRIP DRIP |
| Basket refills nearby | Crumb burst, lunch back in hands | Refill ping | MORE LUNCH! (only while that picnic is on screen) |
| Keeper spots you | Keeper turns and runs | Whistle | OI! GOOSE! |
| Keeper winds up | Net raised back | Trombone slide | SWING! (red light) |
| Net misses / hits | Dust / feathers, knockback, red rim, shake | Swipe / hit | MISSED / OW! MY FEATHERS!, LAST FEATHER! |
| Tax bracket | Goose grows with a boing, sky warms, picnics drop in, keeper speeds up | Brass stab and cymbal | Banner and detail line; INCOMING!; the bracket meter's label ("Tax bracket N of 5", then "Top tax bracket") |
| Last 5 seconds | Light | Siren, then ticks | LAST CALL!, then 4, 3, 2, 1 |
| Time up / netted | Confetti / net drops over the goose | Win fanfare / bagged slide | TAX SEASON OVER! / BAGGED! and the rank |

## Layout

- The overlay is placed every frame from `kit.hud.layout().free`, with a margin of 10. Text is clamped
  inside it and arrows run round its edge, 34 in. Nothing is placed from copied kit sizes.
- The hint sits on the grass just below its subject, so it never covers what it points at.
- Captions never print on top of each other (`Overlay.draw`). Each frame they claim room in order: the
  banner, the arrows, the hint, then shouts, danger first, then large, medium and small, newest first
  within each. A shout whose box would cross a box already claimed is dropped for good, so it cannot
  flicker back. While a banner is up no other large caption is drawn. A shout has a kind (honk, streak,
  grab, rank, count, keeper, hurt, splash, combo), and a new one replaces the live one of its kind.
- The banner is centred in `free`, a quarter of the way down it (never closer to the top than 0.8 of its
  own size); on a phone on its side it is 48 high and sits at the top of `free`, clear of the goose. Its
  one-line detail sits just under the banner's box at medium size. It pops in, holds and fades in 1.9 s;
  a new banner replaces the old one.
- Arrows to off-screen lunch and to the keeper drop to 35% opacity while a banner is up, and an arrow
  that would cross the banner is left out until it goes.
- MORE LUNCH! and INCOMING! are only drawn while their picnic is on screen, never pinned to an edge.
- The red hit rim is four soft bands, 12% of the shorter side deep, along the edges of the whole view.
- As the goose grows the camera backs off by 30% of the growth, so the wider honk stays in view.
- Camera (`fitView` in `src/game/round.ts`): field of view 50 at a distance of 12.5; 11.8 when the view
  is wider than 1.9:1; 58 at a distance of 15 when narrower than 0.8:1. `input.look` orbits it.
- Menus: beside the panel on a wide view, above it on an upright phone (`pose`). The closing shot picks
  a side with no keeper, tree or hedge in the way (`clearView`), and its distance, height and aim scale
  with the goose's growth (`shot()`), so the grown goose's hat and face stay in the frame. The net that
  drops on a caught goose is scaled to its size the same way.

## Elevation & Depth

One sun with shadows that follow the goose (`sun.castShadow` is set from `kit.quality` every frame, so
choosing Low in Settings turns them off at once; 1024 shadow map at medium, 2048 at high; `park.ts`), one sky
light, distance fog. All shading is a four-step toon ramp (`src/game/shapes.ts`). Overlay text has a
thick outline and no shadow.

## Shapes

Balls, pills, cones, boxes and tubes, painted by vertex and joined into one mesh per thing. Outlines
are round-joined. Arrows are drops: round behind, pointed toward the target.

## Components

| Piece | Source | Use |
| --- | --- | --- |
| `part`, `join`, `solid` | `shapes.ts` | Paint a shape, join shapes, make a shadowed mesh |
| `PAINTED`, `FEATHERED`, `toon` | `shapes.ts` | Shared material; the goose's lifted version; one flat colour |
| `Overlay.shout` | `overlay.ts` | A short word at a place: tone plain, accent or danger; size small, medium or large; a kind (a new one replaces the live one of that kind); optionally only while its place is on screen |
| `Overlay.banner`, `Overlay.hurt` | `overlay.ts` | The bracket caption with its detail line; the red rim on a hit |
| `Effects.flash` | `effects.ts` | The light that answers every honk, grab, hit, landing and bracket |
| `BRACKETS`, `bracketAt` | `tuning.ts` | What each bracket changes and when it starts |
| HUD read-outs | `round.ts` `readouts` | Objective (next rank and how many more), meters Feathers and Tax bracket N of 5, counters Sandwiches and Time |
| `Hint`, `Pointer` | `overlay.ts` | The one beginner's hint; an arrow to something off screen |
| `Effects.burst`, `Effects.honk` | `effects.ts` | Feathers, crumbs, dust, splashes; rings to the honk's range |
| `Sound.play`, `honk`, `grab`, `step` | `audio.ts` | One cue each; pickups climb in pitch with the streak; a foot slap (or paddle in the pond) per step |
| `Picnics.refilled` | `picnics.ts` | Picnics whose basket filled again this frame, announced as MORE LUNCH! within 16 units of the goose |
| `rankFor` | `tuning.ts` | Rank for a score and the distance to the next |

Reduced motion (`kit.reducedMotion`) removes camera shake, the blink after a hit, the bounce and tilt
of shouts and banners, the goose's growth wobble, the red rim, and the drift of the menu camera, and
dims every light flash to 40%. Every state also has a word, arrow or readout.

## Do's and Don'ts

- Put every balance number, colour, bracket and rank in `tuning.ts`.
- Escalate by changing a bracket's numbers, never by adding a second mechanic.
- Keep captions to a few words; the banner is for brackets only, shouts are for everything else.
- Use accent for "go and get it" and danger for "get away"; nothing else takes those colours.
- Build new props from `part` and `solid`, so they share one material.
- Keep anything written over the park inside `layout().free` and outlined in `THEME.surface`.
- To add a prop: build it in `park.ts`, add a `Post` if it blocks the way, and add it to `trees` only if
  it is tall enough to hide the goose.

# Validation

Stage 3 and its review revision. The build, typecheck and Node bot rounds were rerun on the revised
source; the browser rows (Chromium play, draw counts, design probe) are from stage 3, as Chromium could
not start on the revision's machine. The test
scripts live in `test/scratch/`, which is not shipped.

## Commands and results

| Check | Result |
| --- | --- |
| `npm ci` | Installed |
| `npm run check` (the publisher's source reading) | Passed: `src/game is clean (13 files)` |
| `npx tsc --noEmit -p .` | Passed, no errors |
| `npm run build` | Passed: `dist/index.html`, `dist/assets/index-Cx0t5pXG.css`, `dist/assets/index-AaAY8tU2.js` (754 kB, 208 kB gzip); URLs are relative (`./assets/...`) |
| Bot rounds in Node (revision): `index.ts` bundled with esbuild and a mocked kit (`test/scratch/sim.ts`), eight bots (held patterns, circles, zig-zag, wander, two that run from the keeper), Space mashed | No bot reaches Tax Authority: averages 9 to 66 sandwiches; the two keeper-dodging bots are netted at 25 to 27 s, mostly when they run into a corner. Idle: netted at 11.1 to 11.5 s. No runtime errors at any quality, with or without reduced motion |
| Full rounds in Chromium (headless shell, software WebGL) on `dist/` | Every input reached the end screen: keyboard 1280x720, touch 390x844 and 844x390 (stick dragged and Honk button held through CDP touch events), controller 1280x720 (emulated `getGamepads`, left stick and A). Results: picnickers taxed 4, 12, 6 and 4; honks 8, 12, 10 and 26. No page errors and no requests outside the page |
| Draw cost per frame, counted by wrapping WebGL draw calls at 1280x720 | Title 144 draw calls and about 97k triangles; play 83 calls and about 73k triangles |
| Design probe `taste.mjs --out test/scratch/taste` | 14 of 16 passed. `casing` and `tracking` fail on the kit's protected title-screen CSS |

The browser bots played blind (random stick, honk on a timer), so all four were netted in bracket 2 and
ranked Gosling. The run with the keyboard showed the HUD moving from "Honk at a picnic" to "Grab the
sandwiches", the TAX SEASON! and TAX HIKE! banners, LAST FEATHER!, OI! GOOSE!, WASTED HONK and the end
screen with its five result lines. Screenshots were viewed at 1280x720, 390x844 and 844x390 on the title,
during play and on the end screen. Captions, banners and arrows stayed inside the free area. Nothing
covered the kit's objective, meters, counters, Honk button or pause button, and nothing was cut off.
The 390-wide first screen shows the game's name, the tagline, the briefing and Play over the goose.

## Frame rate

The goal is 30 frames a second at 1280x720 on a mid-range laptop. There is no GPU on this machine, so
this was not measured on one. Software WebGL ran the title at about 60 fps (17 ms median frame) and play
at 8 to 14 fps. A CPU profile of 8 s of play spent 17.3 of 17.4 s in native code waiting on the
software rasteriser; the game's own JavaScript was under 0.1 s. A frame is 83 draw calls and about 73k
triangles, which an integrated GPU draws far inside 33 ms. Low quality, read every frame, turns off
shadows, thins the far tree ring from 46 to 26 (spread all the way round) and makes each burst 40% of
its bits (75% at Medium).

## Interface review (Better Interface)

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: keyboard, touch and controller paths in the browser; reduced motion in source and in 4 bot rounds (no shake, rim, blink, wobble, pop or tilt; flashes at 40%). Kit owns focus and buttons. Not run: screen reader, physical devices, native 200% zoom |
| Layout | Checked: 1280x720, 390x844, 844x390 in play; the probe at 320, 390 and 1440. All overlay text is clamped to `layout().free` with a 10 px margin; banner arrows dim |
| Writing | Checked: captions are one to four words, the device hint names the input ("Tap the Honk button", "Click or press Space", "Right trigger or A"), one voice throughout |
| Typography | Checked: one face at weight 900, five sizes in use (16, 24, 35, 44, 72), long lines scale to fit, never cut |
| Colors | Checked: accent for go, danger for get away, ink for the rest, each outlined in the surface green so it reads on grass, path, pond and sky. Contrast of overlay text over the 3D scene was not measured (the probe skips canvas) |
| UI | Checked: every event has motion, sound, light and caption (the event table above) |

Found and fixed in this stage:

- Medium, UI, `src/game/round.ts` `honk`: a honk that reached nobody made only a quiet thud. It now
  gets a caption (NOBODY HEARD and three more, in turn).
- Medium, UI, `round.ts` `update`: the keeper's wind-up, the pond and basket refills had no caption, and
  the pond had no sound. They now have SWING! with a red light and a trombone slide, SPLOSH!/DRIP DRIP
  with a splash, and MORE LUNCH! with a ping and crumbs.
- Medium, sound, `src/game/audio.ts`: silence under the title and end screens apart from birds, and no
  sound for walking. Added the three-layer park bed and a foot slap per step.
- Medium, layout, `src/game/overlay.ts` `draw`: the keeper's arrow was drawn under the TAX SEASON!
  banner at 844x390. Arrows now drop to 35% while a banner is up (rechecked on the 844x390 screenshot).
- Low, docs/performance, `src/game/park.ts`: the stage 2 notes said shadows were off at Low quality, but
  `castShadow` was always on. It is now off at Low.
- Low, feel, `round.ts`: the last five seconds had one caption. Added a siren on LAST CALL! and the
  numbers 4 to 1 above the goose; a grab streak of 5, 10, 15... is called out.

Found and fixed in the revision after review (reproduced first in `test/scratch/sim.ts`, a mocked kit
that records every `fillText` box and keeps meter labels the way the kit does):

- High, UI, `src/game/round.ts` `readouts`: the bracket meter said "Tax bracket 1 of 5" all round,
  because the kit writes a meter's label only when it makes the meter. `hike()` and `start()` now drop
  the meter so it is made again with the right label. Simulated: the label reads 1, 2, 3, 4 of 5, then
  "Top tax bracket", at 0, 9, 18, 27 and 36 s.
- High, layout, `src/game/overlay.ts` `draw`: captions printed over each other. Placement by priority
  as described under Layout. Simulated full rounds with a bot mashing honk: frames with crossing text
  went from 870, 969 and 1213 to 0 at 1280x720, 390x844 and 844x390; no text left `free`.
- Medium, play, `src/game/keeper.ts`, `tuning.ts`: the keeper could not catch a goose that kept moving,
  so any held pattern ranked Tax Authority. His pace is now 70% to 92% of the goose's top speed in the
  current bracket, he keeps coming at 75% while he winds up, and he aims at where the goose will be in
  up to 1.2 s. Six patterned bots, 6 rounds each: none reach Tax Authority (averages 9 to 66 sandwiches,
  the best a slow circle round the whole lawn).
- Medium, fidelity, `round.ts` `pose`, `finish`: the closing shot and the BAGGED net now scale with the
  goose. Projected after a full round: the whole goose, hat included, is inside the view at all three sizes.
- Medium, `park.ts`: Low quality chosen in Settings now takes effect at once (shadows, far trees, bits).
- Medium, `park.ts`: removed the two lawn trees at (-5.4, -1.6) and (7.4, 11.6) that could hide the goose.

## Limitations

- The probe's `casing` and `tracking` failures are the kit's capitalised, letter-spaced title screen in
  `src/platform/shell.css`, which is protected. They stand.
- `index.html` is outside `src/game`. The publisher builds with its own copy, so the share tags are only
  in this repository's `dist/`.
- 30 fps on real hardware is argued from draw counts above, not measured.
- A Honk tap shorter than one frame is lost, because the kit samples touch buttons once per frame
  (`src/platform/kit/input.ts`, protected). At real frame rates a tap spans several frames. In the
  software browser a tap was held for 300 ms to register.
- This revision's rendered checks were not repeated: headless Chromium could not start on this machine
  (libnss3, libglib, libX11 and others missing, and no package source to fetch them). The overlay was
  checked with the mocked-canvas simulation above, not by eye.
- Sound was generated without errors in the browser and in Node, but nobody listened to it. Firefox,
  Safari, real phones and real controllers were not tested; the controller was emulated.
- The browser's fonts here are not the system UI fonts a player will see, so text widths on screen
  differ slightly; the overlay measures each line and scales it to fit.
