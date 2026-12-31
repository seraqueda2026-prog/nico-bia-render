import W from './words.json';
export const FPS = 30, END_REAL = 599.17, VOICE_END = END_REAL, OLD_TOTAL = Math.ceil(END_REAL * 30);
export const WORDS: [string, number, number][] = (W as [string, number][]).map(([w, s], i, a) => [w, s, i + 1 < a.length ? Math.min(a[i + 1][1], s + 0.9) : END_REAL]);
export const WORDS_REAL = WORDS;
// legendas: 1-4 palavras, quebra em pontuação
export const CAPS: [number, number][] = (() => { const o: [number, number][] = []; let a = 0;
  for (let i = 0; i < WORDS.length; i++) if (i - a >= 3 || /[.,:?!…”]$/.test(WORDS[i][0]) || i === WORDS.length - 1 || WORDS.slice(a, i + 2).map((w) => w[0]).join(' ').length > 26) { o.push([a, i]); a = i + 1; }
  return o; })();
import {SHOTS} from './scenes';
export const SHOT_START: Record<string, number> = Object.fromEntries(SHOTS.map((s) => [s.id, s.f]));
export const SHOT_REAL: Record<string, number> = Object.fromEntries(SHOTS.map((s) => [s.id, s.f / 30]));
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
