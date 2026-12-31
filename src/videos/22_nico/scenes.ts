// As 65 cenas do plano v3 (tempos reais da narração, em segundos absolutos): local, elenco, planos, props e camadas 2D.
import './cast';
import FIX from './fix.json';
export type Pr = [string, number, number, number, any?] | null;
export type Cam = [string, any?];
export type Sh = {t: number; cam: Cam; m?: Record<string, any>; p?: Record<string, Pr>; ov?: [string, any?][]; cut?: boolean; loc?: string};
export type Scene = {n: number; t: number; loc: string; sh: Sh[]; cast: Record<string, any>; props?: Record<string, Pr>; ov?: [string, any?][]; night?: number; tod?: string; filter?: string};
export const SC: Scene[] = [];
const sc = (n: number, loc: string, cast: Record<string, any>, sh: Sh[], o: Partial<Scene> = {}) => SC.push({n, t: sh[0].t, loc, cast, sh, ...o});
const P = (x: number, z: number, o: any = {}) => ({x, z, ...o});
/** plano em tempo ABSOLUTO (s) */
const s = (t: number, cam: string, o: any = {}, rest: Partial<Sh> = {}): Sh => ({t, cam: [cam, o], ...rest});
const sp = (k: string, x: number, y: number, z: number, w: number, o: any = {}): Pr => ['spr', x, y, z, {k, w, ...o}];
const T = (x: number, z: number, w: number): Pr => ['table', x, 0, z, {w}];
const TOP = 0.625;
const bia = (x: number, z: number, o: any = {}) => P(x, z, {braid: 2, ...o});
const nb = (x: number, z: number, o: any = {}) => P(x, z, {beard: 1.3, ...o});
const cnt = (a: number | string, h: string): [string, any] => ['cnt', `${a} anos|${h}`];


// ---- fundos / objetos recorrentes ----
const clk = (h: number, mi: number): Pr => ['clk', 1.0, 1.9, -2.14, {h, m: mi}];
const kit = (o: Record<string, Pr> = {}) => ({pao: sp('pao', -1.45, TOP + 0.075, -0.55, 0.22), ...o});
const box = (x: number, y: number, z: number, w: number, h: number, d: number, c: string): Pr => ['box', x, y, z, {w, h, d, c}];
const az = (x: number, y: number, z: number, o: any = {}) => sp('azulejo', x, y, z, 0.42, o);
/** ampulheta dentro do espelho do banheiro (linha 18 até o fim do treino) */
const amp = sp('ampulheta', -0.9, 1.42, -2.09, 0.34);
const ampS = sp('ampulheta', -0.62, 1.55, -2.09, 0.2);
const mirror = (key: string, w = 0.5, o: any = {}) => sp(key, -0.9, 1.33, -2.08, w, o);
const BEARD = {curta: 0.45, longa: 0.95, giga: 1.35};
const n1 = (x: number, z: number, o: any = {}) => P(x, z, {beard: BEARD.curta, ...o});
const n2 = (x: number, z: number, o: any = {}) => P(x, z, {beard: BEARD.longa, ...o});
const n3 = (x: number, z: number, o: any = {}) => P(x, z, {beard: BEARD.giga, ...o});
const jurados = (o: any = {}, z = -0.75) => ({jur1: P(-1.0, z, {sit: true, ...o}), jur2: P(0, z, {sit: true, ...o}), jur3: P(1.0, z, {sit: true, ...o})});
/** jurados com vao no centro: Nico aparece inteiro no palco, ao fundo */
const abertos = (o: any = {}) => { const j = jurados(o); j.jur1.x = -1.65; j.jur2.x = -0.7; j.jur3.x = 1.05; return j; };
const mesaJ: Record<string, Pr> = {mj: T(0, -0.3, 3.2), toa: box(0, 0.44, -0.015, 3.24, 0.4, 0.02, '#2a5aa8'), tt: box(0, 0.63, -0.3, 3.24, 0.012, 0.6, '#3a6ab8'),
  c1: sp('copo', -0.5, TOP + 0.09, -0.2, 0.13), c2: sp('copo', 0.5, TOP + 0.09, -0.2, 0.13), camp: sp('prato', 1.4, TOP + 0.04, -0.2, 0.2)};
const spot = (x: number, c: string, o = 0.16): Pr => ['luz', x, 1.3, -2.45, {w: 1.0, h: 2.4, d: 0.01, c, a: o}];

// ---------------- cenas 1-9 ----------------
sc(1, 'cozinha', {nicoB: n3(1.75, -1.6, {expr: 'tired', act: 'tired'}), bia: bia(-0.45, 0.1, {tool: 'copo', act: 'hold'})}, [
  s(0, 'W:0.45,0.6,-0.6,1.55', {el: 9}, {m: {nicoB: {mv: [0.95, -0.7, 3.4], act: 'walk'}}}),
  s(3.6, 'FS:nicoB,bia', {az: -5}, {m: {nicoB: {mv: [0.65, -0.15, 1.6], act: 'walk'}}}),
  s(5.8, 'MS:nicoB,bia', {az: -8}, {m: {nicoB: {act: 'talk', talk: true, expr: 'worried'}}}),
], {night: 0.35, props: kit({clk: clk(0, 5), feixe: ['luz', 2.05, 1.0, -2.05, {w: 0.34, h: 1.8, c: '#ffd860', a: 0.75}]})});

sc(2, 'cozinha', {nicoB: n3(1.05, -1.3, {expr: 'worried'}), bia: bia(-0.1, 0.15, {tool: 'copo', act: 'hold', expr: 'shock'})}, [
  s(7.96, 'MCU:bia', {az: -6, push: 1.08}),
  s(10.0, 'W:-0.05,0.4,0.3,0.5', {el: 10}, {cut: true, m: {bia: {tool: null, act: 'idle'}}, p: {cp: sp('copoCai', -0.05, 0.36, 0.34, 0.24)}, ov: [['big', '26 ANOS||T']]}),
  s(11.9, 'MS:nicoB,bia', {az: -12}),
], {night: 0.35, props: kit({clk: clk(0, 5), feixe: ['luz', 2.05, 1.0, -2.05, {w: 0.34, h: 1.8, c: '#ffd860', a: 0.75}]})});

sc(3, 'cozinha', {nico: P(-1.15, -0.95, {sit: true, expr: 'worried', act: 'idle'})}, [
  s(14.04, 'MS:nico', {az: 10, el: 10}, {ov: [['name', 'NICO PRADO|L']]}),
  s(17.6, 'W:-0.15,1.2,-1.0,2.3', {el: 8}, {ov: [['big', 'R$ 3.000|até a próxima meia-noite']]}),
  s(20.6, 'MCU:nico', {az: -6, push: 1.08}, {cut: true, p: {hora: null, clk: null}}),
], {night: 0.45, props: {clk: clk(0, 30), hora: ['sign', 1.0, 1.45, -2.1, {w: 0.62, h: 0.28, t: '00:30', bg: '#101828', fg: '#ffd060', s: 62}], av: sp('aviso', -0.85, TOP + 0.14, -0.4, 0.22), lamp: ['luz', -1.15, 2.0, -0.6, {w: 0.3, h: 0.16, d: 0.3, c: '#ffd890', ball: true}], fio: box(-1.15, 2.35, -0.6, 0.012, 0.6, 0.012, '#2a1f1a')}});

sc(4, 'sala', {nico: P(1.0, -1.35, {expr: 'worried'}), bia: bia(-0.1, 0.0, {expr: 'sad', act: 'hug'})}, [
  s(23.02, 'W:-0.05,0.65,-0.6,1.6', {el: 9}),
  s(27.06, 'W:0.45,1.25,-2.2,1.05', {az: -8}, {cut: true, m: {nico: {view: 'side', dir: -1, expr: 'surprised', act: 'point'}}}),
  s(30.0, 'MS:nico,bia', {az: 8}, {m: {nico: {view: 'auto', act: 'idle'}, bia: {act: 'idle'}}}),
], {night: 0.4, props: {mala: sp('mala', -1.15, 0.3, 0.3, 0.62), foto: sp('recibo', -0.02, 0.5, 0.3, 0.2), cart: sp('cartaz', 0.42, 1.5, -2.46, 0.55), poste: box(0.42, 1.0, -2.48, 0.04, 0.6, 0.02, '#5a5a66')}});

sc(5, 'sala', {nico: P(0.0, 0.1, {expr: 'sad', act: 'shrug'}), bia: bia(-1.5, -1.35, {sit: true, expr: 'happy'})}, [
  s(33.14, 'MCU:nico', {az: -4}),
  s(35.44, 'MS:nico,bia', {az: 6}, {m: {nico: {expr: 'grin', act: 'talk', talk: true}, bia: {act: 'bounce'}}, ov: [['pig', 'ROINC!']]}),
], {night: 0.4, props: {cart: sp('cartaz', 0.55, 1.5, -2.46, 0.45)}});

sc(6, 'sala', {nico: P(0.45, 0, {expr: 'neutral'}), bia: bia(-0.45, 0.05, {puppet: true, act: 'show', expr: 'happy'})}, [
  s(38.46, 'MS:bia', {az: 8, el: 3}),
  s(42.92, 'FS:nico,bia', {az: -5, el: 4}, {m: {bia: {talk: true}}}),
  s(44.9, 'MS:nico,bia', {az: 8, el: 4, push: 1.08}, {m: {nico: {pegNose: true, talk: true, expr: 'happy'}, bia: {talk: false}}}),
], {night: 0.3});

sc(7, 'sala', {nico: P(0.35, -0.55, {expr: 'worried', pegShirt: true, view: 'back'}), bia: bia(-0.45, 0.45, {puppet: true, view: 'back', expr: 'sad'})}, [
  s(50.64, 'FS:nico,bia', {az: -10, el: 9}, {m: {nico: {mv: [1.3, -1.4, 4.0], act: 'walk'}}}),
  s(52.74, 'MS:bia', {az: 16, el: 6}, {cut: true, m: {bia: {view: 'auto', puppet: false, act: 'slump'}, nico: {hide: true}}, p: {meia: sp('meia', -0.25, 0.3, 0.5, 0.24)}}),
  s(54.8, 'MS:nico', {az: 6}, {cut: true, m: {nico: {hide: false, view: 'auto', x: 1.0, z: -0.6, act: 'idle'}, bia: {hide: true}}, p: {meia: null}}),
], {night: 0.55});

sc(8, 'corredor', {nico: P(-2.1, -0.9, {expr: 'angry', tool: 'colher', act: 'hold', pegShirt: true})}, [
  s(56.76, 'FS:nico', {az: -8}, {m: {nico: {mv: [-0.15, -0.95, 3.4], act: 'walk'}}}),
  s(60.66, 'MS:nico', {az: 8, push: 1.08}, {m: {nico: {act: 'eureka', talk: true}}, p: {ch: sp('chave', 0.33, 0.93, -1.4, 0.17)}}),
  s(62.96, 'W:1.0,1.2,-2.1,0.85', {}, {loc: 'banheiro', m: {nico: {hide: true}}, p: {ch: null, az: az(1.0, 1.25, -2.1, {eye: 'o'})}}),
  s(64.5, 'W:1.0,1.25,-2.1,0.42', {push: 1.12}, {loc: 'banheiro', p: {az: az(1.0, 1.25, -2.1, {talk: 1})}, ov: [['shout', '"Fechado."']]}),
], {night: 0.3});

sc(9, 'banheiro', {nico: P(0.1, -0.55, {expr: 'surprised', tool: 'colher', act: 'hold', pegShirt: true, view: 'back'})}, [
  s(68.2, 'W:-0.6,1.05,-1.6,1.3', {az: 10}),
  s(71.0, 'W:-0.9,1.33,-2.1,0.7', {push: 1.08}, {cut: true, m: {nico: {hide: true}}, ov: [['big', '14 min = 1 ano']]}),
  s(74.6, 'MS:nico', {az: 20}, {m: {nico: {hide: false, view: 'auto'}}, ov: [['big', '100 anos|até meia-noite']]}),
], {props: {amp, az: az(1.0, 1.25, -2.1), ouro: ['luz', -0.9, 1.35, -2.13, {w: 1.25, h: 1.25, d: 0.004, c: '#ffd860', a: 0.35, ball: true}]}});

// ---------------- cenas 10-21 ----------------
sc(10, 'corredor', {bia: bia(-0.85, -0.55, {expr: 'happy', act: 'reach', tool: 'banana'})}, [
  s(77.48, 'W:-0.15,0.55,-1.0,1.25', {el: 12}, {ov: [cnt(0, '24 h restantes')]}),
  s(81.24, 'W:-0.3,0.45,-1.0,0.95', {el: 16}, {cut: true, m: {bia: {act: 'idle', tool: null}}, p: {ban: sp('banana', 0, 0.09, -1.35, 0.36)}}),
], {props: {ouro: ['luz', 0, 0.05, -1.46, {w: 0.92, h: 0.06, c: '#ffd860'}]}});

sc(11, 'corredor', {nicoB: n1(0, -1.2, {expr: 'proud', act: 'proud', tool: 'laranja'}), bia: bia(-0.95, -0.55, {expr: 'surprised', tool: 'bananaPreta', act: 'show'})}, [
  s(85.32, 'FS:nicoB,bia', {az: 0, el: 8}),
  s(89.4, 'MS:nicoB', {az: 6, push: 1.08}, {m: {nicoB: {act: 'scratch'}}}),
  s(91.6, 'FS:nicoB', {az: -6, el: 8}, {cut: true, m: {nicoB: {act: 'armout', tool: null}, bia: {hide: true}}, ov: [['shout', 'sovaco trançado!']], p: {sov: sp('tranca', 0.25, 0.78, -0.85, 0.17), lar: sp('laranja', 0.32, 0.12, -0.9, 0.22)}}),
], {props: {porta: ['open', 0, 0, -1.47, {w: 0.9, vapor: true}]}});

sc(12, 'corredor', {nicoB: n1(0.35, -1.0, {expr: 'proud'}), bia: bia(-0.75, -0.4, {expr: 'surprised', tool: 'bananaPreta', act: 'show'})}, [
  s(94.14, 'FS:nicoB,bia', {el: 6, az: -6}),
  s(95.6, 'FS:nicoB,bia', {el: 14}, {cut: true, p: {lar: sp('laranja', 0.52, 0.12, -0.7, 0.2)}}),
  s(97.16, 'MCU:bia', {az: 8}, {cut: true, m: {bia: {talk: true, expr: 'happy', tool: null, act: 'idle'}}}),
  s(98.9, 'MS:nicoB,bia', {az: 5}, {m: {bia: {talk: false, expr: 'worried'}}}),
], {props: {porta: ['open', 0, 0, -1.47, {w: 0.9}]}});

const riscos = (x: number): Pr => ['cal', x, 2.0, -2.17, {n: 8}];
const sabo = (x: number) => ({s1: sp('sabao', x, 0.07, -1.2, 0.26), s2: sp('sabao', x + 0.2, 0.07, -1.15, 0.24), s3: sp('sabao', x + 0.1, 0.19, -1.18, 0.24)});
sc(13, 'banheiro', {nicoB: n2(0, -0.2, {expr: 'happy', act: 'antena'})}, [
  s(101.04, 'W:-0.2,0.95,-0.7,1.75', {el: 24}, {ov: [cnt(4, '23 h restantes')]}),
  s(104.74, 'FS:nicoB', {az: -6, el: 16}, {p: {sab: sp('sabonetes', 0, 1.55, -0.1, 1.0)}}),
  s(108.0, 'MCU:nicoB', {az: 6, push: 1.1}, {cut: true, m: {nicoB: {act: 'rub', expr: 'closed'}}, p: {sab: sp('sabao', 0.14, 1.36, 0.14, 0.2)}, ov: [['pig', 'TOC!']]}),
], {props: {amp, ...sabo(0.95), r1: riscos(0.2)}});

sc(14, 'banheiroSemVaso', {nicoB: n2(0.1, -0.3, {expr: 'proud', act: 'armout', hd: -0.25})}, [
  s(110.78, 'W:0.1,1.1,-0.3,1.15', {el: -2}, {ov: [cnt(8, '22 h restantes')]}),
  s(114.0, 'MS:nicoB', {az: -10}, {m: {nicoB: {expr: 'worried'}}}),
  s(116.74, 'W:-0.2,0.45,0.0,1.5', {el: 14}, {cut: true, m: {nicoB: {act: 'point', expr: 'angry', hd: 0, x: 0.45, z: -0.8}}, p: {vaso: null, lag: sp('lagartixa', -0.45, 0.14, 0.45, 0.55)}}),
  s(119.2, 'W:-0.35,0.35,0.4,0.9', {el: 20}, {cut: true, p: {lag: sp('lagartixa', -0.45, 0.14, 0.45, 0.55, {rot: 2.4})}}),
], {props: {amp, vaso: sp('vaso', 0.16, 1.68, -0.15, 0.62), r1: riscos(0.95)}});

sc(15, 'banheiro', {nicoB: n2(0.0, -0.4, {expr: 'neutral', view: 'side', dir: -1})}, [
  s(121.6, 'W:-1.2,0.95,-1.0,1.6', {el: 7}, {ov: [cnt(12, '21 h restantes')]}),
  s(125.2, 'W:-1.25,1.0,-0.9,1.75', {az: 8}, {cut: true, m: {nicoB: {expr: 'surprised'}}, ov: [['shout', '"Carreira solo!"|T']]}),
], {props: {amp, holo: ['luz', -2.55, 1.35, -1.15, {w: 0.85, h: 1.3, c: '#ff5ac8', a: 0.22, ball: true}], des: sp('desentStar', -2.5, 1.05, -1.1, 0.75)}});

sc(16, 'banheiro', {nicoB: n2(0.05, -0.4, {expr: 'happy', tool: 'colher', act: 'write'})}, [
  s(128.9, 'FS:nicoB', {az: -10, el: 8}),
  s(130.8, 'W:-0.65,0.35,0.15,0.55', {el: 14}, {cut: true, ov: [['pig', 'TUM!']]}),
  s(132.6, 'MCU:nicoB', {az: 6, push: 1.1}, {cut: true, m: {nicoB: {act: 'rub', expr: 'closed'}}, ov: [['pig', 'DÓ!']]}),
  s(135.82, 'MS:nicoB', {az: -6}, {m: {nicoB: {act: 'proud', expr: 'proud'}}, ov: [cnt(16, '20 h restantes')]}),
], {props: {amp, balde: sp('balde', -0.65, 0.24, 0.15, 0.45), cano: sp('cano', -0.9, 0.42, -1.75, 0.35), r1: riscos(0.2), r2: riscos(-2.6)}});

const tufos = (x: number, z: number) => sp('tufos', x, 0.09, z, 0.7);
sc(17, 'corredor', {bia: bia(-0.95, -0.55, {expr: 'worried', act: 'cover'}), nicoB: n2(0.0, -1.2, {hide: true, expr: 'closed', act: 'dance', tool: 'rodo'})}, [
  s(139.48, 'MS:bia', {az: 8}, {m: {bia: {act: 'reach'}}}),
  s(140.56, 'MS:bia', {az: 6, push: 1.1}, {m: {bia: {act: 'idle', talk: true}}}),
  s(142.26, 'FS:nicoB,bia', {az: -4, el: 8}, {m: {bia: {talk: false}, nicoB: {hide: false, mv: [1.15, -0.45, 2.6]}}, p: {porta: ['open', 0, 0, -1.47, {w: 0.9}]}}),
], {props: {tf: tufos(0.9, 0.1), luzc: ['luz', -2.25, 1.05, -1.5, {w: 0.96, h: 2.1, c: '#ff9a40', a: 0.45}]}});

sc(18, 'corredor', {bia: bia(-0.9, -0.55, {braid: 0, tool: 'escova', act: 'hold', talk: true, expr: 'sad'}), nicoB: n2(0.15, -1.2, {tool: 'rodo', act: 'idle', expr: 'neutral'})}, [
  s(146.42, 'MS:nicoB,bia', {az: 14}),
  s(148.6, 'MS:nicoB,bia', {az: -12}, {cut: true, m: {bia: {talk: false}, nicoB: {talk: true, expr: 'fake'}}}),
  s(151.54, 'W:-0.35,0.5,-0.3,1.2', {el: 16}, {cut: true, m: {nicoB: {talk: false}, bia: {tool: null, act: 'reach', expr: 'neutral'}}, p: {pao: sp('prato', -0.1, 0.09, -0.35, 0.42)}}),
], {props: {porta: ['open', 0, 0, -1.47, {w: 0.9}], el: sp('elastico', -0.55, 0.05, -0.05, 0.14)}});

sc(19, 'banheiro', {nicoB: n2(0.8, -0.7, {expr: 'surprised'}), bia: bia(-1.0, -0.25, {expr: 'sad'})}, [
  s(153.82, 'W:-0.15,0.95,-0.4,1.9', {el: 16}, {ov: [['big', 'para ela: 4 h|para ele: 16 anos|T']]}),
  s(157.4, 'MS:nicoB', {az: -8, el: 14, push: 1.1}, {cut: true, m: {nicoB: {act: 'think'}}}),
], {props: {sp1: ['split', 0, 0, 0], rel: sp('relogio', -1.55, 1.7, -0.62, 0.55, {h: 4, m: 0}), pao: sp('prato', 0.45, 0.09, -0.2, 0.4), r1: riscos(0.35), rach: box(1.35, 1.75, -2.17, 0.02, 0.5, 0.004, '#2a4a44')}});

sc(20, 'banheiro', {nicoB: n2(0.0, -0.7, {sit: true, tool: 'pao', act: 'show', tears: 'clear', expr: 'sad', pegShirt: true}), bia: bia(2.02, -2.0, {expr: 'neutral'})}, [
  s(161.64, 'MCU:nicoB', {az: -6, push: 1.08}),
  s(165.06, 'MS:nicoB,bia', {az: -8}, {cut: true, m: {nicoB: {talk: true, expr: 'happy'}}, ov: [['shout', '"Obrigado, Bruna."']]}),
  s(166.4, 'MCU:bia', {az: -14}, {cut: true, m: {nicoB: {talk: false}, bia: {talk: true, expr: 'sad'}}, ov: [['shout', '"É Bia."']]}),
  s(167.44, 'MCU:nicoB', {az: 8}, {cut: true, m: {bia: {talk: false}, nicoB: {talk: true, expr: 'fake'}}}),
  s(168.68, 'CU:nicoB', {push: 1.1}, {m: {nicoB: {talk: false, expr: 'worried'}}}),
], {night: 0.2, props: {amp, porta: ['open', 2.0, 0, -2.08, {w: 0.75}], folha: box(2.42, 1.02, -1.86, 0.36, 1.98, 0.04, '#2a5aa8')}});

sc(21, 'sala', {bia: bia(0.0, -0.05, {tool: 'folha', act: 'show', talk: true, expr: 'happy'}), nicoB: n2(0, 0, {hide: true})}, [
  s(169.66, 'W:0.1,0.75,-0.6,1.75', {el: 9}),
  s(173.4, 'MCU:bia', {az: 6, push: 1.1}, {cut: true, m: {bia: {talk: false, expr: 'surprised'}}, p: {d: sp('dente', -0.2, 0.5, 0.25, 0.09)}}),
  s(176.08, 'FS:bia', {az: -14, el: 8}, {loc: 'corredor', m: {bia: {x: -1.9, z: -0.3, mv: [-0.75, -0.45, 1.3], act: 'walk', tool: 'dente', expr: 'grin'}}, p: {d: null, banco: null, folha: null, mala: null, d1: null, d2: null, barba: null}}),
  s(177.6, 'W:-0.3,0.85,-1.0,1.4', {az: -10}, {m: {bia: {act: 'idle', expr: 'shock'}}, ov: [['shout', '"AGORA NÃO!"|T']]}),
  s(180.02, 'MCU:bia', {az: 8, push: 1.12}, {cut: true, m: {bia: {tool: null, act: 'cover', expr: 'sad'}}}),
], {night: 0.25, props: {folha: sp('folha', -1.1, 0.5, -0.35, 0.3), banco: box(-1.1, 0.17, -0.4, 0.42, 0.34, 0.36, '#c8823c'), mala: sp('mala', 2.0, 0.3, -1.3, 0.6), d1: sp('desenhoMeia', 0.9, 0.2, 0.55, 0.36), d2: sp('folha', -0.6, 0.2, 0.65, 0.34), barba: sp('barbona', -2.0, 0.5, -1.55, 0.7)}});

// ---------------- cenas 22-31 ----------------
const velho = {teia1: box(2.75, 2.25, -2.17, 0.6, 0.012, 0.004, '#f4f4f4'), am1: box(-0.1, 1.45, -2.17, 0.34, 0.28, 0.004, '#d8c870'), am2: box(1.0, 0.85, -2.17, 0.34, 0.28, 0.004, '#c8b860')};
sc(22, 'banheiro', {nicoB: n2(0.05, -0.3, {expr: 'tired', act: 'tired'})}, [
  s(183.54, 'MS:nicoB', {az: 18}, {ov: [cnt(25, '18 h restantes')]}),
  s(187.78, 'W:-0.5,0.95,-0.6,1.75', {az: 8}, {m: {nicoB: {act: 'slump', expr: 'worried'}}, ov: [['pig', 'CRÉC!']]}),
  s(191.6, 'MCU:nicoB', {az: 6}, {m: {nicoB: {act: 'tired'}}}),
], {props: {amp, bolhas: ['luz', -2.6, 0.75, -1.3, {w: 1.2, h: 0.3, d: 0.3, c: '#dff0ff', a: 0.7}], ...velho}});

const tecl = () => Object.fromEntries([0, 1, 2].flatMap((i) => [-0.2, 0.75].map((x) => [`k${i}${x}`, sp('teclas', x, 0.75 + i * 0.4, -2.14, 0.9)])));
sc(23, 'banheiro', {nicoB: n3(0.1, -0.35, {expr: 'happy', tool: 'cartola', act: 'dance'})}, [
  s(194.66, 'W:0.2,0.9,-0.7,1.6', {az: -18, el: 8}, {ov: [['pig', '♪ Ó ♪']]}),
  s(197.6, 'MS:nicoB', {az: 14}, {cut: true, m: {nicoB: {act: 'present', talk: true}}}),
  s(199.6, 'W:0.35,1.0,-0.7,1.35', {az: 0, el: 6}, {m: {nicoB: {act: 'show', talk: false, tool: null}}, p: {rolo: sp('cano', 1.0, 0.85, -1.2, 0.3), pb: sp('pombo', -0.55, 1.75, -0.4, 0.42)}}),
], {props: {amp, ...tecl(), h1: spot(0.1, '#c060ff', 0.14), h2: ['luz', 1.1, 1.5, -2.05, {w: 0.9, h: 2.0, c: '#ffd040', a: 0.16}]}});

const sofaF = (x: number, z: number): Pr => ['sofa', x, 0.16, z, {drift: 0.06}];
sc(24, 'banheiro', {nicoB: n3(1.7, -1.55, {hide: true, expr: 'shock'}), bia: bia(-0.35, -0.58, {hide: true, plat: 0.47, expr: 'angry'})}, [
  s(202.76, 'W:0.55,0.55,-1.4,0.85', {el: 16}, {p: {pb: sp('pombo', 0.55, 0.75, -1.4, 0.42), agua: ['luz', 0.55, 0.52, -1.5, {w: 0.5, h: 0.04, d: 0.5, c: '#4ab0e8'}], pocas: ['luz', 0.3, 0.02, -0.8, {w: 1.8, h: 0.006, d: 1.4, c: '#4ab0e8', a: 0.7}]}}),
  s(204.94, 'W:0.45,0.9,-0.8,2.1', {el: 9}, {loc: 'alagada', m: {nicoB: {hide: false}, bia: {hide: false}}, p: {pb: null, agua: null, pocas: null, sofa: sofaF(-0.35, -0.6), pmb: sp('pombo', 0.9, 1.7, -1.4, 0.34)}}),
  s(209.0, 'MS:bia', {az: 8, push: 1.08}, {m: {bia: {talk: true, act: 'point'}}, ov: [['shout', '"Você está destruindo a casa!"']]}),
], {props: {}});

sc(25, 'alagada', {nicoB: n3(0.3, 0.15, {expr: 'worried', act: 'armout'}), bia: bia(-1.45, -1.23, {plat: 0.47, expr: 'sad'})}, [
  s(211.92, 'MS:nicoB', {az: -8}, {ov: [cnt(29, '17 h restantes|R')]}),
  s(216.84, 'W:-0.55,0.9,-0.4,1.55', {az: 6, el: 8}, {m: {nicoB: {act: 'hug'}}}),
  s(220.2, 'MCU:nicoB', {az: -6, push: 1.1}, {m: {nicoB: {act: 'think'}}}),
], {props: {sofa: sofaF(-1.45, -1.25)}});

const bolhas = (l: [string, number, number, number, string?][]) => Object.fromEntries(l.map(([t, x, y, w, c], i) => [`b${i}`, sp('bolha', x, y, -1.3 - (i % 3) * 0.45, w, {t, c: c ?? '#e8f4ff'})]));
sc(26, 'memoria', {nicoB: n3(0, -0.4, {expr: 'sad', view: 'back'})}, [
  s(223.14, 'W:0,1.2,-1.1,2.1', {el: 5}, {p: bolhas([['dente', -1.2, 1.35, 0.55], ['raio', 1.15, 1.6, 0.6], ['B', -0.7, 2.0, 0.5], ['abraco', 0.6, 2.05, 0.5]])}),
  s(225.8, 'W:0,1.2,-1.1,2.6', {el: 6}, {p: bolhas([['dente', -1.2, 1.35, 0.5, '#c8c8c8'], ['raio', 1.15, 1.6, 0.6], ['B', -0.7, 2.0, 0.4, '#b8b8b8'], ['abraco', 0.6, 2.05, 0.5]])}),
], {filter: 'saturate(.5)', props: {}});

sc(27, 'memoria', {nicoB: n3(0.45, -0.6, {expr: 'sad', view: 'back'}), bia: bia(0, 0, {hide: true})}, [
  s(228.78, 'W:0,1.25,-1.3,1.35', {}, {p: {b0: sp('bolha', -0.85, 1.25, -1.3, 0.75, {t: 'dente', c: '#ffe890'})}}),
  s(230.8, 'W:0,1.25,-1.3,1.35', {push: 1.04}, {p: {b1: sp('bolha', 0.0, 1.45, -1.3, 0.75, {t: 'raio', c: '#d8b8ff'})}}),
  s(232.4, 'W:0,1.25,-1.3,1.35', {push: 1.04}, {p: {b2: sp('bolha', 0.85, 1.25, -1.3, 0.75, {t: 'B', c: '#ffc0d8'})}}),
  s(233.86, 'MCU:nicoB', {az: 8}, {cut: true, m: {nicoB: {view: 'auto', act: 'think', expr: 'worried'}}}),
], {props: {}});

sc(28, 'palco', {nicoB: n3(-0.1, 0, {expr: 'sad', tool: 'placa:6,5', act: 'show'})}, [
  s(237.54, 'W:0.25,0.95,0,1.5', {el: 4}, {ov: [['mframe', 'E SE PARASSE AGORA?']]}),
  s(241.6, 'W:0.45,0.8,0.1,1.15', {el: 4}, {p: {liq: sp('liquidificador', 0.8, 0.68, 0.3, 0.55)}, ov: [['mframe', 'O FUTURO']]}),
], {filter: 'grayscale(.6) sepia(.35)', props: {}});

sc(29, 'corredor', {nicoB: n3(0.0, -1.3, {expr: 'sad'})}, [
  s(246.0, 'FS:nicoB', {az: 0, el: 6}, {p: {porta: ['open', 0, 0, -1.47, {w: 0.9}]}}),
  s(247.82, 'W:0,0.95,-1.4,1.25', {push: 1.06}, {m: {nicoB: {hide: true}}, p: {porta: null, barba: sp('barbona', 0, 0.28, -1.38, 0.8)}, ov: [cnt(33, '16 h restantes')]}),
  s(252.06, 'W:-0.9,1.3,-2.1,0.62', {}, {loc: 'banheiro', p: {barba: null, amp: null, d1: mirror('desenho', 0.3, {t: 'duas'}), dedo: box(-0.68, 1.02, -1.98, 0.05, 0.3, 0.05, '#f4c8a0')}}),
  s(255.6, 'W:-0.9,1.3,-2.1,0.62', {push: 1.05}, {loc: 'banheiro', p: {d1: sp('desenho', -1.2, 1.33, -2.07, 0.3, {t: 'duas'}), d2: sp('desenho', -0.9, 1.33, -2.07, 0.3, {t: 'uma'})}}),
  s(257.6, 'W:-0.9,1.3,-2.1,0.62', {push: 1.08}, {loc: 'banheiro', p: {d3: sp('desenho', -0.6, 1.33, -2.07, 0.3, {t: 'sem'})}}),
], {night: 0.4, props: {}});

const encheu = {bban: sp('barbona', -2.55, 0.75, -1.15, 1.0), br1: sp('tufos', -2.6, 0.95, -1.1, 0.5), folha: sp('folha', -2.3, 0.95, -1.08, 0.12)};
sc(30, 'banheiro', {nicoB: n3(-1.6, -0.9, {sit: true, expr: 'sad', tears: 'clear', act: 'idle'})}, [
  s(259.72, 'MS:nicoB', {az: 14}, {ov: [cnt(40, '15 h restantes')]}),
  s(262.3, 'W:-2.3,1.6,-2.1,1.0', {az: 14}, {cut: true}),
  s(264.32, 'MS:nicoB', {az: 18}, {cut: true, m: {nicoB: {tears: false, tool: 'caneca', act: 'show', expr: 'neutral'}}, p: {canec: null}}),
  s(267.6, 'W:-1.45,0.9,-0.6,1.7', {el: 8, push: 1.1}, {cut: true, m: {nicoB: {act: 'give'}}}),
], {props: {amp, abac: sp('desenho', -2.35, 1.65, -2.14, 0.6, {t: 'abacaxi'}), canec: sp('caneca', -1.05, 0.2, -0.3, 0.3), ...encheu}});

sc(31, 'banheiro', {nicoB: n3(0.25, -0.9, {expr: 'happy', tool: 'caneca', act: 'give'}), bia: bia(-1.0, 0.7, {hide: true, view: 'back'})}, [
  s(270.38, 'W:0,1.0,-0.9,1.55', {el: 4}),
  s(274.54, 'MS:nicoB', {az: 0, push: 1.06}, {ov: [cnt(45, '13 h restantes')]}),
], {night: 0.3, props: {amp, frame: ['frame', 0, 0, 0.55, {w: 1.55, t: 0.9}], olho: sp('olho', -0.95, 1.2, 0.62, 0.32)}});

// ---------------- cenas 32-39 ----------------
const molhado = {sofa: ['sofa', -0.3, 0.1, -1.5, {drift: 0.0, c: '#b8901c'}] as Pr};
sc(32, 'alagada', {val: P(2.4, -0.7, {boia: true, expr: 'angry'}), nicoB: n3(-1.55, -0.3, {expr: 'worried'})}, [
  s(278.66, 'W:0.35,0.9,-0.8,2.0', {el: 9}, {m: {val: {mv: [1.1, -0.2, 3.2]}}, ov: [['name', 'SEU VALADARES']]}),
  s(282.2, 'MCU:val', {az: -8}, {cut: true, m: {val: {tool: 'tesoura', act: 'rub', expr: 'smug'}}}),
  s(285.76, 'MS:val', {az: 8, push: 1.1}, {m: {val: {tool: null, act: 'point', talk: true, expr: 'angry'}}, ov: [['big', 'R$ 3.000|+ um sofá molhado']]}),
], {tod: 'day', filter: 'saturate(.8)', props: {...molhado, mecha: sp('tufos', 0.7, 0.14, 0.4, 0.4)}});

sc(33, 'alagada', {nicoB: n3(-0.25, -0.2, {plat: 2.1, roll: Math.PI, act: 'dance', expr: 'happy'}), val: P(1.1, 0.1, {boia: true, expr: 'surprised'})}, [
  s(288.4, 'W:0.3,1.25,-0.1,1.55', {el: -6}),
  s(292.0, 'MCU:val', {az: 0, push: 1.1}, {cut: true, m: {val: {calc: true}}}),
  s(294.42, 'MS:val', {az: -6}, {m: {val: {talk: true, expr: 'smug', act: 'point'}}, ov: [['shout', '"Trabalhe para mim."']]}),
], {props: {...molhado, lamp: ['luz', 0.9, 2.35, -0.9, {w: 0.28, h: 0.2, d: 0.28, c: '#ffe8a0', ball: true}], teto: box(0.0, 2.2, -0.9, 5.0, 0.14, 2.6, '#f4ead6'), viga: box(0.0, 2.15, 0.36, 5.0, 0.08, 0.08, '#8a5a36'), m1: box(-0.55, 2.11, -0.2, 0.14, 0.02, 0.2, '#3a2a20'), m2: box(0.05, 2.11, -0.3, 0.14, 0.02, 0.2, '#3a2a20')}});

sc(34, 'alagada', {val: P(1.05, -0.35, {expr: 'smug', boia: true}), nicoB: n3(-1.6, -1.2, {expr: 'worried'})}, [
  s(296.82, 'W:0.05,0.65,0.1,0.75', {el: 26}, {ov: [['contract', 1]]}),
  s(302.4, 'MS:val', {az: 6}, {cut: true, m: {val: {act: 'show', tool: 'caneta', talk: true}}, ov: [['shout', '"Assine."']]}),
], {filter: 'brightness(.85) hue-rotate(20deg)', props: {tampa: box(0.05, 0.45, 0.1, 1.0, 0.05, 0.6, '#a8703c'), ctr: sp('contrato', -0.1, 0.62, 0.1, 0.34), lupa: sp('lupa', 0.25, 0.58, 0.25, 0.2), can: sp('caneta', 0.42, 0.52, 0.2, 0.2)}});

sc(35, 'alagada', {bia: bia(-0.95, 0.35, {plat: 0, expr: 'sad', braid: 1}), nicoB: n3(0.45, -1.1, {tool: 'caneta', act: 'hold', expr: 'worried'}), val: P(1.5, -1.0, {expr: 'smug'})}, [
  s(304.56, 'MCU:bia', {az: 14}),
  s(307.8, 'W:0.0,0.9,-0.5,1.6', {az: 4}),
  s(309.24, 'MS:bia', {az: -8}, {cut: true, m: {bia: {braid: 0, act: 'cover', expr: 'closed'}}, p: {el: sp('elastico', -0.6, 0.12, 0.45, 0.14)}}),
], {filter: 'saturate(.55)', props: {sofa: ['sofa', -1.0, 0.1, 0.0, {c: '#b8901c'}]}});

sc(36, 'alagada', {nicoB: n3(0.0, 0.0, {tool: 'contrato', act: 'hold', talk: true, expr: 'angry'}), val: P(1.2, -0.3, {expr: 'shock'}), bia: bia(-1.35, -0.8, {expr: 'surprised'})}, [
  s(312.84, 'MS:nicoB,val', {az: -5}),
  s(316.9, 'FS:bia,nicoB,val', {az: 0, el: 10}, {m: {nicoB: {act: 'proud', expr: 'proud'}}, ov: [cnt(52, '11 h restantes')]}),
], {props: {sal: sp('copo', 0.55, 0.14, 0.75, 0.16), sofa: ['sofa', -1.5, 0.1, -1.55, {c: '#c89a1c'}]}});

const fila = () => ({viz1: P(0.95, 0.3, {bg: true, view: 'side', dir: -1}), viz2: P(1.55, 0.3, {bg: true, view: 'side', dir: -1}), viz3: P(2.15, 0.3, {bg: true, view: 'side', dir: -1}), viz4: P(2.75, 0.3, {bg: true, view: 'side', dir: -1})});
sc(37, 'fachada', {cotinha: P(-2.55, -1.0, {tool: 'telefone', act: 'ear', talk: true, expr: 'shock'}), bomb1: P(-1.55, -0.2, {expr: 'surprised'}), bomb2: P(-0.95, -0.45, {expr: 'surprised'}), val: P(0.25, 0.75, {tool: 'ingresso', act: 'give', expr: 'grin'}), ...fila()}, [
  s(320.88, 'W:0.1,1.1,-0.6,3.4', {el: 8}),
  s(323.2, 'MS:cotinha', {az: 12}, {cut: true}),
  s(325.4, 'W:-0.2,0.9,-0.5,2.6', {el: 7}, {cut: true, m: {cotinha: {talk: false}}}),
  s(327.3, 'MS:val', {az: -10, push: 1.08}, {cut: true}),
], {tod: 'day', props: {barba: sp('barbona', -0.2, 0.62, -1.75, 1.45), truck: ['truck', 3.1, 0, -1.35]}});

sc(38, 'cozinha', {bia: bia(0.25, -0.2, {tool: 'telefone', act: 'ear', expr: 'worried'})}, [
  s(328.86, 'MS:bia', {az: -6}, {ov: [['name', 'A TIA LIGOU']]}),
  s(332.92, 'W:-0.3,0.95,-1.1,1.75', {el: 7}, {ov: [cnt(58, '10 h restantes')]}),
], {tod: 'day', filter: 'sepia(.2) saturate(1.2)', props: kit({clk: clk(2, 0), mala: sp('mala', -0.35, 0.3, -0.4, 0.62), fila: sp('barbona', -0.35, 1.42, -2.09, 0.55), fone: box(0.62, 1.3, -2.14, 0.18, 0.3, 0.06, '#24202c'), bchao: sp('barbona', 2.05, 0.3, -1.95, 0.6)})});

sc(39, 'corredor', {nicoB: n3(0.2, -0.45, {tool: 'bengala', act: 'tired', expr: 'tired'}), val: P(-1.75, -0.55, {view: 'side', dir: 1, act: 'pull', expr: 'angry'})}, [
  s(336.44, 'FS:nicoB,val', {az: -10, el: 9}, {m: {nicoB: {x: -0.5, mv: [0.8, -0.3, 7.5]}, val: {x: -2.3, mv: [-1.0, -0.4, 7.5]}}}),
  s(340.4, 'W:-0.2,0.6,-0.4,1.7', {el: 14}),
], {night: 0.35, props: {porta: ['open', 0, 0, -1.47, {w: 0.9}], bal: sp('balde', -0.55, 0.24, 0.05, 0.42), sand: sp('sandalia', -1.05, 0.09, 0.15, 0.3), d1: box(1.9, 0.9, -1.55, 0.05, 0.5, 0.004, '#8a6a48')}});

// ---------------- cenas 40-46 ----------------
const barbaChao = {t1: sp('tufos', 0.2, 0.09, 0.45, 0.6), t2: sp('tufos', 1.3, 0.09, 0.2, 0.7)};
sc(40, 'cozinha', {bia: bia(-0.35, 0.1, {tool: 'copo', act: 'hold'}), nicoB: n3(0.95, 0.55, {hide: true, tool: 'colher', act: 'hold', expr: 'tired', view: 'back'})}, [
  s(344.52, 'MS:bia', {az: 14, el: 6}),
  s(346.78, 'MCU:bia', {az: 8, push: 1.12}),
  s(351.16, 'FS:nicoB,bia', {az: -4, el: 8}, {cut: true, m: {nicoB: {hide: false, x: 0.7, z: -0.1, view: 'auto', tool: null, act: 'idle', expr: 'worried', pegShirt: true}}, p: {meiaT: sp('meia', -0.85, TOP + 0.08, -0.45, 0.24)}}),
  s(353.2, 'MS:nicoB', {az: -8, push: 1.06}, {m: {nicoB: {act: 'think'}}}),
  s(355.46, 'MS:nicoB,bia', {az: -10, push: 1.06}, {m: {nicoB: {act: 'talk', talk: true}}, ov: [['shout', '"Quem é você?"']]}),
], {night: 0.45, props: kit({clk: clk(10, 0), ...barbaChao, preg: sp('pregador', -1.15, TOP + 0.05, -0.35, 0.14)})});

sc(41, 'cozinha', {bia: bia(-0.55, 0.1, {gray: true}), nicoB: n3(0.65, -0.05, {gray: true, pegShirt: true, expr: 'worried'})}, [
  s(356.54, 'FS:nicoB,bia', {az: 0, el: 7}, {ov: [['rew', 'LEMBRA?']]}),
  s(360.68, 'W:0.05,0.95,0.3,0.75', {el: 4, push: 1.08}, {ov: [['rew', '◀◀']]}),
], {night: 0.2, filter: 'saturate(.55)', props: kit({clk: clk(10, 0), meiaF: sp('meia', 0.05, 0.95, 0.3, 0.34)})});

sc(42, 'quarto', {nico: P(0.45, -0.1, {sit: true, expr: 'happy', pegNose: false, puppet: true, act: 'show'}), bia: bia(-0.45, 0.0, {sit: true, act: 'hug', expr: 'worried'})}, [
  s(363.64, 'W:0,0.85,-0.3,1.45', {el: 8}, {ov: [['bolt', 1]]}),
  s(367.3, 'MS:nico,bia', {az: -6, push: 1.08}, {m: {nico: {talk: true, pegNose: true}, bia: {expr: 'happy'}}, ov: [['shout', '"E vim ficar com você."']]}),
], {night: 0.55, filter: 'sepia(.2) saturate(1.1)', props: {tenda: ['tent', 0, 0, -0.7], trav: sp('pao', -0.45, 0.5, 0.25, 0.01), lant: ['luz', 0.0, 0.14, 0.15, {w: 0.16, h: 0.22, d: 0.16, c: '#ffb040', ball: true}], c1: box(-1.2, 0.45, -0.7, 0.06, 0.9, 0.4, '#8a5a36'), c2: box(1.2, 0.45, -0.7, 0.06, 0.9, 0.4, '#8a5a36')}});

sc(43, 'cozinha', {bia: bia(-0.55, 0.05, {tool: 'copo', act: 'hold', tears: true, expr: 'sad'}), nicoB: n3(0.65, -0.05, {expr: 'worried', puppet: true, act: 'show', pegShirt: true})}, [
  s(371.46, 'CU:bia', {az: 8}),
  s(373.6, 'CU:nicoB', {az: -8}, {cut: true}),
  s(375.52, 'MS:nicoB,bia', {az: 0, push: 1.1}, {cut: true, m: {bia: {expr: 'shock'}}}),
], {night: 0.45, props: kit({clk: clk(10, 0)})});

sc(44, 'cozinha', {nicoB: n3(0.7, -0.1, {expr: 'worried', act: 'idle'}), bia: bia(-0.45, 0.1, {tears: true, expr: 'sad'})}, [
  s(378.92, 'W:0.1,0.3,0.35,0.85', {el: 20}, {p: {cac: sp('cacos', -0.1, 0.1, 0.45, 0.62), meiaC: sp('meia', 0.55, 0.1, 0.4, 0.3)}}),
  s(381.4, 'FS:nicoB,bia', {az: -6, el: 9}, {cut: true, m: {bia: {mv: [-2.2, -0.9, 1.6], act: 'walk'}}}),
  s(383.1, 'MS:nicoB', {az: 6}, {cut: true, m: {bia: {hide: true}, nicoB: {mv: [1.7, -1.4, 3.6], act: 'walk', tears: 'clear', expr: 'sad'}}}),
], {night: 0.55, props: kit({clk: clk(10, 0), poca: ['luz', 0.0, 0.012, 0.45, {w: 0.9, h: 0.004, d: 0.4, c: '#8ac8f0', a: 0.6}]})});

const gasto = {f1: box(0.3, 1.55, -2.17, 0.34, 0.28, 0.004, '#4a6a64'), f2: box(1.02, 0.65, -2.17, 0.34, 0.28, 0.004, '#4a6a64'), mancha: box(-0.72, 1.15, -2.08, 0.18, 0.12, 0.004, '#6a7a6a')};
sc(45, 'banheiro', {nicoB: n3(0.0, -0.2, {plat: -0.27, puppet: true, act: 'sweep', expr: 'neutral', pegShirt: true})}, [
  s(387.02, 'W:0.0,0.6,0.0,1.3', {el: 36}, {ov: [cnt(64, '9 h restantes')]}),
  s(391.26, 'MS:nicoB', {az: 6, el: 24}),
  s(394.6, 'MCU:nicoB', {az: 6, el: 14}, {m: {nicoB: {act: 'show', expr: 'surprised'}}}),
  s(396.74, 'MS:nicoB', {az: 10, el: 14}, {m: {nicoB: {act: 'hide', puppet: false, expr: 'neutral'}}}),
], {filter: 'saturate(.75)', props: {amp, ...gasto, poca: ['luz', 0.0, 0.012, 0.45, {w: 1.6, h: 0.004, d: 0.7, c: '#4ab0e8', a: 0.6}], tf: sp('tufos', 0.75, 0.09, 0.45, 0.7)}});

const face = (o: any = {}) => sp('espelhoFala', -0.9, 1.33, -2.07, 0.72, o);
sc(46, 'banheiro', {nicoB: n3(0.15, -1.25, {expr: 'neutral', view: 'side', dir: -1})}, [
  s(398.06, 'W:-0.35,1.05,-1.7,1.15', {az: 4}, {ov: [cnt(70, '7 h restantes')]}),
  s(402.02, 'W:-0.9,1.33,-2.1,0.62', {}, {cut: true, p: {face: face({talk: 1})}}),
  s(404.22, 'MCU:nicoB', {az: 8}, {cut: true, m: {nicoB: {talk: true, expr: 'proud'}}, p: {face: face()}, ov: [['shout', '"Pianista."']]}),
  s(405.16, 'W:-0.9,1.33,-2.1,0.62', {}, {cut: true, m: {nicoB: {talk: false}}, p: {face: face({talk: 1})}, ov: [['shout', '"Isso é o que você faz."']]}),
  s(406.9, 'MCU:nicoB', {az: -6}, {cut: true, m: {nicoB: {talk: true, expr: 'worried'}}, p: {face: face()}, ov: [['shout', '"Senhor do Sovaco Trançado?"']]}),
  s(409.0, 'W:-0.9,1.33,-2.1,0.62', {}, {cut: true, m: {nicoB: {talk: false}}, p: {face: face({talk: 1})}, ov: [['shout', '"Infelizmente, também."']]}),
], {night: 0.3, filter: 'hue-rotate(35deg)', props: {face: face(), viol: ['luz', -0.9, 1.33, -2.12, {w: 1.25, h: 1.25, d: 0.004, c: '#a060ff', a: 0.35, ball: true}]}});

// ---------------- cenas 47-52 ----------------
const ampG = sp('ampulheta', 0, 1.5, -2.22, 0.75);
const reflexos = () => ({refV: P(-1.55, -0.9, {beard: 1.0, tool: 'violino', act: 'hold', expr: 'closed'}), refC: P(1.55, -0.9, {beard: 1.0, tool: 'bolo', act: 'give', expr: 'happy'}), refE: P(0.6, -1.7, {beard: 1.0, tool: 'mic', act: 'eat', talk: true, expr: 'proud'})});
const focos = {f1: spot(-1.75, '#4a80ff', 0.2), f2: spot(1.75, '#ff60b0', 0.2), f3: ['luz', 0.65, 1.3, -2.2, {w: 0.8, h: 2.4, c: '#ffd040', a: 0.18}] as Pr};
sc(47, 'espelhos', {nicoB: n3(-0.1, 0.1, {expr: 'worried'}), ...reflexos()}, [
  s(410.86, 'W:0,0.95,-0.9,2.0', {el: 9}),
  s(413.2, 'MS:refV', {az: 10}, {cut: true}),
  s(415.0, 'MS:refC', {az: -10}, {cut: true}),
  s(416.6, 'MS:refE', {az: 26, el: 9}, {cut: true}),
], {night: 0.2, props: {amp: ampG, ...focos}});

sc(48, 'espelhos', {nicoB: n3(0, -0.1, {expr: 'shock'}), ...reflexos()}, [
  s(418.98, 'FS:refV,nicoB,refC', {az: 0, el: 9}, {m: {refV: {mv: [-0.8, 0.0, 2.6]}, refC: {mv: [0.8, 0.0, 2.6]}, refE: {mv: [0.5, -0.8, 2.6]}}}),
  s(423.86, 'W:0.2,0.85,-0.2,1.5', {el: 12}, {m: {refE: {talk: false}}, ov: [cnt(83, '4 h restantes')]}),
], {night: 0.3, filter: 'hue-rotate(-20deg) saturate(1.2)', props: {amp: ampG, moch: sp('mochila', 1.5, 0.25, 0.35, 0.45)}});

sc(49, 'banheiro', {nicoB: n3(0.05, -0.6, {expr: 'sad', act: 'armout'})}, [
  s(428.0, 'MS:nicoB', {az: -10, push: 1.08}),
  s(430.6, 'W:-0.9,1.33,-2.1,0.62', {}, {cut: true, p: {art: mirror('nota', 0.01), art2: sp('cartola', -0.9, 1.5, -2.06, 0.3), art3: sp('desenho', -0.9, 1.25, -2.07, 0.4, {t: 'sem'})}}),
  s(433.44, 'CU:nicoB', {push: 1.08}, {cut: true, m: {nicoB: {act: 'idle', talk: true}}, ov: [['shout', '"Quem volta para casa?"']]}),
], {filter: 'sepia(.5)', props: {amp: ampS, lat: ['luz', 1.3, 1.3, -2.14, {w: 0.5, h: 2.2, c: '#ffe0a0', a: 0.3}]}});

const atal = sp('atalho', -0.9, 1.33, -2.04, 0.55);
sc(50, 'banheiro', {nicoB: n3(0.15, -0.9, {expr: 'neutral'}), bia: bia(0, 0, {hide: true})}, [
  s(436.14, 'W:-0.45,1.05,-1.6,1.25', {push: 1.12}, {p: {atal}}),
  s(443.88, 'MS:nicoB', {az: -14}, {cut: true, m: {nicoB: {expr: 'surprised'}}, p: {mem: sp('bolha', -0.55, 1.75, -0.7, 0.34, {t: 'abraco', c: '#ffc0d8'})}, ov: [['shout', 'hi hi hi']]}),
  s(445.82, 'MS:nicoB', {az: -6, push: 1.08}, {m: {nicoB: {act: 'reach', expr: 'neutral'}}}),
], {night: 0.6, props: {amp: ampS}});

sc(51, 'banheiro', {nicoB: n3(0.75, -1.0, {expr: 'surprised'})}, [
  s(448.14, 'W:1.9,0.35,-1.85,0.95', {el: 18}, {p: {dz: sp('desenhoMeia', 1.85, 0.24, -1.9, 0.5)}}),
  s(451.5, 'MS:nicoB', {az: -10}, {cut: true, m: {nicoB: {x: 1.0, tool: 'desenhoMeia', act: 'show', expr: 'neutral'}}, p: {dz: null}}),
  s(454.6, 'MCU:nicoB', {az: 8, push: 1.08}, {m: {nicoB: {expr: 'happy'}}}),
  s(457.66, 'MCU:nicoB', {push: 1.14}, {m: {nicoB: {expr: 'grin', act: 'talk', talk: true}}, ov: [['pig', 'ROOONC!']]}),
], {night: 0.45, props: {amp: ampS, faixa: ['luz', 1.9, 0.02, -1.6, {w: 0.9, h: 0.006, d: 0.9, c: '#ffb040', a: 0.7}]}});

sc(52, 'corredor', {bia: bia(-0.45, -0.3, {sit: true, view: 'side', dir: -1, expr: 'sad'}), nicoB: n3(0.75, -0.3, {expr: 'grin', act: 'talk', talk: true})}, [
  s(458.78, 'W:0,0.85,-0.4,1.3', {el: 5}, {ov: [['pig', 'ROINC!']]}),
  s(463.62, 'W:0,0.85,-0.4,1.3', {push: 1.08}, {m: {bia: {expr: 'happy'}, nicoB: {talk: false, act: 'idle'}}, ov: [['shout', 'hi…']]}),
  s(466.16, 'MS:nicoB', {az: -10, el: 2}, {loc: 'banheiro', m: {bia: {hide: true}, nicoB: {x: 0.1, z: -0.6, tool: 'desenhoMeia', act: 'show', expr: 'proud'}}, p: {meio: null, face: face(), porta: ['open', 2.0, 0, -2.08, {w: 0.5}], quente: ['luz', 2.0, 1.0, -2.05, {w: 0.5, h: 1.9, c: '#ffb050', a: 0.55}]}}),
  s(469.8, 'MS:nicoB', {az: 8, push: 1.06}, {loc: 'banheiro', m: {nicoB: {act: 'no'}}, p: {face: null}}),
], {props: {meio: ['halfwall', 0, 0, -0.2]}});

// ---------------- cenas 53-57 ----------------
sc(53, 'rua', {nicoB: n3(-1.9, -0.1, {tool: 'colher', act: 'tiredWalk', expr: 'tired', view: 'side', dir: 1})}, [
  s(472.78, 'W:-0.3,0.9,-0.6,2.4', {el: 7}, {m: {nicoB: {mv: [-0.9, -0.1, 8.4]}}, ov: [cnt(90, '2 h restantes')]}),
  s(476.46, 'W:-1.3,0.6,0.1,1.2', {el: 9}),
], {night: 0.4, props: {les: sp('lesma', -2.6, 0.14, 0.55, 0.55)}});

sc(54, 'palco', {nicoB: n3(0.0, -0.1, {plat: 1.9, roll: Math.PI, act: 'dance', expr: 'happy'}), jur1: P(-1.55, 0.95, {sit: true, view: 'back'}), jur2: P(1.7, 0.95, {sit: true, view: 'back'})}, [
  s(481.2, 'W:-0.1,1.05,-0.3,2.1', {el: 9}, {ov: [cnt(96, '1 h restante')]}),
  s(485.1, 'W:-1.3,0.95,-0.8,1.3', {el: 8}, {m: {nicoB: {plat: 0, roll: 0, x: -1.0, z: -0.9, act: 'write'}}, ov: [['pig', '♪ Ó ♪']]}),
  s(488.6, 'W:0.45,0.85,0.0,1.3', {el: 8}, {cut: true, m: {nicoB: {x: 0.15, z: -0.1, act: 'show', tool: 'cartola'}}, p: {cap: sp('capivara', 1.15, 0.34, 0.2, 0.7)}}),
  s(490.0, 'W:-0.1,1.05,-0.3,2.0', {el: 9}, {m: {nicoB: {tool: null, plat: 1.9, roll: Math.PI, act: 'dance'}}}),
], {night: 0.25, props: {h1: spot(-0.9, '#fff4c0', 0.2), h2: spot(0.9, '#ffd060', 0.2)}});

sc(55, 'juri', {...abertos(), nicoB: n3(0.0, -2.8, {plat: 0.6, act: 'proud', expr: 'proud'}), bia: bia(-0.85, 0.5, {hide: true, tool: 'mala', expr: 'sad'})}, [
  s(492.0, 'W:0,0.95,-0.6,1.9', {az: -6, el: 7}, {m: {jur1: {expr: 'closed', hd: 0.4}, jur2: {tool: 'conta', act: 'show'}}, p: {cap: sp('capivara', 1.95, 0.34, 0.2, 0.7)}}),
  s(495.6, 'W:0.3,0.9,-0.4,1.7', {az: 8, el: 7}, {p: {cap: sp('capivara', 2.0, 0.34, 0.2, 0.7, {anim: 'leave'})}}),
  s(497.9, 'MS:bia', {az: 14, push: 1.1}, {loc: 'plateia', m: {bia: {hide: false}, jur1: {hide: true}, jur2: {hide: true}, jur3: {hide: true}, nicoB: {hide: true, x: 0.6, z: -2.9, plat: 0.3}}, p: {cap: null, mj: null, toa: null, tt: null, c1: null, c2: null, camp: null}}),
], {night: 0.3, props: {...mesaJ}});

sc(56, 'juri', {...abertos({expr: 'neutral'}), nicoB: n3(0.0, -2.8, {plat: 0.6, expr: 'tired', act: 'tired'}), bia: bia(-1.9, 0.45, {tool: 'mala', expr: 'sad'})}, [
  s(501.18, 'W:-1.0,0.95,-0.9,1.9', {az: 6, el: 8}, {ov: [['cnt', '100 anos|23:58']]}),
  s(506.5, 'W:0,0.95,-0.7,1.45', {el: 6}, {cut: true, m: {bia: {hide: true}, jur1: {tool: 'placa:4', act: 'show'}, jur2: {tool: 'placa:5', act: 'show'}, jur3: {tool: 'placa:Zzz', act: 'show', expr: 'closed'}}, p: {c1: null, c2: null}, ov: [['glow', 1]]}),
], {night: 0.3, props: {...mesaJ, rel: sp('relogio', 1.75, 1.75, -3.15, 0.55, {h: 11, m: 58})}});

sc(57, 'plateia', {apres: P(-2.6, -2.0, {act: 'reach', expr: 'neutral'}), bia: bia(0.0, -0.3, {tool: 'mala', view: 'back', expr: 'sad'}), nicoB: n3(-0.35, -2.9, {plat: 0.3, expr: 'shock'})}, [
  s(512.1, 'W:0.2,0.95,-1.2,2.5', {el: 9}, {m: {bia: {mv: [0.2, 0.55, 4.0], act: 'walk'}}, ov: [['dark', 0.25]]}),
  s(513.8, 'W:2.4,0.7,-0.6,1.4', {el: 7}, {cut: true, m: {bia: {x: 1.75, z: 0.0, mv: [2.3, -0.35, 3.8], act: 'walk'}}, ov: [['pig', 'BIII!'], ['dark', 0.3]]}),
  s(517.6, 'MCU:nicoB', {az: 0, push: 1.1}, {cut: true, m: {nicoB: {talk: true}}, ov: [['dark', 0.2]]}),
], {night: 0.55, props: {carro: sp('carroTia', 3.1, 0.6, -0.7, 2.0), farol: ['luz', 2.0, 0.55, -0.6, {w: 0.22, h: 0.16, d: 0.1, c: '#fffbe0', ball: true}], intr: box(-2.9, 1.0, -2.0, 0.14, 0.24, 0.08, '#c8ccd4')}});

// ---------------- cenas 58-65 ----------------
const foco = {foco: ['luz', 0.2, 1.3, -2.45, {w: 1.3, h: 2.5, c: '#ffc860', a: 0.22}] as Pr};
sc(58, 'palco', {nicoB: n3(0.2, 0.05, {tool: 'colher', act: 'write', expr: 'neutral'})}, [
  s(521.42, 'W:0.55,0.85,0.05,0.75', {az: -6}),
  s(523.84, 'MS:nicoB', {az: -10}, {cut: true, ov: [['pig', 'TOC, TOC']]}),
  s(524.76, 'MCU:nicoB', {az: 6, push: 1.08}, {m: {nicoB: {pegNose: true, tool: null, act: 'idle'}}}),
  s(527.6, 'MS:nicoB', {az: 4, push: 1.08}, {m: {nicoB: {puppet: true, act: 'show'}}}),
], {night: 0.6, props: foco});

const vazias = {v1: box(-1.9, 0.3, -0.5, 0.01, 0.01, 0.01, '#ffffff')};
sc(59, 'plateia', {nicoB: n3(0.85, 1.2, {pegNose: true, puppet: true, act: 'show', view: 'back'}), bia: bia(0.0, -1.0, {tool: 'mala', view: 'back', expr: 'sad'})}, [
  s(530.46, 'W:-0.1,0.8,-0.2,1.5', {el: 9}),
  s(534.72, 'W:-0.1,0.8,-0.2,1.5', {push: 1.08}, {m: {nicoB: {talk: true}}, ov: [['shout', '"Quem é a senhora?"']]}),
  s(536.86, 'MS:bia', {az: 8}, {cut: true, m: {nicoB: {talk: false, hide: true}, bia: {view: 'auto', expr: 'surprised'}}}),
], {night: 0.55, props: {...vazias, mic: sp('micPe', 0.5, 0.5, 1.15, 0.3), fio: ['luz', 0.0, 0.02, -1.0, {w: 0.55, h: 0.006, d: 0.8, c: '#ffc860', a: 0.55}]}});

sc(60, 'palco', {nicoB: n3(-0.35, 0, {expr: 'shock', act: 'talk', talk: true, pegNose: true}), jur1: P(-1.55, 0.6, {sit: true, expr: 'closed'})}, [
  s(537.92, 'FS:nicoB', {az: -8, el: 8}, {m: {nicoB: {act: 'bounce', roll: -0.55, talk: false}}}),
  s(541.6, 'MS:nicoB', {az: 6}, {m: {nicoB: {roll: 0, act: 'talk', talk: true, expr: 'grin'}}, ov: [['pig', 'ROOONC!']]}),
  s(544.4, 'MS:jur1', {az: 14}, {cut: true, m: {nicoB: {talk: false, act: 'idle'}, jur1: {sit: false, expr: 'shock', act: 'bounce'}}}),
], {night: 0.35, props: {h1: spot(0, '#fff4c0', 0.2), tf: sp('tufos', 0.35, 0.09, 0.3, 0.8)}});

sc(61, 'plateia', {bia: bia(0.0, 0.1, {expr: 'sad', tool: 'mala'}), nicoB: n3(0.75, -2.9, {plat: 0.04, expr: 'worried'})}, [
  s(546.84, 'W:-0.3,0.4,0.25,0.75', {el: 10}, {m: {bia: {tool: null, expr: 'happy'}}, p: {mala: sp('mala', -0.55, 0.3, 0.4, 0.55)}}),
  s(548.78, 'MCU:bia', {az: -8, push: 1.1}, {cut: true, m: {bia: {talk: true}}, ov: [['shout', '"Sou a Bia."']]}),
  s(550.86, 'W:0.45,0.95,-2.4,1.1', {push: 1.1}, {cut: true, m: {bia: {talk: false, hide: true}}, ov: [['glow', 1]]}),
], {night: 0.55, props: {feixe: ['luz', 0.75, 1.5, -3.05, {w: 0.7, h: 2.8, c: '#fff0b0', a: 0.3}]}});

sc(62, 'memoria', {nicoB: n3(0.2, 0, {expr: 'happy', act: 'hug'}), bia: bia(-0.35, 0.05, {expr: 'happy', act: 'hug2'}), nico: P(0.2, 0, {hide: true})}, [
  s(555.0, 'W:0,1.1,-0.8,1.55', {el: 4}, {p: bolhas([['dente', -1.25, 1.2, 0.6, '#ffe890'], ['raio', 0.0, 2.05, 0.6, '#d8b8ff'], ['B', 1.25, 1.2, 0.6, '#ffc0d8']])}),
  s(561.82, 'MS:nicoB,bia', {az: 14}, {loc: 'palco', m: {nicoB: {beard: 0.75}}, p: {b0: null, b1: null, b2: null, tf: sp('tufos', 0.55, 0.09, 0.4, 0.9)}}),
  s(564.6, 'MS:nicoB,bia', {az: -14, push: 1.06}, {loc: 'palco', m: {nicoB: {beard: 0.3}}, p: {tf2: sp('tufos', -0.6, 0.09, 0.45, 0.8)}}),
], {night: 0.1, props: {}});

const publico = () => ({viz1: P(-2.6, -1.3, {bg: true, act: 'clap'}), viz2: P(-1.75, -1.5, {bg: true, act: 'clap'}), viz3: P(-0.95, -1.35, {bg: true, act: 'clap'}), viz4: P(1.15, -1.45, {bg: true, act: 'clap'}), viz7: P(2.0, -1.3, {bg: true, act: 'clap'})});
sc(63, 'palco', {nico: P(0.25, 0, {expr: 'grin', tool: null}), bia: bia(-0.35, 0.05, {expr: 'happy'}), jur1: P(-1.6, 0.95, {sit: true, tool: 'placa:10', act: 'show'}), jur2: P(1.6, 0.95, {sit: true, tool: 'placa:10', act: 'show'}), ...publico()}, [
  s(567.48, 'W:0,0.95,-0.2,2.3', {el: 16}),
  s(571.6, 'W:0,0.85,0.2,1.3', {el: 10}, {ov: [['big', 'R$ 3.000|um segundo antes|T']]}),
], {props: {chq: sp('cheque', -0.05, 0.3, 0.4, 0.76), rel: ['sign', 1.55, 2.4, -2.45, {w: 0.8, h: 0.3, t: '23:59:59', bg: '#101828', fg: '#ff5a40', s: 50}], f1: spot(-1.6, '#ff5040', 0.2), f2: spot(1.6, '#ffd040', 0.22), ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((i) => [`fg${i}`, ['luz', -2.6 + i * 0.75, 2.5 + (i % 3) * 0.15, -2.4, {w: 0.12, h: 0.12, d: 0.12, c: i % 2 ? '#ff6a4a' : '#ffd040', ball: true}] as Pr]))}});

sc(64, 'cozinhaM', {nico: P(0.2, -0.45, {expr: 'happy', tool: 'leite', act: 'give'}), bia: bia(-1.95, -0.62, {sit: true, expr: 'happy', braid: 1})}, [
  s(575.74, 'W:-0.7,0.85,-0.8,1.65', {el: 9}),
  s(580.6, 'MS:nico,bia', {az: 6, el: 8}),
  s(583.38, 'W:-0.95,0.78,-0.5,0.55', {el: 16}, {cut: true, m: {nico: {hide: true}, bia: {hide: true}}, p: {}}),
], {tod: 'day', props: {clk: clk(8, 0), pao: sp('pao', -1.25, TOP + 0.075, -0.5, 0.22), leite: sp('leite', -0.95, TOP + 0.11, -0.42, 0.16), rec: sp('recibo', -2.45, 1.2, -1.55, 0.34), sol: ['luz', -0.35, 1.55, -2.06, {w: 1.2, h: 0.85, c: '#fff0b0', a: 0.3}]}});

sc(65, 'corredor', {nico: P(0.55, -1.0, {expr: 'worried', act: 'reach', view: 'back'}), bia: bia(-2.2, -1.2, {expr: 'neutral'})}, [
  s(587.24, 'W:-0.1,1.05,-1.3,1.6', {el: 5}),
  s(589.04, 'W:0.8,1.15,-1.4,0.55', {push: 1.12}, {cut: true, m: {nico: {hide: true}}, p: {az: az(0.82, 1.18, -1.38, {talk: 1})}, ov: [['shout', '"Só vai esquecer uma pessoa."']]}),
  s(593.92, 'W:-0.1,1.05,-1.3,1.55', {push: 1.05}, {cut: true, m: {nico: {hide: false}}, p: {az: az(0.82, 1.18, -1.38)}, ov: [['final', 'E VOCÊ?|ABRIA A PORTA OU TRANCAVA PARA SEMPRE?']]}),
  s(595.86, 'W:0.35,1.0,-1.3,0.8', {push: 1.06}, {cut: true, ov: [['final', 'E VOCÊ?|ABRIA A PORTA OU TRANCAVA PARA SEMPRE?']]}),
], {tod: 'day', props: {porta: ['open', 0.62, 0, -1.47, {w: 0.3}], az: az(0.82, 1.18, -1.38)}});

SC.sort((a, b) => a.t - b.t);
export const END = 599.17;
// ---------- expansão em planos ----------
export type Shot = {id: string; n: number; sc: Scene; loc: string; f: number; t0: number; k: number; cam: Cam; cast: Record<string, any>; props: Record<string, Pr>; ov: [string, any?][]; act0: Record<string, number>; mvs: Record<string, {from: [number, number]; to: [number, number]; t: number; d: number}>; cut: boolean};
export const SHOTS: Shot[] = [];
SC.forEach((c) => {
  let cast: Record<string, any> = Object.fromEntries(Object.entries(c.cast).map(([k, v]) => [k, {...(v as object)}]));
  let props: Record<string, Pr> = {...(c.props ?? {})}, loc = c.loc;
  const act0: Record<string, number> = {}, mvs: Shot['mvs'] = {};
  c.sh.forEach((h, k) => {
    cast = {...cast};
    let fr = Math.round(h.t * 30); while ((fr / 30) * 30 < fr) fr++;   // evita o quadro cair no plano anterior por ponto flutuante
    const t = fr / 30, moved = !!h.loc && h.loc !== loc;
    loc = h.loc ?? loc;
    for (const id of Object.keys(mvs)) if (moved) delete mvs[id];
    for (const [id, o] of Object.entries(h.m ?? {})) {
      const prev = cast[id]; if (!prev) throw new Error(`cena ${c.n}: ${id} fora do elenco`);
      const {mv, ...rest} = o as any, nx = {...prev, ...rest};
      if (rest.act !== undefined && rest.act !== prev.act) act0[id] = t;
      if (rest.x !== undefined || rest.z !== undefined) delete mvs[id];
      if (mv) { mvs[id] = {from: [nx.x, nx.z], to: [mv[0], mv[1]], t, d: mv[2]}; nx.x = mv[0]; nx.z = mv[1]; }
      cast[id] = nx;
    }
    props = {...props, ...(h.p ?? {})};
    const id = `c${c.n}_${k}`;
    // shortcut: enquadramento ajustado por tabela (fix.json), regerar se a cena mudar
    const x: any = (FIX as any)[id] ?? {};
    const shown = x.hide ? Object.fromEntries(Object.entries(cast).map(([k2, v]) => [k2, x.hide.includes(k2) ? {...(v as object), hide: true} : v])) : cast;
    SHOTS.push({id, n: c.n, sc: c, loc, f: fr, t0: t, k, cam: x.cam ?? h.cam, cast: shown, props, ov: [...(c.ov ?? []), ...(h.ov ?? [])], act0: {...act0}, mvs: {...mvs}, cut: k === 0 || !!h.cut || moved});
  });
});
export const TOTALF = Math.ceil(END * 30);
export const shotIdx = (f: number) => { let a = 0, b = SHOTS.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (SHOTS[m].f <= f) a = m; else b = m - 1; } return a; };
export const LOCS = ['cozinha', 'sala', 'banheiro', 'corredor', 'alagada', 'espelhos', 'fachada', 'quarto', 'rua', 'palco', 'cozinhaM', 'banheiroSemVaso', 'juri', 'plateia', 'memoria'];
export const ox = (loc: string) => 200 + 40 * LOCS.indexOf(loc);
