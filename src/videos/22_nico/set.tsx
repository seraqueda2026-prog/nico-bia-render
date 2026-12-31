import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Stage} from './stage';
import {ox, type Pr} from './scenes';
import {charPts} from '../../engine/camera/camera';
import {NOINK} from '../../engine/look/ink';
import {sprite, WIDE} from './sprites';
import {DEEP} from './solids';
export {Overlay} from './overlay';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narracao_nico_bia.mp3', bed: null};
export const useSetData = () => null;
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: any};

const mats = new Map<string, THREE.Material>();
const m = (c: string) => { let x = mats.get(c); if (!x) { x = new THREE.MeshStandardMaterial({color: c, roughness: 0.9}); mats.set(c, x); } return x; };
const glow = (c: string, o = 1) => { const k = 'g' + c + o; let x = mats.get(k); if (!x) { x = new THREE.MeshBasicMaterial({color: c, transparent: o < 1, opacity: o, depthWrite: o >= 1, toneMapped: false}); mats.set(k, x); } return x; };
const BOX = new THREE.BoxGeometry(1, 1, 1), CYL = new THREE.CylinderGeometry(0.5, 0.5, 1, 18), BALL = new THREE.SphereGeometry(0.5, 20, 14), CONE = new THREE.ConeGeometry(0.5, 1, 16), TOR = new THREE.TorusGeometry(0.5, 0.06, 8, 24);
type V = [number, number, number];
const B = (x: number, y: number, z: number, w: number, h: number, d: number, c: string, k?: React.Key, rot?: V) => <mesh key={k} geometry={BOX} material={m(c)} position={[x, y, z]} rotation={rot} scale={[w, h, d]} castShadow receiveShadow />;
const C = (x: number, y: number, z: number, r: number, h: number, c: string, k?: React.Key, rot?: V) => <mesh key={k} geometry={CYL} material={m(c)} position={[x, y, z]} rotation={rot} scale={[r * 2, h, r * 2]} castShadow receiveShadow />;
const O = (x: number, y: number, z: number, r: number, c: string, k?: React.Key, sy = 1) => <mesh key={k} geometry={BALL} material={m(c)} position={[x, y, z]} scale={[r * 2, r * 2 * sy, r * 2]} castShadow />;
const G = (x: number, y: number, z: number, w: number, h: number, d: number, c: string, o = 1, k?: React.Key, g: THREE.BufferGeometry = BOX, rot?: V) => <mesh key={k} geometry={g} material={glow(c, o)} position={[x, y, z]} rotation={rot} scale={[w, h, d]} />;
// jaqueta vista de cima (x, z): gola para -z, mangas abertas
const poly2 = (p: number[][]) => new THREE.Shape(p.map(([x, z]) => new THREE.Vector2(x, -z)));
const COAT = poly2([[-0.07, -0.17], [0.07, -0.17], [0.15, -0.13], [0.33, 0.04], [0.26, 0.11], [0.14, 0.0], [0.16, 0.19], [-0.16, 0.19], [-0.14, 0.0], [-0.26, 0.11], [-0.33, 0.04], [-0.15, -0.13]]);
const LAPEL = (i: number) => poly2([[i * 0.005, -0.08], [i * 0.1, -0.17], [i * 0.04, -0.19]]);
const flatM = new Map<THREE.Shape, THREE.BufferGeometry>();
const flat = (sh: THREE.Shape, d: number) => { let g = flatM.get(sh); if (!g) { g = new THREE.ExtrudeGeometry(sh, {depth: d, bevelEnabled: false}).rotateX(-Math.PI / 2); flatM.set(sh, g); } return g; };
const range = (n: number) => Array.from({length: n}, (_, i) => i);
const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 13.1) * 43758.5453; return x - Math.floor(x); };

const signMat = new Map<string, THREE.Material>();
function textTex(t: string, bg: string, fg: string, w: number, h: number, size: number) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  const L = t.split('\n'); let sz = size; g.font = `bold ${sz}px sans-serif`; const mw = Math.max(...L.map((l) => g.measureText(l).width)); if (mw > w * 0.92) sz = sz * w * 0.92 / mw; sz = Math.min(sz, h * 0.95 / (L.length * 1.2)); g.font = `bold ${sz}px sans-serif`;
  L.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (L.length - 1) / 2) * sz * 1.2));
  const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; return x;
}
const Sign = (p: V, s: [number, number], t: string, bg: string, fg = '#2a1f1a', size?: number, k?: React.Key) => {
  const key = [t, bg, fg, s, size].join(); let x = signMat.get(key);
  if (!x) { x = new THREE.MeshBasicMaterial({map: textTex(t, bg, fg, Math.round(s[0] * 256), Math.round(s[1] * 256), size ?? Math.round(s[1] * 256 * 0.3)), color: '#d8d4cc', toneMapped: false}); signMat.set(key, x); }
  return <mesh key={k} position={p} material={x}><planeGeometry args={s} /></mesh>; };

// ---------- mobília ----------
const board = (x: number, y: number, z: number, t: string, w = 3.0, h = 1.3, bg = '#2e5a48') => <group key={'bd' + x}>{B(x, y, z, w + 0.14, h + 0.14, 0.05, '#8a5a36')}{Sign([x, y, z + 0.04], [w, h], t, bg, '#f4f8f4', 64)}</group>;
const win = (x: number, z: number, sky: string, y = 1.55, w = 1.3, h = 1.1, k?: React.Key, bars = false) => <group key={k ?? 'w' + x}>{B(x, y, z, w + 0.14, h + 0.14, 0.04, '#f4ead6')}{G(x, y, z + 0.03, w, h, 0.01, sky)}{B(x, y, z + 0.05, 0.05, h, 0.02, '#f4ead6')}{B(x, y, z + 0.05, w, 0.05, 0.02, '#f4ead6')}{bars && range(5).map((i) => B(x - w / 2 + 0.1 + i * (w - 0.2) / 4, y, z + 0.07, 0.025, h, 0.02, '#5a6070', i))}</group>;
const door = (x: number, z: number, c = '#8a5a36') => <group key={'d' + x}>{B(x, 1.05, z, 1.05, 2.1, 0.06, '#e8dcc0')}{B(x, 1.02, z + 0.04, 0.9, 1.98, 0.04, c)}{O(x + 0.3, 1.0, z + 0.1, 0.04, '#f2c234')}</group>;
const chair = (x: number, z: number, k: React.Key, c = '#c8823c') => <group key={k}>{B(x, 0.45, z - 0.02, 0.36, 0.05, 0.3, c)}{B(x, 0.7, z - 0.19, 0.36, 0.36, 0.04, c)}{[-1, 1].map((i) => [-0.13, 0.1].map((j) => B(x + i * 0.15, 0.22, z + j, 0.035, 0.44, 0.035, '#5a5a66', `${i}${j}`)))}</group>;
const desk = (x: number, y: number, z: number, k: React.Key) => <group key={k}>{B(x, y + 0.585, z, 0.82, 0.05, 0.42, '#c8904a')}{B(x, y + 0.54, z, 0.74, 0.06, 0.36, '#a8703c')}{[-1, 1].map((i) => B(x + i * 0.36, y + 0.28, z, 0.04, 0.56, 0.3, '#5a5a66', i))}</group>;
const table = (x: number, z: number, w = 1.4, c = '#a8703c', k?: React.Key) => <group key={k ?? 't' + x + z}>{B(x, 0.59, z, w, 0.07, 0.56, c)}{[-1, 1].map((i) => B(x + i * (w / 2 - 0.08), 0.28, z, 0.08, 0.56, 0.4, '#6a6a74', i))}</group>;
const plant = (x: number, z: number) => <group key={'p' + x + z}>{C(x, 0.17, z, 0.17, 0.34, '#b8502e')}{O(x, 0.6, z, 0.29, '#3a8a4a', 'a', 1.3)}{O(x + 0.15, 0.78, z + 0.05, 0.17, '#4aa85a', 'b')}</group>;
const tree = (x: number, z: number, s = 1, k?: React.Key) => <group key={k ?? 'tr' + x} position={[x, 0, z]} scale={s}>{C(0, 0.75, 0, 0.16, 1.5, '#7a4a2a')}{O(0, 2.0, 0, 0.9, '#3f9a4a', 'a')}{O(0.55, 1.65, 0.1, 0.55, '#4aaa52', 'b')}{O(-0.55, 1.75, 0.1, 0.55, '#369040', 'c')}{range(6).map((i) => O(-0.6 + rnd(i) * 1.3, 1.6 + rnd(i + 9) * 0.8, 0.7 + rnd(i + 3) * 0.15, 0.075, '#f2b234', 'm' + i))}</group>;
const bench = (x: number, z: number, k?: React.Key, c = '#b8b4ac') => <group key={k ?? 'bn' + x}>{B(x, 0.42, z - 0.04, 1.8, 0.09, 0.42, c)}{[-1, 1].map((i) => B(x + i * 0.7, 0.19, z - 0.04, 0.18, 0.37, 0.36, '#98948c', i))}</group>;
const lockers = (x0: number, n: number, z: number) => range(n).map((i) => <group key={'lk' + x0 + i}>{B(x0 + i * 0.6, 0.95, z, 0.57, 1.9, 0.3, i % 2 ? '#2a6aa8' : '#1f8a90')}{range(3).map((j) => B(x0 + i * 0.6, 1.55 + j * 0.07, z + 0.16, 0.3, 0.02, 0.01, '#1a3a50', j))}{B(x0 + i * 0.6 + 0.18, 1.0, z + 0.17, 0.05, 0.14, 0.02, '#e8e8f0')}</group>);
const lampCeil = (x: number, y: number, z: number, k: React.Key) => <group key={k}>{B(x, y, z, 1.0, 0.06, 0.2, '#c8ccd4')}{G(x, y - 0.04, z, 0.92, 0.02, 0.16, '#fdfbe8')}</group>;
const fan = (x: number, y: number, z: number, a: number) => <group key={'fan' + x} position={[x, y, z]} rotation={[0, a, 0]}>{C(0, 0.12, 0, 0.02, 0.25, '#5a5a66')}{range(3).map((i) => <group key={i} rotation={[0, i * 2.09, 0]}>{B(0.3, 0, 0, 0.5, 0.02, 0.12, '#e8e4da')}</group>)}{O(0, 0, 0, 0.07, '#8a8a92')}</group>;
const poster = (x: number, y: number, z: number, t: string, bg = '#f4ead6', s: [number, number] = [0.75, 0.55], fg = '#2a1f1a') => <group key={'po' + x + y + t}>{B(x, y, z, s[0] + 0.08, s[1] + 0.08, 0.03, '#6a4228')}{Sign([x, y, z + 0.03], s, t, bg, fg)}</group>;
const clockW = (x: number, y: number, z: number, h: number, mi: number) => <group key={'ck' + x} position={[x, y, z]}>{C(0, 0, 0, 0.24, 0.05, '#2a2a34', 'a', [Math.PI / 2, 0, 0])}{C(0, 0, 0.02, 0.21, 0.04, '#f8f6f0', 'b', [Math.PI / 2, 0, 0])}<group rotation={[0, 0, -h * Math.PI / 6]}>{B(0, 0.055, 0.05, 0.022, 0.11, 0.01, '#2a1f1a')}</group><group rotation={[0, 0, -mi * Math.PI / 30]}>{B(0, 0.08, 0.055, 0.014, 0.17, 0.01, '#d8342a')}</group></group>;
const backpack = (x: number, z: number, c: string, k?: React.Key, open?: boolean, sleeve?: boolean) => <group key={k}>{B(x, 0.17, z, 0.3, 0.34, 0.18, c)}{O(x, 0.34, z, 0.15, c, 'a', 0.5)}{B(x, 0.12, z + 0.1, 0.2, 0.15, 0.04, '#33405a', 'p')}{open && <>{B(x, 0.36, z + 0.06, 0.24, 0.04, 0.12, '#101018', 'o')}{B(x + 0.16, 0.3, z + 0.11, 0.02, 0.16, 0.02, '#e8e8f0', 'z')}</>}{sleeve && B(x + 0.05, 0.42, z + 0.04, 0.09, 0.22, 0.08, '#3f8a4a', 's', [0, 0, -0.5])}</group>;
const backpackNovo = (x: number, z: number, c: string, k?: React.Key, open?: boolean, sleeve?: boolean) => <group key={k}>{B(x, 0.19, z, 0.32, 0.3, 0.15, c)}{O(x, 0.33, z, 0.16, c, 'a', 0.6)}{B(x, 0.13, z + 0.09, 0.24, 0.15, 0.04, '#5a7ac8', 'p')}{B(x, 0.19, z + 0.115, 0.2, 0.014, 0.008, '#2a1f1a', 'q')}{[-1, 1].map((d) => B(x + d * 0.095, 0.3, z + 0.085, 0.04, 0.2, 0.02, '#1f2a44', 's' + d))}{B(x, 0.475, z, 0.11, 0.022, 0.03, '#1f2a44', 'h')}{[-1, 1].map((d) => B(x + d * 0.05, 0.445, z, 0.022, 0.06, 0.03, '#1f2a44', 'u' + d))}{open && <>{B(x, 0.385, z + 0.07, 0.2, 0.03, 0.08, '#101018', 'o')}{B(x + 0.13, 0.33, z + 0.11, 0.018, 0.1, 0.018, '#e8e8f0', 'z')}</>}{sleeve && B(x + 0.05, 0.45, z + 0.04, 0.09, 0.2, 0.08, '#3f8a4a', 'v', [0, 0, -0.5])}</group>;
const rows = (z: number, n: number, c = '#c8602a') => range(n).map((i) => <group key={'rw' + i}>{B(0, 0.25 + i * 0.3, z - i * 0.35, 3.0, 0.1, 0.35, i % 2 ? c : '#a8a8b4')}{B(0, 0.12 + i * 0.15, z - i * 0.35, 3.0, 0.2 + i * 0.3, 0.05, '#6a6a74')}</group>);
const clouds = (z: number) => range(6).map((i) => <group key={'cl' + i}>{[0, 0.7, -0.7].map((d, j) => O(-11 + i * 4.4 + d, 4.2 + rnd(i) * 2 - Math.abs(d) * 0.2, z, 0.6 - Math.abs(d) * 0.2, '#ffffff', j, 0.6))}</group>);
const stars = (z: number, n = 90, y0 = 0.3, h = 6) => range(n).map((i) => G(-10 + rnd(i) * 20, y0 + rnd(i + 200) * h, z + rnd(i + 7) * 0.05, 0.025 + rnd(i + 3) * 0.03, 0.025 + rnd(i + 3) * 0.03, 0.01, i % 7 ? '#ffffff' : '#a8d8ff', 1, 'st' + i));
const houses = (z: number, y = 0, k = 'h') => range(14).map((i) => { const h = 0.7 + rnd(i) * 1.5, x = -13 + i * 2; return <group key={k + i}>{B(x, y + h / 2, z - rnd(i + 5), 1.7, h, 0.8, ['#c8805a', '#e8c878', '#a87890', '#8aa8b8', '#b8684a'][i % 5])}{B(x, y + h + 0.08, z - rnd(i + 5), 1.85, 0.16, 0.95, '#8a3a2a', 'r')}{range(3).map((j) => G(x - 0.5 + j * 0.5, y + h * 0.55, z - rnd(i + 5) + 0.42, 0.22, 0.28, 0.01, rnd(i * 3 + j) > 0.5 ? '#ffe08a' : '#5a7a9a', 1, 'w' + j))}</group>; });
const schoolFront = (z: number) => <group key="sf">{B(0, 1.8, z, 12, 3.6, 0.3, '#e8c890')}{B(0, 3.7, z, 12.4, 0.25, 0.45, '#a8482e')}{range(5).map((i) => win(-4.8 + i * 2.4, z + 0.18, '#8ac8ec', 2.55, 1.2, 0.9, 'sw' + i))}{[-4.8, -2.4, 2.4, 4.8].map((x) => win(x, z + 0.18, '#8ac8ec', 1.0, 1.2, 0.9, 'sx' + x))}{door(0, z + 0.18, '#2e6a5a')}{Sign([0, 2.45, z + 0.3], [2.2, 0.4], 'ESCOLA MUNICIPAL', '#2a4a8a', '#ffffff', 46)}</group>;
// figurante com cabeça (cabelo, olhos, boca) e roupa (ombros, gola, botões, braços); y = centro do tronco
const person = (x: number, y: number, z: number, col: string, i: number, k: React.Key, c: (v: string) => string = (v) => v) => <group key={k}>{B(x, y, z, 0.28, 0.32, 0.15, c(col))}{O(x, y + 0.15, z, 0.14, c(col), 's', 0.45)}{B(x, y + 0.17, z + 0.14, 0.1, 0.045, 0.02, c('#f4ead6'), 'g')}{B(x, y - 0.01, z + 0.08, 0.022, 0.24, 0.01, c('#2a1f1a'), 'z')}{[-1, 1].map((d) => B(x + d * 0.165, y - 0.01, z + 0.02, 0.055, 0.27, 0.07, c(col), 'a' + d, [0, 0, d * 0.22]))}{O(x, y + 0.34, z, 0.14, c('#f8ece0'), 'h')}{O(x, y + 0.42, z - 0.025, 0.135, c(['#2a1a18', '#7a4a2a', '#c8862a', '#b8502e'][(i * 3 + 1) % 4]), 'c', 0.65)}{[-1, 1].map((d) => O(x + d * 0.048, y + 0.35, z + 0.137, 0.019, c('#2a1a18'), 'e' + d))}{B(x, y + 0.29, z + 0.14, 0.055, 0.014, 0.012, c('#8a2a2a'), 'm')}</group>;
const gym = (gray: boolean, crowd: boolean) => { const c = (col: string) => { if (!gray) return col; const k = new THREE.Color(col), l = k.r * 0.3 + k.g * 0.55 + k.b * 0.15; return '#' + new THREE.Color(l, l, l).getHexString(); };
  return <>{range(5).map((i) => win(-5.6 + i * 2.8, -2.95, c('#cfe8ff'), 2.85, 1.5, 0.75, 'gw' + i, true))}{B(0, 0.6, -2.96, 24, 1.2, 0.05, c('#3a6a9a'))}{range(9).map((i) => Math.abs(-8 + i * 2) < 2.5 ? null : B(-8 + i * 2, 1.25, -2.9, 0.06, 2.6, 0.06, c('#8a8a92'), 'col' + i))}
    {B(0, 0.008, 1.0, 9, 0.004, 0.06, c('#f8f8f0'), 'l1')}<mesh geometry={TOR} material={m(c('#f8f8f0'))} position={[0, 0.01, 1.2]} rotation={[Math.PI / 2, 0, 0]} scale={[2.2, 2.2, 0.3]} />
    {crowd && range(70).map((i) => { const x = -8 + (i % 24) * 0.7 + (i > 23 ? 0.35 : 0), y = 0.55 + Math.floor(i / 24) * 0.38, z = -2.3 - Math.floor(i / 24) * 0.18; return Math.abs(x) < 1.7 ? null : person(x, y, z, ['#d8342a', '#2a6ae8', '#f2b234', '#2e8a6a', '#e85a8a'][i % 5], i, 'pp' + i, c); })}</>; };


// ---------- salas (fundo fixo do plano v3) ----------
type Room = {wall?: string; floor: string; f: () => React.ReactNode; tiles?: string};
const BLUE = '#2a5aa8';
const ring = (x: number, y: number, z: number, r: number, c: string, k: React.Key, flat = false) => <mesh key={k} geometry={CYL} material={m(c)} position={[x, y, z]} rotation={flat ? [0, 0, 0] : [Math.PI / 2, 0, 0]} scale={[r * 2, flat ? 0.006 : 0.02, r * 2]} receiveShadow />;
const bunting = (z: number, y: number, x0 = -6, x1 = 6, k = 'bt') => <group key={k}>{B((x0 + x1) / 2, y + 0.08, z, x1 - x0, 0.012, 0.012, '#2a1f1a', 'fio')}{range(Math.round((x1 - x0) / 0.32)).map((i) => <mesh key={i} geometry={CONE} material={m(['#d8342a', '#f2c234', '#2a6ae8', '#2e8a5a'][i % 4])} position={[x0 + 0.16 + i * 0.32, y, z]} rotation={[Math.PI, 0, 0]} scale={[0.18, 0.16, 0.04]} />)}</group>;
const tower = (x: number, z: number, y = 0) => <group key={'tw' + x}>{B(x, y + 1.4, z, 0.7, 2.8, 0.3, '#b89878')}{B(x, y + 2.95, z, 0.85, 0.3, 0.42, '#8a3a2a', 'c')}{clockW(x, y + 2.35, z + 0.2, 11, 45)}</group>;
const post = (x: number, z: number, h = 2.3) => <group key={'ps' + x + z}>{C(x, h / 2, z, 0.035, h, '#4a4a55')}{G(x, h + 0.05, z, 0.2, 0.2, 0.2, '#ffd890', 1, 'l', BALL)}</group>;
const fridge = (x: number, z: number) => <group key="fr">{B(x, 0.85, z, 0.75, 1.7, 0.5, '#e8ecf0')}{B(x + 0.26, 1.2, z + 0.27, 0.04, 0.3, 0.03, '#8a92a0', 'a')}{B(x, 0.95, z + 0.26, 0.73, 0.02, 0.01, '#8a92a0', 'l')}</group>;
const kitchen = (sky: string) => () => <>
  {win(-0.35, -2.14, sky, 1.55, 1.2, 0.85, 'kw')}
  {/* pia sob a janela */}<group key="pia">{B(-0.35, 0.42, -1.95, 1.3, 0.84, 0.4, '#3a7a86')}{B(-0.35, 0.86, -1.95, 1.4, 0.06, 0.46, '#c8ccd4', 't')}{B(-0.35, 0.9, -1.92, 0.5, 0.02, 0.26, '#6a727e', 'cuba')}{C(-0.35, 1.0, -2.05, 0.022, 0.22, '#8a92a0', 'tor')}{B(-0.35, 0.6, -1.74, 0.02, 0.4, 0.01, '#1a3a50', 'p')}</group>
  {fridge(-2.45, -1.85)}{[[-2.6, 1.45, '#d8342a'], [-2.35, 1.3, '#f2c234'], [-2.55, 1.05, '#2a6ae8'], [-2.3, 1.55, '#2e8a5a']].map(([x, y, c]: any, i) => B(x, y, -1.585, 0.09, 0.08, 0.02, c, 'ima' + i))}
  {/* porta para o corredor, com a porta azul do banheiro visível */}<group key="corr">{B(2.05, 1.1, -2.17, 1.15, 2.2, 0.04, '#f4ead6')}{B(2.05, 1.05, -2.14, 1.0, 2.1, 0.03, '#8a6a58', 'vao')}{B(2.12, 0.94, -2.11, 0.62, 1.78, 0.03, BLUE, 'az')}{O(1.92, 0.95, -2.07, 0.03, '#d8a830', 'm')}</group>
  {/* mesa de madeira com toalha xadrez e duas cadeiras */}{table(-1.15, -0.62, 1.0, '#a8703c', 'mesa')}{B(-1.15, 0.628, -0.62, 1.04, 0.01, 0.6, '#f4ead6', 'toalha')}{range(8).map((i) => B(-1.6 + i * 0.13, 0.634, -0.62, 0.06, 0.004, 0.6, '#c8342a', 'qx' + i))}{range(4).map((i) => B(-1.15, 0.636, -0.85 + i * 0.15, 1.04, 0.004, 0.05, '#c8342a', 'qz' + i))}{range(8).map((i) => B(-1.6 + i * 0.13, 0.57, -0.315, 0.06, 0.1, 0.006, i % 2 ? '#c8342a' : '#f4ead6', 'sa' + i))}
  {chair(-1.95, -0.62, 'cad1')}{chair(-1.15, -1.15, 'cad2')}
  {B(0.1, 0.006, 0.45, 1.8, 0.006, 0.8, '#c8824a', 'rug')}</>;
const sofaM = (x: number, y: number, z: number) => <group key="sofa3" position={[x, y, z]}>{B(0, 0.24, 0, 1.8, 0.28, 0.62, '#d8a020')}{B(0, 0.58, -0.25, 1.8, 0.46, 0.16, '#d8a020', 'e')}{[-0.95, 0.95].map((i) => B(i, 0.36, 0, 0.18, 0.46, 0.66, '#b8841a', 'b' + i))}{[-0.55, 0, 0.55].map((i) => B(i, 0.41, 0.03, 0.53, 0.09, 0.52, '#f2b830', 'a' + i))}{[-0.85, 0.85].map((i) => B(i, 0.05, 0.2, 0.08, 0.1, 0.08, '#5a3820', 'p' + i))}</group>;
const shelf = (x: number) => <group key="est">{B(x, 0.75, -2.45, 1.0, 1.5, 0.22, '#8a5a36')}{[0.45, 0.95, 1.45].map((y) => B(x, y, -2.32, 0.96, 0.04, 0.06, '#c8904a', 'pr' + y))}{Sign([x - 0.24, 1.14, -2.32], [0.3, 0.3], 'NICO\n☺', '#cfe8ff', '#2a1f1a', 22, 'pn')}{Sign([x + 0.22, 1.12, -2.32], [0.28, 0.26], 'BIA\n☺', '#f8c8d8', '#2a1f1a', 22, 'pb')}{range(5).map((i) => B(x - 0.35 + i * 0.12, 0.65, -2.33, 0.08, 0.3, 0.08, ['#d8342a', '#2a6ae8', '#2e8a5a'][i % 3], 'lv' + i))}</group>;
const living = (flood = false) => () => <>
  {win(0.15, -2.54, '#2a3a7a', 1.6, 1.3, 1.0, 'lw')}{/* praça vista pela janela */}{range(7).map((i) => G(-0.4 + i * 0.18, 1.85 - (i % 2) * 0.05, -2.49, 0.05, 0.05, 0.01, '#ffd890', 1, 'pr' + i, BALL))}{B(0.15, 1.25, -2.5, 1.3, 0.2, 0.01, '#2e6a4a', 'gr')}
  {!flood && sofaM(-1.7, 0, -1.95)}{shelf(1.45)}{door(2.75, -2.56, '#2e6a5a')}
  <group key="abajur">{C(-3.0, 0.65, -2.1, 0.02, 1.3, '#4a4a55')}<mesh geometry={CONE} material={glow('#ffd890')} position={[-3.0, 1.4, -2.1]} scale={[0.45, 0.32, 0.45]} /></group>
  {[[0.95, '#c85a4a'], [0.72, '#f4ead6'], [0.5, '#2a6aa8'], [0.28, '#f4ead6']].map(([r, c]: any, i) => ring(0, 0.006 + i * 0.002, -0.1, r, c, 'rr' + i, true))}</>;
const flood = () => <>{living(true)()}{G(0, 0.09, 0.2, 14, 0.004, 5.4, '#4ab0e8', 0.45, 'agua')}{range(14).map((i) => G(-3.5 + rnd(i) * 7, 0.097, -1.8 + rnd(i + 5) * 3.2, 0.25 + rnd(i) * 0.3, 0.003, 0.03, '#e8f8ff', 0.8, 'on' + i))}{range(6).map((i) => B(-2.6 + rnd(i + 30) * 5, 0.1, -1.2 + rnd(i + 40) * 2.4, 0.14, 0.02, 0.1, '#ffffff', 'ph' + i, [0, rnd(i) * 3, 0]))}</>;
const tiles = (z = -2.185, k = 'tl') => <group key={k}>{range(12).map((i) => B(0, 0.25 + i * 0.3, z, 14, 0.012, 0.004, '#5a9a90', 'th' + i))}{range(36).map((i) => B(-6.3 + i * 0.36, 1.8, z, 0.012, 3.6, 0.004, '#5a9a90', 'tv' + i))}</group>;
const roundMirror = (x: number, y: number, z: number, r = 0.46) => <group key="esp">{ring(x, y, z, r + 0.08, '#f2c234', 'mo')}{ring(x, y, z + 0.015, r, '#bcdce8', 'vi')}{G(x - 0.18, y + 0.08, z + 0.04, 0.05, 0.4, 0.004, '#ffffff', 0.5, 'br', BOX, [0, 0, -0.6])}</group>;
const bathroom = () => <>{tiles()}
  {roundMirror(-0.9, 1.35, -2.16)}{B(-0.9, 0.62, -1.98, 0.7, 0.12, 0.4, '#f4f6f8', 'pia')}{B(-0.9, 0.3, -2.0, 0.14, 0.6, 0.14, '#e0e4ea', 'pp')}{C(-0.9, 0.76, -2.08, 0.025, 0.16, '#8a92a0', 'tor')}
  {/* banheira com cortina à esquerda */}{B(-2.65, 0.3, -1.65, 1.5, 0.6, 0.8, '#f4f6f8', 'ban')}{B(-2.65, 0.61, -1.65, 1.38, 0.02, 0.68, '#8ad0f0', 'ag')}{B(-2.65, 2.05, -1.25, 1.7, 0.03, 0.03, '#8a92a0', 'var')}{range(4).map((i) => C(-3.4 + i * 0.13, 1.32, -1.28, 0.08, 1.44, i % 2 ? '#e85a8a' : '#f08ab0', 'cort' + i))}
  {/* porta azul */}{door(2.0, -2.16, BLUE)}{B(1.7, 0.02, -2.08, 0.6, 0.02, 0.06, '#1a1018', 'vao')}
  {B(0.0, 0.006, 0.25, 1.7, 0.006, 0.95, '#e8907a', 'tap')}</>;
const toilet = (x: number, z: number) => <group key="va">{B(x, 0.22, z, 0.4, 0.44, 0.4, '#f4f6f8', 'va')}{B(x, 0.47, z + 0.02, 0.46, 0.06, 0.46, '#ffffff', 'as')}{B(x, 0.78, z - 0.45, 0.52, 0.5, 0.2, '#f4f6f8', 'cx')}</group>;
const bucket = (x: number, z: number) => <group key="bk">{C(x, 0.16, z, 0.15, 0.3, '#8a9ab8')}{B(x + 0.28, 0.6, z - 0.1, 0.035, 1.2, 0.035, '#c8904a', 'cabo', [0, 0, -0.12])}{B(x + 0.2, 0.05, z - 0.1, 0.34, 0.07, 0.08, '#3a3a46', 'rd')}</group>;
const bathRoom = () => <>{bathroom()}{toilet(0.55, -1.55)}{bucket(2.85, -1.6)}</>;
const corridor = () => <>{/* entrada da cozinha ao fundo, à esquerda */}<group key="coz">{B(-2.25, 1.1, -1.57, 1.1, 2.2, 0.04, '#8a6a48')}{B(-2.25, 1.05, -1.54, 0.96, 2.1, 0.02, '#f2d490', 'in')}{B(-2.25, 0.55, -1.52, 0.7, 0.06, 0.02, '#a8703c', 'm')}{B(-2.45, 0.3, -1.52, 0.05, 0.5, 0.02, '#6a4020', 'm1')}{B(-2.05, 0.3, -1.52, 0.05, 0.5, 0.02, '#6a4020', 'm2')}</group>
  {door(0, -1.56, BLUE)}{B(0, 0.022, -1.49, 0.92, 0.04, 0.02, '#1a1018', 'vao')}{O(0.3, 1.0, -1.45, 0.05, '#d8a830', 'mac')}{Sign([0, 1.6, -1.44], [0.46, 0.18], 'BANHEIRO', '#f4ead6', '#2a1f1a', 24, 'bs')}
  {poster(-1.1, 1.4, -1.55, '☺ ☺', '#cfe8ff', [0.5, 0.42])}{poster(1.15, 1.45, -1.55, '✿', '#f8e0a0', [0.45, 0.5])}{poster(1.8, 1.15, -1.55, '☼ ⌂', '#f8c8d8', [0.5, 0.36])}
  <group key="lum">{B(0.8, 1.78, -1.52, 0.1, 0.14, 0.08, '#8a5a36')}{G(0.8, 1.92, -1.48, 0.18, 0.18, 0.12, '#ffd890', 1, 'l', BALL)}</group>
  {plant(2.75, -1.25)}{B(0, 0.006, -0.1, 5.4, 0.006, 0.8, '#a8242a', 'rug')}{B(0, 0.008, 0.26, 5.4, 0.006, 0.04, '#f2c234', 'b1')}{B(0, 0.008, -0.46, 5.4, 0.006, 0.04, '#f2c234', 'b2')}</>;
const bedroom = () => <>{win(0.9, -1.94, '#2a3a6a', 1.55, 1.1, 0.9, 'qw')}{range(14).map((i) => G(0.45 + rnd(i) * 0.9, 1.2 + rnd(i + 4) * 0.7, -1.87, 0.008, 0.12, 0.004, '#a8d0ff', 0.8, 'ch' + i, BOX, [0, 0, 0.2]))}
  {B(-2.2, 0.26, -1.5, 1.6, 0.32, 0.9, '#8a5a36', 'cama')}{B(-2.2, 0.47, -1.5, 1.55, 0.1, 0.85, '#3a4aa8', 'col')}{range(9).map((i) => Sign([-2.8 + (i % 5) * 0.3, 0.3 + (i % 2) * 0.13, -1.04], [0.14, 0.14], '★', '#3a4aa8', '#ffe060', 30, 'st' + i))}{B(-2.75, 0.6, -1.6, 0.4, 0.14, 0.5, '#ffffff', 'trav')}
  {B(-0.8, 1.45, -1.95, 1.0, 0.05, 0.2, '#8a5a36', 'prat')}{O(-1.1, 1.6, -1.93, 0.11, '#d8342a', 'bola')}{B(-0.8, 1.6, -1.93, 0.16, 0.24, 0.1, '#2e8a5a', 'bloco')}{O(-0.5, 1.6, -1.93, 0.12, '#c8904a', 'urso')}
  {door(2.55, -1.96, '#8a5a36')}{G(2.12, 1.0, -1.89, 0.07, 1.95, 0.01, '#ffd890', 1, 'fresta')}{B(0, 0.006, 0.1, 2.4, 0.006, 1.3, '#c8508a', 'rug')}</>;
const house = () => <>{clouds(-9)}{B(0, 1.15, -2.1, 3.8, 2.3, 0.15, '#f2c848', 'casa')}{B(0, 2.4, -2.0, 4.2, 0.2, 0.45, '#a8482e', 'telhado')}{B(0, 2.62, -2.05, 3.3, 0.26, 0.35, '#8a3a2a', 'tel2')}
  {/* janela do banheiro aberta */}{win(-0.2, -1.98, '#8fc8bc', 1.35, 0.95, 0.75, 'jan')}{B(-0.82, 1.35, -1.85, 0.06, 0.75, 0.3, '#f4ead6', 'folha')}{door(1.35, -1.98, '#1a2a5a')}
  {houses(-6)}{tree(4.4, -2.6, 0.9, 't1')}{post(-3.4, -1.3, 2.4)}{/* muro baixo da Dona Cotinha */}{B(-2.55, 0.3, -0.55, 1.3, 0.6, 0.18, '#c87a5a', 'muro')}{B(-2.55, 0.63, -0.55, 1.4, 0.06, 0.24, '#e8d8c0', 'cap')}
  {B(0, 0.006, -0.6, 16, 0.006, 1.8, '#b8b4ac', 'calc')}{B(0, 0.008, 1.7, 16, 0.006, 1.9, '#5a5a64', 'rua')}</>;
const street = () => <>{range(8).map((i) => <group key={'mu' + i}>{B(-7 + i * 2, 0.75, -2.6, 1.96, 1.5, 0.2, ['#c8604a', '#e8b848', '#4a8ab0', '#6a9a5a', '#a86a90'][i % 5])}{B(-7 + i * 2, 1.54, -2.6, 2.0, 0.1, 0.28, '#f4ead6', 't')}</group>)}
  {door(-3.0, -2.45, BLUE)}{post(-1.8, -1.5)}{post(1.6, -1.5)}{bunting(-1.5, 2.15, -5, 5)}{stars(-12, 60, 2.5, 4)}
  {/* coreto e luzes da praça ao fundo */}<group key="coreto">{B(3.4, 1.8, -3.4, 1.8, 0.12, 0.5, '#f4ead6')}{B(3.4, 2.15, -3.4, 1.2, 0.5, 0.3, '#a8202a', 'cup')}{range(4).map((i) => B(2.65 + i * 0.5, 1.4, -3.2, 0.06, 0.8, 0.06, '#f4ead6', 'col' + i))}{range(12).map((i) => G(2.5 + i * 0.17, 1.7, -3.1, 0.07, 0.07, 0.04, '#ffe060', 1, 'lz' + i, BALL))}</group>
  {tower(-0.2, -3.5)}{range(30).map((i) => B(-6 + (i % 15) * 0.85 + (i > 14 ? 0.4 : 0), 0.004, i > 14 ? 0.35 : -0.35, 0.78, 0.006, 0.62, i % 2 ? '#a8a49c' : '#b8b4ac', 'pd' + i))}{B(0, 0.002, 2.2, 18, 0.006, 2.4, '#4a4a58', 'rua')}</>;
const piano = (x: number, z: number) => <group key="piano">{B(x, 0.55, z, 1.1, 0.9, 0.45, '#1a1620')}{B(x, 0.68, z + 0.28, 1.05, 0.06, 0.18, '#f8f6f0', 't')}{range(9).map((i) => B(x - 0.44 + i * 0.11, 0.72, z + 0.25, 0.035, 0.02, 0.1, '#1a1620', 'k' + i))}{[-0.5, 0.5].map((i) => B(x + i, 0.08, z + 0.2, 0.08, 0.16, 0.08, '#1a1620', 'p' + i))}</group>;
const micStand = (x: number, z: number) => <group key="mic">{C(x, 0.015, z, 0.13, 0.03, '#3a3a46')}{C(x, 0.42, z, 0.016, 0.82, '#5a5a66', 'h')}{O(x, 0.86, z, 0.05, '#c8c8d0', 'c', 1.2)}</group>;
const showSign = (x: number, y: number, z: number, w = 2.9) => Sign([x, y, z], [w, w * 0.17], 'SHOW DE TALENTOS – R$ 3.000', '#f2c234', '#6a1a24', 60, 'faixa' + x + y);
const stageRoom = () => <>{range(34).map((i) => C(-9.9 + i * 0.6, 1.6, -2.9 + (i % 2) * 0.06, 0.19, 3.2, i % 2 ? '#8a1a2a' : '#a8202a', 'cur' + i))}{showSign(0, 1.95, -2.62)}{bunting(-2.6, 2.3, -4, 4)}
  {range(9).map((i) => G(-2.4 + i * 0.6, 2.55, -2.5, 0.1, 0.1, 0.1, i % 2 ? '#ffd060' : '#fff4c0', 1, 'lz' + i, BALL))}{[-2.9, 2.9].map((x) => <group key={'hol' + x}>{C(x, 1.2, -1.9, 0.03, 2.4, '#3a3a46')}{B(x * 0.97, 2.4, -1.85, 0.22, 0.18, 0.2, '#3a3a46', 'c')}{G(x * 0.94, 2.36, -1.74, 0.14, 0.12, 0.02, '#fff4c0', 1, 'l')}</group>)}
  {piano(-2.1, -1.6)}{micStand(0.72, 0.1)}{tower(3.55, -2.55)}
  {range(18).map((i) => B(-4.25 + i * 0.5, 0.006, -0.3, 0.48, 0.008, 3.4, i % 2 ? '#c8904a' : '#b07c3c', 'tab' + i))}</>;
const juryRoom = () => <>{clouds(-12)}{stars(-12, 40, 2.6, 3)}{/* palco ao fundo */}{B(0, 0.3, -3.0, 4.6, 0.6, 1.0, '#8a5a34', 'palco')}{range(14).map((i) => C(-2.0 + i * 0.31, 1.45, -3.4, 0.1, 1.7, i % 2 ? '#8a1a2a' : '#a8202a', 'cur' + i))}{showSign(0, 2.0, -3.22, 2.6)}{bunting(-2.4, 2.35, -5, 5)}
  {range(60).map((i) => B(-6 + rnd(i) * 12, 0.03, -1.8 + rnd(i + 8) * 3.4, 0.02, 0.07, 0.02, '#4aa85a', 'gr' + i, [0, 0, rnd(i + 2) - 0.5]))}</>;
const audience = () => <>{stars(-12, 40, 2.6, 3)}{B(0, 0.15, -3.0, 3.6, 0.3, 1.0, '#8a5a34', 'palco')}{range(12).map((i) => C(-1.7 + i * 0.31, 1.25, -3.4, 0.1, 1.9, i % 2 ? '#8a1a2a' : '#a8202a', 'cur' + i))}{showSign(0, 2.0, -3.22, 2.4)}
  {[-1.75, -1.15, 1.15, 1.75].map((x) => [-1.35, -0.45].map((z) => chair(x * 1.15, z, `c${x}${z}`, '#f4f6f8')))}{B(0, 0.005, 0, 1.3, 0.006, 4.0, '#a84a5a', 'corredor')}
  {post(-2.75, -1.9, 2.4)}{[0, 1].map((r) => <group key={'fios' + r}>{range(16).map((i) => G(-2.75 + i * 0.36, 2.35 - r * 0.25 - Math.sin(i / 15 * Math.PI) * 0.2, -1.9 + r * 0.5, 0.06, 0.07, 0.05, '#ffe9a8', 1, 'lp' + i, BALL))}</group>)}
  {/* rua de saída */}{B(4.6, 0.006, -0.3, 2.6, 0.008, 6, '#4a4a58', 'saida')}</>;
const memory = () => <>{range(8).map((i) => B(0, 0.25 + i * 0.3, -2.9, 14, 0.012, 0.004, '#d0e4e0', 'th' + i))}{range(30).map((i) => B(-5.2 + i * 0.36, 1.35, -2.9, 0.012, 2.6, 0.004, '#d0e4e0', 'tv' + i))}{range(24).map((i) => G(-3.2 + rnd(i) * 6.4, 0.1 + rnd(i + 3) * 0.3, -2.0 + rnd(i + 9) * 1.2, 0.5 + rnd(i) * 0.6, 0.3 + rnd(i) * 0.3, 0.05, '#ffffff', 0.25, 'nv' + i, BALL))}</>;
const mirrors = () => <>{tiles(-2.385, 'tlm')}{[-2.9, -1.75, 1.75, 2.9].map((x, j) => <group key={'m' + x}>{B(x, 1.15, -2.33, 0.9, 1.9, 0.05, '#f2c234')}{G(x, 1.15, -2.29, 0.78, 1.78, 0.01, ['#8ab0e8', '#e8a0c0', '#f0d080', '#8ab0e8'][j], 1, 'v')}{G(x - 0.18, 1.3, -2.27, 0.06, 1.3, 0.01, '#ffffff', 0.45, 'r', BOX, [0, 0, -0.35])}</group>)}
  {roundMirror(0, 1.45, -2.3, 0.6)}{range(3).map((i) => <group key={'prof' + i}>{[-1, 1].map((d) => B(d * (2.3 - i * 0.35), 0.75 - i * 0.1, -2.36 + i * 0.001, 0.2, 1.1 - i * 0.2, 0.01, '#c8a030', 'p' + d))}</group>)}{B(0, 0.006, 0, 4.6, 0.006, 2.2, '#4a3a7a', 'rug')}</>;
const ROOMS: Record<string, Room> = {
  cozinha: {wall: '#e8c890', floor: '#a8703c', tiles: '#7a4a28', f: kitchen('#101c4a')},
  cozinhaM: {wall: '#f6dca0', floor: '#b8804a', tiles: '#8a5a30', f: kitchen('#a8dcf4')},
  sala: {wall: '#c89a70', floor: '#8a5a34', tiles: '#6a4020', f: living()},
  alagada: {wall: '#c89a70', floor: '#8a5a34', tiles: '#6a4020', f: flood},
  banheiro: {wall: '#8fc8bc', floor: '#d8d0c0', tiles: '#a89878', f: bathRoom},
  banheiroSemVaso: {wall: '#8fc8bc', floor: '#d8d0c0', tiles: '#a89878', f: () => <>{bathroom()}{bucket(2.85, -1.6)}{C(0.55, 0.2, -1.7, 0.08, 0.4, '#8a92a0', 'cano')}</>},
  corredor: {wall: '#f0dcb4', floor: '#a8743c', tiles: '#6a4020', f: corridor},
  quarto: {wall: '#54609a', floor: '#7a5030', tiles: '#5a3820', f: bedroom},
  fachada: {floor: '#8aa85a', f: house},
  rua: {floor: '#6a6a70', f: street},
  palco: {wall: '#5a1420', floor: '#8a5a34', f: stageRoom},
  juri: {floor: '#4a8a4a', f: juryRoom},
  plateia: {floor: '#5a7a5a', f: audience},
  memoria: {wall: '#eef4f4', floor: '#e4ecec', f: memory},
  espelhos: {wall: '#8fc8bc', floor: '#5a5070', tiles: '#40385a', f: mirrors},
};
const Room: React.FC<{loc: string}> = ({loc}) => useMemo(() => { const r = ROOMS[loc], x = ox(loc), back = DEEP[loc] ?? -9;
  return <group position={[x, 0, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 1]} receiveShadow material={m(r.floor)}><planeGeometry args={[40, 24]} /></mesh>
    {r.tiles && range(25).map((i) => B(-12 + i, 0.0005, 2, 0.018, 0.001, 12, r.tiles!, 'fx' + i))}
    {r.tiles && range(10).map((i) => B(0, 0.0007, -4 + i * 1.0, 24, 0.001, 0.018, r.tiles!, 'fz' + i))}
    {r.wall && <>{B(0, 3.5, back - 0.08, 26, 7, 0.1, r.wall, 'wall')}{B(0, 0.08, back - 0.01, 26, 0.16, 0.03, '#6a4228', 'base')}</>}
    {r.f()}
  </group>; }, [loc]);

// ---------- cartões desenhados (sprites) ----------
const PLANE = new THREE.PlaneGeometry(1, 1);
const spMat = new Map<string, THREE.Material>();
const card = (k: string, o: any = {}) => { const key = k + JSON.stringify(o); let x = spMat.get(key);
  if (!x) { x = new THREE.MeshBasicMaterial({map: sprite(k, o), transparent: true, alphaTest: 0.05, color: '#e8e4dc', toneMapped: false, depthWrite: true}); spMat.set(key, x); } return x; };
const Card: React.FC<{k: string; p: V; w: number; o?: any; ry?: number; rz?: number; sx?: number}> = ({k, p, w, o, ry = 0, rz = 0, sx = 1}) =>
  <mesh geometry={PLANE} material={card(k, o)} position={p} rotation={[0, ry, rz]} scale={[w * sx, w / (WIDE[k] ?? 1), 1]} layers={NOINK} />;

// ---------- objetos ----------
const BILL = ['meia', 'copo', 'copoCai', 'mala', 'lesma', 'mochila', 'bolha', 'cheque', 'desentupidor', 'pombo', 'cartola', 'lagartixa', 'balde', 'sandalia', 'vaso', 'liquidificador', 'capivara', 'pombo', 'desentStar', 'sabao', 'sabonetes', 'micPe', 'prato', 'pao', 'carroTia', 'sofa', 'teclas'];
function prop(key: string, pr: Pr, lx: number, t: number, st: number, cam: THREE.Vector3): React.ReactNode {
  if (!pr) return null; const [type, x, y, z, o = {} as any] = pr as any;
  const g = (children: React.ReactNode) => <group key={key} position={[lx + x, y, z]}>{children}</group>;
  switch (type) {
    case 'box': return g(B(0, 0, 0, o.w, o.h, o.d, o.c, 'bx', o.rot));
    case 'luz': return g(G(0, 0, 0, o.w, o.h, o.d ?? 0.01, o.c, o.a ?? 1, 'gl', o.ball ? BALL : BOX, o.rot));
    case 'clk': return <group key={key}>{clockW(lx + x, y, z, o.h, o.m)}</group>;
    case 'sign': return <group key={key}>{Sign([lx + x, y, z], [o.w, o.h], o.t, o.bg, o.fg, o.s, key)}</group>;
    case 'bag': return <group key={key} position={[lx + x, y, z]} scale={o.s ?? 1}>{backpack(0, 0, o.c ?? '#d8342a', 'b')}</group>;
    case 'open': return g(<>{B(0, 1.02, 0, o.w, 1.98, 0.02, '#3a6a62', 'in')}{range(6).map((i) => B(0, 0.2 + i * 0.3, 0.015, o.w, 0.012, 0.004, '#8fc8bc', 't' + i))}{B(-o.w / 2 - 0.05, 1.02, 0.14, 0.07, 1.98, 0.3, BLUE, 'leaf')}{o.vapor && range(14).map((i) => G((rnd(i) - 0.5) * (o.w + 0.3), 0.2 + rnd(i + 2) * 1.5, 0.05 + rnd(i + 4) * 0.1, 0.3, 0.22, 0.05, '#fff4d0', 0.3, 'v' + i, BALL))}</>);
    case 'frame': return g(<>{[-1, 1].map((i) => B(i * o.w, 1.1, 0, o.t, 2.6, 0.05, '#1a1424', 'j' + i))}{B(0, 2.2, 0, o.w * 2 + o.t, 0.5, 0.05, '#1a1424', 'top')}</>);
    case 'halfwall': return g(<>{B(0, 1.2, 0, 0.14, 2.4, 0.5, BLUE, 'porta')}{B(1.6, 1.2, -0.3, 3.0, 2.4, 0.04, '#8fc8bc', 'bwall')}{range(7).map((i) => B(1.6, 0.25 + i * 0.3, -0.27, 3.0, 0.012, 0.004, '#5a9a90', 't' + i))}{O(-0.1, 1.0, 0.26, 0.045, '#d8a830', 'm')}</>);
    case 'split': return g(<>{B(-1.55, 1.2, -0.7, 3.0, 2.4, 0.04, '#f2c870', 'kit')}{B(-1.5, 0.4, -0.55, 1.2, 0.06, 0.3, '#a8703c', 'mesa')}{B(0, 1.2, 0.2, 0.045, 2.6, 0.02, '#ffffff', 'div')}</>);
    case 'cal': return g(<>{range(o.n ?? 8).map((i) => Sign([lx * 0 + (i % 4) * 0.34, -Math.floor(i / 4) * 0.36, 0], [0.28, 0.3], '✗✗✗\n✗✗✗', '#fbf6ea', '#d8342a', 26, 'c' + i))}</>);
    case 'table': return table(lx + x, z, o.w ?? 1.4, o.c, key);
    case 'spr': {
      const {k, w, anim, talk, ...rest} = o; let px = lx + x, py = y, rz = 0; const X = (o as any).rot ?? 0;
      if (anim === 'leave') px -= Math.max(0, st - 0.2) * 0.45;
      const open = talk ? (Math.floor(t * 7) % 2 ? 1 : 0) : 0;
      if (k === 'sabonetes') return <group key={key}>{[0, 1, 2].map((i) => { const a = t * 4 + i * 2.09; return <Card key={i} k="sabao" p={[px + Math.cos(a) * 0.45, py + Math.sin(a) * 0.22, z]} w={0.17} rz={a} />; })}</group>;
      return <Card key={key} k={k} p={[px, py, z]} w={w} o={{...rest, open, w: undefined, rot: undefined}} ry={BILL.includes(k) ? Math.atan2(cam.x - px, cam.z - z) : 0} rz={rz + X} />;
    }
    case 'sofa': { const dx = Math.sin(t * 0.7) * (o.drift ?? 0), dy = Math.sin(t * 2) * 0.02;
      return <group key={key} position={[lx + x + dx, y + dy, z]} rotation={[0, -0.15, Math.sin(t * 1.3) * 0.03]}>{B(0, 0.1, 0, 1.3, 0.28, 0.6, o.c ?? '#d8a020')}{B(0, 0.4, -0.24, 1.3, 0.45, 0.14, o.c ?? '#d8a020', 'e')}{[-0.66, 0.66].map((i) => B(i, 0.24, 0, 0.14, 0.4, 0.62, '#b8841a', 'b' + i))}{B(-0.28, 0.27, 0.02, 0.5, 0.08, 0.5, '#f2b830', 'a1')}{B(0.28, 0.27, 0.02, 0.5, 0.08, 0.5, '#f2b830', 'a2')}</group>; }
    case 'tent': return g(<>{[-1, 1].map((i) => B(i * 0.55, 0.55, -0.2, 0.06, 1.4, 0.9, '#e8a0b4', 's' + i, [0, 0, i * 0.75]))}{B(0, 1.06, -0.2, 0.1, 0.06, 0.95, '#c86a8a', 'top')}</>);
    case 'truck': return g(<>{B(0, 0.75, 0, 1.9, 0.85, 0.8, '#d8241a')}{B(1.15, 0.65, 0, 0.55, 0.65, 0.78, '#d8241a', 'cab')}{B(1.2, 0.82, 0.4, 0.36, 0.24, 0.02, '#bfe8ff', 'j')}{B(-0.1, 1.25, 0.1, 1.8, 0.07, 0.07, '#e8e8f0', 'e1', [0, 0, 0.12])}{B(-0.1, 1.38, 0.1, 1.8, 0.07, 0.07, '#e8e8f0', 'e2', [0, 0, 0.12])}{[-0.65, 0.55, 1.15].map((i) => C(i, 0.24, 0.42, 0.24, 0.1, '#1a1a22', i, [Math.PI / 2, 0, 0]))}{G(1.15, 1.04, 0, 0.14, 0.12, 0.14, Math.floor(t * 4) % 2 ? '#ff4030' : '#40a0ff', 1, 'sir', BALL)}</>);
    default: return null;
  }
}
/** objetos presos ao personagem (barba, tranças, fantoche, pregador, objeto na mão) */
function attach(st: Stage, f: number, cam: THREE.Vector3, vel: (THREE.Vector3 | null)[]) {
  const t = f / 30;
  return st.people.map((p: any, i) => {
    const q = charPts(p, f, cam, vel[i]), out: React.ReactNode[] = [], S = p.who.startsWith('bia') ? 0.7 : 1;
    const ry = Math.atan2(cam.x - p.p[0], cam.z - p.p[2]), to = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)), rt = new THREE.Vector3(Math.cos(ry), 0, -Math.sin(ry));
    const at = (v: THREE.Vector3, d: number, dx = 0, dy = 0): V => { const r = v.clone().addScaledVector(to, d).addScaledVector(rt, dx); return [r.x, r.y + dy, r.z]; };
    const back = p.view === 'back', flip = p.roll ? -1 : 1, up = Math.abs(p.roll ?? 0) > 1.5;   // up: de cabeca para baixo; inclinado, a barba cai na vertical
    if (p.beard > 0 && !back) {
      // topo logo abaixo da boca; k >= 1 chega ao chão e sobra um rastro
      const top = q.mouth.clone(); top.y -= up ? -0.05 : 0.05;
      const floor = p.p[1] + 0.02, len = up ? 0.45 * p.beard : Math.max(0.12, (top.y - floor) * Math.min(1, p.beard));
      out.push(<mesh key="bd" geometry={PLANE} material={card('barba')} position={at(top, 0.075, 0, (up ? len : -len) / 2)} rotation={[0, ry, up ? p.roll : 0]} scale={[0.3, len, 1]} layers={NOINK} />);
      if (p.beard > 1 && !p.roll) out.push(<mesh key="trail" geometry={PLANE} material={card('rastro')} position={at(new THREE.Vector3(q.mouth.x, floor, q.mouth.z), 0.28, 0.12)} rotation={[-Math.PI / 2, 0, -0.5 + ry]} scale={[0.6 * (p.beard - 1) * 2.2, 0.28, 1]} layers={NOINK} />);
    }
    if (p.braid > 0 && !back) for (const d of p.braid > 1 ? [-1, 1] : [1]) out.push(<Card key={'br' + d} k="tranca" p={at(d < 0 ? q.cheekL : q.cheekR, 0.05, d * 0.015, -0.07)} w={0.09} ry={ry} rz={d * 0.12} />);
    if (p.calc) for (const d of [-1, 1]) out.push(<Card key={'cl' + d} k="calc" p={at(q.eyes, 0.09, d * 0.085, 0)} w={0.13} ry={ry} />);
    if (p.pegNose && !back) out.push(<Card key="pn" k="pregador" p={at(q.eyes.clone().lerp(q.mouth, 0.36), 0.1)} w={0.085} ry={ry} />);
    if (p.pegShirt && !back) out.push(<Card key="ps" k="pregador" p={at(q.shoulders.clone().lerp(q.hips, 0.28), 0.09, 0.09)} w={0.12} ry={ry} rz={0.4} />);
    const hR = q.handR;
    if (p.puppet) out.push(<Card key="pu" k="fantoche" p={at(hR, 0.1, 0, 0.1 * flip)} w={0.3} ry={ry} o={{open: p.talk ? Math.floor(t * 6) % 2 : 0}} />);
    if (p.boia) out.push(<Card key="bo" k="boia" p={at(q.hips, 0.16, 0, 0.02)} w={0.75} ry={ry} />);
    const tool: string | null = p.tool ?? null;
    if (tool) {
      const [k, arg] = tool.split(':');
      const TOOL: Record<string, [number, number, number]> = {   // largura, dx, dy
        aviso: [0.3, 0, 0.06], colher: [0.34, 0.03, 0.08], rodo: [0.6, 0.06, 0.05], desentupidor: [0.42, 0.02, 0.12], copo: [0.14, 0, 0.03], banana: [0.22, 0.03, 0.02], laranja: [0.16, 0, 0],
        escova: [0.22, 0, 0.05], pao: [0.22, 0, 0.04], folha: [0.3, 0, 0.08], dente: [0.09, 0, 0.05], pombo: [0.34, 0, 0.1], caneca: [0.2, 0, 0.04], tesoura: [0.22, 0, 0.06], contrato: [0.34, 0, 0.08],
        caneta: [0.2, 0, 0.05], ingresso: [0.24, 0, 0.04], telefone: [0.17, 0, 0.03], bengala: [0.56, 0, -0.14], desenhoMeia: [0.38, 0, 0.08], cartola: [0.3, 0, 0.1], conta: [0.24, 0, 0.08], mic: [0.2, 0, 0.04],
        mala: [0.45, 0.04, -0.16], violino: [0.4, -0.12, -0.14], bolo: [0.38, 0, 0.1], placa: [0.4, 0, 0.2], leite: [0.17, 0, 0.05], dinheiro: [0.36, 0, 0.08]};
      const d = TOOL[k]; if (d) out.push(<Card key="tl" k={k} p={at(hR, 0.085, d[1] * S, d[2])} w={d[0]} ry={ry} o={arg ? {t: arg} : {}} />);
    }
    return <group key={'at' + i}>{out}</group>;
  });
}
const Dynamic: React.FC<{st: Stage; f: number; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]}> = ({st, f, cam, vel}) => {
  const s = st.shot, lx = ox(s.loc), t = f / 30, since = t - s.t0;
  return <>
    {st.people.filter((p) => p.sit && !(p as any).noChair).map((p, i) => chair(p.p[0], p.p[2], 'sit' + i))}
    {Object.entries(s.props).map(([k, pr]) => prop(k, pr as Pr, lx, t, since, cam))}
    {attach(st, f, cam, vel)}
  </>;
};
export const SetBefore: React.FC<P> = ({st}) => <Room key={st.loc} loc={st.loc} />;
export const SetAfter: React.FC<P> = ({f, st, cam, vel}) => <Dynamic st={st} f={f} cam={cam} vel={vel} />;
