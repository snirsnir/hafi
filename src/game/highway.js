let launched=false,rocketAt=-20,roadStart=-1,shots=[],blasts=[],jets=[],wetAt=-10,knock=0,strikes=0,respawn=0;
const padX=3.1,padZ=10,nearPad=()=>hypot(player.x-padX,player.z-padZ)<3.5;
const fencePosts=[[-5,24],[5,41],[-5,60]],fires=[[4,18],[-4,34],[4,52],[-4,69]];
function resetRoad(){
 closeSky();
 launched=false;rocketAt=wetAt=-20;roadStart=-1;shots=[];blasts=[];jets=[];knock=strikes=respawn=0;
 if(chapter===2)blocks=fires.map(([x,z])=>({x,z,fire:true}));
 $('warning').hidden=true
}
function throwAction(i){
 if(stage!==2){notice('הפעולה זמינה באיילון');return}
 let p=player,a=angle;
 let nearest=patrol.filter(o=>hypot(p.x-o.x,p.z-o.z)<9).sort((a,b)=>hypot(a.x-p.x,a.z-p.z)-hypot(b.x-p.x,b.z-p.z))[0];
 let X=p.x+sin(a)*5,Z=p.z+cos(a)*5;if(i===3&&nearest){X=nearest.x;Z=nearest.z}
 shots.push({x:p.x,z:p.z,X:cap(X,-30,30),Z:cap(Z,47,69),i,t:0});p.swing=1;cooldown[i]=duration[i];fxPlay('swish')
}
function roadStep(dt){
 let p=player;

 for(let q of shots){
 q.t+=dt*2.1;if(q.t<1)continue;
 let {X:x,Z:z}=q;
 if(q.i===3){
 let count=0;for(let r of patrol)if(hypot(x-r.x,z-r.z)<7){count++;r.dir=r.x>p.x?1:-1;r.away=sim+3.4}
 blasts.push({x,z,t:sim});fxPlay('snap');if(count)fxPlay('neigh',.47);let bonus=count*95+15;award(7,bonus);notice((count?'הפרשים נסוגו':'חזיז')+'  +'+bonus)
 }else{smokes.push({x,z,t:.81,own:true});award(8,35);fxPlay('smoke');notice('מסך עשן  +35')}
 }
 shots=shots.filter(o=>o.t<1);blasts=blasts.filter(b=>sim-b.t<.71);
 if(stage!==2)return;
 if(!jets.length)jets=[{x:0,z:72,next:sim+3}];
 waterStep(dt,false);
 if(knock>0){knock=max(0,knock-dt);p.lift=1.45*sin(PI*knock/.61);p.z=max(46.85,p.z-16*dt*knock/.61)}
}



function waterStep(dt,running){
 let p=player,alert=false;
 for(let j of jets){
 if(running&&(j.z-p.z>35||j.z-p.z< -9))continue;
 if(running?j.at==null&&j.z-p.z<17:sim>=j.next){
 j.at=sim;j.next=sim+(running?3.4:7.4);j.hit=false;
 j.X=running?cap(p.x+race.vx*.58,-8.7,8.7):p.x;
 j.Z=running?p.z+race.speed*1.28:p.z;fxPlay('siren',.24,1.38)
 }
 let t=sim-(j.at??-20);if(t>1.88)continue;
 if(t<1)alert=true;
 if(t>=1&&t-dt<1)fxPlay('jet',.9);
 if(t>=1&&t<1.83&&!j.hit){
 let a=j.X-j.x,b=j.Z-j.z,k=cap(((p.x-j.x)*a+(p.z-j.z)*b)/(a*a+b*b+.01),.52,1);
 if((running?hypot(p.x-j.X,p.z-j.Z):hypot(p.x-j.x-k*a,p.z-j.z-k*b))<(running?1.83:2.08)&&sim-wetAt>.69){
 j.hit=true;if(!running&&smokes.some(o=>o.own&&hypot(o.x-p.x,o.z-p.z)<4)){notice('מסך העשן הסתיר אותך');continue}
 wetAt=sim;fxPlay('splash');if(!eventsHeard.wetline){eventsHeard.wetline=1;speakClip('wetline')}if(running){race.wet=min(100,race.wet+21);notice('פגיעה! רטיבות +21%',.8)}
 else{knock=.61;notice('המכת״זית הדפה אותך!')}
 }
 }
 }
 $('warning').hidden=!alert;$('warning').textContent='מכת״זית מכוונת · צאו מהעיגול'
}


function wetLens(){
 let t=sim-wetAt;if(t>=1.33)return;G.save();G.globalAlpha=cap(1-t*.75);G.fillStyle='#6dceff66';G.fillRect(0,0,w,h);
 for(let i=0;i<45;i++){let x=w*(.5+sin(i*73)*.49),y=h*((i*.233+t*t*.3)%1);halo(G,x,y,6+i%13,'155,222,255',.9)}
 G.restore()
}
function hazardStep(){
 let p=player;if(sim<respawn)return;
 let burned=fires.some(([x,z])=>hypot(p.x-x,p.z-z)<1.32);
 let surrounded=runners.filter(o=>o.stun<sim&&hypot(o.x-p.x,o.z-p.z)<1.94).length>=3;
 if(!burned&&(!surrounded||sim<dash||sim<grace))return;
 strikes++;respawn=sim+3.1;grace=respawn;carrying=false;fxPlay('buzz');p.x=0;p.z=4;guideTo(0,AWAY);
 notice((burned?'נכנסתם לאש':'הקהל סגר עליכם')+' · נשארו '+(3-strikes)+' ניסיונות');
 if(strikes>=3)endGame(false)
}
