// Geometry kit for the built world, in game coordinates. Everything merges into a single mesh with per-vertex material.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { uber, night, scene, U, tier } from './engine.js';

const C = new THREE.Color();
export class Kit {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = []; this.i = []; this.M = new THREE.Matrix4(); this.stack = []; }
  // local frame in game space: position, yaw, pitch, roll
  at(x, y, z, yaw = 0, pitch = 0, roll = 0, s = 1, f) { const keep = this.M.clone(); this.M.multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, -z), new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, -yaw, roll, 'YXZ')), new THREE.Vector3(s, s, s))); f(this); this.M.copy(keep); return this; }
  geo(g, col, r = 0.7, mt = 0, e = 0) { // geometry already in three space of the current frame
    const P = g.attributes.position, N = g.attributes.normal, b = this.p.length / 3, v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(this.M), f = typeof col === 'function' ? col : null; C.set(f ? 0 : col);
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); if (f) C.set(f(v)); v.applyMatrix4(this.M); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); this.c.push(C.r, C.g, C.b); this.m.push(r, mt, e); }
    if (g.index) for (const i of g.index.array) this.i.push(b + i); else for (let i = 0; i < P.count; i++) this.i.push(b + i); g.dispose(); return this;
  }
  box(x, y, z, w, h, d, col, r, mt, e) { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, -z); return this.geo(g, col, r, mt, e); }
  rbox(x, y, z, w, h, d, rad, col, r, mt, e) { const g = new RoundedBoxGeometry(w, h, d, 2, Math.min(rad, w / 2.01, h / 2.01, d / 2.01)); g.translate(x, y, -z); return this.geo(g, col, r, mt, e); }
  rod(x, y, z, X, Y, Z, r, col, ro = 0.45, mt = 0.6, e = 0, n = 8, r2 = r) { const a = new THREE.Vector3(x, y, -z), b = new THREE.Vector3(X, Y, -Z), L = a.distanceTo(b), g = new THREE.CylinderGeometry(r2, r, L, n, 1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())); g.translate((x + X) / 2, (y + Y) / 2, -(z + Z) / 2); return this.geo(g, col, ro, mt, e); }
  ball(x, y, z, a, b, c, col, r, mt, e, n = 14) { const g = new THREE.SphereGeometry(1, n, Math.ceil(n * 0.7)); g.scale(a, b, c); g.translate(x, y, -z); return this.geo(g, col, r, mt, e); }
  path(pts, r, col, ro = 0.45, mt = 0.6, e = 0, seg = 20, n = 6) { return this.geo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, -z))), seg, r, n), col, ro, mt, e); }
  fence(x, y, z, X, Y, Z, col = 0x8b93a8) { const n = Math.ceil(Math.hypot(X - x, Z - z) / 2.4); for (let j = 0; j <= n; j++) { const t = j / n; this.rod(x + (X - x) * t, y + (Y - y) * t, z + (Z - z) * t, x + (X - x) * t, y + (Y - y) * t + 1.12, z + (Z - z) * t, 0.035, 0x6c7488, 0.4, 0.8, 0, 6); } for (const v of [0.18, 0.45, 0.72, 1.12]) this.rod(x, y + v, z, X, Y + v, Z, v > 1 ? 0.04 : 0.016, col, 0.35, 0.8, 0, 6); return this; }
  build(opts = {}) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('aM', new THREE.Float32BufferAttribute(this.m, 3)); g.setIndex(this.i);
    if (opts.geo) return g; const m = new THREE.Mesh(g, opts.mat || uber); m.castShadow = opts.cast !== false; m.receiveShadow = true; return m;
  }
}
export const kit = (f, o) => { const k = new Kit(); f(k); return k.build(o); };
export const instances = (geo, mat, list, cast = true) => { const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(); list.forEach(([x, y, z, r = 0, s = 1, sy = s], i) => { o.position.set(x, y, -z); o.rotation.y = -r; o.scale.set(s, sy, s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = cast; m.receiveShadow = true; m.frustumCulled = false; return m; };
// Moving copies of one geometry, refilled every frame.
export class Pool {
  constructor(geo, mat = uber, cap = 32, cast = true) { this.m = new THREE.InstancedMesh(geo, mat, cap); this.m.frustumCulled = false; this.m.castShadow = cast; this.m.receiveShadow = true; this.m.count = 0; this.o = new THREE.Object3D(); this.o.rotation.order = 'YXZ'; this.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(this.m); Pool.all.push(this); }
  add(x, y, z, r = 0, s = 1, pitch = 0, roll = 0) { const m = this.m; if (m.count >= m.instanceMatrix.count) return; const o = this.o; o.position.set(x, y, -z); o.rotation.set(pitch, -r, roll); if (s.length) o.scale.set(...s); else o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(m.count++, o.matrix); m.instanceMatrix.needsUpdate = true; }
}
Pool.all = []; export const resetPools = () => Pool.all.forEach((p) => { p.m.count = 0; });

// ---------- flat textured panels: signs, screens, banners
export const canvasTex = (w, h, draw, mip = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = mip; if (!mip) t.minFilter = THREE.LinearFilter; return t; };
export function panel(tex, w, h, x, y, z, yaw = 0, { glow = 0, rough = 0.6, alpha = false } = {}) { // faces the viewer who looks along +z when yaw = 0
  const m = night(new THREE.MeshStandardMaterial({ map: tex, roughness: rough, emissive: glow ? 0xffffff : 0, emissiveMap: glow ? tex : null, emissiveIntensity: glow, transparent: alpha, alphaTest: alpha ? 0.4 : 0, side: THREE.DoubleSide }), { key: 'pan' + !!glow + alpha, frag: (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n if(!gl_FrontFacing){ diffuseColor.rgb=vec3(.09,.1,.12); totalEmissiveRadiance=vec3(0.); }'); } });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, -z); o.rotation.y = -yaw; return o;
}

// ---------- facades: windows, frames, curtains and lit rooms are computed per pixel
export const facade = night(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0, envMapIntensity: 1.2 }), {
  key: 'fac', vhead: 'attribute vec4 aF; varying vec4 vF;', head: `varying vec4 vF; float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} vec3 fE; float fR,fM;`,
  vert: (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvF=aF;'); },
  frag: (s) => { s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    fE=vec3(0.); fR=.85; fM=0.; { float sty=floor(vF.z),sd=floor(fract(vF.z)*64.+.5)*1.37; vec2 cs=sty<.5?vec2(3.1,3.2):sty<1.5?vec2(1.5,3.5):vec2(2.4,3.3); vec2 c=vF.xy/cs,id=floor(c),f=fract(c),aa=fwidth(c)+1e-4; float far=clamp(max(aa.x,aa.y)*1.6,0.,1.);
     vec2 lo=sty<.5?vec2(.17,.2):sty<1.5?vec2(.03,.09):vec2(.0,.3),hi=sty<.5?vec2(.83,.86):sty<1.5?vec2(.97,.94):vec2(1.,.84); vec2 w2=smoothstep(lo-aa,lo+aa,f)*smoothstep(hi+aa,hi-aa,f); float win=w2.x*w2.y*step(.5,vF.w); win=mix(win,.55*step(.5,vF.w),far);
     float h=h1(id+sd),fl=h1(vec2(id.y,sd+3.)),lit=step(sty<.5?.6:.66-.3*step(.72,fl),h); float k=h1(id+sd+9.1); vec3 lc=mix(vec3(1.,.62,.27),vec3(.75,.86,1.),sty>.5?step(.45,k):step(.86,k))*(.35+.9*h1(id+sd+4.));
     vec2 wp=(f-lo)/(hi-lo); float room=.55+.45*smoothstep(0.,.9,wp.y); room*=1.-.55*step(h1(id+sd+2.)*.9,wp.x)*step(.5,k)*.8; room*=1.-.5*smoothstep(.5,.0,wp.y)*step(.3,k); float mull=sty<.5?smoothstep(.025+aa.x,.0,abs(wp.x-.5)):0.;
     diffuseColor.rgb=mix(diffuseColor.rgb*(.78+.4*texture2D(uNoise,vF.xy*.11).r),vec3(.012,.018,.035),win); fE=lc*lit*win*room*(1.-mull)*mix(1.5,.8,far); fR=mix(.85,.12,win); fM=0.; diffuseColor.rgb*=.55+.45*smoothstep(0.,5.,vF.y); }`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=fR;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=fE;'); },
});
export class Blocks { // buildings as prisms with metre-based coordinates on every wall
  constructor() { this.p = []; this.n = []; this.c = []; this.f = []; this.i = []; this.walls = []; this.tops = []; }
  quad(a, b, c, d, n, col, uv, sty, win) { const k = this.p.length / 3; C.set(col); for (const v of [a, b, c, d]) this.p.push(v[0], v[1], -v[2]); for (const u of uv) { this.n.push(n[0], n[1], -n[2]); this.c.push(C.r, C.g, C.b); this.f.push(u[0], u[1], sty, win); } this.i.push(k, k + 2, k + 1, k, k + 3, k + 2); }
  prism(pts, y0, y1, sty, col, seed = Math.random()) { // pts counter-clockwise in (x, z)
    const s = sty + (2 + Math.floor((seed % 1) * 60)) / 64, n = pts.length; let u = 0;
    for (let i = 0; i < n; i++) { const [x, z] = pts[i], [X, Z] = pts[(i + 1) % n], L = Math.hypot(X - x, Z - z), q = [(Z - z) / L, 0, -(X - x) / L]; this.quad([x, y0, z], [X, y0, Z], [X, y1, Z], [x, y1, z], q, col, [[u, 0], [u + L, 0], [u + L, y1 - y0], [u, y1 - y0]], s, 1); this.walls.push({ x, z, X, Z, L, u, nx: q[0], nz: q[2], y0, y1, sty, seed }); u += L; } this.tops.push({ pts, y: y1, seed, sty });
    const k = this.p.length / 3; C.set(col); for (const [x, z] of pts) { this.p.push(x, y1, -z); this.n.push(0, 1, 0); this.c.push(C.r * 0.4, C.g * 0.4, C.b * 0.4); this.f.push(0, 50, 0, 0); } for (let i = 1; i < n - 1; i++) this.i.push(k, k + i, k + i + 1); return this;
  }
  box(x, z, w, d, y0, y1, sty, col, seed) { return this.prism([[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x - w / 2, z + d / 2]], y0, y1, sty, col, seed); }
  round(x, z, r, y0, y1, sty, col, seed, n = 28) { return this.prism(Array.from({ length: n }, (_, i) => [x + r * Math.cos((i / n) * 6.28319), z + r * Math.sin((i / n) * 6.28319)]), y0, y1, sty, col, seed); }
  build(cast = false) { const g = new THREE.BufferGeometry(); for (const [k, a, s] of [['position', this.p, 3], ['normal', this.n, 3], ['color', this.c, 3], ['aF', this.f, 4]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, s)); g.setIndex(this.i); const mat = facade; mat.side = THREE.DoubleSide; const m = new THREE.Mesh(g, mat); m.castShadow = cast; m.receiveShadow = false; return m; }
}
export function floor(mat, pts, layer = 1, col) { // convex polygon of [x, y, z]
  const g = new THREE.BufferGeometry(), P = [], I = [], k = []; C.set(col ?? 0xffffff); for (const [x, y, z] of pts) { P.push(x, y, -z); k.push(C.r, C.g, C.b); } for (let i = 1; i < pts.length - 1; i++) I.push(0, i, i + 1); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(k, 3)); g.setIndex(I); g.computeVertexNormals(); if (g.attributes.normal.getY(0) < 0) { I.reverse(); g.setIndex(I); g.computeVertexNormals(); }
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.layers.set(layer); return m;
}
export const rect = (mat, x, z, w, d, y, col) => floor(mat, [[x - w / 2, y, z - d / 2], [x + w / 2, y, z - d / 2], [x + w / 2, y, z + d / 2], [x - w / 2, y, z + d / 2]], 1, col);
export function paint(list, mat) { // many flat rectangles [x, z, w, d, y, colour, yaw] in one mesh
  const g = new THREE.BufferGeometry(), P = [], K = [], I = [], N = []; for (const [x, z, w, d, y, col, r = 0] of list) { const b = P.length / 3, c = Math.cos(r), s = Math.sin(r); C.set(col); for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const a = (u * w) / 2, e = (v * d) / 2; P.push(x + a * c + e * s, y, -(z + e * c - a * s)); N.push(0, 1, 0); K.push(C.r, C.g, C.b); } I.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.layers.set(1); return m;
}
