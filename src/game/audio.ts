// Every sound is made here from oscillators and noise: a pompous little tuba
// march over a bed of park air and picnic chatter, birds, slapping goose feet,
// and one very rude honk. All of it goes to the kit's output.
import type { Kit } from '../platform/kit/types';

export type Cue = 'scream' | 'empty' | 'whistle' | 'windup' | 'swipe' | 'hit' | 'bagged' | 'tick' | 'win' | 'restock' | 'hike' | 'land' | 'rank' | 'splash' | 'streak' | 'siren';

export interface Sound {
  /** `size` is the tax bracket, 0 to 4: a bigger goose honks lower, longer and with an echo. */
  honk(size: number): void;
  /** A sandwich picked up. The pitch climbs with the streak. */
  grab(streak: number): void;
  play(cue: Cue): void;
  /** One webbed foot down. A bigger goose slaps lower; in the pond it paddles. */
  step(size: number, wet: boolean): void;
  /** Called every frame. `hurry` is 0 to 1; `playing` runs the march. */
  update(dt: number, playing: boolean, hurry: number): void;
}

const note = (semitones: number): number => 220 * Math.pow(2, semitones / 12);
// Two eight-beat phrases in C: the bass on the beat, the chord off it, a clarinet strutting over the top.
const BASS = [-21, -14, -21, -14, -19, -14, -16, -14, -21, -14, -12, -16, -19, -14, -21, -21];
const CHORD = [[3, 7, 10], [3, 7, 10], [2, 5, 10], [2, 5, 10], [3, 7, 10], [5, 8, 12], [2, 5, 10], [3, 7, 10]];
const REST = -99;
const TUNE = [15, 14, 15, 19, REST, 15, 12, REST, 14, 12, 14, 17, REST, 14, 10, REST, 15, 14, 15, 19, 20, 19, 17, 15, 14, 17, 14, 10, 15, REST, 15, REST];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const mix = ctx.createDynamicsCompressor();
  mix.threshold.value = -14;
  mix.ratio.value = 5;
  mix.connect(out);
  const music = ctx.createGain();
  music.gain.value = 0;
  music.connect(mix);

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;

  const tone = (to: AudioNode, type: OscillatorType, from: number, end: number, at: number, length: number, peak: number, attack = 0.008): void => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, end), at + length);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain).connect(to);
    osc.start(at);
    osc.stop(at + length + 0.02);
  };
  const hiss = (from: number, end: number, q: number, at: number, length: number, peak: number): void => {
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = noise;
    source.loop = true;
    filter.type = 'bandpass';
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(end, at + length);
    gain.gain.setValueAtTime(peak, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    source.connect(filter).connect(gain).connect(mix);
    source.start(at, Math.random() * 0.5);
    source.stop(at + length + 0.02);
  };

  /** A buzz that cracks upward and sags, pushed through a throat and a nose. */
  const goose = (at: number, pitch: number, length: number, peak: number): void => {
    const reed = ctx.createGain();
    reed.gain.setValueAtTime(0.0001, at);
    reed.gain.exponentialRampToValueAtTime(peak, at + 0.018);
    reed.gain.setValueAtTime(peak, at + length * 0.55);
    reed.gain.exponentialRampToValueAtTime(0.0001, at + length);
    for (const detune of [0, 14]) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.detune.value = detune;
      osc.frequency.setValueAtTime(pitch * 0.72, at);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.32, at + 0.05);
      osc.frequency.setValueAtTime(pitch * 1.32, at + 0.07);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.86, at + length);
      osc.connect(reed);
      osc.start(at);
      osc.stop(at + length + 0.02);
    }
    const formants: Array<[number, number, number]> = [[720, 4, 1.5], [1250, 6, 1.2], [2700, 7, 0.5]];
    for (const [frequency, q, level] of formants) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = frequency;
      filter.Q.value = q;
      const gain = ctx.createGain();
      gain.gain.value = level;
      reed.connect(filter).connect(gain).connect(mix);
    }
  };

  // The bed under everything, title screen included: park air and far-off
  // picnic chatter, each breathing slowly on its own clock.
  const long = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const brown = long.getChannelData(0);
  let last = 0;
  for (let i = 0; i < brown.length; i += 1) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    brown[i] = last * 3.5;
  }
  const bed = ctx.createGain();
  bed.gain.value = 0.9;
  bed.connect(mix);
  const layer = (frequency: number, kind: BiquadFilterType, q: number, level: number, sway: number, rate: number): void => {
    const source = ctx.createBufferSource();
    source.buffer = long;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = level;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = rate;
    const depth = ctx.createGain();
    depth.gain.value = sway;
    lfo.connect(depth).connect(gain.gain);
    source.connect(filter).connect(gain).connect(bed);
    source.start(0, Math.random() * 2);
    lfo.start();
  };
  layer(420, 'lowpass', 0.7, 0.22, 0.09, 0.11);
  layer(330, 'bandpass', 1.6, 0.12, 0.06, 0.73);
  layer(900, 'bandpass', 2.2, 0.05, 0.03, 1.3);

  let beat = 0;
  let nextAt = 0;
  let birdIn = 1;
  const march = (at: number, length: number): void => {
    const step = beat % 32;
    if (step % 2 === 0) {
      tone(music, 'triangle', note(BASS[(step / 2) % 16]), note(BASS[(step / 2) % 16]) * 0.985, at, length * 1.5, 0.5, 0.015);
      tone(music, 'sawtooth', note(BASS[(step / 2) % 16]), note(BASS[(step / 2) % 16]), at, length * 0.9, 0.07, 0.02);
    } else {
      for (const n of CHORD[Math.floor(step / 4) % 8]) tone(music, 'square', note(n - 12), note(n - 12), at, length * 0.6, 0.045);
    }
    const n = TUNE[step];
    if (n !== REST) tone(music, 'square', note(n), note(n), at, length * 0.85, 0.075, 0.012);
    beat += 1;
  };

  return {
    honk(size) {
      const at = ctx.currentTime;
      const pitch = (285 + Math.random() * 60) * Math.pow(0.84, size);
      const length = 0.34 + size * 0.07;
      goose(at, pitch, length, 0.62);
      if (size >= 2) goose(at, pitch * 0.5, length, 0.35);
      if (Math.random() < 0.35) goose(at + length * 0.7, pitch * 1.12, 0.2, 0.45);
      // From the third bracket on the park echoes it back.
      for (let i = 1; i < size; i += 1) goose(at + i * 0.21, pitch * (1 - i * 0.02), length * 0.8, 0.5 * Math.pow(0.55, i));
      if (size >= 3) tone(mix, 'sine', 90, 38, at, 0.5, 0.55);
    },
    grab(streak) {
      const at = ctx.currentTime;
      const n = 10 + Math.min(14, streak) * 1;
      tone(mix, 'triangle', note(n), note(n + 7), at, 0.11, 0.34);
      tone(mix, 'square', note(n + 12), note(n + 12), at + 0.045, 0.07, 0.08);
      hiss(2400, 900, 1.4, at, 0.07, 0.16);
    },
    play(cue) {
      const at = ctx.currentTime;
      if (cue === 'scream') {
        for (let i = 0; i < 2; i += 1) {
          const f = 520 + Math.random() * 420;
          tone(mix, 'sawtooth', f, f * 1.55, at + 0.06 + i * 0.05, 0.16, 0.07);
          tone(mix, 'triangle', f * 1.55, f * 0.75, at + 0.2 + i * 0.05, 0.38, 0.15);
        }
      } else if (cue === 'empty') {
        tone(mix, 'triangle', 240, 170, at + 0.18, 0.14, 0.16);
      } else if (cue === 'whistle') {
        for (const delay of [0, 0.2]) {
          tone(mix, 'square', 2150, 2280, at + delay, 0.15, 0.055);
          tone(mix, 'square', 2225, 2330, at + delay, 0.15, 0.055);
        }
      } else if (cue === 'windup') {
        tone(mix, 'square', 330, 660, at, 0.3, 0.1);
      } else if (cue === 'swipe') {
        hiss(500, 2600, 1.1, at, 0.2, 0.5);
        tone(mix, 'sine', 150, 60, at + 0.1, 0.14, 0.45);
      } else if (cue === 'hit') {
        tone(mix, 'sine', 260, 60, at, 0.22, 0.8);
        hiss(1500, 300, 0.8, at, 0.16, 0.5);
        goose(at + 0.05, 430, 0.2, 0.5);
      } else if (cue === 'bagged') {
        tone(mix, 'sine', 200, 45, at, 0.3, 0.8);
        [6, 5, 4, 3].forEach((n, i) => {
          tone(mix, 'sawtooth', note(n - 12), note(n - 12) * (i === 3 ? 0.86 : 0.98), at + 0.18 + i * 0.27, i === 3 ? 0.75 : 0.25, 0.2, 0.03);
        });
      } else if (cue === 'hike') {
        // A brass stab and a cymbal: the bracket has gone up.
        [0, 4, 7, 12].forEach((n, i) => {
          tone(mix, 'sawtooth', note(n), note(n), at + i * 0.07, i === 3 ? 0.55 : 0.12, 0.16, 0.01);
          tone(mix, 'square', note(n - 12), note(n - 12), at + i * 0.07, i === 3 ? 0.55 : 0.12, 0.08, 0.01);
        });
        hiss(9000, 5000, 0.6, at + 0.21, 0.7, 0.28);
      } else if (cue === 'land') {
        tone(mix, 'sine', 140, 40, at, 0.3, 0.7);
        hiss(800, 200, 0.7, at, 0.25, 0.4);
      } else if (cue === 'rank') {
        [12, 16, 19, 24].forEach((n, i) => tone(mix, 'triangle', note(n), note(n), at + i * 0.06, 0.18, 0.2));
      } else if (cue === 'splash') {
        hiss(1800, 400, 0.9, at, 0.35, 0.55);
        tone(mix, 'sine', 320, 90, at, 0.18, 0.4);
        tone(mix, 'sine', 700, 1400, at + 0.12, 0.08, 0.12);
      } else if (cue === 'streak') {
        [0, 7, 12, 19].forEach((n, i) => tone(mix, 'square', note(n + 12), note(n + 12), at + i * 0.05, 0.1, 0.09));
        hiss(7000, 9000, 0.8, at + 0.15, 0.3, 0.16);
      } else if (cue === 'siren') {
        for (let i = 0; i < 3; i += 1) {
          tone(mix, 'square', 880, 660, at + i * 0.26, 0.24, 0.08);
          tone(mix, 'sawtooth', 440, 330, at + i * 0.26, 0.24, 0.07);
        }
      } else if (cue === 'tick') {
        tone(mix, 'square', 1250, 1250, at, 0.045, 0.12);
      } else if (cue === 'win') {
        [3, 7, 10, 15, 10, 15].forEach((n, i) => {
          tone(mix, 'sawtooth', note(n), note(n), at + i * 0.12, i === 5 ? 0.7 : 0.14, 0.15, 0.012);
          tone(mix, 'square', note(n - 12), note(n - 12), at + i * 0.12, i === 5 ? 0.7 : 0.14, 0.09, 0.012);
        });
        goose(at + 0.95, 320, 0.4, 0.55);
      } else {
        tone(mix, 'sine', note(15), note(22), at, 0.12, 0.09);
      }
    },
    step(size, wet) {
      const at = ctx.currentTime;
      if (wet) {
        hiss(900, 500, 1.2, at, 0.12, 0.22);
        return;
      }
      const f = (170 + Math.random() * 40) * Math.pow(0.85, size);
      tone(mix, 'sine', f, f * 0.45, at, 0.07, 0.3);
      hiss(2600, 1200, 1.5, at, 0.04, 0.12);
    },
    update(dt, playing, hurry) {
      if (ctx.state !== 'running') return;
      music.gain.setTargetAtTime(playing ? 0.62 : 0, ctx.currentTime, playing ? 0.05 : 0.2);
      bed.gain.setTargetAtTime(playing ? 0.55 : 0.9, ctx.currentTime, 0.4);
      if (playing) {
        const length = 60 / (232 + hurry * 84);
        if (nextAt < ctx.currentTime - 0.2) { nextAt = ctx.currentTime + 0.05; beat = 0; }
        while (nextAt < ctx.currentTime + 0.12) {
          march(nextAt, length);
          nextAt += length;
        }
      }
      birdIn -= dt;
      if (birdIn <= 0) {
        birdIn = 1.2 + Math.random() * 3;
        const f = 2300 + Math.random() * 1500;
        for (let i = 0; i < 2 + Math.random() * 3; i += 1) tone(mix, 'sine', f, f * (1.15 + Math.random() * 0.2), ctx.currentTime + i * 0.11, 0.08, 0.035);
      }
    },
  };
}
