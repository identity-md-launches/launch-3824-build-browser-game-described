# Tokies game template

A Vite + Three.js starting point for the browser games that launch on Tokies.
A game built on it runs in a sandboxed frame with no network, generates everything
it shows and plays in the browser, and works on keyboard and mouse, touch and controller.

One kit serves every kind of game. The brief of each job says which kind it is building
(an adventure, an arcade game, a joke game, a puzzle, a calm place, or whatever its
creator described) and with that how long a run is, how it ends and what it is scored on.

The game in `src/game` is **Goose Tax**. You are a goose in a bowler hat, and lunch is taxable: honk
at picnickers, grab the sandwiches they drop and dodge the park keeper's net for 45 seconds. Every
nine seconds the tax bracket goes up (TAX HIKE!, PICNIC RUSH!, MEGA HONK!, TOTAL GOOSE TAX!) and
the goose, the honk, the lunches and the net all get bigger. The end screen gives your count and a
rank from Gosling to Tax Authority. Its design and the full validation record are in
[DESIGN.md](DESIGN.md).

## Install, preview and rebuild Goose Tax

```bash
npm ci                 # install exactly what package-lock.json lists
npm run dev            # play it at the address Vite prints
npm run build          # publisher's source check, then the static export in dist/
npx vite preview       # serve the built dist/ locally
npx tsc --noEmit -p .  # typecheck
```

`dist/` is committed, with relative asset URLs (`base: './'`), so it can be served from any folder
or gateway path. Rebuild it after any change to `src/game` and commit it again.

### Checks run for the review revision (actual results)

- `npm run build`: `source check: src/game is clean (13 files)`, then `dist/assets/index-AaAY8tU2.js`
  (754 kB, 208 kB gzip) with relative URLs. `npx tsc --noEmit -p .`: no errors.
- Simulated rounds in Node (the game bundled with esbuild, a mocked kit; `test/scratch/`, not shipped):
  bracket meter label follows the bracket; 0 frames with crossing captions at 1280x720, 390x844 and
  844x390, none outside the free area; no patterned input (held directions, circles, zig-zags while
  mashing honk) reaches Tax Authority; an idle goose is netted at 11.1 to 11.5 s at every frame step
  from 1/144 to 1/20 s; Low, Medium and High quality and reduced motion run without errors.
- Not done this time: headless Chromium could not start here (missing system libraries), so the design
  probe and in-browser play were not rerun. The results below are from the previous round.

### Checks run for stage 3 (actual results)

- `npm run check`: `src/game is clean (13 files)`. `npx tsc --noEmit -p .`: no errors.
- `npm run build`: passed; `dist/assets/index-*.js` is 752 kB (208 kB gzip), with relative URLs.
- Full rounds in headless Chromium (software WebGL) on `dist/`, start to end screen, on each input:
  keyboard at 1280x720, touch at 390x844 and 844x390, an emulated controller at 1280x720. No page
  errors, no requests outside the page.
- 20 headless bot rounds of the game code in Node (4 with reduced motion): every new event ran without
  errors, and a bot that runs from the keeper survived all 20, median 87 sandwiches.
- Per frame, play draws 83 calls and about 73k triangles. 30 fps on a real laptop GPU was not measured:
  this machine has no GPU.
- Design probe (`taste.mjs`): 14 of 16 checks passed. `casing` and `tracking` fail on the kit's
  protected title-screen CSS.
- Not done: screen reader, real phones, real controllers, Firefox or Safari, and nobody listened to the
  sound. Details and the interface review are in [DESIGN.md](DESIGN.md).

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` first reads `src/game` the way the publisher will (`scan/check.mjs`) and
stops, naming the file, the line and the reason, if the publisher would refuse the source.
`npm run check` runs that reading alone. It takes a few seconds and uses no network.

## How it is split

- `src/platform/kit` is the platform kit. It owns the renderer, the frame loop, all
  input, the title, pause, settings, controls and end screens, the audio output and
  saved settings. It is read-only.
- `src/game` is the game: the world, the play, the look and the sound, plus
  `items.json`, the list of its items (empty for a new game). It is the only folder
  a build may change.
- `src/platform/kit/types.ts` is the contract between the two.
- `scan` is the publisher's reading of the source, for the build to run first. It is
  read-only, and the publisher runs its own copy whatever is here.
- `examples/items/src/game` is not part of any build. It holds the three files of the
  sample game that differ once it has items (`index.ts`, `robot.ts`, `items.json`),
  with every place items touch marked `ITEMS`, for a later items job to read. To run
  it, copy the three over `src/game`.

## Rules for anyone building on this

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md) first. In short:

- Change only `src/game/**`. Everything else is replaced with the original before
  the game is built and published, so edits elsewhere are thrown away.
- No asset files. Geometry, textures and sound are generated in code.
- No wallet access, no network requests, no links out, no storage, no new
  dependencies, no engine plumbing of its own. Games that try are rejected.
- The job's brief sets the shape of a run: how long it lasts, how it ends, and what
  happens to a player who does nothing. Where a brief says nothing, the shape is the
  sample's: 3D, a goal that can be won and lost, 3 to 8 minutes, and a player who does
  nothing loses within two minutes.
- A new game has no items: `src/game/items.json` is an empty list and nothing in
  the game is sold, locked or held back. Items (skins, perks, one paid continue)
  come only from a later items job, which is given the list. The host page sells
  them; the game only asks `kit.owns(id)` and handles `resume()`. The game is always
  fully playable with no item owned, and items never pay anything back.
- The source is read by machine before a game is shown: no page globals, no member
  looked up by a computed name, no `any`, no shader uniform set through
  `pass.uniforms` or `material.uniforms`, plain ASCII outside comments.
  TEMPLATE_RULES.md has the list, and `npm run build` runs the same reading.
- The game is scored for quality on the lines its brief names (for an adventure:
  world, play, feel, sound, presentation, fit) and must reach the bar on every one.
