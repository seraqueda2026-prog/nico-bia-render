// Camada 2D: contador de anos/horas, placas de texto, memórias, contrato e a pergunta final
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SHOTS, shotIdx} from './scenes';
const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cl = (x: number) => Math.min(1, Math.max(0, x));
const pop = (t: number) => { t = cl(t); return 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2); };
const W = {stroke: INK, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const R = (x: number, y: number, w: number, h: number, c: string, r = 14) => <rect x={x} y={y} width={w} height={h} rx={r} fill={c} {...W} />;
const Tx = (x: number, y: number, s: number, t: string, c = INK, k?: React.Key) => <text key={k} x={x} y={y} fontFamily={FONT} fontSize={s} fill={c} textAnchor="middle">{t}</text>;
const fit = (t: string, s: number, max: number) => Math.min(s, max / (t.length * 0.72));
function draw(k: string, v: any, t: number): React.ReactNode {
  const at = (x: number, y: number, child: React.ReactNode, sp = 4) => <g key={k} transform={`translate(${x},${y}) scale(${pop(t * sp)})`}>{child}</g>;
  switch (k) {
    case 'cnt': { const [a, b] = v.split('|'); return at(v.endsWith('|R') ? 1685 : 235, 120, <g>{R(-200, -80, 400, 160, '#101828', 26)}{Tx(0, -6, fit(a, 60, 360), a, '#ffd060')}{Tx(0, 52, fit(b, 36, 360), b, '#ffffff')}</g>); }
    case 'name': { const l = v.endsWith('|L'); if (l) v = v.slice(0, -2); return at(l ? 330 : 1590, 130, <g>{R(-290, -62, 580, 124, '#f2dca0', 24)}{Tx(0, 18, fit(v, 56, 520), v, '#b82a20')}</g>); }
    case 'big': { const top = v.endsWith('|T'); if (top) v = v.slice(0, -2); const [a, b] = v.split('|'); return at(1500, top ? 160 : 800, <g>{R(-400, -130, 800, b ? 250 : 180, '#ffffff', 30)}{Tx(0, b ? -20 : 8, fit(a, 100, 740), a, '#d8342a')}{b && Tx(0, 78, fit(b, 58, 740), b)}</g>); }
    case 'pig': return at(1600, 830, <g transform={`rotate(${-8 + Math.sin(t * 20) * 3})`}>{R(-240, -75, 480, 150, '#fff0c0', 75)}{Tx(0, 28, fit(v, 80, 420), v, '#c8287a')}</g>);
    case 'shout': { const top = v.endsWith('|T'); if (top) v = v.slice(0, -2); return at(960, top ? 130 : 850, <g>{R(-(Math.max(360, v.length * 50) / 2), -72, Math.max(360, v.length * 50), 144, '#ffffff', 72)}{Tx(0, 22, 64, v)}</g>); }
    case 'memo': return <g key={k}>{v.split('|').map((m: string, i: number) => { const x = [1560, 1700, 1500][i], y = [190, 440, 680][i]; return <g key={m} transform={`translate(${x},${y + Math.sin(t * 1.5 + i) * 14}) scale(${pop(t * 3 - i * 0.6)})`} opacity={cl(6.5 - t - i * 1.4)}>
      <circle r={112} fill="#e8f4ff" {...W} />{m === 'dente' && <g><path d="M-40 -40 q40 -30 80 0 q10 40 -20 80 q-10 10 -12 -20 q-8 -20 -16 0 q-2 30 -12 20 q-30 -40 -20 -80z" fill="#fff" {...W} />{Tx(0, 92, 30, 'o dente')}</g>}
      {m === 'raio' && <g><path d="M10 -70 l-50 80 h34 l-14 55 l60 -86 h-36 z" fill="#ffd020" {...W} />{Tx(0, 92, 30, 'o trovão')}</g>}
      {m === 'B' && <g><g transform="rotate(14)">{Tx(0, 40, 130, 'B', '#2a6ae8')}</g>{Tx(0, 92, 30, 'a letra')}</g>}</g>; })}</g>;
    case 'contract': return at(1420, 430, <g>{R(-330, -360, 660, 720, '#fbf6ea', 14)}{Tx(0, -280, 62, 'CONTRATO')}{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-260} x2={260} y1={-220 + i * 50} y2={-220 + i * 50} stroke="#8a8a92" strokeWidth={8} />)}{Tx(0, 100, 36, 'DEZ ANOS DE TURNÊ.')}{Tx(0, 160, 36, 'SOZINHO.')}{Tx(0, 220, 36, 'SEM VISITAS.')}</g>, 3);
    case 'bolt': return <rect key={k} width={1920} height={1080} fill="#e8f0ff" opacity={t % 2.4 < 0.12 ? 0.55 : t % 2.4 < 0.2 ? 0.2 : 0} />;
    case 'mframe': { const hole = 'M430 70 H1490 A300 300 0 0 1 1790 370 V600 A300 300 0 0 1 1490 900 H430 A300 300 0 0 1 130 600 V370 A300 300 0 0 1 430 70 Z';
      return <g key={k}><defs><pattern id="azl" width="96" height="96" patternUnits="userSpaceOnUse"><rect width="96" height="96" fill="#8fc8bc" /><path d="M0 0H96M0 0V96" stroke="#4a8a80" strokeWidth={8} /></pattern></defs>
        <path d={'M0 0H1920V1080H0Z ' + hole} fillRule="evenodd" fill="url(#azl)" /><path d={hole} fill="none" stroke={INK} strokeWidth={50} /><path d={hole} fill="none" stroke="#f2c234" strokeWidth={34} />
        <path d="M250 330 q30 -150 200 -200" stroke="#ffffff" strokeWidth={22} fill="none" opacity={0.6} strokeLinecap="round" />
        {at(960, 62, <g>{R(-Math.max(320, v.length * 26), -48, Math.max(320, v.length * 26) * 2, 96, '#fbf6ea', 48)}{Tx(0, 19, 52, v)}</g>)}</g>; }
    case 'rew': return <g key={k}>{[0, 1, 2, 3].map((i) => <rect key={i} x={0} y={((t * 420 + i * 270) % 1080)} width={1920} height={6} fill="#ffffff" opacity={0.3} />)}{at(960, 140, <g>{R(-260, -60, 520, 120, '#ffffff', 60)}{Tx(0, 20, fit(v, 56, 460), v)}</g>)}</g>;
    case 'glow': return <rect key={k} width={1920} height={1080} fill="#ffe9a8" opacity={0.35 * cl(1.6 - t)} />;
    case 'dark': return <rect key={k} width={1920} height={1080} fill="#05040c" opacity={v * cl(t * 2)} />;
    case 'final': { const [a, b] = v.split('|'), c = b.indexOf(' OU '); return <g key={k} opacity={cl(t * 2)}>{R(20, 60, 1080, 340, '#101828', 36)}{Tx(560, 165, 90, a, '#ffd060')}{Tx(560, 265, 58, b.slice(0, c), '#ffffff')}{Tx(560, 345, 58, b.slice(c + 1), '#ffffff')}</g>; }
    default: return null;
  }
}
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  const s = SHOTS[shotIdx(f)], since = f / 30 - s.t0;
  return <AbsoluteFill><svg width={width} height={height} viewBox="0 0 1920 1080">{s.ov.map(([k, v]) => draw(k, v, since))}</svg></AbsoluteFill>;
};
