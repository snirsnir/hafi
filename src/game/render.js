'use strict';
// Bridge between the game's original drawing calls and the GPU renderer in src/gfx.
// C / G is a transparent 2D layer above the 3D canvas: markers, names, lens drops.
const $=id=>document.getElementById(id),C=$('scene'),G=C.getContext('2d');
const {cos,sin,PI,hypot,max,min,round,floor,abs,atan2,sqrt}=Math,T=2*PI,cap=(x,a=0,b=1)=>max(a,min(b,x)),rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let seed=4104;
const make=(w,h)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c};
let w,h,F,cx,cy,ex,ey,ez,sy,cc,sp,cp,quality=1,buf=[];
function resize(){
 const W=max(1,innerWidth),H=max(1,innerHeight),k=min(1.5,devicePixelRatio||1);
 w=round(W*k);h=round(H*k);if(C.width!==w||C.height!==h){C.width=w;C.height=h}
 cx=w/2;cy=h/2;F=min(h*.916,w*(w/h<.78?1.16:1.06));E.resize(W,H,quality)
}
function tri(a,b,c,t){buf.push(...a,...b,...c,t)}
function quad(a,b,c,d,t){tri(a,b,c,t);tri(a,c,d,t)}
function mesh(){let m=new Float32Array(buf);buf=[];return m}
function shape(fn){let b=buf;buf=[];fn();let g=mesh();buf=b;return g}
function box(x,y,z,a,b,d,c){
 let l=x-a/2,r=x+a/2,m=y-b/2,n=y+b/2,p=z-d/2,q=z+d/2;
 let A=[l,m,p],B=[r,m,p],C=[r,n,p],D=[l,n,p],E=[l,m,q],F=[r,m,q],G=[r,n,q],H=[l,n,q];
 quad(A,B,C,D,c);quad(E,F,G,H,c);quad(B,F,G,C,c);quad(A,E,H,D,c);quad(D,C,G,H,c);quad(A,B,F,E,c)
}
function loft(x,y,z,rows,c,n=10){
 let last;
 for(let [v,rx,rz,d=0] of rows){
 let r=[];for(let i=0;i<n;i++)r.push([x+rx*sin(i*T/n),y+v,z+rz*cos(i*T/n)+d]);
 if(last)for(let i=0;i<n;i++){let j=(i+1)%n;quad(last[i],last[j],r[j],r[i],c)}
 last=r
 }}
function orb(x,y,z,a,b,d,c,n=10,m=7){
 let rows=[];for(let i=0;i<=m;i++){let t=PI*(i/m-.5);rows.push([b*sin(t),a*cos(t),d*cos(t)])}loft(x,y,z,rows,c,n)
}
function rod(x,y,z,X,Y,Z,r,c,n=7,s=r){
 let dx=X-x,dy=Y-y,dz=Z-z,L=hypot(dx,dy,dz)||1;dx/=L;dy/=L;dz/=L;
 let k=hypot(dx,dy)||1,a=abs(dz)>.999?1:-dy/k,b=dx/k,u=-dz*b,v=dz*a,p=dx*b-dy*a;
 let A,B;for(let i=0;i<=n;i++){
 let t=i*T/n,D=cos(t)*a+sin(t)*u,E=cos(t)*b+sin(t)*v,H=sin(t)*p;
 let I=[x+D*r,y+E*r,z+H*r],J=[X+D*s,Y+E*s,Z+H*s];if(i)quad(A,B,J,I,c);A=I;B=J
 }}
function draw(g,x=0,y=0,z=0,r=0,s=1){if(g.length)E.legacyDraw(g,x,y,z,r,s)}
function flush(){if(buf.length)E.legacyFlush(mesh())}
function project(x,y,z){let a=x-ex,b=y-ey,c=z-ez,k=a*sy+c*cc,d=k*cp+b*sp;return [cx+F*(a*cc-c*sy)/d,cy-F*(b*cp-k*sp)/d,d]}
function visible(x,y,z,r=2){let a=x-ex,b=y-ey,c=z-ez,k=a*sy+c*cc,d=k*cp+b*sp;return d> -r&&abs(a*cc-c*sy)<cx/F*d+r*1.9&&abs(b*cp-k*sp)<cy/F*d+r*1.9}
const light=E.light,glow=E.glow;
function halo(ctx,x,y,r,col,s){
 let a=ctx.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,'rgba('+col+','+s+')');a.addColorStop(.25,'rgba('+col+','+s*.4+')');a.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=a;ctx.fillRect(x-r,y-r,r*2,r*2)
}
// Per-chapter look: reflections, wetness, haze, key light.
const mood={
 1:()=>{let road=player.z>43,ramp=player.z>29&&!road;E.refl.on=!ramp;E.refl.y=road?0:4;return {wet:road?.8:.5,fog:.0075,key:[-.6,1.1,.8],k:3.5,span:17}},
 2:()=>{E.refl.on=true;E.refl.y=-.02;return {wet:.72,fog:.0095,key:[-.6,1.1,.8],k:3.2,span:17}},
 3:()=>{E.refl.on=true;E.refl.y=0;return {wet:.22,fog:.006,key:[-.4,1,.8],k:3,span:8}},
 4:()=>{E.refl.on=true;E.refl.y=0;return {wet:.95,fog:.009,key:[-.6,1.1,.8],k:3.2,span:17}},
 5:()=>{let sand=race&&player.z>285;E.refl.on=!sand;E.refl.y=0;return {wet:sand?.15:.75,fog:sand?.009:.0085,key:[-.6,1.1,.8],k:sand?3.6:3.2,span:20}}
};
let moodWet=.5;
function begin(){
 G.clearRect(0,0,w,h);buf.length=0;
 let m=mood[chapter]();moodWet+=(m.wet-moodWet)*.06;E.U.uWet.value=moodWet;E.U.uFogD.value=m.fog;E.key.intensity=m.k;E.keyDir.set(...m.key);E.setShadowSpan(m.span);
 World.kaplan.visible=chapter===1;
 for(let k in sets)sets[k].visible=+k===chapter;
 let f=chapter===3?{x:(duel.a.x+duel.b.x)/2,z:0}:player;
 Kit.resetPools();E.begin(ex,ey,ez,sy,cc,sp,cp,F,w,h,f,chapter===1?ground(f.z):0)
}
const sets={};
function finish(){flush();E.end(sim)}
