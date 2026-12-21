// Every number the round is balanced on, the palette, and the ranks.

export const ROUND_SECONDS = 45;
export const FEATHERS = 3;

/** Half the width of the lawn. The hedge stands on this line. */
export const HALF = 18;
export const START = { x: 0, z: 7.6 };

export const GOOSE = { speed: 7.2, grip: 11, radius: 0.55, reach: 1.25 };
/** How often it can honk. How far a honk carries is the bracket's `range`. */
export const HONK = { cooldown: 0.42 };

export const KEEPER = {
  radius: 0.5,
  wait: 1.1,
  /** His running pace as a share of the goose's top speed, at the start and at the end of the round. */
  slow: 0.7,
  fast: 0.92,
  /** He keeps coming while he winds up, at this share of his pace. */
  windupPace: 0.75,
  /** The furthest ahead, in seconds, he reckons where the goose will be. */
  lead: 1.2,
  grip: 2.8,
  wade: 0.5,
  swingAt: 2.1,
  hitWithin: 2.2,
  windup: 0.58,
  swing: 0.2,
  recover: 1.6,
};

/** The most sandwiches a hit knocks off. A small pile loses a third. */
export const SPILL = 3;
export const SANDWICH_LIFE = 7;

/**
 * The joke grows every nine seconds: a tax bracket. Each one makes the goose
 * bigger, the honk wider, the lunches larger, the baskets quicker to refill and
 * the keeper's net bigger. `picnics` is how many blankets are out.
 */
export interface Bracket {
  /** Seconds into the round it starts. */
  at: number;
  /** Shouted across the screen when it starts: a few words. */
  caption: string;
  /** What it changed, under the caption. */
  detail: string;
  goose: number;
  range: number;
  /** Sandwiches each picnicker drops. */
  each: number;
  restock: number;
  net: number;
  picnics: number;
  /** How far the sky has gone toward a tax-season sunset, 0 to 1. */
  glow: number;
}

export const BRACKETS: Bracket[] = [
  { at: 0, caption: 'TAX SEASON!', detail: 'Honk. Grab. Repeat.', goose: 1.25, range: 4.9, each: 2, restock: 6.5, net: 1, picnics: 7, glow: 0 },
  { at: 9, caption: 'TAX HIKE!', detail: 'Bigger goose. Bigger lunches.', goose: 1.6, range: 6.2, each: 3, restock: 5, net: 1.12, picnics: 7, glow: 0.25 },
  { at: 18, caption: 'PICNIC RUSH!', detail: 'More taxpayers incoming', goose: 1.95, range: 7.4, each: 3, restock: 4, net: 1.24, picnics: 11, glow: 0.5 },
  { at: 27, caption: 'MEGA HONK!', detail: 'Hear it from space', goose: 2.35, range: 9, each: 4, restock: 3.2, net: 1.36, picnics: 11, glow: 0.75 },
  { at: 36, caption: 'TOTAL GOOSE TAX!', detail: 'Everything is taxable', goose: 2.85, range: 11, each: 5, restock: 2.4, net: 1.5, picnics: 11, glow: 1 },
];

/** Which bracket a moment of the round is in. */
export function bracketAt(seconds: number): number {
  let at = 0;
  BRACKETS.forEach((b, i) => { if (seconds >= b.at) at = i; });
  return at;
}

/** The game's colours. The three the kit's screens use are in THEME. */
export const COLOR = {
  grass: 0x2f6529,
  grassDark: 0x295a24,
  path: 0xc9a565,
  hedge: 0x2c6b35,
  leaf: 0x3a8a3c,
  leafLight: 0x57a548,
  trunk: 0x7a4c2b,
  water: 0x3fa7d6,
  sky: 0x9fdcf5,
  white: 0xfffaf0,
  beak: 0xff8a1f,
  black: 0x1d1a22,
  tie: 0xd92f2f,
  bread: 0xf0c27a,
  crust: 0xb8732e,
  ham: 0xff8fa0,
  lettuce: 0x6ccf3f,
  cheese: 0xffcf33,
  keeper: 0x1f4e79,
  brass: 0xffc93c,
  net: 0xf4efe0,
  danger: 0xff3b30,
};

/** The same three colours everywhere text is shown: the kit's screens and the drawing over the view. */
export const THEME = { accent: '#ffc04a', ink: '#fff6dc', surface: '#12301f' };
export const DANGER_TEXT = '#ff6a5c';

// Spaced from bot rounds (test runs, not shipped). Input with no aim (a fixed
// pattern held while mashing honk) is netted and ends between Crumb Inspector
// and Bread Bailiff; the best of it, one huge circle round the lawn, survives
// near Chief of Beak Staff. Tax Authority needs aiming at picnics and dodging.
const RANKS: Array<{ from: number; title: string }> = [
  { from: 0, title: 'Gosling' },
  { from: 6, title: 'Crumb Inspector' },
  { from: 14, title: 'Junior Honker' },
  { from: 25, title: 'Bread Bailiff' },
  { from: 40, title: 'Sandwich Auditor' },
  { from: 58, title: 'Chief of Beak Staff' },
  { from: 80, title: 'Tax Authority' },
];

export interface Rank { title: string; next: string; missing: number }

/** The rank for a pile of sandwiches, and how far off the next one is. */
export function rankFor(sandwiches: number): Rank {
  let at = 0;
  RANKS.forEach((rank, i) => { if (sandwiches >= rank.from) at = i; });
  const above = at + 1 < RANKS.length ? RANKS[at + 1] : null;
  return { title: RANKS[at].title, next: above ? above.title : '', missing: above ? above.from - sandwiches : 0 };
}
