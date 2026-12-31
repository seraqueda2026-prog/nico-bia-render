// Desenhos 2D (canvas -> textura) dos objetos do Vila Amparo: traço escuro + cor chapada, como as peças do elenco.
import * as THREE from 'three';
const INK = '#241726';
/** largura/altura de cada desenho (padrão 1) */
export const WIDE: Record<string, number> = {estatua: 0.5, caderno: 1.6, barco: 2.2, lasca: 1.6, cacos: 1.6, mapa: 1.6, sinoDes: 1.2, mao: 1, remo: 0.35, carta: 1.4, lenco: 1.3, pratinho: 1.6, colcha: 2};
export function sprite(k: string, o: any = {}): THREE.Texture {
  const asp = WIDE[k] ?? 1, c = document.createElement('canvas'); c.width = Math.round(512 * Math.min(asp, 2)); c.height = c.width / asp;
  const g = c.getContext('2d')!; g.scale(c.height / 100, c.height / 100); g.translate(50 * asp, 50);   // altura 100, centro (0,0), y para baixo
  g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 2.5;
  const fill = (col: string, lw = 2.5) => { g.fillStyle = col; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
  const poly = (p: number[], col: string, lw = 2.5) => { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); fill(col, lw); };
  const rect = (x: number, y: number, w: number, h: number, col: string, r = 3, lw = 2.5) => { g.beginPath(); g.roundRect(x, y, w, h, r); fill(col, lw); };
  const oval = (x: number, y: number, rx: number, ry: number, col: string, lw = 2.5, a = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); fill(col, lw); };
  const line = (p: number[], w = 2.5, col = INK) => { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
  const stick = (p: number[], w: number, col: string) => { line(p, w + 4); line(p, w, col); };
  const text = (t: string, x: number, y: number, s: number, col = INK) => { g.fillStyle = col; g.font = `bold ${s}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); };
  const rnd = (i: number) => { const x = Math.sin(i * 91.7 + (o.v ?? 0) * 17 + 13.1) * 43758.5453; return x - Math.floor(x); };
  const rock = (x: number, y: number, rx: number, ry: number, n = 11) => { const p: number[] = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283, r = 0.78 + rnd(i) * 0.26; p.push(x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r); }
    poly(p, '#8f8d92', 3); line([x - rx * 0.4, y - ry * 0.1, x - rx * 0.05, y + ry * 0.15, x + rx * 0.1, y - ry * 0.3], 2, '#4a4850'); line([x + rx * 0.05, y + ry * 0.15, x + rx * 0.4, y + ry * 0.35], 2, '#4a4850'); oval(x + rx * 0.35, y - ry * 0.3, rx * 0.12, ry * 0.1, '#b4b2b6', 0); };
  const cup = (x: number, y: number, asa: boolean) => { if (asa) { g.beginPath(); g.arc(x + 24, y + 2, 13, -1.6, 1.6); g.lineWidth = 11; g.strokeStyle = INK; g.stroke(); g.lineWidth = 6; g.strokeStyle = '#f4ead6'; g.stroke(); }
    poly([x - 24, y - 24, x + 24, y - 24, x + 18, y + 26, x - 18, y + 26], '#f4ead6'); rect(x - 22, y - 6, 44, 9, '#3a6ab8', 1, 0); oval(x, y - 24, 24, 6, o.cafe ? '#5a3018' : '#d8ccb4'); if (!asa) { line([x + 22, y - 8, x + 26, y - 6], 3); line([x + 20, y + 12, x + 23, y + 13], 3); }
    if (o.emenda) line([x + 22, y - 12, x + 27, y - 8, x + 23, y - 4], 2.5, '#b8862a'); };
  switch (k) {
    case 'xicara': cup(0, 8, o.asa !== false); if (o.cafe) for (const d of [-8, 8]) { g.beginPath(); g.moveTo(d, -24); g.bezierCurveTo(d - 10, -32, d + 10, -36, d, -46); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.9)'; g.stroke(); } break;
    case 'asa': g.beginPath(); g.arc(-6, 0, 24, -1.8, 1.8); g.lineWidth = 20; g.stroke(); g.lineWidth = 13; g.strokeStyle = '#f4ead6'; g.stroke(); break;
    case 'cacos': for (const [x, y, s] of [[-45, 16, 1.2], [-12, 24, 0.9], [20, 14, 1.3], [48, 28, 0.8]]) poly([x - 11 * s, y + 6, x + 2 * s, y - 12 * s, x + 13 * s, y + 8], '#f4ead6'); g.beginPath(); g.arc(-25, 0, 16, -2, 1.4); g.lineWidth = 11; g.stroke(); g.lineWidth = 6; g.strokeStyle = '#f4ead6'; g.stroke(); break;
    case 'bule': g.beginPath(); g.moveTo(24, -4); g.quadraticCurveTo(48, -16, 46, -34); g.lineWidth = 14; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#2a62b8'; g.stroke(); g.beginPath(); g.arc(-26, 6, 18, 1.4, 4.9); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
      poly([-24, -20, 24, -20, 32, 40, -32, 40], '#2a62b8'); oval(0, -20, 24, 7, '#3a7ad0'); oval(0, -30, 7, 6, INK); for (let i = 0; i < 10; i++) oval(-20 + rnd(i) * 40, -10 + rnd(i + 5) * 44, 2, 2, '#e8f0ff', 0); break;
    case 'cola': g.rotate(0.7); rect(-14, -30, 28, 62, '#f2c234', 8); rect(-7, -44, 14, 15, '#d8342a', 2); text('COLA', 0, 4, 11); break;
    case 'pires': oval(0, 14, 46, 17, '#f4ead6'); oval(0, 12, 30, 9, '#e0d4bc', 1.5); if (o.lasca) rock(6, 8, 15, 11, 7); break;
    case 'casca': rock(0, 0, 46, 44); break;
    case 'lasca': rock(0, 6, 70, 30, 13); break;
    case 'ponto': oval(0, 0, 40, 36, '#77757c', 8); break;
    case 'carta': rect(-64, -40, 128, 80, o.velha ? '#e0d4b0' : '#fbf6ea', 3); line([-64, -40, 0, 6, 64, -40], 2.5); line([-64, 40, -18, -6], 2); line([64, 40, 18, -6], 2); if (o.selo !== false) { oval(0, 8, 17, 17, '#c8202a'); text('C', 0, 9, 18, '#f8c8b0'); } break;
    case 'folha': rect(-34, -46, 68, 92, '#fbf6ea', 2); for (let i = 0; i < 7; i++) line([-24, -34 + i * 11, 24 - (i % 3) * 8, -34 + i * 11], 2, '#8a8490'); if (o.t) { rect(-28, -12, 56, 22, '#d8342a', 2, 0); text(o.t, 0, -1, 13, '#fff'); } break;
    case 'bebe': oval(0, 14, 34, 34, '#d8b888'); line([-28, 8, 20, 40], 3, '#a8845a'); line([28, 8, -20, 40], 3, '#a8845a'); oval(0, -22, 24, 23, '#fdf0e6'); g.beginPath(); g.arc(0, -26, 27, Math.PI * 0.95, Math.PI * 2.05); g.lineWidth = 8; g.strokeStyle = '#d8b888'; g.stroke();
      if (o.chora) { line([-13, -24, -6, -21]); line([13, -24, 6, -21]); oval(0, -10, 6, 7, '#7a2a30', 2); oval(-14, -14, 2.5, 4, '#6ab8f0', 1); } else { line([-13, -22, -9, -25, -5, -22]); line([5, -22, 9, -25, 13, -22]); line([-5, -12, 0, -9, 5, -12]); } break;
    case 'estatua': { const col = o.col ?? '#8d8b92', dk = o.dk ?? '#6f6d76'; const v = o.v ?? 0;
      rect(-12, 26, 9, 22, dk, 2); rect(3, 26, 9, 22, dk, 2);
      poly([-13, -8, 13, -8, 19 - (v % 3) * 3, 30, -19 + (v % 2) * 3, 30], col); line([-14, -4, -20 + (v % 3) * 2, 16], 5, dk); line([14, -4, 20 - (v % 2) * 6, 14 - (v % 4) * 3], 5, dk);
      oval(0, -23, 15, 15, o.cara ?? '#a9a7ae'); g.beginPath(); g.arc(0, -25, 16, Math.PI, Math.PI * 2); g.quadraticCurveTo(0, -34, -16, -25); fill(dk); if (v % 3 === 1) oval(0, -41, 7, 6, dk); if (v % 3 === 2) { rect(-17, -28, 5, 18, dk, 2, 1.5); rect(12, -28, 5, 18, dk, 2, 1.5); }
      if (o.olho) { oval(-5, -21, 2.4, 3, INK, 0); oval(5, -21, 2.4, 3, INK, 0); } else { line([-8, -21, -3, -21], 1.5); line([3, -21, 8, -21], 1.5); } line([-4, -14, 4, -14], 1.5); if (o.casca) { line([-8, 4, -2, 12, -6, 20], 1.2); line([6, -2, 10, 10], 1.2); } break; }
    case 'caderno': { if (o.p === 'capa') { rect(-46, -40, 92, 80, '#1a1a22', 5); line([-34, -40, -34, 40], 3, '#3a3a4a'); text('ESTALOS', 8, 0, 14, '#d8c890'); break; }
      rect(-78, -46, 156, 92, '#2a2430', 4); rect(-74, -43, 73, 86, '#fbf2da', 2, 1.5); rect(1, -43, 73, 86, '#fbf2da', 2, 1.5);
      for (let i = 0; i < 5; i++) { line([-66, 14 + i * 6, -14 - (i % 2) * 14, 14 + i * 6], 1.2, '#8a6a4a'); line([9, 14 + i * 6, 64 - (i % 3) * 10, 14 + i * 6], 1.2, '#8a6a4a'); }
      if (o.p === 'dente') { poly([-50, -30, -38, -34, -26, -30, -28, -14, -32, 0, -37, -14, -41, 0, -48, -14], '#ffffff'); g.beginPath(); g.moveTo(8, -22); g.bezierCurveTo(24, -40, 40, -4, 66, -24); g.lineWidth = 3; g.strokeStyle = '#2a6aa8'; g.stroke(); g.beginPath(); g.moveTo(8, -8); g.bezierCurveTo(24, -26, 40, 10, 66, -10); g.stroke(); oval(30, -30, 5, 5, INK, 0); stick([30, -25, 26, -12], 2, INK); line([26, -12, 18, -6], 2); line([26, -12, 34, -4], 2); }
      else if (o.p === 'abraco') { for (const d of [-1, 1]) { oval(-37 + d * 9, -26, 8, 8, '#fbf2da'); line([-37 + d * 9, -18, -37 + d * 9, 6], 3); line([-37 + d * 9, -12, -37 - d * 9, -6], 3); line([-37 + d * 9, 6, -37 + d * 14, 16], 2.5); } rect(14, -28, 46, 24, '#cfe8ff'); rect(20, -34, 16, 8, '#ffffff'); text('+', 50, -16, 20, '#c8202a'); }
      else if (o.p === 'setas') { for (const [x, y, t] of [[-50, -28, 'dente'], [-24, -6, 'rio'], [28, -30, 'abraço'], [48, -4, 'agora']]) { oval(x as number, y as number, 18, 9, '#ffe9a8', 1.5); text(t as string, x as number, y as number, 9); } for (const [a, b, d, e] of [[-42, -19, -32, -13], [-6, -8, 10, -24], [34, -21, 42, -13]]) { line([a, b, d, e], 2, '#c8202a'); poly([d, e, d - 6, e, d - 1, e - 5], '#c8202a', 0); } }
      else if (o.p === 'mina') { rect(-56, -36, 36, 44, '#7a8ab0', 14); rect(-48, -26, 20, 34, '#202838', 8); text('MINA', -38, 14, 9); text('300 anos', 36, -20, 13, '#c8202a'); line([14, -10, 58, -10], 1.5); }
      break; }
    case 'calendario': { rect(-46, -46, 92, 92, '#fbf6ea', 3); rect(-46, -46, 92, 17, o.cor ?? '#8a1a2a', 2); text(o.t ?? 'MARÇO', 0, -37, 11, '#fff');
      for (let i = 0; i < 20; i++) { const x = -34 + (i % 5) * 17, y = -18 + Math.floor(i / 5) * 16; if (o.kind === 'seis') { if (i >= 7 && i < 13) { oval(x, y, 7, 6.5, '#fbf6ea', 0); g.beginPath(); g.ellipse(x, y, 7, 6.5, 0, 0, 7); g.lineWidth = 2.5; g.strokeStyle = '#d8202a'; g.stroke(); } text(String(i + 3), x, y, 7); }
        else if (o.kind === 'tq') { if (i % 5 === 1 || i % 5 === 3) rect(x - 7, y - 6, 14, 12, '#f2c234', 2, 1.5); text(i % 5 === 1 ? 'T' : i % 5 === 3 ? 'Q' : '·', x, y, 8); }
        else { if (i < (o.n ?? 20)) { line([x - 5, y - 5, x + 5, y + 5], 2.5, '#d8342a'); line([x + 5, y - 5, x - 5, y + 5], 2.5, '#d8342a'); } else rect(x - 6, y - 5, 12, 10, '#e8e0d0', 1, 1); } } break; }
    case 'lampiao': rect(-22, -20, 44, 52, '#4a4a55', 6); rect(-15, -12, 30, 36, '#ffe08a', 8, 1.5); oval(0, 6, 7, 13, '#ff9a30', 0); rect(-18, 32, 36, 9, '#33333c'); rect(-14, -28, 28, 9, '#33333c'); g.beginPath(); g.arc(0, -30, 14, Math.PI, 0); g.lineWidth = 4; g.stroke(); break;
    case 'vela': rect(-10, -6, 20, 50, '#f4ead6', 3); oval(0, 45, 20, 5, '#8a5a36'); line([0, -6, 0, -14]); if (o.on !== false) { g.beginPath(); g.moveTo(0, -46); g.quadraticCurveTo(15, -22, 0, -13); g.quadraticCurveTo(-15, -22, 0, -46); fill('#ffb830'); oval(0, -22, 4, 8, '#fff0b0', 0); } break;
    case 'chama': for (const [x, s] of [[-24, 0.7], [0, 1], [23, 0.8]]) { g.beginPath(); g.moveTo(x, 45 - 85 * s); g.quadraticCurveTo(x + 26 * s, 20, x, 45); g.quadraticCurveTo(x - 26 * s, 20, x, 45 - 85 * s); fill('#ff7a20', 2); oval(x, 30, 8 * s, 14 * s, '#ffd040', 0); } break;
    case 'sino': { const col = o.fosco ? '#8a6a3a' : '#e0b040';
      if (o.metade) { g.translate(-o.metade * 4, 0); g.rotate(o.metade * 0.3); g.beginPath(); g.rect(o.metade < 0 ? -60 : 0, -60, 60, 120); g.clip(); }
      oval(0, -42, 9, 8, col); g.beginPath(); g.moveTo(-12, -36); g.bezierCurveTo(-32, -26, -20, 16, -44, 34); g.lineTo(44, 34); g.bezierCurveTo(20, 16, 32, -26, 12, -36); g.closePath(); fill(col, 3); rect(-47, 32, 94, 9, col, 4); if (!o.metade) oval(0, 46, 7, 5, '#5a4020');
      line([-22, -12, -28, 20], 3, o.fosco ? '#a8884a' : '#ffe9a0'); rect(-26, 2, 52, 4, o.fosco ? '#6a4a2a' : '#b8862a', 1, 0);
      if (o.fissura) line([3, 40, 0, 26, 5, 14, 1, 0], 1.6, '#3a2410'); if (o.metade) line([0, -40, 4, -18, -3, 2, 5, 20, -1, 42], 4); break; }
    case 'martelo': g.rotate(o.rot ?? 0.5); stick([0, -14, 0, 44], 8, '#a8703c'); rect(-26, -36, 52, 24, '#6a6a74', 4); break;
    case 'barco': poly([-104, -2, 104, -2, 74, 30, -76, 30], '#6a4228', 3); line([-94, 8, 92, 8], 3, '#3a2416'); line([-84, 19, 82, 19], 3, '#3a2416'); line([-104, -2, -112, -14], 6); break;
    case 'remo': g.rotate(o.rot ?? 0); stick([0, -46, 0, 28], 4, '#a8703c'); oval(0, 36, 9, 13, '#a8703c'); break;
    case 'aneis': for (const r of [14, 27, 40]) { g.beginPath(); g.ellipse(0, 0, r, r * (o.flat ?? 1), 0, 0, 7); g.lineWidth = 3; g.strokeStyle = o.col ?? 'rgba(220,240,255,.85)'; g.stroke(); } break;
    case 'nevoa': { const r = g.createRadialGradient(0, 0, 4, 0, 0, 48); r.addColorStop(0, o.col ?? 'rgba(230,240,250,.75)'); r.addColorStop(1, 'rgba(230,240,250,0)'); g.fillStyle = r; g.fillRect(-50, -50, 100, 100); break; }
    case 'mapa': rect(-76, -46, 152, 92, '#e8d8a8', 3); line([-60, -30, -30, -10, -34, 16, 4, 24, 20, 0, 48, 12], 3, '#8a3a2a'); rect(40, 6, 20, 16, '#6a7aa8'); text('MINA DE SAL', -20, -34, 12); line([44, 8, 58, 20], 3, '#c8202a'); line([58, 8, 44, 20], 3, '#c8202a'); break;
    case 'sinoDes': rect(-58, -48, 116, 96, '#2a3a34', 4); { g.strokeStyle = '#eef4ee'; g.beginPath(); g.moveTo(-10, -32); g.bezierCurveTo(-28, -22, -18, 14, -38, 30); g.lineTo(38, 30); g.bezierCurveTo(18, 14, 28, -22, 10, -32); g.closePath(); g.lineWidth = 2.5; g.stroke(); line([2, 30, -1, 18, 3, 8, 1, -4], 1, '#ffffff'); line([8, 12, 34, -18], 1, '#eef4ee'); text('fissura', 36, -24, 9, '#eef4ee'); text('1 toque', -32, -38, 10, '#eef4ee'); } break;
    case 'fio': g.beginPath(); g.moveTo(-46, 8); g.bezierCurveTo(-16, -20, 14, 26, 46, -6); g.lineWidth = 3; g.strokeStyle = '#ffffff'; g.stroke(); break;
    case 'lenco': poly([-52, -24, -8, -34, 50, -18, 56, 20, 6, 32, -46, 18], '#f4f2ee', 2.5); oval(6, -2, 16, 11, '#141014', 0); oval(24, 10, 6, 5, '#141014', 0); oval(-12, 6, 4, 3, '#141014', 0); break;
    case 'bolha': oval(-18, 8, 9, 9, '#f8d0c0', 2); oval(14, -6, 12, 11, '#f8d0c0', 2); oval(2, 22, 6, 6, '#f8d0c0', 2); break;
    case 'receita': rect(-34, -46, 68, 92, '#fbf6ea', 2); text('℞', -20, -30, 22, '#c8202a'); text('REPOUSO', 0, -6, 12); text('10 ANOS', 0, 10, 12); for (let i = 0; i < 3; i++) line([-24, 24 + i * 7, 24, 24 + i * 7], 1.5, '#8a8490'); break;
    case 'agenda': rect(-44, -46, 88, 92, '#fbf6ea', 3); rect(-44, -46, 88, 20, '#6a1a2a', 2); text(o.t ?? 'AGENDA', 0, -35, 12, '#fff'); for (const [i, t] of ((o.l ?? ['09h  mão', '10h  abraço', '11h  joelho']) as string[]).entries()) text(t, 0, -12 + i * 17, 12); break;
    case 'pratinho': oval(0, 18, 70, 20, '#f4ead6'); if (o.farelo) for (let i = 0; i < 14; i++) rock(-34 + rnd(i) * 68, 14 + rnd(i + 3) * 8, 5, 4, 6); break;
    case 'musgo': for (let i = 0; i < 16; i++) oval(-36 + rnd(i) * 72, -30 + rnd(i + 8) * 60, 4 + rnd(i) * 7, 3 + rnd(i + 2) * 5, i % 2 ? '#5a8a4a' : '#7aa05a', 0); break;
    case 'flores': for (let i = 0; i < 6; i++) { const x = -30 + i * 12, y = -10 + rnd(i) * 16; line([x, y, x * 0.5, 42], 3, o.murchas ? '#7a7a50' : '#3a8a4a'); oval(x, y, 9, 9, o.murchas ? ['#a8786a', '#9a8a6a', '#8a6a7a'][i % 3] : ['#e8485a', '#f2c234', '#e87ab0'][i % 3]); oval(x, y, 3, 3, '#fff0b0', 0); } break;
    case 'rosto': oval(0, 0, 36, 38, o.cara ?? '#a9a7ae'); g.beginPath(); g.arc(0, -4, 39, Math.PI, Math.PI * 2); g.quadraticCurveTo(0, -30, -39, -4); fill(o.cab ?? '#6f6d76'); oval(-13, 0, 6, 8, '#ffffff'); oval(13, 0, 6, 8, '#ffffff'); oval(-12 + (o.olho ?? 0), 1, 3, 4, INK, 0); oval(14 + (o.olho ?? 0), 1, 3, 4, INK, 0); line([-10, 20, 10, 20], 3); break;
    case 'mao': { const col = o.col ?? '#fdf0e6'; rect(-20, -6, 40, 44, col, 14); for (let i = 0; i < 4; i++) rect(-22 + i * 11.5, -40 + Math.abs(i - 1.5) * 5, 10.5, 42, col, 5); g.save(); g.translate(20, 14); g.rotate(0.8); rect(-5, -26, 11, 30, col, 5); g.restore(); if (o.pedra) rock(-2, 8, 24, 24); if (o.bolha) { oval(-8, 6, 6, 5, '#e88a80', 1.5); oval(8, 18, 5, 4, '#e88a80', 1.5); } if (o.manga) rect(-24, 30, 48, 22, o.manga, 4); break; }
    case 'colcha': for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-96, -30 + i * 20); for (let x = -96; x < 96; x += 24) g.quadraticCurveTo(x + 12, -42 + i * 20, x + 24, -30 + i * 20); g.lineWidth = 9; g.strokeStyle = i % 2 ? '#2a7a9a' : '#bfe8ff'; g.stroke(); } break;
    case 'relogio': { oval(0, 0, 40, 40, '#f4ead6', 4); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line([Math.sin(a) * 30, -Math.cos(a) * 30, Math.sin(a) * 35, -Math.cos(a) * 35], 2.5); }
      const h = ((o.h ?? 10) + (o.m ?? 10) / 60) * Math.PI / 6, mi = (o.m ?? 10) * Math.PI / 30; line([0, 0, Math.sin(h) * 19, -Math.cos(h) * 19], 5); line([0, 0, Math.sin(mi) * 29, -Math.cos(mi) * 29], 3.5); oval(0, 0, 3.5, 3.5, '#8a1a2a', 0); break; }
    default: rect(-40, -40, 80, 80, '#ff00ff'); break;
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
