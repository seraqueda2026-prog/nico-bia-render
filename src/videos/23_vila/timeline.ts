import W from './words.json';
export const FPS = 30, END_REAL = 620.59, VOICE_END = END_REAL, OLD_TOTAL = Math.ceil(END_REAL * 30);
export const WORDS: [string, number, number][] = (W as [string, number][]).map(([w, s], i, a) => [w, s, i + 1 < a.length ? Math.min(a[i + 1][1], s + 0.9) : END_REAL]);
export const WORDS_REAL = WORDS;
// legendas: frase a frase, blocos de 3-6 palavras (programação dinâmica: prefere quebrar na vírgula, nunca deixa palavra órfã)
export const CAPS: [number, number][] = (() => { const o: [number, number][] = []; let a = 0;
  for (let i = 0; i < WORDS.length; i++) { if (!(/[.?!…”]$/.test(WORDS[i][0]) || i === WORDS.length - 1)) continue;
    const n = i - a + 1, best: number[] = [0], from: number[] = [0];
    for (let e = 1; e <= n; e++) { best[e] = 1e9;
      for (let k = Math.max(0, e - 6); k < e; k++) { const len = e - k, chars = WORDS.slice(a + k, a + e).map((w) => w[0]).join(' ').length;
        const c = best[k] + 10 + (len < 3 ? (len === 1 ? 200 : 60) : 0) + (chars > 30 ? (chars - 30) * 20 : 0) + (e < n && !/[,:;]$/.test(WORDS[a + e - 1][0]) ? 8 : 0) + (e < n && /^(a|o|e|de|da|do|que|um|uma|no|na|em|para|se|as|os)$/i.test(WORDS[a + e - 1][0]) ? 25 : 0) + Math.abs(len - 4);
        if (c < best[e]) { best[e] = c; from[e] = k; } } }
    const cuts: [number, number][] = []; for (let e = n; e > 0; e = from[e]) cuts.unshift([a + from[e], a + e - 1]);
    o.push(...cuts); a = i + 1; }
  return o; })();
import {SHOTS} from './scenes';
export const SHOT_START: Record<string, number> = Object.fromEntries(SHOTS.map((s) => [s.id, s.f]));
export const SHOT_REAL: Record<string, number> = Object.fromEntries(SHOTS.map((s) => [s.id, s.f / 30]));
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
