// Signed-distance modelling -> surface nets mesh. Used for organic forms (suits, heads, hair, Vincent).
import * as THREE from 'three';
export const len = Math.hypot;
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
export const smax = (a, b, k) => -smin(-a, -b, k);
export const ell = (x, y, z, cx, cy, cz, rx, ry, rz) => { const a = (x - cx) / rx, b = (y - cy) / ry, c = (z - cz) / rz, k0 = len(a, b, c), k1 = len(a / rx, b / ry, c / rz); return k1 < 1e-9 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1; };
export const sph = (x, y, z, cx, cy, cz, r) => len(x - cx, y - cy, z - cz) - r;
export function cap(x, y, z, a, b, r0, r1 = r0) {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2];
  const h = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)));
  return len(px - bx * h, py - by * h, pz - bz * h) - (r0 + (r1 - r0) * h);
}
export const rbox = (x, y, z, cx, cy, cz, hx, hy, hz, r) => { const a = Math.abs(x - cx) - hx + r, b = Math.abs(y - cy) - hy + r, c = Math.abs(z - cz) - hz + r; return len(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)) + Math.min(Math.max(a, b, c), 0) - r; };

export function meshSDF(fn, min, max, h) {
  const n = [0, 1, 2].map((i) => Math.ceil((max[i] - min[i]) / h) + 1), [nx, ny, nz] = n, B = 6;
  const g = new Float32Array(nx * ny * nz), at = (i, j, k) => (k * ny + j) * nx + i, reach = B * h * 0.5 * 1.733 * 1.5 + h;
  for (let kb = 0; kb < nz; kb += B) for (let jb = 0; jb < ny; jb += B) for (let ib = 0; ib < nx; ib += B) {
    const c = fn(min[0] + (ib + B / 2) * h, min[1] + (jb + B / 2) * h, min[2] + (kb + B / 2) * h), far = Math.abs(c) > reach;
    for (let k = kb; k < Math.min(nz, kb + B); k++) for (let j = jb; j < Math.min(ny, jb + B); j++) for (let i = ib; i < Math.min(nx, ib + B); i++) g[at(i, j, k)] = far ? c : fn(min[0] + i * h, min[1] + j * h, min[2] + k * h);
  }
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0, sx = 0, sy = 0, sz = 0; const d = [];
    for (let c = 0; c < 8; c++) d.push(g[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]);
    for (let c = 0; c < 8; c++) for (const b of [1, 2, 4]) if (!(c & b)) { const e = c | b, u = d[c], v = d[e]; if (u < 0 !== v < 0) { const t = u / (u - v); sx += (c & 1) + (b === 1 ? t : 0); sy += ((c >> 1) & 1) + (b === 2 ? t : 0); sz += (c >> 2) + (b === 4 ? t : 0); m++; } }
    if (m) { id[at(i, j, k)] = P.length / 3; P.push(min[0] + (i + sx / m) * h, min[1] + (j + sy / m) * h, min[2] + (k + sz / m) * h); }
  }
  const N = new Float32Array(P.length), e = h * 0.7;
  for (let q = 0; q < P.length; q += 3) { const [x, y, z] = [P[q], P[q + 1], P[q + 2]]; const a = fn(x + e, y, z) - fn(x - e, y, z), b = fn(x, y + e, z) - fn(x, y - e, z), c = fn(x, y, z + e) - fn(x, y, z - e), l = len(a, b, c) || 1; N[q] = a / l; N[q + 1] = b / l; N[q + 2] = c / l; }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) I.push(a, c, b, a, d, c); else I.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = g[at(i, j, k)] < 0;
    if (s !== g[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !s);
    if (s !== g[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !s);
    if (s !== g[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !s);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3)); geo.setIndex(I);
  return geo;
}
