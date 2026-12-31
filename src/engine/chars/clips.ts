// MOBILE CLIP LIBRARY: keyframed full-body clips (front view). Feet are planted by 2-bone IK while the pelvis moves,
// so weight shift / crouch / bounce bend hips and knees; arms, head and hat lag behind (follow-through).
// Keys are written "big"; calm() tones them down to natural amplitudes. s = clip time 0..1. Angles in radians. t>0 = torso top toward screen left; px>0 = hips to screen right.
import {SK} from './charparts';
import type {HandK} from './charparts';

type Arm = [number, number, number];
type Foot = [number, number, number?];      // [x outward from stance (m), lift (m), foreshortening 0..1]
type Key = {t?: number; px?: number; c?: number; y?: number; sq?: number; hd?: number; tx?: number; turn?: number; look?: number; brow?: number; sh?: number;
  aL?: Arm; aR?: Arm; fL?: Foot; fR?: Foot};
export type Clip = {desc: string; dur: number; loop?: boolean; slide?: boolean; hL?: HandK; hR?: HandK; keys: [number, Key][]};

const DN: Arm = [0.12, 0.1, 0], HIP: Arm = [0.72, -1.55, 0], MID: Arm = [0.45, 0.9, 0], UP: Arm = [2.45, 0.35, 0];
const N: Required<Key> = {t: 0, px: 0, c: 0.012, y: 0, sq: 1, hd: 0, tx: 0, turn: 0, look: 0, brow: 0, sh: 0, aL: DN, aR: DN, fL: [0, 0], fR: [0, 0]};

export const CLIPS = {
  corre_tela: {desc: 'corre no lugar: joelhos altos, tronco balança', dur: 0.8, loop: true, keys: [
    [0, {t: 0.12, px: -0.03, c: 0.04, fR: [0, 0.14, 0.45], aL: [1.1, 1.5, 0], aR: [0.2, 0.9, 0]}],
    [0.25, {t: 0, y: 0.06, sq: 1.05, fR: [0, 0.05], fL: [0, 0.07], aL: MID, aR: MID}],
    [0.5, {t: -0.12, px: 0.03, c: 0.04, fL: [0, 0.14, 0.45], aR: [1.1, 1.5, 0], aL: [0.2, 0.9, 0]}],
    [0.75, {t: 0, y: 0.06, sq: 1.05, fL: [0, 0.05], fR: [0, 0.07], aL: MID, aR: MID}],
    [1, {t: 0.12, px: -0.03, c: 0.04, fR: [0, 0.14, 0.45], aL: [1.1, 1.5, 0], aR: [0.2, 0.9, 0]}]]},
  freia_tela: {desc: 'freia: inclina para trás, dá um passo e assenta', dur: 1.1, keys: [
    [0, {t: -0.2, px: 0.05, c: 0.03, fL: [0, 0.1, 0.4], aL: [1.2, 1.2, 0], aR: [0.3, 0.9, 0]}],
    [0.2, {t: 0.32, px: -0.07, c: 0.09, sq: 0.93, fL: [0.09, 0], fR: [0.05, 0], aL: [1.9, 0.3, 0], aR: [1.7, 0.5, 0], brow: 0.02}],
    [0.4, {t: 0.22, px: -0.05, c: 0.07, fL: [0.09, 0], fR: [0.05, 0], aL: [1.6, 0.5, 0], aR: [1.3, 0.8, 0]}],
    [0.6, {t: -0.14, px: 0.04, c: 0.035, fL: [0.07, 0], fR: [0.04, 0], aL: [0.6, 0.5, 0], aR: [0.5, 0.6, 0]}],
    [0.8, {t: 0.06, c: 0.05, fL: [0.05, 0], fR: [0.03, 0], aL: MID, aR: MID}],
    [1, {fL: [0.03, 0], fR: [0.02, 0]}]]},
  apresenta: {desc: 'antecipa, abre os braços e joga o peso para o lado', dur: 1.5, hL: 'open', hR: 'open', keys: [
    [0, {}],
    [0.2, {t: -0.14, px: 0.04, c: 0.075, sq: 0.94, aL: [0.5, 1.6, 0], aR: [-0.1, 1.5, 0], hd: -0.08}],
    [0.4, {t: 0.24, px: -0.085, c: 0.01, sq: 1.04, aR: [1.85, 0.15, 0.2], aL: [0.7, 0.9, 0], hd: -0.12, fR: [0.09, 0], brow: 0.02, turn: 0.3, look: 0.6}],
    [0.6, {t: 0.16, px: -0.06, c: 0.04, aR: [1.45, 0.45, 0], aL: [0.9, 0.7, 0], hd: -0.06, fR: [0.09, 0], turn: 0.3, look: 0.6}],
    [0.8, {t: -0.12, px: 0.06, c: 0.02, aL: [1.6, 0.2, 0], aR: [1.0, 0.8, 0], hd: 0.1, fR: [0.07, 0]}],
    [1, {t: 0, c: 0.015, aL: [0.35, 0.4, 0], aR: [0.35, 0.4, 0], fR: [0.04, 0]}]]},
  nota_e_encara: {desc: 'nota, dá um pulo para trás e se aproxima encarando', dur: 1.6, keys: [
    [0, {}],
    [0.2, {t: -0.1, px: 0.03, c: 0.07, sq: 0.95, hd: -0.05, turn: 0.4, look: 0.9}],
    [0.4, {t: 0.24, px: -0.06, y: 0.07, sq: 1.08, fL: [0.04, 0.03], fR: [0.04, 0.03], aL: [1.2, 1.3, 0], aR: [1.2, 1.3, 0], brow: 0.03, turn: 0.45, look: 0.9, sh: 0.03}],
    [0.6, {t: 0.12, px: -0.04, c: 0.08, sq: 0.93, fL: [0.06, 0], fR: [0.06, 0], aL: MID, aR: MID, brow: 0.02, turn: 0.45, look: 0.9}],
    [0.8, {t: -0.26, px: 0.07, c: 0.06, hd: 0.14, fL: [0.06, 0], fR: [0.06, 0], aL: [-0.25, 0.2, 0], aR: [0.9, -0.2, 0], turn: 0.45, look: 0.9, brow: -0.012}],
    [1, {t: -0.2, px: 0.055, c: 0.05, hd: 0.1, fL: [0.06, 0], fR: [0.06, 0], aL: HIP, aR: HIP, turn: 0.45, look: 0.9, brow: -0.012}]]},
  estala_dedos: {desc: 'puxa o braço, estala no alto e quica no quadril', dur: 1.2, hR: 'point', keys: [
    [0, {}],
    [0.2, {t: -0.16, px: 0.05, c: 0.07, sq: 0.94, aR: [0.3, 2.3, 0], aL: MID, hd: -0.08}],
    [0.4, {t: 0.18, px: -0.07, c: 0.005, sq: 1.06, y: 0.025, aR: [2.3, 0.9, 0], aL: HIP, hd: -0.1, fR: [0.05, 0.03], brow: 0.02}],
    [0.6, {t: 0.06, px: -0.03, c: 0.075, sq: 0.94, aR: [1.9, 1.35, 0], aL: HIP, hd: 0.1, fR: [0.05, 0]}],
    [0.8, {t: -0.13, px: 0.05, c: 0.02, aR: [2.2, 0.8, 0], aL: HIP, hd: 0.14, fR: [0.05, 0], fL: [0, 0.04]}],
    [1, {aR: MID, aL: [0.3, 0.3, 0]}]]},
  fala_corpo: {desc: 'fala com o corpo todo: troca de perna e gesticula', dur: 2.0, loop: true, hL: 'open', hR: 'open', keys: [
    [0, {t: 0.02, c: 0.02, aL: MID, aR: MID}],
    [0.2, {t: 0.17, px: -0.075, c: 0.045, aR: [1.5, 0.9, 0.2], aL: [0.3, 0.5, 0], hd: -0.1, fR: [0.03, 0.025]}],
    [0.4, {t: -0.06, px: -0.01, c: 0.08, sq: 0.95, aR: [0.7, 1.7, 0], aL: [0.7, 1.7, 0], hd: 0.05, brow: 0.015}],
    [0.6, {t: -0.18, px: 0.075, c: 0.045, aL: [1.6, 0.7, 0.2], aR: [0.3, 0.5, 0], hd: 0.12, fL: [0.03, 0.025]}],
    [0.8, {t: 0.05, px: 0.01, c: 0.005, sq: 1.04, y: 0.02, aL: [1.3, 1.4, 0], aR: [1.3, 1.4, 0], hd: -0.04, brow: 0.015}],
    [1, {t: 0.02, c: 0.02, aL: MID, aR: MID}]]},
  aponta: {desc: 'recolhe, estica o braço e avança o peso', dur: 1.3, hR: 'point', keys: [
    [0, {}],
    [0.2, {t: -0.2, px: 0.065, c: 0.06, sq: 0.96, aR: [0.2, 2.2, 0], aL: MID, hd: -0.05}],
    [0.4, {t: -0.3, px: 0.095, c: 0.075, aR: [1.72, -0.05, 0], aL: [1.0, 0.9, 0], hd: 0.14, fR: [0.13, 0], turn: 0.4, look: 0.9, brow: -0.01}],
    [0.6, {t: -0.2, px: 0.075, c: 0.05, aR: [1.55, 0.08, 0], aL: HIP, hd: 0.1, fR: [0.13, 0], turn: 0.4, look: 0.9}],
    [0.8, {t: -0.26, px: 0.085, c: 0.075, aR: [1.66, 0, 0], aL: HIP, hd: 0.12, fR: [0.13, 0], turn: 0.4, look: 0.9}],
    [1, {fR: [0.05, 0], aR: MID}]]},
  cochicha: {desc: 'agacha, inclina e cochicha com a mão na boca', dur: 1.8, hR: 'open', keys: [
    [0, {}],
    [0.2, {t: 0.12, px: -0.05, c: 0.03, aL: MID, turn: -0.3, look: -0.8}],
    [0.4, {t: -0.34, px: 0.075, c: 0.095, sq: 0.96, hd: -0.1, aR: [1.25, 1.95, 0], aL: [0.7, -0.4, 0], fL: [0.05, 0], fR: [0.07, 0], turn: 0.4, look: 0.8}],
    [0.6, {t: -0.4, px: 0.095, c: 0.11, hd: -0.04, aR: [1.3, 1.85, 0], aL: [0.9, -0.3, 0], fL: [0.05, 0.03], fR: [0.07, 0], turn: 0.4, look: -0.6, brow: 0.02}],
    [0.8, {t: -0.3, px: 0.06, c: 0.075, hd: -0.12, aR: [1.2, 2.0, 0], aL: [0.6, -0.4, 0], fL: [0.05, 0], fR: [0.07, 0], turn: 0.4, look: 0.8}],
    [1, {fR: [0.03, 0]}]]},
  maos_na_cabeca: {desc: 'leva as mãos à cabeça e cambaleia', dur: 1.6, hL: 'open', hR: 'open', keys: [
    [0, {}],
    [0.2, {t: 0, c: 0.085, sq: 0.92, aL: [1.2, 1.0, 0], aR: [1.2, 1.0, 0], sh: 0.03, brow: 0.02}],
    [0.4, {t: 0.22, px: -0.07, c: 0.02, sq: 1.05, aL: [2.0, 1.75, 0], aR: [2.0, 1.75, 0], hd: 0.1, fR: [0.06, 0.09], brow: 0.03}],
    [0.6, {t: -0.22, px: 0.07, c: 0.06, aL: [2.1, 1.7, 0], aR: [2.1, 1.7, 0], hd: -0.12, fL: [0.06, 0.09], fR: [0.05, 0], brow: 0.03}],
    [0.8, {t: 0.15, px: -0.05, c: 0.09, sq: 0.94, aL: [1.9, 1.85, 0], aR: [1.9, 1.85, 0], hd: 0.12, fL: [0.06, 0], fR: [0.05, 0]}],
    [1, {t: 0.04, c: 0.05, aL: [1.8, 1.8, 0], aR: [1.8, 1.8, 0], fL: [0.05, 0], fR: [0.04, 0]}]]},
  cruza_bracos: {desc: 'cruza os braços, joga o quadril e bate o pé', dur: 1.6, keys: [
    [0, {}],
    [0.2, {c: 0.07, sq: 0.95, aL: [1.1, 0.4, 0], aR: [1.1, 0.4, 0]}],
    [0.4, {t: 0.18, px: -0.075, c: 0.025, aL: [0.5, -2.0, 0], aR: [0.35, -2.1, 0], hd: -0.12, fR: [0.08, 0.05]}],
    [0.6, {t: 0.1, px: -0.06, c: 0.04, aL: [0.5, -2.0, 0], aR: [0.35, -2.1, 0], hd: 0.04, fR: [0.08, 0], brow: -0.012}],
    [0.8, {t: 0.2, px: -0.08, c: 0.025, aL: [0.5, -2.0, 0], aR: [0.35, -2.1, 0], hd: -0.12, fR: [0.08, 0.06], brow: -0.012}],
    [1, {t: 0.1, px: -0.06, c: 0.04, aL: [0.5, -2.0, 0], aR: [0.35, -2.1, 0], hd: -0.04, fR: [0.08, 0]}]]},
  pega_alto: {desc: 'agacha, estica na ponta do pé e traz para o peito', dur: 1.7, hR: 'open', keys: [
    [0, {}],
    [0.2, {t: -0.1, c: 0.1, sq: 0.92, aR: [0.3, 0.7, 0], aL: [0.6, 0.6, 0], fL: [0.03, 0], fR: [0.03, 0]}],
    [0.4, {t: 0.18, px: -0.06, y: 0.07, sq: 1.1, aR: [2.85, 0.05, 0], aL: [0.9, 0.3, 0], hd: -0.1, fL: [0.02, 0.05], fR: [0, 0], brow: 0.02}],
    [0.6, {t: 0.22, px: -0.075, y: 0.085, sq: 1.1, aR: [3.0, -0.1, 0], aL: [1.2, 0.3, 0], hd: -0.12, fL: [0.04, 0.09]}],
    [0.8, {t: -0.1, px: 0.04, c: 0.09, sq: 0.93, aR: [0.8, 2.0, 0], aL: [0.7, 1.8, 0], hd: 0.1, fL: [0.05, 0], fR: [0.03, 0]}],
    [1, {aR: [0.6, 1.7, 0], aL: [0.5, 1.4, 0], c: 0.025, fL: [0.03, 0], fR: [0.02, 0]}]]},
  comemora: {desc: 'agacha, salta com os braços em V e amortece', dur: 1.4, hL: 'open', hR: 'open', keys: [
    [0, {}],
    [0.2, {t: 0, c: 0.12, sq: 0.9, aL: [-0.15, 0.9, 0], aR: [-0.15, 0.9, 0], fL: [0.04, 0], fR: [0.04, 0]}],
    [0.4, {t: 0.1, y: 0.15, sq: 1.12, aL: UP, aR: [2.7, 0.1, 0], fL: [0.09, 0.08], fR: [0.09, 0.08], brow: 0.02}],
    [0.6, {t: -0.12, y: 0.11, sq: 1.04, aL: [2.7, 0.1, 0], aR: UP, hd: 0.1, fL: [0.11, 0.11], fR: [0.11, 0.11]}],
    [0.8, {t: 0.05, c: 0.11, sq: 0.9, aL: [1.8, 0.7, 0], aR: [1.8, 0.7, 0], fL: [0.08, 0], fR: [0.08, 0]}],
    [1, {aL: [2.2, 0.4, 0], aR: [2.2, 0.4, 0], fL: [0.05, 0], fR: [0.05, 0]}]]},
  cutuca: {desc: 'duas cutucadas: avança o corpo inteiro em cada uma', dur: 1.3, hR: 'point', keys: [
    [0, {}],
    [0.2, {t: -0.26, px: 0.09, c: 0.055, aR: [1.55, 0, 0], aL: [0.7, 0.7, 0], fR: [0.12, 0], turn: 0.35, look: 0.8}],
    [0.4, {t: 0.12, px: -0.04, c: 0.06, aR: [0.5, 1.8, 0], aL: MID, fR: [0.12, 0], turn: 0.35, look: 0.8}],
    [0.6, {t: -0.32, px: 0.1, c: 0.08, hd: 0.12, aR: [1.62, -0.05, 0], aL: [1.0, 0.7, 0], fR: [0.12, 0], fL: [0, 0.035], turn: 0.35, look: 0.8}],
    [0.8, {t: 0.08, px: -0.03, c: 0.03, aR: [0.7, 1.4, 0], aL: HIP, fR: [0.08, 0], hd: -0.08}],
    [1, {fR: [0.03, 0]}]]},
  entrega: {desc: 'dobra os joelhos e estende o braço para entregar', dur: 1.5, keys: [
    [0, {aR: [0.25, 0.1, 0]}],
    [0.2, {t: 0.14, px: -0.06, c: 0.045, aR: [0.1, 0.3, 0], aL: [0.3, 0.5, 0]}],
    [0.4, {t: -0.18, px: 0.06, c: 0.1, sq: 0.95, aR: [1.15, 0.35, 0], aL: [0.5, 1.5, 0], fR: [0.09, 0], hd: 0.08, turn: 0.35, look: 0.8}],
    [0.6, {t: -0.3, px: 0.09, c: 0.07, aR: [1.55, 0.05, 0], aL: [-0.2, 0.3, 0], fR: [0.11, 0], fL: [0, 0.04], hd: 0.12, turn: 0.35, look: 0.8}],
    [0.8, {t: -0.22, px: 0.07, c: 0.08, aR: [1.45, 0.15, 0], aL: [0.2, 0.3, 0], fR: [0.11, 0], hd: 0.08, turn: 0.35, look: 0.8}],
    [1, {aR: [0.5, 0.2, 0], fR: [0.04, 0]}]]},
  arranca: {desc: 'agarra e puxa com o peso todo para trás', dur: 1.3, keys: [
    [0, {aR: [0.25, 0.1, 0]}],
    [0.2, {t: -0.26, px: 0.08, c: 0.06, aR: [1.45, 0.1, 0], aL: [0.9, 0.6, 0], fR: [0.1, 0], turn: 0.35, look: 0.8}],
    [0.4, {t: 0.36, px: -0.095, c: 0.085, sq: 1.04, aR: [1.0, 0.4, 0], aL: [1.8, 0.4, 0], hd: -0.14, fL: [0.11, 0], fR: [0.04, 0.09]}],
    [0.6, {t: 0.26, px: -0.07, c: 0.06, aR: [0.6, 1.5, 0], aL: [1.4, 0.7, 0], fL: [0.11, 0], fR: [0.04, 0]}],
    [0.8, {t: -0.1, px: 0.03, c: 0.07, aR: [0.5, 1.9, 0], aL: [0.4, 1.6, 0], fL: [0.08, 0], fR: [0.04, 0], hd: 0.1}],
    [1, {t: 0.03, aR: [0.45, 1.7, 0], aL: HIP, fL: [0.04, 0]}]]},
  tchau: {desc: 'acena com o braço inteiro, na ponta do pé', dur: 1.4, loop: true, hR: 'open', keys: [
    [0, {t: 0.12, px: -0.055, c: 0.03, aR: [2.3, 0.9, 0], aL: MID, hd: -0.08}],
    [0.2, {t: -0.04, c: 0.075, sq: 0.95, aR: [2.6, 0.1, 0], aL: [0.3, 0.4, 0]}],
    [0.4, {t: -0.15, px: 0.065, c: 0.02, y: 0.03, sq: 1.04, aR: [2.1, 1.1, 0], aL: [0.2, 0.3, 0], hd: 0.1, fL: [0, 0.07]}],
    [0.6, {t: -0.02, c: 0.075, sq: 0.95, aR: [2.6, 0, 0], aL: [0.3, 0.4, 0]}],
    [0.8, {t: 0.15, px: -0.065, c: 0.02, y: 0.03, sq: 1.04, aR: [2.1, 1.1, 0], aL: [0.5, 0.6, 0], hd: -0.1, fR: [0, 0.07]}],
    [1, {t: 0.12, px: -0.055, c: 0.03, aR: [2.3, 0.9, 0], aL: MID, hd: -0.08}]]},
  empurra: {desc: 'recolhe e empurra com o corpo, perna de trás firme', dur: 1.3, hL: 'open', hR: 'open', keys: [
    [0, {}],
    [0.2, {t: 0.24, px: -0.075, c: 0.085, sq: 0.95, aL: [0.3, 2.1, 0], aR: [0.5, 2.0, 0], fL: [0.08, 0], fR: [0.05, 0], turn: 0.4, look: 0.8}],
    [0.4, {t: -0.36, px: 0.09, c: 0.07, sq: 1.04, aL: [1.3, 0.3, 0], aR: [1.55, 0.05, 0], fL: [0.13, 0], fR: [0.09, 0], turn: 0.4, look: 0.8, hd: 0.14, brow: -0.014}],
    [0.6, {t: -0.44, px: 0.11, c: 0.09, aL: [1.4, 0.15, 0], aR: [1.65, -0.05, 0], fL: [0.13, 0], fR: [0.09, 0], turn: 0.4, look: 0.8, hd: 0.16, brow: -0.014}],
    [0.8, {t: -0.2, px: 0.05, c: 0.05, aL: [0.8, 0.7, 0], aR: [1.0, 0.7, 0], fL: [0.09, 0], fR: [0.06, 0], turn: 0.4, look: 0.8}],
    [1, {fL: [0.04, 0], fR: [0.02, 0]}]]},
  aponta_cena: {desc: 'gira o corpo e aponta para o alto, subindo', dur: 1.5, hR: 'point', keys: [
    [0, {}],
    [0.2, {t: -0.18, px: 0.05, c: 0.09, sq: 0.93, aR: [0.1, 1.8, 0], aL: MID, turn: -0.2}],
    [0.4, {t: 0.2, px: -0.085, c: 0.005, sq: 1.08, y: 0.03, aR: [2.35, -0.05, 0], aL: [0.8, 0.2, 0], hd: -0.12, fR: [0.08, 0.04], turn: 0.3, look: 0.8, brow: 0.02}],
    [0.6, {t: 0.12, px: -0.065, c: 0.04, aR: [2.15, 0.1, 0], aL: HIP, hd: -0.08, fR: [0.08, 0], turn: 0.3, look: 0.8}],
    [0.8, {t: 0.24, px: -0.09, c: 0.015, aR: [2.3, 0, 0], aL: HIP, hd: -0.13, fR: [0.08, 0], fL: [0.02, 0], turn: 0.3, look: 0.8}],
    [1, {aR: MID, fR: [0.04, 0]}]]},
  risada: {desc: 'gargalha: dobra, joga a cabeça e quica nos joelhos', dur: 1.1, loop: true, hL: 'open', keys: [
    [0, {t: 0.15, c: 0.03, sq: 1.03, hd: 0.14, aL: [0.6, -1.6, 0], aR: [0.8, 0.8, 0]}],
    [0.2, {t: -0.2, px: 0.055, c: 0.09, sq: 0.93, hd: -0.12, aL: [0.55, -1.7, 0], aR: [1.3, 0.5, 0], sh: 0.035}],
    [0.4, {t: 0.2, px: -0.03, c: 0.025, sq: 1.05, y: 0.025, hd: 0.18, aL: [0.6, -1.6, 0], aR: [0.6, 1.2, 0], fR: [0.03, 0.05]}],
    [0.6, {t: -0.26, px: -0.055, c: 0.11, sq: 0.92, hd: -0.1, aL: [0.55, -1.7, 0], aR: [0.4, 0.3, 0], sh: 0.035}],
    [0.8, {t: 0.14, px: 0.035, c: 0.04, sq: 1.04, y: 0.02, hd: 0.14, aL: [0.6, -1.6, 0], aR: [1.1, 1.0, 0], fL: [0.03, 0.05]}],
    [1, {t: 0.15, c: 0.03, sq: 1.03, hd: 0.14, aL: [0.6, -1.6, 0], aR: [0.8, 0.8, 0]}]]},
  recua: {desc: 'susto e dois passos para trás', dur: 1.5, hL: 'open', hR: 'open', keys: [
    [0, {}],
    [0.2, {t: -0.08, c: 0.07, sq: 0.94, aL: MID, aR: MID, brow: 0.02}],
    [0.4, {t: 0.34, px: -0.07, c: 0.035, sq: 1.06, aL: [1.3, 1.4, 0], aR: [1.5, 1.2, 0], hd: -0.1, fL: [0.13, 0.11], brow: 0.03}],
    [0.6, {t: 0.28, px: -0.09, c: 0.075, aL: [1.6, 0.9, 0], aR: [1.3, 1.4, 0], hd: 0.06, fL: [0.13, 0], fR: [0, 0.09], brow: 0.03}],
    [0.8, {t: 0.3, px: -0.085, c: 0.095, sq: 0.96, aL: [1.2, 1.3, 0], aR: [1.1, 1.5, 0], fL: [0.13, 0], fR: [0.02, 0], brow: 0.02}],
    [1, {t: 0.14, px: -0.04, c: 0.05, aL: MID, aR: MID, fL: [0.08, 0], fR: [0.02, 0]}]]},
  murcha: {desc: 'enche o peito, solta o ar e desaba nos joelhos', dur: 1.8, keys: [
    [0, {}],
    [0.2, {t: 0.12, c: 0, sq: 1.07, sh: 0.04, aL: [0.5, 0.2, 0], aR: [0.5, 0.2, 0]}],
    [0.4, {t: -0.24, px: 0.055, c: 0.08, sq: 0.94, sh: -0.02, hd: -0.14, aL: [0.05, 0.05, 0], aR: [0.3, 0.05, 0]}],
    [0.6, {t: -0.42, px: 0.085, c: 0.125, sq: 0.9, sh: -0.03, hd: -0.26, aL: [-0.15, 0, 0], aR: [0.5, 0, 0], fL: [0.04, 0], fR: [0.04, 0]}],
    [0.8, {t: -0.36, px: 0.06, c: 0.11, sq: 0.92, sh: -0.03, hd: -0.2, aL: [-0.05, 0, 0], aR: [0.4, 0, 0], fL: [0.04, 0], fR: [0.04, 0]}],
    [1, {t: -0.14, c: 0.07, sq: 0.96, sh: -0.02, hd: -0.1, aL: [0.05, 0, 0], aR: [0.15, 0, 0], fL: [0.02, 0], fR: [0.02, 0]}]]},
  vira: {desc: 'vira para quem chamou: cabeça primeiro, corpo atrás', dur: 1.3, keys: [
    [0, {turn: -0.35, look: -0.7, t: 0.06}],
    [0.2, {turn: 0.4, look: 0.9, t: 0.14, px: -0.05, c: 0.05, hd: -0.1, aL: [0.5, 0.4, 0], aR: [-0.05, 0.3, 0], brow: 0.02}],
    [0.4, {turn: 0.5, look: 0.9, t: -0.18, px: 0.07, c: 0.08, sq: 0.95, fR: [0.07, 0.09], aL: [1.1, 0.9, 0], aR: [-0.3, 0.6, 0]}],
    [0.6, {turn: 0.45, look: 0.8, t: -0.24, px: 0.085, c: 0.06, hd: 0.1, fR: [0.11, 0], aL: [0.8, 1.2, 0], aR: [0.5, 0.4, 0]}],
    [0.8, {turn: 0.35, look: 0.6, t: 0.08, px: 0.02, c: 0.035, fR: [0.1, 0], aL: [0.2, 0.4, 0], aR: [0.4, 0.3, 0]}],
    [1, {turn: 0.35, look: 0.6, fR: [0.07, 0]}]]},
  ginga: {desc: 'ginga de malandro: quadril, ombros e pés alternados', dur: 1.3, loop: true, keys: [
    [0, {t: 0.02, c: 0.085, sq: 0.95, aL: MID, aR: MID, fL: [0.04, 0], fR: [0.04, 0]}],
    [0.2, {t: -0.16, px: -0.085, c: 0.04, aL: [-0.1, 0.5, 0], aR: [1.2, 1.3, 0], hd: 0.12, fL: [0.04, 0], fR: [0.04, 0.06]}],
    [0.4, {t: -0.05, px: -0.04, c: 0.095, sq: 0.94, aL: [0.3, 0.9, 0], aR: [0.7, 1.1, 0], fL: [0.04, 0], fR: [0.04, 0]}],
    [0.6, {t: 0.12, px: 0.06, c: 0.075, aL: [0.8, 1.2, 0], aR: [0.3, 0.9, 0], fL: [0.04, 0], fR: [0.04, 0]}],
    [0.8, {t: 0.16, px: 0.085, c: 0.04, aL: [1.2, 1.3, 0], aR: [-0.1, 0.5, 0], hd: -0.12, fL: [0.04, 0.06], fR: [0.04, 0]}],
    [1, {t: 0.02, c: 0.085, sq: 0.95, aL: MID, aR: MID, fL: [0.04, 0], fR: [0.04, 0]}]]},
} satisfies Record<string, Clip>;
export type ClipName = keyof typeof CLIPS;
export const CLIP_NAMES = Object.keys(CLIPS) as ClipName[];

// ---------- sampling ----------
/** natural amplitudes: small lean, little hip travel, nearly straight knees, low steps, almost no squash */
export function calm(clip: Clip, j: number): Required<Key> {
  const f = {...N, ...clip.keys[j][1]}, next = clip.keys[j + 1]?.[1].t ?? 0;
  const anti = !clip.loop && j === 1 && f.t * next < 0 ? 0.3 : 1;                    // barely any anticipation
  const lift = clip === CLIPS.corre_tela || clip === CLIPS.ginga ? 0.55 : 0.3;       // only those two need real steps
  const foot = (p: Foot): Foot => [p[0] * 0.45, p[1] * lift, (p[2] ?? 0) * 0.5];
  return {...f, t: f.t * 0.4 * anti, px: f.px * 0.22 * anti, c: f.c <= 0.012 ? f.c * 0.15 : 0.0018 + (f.c - 0.012) * 0.11,
    y: f.y * 0.4, sq: 1 + (f.sq - 1) * 0.2, hd: f.hd * 0.5, sh: f.sh * 0.5, fL: foot(f.fL), fR: foot(f.fR)};
}
const flat = (clip: Clip, j: number): number[] => { const f = calm(clip, j);
  return [f.t, f.px, f.c, f.y, f.sq, f.hd, f.tx, f.turn, f.look, f.brow, f.sh, ...f.aL, ...f.aR, f.fL[0], f.fL[1], f.fL[2] ?? 0, f.fR[0], f.fR[1], f.fR[2] ?? 0]; };
/** Catmull-Rom (Hermite) through the keys; loop clips wrap, one-shots ease in and out */
function curve(clip: Clip, s: number): number[] {
  const K = clip.keys, n = K.length;
  s = clip.loop ? ((s % 1) + 1) % 1 : Math.min(1, Math.max(0, s));
  let i = 0; while (i < n - 2 && K[i + 1][0] <= s) i++;
  const get = (j: number): [number, number[]] => {
    if (j >= 0 && j < n) return [K[j][0], flat(clip, j)];
    if (!clip.loop) { const e = j < 0 ? 0 : n - 1; return [K[e][0], flat(clip, e)]; }
    return j < 0 ? [K[n - 2][0] - 1, flat(clip, n - 2)] : [K[1][0] + 1, flat(clip, 1)];
  };
  const [s0, p0] = get(i - 1), [s1, p1] = get(i), [s2, p2] = get(i + 1), [s3, p3] = get(i + 2);
  const h = s2 - s1, u = (s - s1) / h, u2 = u * u, u3 = u2 * u;
  return p1.map((v, c) => {
    const m1 = !clip.loop && i === 0 ? 0 : (p2[c] - p0[c]) / (s2 - s0) * h, m2 = !clip.loop && i + 2 === n ? 0 : (p3[c] - v) / (s3 - s1) * h;
    return (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2[c] + (u3 - u2) * m2;
  });
}
const STANCE = 0.015, LEG = SK.T + SK.S - 0.0005;
/** feet do not use the spline (no overshoot): a planted foot stays put; a stance change is a lifted step
 *  (left foot first when both move), except in `slide` clips */
function feet(clip: Clip, s: number): [number[], number[]] {
  const K = clip.keys, n = K.length;
  s = clip.loop ? ((s % 1) + 1) % 1 : Math.min(1, Math.max(0, s));
  let i = 0; while (i < n - 2 && K[i + 1][0] <= s) i++;
  const a = flat(clip, i), b = flat(clip, i + 1), u = (s - K[i][0]) / (K[i + 1][0] - K[i][0]);
  const moves = (o: number) => !clip.slide && Math.abs(b[o] - a[o]) > 0.012, both = moves(17) && moves(20);
  const foot = (o: number, half: number) => {
    const w = !both ? u : Math.min(1, Math.max(0, u * 2 - half)), m = Math.min(1, Math.max(0, (w - 0.16) / 0.68)), e = m * m * (3 - 2 * m), v = u * u * (3 - 2 * u);
    const x = a[o] + (b[o] - a[o]) * (moves(o) ? e : v), step = moves(o) ? 0.018 * Math.sin(Math.PI * w) : 0;
    return [x, a[o + 1] + (b[o + 1] - a[o + 1]) * v + step, a[o + 2] + (b[o + 2] - a[o + 2]) * v];
  };
  return [foot(17, 0), foot(20, 1)];
}
/** leg angles [hip, knee] so the ankle lands on (footX, footY) from a hip joint at (jx, hipH); side = -1 left, +1 right */
function legIK(side: number, jx: number, hipH: number, footX: number, footY: number): [number, number] {
  const dx = side * (footX - jx), dy = footY - hipH, d = Math.min(LEG, Math.max(0.05, Math.hypot(dx, dy)));
  const A = Math.acos(Math.min(1, Math.max(-1, (SK.T * SK.T + d * d - SK.S * SK.S) / (2 * SK.T * d))));
  const B = Math.acos(Math.min(1, Math.max(-1, (SK.T * SK.T + SK.S * SK.S - d * d) / (2 * SK.T * SK.S))));
  return [Math.atan2(dx, -dy) + A, -(Math.PI - B)];
}
/** pose channels of `name` at clip time s; arms and head are sampled slightly late (follow-through) */
export function sampleClip(name: ClipName, s: number) {
  const clip: Clip = CLIPS[name];
  const b = curve(clip, s), a = curve(clip, s - 0.08 / clip.dur), h = curve(clip, s - 0.11 / clip.dur);
  const [t, px, crouch, y, sq] = b, [fL, fR] = feet(clip, s);
  const xL = -(SK.HX + STANCE + fL[0]), xR = SK.HX + STANCE + fR[0], liftL = Math.max(0, fL[1]), liftR = Math.max(0, fR[1]);
  // lower the pelvis as far as needed for both planted feet to reach the floor
  let hipH = SK.T + SK.S + SK.FH - crouch;
  for (const [side, fx, lift] of [[-1, xL, liftL], [1, xR, liftR]] as const) {
    if (lift > 0.01) continue;
    const dx = fx - (px + side * SK.HX); hipH = Math.min(hipH, SK.FH + Math.sqrt(Math.max(0.01, LEG * LEG - dx * dx)));
  }
  const [lh, lk] = legIK(-1, px - SK.HX, hipH, xL, SK.FH + liftL), [rh, rk] = legIK(1, px + SK.HX, hipH, xR, SK.FH + liftR);
  // no ankle may go under the floor: the max() ground solve in the rig keeps the longest leg planted
  return {
    px, lean: -t, y: Math.max(0, y), sq, hd: h[5], turn: b[7], look: b[8], brow: b[9], sh: a[10],
    aL: a.slice(11, 14) as Arm, aR: a.slice(14, 17) as Arm,
    lL: [lh, lk, 0, fL[2]] as [number, number, number, number], lR: [rh, rk, 0, fR[2]] as [number, number, number, number],
    hat: 0.6 * (curve(clip, s - 0.07)[3] - y) + 0.25 * (crouch - curve(clip, s - 0.07)[2]),
    hL: clip.hL ?? 'fist' as HandK, hR: clip.hR ?? 'fist' as HandK,
  };
}
