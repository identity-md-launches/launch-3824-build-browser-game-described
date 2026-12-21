// Goose Tax: you are a goose, and lunch is taxable.
//
// Waddle up to a picnic and honk. Lunch goes up in the air; pile it on your
// back before the park keeper gets a net over you. A round is 45 seconds.
//
//   round.ts       the rules of a round, the camera, and what happens when
//   tuning.ts      every number, the colours and the ranks
//   goose.ts  keeper.ts  picnics.ts  sandwiches.ts  park.ts   what is in the park
//   effects.ts  overlay.ts  audio.ts   rings and feathers, words, sound
//   shapes.ts      how the simple shapes are painted and joined
import type { GameDefinition } from '../platform/kit/types';
import { createRound } from './round';
import { THEME } from './tuning';

export const gameDefinition: GameDefinition = {
  title: 'Goose Tax',
  tagline: 'You are a goose. Lunch is taxable.',
  briefing: 'Honk at picnickers and grab the sandwiches they drop. The park keeper has a net and 45 seconds to stop you.',
  theme: THEME,
  actions: { primary: 'Honk' },
  setup: createRound,
};
