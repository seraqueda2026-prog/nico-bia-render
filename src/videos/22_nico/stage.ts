import {TOTAL} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import type {PersonP} from '../../engine/chars/rig';
import {CLIPS} from '../../engine/chars/clips';
import {SHOTS, shotIdx, ox, type Shot} from './scenes';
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
    if (mv) { const u = Math.min(1, Math.max(0, (t - mv.t) / mv.d)); x = mv.from[0] + (mv.to[0] - mv.from[0]) * u; z = mv.from[1] + (mv.to[1] - mv.from[1]) * u; if (u >= 1 && act === 'walk') act = 'idle'; }
    const since = Math.round((t - (s.act0[id] ?? s.sc.t)) * 30), C = (CLIPS as any)[act], alf = C ? since % Math.round(C.dur * 30 + 8) : since;
    const {x: _x, z: _z, plat, gaze, hide: _h, ...rest} = c;
    const p: PersonP = {...rest, who: id as any, p: [x0 + x, plat ?? 0, z], act, lf: alf, expr: c.expr ?? 'neutral', seed: 1.3 + k * 2.7, plat: plat ?? 0};
    if (mv && c.view === undefined && act !== 'walk') delete (p as any).view;
    if (Array.isArray(gaze)) p.gaze = [x0 + (gaze[0] % 40), gaze[1], gaze[2]]; else if (gaze) p.gaze = gaze;
    people.push(p);
  });
  autoGaze(people, []);
  const r: Stage = {people, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, loc: s.loc, shot: s, lf, len: (i + 1 < SHOTS.length ? SHOTS[i + 1].f : TOTAL) - s.f};
  last = [f, r]; return r;
}
