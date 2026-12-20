let race;
function lateral(){return cap((keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+stick[0],-1,1)}
const centerLine=z=>chapter===4?0:routeX(z);
function resetRace(){
 const escape=chapter===5;
 race={started:!escape,speed:escape?0:8.4,vx:0,wet:0,end:escape?672:393,gap:21,dirt:false,boost:0,leap:-8,jolt:-8,barriers:[],ramps:[],dodge:0,side:0,slow:0,dogs:[],nextDog:16,wave:0,shots:0,nextShot:44,hp:100,safe:0,units:[],drops:[],airAt:32,smoked:-8,sortie:0,cam:0};
 player.id=fighter;player.x=player.z=0;timeLeft=escape?78:60;
 if(!escape){
 for(let i=0;i<21;i++)jets.push({z:30+i*18.6,x:(i%2?1:-1)*10.4,rot:i%2?.56:-.56,next:1.12+i*2.21});
 jets.push({z:400,x:0,next:39.71});
 for(let j=0;j<7;j++)race.barriers.push({x:j%2?4.1:-4.1,z:39+45*j})
 }else{
 for(let j=0;j<15;j++){let z=47+j*40;race.barriers.push({x:centerLine(z)+(j%2?3.35:-3.35),z})}
 for(let j=0;j<8;j++){let z=305+40*j;race.ramps.push({x:centerLine(z)+(j%2?3.58:-3.58),z})}
 }
}
function raceAction(i){
 let r=race;
 if(chapter===4){
 if(i===2){cooldown[i]=1.1;r.leap=sim;fxPlay('swish',.58)}
 if(i===0){cooldown[0]=2.5;r.dodge=sim+.34;r.side=Math.sign(lateral())|| (player.x>0?-1:1);fxPlay('swish')}
 }else if(!r.started){
 if(i!==2)return;
 if(sim<2.55){notice('חכו להגעת המשטרה',1);return}
 r.started=true;r.gap=cap(26-(sim-2.55)*2.35,5,26);player.z=3;deployPatrol();fxPlay('motor',.65);setAction(2,'ניתור')
 }else if(i===0){cooldown[0]=4;r.boost=sim+1.29;fxPlay('swish',1,.71)}
 else if(i===2){cooldown[2]=1;r.leap=sim;fxPlay('swish',.55)}
}
function raceStep(dt){
 let r=race,p=player,esc=chapter===5;
 timeLeft=max(0,(esc?78:60)-sim);if(!timeLeft)return endGame(false);
 if(!r.started){
 if(sim>=2.55&&sim-dt<2.55)fxPlay('siren',.56);
 r.gap=cap(26-max(0,sim-2.55)*2.35,0,26);if(!r.gap)endGame(false);return
 }
 let input=lateral(),offset=p.x-centerLine(p.z),off=abs(offset)>6.5;
 r.dirt=esc&&p.z>=280;
 let target=esc?([13.1,11.9,12.45][ride]+(r.boost>sim?6:0))*(off?(r.dirt&&ride===1?.85:.54):1):8.4;
 if(r.slow>sim)target*=.41;
 r.speed+=(target-r.speed)*min(1,dt*6);
 let follow=esc?(centerLine(p.z+1)-centerLine(p.z))*r.speed*(ride===0?.42:.33):0;
 r.vx+=((sim<r.dodge?r.side*15:input*(esc?[10.4,11.4,12.8][ride]:8.6)+follow)-r.vx)*min(1,dt*(esc&&ride===0?5:11));
 p.z+=r.speed*dt;
 if(esc)r.cam+=(atan2(centerLine(p.z+13)-centerLine(p.z),13)*.51-r.cam)*min(1,dt*4.2);
 let c=centerLine(p.z);p.x=cap(p.x+r.vx*dt,c-8.38,c+8.38);p.run=1;p.ph+=dt*15;p.dir=atan2(r.vx*.73,r.speed);
 p.jump=(r.high>sim?2.93:1.49)*sin(PI*cap((sim-r.leap)/(r.high>sim?1.08:.75)));
 for(let b of r.barriers)if(!b.done&&abs(p.z-b.z)<.85&&abs(p.x-b.x)<(esc&&ride===0?4.47:4.03)&&p.jump<1.07){
 b.done=true;r.jolt=sim;r.slow=sim+(esc?.66:.79);fxPlay('hit');notice(esc?'מחסום! המשטרה מתקרבת':'מחסום · האטה',.87)
 }
 if(esc){
 for(let b of r.ramps)if(!b.done&&abs(p.z-b.z)<1.5&&abs(p.x-b.x)<2.6){
 b.done=true;r.leap=sim;r.high=sim+1.08;cooldown[2]=1.2;r.boost=sim+1.54;score+=550;fxPlay('ding');if(!eventsHeard.ramp){eventsHeard.ramp=1;speakClip('ramp')}notice('רמפה מושלמת!  +550',1.2)
 }
 airStep(dt);chaseUnits(dt);if(state!=='game')return
 }else{plazaStep(dt);if(r.wet>=100||r.hp<=0)return endGame(false)}
 score+=floor(p.z*10)-floor((p.z-r.speed*dt)*10);
 if(p.z>=r.end){score+=esc?round(100*r.gap):round((100-r.wet)*30);endGame(true)}
}
