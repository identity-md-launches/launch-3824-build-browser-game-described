# Goose Tax: design and validation

Stage 1 of 3: the world and the core loop. This describes what is in `src/game` now.

## Overview

A 45-second arcade joke for anyone who opens a link: you are a goose in a bowler hat, and lunch is
taxable. The look is a sunny toy park made of simple painted shapes. The goose is the whitest thing on
screen, the keeper the bluest, and sandwiches are large enough to read as the thing you want. The pile
on the goose's back is the score, so the joke and the readout are the same object.

One mechanic: honk near a picnic, lunch flies, pick it up, do not get netted. Any action button honks.

The platform kit (`src/platform`, read-only) draws every menu and readout. The game gives it colours,
words and the picture behind them, and writes only on `kit.hud.canvas`.

## Colors

Interface colours are `THEME` and `DANGER_TEXT` in `src/game/tuning.ts`.

| Token | Value | Job |
| --- | --- | --- |
| `THEME.accent` | `#ffc04a` | Kit's primary button, tagline and meter; hints, rank-ups, the arrow to lunch |
| `THEME.ink` | `#fff6dc` | All other text |
| `THEME.surface` | `#12301f` | Kit's screen wash and buttons; the outline of everything written over the park |
| `DANGER_TEXT` | `#ff6a5c` | Keeper's arrow, hits, "BAGGED!" |

World colours are `COLOR` in the same file. The lawn (`grass`, `grassDark`) is kept dark so the kit's
small cream labels can be read on it; check contrast again before lightening it.

## Typography

The kit's face is the system sans stack in `src/platform/shell.css`. The overlay uses
`ui-sans-serif, system-ui, -apple-system, sans-serif` at weight 900 in three sizes (`SIZES` in
`src/game/overlay.ts`): small 16, medium 24, large 44. The main hint is 0.8 of large, and phones use
0.82 of each. Copy is sentence case for sentences and capitals for shouts. A line wider than the free
area is scaled down to fit, never cut.

## Layout

- The overlay is placed every frame from `kit.hud.layout().free`, with a margin of 10. Text is clamped
  inside it and arrows run round its edge, 34 in. Nothing is placed from copied kit sizes.
- The hint sits on the grass just below its subject, so it never covers what it points at.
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
| `Hint`, `Pointer` | `overlay.ts` | The one beginner's hint; an arrow to something off screen |
| `Effects.burst`, `Effects.honk` | `effects.ts` | Feathers, crumbs, dust, splashes; rings to the honk's range |
| `Sound.play`, `honk`, `grab` | `audio.ts` | One cue each; pickups climb in pitch with the streak |
| `rankFor` | `tuning.ts` | Rank for a score and the distance to the next |

Reduced motion (`kit.reducedMotion`) removes camera shake, the blink after a hit, the bounce and tilt
of shouts, and the drift of the menu camera. Every state also has a word, arrow or readout.

## Do's and Don'ts

- Put every balance number, colour and rank in `tuning.ts`.
- Use accent for "go and get it" and danger for "get away"; nothing else takes those colours.
- Build new props from `part` and `solid`, so they share one material.
- Keep anything written over the park inside `layout().free` and outlined in `THEME.surface`.
- To add a prop: build it in `park.ts`, add a `Post` if it blocks the way, and add it to `trees` only if
  it is tall enough to hide the goose.

# Validation

## Commands and results

| Check | Result |
| --- | --- |
| `npm run build` | Passed: source check clean (13 files), export written to `dist/` with relative URLs |
| `npx tsc --noEmit` | Passed, no errors |
| Round simulation, 260 rounds of `round.ts` in Node with a stand-in kit | Passed; table below |
| Browser flows on the export, Chromium 1187 | Passed at 1280x720 (keyboard), 1024x700 (controller, emulated), 390x844 and 844x390 (touch, emulated) |
| Design probe `taste@1` on the export | 13 of 16; the three failures are in protected files, below |

Each browser flow went title, Play, honk, grab, hit, lost end screen, Play again, second round, end
screen, title; the keyboard and controller flows also paused and resumed. A separate keyboard bot played
collecting rounds to a win and to a loss. There were no page errors and no failed requests. The one
console warning (`PCFSoftShadowMap has been removed`) comes from the kit's renderer setup.

| Simulated player | Rounds | Seconds, median (range) | Sandwiches, median (range) | Lasted the round |
| --- | --- | --- | --- | --- |
| Does nothing | 40 | 12.6 (12.4 to 12.6) | 0 | 0 |
| Honks, never moves | 40 | 12.5 (12.4 to 12.6) | 0 (0 to 1) | 0 |
| Slow, never dodges | 60 | 26.6 (11.8 to 45.7) | 24 (7 to 43) | 3 |
| Casual | 60 | 28.7 (10.3 to 45.7) | 25 (5 to 48) | 6 |
| Dodges well | 60 | 45.7 (17.8 to 45.7) | 46 (13 to 54) | 33 |

The bots are cruder than people, so these are a guide to balance and not a measure of it. Progress never
fell in any round. The 45.7 is the 45-second round and its 0.75-second ending.

## Interface review (Better Interface)

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: keyboard, touch and controller paths, reduced-motion branches (in source), measured contrast. Not run: screen reader, physical device, native 200% zoom |
| Layout | Checked at the four sizes above; the probe adds 320, 390 and 1440 wide |
| Writing | Checked in source: hints name the control for the device in use, plurals are whole words |
| Typography | Checked: overlay sizes, fit to width; tabular figures are the kit's |
| Colors | Checked: measured from screenshots |
| UI | Checked: end screens, overlap of shouts and hints |

Found and fixed:

- Medium, `src/game/tuning.ts` `COLOR.grass`: cream text on the light stripe was 3.37:1 and the phone
  tagline 3.08:1. Lawn darkened and accent lightened; now 4.87:1 and 4.53:1.
- Medium, `src/game/round.ts` `clearView`: the keeper or a tree could hide the goose behind the end
  screen. The shot now chooses a clear side.
- Medium, `src/game/overlay.ts` `draw`: hints covered the picnic and collided with the honk. They moved
  below their subject and wait for the shout to finish.
- Low, `src/game/park.ts`: the park sign stood in front of the title on phones. Moved.

## Limitations

- The probe's `share` failure (no description, favicon, og:title or og:image) is in `index.html`, and
  its `casing` and `tracking` failures are in `src/platform/shell.css`. Both files are protected, so
  they stand. The kit sets the page title to "Goose Tax" when it starts.
- Readouts the kit draws have no backing, so they are briefly weak (about 1.5:1, plus the kit's text
  shadow) when the pale path passes under them.
- This machine has no GPU, so the 30 frames a second target was not measured on real hardware. A frame
  in play was about 88,000 to 106,000 triangles in 109 to 159 draw calls, shadows included. Browser
  flows were stepped frame by frame.
- Sound was generated and mixed in the browser without errors, but nobody listened to it.
- Firefox and Safari were not tested.
