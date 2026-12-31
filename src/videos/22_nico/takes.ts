// Um take por cena (mesma encenação viaja com a câmera); cada plano é uma chave.
import {K, type Take, type Kick, type Whip, type Flash, type Props, type Setup, type Size} from '../../engine/camera/takes_api';
import {SHOTS, END, ox} from './scenes';
export const PROPS: Props = {};
export const TAKES: Take[] = [];
SHOTS.forEach((s, i) => {
  const [spec, o0] = s.cam, {az: az0, el: el0, fov: fov0, ...o} = o0 ?? {}, [kind, arg] = [spec.slice(0, spec.indexOf(':')), spec.slice(spec.indexOf(':') + 1)];
  const len = (i + 1 < SHOTS.length ? SHOTS[i + 1].t0 : END) - s.t0, side = i % 2 ? 1 : -1;
  let sub: string | string[], size: Size;
  if (kind === 'W') { const [x, y, z, w] = arg.split(',').map(Number); PROPS[s.id] = [[ox(s.loc) + x, y, z], [w, w * 0.56, 0.05]]; sub = 'prop:' + s.id; size = 'FS'; }
  else { const g = arg.split(','); sub = g.length > 1 ? g : g[0]; size = kind as Size; }
  const travel = !s.cut && s.k > 0;
  const key: Setup = K(s.t0, sub, size, az0 ?? side * 7, el0 ?? 5, fov0 ?? (size === 'CU' ? 26 : 30), {push: len > 3 ? 1.05 : 1.035, arc: side * -4, ...(travel ? {move: 'arc' as const, lead: 0.1, dur: Math.min(0.75, len * 0.45)} : {}), ...o});
  if (s.cut) TAKES.push({name: s.id, keys: [key]}); else TAKES[TAKES.length - 1].keys.push(key);
});
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
