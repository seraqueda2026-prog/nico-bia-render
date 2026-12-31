// Um take por plano: enquadramento fixo numa caixa (x,y,z,meia-largura) com leve push.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOTS, ox} from './scenes';
export const PROPS: Props = {};
export const TAKES: Take[] = [];
SHOTS.forEach((s, i) => {
  const [x, y, z, w] = s.box, side = i % 2 ? 1 : -1;
  // aproxima (termina no enquadramento desenhado) ou afasta (começa nele), com easing in-out e leve órbita
  const dur = (i + 1 < SHOTS.length ? SHOTS[i + 1].t0 : 620.59) - s.t0, a = s.push ?? Math.min(0.09, Math.max(0.045, dur * 0.018)), out = i % 3 === 1;
  const ww = out ? w : w * (1 + a), X = ox(s.loc) + x;
  PROPS[s.id] = [[X, y, z], [ww, ww * 0.56, 0.05]];
  const keys = [K(s.t0, 'prop:' + s.id, 'FS', s.az ?? side * 3, s.el ?? 6, 30, {push: out ? 1 - a / 2.5 : 1 + a / 2.5, arc: side * -4, ease: 'io', settle: [0, 0.01]})];
  if (s.to) { const [tx, ty, tz, tw] = s.to; PROPS[s.id + 't'] = [[ox(s.loc) + tx, ty, tz], [tw, tw * 0.56, 0.05]];   // travelling / tilt
    keys.push(K(s.t0 + 0.6, 'prop:' + s.id + 't', 'FS', s.az ?? side * 3, s.el ?? 6, 30, {move: 'dolly', dur: dur - 1, lead: 0, ease: 'io', settle: [0, 0.01]})); }
  // acima de 5 s: reenquadra (aproxima um pouco e desliza) a cada ~4 s, sem cortar
  if (dur > 5 && !s.to && !s.ov.some(([k]) => k === 'cta' || k === 'title')) for (let k = 1, n = Math.min(3, Math.round(dur / 3.6)); k < n; k++) {
    const id = s.id + 'm' + k, w2 = ww * (k % 2 ? 0.9 : 0.97);
    PROPS[id] = [[X + side * (k % 2 ? 1 : -1) * ww * 0.045, y - (ww - w2) * 0.12, z], [w2, w2 * 0.56, 0.05]];
    keys.push(K(s.t0 + dur * k / n, 'prop:' + id, 'FS', (s.az ?? side * 3) + (k % 2 ? 3 : -2) * side, s.el ?? 6, 30, {move: 'dolly', dur: 1.3, lead: 0, push: 1.02, ease: 'io', settle: [0, 0.01]}));
  }
  TAKES.push({name: s.id, keys});
});
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
