// Camada 2D: etiquetas de tempo, chamadas finais e tinta de luz
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SHOTS, shotIdx} from './scenes';
const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cl = (x: number) => Math.min(1, Math.max(0, x));
const pop = (t: number) => { t = cl(t); return 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2); };
const W = {stroke: INK, strokeWidth: 8, strokeLinejoin: 'round' as const};
const R = (x: number, y: number, w: number, h: number, c: string, r = 14) => <rect x={x} y={y} width={w} height={h} rx={r} fill={c} {...W} />;
const Tx = (x: number, y: number, s: number, t: string, c = INK) => <text x={x} y={y} fontFamily={FONT} fontSize={s} fill={c} textAnchor="middle">{t}</text>;
const fit = (t: string, s: number, max: number) => Math.min(s, max / (t.length * 0.74));
function draw(k: string, v: string, t: number, i: number): React.ReactNode {
  const at = (x: number, y: number, child: React.ReactNode) => <g key={k + i} transform={`translate(${x},${y}) scale(${pop(t * 4)})`}>{child}</g>;
  switch (k) {
    case 'tag': return at(250, 100, <g>{R(-210, -55, 420, 110, '#101828', 24)}{Tx(0, 18, fit(v, 52, 380), v, '#ffd060')}</g>);
    case 'title': return at(960, 130, <g>{R(-620, -80, 1240, 160, '#fbf6ea', 30)}{Tx(0, 24, fit(v, 72, 1180), v, '#8a1a2a')}</g>);
    case 'cta': { const [a, b, c] = v.split('|'); return at(960, 210, <g>{R(-600, -160, 1200, 320, '#101828', 34)}{Tx(0, -62, fit(a, 92, 1100), a, '#ffd060')}{Tx(0, 34, fit(b, 62, 1100), b, '#ffffff')}{Tx(0, 118, fit(c, 62, 1100), c, '#ffffff')}</g>); }
    case 'tint': return <rect key={k + i} width={1920} height={1080} fill={v} opacity={0.14} />;
    case 'white': return <rect key={k + i} width={1920} height={1080} fill="#fff6d8" opacity={0.75 * cl(1 - t / +v)} />;
    default: return null;
  }
}
export const Overlay: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  const s = SHOTS[shotIdx(f)], since = f / 30 - s.t0;
  return <AbsoluteFill><svg width={width} height={height} viewBox="0 0 1920 1080">{s.ov.map(([k, v], i) => draw(k, v as string, since, i))}</svg></AbsoluteFill>;
};
