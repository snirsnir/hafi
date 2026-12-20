let duel;
function resetFight(){
 duel={wins:0,losses:0,round:0};newRound()
}
// Wind-up, recovery, reach, damage and push are shared by both fighters.
const moves=[
 ['ישיר',.135,.34,1.13,11,.12],['בעיטת גוף',.265,.61,1.47,19,.26],
 ['וו שמאלי',.19,.44,1.17,15,.16],['אפרקאט',.32,.8,1.19,29,.38],
 ['בעיטה נמוכה',.21,.56,1.42,14,.18],['בעיטה מעופפת',.17,.56,1.59,24,.37],
 ['מכת אוויר',.145,.39,1.34,16,.22],['בעיטה גבוהה',.31,.68,1.49,24,.34]
].map(([name,hit,duration,reach,damage,push])=>({name,hit,duration,reach,damage,push}));
function newRound(){
 function build(id,x,maxHP){return {id,x,maxHP,hp:maxHP,jump:-8,hurt:-8,guard:-8,at:-8,type:0,done:true,lock:0,v:0,step:0,blocked:-8,stun:0,kickback:0}}
 Object.assign(duel,{a:build(fighter,-1.24,220),b:build(6+rival,1.24,240),mode:'ready',until:sim+1.3,think:sim+1.62,round:duel.round+1,impact:-3,combo:0,flash:-8,repeat:0,last:-1,follow:-1,back:0,queue:null});
 timeLeft=90;cooldown.fill(0);setAction(3,'אפרקאט');speakClip(['','arena','two','three'][duel.round]);fxPlay('ding',1,.8+duel.round*.12)
}
function jumpY(o){let t=cap((sim-o.jump)/.78);return 3.76*t*(1-t)}
function punch(o,i){
 let m=moves[i];o.at=sim;o.type=i;o.done=false;o.lock=sim+m.duration;o.guard=-1;
 fxPlay('swish',.48,i===3?.63:i===0?1.33:.93)
}
function fightAction(i){
 let d=duel,p=d.a;
 if(d.mode==='finish'&&i===3){d.mode='slam';d.until=sim+1.36;score+=550;fxPlay('swish');return}
 if(d.mode!=='live'||sim<p.stun)return;
 if(p.lock>sim){if(p.lock-sim<.17)d.queue={i,to:sim+.2};return}
 d.queue=null;
 if(i===2){if(sim-p.jump<.83)return;p.jump=sim;p.guard=-1;cooldown[i]=.84;fxPlay('swish',.42);return}
 if(i===4){if(jumpY(p)>.1)return;p.guard=sim+.61;p.parry=sim+.19;cooldown[i]=1.16;fxPlay('ding',.32,.72);return}
 const air=sim-p.jump<.61,low=keys.KeyS||keys.ArrowDown||stick[1]<-.48,chain=sim-p.at<.94;
 let kind=i===3?3:i===0?(air?6:chain&&p.type===0?2:0):air?5:low?4:chain&&(p.type===2||p.type===1)?7:1;
 d.repeat=d.last===i?d.repeat+1:0;d.last=i;
 cooldown[i]=i===3?1.9:moves[kind].duration-.12;
 punch(p,kind)
}
function resolve(o,t){
 let m=moves[o.type];
 if(o.done||sim-o.at<m.hit)return;o.done=true;
 let d=duel,me=o===d.a;
 if(abs(o.x-t.x)>m.reach||jumpY(t)-jumpY(o)>(o.type===4?.14:o.type===3?.98:.57))return;
 let guard=t.guard>sim,parry=guard&&sim<t.parry,broken=guard&&!parry&&o.type===3;
 let damage=parry?0:broken?16:guard?(o.type===4?7:2):m.damage;
 if(!me&&!guard)damage+=2+d.round;
 let sign=me?1:-1;
 d.flash=sim;d.fxX=t.x-sign*.18;d.fxY=jumpY(t)+(o.type===4?.44:o.type===1?1.04:1.43);
 d.strong=damage>=21;d.block=guard&&!broken;d.sign=sign;
 if(parry){
  o.stun=sim+.5;o.hurt=sim;o.kickback=-sign*2.2;t.guard=sim;
  fxPlay('rock',.82,1.35);d.follow=-1;d.think=sim+(me?.08:.65)
 }else if(guard&&!broken)fxPlay('rock',.56,.91);
 else{
  t.hurt=sim;t.guard=-1;t.stun=sim+(d.strong?.24:.135);
  if(d.strong||broken){t.done=true;t.lock=t.stun}
  fxPlay('hit',d.strong?1.18:.87,d.strong?.69:o.type===0?1.16:.91);
 }
 d.caption=parry?'הדיפה מושלמת':broken?'שבירת הגנה':guard?'חסימה':m.name;
 t.kickback=sign*m.push*(guard?4:8);t.hp=max(0,t.hp-damage);
 if(me){
  d.combo=guard?0:sim-d.impact<1.06?d.combo+1:1;score+=damage*10;d.impact=sim
 }else if(!guard)d.combo=0;
 if(!t.hp)decide(me)
}
function decide(win){
 let d=duel;if(win)d.wins++;else d.losses++;d.win=win;
 if(win&&d.wins===2){speakClip('finish');cooldown[3]=0;setAction(3,'הפלה')}
 d.mode=win&&d.wins===2?'finish':'result';d.until=sim+(d.mode==='finish'?2.8:1.73);fxPlay(win?'ding':'buzz')
}
function spar(dt,d,p,e){
 let dist=e.x-p.x,ready=sim>e.lock&&sim>=e.stun&&sim>e.guard;
 if(ready&&sim>=d.think){
  if(d.follow>=0&&dist<1.65){punch(e,d.follow);d.follow=-1;d.think=e.lock+.19+rand()*.29;d.back=e.lock+.22}
  else if(dist>1.53){d.follow=-1;d.think=sim+.12;if(dist>2.21&&rand()<.085&&sim-e.jump>2.1)e.jump=sim}
  else{
   let coin=rand(),read=cap(.16+.11*d.repeat+.07*d.losses+.045*d.round,.18,.66);
   if(coin<read&&p.guard<sim&&sim-e.blocked>1.23){
    e.blocked=sim;e.guard=sim+.4+rand()*.22;e.parry=sim+(d.repeat>1?.205:.09);
    d.think=e.guard+.025
   }else{
    let kind=jumpY(e)>.28?5:p.guard>sim?3:dist>1.23?[1,4,7][floor(rand()*3)]:[0,2,0,3,4,1,7][floor(rand()*7)];
    punch(e,kind);d.follow=kind===0?2:kind===2?7:rand()<.36?0:-1;
    d.think=e.lock+(d.follow>=0?.045:.19+rand()*.23);
    if(d.follow<0&&rand()<.42)d.back=e.lock+.23
   }
  }
 }
 const goal=1.0+.1*sin(2.8*sim+rival),step=sim<d.back&&e.x<3.85?1.91:dist>goal?-(2.52+.15*rival+.14*d.round):dist<.81?1:0;
 for(let o of [p,e]){
  let aim=o===p?lateral()*3.85:step;
  if(sim<o.stun)aim=0;else if(sim<o.lock)aim*=.32;else if(o.guard>sim)aim*=.42;
  o.v+=(aim-o.v)*min(1,dt*18);
  let advance=!o.done&&(o===p?dist>1:dist>1.03)?(o===p?1:-1)*1.04:0;
  o.x=cap(o.x+(o.v+o.kickback+advance)*dt,-4.08,4.08);o.kickback*=Math.exp(-dt*8);
  o.step+=dt*o.v*4.5
 }
 if(e.x-p.x<.715){let mid=cap((p.x+e.x)*.5,-3.72,3.72);e.x=mid+.358;p.x=mid-.358}
}
function fightStep(dt){
 let d=duel,p=d.a,e=d.b;
 if(d.mode!=='live'){
  if(d.mode==='slam'&&d.until-sim<.57&&d.until-sim+dt>=.57)fxPlay('hit',1.2,.62);
  if(sim<d.until)return;
  if(d.mode==='ready'){d.mode='live';fxPlay('snap',.4);return}
  if(d.wins===2||d.losses===2)return endGame(d.wins===2);
  return newRound()
 }
 timeLeft-=dt;if(timeLeft<=0){timeLeft=0;if(p.hp===e.hp){timeLeft=10;notice('שוויון · הארכה')}else decide(p.hp>e.hp);return}
 if(d.queue&&sim>p.lock){let {i,to}=d.queue;d.queue=null;if(sim<=to)act(i)}
 if((keys.KeyW||keys.ArrowUp||stick[1]>.63)&&sim-p.jump>.85)fightAction(2);
 spar(dt,d,p,e);
 if(!e.done&&!p.done&&e.at+moves[e.type].hit<p.at+moves[p.type].hit)resolve(e,p);
 if(d.mode==='live')resolve(p,e);if(d.mode==='live')resolve(e,p)
}
