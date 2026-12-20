// Sky, Tel Aviv skyline and the reusable street furniture: palms, lamps, cars, horses, flags.
import * as THREE from 'three';
import { scene, R, U, night, uber, onBegin, onEnd, cam, tier, light, glow, spark } from './engine.js';
import { Kit, kit, Pool, Blocks, canvasTex, instances } from './build.js';
import { meshSDF, smin, smax, ell, cap } from './sdf.js';

let sd = 77; export const rnd = () => ((sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0) / 4294967296);
const sin = Math.sin, cos = Math.cos, PI = Math.PI;

// ---------- sky and skyline travel with the camera, so every chapter keeps the same horizon
export const skyU = { uTop: { value: new THREE.Color(0.006, 0.011, 0.042) }, uMid: { value: new THREE.Color(0.06, 0.045, 0.16) }, uLow: { value: new THREE.Color(0.62, 0.24, 0.13) }, uStar: { value: 1 } };
export const backdrop = new THREE.Group(); scene.add(backdrop);
{
  const m = new THREE.Mesh(new THREE.SphereGeometry(700, 48, 24), new THREE.ShaderMaterial({ uniforms: { ...U, ...skyU }, side: THREE.BackSide, depthWrite: false, toneMapped: false, vertexShader: 'varying vec3 d; void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d; uniform sampler2D uNoise; uniform vec3 uTop,uMid,uLow; uniform float uT,uStar; float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
     void main(){ vec3 v=normalize(d); float y=max(v.y,0.); float w=.55+.45*dot(normalize(v.xz+1e-4),normalize(vec2(.25,-1.))); vec3 c=mix(uMid,uTop,smoothstep(.03,.5,y)); c=mix(c,uLow*mix(.35,1.,w),exp(-y*11.)*.9); c+=vec3(.2,.07,.12)*exp(-y*5.)*w*.35;
      vec2 cu=v.xz/(y+.16)*.16; float n=texture2D(uNoise,cu+vec2(uT*.0009,0.)).r*.6+texture2D(uNoise,cu*2.7-vec2(uT*.0013,.3)).r*.4; float cl=smoothstep(.47,.72,n)*smoothstep(0.,.09,y); vec3 cc=mix(vec3(.3,.12,.13),vec3(.03,.035,.085),smoothstep(0.,.34,y)); cc+=uLow*.5*smoothstep(.5,.8,n)*exp(-y*6.)*w; c=mix(c,cc,cl*.8);
      vec2 s=vec2(atan(v.x,v.z)*60.,v.y*95.),id=floor(s); float r=h(id); if(r>.955){ float t=length(fract(s)-.5-(vec2(h(id+3.),h(id+7.))-.5)*.6); c+=vec3(.75,.85,1.)*smoothstep(.11,.0,t)*(r-.95)*16.*smoothstep(.08,.35,y)*(1.-cl)*uStar*(.7+.3*sin(uT*2.+r*900.)); }
      vec3 ml=normalize(vec3(-.62,.5,-.62)); float md=dot(v,ml); c+=vec3(1.1,1.08,.95)*smoothstep(.99964,.99974,md)*(.5+.6*texture2D(uNoise,v.xy*9.).r)*.95+vec3(.1,.13,.2)*pow(max(md,0.),900.)+vec3(.03,.04,.07)*pow(max(md,0.),40.);
      gl_FragColor=vec4(c,1.); }` })); m.frustumCulled = false; m.renderOrder = -5; backdrop.add(m);
  const b = new Blocks(), tall = 1.0;
  // the three towers everyone knows: triangle, circle, square
  const tri = [], R0 = 25; for (let i = 0; i < 3; i++) { const a = 0.3 + (i * 2 * PI) / 3; for (const o of [-0.16, 0.16]) tri.push([-74 + R0 * cos(a + o), 372 + R0 * sin(a + o)]); }
  b.round(8, 372, 22, 0, 158 * tall, 1, 0x8fa6c4, 0.31, 40); b.prism(tri, 0, 138 * tall, 1, 0x8ea2bd, 0.52); b.prism([[62, 350], [98, 358], [90, 394], [54, 386]], 0, 124 * tall, 1, 0x8c9db6, 0.77);
  for (let i = 0; i < 150; i++) { const a = (i / 150) * 2 * PI + rnd() * 0.04, near = i % 3 === 0, d = near ? 170 + rnd() * 70 : 260 + rnd() * 180; let h = (near ? 18 : 28) + Math.pow(rnd(), 2.4) * 84; const front = Math.abs(Math.atan2(sin(a), cos(a))) < 0.36; if (front) h = Math.min(h, near ? 20 : 44); const w = 16 + rnd() * 20, e = 14 + rnd() * 18; b.box(sin(a) * d, cos(a) * d, w, e, 0, h, rnd() < 0.5 ? 1 : rnd() < 0.5 ? 0 : 2, [0x6b7690, 0x7b7482, 0x58637c, 0x8a8490][i % 4], rnd()); }
  const c = b.build(); c.frustumCulled = false; backdrop.add(c);
  const tops = kit((k) => { for (const [x, z, y] of [[8, 372, 158], [-74, 372, 138], [76, 372, 124]]) { k.rod(x, y, z, x, y + 17, z, 0.5, 0x99a3b5, 0.5, 0.4, 0, 5, 0.12); k.ball(x, y + 17.4, z, 1.1, 1.1, 1.1, 0xff2436, 0.5, 0, 9, 6); for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * PI; if (x === 8) k.box(x + 22.3 * cos(a), y - 1.2, z + 22.3 * sin(a), 2.2, 0.7, 2.2, 0x3f8cff, 0.5, 0, 3.4); } } for (const s of [-1, 1]) k.box(0, 0, 0, 0, 0, 0, 0); }, { cast: false }); backdrop.add(tops);
}
onBegin(() => { const g = U.uLMr.value; backdrop.position.set(cam.position.x * 0.93, -2 + g.w * 0.5, cam.position.z * 0.93); });
export function bakeEnvironment() { const p = new THREE.PMREMGenerator(R), s = new THREE.Scene(), keep = backdrop.position.clone(); backdrop.position.set(0, -2, 0); s.add(backdrop); const g = new THREE.Mesh(new THREE.CircleGeometry(600, 24), new THREE.MeshBasicMaterial({ color: 0x0a0b12 })); g.rotation.x = -PI / 2; g.position.y = -3; s.add(g); for (let i = 0; i < 14; i++) { const a = i * 2.4, l = new THREE.Mesh(new THREE.SphereGeometry(1.1, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(i % 3 ? 9 : 2.5, i % 3 ? 5.2 : 4.5, i % 3 ? 2 : 11) })); l.position.set(sin(a) * 15, 6 + (i % 4), cos(a) * 15); s.add(l); } scene.environment = p.fromScene(s, 0.015, 0.1, 900).texture; scene.environmentIntensity = 0.75; scene.add(backdrop); backdrop.position.copy(keep); p.dispose(); }

// ---------- palms: curved trunk, real leaflets, wind in the vertex shader
const leafMat = night(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide }), { key: 'leaf', rim: 1.4, vert: (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  { vec3 ip=instanceMatrix[3].xyz; float a=max(0.,length(position.xz)-.1); transformed.y+=sin(uT*1.3+ip.x*1.7+ip.z+position.x*1.1)*.05*a*a*.35; transformed.xz+=sin(uT*1.9+ip.z*2.+position.y*2.)*.022*a; }`); } });
function palmGeo(leaves, seg) {
  const tr = new Kit(), L = 7.4; tr.path([[0, 0, 0], [0.1, 2.5, 0.02], [0.06, 5, 0.04], [0, L, 0]], 0.17, 0x6b5442, 0.9, 0, 0, 22, 9); for (let i = 0; i < 24; i++) { const y = i * 0.305 + 0.1; tr.geo(new THREE.CylinderGeometry(0.205 - y * 0.006, 0.17, 0.12, 9, 1).translate(0.1 * sin((y / L) * PI), y, 0), i % 2 ? 0x7d624b : 0x5b4636, 0.95); } tr.ball(0, L, 0, 0.26, 0.34, 0.26, 0x6e5a34, 0.9);
  const P = [], N = [], K = [], I = [], c = new THREE.Color(), v = new THREE.Vector3(); const tri = (a, b, d, n, col) => { const k = P.length / 3; c.set(col); for (const p of [a, b, d]) { P.push(...p); N.push(n.x, n.y, n.z); K.push(c.r, c.g, c.b); } I.push(k, k + 1, k + 2); };
  for (let j = 0; j < leaves; j++) { const a = j * 2.39996, up = 1 - j / leaves, len = 2.5 + 0.5 * sin(j * 3), dx = cos(a), dz = sin(a), rise = 0.2 + 1.5 * up, pt = (t) => [dx * len * t * (1 - 0.18 * t * t), L + 0.15 + rise * t * 1.25 - (1.1 + 1.65 * up * 0.6 + 0.9 * (1 - up)) * t * t * 1.15, dz * len * t * (1 - 0.18 * t * t)];
    const col = j > leaves * 0.86 ? 0x6b5a31 : j % 3 ? 0x2d5d3b : 0x3b7044; for (let i = 0; i < seg; i++) { const t = 0.12 + (0.88 * i) / seg, p = pt(t), q = pt(Math.min(1, t + 0.9 / seg)), ll = 0.62 * Math.pow(sin(Math.min(1, t * 1.02) * PI * 0.94 + 0.12), 0.6) + 0.07; for (const s of [-1, 1]) { const ox = -dz * s, oz = dx * s, e = [p[0] + ox * ll * 0.82 + dx * ll * 0.6, p[1] - ll * 0.34, p[2] + oz * ll * 0.82 + dz * ll * 0.6]; v.set(ox * 0.35, 0.9, oz * 0.35).normalize(); tri(p, q, e, v, col); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); return [tr.build({ geo: true }), g];
}
const PALM = palmGeo(22, tier.name === 'high' ? 20 : 12);
export const palms = (list, cast = true) => { const g = new THREE.Group(); g.add(instances(PALM[0], uber, list, cast), instances(PALM[1], leafMat, list, cast)); return g; };
export class Palms { constructor(cap) { this.a = new Pool(PALM[0], uber, cap); this.b = new Pool(PALM[1], leafMat, cap); } add(...a) { this.a.add(...a); this.b.add(...a); } }

// ---------- street lamps: pole, arm, warm head
export const lampGeo = kit((k) => { k.rod(0, 0, 0, 0, 0.5, 0, 0.13, 0x3a4152, 0.5, 0.7); k.rod(0, 0.4, 0, 0, 5.7, 0, 0.075, 0x4a5368, 0.45, 0.7, 0, 8, 0.05); k.path([[0, 5.6, 0], [0.08, 6.1, 0], [0.5, 6.35, 0], [1.1, 6.33, 0]], 0.045, 0x4a5368); k.rbox(1.35, 6.3, 0, 0.78, 0.1, 0.3, 0.05, 0x2c3344, 0.4, 0.6); k.box(1.36, 6.24, 0, 0.62, 0.03, 0.2, 0xffd39a, 0.5, 0, 14); }, { geo: true });

// ---------- cars
function loft(k, rows, col, r, m) { // rows of [x, y, z] rings (half sections), mirrored, smooth shaded
  const P = [], I = [], n = rows[0].length; for (const s of [1, -1]) { const b = P.length / 3; for (const row of rows) for (const [x, y, z] of row) P.push(x * s, y, -z); for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n - 1; j++) { const a = b + i * n + j, c = a + n; if (s > 0) I.push(a, c, a + 1, a + 1, c, c + 1); else I.push(a, a + 1, c, a + 1, c + 1, c); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const N = g.attributes.normal; // outward check
  let v = 0; for (let i = 0; i < N.count; i++) v += N.getX(i) * P[i * 3] + N.getY(i) * (P[i * 3 + 1] - 0.6); if (v < 0) { for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } g.setIndex(I); g.computeVertexNormals(); } k.geo(g, col, r, m); }
const lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function car(k, col, { suv = 0, police = 0 } = {}) {
  const L = 2.16, H = 1.4 + suv * 0.24, hood = (z) => lerp(0.79, 0.93 + suv * 0.06, ss(2.2, 0.75, z)) - 0.1 * ss(-1.5, -2.25, z), hw = (z) => 0.93 - 0.1 * Math.pow(Math.abs(z) / L, 4), rows = [];
  for (let i = 0; i <= 26; i++) { const t = (i / 26) * 2 - 1, z = L * Math.sign(t) * (1 - Math.pow(1 - Math.abs(t), 1.35)), w = hw(z), y = hood(z), e = ss(1, 0.93, Math.abs(z) / L), yb = lerp(0.36, 0.23, e), yt = lerp(y - 0.13, y, e), q = lerp(0.82, 1, e); rows.push([[0, yb, z], [(w - 0.1) * q, yb, z], [(w - 0.015) * q, yb + 0.07, z], [w * q, lerp(yb, yt, 0.45), z], [(w - 0.012) * q, lerp(yb, yt, 0.6), z], [(w - 0.035) * q, yt - 0.075, z], [(w - 0.1) * q, yt - 0.012, z], [(w - 0.3) * q, yt + 0.018, z], [0, yt + 0.03, z]]); }
  rows.unshift(rows[0].map(([x, y, z]) => [x * 0.2, lerp(y, 0.55, 0.6), z - 0.01])); rows.push(rows[27 - 0].map(([x, y, z]) => [x * 0.2, lerp(y, 0.55, 0.6), z + 0.01])); loft(k, rows, col, 0.24, 0.35);
  const z0 = -1.72 - suv * 0.25, z1 = 1.02, t0 = -1.0 - suv * 0.75, t1 = 0.28, by = 0.9 + suv * 0.05, ring = (f, y) => { const a = lerp(z0, t0, f), b = lerp(z1, t1, f), w = lerp(0.82, 0.635, f), p = []; for (let i = 0; i <= 16; i++) { const u = (i / 16) * PI, c = cos(u), s = sin(u), r = Math.pow(Math.pow(Math.abs(c), 5) + Math.pow(s, 5), -0.2); p.push([s * r * w, y, (a + b) / 2 - (c * r * (b - a)) / 2]); } return p; };
  loft(k, [ring(0, by - 0.05), ring(0.35, lerp(by, H, 0.36)), ring(0.7, lerp(by, H, 0.71)), ring(0.97, H - 0.02)], 0x0b1220, 0.06, 0.1); // glass
  const top = ring(0.95, H - 0.035); loft(k, [top, ring(1.02, H), ring(1.08, H + 0.022).map(([x, y, z]) => [x * 0.86, y, (z - (t0 + t1) / 2) * 0.88 + (t0 + t1) / 2]), top.map(() => [0, H + 0.036, (t0 + t1) / 2])], col, 0.24, 0.35);
  const rb = ring(0, by - 0.02), rt = ring(1, H - 0.012); for (const q of [1, -1]) for (const [i, r] of [[3, 0.036], [8, 0.04], [13, 0.036]]) k.rod(rb[i][0] * q * 1.004, rb[i][1], i === 8 ? -0.3 : rb[i][2], rt[i][0] * q * 1.01, rt[i][1], i === 8 ? -0.3 : rt[i][2], r, i === 8 ? 0x0a0c12 : col, 0.3, 0.3, 0, 6);
  for (const q of [1, -1]) { for (const z of [1.34, -1.34]) { k.rod(0.7 * q, 0.37, z, 0.936 * q, 0.37, z, 0.405, 0x050608, 0.95, 0, 0, 26); k.rod(0.74 * q, 0.335, z, 0.955 * q, 0.335, z, 0.335, 0x0b0c10, 0.85, 0, 0, 24); k.rod(0.9 * q, 0.335, z, 0.963 * q, 0.335, z, 0.215, 0x9ba4b5, 0.25, 0.9, 0, 20); for (let i = 0; i < 5; i++) { const a = (i / 5) * 2 * PI; k.box(0.966 * q, 0.335 + 0.12 * cos(a), z + 0.12 * sin(a), 0.006, 0.05, 0.05, 0x111319, 0.8); } k.rod(0.95 * q, 0.335, z, 0.972 * q, 0.335, z, 0.05, 0x22262f, 0.4, 0.5, 0, 10); }
    k.rbox(0.64 * q, 0.655, 2.075, 0.42, 0.12, 0.12, 0.05, 0xf2f8ff, 0.2, 0, 4); k.rbox(0.66 * q, 0.72, -2.085, 0.4, 0.11, 0.1, 0.04, 0xff2012, 0.3, 0, 4.5); k.rbox(0.99 * q, 1.0, 0.72, 0.2, 0.13, 0.12, 0.05, col, 0.3, 0.3); k.box(0.925 * q, 0.72, -0.12, 0.02, 0.018, 0.14, 0xb8bfcc, 0.3, 0.8); k.box(0.93 * q, 0.62, -0.3, 0.012, 0.5, 0.012, 0x05060a, 0.9); k.box(0.93 * q, 0.62, 0.68, 0.012, 0.46, 0.012, 0x05060a, 0.9); }
  k.rbox(0, 0.5, 2.15, 1.1, 0.16, 0.04, 0.02, 0x0c0e14, 0.5, 0.4); k.box(0, 0.335, 2.165, 0.5, 0.11, 0.02, 0xf6c22c, 0.5); k.box(0, 0.52, -2.165, 0.5, 0.11, 0.02, 0xf6c22c, 0.5); k.rbox(0, 0.3, -2.12, 1.4, 0.16, 0.08, 0.04, 0x14161d, 0.8);
  if (police) { k.rbox(0, H + 0.1, -0.35, 1.15, 0.12, 0.3, 0.05, 0x1a2030, 0.3); for (const q of [1, -1]) { k.box(0.929 * q, 0.7, 0, 0.02, 0.2, 3.5, 0x1742c8, 0.35); k.box(0.933 * q, 0.56, 0, 0.02, 0.05, 3.5, 0xf4f7ff, 0.35, 0, 0.25); } k.box(0, 0.985, 1.3, 1.1, 0.012, 0.5, 0x1742c8, 0.3); }
}
export const CAR_COL = [0xcfd8e4, 0xc22d22, 0x1c5bb0, 0x5c6372, 0xd9962a, 0x262b38];
let carPools; export const carPool = (i) => (carPools ||= CAR_COL.map((c, j) => new Pool(kit((k) => car(k, c, { suv: j % 3 === 1 ? 1 : 0 }), { geo: true }), uber, 40)))[i % 6];

// ---------- mounted police: sculpted body, articulated legs
let horseP; export function horse() {
  if (horseP) return horseP; const f = (x0, y, z) => { const x = Math.abs(x0); let t = smin(ell(x, y, z, 0, 1.27, 0.02, 0.29, 0.34, 0.72), ell(x, y, z, 0, 1.28, -0.56, 0.3, 0.37, 0.34), 0.12); t = smin(t, ell(x, y, z, 0, 1.26, 0.5, 0.28, 0.38, 0.33), 0.12); t = smin(t, cap(x, y, z, [0, 1.42, 0.62], [0, 2.02, 1.05], 0.235, 0.13), 0.14); t = smin(t, ell(x, y, z, 0, 2.06, 1.12, 0.105, 0.135, 0.16), 0.07); t = smin(t, cap(x, y, z, [0, 2.04, 1.16], [0, 1.74, 1.5], 0.1, 0.066), 0.07); t = smin(t, ell(x, y, z, 0, 1.72, 1.52, 0.072, 0.07, 0.085), 0.04); t = smin(t, cap(x, y, z, [0.06, 2.14, 1.04], [0.09, 2.32, 1.06], 0.034, 0.008), 0.03); t = smax(t, -ell(x, y, z, 0.1, 2.07, 1.2, 0.02, 0.022, 0.026), 0.02); t = smin(t, cap(x, y, z, [0.13, 1.1, 0.56], [0.15, 0.95, 0.55], 0.14, 0.1), 0.1); return smin(t, cap(x, y, z, [0.14, 1.15, -0.62], [0.16, 0.95, -0.64], 0.19, 0.115), 0.1); };
  const body = kit((k) => { const g = meshSDF(f, [-0.5, 0.75, -1.1], [0.5, 2.45, 1.75], 0.036); g.rotateY(PI); k.geo(g, (v) => (-v.z > 1.43 && v.y < 1.85 ? 0x1b1210 : 0x5a3322), 0.5);
    for (let i = 0; i < 17; i++) { const t = i / 16; k.ball(0.03 * sin(i * 2), lerp(1.62, 2.23, t), lerp(0.42, 0.98, t), 0.05, 0.13, 0.1, 0x17100e, 0.7, 0, 0, 8); } k.path([[0, 1.5, -0.85], [0, 1.42, -1.08], [0.03, 1.0, -1.16], [0, 0.55, -1.1]], 0.075, 0x17100e, 0.7, 0, 0, 14, 7);
    k.rbox(0, 1.6, -0.05, 0.5, 0.1, 0.62, 0.05, 0x1a1210, 0.5); for (const q of [1, -1]) { k.rbox(0.3 * q, 1.28, -0.08, 0.05, 0.5, 0.62, 0.02, 0x182a58, 0.7); k.box(0.328 * q, 1.12, -0.08, 0.012, 0.05, 0.6, 0xd6f0ff, 0.4, 0, 0.8); k.ball(0.098 * q, 2.075, 1.19, 0.02, 0.022, 0.024, 0x050505, 0.1); k.path([[0.11 * q, 1.84, 1.36], [0.2 * q, 1.75, 0.8], [0.12 * q, 1.82, 0.25]], 0.012, 0x120c0a, 0.6, 0, 0, 10, 5); } k.geo(new THREE.TorusGeometry(0.108, 0.013, 6, 18).rotateX(0.9).translate(0, 1.86, -1.36), 0x120c0a, 0.6); }, { geo: true });
  const up = kit((k) => { k.rod(0, 0, 0, 0, -0.48, 0, 0.125, 0x5a3322, 0.5, 0, 0, 12, 0.07); k.ball(0, -0.48, 0, 0.074, 0.08, 0.08, 0x4a2a1c, 0.5); }, { geo: true }), low = kit((k) => { k.rod(0, 0, 0, 0, -0.42, 0, 0.066, 0x2a1915, 0.5, 0, 0, 12, 0.046); for (const y of [-0.16, -0.26]) k.rod(0, y, 0, 0, y - 0.05, 0, 0.068, 0xe4f36a, 0.4, 0, 1.2, 12); k.rod(0, -0.42, 0, 0, -0.54, 0.03, 0.055, 0x100c0b, 0.5, 0, 0, 12, 0.078); }, { geo: true });
  return (horseP = { body: new Pool(body, uber, 6), up: new Pool(up, uber, 24), low: new Pool(low, uber, 24) });
}

// ---------- cloth flags with a travelling wave
const israel = canvasTex(440, 320, (g, w, h) => { const l = g.createLinearGradient(0, 0, w, 0); g.fillStyle = '#f4f6fb'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b50b4'; g.fillRect(0, h * 0.094, w, h * 0.156); g.fillRect(0, h * 0.75, w, h * 0.156); g.strokeStyle = '#1b50b4'; g.lineWidth = h * 0.034; g.lineJoin = 'miter'; for (const q of [1, -1]) { g.beginPath(); for (let i = 0; i < 3; i++) { const a = -PI / 2 * q + (i * 2 * PI) / 3; g.lineTo(w / 2 + cos(a) * h * 0.19, h / 2 + sin(a) * h * 0.19); } g.closePath(); g.stroke(); } });
const plain = (c, t) => canvasTex(256, 176, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(0, h * 0.4, w, h * 0.2); g.fillStyle = t; g.font = '900 30px Arial'; });
const golani = canvasTex(440, 300, (g, w, h) => { g.fillStyle = '#f09a12'; g.fillRect(0, 0, w, h); }); { const im = new Image(); im.onload = () => { const g = golani.image.getContext('2d'); g.drawImage(im, 110, 4, 212, 292); golani.needsUpdate = true; }; im.src = 'golani.webp'; }
class Flags {
  constructor(tex, cap) {
    const g = new THREE.InstancedBufferGeometry(), s = new THREE.PlaneGeometry(1, 1, 18, 8); g.index = s.index; for (const k of ['position', 'normal', 'uv']) g.setAttribute(k, s.attributes[k]); this.a = new Float32Array(cap * 4); this.b = new Float32Array(cap * 4); this.cap = cap; this.n = 0; this.g = g;
    for (const [k, v] of [['iA', this.a], ['iB', this.b]]) { const t = new THREE.InstancedBufferAttribute(v, 4); t.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, t); }
    const m = night(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.07 }), { key: 'flag', rim: 0.8, vhead: 'attribute vec4 iA,iB;', vert: (q) => { q.vertexShader = q.vertexShader.replace('#include <beginnormal_vertex>', `float fu=uv.x,fv=1.-uv.y,ft=uT*5.2+iB.z; float wa=fu*8.-ft+fv*1.4; float am=iB.y*.16*smoothstep(0.,.35,fu); float wv=sin(wa)*am+sin(wa*1.9+1.3)*am*.35; float dw=(cos(wa)*8.*am+cos(wa*1.9+1.3)*15.2*am*.35)/iB.x; vec2 fd=vec2(cos(iA.w),sin(iA.w)); vec3 objectNormal=normalize(vec3(fd.y,0.,-fd.x)*-1.-vec3(fd.x,0.,fd.y)*-dw*-1.+vec3(0.,.12*sin(wa),0.));`).replace('#include <begin_vertex>', 'vec3 transformed=iA.xyz+vec3(fd.x,0.,fd.y)*fu*iB.x*(1.-.05*fu)+vec3(-fd.y,0.,fd.x)*wv+vec3(0.,-fv*iB.y-fu*fu*.1*iB.x+.05*sin(wa*.7)*fu*iB.y,0.);'); } });
    this.m = new THREE.Mesh(g, m); this.m.frustumCulled = false; this.m.receiveShadow = true; scene.add(this.m);
  }
  add(x, y, z, yaw, w, h, ph) { if (this.n >= this.cap) return; const i = this.n++ * 4; this.a[i] = x; this.a[i + 1] = y; this.a[i + 2] = -z; this.a[i + 3] = yaw; this.b[i] = w; this.b[i + 1] = h; this.b[i + 2] = ph; }
}
const F = { israel: new Flags(israel, 130), golani: new Flags(golani, 24), red: new Flags(plain('#e01e3c'), 6), blue: new Flags(plain('#2468f0'), 6) }, poles = new Pool(kit((k) => k.rod(0, 0, 0, 0, 1, 0, 0.016, 0xc9945c, 0.6, 0, 0, 6), { geo: true }), uber, 170);
onBegin(() => { for (const f of Object.values(F)) f.n = 0; }); onEnd(() => { for (const f of Object.values(F)) { f.g.instanceCount = f.n; f.m.visible = f.n > 0; f.g.attributes.iA.needsUpdate = f.g.attributes.iB.needsUpdate = true; } });
// pole foot, pole height, direction the cloth flies (game yaw), kind, scale
export function cloth(x, y, z, height, yaw, kind, s = 1, thick = 1) { poles.add(x, y, z, 0, [thick, height, thick]); const w = (kind === 'golani' ? 1.12 : 1.06) * s; F[kind].add(x, y + height - 0.02, z, yaw, w, w * 0.68, x * 3 + z); }

// ---------- hand-held signs
const words = [['דמוקרטיה', '#163a86', '#fff'], ['קפלן', '#111', '#ffd21f'], ['חופש', '#fff', '#c4212b'], ['ביחד', '#fff', '#1c57b8'], ['די!', '#d1202c', '#fff'], ['לב אחד', '#fff', '#222d4a']];
const signP = words.map(([t, f, b]) => { const tex = canvasTex(256, 168, (g, w, h) => { g.fillStyle = b; g.fillRect(0, 0, w, h); g.strokeStyle = f; g.globalAlpha = 0.35; g.lineWidth = 5; g.strokeRect(9, 9, w - 18, h - 18); g.globalAlpha = 1; g.fillStyle = f; g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 84px Arial'; g.fillText(t, w / 2, h / 2 + 6, w - 40); }); const geo = new THREE.PlaneGeometry(0.92, 0.6); return new Pool(geo, night(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, side: THREE.FrontSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.05 }), { key: 'sign' }), 40); });
export function sign(i, x, y, z, yaw, roll = 0) { const p = signP[Math.abs(i) % signP.length]; p.add(x + 0.012 * sin(yaw), y + 0.55, z + 0.012 * cos(yaw), yaw + PI, 1, 0, roll); p.add(x, y + 0.55, z, yaw, 1, 0, -roll); poles.add(x, y - 0.35, z, 0, [1.1, 1.2, 1.1]); }

// ---------- fire: layered flames, embers, smoke and its own pulsing light
export function bonfire(x, y, z, t, s = 1, k = tier.parts) { const fl = 0.85 + 0.15 * sin(t * 11 + x) * sin(t * 7.3 + z); light(x, z, 6.5 * s, 6.5 * s, 190 * fl, 78 * fl, 14); light(x, z, 2.2 * s, 2.2 * s, 150 * fl, 70 * fl, 12);
  for (let i = 0; i < 11; i++) { const a = i * 2.4, r = 0.4 * Math.sqrt(i / 11) * s; spark(2, x + r * cos(a), y + 0.02, z + r * sin(a) * 0.8, (0.34 + 0.12 * sin(i * 5)) * s, 1, 1, 1, 0.9, i * 0.37 + x, 0, 1.5 + 0.7 * (1 - i / 11) + 0.2 * sin(t * 6 + i)); }
  const n = Math.round(26 * k); for (let j = 0; j < n; j++) { const q = (t * 0.55 + j * 0.372) % 1; spark(5, x + sin(j * 17 + q * 3) * 0.5 * s + q * 0.7, y + 0.3 + q * 3.6 * s, z + cos(j * 31 + q * 2) * 0.4 * s, 0.016 * (1.2 - q), 6, 2.2, 0.4, 1 - q); }
  for (let j = 0; j < 7; j++) { const q = (t * 0.2 + j / 7) % 1; spark(1, x + q * 1.4 + 0.2 * sin(j * 5), y + 1.1 * s + q * 4.2, z + 0.3 * cos(j * 7), (0.4 + q * 1.5) * s, 0.5, 0.45, 0.45, 0.3 * sin(q * PI), j * 0.7 + x, j); }
  glow(x, y + 0.7 * s, z, 3.2 * s, '255,96,20', 0.26 * fl); }
