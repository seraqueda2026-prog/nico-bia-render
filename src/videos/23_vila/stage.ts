import {TOTAL} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import type {PersonP} from '../../engine/chars/rig';
import {CLIPS} from '../../engine/chars/clips';
import {SHOTS, shotIdx, ox, type Shot} from './scenes';
import W from './words.json';
import {LOOKS} from '../../engine/chars/charparts';
// início de cada frase/oração: cada uma ganha um pequeno gesto de alguém em cena
const PH: number[] = (W as [string, number][]).filter((_, i, a) => !i || /[.,:?!…”]$/.test(a[i - 1][0])).map((w) => w[1]);
const sm = (u: number) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
/** chaves [t, v...] (t relativo ao plano) com easing e leve passada do alvo (antecipação/acomodação do cotovelo) */
export function kv(keys: number[][], t: number): number[] {
  if (t <= keys[0][0]) return keys[0].slice(1);
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const a = keys[i - 1], b = keys[i], u = (t - a[0]) / (b[0] - a[0]), e = sm(u) + 0.08 * Math.sin(Math.PI * u) * u;
    return a.slice(1).map((v, j) => v + (b[j + 1] - v) * e); }
  return keys[keys.length - 1].slice(1);
}
export {TOTAL};
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: any[]; meters: any[]; things: any; clock: number; nStoryCars: number; loc: string; shot: Shot; lf: number; len: number};
let last: [number, Stage] | null = null;
export function stage(f: number): Stage {
  if (last && last[0] === f) return last[1];
  const i = shotIdx(f), s = SHOTS[i], lf = f - s.f, t = f / 30, x0 = ox(s.loc);
  const people: PersonP[] = [];
  Object.entries(s.cast).forEach(([id, c]: [string, any], k) => {
    if (c.hide) return;
    const mv = s.mvs[id]; let x = c.x, z = c.z, act = c.act ?? 'idle';
    if (mv) { let u = Math.min(1, Math.max(0, (t - mv.t) / mv.d)); u = u * u * (3 - 2 * u); x = mv.from[0] + (mv.to[0] - mv.from[0]) * u; z = mv.from[1] + (mv.to[1] - mv.from[1]) * u; if (u >= 0.97 && act === 'walk') act = 'idle'; if (u >= 0.97 && act === 'tiredWalk') act = 'tired'; }
    const since = Math.round((t - (s.act0[id] ?? s.sc.t)) * 30), C = (CLIPS as any)[act], alf = C ? since % Math.round(C.dur * 30 + 8) : since;
    const {x: _x, z: _z, plat, gaze, hide: _h, kf, mundo, olha, vira, pg, levanta, lift, bob, tosse, range, ...rest} = c;
    const p: PersonP = {...rest, who: id as any, p: [x0 + x, plat ?? 0, z], act, lf: alf, expr: c.expr ?? 'neutral', seed: 1.3 + k * 2.7, plat: plat ?? 0};
    if (mv && c.view === undefined && act !== 'walk') delete (p as any).view;
    const rel = t - s.t0;
    if (mv) { const d = Math.hypot(mv.to[0] - mv.from[0], mv.to[1] - mv.from[1]), u = sm((t - mv.t) / mv.d); if (u < 0.97) p.ph = Math.PI * 2 * d * u / (0.6 * ((LOOKS as any)[id].scale ?? 1)); }
    if (kf) p.arms = {...p.arms, ...Object.fromEntries(Object.entries(kf as Record<string, number[][]>).map(([h, a]) => [h, kv(a, rel) as [number, number]]))};
    if (mundo) p.reach = {...(c.reach ?? {}), ...Object.fromEntries(Object.entries(mundo as Record<string, number[][]>).map(([h, a]) => [h, kv(a, rel)]))};
    if (olha) { const [g] = kv(olha, rel); p.look = g; p.turn = 0.55 * g; p.hd = -0.13 * g; }
    if (vira !== undefined && rel > vira) p.dir = -(p.dir ?? 1) as 1 | -1;
    if (pg) p.pg = sm((rel - pg[0]) / pg[1]);
    if (levanta) p.sitK = 1 - sm((rel - levanta[0]) / levanta[1]);
    if (lift) { const up = lift[0] * Math.max(0, 1 - rel / lift[1]); p.p = [p.p[0], p.p[1] + up, p.p[2]]; (p as any).plat = (plat ?? 0) + up; }   // o piso é o fundo da gaiola
    if (bob) p.p = [p.p[0], p.p[1] + bob * Math.sin(t * 1.9), p.p[2]];
    if (tosse) p.nod = 1.6 * Math.max(0, Math.sin(rel * 7)) ** 3 * (Math.sin(rel * 2.1) > -0.2 ? 1 : 0);
    if (range) { p.hd = 0.05 * Math.sign(Math.sin(rel * 13)); p.vis = Math.sin(rel * 13) > 0 ? 'M' : 'E'; }
    if (p.item) p.item = p.item.map((it: any) => it.kfr ? {...it, rot: kv(it.kfr, rel)[0]} : it);
    // queda real: gira sobre os pés com aceleração de gravidade e fica no chão
    if (c.fall) { let u = Math.min(1, Math.max(0, (t - s.t0 - c.fall[0]) / c.fall[1])); u = u * u; p.roll = c.fall[2] * u; p.p = [p.p[0], p.p[1] + 0.24 * Math.sin(p.roll!), p.p[2]]; (p as any).plat = p.p[1]; }
    if (p.reach) p.reach = Object.fromEntries(Object.entries(p.reach as Record<string, number[]>).map(([h, a]) => [h, [x0 + a[0], a[1], a[2], a[3] ?? 0]]));
    if (Array.isArray(gaze)) p.gaze = [x0 + (gaze[0] % 40), gaze[1], gaze[2]]; else if (gaze) p.gaze = gaze;
    people.push(p);
  });
  autoGaze(people, []);
  let ph = -1; while (ph + 1 < PH.length && PH[ph + 1] <= t) ph++;
  const vivos = people.filter((p) => !p.roll && !p.gray && p.act !== 'walk'), u = ph < 0 ? 1 : (t - PH[ph]) / 0.6;
  if (vivos.length && u < 1) { const p = vivos[ph % vivos.length]; p.nod = Math.max(p.nod ?? 0, 0.28 * Math.sin(Math.PI * u)); }
  const r: Stage = {people, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, loc: s.loc, shot: s, lf, len: (i + 1 < SHOTS.length ? SHOTS[i + 1].f : TOTAL) - s.f};
  last = [f, r]; return r;
}
