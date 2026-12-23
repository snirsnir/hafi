// Every person on screen: one bone texture, one draw call per character type and detail level.
// Poses are written each frame from the game's own state, in game coordinates (z forward).
import * as THREE from 'three';
import { scene, night, onBegin, onEnd, tier, cam, U, light } from './engine.js';
import META from './people.json';

const N = 460, W = 64, data = new Float32Array(N * W * 4), tex = new THREE.DataTexture(data, W, N, THREE.RGBAFormat, THREE.FloatType); tex.needsUpdate = true;
const BT = { value: tex }; let slots = 0;

const V_HEAD = 'uniform sampler2D uB; attribute vec4 aC,aB,aW; attribute float iS; varying vec4 vC; varying vec3 vBP; varying float vAO; vec4 bt(float b,int s){return texelFetch(uB,ivec2(int(b),s),0);}';
const V_SKIN = `int sl=int(iS+.5); vec4 m0=vec4(0.),m1=vec4(0.),m2=vec4(0.); for(int i=0;i<3;i++){ float w=aW[i],b=floor(aB[i]*255.+.5)*3.; if(w>.004){ m0+=w*bt(b,sl); m1+=w*bt(b+1.,sl); m2+=w*bt(b+2.,sl);} } { float ws=1./max(m0.x*0.+dot(aW.xyz,step(vec3(.004),aW.xyz)),.01); m0*=ws; m1*=ws; m2*=ws; }`;
const skinPos = 'vec4 pp=vec4(position*3.2767,1.); vec3 transformed=vec3(dot(m0,pp),dot(m1,pp),dot(m2,pp));';
const patch = (s, body) => { s.uniforms.uB = BT; s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', V_SKIN + 'vec3 objectNormal=vec3(dot(m0.xyz,normal),dot(m1.xyz,normal),dot(m2.xyz,normal));').replace('#include <begin_vertex>', body); };
const mat = night(new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0, envMapIntensity: 0.8 }), {
  rim: 1.25, key: 'folk', vhead: V_HEAD, head: 'varying vec4 vC; varying vec3 vBP; varying float vAO;',
  vert: (s) => patch(s, skinPos + ' vBP=pp.xyz; vAO=aN4; int rg=int(aC.a*255.+.5); vC=vec4(aC.rgb*aC.rgb,aC.a); if(rg<6)vC.rgb*=bt(float(48+rg),sl).rgb; vC.a=float(rg); vec4 hit=bt(54.,sl); vC.rgb=mix(vC.rgb,hit.rgb,hit.a);'),
  frag: (s) => { s.vertexShader = s.vertexShader.replace('attribute vec4 aC', 'attribute float aN4; attribute vec4 aC'); s.fragmentShader = s.fragmentShader
    .replace('#include <map_fragment>', `vec2 cu=vec2(vBP.x+vBP.z,vBP.y); vec4 wv=texture2D(uNoise,cu*5.); float reg=floor(vC.a+.5); bool sk=reg<.5; diffuseColor.rgb=vC.rgb*mix(.5,1.,vAO)*(sk?1.:(.8+.4*wv.b)*mix(.62,1.08,smoothstep(.45,.95,vAO)));`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=sk?.48:reg>2.5&&reg<3.5?.5:reg>6.5?.42:.8-.2*wv.r;')
    .replace('#include <normal_fragment_maps>', 'if(!sk){ vec3 dn=vec3(wv.b-.5,wv.r-.5,wv.b-wv.r); vec4 wr=texture2D(uNoise,cu*vec2(1.1,1.9)+.37); float nr=exp(-vViewPosition.z*.12); vec2 tw=sin(vec2(cu.x+cu.y,cu.x-cu.y)*900.)*smoothstep(3.,1.2,vViewPosition.z); float hh=wr.r*.045*nr; vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px); float dt=dot(px,r1); vec3 gd=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2)/max(abs(dt),1e-9); gd*=min(1.,.6/max(length(gd),1e-4)); normal=normalize(normal-gd); normal=normalize(normal+dn*.18*nr+vec3(tw,0.)*.06); }')
    .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n if(sk){ float wrap=1.-abs(dot(normal,normalize(vViewPosition))); reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.09,.03,.015)*wrap; } reflectedLight.indirectDiffuse*=mix(.45,1.,vAO);'); },
});
const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.BasicDepthPacking }); depth.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + V_HEAD).replace('#include <beginnormal_vertex>', ''); patch(s, V_SKIN + skinPos); };

const types = {}, wait = new Set();
export function loadPeople(names) {
  return Promise.all(names.map(async (name) => {
    if (types[name] || wait.has(name)) return; wait.add(name); const buf = await (await fetch('people/' + name + '.bin')).arrayBuffer();
    types[name] = META[name].map((m) => {
      const g = new THREE.InstancedBufferGeometry(), ib = new THREE.InterleavedBuffer(new Int16Array(buf, m.v, m.n * 12), 12), ab = new THREE.InterleavedBuffer(new Int8Array(buf, m.v, m.n * 24), 24), ub = new THREE.InterleavedBuffer(new Uint8Array(buf, m.v, m.n * 24), 24);
      g.setAttribute('position', new THREE.InterleavedBufferAttribute(ib, 3, 0, true)); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(ab, 3, 8, true)); g.setAttribute('aN4', new THREE.InterleavedBufferAttribute(ab, 1, 11, true));
      g.setAttribute('aC', new THREE.InterleavedBufferAttribute(ub, 4, 12, true)); g.setAttribute('aB', new THREE.InterleavedBufferAttribute(ub, 4, 16, true)); g.setAttribute('aW', new THREE.InterleavedBufferAttribute(ub, 4, 20, true));
      g.setIndex(new THREE.BufferAttribute(m.w === 2 ? new Uint16Array(buf, m.i, m.m) : new Uint32Array(buf, m.i, m.m), 1));
      const iS = new THREE.InstancedBufferAttribute(new Float32Array(N), 1); iS.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iS', iS); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
      const mesh = new THREE.Mesh(g, mat); mesh.customDepthMaterial = depth; mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh); return { g, iS, mesh, n: 0 };
    });
  }));
}
// Caricature: the crew carry big heads. Faces with another expression are separate sculpts named type_mood.
const HEADS = { hafi: 1.62 };
export const mien = (type, mood) => (mood && types[type + '_' + mood] ? type + '_' + mood : type);
export const room = () => N - slots;
export const hasPerson = (n) => !!types[n];
onBegin(() => { slots = 0; for (const t of Object.values(types)) for (const l of t) l.n = 0; });
onEnd(() => {
  if (slots) tex.needsUpdate = true;
  for (const t of Object.values(types)) t.forEach((l, i) => { l.mesh.visible = l.n > 0; l.g.instanceCount = l.n; l.mesh.castShadow = i === 0 || tier.name !== 'low'; if (l.n) { l.iS.clearUpdateRanges(); l.iS.addUpdateRange(0, l.n); l.iS.needsUpdate = true; } });
});

// ---------- colours per person: skin, top, legs, hair, accent
const c3 = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255].map((v) => Math.pow(v / 255, 2.2)), pal = (...a) => a.flatMap((h) => [...c3(h), 1]);
export const LOOK = {
  hafi: pal(0xe0a57c, 0x2b2c34, 0x2b3550, 0x1c1512, 0x888888), pei: pal(0xe3a884, 0x25252b, 0x33415c, 0x241a16, 0xc99d62), dayag: pal(0xe9b08c, 0x6ba6dd, 0x5f98cf, 0x5c3a20, 0xffffff), khvid: pal(0xe0a888, 0x232b44, 0x2f3a52, 0x4c4644, 0x888888),
  yohai: pal(0xe2a67d, 0xf0691c, 0xe8641c, 0xffbc24, 0x21408c), seffif: pal(0xdca27e, 0x26262c, 0x44536c, 0x3b2417, 0x888888),
  orator: pal(0xe6ab86, 0x1f2a48, 0x1b2540, 0x6a625c, 0xffffff), champ: pal(0xd8a27c, 0x1b1c22, 0x191a20, 0x3f3a37, 0xffffff), host: pal(0xe8b08c, 0x3a3f4b, 0x343945, 0x211814, 0xffffff), president: pal(0xe6ac8c, 0x18233f, 0x151f38, 0xdad7d0, 0xffffff), judge: pal(0xf0bd9c, 0x2a2c36, 0x24262f, 0x2c1e17, 0xffffff),
};
const SK = [0xe8b08d, 0xd99c74, 0xc48258, 0x8e5836, 0xf0c2a2, 0xdda27c, 0x6f4329], TP = [0x2d4f8e, 0x31323c, 0xe9e4da, 0xb23a35, 0x3b7f7c, 0xd98b2f, 0x7a4c94, 0x4a5a42, 0x8fb0d0, 0xd2698a, 0x20242e, 0xc9b27e], LG = [0x2c3d63, 0x23242b, 0x4d5568, 0x6a5a45, 0x3b4f7d, 0x191a20], HR = [0x1d1512, 0x3a2417, 0x120e0d, 0x6b4426, 0xa87a3f, 0x777377, 0x8f3f1e], AC = [0xd9d4c8, 0xc8352f, 0x2a62b5, 0xe0a52c, 0x2f3038, 0xf0f0f0];
const at = (a, n) => a[Math.abs(Math.floor(n)) % a.length];
export const crowdLook = (i) => pal(at(SK, i * 3.7 + 1), at(TP, i * 5.3), at(LG, i * 2.9), at(HR, i * 4.1 + i / 7), at(AC, i * 1.7));
// The Kaplan protest: black and dark clothes, with only a few muted exceptions.
const DT = [0x14151a, 0x18191f, 0x1d1e25, 0x14151a, 0x1a2030, 0x16171c, 0x26272d, 0x14151a, 0x2f5fa8, 0x18191f, 0x1c1d24, 0xa8322e, 0x14151a, 0x202531, 0xcfcabf, 0x16171c], DKL = [0x17181d, 0x1e2431, 0x1a1b20, 0x262a33, 0x17181d], DA = [0x1b1c22, 0x26282f, 0x1b1c22, 0xb9bcc4, 0x23304e];
export const darkLook = (i) => pal(at(SK, i * 3.7 + 1), at(DT, i * 5.3), at(DKL, i * 2.9), at(HR, i * 4.1 + i / 7), at(DA, i * 1.7));
export const COP = pal(0xd9a07c, 0x1d2d52, 0x16213d, 0x241a16, 0x111111), RED = pal(0xd9a07c, 0xd8192c, 0x1c1f2a, 0x1d1512, 0xff2541), STUN = pal(0xb09a90, 0x5d6270, 0x2a2d36, 0x2a2422, 0x8a8f9c);

// ---------- forward kinematics. Angles in radians; negative pitch swings a limb forward, as in the original game code.
const S2 = Math.SQRT1_2, sin = Math.sin, cos = Math.cos, max = Math.max, PI = Math.PI;
const J = [[0, 0.95, 0], [0, 1.06, 0], [0, 1.24, 0], [0, 1.5, -0.01], 0, 0, 0, 0, 0, 0]; const arm = (d) => [0.185 + S2 * d, 1.42 - S2 * d]; const [EX, EY] = arm(0.28), [WX, WY] = arm(0.53), [HX, HY] = arm(0.625);
const mul = (o, a, b) => { for (let c = 0; c < 9; c += 3) { const x = b[c], y = b[c + 1], z = b[c + 2]; o[c] = a[0] * x + a[3] * y + a[6] * z; o[c + 1] = a[1] * x + a[4] * y + a[7] * z; o[c + 2] = a[2] * x + a[5] * y + a[8] * z; } return o; };
const M = Array.from({ length: 20 }, () => new Float64Array(9)), t1 = new Float64Array(9), t2 = new Float64Array(9), t3 = new Float64Array(9);
const rx = (o, a) => { const c = cos(a), s = sin(a); o[0] = 1; o[1] = o[2] = o[3] = o[6] = 0; o[4] = c; o[5] = s; o[7] = -s; o[8] = c; return o; }, ry = (o, a) => { const c = cos(a), s = sin(a); o[4] = 1; o[1] = o[3] = o[5] = o[7] = 0; o[0] = c; o[2] = -s; o[6] = s; o[8] = c; return o; }, rz = (o, a) => { const c = cos(a), s = sin(a); o[8] = 1; o[2] = o[5] = o[6] = o[7] = 0; o[0] = c; o[1] = s; o[3] = -s; o[4] = c; return o; };
const DL = rz(new Float64Array(9), -PI / 4), DR = rz(new Float64Array(9), PI / 4);
// P: tilt pitch of the whole body, roll; drop hips; lean, twist, side; hp/hy/hr head; per side [pitch, out, turn, elbow]; legs [pitch, knee, out]
export const P = { tilt: 0, roll: 0, drop: 0, lean: 0, twist: 0, side: 0, hipY: 0, hp: 0, hy: 0, hr: 0, aR: [0, 0, 0, 0], aL: [0, 0, 0, 0], lR: [0, 0, 0], lL: [0, 0, 0], foot: 1 };
export function rest() { P.tilt = P.roll = P.drop = P.lean = P.twist = P.side = P.hipY = P.hp = P.hy = P.hr = 0; P.foot = 1; P.aR[0] = P.aL[0] = -0.06; P.aR[1] = P.aL[1] = 0.12; P.aR[2] = P.aL[2] = 0; P.aR[3] = P.aL[3] = -0.28; P.lR[0] = P.lL[0] = 0; P.lR[1] = P.lL[1] = 0.03; P.lR[2] = P.lL[2] = 0.03; return P; }
// Walk to sprint. t is the stride phase, m the effort 0..1.
export function gait(t, m, run = m) {
  for (const [q, l, a] of [[1, P.lR, P.aR], [-1, P.lL, P.aL]]) { const s = sin(t) * q, c = cos(t) * q; // s > 0: leg behind
    l[0] += m * ((0.5 + 0.22 * run) * s - 0.1 - 0.16 * run); l[1] += m * (0.16 + (0.75 + 0.75 * run) * max(0, -c) ** 1.2 + 0.1 * max(0, s)); a[0] += m * (-s * (0.5 + 0.3 * run) + 0.04); a[3] += m * (-0.42 - 0.85 * run - 0.25 * s); a[1] += m * 0.07; }
  P.twist += -0.17 * m * sin(t); P.hipY += 0.12 * m * sin(t); P.side += 0.035 * m * cos(t); P.lean += m * (0.06 + 0.13 * run); P.drop += m * (0.035 + 0.02 * run) - m * (0.03 + 0.025 * run) * Math.abs(cos(t)); P.hp -= m * 0.05;
}
export const hand = { R: [0, 0, 0], L: [0, 0, 0], head: [0, 0, 0] }; // world positions in game coordinates after each person()
function put(o, b, m, jx, jy, jz, rX, rY, rZ, s) { o += b * 12; const a = m[0] * s, d = m[1] * s, g = m[2] * s, e = m[3] * s, f = m[4] * s, h = m[5] * s, i = m[6] * s, j = m[7] * s, k = m[8] * s; data[o] = a; data[o + 1] = e; data[o + 2] = i; data[o + 3] = jx - a * rX - e * rY - i * rZ; data[o + 4] = d; data[o + 5] = f; data[o + 6] = j; data[o + 7] = jy - d * rX - f * rY - j * rZ; data[o + 8] = g; data[o + 9] = h; data[o + 10] = k; data[o + 11] = jz - g * rX - h * rY - k * rZ; }
let px, py, pz; const step = (m, x, y, z, s) => { px += (m[0] * x + m[3] * y + m[6] * z) * s; py += (m[1] * x + m[4] * y + m[7] * z) * s; pz += (m[2] * x + m[5] * y + m[8] * z) * s; };
// Draws one person with the current pose P. look = palette, lod 0 near / 1 far / -1 automatic.
export function person(type, look, x, y, z, yaw, s = 1, lod = -1, hit = 0, hr = 1, hg = 0.1, hb = 0.05) {
  const T = types[type]; if (!T || slots >= N) return false; const Z = -z, hero = META[type][0].m > 60000;
  if (lod < 0) { const d = Math.hypot(x - cam.position.x, Z - cam.position.z); lod = d > (hero ? tier.near * 0.6 : tier.near * 0.55) ? 1 : 0; }
  const L = T[lod], sl = slots++, o = sl * W * 4; L.iS.array[L.n++] = sl;
  const R0 = M[0], A = M[1], B = M[2], C = M[3], D = M[4], E = M[5], F = M[6];
  mul(t3, ry(t1, PI - yaw), rx(t2, P.tilt)); mul(R0, t3, rz(t1, P.roll)); mul(A, R0, ry(t1, P.hipY));
  px = x; py = y; pz = Z; step(R0, 0, 0.95 - P.drop, 0, s); put(o, 0, A, px, py, pz, 0, 0.95, 0, s); const hx = px, hy = py, hz = pz;
  step(A, 0, 0.11, 0, s); mul(t3, R0, rx(t1, P.lean * 0.5)); mul(B, t3, ry(t1, P.twist * 0.5)); put(o, 1, B, px, py, pz, 0, 1.06, 0, s);
  step(B, 0, 0.18, 0, s); mul(t3, R0, rx(t1, P.lean)); mul(B, t3, ry(t1, P.twist)); mul(C, B, rz(t2, P.side)); put(o, 2, C, px, py, pz, 0, 1.24, 0, s); const cx = px, cy = py, cz = pz;
  step(C, 0, 0.26, -0.01, s); mul(t3, R0, ry(t1, P.hy + P.twist * 0.3)); mul(B, t3, rx(t2, P.hp + P.lean * 0.25)); mul(D, B, rz(t1, P.hr)); const hs = s * (HEADS[type.split('_')[0]] || 1); put(o, 3, D, px, py, pz, 0, 1.5, -0.01, hs); hand.head[0] = px; hand.head[1] = py + 0.2 * hs; hand.head[2] = -pz;
  for (const m of [1, -1]) { // +1 = model left = game left
    const a = m > 0 ? P.aL : P.aR, b = m > 0 ? 4 : 7, AL = m > 0 ? DL : DR; px = cx; py = cy; pz = cz; step(C, 0.185 * m, 0.18, 0, s);
    mul(t3, C, rx(t1, a[0])); mul(B, t3, rz(t2, a[1] * m)); mul(E, B, AL); put(o, b, E, px, py, pz, 0.185 * m, 1.42, 0, s); step(E, (EX - 0.185) * m, EY - 1.42, 0, s);
    mul(t3, B, ry(t1, a[2] * m)); mul(D, t3, rx(t2, a[3])); mul(E, D, AL); put(o, b + 1, E, px, py, pz, EX * m, EY, 0, s); step(E, (WX - EX) * m, WY - EY, 0, s); put(o, b + 2, E, px, py, pz, WX * m, WY, 0, s); step(E, (HX - WX) * m, HY - WY, 0, s); const H = m > 0 ? hand.L : hand.R; H[0] = px; H[1] = py; H[2] = -pz;
  }
  for (const m of [1, -1]) { const l = m > 0 ? P.lL : P.lR, b = m > 0 ? 10 : 13; px = hx; py = hy; pz = hz; step(A, 0.098 * m, -0.05, 0, s); mul(t3, A, rx(t1, l[0])); mul(B, t3, rz(t2, l[2] * m)); put(o, b, B, px, py, pz, 0.098 * m, 0.9, 0, s); step(B, 0, -0.4, 0, s); mul(E, B, rx(t1, l[1])); put(o, b + 1, E, px, py, pz, 0.098 * m, 0.5, 0, s); step(E, 0, -0.41, 0, s); mul(F, E, rx(t1, -(l[0] + l[1]) * 0.82 * P.foot)); put(o, b + 2, F, px, py, pz, 0.098 * m, 0.09, 0, s); }
  data.set(look, o + 192); const h = o + 216; data[h] = hr; data[h + 1] = hg; data[h + 2] = hb; data[h + 3] = hit; return true;
}

// ---------- ready-made behaviours for background people
export function idle(kind, t, ph) { // 0 pump fist, 1 pole in right hand, 2 sign overhead, 3 phone light, 4 clap, 5 watch, 6 both arms up
  rest(); const s = sin(t * 2 + ph), b = sin(t * 4 + ph * 2); P.drop = 0.012 + 0.012 * b; P.lL[0] = P.lR[0] = -0.05; P.lL[1] = P.lR[1] = 0.1 + 0.04 * b; P.twist = 0.1 * s; P.side = 0.04 * s; P.hy = 0.35 * sin(t * 0.43 + ph * 3); P.hp = -0.08 + 0.05 * b; P.lL[2] = 0.07; P.lR[2] = 0.05;
  if (kind === 0) { P.aR[0] = -2.5 + 0.35 * sin(t * 5 + ph); P.aR[3] = -0.65 - 0.45 * sin(t * 5 + ph + 0.6); P.aR[1] = 0.15; }
  else if (kind === 1) { P.aR[0] = -0.95; P.aR[3] = -1.35; P.aR[1] = 0.12 + 0.05 * s; P.aL[0] = -0.1; }
  else if (kind === 2) { P.aR[0] = P.aL[0] = -2.2 + 0.1 * b; P.aR[3] = P.aL[3] = -0.75; P.aR[1] = P.aL[1] = -0.14; }
  else if (kind === 3) { P.aR[0] = -2.75; P.aR[3] = -0.25; P.aR[1] = 0.1 + 0.16 * s; }
  else if (kind === 4) { const c = Math.abs(sin(t * 5.5 + ph)); for (const a of [P.aR, P.aL]) { a[0] = -1.0; a[3] = -1.25; a[2] = -0.75 + 0.45 * c; a[1] = 0.05; } }
  else if (kind === 6) { P.aR[0] = -2.75 + 0.15 * b; P.aL[0] = -2.75 - 0.15 * b; P.aR[1] = P.aL[1] = 0.3; P.aR[3] = P.aL[3] = -0.3; }
  else { P.aR[0] = P.aL[0] = -0.55; P.aR[3] = P.aL[3] = -1.75; P.aR[2] = -1.0; P.aL[2] = -1.0; }
}
export const blob = (x, z, r = 0.6, k = 48) => light(x, z, r, r, -k, 0, 0);
