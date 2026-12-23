// Worlds of chapters 2-5, built once when a chapter is first opened: avenue, arena, street run, city-to-desert chase.
// Also the moving props those chapters share: bikes, dogs, helicopters, barriers, ramps, gloves.
import * as THREE from 'three';
import { scene, ground, night, uber, tier } from './engine.js';
import { kit, Blocks, instances, rect, paint, panel, canvasTex, Pool } from './build.js';
import { palms, rnd, dress } from './city.js';
import { PropPool, place } from './props.js';
import { rows, openFronts, closeFronts, shopAt } from './shops.js';
import { beamM } from './kaplan.js';
import { meshSDF, smin, smax, ell, cap } from './sdf.js';

const { sin, cos, PI, abs, min, max, atan2, hypot } = Math;
const WALL = [0xb9b2a8, 0x9aa3b4, 0xc4b59c, 0x8a90a0, 0xad9f97];
const lazy = (f) => { let v; return () => (v ||= f()); };
const text = (w, h, bg, lines, o = {}) => canvasTex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); o.pre?.(g, w, h); g.direction = o.ltr ? 'ltr' : 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [s, y, px, c] of lines) { g.fillStyle = c || '#fff'; g.font = `900 ${px}px Arial`; g.fillText(s, w / 2, y * h, w * 0.94); } });

// strip that follows a centre line: offsets a..b metres to the side
function ribbon(mat, f, z0, z1, a, b, y, step = 3, col = 0xffffff) {
  const P = [], K = [], I = [], N = [], c = new THREE.Color(col); let n = 0;
  for (let z = z0; z <= z1 + 0.01; z += step, n++) { const m = f(z); for (const o of [a, b]) { P.push(m + o, y, -z); N.push(0, 1, 0); K.push(c.r, c.g, c.b); } if (n) { const i = n * 2; I.push(i - 2, i - 1, i, i, i - 1, i + 1); } }
  return strip(mat, P, N, K, I);
}
function strip(mat, P, N, K, I, normals) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); if (N) g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); if (normals) g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.layers.set(1); return m; }
function dashes(f, z0, z1, every, len, off, w, y, col) { const P = [], N = [], K = [], I = [], c = new THREE.Color(col); for (let z = z0; z < z1; z += every) { const b = P.length / 3; for (const u of [z, z + len]) for (const s of [-1, 1]) { P.push(f(u) + off + (s * w) / 2, y, -u); N.push(0, 1, 0); K.push(c.r, c.g, c.b); } I.push(b, b + 1, b + 2, b + 2, b + 1, b + 3); } return strip(ground.paint, P, N, K, I); }

function avenue(G) {
  openFronts(); const road = ground.road, P = [], J = [19, 48, 77, 106]; G.add(rect(road, 0, 66, 260, 400, -0.02));
  const b = new Blocks(), pl = [], lm = [], T = {}, put = (n, ...a) => (T[n] ||= []).push(a);
  for (let i = -3; i < 9; i++) G.add(kit((k) => {
    for (const q of [-1, 1]) { const z = 4.5 + i * 29;
      G.add(rect(ground.pave, q * 35, z, 50, 16, 0.14)); for (let j = 0; j < 16; j++) k.box(q * 10.05, 0.07, z - 7.5 + j, 0.26, 0.2, 0.98, j % 2 ? 0xc8322c : 0xdfe3ea, 0.6); for (const s of [-1, 1]) k.box(q * 35, 0.06, z + s * 8, 50, 0.18, 0.2, 0xa9abb5, 0.8);
      for (let j = 0; j < 4; j++) { const h = 12 + rnd() * 22; b.box(q * (20.4 + j * 11.4), z, 11, 13.6, 3.6, h, (i + j) % 3 === 0 ? 1 : (i + j) % 3 === 1 ? 2 : 0, WALL[(i + j + 9) % 5], rnd()); b.box(q * (20.5 + j * 11.4), z, 10.8, 13.4, 0.1, 3.6, 0, 0x2c3038, 0.1); k.rbox(q * (20.4 + j * 11.4), h + 0.1, z, 11.3, 0.35, 13.9, 0.05, 0x70747f, 0.8); }
      for (const s of [-1, 1]) shopAt(q * 15, 0.14, z + s * 3.3, q > 0 ? 0 : PI, i * 2 + (s > 0 ? 1 : 0) + (q > 0 ? 24 : 29), 6);
      for (const s of [-1, 1]) for (let j = 0; j < 2; j++) shopAt(q * (20.4 + j * 11.4), 0.14, z + s * 6.81, s * PI / 2, i * 3 + j * 5 + (s > 0 ? 1 : 0) + (q > 0 ? 31 : 38), 8.4);
      const f = -q * PI / 2, n = (i + 3) * 2 + (q > 0 ? 1 : 0); for (const s of [-1, 1]) { put('bin', q * 12.9, 0.14, z + s * 7, f); put('bench', q * 13.0, 0.14, z + s * 1.45, f); put('bollard', q * 10.5, 0.14, z + s * 7.6); put('bollard', q * 10.5, 0.14, z + s * 6.4); }
      put(n % 3 ? 'cafe' : 'planter', q * 13.9, 0.14, z + (n % 2 ? 5.6 : -5.5), n % 3 ? n : f); if (n % 2) put('bottles', q * 13.6, 0.14, z - 7.1 * (n % 4 === 1 ? 1 : -1), f); else put('cabinet', q * 14.3, 0.14, z + 7.3, f); put('hydrant', q * 11.0, 0.14, z - 7.4); put(n % 2 ? 'scooter' : 'bike', q * 12.7, 0.14, z + 0.1, f + 0.7, 1);
      pl.push([q * 13, 0.14, z + 3.6, rnd() * 6, 0.9 + rnd() * 0.2], [q * 13, 0.14, z - 3.6, rnd() * 6, 0.9 + rnd() * 0.2]); lm.push([q * 10.7, 0.14, z, q > 0 ? PI : 0]); }
  }));
  for (const z of J) for (const q of [-1, 1]) for (const e of [-1, 1]) put('signal', q * 10.6, 0, z + 6.7 * e, q > 0 ? 0 : PI);
  G.add(kit((k) => {
    for (const [z, c] of [[0, 0x2f78ff], [77, 0xff2746]]) { // team camps
      k.geo(new THREE.RingGeometry(3.45, 3.8, 64).rotateX(-PI / 2).translate(0, 0.012, -z), c, 0.4, 0, 2.2); k.geo(new THREE.RingGeometry(3.95, 4.02, 64).rotateX(-PI / 2).translate(0, 0.012, -z), c, 0.4, 0, 1.4);
      for (const q of [-1, 1]) { k.rbox(4.05 * q, 0.24, z, 0.9, 0.48, 0.9, 0.06, 0x171b26, 0.5, 0.4); for (const [a, e] of [[-0.16, -0.16], [0.16, -0.16], [-0.16, 0.16], [0.16, 0.16]]) k.rod(4.05 * q + a, 0.4, z + e, 4.05 * q + a, 4.5, z + e, 0.03, 0xb9c1d0, 0.3, 0.9, 0, 6); for (let j = 0; j < 10; j++) k.rod(4.05 * q - 0.16, 0.5 + j * 0.4, z - 0.16, 4.05 * q + 0.16, 0.9 + j * 0.4, z - 0.16, 0.016, 0x9aa3b5, 0.3, 0.9, 0, 5); k.box(4.05 * q, 2.4, z - 0.2, 0.08, 3.7, 0.04, c, 0.3, 0, 4); k.box(4.05 * q, 2.4, z + 0.2, 0.08, 3.7, 0.04, c, 0.3, 0, 4); }
      for (const a of [-0.16, 0.16]) for (const y of [4.3, 4.62]) k.rod(-4.2, y, z + a, 4.2, y, z + a, 0.03, 0xb9c1d0, 0.3, 0.9, 0, 6); k.box(0, 4.46, z, 7.6, 0.1, 0.1, c, 0.3, 0, 5); k.rod(c === 0x2f78ff ? -1.07 : 1.07, 0, z, c === 0x2f78ff ? -1.07 : 1.07, 0.3, z, 0.34, 0x1c2230, 0.4, 0.6, 0, 20, 0.22); }
  }));
  for (let z = -60; z < 220; z += 5) P.push([0, z, 0.15, 2.8, -0.016, 0xf1f3fa]); for (const z of J) { for (const s of [-1, 1]) { for (let i = 0; i < 17; i++) P.push([(i - 8) * 1.14, z + 4.9 * s, 0.6, 2.3, -0.015, 0xeef0f6]); for (const q of [-1, 1]) P.push([q * 4.9, z + s * 6.9, 8.6, 0.32, -0.015, 0xeef0f6]); } for (let i = 0; i < 12; i++) for (const q of [-1, 1]) P.push([q * (12 + i * 4), z, 2.5, 0.14, -0.015, 0xf1f3fa]); }
  closeFronts(G); G.add(paint(P, ground.paint), b.build()); rows(G, pl, (l) => palms(l)); place(G, 'lamp', lm); for (const [n, l] of Object.entries(T)) place(G, n, l); dress(G, b, (w) => w.y0 > 3 && Math.abs(w.x) < 28 && Math.abs(w.X) < 28 && w.nx * w.x < 0.01);
  for (const [z, t, c] of [[0, 'כחולים', '#1746b8'], [77, 'אדומים', '#b5162c']]) for (const s of [0, PI]) G.add(panel(text(512, 110, c, [[t, 0.55, 88]]), 3.1, 0.66, 0, 5.05, z + (s ? 0.06 : -0.06), s, { glow: 0.9 }));
}

function arena(G) {
  G.add(rect(ground.mat, 0, -3.9, 10.6, 14, 0), rect(ground.pave, 0, 8, 90, 50, -1.1));
  const ring = canvasTex(1024, 1024, (g) => { g.clearRect(0, 0, 1024, 1024); g.strokeStyle = '#a87a1c'; g.lineWidth = 16; g.beginPath(); g.arc(512, 512, 480, 0, 7); g.stroke(); g.lineWidth = 5; g.beginPath(); g.arc(512, 512, 450, 0, 7); g.stroke(); g.fillStyle = '#b98a20'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 170px Arial'; g.fillText('AYALON', 512, 470); g.fillStyle = '#8f9ab5'; g.font = '900 82px Arial'; g.fillText('FIGHT NIGHT', 512, 610); });
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 4.3).rotateX(-PI / 2), night(new THREE.MeshStandardMaterial({ map: ring, transparent: true, roughness: 0.55, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), { key: 'logo', ground: false })); logo.position.y = 0.004; logo.receiveShadow = true; logo.layers.set(1); G.add(logo);
  G.add(kit((k) => {
    k.rbox(0, -0.6, -3.9, 10.9, 1.16, 14.3, 0.05, 0x10182c, 0.7); 
    for (let r = 0; r < 5; r++) { k.rbox(0, -1.1 + (r * 0.45) / 2 + 0.1, 5.2 + r * 1.25, 26, 0.25 + r * 0.45, 1.24, 0.03, 0x2a3040, 0.8); k.box(0, -0.87 + r * 0.45, 4.6 + r * 1.25, 26, 0.04, 0.04, r % 2 ? 0xff7a2f : 0x2f86ff, 0.4, 0, 1.6); }
    k.fence(-13, -1.1, 4.1, 13, -1.1, 4.1);
    const T = (x, y, z, X, Y, Z) => { const n = Math.round(hypot(X - x, Y - y, Z - z) / 0.5), up = abs(Y - y) > 1; const o = up ? [[0.17, 0, 0.17], [-0.17, 0, 0.17], [-0.17, 0, -0.17], [0.17, 0, -0.17]] : [[0, 0.17, 0.17], [0, -0.17, 0.17], [0, -0.17, -0.17], [0, 0.17, -0.17]], L = (t, a) => [x + (X - x) * t + a[0], y + (Y - y) * t + a[1], z + (Z - z) * t + a[2]]; for (const a of o) k.rod(...L(0, a), ...L(1, a), 0.03, 0xb9c1d0, 0.3, 0.9, 0, 6); for (let i = 0; i < n; i++) k.rod(...L(i / n, o[i % 4]), ...L((i + 1) / n, o[(i + 1) % 4]), 0.016, 0x9aa3b5, 0.3, 0.9, 0, 5); };
    for (const s of [-1, 1]) T(s * 9.4, -1.1, 11.6, s * 9.4, 7.4, 11.6); T(-9.4, 7.2, 11.6, 9.4, 7.2, 11.6); T(-9.4, 6.4, 3.6, 9.4, 6.4, 3.6); for (const s of [-1, 1]) T(s * 9.2, 6.4, 3.6, s * 9.2, 7.2, 11.6);
    k.rbox(0, 5.05, 11.75, 16.8, 3.9, 0.3, 0.05, 0x0c0e14, 0.6);
  }));
  const put = (n, ...l) => place(G, n, l, { far: 60 }), A = [], B2 = []; for (let i = 0; i < 12; i++) (i % 2 ? B2 : A).push([-8.2 + i * 1.49, 6.28, 3.6, PI]); put('mover', ...A); put('moverB', ...B2);
  put('postB', [-4.95, 0, 2.7]); put('postR', [4.95, 0, 2.7]); ['ropeB', 'ropeW', 'ropeR'].forEach((n, j) => { const y = 0.48 + j * 0.46; put(n, [4.65, y, 2.7], [4.95, y, 2.42, -PI / 2], [-4.95, y, 2.42, -PI / 2]); }); put('ropetie', [-2.4, 0, 2.7], [0, 0, 2.7], [2.4, 0, 2.7], [-4.95, 0, 0.2, PI / 2], [4.95, 0, 0.2, PI / 2]);
  put('apron', [0, 0, 3.24]); put('stool', [-4.3, 0, 2.0], [4.3, 0, 2.0]); put('array', [-8.3, 5.9, 4.2, PI], [8.3, 5.9, 4.2, PI]); put('camera', [-6.6, -1.1, 3.1, 2.4], [6.6, -1.1, 3.1, -2.4]); put('steps', [-6.9, -1.1, 1.2, -PI / 2]); put('sub', [-7.6, -1.1, 3.4, PI], [7.6, -1.1, 3.4, PI], [-8.65, -1.1, 3.4, PI], [8.65, -1.1, 3.4, PI]);
  const led = text(1400, 320, '#0b1030', [['AYALON', 0.36, 190, '#ffd232'], ['FIGHT NIGHT', 0.81, 96, '#ffffff']], { ltr: 1, pre: (g, w, h) => { const l = g.createLinearGradient(0, 0, w, 0); l.addColorStop(0, '#0f3fb0'); l.addColorStop(0.5, '#150a30'); l.addColorStop(1, '#b01c2c'); g.fillStyle = l; g.fillRect(0, 0, w, h); g.globalAlpha = 0.14; g.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(i * 100 - 40, 0); g.lineTo(i * 100, 0); g.lineTo(i * 100 - 90, h); g.lineTo(i * 100 - 130, h); g.fill(); } g.globalAlpha = 1; } }); G.add(panel(led, 16.2, 3.6, 0, 5.05, 11.55, 0, { glow: 0.42 }));
  const n = 10, B = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 1, 1, 20, 1, true).translate(0, -0.5, 0), beamM, n), o = new THREE.Object3D(); B.frustumCulled = false; B.layers.set(2); for (let i = 0; i < n; i++) { const x = -7.4 + i * 1.65; o.position.set(x, 5.95, -3.45); o.rotation.set(-0.25 - 0.12 * (i % 3), 0, -x * 0.09); o.scale.set(1.5, 7.6, 1.5); o.updateMatrix(); B.setMatrixAt(i, o.matrix); B.setColorAt(i, new THREE.Color(i % 2 ? 0x2f6bff : 0xffb070).multiplyScalar(0.3)); } G.add(B);
  const b = new Blocks(); for (let i = 0; i < 13; i++) b.box(-66 + i * 11, 48 + rnd() * 12, 10, 10, -1, 10 + rnd() * 20, i % 3, WALL[i % 5], rnd()); G.add(b.build()); dress(G, b, (w) => w.nz < -0.5 && Math.abs(w.x) < 40, { far: 0, cast: false });
}

// street that follows f(z); from `sand` on it becomes a desert track
function route(G, f, z0, end, sand) {
  const last = end + 130, city = min(sand, last), yawAt = (z) => atan2(f(z + 2) - f(z - 2), 4);
  for (let z = z0; z < city; z += 60) { const e = min(city, z + 60); G.add(ribbon(ground.road, f, z, e, -9, 9, 0, 2), ribbon(ground.pave, f, z, e, -15.5, -9.1, 0.14, 2), ribbon(ground.pave, f, z, e, 9.1, 15.5, 0.14, 2), ribbon(ground.road, f, z, e, -120, -15.4, 0.1, 4), ribbon(ground.road, f, z, e, 15.4, 120, 0.1, 4)); }
  for (const q of [-1, 1]) G.add(ribbon(ground.paint, f, z0, city, q * 7.33 - 0.07, q * 7.33 + 0.07, 0.004, 2, 0xf1f3fa)); G.add(dashes(f, z0, city, 5, 2.6, 0, 0.15, 0.004, 0xf1f3fa));
  openFronts(); const b = new Blocks(), pl = [], lm = [], T = {}, put = (n, ...a) => (T[n] ||= []).push(a);
  for (let Z = z0, j = 0; Z < city; Z += 60) G.add(kit((k) => {
    for (let z = Z; z < min(city, Z + 60); z += 1.5) { const a = yawAt(z); for (const q of [-1, 1]) k.at(f(z) + q * 9.1, 0.08, z, a, 0, 0, 1, () => k.box(0, 0, 0, 0.26, 0.2, 1.5 / cos(a) + 0.02, Math.round(z / 1.5) % 2 ? 0xdfe3ea : 0xc8322c, 0.6)); }
    for (let z = Z; z < min(city, Z + 60); z += 10, j++) for (const q of [-1, 1]) { const a = yawAt(z), x = f(z), d = 10.3 / cos(a) + 0.4, h = 11 + rnd() * (j % 4 === 0 ? 26 : 14), pt = (u, v) => [x + q * 20.6 + u * cos(a) + v * sin(a), z + v * cos(a) - u * sin(a)], box = (w, e, y0, y1, s, c) => b.prism([pt(-w / 2, -e / 2), pt(w / 2, -e / 2), pt(w / 2, e / 2), pt(-w / 2, e / 2)], y0, y1, s, c, rnd());
      box(10, d, 3.7, h, (j + (q > 0 ? 1 : 0)) % 3, WALL[(j + (q > 0 ? 2 : 0)) % 5]); box(9.8, d, 0.1, 3.7, 0, 0x2c3038); const s = pt(-q * 5.05, 0); shopAt(s[0], 0.14, s[1], a + (q > 0 ? 0 : PI), j * 5 + (q > 0 ? 3 : 12), min(8.4, d - 1.4));
      pl.push([x + q * 12.1, 0.14, z + 4, rnd() * 6, 0.85 + rnd() * 0.25]); if (j % 2 === 0) lm.push([x + q * 9.9, 0.14, z, q > 0 ? PI : 0]);
      const F = a - q * PI / 2, n = j * 2 + (q > 0 ? 1 : 0), at = (name, u, v, r = F) => { const p = pt(-q * (20.6 - u), v); put(name, p[0], 0.14, p[1], r); };
      at('bin', 12.6, -4.4); if (n % 3 === 0) at('bench', 13.2, 0.6); if (n % 3 === 1) at('cafe', 13.7, -1.8, n); if (n % 4 === 1) at('planter', 13.9, 4.6); if (n % 7 === 3) at('busstop', 12.9, 0); if (n % 5 === 2) at('bottles', 13.5, -4.0); if (n % 6 === 4) at('cabinet', 14.6, 4.7); if (n % 4 === 2) at('hydrant', 11.0, 1.9); if (n % 2) at(n % 4 === 1 ? 'scooter' : 'bike', 12.3, 1.6, F + 0.8); for (const v of [-1.5, 3.4]) at('bollard', 9.75, v); }
  }));
  closeFronts(G); G.add(b.build()); rows(G, pl, (l) => palms(l, tier.name !== 'low')); place(G, 'lamp', lm); for (const [n, l] of Object.entries(T)) place(G, n, l); dress(G, b, (w) => { const m = f((w.z + w.Z) / 2); return w.y0 > 3 && w.nx * ((w.x + w.X) / 2 - m) < -0.5; });
  if (sand < last) desert(G, f, sand, last, yawAt);
  // chevrons on sharp bends
  G.add(kit((k) => { for (let z = z0 + 30; z < end; z += 10) for (const q of [-1, 1]) if ((f(z + 11) - f(z)) * q < -3.55) k.at(f(z) + q * 8.9, 0, z, 0, 0, 0, 1, () => { for (const v of [-0.6, 0.6]) k.rod(v, 0, 0, v, 1.1, 0, 0.05, 0x5d667c); k.rbox(0, 1.35, 0, 2.2, 0.9, 0.08, 0.05, 0x10131a, 0.5); for (const i of [-0.55, 0.15]) for (const e of [-1, 1]) k.rod(i + q * 0.2, 1.35 + 0.32 * e, -0.06, i - q * 0.2, 1.35, -0.06, 0.06, 0xffd21f, 0.4, 0, 3.2, 6); }); k.box(0, -9, 0, 0.01, 0.01, 0.01, 0); }));
  // finish gate
  const a = yawAt(end), x = f(end), gate = new THREE.Group(); gate.add(kit((k) => { for (const q of [-1, 1]) { k.rbox(q * 8.2, 0.3, 0, 1.2, 0.6, 1.2, 0.08, 0x171b26, 0.5, 0.4); for (const u of [-0.25, 0.25]) for (const v of [-0.25, 0.25]) k.rod(q * 8.2 + u, 0.4, v, q * 8.2 + u, 5.6, v, 0.045, 0xb9c1d0, 0.3, 0.9, 0, 8); for (let i = 0; i < 10; i++) k.rod(q * 8.2 - 0.25, 0.6 + i * 0.5, -0.25, q * 8.2 + 0.25, 1.1 + i * 0.5, -0.25, 0.02, 0x9aa3b5, 0.3, 0.9, 0, 5); k.box(q * 8.2, 2.9, -0.32, 0.12, 4.4, 0.05, 0x2f86ff, 0.3, 0, 5); } k.rbox(0, 5.1, 0, 16.2, 1.5, 0.35, 0.06, 0x0c0e14, 0.6); k.box(0, 4.3, -0.2, 16, 0.07, 0.07, 0xffc23a, 0.3, 0, 7); for (let i = -8; i < 8; i++) for (let j = 0; j < 3; j++) k.box(i + 0.5, 0.012, j, 1, 0.012, 1, (i + j) % 2 ? 0xe9edf6 : 0x111319, 0.6); }), panel(text(1300, 140, '#101730', [['FINISH', 0.55, 122, '#ffd232']], { ltr: 1, pre: (g, w, h) => { for (let i = 0; i < 40; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2 && (i < 9 || i > 30)) { g.fillStyle = '#e9edf6'; g.fillRect(i * 32.5, j * 20, 32.5, 20); } } }), 15.6, 1.3, 0, 5.1, -0.2, 0, { glow: 0.8 })); gate.position.set(x, 0, -end); gate.rotation.y = -a; G.add(gate);
}
function desert(G, f, z0, z1, yawAt) {
  const off = [8.6, 9.6, 11.5, 14.5, 18.5, 24, 31, 41, 55, 76, 110], H = (o, z, q) => { const d = abs(o), t = min(1, max(0, (d - 9) / 15)), k = t * t * (3 - 2 * t); return -0.03 + k * (1.5 + 1.5 * sin(z * 0.061 + q * 2) + 1.1 * sin(z * 0.023 + d * 0.11) + 0.7 * sin(z * 0.14 + d * 0.3)) + (d / 110) ** 2 * 26 * (0.75 + 0.4 * sin(z * 0.019 + q)) + (d < 12 ? 0.16 * max(0, sin(d * 2.2 + z)) : 0); };
  for (let Z = z0; Z < z1; Z += 80) { const e = min(z1, Z + 80); G.add(ribbon(ground.dirt, f, Z, e, -8.8, 8.8, 0, 2)); for (const q of [-1, 1]) { const P = [], K = [], I = [], n = off.length; let r = 0; for (let z = Z; z <= e + 0.01; z += 2.5, r++) { off.forEach((o, i) => { P.push(f(z) + q * o, H(o, z, q), -z); K.push(1, 1, 1); if (r && i) { const a = r * n + i, A = [a - n - 1, a - n, a - 1, a]; if (q > 0) I.push(A[0], A[1], A[2], A[2], A[1], A[3]); else I.push(A[0], A[2], A[1], A[1], A[2], A[3]); } }); } G.add(strip(ground.dirt, P, null, K, I, true)); } }
  for (const o of [-4.31, -1.11, 1.11, 4.31]) G.add(ribbon(ground.paint, f, z0 + 6, z1, o - 0.24, o + 0.24, 0.004, 2, 0x3d2413));
  const rock = new THREE.IcosahedronGeometry(1, 2), p = rock.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), s = 1 + 0.2 * sin(x * 5 + y * 3) * cos(z * 4 + x * 2) + 0.07 * sin(y * 13 + z * 9); p.setXYZ(i, x * s, y * s * 0.72, z * s); } rock.computeVertexNormals();
  const rg = kit((k) => k.geo(rock, 0x7a5a42, 0.95), { geo: true }), bush = kit((k) => { for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.25 + (i % 4) * 0.12; k.rod(0, 0, 0, r * cos(a) * 2, 0.35 + (i % 5) * 0.13, r * sin(a) * 2, 0.02, i % 2 ? 0x6d6a3c : 0x57602f, 0.9, 0, 0, 4, 0.004); } k.ball(0, 0.2, 0, 0.4, 0.26, 0.4, 0x4d5530, 0.95, 0, 0, 8); }, { geo: true }), A = [], B = [], S = [];
  for (let z = z0 + 3; z < z1; z += 1.6) { const q = rnd() < 0.5 ? -1 : 1, o = 10 + rnd() * rnd() * 46, s = 0.18 + rnd() * rnd() * 1.5; A.push([f(z) + q * o, H(o, z, q) + s * 0.1, z, rnd() * 6, s]); const O = 10 + rnd() * 26; B.push([f(z) - q * O, H(O, z, -q), z, rnd() * 6, 0.7 + rnd() * 1.3]); }
  rows(G, A, (l) => instances(rg, uber, l)); rows(G, B, (l) => instances(bush, uber, l, false));
  G.add(kit((k) => { for (let z = z0 + 2, i = 0; z < z1; z += 5, i++) for (const q of [-1, 1]) { const x = f(z) + q * 8.35; k.rod(x, 0, z, x, 0.95, z, 0.055, i % 2 ? 0xd8d4c8 : 0x2a2422, 0.8, 0, 0, 7); k.box(x, 0.82, z - 0.06, 0.09, 0.14, 0.03, 0xff7a28, 0.3, 0, 4); }
    for (let z = z0 + 10; z < z1; z += 30) for (const q of [-1, 1]) { const x = f(z) + q * 10.4; k.rod(x, 0, z, x, 5.4, z, 0.07, 0x4a5368, 0.45, 0.7); k.rbox(x - q * 0.3, 5.4, z, 1.1, 0.3, 0.3, 0.05, 0x2c3344, 0.4, 0.6); k.box(x - q * 0.3, 5.36, z - 0.17, 0.95, 0.2, 0.03, 0xffc98a, 0.5, 0, 12); } }));
}

export function makeSet(n, f, end) { const G = new THREE.Group(); scene.add(G); if (n === 2) avenue(G); else if (n === 3) arena(G); else if (n === 4) route(G, f, -40, end, 1e9); else route(G, f, -40, end, 280); G.traverse((o) => { if (o.isMesh && !o.isInstancedMesh) { o.matrixAutoUpdate = false; o.updateMatrix(); } }); return G; }

// ---------- moving props
export const bike = lazy(() => new PropPool('bike', { cap: 4 }));
export const scooter = lazy(() => new PropPool('scooter', { cap: 4 }));
export const patrolCar = lazy(() => new PropPool('police', { cap: 8, near: 16 }));
export const beacon = lazy(() => [0x2a66ff, 0xff2a1c].map((c) => new Pool(kit((k) => k.rbox(0, 0, 0, 0.54, 0.13, 0.28, 0.05, c, 0.3, 0, 9), { geo: true }), uber, 16)));
export const glove = lazy(() => ['gloveB', 'gloveR'].map((n) => new PropPool(n, { cap: 4 })));
export const barrier = lazy(() => new PropPool('barrier', { cap: 30, near: 16 }));
export const ramp = lazy(() => new PropPool('ramp', { cap: 12, near: 18 }));
export const dog = lazy(() => {
  const F = (x0, y, z) => { const x = abs(x0); let t = smin(ell(x, y, z, 0, 0.63, -0.06, 0.145, 0.15, 0.4), ell(x, y, z, 0, 0.64, 0.26, 0.15, 0.195, 0.2), 0.08); t = smin(t, cap(x, y, z, [0, 0.72, 0.34], [0, 0.95, 0.52], 0.12, 0.088), 0.08); t = smin(t, ell(x, y, z, 0, 1.0, 0.58, 0.088, 0.085, 0.115), 0.05); t = smin(t, cap(x, y, z, [0, 0.965, 0.66], [0, 0.945, 0.8], 0.052, 0.034), 0.04); t = smin(t, cap(x, y, z, [0.052, 1.06, 0.53], [0.074, 1.21, 0.49], 0.036, 0.006), 0.02); t = smin(t, ell(x, y, z, 0.075, 0.57, -0.33, 0.085, 0.16, 0.14), 0.07); return smin(t, cap(x, y, z, [0, 0.68, -0.42], [0, 0.47, -0.78], 0.045, 0.022), 0.06); }, lo = [-0.28, 0.35, -0.9], hi = [0.28, 1.26, 0.92];
  const body = kit((k) => { const g = meshSDF(F, lo, hi, 0.018); g.rotateY(PI); k.geo(g, (v) => { const z = -v.z, y = v.y; return z > 0.69 && y < 1.0 ? 0x1c1613 : (y > 0.66 && z < 0.34 && z > -0.5) || y > 1.1 ? 0x241b16 : 0xa5642f; }, 0.75); const s = meshSDF((x, y, z) => smax(smax(F(x, y, z) - 0.016, max(-0.16 - z, z - 0.33), 0.01), 0.5 - y, 0.01), lo, hi, 0.018); s.rotateY(PI); k.geo(s, 0x17357e, 0.6); for (const q of [-1, 1]) { k.ball(0.057 * q, 1.022, 0.672, 0.014, 0.014, 0.012, 0xffb13d, 0.2, 0, 2.5, 8); k.box(0.168 * q, 0.66, 0.06, 0.012, 0.07, 0.3, 0xe9f1ff, 0.4, 0, 0.9); } k.ball(0, 0.965, 0.83, 0.02, 0.016, 0.016, 0x050505, 0.2); k.rbox(0, 0.845, 0.1, 0.05, 0.03, 0.2, 0.01, 0x0c0d11); }, { geo: true });
  const up = kit((k) => k.rod(0, 0.04, 0, 0, -0.27, 0, 0.068, 0xa5642f, 0.75, 0, 0, 10, 0.036), { geo: true }), low = kit((k) => { k.rod(0, 0.01, 0, 0, -0.24, 0, 0.036, 0x9a5c2b, 0.75, 0, 0, 8, 0.025); k.ball(0, -0.25, 0.03, 0.034, 0.028, 0.055, 0x241b16, 0.8, 0, 0, 8); }, { geo: true });
  return { body: new Pool(body, uber, 8), up: new Pool(up, uber, 32), low: new Pool(low, uber, 32) };
});
export const chopper = lazy(() => {
  const disc = new Pool(new THREE.CircleGeometry(5.3, 48).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: 0x8fa4c8, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide }), 4, false); disc.m.layers.set(2);
  return { body: new PropPool('chopper', { cap: 4, near: 24 }), blades: new PropPool('blades', { cap: 4 }), tail: new PropPool('tailrotor', { cap: 4 }), disc };
});
const prints = lazy(() => [[['לך!', 0.5, 150]], [['אני', 0.28, 92], ['שמאלני', 0.72, 92]]].map((L) => new Pool(new THREE.PlaneGeometry(0.33, 0.24), night(new THREE.MeshStandardMaterial({ map: canvasTex(256, 188, (g, w, h) => { g.clearRect(0, 0, w, h); g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff8ec'; for (const [s, y, px] of L) { g.font = `900 ${px}px Arial`; g.fillText(s, w / 2, y * h, w * 0.96); } }), transparent: true, alphaTest: 0.35, roughness: 0.8, side: THREE.FrontSide }), { key: 'print' }), 20, false)));
export const shirt = (front, x, y, z, yaw, pitch) => prints()[front ? 0 : 1].add(x, y, z, yaw, 1, pitch);
