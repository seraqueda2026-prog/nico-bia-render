import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Stage} from './stage';
import {ox, type Pr} from './scenes';
import {charPts} from '../../engine/camera/camera';
import {LOOKS} from '../../engine/chars/charparts';
import {NOINK} from '../../engine/look/ink';
import {sprite, WIDE} from './sprites';
import {DEEP} from './solids';
export {Overlay} from './overlay';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'narracao_vila_amparo.mp3', bed: null};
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

// ---------- peças ----------
const chair = (x: number, z: number, k: React.Key, c = '#8a5a36') => <group key={k}>{B(x, 0.45, z - 0.02, 0.36, 0.05, 0.3, c)}{B(x, 0.7, z - 0.19, 0.36, 0.42, 0.04, c)}{[-1, 1].map((i) => [-0.13, 0.1].map((j) => B(x + i * 0.15, 0.22, z + j, 0.035, 0.44, 0.035, '#5a3820', `${i}${j}`)))}</group>;
const table = (x: number, z: number, w = 1.4, c = '#a8703c', k?: React.Key) => <group key={k ?? 't' + x + z}>{B(x, 0.59, z, w, 0.07, 0.56, c)}{[-1, 1].map((i) => B(x + i * (w / 2 - 0.08), 0.28, z, 0.08, 0.56, 0.4, '#6a4228', i))}</group>;
const win = (x: number, z: number, sky: string, y = 1.55, w = 1.3, h = 1.1, k?: React.Key, frame = '#e8dcc0') => <group key={k ?? 'w' + x}>{B(x, y, z, w + 0.14, h + 0.14, 0.04, frame)}{G(x, y, z + 0.03, w, h, 0.01, sky)}{B(x, y, z + 0.05, 0.05, h, 0.02, frame)}{B(x, y, z + 0.05, w, 0.05, 0.02, frame)}{B(x, y - h / 2 - 0.08, z + 0.07, w + 0.2, 0.06, 0.1, frame)}</group>;
const Mesh = (g: THREE.BufferGeometry, p: V, s: V, c: string, k: React.Key, rot?: V) => <mesh key={k} geometry={g} material={m(c)} position={p} scale={s} rotation={rot} castShadow receiveShadow />;
const flat = (x: number, z: number, w: number, d: number, c: string, k: React.Key, y = 0.004, ry = 0) => <mesh key={k} geometry={BOX} material={m(c)} position={[x, y, z]} rotation={[0, ry, 0]} scale={[w, 0.006, d]} receiveShadow />;
const Fire = (x: number, y: number, z: number, int: number, col: string, k: React.Key) => <pointLight key={k} position={[x, y, z]} intensity={int} distance={5} decay={1.5} color={col} />;
const PLANE = new THREE.PlaneGeometry(1, 1);
const spMat = new Map<string, THREE.Material>();
const card = (k: string, o: any = {}) => { const key = k + JSON.stringify(o); let x = spMat.get(key);
  if (!x) { x = new THREE.MeshBasicMaterial({map: sprite(k, o), transparent: true, alphaTest: 0.05, color: '#e8e4dc', toneMapped: false, depthWrite: true}); spMat.set(key, x); } return x; };
const Card: React.FC<{k: string; p: V; w: number; o?: any; ry?: number; rz?: number; sx?: number}> = ({k, p, w, o, ry = 0, rz = 0, sx = 1}) =>
  <mesh geometry={PLANE} material={card(k, o)} position={p} rotation={[0, ry, rz]} scale={[w * sx, w / (WIDE[k] ?? 1), 1]} layers={NOINK} />;
const C_ = (k: string, x: number, y: number, z: number, w: number, o: any = {}, key?: React.Key, rz = 0) => <Card key={key ?? k + x + y + z} k={k} p={[x, y, z]} w={w} o={o} rz={rz} />;

// ---------- cenários ----------
type Room = {wall?: string; floor: string; base?: string; f: () => React.ReactNode};
/** telhado de ardósia: casa baixa com duas águas e chaminé */
const casa = (x: number, z: number, w: number, h: number, i: number, k: React.Key, wall?: string) => <group key={k}>
  {B(x, h / 2, z, w, h, 1.1, wall ?? ['#9a9288', '#a8988a', '#8a8a8e', '#b0a494'][i % 4], 'w')}
  {[-1, 1].map((d) => B(x, h + 0.2, z + d * 0.3, w + 0.2, 0.07, 0.78, i % 2 ? '#3a4252' : '#465064', 'r' + d, [d * 0.6, 0, 0]))}
  {B(x + w * 0.28, h + 0.52, z - 0.15, 0.16, 0.4, 0.16, '#7a4a3a', 'c')}{B(x + w * 0.28, h + 0.74, z - 0.15, 0.22, 0.06, 0.22, '#4a3a3a', 'c2')}
  {range(Math.max(1, Math.floor(w / 0.6))).map((j) => G(x - w / 2 + 0.35 + j * 0.6, h * 0.55, z + 0.57, 0.22, 0.28, 0.01, rnd(i * 3 + j) > 0.6 ? '#d8c890' : '#4a5a6a', 1, 'j' + j))}</group>;
const hills = (z: number, c: string) => range(6).map((i) => <mesh key={'h' + i} geometry={BALL} material={m(c)} position={[-18 + i * 7.2, 0, z - rnd(i) * 3]} scale={[10, 3.5 + rnd(i + 3) * 2.5, 3]} />);
const bellTower = (x: number, z: number, k: React.Key = 'tw', sino = true) => <group key={k}>{B(x, 1.35, z, 1.0, 2.7, 0.6, '#a89880', 'b')}{B(x, 2.95, z, 0.9, 0.55, 0.5, '#4a4048', 'v')}{[-0.42, 0.42].map((d) => B(x + d, 2.95, z + 0.28, 0.12, 0.6, 0.08, '#a89880', 'p' + d))}{sino && C_('sino', x, 2.95, z + 0.33, 0.46, {fosco: true}, 's')}{Mesh(CONE, [x, 3.6, z], [1.25, 0.75, 0.8], '#465064', 'r')}{C_('relogio', x, 2.3, z + 0.32, 0.5, {}, 'rl')}</group>;
/** fileiras de petrificados (cartões) */
const statues = (rows: number, z0: number, dz: number, n: number, dx: number, skip = 0, live = false) => range(rows).map((r) => range(n).map((i) => { const x = (i - (n - 1) / 2) * dx + (r % 2) * dx / 2 + (rnd(r * 31 + i) - 0.5) * 0.18, z = z0 - r * dz - rnd(i * 7 + r) * 0.2; if (Math.abs(x) < skip && r < 2) return null;
  const o = live ? {v: (i + r) % 4, col: ['#b85a4a', '#4a7a9a', '#c89a40', '#5a8a5a', '#8a5a8a'][(i * 3 + r) % 5], dk: ['#3a2418', '#5a3a20', '#2a1a14', '#8a5a30'][(i + r * 2) % 4], cara: '#fdf0e6', olho: true} : {v: (i + r * 3) % 6, casca: (i + r) % 2 === 0};
  return <Card key={'e' + r + '_' + i} k="estatua" p={[x, 0.55, z]} w={0.56} o={o} />; }));
const fanFloor = (z: number) => range(9).map((i) => <mesh key={'fan' + i} geometry={TOR} material={m(i % 2 ? '#7e7a74' : '#8a857e')} position={[0, 0.004, z]} rotation={[Math.PI / 2, 0, 0]} scale={[2 + i * 1.3, 2 + i * 1.3, 0.12]} />);
const fountain = (x: number, z: number) => <group key="chafariz">{C(x, 0.13, z, 0.85, 0.26, '#a8a298')}{C(x, 0.27, z, 0.72, 0.02, '#6a655e', 'd')}{C(x, 0.45, z, 0.1, 0.4, '#a8a298', 'h')}{C(x, 0.66, z, 0.3, 0.07, '#b4aea4', 'p')}</group>;
const bandstand = (x: number, z: number) => <group key="coreto">{C(x, 0.2, z, 0.9, 0.4, '#8a8478')}{range(6).map((i) => B(x + Math.cos(i * 1.047) * 0.75, 1.15, z + Math.sin(i * 1.047) * 0.75, 0.06, 1.5, 0.06, '#2e2a34', 'c' + i))}{Mesh(CONE, [x, 2.2, z], [2.1, 0.7, 2.1], '#3a4a52', 'r')}{C(x, 1.9, z, 0.95, 0.06, '#2e2a34', 'b')}</group>;
const townHall = (x: number, z: number) => <group key="pref" scale={0.76} position={[x * 0.24, 0, z * 0.24]}>{B(x, 1.3, z, 3.6, 2.6, 0.6, '#a8a090')}{B(x, 2.68, z, 3.8, 0.18, 0.75, '#4a4450', 't')}{B(x, 3.3, z, 1.0, 1.1, 0.5, '#a8a090', 'tw')}{C_('relogio', x, 3.35, z + 0.28, 0.72, {h: 5, m: 40}, 'rl')}{Mesh(CONE, [x, 4.15, z], [1.4, 0.65, 0.8], '#465064', 'r')}{range(4).map((i) => G(x - 1.35 + i * 0.9, 1.45, z + 0.32, 0.35, 0.7, 0.01, '#4a5a6a', 1, 'j' + i))}</group>;
const leftovers = () => range(12).map((i) => { const x = -4.5 + i * 0.82 + rnd(i) * 0.2, z = -2.15 - rnd(i + 4) * 0.2; return i % 2 ? <Card key={'fl' + i} k="flores" p={[x, 0.1, z]} w={0.24} o={{murchas: true, v: i}} /> : B(x, 0.62, z, 0.3, 0.09, 0.16, ['#8a5a5a', '#5a6a7a', '#7a6a4a'][i % 3], 'cc' + i); });
const square = (mode: 'stone' | 'bell' | 'free' | 'alive') => () => { const live = mode === 'free' || mode === 'alive';
  return <>{B(0, -0.02, -6, 30, 0.02, 20, '#989288', 'piso')}{fanFloor(-2.5)}{townHall(3.3, -10.5)}{bandstand(-4.3, -5.2)}
    {mode !== 'bell' && !live && fountain(mode === 'stone' ? -1.7 : 0, -2.9)}
    {statues(8, -3.9, 0.85, 22, 0.72, 0, live)}
    {statues(1, -2.5, 1, 10, 0.95, mode === 'bell' ? 1.6 : 2.4, live)}
    {!live && leftovers()}
    {mode === 'bell' && <group key="cav">{fountain(0, -1.45)}{[-1.0, 1.0].map((x) => <group key={x}>{B(x, 0.95, -1.45, 0.09, 1.95, 0.09, '#6a4228', 'p')}{B(x + Math.sign(x) * 0.18, 0.55, -1.45, 0.07, 1.2, 0.07, '#6a4228', 'e', [0, 0, Math.sign(x) * 0.32])}</group>)}{B(0, 1.95, -1.45, 2.3, 0.11, 0.12, '#8a5a36', 'viga')}{B(0, 1.82, -1.45, 0.03, 0.2, 0.03, '#d8c08a', 'corda')}</group>}
    {mode === 'alive' && <group key="fl">{range(16).map((i) => <group key={i}>{B(-6 + i * 0.8, 0.13, -2.1 - (i % 2) * 0.4, 0.3, 0.26, 0.3, '#a8583a')}<Card k="flores" p={[-6 + i * 0.8, 0.36, -1.9 - (i % 2) * 0.4]} w={0.36} o={{v: i}} /></group>)}</group>}</>; };
const mirante = (alive: boolean) => () => <>{hills(-24, alive ? '#8a8a5a' : '#5a6a72')}{B(0, -0.02, -5, 36, 0.02, 26, alive ? '#b0a494' : '#85827e', 'piso')}{fanFloor(-2)}
  {statues(alive ? 0 : 5, -2.6, 0.95, 13, 0.62, 1.0)}{!alive && statues(2, -0.3, 1.1, 9, 0.8, 1.6)}
  {range(9).map((i) => casa(-12 + i * 3, -9.5 - (i % 2) * 0.8, 2.2, 1.2 + rnd(i) * 0.9, i, 'f' + i, alive ? ['#e8c878', '#c8805a', '#8aa8b8', '#a87890'][i % 4] : undefined))}
  {[-7.2, 7.2].map((x, j) => range(3).map((i) => casa(x + (j ? 0.3 : -0.3) * i, -6.5 + i * 2.6, 2.4, 1.1 + rnd(i + j) * 0.6, i + j, 's' + j + i, alive ? ['#c8805a', '#e8c878', '#8aa8b8'][i] : undefined)))}
  {bellTower(2.4, -8.0)}
  {alive && <group key="vida">{range(14).map((i) => <Card key={i} k="estatua" p={[-4 + i * 0.62, 0.52, -4.6 - (i % 3) * 0.7]} w={0.52} o={{v: i % 4, col: ['#b85a4a', '#4a7a9a', '#c89a40', '#5a8a5a'][i % 4], dk: '#3a2418', cara: '#fdf0e6', olho: true}} />)}
    {/* casa de Benta */}{range(3).map((i) => casa(-4.3 - i * 1.5, -0.95, 1.5, 1.75 + (i % 2) * 0.3, i + 1, 'viz' + i, ['#e8c878', '#8aa8b8', '#a87890'][i]))}<group key="sac">{B(-2.75, 2.12, -0.62, 1.6, 0.1, 0.56, '#e8dcc0', 'cim')}{B(-2.75, 1.05, -0.62, 1.55, 2.1, 0.5, '#c87a5a', 'pa')}{B(-2.75, 1.05, -0.36, 0.86, 1.02, 0.03, '#e8dcc0', 'mo')}{B(-2.75, 1.05, -0.34, 0.74, 0.9, 0.02, '#4a3428', 'vao')}{B(-2.75, 0.52, -0.02, 1.02, 0.16, 0.14, '#e8dcc0', 'peit')}{B(-2.75, 0.22, -0.02, 0.94, 0.44, 0.1, '#a8583a', 'sac2')}{[-1, 1].map((d) => B(-2.75 + d * 0.38, 2.34, -0.62, 0.95, 0.08, 0.75, '#465064', 'r' + d, [0, 0, -d * 0.42]))}</group></group>}</>;
const kitchen = (day: boolean) => () => <>
  {win(0.35, -2.14, day ? '#bfe6ff' : '#dce8f4', 1.5, 0.95, 0.85, 'jan')}{B(0.35, 1.5, -2.08, 1.0, 0.07, 0.03, '#6a4228', 'guil')}
  {day && <group key="pz">{[[0.05, '#c8805a'], [0.3, '#e8c878'], [0.6, '#8aa8b8']].map(([x, c]: any, i) => B(x, 1.2 + i * 0.04, -2.1, 0.22, 0.2, 0.01, c, 'h' + i))}{[0.15, 0.45, 0.62].map((x, i) => <Card key={i} k="estatua" p={[x, 1.19, -2.085]} w={0.11} o={{v: i, col: ['#b85a4a', '#4a7a9a', '#c89a40'][i], dk: '#3a2418', cara: '#fdf0e6', olho: true}} />)}</group>}
  {/* fogão a lenha */}<group key="fogao">{B(-1.85, 0.42, -1.75, 0.95, 0.66, 0.55, '#2e2c34')}{B(-1.85, 0.78, -1.75, 1.05, 0.07, 0.62, '#4a4852', 't')}{[-0.42, 0.42].map((d) => B(-1.85 + d, 0.05, -1.55, 0.09, 0.1, 0.09, '#2e2c34', 'p' + d))}{B(-1.98, 0.4, -1.46, 0.34, 0.26, 0.02, '#1a1418', 'boca')}{G(-1.98, 0.38, -1.44, 0.26, 0.16, 0.01, '#ff8a30', 1, 'brasa')}{C(-2.2, 1.6, -1.9, 0.08, 1.6, '#3a3842', 'cano')}{Fire(-1.8, 0.6, -1.1, 4, '#ff9040', 'fl')}</group>
  {!day && C_('bule', -1.62, 0.95, -1.6, 0.34, {}, 'bule0')}
  {/* prateleira com xícaras e moldes de sino */}<group key="prat">{B(-0.9, 1.35, -2.1, 1.0, 0.05, 0.18, '#8a5a36')}{B(-0.9, 1.8, -2.1, 1.0, 0.05, 0.18, '#8a5a36', 'b')}{[-1.3, -1.08].map((x) => C_('xicara', x, 1.47, -2.02, 0.17, {}, x))}{[-0.78, -0.58].map((x) => Mesh(CONE, [x, 1.46, -2.06], [0.17, 0.17, 0.12], '#b8743a', x))}{[-1.25, -0.98, -0.7].map((x) => C_('sino', x, 1.93, -2.03, 0.2, {fosco: true}, 's' + x))}</group>
  {/* pia */}<group key="pia">{B(-0.95, 0.36, -1.95, 0.7, 0.72, 0.4, '#8a6a48')}{B(-0.95, 0.74, -1.95, 0.76, 0.05, 0.46, '#c8ccd4', 't')}{C(-0.95, 0.86, -2.08, 0.02, 0.2, '#8a92a0', 'tor')}</group>
  {/* porta baixa para a oficina */}<group key="porta">{B(2.05, 0.83, -2.17, 0.86, 1.66, 0.04, '#4a2c1a')}{B(2.05, 0.8, -2.14, 0.72, 1.56, 0.03, '#8a5a36', 'f')}{range(3).map((i) => B(1.83 + i * 0.22, 0.8, -2.12, 0.012, 1.56, 0.005, '#4a2c1a', 'r' + i))}{O(1.8, 0.8, -2.08, 0.035, '#d8a830', 'm')}</group>
  {table(0, -0.25, 1.6, '#a8703c', 'mesa')}{chair(-0.95, -0.55, 'vazia')}
  {B(0, 0.006, 0.5, 2.2, 0.006, 0.9, '#a86a4a', 'tap')}</>;
const street = (sun: boolean) => () => <>
  {range(7).map((i) => { const x = -7.2 + i * 2.4, col = sun ? ['#f2c060', '#e8805a', '#f4d878', '#8ac0c8', '#e89a70'][i % 5] : ['#b8ab98', '#a89e90', '#c0b4a0', '#9a9a96'][i % 4];
    return <group key={'sb' + i}>{B(x, 1.35, -2.65, 2.34, 2.7, 0.25, col)}{B(x, 2.74, -2.6, 2.45, 0.14, 0.42, '#5a4a48', 't')}
      {win(x - 0.55, -2.5, sun ? '#8ac8f0' : '#5a6a78', 1.45, 0.5, 0.6, 'a', '#e0d8c8')}{win(x + 0.55, -2.5, sun ? '#8ac8f0' : '#5a6a78', 1.45, 0.5, 0.6, 'b', '#e0d8c8')}
      {B(x, 0.55, -2.5, 0.6, 1.1, 0.04, '#6a4a38', 'p')}{!sun && B(x + rnd(i) - 0.5, 1.9 + rnd(i + 2) * 0.4, -2.51, 0.5, 0.3, 0.01, '#8a8078', 'mancha')}</group>; })}
  {bellTower(3.6, -5.5)}
  {/* caixas de correio entupidas */}{[-2.1, 0.2, 2.35].map((x, i) => <group key={'cx' + i}>{B(x, 0.3, -1.35, 0.05, 0.6, 0.05, '#4a4a55')}{B(x, 0.68, -1.35, 0.3, 0.2, 0.2, ['#a8483a', '#3a6a8a', '#8a7a3a'][i], 'c')}{C(x, 0.78, -1.35, 0.1, 0.3, ['#a8483a', '#3a6a8a', '#8a7a3a'][i], 'cu', [0, 0, Math.PI / 2])}{B(x - 0.02, 0.71, -1.244, 0.18, 0.022, 0.01, '#241726', 'fe')}{B(x + 0.17, 0.82, -1.35, 0.022, 0.2, 0.022, '#4a4a55', 'h')}{B(x + 0.21, 0.9, -1.35, 0.09, 0.06, 0.02, '#d8342a', 'bd')}{!sun && [[-0.06, 0.86, 0.5], [0.08, 0.84, -0.4], [0, 0.89, 0.1], [0.15, 0.68, -0.9]].map(([dx, y, r], j) => C_('carta', x + dx, y, -1.22 + j * 0.01, 0.2, {velha: true, v: j}, 'l' + j, r))}{!sun && [0, 1, 2].map((j) => flat(x - 0.2 + j * 0.18, -1.05 + (j % 2) * 0.12, 0.18, 0.12, '#e0d4b0', 'ch' + j, 0.008 + j * 0.001, j))}</group>)}
  {/* banco */}{B(1.6, 0.42, -1.05, 1.1, 0.09, 0.4, '#8a6a4a', 'bn')}{B(1.6, 0.72, -1.26, 1.1, 0.3, 0.05, '#8a6a4a', 'bn2')}{[1.15, 2.05].map((x) => B(x, 0.19, -1.05, 0.12, 0.38, 0.34, '#5a5a60', 'bp' + x))}
  {range(150).map((i) => <mesh key={'pd' + i} geometry={BALL} material={m(sun ? ['#c8b8a0', '#d8c8ac', '#b8a890'][i % 3] : ['#8a867e', '#9a958c', '#7a766e'][i % 3])} position={[-6 + (i % 25) * 0.48 + rnd(i) * 0.15, 0, -2.2 + Math.floor(i / 25) * 0.55 + rnd(i + 3) * 0.1]} scale={[0.44, 0.02 + rnd(i) * 0.012, 0.42]} receiveShadow />)}</>;
const coalShed = () => <>{B(0, -0.02, -1, 20, 0.02, 12, '#4a3a2c', 'terra')}
  {/* beco ao fundo */}{B(0, 1.6, -5.2, 16, 3.2, 0.2, '#3a4258', 'muro')}{range(9).map((i) => G(-6 + i * 1.5, 1.7 + (i % 2) * 0.4, -5.08, 0.3, 0.35, 0.01, i % 4 === 0 ? '#c8a860' : '#232c44', 1, 'bj' + i))}
  {/* parede da oficina com porta de tábuas entreaberta */}<group key="of">{B(-2.35, 1.3, -2.45, 2.3, 2.6, 0.18, '#7a5a48')}{B(-1.55, 0.88, -2.34, 0.82, 1.76, 0.02, '#2a1a12', 'vao')}{G(-1.55, 0.85, -2.33, 0.6, 1.6, 0.01, '#ffb050', 0.55, 'luz')}{B(-2.02, 0.88, -2.14, 0.1, 1.74, 0.4, '#6a4228', 'folha')}{range(4).map((i) => B(-3.3 + i * 0.3, 1.3, -2.35, 0.012, 2.6, 0.01, '#4a3428', 't' + i))}{[-1.99, -1.11].map((x) => B(x, 0.9, -2.3, 0.08, 1.82, 0.06, '#4a2c1a', 'ba' + x))}{B(-1.55, 1.8, -2.3, 0.96, 0.09, 0.06, '#4a2c1a', 'vg')}{B(-1.55, 0.02, -2.2, 0.98, 0.05, 0.3, '#8a7a6a', 'so')}{[0.3, 0.9, 1.5].map((y) => B(-1.964, y, -2.12, 0.012, 0.07, 0.38, '#2e2c34', 'do' + y))}{O(-1.95, 0.85, -1.95, 0.045, '#d8a830', 'mac')}</group>
  {/* beiral e calha */}{B(-0.4, 2.3, -1.9, 6.4, 0.1, 1.2, '#4a3428', 'beiral', [0.18, 0, 0])}{B(-0.4, 2.14, -1.32, 6.4, 0.09, 0.12, '#8a92a0', 'calha')}{C(2.75, 1.05, -1.4, 0.045, 2.1, '#8a92a0', 'cano')}
  {/* monte de carvão e pá */}{range(46).map((i) => <mesh key={'cv' + i} geometry={BALL} material={m(i % 3 ? '#1c1a22' : '#2c2a36')} position={[1.15 + rnd(i) * 1.5, 0.07 + Math.max(0, 0.55 - Math.abs(1.15 + rnd(i) * 1.5 - 1.9)) * rnd(i + 7), -1.6 + rnd(i + 3) * 0.55]} scale={[0.24, 0.17, 0.22]} castShadow />)}
  {B(1.2, 0.65, -1.55, 0.05, 1.2, 0.05, '#a8703c', 'pa', [0, 0, -0.2])}{B(1.07, 0.1, -1.53, 0.26, 0.24, 0.03, '#6a6a74', 'pa2', [0, 0, -0.2])}
  <mesh geometry={CYL} material={glow('#6a86b0', 0.55)} position={[-0.6, 0.004, 0.45]} scale={[1.1, 0.002, 0.5]} />
  {Fire(-1.4, 1.2, -1.6, 4, '#ffb050', 'fl')}</>;
const forge = (mode: 'lit' | 'cold' | 'empty') => () => { const lit = mode !== 'cold'; return <>
  {/* forno de tijolos com boca em arco */}<group key="forno">{B(-2.25, 0.75, -2.1, 1.3, 1.5, 0.75, mode === 'empty' ? '#b86a48' : '#9a5038')}{range(7).map((i) => B(-2.25, 0.2 + i * 0.22, -1.72, 1.3, 0.012, 0.005, '#5a2a20', 'h' + i))}{range(24).map((i) => B(-2.82 + (i % 4) * 0.34 + (Math.floor(i / 4) % 2) * 0.16, 0.31 + Math.floor(i / 4) * 0.22, -1.72, 0.012, 0.22, 0.005, '#5a2a20', 'v' + i))}{B(-2.25, 2.1, -2.2, 0.55, 1.2, 0.4, '#8a4830', 'ch')}
    <mesh geometry={CYL} material={m('#1a1014')} position={[-2.25, 0.62, -1.71]} rotation={[Math.PI / 2, 0, 0]} scale={[0.6, 0.02, 0.6]} />{B(-2.25, 0.4, -1.71, 0.6, 0.44, 0.02, '#1a1014', 'b')}
    {lit && <Card k="chama" p={[-2.25, mode === 'empty' ? 0.38 : 0.5, -1.68]} w={mode === 'empty' ? 0.34 : 0.55} />}{lit && Fire(-2.0, 0.8, -1.2, mode === 'empty' ? 4 : 9, '#ff7a20', 'fl')}</group>
  {/* fole */}<group key="fole">{B(-1.45, 0.42, -1.75, 0.46, 0.12, 0.34, '#8a5a36', 'a', [0, 0, 0.16])}{B(-1.45, 0.3, -1.75, 0.4, 0.14, 0.3, '#5a3420', 'b')}{B(-1.45, 0.2, -1.75, 0.46, 0.08, 0.34, '#8a5a36', 'c')}{B(-1.75, 0.27, -1.75, 0.26, 0.05, 0.05, '#4a4a52', 'bico')}{B(-1.2, 0.55, -1.75, 0.3, 0.04, 0.04, '#4a2c1a', 'cabo', [0, 0, 0.3])}</group>
  {/* fosso de moldagem */}
  {/* bancada com limas e cinzéis */}<group key="ban">{B(1.75, 0.74, -2.05, 1.5, 0.09, 0.6, '#8a5a36')}{[1.1, 2.4].map((x) => B(x, 0.36, -2.05, 0.09, 0.72, 0.5, '#5a3820', 'p' + x))}{range(5).map((i) => B(1.25 + i * 0.22, 0.8, -1.9, 0.05, 0.02, 0.26, '#8a92a0', 'lm' + i, [0, i * 0.2 - 0.4, 0]))}{range(5).map((i) => B(1.3 + i * 0.2, 1.3, -2.5, 0.04, 0.26, 0.03, '#8a92a0', 'cz' + i))}{B(1.7, 1.45, -2.52, 1.2, 0.05, 0.05, '#4a2c1a', 'sup')}</group>
  {/* vigas e telha-vã */}{[-2.2, -1.2].map((z) => B(0, 2.3, z, 12, 0.13, 0.13, '#5a3820', 'vg' + z))}{range(20).map((i) => B(-4.75 + i * 0.5, 2.62, -2.5, 0.46, 0.22, 0.14, i % 2 ? '#a8583a' : '#8a4830', 'tel' + i))}
  {/* sinos pendurados */}{mode !== 'empty' && [-1.35, -0.62, 0.11, 0.84, 1.57].map((x, i) => <group key={'sn' + i}>{B(x, 2.14, -1.75, 0.02, 0.24, 0.02, '#3a3a44')}{C_('sino', x, mode === 'cold' ? 1.83 : 1.88, -1.75, mode === 'cold' ? 0.52 : 0.42, {fosco: mode !== 'cold', v: i}, 's')}</group>)}
  {mode === 'cold' && range(30).map((i) => flat(-3 + rnd(i) * 6, -1.8 + rnd(i + 5) * 2.4, 0.09, 0.05, '#a89a8a', 'po' + i, 0.006, rnd(i + 2) * 3))}
  {mode === 'empty' && win(-0.4, -2.54, '#cdeaff', 1.35, 1.1, 0.75, 'jm')}</>; };
const attic = () => <>{/* claraboia */}<group key="cla">{B(0, 1.95, -2.15, 1.0, 0.62, 0.04, '#8a6a48')}{G(0, 1.95, -2.11, 0.86, 0.5, 0.01, '#3a5aa8')}{B(0, 1.95, -2.08, 0.04, 0.5, 0.02, '#8a6a48', 'd')}{range(8).map((i) => G(-0.38 + rnd(i) * 0.76, 1.75 + rnd(i + 3) * 0.4, -2.09, 0.015, 0.015, 0.005, '#ffffff', 1, 'es' + i))}</group>
  {[-1, 1].map((d) => B(d * 2.5, 2.0, -2.1, 2.6, 0.16, 0.2, '#5a3820', 'cai' + d, [0, 0, -d * 0.5]))}
  {/* cama */}<group key="cama">{B(-0.25, 0.24, -1.15, 1.7, 0.3, 0.6, '#8a5a36')}{B(-0.25, 0.43, -1.15, 1.64, 0.1, 0.56, '#3a5a8a', 'col')}{B(-0.95, 0.54, -1.15, 0.34, 0.14, 0.42, '#f4f0e8', 'trv')}{B(-1.14, 0.5, -1.15, 0.08, 0.66, 0.62, '#6a4228', 'cab')}</group>
  {B(1.55, 0.25, -1.2, 0.34, 0.5, 0.34, '#6a4228', 'cri')}{C_('lampiao', 1.55, 0.68, -1.1, 0.3, {}, 'lp')}{Fire(1.4, 0.9, -0.8, 4, '#ffb050', 'fl')}
  {B(1.3, 1.2, -2.12, 0.8, 0.05, 0.16, '#8a5a36', 'pr')}{C_('sino', 1.1, 1.36, -2.05, 0.24, {}, 'sn')}{O(1.45, 1.33, -2.05, 0.1, '#c8603a', 'bola')}</>;
const river = () => <>{G(0, -0.001, -3, 60, 0.002, 24, '#1a5a7a', 1, 'agua')}{range(70).map((i) => G(-7 + rnd(i) * 14, 0.006, -7 + rnd(i + 5) * 9, 0.25 + rnd(i) * 0.5, 0.002, 0.02, '#a8d8e8', 0.55, 'on' + i))}
  {range(9).map((i) => <Card key={'nv' + i} k="nevoa" p={[-10 + i * 2.5, 0.5 + rnd(i) * 0.6, -7 - rnd(i + 3) * 2]} w={2.6} />)}{Fire(0.8, 0.8, 0.5, 4, '#ffc040', 'fl')}</>;
const roomB = () => <>
  {/* porta para a oficina */}<group key="porta">{B(-1.6, 1.0, -2.17, 0.95, 2.0, 0.04, '#e0d0b0')}{B(-1.6, 0.98, -2.14, 0.8, 1.9, 0.02, '#2a1a14', 'vao')}{G(-1.6, 0.6, -2.12, 0.5, 0.45, 0.01, '#c8602a', 0.35, 'forno')}{C_('sino', -1.6, 1.5, -2.1, 0.3, {fosco: true}, 's')}</group>
  {win(0.0, -2.14, '#2a3a6a', 1.55, 0.7, 0.75, 'jan')}
  {B(1.75, 0.55, -2.0, 0.85, 1.1, 0.35, '#6a4228', 'com')}{[0.3, 0.6, 0.9].map((y) => B(1.75, y, -1.815, 0.7, 0.02, 0.01, '#3a2416', 'g' + y))}{C_('sino', 1.6, 1.22, -1.9, 0.22, {}, 'sc')}{C_('xicara', 1.95, 1.19, -1.9, 0.16, {}, 'xc')}
  {B(0, 0.006, -0.3, 2.8, 0.006, 1.4, '#7a3a3a', 'tap')}{Fire(0.1, 1.2, -0.3, 3, '#ffb050', 'fl')}</>;
const armchair = (x: number, z: number, k: React.Key = 'pol') => <group key={k}>{B(x, 0.3, z - 0.03, 0.78, 0.36, 0.5, '#6a3a4a', 's')}{B(x, 0.82, z - 0.3, 0.72, 0.85, 0.16, '#7a4454', 'e')}{[-0.42, 0.42].map((d) => B(x + d, 0.5, z - 0.02, 0.13, 0.42, 0.56, '#5a2e3e', 'b' + d))}</group>;
const roomN = () => <>
  {win(-1.5, -2.14, '#8aa8d8', 1.45, 0.9, 0.85, 'jn')}{/* praça vista pela janela */}{B(-1.5, 1.14, -2.09, 0.9, 0.22, 0.01, '#8a857e', 'pz')}{[-1.8, -1.62, -1.44, -1.26].map((x, i) => <Card key={i} k="estatua" p={[x, 1.2, -2.07]} w={0.12} o={{v: i}} />)}
  {[-1.98, -1.02].map((x) => B(x, 1.45, -2.05, 0.16, 1.0, 0.04, '#a85a4a', 'ct' + x))}
  {B(1.95, 1.0, -2.17, 0.85, 2.0, 0.04, '#e0d0b0', 'p1')}{B(1.95, 0.98, -2.14, 0.72, 1.9, 0.03, '#7a5030', 'p2')}{O(1.7, 0.95, -2.1, 0.035, '#d8a830', 'mac')}
  {B(0.1, 1.5, -2.14, 0.6, 0.45, 0.03, '#6a4228', 'qd')}{G(0.1, 1.5, -2.11, 0.5, 0.35, 0.01, '#c8b890', 1, 'qd2')}
  {B(0, 0.006, -0.2, 2.6, 0.006, 1.0, '#5a6a8a', 'tap')}</>;
const bed = (x: number, z: number, k: React.Key = 'cama') => <group key={k}>{B(x, 0.24, z, 2.1, 0.3, 0.8, '#8a5a36', 'e')}{B(x, 0.43, z, 2.04, 0.12, 0.76, '#b8503a', 'col')}{range(5).map((i) => B(x - 0.8 + i * 0.4, 0.492, z, 0.03, 0.004, 0.76, '#e8a070', 'l' + i))}{B(x - 0.82, 0.58, z - 0.2, 0.46, 0.2, 0.3, '#f4f0e8', 'trv')}{B(x - 1.1, 0.55, z, 0.1, 0.8, 0.84, '#6a4228', 'cab')}{B(x + 1.1, 0.35, z, 0.08, 0.5, 0.84, '#6a4228', 'pes')}</group>;
const council = (archive: boolean) => () => <>
  {range(9).map((i) => B(-6 + i * 1.5, 1.3, -2.74, 0.1, 2.6, 0.06, '#3a1a14', 'lambri' + i))}{B(0, 0.95, -2.74, 14, 0.09, 0.08, '#3a1a14', 'fx')}{B(0, 0.45, -2.76, 14, 0.9, 0.04, '#5a2a1e', 'mog')}
  {!archive && <group key="sal">{[-2.25, -0.75, 0.75].map((x, i) => <group key={x}>{B(x, 1.85, -2.7, 0.62, 0.74, 0.05, '#c8a040')}<Card k="retrato" p={[x, 1.85, -2.66]} w={0.54} o={{v: i, col: ['#3a2a4a', '#4a2030', '#2a3a4a'][i]}} /></group>)}
    {/* pêndulo */}<group key="pend">{B(2.35, 1.0, -2.55, 0.5, 2.0, 0.28, '#4a2416')}{C_('relogio', 2.35, 1.65, -2.39, 0.38, {h: 10, m: 10}, 'r')}{B(2.35, 0.8, -2.4, 0.3, 0.75, 0.02, '#2a140c', 'v')}{B(2.35, 0.9, -2.38, 0.02, 0.45, 0.01, '#d8b040', 'h')}{O(2.35, 0.65, -2.36, 0.07, '#d8b040', 'o')}</group>
    {/* lustre */}<group key="lus">{B(0, 2.75, -1.2, 0.02, 0.7, 0.02, '#8a7030')}{C(0, 2.4, -1.2, 0.4, 0.04, '#c8a040', 'a')}{range(6).map((i) => G(-0.36 + i * 0.145, 2.48, -1.2, 0.05, 0.1, 0.05, '#ffe8a0', 1, 'v' + i, BALL))}</group>
    {B(0, 0.59, -1.3, 4.4, 0.07, 0.6, '#5a2214', 'mesa')}{B(0, 0.28, -1.05, 4.2, 0.56, 0.05, '#4a1a10', 'frente')}{[-1.6, -0.85, 0.95, 1.7].map((x) => flat(x, -1.25, 0.26, 0.18, '#f4ead6', 'pp' + x, 0.632))}
    {B(0, 0.006, 0.1, 4.6, 0.006, 1.6, '#6a1a2a', 'tap')}{Fire(0, 2.0, -0.6, 4, '#ffd880', 'fl')}</group>}
  {archive && <group key="arq">{/* estante com moldes numerados */}{B(-1.9, 1.1, -2.6, 1.9, 2.2, 0.22, '#4a2416')}{[0.45, 1.05, 1.65].map((y, r) => <group key={y}>{B(-1.9, y, -2.45, 1.84, 0.05, 0.12, '#8a5a36')}{range(5).map((i) => <group key={i}>{C_('sino', -2.62 + i * 0.36, y + 0.21, -2.4, 0.26, {fosco: true, v: i}, 's')}{Sign([-2.62 + i * 0.36, y - 0.07, -2.38], [0.2, 0.09], String(r * 5 + i + 1), '#f4ead6', '#2a1f1a', 18, 'n')}</group>)}</group>)}
    {/* cofre aberto */}<group key="cofre">{B(1.5, 0.75, -2.5, 1.0, 1.5, 0.35, '#4a5660')}{B(1.5, 0.78, -2.31, 0.78, 1.25, 0.02, '#141820', 'in')}{[0.55, 1.0].map((y) => B(1.5, y, -2.29, 0.76, 0.04, 0.02, '#4a5660', 'pr' + y))}{[[1.3, 0.66], [1.62, 0.66], [1.45, 1.11]].map(([x, y], i) => B(x, y, -2.27, 0.24, 0.16, 0.02, '#d8c890', 'pap' + i))}{B(2.18, 0.78, -2.15, 0.12, 1.3, 0.42, '#5a6872', 'leaf')}{C(2.1, 0.8, -1.92, 0.09, 0.04, '#c8ccd4', 'dial', [0, 0, Math.PI / 2])}</group></group>}</>;
const mine = () => <>{range(60).map((i) => <mesh key={'r' + i} geometry={BALL} material={m(['#5a6478', '#6a7488', '#4a5468'][i % 3])} position={[-5.5 + (i % 15) * 0.8 + rnd(i) * 0.3, Math.floor(i / 15) * 0.75 + rnd(i + 2) * 0.2, -2.6]} scale={[1.0, 0.9, 0.35]} />)}
  {range(9).map((i) => <Card key={'v' + i} k="veio" p={[-4.2 + i * 1.05, 0.55 + ((i * 3) % 5) * 0.34, -2.3]} w={0.85 + rnd(i) * 0.4} o={{v: i % 3}} rz={(rnd(i + 4) - 0.5) * 0.5} />)}
  {range(10).map((i) => Mesh(CONE, [-4.5 + i * 1.0, 2.55 - rnd(i) * 0.15, -2.1], [0.12, 0.45 + rnd(i) * 0.3, 0.12], '#d8ecff', 'est' + i, [Math.PI, 0, 0]))}{Fire(0, 1.6, -0.4, 4, '#9ac8ff', 'fl')}</>;
const escolha = () => <>{B(-4, 2, -2.6, 8, 4, 0.1, '#3a5a8a', 'me')}{B(4, 2, -2.6, 8, 4, 0.1, '#a8502a', 'md')}{B(-4, -0.01, -0.5, 8, 0.02, 8, '#7a90b8', 'ce')}{B(4, -0.01, -0.5, 8, 0.02, 8, '#b87038', 'cd')}
  {range(4).map((i) => <Card key={'v' + i} k="veio" p={[-3.3 + i * 0.95, 0.35 + ((i * 3) % 4) * 0.45, -2.5]} w={0.62} o={{v: i % 3}} rz={(rnd(i + 4) - 0.5) * 0.4} />)}
  {/* porta da mina aberta e leito vazio */}{B(-2.1, 0.95, -2.45, 1.0, 1.9, 0.1, '#5a6a80', 'aro')}{B(-2.1, 0.9, -2.38, 0.82, 1.76, 0.02, '#101828', 'vao')}{B(-2.66, 0.9, -2.15, 0.1, 1.76, 0.55, '#6a7a90', 'folha')}{B(-1.3, 0.22, -1.2, 1.1, 0.44, 0.55, '#a8c0d8', 'leito')}{B(-1.3, 0.47, -1.2, 1.14, 0.06, 0.58, '#e8f4ff', 'gelo')}
  {/* forno aceso com o sino */}{B(2.2, 0.75, -2.3, 1.2, 1.5, 0.5, '#9a5038', 'forno')}{B(2.2, 0.45, -2.03, 0.62, 0.6, 0.02, '#1a1014', 'boca')}<Card k="chama" p={[2.2, 0.48, -2.0]} w={0.55} />{C_('sino', 1.2, 1.35, -1.5, 0.66, {fosco: true, fissura: true}, 'sino')}{B(1.2, 1.78, -1.5, 0.02, 0.3, 0.02, '#3a2416', 'corda')}{B(1.2, 1.94, -1.5, 0.9, 0.08, 0.08, '#4a2c1a', 'viga')}
  {B(0, 1.5, -1.9, 0.05, 3.2, 0.03, '#ffffff', 'div')}{Fire(1.8, 1.0, -1.0, 6, '#ff8a30', 'fq')}{Fire(-1.8, 1.0, -1.0, 6, '#60a0ff', 'ff')}</>;
const ROOMS: Record<string, Room> = {
  mirante: {floor: '#6a6a68', f: mirante(false)}, mirante67: {floor: '#8a8470', f: mirante(true)},
  cozinha: {wall: '#c8a888', floor: '#8a5a34', base: '#5a3a28', f: kitchen(false)}, cozinhaDia: {wall: '#cdbb9c', floor: '#8c6a4a', base: '#6a4a30', f: kitchen(true)},
  rua: {floor: '#6a665e', f: street(false)}, ruaSol: {floor: '#c0a880', f: street(true)},
  praca: {floor: '#8a857e', f: square('stone')}, pracaSino: {floor: '#9a9080', f: square('bell')}, pracaLivre: {floor: '#b0a088', f: square('free')}, pracaViva: {floor: '#b8a488', f: square('alive')},
  carvao: {floor: '#3a2e24', f: coalShed},
  oficina: {wall: '#a8785a', floor: '#7a5434', base: '#4a2c1a', f: forge('lit')}, oficinaFria: {wall: '#7a7482', floor: '#5a5250', base: '#3a3034', f: forge('cold')}, oficinaVazia: {wall: '#e0b890', floor: '#b8805a', base: '#8a5430', f: forge('empty')},
  sotao: {wall: '#7a5a48', floor: '#6a4a30', base: '#4a2c1a', f: attic},
  rio: {floor: '#1a4a68', f: river},
  quartoB: {wall: '#8a6a58', floor: '#6a4830', base: '#4a2c1a', f: roomB}, quartoN: {wall: '#c8a878', floor: '#8a6038', base: '#5a3a24', f: roomN},
  conselho: {wall: '#6a2a32', floor: '#4a2418', base: '#2a100c', f: council(false)}, arquivo: {wall: '#6a7a70', floor: '#4a4a3c', base: '#2a100c', f: council(true)},
  mina: {wall: '#4a5468', floor: '#8a98b0', base: '#3a4458', f: mine},
  escolha: {floor: '#8a8a8a', f: escolha},
};
const Room: React.FC<{loc: string}> = ({loc}) => useMemo(() => { const r = ROOMS[loc], x = ox(loc), back = DEEP[loc] ?? -9;
  return <group position={[x, 0, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, -2]} receiveShadow material={m(r.floor)}><planeGeometry args={[40, 34]} /></mesh>
    {r.base && range(9).map((i) => B(0, -0.03, -1.9 + i * 0.5, 24, 0.004, 0.012, r.base!, 'fz' + i))}
    {r.wall && <>{B(0, 3.5, back - 0.08, 26, 7, 0.1, r.wall, 'wall')}{B(0, 0.08, back - 0.01, 26, 0.16, 0.03, r.base!, 'base')}</>}
    {r.f()}
  </group>; }, [loc]);

// ---------- objetos ----------
function prop(key: string, pr: Pr, lx: number, t: number, st: number): React.ReactNode {
  if (!pr) return null; const [type, x, y, z, o = {} as any] = pr as any;
  const g = (children: React.ReactNode) => <group key={key} position={[lx + x, y, z]}>{children}</group>;
  const n = o.n ?? 20;
  switch (type) {
    case 'box': return g(B(0, 0, 0, o.w, o.h, o.d, o.c, 'bx', o.rot));
    case 'luz': if (o.ball) return null; return g(G(0, 0, 0, o.w, o.h, o.d ?? 0.01, o.c, o.a ?? 1, 'gl', o.ball ? BALL : BOX, o.rot));
    case 'sign': return <group key={key}>{Sign([lx + x, y, z], [o.w, o.h], o.t, o.bg, o.fg, o.s, key)}</group>;
    case 'table': return table(lx + x, z, o.w ?? 1.4, '#8a5a36', key);
    case 'chair': return chair(lx + x, z, key);
    case 'sidetable': return g(<>{C(0, 0.6, 0, 0.24, 0.05, '#8a5a36', 't')}{C(0, 0.3, 0, 0.04, 0.6, '#5a3820', 'p')}{C(0, 0.02, 0, 0.18, 0.04, '#5a3820', 'b')}</>);
    case 'armchair': return armchair(lx + x, z, key);
    case 'bed': return bed(lx + x, z, key);
    case 'knife': return g(<>{[[-0.5, 0.1, 0.3], [-0.38, 0.14, 0.5], [0.34, 0.12, -0.4], [0.52, 0.05, -0.2]].map(([dx, dz, r], i) => B(dx, 0, dz, 0.16, 0.004, 0.012, '#4a2810', 'k' + i, [0, r, 0]))}</>);
    case 'frost': return g(<>{range(46).map((i) => { const w = o.w ?? 0.95, h = o.h ?? 0.85, side = i % 2 ? 1 : -1; return o.w ? G((rnd(i) - 0.5) * w, rnd(i + 2) * h, rnd(i + 5) * 0.05, 0.03, 0.02, 0.02, '#f4fcff', 0.9, 'f' + i, BALL) : G(side * (w / 2 - rnd(i) * 0.14), (rnd(i + 2) - 0.5) * h, 0.02, 0.05 + rnd(i) * 0.06, 0.04 + rnd(i + 1) * 0.04, 0.004, '#ffffff', 0.75, 'f' + i, BALL); })}</>);
    case 'rain': { const w = o.x ?? 3.6, cnt = o.n ?? 90; return g(<>{range(cnt).map((i) => { const yy = 2.6 - ((t * 3.2 + rnd(i + 7) * 2.6) % 2.6); return G((rnd(i) - 0.5) * 2 * w, yy, (rnd(i + 3) - 0.5) * (o.x ? 0.02 : 3.0) - (o.x ? 0 : 1.4), 0.006, 0.13, 0.004, '#b8d8ff', 0.55, 'ch' + i); })}</>); }
    case 'drip': return g(<>{range(16).map((i) => G(-2.4 + rnd(i) * 4.8, 2.4 - ((t * 1.7 + rnd(i + 7) * 2.4) % 2.4), rnd(i + 3) * 0.6, 0.02, 0.06, 0.02, '#8ad0ff', 0.9, 'd' + i, BALL))}</>);
    case 'basket': return g(<>{C(0, 0.13, 0, 0.3, 0.26, '#b8864a', 'c')}{[0.07, 0.14, 0.21].map((h) => C(0, h, 0, 0.308, 0.022, '#7a5228', 'r' + h))}{C(0, 0.265, 0, 0.26, 0.012, '#2a2028', 'i')}{range(8).map((i) => <mesh key={'cv' + i} geometry={BALL} material={m('#1c1a22')} position={[(rnd(i) - 0.5) * 0.38, 0.27, (rnd(i + 3) - 0.5) * 0.3]} scale={[0.11, 0.08, 0.1]} />)}</>);
    case 'coal': return g(<>{range(26).map((i) => <mesh key={i} geometry={BALL} material={m(i % 3 ? '#1c1a22' : '#2c2a36')} position={[(rnd(i) - 0.5) * 1.1 * (o.s ?? 1), 0.06 + rnd(i + 7) * 0.32 * (o.s ?? 1) * (1 - Math.abs(rnd(i) - 0.5) * 2), (rnd(i + 3) - 0.5) * 0.3]} scale={[0.2 * (o.s ?? 1), 0.14 * (o.s ?? 1), 0.18 * (o.s ?? 1)]} />)}</>);
    case 'marks': return g(<>{B(0, 0.9, 0, 0.22, 1.8, 0.08, '#c89a60', 'bat')}{range(o.n ?? 3).map((i) => <group key={i}>{B(0.02, 0.45 + i * 0.13, 0.05, 0.13, 0.016, 0.005, '#3a2010')}{Sign([-0.14, 0.45 + i * 0.13, 0.05], [0.1, 0.08], String(o.n > 3 ? i * 2 + 5 : i + 4), '#f4ead6', '#2a1f1a', 16, 'n')}</group>)}</>);
    case 'debris': return g(<>{range(n).map((i) => <group key={i} position={[(rnd(i) - 0.5) * 2 * (o.x ?? 1.5), 0.012, (rnd(i + 3) - 0.5) * 0.55]} rotation={[0, rnd(i + 5) * 6, 0]}>{B(0, 0, 0, (o.big ? 0.24 : 0.11) * (0.5 + rnd(i + 1)), o.big ? 0.035 : 0.022, (o.big ? 0.15 : 0.07) * (0.5 + rnd(i + 2)), i % 2 ? '#7a7880' : '#96949a', 'p', [rnd(i) * 0.3, 0, 0])}</group>)}</>);
    case 'fall': return g(<>{range(o.n ?? 14).map((i) => { const u = (t * 0.55 + rnd(i + 7)) % 1, sz = o.small ? 0.018 : 0.05; return G((rnd(i) - 0.5) * 2 * (o.x ?? 1.5), -u * y * 0.9, rnd(i + 3) * 0.1, sz * (0.6 + rnd(i + 2)), sz * 0.7, sz * 0.6, o.small ? '#c8c4c0' : '#8f8d92', 0.95, 'f' + i, BOX, [rnd(i) + t * 2, rnd(i + 1), t]); })}</>);
    case 'season': return g(<>{[-2.6, -1.75, 0.55, 2.65].map((tx, j) => <group key={j}>{C(tx, 0.42, -1.7, 0.07, 0.84, '#6a4228', 't')}{o.v === 1 ? [[0, 1.12, 0.3], [-0.2, 0.96, 0.22], [0.2, 0.97, 0.22], [0.02, 0.9, 0.24]].map(([dx, dy, rr], i) => O(tx + dx, dy, -1.7 + i * 0.01, rr, ['#c8702a', '#e0a030', '#a84a20', '#c8862a'][i], 'f' + i)) : range(6).map((i) => B(tx + (i - 2.5) * 0.085, 0.95 + (i % 3) * 0.08, -1.7, 0.035, 0.4, 0.03, '#6a4228', 'g' + i, [0, 0, (2.5 - i) * 0.34]))}</group>)}</>);
    case 'scarf': return g(<>{B(0, 0, 0.03, 0.24, 0.07, 0.04, '#a8483a', 'c')}{B(0.08, -0.13, 0.04, 0.07, 0.24, 0.02, '#a8483a', 'p', [0, 0, 0.15])}</>);
    case 'slab': return g(<>{B(0, 0.22, 0, 1.7, 0.44, 0.66, '#8a96ac', 'b')}{B(0, 0.48, 0, 1.82, 0.09, 0.72, '#b8c8e0', 't')}{B(-0.72, 0.58, -0.2, 0.44, 0.13, 0.3, '#d8e4f4', 'tr')}</>);
    case 'cage': { const d = o.desce ? Math.max(0, o.desce * (1 - st / 3.5)) : 0; return <group key={key} position={[lx + x, y + d, z]}>{B(0, -1.15, 0, 1.0, 0.08, 0.6, '#4a4a55', 'ch')}{B(0, 0.55, 0, 1.0, 0.08, 0.6, '#4a4a55', 'te')}{range(7).map((i) => B(-0.46 + i * 0.153, -0.3, 0.28, 0.028, 1.65, 0.028, '#5a5a66', 'g' + i))}{B(0, -0.3, 0.3, 1.0, 0.05, 0.03, '#4a4a55', 'm')}{B(0, 1.4, 0, 0.03, 1.7, 0.03, '#2a2a34', 'cabo')}</group>; }
    case 'thermo': return g(<>{B(0, 0, 0, 0.32, 1.0, 0.04, '#e8f0f8', 'p')}{B(0, 0.05, 0.03, 0.07, 0.72, 0.01, '#8a9ab0', 't')}{B(0, -0.24, 0.035, 0.055, 0.18, 0.01, '#3a7ad8', 'm')}{O(0, -0.36, 0.04, 0.07, '#3a7ad8', 'b')}{Sign([0, 0.6, 0.03], [0.4, 0.2], '-18°', '#101828', '#9ad8ff', 34, 's')}</>);
    case 'irondoor': return g(<>{B(0, 0.95, 0, 0.95, 1.9, 0.08, '#4a4a58', 'a')}{B(0, 0.92, 0.05, 0.76, 1.72, 0.04, '#6a6a7a', 'f')}{[0.3, 0.92, 1.54].map((h) => B(0, h, 0.08, 0.76, 0.07, 0.02, '#4a4a58', 'r' + h))}{C(-0.24, 0.95, 0.12, 0.09, 0.05, '#c8ccd4', 'v', [Math.PI / 2, 0, 0])}</>);
    case 'crucible': return <group key={key}>{[-0.17, 0.17].map((d) => B(lx + x + d, (2.3 + y) / 2 + 0.05, z, 0.02, 2.2 - y, 0.02, '#3a3a44', 'c' + d))}<group position={[lx + x, y, z]} rotation={[0, 0, o.vira ? -0.6 : 0]}>{C(0, 0, 0, 0.24, 0.36, '#3a3640', 'p')}{C(0, 0.18, 0, 0.26, 0.05, '#55505c', 'b')}{o.cheio && G(0, 0.2, 0, 0.42, 0.04, 0.3, '#ffb020', 1, 'm', BALL)}</group>{o.vira && <>{[-1, 1].map((d) => B(lx + x + d * 0.36, y / 2 - 0.02, z - 0.16, 0.06, y + 0.04, 0.06, '#3a3a44', 'pe' + d, [0, 0, d * 0.12]))}<Card k="jato" p={[lx + x + 0.27, (y + 0.3) / 2, z + 0.06]} w={(y - 0.22) * 0.35} o={{v: Math.floor(t * 12) % 3}} />{range(5).map((i) => { const u = (t * 2.4 + i / 5) % 1; return G(lx + x + 0.27 + (rnd(i) - 0.5) * 0.28 * u, 0.4 + 0.12 * Math.sin(u * Math.PI), z + 0.1, 0.022, 0.022, 0.022, '#ffd040', 1, 'fg' + i, BALL); })}</>}{o.molde && <group>{Mesh(CONE, [lx + x + 0.27, 0.2, z], [0.55, 0.4, 0.5], '#8a6a48', 'mo')}{G(lx + x + 0.27, 0.37, z + 0.03, 0.22, 0.07, 0.16, '#fff0a0', 1, 'br', BALL)}</group>}{o.cheio && Fire(lx + x, y + 0.5, z + 0.5, 5, '#ff8a20', 'fl')}</group>;
    case 'lever': return g(<>{B(0, 0, 0, o.w, 0.055, 0.05, '#4a4a55', 'b')}{[-1, 1].map((d) => B(d * (o.w / 2 - 0.08), 0, 0, 0.17, 0.08, 0.07, '#a8703c', 'g' + d))}{B(0, -0.02, -0.14, 0.09, 0.09, 0.28, '#4a4a55', 'e')}</>);
    case 'post': return g(<>{B(0, -o.h / 2, 0, 0.05, o.h, 0.04, '#5a3820', 'p')}{B(0, -o.h, 0, 0.3, 0.04, 0.2, '#5a3820', 'b')}</>);
    case 'bench3': return g(<>{B(0, 0.7, 0, 1.9, 0.08, 0.7, '#8a5a36', 't')}{[-0.85, 0.85].map((d) => B(d, 0.33, 0, 0.1, 0.66, 0.55, '#5a3820', 'p' + d))}{range(3).map((i) => flat(-0.55 + i * 0.55, -0.18, 0.4, 0.26, '#e8e0cc', 'd' + i, 0.746, i * 0.3 - 0.3))}</>);
    case 'doorway': return g(<>{B(0, 1.05, 0, 1.2, 2.1, 0.05, '#4a2c1a', 'a')}{G(0, 1.0, 0.03, 1.02, 1.96, 0.01, '#6a5060', 1, 'v')}</>);
    case 'streetdoor': return g(<>{B(0, 1.05, 0, 1.25, 2.1, 0.05, '#4a2c1a', 'a')}{G(0, 1.0, 0.03, 1.06, 1.96, 0.01, '#2a4a80', 1, 'v')}{B(o.aberta || o.sombra ? 0.72 : 0, 1.0, o.aberta || o.sombra ? 0.25 : 0.06, o.aberta || o.sombra ? 0.1 : 1.0, 1.92, o.aberta || o.sombra ? 0.45 : 0.04, '#7a4a2a', 'f')}</>);
    case 'groove': return g(<>{[-0.12, 0.12].map((d) => range(9).map((i) => B(d + i * 0.11 - 0.4, 0, -i * 0.09 + 0.3, 0.14, 0.005, 0.06, '#3a2a22', d + 'g' + i, [0, 0.65, 0])))}</>);
    case 'smoke': return g(<>{range(7).map((i) => { const u = (t * 0.22 + i / 7) % 1; return <Card key={'s' + i} k="nevoa" p={[(rnd(i) - 0.5) * 0.6 + u * 0.35, u * 1.0 - 0.1, -0.3 + i * 0.002]} w={0.7 + u * 0.9} sx={0.8} o={{col: 'rgba(30,22,28,.85)'}} />; })}</>);
    case 'colcha': return g(<Card k="colcha" p={[0, 0, 0]} w={o.w * 1.04} o={{col: o.c, l: o.l}} />);
    case 'chuvaj': return g(<>{B(0, 0, 0, o.w + 0.1, o.h + 0.1, 0.03, '#e8dcc0', 'f')}{G(0, 0, 0.02, o.w, o.h, 0.01, '#3a5a90', 1, 'v')}{range(22).map((i) => { const u = (t * 2.2 + rnd(i + 7)) % 1; return G((rnd(i) - 0.5) * (o.w - 0.04), o.h / 2 - 0.05 - u * (o.h - 0.1), 0.035, 0.008, 0.09, 0.004, '#cfe4ff', 0.85, 'ch' + i); })}{B(0, 0, 0.045, 0.035, o.h, 0.01, '#e8dcc0', 'm')}{B(0, 0, 0.045, o.w, 0.035, 0.01, '#e8dcc0', 'h')}{B(0, -o.h / 2 - 0.07, 0.06, o.w + 0.18, 0.05, 0.09, '#8a5a36', 'p')}</>);
    case 'shadowb': return g(<mesh geometry={CYL} material={glow('#141024', 0.45)} scale={[o.r * 2, 0.002, o.r]} />);
    case 'wave': return g(<>{range(4).map((i) => { const u = (st * 0.55 + i / 4) % 1, r = 0.4 + u * 4.4; return <mesh key={i} geometry={TOR} material={glow('#ffe9a0', Math.round((1 - u) * 6) / 10 + 0.08)} position={[0, 0, -i * 0.01]} scale={[r, r, 0.14]} />; })}</>);
    case 'wagon': return g(<>{B(0, 0.34, 0, 1.15, 0.2, 0.5, '#8a5a36', 'b')}{B(0, 0.5, -0.24, 1.15, 0.22, 0.05, '#6a4228', 'l')}{B(0, 0.5, 0.24, 1.15, 0.16, 0.04, '#a8703c', 'lf')}{[-0.57, 0, 0.57].map((d) => B(d, 0.52, 0.262, 0.05, 0.26, 0.02, '#4a2c1a', 'm' + d))}{[-0.4, 0.4].map((d) => <group key={d} position={[d, 0.24, 0.32]}><mesh geometry={TOR} material={m('#3a2416')} scale={[0.44, 0.44, 0.9]} castShadow />{[0, 1, 2, 3].map((j) => B(0, 0, 0, 0.42, 0.026, 0.02, '#8a5a36', 'r' + j, [0, 0, j * Math.PI / 4]))}{C(0, 0, 0.02, 0.05, 0.04, '#c8a060', 'e', [Math.PI / 2, 0, 0])}</group>)}{B(0.8, 0.24, 0.1, 0.55, 0.05, 0.05, '#6a4228', 'v', [0, 0, -0.28])}{x < 0 && [-0.3, 0.2].map((d, i) => <Card key={'g' + i} k="estatua" p={[d, 0.95, -0.05]} w={0.52} o={{v: i, col: ['#8a7a6a', '#6a7a8a'][i], cara: '#e8e0d8', dk: '#4a3a30', olho: true, casca: 1}} />)}</>);
    case 'oldhouse': return g(<>{B(0, 1.1, -0.7, 2.8, 2.2, 0.06, '#d8c098', 'p')}{win(0, -0.64, '#ffe8b0', 1.3, 0.8, 0.7, 'j')}{[-1, 1].map((d) => <group key={'q' + d}>{B(d * 0.85, 1.45, -0.65, 0.34, 0.42, 0.03, '#8a5a36')}{B(d * 0.85, 1.45, -0.63, 0.24, 0.32, 0.02, '#e8c890')}{B(d * 0.95, 0.98, -0.6, 0.55, 0.05, 0.14, '#8a5a36', 'p')}{C_('sino', d * 0.85, 1.1, -0.55, 0.2, {fosco: true}, 's')}{C_('xicara', d * 1.08, 1.08, -0.55, 0.15, {}, 'x')}</group>)}{table(0, -0.2, 1.0, '#8a5a36', 'm')}{C_('xicara', -0.2, 0.7, -0.05, 0.17, {cafe: true}, 'x')}{C_('carta', 0.22, 0.68, -0.05, 0.22, {}, 'c')}{chair(-0.8, -0.3, 'c1')}{chair(0.8, -0.3, 'c2')}</>);
    case 'wind': return g(<>{range(20).map((i) => G(((st * 0.7 + rnd(i) * 6) % 6) - 3, (rnd(i + 3) - 0.3) * 0.8 + Math.sin(st * 2 + i) * 0.06, rnd(i + 7) * 0.3, 0.04, 0.025, 0.01, i % 3 ? '#f8d870' : '#e87a8a', 0.9, 'v' + i, BALL, [0, 0, st * 3 + i]))}</>);
    case 'feet': return g(<>{[-0.95, -0.7, -0.12, 0.13, 0.7, 0.95].map((d, i) => <group key={i} position={[d, 0, (i % 2) * 0.06]}>{C(0, 0.72, -0.03, 0.055, 1.32, ['#5a6a8a', '#8a5a4a', '#5a7a4a'][Math.floor(i / 2)], 'p')}{<mesh geometry={BALL} material={m('#fdf0e6')} position={[0, 0.05, 0.05]} scale={[0.15, 0.09, 0.24]} castShadow />}{range(4).map((j) => O(-0.045 + j * 0.03, 0.035, 0.17, 0.018, '#f4e0d0', 't' + j))}</group>)}</>);
    case 'party': return g(<>{range(18).map((i) => <Card key={i} k="estatua" p={[-2.6 + i * 0.3, 0.55 + Math.abs(Math.sin(t * 3 + i)) * 0.06, -rnd(i) * 0.7]} w={0.52} o={{v: i % 4, col: ['#d8504a', '#4a8ac8', '#e8b040', '#5aa86a'][i % 4], dk: '#3a2418', cara: '#fdf0e6', olho: true}} />)}{G(0, 1.1, -1.2, 5.6, 2.4, 0.02, '#ffd060', 0.3, 'ouro', BALL)}{range(30).map((i) => G(-2.6 + rnd(i) * 5.2, 1.0 + rnd(i + 3) * 1.0, 0, 0.04, 0.03, 0.01, ['#f2c234', '#e8485a', '#4ab0e8'][i % 3], 0.95, 'c' + i))}</>);
    case 'shadow': return g(<>{range(3).map((i) => flat(i * 0.25, i * 0.12, 2.6, 0.28, '#4a4648', 's' + i, 0.001 + i * 0.001, 0.55))}</>);
    case 'tower': return <group key={key} position={[lx + x, 0, z]}>{B(0, 0.62, 0, 0.9, 1.24, 0.55, '#a89880', 'b')}{B(0, 1.27, 0, 1.02, 0.08, 0.62, '#4a4048', 'c')}{[-0.4, 0.4].map((d) => B(d, 1.66, 0.2, 0.12, 0.72, 0.1, '#a89880', 'p' + d))}{B(0, 1.68, -0.18, 0.8, 0.7, 0.05, '#4a4048', 'v')}{B(0, 2.05, 0.05, 1.02, 0.09, 0.62, '#4a4048', 't')}{Mesh(CONE, [0, 2.36, 0], [1.3, 0.55, 0.8], '#465064', 'r')}{C_('sino', 0, 1.67, 0.3, 0.5, {}, 's')}{C_('relogio', 0, 0.86, 0.3, 0.5, {}, 'rl')}</group>;
    case 'viewsq': return g(<>{G(0, 0, 0.03, 0.9, 0.85, 0.005, '#ffd090', 1, 'ceu')}{B(0, -0.3, 0.04, 0.9, 0.24, 0.005, '#c8b090', 'p')}{range(4).map((i) => <Card key={i} k="estatua" p={[-0.32 + i * 0.21, -0.18, 0.05]} w={0.14} o={{v: i, col: ['#d8504a', '#4a8ac8', '#e8b040', '#5aa86a'][i], dk: '#3a2418', cara: '#fdf0e6', olho: true}} />)}</>);
    case 'water': return g(<>{G(0, 0, 0, o.w ?? 1, 0.26, 0.01, '#3a9ac8', 0.75, 'a')}{G(0, 0.13, 0.01, o.w ?? 1, 0.022, 0.01, '#d8f4ff', 0.9, 'l')}</>);
    case 'land': return g(<>{flat(0, -0.3, 4.6, 2.4, '#c8a060', 't', 0.004)}{range(30).map((i) => flat((rnd(i) - 0.5) * 4, -1.3 + rnd(i + 3) * 2.0, 0.22, 0.014, '#8a6a3a', 'r' + i, 0.012, rnd(i + 5) * 3))}</>);
    case 'ripple': return g(<>{range(3).map((i) => { const u = (st * 0.4 + i / 3) % 1, r = 0.15 + u * 0.8; return <mesh key={i} geometry={TOR} material={glow('#e8f8ff', Math.round((1 - u) * 8) / 10 + 0.1)} rotation={[Math.PI / 2, 0, 0]} scale={[r, r, 0.3]} />; })}</>);
    case 'monument': return g(<>{B(0, 0.22, 0, 1.3, 0.44, 0.7, '#c8c0b0', 'base')}{B(0, 0.48, 0, 1.45, 0.09, 0.8, '#d8d0c0', 't')}<Card k="sino" p={[-0.26, 0.88, 0.15]} w={0.7} o={{fosco: true, metade: -1}} /><Card k="sino" p={[0.26, 0.88, 0.17]} w={0.7} o={{fosco: true, metade: 1}} />{range(5).map((i) => <Card key={i} k="flores" p={[-0.55 + i * 0.27, 0.62, 0.4]} w={0.3} o={{v: i}} />)}</>);
    case 'stool': return g(<>{C(0, 0.4, 0, 0.19, 0.05, '#8a5a36', 't')}{[-0.11, 0.11].map((d) => B(d, 0.19, 0, 0.035, 0.38, 0.035, '#5a3820', 'p' + d))}</>);
    case 'mould': return g(<>{Mesh(CONE, [0, 0.27, 0], [0.55, 0.54, 0.4], '#c89a60', 'c')}{C(0, 0.03, 0, 0.29, 0.06, '#7a5a3a', 'b')}{B(0, 0.57, 0, 0.09, 0.08, 0.09, '#7a5a3a', 't')}{B(0, 0.22, 0.17, 0.3, 0.02, 0.01, '#7a5a3a', 'l')}</>);
    case 'lowdoor': return g(<>{B(0, 0.83, 0, 0.86, 1.66, 0.04, '#4a2c1a', 'a')}{G(0, 0.8, 0.05, 0.72, 1.56, 0.01, '#ffd890', 1, 'v')}{B(0, 0.06, 0.06, 0.72, 0.1, 0.01, '#8a5a36', 'ch')}{C_('sino', 0, 1.2, 0.07, 0.3, {fosco: true}, 's')}{B(0.5, 0.8, 0.03, 0.14, 1.56, 0.06, '#8a5a36', 'f')}</>);
    case 'spr': { const {k, w, drop, grow, grow0, rz, at, off, mv, treme, bob, spin, corda, vira, apaga, ...rest} = o;
      if ((at !== undefined && st < at) || (off !== undefined && st >= off)) return null;
      const sm = (u: number) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
      const e = drop ? Math.min(1, Math.max(0, (st - drop[1]) / 0.45)) : 1, gr = grow ? Math.min(1, st / grow) : 1;
      let px = x, py = drop ? drop[0] + (y - drop[0]) * e * e : y, a = rz ?? 0, ww = w * (0.6 + 0.4 * sm(gr)), sx = 1;
      if (mv) { const u = sm((st - mv[2]) / mv[3]); px += (mv[0] - x) * u; py += (mv[1] - y) * u; }
      if (spin) a += spin[0] * Math.pow(Math.min(1, Math.max(0, (st - spin[1]) / spin[2])), 2);
      if (treme) { px += treme * Math.sin(t * 41); py += treme * 0.7 * Math.sin(t * 33 + 1); }
      if (bob) py += bob * Math.sin(t * 1.9);
      if (grow0) { ww *= sm((st - grow0[0]) / grow0[1]); if (ww < 0.002) return null; }
      const extra: any = {};
      if (vira) { const u = (st - vira[0]) / 0.5; if (u > 0 && u < 1) sx = Math.max(0.04, Math.abs(Math.cos(Math.PI * u))); if (u >= 0.5) extra.p = vira[1]; }
      if (apaga !== undefined && st >= apaga) extra.on = false;
      const card_ = <Card key={key} k={k} p={[lx + px, py, z]} w={ww} rz={a} sx={sx} o={{...rest, ...extra, rot: k === 'martelo' || k === 'remo' ? o.rot : undefined}} />;
      if (corda === undefined) return card_;
      const base = py + 0.42 * ww;
      return <group key={key + 'g'}>{card_}{B(lx + px, (base + corda) / 2, z - 0.02, 0.028, Math.max(0.01, corda - base), 0.028, '#d8c08a', 'corda')}</group>; }
    default: return null;
  }
}
/** objetos presos ao personagem: casca de pedra, cicatriz, objeto na mão */
function attach(st: Stage, f: number, cam: THREE.Vector3, vel: (THREE.Vector3 | null)[]) {
  return st.people.map((p: any, i) => {
    const q = charPts(p, f, cam, vel[i]), out: React.ReactNode[] = [], L = (LOOKS as any)[p.who], S = L.scale ?? 1;
    const ry = Math.atan2(cam.x - p.p[0], cam.z - p.p[2]), to = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)), rt = new THREE.Vector3(Math.cos(ry), 0, -Math.sin(ry));
    const at = (v: THREE.Vector3, d: number, dx = 0, dy = 0): V => { const r = v.clone().addScaledVector(to, d).addScaledVector(rt, dx * S); return [r.x, r.y + dy * S, r.z]; };
    const back = p.view === 'back', lie = !!p.roll;
    const gk = p.pg === undefined ? 1 : 0.15 + 0.85 * p.pg;
    const rock = (key: string, pos: V, w: number, v = 0) => out.push(<Card key={key} k="casca" p={pos} w={w * S * gk} o={{v}} ry={ry} />);
    const mid = (a: THREE.Vector3, b: THREE.Vector3, u: number) => a.clone().lerp(b, u);
    for (const w of String(p.pedra ?? '').split(' ')) switch (w) {
      case 'queixo': if (!back) rock('q', at(mid(q.chin, q.mouth, 0.15), 0.09), 0.085, 1); break;
      case 'boca': if (!back) out.push(<Card key="bc" k="lasca" p={at(q.mouth, 0.095, 0, 0)} w={0.17 * S * gk} o={{v: 2}} ry={ry} />); break;
      case 'linha': if (!back) out.push(<Card key="ln" k="linha" p={at(q.mouth, 0.115)} w={0.19 * S} ry={ry} />); break;
      case 'avanco': if (!back) { const u = p.pg ?? 0; out.push(<Card key="av" k="casca" p={at(mid(q.chin, q.mouth, u * 0.6), 0.1, 0.02 + 0.04 * u, 0)} w={(0.05 + 0.1 * u) * S} o={{v: 11}} ry={ry} />, <Card key="av2" k="casca" p={at(mid(q.chin, q.mouth, u * 0.3), 0.099, -0.04 - 0.02 * u, 0)} w={0.11 * u * S + 0.001} o={{v: 4}} ry={ry} />); } break;
      case 'labio': if (!back) out.push(<Card key="lb" k="ponto" p={at(q.mouth, 0.11, 0.028, -0.012)} w={0.035} ry={ry} />); break;
      case 'testa': if (!back) rock('t', at(q.eyes, 0.09, 0.09, 0.13), 0.11, 4); break;
      case 'pescoco': if (!back) { rock('p', at(mid(q.chin, q.shoulders, 0.6), 0.1, 0.03), 0.11, 3); rock('p2', at(mid(q.chin, q.shoulders, 0.85), 0.105, -0.055), 0.08, 5); } break;
      case 'mao': if (!lie) { rock('mr', at(q.handR, 0.09), 0.11, 6); rock('ml', at(q.handL, 0.09), 0.09, 7); } else rock('mr', at(q.handR, 0.09), 0.1, 6); break;
      case 'cotovelo': rock('c', at(q.elbowR, 0.09), 0.14, 8); break;
      case 'peito': rock('pt', at(mid(q.shoulders, q.hips, 0.35), 0.1, 0.02), 0.22, 9); break;
      case 'ralado': out.push(<Card key="rl" k="ralado" p={at(mid(q.hips, q.feet, p.sit ? 0.22 : 0.55), 0.15, 0.085)} w={0.09 * S} ry={ry} />); break;
      case 'barba': if (!back) out.push(<Card key="bb" k="barba" p={at(q.chin, 0.1, 0, 0.03)} w={0.2 * S} ry={ry} />); break;
      case 'joelho': for (const d of [-1, 1]) rock('j' + d, at(mid(q.hips, q.feet, p.sit ? 0.22 : 0.55), 0.14, d * 0.075), 0.11, 10 + d); break;
      case 'pe': for (const d of [-1, 1]) rock('pe' + d, at(q.feet, 0.13, d * 0.09, 0.05), 0.14, 12 + d); break;
    }
    if (p.scar) out.push(<mesh key="sc" geometry={BOX} material={m('#d8504a')} position={at(mid(q.hips, q.feet, 0.56), 0.11, 0.07)} rotation={[0, ry, 0.4]} scale={[0.075 * S, 0.03 * S, 0.004]} />);
    if (p.tool) { const TOOL: Record<string, [number, number, number]> = {lampiao: [0.24, 0.02, -0.1], xicara: [0.17, 0.02, 0.04], bule: [0.27, 0.06, 0.02]}, d = TOOL[p.tool]; if (d) out.push(<Card key="tl" k={p.tool} p={at(q.handR, 0.09, d[1], d[2])} w={d[0]} ry={ry} o={p.tool === 'xicara' ? {cafe: true} : {}} />); }
    for (const [n, it] of ((p.item ?? []) as any[]).entries()) {
      const h = it.at === 'L' ? q.handL : it.at === 'M' ? mid(q.handL, q.handR, 0.5) : q.handR;
      const since = f / 30 - st.shot.t0;
      if ((it.at_t !== undefined && since < it.at_t) || (it.off_t !== undefined && since >= it.off_t)) continue;
      const beat = it.pulse ? 1 + 0.35 * Math.max(0, Math.sin(since * 9)) * (Math.sin(since * 2.3) > -0.3 ? 1 : 0) : 1, iw = it.w * beat * (it.grow ? 1 + it.grow * Math.min(1, since / 3) : 1);
      const rot = it.rot ?? 0, [gx, gy] = it.grip ?? [0, 0], u = iw / (100 * (WIDE[it.k] ?? 1));   // grip = ponto do desenho que fica na mão
      const v = at(h, it.d ?? 0.09, (it.dx ?? 0) - (gx * Math.cos(rot) - gy * Math.sin(rot)) * u / S, (it.dy ?? 0) + (gx * Math.sin(rot) + gy * Math.cos(rot)) * u / S);
      const gira = it.k === 'martelo';   // gira o cartão (uma textura só)
      out.push(<Card key={'it' + n} k={it.k} p={v} w={iw} o={gira ? {...(it.o ?? {}), rot: 0} : {...(it.o ?? {}), rot: it.rot}} ry={ry} rz={gira ? -rot : 0} />);
    }
    return <group key={'at' + i}>{out}</group>;
  });
}
const Dynamic: React.FC<{st: Stage; f: number; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]}> = ({st, f, cam, vel}) => {
  const s = st.shot, lx = ox(s.loc), t = f / 30, since = t - s.t0;
  return <>
    {st.people.filter((p) => p.sit && !(p as any).noChair).map((p, i) => chair(p.p[0], p.p[2] - 0.13, 'sit' + i))}
    {Object.entries(s.props).map(([k, pr]) => prop(k, pr as Pr, lx, t, since))}
    {attach(st, f, cam, vel)}
  </>;
};
export const SetBefore: React.FC<P> = ({st}) => <Room key={st.loc} loc={st.loc} />;
export const SetAfter: React.FC<P> = ({f, st, cam, vel}) => <Dynamic st={st} f={f} cam={cam} vel={vel} />;
