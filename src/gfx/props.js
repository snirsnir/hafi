// Models made in Blender (tools/blender). One binary per detail level; occlusion is baked into the vertex colours.
import * as THREE from 'three';
import { uber, tier, cam, onBegin } from './engine.js';
import { Pool } from './build.js';
import META from './props.json';

const load = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f + ' ' + r.status); return r.arrayBuffer(); };
const both = tier.name === 'high', [LO, HI] = await Promise.all([load('props_lo.bin'), both ? load('props.bin') : null]);
const col = new THREE.Color(), lin = new Float32Array(256).map((_, i) => Math.pow(i / 255, 2.2)), made = new Map();
// paint: colour for the parts marked as painted (car bodies, plaster)
export function propGeo(name, { paint = 0xffffff, lo = !both } = {}) {
  const id = name + paint + lo; if (made.has(id)) return made.get(id);
  const m = META[name][lo ? 'lo' : 'hi'], buf = lo ? LO : HI, n = m.n, P = new Int16Array(buf, m.v, n * 8), B = new Uint8Array(buf, m.v, n * 16), S = new Int8Array(buf, m.v, n * 16), p = new Float32Array(n * 3), q = new Float32Array(n * 3), c = new Float32Array(n * 3), a = new Float32Array(n * 3); col.set(paint);
  for (let i = 0; i < n; i++) { const k = i * 3, v = i * 16, w = B[v + 9] > 127; for (let j = 0; j < 3; j++) { p[k + j] = (P[i * 8 + j] / 32767) * m.s; q[k + j] = S[v + 6 + j] / 127; } c[k] = lin[B[v + 10]] * (w ? col.r : 1); c[k + 1] = lin[B[v + 11]] * (w ? col.g : 1); c[k + 2] = lin[B[v + 12]] * (w ? col.b : 1); a[k] = B[v + 13] / 255; a[k + 1] = B[v + 14] / 255; a[k + 2] = (B[v + 15] / 255) * 16; }
  const g = new THREE.BufferGeometry(); for (const [t, x] of [['position', p], ['normal', q], ['color', c], ['aM', a]]) g.setAttribute(t, new THREE.BufferAttribute(x, 3));
  g.setIndex(new THREE.BufferAttribute(m.w === 2 ? new Uint16Array(buf, m.i, m.m) : new Uint32Array(buf, m.i, m.m), 1)); made.set(id, g); return g;
}
// Moving prop: the detailed model close to the camera, the light one further away.
export class PropPool {
  constructor(name, { cap = 32, near = 13, paint } = {}) { this.lo = new Pool(propGeo(name, { paint, lo: true }), uber, cap); this.hi = both ? new Pool(propGeo(name, { paint, lo: false }), uber, Math.min(cap, 12)) : null; this.r = near * near; }
  add(x, y, z, ...a) { const h = this.hi; (h && h.m.count < h.m.instanceMatrix.count && (x - cam.position.x) ** 2 + (y - cam.position.y) ** 2 + (z + cam.position.z) ** 2 < this.r ? h : this.lo).add(x, y, z, ...a); }
}
// Fixed copies, detailed up to `far` metres from the camera: list of [x, y, z, yaw, scale x, scale y, scale z], cut into cells so only what is in view is drawn.
const o = new THREE.Object3D();
const swaps = [];
export function place(G, name, list, { paint, cell = 40, far = 18, cast = true } = {}) {
  const m = new Map(); for (const a of list) { const k = Math.floor(a[0] / cell) + '|' + Math.floor(a[2] / cell); m.has(k) ? m.get(k).push(a) : m.set(k, [a]); }
  for (const L of m.values()) {
    const make = (lo) => { const im = new THREE.InstancedMesh(propGeo(name, { paint, lo }), uber, L.length); L.forEach(([x, y, z, r = 0, sx = 1, sy = 1, sz = 1], i) => { o.position.set(x, y, -z); o.rotation.set(0, -r, 0); o.scale.set(sx, sy, sz); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.castShadow = cast; im.receiveShadow = true; im.computeBoundingSphere(); G.add(im); return im; };
    const lo = make(true), s = lo.boundingSphere; let hi = null; if (both && far && META[name].hi.m !== META[name].lo.m) { hi = make(false); hi.visible = false; }
    swaps.push([lo, hi, s.center, hi ? (far + s.radius) ** 2 : 0, ((META[name].lo.s < 2.2 ? 60 : 95) * (both ? 1 : 0.75) + s.radius) ** 2]);
  } return G;
}
onBegin(() => { const p = cam.position; for (const [lo, hi, c, r, gone] of swaps) { const d = (c.x - p.x) ** 2 + (c.z - p.z) ** 2, near = d < r; if (hi) hi.visible = near; lo.visible = !near && d < gone; } });
