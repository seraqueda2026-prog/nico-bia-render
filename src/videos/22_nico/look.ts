import type {Tod} from '../../engine/look/look';
import {SHOTS, shotIdx} from './scenes';
const at = (f: number) => SHOTS[shotIdx(f)];
export const TOD: [number, Tod][] = SHOTS.map((s) => [s.t0, (s.sc.tod ?? (s.loc === 'rua' || s.loc === 'fachada' ? 'day' : 'indoor')) as Tod]);
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (f: number) => at(f).sc.night ?? 0;
export const DOF = 0;
export const FOG_K = (_f: number) => 1.6;
export const CAPTIONS = true;
export const CAP_Y = (_t: number) => 0.92;
export const FILTER = (f: number): {filter?: string; transform?: string} => (at(f).sc.filter ? {filter: at(f).sc.filter} : {});
// cenário fechado e pequeno: AO/halo cheios viravam manchas escuras em portas, pias e móveis
export const AO_K = () => 0.2, HALO_K = 0.25, CONTACT_K = 0.55;
