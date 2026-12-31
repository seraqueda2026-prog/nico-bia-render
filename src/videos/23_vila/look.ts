import type {Tod} from '../../engine/look/look';
import {SHOTS, shotIdx} from './scenes';
const at = (f: number) => SHOTS[shotIdx(f)];
export const TOD: [number, Tod][] = SHOTS.map((s) => [s.t0, (s.sc.tod ?? 'indoor') as Tod]);
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (f: number) => at(f).sc.night ?? 0;
export const DOF = 0;
export const FOG_K = (_f: number) => 3;
export const CAPTIONS = true;
export const CAP_Y = (_t: number) => 0.93;
export const FILTER = (f: number): {filter?: string; transform?: string} => { const s = at(f), x = s.filter ?? s.sc.filter; const b = s.blur, u = b ? (f / 30 - s.t0 - b[0]) / b[1] : -1, px = u > 0 && u < 1 ? 4 * Math.sin(Math.PI * u) * (0.7 + 0.3 * Math.abs(Math.sin(u * 12))) : 0;
  const all = [x, px > 0.1 ? `blur(${(px * 0.6).toFixed(1)}px)` : ''].filter(Boolean).join(' '); return all ? {filter: all} : {}; };
// cenários fechados: AO/halo cheios viravam manchas escuras em portas e móveis
export const AO_K = () => 0.15, HALO_K = 0.15, CONTACT_K = 0.5;
