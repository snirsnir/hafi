'use strict';
// People, traffic, mounted police, fire, smoke and water as drawn by the new renderer. Rules live in the original files.
const cast=['hafi','pei','dayag','khvid','yohai','seffif','orator','champ','host','president','judge'],{P:pose,rest,gait,idle,person,hand,LOOK,blob}=Folk;
const baseCast=[...cast.slice(0,6),'c0','c1','c2','c3','c4','c5','c6','c7','c8','c9','cop','runner'];
const darkTint=Array.from({length:97},(_,i)=>Folk.darkLook(i*7+3)),protest=['c8','c9','c0','c8','c2','c9','c8','c7','c3','c8','c0','c9','c5','c8','c6','c8'];
const crowdTint=Array.from({length:97},(_,i)=>Folk.crowdLook(i*7+3));
const flagged=(x,y,z,hgt,r,kind,s=1)=>City.cloth(x,y,z,hgt,r,kind,s);
function flag(x,y,z,height,r,golani,t,s=1){City.cloth(x,y,z,height,r,golani?'golani':'israel',s)}
function banner(x,y,z,height,r,team){City.cloth(x,y,z,height,r,team?'red':'blue',1.35,1.3)}

function street(){World.streetLights(visible)}
function stageDraw(){
 World.stageLights(sim);if(!visible(-6.3,7,5.6,9))return;
 let x=-6.3,y=deckTop,z=5.6;
 for(let [j,a] of [0,-3,-1.65,1.74,3.13].entries()){
  idle(j?[0,4,5,1,6][j]===1?4:[0,4,5,1,6][j]:5,sim,j*2);
  if(!j){rest();let g=sin(sim*3),u=sin(sim*1.3);pose.aR[0]=-1.5-.55*g;pose.aR[3]=-.9+.5*g;pose.aR[1]=.35;pose.aL[0]=-.75;pose.aL[3]=-.95;pose.hp=.08+.06*g;pose.hy=.3*u;pose.twist=.1*u}
  person(['c7','c3','c8','c5','c9'][j],darkTint[j*9+4],x+a,y,z+(j?.15:-.95),PI+a*.06,1.02)
 }
}

// ---- crew
// Expression for the moment: shouting, hurt or grinning. Falls back to the everyday face until that sculpt has loaded.
const moods=['hafi_yell','hafi_hurt','hafi_win'];let ouch=-9,lastHp=0;
function feeling(){
 if(chapter>3&&race){if(race.hp<lastHp)ouch=sim;lastHp=race.hp}
 return selfie||state==='done'&&won?'win':sim-ouch<.8&&sim>=ouch?'hurt':ring>.05&&chapter<3?'yell':''
}
function actor(o,hero=false){
 let {id,x,z,dir:r,ph:t,run:m}=o,y=ground(z)+(o.jump||0)+(o.lift||0),s=hero?1.06:[1,1.02,1.05,1.03,1.05,1.0][id];
 if(!hero&&!visible(x,y+1,z,1.52))return;
 if(hypot(x-ex,z-ez)<.95&&!selfie)return;
 rest();let f=cap(m),air=(o.jump||0)>.12&&chapter>3;
 pose.drop=.01+.006*sin(sim*2.6+id);pose.side=.02*sin(sim*1.1+id);pose.hy=.16*sin(sim*.7+id*2)*(1-f);pose.hp=.03*sin(sim*1.7+id);
 gait(t,f,chapter>3?1:.75);
 if(air){pose.lR[0]=-1.15;pose.lR[1]=1.2;pose.lL[0]=.5;pose.lL[1]=1.1;pose.aR[0]=-1.5;pose.aL[0]=.9;pose.lean=.28}
 let carry=hero&&chapter<3;
 if(carry){pose.aR[0]=-.8-.1*f+.05*sin(t*2)*f;pose.aR[1]=.2;pose.aR[2]=0;pose.aR[3]=-1.5;pose.twist*=.5}
 if(hero&&o.swing>0){let q=o.swing;pose.aL[0]=-.4-2.5*sin(q*PI*.9);pose.aL[3]=-.3-1.1*q;pose.twist=.45*(1-2*q);pose.lean+=.12}
 if(hero&&ring>.05&&chapter<3){pose.aL[0]=-1.9;pose.aL[3]=-1.9;pose.aL[2]=-.4;pose.hp=-.12}
 if((o.lift||0)>.05){pose.tilt=-.75;pose.aL[0]=-2.2;pose.lR[0]=-.9;pose.lL[0]=-.5}
 if(selfie&&hero){E.light(x+.75*sin(r),z+.75*cos(r),1.7,1.7,150,122,98);E.light(x,z,1.2,1.2,90,74,62);pose.hy=0;pose.hp=-.04;pose.aL[0]=-1.35;pose.aL[3]=-.35;pose.aL[1]=.35}
 person(hero?Folk.mien(cast[id],feeling()):cast[id],LOOK[cast[id]],x,y,z,r,s,hero?0:-1);
 if(carry){let [u,v,d]=hand.R;if(chapter===2&&carrying)banner(u,v-.62,d,2.3,r+.35,1);else City.cloth(u,v-.62,d,2.15,r+.35,'golani',1.18,1.5)}
 blob(x,z,.72,62);
 if(!hero){let [u,v,d]=project(x,y+2.2,z);if(d>.7)labels.push([u,v,names[id],d])}
}

// ---- the rally crowd
// Steps come from the ground each person really covers, so feet match the movement.
function stride(o,x,z){
 let dt=sim-(o.lt??sim);
 if(dt>0&&dt<.3){
  let vx=(x-o.lx)/dt,vz=(z-o.lz)/dt,v=hypot(vx,vz),k=min(1,dt*6);o.mv+=(cap((v-.1)/.75)-o.mv)*k;o.st+=v*dt*(v<1?3.6:2.9);
  if(v>.12){let a=atan2(vx,vz)-o.md;o.md+=atan2(sin(a),cos(a))*min(1,dt*4)}
 }else if(dt){o.mv=0}
 if(o.mv===undefined||dt<0){o.mv=0;o.st=o.phase;o.md=o.phase}
 o.lx=x;o.lz=z;o.lt=sim;return o.mv
}
const legsOnly=(t,m,arms)=>{let R=[...pose.aR],L=[...pose.aL];if(arms){pose.aR[0]=pose.aL[0]=-.06;pose.aR[3]=pose.aL[3]=-.3;pose.aR[2]=pose.aL[2]=0;pose.aR[1]=pose.aL[1]=.12}gait(t,m,.45);if(arms)for(let i=0;i<4;i++){pose.aR[i]=R[i]+(pose.aR[i]-R[i])*m;pose.aL[i]=L[i]+(pose.aL[i]-L[i])*m}else for(let i=0;i<4;i++){pose.aR[i]=R[i];pose.aL[i]=L[i]}};
function crowd(){
 const far=E.tier.crowd<1?16:E.tier.name==='mid'?26:38,fx=sin(angle),fz=cos(angle);
 for(let [j,o] of audience.entries()){
  if(Folk.room()<26)break;
  let x=o.xx??o.x,z=o.zz??o.z,m=stride(o,x,z);
  if(chapter===1&&!launched&&hypot(x-padX,z-padZ)<2.35)continue;
  let d=hypot(x-ex,z-ez);
  if(d<3.3||!visible(x,5,z,1.64)||(d>far&&j%2))continue;
  // keep the line between camera and player open
  let along=(x-ex)*sy+(z-ez)*cc,side=abs((x-ex)*cc-(z-ez)*sy);if(along>0&&along<4.6&&side<.95)continue;
  if(inPlatform(x,z,.31)||hypot(x-player.x,z-player.z)<.49||group.some(o=>hypot(x-o.x,z-o.z)<.6))continue;
  let r=atan2(-5-x,5.5-z)+.3*sin(o.phase+sim*.5)*(1-m);{let a=o.md-r;r+=atan2(sin(a),cos(a))*.85*m}let kind=o.k%3===1?2:o.k%3===2&&j%2===0?1:j%9===0?3:[0,4,5,6,4,0,5][j%7];
  if(kind===2&&d<5)kind=4;
  idle(kind,sim,o.phase);let hop=(kind===0||kind===6?.06*max(0,sin(sim*4+o.phase)):0)*(1-m);if(m>.02)legsOnly(o.st,m,kind>3&&kind<6);
  person(protest[(j*5+o.k)%16],darkTint[(j*13)%97],x,4+hop,z,r,o.s);
  if(kind===1)City.cloth(hand.R[0],hand.R[1]-.5,hand.R[2],1.85+.1*cos(o.phase),r*.42+.5*sin(o.phase),'israel',1.02);
  else if(kind===2)City.sign(j,(hand.R[0]+hand.L[0])/2,max(hand.R[1],hand.L[1])-.05,(hand.R[2]+hand.L[2])/2,r,.09*sin(sim*2+o.phase));
  else if(kind===3){let [a,b,c]=hand.R;glow(a,b+.1,c,.5,'205,228,255',.9)}
  if(d<22)blob(x,z,.66,44)
 }
}

// ---- traffic
function drawCar(o){
 if(!visible(o.x,.76,o.z,3.3))return;
 City.carPool(o.c).add(o.x,0,o.z,o.dir*PI/2);
 let d=o.dir,n=o.x+d*2.2,b=o.x-d*2.2;
 light(o.x+d*5,o.z,4.6,1.9,62,68,78);light(o.x-d*3,o.z,2.6,1.5,o.stopped?150:52,8,5);E.light(o.x,o.z,2.5,1.15,-70,0,0);
 for(let q of [-1,1]){glow(n,.66,o.z+.64*q,1.05,'214,232,255',.26);glow(b,.72,o.z+.66*q,o.stopped?1.1:.6,'255,34,16',.45)}
}

// ---- mounted police
function horseDraw(x,z,r,t,bob){
 let H=City.horse(),c=cos(r),s=sin(r),at=(u,v,d)=>[x+u*c+d*s,v,z+d*c-u*s];
 H.body.add(x,bob,z,r,1,.02*sin(t*2));
 for(let i of [-1,1])for(let j of [-1,1]){
  let a=t+(i===j?PI:0),th=.46*sin(a)+(j>0?.04:-.1),lift=max(0,cos(a)),kn=j>0?-(.12+1.05*lift):.28+.5*lift,k=at(i*.16,1.06+bob,j*.58);
  H.up.add(...k,r,1,th);let e=at(i*.16,1.06+bob-.48*cos(th),j*.58+.48*sin(th));H.low.add(...e,r,1,th+kn)
 }
 rest();pose.lR[0]=pose.lL[0]=-.95;pose.lR[2]=pose.lL[2]=.42;pose.lR[1]=pose.lL[1]=1.05;pose.aR[0]=pose.aL[0]=-.62;pose.aR[3]=pose.aL[3]=-.85;pose.aR[2]=pose.aL[2]=-.3;pose.foot=.4;pose.lean=.05+.03*sin(t*2);
 let [a,b,d]=at(0,.72+bob,-.1);person('cop',Folk.COP,a,b,d,r,1.04);E.light(x,z,abs(s)>.7?1.5:.7,abs(s)>.7?.7:1.5,-62,0,0)
}
function patrolDraw(){
 for(let o of patrol){if(!visible(o.x,1.3,o.z,2.66))continue;horseDraw(o.x,o.z,o.dir*PI/2,o.step,.05*abs(sin(o.step)))}
 for(let o of smokes){let u=cap(o.t/.81);rod(o.x+(1-u)*6,.098+sin(u*PI)*3.8,o.z,o.x+(1-u)*6+.28,.126+sin(u*PI)*3.8,o.z,.07,iron);if(u<1)E.streak(o.x+(1-u)*6,.1+sin(u*PI)*3.8,o.z,o.x+(1-u)*6+1.4,.1+sin(max(0,u-.14)*PI)*3.8,o.z,.05,1.4,1.2,1,.7)}
 flush()
}
function smokeCloud(x,z,age,k,col=[.82,.86,.95],spread=1){
 let n=round(34*(.5+.5*E.tier.parts));
 for(let i=0;i<n;i++){let a=(i*.618+age*.11)%1,r=(.5+a*2.9)*spread*min(1,age*1.3);
  E.spark(1,x+r*sin(i*45)+a*1.5,.35+a*2.9,z+r*cos(i*3),(1.1+a*1.5)*spread,...col,.34*k*sin(PI*min(1,a+.12)),i*.31,i*2+age*.1*(i%2?1:-1))}
}
function smokeDraw(){
 for(let o of smokes){if(o.t<.77)continue;
  let density=cap((o.t-.77)*.92)*cap((9-o.t)/2.75);smokeCloud(o.x,o.z,o.t-.77,density);
  let inside=cap(1-hypot(player.x-o.x,player.z-o.z)/4.47)*density*.4;if(inside>.01)veil.push(['218,227,243',inside])}
 if(hurtUntil-sim>1.48)veil.push(['237,76,43',cap((hurtUntil-sim-1.48)*.35)])
}
// full-screen tints are collected during the frame and painted on the 2D layer afterwards
let veil=[];
function veils(){for(let [c,a] of veil){let g=G.createRadialGradient(cx,cy,h*.1,cx,cy,hypot(cx,cy));g.addColorStop(0,'rgba('+c+','+a*.55+')');g.addColorStop(1,'rgba('+c+','+a+')');G.fillStyle=g;G.fillRect(0,0,w,h)}veil=[]}

// ---- stones, fires, thrown things
const rockPool=new Kit.Pool(Kit.kit(k=>{for(let j=0;j<9;j++){let g=new THREE.IcosahedronGeometry(.24+.1*rand(),1),p=g.attributes.position;for(let i=0;i<p.count;i++){let X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),n=1+.16*sin(X*23+j)*cos(Z*19+Y*17);p.setXYZ(i,X*n*1.15,Y*n*.8,Z*n)}g.computeVertexNormals();let a=j*2.4,r=.42*sqrt(j/9);g.translate(r*cos(a),.14+.2*(1-j/9),r*sin(a));k.geo(g,j%2?0x8e8a86:0x6b6a6e,.9)}},{geo:true}),E.uber,60);
const logPool=new Kit.Pool(Kit.kit(k=>{for(let i=0;i<7;i++){let a=i*.9,c=cos(a),s=sin(a);k.rod(.52*c,.05,.52*s,-.1*c,.42,-.1*s,.055,0x3a2417,.95,0,0,8);k.ball(.06*c,.16,.06*s,.1,.06,.1,0xff5a14,.6,0,4,8)}for(let i=0;i<11;i++){let a=i*T/11;k.ball(.66*cos(a),.07,.66*sin(a),.13,.1,.12,0x55545a,.95,0,0,8)}},{geo:true}),E.uber,60);
function objects(){
 for(let o of blocks){if(!visible(o.x,.8,o.z,2.3))continue;
  if(o.fire){let seed=o.seed??o.x*3+o.z;logPool.add(o.x,0,o.z,seed);City.bonfire(o.x,0,o.z,sim+seed,chapter===2?1.05:1)}
  else{rockPool.add(o.x,0,o.z,o.seed,1.15);blob(o.x,o.z,1,50)}}
 for(let o of projectiles){let t=o.t;rockPool.add(o.x+(o.X-o.x)*t,1.38*(1-t)+1.54*sin(PI*t),o.z+(o.Z-o.z)*t,t*6,.4,t*9)}
 flush()
}
function drawRoad(){
 if(!launched){
  for(let j=0;j<40;j++){let a=T*j/40+sim*.35,p=.55+.45*sin(j*.63-sim*4);box(padX+2.5*sin(a),4.05,padZ+2.5*cos(a),.2,.05,.2,p>.5?yellow:-0xb37400)}
  light(padX,padZ,4.2,4.2,56,36,5);drawLauncher()
 }
 for(let q of shots){let x=q.x+(q.X-q.x)*q.t,y=1.36*(1-q.t)+2.19*sin(PI*q.t),z=q.z+(q.Z-q.z)*q.t;orb(x,y,z,.1,.15,.1,q.i===3?orange:iron);if(q.i===3){glow(x,y,z,.9,'255,150,40',.8);E.streak(x,y,z,x-(q.X-q.x)*.08,y-.1,z-(q.Z-q.z)*.08,.04,5,2,.5,.8)}}
 for(let b of blasts){
  let a=sim-b.t;light(b.x,b.z,7,7,240*(1-a),120,40);glow(b.x,.8,b.z,5,'255,170,70',1.3*cap(1-a*1.6));
  for(let i=0;i<64;i++){let s=2.4+3.6*abs(sin(i*41)),u=i*2.4,y=t=>max(.04,.5+t*(2+4*abs(sin(i*23)))-6*t*t),p=max(0,a-.045);E.streak(b.x+s*a*sin(u),y(a),b.z+s*a*cos(u),b.x+s*p*sin(u),y(p),b.z+s*p*cos(u),.02,7,i%3?3:5,i%3?.6:3,cap(1.2-a*1.6))}
  for(let i=0;i<6;i++)E.spark(1,b.x+sin(i*9)*a,.6+a*1.4,b.z+cos(i*7)*a,.5+a*1.6,.7,.68,.66,.4*cap(1-a*1.3),i,i)
 }
 flush();drawJets()
}

// ---- water cannon
const truckPool=new Kit.Pool(Kit.kit(k=>{
 k.rbox(0,1.5,.6,2.5,1.75,4.7,.16,0xdfe6ef,.35,.15);k.rbox(0,1.55,-2.35,2.5,2.0,1.5,.22,0xeef3f9,.3,.15);k.rbox(0,1.95,-3.03,2.2,.9,.2,.08,0x0a111c,.07,.1);k.box(0,.62,0,2.4,.4,6.1,0x151820,.8);
 k.rbox(0,.75,-3.2,2.6,.5,.3,.1,0x20252f,.5,.4);for(let i=-4;i<5;i++)k.rod(i*.28,.55,-3.36,i*.28,1.35,-3.36,.03,0x2c323e,.4,.8);
 k.rod(0,2.45,-.9,0,2.45,2.5,.75,0x9fb2c8,.35,.5,0,22);k.rod(0,2.4,-1.3,0,3.0,-1.3,.34,0x2b3342,.4,.7,0,16);
 for(let q of [-1,1]){k.box(1.262*q,1.5,.6,.02,.42,4.5,0x1642b4,.35);k.box(1.268*q,1.2,.6,.02,.07,4.5,0xf5d21f,.35,0,.5);k.rbox(1.2*q,2.0,-2.35,.14,.75,.95,.05,0x0a111c,.07,.1);k.rbox(.95*q,1.05,-3.14,.42,.2,.1,.04,0xfff3da,.2,0,9);k.rbox(1.43*q,2.0,-2.95,.14,.5,.12,.05,0x14171e,.5);k.rbox(.72*q,2.66,-2.4,.7,.16,.34,.06,q>0?0x2a66ff:0xff2a1c,.3,0,5);
  for(let z of [-2.2,1.1,2.35]){k.rod(.9*q,.52,z,1.24*q,.52,z,.52,0x0b0c10,.9,0,0,24);k.rod(1.2*q,.52,z,1.27*q,.52,z,.28,0x7f8897,.35,.8,0,16)}
  k.fence(1.15*q,2.35,-.8,1.15*q,2.35,2.8)}
},{geo:true}),E.uber,24),policeSign=new Kit.Pool(new THREE.PlaneGeometry(1.5,.36),E.night(new THREE.MeshStandardMaterial({map:Kit.canvasTex(400,96,(g,W,H)=>{g.fillStyle='#1642b4';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='900 78px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('משטרה',W/2,H/2+4)}),roughness:.4}),{key:'sign'}),24);
function cannon(x,z,rot,aim,pitch=0){
 let a=rot||0,c=cos(a),s=sin(a);truckPool.add(x,0,z,a);let f=-3.46;policeSign.add(x+f*s,1.28,z+f*c,a);
 let q=sin(sim*14)>0?1:-1;for(let k of [-1,1])if(k===q)glow(x+k*.72*c-2.4*s,2.85,z-2.4*c-k*.72*s,4,k>0?'50,110,255':'255,44,24',.9);
 light(x,z,9,9,q>0?10:130,q>0?40:14,q>0?180:8);E.light(x,z,abs(s)>.7?3.4:1.5,abs(s)>.7?1.5:3.4,-75,0,0);
 for(let k of [-1,1])glow(x+.95*k*c-3.2*s,1.05,z-3.2*c-k*.95*s,1.6,'255,240,214',.5)
}
function jet(x,y,z,X,Z,t,on){ // ballistic stream, spray and splash
 let pt=u=>[x+(X-x)*u,y*(1-u)+1.1*sin(PI*u),z+(Z-z)*u],N=round(30*(.5+.5*E.tier.parts)),reach=cap((t-1)*3.4);
 for(let i=0;i<N;i++){let a=i/N,b=min(reach,a+1.35/N);if(a>reach)break;let p=pt(a),q=pt(b);E.streak(...p,...q,.07+.16*a,1.1*.6,1.35*.6,1.6*.6,.7);E.streak(p[0],p[1]+.05,p[2],...q,.03,1.5,1.75,2,.6)}
 for(let i=0;i<N*2;i++){let u=(i*.618+sim*1.9)%1;if(u>reach)continue;let p=pt(u),k=.12+.5*u;E.spark(4,p[0]+k*sin(i*7+sim*5),p[1]+k*cos(i*11),p[2]+k*sin(i*3),.14+.42*u,.75,.9,1.05,.2,i*.3,i)}
 if(reach>=1)for(let i=0;i<N*2;i++){let u=(i*.381+sim*1.6)%1,a=i*2.4,r=.4+u*2.4;E.spark(4,X+r*cos(a),.15+2.1*u*(1-u)*2*(.5+.5*sin(i*5)**2),Z+r*sin(a),.25+.6*u,.6,.72,.85,.24*(1-u),i*.2,i);E.streak(X+r*cos(a),.1+3.4*u*(1-u),Z+r*sin(a),X+(r-.22)*cos(a),.1+3.4*(u-.06)*(1.06-u),Z+(r-.22)*sin(a),.014,1.2,1.45,1.7,.7*(1-u))}
}
function drawJets(){
 for(let j of jets){
  if((!visible(j.x,2,j.z,9)||chapter===4&&j.z-player.z>140)&&sim-(j.at??-20)>2)continue;
  let t=sim-(j.at??-20),a=atan2(j.X-j.x,j.Z-j.z)||0;cannon(j.x,j.z,j.rot||0);
  let x=j.x+sin(a)*1.6,z=j.z+cos(a)*1.6;rod(j.x,3.1,j.z,x,3.3,z,.12,iron,10,.09);if(t>1.86)continue;
  let X=j.X,Z=j.Z,pulse=.5+.5*sin(sim*16);
  for(let i=0;i<40;i++){let u=i*T/40+sim*.8;if(i%4===3)continue;box(X+1.91*sin(u),.06,Z+1.91*cos(u),.16,.03,.16,t<1?orange:blue)}
  light(X,Z,3.6,3.6,t<1?120+110*pulse:8,61,t<1?2:200);
  if(t>=1)jet(x,3.3,z,X,Z,t);else for(let i=0;i<22;i+=2){let r=i/22;box(x+(X-x)*r,3.3*(1-r)+.81*sin(PI*r),z+(Z-z)*r,.05,.05,.09,orange)}
 }flush()
}
