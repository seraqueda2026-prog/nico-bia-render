// Um take por plano: enquadramento fixo numa caixa (x,y,z,meia-largura) com leve push.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOTS, ox} from './scenes';
export const PROPS: Props = {};
export const TAKES: Take[] = [];
SHOTS.forEach((s, i) => {
  const [x, y, z, w] = s.box, side = i % 2 ? 1 : -1;
  PROPS[s.id] = [[ox(s.loc) + x, y, z], [w, w * 0.56, 0.05]];
  TAKES.push({name: s.id, keys: [K(s.t0, 'prop:' + s.id, 'FS', s.az ?? side * 3, s.el ?? 6, 30, {push: 1.012, arc: side * -2, settle: [0, 0.01]})]});
});
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
