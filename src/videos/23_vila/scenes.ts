// As 68 cenas do plano v1: tempos vêm de times.json (gerado do plano); aqui ficam local, elenco, planos, props e luz.
import './cast';
import TIMES from './times.json';
export type Pr = [string, number, number, number, any?] | null;
export type Box = [number, number, number, number];
export type Sh = {u: number; box: Box; az?: number; el?: number; m?: Record<string, any>; p?: Record<string, Pr>; ov?: [string, any?][]; loc?: string; filter?: string; close?: boolean};
export type Scene = {n: number; t: number; loc: string; sh: Sh[]; cast: Record<string, any>; props?: Record<string, Pr>; ov?: [string, any?][]; night?: number; tod?: string; filter?: string};
export const SC: Scene[] = [];
const sc = (n: number, loc: string, cast: Record<string, any>, sh: Sh[], o: Partial<Scene> = {}) => SC.push({n, t: (TIMES as number[][])[n - 1][1], loc, cast, sh, ...o});
const P = (x: number, z: number, o: any = {}) => ({x, z, ...o});
/** plano a partir da fração u da cena, enquadrando a caixa (x,y,z,meia-largura) */
const s = (u: number, box: Box, rest: Partial<Sh> = {}): Sh => ({u, box, ...rest});
/** plano aberto/médio com o chão em quadro: y sai da largura */
const W = (x: number, z: number, w: number, dy = 0): Box => { const ww = w >= 0.95 ? Math.max(w, 1.25) : w; return [x, +(0.6 * ww - 0.12 + dy).toFixed(3), z, ww]; };
const sp = (k: string, x: number, y: number, z: number, w: number, o: any = {}): Pr => ['spr', x, y, z, {k, w, ...o}];
const luz = (x: number, y: number, z: number, w: number, h: number, c: string, a = 0.3, o: any = {}): Pr => ['luz', x, y, z, {w, h, d: 0.01, c, a, ...o}];
const fx = (type: string, x: number, y: number, z: number, o: any = {}): Pr => [type, x, y, z, o];
const SEPIA = 'sepia(.42) saturate(.95)', GREY = 'saturate(.55)', COLD = 'saturate(.65) hue-rotate(8deg) brightness(.96)', WARM = 'saturate(1.15) sepia(.14)', GOLD = 'sepia(.3) saturate(1.35)';

const T = 0.625;   // tampo das mesas
const xic = (x: number, z: number, o: any = {}) => sp('xicara', x, T + 0.085, z, 0.17, o);
const BENTA = {pedra: 'queixo boca pescoco mao'};

// ---------------- mirante / cozinha (1-6) ----------------
sc(1, 'mirante', {nilo: P(-0.5, -1.4, {expr: 'tired', act: 'walk', pace: 0.9})}, [
  s(0, [0, 1.0, -2.5, 4.4], {el: 24, az: 0, m: {nilo: {mv: [0.2, -0.9, 6]}}, p: {om: sp('estatua', -3.6, 0.55, 0.6, 0.55, {casca: 1})}}),
  s(0.55, W(0.1, -0.8, 1.7), {el: 11, m: {nilo: {mv: [0.6, -0.7, 4], pedra: ''}}, p: {om: sp('estatua', -1.7, 0.5, 0.2, 0.6, {casca: 1, v: 1})}}),
], {filter: GREY, tod: 'indoor'});

const coz = {faca: fx('knife', 0, T + 0.004, -0.2)};
sc(2, 'cozinha', {benta: P(0.62, -0.72, {sit: true, expr: 'neutral', act: 'idle'})}, [
  s(0, W(0, -0.5, 1.5), {p: {x: xic(0, -0.12, {asa: false}), asa: sp('asa', 0.2, T + 0.03, -0.05, 0.08)}, ov: [['tag', 'inverno passado']]}),
  s(0.5, [0.32, 0.88, -0.45, 1.02], {el: 14, m: {benta: {act: 'reach', dir: -1}}, p: {asa: null, x: xic(-0.12, -0.12, {asa: false}), cac: sp('cacos', 0.22, T + 0.045, -0.02, 0.26)}}),
], {...{props: {...coz, geada: fx('frost', 0.35, 1.5, -2.1)}}, filter: COLD});

sc(3, 'cozinha', {benta: P(0.62, -0.72, {sit: true, expr: 'surprised'}), nilo: P(-1.5, -0.95, {expr: 'worried'})}, [
  s(0, [0.35, 0.96, -0.4, 0.76], {el: 8, close: true, p: {dedo: sp('mao', 0.2, 0.86, 0.02, 0.2, {pedra: 0, manga: '#3f6a72'}), c: sp('casca', 0.156, 0.935, 0.035, 0.05), x: xic(-0.25, -0.2, {asa: false})}}),
  s(0.45, W(-0.15, -0.6, 1.4), {m: {nilo: {mv: [-1.35, -0.95, 1.6], act: 'walk'}, benta: {pedra: 'mao', expr: 'worried'}}, p: {dedo: null, c: null, x: xic(0, -0.15, {asa: false}), cac: sp('cacos', 0.36, T + 0.045, 0.0, 0.26), cola: sp('cola', -1.02, 1.55, -2.08, 0.16)}}),
], {props: {...coz, geada: fx('frost', 0.35, 1.5, -2.1)}, filter: COLD});

sc(4, 'cozinha', {benta: P(0.72, -0.72, {sit: true, expr: 'worried', pedra: 'mao'}), nilo: P(-0.62, -0.72, {expr: 'worried'})}, [
  s(0, [0.0, 0.8, 0.0, 0.42], {el: 16, close: true, m: {benta: {hide: true}, nilo: {hide: true}}, p: {m1: sp('mao', -0.22, 0.78, 0.08, 0.17, {manga: '#c08a2a'}), m2: sp('mao', 0.24, 0.78, 0.08, 0.17, {manga: '#c08a2a'}), cola: sp('cola', -0.17, 0.82, 0.1, 0.1), asa: sp('asa', 0.16, 0.8, 0.1, 0.08), x: xic(0, -0.02, {asa: false})}}),
  s(0.5, W(0.05, -0.6, 1.2), {m: {nilo: {hide: false, act: 'give', expr: 'happy'}, benta: {hide: false, expr: 'happy'}}, p: {m1: null, m2: null, cola: null, asa: null, x: xic(0.12, -0.12, {cafe: true, emenda: true}), lz: luz(0, 1.9, -2.12, 0.5, 0.5, '#ffb050', 0.18, {ball: true})}}),
], {props: {...coz}, filter: WARM});

sc(5, 'cozinha', {benta: P(0.62, -0.72, {sit: true, expr: 'sad', ...BENTA, pedra: 'mao'})}, [
  s(0, [0.0, 0.76, 0.0, 0.4], {el: 18, close: true, m: {benta: {hide: true}}, p: {x: xic(-0.16, -0.05, {cafe: false, emenda: true}), pir: sp('pires', 0.16, T + 0.04, 0.05, 0.3, {lasca: true})}}),
  s(0.45, [0.72, 1.14, -0.72, 0.76], {filter: COLD, m: {benta: {hide: false, pedra: 'pescoco queixo boca', expr: 'worried'}}, p: {cal: sp('calendario', 1.42, 1.34, -2.12, 0.56, {kind: 'seis'}), pir: sp('pires', 0.12, T + 0.04, -0.12, 0.3, {lasca: true}), x: xic(-0.15, -0.12, {emenda: true})}, ov: [['tag', 'hoje']]}),
], {props: {...coz}, filter: WARM});

sc(6, 'cozinha', {nilo: P(-1.0, -1.35, {expr: 'tired', act: 'hold'}), benta: P(0.95, -1.2, {sit: true, expr: 'closed', ...BENTA})}, [
  s(0, W(0, -0.9, 1.55), {p: {x: xic(0, -0.15, {emenda: true}), carta: sp('carta', 0.45, T + 0.09, -0.02, 0.26)}}),
  s(0.55, W(-0.05, -1.0, 1.25), {m: {nilo: {act: 'think', expr: 'sad'}}, p: {carta: sp('carta', -0.25, T + 0.1, -0.05, 0.3)}}),
], {props: {...coz}, filter: GREY, night: 0.2});

// ---------------- rua (7-9) ----------------
sc(7, 'rua', {r1: P(-0.2, -0.55, {expr: 'neutral', act: 'hold', pedra: 'mao'}), r6: P(1.55, -1.0, {sit: true, noChair: true, expr: 'closed', gray: true, pedra: 'peito joelho'})}, [
  s(0, W(-0.6, -0.8, 1.9), {az: -8, p: {jan: sp('rosto', -1.75, 1.43, -2.46, 0.36, {cara: '#fdf0e6', cab: '#5a3a24'})}}),
  s(0.5, W(0.3, -0.7, 1.35), {az: 6, p: {carta: sp('carta', 0.12, 0.66, -0.35, 0.22, {velha: true, selo: false})}}),
], {filter: GREY});

sc(8, 'rua', {r2: P(-1.55, -0.7, {expr: 'sad', view: 'side', dir: -1, pedra: 'peito'}), r5: P(-0.85, -0.7, {expr: 'angry', view: 'side', dir: 1, pedra: 'peito'}), r3: P(0.95, -0.5, {expr: 'surprised', act: 'flex'})}, [
  s(0, W(-1.2, -0.7, 1.35), {az: 0}),
  s(0.34, [0.05, 0.8, -1.2, 0.62], {close: true, az: 0, p: {obra: ['sign', 0.05, 0.92, -0.9, {w: 0.82, h: 0.42, t: 'OBRA PROMETIDA\nANO QUE VEM', bg: '#cfc7b4', fg: '#3a3440', s: 26}], pe: fx('box', 0.05, 0.36, -0.92, {w: 0.06, h: 0.72, d: 0.04, c: '#6a5a4a'}), po: sp('nevoa', 0.05, 0.75, -1.1, 0.9, {col: 'rgba(170,160,140,.35)'})}}),
  s(0.67, W(0.1, -0.6, 1.75), {m: {r3: {pedra: 'cotovelo'}, r2: {hide: true}, r5: {hide: true}}}),
], {filter: GREY});

sc(9, 'rua', {r5: P(0.0, -0.95, {sit: true, noChair: true, expr: 'worried', pedra: 'joelho'})}, [
  s(0, W(0, -0.95, 1.3), {ov: [['tag', 'séculos depois']], m: {r5: {pedra: 'joelho'}}}),
  s(0.3, W(0, -0.95, 1.25), {filter: 'saturate(.4)', m: {r5: {pedra: 'joelho mao', gray: true}}, p: {est: fx('season', 0, 0, 0, {v: 1})}}),
  s(0.6, [0.0, 1.12, -0.95, 0.55], {close: true, filter: 'saturate(.15)', m: {r5: {pedra: 'joelho mao testa peito', expr: 'shock'}}, p: {est: fx('season', 0, 0, 0, {v: 2})}}),
], {filter: GREY});

// ---------------- praça (10) ----------------
sc(10, 'praca', {r4: P(1.35, -0.3, {expr: 'fake', act: 'give', view: 'side', dir: -1})}, [
  s(0, W(0, -1.2, 2.5, -0.2), {el: 10, az: 0, p: {st: sp('estatua', 0.55, 0.62, -0.35, 0.64, {casca: 1}), ca: fx('scarf', 0.55, 0.75, -0.3)}}),
  s(0.5, W(0.9, -0.3, 1.05), {az: 0, m: {r4: {talk: true}}, p: {st: sp('estatua', 0.55, 0.62, -0.35, 0.64, {casca: 1}), c: sp('casca', 0.69, 0.72, -0.3, 0.16), c2: sp('casca', 0.42, 0.45, -0.3, 0.12)}}),
], {filter: GREY});

// ---------------- depósito de carvão (11-13) ----------------
const rain = fx('rain', 0, 0, -0.2);
sc(11, 'carvao', {benta: P(-0.95, -0.7, {expr: 'surprised', dir: -1, act: 'hold', tool: 'lampiao', pedra: 'cotovelo'})}, [
  s(0, W(0.0, -0.6, 1.45), {el: 5, ov: [['tag', '61 anos antes']], p: {beb: sp('bebe', 0.2, 0.43, -0.15, 0.3, {chora: true})}}),
  s(0.55, W(-0.3, -0.55, 1.05), {m: {benta: {expr: 'sad'}}}),
], {props: {rain, cesto: fx('basket', 0.2, 0, -0.2)}, filter: COLD, night: 0.55});

sc(12, 'carvao', {benta: P(-0.55, -0.75, {expr: 'surprised', act: 'reach', pedra: 'cotovelo'})}, [
  s(0, [0.05, 0.7, -0.45, 1.1], {close: true, el: 10, p: {beb: sp('bebe', 0.3, 0.44, -0.1, 0.32, {chora: false})}}),
  s(0.55, W(0.0, -0.5, 1.15), {el: 8, m: {benta: {pedra: '', expr: 'shock'}}, p: {beb: sp('bebe', 0.25, 0.43, -0.2, 0.3), las: sp('lasca', 0.62, 0.07, 0.3, 0.4)}, ov: [['white', '0.25']]}),
], {props: {rain, cesto: fx('basket', 0.3, 0, -0.2)}, filter: COLD, night: 0.5});

sc(13, 'carvao', {benta: P(-0.2, -0.45, {expr: 'happy', act: 'carry', tears: 'clear'})}, [
  s(0, [-0.2, 0.9, -0.45, 0.74], {el: 4, close: true, p: {beb: sp('bebe', -0.2, 0.72, -0.28, 0.3)}}),
  s(0.55, W(0.1, -0.45, 1.15), {m: {benta: {expr: 'closed', talk: true}}, p: {las: sp('lasca', 0.95, 0.07, 0.3, 0.4)}}),
], {props: {rain, cesto: fx('basket', 0.8, 0, -0.25), porta: luz(-1.55, 0.85, -2.3, 0.7, 1.6, '#ffc870', 0.55)}, filter: 'saturate(.9) sepia(.12)', night: 0.35});

// ---------------- oficina, infância (14-16) ----------------
const lasc = {l1: sp('lasca', -0.9, 0.05, 0.3, 0.14), l2: sp('lasca', 0.4, 0.05, 0.45, 0.1)};
sc(14, 'oficina', {nilo5: P(0.0, -0.35, {expr: 'surprised', sweat: true}), benta: P(1.15, -1.1, {expr: 'happy', act: 'write'})}, [
  s(0, W(-0.3, -0.8, 1.75), {el: 4, ov: [['tag', 'infância']]}),
  s(0.55, W(-0.1, -0.4, 0.85), {el: 4, m: {nilo5: {expr: 'grin', act: 'rub'}, benta: {hide: true}}}),
], {filter: WARM});

sc(15, 'oficina', {nilo5: P(-0.25, -0.2, {expr: 'happy'}), benta: P(0.6, -0.75, {expr: 'happy', act: 'hold', tool: 'xicara'})}, [
  s(0, W(0.15, -0.4, 1.0), {el: 16, p: lasc}),
  s(0.5, [0.1, 0.95, -0.8, 1.65], {el: -2, m: {nilo5: {expr: 'surprised'}}}),
], {props: {goteira: fx('drip', 0, 0, -1.6)}, filter: 'saturate(.95)'});

sc(16, 'oficina', {nilo7: P(-0.9, -0.9, {sit: true, noChair: true, plat: -0.1, expr: 'sad', scar: true}), nilo20: P(0.45, -0.7, {hide: true, expr: 'worried'}), r3: P(1.15, -0.75, {hide: true, expr: 'happy'}), r8: P(1.8, -0.7, {hide: true, expr: 'happy'}), benta: P(-1.75, -1.2, {expr: 'happy'})}, [
  s(0, W(-1.05, -0.9, 1.15), {ov: [['tag', 'aos 7 anos']], p: {deg: fx('box', -0.9, 0.16, -0.95, {w: 0.55, h: 0.32, d: 0.35, c: '#8a5a36'}), bat: fx('marks', -0.15, 0, -1.3, {n: 3})}}),
  s(0.5, W(0.75, -0.7, 1.45), {ov: [['tag', 'aos 20 anos']], m: {nilo7: {hide: true}, benta: {hide: true}, nilo20: {hide: false, act: 'think'}, r3: {hide: false}, r8: {hide: false}}, p: {deg: null, bat: fx('marks', -0.35, 0, -1.2, {n: 8})}}),
], {filter: GOLD});

// ---------------- sótão e rio (17-18) ----------------
sc(17, 'sotao', {nilo40: P(-0.5, -0.6, {expr: 'worried', act: 'rub', sit: true}), nilo5: P(-0.3, -0.8, {hide: true, sit: true, noChair: true, plat: 0.1, expr: 'surprised'}), benta: P(0.75, -0.7, {hide: true, sit: true, expr: 'happy'})}, [
  s(0, [-0.5, 1.12, -0.6, 0.6], {ov: [['tag', 'aos 40 anos']]}),
  s(0.45, W(0.1, -0.7, 1.3), {ov: [['tag', 'toda noite']], m: {nilo40: {hide: true}, nilo5: {hide: false}, benta: {hide: false, talk: true, act: 'talk'}}}),
], {night: 0.45});

const rio = {n1: sp('nevoa', -2.2, 0.8, -3.0, 2.6), n2: sp('nevoa', 1.9, 1.0, -3.5, 3.0), barco: sp('barco', 0.0, 0.2, 0.12, 1.9), lant: sp('lampiao', 0.82, 0.55, 0.0, 0.26), lz: luz(0.82, 0.55, -0.05, 0.6, 0.6, '#ffc040', 0.18, {ball: true})};
sc(18, 'rio', {barq: P(-0.1, -0.1, {plat: -0.05, expr: 'neutral', act: 'sweep'})}, [
  s(0, [0, 0.75, -0.3, 1.55], {el: 9, p: {remo: sp('remo', -0.75, 0.45, 0.2, 0.2, {rot: -0.7})}}),
  s(0.55, [0.35, 0.8, 0.0, 1.15], {el: 16, m: {barq: {expr: 'surprised', act: 'idle'}}, p: {an: fx('ripple', 1.15, 0.02, 0.6)}, ov: [['title', '"Amanhã eu conto o resto."']]}),
], {props: {...rio}, night: 0.45, filter: 'saturate(.8) brightness(.92)'});

// ---------------- quarto de Benta, presente (19) ----------------
const poltrona = {pol: fx('armchair', 0.75, 0, -0.85)};
const B_Q = (o: any = {}) => P(0.75, -0.82, {sit: true, noChair: true, expr: 'sad', ...BENTA, ...o});
sc(19, 'quartoB', {nilo: P(-0.65, -0.7, {sit: true, expr: 'sad'}), benta: B_Q({pedra: 'pescoco mao'})}, [
  s(0, W(0, -0.8, 1.4), {ov: [['tag', 'hoje']]}),
  s(0.55, [0.75, 1.1, -0.82, 0.68], {close: true, m: {benta: {pedra: 'pescoco mao queixo', expr: 'closed'}}}),
], {props: {...poltrona}, night: 0.3});

// ---------------- rua ensolarada (20) ----------------
sc(20, 'ruaSol', {nilo5: P(0.0, -0.3, {expr: 'grin', act: 'risada'}), r2: P(-1.3, -0.8, {expr: 'happy', act: 'cheer', pedra: ''}), r5: P(1.35, -0.8, {expr: 'surprised', act: 'bounce'})}, [
  s(0, W(0, -0.6, 1.75), {el: 9, ov: [['tag', 'infância']]}),
  s(0.5, W(0, -0.5, 1.4), {m: {r2: {act: 'bounce'}, r5: {act: 'cheer', expr: 'happy'}}}),
], {props: {lf: fx('debris', 0, 0, 0.45, {n: 26, x: 1.9}), fall: fx('fall', 0, 1.3, -0.95, {x: 1.7})}, filter: 'saturate(1.35) brightness(1.05)'});

// ---------------- conselho (21-23) ----------------
const conselheiros = (o: any = {}) => ({cons1: P(-1.6, -1.75, {sit: true, expr: 'neutral', ...o}), cons2: P(-0.85, -1.75, {sit: true, expr: 'smug', ...o}), cons3: P(0.95, -1.75, {sit: true, expr: 'neutral', ...o}), tes: P(1.7, -1.75, {sit: true, expr: 'neutral', ...o})});
sc(21, 'conselho', {aurelio: P(0.05, -1.78, {expr: 'smug', pedra: 'queixo'}), ...conselheiros()}, [
  s(0, W(0, -1.6, 2.0), {el: 9, az: 0, ov: [['tag', 'anos atrás']], p: {ag: sp('agenda', 0.0, 0.93, 0.3, 0.42, {t: 'HORÁRIOS'})}}),
  s(0.55, [0.05, 1.12, -1.78, 0.62], {az: 0, close: true, m: {aurelio: {act: 'present', talk: true}, cons1: {hide: true}, cons2: {hide: true}, cons3: {hide: true}, tes: {hide: true}}, p: {ag: null}}),
], {filter: WARM});

sc(22, 'conselho', {nilo40: P(0.0, -0.15, {sit: true, expr: 'neutral'}), aurelio: P(-1.15, -0.5, {expr: 'happy', act: 'reach', pedra: 'mao queixo'}), esposa: P(1.2, -0.35, {expr: 'happy', act: 'present', pedra: 'peito'})}, [
  s(0, W(-0.55, -0.4, 1.15), {ov: [['tag', 'terça']], m: {esposa: {hide: true}}}),
  s(0.36, W(0.6, -0.3, 1.15), {ov: [['tag', 'quinta']], m: {esposa: {hide: false}, aurelio: {hide: true}}}),
  s(0.68, W(0, -0.3, 1.55), {m: {aurelio: {hide: false, pedra: 'queixo'}, esposa: {pedra: ''}}, p: {deb: fx('debris', 0, 0, 0.35, {n: 9, big: 1, x: 1.3}), fall: fx('fall', 0, 1.0, 0.1, {x: 1.2, n: 8})}}),
], {filter: WARM});

sc(23, 'conselho', {nilo: P(0.0, -0.15, {sit: true, expr: 'tired'}), aurelio: P(-1.15, -0.5, {expr: 'neutral', pedra: 'queixo'}), tes: P(1.15, -0.55, {expr: 'neutral', act: 'write'})}, [
  s(0, W(0, -0.3, 1.55), {p: {prato: sp('pratinho', 0.45, 0.68, 0.45, 0.48, {farelo: true}), pe: fx('box', 0.45, 0.28, 0.33, {w: 0.3, h: 0.56, d: 0.3, c: '#4a2416'})}, ov: [['tag', 'um ano depois']]}),
  s(0.45, W(0, -0.3, 1.55), {p: {prato: sp('pratinho', 0.45, 0.68, 0.45, 0.48)}}),
  s(0.7, W(-0.6, -0.4, 1.15), {m: {aurelio: {act: 'shrug', talk: true}, tes: {hide: true}}, p: {prato: null, pe: null}}),
], {filter: 'saturate(.7) brightness(.9) sepia(.2)'});

// ---------------- mina (24-25) ----------------
const leito = {leito: fx('slab', 0.15, 0, -0.95)};
const deitado = (o: any = {}) => P(0.75, -0.9, {plat: 0.72, roll: Math.PI / 2, expr: 'closed', gaze: 'cam', ...o});
sc(24, 'mina', {nilo: deitado({hide: true})}, [
  s(0, [-1.45, 1.35, -1.6, 1.6], {el: 4, p: {cage: fx('cage', -1.7, 1.2, -1.7, {desce: 1.1})}}),
  s(0.5, [0.15, 0.95, -1.0, 1.55], {el: 12, m: {nilo: {hide: false}}, p: {cage: fx('cage', -1.9, 0.0, -1.8), term: fx('thermo', 1.65, 1.35, -2.3)}}),
], {props: {...leito}, filter: COLD, ov: [['tag', 'a proposta']]});

sc(25, 'mina', {nilo: deitado(), cons2: P(-1.55, -0.75, {expr: 'smug', act: 'idle'})}, [
  s(0, [-0.1, 0.95, -0.9, 1.55], {el: 10, p: {cal: sp('calendario', 1.45, 1.55, -2.32, 0.8, {kind: 'x', n: 4, t: 'ANO 1'})}}),
  s(0.35, [-0.1, 0.95, -0.9, 1.55], {el: 10, m: {cons2: {act: 'reach'}}, p: {cal: sp('calendario', 1.45, 1.55, -2.32, 0.8, {kind: 'x', n: 12, t: 'ANO 300'}), gel: fx('frost', 0.15, 0.62, -0.62, {w: 1.5, h: 0.15}), pulso: luz(0.15, 0.95, -1.3, 2.0, 2.0, '#fff4c0', 0.12, {ball: true})}}),
  s(0.7, [0.3, 0.9, -0.9, 1.15], {el: 14, m: {cons2: {hide: true}}, p: {cal: sp('calendario', 1.15, 1.45, -2.32, 0.7, {kind: 'x', n: 20, t: 'ANO 500?'}), pulso: null}}),
], {props: {...leito, porta: fx('irondoor', 2.2, 0, -2.3)}, filter: COLD});

// ---------------- conselho (26-27) ----------------
sc(26, 'conselho', {nilo: P(-0.95, -0.4, {expr: 'worried'}), aurelio: P(0.95, -0.45, {expr: 'grin', act: 'talk', talk: true, pedra: 'queixo'})}, [
  s(0, W(0, -0.45, 1.45), {p: {mapa: sp('mapa', 0.0, 0.9, -1.0, 0.78)}}),
  s(0.45, [0.95, 1.08, -0.45, 0.5], {close: true, p: {po: fx('fall', 1.0, 0.95, -0.35, {x: 0.14, n: 7, small: 1})}}),
  s(0.75, W(0, -0.45, 1.3), {m: {aurelio: {act: 'present'}, nilo: {expr: 'surprised'}}}),
], {props: {lz: luz(0, 0.3, -1.1, 1.6, 0.4, '#ffd040', 0.14)}, filter: GOLD});

sc(27, 'conselho', {nilo: P(-0.8, -0.4, {expr: 'worried'}), aurelio: P(0.8, -0.45, {expr: 'neutral', act: 'think', pedra: 'queixo'})}, [
  s(0, [-0.8, 1.06, -0.4, 0.52], {close: true, m: {nilo: {talk: true}}}),
  s(0.3, [0.8, 1.06, -0.45, 0.52], {close: true, m: {nilo: {talk: false}, aurelio: {expr: 'closed'}}}),
  s(0.55, [0.8, 1.2, -0.45, 0.66], {close: true, m: {aurelio: {talk: true, act: 'idle', expr: 'smug'}}, ov: [['title', '"Assim que possível."']]}),
  s(0.75, [0.8, 1.1, -0.45, 0.46], {close: true, m: {aurelio: {talk: false, pedra: 'queixo boca', expr: 'worried'}}}),
], {filter: 'saturate(.85) sepia(.15)'});

// ---------------- quarto de Nilo (28) ----------------
const leitoN = {cama: fx('bed', 0.0, 0, -0.95), trav: fx('box', 0.68, 0.6, -0.9, {w: 0.46, h: 0.2, d: 0.5, c: '#f4f0e8'})};
sc(28, 'quartoN', {nilo: P(0.55, -0.9, {plat: 0.76, roll: Math.PI / 2, expr: 'tired', gaze: 'cam'})}, [
  s(0, [0, 0.9, -1.0, 1.55], {el: 24}),
  s(0.45, [-0.35, 0.82, -0.9, 0.85], {el: 20, m: {nilo: {expr: 'worried'}}}),
  s(0.72, [1.2, 0.85, -1.1, 0.85], {el: 10, close: true, m: {nilo: {hide: true}}, p: {rec: sp('receita', 1.45, 0.78, -0.85, 0.42)}}),
], {props: {...leitoN, cad: fx('chair', 1.45, 0, -1.1), rec: sp('receita', 1.45, 0.65, -0.95, 0.3), vela: sp('vela', 1.75, 0.6, -1.0, 0.14), lua: luz(-1.5, 1.5, -2.12, 1.0, 0.9, '#8ab0ff', 0.25)}, night: 0.55});

// ---------------- quarto de Benta, caderno (29-32) ----------------
const lamp = {mz: fx('sidetable', 0.05, 0, -1.0), lp: sp('lampiao', 0.05, 0.78, -1.0, 0.28)};
const N_Q = (o: any = {}) => P(-0.65, -0.7, {sit: true, expr: 'neutral', ...o});
sc(29, 'quartoB', {nilo: N_Q({act: 'write'}), benta: B_Q({expr: 'closed'})}, [
  s(0, W(0, -0.8, 1.35), {p: {cad: sp('caderno', -0.5, 0.72, -0.45, 0.42, {p: 'capa'})}}),
  s(0.4, [0, 1.05, -0.2, 0.62], {el: 8, filter: SEPIA, close: true, m: {nilo: {hide: true}, benta: {hide: true}}, p: {cad: sp('caderno', 0, 1.02, 0.1, 1.05, {p: 'dente'})}}),
  s(0.72, W(-0.2, -0.75, 1.3), {m: {nilo: {hide: false}, benta: {hide: false, expr: 'happy'}}, p: {cad: sp('caderno', -0.5, 0.72, -0.45, 0.46, {p: 'dente'})}}),
], {props: {...poltrona, ...lamp}, filter: WARM, night: 0.25});

sc(30, 'quartoB', {nilo: N_Q({act: 'cover', expr: 'closed'}), benta: B_Q({expr: 'closed'})}, [
  s(0, [0, 1.05, -0.2, 0.62], {el: 8, filter: SEPIA, close: true, m: {nilo: {hide: true}, benta: {hide: true}}, p: {cad: sp('caderno', 0, 1.02, 0.1, 1.05, {p: 'abraco'})}}),
  s(0.5, W(0.0, -0.75, 1.15, 0.05), {m: {nilo: {hide: false}, benta: {hide: false}}, p: {cad: sp('caderno', -0.2, 0.55, -0.35, 0.34, {p: 'abraco'})}}),
], {props: {...poltrona, ...lamp}, filter: WARM, night: 0.25});

sc(31, 'quartoB', {nilo: N_Q({view: 'back', x: -0.95, z: -0.35, act: 'idle'}), benta: B_Q({expr: 'neutral'})}, [
  s(0, W(-0.1, -0.6, 1.3), {az: -8, p: {cad: sp('caderno', -0.4, 0.86, -0.3, 0.62, {p: 'setas'}), cal: sp('calendario', 1.5, 1.4, -2.13, 0.6, {kind: 'tq', t: 'TERÇA·QUINTA'})}}),
  s(0.5, [0.1, 1.05, -0.2, 0.62], {el: 8, close: true, m: {nilo: {hide: true}, benta: {hide: true}}, p: {cad: sp('caderno', 0.1, 1.02, 0.1, 1.08, {p: 'setas'}), lz: luz(0.1, 1.02, 0.05, 1.3, 0.8, '#fff4d0', 0.12, {ball: true})}}),
  s(0.75, W(0.0, -0.7, 1.35), {m: {nilo: {hide: false}, benta: {hide: false, expr: 'surprised'}}, p: {lz: null, cad: sp('caderno', -0.4, 0.86, -0.3, 0.55, {p: 'setas'})}}),
], {props: {...poltrona, ...lamp}, night: 0.2});

sc(32, 'quartoB', {nilo: N_Q({expr: 'angry', act: 'idle'}), benta: B_Q({expr: 'worried'})}, [
  s(0, [-0.65, 1.14, -0.7, 0.55], {close: true, p: {cad: sp('caderno', -0.95, 0.72, -0.4, 0.34, {p: 'mina'})}}),
  s(0.4, W(-0.1, -0.8, 1.25, 0.05), {m: {nilo: {act: 'give'}}, p: {cad: sp('caderno', -0.65, 0.55, -0.35, 0.36, {p: 'capa'}), carta: sp('carta', -0.08, 0.82, -0.6, 0.28), fogo: sp('chama', 0.0, 0.83, -0.55, 0.18)}}),
  s(0.72, [-0.65, 1.14, -0.7, 0.55], {close: true, m: {nilo: {act: 'idle', talk: false}}, p: {carta: null, fogo: null}}),
], {props: {...poltrona, ...lamp, lz: luz(0.05, 0.9, -1.1, 1.0, 1.0, '#ff9030', 0.16, {ball: true})}, filter: 'contrast(1.12) saturate(1.1)', night: 0.35});

// ---------------- praça à noite (33) ----------------
sc(33, 'praca', {nilo: P(-0.2, -0.2, {expr: 'worried', act: 'present'})}, [
  s(0, [0, 0.8, -3.6, 3.6], {el: 26, az: 0, m: {nilo: {hide: true}}}),
  s(0.4, [-0.2, 0.75, -0.2, 0.55], {el: 16, close: true, m: {nilo: {hide: true}}, p: {m1: sp('mao', -0.42, 0.72, 0.1, 0.26, {manga: '#c08a2a'}), m2: sp('mao', 0.02, 0.72, 0.1, 0.26, {manga: '#c08a2a'})}}),
  s(0.65, W(-0.2, -0.3, 1.2), {m: {nilo: {hide: false, expr: 'sad'}}, p: {m1: null, m2: null}}),
], {night: 0.75});

// ---------------- oficina fria (34-36) ----------------
sc(34, 'oficinaFria', {nilo: P(-1.15, -0.55, {expr: 'surprised', act: 'think'})}, [
  s(0, [0.0, 0.94, -1.2, 1.75], {el: 0}),
  s(0.55, [-0.35, 0.86, -0.9, 1.5], {el: 0, m: {nilo: {act: 'point', pointUp: true, expr: 'happy'}}}),
], {filter: 'saturate(.8) sepia(.18)'});

sc(35, 'praca', {r1: P(-1.2, -0.5, {expr: 'closed', act: 'slump'}), r4: P(1.15, -0.4, {expr: 'tired', act: 'slump'}), r6: P(0.2, -0.9, {expr: 'closed', act: 'slump'}), nilo: P(0.2, -0.4, {hide: true, expr: 'surprised'})}, [
  s(0, [0.0, 0.96, -1.6, 2.1], {el: 2, az: 0, p: {torre: fx('tower', 0.0, 0, -3.4), sino: sp('sino', 0.0, 2.15, -3.05, 0.6)}}),
  s(0.55, [0.2, 1.06, -0.4, 0.55], {loc: 'oficinaFria', close: true, m: {r1: {hide: true}, r4: {hide: true}, r6: {hide: true}, nilo: {hide: false}}, p: {torre: null, sino: null}}),
], {filter: GREY});

sc(36, 'oficina', {nilo: P(-1.35, -0.6, {hide: true, expr: 'neutral'})}, [
  s(0, [0.0, 1.0, -0.35, 0.78], {el: 12, p: {giz: sp('sinoDes', 0.05, 1.02, -0.3, 0.85), m: sp('mao', -0.55, 0.78, -0.15, 0.22, {manga: '#c08a2a'}), fio: sp('fio', 0.1, 0.82, -0.1, 0.4)}}),
  s(0.6, W(-0.45, -0.5, 1.25), {m: {nilo: {hide: false, act: 'write', expr: 'worried'}}, p: {m: null, fio: null, giz: sp('sinoDes', -0.1, 0.9, -0.3, 0.8)}}),
], {props: {banc: fx('bench3', 0.0, 0, -0.45), lp: sp('lampiao', 0.75, 0.8, -0.35, 0.24)}, filter: WARM, night: 0.25});

sc(37, 'arquivo', {cons1: P(-0.3, -0.7, {expr: 'neutral', act: 'write', pedra: 'mao'}), cons3: P(-1.6, -1.2, {expr: 'smug', act: 'idle'})}, [
  s(0, W(-0.2, -1.0, 1.7), {az: 0, p: {livro: sp('caderno', -0.2, 0.66, -0.3, 0.44, {p: 'x'})}}),
  s(0.55, W(-0.2, -0.6, 1.0), {m: {cons1: {pedra: 'mao cotovelo', expr: 'worried'}, cons3: {hide: true}}}),
], {props: {mz: fx('table', -0.2, 0, -0.35, {w: 0.9})}, filter: 'saturate(.65) brightness(.95)'});

sc(38, 'oficinaFria', {nilo: P(-0.3, -0.5, {view: 'back', act: 'idle'})}, [
  s(0, W(-0.4, -1.0, 1.75), {az: 0, ov: [['tag', 'três noites']]}),
  s(0.4, W(-0.3, -0.5, 1.05), {m: {nilo: {view: 'auto', act: 'cover', expr: 'tired'}}, p: {lenco: sp('lenco', -0.33, 0.78, -0.3, 0.2)}}),
  s(0.7, [1.45, 0.95, -1.0, 0.7], {close: true, m: {nilo: {hide: true}}, p: {lenco: null}}),
], {props: {v1: sp('vela', 1.2, 0.86, -1.0, 0.18), v2: sp('vela', 1.45, 0.86, -1.0, 0.18), v3: sp('vela', 1.7, 0.86, -1.0, 0.18), mz: fx('table', 1.45, 0, -1.02, {w: 0.85}), carv: fx('coal', -1.55, 0, -1.3, {s: 0.55}), giz: sp('sinoDes', 0.6, 1.5, -2.52, 0.8)}, filter: 'saturate(.7) brightness(.9)'});

// ---------------- quarto de Benta, a recusa (39-41) ----------------
const Q_MAX = {pedra: 'queixo boca pescoco mao'};
sc(39, 'quartoB', {benta: B_Q({x: 0.3, tears: 'clear', ...Q_MAX}), nilo: P(-1.4, -0.75, {hide: false, expr: 'worried'})}, [
  s(0, W(0.3, -0.82, 1.1, 0.05), {az: 0, m: {nilo: {hide: true}}}),
  s(0.45, W(-0.2, -0.75, 1.3), {az: 0, m: {nilo: {hide: false, sit: true, noChair: true, plat: -0.2, mv: [-0.55, -0.7, 1.2]}, benta: {expr: 'shock', talk: true}}}),
], {props: {pol: fx('armchair', 0.3, 0, -0.85), lp: sp('lampiao', 1.45, 0.78, -1.0, 0.28), mz: fx('sidetable', 1.45, 0, -1.0), carv: fx('coal', 1.85, 0, -1.95, {s: 0.4})}, night: 0.25, filter: 'sepia(.12)'});

sc(40, 'quartoB', {nilo: P(-0.3, -0.5, {view: 'side', dir: 1, expr: 'closed', }), benta: P(0.3, -0.5, {view: 'side', dir: -1, expr: 'sad', tears: 'clear', ...Q_MAX})}, [
  s(0, W(0, -0.5, 1.0, 0.05), {az: 0, m: {benta: {talk: true}}}),
  s(0.45, [0, 1.1, -0.5, 0.74], {az: 0, close: true, m: {benta: {talk: false, expr: 'closed'}, nilo: {x: -0.27}}}),
], {props: {lz: luz(-1.1, 1.3, -2.12, 0.9, 0.9, '#ffb050', 0.25, {ball: true}), lz2: luz(1.1, 1.3, -2.12, 0.9, 0.9, '#6a90ff', 0.18, {ball: true})}, night: 0.2});

sc(41, 'quartoB', {nilo: N_Q({expr: 'sad', act: 'talk', talk: true}), benta: B_Q({...Q_MAX})}, [
  s(0, W(0, -0.78, 1.25), {p: {x: sp('xicara', 0.75, 0.62, -0.45, 0.17, {emenda: true})}}),
  s(0.5, [0.75, 1.08, -0.82, 0.78], {m: {nilo: {talk: false}, benta: {expr: 'closed', tears: 'clear'}}, p: {x: sp('xicara', 0.75, 0.66, -0.45, 0.2, {emenda: true})}}),
], {props: {pol: fx('armchair', 0.75, 0, -0.85), lp: sp('lampiao', -1.6, 0.78, -1.0, 0.28), mz: fx('sidetable', -1.6, 0, -1.0)}, night: 0.25, filter: WARM});

// ---------------- as três noites (42-48) ----------------
const portaB = (x: number, z = -2.3) => ({pq: fx('doorway', x, 0, -2.55), pol: fx('armchair', x, 0, z)});
const B_P = (x: number, o: any = {}) => P(x, -2.25, {sit: true, noChair: true, expr: 'worried', ...BENTA, ...o});
sc(42, 'oficinaFria', {nilo: P(-1.05, -0.9, {expr: 'neutral', act: 'hold'}), benta: B_P(0.85)}, [
  s(0, W(-0.35, -1.1, 1.65), {filter: 'brightness(.75) saturate(.8) hue-rotate(15deg)', p: {fos: sp('vela', -0.93, 0.9, -0.8, 0.07)}}),
  s(0.55, W(-0.35, -1.1, 1.65), {loc: 'oficina', filter: 'sepia(.25) saturate(1.4)', m: {nilo: {expr: 'happy'}}, p: {fos: null}, ov: [['white', '0.5']]}),
], {night: 0.3, props: {...portaB(0.85)}});

sc(43, 'oficina', {nilo: P(-1.0, -0.8, {expr: 'tired', sweat: true, act: 'sweep'}), benta: B_P(0.95)}, [
  s(0, W(-0.35, -1.1, 1.65), {ov: [['tag', '1ª noite']]}),
  s(0.38, [-0.2, 0.78, 0.0, 0.42], {close: true, el: 14, m: {nilo: {hide: true}, benta: {hide: true}}, p: {m1: sp('mao', -0.38, 0.76, 0.1, 0.22, {bolha: 1, manga: '#c08a2a'}), m2: sp('mao', -0.02, 0.76, 0.1, 0.22, {bolha: 1, manga: '#c08a2a'})}}),
  s(0.66, [-1.15, 1.05, -0.8, 0.68], {close: true, m: {nilo: {hide: false, act: 'idle'}, benta: {hide: false}}, p: {m1: null, m2: null}}),
], {props: {...portaB(0.95), v1: sp('vela', 1.75, 0.86, -1.0, 0.16, {on: false}), v2: sp('vela', 1.95, 0.86, -1.0, 0.16), v3: sp('vela', 2.15, 0.86, -1.0, 0.16)}, filter: 'sepia(.3) saturate(1.45)', night: 0.2});

sc(44, 'oficina', {nilo: P(-0.45, -0.75, {sit: true, expr: 'tired', sweat: true, act: 'cover'}), benta: B_P(1.0)}, [
  s(0, W(-0.25, -1.1, 1.65), {ov: [['tag', '2ª noite']], p: {len: sp('lenco', -0.48, 0.82, -0.5, 0.24), fum: fx('smoke', -0.9, 1.3, -1.6)}}),
  s(0.4, W(-0.45, -0.75, 1.25), {m: {nilo: {act: 'idle', expr: 'worried'}}, p: {len: sp('lenco', -0.3, 0.55, -0.45, 0.24)}}),
  s(0.7, [1.0, 1.12, -2.25, 0.8], {m: {nilo: {hide: true}, benta: {expr: 'sad'}}, p: {len: null, fum: null}}),
], {props: {...portaB(1.0), cadi: fx('crucible', -1.45, 0.55, -1.2), v1: sp('vela', 1.85, 0.86, -1.0, 0.16, {on: false}), v2: sp('vela', 2.05, 0.86, -1.0, 0.16, {on: false}), v3: sp('vela', 2.25, 0.86, -1.0, 0.16)}, filter: 'sepia(.35) saturate(1.3) brightness(.92)', night: 0.25});

sc(45, 'oficina', {nilo: P(-0.05, -0.75, {expr: 'tired', sweat: true, act: 'pull', view: 'front'}), benta: B_P(1.0, {hide: false})}, [
  s(0, W(-0.3, -1.0, 1.65), {ov: [['tag', '3ª noite']], p: {cadi: fx('crucible', -0.85, 0.75, -1.0, {cheio: 1}), alav: fx('box', -0.65, 0.78, -0.8, {w: 0.45, h: 0.06, d: 0.06, c: '#6a6a74', rot: [0, 0, -0.25]})}}),
  s(0.5, W(0.9, -1.4, 1.5, -0.05), {m: {nilo: {act: 'idle', expr: 'surprised', view: 'auto'}}, p: {porta: fx('streetdoor', 2.3, 0, -2.5, {sombra: 1})}}),
], {props: {...portaB(1.0), porta: fx('streetdoor', 2.3, 0, -2.5), cadi: fx('crucible', -0.85, 0.75, -1.0, {cheio: 1}), v1: sp('vela', 1.75, 0.2, -0.9, 0.12, {on: false}), v2: sp('vela', 1.92, 0.2, -0.9, 0.12, {on: false}), v3: sp('vela', 2.09, 0.2, -0.9, 0.12, {on: false})}, filter: 'sepia(.25) saturate(1.3) brightness(.92)', night: 0.25});

sc(46, 'oficina', {nilo: P(-0.95, -0.6, {view: 'back', act: 'idle'}), aurelio: P(1.55, -1.35, {expr: 'worried', act: 'tired', pedra: 'joelho pe queixo'})}, [
  s(0, W(0.2, -1.0, 1.7), {el: 4, m: {aurelio: {mv: [0.85, -0.85, 3.5], act: 'tiredWalk', view: 'front'}}}),
  s(0.55, W(0.15, -0.8, 1.4), {el: 4, m: {nilo: {view: 'auto', expr: 'surprised'}, aurelio: {act: 'tired', view: 'auto', expr: 'sad'}}}),
], {props: {porta: fx('streetdoor', 1.75, 0, -2.5, {chuva: 1, aberta: 1}), sulco: fx('groove', 1.3, 0.008, -0.7), chuva: fx('rain', 1.75, 0, -2.45, {x: 0.55, n: 30})}, filter: 'saturate(.95)', night: 0.3});

sc(47, 'praca', {filha: P(0.0, -0.45, {expr: 'sad', gray: true, pedra: 'peito joelho mao pe testa'}), aurelio: P(1.35, -0.3, {hide: true, expr: 'sad', act: 'reach', view: 'side', dir: -1, pedra: 'queixo'})}, [
  s(0, W(0, -0.7, 1.35), {ov: [['tag', 'há 112 anos']], p: {mus: sp('musgo', 0.0, 0.5, -0.3, 0.46), mus2: sp('musgo', -0.05, 0.12, -0.3, 0.4)}}),
  s(0.45, W(0.65, -0.35, 1.0), {m: {aurelio: {hide: false}}}),
  s(0.75, [1.35, 1.1, -0.3, 0.55], {close: true, m: {aurelio: {view: 'auto', act: 'idle', tears: 'clear'}, filha: {hide: true}}, p: {mus: null, mus2: null}}),
], {filter: 'sepia(.35) saturate(.6) hue-rotate(160deg)'});

sc(48, 'oficina', {nilo: P(-0.75, -0.55, {expr: 'tired', sweat: true, act: 'pull', view: 'front'}), aurelio: P(1.15, -0.6, {expr: 'angry', sweat: true, act: 'reach', dir: -1, pedra: 'queixo joelho'}), benta: B_P(0.4, {expr: 'shock'})}, [
  s(0, W(0, -0.9, 1.55), {p: {cadi: fx('crucible', -0.12, 0.75, -0.8, {cheio: 1, vira: 1})}}),
  s(0.45, [0, 0.62, -0.7, 0.8], {close: true, el: 18, m: {nilo: {hide: true}, aurelio: {hide: true}, benta: {hide: true}}, p: {cadi: fx('crucible', 0, 0.85, -0.7, {cheio: 1, vira: 1, molde: 1})}}),
  s(0.7, W(0.3, -0.7, 1.45), {m: {nilo: {hide: false, expr: 'happy'}, aurelio: {hide: false, expr: 'surprised', pedra: 'queixo'}, benta: {hide: false, expr: 'happy'}}, p: {placa: sp('lasca', 1.25, 0.09, -0.1, 0.55), fall: fx('fall', 1.0, 0.6, -0.4, {x: 0.3, n: 6})}}),
], {props: {...portaB(0.4), cadi: fx('crucible', -0.12, 0.75, -0.8, {cheio: 1})}, filter: 'sepia(.25) saturate(1.5) brightness(1.05)'});

// ---------------- o sino na praça (49-57) ----------------
const gente = () => ({r2: P(-2.0, -1.1, {expr: 'neutral', pedra: 'mao'}), r3: P(1.85, -1.1, {expr: 'surprised'}), r5: P(2.45, -0.8, {expr: 'neutral', pedra: 'peito'}), r8: P(-2.55, -0.75, {expr: 'happy'})});
sc(49, 'pracaSino', {nilo: P(-1.25, -0.5, {expr: 'happy', act: 'hold'}), aurelio: P(1.25, -0.55, {expr: 'neutral', act: 'pull', view: 'front', pedra: 'queixo'}), r3: P(2.3, -1.2, {expr: 'surprised', act: 'talk', talk: true}), r8: P(-2.3, -1.2, {expr: 'happy', act: 'ear'})}, [
  s(0, W(0, -1.0, 2.1), {el: 6, az: 0, ov: [['tag', '6º dia']], p: {sino: sp('sino', 0, 1.15, -1.3, 0.85, {fosco: true, fissura: true})}}),
  s(0.55, [0, 1.35, -1.3, 1.05], {el: -2, az: 0, m: {nilo: {hide: true}, aurelio: {hide: true}, r3: {hide: true}, r8: {hide: true}}, p: {sino: sp('sino', 0, 1.42, -1.3, 0.95, {fosco: true, fissura: true})}}),
], {props: {sino: sp('sino', 0, 1.15, -1.3, 0.85, {fosco: true, fissura: true}), corda: fx('box', 0.82, 1.05, -1.15, {w: 0.02, h: 1.3, d: 0.02, c: '#d8c08a', rot: [0, 0, 0.3]}), sol: luz(-2.0, 1.2, -5.0, 3.0, 3.0, '#ff9a70', 0.22, {ball: true})}, filter: 'sepia(.25) saturate(1.35) hue-rotate(-8deg)'});

sc(50, 'pracaSino', {r2: P(-1.6, -0.55, {expr: 'neutral', pedra: 'peito joelho'}), r6: P(-0.55, -0.9, {expr: 'tired', act: 'tiredWalk', pedra: 'joelho'}), r3: P(0.6, -0.55, {expr: 'surprised', act: 'walk', pedra: 'mao'}), r5: P(1.75, -0.9, {expr: 'neutral', pedra: 'peito'}), nilo: P(0.0, 0.0, {hide: true})}, [
  s(0, W(0, -0.9, 2.1), {el: 10, az: 0, m: {r6: {mv: [-0.2, -0.85, 5]}, r3: {mv: [0.35, -0.5, 5]}}, p: {carro: fx('wagon', -2.6, 0, -1.3)}}),
  s(0.55, W(0, -0.7, 1.8), {az: 0, filter: 'sepia(.3) saturate(1.2) blur(5px)', p: {carro: fx('wagon', -2.3, 0, -1.3)}}),
], {props: {sino: sp('sino', 0, 1.5, -2.6, 0.8, {fosco: true, fissura: true})}, filter: GOLD});

sc(51, 'pracaSino', {nilo: P(0.0, -0.55, {expr: 'tired', act: 'hold', sweat: true}), benta: P(1.3, -0.45, {sit: true, noChair: true, plat: 0.05, expr: 'sad', ...BENTA}), aurelio: P(-1.15, -0.95, {expr: 'worried', pedra: 'queixo'})}, [
  s(0, [1.3, 1.12, -0.45, 0.72], {close: true, az: 0, m: {nilo: {hide: true}, aurelio: {hide: true}}, p: {carro: fx('wagon', 1.3, 0, -0.62)}}),
  s(0.25, W(-0.05, -0.6, 1.3), {az: 0, m: {nilo: {hide: false, act: 'cheer'}, aurelio: {hide: false}, benta: {hide: true}}, p: {carro: null, mar: sp('martelo', 0.33, 1.42, -0.45, 0.34, {rot: 0.7}), sino: sp('sino', -0.6, 1.2, -1.25, 0.9, {fosco: true, fissura: true})}}),
  s(0.55, W(-0.1, -0.55, 1.35), {az: 0, m: {nilo: {act: 'slump', expr: 'sad'}}, p: {mar: sp('martelo', 0.38, 0.55, -0.4, 0.34, {rot: 2.6})}}),
  s(0.8, W(-0.2, -0.8, 1.35), {az: 0, m: {nilo: {act: 'reach', expr: 'angry', x: -0.05}}, p: {mar: sp('martelo', -0.32, 1.06, -0.85, 0.34, {rot: -1.3}), onda: fx('wave', -0.6, 1.1, -1.15)}, ov: [['white', '0.4']]}),
], {props: {sino: sp('sino', -0.6, 1.2, -1.25, 0.9, {fosco: true, fissura: true}), sol: luz(-1.4, 1.6, -5.0, 3.5, 3.5, '#ffd060', 0.25, {ball: true})}, filter: GOLD});

sc(52, 'pracaSino', {r2: P(-1.65, -0.55, {expr: 'surprised', pedra: 'peito'}), r3: P(-0.75, -0.3, {expr: 'closed'}), r8: P(0.85, -0.35, {expr: 'surprised'}), r5: P(1.75, -0.6, {expr: 'worried', pedra: 'peito'})}, [
  s(0, W(0, -0.9, 1.9), {el: 8, az: 0, p: {onda: fx('wave', 0, 1.2, -1.5)}}),
  s(0.4, [0, 1.0, -0.4, 0.9], {az: 0, filter: SEPIA, m: {r2: {hide: true}, r5: {hide: true}, r3: {hide: true}, r8: {hide: true}}, p: {onda: null, mem: ['sign', 0, 1.0, -0.4, {w: 0.01, h: 0.01, t: '', bg: '#000000', fg: '#000000', s: 4}], cas: fx('oldhouse', 0, 0, -0.55)}}),
  s(0.68, W(0, -0.5, 1.8), {az: 0, m: {r2: {hide: false, act: 'cover'}, r3: {hide: false, act: 'cover'}, r8: {hide: false, act: 'cover'}, r5: {hide: false, act: 'cover'}}, p: {cas: null, mem: null, onda: fx('wave', 0, 1.1, -1.2), po: fx('fall', 0, 1.3, -0.45, {x: 2.0, n: 22, small: 1})}}),
], {props: {sino: sp('sino', 0, 1.25, -1.6, 0.95, {fosco: true, fissura: true})}, filter: 'sepia(.35) saturate(1.3)'});

sc(53, 'pracaSino', {r2: P(-1.5, -0.45, {expr: 'surprised', act: 'present', pedra: 'cotovelo'}), r5: P(1.5, -0.5, {expr: 'shock', act: 'bounce', pedra: 'joelho'})}, [
  s(0, [0, 1.2, -1.5, 1.2], {az: 0, m: {r2: {hide: true}, r5: {hide: true}}, p: {sino: sp('sino', 0, 1.25, -1.6, 1.0, {fosco: true, metade: -1}), sino2: sp('sino', 0, 1.25, -1.55, 1.0, {fosco: true, metade: 1})}, ov: [['white', '0.8']]}),
  s(0.4, W(0, -0.6, 1.7), {az: 0, m: {r2: {hide: false}, r5: {hide: false}}, p: {sino: sp('sino', -0.25, 1.15, -1.6, 0.95, {fosco: true, metade: -1}), sino2: sp('sino', 0.25, 1.15, -1.55, 0.95, {fosco: true, metade: 1}), fall: fx('fall', 0, 1.5, -0.6, {x: 2.0, n: 26}), deb: fx('debris', 0, 0, 0.3, {n: 24, x: 2.2})}}),
  s(0.72, W(0, -0.5, 1.6), {az: 0, m: {r2: {pedra: '', expr: 'happy', act: 'cheer'}, r5: {pedra: '', expr: 'happy', act: 'shrug'}}}),
], {filter: 'saturate(1.2) brightness(1.08) sepia(.2)'});

const chao = {deb: fx('debris', 0, 0, 0.3, {n: 30, x: 2.4})};
const metades = {s1: sp('sino', -0.5, 0.42, -2.0, 0.85, {fosco: true, metade: -1}), s2: sp('sino', 0.5, 0.42, -1.95, 0.85, {fosco: true, metade: 1})};
sc(54, 'pracaLivre', {filha: P(-0.15, -0.5, {expr: 'closed', gray: true, pedra: 'peito joelho', view: 'side', dir: -1}), aurelio: P(1.3, -0.45, {expr: 'worried', pedra: 'queixo mao', view: 'side', dir: -1})}, [
  s(0, W(0.55, -0.5, 1.25), {az: 0, m: {filha: {gray: true}}}),
  s(0.35, W(0.55, -0.5, 1.15), {az: 0, m: {filha: {gray: false, pedra: 'joelho', view: 'auto', dir: 1, expr: 'surprised'}, aurelio: {view: 'auto', dir: 1, expr: 'shock', mv: [0.6, -0.45, 2.5], act: 'walk', pedra: 'queixo'}}}),
  s(0.7, W(0.2, -0.5, 1.6), {az: 0, m: {filha: {expr: 'happy', talk: true}, aurelio: {view: 'auto', expr: 'happy', act: 'idle', tears: 'clear'}}}),
], {props: {...chao, ...metades}, filter: 'saturate(1.1) brightness(1.05)'});

sc(55, 'pracaLivre', {r8: P(-1.25, -0.4, {expr: 'happy'}), r5: P(0.0, -0.45, {expr: 'sad'}), r4: P(1.25, -0.4, {expr: 'worried'})}, [
  s(0, [-1.25, 1.22, -0.4, 0.66], {close: true, az: 0, m: {r8: {talk: true, act: 'eureka'}}, ov: [['title', '"Agora!"']]}),
  s(0.22, [0.0, 1.21, -0.45, 0.66], {close: true, az: 0, m: {r8: {talk: false}, r5: {talk: true, tears: 'clear'}}, ov: [['title', '"Me perdoa."']]}),
  s(0.44, [1.25, 1.21, -0.4, 0.66], {close: true, az: 0, m: {r5: {talk: false}, r4: {talk: true, act: 'reach', dir: -1}}, ov: [['title', '"Fica."']]}),
  s(0.66, [0, 0.3, 0.1, 1.0], {close: true, el: 24, az: 0, m: {r8: {hide: true}, r5: {hide: true}, r4: {hide: true}}, p: {pes: fx('feet', 0, 0, 0.15), deb: fx('debris', 0, 0, 0.25, {n: 34, x: 1.4})}}),
], {props: {...chao}, filter: 'saturate(1.3) brightness(1.05)'});

sc(56, 'pracaLivre', {r2: P(-1.85, -0.5, {expr: 'surprised', act: 'reach'}), r3: P(-1.2, -0.5, {expr: 'happy', dir: -1}), r6: P(0.05, -0.75, {expr: 'sad', act: 'cover', tears: 'clear'}), aurelio: P(1.3, -0.45, {expr: 'closed', act: 'hug', pedra: ''}), filha: P(1.92, -0.4, {expr: 'happy', act: 'hug2'})}, [
  s(0, W(0, -0.6, 1.85), {az: 0, el: 6}),
  s(0.4, W(-0.75, -0.55, 1.45), {az: 0, m: {aurelio: {hide: true}, filha: {hide: true}}}),
  s(0.7, W(1.5, -0.45, 1.25), {az: 0, m: {aurelio: {hide: false}, filha: {hide: false}, r2: {hide: true}, r3: {hide: true}, r6: {hide: true}}}),
], {props: {...chao, ...metades, vento: fx('wind', 0, 1.2, -0.2)}, filter: 'sepia(.2) saturate(1.2)'});

sc(57, 'praca', {r1: P(-0.75, -0.7, {expr: 'closed', gray: true, act: 'cover2', pedra: 'peito joelho testa'}), r4: P(0.0, -0.95, {expr: 'closed', gray: true, act: 'cover2', pedra: 'peito joelho'}), r7: P(0.8, -0.7, {expr: 'closed', gray: true, act: 'cover2', pedra: 'joelho testa'})}, [
  s(0, W(0.1, -0.8, 1.45), {az: 0, p: {s1: sp('sino', -1.2, 0.3, 0.25, 0.75, {fosco: true, metade: -1})}}),
  s(0.55, W(0.0, -0.8, 1.1), {az: 0, p: {s1: sp('sino', -1.35, 0.26, 0.25, 0.6, {fosco: true, metade: -1})}}),
], {props: {festa: fx('party', 2.3, 0, -3.2), sombra: fx('shadow', 1.6, 0.01, -0.5)}, filter: 'saturate(.6) brightness(.92)'});

// ---------------- depois do sino (58-62) ----------------
const colcha = {cama: fx('bed', 0.0, 0, -0.95)};
const N_C = (o: any = {}) => P(0.55, -0.9, {plat: 0.76, roll: Math.PI / 2, expr: 'closed', gaze: 'cam', ...o});
const B_C = (o: any = {}) => P(1.15, -0.7, {sit: true, expr: 'happy', ...o});
sc(58, 'pracaSino', {nilo: P(0.0, -0.5, {expr: 'closed', act: 'slump'}), benta: B_C({hide: true})}, [
  s(0, W(-0.3, -0.5, 1.3), {az: 0, m: {nilo: {roll: 0.62, x: 0.3}}, p: {s1: sp('sino', -1.1, 1.0, -1.6, 0.9, {fosco: true, metade: -1}), s2: sp('sino', -0.6, 1.0, -1.55, 0.9, {fosco: true, metade: 1})}, ov: [['white', '0.6']]}),
  s(0.4, [0.1, 0.95, -0.85, 1.4], {loc: 'quartoN', el: 14, az: 0, m: {nilo: {...N_C(), act: 'idle'}, benta: {hide: false, act: 'reach', dir: -1}}, p: {s1: null, s2: null, cama: colcha.cama, jan: fx('viewsq', -1.5, 1.45, -2.14)}}),
  s(0.72, [0.35, 1.02, -0.8, 1.02], {el: 12, az: 0, m: {nilo: {expr: 'happy'}}}),
], {filter: GOLD});

sc(59, 'quartoN', {nilo: N_Q({x: -0.55, z: -0.5, expr: 'happy'}), benta: P(0.55, -0.55, {sit: true, expr: 'worried'})}, [
  s(0, W(0, -0.55, 1.2, 0.05), {m: {nilo: {talk: true}}}),
  s(0.4, [0.55, 1.17, -0.55, 0.6], {close: true, az: 0, m: {nilo: {talk: false}, benta: {expr: 'neutral'}}}),
  s(0.65, [0.55, 1.17, -0.55, 0.55], {close: true, az: 0, m: {benta: {pedra: 'labio', expr: 'worried'}}}),
], {props: {...colcha}, filter: GOLD});

sc(60, 'quartoN', {nilo: N_Q({x: -0.75, z: -0.45, expr: 'happy'}), benta: P(0.65, -0.45, {sit: true, expr: 'sad', tears: 'clear', pedra: 'labio'})}, [
  s(0, W(0, -0.5, 1.2, 0.05), {m: {benta: {talk: true}}}),
  s(0.35, W(0, -0.55, 1.35), {m: {benta: {pedra: '', expr: 'happy', act: 'talk'}}, p: {cp: sp('ponto', 0.66, 0.6, -0.2, 0.05), agua: sp('colcha', 0.0, 0.5, -0.6, 1.7)}}),
  s(0.7, [0, 0.95, -0.55, 1.4], {filter: 'saturate(.75) brightness(.92)', p: {cp: null, agua: sp('colcha', 0.0, 0.38, 0.0, 2.2), nev: sp('nevoa', -1.5, 1.5, -2.0, 1.8), barco: sp('barco', 0.05, 0.6, -0.15, 0.6)}}),
], {props: {...colcha}, filter: WARM});

sc(61, 'rio', {barq: P(-0.25, -0.35, {plat: 0.05, expr: 'worried'}), filho: P(1.0, 0.35, {plat: -0.1, expr: 'sad', act: 'reach', dir: -1})}, [
  s(0, W(0.3, -0.1, 1.5, 0.05), {el: 9, az: 0, m: {barq: {act: 'reach', expr: 'surprised'}}, p: {}}),
  s(0.36, W(0.6, 0.1, 1.05), {el: 8, az: 0, m: {barq: {x: 0.35, z: 0.2, plat: -0.15, expr: 'sad'}}, p: {barco: sp('barco', -1.1, 0.2, -0.3, 1.6)}}),
  s(0.68, W(0.2, -0.1, 1.5), {el: 11, az: 0, filter: 'sepia(.45) saturate(1.35)', m: {barq: {plat: 0, expr: 'happy', act: 'hug'}, filho: {plat: 0, x: 0.85, z: 0.25, expr: 'happy', act: 'idle'}}, p: {terra: fx('land', 0.2, 0.005, 0.2), lant: null, lz: null, barco: sp('barco', -1.35, 0.2, -0.3, 1.5)}}),
], {props: {...rio}, filter: 'saturate(.8) brightness(.92)', night: 0.3});

sc(62, 'quartoN', {nilo: N_Q({x: -0.55, z: -0.55, expr: 'happy'}), benta: P(0.55, -0.55, {sit: true, expr: 'sad', tears: 'clear'})}, [
  s(0, [0, 0.82, -0.2, 0.45], {close: true, az: 0, el: 12, m: {nilo: {hide: true}, benta: {hide: true}}, p: {m1: sp('mao', -0.1, 0.78, -0.1, 0.24, {manga: '#c08a2a'}), m2: sp('mao', 0.1, 0.8, -0.05, 0.24, {manga: '#3f6a72'})}}),
  s(0.3, W(0, -0.55, 1.15), {az: 0, m: {nilo: {hide: false, expr: 'closed'}, benta: {hide: false}}, p: {m1: null, m2: null}}),
  s(0.66, W(0, -0.55, 1.3), {az: 0, filter: 'saturate(.6) brightness(.85)', m: {nilo: {act: 'slump'}, benta: {expr: 'closed'}}, p: {lp: sp('lampiao', 1.6, 0.8, -1.0, 0.28), lz: luz(1.6, 0.85, -1.1, 0.7, 0.7, '#ffc040', 0.25, {ball: true}), mz: fx('sidetable', 1.6, 0, -1.0)}}),
], {props: {...colcha}, filter: GOLD, night: 0.1});

// ---------------- epílogo (63-68) ----------------
sc(63, 'oficinaVazia', {benta: P(-0.1, -0.5, {expr: 'worried', act: 'carry', sweat: true})}, [
  s(0, W(-0.2, -0.9, 1.75), {az: 0, ov: [['tag', 'depois']], p: {cad: sp('caderno', 1.35, 0.93, -1.35, 0.42, {p: 'capa'}), mo: fx('mould', -0.65, 0, -0.3)}}),
  s(0.5, W(-0.1, -0.35, 1.0), {az: 0, m: {benta: {act: 'reach', expr: 'happy', dir: -1}}, p: {mo: fx('mould', -0.6, 0, -0.1)}}),
], {props: {mz: fx('table', 1.35, 0, -1.4, {w: 0.9}), banco: fx('stool', -1.15, 0, -0.9)}, filter: 'saturate(1.05) brightness(1.05)'});

const cadeiraVazia = {cadv: fx('chair', -0.95, 0, -0.55)};
sc(64, 'cozinhaDia', {benta: P(0.6, -0.72, {sit: true, expr: 'neutral', act: 'idle'})}, [
  s(0, [0, 0.82, 0.0, 0.34], {close: true, az: 0, el: 14, m: {benta: {hide: true}}, p: {m: sp('mao', -0.11, 0.78, 0.06, 0.15, {manga: '#3f6a72'}), x: sp('xicara', 0.05, 0.76, 0.02, 0.24, {emenda: true})}}),
  s(0.33, W(0.05, -0.6, 1.3), {m: {benta: {hide: false, act: 'hold', tool: 'bule', expr: 'neutral'}}, p: {m: null, x: xic(0.12, -0.12, {cafe: true, emenda: true})}}),
  s(0.66, [0.6, 1.16, -0.72, 0.74], {m: {benta: {tool: null, act: 'idle', expr: 'sad', tears: 'clear'}}, p: {x: xic(0.35, -0.2, {cafe: true, emenda: true})}}),
], {props: {...coz, ...cadeiraVazia}, filter: GOLD, tod: 'day'});

sc(65, 'cozinhaDia', {benta: P(0.6, -0.7, {sit: true, expr: 'neutral'})}, [
  s(0, W(0.1, -0.7, 1.5), {az: 0, p: {porta: fx('lowdoor', 2.0, 0, -2.12, {aberta: 1})}}),
  s(0.45, W(0.55, -0.7, 1.25), {az: 0, m: {benta: {sit: false, z: -0.78, expr: 'happy'}}, p: {cadb: fx('chair', 0.6, 0, -0.7)}}),
  s(0.75, W(0.9, -1.0, 1.45), {az: 0, m: {benta: {mv: [1.45, -1.35, 1.6], act: 'walk'}}}),
], {props: {...coz, ...cadeiraVazia, x: xic(0.0, -0.1, {emenda: true}), porta: fx('lowdoor', 2.0, 0, -2.12, {aberta: 1})}, filter: 'saturate(1.25) brightness(1.12)', tod: 'day'});

sc(66, 'pracaViva', {r4: P(-0.45, -0.6, {expr: 'happy', act: 'hug'}), r3: P(0.3, -0.6, {expr: 'happy', act: 'hug2'}), r2: P(-1.6, -0.3, {expr: 'happy', act: 'give', view: 'front'}), r5: P(1.55, -0.35, {expr: 'surprised'})}, [
  s(0, [0, 0.98, -0.6, 1.75], {az: 0, el: 6, p: {c: sp('carta', -1.1, 0.75, -0.05, 0.3)}, ov: [['title', 'NÃO DEIXE PARA DEPOIS']]}),
], {props: {base: fx('monument', 0.75, 0, -2.1)}, filter: GOLD});

sc(67, 'mirante67', {benta: P(-2.75, -0.2, {expr: 'happy', act: 'wave'}), r2: P(1.0, -2.0, {act: 'walk', expr: 'happy'}), r3: P(2.2, -1.2, {act: 'walk', expr: 'happy'}), r8: P(3.4, -2.6, {act: 'walk', expr: 'happy'}), r5: P(0.4, -3.4, {act: 'walk', expr: 'happy'})}, [
  s(0, [0, 1.6, -1.5, 3.5], {el: 14, az: 0, m: {r2: {mv: [2.0, -2.0, 7]}, r3: {mv: [1.2, -1.2, 7]}, r8: {mv: [2.6, -2.6, 7]}, r5: {mv: [1.4, -3.4, 7]}}, ov: [['cta', 'INSCREVA-SE|e comente: o que você anda adiando?']]}),
], {filter: 'sepia(.3) saturate(1.4) hue-rotate(-10deg)'});

sc(68, 'escolha', {nilo: P(0.0, -0.3, {view: 'back', act: 'idle'})}, [
  s(0, W(0, -0.6, 1.8), {az: 0, el: 6, ov: [['title', 'MINA OU SINO?']]}),
  s(0.5, W(0, -0.45, 1.45), {az: 0, el: 6}),
], {props: {}, night: 0.1});

SC.sort((a, b) => a.t - b.t);
export const END = 620.59;
// ---------- expansão em planos ----------
export type Shot = {id: string; n: number; sc: Scene; loc: string; f: number; t0: number; k: number; box: Box; az?: number; el?: number; close?: boolean; filter?: string; cast: Record<string, any>; props: Record<string, Pr>; ov: [string, any?][]; act0: Record<string, number>; mvs: Record<string, {from: [number, number]; to: [number, number]; t: number; d: number}>; cut: boolean};
export const SHOTS: Shot[] = [];
SC.forEach((c) => {
  let cast: Record<string, any> = Object.fromEntries(Object.entries(c.cast).map(([k, v]) => [k, {...(v as object)}]));
  let props: Record<string, Pr> = {...(c.props ?? {})}, loc = c.loc;
  const act0: Record<string, number> = {}, [, a, b] = (TIMES as number[][])[c.n - 1];
  c.sh.forEach((h, k) => {
    cast = {...cast};
    let fr = Math.round((a + h.u * (b - a)) * 30); while ((fr / 30) * 30 < fr) fr++;
    const t = fr / 30, mvs: Shot['mvs'] = {};
    loc = h.loc ?? loc;
    for (const [id, o] of Object.entries(h.m ?? {})) {
      const prev = cast[id]; if (!prev) throw new Error(`cena ${c.n}: ${id} fora do elenco`);
      const {mv, ...rest} = o as any, nx = {...prev, ...rest};
      if (rest.act !== undefined && rest.act !== prev.act) act0[id] = t;
      if (mv) { mvs[id] = {from: [nx.x, nx.z], to: [mv[0], mv[1]], t, d: mv[2]}; nx.x = mv[0]; nx.z = mv[1]; }
      cast[id] = nx;
    }
    props = {...props, ...(h.p ?? {})};
    SHOTS.push({id: `c${c.n}_${k}`, n: c.n, sc: c, loc, f: fr, t0: t, k, box: h.box, az: h.az, el: h.el, close: h.close, filter: h.filter, cast, props, ov: [...(c.ov ?? []), ...(h.ov ?? [])], act0: {...act0}, mvs, cut: true});
  });
});
export const TOTALF = Math.ceil(END * 30);
export const shotIdx = (f: number) => { let a = 0, b = SHOTS.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (SHOTS[m].f <= f) a = m; else b = m - 1; } return a; };
export const LOCS = ['mirante', 'cozinha', 'rua', 'praca', 'carvao', 'oficina', 'sotao', 'rio', 'quartoB', 'ruaSol', 'conselho', 'mina', 'quartoN', 'oficinaFria', 'arquivo', 'pracaSino', 'pracaLivre', 'oficinaVazia', 'cozinhaDia', 'pracaViva', 'mirante67', 'escolha'];
export const ox = (loc: string) => { const i = LOCS.indexOf(loc); if (i < 0) throw new Error('loc ' + loc); return 200 + 40 * i; };
