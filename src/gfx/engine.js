// Night-city renderer: HDR target, bloom, a splatted light map that carries hundreds of lamps at constant cost,
// planar wet-road reflections, one shadowed key light, and immediate-mode particles.
// The game keeps its own coordinates (x right, y up, z forward); three.js gets z negated here and nowhere else.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const q = new URLSearchParams(location.search), touch = matchMedia('(pointer:coarse)').matches;
export const TIERS = {
  high: { name: 'high', px: 2.6e6, dpr: 2, msaa: 4, shadow: 2048, refl: 0.5, crowd: 1, near: 17, parts: 1 },
  mid: { name: 'mid', px: 1.25e6, dpr: 2, msaa: 4, shadow: 1024, refl: 0.3, crowd: 1, near: 8, parts: 0.7 },
  low: { name: 'low', px: 6.2e5, dpr: 1.5, msaa: 2, shadow: 1024, refl: 0, crowd: 0.6, near: 4, parts: 0.45 },
};
export let tier = TIERS[q.get('q')] || (touch ? TIERS.mid : TIERS.high);
export const locked = !!TIERS[q.get('q')];

export const glCanvas = document.getElementById('gl');
export const R = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false });
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.autoUpdate = false; R.info.autoReset = false; R.toneMapping = THREE.NoToneMapping;
export const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, 0.12, 900);
cam.layers.enable(1); cam.layers.enable(2); // 0 = everything, 1 = ground (never reflected), 2 = too small or costly to reflect
export const onLayer = (o, n) => { o.traverse((c) => c.layers.set(n)); return o; };

// ---------- shared uniforms and shader pieces
export const U = {
  uLM: { value: null }, uLMr: { value: new THREE.Vector4(0, 0, 1 / 110, 0) }, uFogC: { value: new THREE.Color(0.05, 0.065, 0.14) }, uFogW: { value: new THREE.Color(0.28, 0.13, 0.1) }, uFogD: { value: 0.0075 },
  uT: { value: 0 }, uNoise: { value: null }, uRefl: { value: null }, uReflM: { value: new THREE.Matrix4() }, uReflY: { value: -99 }, uWet: { value: 0.6 }, uRim: { value: 0.5 }, uLampY: { value: 0 }, uAmb: { value: 1 },
};
const COMMON = `
 uniform sampler2D uLM,uNoise; uniform vec4 uLMr; uniform vec3 uFogC,uFogW; uniform float uFogD,uT,uRim,uAmb; varying vec3 vWP;
 vec4 lmAt(vec2 p){vec4 l=texture2D(uLM,(p-uLMr.xy)*uLMr.z+.5);l.rgb=max(l.rgb,0.);l.rgb/=1.+.2*max(l.r,max(l.g,l.b));return l;}
 vec3 haze(vec3 c,vec3 p){ vec3 d=p-cameraPosition; float l=length(d),f=1.-exp(-l*uFogD-max(0.,l-60.)*uFogD*.5); vec3 k=mix(uFogC,uFogW,pow(clamp(1.-abs(d.y/l+.02)*3.,0.,1.),2.)*smoothstep(20.,160.,l)); return mix(c,k,f*smoothstep(900.,500.,l)); }`;
// Adds the light map, rim light and haze to any MeshStandardMaterial.
export function night(mat, { lamp = 1, rim = 1, ground = false, vert, frag, uniforms, key = '', head = '', vhead = '' } = {}) {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; uniform float uT;\n' + vhead)
      .replace('#include <project_vertex>', `vec4 wpN=vec4(transformed,1.);
       #ifdef USE_INSTANCING
       wpN=instanceMatrix*wpN;
       #endif
       vWP=(modelMatrix*wpN).xyz;
       #include <project_vertex>`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + COMMON + head)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
       { vec3 nW=inverseTransformDirection(normal,viewMatrix); vec4 L=lmAt(vWP.xz${ground ? '' : '+nW.xz*.8'}); float up=${ground ? '1.' : 'mix(.55,1.,nW.y*.5+.5)*(.7*exp(-max(0.,vWP.y-uLMr.w-2.4)*.13)+.3*exp(-max(0.,vWP.y-uLMr.w-2.4)*.035))'};
         reflectedLight.indirectDiffuse*=uAmb;${ground ? '' : ' reflectedLight.indirectDiffuse+=diffuseColor.rgb*mix(vec3(.13,.09,.12),vec3(.11,.14,.27),nW.y*.5+.5)*smoothstep(2.,9.,vWP.y-uLMr.w);'} reflectedLight.indirectDiffuse+=max(L.rgb,0.)*diffuseColor.rgb*up*${lamp.toFixed(2)};
         ${ground ? 'float occ=clamp(1.-L.a,.18,1.); reflectedLight.indirectDiffuse*=occ; reflectedLight.directDiffuse*=mix(occ,1.,.4);' : `vec3 vv=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vv),0.,1.),3.5); reflectedLight.indirectSpecular+=fr*uRim*${rim.toFixed(2)}*(lmAt(vWP.xz+nW.xz*3.).rgb*.55+vec3(.05,.08,.17))*(.35+diffuseColor.rgb);`} }`)
      .replace('#include <fog_fragment>', '').replace('#include <opaque_fragment>', '#include <opaque_fragment>\n gl_FragColor.rgb=haze(gl_FragColor.rgb,vWP);');
    vert?.(s); frag?.(s);
  };
  mat.customProgramCacheKey = () => 'n' + lamp + rim + ground + key; return mat;
}

// ---------- tiling noise: R fbm, G cracks, B grain, A broad puddles
const fsq = new FullScreenQuad(), VS = 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass = (frag, uniforms = {}, extra = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 vUv;\n' + frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...extra });
const blit = (mat, rt) => { R.setRenderTarget(rt); fsq.material = mat; fsq.render(R); };
{
  const rt = new THREE.WebGLRenderTarget(512, 512, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, depthBuffer: false, anisotropy: touch ? 4 : 8 });
  blit(pass(`vec2 h2(vec2 p){p=fract(p*vec2(.1031,.1030)+.17);p+=dot(p,p.yx+33.33);return fract((p.xx+p.yx)*p.xy);}
   float g(vec2 p,float n){p*=n;vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);
    #define H(a,b) dot(h2(mod(i+vec2(a,b),n)*1.7+3.1)*2.-1.,f-vec2(a,b))
    return mix(mix(H(0.,0.),H(1.,0.),u.x),mix(H(0.,1.),H(1.,1.),u.x),u.y);}
   float w(vec2 p,float n){p*=n;vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y),r=o+h2(mod(i+o,n)+7.3)-f;float d=dot(r,r);if(d<a){b=a;a=d;}else b=min(b,d);}return sqrt(b)-sqrt(a);}
   void main(){vec2 p=vUv;float f=0.,a=.5,n=4.;for(int i=0;i<6;i++){f+=a*g(p,n);n*=2.;a*=.55;}
    float s=g(p,3.)+.5*g(p+.31,6.)+.22*g(p+.7,14.);
    gl_FragColor=vec4(.5+f*.75,1.-smoothstep(0.,.05,w(p+.012*g(p,20.),6.)),.5+.5*g(p,120.)+.35*g(p,61.),.5+s*.8);}`), rt); U.uNoise.value = rt.texture;
}

// ---------- light map: every lamp, headlight and contact shadow is one additive ellipse
const LM = 512, lmN = 512, lmRT = new THREE.WebGLRenderTarget(touch ? 256 : LM, touch ? 256 : LM, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
U.uLM.value = lmRT.texture;
const lmA = new Float32Array(lmN * 4), lmC = new Float32Array(lmN * 4), lmScene = new THREE.Scene(), lmCam = new THREE.Camera(); let lmCount = 0;
const lmG = new THREE.InstancedBufferGeometry(); lmG.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); lmG.setIndex([0, 1, 2, 0, 2, 3]);
const dynAttr = (a, n) => { const t = new THREE.InstancedBufferAttribute(a, n); t.setUsage(THREE.DynamicDrawUsage); return t; };
lmG.setAttribute('iA', dynAttr(lmA, 4)); lmG.setAttribute('iC', dynAttr(lmC, 4));
{ const m = new THREE.Mesh(lmG, new THREE.ShaderMaterial({ uniforms: { uLMr: U.uLMr }, vertexShader: 'attribute vec4 iA,iC;uniform vec4 uLMr;varying vec2 p;varying vec4 c;void main(){p=position.xy;c=iC;gl_Position=vec4((iA.xy-uLMr.xy+position.xy*iA.zw)*uLMr.z*2.,0.,1.);}', fragmentShader: 'varying vec2 p;varying vec4 c;void main(){float d=max(0.,1.-dot(p,p));gl_FragColor=c*d*d;}', blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false, transparent: true })); m.frustumCulled = false; lmScene.add(m); }
// Same call the original game used: centre, radii, colour 0..255. Negative colours become contact shadow.
export function light(x, z, sx, sz, r, g, b) {
  if (lmCount >= lmN || Math.abs(x - U.uLMr.value.x) > 75 || Math.abs(-z - U.uLMr.value.y) > 75) return; const i = lmCount++ * 4; lmA[i] = x; lmA[i + 1] = -z;
  if (r < 0) { lmA[i + 2] = sx * 0.95; lmA[i + 3] = sz * 0.95; lmC[i] = lmC[i + 1] = lmC[i + 2] = 0; lmC[i + 3] = Math.min(0.85, -r / 85); }
  else { lmA[i + 2] = sx * 1.25; lmA[i + 3] = sz * 1.25; const k = 1 / 62; lmC[i] = Math.pow(r * k, 1.35); lmC[i + 1] = Math.pow(g * k, 1.35); lmC[i + 2] = Math.pow(b * k, 1.35); lmC[i + 3] = 0; }
}

// ---------- key light with one shadow map that follows the action
export const key = new THREE.DirectionalLight(0x9db8ff, 1.15), hemi = new THREE.HemisphereLight(0x6c82c8, 0x2a2233, 0.85);
key.castShadow = true; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.035; key.shadow.radius = 2.2; scene.add(key, key.target, hemi);
export const keyDir = new THREE.Vector3(-0.5, 1, 0.55); // three-space, toward the light
let shadowSpan = 17; export const setShadowSpan = (v) => (shadowSpan = v);

// ---------- reflections
const rcam = new THREE.PerspectiveCamera(); let rRT = null; export const refl = { on: false, y: 0 };
function reflect(W, H) {
  if (!tier.refl || !refl.on || cam.position.y < refl.y + 0.05) { U.uReflY.value = -99; return; }
  const w = Math.max(64, Math.round(W * tier.refl)), h = Math.max(64, Math.round(H * tier.refl));
  if (!rRT || rRT.width !== w || rRT.height !== h) { rRT?.dispose(); rRT = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); }
  const d = new THREE.Vector3(); cam.getWorldDirection(d); const p = cam.position, y = refl.y;
  rcam.position.set(p.x, 2 * y - p.y, p.z); rcam.up.set(0, 1, 0); rcam.lookAt(p.x + d.x, 2 * y - p.y - d.y, p.z + d.z); rcam.updateMatrixWorld(); rcam.projectionMatrix.copy(cam.projectionMatrix);
  U.uReflM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(rcam.projectionMatrix).multiply(rcam.matrixWorldInverse);
  // clip everything under the road with an oblique near plane
  const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(y - 0.02)).applyMatrix4(rcam.matrixWorldInverse), c = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), P = rcam.projectionMatrix.elements;
  const Q = new THREE.Vector4((Math.sign(c.x) + P[8]) / P[0], (Math.sign(c.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]); c.multiplyScalar(2 / c.dot(Q)); P[2] = c.x; P[6] = c.y; P[10] = c.z + 1; P[14] = c.w; rcam.projectionMatrixInverse.copy(rcam.projectionMatrix).invert();
  U.uReflY.value = -99; R.setRenderTarget(rRT); R.clear(); R.render(scene, rcam); U.uRefl.value = rRT.texture; U.uReflY.value = y;
}

// ---------- particles: one sorted, premultiplied draw call for glow, smoke, fire, sparks and water
const fxN = 2600, fxL = [], fxA = new Float32Array(fxN * 4), fxC = new Float32Array(fxN * 4), fxT = new Float32Array(fxN * 4), fxG = new THREE.InstancedBufferGeometry();
fxG.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); fxG.setIndex([0, 1, 2, 0, 2, 3]); fxG.setAttribute('iA', dynAttr(fxA, 4)); fxG.setAttribute('iC', dynAttr(fxC, 4)); fxG.setAttribute('iT', dynAttr(fxT, 4));
export const FX = { GLOW: 0, SMOKE: 1, FLAME: 2, STREAK: 3, WATER: 4, DOT: 5 };
// type, position, size, colour, opacity, seed, rotation, stretch
export function spark(type, x, y, z, size, r, g, b, a = 1, seed = 0, rot = 0, st = 1) { if (!(x + y + z + size + a + seed + rot + st > -1e9)) return; if (fxL.length < fxN) fxL.push([type, x, y, -z, size, r, g, b, a, seed, rot, st, 0]); }
export function glow(x, y, z, size, col, str = 0.6) { const [r, g, b] = typeof col === 'string' ? col.split(',').map((v) => Math.pow(+v / 255, 2.2)) : col; spark(0, x, y, z, size * 0.95, r * 2.2, g * 2.2, b * 2.2, str); }
// a streak drawn between two points
export function streak(x, y, z, X, Y, Z, w, r, g, b, a = 1) { if (fxL.length < fxN) fxL.push([3, (x + X) / 2, (y + Y) / 2, -(z + Z) / 2, w, r, g, b, a, X - x, Y - y, -(Z - z), 0]); }
{
  const m = new THREE.Mesh(fxG, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide,
    vertexShader: `attribute vec4 iA,iC,iT; varying vec2 p; varying vec4 c; varying vec3 vWP,vL; varying vec4 t; uniform sampler2D uLM; uniform vec4 uLMr;
     void main(){ p=position.xy; c=iC; t=iT; vec4 o=viewMatrix*vec4(iA.xyz,1.); vec2 q=p;
      if(iT.x>2.5&&iT.x<3.5){ vec3 d=(viewMatrix*vec4(iT.yzw,0.)).xyz; vec3 e=o.xyz+d*.5*p.y; vec2 s=normalize(vec2(-d.y,d.x)+1e-5); e.xy+=s*iA.w*p.x; o.xyz=e; }
      else { float s=sin(iT.z),k=cos(iT.z); q=vec2(q.x*k-q.y*s,q.x*s+q.y*k); if(iT.x>1.5&&iT.x<2.5)q=vec2(p.x,p.y*iT.w+iT.w); o.xy+=q*iA.w; if(iT.x<.5)o.z+=min(.3,iA.w*.25); }
      vWP=iA.xyz; vL=max(texture2D(uLM,(iA.xz-uLMr.xy)*uLMr.z+.5).rgb,0.); vL/=1.+.42*max(vL.r,max(vL.g,vL.b)); gl_Position=projectionMatrix*o; }`,
    fragmentShader: `varying vec2 p; varying vec4 c; varying vec3 vL; varying vec4 t; ${COMMON}
     void main(){ float d=length(p); vec3 col=vec3(0.); float a=0.;
      if(t.x<.5){ float g=max(0.,1.-d); col=c.rgb*c.a*(g*g*g*.55+exp(-d*d*42.)*1.5); }
      else if(t.x<1.5||(t.x>3.5&&t.x<4.5)){ vec4 n=texture2D(uNoise,p*.17+t.y*.37+vec2(0.,uT*.012)); float m=smoothstep(1.,.15,d+(n.r-.5)*1.5); a=m*c.a*(.6+n.b*.6); float lit=.5+.5*clamp(p.y*.6+(n.r-.5)*3.,-1.,1.); col=c.rgb*(vec3(.1,.12,.18)+vL*.85+lit*vec3(.1,.11,.15))*a; if(t.x>3.5)col+=c.rgb*a*.28; col=haze(col/max(a,.001),vWP)*a; }
      else if(t.x<2.5){ float y=p.y*.5+.5; vec2 u=vec2(p.x*.16+t.y,y*.2*t.w-uT*.55); float n=texture2D(uNoise,u).r*.62+texture2D(uNoise,u*2.3+.4).r*.38-.5; float x=p.x+n*1.9*y+.25*sin(uT*3.+t.y*40.+y*3.)*y; float w=.78*pow(max(0.,1.-y),.65)*smoothstep(-.02,.18,y); float f=smoothstep(w,w*.12,abs(x)+max(0.,n)*.8*y); float core=smoothstep(w*.62,0.,abs(x))*(1.-y); col=(mix(vec3(1.,.16,.015),vec3(1.,.5,.07),f)+vec3(1.,.62,.22)*core*1.4)*f*c.a*1.75*c.rgb; a=f*.5*c.a; }
      else if(t.x<3.5){ float f=(1.-p.x*p.x); f*=f*smoothstep(1.,.6,abs(p.y)); col=c.rgb*f*c.a; a=0.; }
      else { float f=smoothstep(1.,.35,d); col=c.rgb*f*c.a; a=f*c.a*.6; }
      gl_FragColor=vec4(col,a); }` })); m.frustumCulled = false; m.renderOrder = 10; m.layers.set(2); scene.add(m); var fxMesh = m;
}

// ---------- surfaces
// uber: one material for all built things. Vertex colour plus aM = roughness, metalness, emission.
export const uber = night(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, envMapIntensity: 1 }), {
  key: 'uber', vhead: 'attribute vec3 aM; varying vec3 vM;', head: 'varying vec3 vM;',
  vert: (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=aM;'); },
  frag: (s) => { s.fragmentShader = s.fragmentShader
    .replace('#include <roughnessmap_fragment>', `vec3 bw=abs(inverseTransformDirection(normalize(vNormal),viewMatrix)); vec2 tp=bw.y>.6?vWP.xz:bw.x>bw.z?vWP.zy:vWP.xy; vec4 tn=texture2D(uNoise,tp*.21); float roughnessFactor=clamp(vM.x+(tn.r-.5)*.35,.04,1.); diffuseColor.rgb*=.8+.4*tn.r; diffuseColor.rgb*=mix(1.,.72+.28*smoothstep(0.,1.1,vWP.y-uLMr.w),step(.5,vM.x));`)
    .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM.y;')
    .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vColor.rgb*vM.z;'); },
});
const GROUND = (kind) => night(new THREE.MeshStandardMaterial({ vertexColors: kind === 4, roughness: 1, metalness: 0, envMapIntensity: 0.5 }), {
  ground: true, key: 'g' + kind, head: `uniform sampler2D uRefl; uniform mat4 uReflM; uniform float uReflY,uWet; float gWet,gRough,gDist; vec3 gN;`,
  frag: (s) => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `
    vec2 gp=vWP.xz; gDist=length(vWP-cameraPosition); vec4 n1=texture2D(uNoise,gp*.31),n2=texture2D(uNoise,gp*.043+.3),n3=texture2D(uNoise,gp*1.7); float fade=exp(-gDist*.045);
    float e=.35/512.; vec2 gu=gp*1.7; float h0=n3.b+n3.r*.6; vec2 gb=vec2(texture2D(uNoise,gu+vec2(e*4.,0.)).b-n3.b,texture2D(uNoise,gu+vec2(0.,e*4.)).b-n3.b)*fade;
    float pud=texture2D(uNoise,gp*.021+.13).a*.75+n1.r*.25;
    ${kind === 1 ? `vec2 pv=gp/vec2(1.2,.6); pv.x+=.5*mod(floor(pv.y),2.); vec2 pc=fract(pv),pa=fwidth(gp/vec2(1.2,.6))+1e-4; vec2 jw=vec2(.006,.012)+pa*.6; float jn=max(smoothstep(jw.x+pa.x,0.,min(pc.x,1.-pc.x)),smoothstep(jw.y+pa.y,0.,min(pc.y,1.-pc.y)))*exp(-gDist*.035); float id=fract(sin(dot(floor(pv),vec2(12.99,78.2)))*43758.5);
      diffuseColor.rgb=mix(vec3(.115,.118,.135),vec3(.175,.165,.165),id*.6+n1.r*.4)*(.7+.5*n2.r)*(1.-.62*jn); gRough=.62+.2*n1.r; gb+=(vec2(id,fract(id*7.3))-.5)*.05; pud-=jn*-.03;`
    : kind === 2 ? `diffuseColor.rgb=mix(vec3(.21,.125,.07),vec3(.34,.22,.125),n1.r*.7+n2.r*.4)*(.65+.6*n3.r); gRough=.95; gb*=2.2; pud-=.12;`
    : kind === 3 ? `diffuseColor.rgb=mix(vec3(.05,.075,.15),vec3(.075,.1,.19),n1.r)*(.85+.3*n3.b); gRough=.42+.2*n1.r; gb*=.35; pud-=.4;`
    : kind === 4 ? `float wr=smoothstep(.25,.5,n1.r*.6+n3.r*.5); diffuseColor.rgb=mix(vec3(.05),vColor.rgb*.62,.25+.75*wr); gRough=.5;`
    : `float crk=texture2D(uNoise,gp*.06).g*smoothstep(.5,.62,n2.r)*fade; diffuseColor.rgb=mix(vec3(.034,.036,.044),vec3(.078,.077,.084),n2.r*.8+n1.r*.35)*(.62+.75*n3.b)*(1.-.6*crk); gRough=.7+.18*n1.r; diffuseColor.rgb*=1.-.22*smoothstep(.35,.1,abs(fract(vWP.z/5.+.2)-.5))*n1.r;`}
    gWet=smoothstep(.62-uWet*.22,.72-uWet*.2,pud)*smoothstep(0.,.3,uWet); float damp=clamp(uWet*.55+gWet,0.,1.); diffuseColor.rgb*=1.-.5*damp; gRough=mix(mix(gRough,.34,damp*.75),.05,gWet); gN=normalize(vec3(-gb.x*(1.-gWet)*1.6,1.,-gb.y*(1.-gWet)*1.6));`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRough;')
    .replace('#include <normal_fragment_maps>', 'if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))>.9)normal=normalize((viewMatrix*vec4(gN,0.)).xyz);')
    .replace('#include <opaque_fragment>', `{ vec3 vd=normalize(cameraPosition-vWP); float nv=clamp(dot(vd,gN),0.,1.),F=.035+.965*pow(1.-nv,5.); float damp=clamp(uWet*.55+gWet,0.,1.); vec3 rf;
       if(uReflY>-50.&&abs(vWP.y-uReflY)<.06){ vec4 rp=uReflM*vec4(vWP,1.); vec2 ru=rp.xy/rp.w; float rip=gWet>.3?.003:0.; ru+=gN.xz*(.05+.25/max(gDist,1.))+rip*vec2(sin(uT*3.+gp.x*9.),cos(uT*2.6+gp.y*9.)); float lod=mix(4.6,.4,gWet); ru=clamp(ru,.002,.998); rf=textureLod(uRefl,ru,lod).rgb*.55+textureLod(uRefl,ru+vec2(0.,.018*(1.-gWet)),lod+.6).rgb*.45; rf=min(rf,vec3(9.)); }
       else rf=lmAt(gp+(-reflect(-vd,gN)).xz*-2.5).rgb*.22+uFogC*.8;
       outgoingLight+=rf*F*mix(.35,1.35,gWet)*damp*2.1*(1.-.65*clamp(lmAt(gp).a,0.,1.)); }
       #include <opaque_fragment>`); },
});
export const ground = { road: GROUND(0), pave: GROUND(1), dirt: GROUND(2), mat: GROUND(3), paint: GROUND(4) };
ground.paint.polygonOffset = true; ground.paint.polygonOffsetFactor = -2; ground.paint.polygonOffsetUnits = -2;

// ---------- legacy triangles: anything the game still draws by hand (ropes, rings, barriers) goes straight to the GPU
const legacy = night(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.05, flatShading: true, side: THREE.DoubleSide }), { key: 'leg', vhead: 'attribute float aE; varying float vE;', head: 'varying float vE;', vert: (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvE=aE;'); }, frag: (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vColor.rgb*vE;'); } });
const lin = new Float32Array(256).map((_, i) => Math.pow(i / 255, 2.2)), cache = new Map(), M4 = new THREE.Matrix4();
function fill(g, P, C, E, o, yc = 1, ys = 0, p = null) { for (let i = 0, v = o; i < g.length; i += 10) { const c = g[i + 9], a = Math.abs(c) | 0, e = c < 0 ? 1.5 : 0, r = lin[(a >> 16) & 255], gg = lin[(a >> 8) & 255], b = lin[a & 255]; for (let k = 0; k < 3; k++, v++) { const j = i + k * 3; P[v * 3] = g[j]; P[v * 3 + 1] = g[j + 1]; P[v * 3 + 2] = -g[j + 2]; C[v * 3] = r; C[v * 3 + 1] = gg; C[v * 3 + 2] = b; E[v] = e; } } }
export function legacyDraw(g, x, y, z, r, s) {
  let c = cache.get(g);
  if (!c) { const n = (g.length / 10) * 3, P = new Float32Array(n * 3), C = new Float32Array(n * 3), E = new Float32Array(n); fill(g, P, C, E, 0); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.BufferAttribute(C, 3)); geo.setAttribute('aE', new THREE.BufferAttribute(E, 1)); geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3).fill(0.577), 3)); cache.set(g, (c = { geo, n: 0, cap: 0, im: null, seen: 0 })); }
  if (c.n >= c.cap) { const cap = Math.max(4, c.cap * 2), im = new THREE.InstancedMesh(c.geo, legacy, cap); im.frustumCulled = false; im.castShadow = true; im.receiveShadow = true; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); if (c.im) { im.instanceMatrix.array.set(c.im.instanceMatrix.array); scene.remove(c.im); c.im.dispose(); } scene.add(im); c.im = im; c.cap = cap; }
  M4.makeRotationY(-r); M4.elements[12] = x; M4.elements[13] = y; M4.elements[14] = -z; if (s !== 1) for (let i = 0; i < 11; i++) M4.elements[i] *= s; c.im.setMatrixAt(c.n++, M4);
}
const dynN = 120000, dP = new Float32Array(dynN * 3), dC = new Float32Array(dynN * 3), dE = new Float32Array(dynN), dG = new THREE.BufferGeometry(); let dCount = 0;
for (const [n, a, k] of [['position', dP, 3], ['color', dC, 3], ['aE', dE, 1], ['normal', new Float32Array(dynN * 3).fill(0.577), 3]]) { const t = new THREE.BufferAttribute(a, k); t.setUsage(THREE.DynamicDrawUsage); dG.setAttribute(n, t); }
const dMesh = new THREE.Mesh(dG, legacy); dMesh.frustumCulled = false; dMesh.castShadow = true; dMesh.receiveShadow = true; scene.add(dMesh);
export function legacyFlush(g) { const n = (g.length / 10) * 3; if (dCount + n > dynN) return; fill(g, dP, dC, dE, dCount); dCount += n; }

// ---------- frame
const hooks = { begin: [], end: [] }; export const onBegin = (f) => hooks.begin.push(f), onEnd = (f) => hooks.end.push(f);
let W = 1, H = 1, scale = 1, rt, chain = [];
export const view = { exposure: 1.12, bloom: 0.62, sat: 1.1, tint: new THREE.Color(1, 1, 1), vig: 0.42 };
export function resize(cssW, cssH, quality = 1) {
  const d = Math.min(tier.dpr, devicePixelRatio || 1) * Math.min(1, Math.sqrt(tier.px / (cssW * cssH * Math.min(tier.dpr, devicePixelRatio || 1) ** 2))); scale = d * quality;
  const w = Math.max(2, Math.round(cssW * scale)), h = Math.max(2, Math.round(cssH * scale)); if (w === W && h === H && rt?.samples === tier.msaa) return; W = w; H = h; R.setPixelRatio(1); R.setSize(W, H, false);
  rt?.dispose(); chain.forEach((c) => c.dispose()); chain = []; rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: tier.msaa });
  let a = W >> 1, b = H >> 1; for (let i = 0; i < 6 && Math.min(a, b) > 6; i++, a >>= 1, b >>= 1) chain.push(new THREE.WebGLRenderTarget(a, b, { type: THREE.HalfFloatType, depthBuffer: false }));
}
export function setTier(t) { tier = TIERS[t]; key.shadow.map?.dispose(); key.shadow.map = null; key.shadow.mapSize.set(tier.shadow, tier.shadow); W = 0; } key.shadow.mapSize.set(tier.shadow, tier.shadow);
const dn = pass('uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 c=vec3(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){float w=(x==0?2.:1.)*(y==0?2.:1.)/16.;vec3 s=min(texture2D(t,vUv+vec2(x,y)*px).rgb,vec3(30.));if(first>.5){float l=max(s.r,max(s.g,s.b));s*=smoothstep(.75,2.2,l);s/=1.+l*.06;}c+=s*w;}gl_FragColor=vec4(c,1.);}', { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
const up = pass('uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)c+=texture2D(t,vUv+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.)/16.;gl_FragColor=vec4(c*.82,1.);}', { t: { value: null }, px: { value: new THREE.Vector2() } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true });
const out = pass(`uniform sampler2D t,b;uniform float ex,bl,sat,vig,uT,flip;uniform vec3 tint;
 vec3 aces(vec3 c){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=A*c;vec3 a=c*(c+.0245786)-.000090537,d=c*(.983729*c+.432951)+.238081;return clamp(B*(a/d),0.,1.);}
 void main(){vec3 c=texture2D(t,vec2(mix(vUv.x,1.-vUv.x,flip),vUv.y)).rgb;if(bl>0.)c+=texture2D(b,vUv).rgb*bl;vec2 v=vUv-.5;c*=tint*ex*1.55*(1.-vig*smoothstep(.12,.78,dot(v,v)*1.9));c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=(vec3(.012,.018,.05))*(1.-l)*.55;c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));float n=fract(sin(dot(gl_FragCoord.xy+fract(uT)*61.,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)*.016,1.);}`, { t: { value: null }, b: { value: null }, ex: { value: 1 }, bl: { value: 1 }, sat: { value: 1 }, vig: { value: 0.4 }, flip: { value: 0 }, uT: U.uT, tint: { value: null } });

export function begin(x, y, z, sy, cy, sp, cp, F, w, h, focus, baseY) { // camera in game units, F in pixels of a w*h view
  for (const c of cache.values()) c.n = 0; dCount = 0; lmCount = 0; fxL.length = 0;
  cam.position.set(x, y, -z); cam.up.set(0, 1, 0); cam.lookAt(x + sy * cp, y + sp, -(z + cy * cp)); cam.aspect = w / h; cam.fov = (Math.atan(h / 2 / F) * 360) / Math.PI; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  const st = 110 / (touch ? 256 : LM), cx = Math.round((focus.x + sy * 26) / st) * st, cz = Math.round((-focus.z - cy * 26) / st) * st; U.uLMr.value.set(cx, cz, 1 / 110, baseY);
  const t = 2 * shadowSpan / tier.shadow * 4, fx = Math.round((focus.x + sy * shadowSpan * 0.45) / t) * t, fz = Math.round((-focus.z - cy * shadowSpan * 0.45) / t) * t; key.target.position.set(fx, baseY, fz); key.position.copy(key.target.position).addScaledVector(keyDir, 34);
  const sc = key.shadow.camera; if (sc.right !== shadowSpan) { sc.left = sc.bottom = -shadowSpan; sc.right = sc.top = shadowSpan; sc.near = 2; sc.far = 80; sc.updateProjectionMatrix(); }
  hooks.begin.forEach((f) => f());
}
export function end(sim) {
  U.uT.value = sim; hooks.end.forEach((f) => f());
  for (const c of cache.values()) { c.im.count = c.n; c.im.visible = c.n > 0; if (c.n) { c.im.instanceMatrix.clearUpdateRanges(); c.im.instanceMatrix.addUpdateRange(0, c.n * 16); c.im.instanceMatrix.needsUpdate = true; } }
  dG.setDrawRange(0, dCount); dMesh.visible = dCount > 0; if (dCount) for (const [n, k] of [['position', 3], ['color', 3], ['aE', 1]]) { const a = dG.attributes[n]; a.clearUpdateRanges(); a.addUpdateRange(0, dCount * k); a.needsUpdate = true; }
  // particles, far to near
  const c = cam.position; for (const p of fxL) p[12] = (p[1] - c.x) ** 2 + (p[2] - c.y) ** 2 + (p[3] - c.z) ** 2; fxL.sort((a, b) => b[12] - a[12]);
  fxL.forEach((p, i) => { i *= 4; fxA[i] = p[1]; fxA[i + 1] = p[2]; fxA[i + 2] = p[3]; fxA[i + 3] = p[4]; fxC[i] = p[5]; fxC[i + 1] = p[6]; fxC[i + 2] = p[7]; fxC[i + 3] = p[8]; fxT[i] = p[0]; fxT[i + 1] = p[9]; fxT[i + 2] = p[10]; fxT[i + 3] = p[11]; });
  fxG.instanceCount = fxL.length; fxMesh.visible = fxL.length > 0; for (const n of ['iA', 'iC', 'iT']) { const a = fxG.attributes[n]; a.clearUpdateRanges(); a.addUpdateRange(0, fxL.length * 4); a.needsUpdate = true; }
  R.info.reset(); R.autoClear = true; R.setClearColor(0, 0);
  lmG.instanceCount = lmCount; for (const n of ['iA', 'iC']) { const a = lmG.attributes[n]; a.clearUpdateRanges(); a.addUpdateRange(0, lmCount * 4); a.needsUpdate = true; } R.setRenderTarget(lmRT); R.clear(); if (lmCount) R.render(lmScene, lmCam);
  R.shadowMap.needsUpdate = true; reflect(W, H); R.setClearColor(0x04060f, 1); R.setRenderTarget(rt); R.render(scene, cam);
  R.autoClear = false; let src = rt; chain.forEach((d, i) => { dn.uniforms.t.value = src.texture; dn.uniforms.px.value.set(1 / src.width, 1 / src.height); dn.uniforms.first.value = i === 0 ? 1 : 0; blit(dn, d); src = d; });
  for (let i = chain.length - 1; i > 0; i--) { up.uniforms.t.value = chain[i].texture; up.uniforms.px.value.set(1 / chain[i].width, 1 / chain[i].height); blit(up, chain[i - 1]); }
  const u = out.uniforms; u.t.value = rt.texture; u.b.value = chain[0].texture; u.ex.value = view.exposure; u.bl.value = view.bloom; u.sat.value = view.sat; u.vig.value = view.vig; u.tint.value = view.tint; blit(out, null); R.autoClear = true;
}

// Second look at the finished frame's world from another place, drawn into a rectangle of the screen (fractions, y from the top) and flipped like a mirror.
const mcam = new THREE.PerspectiveCamera(28, 3.9, 0.3, 260); mcam.layers.enable(1); mcam.layers.enable(2); let mRT = null;
export function mirror(fx, fy, fw, fh, x, y, z, sy, cy, sp) {
  const w = Math.max(96, Math.round(W * fw)), h = Math.max(24, Math.round(H * fh)); if (!mRT || mRT.width !== w || mRT.height !== h) { mRT?.dispose(); mRT = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: tier.msaa ? 2 : 0 }); }
  mcam.position.set(x, y, -z); mcam.lookAt(x + sy, y + sp, -(z + cy)); mcam.aspect = w / h; mcam.updateProjectionMatrix(); mcam.updateMatrixWorld();
  const keep = U.uReflY.value; U.uReflY.value = -99; R.shadowMap.needsUpdate = false; R.autoClear = true; R.setRenderTarget(mRT); R.render(scene, mcam); U.uReflY.value = keep;
  const u = out.uniforms; u.t.value = mRT.texture; u.bl.value = 0; u.flip.value = 1; u.vig.value = 0; R.autoClear = false; R.setRenderTarget(null); R.setViewport(W * fx, H * (1 - fy - fh), W * fw, H * fh); blit(out, null); R.setViewport(0, 0, W, H); u.flip.value = 0; R.autoClear = true;
}
