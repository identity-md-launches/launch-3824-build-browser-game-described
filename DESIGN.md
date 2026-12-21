# Goose Tax: design and validation

Stage 2 of 3: depth. The joke escalates through the round. This describes what is in `src/game` now.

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
`src/game/overlay.ts`): small 16, medium 24, large 44, and one banner size, 72, for the bracket
captions (`BANNER`). Four sizes in all. The main hint is 0.8 of large, and phones use 0.82 of each.
The in-world name is the same face at 900 weight, painted on canvas textures (`words` in `park.ts`). Copy is sentence case for sentences and capitals for shouts. A line wider than the free
area is scaled down to fit, never cut.

## Layout

- The overlay is placed every frame from `kit.hud.layout().free`, with a margin of 10. Text is clamped
  inside it and arrows run round its edge, 34 in. Nothing is placed from copied kit sizes.
- The hint sits on the grass just below its subject, so it never covers what it points at.
- The banner is centred in `free`, a quarter of the way down it (never closer to the top than 0.8 of its
  own size), with its one-line detail under it at medium size. It pops in, holds and fades in 1.9 s; a
  new banner replaces the old one.
- The red hit rim is four soft bands, 12% of the shorter side deep, along the edges of the whole view.
- As the goose grows the camera backs off by 30% of the growth, so the wider honk stays in view.
- Camera (`fitView` in `src/game/round.ts`): field of view 50 at a distance of 12.5; 11.8 when the view
  is wider than 1.9:1; 58 at a distance of 15 when narrower than 0.8:1. `input.look` orbits it.
- Menus: beside the panel on a wide view, above it on an upright phone (`pose`). The closing shot picks
  a side with no keeper, tree or hedge in the way (`clearView`).

## Elevation & Depth

One sun with shadows that follow the goose (off at Low quality, which is the kit's setting), one sky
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
| `Overlay.shout` | `overlay.ts` | A short word at a place: tone plain, accent or danger; size small, medium or large |
| `Overlay.banner`, `Overlay.hurt` | `overlay.ts` | The bracket caption with its detail line; the red rim on a hit |
| `Effects.flash` | `effects.ts` | The light that answers every honk, grab, hit, landing and bracket |
| `BRACKETS`, `bracketAt` | `tuning.ts` | What each bracket changes and when it starts |
| HUD read-outs | `round.ts` `readouts` | Objective (next rank and how many more), meters Feathers and Tax bracket N of 5, counters Sandwiches and Time |
| `Hint`, `Pointer` | `overlay.ts` | The one beginner's hint; an arrow to something off screen |
| `Effects.burst`, `Effects.honk` | `effects.ts` | Feathers, crumbs, dust, splashes; rings to the honk's range |
| `Sound.play`, `honk`, `grab` | `audio.ts` | One cue each; pickups climb in pitch with the streak |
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

Stage 2. Everything below was run on the final source of this stage, after the last change.

## Commands and results

| Check | Result |
| --- | --- |
| `npm ci` | Installed. npm skipped esbuild's install script; Vite and the build still ran |
| `npm run check` (publisher's source reading) | Passed: `src/game is clean (13 files)` |
| `npx tsc --noEmit -p .` | Passed, no errors |
| `npm run build` | Passed: `dist/index.html`, `dist/assets/index-*.css` and `index-*.js` (750 kB, 207 kB gzip), relative URLs |
| Bot rounds: `round.ts` bundled for Node with a stand-in kit, 48 rounds at four skill levels (`test/scratch/sim.ts`, not shipped) | Passed; below |
| Browser run on the export, Chromium headless shell 161, software WebGL | Passed with limits: 1280x720 keyboard, 390x844 and 844x390 touch (emulated) |
| Design probe `taste.mjs` on the export | 15 of 17; `casing` and `tracking` fail in the kit's protected CSS |

Bot rounds, sandwiches per round (sorted) and the bracket each round reached:

| Bot | Sandwiches | Brackets reached | Survived 45 s |
| --- | --- | --- | --- |
| Mostly random (0.3) | 3 to 30, median 9 | 2 to 4 | 0 of 12 |
| Casual (0.6) | 3 to 18, median 8 | 2 to 3 | 0 of 12 |
| Good (0.85) | 8 to 100, median 63 | 3 to 5 | 8 of 12 |
| Greedy, always chases (1.0) | 2 to 48, median 22 | 2 to 5 | 4 of 12 |

Every rank from Gosling to Tax Authority came up, and a higher count always gave a higher rank
(`rankFor` is ordered by count). Before the stage's balance pass the goose kept its starting speed, and
good bots rarely saw bracket 5; the goose now gets faster as it grows and the keeper's wind-up is 0.58 s.
The HUD objective was seen to move through "Honk at a picnic", "Grab the sandwiches" and "N more: rank".

The browser run clicked Play (mouse on desktop, tap on the phones), held W A S D, pressed F and Space
and tapped the kit's Honk button. On desktop the objective went from "Honk at a picnic" to "Grab the
sandwiches", so the honk registered. The HUD showed the objective, both meters, both counters and
(touch) the Honk and pause buttons. There were no page errors and no failed requests. The console
warnings were three's `PCFSoftShadowMap has been removed` (the kit's renderer) and the software
driver's ReadPixels stall. Screenshots were viewed at the title, at the start and during play: the TAX
SEASON! banner and its detail line, the chalked GOOSE TAX on the lawn and the GOOSE TAX sign are in
view, and nothing overlaps the kit's pieces.

## Interface review (Better Interface)

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: keyboard and touch paths in the browser; reduced-motion branches in source (shake, rim, wobble, banner pop, dimmed flashes). Not run: screen reader, physical device, native 200% zoom, controller in this stage |
| Layout | Checked: 1280x720, 390x844, 844x390 in play; the probe at 320, 390 and 1440. Banner and shouts placed from `layout().free` |
| Writing | Checked: captions are two or three words; the objective names the next rank and the count; meter label names the bracket |
| Typography | Checked: overlay has four sizes (16, 24, 44, 72), one face and weight; long lines scale to fit |
| Colors | Checked: banner tones keep the stage 1 roles (accent for go, danger for get away). New sky colours not measured against the kit's labels at bracket 5 |
| UI | Checked: every honk, grab, hit, landing and bracket has motion (rings, squash, burst, wobble) and light (`Effects.flash`) |

Found and fixed in this stage:

- Medium, writing, `src/game/round.ts` `readouts`: the second meter read "Bracket 1: next hike", which
  made you guess what fills it. It now reads "Tax bracket 1 of 5" (rechecked in the browser HUD text).
- Medium, accessibility, `src/game/round.ts` `flash`: light flashes ignored the reduced-motion setting.
  They now drop to 40% with it on, and the red rim is not drawn.
- Medium, layout/feel, `src/game/round.ts` `steer`: the bigger goose kept its starting speed, so most bot
  rounds ended before the later brackets. It now moves faster as it grows.
- Medium, share, `index.html`: no description, favicon, og:title or og:image. Added inline (data-URL SVG,
  no image files); the probe's `share` check now passes.

## Limitations

- The probe's `casing` and `tracking` failures are the kit's capitalised, letter-spaced title screen in
  `src/platform/shell.css`, which is protected. They stand.
- `index.html` is outside `src/game`. The publisher builds with its own copy, so the share tags added
  here are only in this repository's `dist/`. The kit sets the page title to "Goose Tax" at start.
- Software WebGL here gave about one frame a second. 50 s of wall time was about 2 s of play, so the
  browser run covers the start of a round only. Later brackets, the end screen and Play again were
  checked in the Node bot rounds, not on screen. Brackets 2 to 5 (banners, picnic drop, goose growth,
  sunset) have no screenshot.
- To run Chromium, its missing system libraries and fonts were unpacked into `/tmp`, outside the
  repository. Nothing about this is in the build.
- Sound was generated without errors, but nobody listened to it. Firefox, Safari and real phones were
  not tested.
