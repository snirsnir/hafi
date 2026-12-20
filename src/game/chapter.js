'use strict';
const threshold=6000,junctions=[19,48,77,106],centres=[-3.6,4,-4,3.6];
let unlocked=false,captures=0,cur=0,route=1,hold=0,runners=[],bonusTime=0,deck=[],token=0,lastCard=-1;
try{unlocked=localStorage.getItem('hafi_open')==='yes'}catch{}
function chooseCard(){
 if(!deck.length){
 deck=Array.from({length:10},(_,i)=>i);
 for(let j=9;j>0;j--){let k=floor(Math.random()*(j+1));[deck[j],deck[k]]=[deck[k],deck[j]]}
 if(deck[9]===lastCard)deck.reverse()
 }
 return lastCard=deck.pop()
}
const sheets=[1,2,3].map(n=>{let img=new Image();img.src='art'+n+'.webp';return img});
function sizeSlide(el){
 let n=+el.dataset.card,img=sheets[floor(n/4)],cols=n>=8?1:2;
 let a=(img.naturalWidth||1600)/(img.naturalHeight||900)*2/cols,W=(state==="gallery"?min(innerWidth,innerHeight*a):max(innerWidth,innerHeight*a))*1.022,H=W/a;el.style.clipPath=state==="gallery"?"inset("+max(0,(innerHeight-H*.979)/2)+"px "+max(0,(innerWidth-W*.979)/2)+"px)":"none";
 el.style.backgroundSize=W*cols+'px '+H*2+'px';
 el.style.backgroundPosition=((innerWidth-W)/2-(n%cols)*W)+'px '+((innerHeight-H)/2-floor((n%4)/cols)*H)+'px'
}
function loadChapter(n){
 if(!Number.isInteger(n)||n<1||n>=titles.length)return;
 if(n===3&&!selected)return selectFighters();
 if(n===5&&!selected)return selectRide();
 selected=false;
 clear();chapter=n;lanes=n===1?[51,56,61,66]:junctions;
 const id=++token;state='load';startMusic();document.body.classList.remove('gallery');$('splash').hidden=hud.hidden=$('pauseGame').hidden=true;$('loading').hidden=false;
 $('numCh').textContent='CHAPTER '+n;
 $('loadName').textContent=titles[n];$('goal').textContent=briefs[n];
 $('progress').style.width='0%';$('slides').innerHTML='';
 let t0=performance.now(),num=-1;
 async function next(){
 if(id!==token||state!=='load')return;
 state='wait';$('loading').classList.add('wait');await ready(chapter);$('loading').classList.remove('wait');if(id!==token)return;state='ready';
 try{reset();showGame()}catch(e){stalled(e);return}
 if(chapter===1)speakClip('speech');if(chapter===5)speakClip('chase');fxPlay('ding',.52)
 }
 $('skip').onclick=next;
 function tick(t){
 if(id!==token||state!=='load')return;
 let seconds=max(0,(t-t0)/1000);
 if(seconds>=12){next();return}
 if(floor(seconds/4)!==num){
 num=floor(seconds/4);let n=chooseCard(),el=document.createElement('div'),img=sheets[floor(n/4)];
 el.dataset.card=n;el.className='still';el.style.backgroundImage='url('+img.src+')';sizeSlide(el);
 if(!img.complete)img.onload=()=>sizeSlide(el);
 let prev=$('slides').lastElementChild;if(prev)setTimeout(()=>prev.remove(),540);
 $('slides').append(el)
 }
 $('progress').style.width=seconds*100/12+'%';requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
let carrying=false,stolen=null,redScore=0,grace=0,dash=0,theftReady=0;
const HOME=0,AWAY=77;
function resetRoute(){
 captures=redScore=hold=grace=dash=0;carrying=false;stolen=null;theftReady=4;
 runners=[[-4,67],[4,59],[-2,44],[3,76],[-7,18],[7,23],[-6,35],[6,42],[-7,52],[7,60],[5,71],[-5,69],[7,28],[-7,50]].map(([x,z],i)=>({x,z,id:i,dir:PI,ph:i,stun:0}));
 document.body?.classList[chapter===2?'add':'remove']('ctf');
 for(let [i,b] of controls.entries()){
 let name=actionNames[chapter][i];$(b).hidden=!name;if(!name)continue;
 $(b).querySelector('use').setAttribute('href','#'+icons[chapter][i]);
 for(let child of $(b).childNodes||[])if(child.nodeType===3)child.textContent=name+' ';
 }
 if(chapter===2){player.z=5;pitch=-.238;player.x=0}
 resetPatrol();resetRoad();setupCampaign()
}


function tag(o){
 if(o.stun>sim)return;
 o.stun=sim+2.8;
 if(stolen===o){
 stolen=null;theftReady=sim+7;o.z=57;o.x=-6;award(1,250);notice('הדגל שלנו חזר!  ‎+250');fxPlay('ding')
 }else{award(2,35);notice('תיוג  ‎+35',.67)}
}
function ctfAction(i){
 let p=player;
 if(i===1){
 cooldown[1]=4;dash=sim+.86;notice('זינוק!',.58);fxPlay('swish');return
 }
 cooldown[i]=i===0?.75:5;ring=1;fxPlay(i?'horn':'swish',.58);
 let targets=runners.filter(o=>hypot(o.x-p.x,o.z-p.z)<(i?6.4:3.5)&&o.stun<=sim);
 if(!targets.length)notice(i?'גל הדיפה':'אין יריב בטווח',.61);
 targets.forEach(tag)
}
function guideTo(x,z){angle=atan2(x-player.x,z-player.z);pitch=-.24;aim=null}
function routeStep(dt){
 let p=player;

 if(!carrying&&hypot(p.x,p.z-AWAY)<3.58){
 carrying=true;award(3,150);grace=sim+3.15;notice('הדגל האדום אצלך! חזרה לכחול');guideTo(0,HOME);speakClip('grab')
 }
 if(carrying&&hypot(p.x,p.z)<3.58){
 captures++;carrying=false;award(0,1000);notice('הבאת דגל!  ‎+1,000');eventSound('point');guideTo(0,AWAY);grace=sim+2
 }
 for(let o of runners){
 if(o.stun>sim)continue;
 let courier=o===stolen,attack=o.id===0||o.id===1&&sim>28;
 let d=hypot(o.x-p.x,o.z-p.z),pursue=!courier&&(!attack||carrying&&d<9)&&d<(carrying?22:11);
 let X=pursue?p.x:courier?0:attack?(o.z<9?0:(o.id?4:-4)+1.6*sin(sim*.5)):5.25*sin(sim*.7+o.id*4);
 let Z=pursue?p.z:courier?AWAY:attack?(!stolen&&sim>theftReady?HOME:21):o.id===2?43:68;
 if(o.id>=4){
 let side=o.id%2?1:-1,center=[20,20,37,37,54,54,68,68,27,49][o.id-4];
 if(d<15&&d>2.6){X=cap(p.x+side*min(4,d*.34),-8.7,8.7);Z=p.z+(o.id%4>1?-1:1)*min(4,d*.3)}
 if(d>=15){X=side*(5+2*sin(sim+o.id));Z=center+4*cos(o.id+sim*.7)}
 }
 let u=X-o.x,v=Z-o.z,r=hypot(u,v),k=min(1,dt*(courier?3.28:pursue?3.95:attack?3.25:2.4)/max(.02,r));
 o.x+=u*k;o.z+=v*k;o.ph+=r*k*2.4;if(r>.02)o.dir=atan2(u,v);
 if(!stolen&&hypot(o.x,o.z)<2.9&&sim>theftReady){
 stolen=o;notice('היריבים לקחו את הדגל הכחול! תייגו את הרץ');fxPlay('buzz')
 }
 if(stolen===o&&hypot(o.x,o.z-AWAY)<3.53){
 redScore++;stolen=null;theftReady=sim+6;notice('נקודה לאדומים!');fxPlay('buzz')
 }
 if(stolen===o&&(d<1.63||group.some(a=>hypot(a.x-o.x,a.z-o.z)<1.54))){tag(o);continue}
 if(carrying&&d<1.22&&sim>grace&&sim>dash){
 carrying=false;grace=sim+2;notice('תויגת! הדגל חזר לבסיס האדום');guideTo(0,AWAY);fxPlay('buzz');o.stun=sim+2
 }
 }
 hazardStep();if(state!=='game')return;
 if(captures>=3||redScore>=3){sync();endGame()}
}
function routeMap(){
 let g=$('map').getContext('2d');g.clearRect(0,0,260,206);g.save();g.translate(130,177);g.scale(6,-1.9);
 g.fillStyle='#425571';g.fillRect(-10,-10,20,105);for(let z of lanes)g.fillRect(-30,z-4,60,8);
 g.fillStyle='#487aff';g.fillRect(-4,-4,8,8);g.fillStyle='#fe465f';g.fillRect(-4,AWAY-4,8,8);
 g.fillStyle='#ffc23e';for(let [x,z] of fires)g.fillRect(x-1,z-2,2,4);g.fillStyle='white';for(let [x,z] of fencePosts)g.fillRect(x-4,z-1,8,2);
 for(let o of runners){g.fillStyle=o===stolen?'#92edff':o.stun>sim?'gray':'#ff425f';g.fillRect(o.x-1.2,o.z-3,2.4,6)}
 for(let o of group){g.fillStyle='#89beff';g.fillRect(o.x-.7,o.z-1.6,1.4,3.2)}
 g.translate(player.x,player.z);g.scale(1/6,1/1.9);g.rotate(-angle);
 g.beginPath();g.moveTo(0,15);g.lineTo(10,-10);g.lineTo(0,-6);g.lineTo(-10,-10);g.closePath();g.fillStyle='#ffdc38';g.fill();g.strokeStyle='black';g.lineWidth=2.8;g.stroke();g.restore()
}
function browse(step){
 artIndex=(artIndex+step+10)%10;
 let el=document.createElement('div');el.className='still';el.dataset.card=artIndex;el.style.backgroundImage='url('+sheets[floor(artIndex/4)].src+')';sizeSlide(el);
 $('slides').replaceChildren(el);$('numCh').textContent=String(artIndex+1).padStart(2,'0')+' / 10';
 $('loadName').textContent=['HAFI','PEI','DAYAG','KHVID','SEFFIF','YOHAI','CAPTURE THE FLAG','סלפי על הגשר','שקיעה בקפלן','החבורה'][artIndex]
}
let alternate=document.createElement('div');alternate.id='browse';alternate.innerHTML='<button class="black">הבא</button><button class="black">הקודם</button>';
alternate.firstElementChild.onclick=()=>browse(1);
alternate.children[1].onclick=()=>browse(-1);
$('loading').append(alternate);
function exitGallery(){
 $('skip').textContent='דילוג';document.body.classList.remove('gallery');home()
}
$('gallery').onclick=()=>{
 state='gallery';document.body.classList.add('gallery');
 $('splash').hidden=true;$('loading').hidden=false;$('skip').textContent='לתפריט';$('skip').onclick=exitGallery;browse(0)
};

// The lettering follows the rotating torso and shares the scene depth buffer.
