'use strict';
const skin=0xd09972,black=0x10121c,hat=0x262639;
function inPlatform(x,z,p=0){return abs(x+6.3)<6.35+p&&abs(z-5.6)<2.3+p}
const deckTop=5.58;

function crowdStep(p,dx,dz,dt){
 let jam=0;
 for(let o of audience){
 o.push*=Math.exp(-dt*1.27);
 o.xx=o.x+sin(sim*(.46+.16*cos(o.phase))+o.phase)*(abs(o.x)<5?1.45:.55)+o.push;
 o.zz=o.z+.34*cos(sim*.6+o.phase*1.7);
 if(p.z>30||abs(o.zz-p.z)>1.5||inPlatform(o.xx,o.zz,.31))continue;
 let a=p.x+dx-o.xx,b=p.z+dz-o.zz,r=hypot(a,b);
 if(r<1.09&&ring<.14){
 jam++;
 if(r<.77){let penetration=.77-r,away=a<0?-1:1;
 dx+=a*penetration*dt*11;dz+=b*penetration*dt*9;o.push-=away*dt*1.48}
 }
 }
 let s=1/(1+jam*.65);
 return [dx*s,dz*s]
}
// Mounted patrols. Legs alternate in diagonal pairs, with knee flexion during swing.
const coat=0x633c30,leather=0x261b1a,uniform=0x1a243b,visor=0x778ea4;

let patrol=[],smokes=[],hurtUntil=0,roadTime=-1,nextSmoke=0,hitCount=0;
function resetPatrol(){
 smokes=[];hurtUntil=hitCount=0;roadTime=-1;nextSmoke=4;
 patrol=[[-11,53.5,1],[13,58.5,-1],[-21,63.5,1]].map(([x,z,dir],i)=>({x,z,dir,step:i,t:0,goal:z,base:z}))
}
function patrolStep(dt){
 let p=player;if(stage!==2)return;
 if(roadTime<0)roadTime=sim;
 let t=sim-roadTime;
 if(t>=6&&t-dt<6)speakClip('pony',true);
 if(t>=nextSmoke){
 let X=cap(p.x+3.4*sin(t),-26,26),Z=cap(p.z+3.5,49,67);
 smokes.push({x:X,z:Z,t:0});nextSmoke=t+10+rand()*4;
 notice('רימון עשן! הראות יורדת',1.35);fxPlay('smoke',.54)
 }
 for(let g of smokes)g.t+=dt;smokes=smokes.filter(g=>g.t<9);
 for(let [j,r] of patrol.entries()){
 let dist=hypot(r.x-p.x,r.z-p.z),closing=(p.x-r.x)*r.dir>0;
 let away=r.away>sim,speed=away?8:dist<11&&closing?6.44:4.72;
 if(!away&&abs(r.x)>31&&r.x*r.dir>0)r.dir*=-1;
 r.x=cap(r.x+r.dir*dt*speed,-32,32);r.step+=dt*speed*1.67;
 let goal=!away&&closing&&dist<16&&p.z>46?cap(p.z,r.base-5.9,r.base+5.9):r.base;
 r.z+=cap(goal-r.z,-2.17*dt,2.17*dt);
 if(away)continue;
 if(dist<1.53&&sim>hurtUntil&&p.z>46.6){
 hitCount++;hurtUntil=sim+2.24;
 p.x=cap(p.x+r.dir*2.35,-30,30);p.z=cap(p.z+(p.z<r.z?-1.61:1.61),46.7,70);
 let loss=min(score,90);score-=loss;points[6]-=loss;
 notice('פרש הדף את חפי  ‎−'+loss,1.23);fxPlay('hit')
 }
 for(let a of group)if(hypot(r.x-a.x,r.z-a.z)<1.4){a.x=cap(a.x+dt*r.dir*8,-30,30);a.z=cap(a.z+(a.z>r.z?1:-1)*dt*8,46.7,70)}
 }
}




