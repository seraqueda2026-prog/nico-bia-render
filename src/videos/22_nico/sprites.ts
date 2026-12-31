// Desenhos 2D (canvas -> textura) dos objetos da história: traço escuro + cor chapada, como as peças do elenco.
import * as THREE from 'three';
const INK = '#241726';
export const WIDE: Record<string, number> = {nota: 1, vapor: 1.8, rastro: 2.2, carroTia: 1.9, barbona: 1, cacos: 1.6, lagartixa: 1.6, sofaS: 1.6, lesma: 1.6, olho: 1.4, cheque: 2, lupa: 1};
export function sprite(k: string, o: any = {}): THREE.Texture {
  const asp = WIDE[k] ?? 1, c = document.createElement('canvas'); c.width = Math.round(512 * Math.min(asp, 2)); c.height = 512 * Math.min(asp, 2) / asp;
  const g = c.getContext('2d')!; g.scale(c.width / (100 * asp), c.height / 100); g.translate(50 * asp, 50);   // unidades: altura 100, centro (0,0), y para baixo
  g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 3;
  const fill = (col: string, lw = 3) => { g.fillStyle = col; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
  const poly = (pts: number[], col: string, lw = 3) => { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.closePath(); fill(col, lw); };
  const rect = (x: number, y: number, w: number, h: number, col: string, r = 3, lw = 3) => { g.beginPath(); g.roundRect(x, y, w, h, r); fill(col, lw); };
  const oval = (x: number, y: number, rx: number, ry: number, col: string, lw = 3, a = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); fill(col, lw); };
  const line = (pts: number[], w = 3, col = INK) => { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
  const stick = (pts: number[], w: number, col: string) => { line(pts, w + 5); line(pts, w, col); };
  const text = (t: string, x: number, y: number, s: number, col = INK) => { g.fillStyle = col; g.font = `bold ${s}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); };
  const eye = (x: number, y: number, r = 3.5) => oval(x, y, r, r, INK, 0);
  const sock = (open = 0) => {
    g.beginPath(); g.moveTo(-18, 48); g.lineTo(-16, 0); g.quadraticCurveTo(-22, -40, 8, -40); g.quadraticCurveTo(44, -38, 40, -18 - open * 6); g.quadraticCurveTo(36, -6, 14, -8); g.lineTo(18, 48); g.closePath(); fill('#e8e2d4', 3.5);
    for (const y of [26, 36]) line([-16, y, 17, y], 5, '#d8342a');
    if (open) oval(28, -9, 12, 6, '#7a2030', 3); eye(2, -24, 5); eye(20, -26, 5); oval(33, -30, 6, 5, '#f8d8c0'); line([31, -33, 35, -28], 1.5);
  };
  const drawing = (kind: string) => {   // desenho no vapor / papel
    const col = '#2a5a8a';
    if (kind === 'abacaxi') { oval(0, 12, 20, 27, '#f2c234'); for (let i = -2; i <= 2; i++) { line([-17, 12 + i * 10, 17, 2 + i * 10], 1.5); line([-17, 2 + i * 10, 17, 12 + i * 10], 1.5); } for (const [a, b] of [[-18, -38], [0, -46], [18, -38]]) poly([-6, -14, a, b, 8, -14], '#3f9a4a'); return; }
    g.beginPath(); g.arc(0, -5, 28, 0, 7); g.lineWidth = 4; g.strokeStyle = col; g.stroke(); eye(-10, -10); eye(10, -10);
    if (kind !== 'sem') line([-2, -5, 3, 2, -3, 3], 3, col);
    g.beginPath(); g.arc(0, 3, 11, 0.3, 2.84); g.stroke();
    for (const d of kind === 'duas' ? [-1, 1] : [1]) for (let i = 0; i < 4; i++) oval(d * (32 + i), 2 + i * 10, 5, 7, '#8ab8d8', 2);
  };
  switch (k) {
    case 'barba': { g.beginPath(); g.moveTo(-26, -50); g.quadraticCurveTo(0, -42, 26, -50); g.quadraticCurveTo(48, -20, 36, 12); g.quadraticCurveTo(46, 30, 30, 48); g.quadraticCurveTo(18, 36, 8, 49); g.quadraticCurveTo(-4, 36, -14, 49); g.quadraticCurveTo(-24, 36, -34, 47); g.quadraticCurveTo(-46, 28, -36, 10); g.quadraticCurveTo(-48, -20, -26, -50); g.closePath(); fill('#d8d4d8', 5);
      for (const x of [-18, -2, 14]) line([x, -30, x + 6, -8, x - 2, 14, x + 4, 32], 2.2, '#8a8490'); break; }
    case 'rastro': { g.beginPath(); g.moveTo(-105, 0); for (let x = -105; x <= 100; x += 30) g.quadraticCurveTo(x + 15, -40 - (x % 60 ? 6 : 0), x + 30, -14); g.lineTo(105, 10); for (let x = 105; x >= -100; x -= 30) g.quadraticCurveTo(x - 15, 42, x - 30, 14); g.closePath(); fill('#d8d4d8', 6); line([-80, 0, -20, -8, 40, 6, 90, -4], 3, '#8a8490'); break; }
    case 'barbona': { g.beginPath(); g.moveTo(-18, -42); g.quadraticCurveTo(0, -50, 18, -42); g.quadraticCurveTo(24, -10, 42, 20); g.quadraticCurveTo(52, 46, 30, 47); g.quadraticCurveTo(18, 40, 6, 48); g.quadraticCurveTo(-8, 40, -22, 48); g.quadraticCurveTo(-52, 46, -40, 20); g.quadraticCurveTo(-24, -12, -18, -42); g.closePath(); fill('#d8d4d8', 1.6);
      for (const x of [-20, -6, 8, 22]) line([x * 0.4, -34, x * 0.8, -8, x, 16, x * 1.3, 38], 0.9, '#8a8490'); break; }
    case 'tranca': for (let i = 0; i < 4; i++) oval((i % 2 ? 7 : -7), -36 + i * 22, 22 - i * 2, 15, '#6a3218', 4, i % 2 ? -0.5 : 0.5); oval(0, 45, 10, 6, '#d8342a', 3); break;
    case 'pregador': poly([-40, -14, 30, -18, 44, -8, -36, -2], '#ffd020', 5); poly([-36, 2, 44, 8, 30, 18, -40, 14], '#ffd020', 5); oval(-4, 0, 8, 8, '#b8bcc8', 4); break;
    case 'fantoche': sock(o.open); break;
    case 'meia': g.rotate(1.4); sock(0); oval(-6, 10, 6, 8, '#3a2a2c'); break;
    case 'boia': g.beginPath(); g.ellipse(0, 0, 48, 24, 0, 0, 7); g.ellipse(0, -5, 22, 8, 0, 0, 7); g.fillStyle = '#e8603a'; g.fill('evenodd'); g.lineWidth = 3; g.stroke(); for (const x of [-34, 34]) line([x, -12, x, 14], 8, '#ffffff'); break;
    case 'calc': rect(-32, -45, 64, 90, '#3a3a46', 10, 6); rect(-24, -36, 48, 22, '#bff0b0', 3, 3); for (let i = 0; i < 9; i++) rect(-23 + (i % 3) * 17, -6 + Math.floor(i / 3) * 16, 12, 11, '#f4f4f0', 2, 2); break;
    case 'aviso': rect(-34, -46, 68, 92, '#fbf6ea'); rect(-34, -46, 68, 22, '#d8342a'); text('DÍVIDA', 0, -35, 15, '#fff'); text('R$ 3.000', 0, 0, 15); text('VENCE', 0, 20, 12); text('00:00', 0, 34, 13, '#d8342a'); break;
    case 'colher': g.rotate(-0.6); stick([0, 40, 0, -18], 8, '#c8904a'); oval(0, -32, 13, 17, '#c8904a'); break;
    case 'rodo': g.rotate(-0.35); stick([0, -46, 0, 36], 5, '#c8904a'); rect(-30, 34, 60, 9, '#3a3a46'); rect(-30, 42, 60, 5, '#f2b234', 1, 2); break;
    case 'desentupidor': case 'desentStar': g.rotate(k === 'desentStar' ? 0 : 0.25); stick([0, -34, 0, 20], 7, '#c8904a'); g.beginPath(); g.moveTo(-30, 44); g.quadraticCurveTo(-26, 12, 0, 12); g.quadraticCurveTo(26, 12, 30, 44); g.closePath(); fill('#c8432a'); eye(-9, 26, 4); eye(9, 26, 4); line([-10, 36, 0, 39, 10, 36], 2.5);
      if (k === 'desentStar') { text('★', -28, -30, 20, '#ffd020'); text('★', 28, -18, 16, '#ffd020'); text('SOLO', 0, -45, 12, '#c8287a'); } break;
    case 'copo': case 'copoCai': if (k === 'copoCai') { g.rotate(1.0); text('💧', 26, -34, 18); } poly([-22, -34, 22, -34, 16, 36, -16, 36], '#cfeeff', 4); poly([-19, -8, 19, -8, 16, 33, -16, 33], '#6ac0f0', 0); break;
    case 'cacos': for (const [x, y, s] of [[-52, 8, 1], [-22, -10, 1.4], [8, 14, 0.9], [34, -4, 1.2], [56, 12, 0.8], [-4, 26, 0.7]]) poly([x - 10 * s, y, x + 2 * s, y - 12 * s, x + 12 * s, y + 6 * s], '#cfeeff', 2.5); oval(0, 34, 50, 9, '#8ad0f0', 0); break;
    case 'cartaz': rect(-48, -46, 96, 92, '#6a1a24'); text('★ SHOW DE ★', 0, -30, 11, '#ffd060'); text('TALENTOS', 0, -15, 16, '#fff'); text('NA PRAÇA', 0, 2, 11, '#ffd060'); rect(-40, 12, 80, 28, '#fbf6ea'); text('PRÊMIO', 0, 19, 9); text('R$ 3.000', 0, 31, 15, '#d8342a'); break;
    case 'relogio': { oval(0, 0, 44, 44, '#f8f6f0', 6); for (let i = 0; i < 12; i++) eye(Math.sin(i * Math.PI / 6) * 36, -Math.cos(i * Math.PI / 6) * 36, 2); const h = ((o.h ?? 0) + (o.m ?? 0) / 60) * Math.PI / 6, m = (o.m ?? 0) * Math.PI / 30; line([0, 0, Math.sin(h) * 20, -Math.cos(h) * 20], 5); line([0, 0, Math.sin(m) * 32, -Math.cos(m) * 32], 3, '#d8342a'); break; }
    case 'mala': g.beginPath(); g.arc(0, -22, 14, Math.PI, 0); g.lineWidth = 9; g.stroke(); rect(-40, -22, 80, 62, '#c87a3a', 10); line([-22, -20, -22, 38], 6, '#8a4a22'); line([22, -20, 22, 38], 6, '#8a4a22'); rect(-12, -2, 24, 14, '#fbf6ea', 2, 2); text('BIA', 0, 5, 9); break;
    case 'chave': g.beginPath(); g.arc(-22, 0, 16, 0, 7); g.lineWidth = 14; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#f2c234'; g.stroke(); stick([-6, 0, 38, 0], 7, '#f2c234'); stick([28, 0, 28, 16], 6, '#f2c234'); break;
    case 'azulejo': rect(-46, -46, 92, 92, '#4ab0b8', 8, 4); rect(-36, -36, 72, 72, '#7ad0d0', 6, 2); eye(-14, -10, o.eye ? 9 : 6); eye(14, -10, o.eye ? 9 : 6); if (o.eye) { eye(-12, -13, 2); }
      if (o.open) oval(0, 18, 13, 11, '#5a1a2a'); else line([-14, 16, 0, 21, 14, 16], 4); break;
    case 'ampulheta': poly([-30, -40, 30, -40, 4, 0, 30, 40, -30, 40, -4, 0], '#e8f8ff', 4); poly([-20, -26, 20, -26, 3, -2, -3, -2], '#f2c234', 0); poly([-25, 37, 25, 37, 8, 20, -8, 20], '#f2c234', 0); rect(-36, -48, 72, 9, '#8a5a36'); rect(-36, 39, 72, 9, '#8a5a36'); break;
    case 'bananaPreta': case 'banana': { const col = k === 'banana' ? '#7ac83a' : '#2a1a14'; g.beginPath(); g.moveTo(-40, -8); g.quadraticCurveTo(-4, 34, 40, -18); g.quadraticCurveTo(46, 2, 20, 22); g.quadraticCurveTo(-18, 40, -40, -8); g.closePath(); fill(col, 4); line([38, -16, 44, -28], 6); if (k === 'bananaPreta') { for (const [x, y] of [[-30, -26], [8, -22], [34, 30]]) text('~', x, y, 18, '#5a6a2a'); } break; }
    case 'laranja': oval(0, 4, 32, 32, '#f8901e', 4); poly([0, -28, 16, -42, 24, -30], '#3f9a4a'); line([-14, -20, -20, 16, -4, 34], 3, '#ffd8a0'); break;
    case 'lesma': oval(-6, 24, 66, 13, '#c8d870', 4); oval(-18, -2, 32, 30, '#c8823c', 5); oval(-18, -2, 19, 18, '#e8a860', 3); oval(-18, -2, 8, 7, '#c8823c', 3); stick([46, 16, 56, -18], 5, '#c8d870'); stick([58, 18, 72, -10], 5, '#c8d870'); eye(56, -20, 5); eye(72, -12, 5); break;
    case 'olho': oval(0, 0, 58, 36, '#f4c8a0', 4); oval(0, 2, 34, 22, '#ffffff', 4); oval(8, 2, 14, 16, '#5a3218', 3); eye(10, 2, 7); line([-44, -30, 30, -40], 7); break;
    case 'cheque': rect(-96, -44, 192, 88, '#e8f4e0', 6, 5); text('SHOW DE TALENTOS', 0, -24, 14); text('R$ 3.000', 0, 6, 32, '#2e6a3a'); text('NICO PRADO', 0, 30, 12); break;
    case 'bolha': { oval(0, 0, 46, 46, o.c ?? '#e8f4ff', 4); if (o.t === 'dente') { poly([-18, -18, 0, -10, 18, -18, 20, 0, 10, 24, 4, 6, -4, 6, -10, 24, -20, 0], '#ffffff', 4); } else if (o.t === 'raio') poly([8, -34, -20, 6, -2, 6, -10, 34, 22, -8, 4, -8], '#ffd020', 4); else if (o.t === 'B') { g.save(); g.rotate(0.25); text('B', 0, 2, 56, '#2a6ae8'); g.restore(); } else if (o.t === 'abraco') { oval(-10, -10, 13, 13, '#f4c8a0', 3); oval(12, -2, 10, 10, '#f4c8a0', 3); oval(0, 20, 26, 15, '#e85a8a', 3); } else text(o.t ?? '☺', 0, 2, 40); oval(-22, -26, 8, 5, '#ffffff', 0); break; }
    case 'mochila': rect(-30, -30, 60, 70, '#d8342a', 18, 5); rect(-20, 6, 40, 26, '#f2b234', 8, 4); g.beginPath(); g.arc(0, -30, 14, Math.PI, 0); g.lineWidth = 8; g.stroke(); break;
    case 'lupa': g.beginPath(); g.arc(-8, -8, 28, 0, 7); g.lineWidth = 12; g.stroke(); g.fillStyle = 'rgba(180,230,255,.5)'; g.fill(); stick([12, 12, 40, 40], 10, '#c8904a'); break;
    case 'sabao': rect(-36, -20, 72, 40, '#f8a0c8', 18, 5); oval(24, -28, 9, 9, '#ffffff', 3); oval(34, -12, 5, 5, '#ffffff', 2); break;
    case 'vaso': oval(0, -20, 40, 13, '#ffffff', 4); g.beginPath(); g.moveTo(-36, -16); g.quadraticCurveTo(-32, 20, -12, 24); g.lineTo(-16, 42); g.lineTo(16, 42); g.lineTo(12, 24); g.quadraticCurveTo(32, 20, 36, -16); g.quadraticCurveTo(0, -2, -36, -16); fill('#f4f6f8', 4); oval(0, -21, 27, 6, '#8ad0f0', 2); break;
    case 'lagartixa': stick([-58, 14, -36, 2, -10, 0, 26, 0], 9, '#7ac83a'); oval(40, -2, 18, 13, '#7ac83a'); for (const [x, y] of [[-14, -20], [-14, 22], [18, -20], [18, 22]]) stick([x + 4, 0, x, y], 4, '#7ac83a'); eye(44, -10, 4); eye(52, -6, 4); break;
    case 'balde': g.beginPath(); g.arc(0, -18, 30, Math.PI, 0); g.lineWidth = 3; g.stroke(); poly([-32, -20, 32, -20, 24, 40, -24, 40], '#8a9ab8', 4); oval(0, -20, 32, 8, '#6a7a98'); break;
    case 'cano': stick([-46, -20, 10, -20, 10, 46], 16, '#b8bcc8'); rect(-50, -32, 12, 24, '#8a92a0'); break;
    case 'escova': rect(-30, -8, 44, 16, '#e85a8a', 6); stick([14, 0, 42, 0], 8, '#e85a8a'); for (let i = 0; i < 6; i++) line([-26 + i * 7, -8, -26 + i * 7, -22], 2.5); oval(10, 30, 16, 9, '#2a6ae8', 3); oval(10, 30, 7, 3, '#e8d8c0', 2); break;
    case 'prato': oval(0, 24, 46, 14, '#f4f6f8', 3);
    // eslint-disable-next-line no-fallthrough
    case 'pao': { if (k === 'prato') g.translate(0, 4); else g.translate(0, -4);   // sanduíche visto de lado: fatia, clara ondulada, gema escorrendo, fatia
      rect(-38, 8, 76, 15, '#b8702c', 5); rect(-34, 10, 68, 8, '#f8dca4', 3, 0);
      g.beginPath(); g.moveTo(-36, -4); g.lineTo(-36, -18); g.quadraticCurveTo(-48, -34, -24, -38); g.quadraticCurveTo(-12, -44, 0, -36); g.quadraticCurveTo(12, -44, 24, -38); g.quadraticCurveTo(48, -34, 36, -18); g.lineTo(36, -4); g.closePath(); fill('#b8702c', 4);
      g.beginPath(); g.moveTo(-30, -8); g.lineTo(-30, -20); g.quadraticCurveTo(-39, -31, -21, -33); g.quadraticCurveTo(-11, -38, 0, -30); g.quadraticCurveTo(11, -38, 21, -33); g.quadraticCurveTo(39, -31, 30, -20); g.lineTo(30, -8); g.closePath(); fill('#f8dca4', 0);
      poly([-46, 4, -34, -7, -18, 0, -2, -8, 14, 1, 30, -7, 47, 3, 37, 13, 26, 8, 10, 15, -8, 8, -24, 16, -38, 9], '#ffffff', 3);
      poly([10, -1, 30, -1, 29, 14, 26, 22, 20, 24, 17, 18, 16, 8], '#ffb400', 2.5);
      if (o.bite) oval(36, -22, 12, 12, '#ffffff', 2); break; }
    case 'folha': rect(-32, -42, 64, 84, '#fbf6ea'); text('♪ ♫ ♪', 0, -24, 16); for (let i = 0; i < 4; i++) line([-24, -4 + i * 12, 24, -4 + i * 12], 2, '#8a8a92'); break;
    case 'dente': g.beginPath(); g.moveTo(-28, -24); g.quadraticCurveTo(0, -42, 28, -24); g.quadraticCurveTo(32, 8, 16, 40); g.quadraticCurveTo(8, 46, 6, 14); g.quadraticCurveTo(0, 6, -6, 14); g.quadraticCurveTo(-8, 46, -16, 40); g.quadraticCurveTo(-32, 8, -28, -24); fill('#ffffff', 6); break;
    case 'pombo': oval(-2, 8, 28, 20, '#ffffff', 4); oval(22, -18, 13, 13, '#ffffff', 4); poly([33, -20, 46, -14, 33, -10], '#f2b234'); eye(25, -21, 2.5); poly([-28, 2, -48, -12, -44, 20], '#ffffff'); poly([-14, 0, 2, -30, 12, 6], '#f0f0f4'); line([-6, 26, -6, 40], 3); line([8, 26, 8, 40], 3); break;
    case 'teclas': rect(-48, -14, 96, 30, '#ffffff', 3, 3); for (let i = 1; i < 12; i++) line([-48 + i * 8, -14, -48 + i * 8, 16], 1.2); for (let i = 1; i < 12; i++) if (i % 7 !== 3 && i % 7 !== 0) rect(-51 + i * 8, -14, 6, 17, '#24202c', 1, 0); text('♪', -30, -30, 18); text('♫', 26, -34, 20); break;
    case 'vapor': { g.globalAlpha = 0.45; for (let i = 0; i < 26; i++) oval(-78 + (i * 47) % 160, -34 + (i * 31) % 70, 14 + (i % 4) * 5, 10 + (i % 3) * 4, '#ffffff', 0); break; }
    case 'nota': rect(-44, -40, 88, 80, '#fbf6ea'); text('NOTA', 0, -22, 17); text(o.t, 0, 12, 36, '#d8342a'); break;
    case 'liquidificador': poly([-22, -38, 24, -38, 16, 12, -14, 12], '#cfeeff', 4); line([24, -30, 36, -26, 34, -2, 20, 0], 5); rect(-22, 12, 44, 32, '#d8342a', 6, 4); oval(0, 28, 6, 6, '#f4f4f0', 2); line([-10, 2, 10, -4], 3); break;
    case 'desenho': g.globalAlpha = 0.55; oval(0, 0, 46, 46, '#ffffff', 0); g.globalAlpha = 1; drawing(o.t); break;
    case 'caneca': rect(-30, -30, 52, 62, '#f4ead6', 8, 4); g.beginPath(); g.arc(24, 0, 17, -1.3, 1.3); g.lineWidth = 9; g.stroke(); g.save(); g.translate(-4, 2); g.rotate(0.35); text('B', 0, 0, 40, '#2a6ae8'); g.restore(); break;
    case 'tesoura': stick([-10, 8, 30, -34], 5, '#b8bcc8'); stick([10, 8, -30, -34], 5, '#b8bcc8'); for (const x of [-22, 22]) { g.beginPath(); g.arc(x, 24, 13, 0, 7); g.lineWidth = 10; g.stroke(); g.lineWidth = 5; g.strokeStyle = '#d8342a'; g.stroke(); g.strokeStyle = INK; } break;
    case 'contrato': rect(-34, -46, 68, 92, '#fbf6ea'); text('CONTRATO', 0, -34, 11); for (let i = 0; i < 6; i++) line([-24, -20 + i * 8, 24, -20 + i * 8], 2, '#8a8a92'); for (let i = 0; i < 3; i++) line([-22, 30 + i * 4, 22, 30 + i * 4], 0.8); break;
    case 'caneta': g.rotate(-0.8); rect(-40, -7, 68, 14, '#2a6ae8', 5, 4); poly([28, -7, 44, 0, 28, 7], '#e8d8b0'); break;
    case 'elastico': g.beginPath(); g.ellipse(0, 0, 30, 14, 0.3, 0, 7); g.lineWidth = 11; g.stroke(); g.lineWidth = 6; g.strokeStyle = '#d8342a'; g.stroke(); break;
    case 'ingresso': for (const [a, dy] of [[-0.3, 10], [0.15, -6]]) { g.save(); g.translate(0, dy); g.rotate(a); rect(-40, -18, 80, 36, '#ffd060'); text('INGRESSO', 0, -4, 11); text('R$ 5', 0, 10, 11, '#d8342a'); g.restore(); } break;
    case 'telefone': rect(-24, -42, 48, 84, '#24202c', 10); rect(-18, -32, 36, 60, '#9fe0ff', 4, 2); break;
    case 'bengala': g.rotate(0.12); oval(0, -40, 9, 11, '#c8904a'); stick([0, -30, 0, 48], 4, '#c8904a'); break;
    case 'sandalia': oval(-2, 8, 36, 17, '#c87a3a', 4); line([-18, 2, 2, -20, 18, 4], 7, '#2a6ae8'); break;
    case 'desenhoMeia': rect(-42, -44, 84, 88, '#fbf6ea'); g.save(); g.translate(-10, -4); g.scale(0.62, 0.62); sock(0); g.restore(); g.save(); g.translate(22, 20); g.rotate(0.35); text('B', 0, 0, 34, '#2a6ae8'); g.restore(); break;
    case 'espelhoFala': oval(0, 0, 46, 48, '#bcdce8', 3); eye(-13, -10, 6); eye(13, -10, 6); line([-22, -24, -8, -20], 4); line([22, -24, 8, -20], 4); if (o.open) oval(0, 20, 13, 11, '#5a1a2a'); else line([-13, 19, 0, 23, 13, 19], 4); break;
    case 'violino': g.rotate(0.7); oval(0, 16, 18, 20, '#b8502e', 4); oval(0, -6, 12, 13, '#b8502e', 4); stick([0, -14, 0, -44], 5, '#3a2620'); line([0, -40, 0, 30], 1.2, '#e8e8f0'); stick([-34, 20, 34, -14], 2, '#e8d8b0'); break;
    case 'bolo': oval(0, 36, 46, 10, '#f4f6f8'); rect(-32, -2, 64, 36, '#f2a0b8', 6, 4); rect(-32, -8, 64, 14, '#ffffff', 7, 3); oval(0, -16, 8, 8, '#d8342a'); line([0, -24, 6, -34], 3); break;
    case 'mic': rect(-9, -10, 18, 54, '#4a4a55', 5); oval(0, -26, 20, 20, '#c8c8d0', 5); line([-18, -26, 18, -26], 2); break;
    case 'micPe': line([0, -34, 0, 42], 5); oval(0, 44, 18, 5, '#4a4a55'); oval(0, -40, 9, 10, '#c8c8d0', 3); break;
    case 'atalho': oval(0, 0, 40, 40, '#ffe060', 3); oval(0, 0, 29, 29, '#fff4b0', 0); text('ATALHO', 0, -8, 13, '#8a1a24'); text('vitória', 0, 8, 10); text('garantida', 0, 19, 10); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line([Math.cos(a) * 42, Math.sin(a) * 42, Math.cos(a) * 49, Math.sin(a) * 49], 3, '#ffe060'); } break;
    case 'cartola': rect(-24, -38, 48, 52, '#24202c', 4); rect(-24, 0, 48, 10, '#d8342a', 1, 2); oval(0, 16, 40, 9, '#24202c'); break;
    case 'capivara': oval(-6, 6, 34, 24, '#a8703c', 4); rect(10, -28, 34, 30, '#a8703c', 12, 4); oval(16, -30, 6, 8, '#8a5a30', 3); eye(28, -18, 3); oval(42, -8, 4, 3, INK, 0); for (const x of [-28, -12, 6, 20]) rect(x, 24, 9, 18, '#8a5a30', 3, 3); break;
    case 'conta': rect(-30, -44, 60, 88, '#fbf6ea'); text('CONTA', 0, -30, 13); for (let i = 0; i < 4; i++) line([-20, -14 + i * 11, 20, -14 + i * 11], 2, '#8a8a92'); text('TOTAL', 0, 34, 10, '#d8342a'); break;
    case 'placa': stick([0, 12, 0, 46], 6, '#c8904a'); oval(0, -12, 36, 34, '#ffffff', 5);
      if (o.t === 'travesseiro') { g.beginPath(); g.moveTo(-24, -24); g.quadraticCurveTo(0, -16, 24, -24); g.quadraticCurveTo(18, -12, 24, 2); g.quadraticCurveTo(0, -6, -24, 2); g.quadraticCurveTo(-18, -12, -24, -24); fill('#cfe8ff', 3); text('z z', 0, -34, 11); }
      else text(o.t, 0, -10, o.t.length > 1 ? 36 : 44, '#d8342a'); break;
    case 'carroTia': rect(-88, -6, 176, 34, '#7a4a9a', 14, 3); poly([-50, -6, -30, -38, 36, -38, 62, -6], '#7a4a9a'); poly([-40, -10, -24, -31, 0, -31, 0, -10], '#bfe8ff', 2); poly([8, -10, 8, -31, 32, -31, 50, -10], '#bfe8ff', 2); for (const x of [-52, 52]) { oval(x, 30, 17, 17, '#24202c'); oval(x, 30, 7, 7, '#b8bcc8', 2); } oval(86, 6, 5, 8, '#fff4c0', 2); text('TIA', 0, 10, 14, '#fff'); break;
    case 'tufos': for (const [x, y, r] of [[-34, 14, 13], [-6, 26, 17], [24, 12, 12], [38, 30, 9], [-20, -12, 7], [14, -22, 6]]) oval(x, y, r, r * 0.7, '#d8d4d8', 2.5); break;
    case 'recibo': rect(-30, -42, 60, 84, '#fbf6ea'); text('RECIBO', 0, -26, 13); text('R$ 3.000', 0, -4, 12); g.save(); g.rotate(-0.3); rect(-28, 8, 56, 20, '#fbf6ea', 3, 2); text('QUITADO', 0, 18, 12, '#2e8a3a'); g.restore(); break;
    case 'leite': poly([-22, -32, 22, -32, 18, 36, -18, 36], '#cfeeff', 4); poly([-20, -18, 20, -18, 18, 33, -18, 33], '#ffffff', 0); line([8, -18, 24, -46], 5, '#e85a8a'); break;
    case 'dinheiro': for (const [a, y] of [[-0.25, 8], [0, -2], [0.25, -12]]) { g.save(); g.translate(0, y); g.rotate(a); rect(-38, -16, 76, 32, '#8ad07a'); oval(0, 0, 10, 10, '#c8f0b8', 2); text('$', 0, 1, 14); g.restore(); } break;
    default: oval(0, 0, 30, 30, '#ff00ff');
  }
  const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 4; return x;
}
