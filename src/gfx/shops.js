// Shops: a Blender shopfront, a lit interior behind the glass and a neon name above it.
import * as THREE from 'three';
import { night } from './engine.js';
import { canvasTex, instances } from './build.js';
import { place } from './props.js';

const { min, PI } = Math, NEON = [0xff4f7a, 0x39b8ff, 0xffd23f, 0x7dff9a, 0xff7a2f, 0xb07bff], lazy = (f) => { let v; return () => (v ||= f()); };
// Long rows of copies are cut into stretches of road, so only the stretch in view is drawn.
export function rows(G, list, make, len = 60) { const m = new Map(); for (const a of list) { const k = Math.floor(a[2] / len); m.has(k) ? m.get(k).push(a) : m.set(k, [a]); } for (const l of m.values()) { const o = make(l); o.traverse((q) => { q.frustumCulled = true; }); G.add(o); } }
const pic = (w, h, f) => canvasTex(w, h, (g) => f(g, w, h)), R01 = (i) => { const v = Math.sin(i * 91.7) * 4375.5; return v - Math.floor(v); };
// what can be seen through the glass
const inside = (type) => pic(1024, 384, (g, w, h) => {
  const tint = [['#3a2412', '#ffb566'], ['#22303f', '#bfe2ff'], ['#33301d', '#ffe6a6'], ['#3a1c2c', '#ff9cc4'], ['#15332b', '#a6ffd6'], ['#2b2036', '#ffc890']][type], l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, tint[1]); l.addColorStop(0.22, tint[0]); l.addColorStop(1, '#0d0b10'); g.fillStyle = l; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) { const x = 60 + i * 113, q = g.createRadialGradient(x, 30, 2, x, 60, 150); q.addColorStop(0, '#fff6df'); q.addColorStop(0.1, tint[1]); q.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = 0.5; g.fillStyle = q; g.fillRect(x - 150, 0, 300, 260); g.globalAlpha = 1; }
  const C = ['#c8452f', '#e0a12e', '#3d7cc9', '#4f9c58', '#d8d2c4', '#8a4fae', '#d97b96', '#2f3b4c'];
  if (type === 0 || type === 2) { for (let r = 0; r < 3; r++) { g.fillStyle = '#5a3a20'; g.fillRect(30, 130 + r * 62, w - 60, 8); for (let i = 0; i < 60; i++) { const bw = 7 + R01(i + r * 70) * 9, bh = 20 + R01(i * 3 + r) * 30; g.fillStyle = C[Math.floor(R01(i * 7 + r * 13) * 8)]; g.beginPath(); g.roundRect(38 + i * 16, 130 + r * 62 - bh, bw, bh, type ? 1 : 5); g.fill(); } } }
  if (type === 0 || type === 5) { g.fillStyle = '#6b4022'; g.fillRect(0, 285, w, 99); g.fillStyle = '#94602f'; g.fillRect(0, 278, w, 12); for (let i = 0; i < 4; i++) man(g, 130 + i * 240 + R01(i) * 60, 286, 130, i % 2 ? '#1b1a22' : '#2d2430', C[i]); }
  if (type === 1 || type === 3) { g.fillStyle = '#8d8a92'; g.fillRect(60, 128, w - 120, 4); for (let i = 0; i < 34; i++) { g.fillStyle = C[Math.floor(R01(i * 5 + type) * 8)]; g.beginPath(); g.moveTo(70 + i * 26, 132); g.lineTo(92 + i * 26, 138); g.lineTo(90 + i * 26, 215 + R01(i) * 30); g.lineTo(68 + i * 26, 215 + R01(i) * 30); g.fill(); } for (let i = 0; i < 5; i++) man(g, 110 + i * 200, 384, 215, '#e7ded4', C[(i * 3 + type) % 8]); }
  if (type === 4) for (let i = 0; i < 70; i++) { const x = R01(i) * w, y = 200 + R01(i * 3) * 170; g.strokeStyle = '#2f7a3f'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 384); g.quadraticCurveTo(x, y + 60, x + R01(i * 9) * 30 - 15, y); g.stroke(); g.fillStyle = ['#ff5d7a', '#ffd04f', '#ffffff', '#ff8f3d', '#c86bff'][i % 5]; for (let j = 0; j < 6; j++) { g.beginPath(); g.arc(x + 11 * Math.cos(j), y + 11 * Math.sin(j), 8, 0, 7); g.fill(); } }
  if (type === 5) for (let i = 0; i < 46; i++) { const x = 40 + i * 21; g.fillStyle = ['#2f8f5a', '#c98a2b', '#b5412f', '#d9e2ea'][i % 4]; g.globalAlpha = 0.9; g.beginPath(); g.roundRect(x, 160, 11, 48, 4); g.fill(); g.fillRect(x + 3, 144, 5, 18); g.globalAlpha = 1; }
  const s = g.createLinearGradient(0, 0, w, h); s.addColorStop(0.3, 'rgba(255,255,255,0)'); s.addColorStop(0.36, 'rgba(255,255,255,.1)'); s.addColorStop(0.44, 'rgba(255,255,255,.02)'); s.addColorStop(0.5, 'rgba(255,255,255,.08)'); s.addColorStop(0.54, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(0, 0, w, h);
});
function man(g, x, y, s, skin, cloth) { g.fillStyle = skin; g.beginPath(); g.ellipse(x, y - s * 0.9, s * 0.075, s * 0.1, 0, 0, 7); g.fill(); g.fillRect(x - s * 0.03, y - s * 0.82, s * 0.06, s * 0.1); g.fillStyle = cloth; g.beginPath(); g.moveTo(x - s * 0.17, y - s * 0.72); g.quadraticCurveTo(x, y - s * 0.8, x + s * 0.17, y - s * 0.72); g.lineTo(x + s * 0.13, y - s * 0.28); g.lineTo(x - s * 0.13, y - s * 0.28); g.fill(); g.fillRect(x - s * 0.22, y - s * 0.7, s * 0.07, s * 0.34); g.fillRect(x + s * 0.15, y - s * 0.7, s * 0.07, s * 0.34); g.fillStyle = '#20222c'; g.fillRect(x - s * 0.11, y - s * 0.28, s * 0.09, s * 0.28); g.fillRect(x + s * 0.02, y - s * 0.28, s * 0.09, s * 0.28); }
const NAMES = ['קפה הפינה', 'סטייל', 'ספרים', 'בוטיק לילה', 'פרחים', 'בר השדרה', 'מאפייה', 'אופנה', 'מכולת', 'נעליים', 'משתלה', 'קוקטיילים'];
const lit = (tex, glow, alpha) => night(new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: glow, roughness: 0.25, transparent: alpha, alphaTest: alpha ? 0.15 : 0 }), { key: 'lit' + alpha });
const shopArt = lazy(() => ({ plane: new THREE.PlaneGeometry(1, 1), win: [0, 1, 2, 3, 4, 5].map((i) => lit(inside(i), 0.9, false)), sign: NAMES.map((t, i) => lit(pic(640, 112, (g, w, h) => { const c = '#' + NEON[i % 6].toString(16).padStart(6, '0'); g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 84px Arial'; g.lineJoin = 'round'; g.strokeStyle = c; g.lineWidth = 5; g.strokeText(t, w / 2, h / 2 + 4); g.globalAlpha = 1; g.fillStyle = '#ffe9c8'; g.fillText(t, w / 2, h / 2 + 4); }), 0.75, true)) }));
let front = null; export const openFronts = () => { front = { win: [[], [], [], [], [], []], sign: NAMES.map(() => []), face: {} }; };
export const closeFronts = (G) => { const A = shopArt(); for (const k of ['win', 'sign']) front[k].forEach((L, i) => L.length && rows(G, L, (l) => instances(A.plane, A[k][i], l, false), 120)); for (const [n, l] of Object.entries(front.face)) place(G, n, l, { far: 14 }); };
// x, y, z on the wall; the direction (cos a, -sin a) points into the building
export function shopAt(x, y, z, a, i, w) {
  const at = (u) => [x + u * Math.cos(a), z - u * Math.sin(a)], big = w > 7, W = big ? 8.4 : 6, n = front.win[i % 6], [X, Z] = at(-0.09), [U, V] = at(-0.355), lift = (i % 2) * 0.012, [p, q] = at(-0.1 - lift), k = w / W;
  n.push([X, y + 1.75, Z, a + PI / 2, w, 2.7]); front.sign[i % 12].push([U, y + 3.71, V, a + PI / 2, min(4.4, w * 0.7), min(4.4, w * 0.7) * 0.175]); const f = (big ? ['shopL', 'shopM', 'shopN'] : ['shopA', 'shopB', 'shopC'])[(i * 7 + (i >> 2)) % 3]; (front.face[f] ||= []).push([p, y, q, Math.atan2(-Math.cos(a), Math.sin(a)), k, 0.96, 1]);
}
