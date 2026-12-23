// Chapter 1 set: Kaplan plaza (y = 4), the rally stage, the ramp and the Ayalon highway (y = 0).
import * as THREE from 'three';
import { scene, ground, night, uber, onLayer, U, light, glow, spark, tier } from './engine.js';
import { kit, Kit, Blocks, instances, floor, rect, paint, panel, canvasTex, Pool } from './build.js';
import { palms, rnd, cloth, dress } from './city.js';
import { place } from './props.js';
import { openFronts, closeFronts, shopAt } from './shops.js';

const sin = Math.sin, cos = Math.cos, PI = Math.PI, G = new THREE.Group(); G.visible = false; scene.add(G);
export const kaplan = G, lamps = [];
const heb = (t, w, h, o = {}) => canvasTex(w, h, (g) => { g.fillStyle = o.bg || '#0a3fa8'; g.fillRect(0, 0, w, h); o.pre?.(g, w, h); g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; t.forEach(([s, y, px, c]) => { g.fillStyle = c || '#fff'; g.font = `900 ${px}px Arial`; g.fillText(s, w / 2, y * h, w * 0.92); }); });

// ---- ground
G.add(rect(ground.pave, 0, 2, 64, 56, 4), floor(ground.road, [[-6, 4, 30], [6, 4, 30], [6, 0, 46], [-6, 0, 46]]), rect(ground.road, 0, 60, 320, 28, 0), rect(ground.road, 0, -60, 90, 68, 3.99), rect(ground.pave, -150, 2, 236, 56, 3.97), rect(ground.pave, 150, 2, 236, 56, 3.97));
const P = []; for (const z of [48.5, 53.5, 58.5, 63.5, 68.5]) for (let j = -22; j < 22; j++) P.push([j * 6, z, z === 58.5 ? 6 : 3.1, 0.15, 0.004, z === 58.5 ? 0xffc23a : 0xf1f3fa]); P.push([0, 47.1, 300, 0.16, 0.004, 0xffb52e], [0, 70.6, 300, 0.16, 0.004, 0xffb52e]);
for (let i = 0; i < 15; i++) P.push([i * 3 - 21, 24.2, 1.5, 2.6, 4.004, 0xe9ebf2]); for (let i = 0; i < 13; i++) for (const q of [-1, 1]) P.push([q * 6.4, -10 + i * 3.15, 0.12, 1.9, 4.004, 0xf2d27a]); for (const [x, z] of [[-40, 51], [30, 56], [-12, 61], [44, 66]]) { const d = z < 58 ? 1 : -1; P.push([x, z, 2.6, 0.16, 0.004, 0xeef1f8]); for (const s of [1, -1]) P.push([x + d * 1.1, z + s * 0.28, 0.8, 0.15, 0.004, 0xeef1f8, d * s * 0.7]); }
G.add(paint(P, ground.paint));

// ---- built world
const steel = 0x5d667c, conc = 0x8b8a94;
G.add(kit((k) => {
  for (const q of [-1, 1]) {
    k.fence(q * 23, 4, -16, q * 23, 4, 29.6); k.fence(q * 6.15, 4, 29.6, q * 23, 4, 29.6); k.fence(q * 6.1, 4, 30, q * 6.1, 0.02, 46);
    // retaining wall with ribs and a lit coping
    k.box(q * 63, 1.95, 30.05, 114, 4.1, 0.5, conc, 0.9); for (let i = 0; i < 30; i++) k.box(q * (7.6 + i * 3.6), 1.95, 30.36, 0.34, 4.1, 0.22, 0x9a98a0, 0.9); k.box(q * 63, 4.06, 30.1, 114, 0.18, 0.78, 0xa8a6ad, 0.8); k.box(q * 63, 3.9, 30.38, 112, 0.05, 0.05, 0x3c86ff, 0.4, 0, 5);
    k.box(q * 6.15, 1.6, 38, 0.36, 4.6, 16, conc, 0.9); k.box(q * 56, -0.12, 38.3, 99, 0.2, 16.2, 0x22252e, 0.95); for (let i = 0; i < 26; i++) k.ball(q * (8.5 + (i * 3.7) % 88), 0.35, 33 + ((i * 5.3) % 11), 0.8 + 0.5 * sin(i), 0.5, 0.8, 0x24452f, 0.9, 0, 0, 8);
    for (let i = 0; i < 31; i++) k.rbox(q * 22.5, 4.12, -15 + i * 1.48, 0.42, 0.26, 1.45, 0.04, i % 2 ? 0xc8322c : 0xdfe3ea, 0.6);
    // highway overpass with beams, piers and a light strip
    k.rbox(36 * q, 4.1, 47, 1.7, 8.2, 2, 0.25, conc, 0.85); k.rbox(36 * q, 4.1, 71.4, 1.7, 8.2, 2, 0.25, conc, 0.85); k.rbox(36 * q, 8.6, 59, 7.4, 0.9, 58, 0.1, 0x9a99a2, 0.85); for (const s of [-2.6, -0.9, 0.9, 2.6]) k.box(36 * q + s, 7.9, 59, 0.5, 0.7, 56, 0x74747f, 0.9); for (const s of [-1, 1]) { k.box(36 * q + s * 3.6, 9.35, 59, 0.22, 0.75, 58, 0xa6a4ad, 0.8); k.box(36 * q + s * 3.73, 8.5, 59, 0.05, 0.1, 57, s * q < 0 ? 0x2f86ff : 0xff9a3c, 0.4, 0, 7); k.fence(36 * q + s * 3.6, 9.7, 33, 36 * q + s * 3.6, 9.7, 86); }
  }
  k.fence(-23, 4, -16, 23, 4, -16);
  // noise wall along the far side, barrier and planting
  for (let x = -110; x < 111; x += 5) { k.box(x, 1.75, 73.3, 4.94, 3.5, 0.45, 0x6b6a76, 0.9); k.box(x, 3.0, 73.02, 4.9, 0.1, 0.12, 0xb27f4f, 0.8); k.box(x, 1.2, 73.02, 4.4, 1.5, 0.1, x % 10 ? 0x5a5966 : 0x626170, 0.95); }
  k.geo(jersey(220).translate(0, 0, -71.7), 0xa7a9b4, 0.8); for (let x = -108; x < 109; x += 4) k.box(x, 0.62, 71.42, 0.16, 0.1, 0.03, 0xff7a28, 0.3, 0, 2.2); k.fence(-110, 3.5, 73.3, 110, 3.5, 73.3); k.box(0, 1.7, 88, 320, 3.4, 29, 0x1d2129, 0.95);
  // ramp portal
  for (const x of [-5.7, 5.7]) { k.rod(x, 3.9, 30, x, 10.3, 30, 0.14, steel, 0.4, 0.8, 0, 10); k.rod(x, 10.1, 30, x * 0.7, 10.1, 30, 0.09, steel); } for (const y of [9.7, 10.2]) k.rod(-5.7, y, 30, 5.7, y, 30, 0.07, steel); for (let i = 0; i < 12; i++) k.rod(-5.7 + i * 0.95, i % 2 ? 9.7 : 10.2, 30, -4.75 + i * 0.95, i % 2 ? 10.2 : 9.7, 30, 0.035, steel);
  // highway gantry
  for (const z of [46.2, 72]) k.rod(-22, 0, z, -22, 8.2, z, 0.2, steel, 0.4, 0.8, 0, 10); for (const y of [7.3, 8.1]) for (const d of [-0.35, 0.35]) k.rod(-22 + d, y, 46.2, -22 + d, y, 72, 0.07, steel); for (let i = 0; i < 26; i++) k.rod(-21.65, i % 2 ? 7.3 : 8.1, 46.2 + i, -21.65, i % 2 ? 8.1 : 7.3, 47.2 + i, 0.035, steel);
}));
function jersey(L) { const s = new THREE.Shape(); s.moveTo(-0.32, 0); s.lineTo(-0.32, 0.09); s.lineTo(-0.17, 0.32); s.lineTo(-0.1, 0.86); s.lineTo(0.1, 0.86); s.lineTo(0.17, 0.32); s.lineTo(0.32, 0.09); s.lineTo(0.32, 0); const g = new THREE.ExtrudeGeometry(s, { depth: L, bevelEnabled: false }); g.rotateY(PI / 2); g.translate(-L / 2, 0, 0); return g; }

// ---- street furniture and shops
{ const T = {}, put = (n, ...a) => (T[n] ||= []).push(a); openFronts();
  for (const q of [-1, 1]) { const f = -q * PI / 2;
    for (const z of [-9, 2, 13]) { put('bench', q * 20.5, 4, z, f); put('bin', q * 20.5, 4, z + 1.7, f); put('planter', q * 21.3, 4, z + 4.6, f); }
    for (let i = 0; i < 5; i++) put('jersey', q * (8.2 + i * 3.1), 4, 28.8); for (let i = 0; i < 9; i++) put('bollard', q * 23.6, 4, -14 + i * 4.6);
    for (let i = 0; i < 6; i++) { const z = -17 + i * 8.6; shopAt(q * 32, 4, z, q > 0 ? 0 : PI, i + (q > 0 ? 6 : 0), 8); if (i % 2) put('cafe', q * 30.3, 4, z - 2.2, i); else put('planter', q * 30.6, 4, z + 3.6, f); if (i % 3 === 1) put('cabinet', q * 31.2, 4, z + 4.3, f); if (i % 3 === 2) put('bottles', q * 30.8, 4, z + 4.3, f); }
    put('kiosk', q * 26.6, 4, 20.5); put('busstop', q * 26.6, 4, -6, f); put('hydrant', q * 24.6, 4, 9); put('bike', q * 24.8, 4, 3, 0.4); put('scooter', q * 24.8, 4, 4.1, 0.6); put('scooter', q * 24.7, 4, 5.1, 0.5); }
  for (const [n, l] of Object.entries(T)) place(G, n, l); closeFronts(G); }
// ---- signs
G.add(panel(heb([['איילון', 0.36, 120], ['Ayalon Hwy 20', 0.68, 48], ['↓', 0.88, 60, '#ffd23f']], 720, 260, { pre: (g, w, h) => { g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20); } }), 5.6, 1.95, 0, 8.6, 29.8, 0, { glow: 0.42 }));
for (const [z, t, e] of [[52, 'איילון דרום', 'Ayalon South'], [65.5, 'חיפה', 'Haifa  ·  נתניה']]) for (const q of [1, -1]) G.add(panel(heb([[t, 0.36, 92], [e, 0.74, 46]], 640, 250, { bg: '#0b6b45', pre: (g, w, h) => { g.strokeStyle = '#fff'; g.lineWidth = 7; g.strokeRect(9, 9, w - 18, h - 18); } }), 6.4, 2.5, -22 - q * 0.5, 7.7, z, q * PI / 2, { glow: 0.35 }));
// ---- buildings around the square
{ const b = new Blocks(), C = [0xb9b2a8, 0x9aa3b4, 0xc4b59c, 0x8a90a0, 0xad9f97]; for (const q of [-1, 1]) for (let i = 0; i < 6; i++) { const z = -17 + i * 8.6, h = 15 + rnd() * 22; b.box(q * (32 + 8), z, 16, 8.5, 8.2, 4 + h, i % 3 === 1 ? 2 : 0, C[(i + (q > 0 ? 2 : 0)) % 5], rnd()); b.box(q * 40.1, z, 15.8, 8.4, 4, 8.2, 0, 0x2c3038, 0.1); }
  for (let i = 0; i < 9; i++) for (const q of [-1, 1]) b.box(q * (20 + rnd() * 3), -32 - i * 13, 22, 12, 4, 16 + rnd() * 30, i % 3 === 0 ? 1 : 0, C[i % 5], rnd()); for (let i = 0; i < 15; i++) b.box(-118 + i * 17 + rnd() * 3, 112 + rnd() * 16, 14.5, 14, 3, 18 + rnd() * 34, i % 3 === 2 ? 1 : i % 2 ? 0 : 2, C[i % 5], rnd()); for (const q of [-1, 1]) for (let i = 0; i < 5; i++) b.box(q * (58 + i * 15), 20 - rnd() * 5, 13, 14, 4, 18 + rnd() * 26, i % 2 ? 0 : 1, C[i % 5], rnd()); G.add(b.build()); dress(G, b, (w) => w.y0 >= 3 && ((Math.abs(w.x) < 34 && Math.abs(w.X) < 34 && w.z > -30 && w.nx * w.x < -0.5) || (w.z < -26 && Math.abs(w.x) < 14 && w.nx * w.x < -0.5) || (w.nz < -0.9 && w.z > 90 && Math.abs(w.x) < 75))); }
// ---- palms and lamps
{ const t = []; for (const q of [-1, 1]) { for (let i = 0; i < 5; i++) t.push([q * 19, 4, -9 + i * 10, rnd() * 6, 0.95 + rnd() * 0.2], [q * 28.5, 4, -14 + i * 10, rnd() * 6, 0.9 + rnd() * 0.25]); } for (let j = 0; j < 34; j++) t.push([-82 + 5 * j, 3.4, 77 + rnd() * 6, rnd() * 6, 0.75 + rnd() * 0.35]); for (const q of [-1, 1]) for (let i = 0; i < 6; i++) t.push([q * (12 + i * 12), -0.1, 36 + rnd() * 6, rnd() * 6, 0.8 + rnd() * 0.2]); G.add(palms(t));
  const L = []; const lamp = (x, y, z, k) => { lamps.push([x, y, z, k]); L.push([x, y, z, k > 0 ? 0 : PI]); }; for (const q of [-1, 1]) { for (let i = 0; i < 5; i++) { lamp(q * 21, 4, -13 + i * 10, -q); if (i !== 2 || q > 0) lamp(q * 12.6, 4, -18 + i * 11.4, -q); } for (let i = 0; i < 3; i++) lamp(q * 5.85, (46 - (31 + i * 6.6)) / 4, 31 + i * 6.6, -q); for (let j = 0; j < 6; j++) lamp(q * (7 + j * 15), 0, 72.6, -q); } place(G, 'lamp', L); }

// ---- the stage
const SX = -6.3, SY = 5.58, SZ = 5.6;
const truss = (k, x, y, z, X, Y, Z) => { const v = [X - x, Y - y, Z - z], L = Math.hypot(...v), up = Math.abs(v[1]) > L * 0.5, o = up ? [[0.16, 0, 0.16], [-0.16, 0, 0.16], [0.16, 0, -0.16], [-0.16, 0, -0.16]] : [[0, 0.16, 0.16], [0, -0.16, 0.16], [0, 0.16, -0.16], [0, -0.16, -0.16]]; for (const [a, b, c] of o) k.rod(x + a, y + b, z + c, X + a, Y + b, Z + c, 0.028, 0xb9c1d0, 0.3, 0.9, 0, 6); const n = Math.round(L / 0.42); for (let i = 0; i < n; i++) { const t = i / n, u = (i + 1) / n, A = o[i % 4], B = o[[1, 3, 0, 2][i % 4]]; k.rod(x + v[0] * t + A[0], y + v[1] * t + A[1], z + v[2] * t + A[2], x + v[0] * u + B[0], y + v[1] * u + B[1], z + v[2] * u + B[2], 0.016, 0x9aa3b5, 0.3, 0.9, 0, 5); } };
G.add(kit((k) => k.at(SX, SY, SZ, 0, 0, 0, 1, () => {
  k.rbox(0, -0.82, 0, 12.7, 1.5, 4.6, 0.04, 0x141824, 0.7); k.box(0, -0.04, 0, 12.8, 0.1, 4.7, 0x2c313c, 0.35, 0.2); k.box(0, -0.03, -2.37, 12.8, 0.07, 0.05, 0x3f8dff, 0.4, 0, 8); for (let i = 0; i < 16; i++) k.box(-5.9 + i * 0.787, -0.85, -2.31, 0.04, 1.4, 0.03, 0x2b3346, 0.5, 0.5);
  for (const q of [-1, 1]) { truss(k, q * 6.15, -1.5, 0.4, q * 6.15, 5.6, 0.4); truss(k, q * 6.15, -1.5, 2.3, q * 6.15, 5.6, 2.3);  }
  truss(k, -6.15, 5.45, 0.4, 6.15, 5.45, 0.4); truss(k, -6.15, 5.45, 2.3, 6.15, 5.45, 2.3); k.rbox(0, 5.85, 1.35, 13.2, 0.1, 3.2, 0.04, 0x11141d, 0.8); k.rbox(0, 2.5, 2.15, 10.9, 4.5, 0.25, 0.05, 0x0c0e14, 0.6);
  for (let i = 0; i < 5; i++) k.rbox(6.9 + i * 0.3, -0.35 - i * 0.28, 1.2, 0.34, 0.1, 1.5, 0.02, 0x39404e, 0.5, 0.5);
})));
{ const at = (n, ...l) => place(G, n, l.map(([x, y, z, r = PI, ...e]) => [SX + x, SY + y, SZ + z, r, ...e]), { far: 40 }), A = [], B = []; for (let i = 0; i < 12; i++) (i % 3 ? B : A).push([-5.5 + i, 5.24, 0.3]);
  at('mover', ...A); at('moverB', ...B); at('array', [-5.1, 5.2, -0.9], [5.1, 5.2, -0.9]); at('podium', [0, 0, -1.55]); at('wedge', [-2.1, 0.01, -1.95, 0], [2.1, 0.01, -1.95, 0], [-3.6, 0.01, -1.95, 0], [3.6, 0.01, -1.95, 0]);
  at('sub', ...[-1, 1].flatMap((q) => [0, 1, 2].map((j) => [q * (3.45 + j * 1.06), -1.56, -2.85]))); }
const led = canvasTex(1200, 480, (g, w, h) => { const l = g.createLinearGradient(0, 0, w, h); l.addColorStop(0, '#0a2d8c'); l.addColorStop(0.5, '#1757d6'); l.addColorStop(1, '#0a2470'); g.fillStyle = l; g.fillRect(0, 0, w, h); g.globalAlpha = 0.16; g.fillStyle = '#9fd0ff'; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(w / 2, h * 1.2); g.lineTo(w * (i / 8) * 1.4 - w * 0.2, -40); g.lineTo(w * (i / 8) * 1.4 - w * 0.13, -40); g.fill(); } g.globalAlpha = 1; g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#001040'; g.shadowBlur = 18; g.fillStyle = '#fff'; g.font = '900 230px Arial'; g.fillText('קפלן', w / 2, h * 0.36); g.fillStyle = '#ffd230'; g.font = '900 108px Arial'; g.fillText('נגד ממשלת ההונאה', w / 2, h * 0.79, w * 0.92); });
const ledM = new THREE.MeshStandardMaterial({ color: 0x05070c, roughness: 0.4, emissive: 0xffffff, emissiveMap: led, emissiveIntensity: 1.15 }); night(ledM, { key: 'led', frag: (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n { vec2 g=fract(vEmissiveMapUv*vec2(300.,120.)); float far=clamp(fwidth(vEmissiveMapUv.x)*300.,0.,1.); totalEmissiveRadiance*=mix(.45+.9*smoothstep(.5,.15,length(g-.5)),.75,far)*(1.+.5*exp(-pow(fract(vEmissiveMapUv.x*.5+vEmissiveMapUv.y*.16-uT*.12)-.5,2.)*260.)); }'); } });
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 4.2), ledM); m.position.set(SX, SY + 2.55, -(SZ + 1.99)); m.rotation.y = 0; G.add(m); }
G.add(panel(heb([['דמוקרטיה', 0.54, 150, '#ffde46']], 1000, 190, { bg: '#0d1d52' }), 8, 1.1, SX, SY - 0.85, SZ - 2.36, 0, { glow: 0.45 }));
// beams: additive cones with a soft falloff
export const beamM = new THREE.ShaderMaterial({ uniforms: { ...U }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: 'varying float v; varying vec3 c; varying vec3 n; varying vec3 e; void main(){ v=uv.y; c=instanceColor; vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.); n=normalize((modelViewMatrix*instanceMatrix*vec4(normal.x,0.,normal.z,0.)).xyz); e=normalize(-p.xyz); gl_Position=projectionMatrix*p; }', fragmentShader: 'varying float v; varying vec3 c,n,e; void main(){ float f=pow(abs(dot(normalize(n),normalize(e))),2.2); gl_FragColor=vec4(c*f*pow(clamp(v,0.,1.),2.4)*.5,1.); }' });
const beams = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 1, 1, 20, 1, true).translate(0, -0.5, 0), beamM, 14); beams.frustumCulled = false; beams.layers.set(2); beams.setColorAt(0, new THREE.Color()); G.add(beams);
const bo = new THREE.Object3D(), bc = new THREE.Color();
export function stageLights(t) {
  for (let i = 0; i < 14; i++) { const sky = i >= 10, j = i - 10; if (!sky) { const x = SX - 4.95 + i * 1.1; bo.position.set(x, SY + 4.9, -(SZ + 0.25)); bo.rotation.set(-0.75 + 0.25 * sin(t * 0.9 + i), 0, 0.42 * sin(t * 0.7 + i * 1.7)); bo.scale.set(1.5, 8, 1.5); bc.set(i % 3 ? 0x2f6bff : 0xffc98a).multiplyScalar(0.42); } else { bo.position.set(SX + (j < 2 ? -6 : 6), SY + 5.6, -(SZ + 1.2)); bo.rotation.set(PI + 0.35 * sin(t * 0.3 + j * 2) + 0.3, 0, 0.6 * sin(t * 0.37 + j * 1.9)); bo.scale.set(2.6, 46, 2.6); bc.set(j % 2 ? 0x5b8cff : 0xff7a4a).multiplyScalar(0.3); } bo.updateMatrix(); beams.setMatrixAt(i, bo.matrix); beams.setColorAt(i, bc); } beams.instanceMatrix.needsUpdate = beams.instanceColor.needsUpdate = true;
  for (let i = 0; i < 5; i++) light(SX - 4.4 + i * 2.2 + 1.5 * sin(t * 0.7 + i * 1.7), SZ - 5.5 + 1.2 * sin(t * 0.9 + i), 3.4, 3.6, i % 2 ? 30 : 108, i % 2 ? 66 : 74, i % 2 ? 190 : 50); light(SX, SZ - 1, 7.5, 4, 70, 92, 168); light(SX, SZ - 1.2, 2.2, 1.6, 120, 112, 96);
  for (const q of [-1, 1]) cloth(SX + q * 4, SY, SZ + 0.5, 3.38, q > 0 ? 0 : PI, 'israel', 1.24, 1.4); for (let i = 0; i < 12; i++) glow(SX - 5.5 + i, SY + 4.85, SZ + 0.12, 0.9, i % 3 ? '70,140,255' : '255,226,180', 0.5);
}
export function streetLights(vis) { for (const [x, y, z, k] of lamps) { const X = x + 1.36 * k, q = Math.abs(x) < 7 && z > 30 ? 0.36 : 1; light(X, z, 7.5, 8, 92 * q, 56 * q, 22 * q); if (vis(X, y + 5, z, 6)) { glow(X, y + 6.2, z, 1.7, '255,172,84', 0.5); } } for (const q of [-1, 1]) { for (let i = 0; i < 6; i++) { const c = [[92, 62, 34], [38, 62, 92], [96, 80, 52], [92, 40, 60], [44, 92, 66], [96, 66, 34]][i]; light(q * 28.5, -17 + i * 8.6, 6, 5.5, ...c); } for (const s of [-1, 1]) light(36 * q + s * 4.2, 59, 4.5, 16, s * q < 0 ? 16 : 70, s * q < 0 ? 46 : 42, s * q < 0 ? 110 : 18); light(q * 40, 33, 38, 3.2, 12, 34, 92); } }
export const boards = null;
