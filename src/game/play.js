'use strict';
let sim=0,now=0,state='intro',player,group,blocks,projectiles,traffic,labels=[],score=0,timeLeft=chapter===1?120:300,points,stage,angle,pitch,stick=[0,0],keys={},aim=null,since,cooldown,msgUntil,ring=0,best=0,muted=false,audio,master,walk=0,mission=0,locked=0;
const ids=[1,3,5,4,2],pad=$('joy'),tray=$('tray'),hud=$('hud'),panel=$('panel'),controls=['rock','fire','blast','cracker','fog'],duration=[.64,3.4,2.45,3.5,6];
try{best=Number(localStorage.getItem('hafi_best'))||0}catch{}
function notice(t,sec=1.9){$('feed').textContent=t;msgUntil=sim+sec}
function award(k,v){points[k]+=v;score+=v}
function join(id){
 if(chapter>2||state!=='game'||group.some(q=>q.id===id))return;
 group.push({id,x:player.x,z:player.z,dir:player.dir,ph:2*id,run:0});
 $('add'+id).classList.add('joined');$('add'+id).querySelector('b').textContent='✓';$('add'+id).disabled=true;
 $('count').textContent=group.length+'/5';award(4,50);notice(names[id]+' הצטרף לחבורה!  ‎+50');enterCrew(id);
 if(group.length===5)tray.hidden=true
}
let selfie=false;function reset(){
 selfie=false;sim=0;stage=0;angle=chapter===1?-.231:0;pitch=chapter===1?-.125:-.22;score=0;timeLeft=chapter===1?120:300;ring=0;mission=0;walk=0;locked=0;msgUntil=0;
 keys={};stick=[0,0];player={id:0,x:0,z:-7,ph:0,dir:0,run:0,swing:0};points=Array(9).fill(0);group=[];blocks=[];projectiles=[];traffic=[];cooldown=Array(5).fill(0);
 resetRoute();for(let o of audience)o.push=0;
 if(chapter===1)for(let i=0;i<4;i++)for(let x=-62;x<=62;x+=14+rand()*13)addCar(i,x);
 tray.innerHTML='';ids.forEach((n,i)=>{
 let b=document.createElement('button');b.id='add'+n;b.innerHTML='<div class="face f'+n+'"></div><span>ADD '+names[n]+'</span><b>+</b><kbd>'+(i+1)+'</kbd>';b.onclick=()=>join(n);tray.append(b)
 });tray.hidden=true;$('count').textContent='0/5';$('feed').textContent='';sync()
}
function addCar(i,x){traffic.push({lane:i,x,z:lanes[i],dir:i<2?1:-1,c:floor(rand()*6),s:9+rand()*5,stopped:false,credit:false})}
function heat(x,z){let v=0;for(let b of blocks)if(b.fire)v+=cap(1-hypot(b.x-x,b.z-z)/5);return min(1,v)}
function addBlock(x,z,fire){
 blocks.push({x,z,fire,life:fire?17:12,seed:rand()*22});
 award(fire?2:1,fire?40:15);notice(fire?'מדורה על הכביש  ‎+40':'אבן על הכביש  ‎+15',.8);
 eventSound(fire?'fire':'stone')
}
function act(i){
 if(state!=='game'||cooldown[i]>0)return;
 if(skyMode){if(skyMode==='aim'&&(i===3||i===2))shootSky();return}
 let p=player;if(chapter===2){if(i<3)ctfAction(i);return}
 if(chapter===3)return fightAction(i);
 if(chapter>=4)return raceAction(i);
 if(i===3&&!launched)return rocket();
 if(i>=3)return throwAction(i);
 if(i===2){
 cooldown[i]=duration[i];ring=1;fxPlay('chant',.68);

 let n=0;
 for(let o of audience)if(hypot(p.x-o.xx,p.z-o.zz)<6){o.push=3.3*(o.xx>p.x?1:-1);n++}
 if(n>0&&p.z>walk-9&&p.z<30){let val=min(n,10)*3;award(0,val);notice('הקהל זז  ‎+'+val,1.23)}
 else notice('המגפון נשמע ברחבה',1.2);
 return
 }
 if(chapter===1&&p.z<46){notice('אבנים ומדורות זמינות באיילון. עקבו אחרי הסימון הצהוב');return}
 let len=i?1.75:4.5,raw=p.z+cos(angle)*len,X=cap(p.x+sin(angle)*len,-29.8,29.8);
 let Z=lanes.reduce((a,b)=>abs(b-raw)<abs(a-raw)?b:a);
 if(abs(raw-Z)>3.9){notice('כוונו לאחד הנתיבים');return}
 if(blocks.some(b=>b.z===Z&&abs(X-b.x)<2.1)){notice('כבר יש כאן חסימה. עברו לנתיב אחר');return}
 if(traffic.some(o=>o.z===Z&&abs(o.x-X)<2.48)){
 let x=[X+2.6,X-2.6,X+3.2,X-3.2].find(v=>abs(v)<(chapter===2?10:30)&&!traffic.some(o=>o.z===Z&&abs(o.x-v)<2.48)&&!blocks.some(b=>b.z===Z&&abs(b.x-v)<2.1));
 if(x!==undefined)X=x;else{notice('המקום תפוס. כוונו לשטח כביש פנוי');return}}
 cooldown[i]=duration[i];p.swing=1;
 if(i)addBlock(X,Z,true);else{projectiles.push({x:p.x,z:p.z,X,Z,t:0});fxPlay('swish')}
}
function legal(x,z){
 if(chapter===1&&!launched&&z>=27)return false;
 if(chapter===1&&abs(x)<1.76&&z>67.9)return false;
 if(chapter===2)return !fencePosts.some(([a,b])=>abs(z-b)<.63&&abs(x-a)<4.03)&&abs(x)<9.18&&z>=-10&&z<87;
 if(inPlatform(x,z,.47))return false;
 if(z< -14.95||z>70.36)return false;
 if(z<29.63)return abs(x)<21.8;
 if(z<46.6)return abs(x)<5.23;
 return abs(x)<30.4
}
function simStep(dt){
 let p=player;
 sim+=dt;if(floor(sim*9)!==floor((sim-dt)*9))mix();
 for(let i=0;i<cooldown.length;i++)cooldown[i]=max(0,cooldown[i]-dt);
 if(sim>msgUntil)$('feed').textContent='';
 if(skyMode)return skyStep(dt);
 if(chapter===3)return fightStep(dt);
 if(chapter>=4)return raceStep(dt);
 timeLeft=max(0,chapter===1?(roadStart<0?120:120-(sim-roadStart)):300-sim);
 if(timeLeft<=0){sync();endGame();return}

 if(sim>msgUntil)$('feed').textContent='';
 ring=max(0,ring-dt*1.24);p.swing=max(0,p.swing-dt*2.8);
 if(timeLeft<=30&&timeLeft+dt>30)eventSound('last');
 let turn=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0);angle+=dt*turn*2.1;
 let side=(keys.KeyD?1:0)-(keys.KeyA?1:0)+stick[0],forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)+stick[1];
 if(side||forward||turn){selfie=false}
 if((side||forward)&&chapter===1&&p.z<0&&abs(angle+.231)<.0001){angle=.178;pitch=-.196}
 let size=hypot(side,forward),speed=(keys.ShiftLeft||keys.ShiftRight||hypot(...stick)>.85?7.6:4.85)/max(1,size);
 let dx=(side*cos(angle)+forward*sin(angle))*speed*dt,dz=(forward*cos(angle)-side*sin(angle))*speed*dt;
 if(chapter===2&&sim<dash){dx*=1.82;dz*=1.82}
 if(chapter===1){[dx,dz]=crowdStep(p,dx,dz,dt);patrolStep(dt);roadStep(dt);if(knock>0)dx=dz=0}
 if(chapter===1&&p.z>=8&&p.z<26&&abs(angle-.178)<.002&&!aim){angle=-.098}
  if(legal(p.x+dx,p.z))p.x+=dx;
 if(legal(p.x,p.z+dz))p.z+=dz;
 if(size>.02){let a=atan2(dx,dz)-p.dir;p.dir+=atan2(sin(a),cos(a))*min(1,dt*15)}
 p.run+=(min(1,size)-p.run)*min(1,dt*12);p.ph+=p.run*speed*dt*2.47;
 if(chapter===2){routeStep(dt);if(state!=='game')return}else{
 if(p.z>walk+4&&p.z<30){walk+=4;award(0,30);notice('התקדמות בקפלן  ‎+30',.7)}
 if(p.z>=30&&stage===0){stage=1;award(0,150);notice('עברתם את ההמון!  ‎+150');fxPlay('ding')}
 if(p.z>=46&&stage===1){stage=2;roadStart=sim;award(0,250);notice('הגעתם לאיילון!  ‎+250',2);mix();eventSound('road')}
 }
 for(let [j,o] of group.entries()){
 let a=angle+PI+(j%2?1:-1)*(.78+.23*(j%3)),l=1.43+.62*floor(j/2);
 let x=p.x+sin(a)*l,z=p.z+cos(a)*l;
 if(chapter===2&&stolen&&j===0){x=stolen.x;z=stolen.z}
 if(!legal(x,z)){x=cap(x,-5,5);if(!legal(x,z)){x=p.x;z=p.z}}
 let u=x-o.x,v=z-o.z,d=hypot(u,v),s=chapter===2&&j===0?min(1,dt*6.94/max(.01,d)):min(1,dt*3.3);
 o.x+=u*s;o.z+=v*s;o.run=cap(d*.97);o.ph+=d*s*2.29;o.dir=d>.23?atan2(u,v):p.dir
 }
 if(chapter===2)return;
 for(let j=projectiles.length-1;j>=0;j--){let f=projectiles[j];f.t+=dt*2.2;if(f.t>=1){addBlock(f.X,f.Z,false);projectiles.splice(j,1)}}
 blocks=blocks.filter(b=>(b.life-=dt)>0);
 traffic=traffic.filter(o=>abs(o.x)<76);
 let halted=0,stalled=new Set;
 for(let i=0;i<4;i++){
 let dir=i<2?1:-1,lane=traffic.filter(o=>o.lane===i).sort((a,b)=>(b.x-a.x)*dir);
 let ahead=999;
 for(let car of lane){
 let t=car.x*dir,stop=ahead-5.52;
 for(let b of blocks)if(b.z===car.z&&b.x*dir>t+1.97)stop=min(stop,b.x*dir-3.19);
 for(let o of [p,...group])if(abs(o.z-car.z)<1.46&&o.x*dir>t+1.96)stop=min(stop,o.x*dir-2.86);
 let shift=cap(stop-t,0,car.s*dt);car.x+=dir*shift;ahead=car.x*dir;car.stopped=shift<.001;
 if(car.stopped&&abs(car.x)<35){
 halted++;stalled.add(i);
 if(!car.credit){car.credit=true;award(3,100);notice('רכב נעצר  ‎+100',1.5);eventSound('horn')}
 }
 }
 if(ahead> -51)addCar(i,-73*dir)
 }
 locked=stalled.size;
 // Step over queued cars when crossing laterally. Blend the ascent on the approach.
 for(let a of [p,...group]){
 let up=0;
 for(let car of traffic){
 let dx=abs(car.x-a.x),dz=abs(car.z-a.z);
 if(dx<2.69&&dz<1.6)up=max(up,cap((1.6-dz)*1.96)*cap((2.69-dx)*2.22)*(1.05+.41*cap(2.2-dx)));
 }
 a.jump=(a.jump||0)+(up-(a.jump||0))*min(1,dt*23)
 }

 let bonus=(halted*3+locked*5+group.length*min(1,locked))*dt;mission+=bonus;
 if(mission>=1){let a=floor(mission);mission-=a;award(5,a)}
}
function sync(){
 $('score').textContent=score.toLocaleString('en-US');let t=Math.ceil(timeLeft);$('timer').textContent=String(floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');$('timer').style.color=t<=30?'#ff6741':'white';
 let z=player.z;if(chapter>=3)return syncCampaign();
 $('target').textContent=chapter===1?(score>=threshold?'✓ 6,000 XP':'CH 1  /  6,000 XP'):'BLUE '+captures+'   /   '+redScore+' RED';
 $('zone').textContent=z<30?'קפלן':z<46?'הירידה':'איילון';$('job').textContent=z<30?'עברו בהמון לכיוון הסימון הצהוב':z<46?'רדו לאיילון דרך הכבש':'נתיבים חסומים  '+locked+' מתוך 4';
 if(chapter===2){$('zone').textContent='CTF';$('job').textContent=(carrying?'חזרה לבסיס הכחול':'קחו את הדגל האדום')+(stolen?' · הדגל שלנו נגנב!':'')}
 else if(!launched)$('job').textContent=nearPad()?'לחצו על כיוון כדי לכוון את הזיקוק':'נגד ממשלת ההונאה · הגיעו למשגר';
 if(chapter===1){
 $('timer').textContent=roadStart<0?'–:––':$('timer').textContent;
 $('cracker').childNodes?.forEach(a=>{if(a.nodeType===3)a.textContent=launched?'חזיז ':'כיוון '});
 $('cracker').classList?.toggle?.('lit',!launched&&nearPad());
 }else $('job').textContent+=' · '+(3-strikes)+' ♥';
 for(let [i,id] of controls.entries()){if($(id).hidden)continue;$(id).querySelector('i').style.width=(cooldown[i]/(chapter===2?[.75,4,5][i]:duration[i])*100)+'%';$(id).style.opacity=(chapter===1&&z<46&&i!==2&&(i!==3||launched))||cooldown[i]>0?'.59':'1'}
}


function minimap(){
 if(chapter===2)return routeMap();
 let g=$('map').getContext('2d');g.clearRect(0,0,260,206);g.save();g.translate(130,160);g.scale(2.48,-2.07);
 g.fillStyle='#3b4a64';g.fillRect(-23,-15,46,45);g.fillRect(-6,29,12,19);g.fillStyle='#5a687b';g.fillRect(-52,46,104,27);
 g.fillStyle='#162542';for(let z of [53.5,58.5,63.5])g.fillRect(-52,z,104,.72);
 g.fillStyle='#2678ff';g.fillRect(-12.6,3.3,12.7,4.6);for(let r of patrol){g.fillStyle='#ff5e57';g.fillRect(r.x-1.4,r.z-1.4,2.8,2.8)}g.fillStyle='#ffce2a';g.fillRect(-1.22,27,2.44,19);
 for(let a of audience){g.fillStyle='#9da6b9';g.fillRect(a.x,a.z,.5,.61)}
 for(let c of traffic){g.fillStyle=c.stopped?'#ff6139':'white';g.fillRect(c.x-1.8,c.z-.65,3.6,1.3)}
 for(let b of blocks){g.fillStyle=b.fire?'#ff5416':'#ffdc33';g.fillRect(b.x-1.1,b.z-1.5,2.2,3)}
 for(let o of group){g.fillStyle='#4be6f4';g.fillRect(o.x-1,o.z-1,2,2)}
 if(!launched){g.fillStyle='#ffe412';g.fillRect(padX-2,padZ-2,4,4)}g.translate(player.x,player.z);g.rotate(-angle);g.beginPath();g.moveTo(0,6);g.lineTo(3.5,-4);g.lineTo(0,-2.4);g.lineTo(-3.5,-4);g.closePath();g.strokeStyle='#101622';g.lineWidth=1.2;g.stroke();g.fillStyle='#ffe353';g.fill();g.restore()
}
function label(x,y,s,color='#ffdb30',k=1){
 let px=cap(min(h,w)/42,13,23)*k;G.font='bold '+px+'px Arial';G.textAlign='center';G.textBaseline='middle';let width=G.measureText(s).width+px*1.4;
 G.fillStyle='#081126ea';G.beginPath();if(G.roundRect)G.roundRect(x-width/2,y-px*.82,width,px*1.65,px*.32);else G.rect(x-width/2,y-px*.82,width,px*1.65);G.fill();G.fillStyle=color;G.fillText(s,x,y+.5)
}
function render(){
 if(skyMode)return skyDraw();
 if(chapter===3)return fightDraw();if(chapter>=4)return raceDraw();
 const p=player;
 let view=selfie?p.dir+PI:angle, elevation=selfie?-.087:pitch;
 sy=sin(view);cc=cos(view);sp=sin(elevation);cp=cos(elevation);
 let distance=selfie?1.63:w/h<.78?5.18:4.58;
 ex=p.x-distance*sy;ez=p.z-distance*cc;
 ey=max(ground(ez)+1.57,ground(p.z)+.68*(p.jump||0)+1.38+distance*(-sp)+.34);
 if(selfie)ey=ground(p.z)+(p.jump||0)+1.84;begin();labels=[];if(chapter===2)avenue();else{street();stageDraw();patrolDraw();drawRoad();
 if(ey>2.6||ez<49||cc<0)crowd()}
 for(let o of traffic)drawCar(o);objects();
 for(let o of group)actor(o);actor(p,true);
 if(ring>0){
 let r=(1-ring)*5+.36;for(let i=0;i<40;i++){
 let a=i*T/40,b=a+T/40;rod(p.x+r*sin(a),ground(p.z)+.21,p.z+r*cos(a),p.x+r*sin(b),ground(p.z)+.21,p.z+r*cos(b),.042*ring,blue,4)
 }flush()}
 if(p.z>=46&&chapter===1){
 let tx=cap(p.x+sin(angle)*4.5,-29.8,29.8),tz=p.z+cos(angle)*4.5;
 let l=lanes.reduce((a,b)=>abs(a-tz)<abs(b-tz)?a:b);
 if(abs(l-tz)<3.9)for(let j=0;j<16;j++){let a=T*j/16;box(tx+cos(a)*.83,.062,l+sin(a)*.83,.128,.064,.128,yellow)}
 flush()
 }
 if(chapter===1)smokeDraw();finish();veils();if(chapter===1)wetLens();if(selfie){minimap();sync();return}
 for(let [u,v,name,d,col] of labels)if(d>1.3&&d<12&&v>0&&v<h)label(u,v,name,col||'#a6f2ff',.77);
 
 if((p.z<45.8||chapter===2)){
 let dest=p.z<25?30:46,X=chapter===1&&p.z<8?4.8:0,Z=chapter===1?(p.z<8?10:dest):(carrying?HOME:AWAY),Y=ground(Z)+.45+.15*sin(sim*3);
 if(chapter===1&&!launched){X=padX;Z=padZ;Y=6.6}
 let [a,b,k]=project(X,Y,Z);
 let rot=atan2(X-p.x,Z-p.z)-angle,theta=atan2(sin(rot),cos(rot));
 if(k<1.6||a<28||a>w-28){a=theta>0?w*.88:w*.12;b=h*.46}
 a=cap(a,w*.135,w*.865);b=cap(b,h*.32,h*.72);if(abs(a-cx)<h*.11&&b>h*.42)b=h*.42;
 let L=cap(min(w,h)*.041,11,33);G.fillStyle='#ffcf21';G.strokeStyle='#472802aa';G.lineWidth=L*.087;G.save();G.translate(a,b);G.rotate(abs(theta)>.8?(theta>0?-PI/2:PI/2):0);G.beginPath();G.moveTo(-L,-L);G.lineTo(0,-L*.54);G.lineTo(L,-L);G.lineTo(0,0);G.closePath();G.fill();G.stroke();G.restore();
 label(a,b-L*1.86,(chapter===2?(carrying?'לבסיס':'לדגל'):!launched?(nearPad()?'כיוון · R':'לעמדת השיגור'):p.z<8?'עקפו את הבמה':dest===30?'ליציאה':'לאיילון')+' · '+Math.ceil(hypot(X-p.x,Z-p.z))+' מ׳')
 }
 minimap();sync()
}
function clear(){keys={};stick=[0,0];aim=null;pad.firstElementChild.style.transform='none'}
function menu(html,actions){
 clear();$('content').innerHTML=html;$('buttons').innerHTML='';
 for(let [i,[text,fn]] of actions.entries()){let b=document.createElement('button');b.className=i?'outline':'primary';b.textContent=text;b.onclick=()=>{panel.close();fn()};$('buttons').append(b)}
 if(!panel.open)panel.showModal()
}
function showGame(){
 state='ready';resize();drawFrame();
 $('splash').hidden=true;$('loading').hidden=true;hud.hidden=false;$('pauseGame').hidden=false;
 state='game';now=performance.now();mix()
}
function start(){loadChapter(1)}
function home(){closeSky();leaveRadio();stopFX();refreshChapters();$('loading').hidden=true;state='intro';cancelTalk();$('splash').hidden=false;hud.hidden=true;$('pauseGame').hidden=true;clear()}
function pause(){if(state!=='game')return;state='pause';stopFX();cancelTalk();menu('<h2>המשחק מושהה</h2>'+guide().replace('<h2>מקפלן לאיילון</h2>',''),[['המשך',showGame],['לתפריט',home]])}
$('manual').onclick=()=>menu(guide(),[['התחלה',start],['חזרה',home]]);
$('audio').onclick=soundOn;$('start').onclick=start;$('pauseGame').onclick=pause;
$("squad").setAttribute("aria-label","הוספת חברים");$("squad").onclick=()=>tray.hidden=!tray.hidden;
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
panel.oncancel=e=>{e.preventDefault();panel.close();if(state==='pause')showGame();else home()};
window.onkeydown=e=>{
 if(panel.open)return;
 let k=e.code;if(state==='gallery'){if(k==='Escape')exitGallery();if(k==='ArrowLeft')browse(1);if(k==='ArrowRight')browse(-1);return}if(state==='load'&&(k==='Space'||k==='Enter')){e.preventDefault();$('skip').onclick();return}
 if(state==='intro'&&k==='Enter'&&document.activeElement.tagName!=='BUTTON'){start();return}
 if(state!=='game')return;
 if(k==='Space'||k.startsWith('Arrow'))e.preventDefault();keys[k]=true;if(e.repeat)return;
 if(skyMode){
 if(k==='KeyP')pause();
 else if(k==='Escape'&&skyMode==='aim')closeSky();
 else if(k==='Space'||k==='KeyR'||k==='Enter'){e.preventDefault();shootSky()}
 return
 }
 if(k==='Escape'||k==='KeyP')pause();
 if(k==='KeyM')advanceSong();if(k==='KeyR')act(3);if(k==='KeyG')act(4);if(chapter<3&&k==='KeyV')selfie=!selfie;if(chapter<3&&k==='KeyF')$('squad').click();if(/^Digit[1-5]$/.test(k))join(ids[+k.slice(-1)-1]);
 if(k==='KeyQ')act(0);if(k==='KeyE')act(1);if(k==='Space')act(2)
};
if(import.meta.env.DEV)window.__e=s=>eval(s);
window.onkeyup=e=>keys[e.code]=false;
window.onblur=()=>{clear();pause()};document.onvisibilitychange=audioPageVisibility;
$('closeup').onclick=()=>selfie=!selfie;
C.onpointerdown=e=>{if(state!=='game')return;if(skyMode){if(skyMode==='aim'){aim=[e.clientX,e.clientY,skyYaw,skyTilt,e.pointerId];C.setPointerCapture(e.pointerId)}return}if(chapter>=3){act(e.button===2?1:0);return}if(selfie){selfie=false;return}tray.hidden=true;aim=[e.clientX,e.clientY,angle,pitch,e.pointerId];C.setPointerCapture(e.pointerId)};
C.onpointermove=e=>{if(aim&&aim[4]===e.pointerId){if(skyMode){skyYaw=cap(aim[2]+(e.clientX-aim[0])*2.55/innerWidth,-1.02,1.02);skyTilt=cap(aim[3]+(aim[1]-e.clientY)*1.13/innerHeight,.75,1.38);return}angle=aim[2]+(e.clientX-aim[0])*4.12/min(innerWidth,innerHeight*1.5);pitch=cap(aim[3]+(aim[1]-e.clientY)*1.85/innerHeight,-.679,.066)}};
C.onpointerup=e=>{if(skyMode){aim=null;return}if(aim&&aim[4]===e.pointerId&&hypot(e.clientX-aim[0],e.clientY-aim[1])<7)act(e.button===2?1:0);aim=null};
C.onlostpointercapture=()=>aim=null;C.oncontextmenu=e=>e.preventDefault();
function drag(e){
 let b=pad.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,r=b.width*.323,k=max(r,hypot(x,y));stick=[x/k,-y/k];pad.firstElementChild.style.transform='translate('+r*x/k+'px,'+r*y/k+'px)'
}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);drag(e)};
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))drag(e)};
pad.onlostpointercapture=()=>{stick=[0,0];pad.firstElementChild.style.transform='none'};
controls.forEach((s,i)=>$(s).onclick=()=>act(i));
// Loads what a chapter needs. The crew and the crowd come first, arena rivals only with the arena.
const crewReady=Folk.loadPeople(baseCast);crewReady.then(()=>Folk.loadPeople(moods));
async function ready(n){await crewReady;worldOf(n);if(n===3)await Folk.loadPeople([cast[6+rival]]);E.R.compile(E.scene,E.cam)}
let pace=16,calm=0;
function drawFrame(){render()}
function stalled(error){
 console.error('Game frame unavailable',error);
 state='retry';freezeSong();clear();$('loading').hidden=true;
 menu('<h2>התצוגה נעצרה</h2><p>אפשר לחזור לאותו סיבוב. השעון מושהה.</p>',[['המשך',()=>{try{buf.length=0;showGame()}catch(e){home()}}],['לתפריט',home]])
}
function frame(t){
 requestAnimationFrame(frame);
 if(state!=='game'||document.hidden)return;
 try{
  let real=t-now,dt=min(.25,max(0,real*.001));now=t;
  while(dt>.00001&&state==='game'){let u=min(.024,dt);simStep(u);dt-=u}
  if(state!=='game')return;
  drawFrame();
  // Keep it fluid: first trade resolution, then the effects tier.
  if(real<250){pace=pace*.95+real*.05;if(++calm>90&&pace>20.5&&!E.locked){calm=0;if(quality>.62)quality=max(.6,quality*.85);else if(E.tier.name!=='low'){E.setTier(E.tier.name==='high'?'mid':'low');quality=.9}resize()}}
 }catch(e){stalled(e)}
}


window.onresize=()=>{
 if(state==='gallery'||state==='load'){for(let a of $('slides').children)sizeSlide(a)}
 else if(state==='game'||state==='pause'){
  try{resize();drawFrame()}catch(e){stalled(e)}
 }
};
for(let i=0;i<43;i++){let a=document.createElement('i');a.style.cssText='left:'+rand()*96+'%;bottom:'+rand()*47+'%;animation-delay:-'+rand()*8+'s;animation-duration:'+(2.67+rand()*5)+'s';$('cinders').append(a)}
requestAnimationFrame(frame);
startDefaultSound()
