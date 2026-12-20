function routeX(z){
 let sand=easeSky((z-237)/95);
 return easeSky((z-4)/28)*(10.6*sin(z*.041)+4.3*sin(z*.079+.37)+sand*(4.9*sin(z*.093)-2.4*sin(z*.047)))
}
function deployPatrol(){
 let r=race,p=player;
 r.units=[-1,1].map((s,i)=>{
  let z=p.z-r.gap-i*3.6;
  return {s,z,x:centerLine(z)+s*2.17,vx:0,speed:5+i,yaw:0,slow:0,think:0,aim:0,jump:0,last:0}
 })
}
function chaseUnits(dt){
 let r=race,p=player,cruise=[13.1,11.9,12.45][ride];
 for(let car of r.units){
  let gap=p.z-car.z,other=r.units[car.s<0?1:0];
  if(sim>=car.think){
   // Each driver samples an offset intermittently, then steers toward a lookahead point.
   car.think=sim+(car.s>0?.36:.23)+rand()*.17;
   let drift=cap((p.x-centerLine(p.z))*.51,-2.9,2.9);
   car.aim=cap(car.s*(gap<9?1.32:2.42)+drift+.89*sin(sim*1.27+car.s),-5,5)
  }
  let look=car.z+5.2,goal=centerLine(look)+car.aim;
  let obs=r.barriers.find(b=>b.z>car.z-.44&&b.z<car.z+12);
  if(obs){
   let side=obs.x-centerLine(obs.z)>0?-1:1;
   goal=centerLine(look)+side*(3.8+1.28*car.s);
   if(abs(obs.z-car.z)<.65&&abs(obs.x-car.x)<4.45&&car.last!==obs.z){car.last=obs.z;car.slow=sim+.59}
  }
  if(abs(other.z-car.z)<4.7&&abs(other.x-car.x)<2.45)goal+=car.s*2.67;
  let target=cruise+(car.s<0?.71:.57)+.36*sin(sim*1.1+car.s)+cap((gap-24)*.18,0,5);
  if(car.slow>sim)target*=.64;
  if(other.z>car.z&&other.z-car.z<4.3&&abs(other.x-car.x)<2.2)target*=.81;
  car.speed+=(target-car.speed)*min(1,dt*2.4);
  let desired=cap((goal-car.x)*2.17,-11.8,11.8);
  car.vx+=cap(desired-car.vx,-dt*29,dt*29);
  car.z+=dt*car.speed;let c=centerLine(car.z);
  car.x=cap(car.x+car.vx*dt,c-7.8,c+7.8);
  car.yaw+=(atan2(car.vx,car.speed)-car.yaw)*min(1,dt*7);
  let ramp=r.ramps.find(b=>abs(b.z-car.z)<.38&&abs(b.x-car.x)<2.68);
  if(ramp&&!car.jump)car.jump=sim;
  car.lift=car.jump?1.67*sin(PI*cap((sim-car.jump)/.89)):0;
  if(sim-car.jump>.89)car.jump=0
 }
 r.gap=max(0,min(...r.units.map(c=>p.z-c.z-2.14)));
 if(r.gap<=0)endGame(false)
}
// Render a second view into the same software rasterizer after the main scene is copied out.
function sprintHit(damage,text){
 let r=race;
 if(sim<r.safe||sim<r.dodge)return;
 r.hp=max(0,r.hp-damage);r.safe=sim+.83;r.jolt=sim;r.slow=sim+.74;
 notice(text+'  −'+damage,.82);fxPlay('hit',.86,.82)
}
function plazaStep(dt){
 let r=race,p=player;
 waterStep(dt,true);
 if(p.z>r.nextDog){
  let n=r.wave++,side=n%2?-1:1;
  for(let i=0;i<(n>=3?2:1);i++){
   let s=i?-side:side;
   r.dogs.push({x:s*7,z:p.z+27+i*6,s,vx:0,leap:0,phase:n,offset:i?2.35*s:0})
  }
  r.nextDog+=n<3?45:38;fxPlay('buzz',.26,1.73)
 }
 let danger=false;
 for(let b of r.dogs){
  let dz=b.z-p.z;
  if(!b.leap&&dz<5.45){b.leap=sim;b.vx=cap((p.x-b.x)*2.45,-4,4)}
  if(!b.leap){
   let goal=cap(p.x+r.vx*.19+b.offset+b.s*cap((dz-5.7)/8)*3.2,-8,8);
   b.vx+=(cap((goal-b.x)*3.75,-8.8,8.8)-b.vx)*min(1,dt*7)
  }
  b.z-=dt*(b.leap?10:8.34);b.x+=dt*b.vx;b.phase+=dt*14;
  if(dz>0&&dz<15.5&&abs(b.x-p.x)<4.4)danger=true;
  if(!b.done&&abs(b.z-p.z)<.82&&abs(p.x-b.x)<1.08){
   b.done=true;if(p.jump<1.14)sprintHit(23,'כלב משטרה')
  }
 }
 r.dogs=r.dogs.filter(b=>b.z>p.z-4);
 if(p.z>r.nextShot&&!r.shot){
  let s=r.shots++%2?-1:1;
  r.shot={x:8.64*s,z:p.z+16,X:cap(p.x+r.vx*.34,-8.2,8.2),Z:p.z+r.speed*1.19,at:sim};
  r.nextShot+=r.shots<4?37:28;fxPlay('ding',.38,1.64)
 }
 let b=r.shot;
 if(b){
  let t=sim-b.at;
  if(t>.72&&!b.fired){b.fired=true;fxPlay('snap',.64,1.39)}
  if(t>.72&&t<1.33&&!b.done){
   let u=cap((t-.72)/.47);
   if(hypot(p.x-(b.x+(b.X-b.x)*u),p.z-(b.z+(b.Z-b.z)*u))<1.19){
    b.done=true;if(p.jump<.89)sprintHit(16,'כדור גומי')
   }
  }
  if(t>1.7)r.shot=null
 }
 if(danger||b&&sim-b.at<1.19){
  $('warning').hidden=false;$('warning').textContent=danger?'כלבים מלפנים · קפצו או התחמקו':'כדור גומי · צאו מהסימון האדום'
 }
}
function trackRing(x,z,rad,col){
 for(let i=0;i<24;i++){
  let a=i*T/24,b=a+.194;
  rod(x+sin(a)*rad,.084,z+cos(a)*rad,x+sin(b)*rad,.084,z+cos(b)*rad,.049,col,4)
 }
}
function chopperPos(o){
 let t=sim-o.born,k=easeSky(t/2.56),leave=easeSky((t-7.04)/2.15),z=o.z+32-18*k+18*leave;
 let x=centerLine(z)*.39+o.x*.61+o.side*(4.44+9.8*(1-k)+13*leave+sin(t*1.48)*1.2);
 let y=7.23+.42*sin(t*2.6)+1.23*(1-k)+5*leave;
 let length=4.37*easeSky((t-.52)/1.67),climb=easeSky((t-1.31)/1.58)*(1-easeSky((t-6.54)/1.99));
 let a=o.side*-.58;
 return {x,y,z,a,t,length,climb,X:x-o.side*1.21*cos(a),Z:z+o.side*1.21*sin(a)}
}
function airStep(dt){
 let r=race,p=player;
 if(p.z>r.airAt&&p.z<r.end-54){
  let side=r.sortie++%2?-1:1;
  r.air=[{side,born:sim,n:0}];
  if(r.sortie>=3)r.air.push({side:-side,born:sim+1.85,n:0});
  r.airAt+=153;fxPlay('swish',.68,.47)
 }
 let targeted=false;
 for(let o of r.air||[]){
  if(o.z==null){o.z=p.z;o.x=p.x;o.speed=r.speed}
  o.speed+=(r.speed+(p.z-o.z)*1.72-o.speed)*min(1,dt*2.1);o.z+=o.speed*dt;
  o.x+=(p.x-o.x)*min(1,dt*1.38);
  let {y,t,X,Z}=chopperPos(o);
  if(t<0||t>9.14)continue;
  if(t>=3.06+o.n*2.68&&o.n<2){
   let u=1.38,aim=p.z+max(10.6,r.speed*u);
   let off=cap((p.x-centerLine(p.z))*.57+(r.vx-(centerLine(p.z+1)-centerLine(p.z))*r.speed)*.29,-5.66,5.66);
   r.drops.push({x:X,y:y-2.46,z:Z,X:centerLine(aim)+off,Z:aim,t:sim,side:o.side});
   o.thrown=sim;o.n++;fxPlay('swish',.76,.78)
  }
 }
 for(let g of r.drops){
  let t=sim-g.t;
  if(t<1.38){targeted=true;continue}
  if(!g.exploded){g.exploded=true;fxPlay('snap',.86,.62);fxPlay('smoke',.71,.94)}
  if(!g.hit&&t<3.1&&hypot(g.X-p.x,g.Z-p.z)<4.34){
   g.hit=true;r.smoked=sim;r.smokeSide=g.side;
   if(p.jump<1&&hypot(g.X-p.x,g.Z-p.z)<2.48){r.jolt=sim;r.slow=sim+.33}
   notice('ענן עשן · עקבו אחרי החץ',1.23)
  }
 }
 r.drops=r.drops.filter(g=>sim-g.t<3.18);
 $('warning').hidden=!targeted;$('warning').textContent='רימון מהמסוק · צאו מהעיגול'
}
const chaseMist=(()=>{
 const c=make(192,192),g=c.getContext('2d');
 for(let i=0;i<56;i++){
  let a=2.4*i,r=sqrt(i/56)*52;
  halo(g,96+r*cos(a),96+r*sin(a),31+12*sin(i*37),['129,143,167','69,78,102','193,189,187'][i%3],.43)
 }
 return c
})();
