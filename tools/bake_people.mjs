// Sculpts every character with signed distance fields and writes one skinned, vertex-painted file.
//   node tools/bake_people.mjs [names]   -> public/people/*.bin + src/gfx/people.json
import fs from 'fs';
import { Worker, isMainThread, parentPort, workerData } from 'worker_threads';
import * as THREE from 'three';
import { MeshoptSimplifier as MO } from 'meshoptimizer';
import { meshSDF, smin, smax, ell, cap, sph, rbox, len } from '../src/gfx/sdf.js';

const S2 = Math.SQRT1_2, SH = [0.185, 1.42, 0], at = (s, z = 0, o = 0) => [SH[0] + S2 * s + o * S2, SH[1] - S2 * s + o * S2, z], EL = at(0.28), WR = at(0.53);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const along = (x, y) => (x - SH[0]) * S2 - (y - SH[1]) * S2, abs = Math.abs, sin = Math.sin, cos = Math.cos;
const hex = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255], W3 = [255, 255, 255];
// Regions: 0 skin 1 top 2 legs 3 hair 4 accent -> tinted per person. 7 = colour stored in the vertex.
const SKIN = 0, TOP = 1, LEGS = 2, HAIR = 3, ACC = 4, FIX = 7;

// ---- skeleton
const BN = ['hips', 'spine', 'chest', 'head', 'uarmL', 'farmL', 'handL', 'uarmR', 'farmR', 'handR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR'], B = (n) => BN.indexOf(n);
const SEG = (s) => { const m = s === 'L' ? 1 : -1, x = (p) => [p[0] * m, p[1], p[2]]; return [[B('hips'), [0, 0.9, 0], [0, 1.02, 0], 0.075], [B('spine'), [0, 1.06, 0], [0, 1.2, 0], 0.075], [B('chest'), [0, 1.26, 0], [0, 1.5, 0], 0.075], [B('uarm' + s), x(SH), x(EL), 0], [B('farm' + s), x(EL), x(WR), 0], [B('hand' + s), x(WR), x(at(0.67)), 0], [B('thigh' + s), x([0.098, 0.92, 0]), x([0.098, 0.5, 0]), 0.02], [B('shin' + s), x([0.098, 0.5, 0]), x([0.098, 0.09, 0]), 0], [B('foot' + s), x([0.098, 0.09, 0]), x([0.1, 0.03, 0.14]), 0]]; };
const SL = SEG('L'), SR = SEG('R');
const bodyW = (x, y, z) => { const l = (x >= 0 ? SL : SR).map(([b, a, c, o]) => [cap(x, y, z, a, c, 0) - o, b]).sort((a, b) => a[0] - b[0]).slice(0, 3), m = l[0][0], k = 0.022 + 0.022 * Math.exp(-(((abs(x) - 0.19) / 0.07) ** 2) - ((y - 1.41) / 0.09) ** 2), w = l.map(([d]) => Math.exp(-(d - m) / k)), s = w.reduce((a, b) => a + b); return l.map(([, b], i) => [b, w[i] / s]); };
const headW = (x, y) => { const t = ss(1.5, 1.57, y); return [[B('head'), t], [B('chest'), 1 - t], [0, 0]]; };
const rigid = (b) => () => [[b, 1], [0, 0], [0, 0]], onHead = rigid(B('head'));

// ---- clothes and body. All symmetric unless noted.
const ridge = (v) => abs(sin(v * Math.PI));
// a crease: round between the folds, pinched where the cloth turns in
const crease = (v) => { const s = 1 - abs(sin(v)); return s * s; }, near = (v, c, r) => Math.exp(-(((v - c) / r) ** 2));
const fold = (x0, y, z) => {
  const x = abs(x0), s = along(x, y), arm = ss(0.19, 0.25, x), v = x0 * 7 + sin(x0 * 19 + z * 9) * 0.7;
  const body = 0.0085 * near(y, 1.0, 0.075) * crease(y * 44 + v) + 0.006 * near(y, 1.2, 0.12) * crease(y * 24 + x * 15 + z * 8 + x0 * 3) + 0.006 * near(x, 0.17, 0.05) * near(y, 1.3, 0.09) * crease(y * 22 - x * 42 + z * 6);
  const slv = 0.0085 * near(s, 0.28, 0.075) * crease(s * 62 + z * 16 + x0) + 0.0065 * near(s, 0.44, 0.06) * crease(s * 74 - z * 14) + 0.0045 * near(s, 0.12, 0.07) * crease(s * 40 + z * 30);
  return body * (1 - arm) + slv * arm + 0.0016 * sin(y * 46 + sin(x0 * 21) * 1.8 + z * 13);
};
function torsoF({ w = 1, puff = 0, hem = 0.9, sleeve = 0.5, sl = 0.012, quilt = 0, loose = 0.012, fem = 0, collar = 0 }) {
  return (x0, y, z) => {
    const x = abs(x0); let t = ell(x, Math.max(y, 0.985), z, 0, 0.99, 0, 0.16 * (fem ? 1.04 : 1) * w, 0.15, 0.122);
    t = smin(t, ell(x, y, z, 0, 1.13, 0.002, (fem ? 0.128 : 0.15) * w, 0.17, 0.112), 0.08);
    t = smin(t, ell(x, y, z, 0, 1.31, -0.002, 0.18 * w, 0.17, 0.128), 0.08);
    if (fem) t = smin(t, ell(x, y, z, 0.066, 1.295, 0.085, 0.058, 0.055, 0.05), 0.04);
    t = smin(t, cap(x, y, z, [0, 1.435, -0.008], [0.15 * w, 1.4, -0.004], 0.068, 0.06), 0.07);
    const a1 = at(Math.min(sleeve, 0.28)); let arm = cap(x, y, z, SH, a1, 0.06 * w + sl, 0.058 + sl + (sleeve < 0.28 ? 0.014 : 0));
    if (sleeve > 0.28) arm = smin(arm, cap(x, y, z, EL, at(sleeve), 0.058 + sl, 0.043 + sl), 0.03);
    t = smin(t, arm, 0.065) - loose - puff - 0.014 * ss(1.04, 0.96, y);
    const s = along(x, y), ar = x > 0.2 && s > 0.03;
    if (quilt) t -= quilt * (Math.pow(ridge(ar ? s / 0.075 : (y - 0.9) / 0.092), 0.55) - 0.5);
    t += fold(x0, y, z) * (quilt ? 0.6 : 1);
    if (ar) t = smax(t, s - sleeve - 0.004, 0.012);
    return smax(smax(t, hem - y, 0.02), y - (1.475 + collar), 0.012);
  };
}
const pantsF = ({ loose = 0.012, top = 1.0, end = 0.1, skirt = 0 }) => (x0, y, z) => {
  const x = abs(x0); let t = ell(x, y, z, 0, 0.94, -0.004, 0.155, 0.11, 0.118);
  const l = smin(cap(x, y, z, [0.09, 0.9, 0], [0.098, 0.5, 0.004], 0.098, 0.066), cap(x, y, z, [0.098, 0.5, 0.004], [0.098, 0.1, -0.004], 0.066, 0.055), 0.03);
  t = smin(t, l, 0.03) - loose; if (skirt) t = smin(t, smax(len(x / 1.05, z) - 0.15 - (1 - y) * 0.22, Math.max(skirt - y, y - 0.98), 0.03), 0.03);
  t += 0.0105 * crease(y * 40 + sin(x * 26 + z * 22) * 1.3 + x0) * ss(0.36, 0.14, y) + 0.008 * near(y, 0.5, 0.075) * crease(y * 46 + z * 14 - x * 9) + 0.007 * near(y, 0.86, 0.07) * crease(y * 34 + x * 40 - z * 6) + 0.0015 * sin(y * 62 + sin(x * 30 + z * 25) * 2);
  return smax(smax(t, end - y, 0.012), y - top, 0.012);
};
const shoeF = (x0, y, z) => { const x = abs(x0) - 0.1; let t = smin(ell(x, y, z, 0, 0.055, 0.1, 0.05, 0.048, 0.085), ell(x, y, z, 0, 0.07, -0.015, 0.046, 0.062, 0.07), 0.05); t = smin(t, cap(x, y, z, [0, 0.07, -0.01], [0, 0.14, -0.008], 0.05, 0.05), 0.04); return smax(smax(t, 0.004 - y, 0.01), y - 0.165, 0.01); };
const soleF = (x0, y, z) => { const x = abs(x0) - 0.1; return smax(smin(ell(x, y, z, 0.002, 0.02, 0.095, 0.057, 0.06, 0.096), ell(x, y, z, 0, 0.02, -0.02, 0.05, 0.06, 0.077), 0.05), Math.max(y - 0.03, 0.001 - y), 0.006); };
const armF = (x0, y, z) => smax(armFull(x0, y, z), 0.1 - along(abs(x0), y), 0.01); // starts inside the sleeve
const armFull = (x0, y, z) => { const x = abs(x0); return smin(cap(x, y, z, SH, EL, 0.062, 0.047), smin(cap(x, y, z, EL, at(0.36), 0.047, 0.05), cap(x, y, z, at(0.36), at(0.56), 0.05, 0.034), 0.03), 0.03); };
const handF = (gl = 0) => (x0, y, z) => { // relaxed fist, so flags, signs and handlebars sit in it
  const x = abs(x0); let t = smin(cap(x, y, z, at(0.52), at(0.57), 0.034, 0.036), ell(x, y, z, ...at(0.605, 0, 0.006), 0.035, 0.035, 0.044), 0.03);
  for (let i = 0; i < 4; i++) { const u = (i - 1.5) * 0.021; t = smin(t, smin(cap(x, y, z, at(0.625, u, 0.01), at(0.655, u, -0.02), 0.013), cap(x, y, z, at(0.655, u, -0.02), at(0.62, u, -0.048), 0.0125), 0.006), 0.007); }
  return smin(t, cap(x, y, z, at(0.575, 0.034, -0.005), at(0.63, 0.036, -0.052), 0.014), 0.012) - gl;
};
const neckF = (x, y, z) => smax(cap(x, y, z, [0, 1.42, -0.012], [0, 1.62, 0.002], 0.058, 0.054), 1.42 - y, 0.01);

// ---- head, modelled life size and enlarged by K for the drawn look
const K = 1.2, HC = [0, 1.675, 0.012], hs = (f) => (x, y, z) => K * f((x - HC[0]) / K, (y - HC[1]) / K, (z - HC[2]) / K), hp = (p) => p.map((v, i) => v * K + HC[i]);
const skull = (x, y, z) => ell(x, y, z, 0, 0.035, -0.012, 0.077, 0.088, 0.096);
// mouth line: a plain wedge, or a round grin when `arc` is set
const mouthY = (x, smile, arc) => -0.0585 + smile * (arc ? x * x * arc : x * 0.35);
function faceF({ mw = 1, arc = 0, jaw = 0, nose = 1, brow = 1, fem = 0, smile = 0, open = 0, fat = 0, lid = 0.0078, low = 0.0062, cheek = 0, noseW = 1 }) {
  return (x0, y, z) => {
    const x = abs(x0); let t = smin(skull(x, y, z), ell(x, y, z, 0, -0.028, 0.018, 0.063 + fat * 0.008, 0.084, 0.07), 0.04);
    t = smin(t, ell(x, y, z, 0, -0.074, 0.032, 0.046 + jaw + fat * 0.01, 0.036, 0.046), 0.04);
    t = smin(t, ell(x, y, z, 0.042, -0.02, 0.06, 0.02 + cheek * 0.003, 0.017 + cheek * 0.003, 0.018 + cheek * 0.005), 0.03);
    t = smin(t, cap(x, y, z, [0, 0.027, 0.082], [0.044, 0.03, 0.066], 0.011 * brow), 0.018);
    t = smax(t, -ell(x, y, z, 0.031, 0.004, 0.096, 0.021, 0.0145, 0.02), 0.012);
    t = smin(t, smax(sph(x, y, z, 0.031, 0.004, 0.0715, 0.0208), -(y - lid - x * 0.02), 0.002), 0.003); // upper lid
    t = smin(t, smax(sph(x, y, z, 0.031, 0.004, 0.0715, 0.0203), y + low, 0.002), 0.003);
    t = smin(t, cap(x, y, z, [0, 0.014, 0.086], [0, -0.028, 0.1 + 0.004 * nose], 0.0075, 0.0115 * nose), 0.014);
    t = smin(t, ell(x, y, z, 0.0115 * nose * noseW, -0.0325, 0.0935, 0.0085, 0.0065, 0.0095), 0.006);
    const my = mouthY(x, smile, arc); // the mouth line lifts toward the corners
    t = smin(t, ell(x, y, z, 0, -0.06, 0.07, 0.03, 0.02, 0.018), 0.02);
    t = smin(t, cap(x, y, z, [0, my + 0.005, 0.0855], [(0.021 + smile * 0.006) * mw, my + 0.002 + smile * 0.007, 0.074], 0.0048 + fem * 0.001, 0.002), 0.006);
    t = smin(t, cap(x, y, z, [0, my - 0.0075 - open * 0.016, 0.0845], [(0.016 + smile * 0.005) * mw, my - 0.004 - open * 0.009 + smile * 0.005, 0.076], 0.006 + fem * 0.001, 0.003), 0.006);
    t = smax(t, -ell(x, y, z, 0, my - 0.001 - open * 0.008, 0.088, (0.022 + smile * 0.008) * mw, 0.0016 + open * 0.0105, 0.014), 0.003);
    t = smin(t, ell(x, y, z, 0, -0.099, 0.066, 0.019 + jaw * 0.5, 0.014, 0.015), 0.025);
    const ear = smax(ell(x, y, z, 0.079, -0.002, -0.008, 0.0105, 0.031, 0.02), -ell(x, y, z, 0.087, 0.0, -0.004, 0.007, 0.02, 0.011), 0.005);
    return smin(smin(t, ear, 0.008), cap(x, y, z, [0, -0.07, -0.012], [0, -0.17, -0.018], 0.05, 0.048), 0.03);
  };
}
const hairline = (z, hi = 0) => (z < 0 ? lerp(-0.005, -0.06, clamp(-z / 0.08)) : lerp(-0.005, 0.066 + hi, Math.pow(clamp(z / 0.075), 0.55)));
const bumps = (x, y, z, f) => sin(x * f + 1.3) * sin(y * f * 1.07) * sin(z * f + 0.6);
const hair = {
  short: ({ t = 0.009, top = 0.006, hi = 0, n = 0.002, f = 260 }) => (x0, y, z) => { const d = skull(abs(x0), y, z) - t * ss(-0.05, 0.05, y) - 0.002 - top * ss(0.05, 0.11, y) - n * bumps(x0, y * 0.4, z, f); return smax(d, hairline(z, hi) - y + 0.002 * sin(x0 * 190), 0.006); },
  fade: ({ top = 0.016, hi = 0 }) => (x0, y, z) => { const d = smax(skull(abs(x0), y, z) - 0.0022 - top * ss(0.06, 0.085, y) * ss(0.082, 0.05, abs(x0)) - 0.0012 * sin(x0 * 700 + z * 160) - 0.0012 * bumps(x0, y, z, 420), y - 0.122 - 0.004 * sin(x0 * 60), 0.012); return smax(d, hairline(z, hi) - y, 0.004); },
  messy: ({ a = 0.012, hi = 0.004 }) => (x0, y, z) => { const q = ss(0.05, 0.1, y), d = skull(abs(x0), y, z) - 0.0022 - 0.013 * q - a * q * (0.5 + 0.5 * sin(x0 * 95 + z * 60) * sin(z * 110 - x0 * 40 + 1)) - 0.0022 * q * sin(x0 * 420 + z * 90 + y * 60); return smax(d, hairline(z, hi) - y, 0.005); },
  curly: ({ a = 0.011, t = 0.018, hi = -0.004, f = 125, side = 1 }) => (x0, y, z) => { const d = skull(abs(x0), y, z) - t * ss(-0.05, 0.03, y) * (side + (1 - side) * ss(0.04, 0.1, y)) - a * ss(-0.05, 0.03, y) * bumps(x0, y, z, f); return smax(d, hairline(z, hi) - y - 0.006 * bumps(x0, y, z + 1, 90), 0.01); },
  long: ({ L = -0.2, t = 0.014, wave = 0.005 }) => (x0, y, z) => { const x = abs(x0); let d = smax(skull(x, y, z) - t * ss(-0.07, 0.03, y) - 0.0015 * sin(x0 * 420 + z * 200), hairline(z) - y, 0.008); const c = ell(x, y, z, 0.03, (L + 0.03) / 2, -0.048, 0.066, (0.03 - L) / 2 + 0.035, 0.05) - wave * sin(y * 85 + x0 * 30) - 0.0015 * sin(x0 * 420); d = smin(d, smax(c, z - 0.012 - ss(-0.05, 0.02, y) * 0.02, 0.01), 0.02); return smin(d, cap(x, y, z, [0.074, 0.05, 0.016], [0.074, L * 0.55, 0.0], 0.02, 0.016) - wave * 0.6 * sin(y * 85), 0.02); },
  tail: ({ t = 0.008 }) => (x0, y, z) => { const x = abs(x0); let d = smax(skull(x, y, z) - t - 0.0015 * sin(x0 * 380 + y * 60), hairline(z) - y, 0.006); d = smin(d, cap(x, y, z, [0, 0.07, -0.105], [0, 0, -0.15], 0.024, 0.027), 0.012); return smin(d, cap(x, y, z, [0, 0, -0.15], [0, -0.12, -0.125], 0.027, 0.008), 0.02); },
  bun: ({ t = 0.009 }) => (x0, y, z) => { const x = abs(x0), d = smax(skull(x, y, z) - t - 0.0018 * sin(x0 * 300 + y * 60), hairline(z) - y, 0.006); return smin(d, sph(x, y, z, 0, 0.105, -0.085, 0.04) - 0.003 * sin(len(x, z + 0.085) * 400), 0.006); },
  pomp: () => (x0, y, z) => { const d = smax(skull(abs(x0), y, z) - 0.006, hairline(z) - y, 0.006); return smin(d, ell(x0, y, z, 0, 0.125, 0.03, 0.062, 0.042, 0.075), 0.025) - 0.0025 * sin(x0 * 260 + z * 40); },
  side: () => (x0, y, z) => { const q = ss(0.045, 0.1, y), part = 0.004 * Math.exp(-(((x0 - 0.034) / 0.006) ** 2)) * q, d = skull(abs(x0), y, z) - 0.009 * ss(-0.05, 0.04, y) - (0.012 + 0.009 * ss(0.04, -0.05, x0)) * q + part - 0.0014 * sin(z * 260 + x0 * 120); return smax(d, hairline(z, 0.008) - y, 0.006); },
  mohawk: () => (x0, y, z) => { const r = len(y - 0.035, z + 0.012), a = Math.atan2(y - 0.035, z + 0.012); return Math.max(smax(abs(x0) - 0.013 + 0.02 * ss(0.1, 0.16, r), r - 0.135 - 0.012 * sin(a * 16), 0.008), 0.02 - y, -z * 0.2 - 0.08); },
  spiky: () => { // swept-up golden crown
    const L = []; for (let i = 0; i < 38; i++) { const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 38), dx = cos(a) * r, dz = sin(a) * r; L.push([[dx * 0.055, 0.065 - r * 0.03, dz * 0.07 - 0.012], [dx * 0.2, 0.275 - r * r * 0.15 + 0.022 * sin(i * 5), dz * 0.17 - 0.06], 0.041]); }
    for (const [x, z] of [[-0.058, 0.094], [-0.03, 0.108], [0.016, 0.114], [0.052, 0.098]]) L.push([[x * 0.6, 0.105, 0.05], [x * 1.35, 0.03, z], 0.021]);
    return (x, y, z) => { let d = smax(skull(abs(x), y, z) - 0.01, hairline(z) - y, 0.006); for (const [a, b, r] of L) d = smin(d, cap(x, y, z, a, b, r, 0.0015), 0.007); return d; };
  },
};
const beardF = ({ t = 0.016, l = 0.02, n = 0.003, f = 230 }) => { const F = faceF({}); return (x0, y, z) => { const x = abs(x0), up = ss(0.028, 0.072, x), line = lerp(-0.037, 0.0, up), g = ss(0.012, -0.05, y); const st = 0.0016 * sin(x0 * 520 + y * 140) * sin(y * 210 + z * 300 + x0 * 60); let d = F(x0, y, z) - t * g - 0.002 - n * 0.5 * bumps(x0, y, z, f) - st; d = smin(d, ell(x, y, z, 0, -0.1 - l * 0.5, 0.044, 0.036, 0.027 + l * 0.5, 0.031) - n * 0.5 * bumps(x0, y, z, f) - st, 0.03); d = smax(smax(d, y - line, 0.006), -0.015 - z, 0.008); d = smax(d, -0.125 - l - y, 0.01); return smax(d, -ell(x, y, z, 0, -0.061, 0.1, 0.0195, 0.0078, 0.03), 0.003); }; };
const stacheF = ({ curl = 0 }) => (x0, y, z) => { const x = abs(x0); let d = cap(x, y, z, [0.002, -0.046, 0.098], [0.03, -0.053, 0.083], 0.0085, 0.006); if (curl) d = smin(d, cap(x, y, z, [0.03, -0.053, 0.083], [0.052, -0.036, 0.074], 0.006, 0.002), 0.004); return d - 0.001 * sin(x0 * 500); };
const beanieF = (x, y, z) => smax(ell(x, y, z, 0, 0.046, -0.014, 0.087, 0.112, 0.107), 0.05 - y, 0.004) - 0.0012 * sin(Math.atan2(x, z) * 64);
const cuffF = (x, y, z) => smax(ell(x, y, z, 0, 0.036, -0.01, 0.0925, 0.13, 0.111), Math.max(0.03 - y + 0.06 * Math.min(0, z * 0.5), y - 0.078), 0.008) - 0.0016 * sin(Math.atan2(x, z) * 64);
const capF = (x, y, z) => smax(ell(x, y, z, 0, 0.035, -0.012, 0.085, 0.1, 0.103), 0.043 - y - 0.1 * z, 0.005);
const brimF = (x, y, z) => { const q = y - 0.052 + x * x * 3.2 + (z - 0.08) * 0.16; return smax(smax(abs(q) - 0.003, len(x / 1.02, z - 0.07) - 0.082, 0.004), 0.06 - z, 0.004); };
const visorF = (x0, y, z) => { const x = abs(x0), d = abs(ell(x, y, z, 0, 0.004, 0.005, 0.0825, 0.14, 0.0995)) - 0.0028; return smax(smax(d, abs(y - 0.005 + x * 0.03) - 0.0235 + x * 0.09, 0.004), 0.03 - z, 0.004); };
const armsF = (x0, y, z) => cap(abs(x0), y, z, [0.081, 0.008, 0.04], [0.084, 0.008, -0.012], 0.0032);
const scarfF = (x, y, z) => { const r = len(x / 1.08, z + 0.004), a = Math.atan2(x, z), f = 0.004 * sin(y * 190 + a * 2.5) + 0.003 * sin(a * 9); let d = len(r - 0.085 - f, (y - 1.515 - 0.012 * sin(a)) * 0.82) - 0.034; d = smin(d, len(r - 0.1, (y - 1.465 - 0.01 * cos(a * 2)) * 0.9) - 0.032 - f, 0.01); return smin(d, ell(x, y, z, 0.03, 1.4, 0.135, 0.05, 0.085, 0.03) - f, 0.02); };
const hoodF = (x, y, z) => { const a = abs(x); return smin(cap(a, y, z, [0, 1.47, -0.115], [0.085, 1.5, -0.06], 0.052, 0.045), cap(a, y, z, [0.085, 1.5, -0.06], [0.07, 1.46, 0.1], 0.034, 0.024), 0.03) + 0.003 * sin(y * 70 + a * 50); };
// hood worn up, open around the face; head space like the hair
const hoodUpF = (x0, y, z) => { const x = abs(x0); let d = ell(x, y, z, 0, 0.022, -0.02, 0.1, 0.122, 0.122); d = smin(d, ell(x, y, z, 0, 0.075, -0.075, 0.06, 0.066, 0.066), 0.05); d = smin(d, cap(x, y, z, [0, -0.07, -0.035], [0, -0.15, -0.03], 0.08, 0.086), 0.05); d += 0.0022 * sin(y * 95 + z * 60) + 0.0015 * sin(x0 * 70 + y * 40); return smax(d, -ell(x, y, z, 0, -0.006, 0.12, 0.073, 0.098, 0.125), 0.012); };
const hoodie = (p, T, fem) => {
  p.body(T, TOP); p.body((x, y, z) => smax(smax(T(x, y, z) - 0.013, Math.max(0.99 - y, y - 1.165 + abs(x) * 0.25), 0.01), Math.max(abs(x) - 0.125, 0.03 - z), 0.01), TOP, [205, 205, 212], 0.02, [-0.18, 0.95, 0], [0.18, 1.2, 0.26]);
  p.head(hoodUpF, TOP, [238, 238, 244], 0.0155, [-0.2, 1.4, -0.24], [0.2, 1.99, 0.22]); p.body(hoodF, TOP, [215, 215, 222], 0.024, ...HB);
  for (const q of [-1, 1]) { const pts = [1.46, 1.42, 1.38, 1.34, 1.3].map((y) => { let d = 0.25; for (let i = 0; i < 24; i++) { const v = T(q * 0.034, y, d); if (v < 0.0005) break; d -= v * 0.8; } return [q * 0.034, y, d + 0.005]; }); p.geo(tube(pts, 0.0045, 8, 5), FIX, hex(0xc9ccd4), bodyW); }
};
const vestF = (x0, y, z) => { const t = torsoF({ sleeve: 0.1, loose: 0.028 })(x0, y, z); return smax(smax(smax(t, 1.0 - y, 0.012), y - 1.45, 0.012), abs(x0) - 0.175, 0.015) - 0.004 * ridge((y - 1) / 0.11); };
const helmetF = (x, y, z) => smax(ell(x, y, z, 0, 0.03, -0.008, 0.1, 0.112, 0.118), Math.max(-0.06 - y, 0.034 - y - (0.06 - z) * 1.2), 0.008);
const robeT = torsoF({ sleeve: 0.5, sl: 0.03, hem: 0.85, loose: 0.022 });
const robeF = (x0, y, z) => { const r = len(x0, z) - 0.17 - (1 - y) * 0.13 - 0.008 * sin(Math.atan2(x0, z) * 13) * ss(1, 0.5, y); return smin(robeT(x0, y, z), smax(smax(r, 0.2 - y, 0.01), y - 1, 0.03), 0.04); };

// ---- assembling
const toArr = (g) => ({ P: g.attributes.position.array, N: g.attributes.normal.array, I: g.index ? g.index.array : Uint32Array.from({ length: g.attributes.position.count }, (_, i) => i) });
class Person {
  constructor(name, hb, hh, hd) { this.name = name; this.hb = hb; this.hh = hh; this.hd = hd; this.v = []; this.I = []; }
  add({ P, N, I }, reg, col, wf, ao) {
    const base = this.v.length;
    for (let i = 0; i < P.length; i += 3) { const p = [P[i], P[i + 1], P[i + 2]], n = [N[i], N[i + 1], N[i + 2]], c = typeof col === 'function' ? col(...p) : col, arr = Array.isArray(c); this.v.push({ p, n, c: arr ? c : c.c, r: arr ? reg : c.reg, w: wf(...p), ao: ao ? ao(p, n) : 1 }); }
    for (const i of I) this.I.push(base + i); return this;
  }
  sdf(fn, min, max, h, reg, col = W3, wf = bodyW) { const ao = (p, n) => { let a = 0; for (const d of [0.02, 0.05]) a += clamp(fn(p[0] + n[0] * d, p[1] + n[1] * d, p[2] + n[2] * d) / d); return clamp(0.25 + 0.375 * a); }; return this.add(toArr(meshSDF(fn, min, max, h)), reg, col, wf, ao); }
  body(fn, reg, col, h = this.hb, min = [-0.74, 0, -0.3], max = [0.74, 1.62, 0.32]) { return this.sdf(fn, min, max, h, reg, col); }
  head(fn0, reg, col, h = this.hh, min = [-0.2, 1.4, -0.24], max = [0.2, 1.99, 0.2]) { const wx = this.fw || 1, ly = this.fl || 1, fn = wx === 1 && ly === 1 ? fn0 : (x, y, z) => fn0(x / wx, y < 0 ? y / ly : y, z) * Math.min(1, wx); return this.sdf(hs(fn), min, max, h, reg, col, headW); }
  hands(gl, reg, col) { return this.body(handF(gl), reg, col, this.hd, [-0.7, 0.9, -0.08], [0.7, 1.1, 0.08]); }
  geo(g, reg, col, wf) { return this.add(toArr(g.index ? g.toNonIndexed() : g), reg, col, wf); }
  eyes(iris, seg, glint = true) { // ringed spheres: crisp pupil and iris without a texture
    const ir = hex(iris), rings = [0, 0.25, 0.2501, 0.42, 0.58, 0.5801, 0.63, 0.6301, 0.95, 1.5];
    for (const q of [-1, 1]) {
      const c = hp([q * 0.031 * (this.fw || 1), 0.004, 0.0715]), R = 0.0186 * K, P = [], N = [], I = [], C = [];
      rings.forEach((a, j) => { for (let i = 0; i <= seg; i++) { const t = (i / seg) * Math.PI * 2, n = [sin(a) * cos(t), sin(a) * sin(t), cos(a)]; P.push(...n.map((v, k) => v * R + c[k])); N.push(...n); C.push(j < 2 ? [6, 6, 8] : j < 5 ? ir.map((v) => Math.min(255, v * (0.65 + (0.75 * a) / 0.5) * (1 - (0.35 * n[1]) / 0.5))) : j < 7 ? ir.map((v) => v * 0.3) : [212, 203, 196]); } });
      for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
      let k = 0; this.add({ P, N, I }, FIX, () => C[k++], onHead);
      if (!glint) continue;
      const g = new THREE.SphereGeometry(0.0032 * K, 6, 5); g.translate(c[0] + 0.006 * K, c[1] + 0.0065 * K, c[2] + 0.0165 * K); this.geo(g, FIX, W3, onHead);
    } return this;
  }
  brows(th = 1, ang = 0, dark = 0) { return this.head((x0, y, z) => { const x = abs(x0); return smin(cap(x, y, z, [0.0125, 0.0245 - ang * 0.0045, 0.0905], [0.034, 0.03 + ang * 0.0012, 0.0845], 0.0034 * th, 0.0037 * th), cap(x, y, z, [0.034, 0.03 + ang * 0.0012, 0.0845], [0.054, 0.0235 + ang * 0.002, 0.0655], 0.0037 * th, 0.0012), 0.004) - 0.0007 * sin(x * 900 + y * 500); }, dark ? FIX : HAIR, dark ? [74, 48, 34] : W3, Math.min(this.hh, 0.0042), [-0.08, 1.67, 0.05], [0.08, 1.74, 0.15]); }
}
const lipsMask = (X, Y, Z, o) => { const ax = abs(X), sm = o.smile || 0, op = o.open || 0, mw = o.mw || 1, my = mouthY(ax, sm, o.arc); return Z > 0.066 && ax < (0.027 + sm * 0.008) * mw ? clamp(2.2 * (1.05 - (ax / ((0.026 + sm * 0.006) * mw)) ** 2 - ((Y - my + 0.001 + op * 0.008) / (0.0095 + op * 0.0105)) ** 2)) : 0; };
// Face paint multiplies the skin tone: lips, cheeks, stubble, darker eye line.
const facePaint = (o) => (x, y, z) => {
  const X = abs(x) / K, Y = (y - HC[1]) / K, Z = (z - HC[2]) / K, L = lipsMask(X, Y, Z, o), g2 = (a, b) => Math.exp(-(a * a) - b * b); let c = W3;
  const mix = (b, t) => { c = c.map((v, i) => lerp(v, b[i], t)); };
  if (Z > 0.03) mix([255, 214, 200], 0.55 * g2((X - 0.043) / 0.02, (Y + 0.022) / 0.018)); if (Z > 0.08) mix([255, 215, 200], 0.5 * g2(X / 0.013, (Y + 0.03) / 0.01)); if (X > 0.073) mix([250, 205, 190], 0.5);
  if (o.stubble) mix(o.stubbleC || [112, 104, 108], o.stubble * ss(-0.026, -0.046, Y - ss(0.03, 0.07, X) * 0.035) * ss(-0.16, -0.1, Y) * ss(-0.02, 0.01, Z) * (1 - L));
  if (Z > 0.055) mix([150, 120, 115], 0.55 * g2((Y - 0.004) / 0.013, (X - 0.031) / 0.02));
  if (o.crease && Z > 0.04) { const t = clamp((-0.034 - Y) / 0.034), cx = 0.02 + 0.019 * Math.sqrt(t) * (o.mw || 1); mix([178, 128, 112], o.crease * g2((X - cx) / 0.0042, (Y + 0.05) / 0.022)); mix([196, 150, 136], o.crease * 0.6 * g2((X - 0.056) / 0.006, (Y - 0.002) / 0.008)); }
  mix(o.lips || [214, 140, 130], 0.7 * L); if (o.open && L > 0.2 && Z < 0.079) mix([60, 18, 22], 0.9);
  return c;
};
const basics = (p, o) => { p.fw = o.fw; p.fl = o.fl; if (o.teeth) { const sm = o.smile || 0; p.head((x0, y, z) => { const x = abs(x0), my = mouthY(x, sm, o.arc) - 0.0005 + (o.teethUp || 0); return smax(ell(x, y, z, 0, my - (o.open || 0) * 0.003, 0.066 + (o.arc ? 0.0035 : 0), (0.0235 + sm * 0.005) * (o.mw || 1), 0.0062 * (o.teethH || 1), 0.0172), my - 0.0065 * (o.teethH || 1) - y, 0.001); }, FIX, [238, 234, 226], 0.0042, [-0.06, 1.56, 0.06], [0.06, 1.66, 0.14]); } if (o.tongue) p.head((x0, y, z) => ell(abs(x0), y, z, 0, -0.077, 0.076, 0.0135, 0.007, 0.02), FIX, [196, 82, 88], 0.005, [-0.05, 1.53, 0.05], [0.05, 1.66, 0.15]); p.head(faceF(o), SKIN, facePaint(o)); p.eyes(o.iris ?? 0x4a2f1c, p.hb < 0.02 ? 22 : 8, o.glint); if (!o.ownBrow) p.brows(o.browT ?? 1, o.ang, o.darkBrow); if (o.hands !== 0) p.hands(0, SKIN); };
const shoes = (p, c = 0x17181d, s = 0xdfe3ea) => { p.body(shoeF, FIX, hex(c), p.hb * 0.9, [-0.2, -0.02, -0.14], [0.2, 0.2, 0.23]); p.body(soleF, FIX, hex(s), p.hb * 0.8, [-0.2, -0.02, -0.14], [0.2, 0.06, 0.23]); };
const tube = (pts, r, n = 40, m = 8) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), n, r, m);
const boxg = (w, h, d, x, y, z, rx = 0, ry = 0) => { const g = new THREE.BoxGeometry(w, h, d); g.rotateX(rx); g.rotateY(ry); g.translate(x, y, z); return g; };
const ball = (r, c) => { const g = new THREE.SphereGeometry(r, 10, 8); g.translate(...c); return g; };
const zip = (p, y0, y1, c, T) => { for (let y = y0; y < y1; y += 0.02) { let d = 0.25; for (let i = 0; i < 24; i++) { const v = T(0, y, d); if (v < 0.0005) break; d -= v * 0.8; } p.geo(boxg(0.011, 0.021, 0.006, 0, y, d + 0.001), FIX, hex(c), bodyW); } };
const HB = [[-0.22, 1.36, -0.24], [0.22, 1.62, 0.18]], SB = [[-0.2, 1.26, -0.17], [0.2, 1.62, 0.2]];
function suit(p, w, tie, bow, fem = 0) {
  p.body(torsoF({ hem: 0.82, sleeve: 0.505, sl: 0.014, loose: 0.018, w, fem, collar: 0.005 }), TOP, (x, y, z) => (z > 0.04 && abs(x) < (y - 1.08) * 0.21 ? { reg: FIX, c: [186, 189, 198] } : W3)); p.body(neckF, SKIN, W3, 0.012);
  p.body((x, y, z) => cap(abs(x), y, z, [0.012, 1.475, 0.08], [0.06, 1.495, 0.0], 0.013, 0.02), FIX, hex(0xbcc0ca), 0.0095, [-0.12, 1.4, -0.1], [0.12, 1.56, 0.14]);
  if (bow) p.body((x, y, z) => smin(cap(abs(x), y, z, [0.012, 1.455, 0.128], [0.052, 1.455, 0.122], 0.008, 0.023), sph(x, y, z, 0, 1.455, 0.132, 0.013), 0.004), FIX, hex(tie), 0.0075, [-0.1, 1.4, 0.06], [0.1, 1.5, 0.18]);
  else p.body((x, y, z) => smax(ell(x, y, z, 0, 1.24, 0.135 + (1.35 - y) * 0.06, 0.021 + (1.45 - y) * 0.05, 0.21, 0.016), y - 1.46, 0.005), FIX, (x, y) => hex(sin((y + x) * 170) > 0.6 ? 0xffffff : tie), 0.009, [-0.07, 1.0, 0.05], [0.07, 1.5, 0.22]);
  for (const q of [-1, 1]) p.body((x, y, z) => smax(rbox(x * q - 0.07 - (y - 1.3) * 0.22, y - 1.31, z - 0.142 + (y - 1.31) * 0.14, 0, 0, 0, 0.03, 0.12, 0.005, 0.004), (1.2 - y) * 0.3 - x * q + 0.03, 0.005), TOP, [210, 210, 220], 0.0085, [-0.17, 1.15, 0.05], [0.17, 1.46, 0.2]);
  { const T = torsoF({ loose: 0.018, w, fem }); let d = 0.25; for (let i = 0; i < 30; i++) d -= Math.max(0, T(0.108, 1.35, d)) * 0.8; for (const [h, y, c] of [[0.026, 0, 0xf6f8fc], [0.0045, 0.0085, 0x1b50b4], [0.0045, -0.0085, 0x1b50b4]]) p.geo(boxg(0.036, h, 0.005, 0.108, 1.35 + y, d + (y ? 0.012 : 0.01)), FIX, hex(c), bodyW); } // flag pin
  p.body(pantsF({ loose: 0.014 }), LEGS); shoes(p, 0x121216, 0x1d1d22);
}

const D = { face: [0.0155, 0.0056, 0.0085], hero: [0.0155, 0.0056, 0.0085], crowd: [0.034, 0.0165, 0.02] };
// Hafi: heavy straight brows, broad grin, short stubble, ribbed beanie low on the forehead, scarf and dark jacket.
const hafi = (e) => (p) => {
  const [lift, tilt] = e.bv || [0, 0];
  basics(p, { jaw: 0.006, cheek: 1.6, stubble: 0.95, stubbleC: [104, 120, 144], iris: 0x33200f, ownBrow: 1, fw: 1.05, fl: 1.02, hands: 0, noseW: 1.18, nose: 1.12, smile: 1.1, open: 0.75, arc: 13, mw: 1.12, lid: 0.0052, low: 0.0042, crease: 0.75, teeth: 1, teethH: 1.35, lips: [214, 146, 136], ...e });
  p.head((x0, y, z) => { const x = abs(x0); return smin(cap(x, y, z, [0.0135, 0.0205 + lift + tilt, 0.0915], [0.034, 0.0265 + lift, 0.087], 0.0052, 0.0062), cap(x, y, z, [0.034, 0.0265 + lift, 0.087], [0.053, 0.022 + lift - tilt * 0.6, 0.0745], 0.0056, 0.0032), 0.005) - 0.0007 * sin(x * 900 + y * 500); }, FIX, [34, 24, 20], 0.0042, [-0.09, 1.66, 0.04], [0.09, 1.75, 0.15]);
  const T = torsoF({ puff: 0.016, quilt: 0.013, hem: 0.86, sleeve: 0.5, sl: 0.02, w: 1.03, collar: 0.02 }); p.body(T, TOP); p.body((x, y, z) => smax(hoodF(x, y, z), z - 0.02, 0.02), TOP, [215, 215, 225], 0.012, ...HB);
  p.body(scarfF, FIX, (x, y) => hex(sin(y * 300 + x * 40) > 0.55 ? 0x4b4b55 : 0x32323b), 0.0095, ...SB); p.body(pantsF({ loose: 0.014 }), LEGS); shoes(p, 0x15161b, 0xd5dae4); p.hands(0.004, FIX, hex(0x16171c));
  const low = (f) => (x, y, z) => f(x, (y - 0.0085 > 0.07 ? 0.07 + (y - 0.0785) * 1.28 : y - 0.0085), z), rib = (x, z) => hex(sin(Math.atan2(x, z) * 64) > -0.35 ? 0x3b3843 : 0x211f27);
  p.head(low(beanieF), FIX, (x, y, z) => rib(x, z)); p.head(low(cuffF), FIX, (x, y, z) => rib(x, z)); p.head(hair.short({ t: 0.004, top: 0, hi: -0.004 }), HAIR); zip(p, 0.9, 1.4, 0x9aa1b2, T);
  const c = hp([0, 0.0645, 0.1035]), at3 = (w, h, x, y) => p.geo(boxg(w, h, 0.003, c[0] + x, c[1] + y, c[2] + 0.0065), FIX, hex(0xb9bcc6), onHead); p.geo(boxg(0.05, 0.034, 0.006, c[0], c[1], c[2] + 0.003), FIX, hex(0x0d0e13), onHead);
  at3(0.003, 0.012, 0, -0.005); at3(0.02, 0.003, 0, -0.011); at3(0.026, 0.006, 0, 0.005); at3(0.016, 0.005, 0, 0.0095); // little tree patch
};
const list = {
  // ---- the crew, after the game's own poster art
  hafi: ['hero', hafi({})],
  hafi_yell: ['face', hafi({ smile: 0.35, open: 2.1, arc: 6, mw: 0.95, lid: 0.0085, bv: [0.004, 0.0], tongue: 1 })],
  hafi_hurt: ['face', hafi({ smile: -0.7, open: 0.9, arc: 9, mw: 0.95, lid: -0.002, low: 0.0005, bv: [0.003, -0.005], crease: 0.8, glint: false })],
  hafi_win: ['face', hafi({ smile: 1.35, open: 1.6, arc: 14, mw: 1.15, lid: 0.0032, low: 0.0022, bv: [0.003, 0.002], crease: 1 })],
  pei: ['hero', (p) => {
    basics(p, { jaw: 0.009, smile: 0.3, stubble: 0.75, stubbleC: [150, 136, 132], iris: 0x5c6a70, browT: 1.35, ang: 0.35, lid: 0.0052, low: 0.0056, nose: 1.1, noseW: 1.12, fw: 1.07, fl: 1.04, fat: 0.35 }); p.head(hair.fade({ top: 0.019, hi: 0.004 }), HAIR);
    p.body(torsoF({ hem: 0.93, sleeve: 0.51, sl: 0.013, w: 1.05 }), TOP, (x, y, z) => (z > 0.05 && abs(x) < 0.075 * ss(1.0, 1.4, y) + 0.004 ? { reg: ACC, c: W3 } : W3));
    for (const q of [-1, 1]) { p.body((x, y, z) => smax(rbox(x * q - 0.085, y - 1.35, z - 0.12 + (y - 1.35) * 0.12, 0, 0, 0, 0.04, 0.075, 0.006, 0.005), x * q - 0.1 - (y - 1.3) * 0.35, 0.006), TOP, [235, 235, 245], 0.0085, [-0.18, 1.22, 0.06], [0.18, 1.46, 0.2]); p.geo(tube([[q * 0.04, 1.48, 0.12], [q * 0.043, 1.4, 0.145], [q * 0.046, 1.3, 0.15]], 0.0045), FIX, hex(0x2c2a2c), bodyW); p.geo(tube([[q * 0.11, 1.1, 0.12], [q * 0.15, 1.06, 0.1]], 0.004, 8), FIX, hex(0xc8ccd6), bodyW); }
    p.body(hoodF, ACC, W3, 0.0115, ...HB); p.body(pantsF({}), LEGS); shoes(p, 0x2a2420, 0x0f0f12);
  }],
  dayag: ['hero', (p) => {
    basics(p, { smile: 0.7, stubble: 0.5, stubbleC: [150, 100, 80], browT: 1.35, cheek: 0.6, fw: 0.97, fl: 1.08 }); p.head(hair.curly({ a: 0.011, t: 0.03, side: 0.3, f: 150 }), HAIR, W3, 0.0062, [-0.2, 1.4, -0.24], [0.2, 2.05, 0.2]); p.head(beardF({ t: 0.01, l: 0.008 }), HAIR); p.head(stacheF({}), HAIR);
    p.head(visorF, FIX, hex(0x08090d), 0.006); p.head(armsF, FIX, hex(0x0c0d12), 0.006); p.body(armF, SKIN, W3, 0.013); p.body(neckF, SKIN, W3, 0.012);
    p.body(torsoF({ hem: 0.85, sleeve: 0.2, sl: 0.018, loose: 0.018, w: 1.02 }), TOP, (x, y, z) => (z > 0.04 && abs(x) < (y - 1.36) * 0.55 ? { reg: SKIN, c: [235, 225, 220] } : W3)); p.body(pantsF({ loose: 0.02 }), LEGS); shoes(p, 0xe9edf3, 0xffffff);
    p.geo(tube([[0.07, 1.5, -0.06], [0.1, 1.49, 0.03], [0.085, 1.38, 0.135], [0.05, 1.25, 0.158], [0, 1.2, 0.155], [-0.05, 1.25, 0.158], [-0.085, 1.38, 0.135], [-0.1, 1.49, 0.03], [-0.07, 1.5, -0.06]], 0.0075, 60), FIX, hex(0x15171d), bodyW);
    const g = new THREE.CylinderGeometry(0.024, 0.024, 0.014, 20); g.rotateX(Math.PI / 2); g.translate(0.052, 1.17, 0.152); p.geo(g, FIX, hex(0xd7dde6), bodyW); p.geo(tube([[0, 1.2, 0.155], [0.03, 1.185, 0.157], [0.052, 1.17, 0.155]], 0.006, 10), FIX, hex(0x15171d), bodyW); p.geo(boxg(0.05, 0.07, 0.004, -0.085, 1.16, 0.142, 0, -0.35), FIX, hex(0xf1f4f8), bodyW); p.geo(boxg(0.03, 0.026, 0.005, -0.085, 1.172, 0.144, 0, -0.35), FIX, hex(0x4d86c4), bodyW);
  }],
  khvid: ['hero', (p) => {
    basics(p, { jaw: 0.007, smile: 0.75, open: 1.35, teeth: 1, tongue: 1, stubble: 1, stubbleC: [132, 128, 132], browT: 1.35, ang: -0.5, nose: 1.22, noseW: 1.1, iris: 0x5f7276, fat: 0.7, cheek: 0.8, lid: 0.0062, fw: 1.06, fl: 1.1 }); p.head(hair.fade({ top: 0, hi: -0.004 }), HAIR); p.head(capF, FIX, hex(0x1b1b21)); p.head(brimF, FIX, hex(0x131318), 0.006); p.geo(ball(0.011, hp([0, 0.137, -0.012])), FIX, hex(0x1b1b21), onHead);
    const T = torsoF({ hem: 0.88, sleeve: 0.515, sl: 0.016, loose: 0.018, w: 1.07, collar: 0.06 }); p.body(T, TOP); zip(p, 0.92, 1.48, 0xaab2c4, T); p.body(neckF, SKIN, W3, 0.012); p.body(pantsF({}), LEGS); shoes(p, 0x22252e, 0xe6e8ee); p.geo(boxg(0.05, 0.016, 0.005, 0.085, 1.33, 0.145, 0, 0.35), FIX, hex(0xe8ebf2), bodyW);
  }],
  yohai: ['hero', (p) => {
    basics(p, { jaw: 0.009, smile: -0.35, open: 0.16, teeth: 1, stubble: 1, stubbleC: [122, 98, 88], browT: 1.5, ang: 1.5, nose: 1.18, darkBrow: 1, iris: 0x4d7488, lid: 0.0056, low: 0.0054, fw: 1.02, fl: 1.08, cheek: 0.5 }); p.head(hair.spiky(), HAIR, (x, y) => { const t = ss(1.76, 1.95, y); return [lerp(238, 255, t), lerp(205, 255, t), lerp(130, 255, t)]; }, 0.0075, [-0.32, 1.6, -0.38], [0.32, 2.12, 0.24]);
    p.body(armF, SKIN, W3, 0.013); p.body(neckF, SKIN, W3, 0.012); p.body(torsoF({ hem: 0.9, sleeve: 0.17, sl: 0.02, w: 1.1, loose: 0.013 }), TOP, (x, y) => (y > 1.462 || (along(abs(x), y) > 0.155 && abs(x) > 0.2) ? { reg: ACC, c: W3 } : W3));
    const belt = pantsF({ loose: 0.034, top: 1.02 }); p.body((x, y, z) => smax(belt(x, y, z), 0.97 - y, 0.01), ACC, W3, 0.013); p.body(pantsF({ loose: 0.026, end: 0.15 }), LEGS); shoes(p, 0x1d3a78, 0xe23b2a);
    for (const q of [-1, 1]) p.geo(ball(0.0095, hp([q * 0.083, -0.006, 0.006])), FIX, hex(0x121318), onHead);
  }],
  seffif: ['hero', (p) => {
    basics(p, { smile: -0.1, stubble: 0.6, stubbleC: [110, 84, 70], browT: 1.2, ang: -0.9, fat: 0.5, iris: 0x4c5546, lid: 0.0048, low: 0.006, nose: 1.1, fw: 1.02, fl: 1.1 }); p.head(hair.messy({ a: 0.016, hi: 0.014 }), HAIR); p.head(beardF({ t: 0.012, l: 0.018 }), HAIR); p.head(stacheF({}), HAIR); p.body(armF, SKIN, W3, 0.013); p.body(neckF, SKIN, W3, 0.012);
    p.body(torsoF({ hem: 0.87, sleeve: 0.19, sl: 0.02, w: 1.12, loose: 0.02 }), TOP, (x, y, z) => (z > 0.05 && Math.pow(abs(sin(x * 63 + 2) * sin(y * 41 + x * 30)), 12) > 0.35 ? { reg: FIX, c: [150, 150, 158] } : W3)); p.body(pantsF({ loose: 0.016 }), LEGS); shoes(p, 0x34302d, 0xd0d4dc);
  }],
  // ---- arena rivals: invented characters
  orator: ['hero', (p) => { basics(p, { nose: 1.1, smile: 0.2, open: 0.5, browT: 1.1, fat: 0.4, iris: 0x4a3526 }); p.head(hair.side({}), HAIR); suit(p, 1, 0x1f4fb0, false); }],
  champ: ['hero', (p) => { basics(p, { jaw: 0.009, nose: 1.1, browT: 1.3, ang: 0.7, stubble: 0.3, iris: 0x53402c }); p.head(hair.fade({ top: 0.006, hi: 0.008 }), HAIR); suit(p, 1.14, 0xb3202c, false); }],
  host: ['hero', (p) => { basics(p, { smile: 0.8, open: 0.2, jaw: 0.004, nose: 1, browT: 1, iris: 0x4a3526 }); p.head(hair.short({ t: 0.013, top: 0.016, f: 150 }), HAIR); suit(p, 1.02, 0x2b6fc4, false); }],
  president: ['hero', (p) => { basics(p, { fat: 1, nose: 1.15, smile: 0.3, browT: 1.2, iris: 0x4b5a6b }); p.head(hair.short({ t: 0.008, top: 0.004, hi: 0.024, f: 200 }), HAIR); suit(p, 1.12, 0xb3202c, false); }],
  judge: ['hero', (p) => {
    basics(p, { fem: 1, nose: 0.9, brow: 0.6, browT: 0.85, ang: 0.3, lips: [196, 92, 92], smile: 0.1, iris: 0x4a3526 }); p.head(hair.bun({ t: 0.012 }), HAIR); suit(p, 0.95, 0xb3202c, false, 1);
    for (const q of [-1, 1]) { const g = new THREE.TorusGeometry(0.0235 * K, 0.0022 * K, 6, 26); g.translate(...hp([q * 0.031, 0.003, 0.1])); p.geo(g, FIX, hex(0x24262c), onHead); p.geo(tube([hp([q * 0.054, 0.005, 0.097]), hp([q * 0.08, 0.008, 0.03]), hp([q * 0.082, 0.004, -0.01])], 0.0024, 10, 5), FIX, hex(0x24262c), onHead); }
  }],
  // ---- crowd, tinted per person
  c0: ['crowd', (p) => { basics(p, { stubble: 0.4 }); p.head(hair.short({ t: 0.012, top: 0.012 }), HAIR); p.body(torsoF({ hem: 0.87, sleeve: 0.5, sl: 0.018, loose: 0.02 }), TOP); p.body(hoodF, TOP, [225, 225, 230], 0.024, ...HB); p.body(pantsF({}), LEGS); shoes(p, 0x2a2c33); }],
  c1: ['crowd', (p) => { basics(p, { fem: 1, nose: 0.85, brow: 0.6, browT: 0.8, smile: 0.6, lips: [214, 92, 98] }); p.head(hair.long({ t: 0.016 }), HAIR, W3, 0.016, [-0.22, 1.3, -0.26], [0.22, 1.99, 0.2]); p.body(armF, SKIN, W3, 0.026); p.body(torsoF({ fem: 1, w: 0.93, hem: 0.92, sleeve: 0.17, loose: 0.01 }), TOP); p.body(pantsF({ loose: 0.006 }), LEGS); shoes(p, 0xe8e8ee); }],
  c2: ['crowd', (p) => { basics(p, { stubble: 0.6, fat: 0.7 }); p.head(hair.curly({ hi: 0.01 }), HAIR); p.head(beardF({ t: 0.014, l: 0.015 }), HAIR); p.body(torsoF({ hem: 0.84, sleeve: 0.5, sl: 0.02, puff: 0.012, quilt: 0.012, w: 1.06 }), TOP); p.body(neckF, SKIN, W3, 0.02); p.body(pantsF({ loose: 0.018 }), LEGS); shoes(p, 0x4a3526, 0x1c1512); }],
  c3: ['crowd', (p) => { basics(p, { fem: 1, nose: 0.85, brow: 0.6, browT: 0.8, smile: 0.8, open: 0.4, lips: [206, 84, 90] }); p.head(hair.tail({ t: 0.011 }), HAIR, W3, 0.0155, [-0.2, 1.45, -0.3], [0.2, 1.99, 0.2]); p.body(torsoF({ fem: 1, w: 0.95, hem: 0.8, sleeve: 0.5, sl: 0.014, loose: 0.02 }), TOP); p.body(scarfF, ACC, W3, 0.022, ...SB); p.body(pantsF({ loose: 0.004 }), LEGS); shoes(p, 0x3a2720, 0x15100d); }],
  c4: ['crowd', (p) => { basics(p, { fat: 0.5, smile: 0.4, open: 0.5 }); p.head(hair.fade({ top: 0 }), HAIR); p.head(capF, ACC, W3, 0.015); p.head(brimF, ACC, [200, 200, 205], 0.011); p.body(armF, SKIN, W3, 0.026); p.body(neckF, SKIN, W3, 0.02); p.body(torsoF({ hem: 0.86, sleeve: 0.2, sl: 0.02, w: 1.08, loose: 0.02 }), TOP); p.body(pantsF({ loose: 0.016 }), LEGS); shoes(p, 0xd7dbe4); }],
  c5: ['crowd', (p) => { basics(p, { fem: 1, nose: 0.9, brow: 0.6, browT: 0.8, smile: 0.5, lips: [200, 96, 96] }); p.head(hair.bun({ t: 0.014 }), HAIR); p.body(torsoF({ fem: 1, hem: 0.88, sleeve: 0.5, sl: 0.02, loose: 0.02 }), TOP); p.body(neckF, SKIN, W3, 0.02); p.body(pantsF({ loose: 0.004, skirt: 0.52 }), LEGS); shoes(p, 0x26201f, 0x26201f); }],
  c6: ['crowd', (p) => { basics(p, { stubble: 0.2, smile: 0.3 }); p.head(hair.curly({ a: 0.016, t: 0.034, f: 95, hi: 0.004 }), HAIR, W3, 0.017); p.body(torsoF({ hem: 0.86, sleeve: 0.505, sl: 0.014, loose: 0.016 }), TOP, (x, y, z) => (z > 0.04 && abs(x) < (y - 1.0) * 0.16 ? { reg: ACC, c: W3 } : W3)); p.body(neckF, SKIN, W3, 0.02); p.body(pantsF({}), LEGS); shoes(p, 0xb2413a, 0xf2f2f5); }],
  c7: ['crowd', (p) => { basics(p, { fat: 0.8, nose: 1.15, brow: 1.2, smile: 0.2 }); p.head(hair.short({ t: 0.006, top: -0.004, hi: 0.04 }), HAIR); for (const q of [-1, 1]) { const g = new THREE.TorusGeometry(0.021 * K, 0.0026 * K, 4, 12); g.translate(...hp([q * 0.031, 0.002, 0.099])); p.geo(g, FIX, hex(0x22222a), onHead); } p.body(torsoF({ hem: 0.82, sleeve: 0.5, sl: 0.018, loose: 0.026, w: 1.08, collar: 0.03 }), TOP); p.body(neckF, SKIN, W3, 0.02); p.body(pantsF({ loose: 0.016 }), LEGS); shoes(p, 0x211a17, 0x0d0b0a); }],
  c8: ['crowd', (p) => { basics(p, { stubble: 0.7, brow: 1.1, smile: 0.2 }); hoodie(p, torsoF({ hem: 0.85, sleeve: 0.505, sl: 0.022, loose: 0.026, w: 1.05 })); p.body(pantsF({ loose: 0.016 }), LEGS); shoes(p, 0x17181d, 0xc9ccd4); }],
  c9: ['crowd', (p) => { basics(p, { fem: 1, nose: 0.85, brow: 0.6, browT: 0.8, smile: 0.5, lips: [200, 88, 92] }); p.head((x0, y, z) => { const x = abs(x0); return smin(cap(x, y, z, [0.058, 0.04, 0.062], [0.072, -0.06, 0.052], 0.013, 0.016), cap(x, y, z, [0.072, -0.06, 0.052], [0.062, -0.17, 0.085], 0.018, 0.009), 0.01) - 0.0015 * sin(y * 90); }, HAIR); hoodie(p, torsoF({ fem: 1, hem: 0.86, sleeve: 0.505, sl: 0.02, loose: 0.022 })); p.body(pantsF({ loose: 0.004 }), LEGS); shoes(p, 0x1b1c22, 0xd5d8df); }],
  cop: ['crowd', (p) => {
    p.hb = 0.026; basics(p, { jaw: 0.004, stubble: 0.25, hands: 0 }); p.hands(0.004, FIX, hex(0x15161b)); p.body(torsoF({ hem: 0.88, sleeve: 0.5, sl: 0.018, loose: 0.014, w: 1.06 }), FIX, hex(0x1d2d52)); p.body(neckF, SKIN, W3, 0.02); p.body(vestF, FIX, (x, y) => hex(y > 1.24 && y < 1.31 ? 0xc9d4de : 0x10141f), 0.02); p.head(helmetF, FIX, hex(0x14213f), 0.014);
    p.head((x, y, z) => smax(smax(abs(ell(x, y, z, 0, 0.02, 0, 0.104, 0.125, 0.123)) - 0.003, abs(y) - 0.05, 0.01), 0.04 - z, 0.005), FIX, hex(0x5c7896), 0.011); p.body(pantsF({ loose: 0.018 }), FIX, hex(0x16213d)); const belt = pantsF({ loose: 0.032 }); p.body((x, y, z) => smax(belt(x, y, z), 0.94 - y, 0.01), FIX, hex(0x0c0d12), 0.02); shoes(p, 0x0c0d11, 0x0c0d11);
  }],
  runner: ['crowd', (p) => { p.hb = 0.026; basics(p, { stubble: 0.35, ang: 1 }); p.head(hair.short({ t: 0.01, top: 0.01 }), HAIR); p.head((x, y, z) => smax(ell(x, y, z, 0, 0.035, -0.012, 0.0905, 0.12, 0.111), abs(y - 0.062 - z * 0.06) - 0.013, 0.005), ACC, W3, 0.011); p.body(armF, SKIN, W3, 0.022); p.body(neckF, SKIN, W3, 0.02); p.body(torsoF({ hem: 0.87, sleeve: 0.19, sl: 0.02, loose: 0.016 }), TOP); p.body(pantsF({ loose: 0.014 }), LEGS); shoes(p, 0xe9ecf2); }],
};

// Detail levels: normals, paint and regions steer the simplifier, so faces and seams survive longest.
function reduce(p, tris) {
  const n = p.v.length, P = new Float32Array(n * 3), A = new Float32Array(n * 7), idx = Uint32Array.from(p.I);
  p.v.forEach((v, i) => { P.set(v.p, i * 3); A.set([...v.n, ...v.c.map((c) => c / 255), v.r / 2], i * 7); });
  const [out] = MO.simplifyWithAttributes(idx, P, 3, A, 7, [0.35, 0.35, 0.35, 0.5, 0.5, 0.5, 1], null, tris * 3, 0.06, []);
  const map = new Map(), v = [], I = Array.from(out, (i) => { let q = map.get(i); if (q === undefined) { q = v.length; map.set(i, q); v.push(p.v[i]); } return q; });
  return { name: p.name, v, I };
}
const LODS = { face: [24000, 8000], hero: [36000, 9000], crowd: [6000, 1500] };

// ---- file layout per vertex (24 bytes): pos i16x3 (1/10000 m) + pad, normal i8x3 + ao, rgb + region, bone x4, weight x4
function encode(p) {
  const n = p.v.length, V = Buffer.alloc(n * 24), I = n > 65535 ? Uint32Array.from(p.I) : Uint16Array.from(p.I);
  p.v.forEach((v, i) => {
    const o = i * 24; v.p.forEach((c, k) => V.writeInt16LE(Math.round(clamp(c, -3, 3) * 10000), o + k * 2)); v.n.forEach((c, k) => V.writeInt8(Math.round(clamp(c || 0, -1, 1) * 127), o + 8 + k)); V.writeInt8(Math.round(clamp(v.ao) * 127), o + 11);
    v.c.forEach((c, k) => V.writeUInt8(Math.round(clamp(c, 0, 255)), o + 12 + k)); V.writeUInt8(v.r, o + 15);
    let left = 255; v.w.forEach(([b, w], k) => { const q = k === 2 ? left : Math.min(left, Math.round(w * 255)); left -= q; V.writeUInt8(b, o + 16 + k); V.writeUInt8(q, o + 20 + k); });
  });
  return { name: p.name, n, m: I.length, w: I.BYTES_PER_ELEMENT, V, I: Buffer.from(I.buffer) };
}
if (isMainThread) {
  const only = process.argv.slice(2), names = Object.keys(list).filter((n) => !only.length || only.includes(n)), todo = [...names].sort((a, b) => (list[b][0] === 'hero') - (list[a][0] === 'hero')), done = {};
  const lane = async () => { for (let n; (n = todo.shift()); ) await new Promise((ok, no) => new Worker(new URL(import.meta.url), { workerData: n }).once('message', (r) => { done[n] = r; console.log(n.padEnd(10), r.map((l) => l.n + 'v ' + l.m / 3 + 't').join('  ')); ok(); }).once('error', no)); };
  await Promise.all(Array.from({ length: 6 }, lane));
  const meta = only.length ? JSON.parse(fs.readFileSync('src/gfx/people.json')) : {}; let off = 0; fs.mkdirSync('public/people', { recursive: true });
  for (const name of names) { const bufs = []; let o = 0; meta[name] = done[name].map((r) => { const V = Buffer.from(r.V), I = Buffer.from(r.I), pad = Buffer.alloc((4 - (I.length % 4)) % 4), m = { v: o, n: r.n, i: o + V.length, m: r.m, w: r.w }; bufs.push(V, I, pad); o += V.length + I.length + pad.length; return m; }); fs.writeFileSync('public/people/' + name + '.bin', Buffer.concat(bufs)); off += o; }
  fs.writeFileSync('src/gfx/people.json', JSON.stringify(meta)); console.log((off / 1e6).toFixed(2), 'MB');
} else { const [q, f] = list[workerData], p = new Person(workerData, ...D[q]); f(p); await MO.ready; parentPort.postMessage(LODS[q].map((t) => encode(reduce(p, workerData === 'cop' || workerData === 'runner' ? t * 1.4 : t)))); }
