// Every number the round is balanced on, the palette, and the ranks.

export const ROUND_SECONDS = 45;
export const FEATHERS = 3;

/** Half the width of the lawn. The hedge stands on this line. */
export const HALF = 18;
export const START = { x: 0, z: 7.6 };

export const GOOSE = { speed: 7.2, grip: 11, radius: 0.55, reach: 1.25 };
export const HONK = { range: 4.9, cooldown: 0.42 };

export const KEEPER = {
  radius: 0.5,
  wait: 1.1,
  slow: 3.8,
  fast: 5.9,
  grip: 2.8,
  wade: 0.5,
  swingAt: 2.1,
  hitWithin: 2.2,
  windup: 0.48,
  swing: 0.2,
  recover: 1.6,
};

/** The most sandwiches a hit knocks off. A small pile loses a third. */
export const SPILL = 3;
export const RESTOCK_SECONDS = 7;
export const SANDWICH_LIFE = 7;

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

const RANKS: Array<{ from: number; title: string }> = [
  { from: 0, title: 'Gosling' },
  { from: 5, title: 'Crumb Inspector' },
  { from: 11, title: 'Junior Honker' },
  { from: 18, title: 'Bread Bailiff' },
  { from: 26, title: 'Sandwich Auditor' },
  { from: 35, title: 'Chief of Beak Staff' },
  { from: 48, title: 'Tax Authority' },
];

export interface Rank { title: string; next: string; missing: number }

/** The rank for a pile of sandwiches, and how far off the next one is. */
export function rankFor(sandwiches: number): Rank {
  let at = 0;
  RANKS.forEach((rank, i) => { if (sandwiches >= rank.from) at = i; });
  const above = at + 1 < RANKS.length ? RANKS[at + 1] : null;
  return { title: RANKS[at].title, next: above ? above.title : '', missing: above ? above.from - sandwiches : 0 };
}
