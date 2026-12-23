'use strict';
// Drawing for chapters 2-5: the flag avenue, the arena, the street run and the last chase.
const worldOf=n=>{if(n>1&&!sets[n])sets[n]=Sets.makeSet(n,n===5?routeX:()=>0,n===4?393:672)};
const mixA=(a,b,k)=>{for(let i=0;i<b.length;i++)a[i]+=(b[i]-a[i])*k};
function barricade(x,z){
 Sets.barrier().add(x,0,z);let on=sin(sim*7+z)>0;
 for(let q of [-1,0,1])if(on===(q!==0))glow(x+q*3.3,1.24,z-.08,1.25,'255,150,24',.75);
 light(x,z,4.6,2.4,60,30,5);E.light(x,z,3.6,.5,-40,0,0)
}

// ---- chapter 2
function avenue(){
 for(let j=-1;j<7;j++)for(let q of [-1,1]){
  let z=4.5+j*29;light(q*9.2,z,8,9,92,56,22);if(visible(q*9.3,6,z,3))glow(q*9.3,6.2,z,1.7,'255,172,84',.5);
  light(q*13.5,z,5,8,j%2?70:26,46,j%2?30:84);
  if(j<0||j>4)continue;
  for(let i=0;i<24;i++){
   let X=q*(10.75+(i%3)*.78),Z=z+(floor(i/3)-3.5)*1.75+.3*sin(i*7);
   if(i%2&&E.tier.name!=='high'||!visible(X,1,Z,1.6)||hypot(X-ex,Z-ez)<1.6)continue;
   let k=(i*7+j*3)%30,kind=i%7===0?1:i%5===1?2:[0,4,6,5,4,3][k%6],r=-q*1.54+.3*sin(i*3);
   idle(kind,sim,i*1.7+j);let hop=kind===0||kind===6?.07*max(0,sin(sim*5+i)):0;
   person('c'+(i*5+j)%8,crowdTint[(i*37+j*19+(q>0?41:0)+97)%97],X,.14+hop,Z,r,.94+.1*sin(i*9));
   if(kind===1)City.cloth(hand.R[0],hand.R[1]-.5,hand.R[2],1.8,q*.62+i,'israel',.98);else if(kind===2)City.sign(i+j,(hand.R[0]+hand.L[0])/2,max(hand.R[1],hand.L[1])-.05,(hand.R[2]+hand.L[2])/2,r,.08*sin(sim*2+i));
   if(hypot(X-ex,Z-ez)<18)blob(X,Z,.6,40)
  }
 }
 for(let z of junctions)for(let q of [-1,1])for(let d of [-1,1]){glow(5*q,5.65,z+6.7*d-.36*cc,1.5,'255,30,18',.5);light(5*q,z+6*d,2.6,6,66,9,4)}
 for(let [x,z] of fencePosts)barricade(x,z);
 for(let [z,t] of [[HOME,0],[AWAY,1]]){light(0,z,6,6,t?130:14,t?16:52,t?30:190);if(t?!carrying:!stolen)banner(t?1.07:-1.07,.2,z,3.3,t?.04:PI,t)}
 for(let o of runners)runnerDraw(o);flush()
}
function runnerDraw(o){
 if(!visible(o.x,1,o.z)||hypot(o.x-ex,o.z-ez)<1.17)return;
 let {x,z,dir:r}=o,stun=o.stun>sim;rest();
 if(stun){pose.lean=.75;pose.drop=.1;pose.lR[0]=pose.lL[0]=-.35;pose.lR[1]=pose.lL[1]=.6;pose.aR[0]=pose.aL[0]=-.35;pose.aR[3]=pose.aL[3]=-.5;pose.hp=.3+.06*sin(sim*7)}
 else{gait(o.ph*1.05,1,1);if(hypot(x-player.x,z-player.z)<2.6&&o!==stolen){pose.aR[0]=-1.35;pose.aR[3]=-.4}if(o===stolen){pose.aR[0]=-.9;pose.aR[1]=.2;pose.aR[3]=-1.4}}
 person('runner',stun?Folk.STUN:Folk.RED,x,0,z,r,1.02);blob(x,z,.72,60);
 if(o===stolen)City.cloth(hand.R[0],hand.R[1]-.6,hand.R[2],2.1,r+PI,'blue',1.1,1.3);
 if(!stun&&hypot(ex-x,ez-z)<17){let l=pose.lean,u=.27,d=.155,c=cos(r),s=sin(r),f=u*sin(l),y=1.0-pose.drop+u*cos(l);
  Sets.shirt(false,x+(f-d*cos(l))*s,y+d*sin(l),z+(f-d*cos(l))*c,r,-l);Sets.shirt(true,x+(f+d*cos(l))*s,y-d*sin(l),z+(f+d*cos(l))*c,r+PI,l)}
 let [u,v,d]=project(x,2.26,z);if(d>1&&d<10)labels.push([u,v,stun?'תויג':o===stolen?'הדגל שלנו':'יריב',d,'#ff8291'])
}

// ---- chapter 3
function fighterDraw(o){
 let d=duel,isA=o===d.a,dir=isA?1:-1,hurt=cap(1-(sim-o.hurt)*4.7),y=jumpY(o),x=o.x,z=0;
 let u=sim-o.at,i=o.type,m=moves[i],phase=easeSky(u/m.hit)*(1-easeSky((u-m.hit)/(m.duration-m.hit)));
 let guard=o.guard>sim?1:0,isKick=[1,4,5,7].includes(i),kick=isKick?phase:0,arm=isKick?0:phase,wind=sin(PI*cap(u/m.hit));
 let breath=sin(sim*5.5+o.id),stride=cap(abs(o.v)*.4)*sin(o.step),air=cap(y*1.4);
 let aF=isA?pose.aL:pose.aR,aB=isA?pose.aR:pose.aL,lF=isA?pose.lL:pose.lR,lB=isA?pose.lR:pose.lL;
 rest();pose.drop=.065+.012*breath+.04*guard+.13*wind*(i===3)+.07*kick*(i===4);pose.lean=.17+.15*guard+.02*breath;pose.hp=.06;
 mixA(aF,[-.95,.1,-.3,-1.95],1);mixA(aB,[-.72+.04*breath,.12,-.35,-2.12],1);if(guard){mixA(aF,[-1.3,.02,-.5,-2.2],.9);mixA(aB,[-1.25,.02,-.5,-2.25],.9)}
 lF[0]=-.45-stride*.4;lF[1]=.5;lB[0]=.3+stride*.4;lB[1]=.5;lF[2]=lB[2]=.1;
 if(air){lF[0]-=.65*air;lF[1]+=1.0*air;lB[0]-=.35*air;lB[1]+=1.05*air;pose.foot=1-.6*air}
 if(arm){let lead=i===0||i===6,A=lead?aF:aB;mixA(A,[0,0,[-1.5,.5,.2,-1.1],[-2.15,0,0,-.95],0,0,0][i]||[i===6?-1.3:-1.6,.02,0,-.04],arm);pose.twist=dir*(lead?-.42:.62)*arm;pose.lean+=(i===3?-.05:.2)*arm;if(i===3)pose.drop-=.05*arm}
 else if(!isKick&&u<m.duration)pose.twist=-dir*.12*wind;
 if(isKick&&u<m.duration){
  let target={1:-1.55,4:-.78,5:-1.45,7:-2.2}[i];lF[0]+=(target-lF[0])*max(kick,.55*wind);lF[1]=.5*(1-kick)+.04+1.25*wind*(1-kick*.9);lF[2]=.1;
  lB[0]+=(.12-lB[0])*kick;if(i!==5)lB[1]*=1-.6*kick;pose.lean-={1:.42,4:.16,5:.35,7:.78}[i]*kick;pose.hipY=-dir*.35*kick;pose.foot=1-.7*kick;aB[0]+=.5*kick;aF[3]+=.6*kick
 }
 pose.lean-=.5*hurt;pose.hp-=.45*hurt;pose.twist+=dir*.3*hurt;
 let yaw=dir*(PI*.5+.36);
 if(d.mode==='result'||d.mode==='finish'||d.mode==='slam'){
  if(d.mode==='slam'){let t=cap((sim-d.until+1.36)/.81),t2=easeSky(t);
   if(!isA){let a=t2*PI*1.5,cX=d.a.x+dir*-.95*cos(t*PI),cY=1.0+1.1*sin(t*PI)-.78*t;pose.tilt=a;x=cX-dir*.95*sin(a);y=cY-.95*cos(a);yaw=dir*PI/2;pose.lean=.2;lF[0]=lB[0]=-.4}
   else{pose.lean=.7*sin(t*PI);pose.twist=-.7*sin(t*PI);mixA(aF,[-1.9-.9*t,.1,0,-.4],sin(t*PI));mixA(aB,[-1.9-.9*t,.1,0,-.4],sin(t*PI));if(t>=1)idle(6,sim,0)}}
  else if(!o.hp){let t=d.mode==='result'?easeSky((sim-d.until+1.73)*2):0;if(d.mode==='finish'){pose.lean=.35+.12*sin(sim*4);pose.hp=.4;pose.roll=.09*sin(sim*3);mixA(aF,[-.15,.15,0,-.2],1);mixA(aB,[-.1,.15,0,-.2],1);pose.drop=.16;lF[1]=lB[1]=.8}else{pose.tilt=-1.48*t;y+=.13*t;x-=dir*.1*t;mixA(aF,[-.3,1.1,0,-.3],t);mixA(aB,[-.3,1.1,0,-.3],t);lF[0]=-.3;lB[0]=-.1;pose.lean*=1-t}}
  else if(d.mode==='result')idle(6,sim,o.id)
 }
 let feel=!o.hp||hurt>.12||d.mode==='slam'&&!isA?'hurt':d.mode==='result'?'win':u<m.duration?'yell':'';
 person(Folk.mien(cast[o.id],feel),LOOK[cast[o.id]],x,y,z,yaw,o.id>5?1.05:1.03,0,hurt*.1,1,.12,.06);
 let g=Sets.glove()[isA?0:1];for(let h of [hand.R,hand.L])g.add(h[0],h[1],h[2],yaw,1.06);
 blob(x,0,.85,78);light(x,-.1,2.2,1.8,34,34,38)
}
function fightDraw(){
 let d=duel,dist=d.b.x-d.a.x,k=min(1,w/h/1.37);
 let v=sim-d.flash,impact=cap(1-v/.29),shake=impact**2*(d.strong?.063:.021),slam=d.mode==='slam';
 let lift=max(jumpY(d.a),jumpY(d.b));
 ex=(d.a.x+d.b.x)*.5+shake*sin(131*v);
 ey=1.25+.22*lift+shake*cos(86*v);ez=-max(3.2+.49*lift,(dist+2.3)*F/w,w/h<.9?0:2.5/k)+.15*impact;
 if(slam){ex=d.a.x;ez-=.7;ey=1.47}
 sy=0;sp=w/h<.9?-.13:-.054;cc=1;cp=sqrt(1-sp*sp);begin();
 for(let r=0;r<4;r++)for(let i=-9;i<=9;i++){
  let n=(i+9)*4+r,X=i*.86+(r%2)*.4+.12*sin(n*5),Z=4.85+r*1.25,Y=-.85+r*.45;if(!visible(X,Y+1,Z,1.4))continue;
  let kind=[0,4,6,4,0,3,6][(n*3)%7];if(r===2&&n%5===0)kind=2;idle(kind,sim*(1+.25*impact),n*1.3);
  person('c'+(n*5)%8,crowdTint[(n*13)%97],X,Y+(kind===0||kind===6?(.08+.14*impact)*max(0,sin(sim*5+n)):0),Z,PI+.25*sin(n),.96,1);
  if(kind===2)City.sign(floor(n/5),(hand.R[0]+hand.L[0])/2,max(hand.R[1],hand.L[1])-.05,(hand.R[2]+hand.L[2])/2,PI,.06*sin(sim*2+n));
  let f=max(0,sin(7*sim+5*n))**60;if(f>.03&&n%3===0)glow(X,Y+1.6,Z-.25,.75,'226,242,255',f*.8)
 }
 for(let q of [-1,1]){light(q*3,.4,4.5,3.4,q>0?74:14,24,q>0?16:92);light(q*5,7,8,4,q>0?70:14,24,q>0?16:84);glow(q*4.95,1.86,2.7,.9,q>0?'255,70,40':'50,120,255',.6)}
 light(0,-.2,5,3,44,42,42);light(0,6.5,10,4,30,29,38);
 for(let i=0;i<12;i++)glow(-8.2+i*1.49,5.92,3.4,1.15,i%2?'80,150,255':'255,214,160',.55+.25*sin(sim*3+i));
 for(let i=0;i<26;i++){let t=(sim*.04+i*.37)%1;E.spark(1,-6+12*((i*.618)%1)+sin(sim*.2+i),.3+t*3,1.5+(i%5)*.8,1.5,.7,.75,.95,.035*sin(t*PI),i,i)}
 fighterDraw(d.a);fighterDraw(d.b);
 if(impact>0){
  let B=d.block,X=d.fxX,Y=d.fxY;glow(X,Y,-.42,d.strong?1.15:.75,B?'71,189,255':'255,170,70',impact*.8);light(X,0,2.6,2,B?10:60*impact,34*impact,B?70*impact:10);
  for(let i=0;i<34;i++){let a=i*2.4,s=(1.1+1.9*abs(sin(i*91)))*(d.strong?1.35:1),p=t=>[X+cos(a)*s*t,Y+sin(a)*s*t-3*t*t,-.4+.3*sin(i*7)*t];E.streak(...p(v),...p(max(0,v-.05)),.011,B?1:6,B?3.4:2.6,B?7:.6,impact)}
  if(d.strong)for(let i=0;i<10;i++){let a=i*.63,r=.25+v*4;E.spark(1,X+r*cos(a)*.6,Y+r*sin(a)*.6,-.3,.22+v,.9,.85,.8,.16*impact,i,i)}
 }
 if(d.mode==='slam'){let t=sim-d.until+1.36-.81;if(t>0&&t<.6)for(let i=0;i<20;i++){let a=i*.314,r=.4+t*3;E.spark(1,d.a.x-.95+r*cos(a),.12,r*sin(a),.25+t*.8,.7,.72,.8,.3*(1-t/.6),i,i)}}
 flush();finish();
 let text=d.mode==='ready'?(d.round===3?'סיבוב מכריע':'ROUND 0'+d.round):d.mode==='finish'?'FINISH  ·  R  /  הפלה':d.mode==='result'?(d.win?'ניצחון בסיבוב':'הפסד בסיבוב'):slam?'\u200eK.O.\u200e':'';
 if(text)label(cx,h*.38,text,'#ffcf2a',min(1.6,w/340));
 else if(v<.61)label(cx,h*.29,d.caption+(d.combo>1&&d.sign===1?'  ×'+d.combo:''),d.block?'#74edff':d.sign===1?'#ffd264':'#ff8465',1.06);
 sync()
}

// ---- chapters 4 and 5: rides, police and the road
function rideDraw(x,y,z,yaw,mode,rider){
 let c=cos(yaw),s=sin(yaw);light(x+7*s,z+7*c,4.5,6,84,78,66);
 if(mode===0){City.carPool(4).add(x,y,z,yaw,1,-.1*(y>.2?1:0));for(let q of [-1,1]){glow(x+q*.66*c-2.16*s,y+.72,z-2.16*c-q*.66*s,race.boost>sim?1.5:1,'255,34,18',.6);glow(x+q*.64*c+2.2*s,y+.66,z+2.2*c-q*.64*s,1.2,'255,236,205',.3)}E.light(x,z,1.5,2.5,-80,0,0)}
 else{
  let lean=cap(-race.vx*.035,-.35,.35);Sets[mode===1?'bike':'scooter']().add(x,y,z,yaw,1.06,0,rider?lean:0);E.light(x,z,.6,1.1,-60,0,0);glow(x+.5*s,y+1.02,z+.5*c,.9,'255,240,214',.4);glow(x-.5*s,y+(mode===1?.87:.32),z-.5*c,.8,'255,32,21',.7);
  if(rider){rest();let t=sim*11;
   if(mode===1){pose.lean=.62;pose.hp=-.35;for(let [l,q] of [[pose.lR,1],[pose.lL,-1]]){l[0]=-.95+.36*sin(t)*q;l[1]=1.15-.42*cos(t)*q;l[2]=.04}pose.aR[0]=pose.aL[0]=-1.42;pose.aR[3]=pose.aL[3]=-.32;pose.aR[1]=pose.aL[1]=.12;pose.roll=lean;person(Folk.mien(cast[player.id],feeling()),LOOK[cast[player.id]],x-.2*s,y+.09,z-.2*c,yaw,1.02,0)}
   else{pose.lean=.1+.05*sin(sim*5);pose.drop=.05;pose.lR[0]=.16;pose.lL[0]=-.2;pose.lR[1]=pose.lL[1]=.2;pose.aR[0]=pose.aL[0]=-.95;pose.aR[3]=pose.aL[3]=-.5;pose.roll=lean;person(Folk.mien(cast[player.id],feeling()),LOOK[cast[player.id]],x-.06*s,y+.23,z-.06*c,yaw,1.02,0)}}
 }
 if(rider&&race.boost>sim)for(let i=0;i<26;i++){let a=(i*.618+sim*3)%1,q=i%2?-1:1;E.streak(x+q*(1+a)*c-(2+a*5)*s,y+.3+a,z-(2+a*5)*c-q*(1+a)*s,x+q*(1+a)*c-(3.2+a*5)*s,y+.3+a,z-(3.2+a*5)*c-q*(1+a)*s,.02,1.2,2.2,4,.7*(1-a));glow(x-2.3*s,y+.4,z-2.3*c,2.2,'70,150,255',.5)}
 if(rider&&y<.15){let dirt=race.dirt;for(let i=0;i<(dirt?30:14);i++){let a=(i*.618+sim*1.6)%1,q=i%2?-.7:.7;E.spark(dirt?1:4,x+q*c-(1.8+a*4.5)*s+.4*sin(i*9),.15+a*(dirt?1.5:.5),z-(1.8+a*4.5)*c-q*s,.25+a*(dirt?1.3:.4),dirt?.72:.7,dirt?.5:.8,dirt?.34:.95,(dirt?.32:.12)*(1-a),i,i)}}
}
function patrolCarDraw(c){
 let {x,z,yaw:a,lift:y,s}=c,b=sin(a),k=cos(a),flash=sin(sim*19)*s>0,B=Sets.beacon();y=y||0;
 Sets.patrolCar().add(x,y,z,a);E.light(x,z,1.5,2.5,-80,0,0);light(x+6*b,z+6*k,4,5,84,90,104);
 for(let q of [-1,1]){
  let X=x+.36*q*k-.35*b,Z=z-.36*q*b-.35*k,on=flash===(q>0);if(on){B[q>0?0:1].add(X,y+1.53,Z,a);glow(X,y+1.6,Z,3.4,q>0?'45,116,255':'255,47,38',.95);light(x+q*2,z,6,6,q>0?8:150,18,q>0?180:8)}
  glow(x+q*.64*k+2.2*b,y+.66,z+2.2*k-q*.64*b,1.5,'225,238,255',.5)
 }
}
const suits=[0,1].map(i=>{let p=[...crowdTint[i*5+2]];for(let j=4;j<12;j++)p[j]=(j%4===3)?1:.015+.01*i;return p});
function copAim(){rest();pose.drop=.06;pose.lR[0]=.28;pose.lL[0]=-.35;pose.lL[1]=.35;pose.aR[0]=-1.25;pose.aR[3]=-.85;pose.aR[2]=-.35;pose.aL[0]=-1.45;pose.aL[3]=-.35;pose.aL[2]=-.45;pose.twist=.25;pose.hp=.1}
function chaseIntro(){
 for(let j=0;j<32;j++){let x=(j%11)-5+.2*sin(j*5),z=8.6+floor(j/11)*1.05+.12*sin(j+sim*2),kind=j%5===0?1:j%4===1?2:[0,4,6][j%3];idle(kind,sim,j);
  person('c'+(j*5)%8,crowdTint[(j*13)%97],x,kind===0||kind===6?.06*max(0,sin(sim*5+j)):0,z,.25*sin(j*3),1);blob(x,z,.6,44);
  if(kind===1)City.cloth(hand.R[0],hand.R[1]-.5,hand.R[2],1.8,j,'israel',1);else if(kind===2)City.sign(j,(hand.R[0]+hand.L[0])/2,max(hand.R[1],hand.L[1])-.05,(hand.R[2]+hand.L[2])/2,0,.07*sin(sim*2+j))}
 for(let q of [-1,1]){City.carPool(5).add(q*2.4,0,15.5,PI);for(let e of [-1,1])glow(q*2.4+e*.64,.66,13.3,1.5,'225,238,255',.5);E.light(q*2.4,15.5,1.5,2.5,-80,0,0);rest();pose.aR[0]=pose.aL[0]=-.4;pose.aR[3]=pose.aL[3]=-1.5;person(q>0?'c2':'c7',suits[q>0?0:1],q*.8,0,12.9,PI,1.02)}
 light(0,13,8,5,110,110,124);
 if(sim>=2.4)for(let j=0;j<14;j++){
  let x=(j%2?1:-1)*(7.8-min(4,max(0,sim-2)*1.35)),z=17-j*1.03-max(0,sim-2)*2.6;if(z<-4)continue;
  rest();gait(sim*9+j,1,.8);person('cop',Folk.COP,x,0,z,PI,1.04);blob(x,z,.7,56);if(j%4===0){let b=sin(sim*15+j)>0;glow(x,2,z,2.2,b?'36,129,255':'255,50,36',.7);light(x,z,5,5,b?8:110,20,b?150:8)}
 }
 actor(player,true);rideDraw(1.7,0,3,0,ride,false)
}
function dogDraw(b){
 let D=Sets.dog(),S=1.27,y=.05*abs(sin(b.phase))+(b.leap?.375*sin(PI*cap((sim-b.leap)/.53)):0),yaw=atan2(b.vx,-8.8),c=cos(yaw),s=sin(yaw),at=(u,v,d)=>[b.x+(u*c+d*s)*S,y+v*S,b.z+(d*c-u*s)*S];
 let pitch=b.leap?.22*cos(PI*cap((sim-b.leap)/.53)):.07*sin(b.phase);D.body.add(b.x,y,b.z,yaw,S,pitch);
 for(let q of [-1,1])for(let f of [-1,1]){
  let t=b.phase+q*.45+(f<0?PI:0),th=b.leap?(f>0?-.9:.95):.75*sin(t),kn=b.leap?.3*-f:f>0?.15+.9*max(0,cos(t)):-.35-.6*max(0,cos(t)),a=[q*.085,.55,f>0?.27:-.33];
  D.up.add(...at(...a),yaw,S,th);D.low.add(...at(a[0],a[1]-.27*cos(th),a[2]+.27*sin(th)*-1*-1),yaw,S,th-kn)
 }
 blob(b.x,b.z,.75,70);if(b.z>player.z)glow(b.x,y+1.1,b.z-.4,.4,'60,140,255',.35)
}
function drawPlaza(){
 for(let j=floor(player.z/10)-1;j<player.z/10+6;j++)for(let q of [-1,1])for(let i=0;i<3;i++){
  let X=q*(10.6+(i%2)*.8),Z=j*10+i*2.6+.5,n=abs(j*7+i*3+(q>0?11:0));if(Z>385||!visible(X,1,Z,1.6)||hypot(X-ex,Z-ez)<2)continue;
  let kind=n%4===0?1:n%5===1?2:[0,4,6,3][n%4];idle(kind,sim,n);person('c'+(n*5)%8,crowdTint[(n*13)%97],X,.14,Z,-q*1.5,1);
  if(kind===1)City.cloth(hand.R[0],hand.R[1]-.5,hand.R[2],1.8,n,'israel',1);else if(kind===2)City.sign(floor(n/5),(hand.R[0]+hand.L[0])/2,max(hand.R[1],hand.L[1])-.05,(hand.R[2]+hand.L[2])/2,-q*1.5,0)
 }
 for(let b of race.dogs)dogDraw(b);
 let b=race.shot;if(!b)return;
 let t=sim-b.at,rot=atan2(b.X-b.x,b.Z-b.z);copAim();if(t>.72&&t<.9)pose.lean-=.12;
 person('cop',Folk.COP,b.x,0,b.z,rot,1.05);blob(b.x,b.z,.75,60);let [hx,hy,hz]=hand.L;rod(hx-.55*sin(rot),hy-.02,hz-.55*cos(rot),hx+.35*sin(rot),hy+.03,hz+.35*cos(rot),.035,coal);
 let pt=u=>[b.x+(b.X-b.x)*u,1.35-.75*u,b.z+(b.Z-b.z)*u];
 if(t<1.24){
  if(t>.7&&t<.82)glow(hx+.4*sin(rot),hy+.05,hz+.4*cos(rot),1.8,'255,190,90',1);
  trackRing(b.X,b.Z,1.26,-0xff3434);light(b.X,b.Z,2.4,2.4,130,4,4);
  if(t<.72)for(let i=0;i<16;i++)E.streak(...pt(i/16),...pt((i+.5)/16),.014,5,.4,.3,.8);
  else{let u=cap((t-.72)/.47);E.streak(...pt(max(0,u-.16)),...pt(u),.03,6,2,.4,.9);orb(...pt(u),.09,.09,.09,coal);glow(...pt(u),.7,'255,73,19',.9)}
 }
}
function drawAir(){
 let r=race,H=Sets.chopper();
 for(let o of r.air||[]){
  let {x,y,z,a,t,length,climb,X,Z}=chopperPos(o);if(t<0||t>9.14)continue;
  let c=cos(a),s=sin(a),tilt=.1*sin(t*1.5);H.body.add(x,y,z,a+PI,1,-tilt);H.blades.add(x,y+1.45,z,sim*31);H.disc.add(x,y+1.46,z);H.tail.add(x+5.25*s,y+.72,z+5.25*c,a+PI,1,sim*47);
  let on=sin(sim*15)>.1;glow(x+1.08*c,y-.1,z-1.08*s,1.9,on?'31,106,255':'255,49,33',.95);glow(x-1.08*c,y-.1,z+1.08*s,1.9,on?'255,49,33':'31,106,255',.95);
  let gx=player.x,gz=player.z+4;light(gx,gz,4.5,4.5,120,130,150);glow(x,y-.95,z-1.2,2.4,'226,240,255',.8);for(let i=0;i<5;i++){let u=i/5,v=(i+1)/5;E.streak(x+(gx-x)*u,(y-1)*(1-u),z-1.2+(gz-z+1.2)*u,x+(gx-x)*v,(y-1)*(1-v),z-1.2+(gz-z+1.2)*v,.25+1.5*u,.05,.06,.08,.8)}
  let ladder=(h,q)=>[X+.13*sin(3.4*t)*h+q*.2,y-.6-h,Z-.25*h];
  for(let q of [-1,1])rod(...ladder(0,q),...ladder(length,q),.022,iron,5);
  for(let i=.29;i<length;i+=.352)rod(...ladder(i,-1),...ladder(i,1),.02,white,5);
  if(climb>0){
   let [u,v,W]=ladder(climb*3.57,0),swing=sin(PI*cap((sim-(o.thrown??-2)+.21)/.49));rest();
   pose.aL[0]=-2.5;pose.aL[3]=-.5;pose.aR[0]=-1.1-1.4*swing;pose.aR[3]=-.5-.7*swing;pose.lean=.12;for(let [l,q] of [[pose.lR,1],[pose.lL,-1]]){l[0]=-.55+.25*q*sin(climb*21);l[1]=.95-.25*q*sin(climb*21)}
   person('cop',Folk.COP,u,v+.35,W-.22,PI*0,1.05)
  }
 }
 for(let g of r.drops){
  let t=sim-g.t,f=cap(t/1.38);
  if(f<1){
   let path=u=>[g.x+(g.X-g.x)*u,g.y*(1-u)+2.68*4*u*(1-u)+.14,g.z+(g.Z-g.z)*u],p=path(f);orb(...p,.12,.17,.12,coal);
   for(let i=0;i<6;i++)E.streak(...path(max(0,f-.02*i)),...path(max(0,f-.02*(i+1))),.05*(1-i/7),5,1.8,.4,.8-.12*i);glow(...p,1.2,'255,119,17',.9);
   trackRing(g.X,g.Z,4.34,-0xff5a22);light(g.X,g.Z,4.4,4.4,80,18,4)
  }else{
   let age=t-1.38;if(age<.5){glow(g.X,.5,g.Z,3.6,'255,160,60',.8-age*1.6);light(g.X,g.Z,7,7,max(0,70*(1-age*2)),max(0,34*(1-age*2)),8);for(let i=0;i<40;i++){let a=i*2.4,s=4+7*abs(sin(i*47)),p=v=>[g.X+sin(a)*s*v,max(.05,.2+5*abs(sin(i*61))*v-7*v*v),g.Z+cos(a)*s*v];E.streak(...p(age),...p(max(0,age-.05)),.02,7,2.6,.6,1-age*2)}}
   smokeCloud(g.X,g.Z,age+.25,cap(1.35-age*.72),[.46,.49,.56],1.5)
  }
 }
}
function smokeView(){
 let v=sim-race.smoked;if(v>=2.87)return;G.save();
 let strength=.38*easeSky(v/.24)*(1-easeSky((v-.62)/2.25));
 for(let i=0;i<10;i++){let x=w*(.5+.49*sin(i*5.45+v*.48)*race.smokeSide),y=h*(.72+.32*cos(i*2.64)-v*.19),s=max(w,h)*(.48+.14*sin(i*35));G.globalAlpha=strength;G.drawImage(chaseMist,x-s,y-s,s*2,s*2)}
 G.restore()
}
// The mirror is a second, smaller view of the same world, looking back from the ride.
function mirrorBox(){
 let size=min(w*.32,h*.59,384*w/innerWidth),portrait=w/h<.9;if(portrait)size=w*.56;let H=size*92/360,Y=portrait?h*.23:h-H-h*.044;
 let X=portrait||w/h<1.47||innerWidth<970||matchMedia('(pointer:coarse)').matches?cx:size*.5+w*.036;return [X-size/2,Y,size,H]
}
function rearView(){
 let [x,y,W,H]=mirrorBox(),p=player,a=atan2(p.x-centerLine(p.z-14),14);
 E.mirror(x/w,y/h,W/w,H/h,p.x,2.3+(p.jump||0),p.z-2.6,-sin(a),-cos(a),-.1);
 G.save();G.strokeStyle='#0c1220';G.lineWidth=H*.09;G.beginPath();G.roundRect(x,y,W,H,H*.12);G.stroke();G.strokeStyle='#adbfce';G.lineWidth=max(1.5,H*.025);G.beginPath();G.roundRect(x-H*.045,y-H*.045,W+H*.09,H*1.09,H*.15);G.stroke();G.restore()
}
function raceDraw(){
 let r=race,p=player,esc=chapter===5,mid=centerLine(p.z);
 let cam=esc?r.cam:0,jolt=cap(1-(sim-r.jolt)*3);
 ex=p.x*.86+mid*.14-6.1*sin(cam)+(esc?0:min(1.54,w/h*.91))+.126*jolt*sin(72*sim);ey=(esc?4.0:3.2)+.11*jolt*cos(sim*51);ez=p.z-(esc?8.42:5.38);sy=sin(cam);cc=cos(cam);sp=esc?-.165:-.185;cp=sqrt(1-sp*sp);
 const originalF=F;if(esc)F*=r.boost>sim?.8:.874;
 begin();labels=[];
 for(let j=floor((p.z-30)/10);j<p.z/10+11;j++){
  let z=j*10,a=centerLine(z),dirt=esc&&z>=280;
  for(let q of [-1,1])if(dirt){if((z-290)%30===0){light(a+q*8.5,z,10,11,104,62,24);glow(a+q*10.1,5.36,z-.2,2.2,'255,190,110',.7)}}
   else{if((z+40)%20===0){light(a+q*8.6,z,8.5,9,92,56,22);glow(a+q*8.55,6.25,z,1.7,'255,172,84',.5)}if(j%2)light(a+q*13,z,5,5,q<0?28:88,q<0?58:50,q<0?100:26)}
 }
 for(let b of r.barriers)if(!b.done&&abs(b.z-p.z)<78)barricade(b.x,b.z);
 for(let b of r.ramps)if(abs(b.z-p.z)<90){Sets.ramp().add(b.x,0,b.z);light(b.x,b.z-2,3.4,3.4,70,46,8);glow(b.x,1.3,b.z,2.6,'255,190,40',.35)}
 if(abs(r.end-p.z)<120){let x=centerLine(r.end);light(x,r.end,11,7,96,80,40)}
 if(!esc){drawJets();drawPlaza();actor(p,true)}
 else if(!r.started)chaseIntro();
 else{rideDraw(p.x,p.jump,p.z,p.dir,ride,true);for(let car of r.units)patrolCarDraw(car);drawAir()}
 flush();finish();if(esc&&r.started)rearView();wetLens();if(esc&&r.started)smokeView();
 if(jolt>0){G.save();let g=G.createRadialGradient(cx,cy,h*.24,cx,cy,hypot(cx,cy));g.addColorStop(0,'#ff2e1600');g.addColorStop(1,'#ff2e1699');G.globalAlpha=jolt;G.fillStyle=g;G.fillRect(0,0,w,h);G.restore()}
 if(!r.started)label(cx,h*.36,sim<2.55?'מפגיני ימין חסמו את שיירת הבכירים':'המשטרה בדרך! עלו על כלי הרכב','#ffdb32',min(1,w/366));
 else if(esc){
  let x=centerLine(p.z+14),ramp=r.ramps.find(b=>!b.done&&b.z>p.z&&b.z<p.z+24);if(ramp)x=ramp.x;
  let u=atan2(x-p.x,8)-cam*.56,k=min(w,h)/530;G.save();G.translate(cx,h*(w/h<.9?.405:.36));G.rotate(u);G.scale(k,k);
  G.fillStyle='#ffdd39';G.strokeStyle='#211831';G.lineWidth=3;G.beginPath();G.moveTo(0,-21);G.lineTo(20,9);G.lineTo(0,2);G.lineTo(-20,9);G.closePath();G.stroke();G.fill();G.restore()
 }
 F=originalF;sync()
}
