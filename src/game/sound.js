let samplingMusic=false,sampleID=0,voiceReady=true,soundsUsed=false,spoken=null,speechID=0,eventsHeard={},custom=null,voiceBus,effectBus,musicBus;
const levels=[1,.68,.44],buffers={},loops={},recent={},playing=new Set(),lines=['loading','speech','traffic','pony','ctf','grab','rally','p1','p2','p3','p4','p5','arena','two','three','win','loss','fight','finish','wet','chase','ending','wetline','hornline','camp','last','capture','ramp'];
try{voiceReady=localStorage.getItem('talk')!=='off';levels.forEach((v,i)=>levels[i]=cap(Number(localStorage.getItem('vol'+i)??v)))}catch{}
// Keep the user's mute choice separate from a browser pause or audio interruption.
let wakeId=0,needsTap=false;
function audioSession(type){
 try{let session=window.navigator?.audioSession;if(session&&session.type!==type)session.type=type}catch{}
}
function soundStatus(){
 const running=audio?.state==='running';
 if(running||muted)needsTap=false;
 const waiting=!soundsUsed&&!muted,ready=!muted&&(waiting||running),btn=$('audio');
 btn.innerHTML='<svg><use href="#'+(ready?'sound':'mute')+'"/></svg>';
 btn.setAttribute('aria-label',waiting?'שמע בנגיעה הראשונה · לחצו להשתקה':ready?'השתקה':needsTap?'חידוש שמע':'הפעלת צליל');
 $('resumeAudio').hidden=muted||!needsTap||document.hidden;
 if($('studioStatus'))$('studioStatus').textContent=needsTap?'השמע נעצר. לחצו שוב על בדיקת מיקס':!ready?'':levels.every(v=>v===0)?'כל ערוצי השמע בעוצמה אפס':'';
}
function wakeAudio(gesture=false){
 if(!soundsUsed||!audio||muted||document.hidden)return;
 const ctx=audio,turn=++wakeId;
 audioSession('playback');
 const verify=()=>{
  if(ctx!==audio||turn!==wakeId||muted||document.hidden)return;
  needsTap=ctx.state!=='running';soundStatus()
 };
 if(ctx.state==='running'&&!gesture){soundStatus();return}
 // Start the first source in the tap itself, before fetch/decode or a promise callback.
 try{
  const wait=ctx.resume();
  if(gesture){
   const prime=ctx.createBufferSource();
   prime.buffer=ctx.createBuffer(1,1,ctx.sampleRate);prime.connect(master);prime.start(0);
   prime.onended=()=>prime.disconnect()
  }
  Promise.resolve(wait).then(verify,verify)
 }catch{verify()}
 // A blocked resume() can remain pending indefinitely.
 setTimeout(verify,650)
}
function initAudio(autostart=false){
 let AC=window.AudioContext||window.webkitAudioContext;
 if(!AC)return false;
 if(!autostart)audioSession('playback');
 try{
  audio=new AC();master=audio.createGain();let comp=audio.createDynamicsCompressor();
  comp.threshold.value=-12;comp.ratio.value=5;comp.knee.value=9;comp.attack.value=.004;comp.release.value=.19;
  master.connect(comp).connect(audio.destination);master.gain.value=0;
  [voiceBus,effectBus,musicBus]=levels.map(v=>{let b=audio.createGain();b.gain.value=v;b.connect(master);return b})
 }catch{audio=null;audioSession('auto');return false}
 audio.onstatechange=()=>{
  if(!soundsUsed&&!muted&&audio.state==='running'&&!document.hidden){enableSound(false);return}
  needsTap=soundsUsed&&!muted&&audio.state!=='running'&&!document.hidden;
  soundStatus()
 };
 return true
}
// Autoplay is optional. A suspended context stays idle until the first input.
function startDefaultSound(){
 if(document.hidden||muted||soundsUsed)return;
 if(!audio&&!initAudio(true))return;
 if(audio.state==='running')enableSound(false);
 else soundStatus()
}
function enableSound(gesture=true){
 const fresh=!soundsUsed;
 if(!audio&&!initAudio()){
  muted=true;soundStatus();
  $('resumeAudio').hidden=false;$('resumeAudio').textContent='השמע לא זמין · נסו שוב';return false
 }
 soundsUsed=true;muted=false;
 wakeAudio(gesture);master.gain.setTargetAtTime(.88,audio.currentTime,.024);
 if(fresh)loadMusic();
 mix();soundStatus();return true
}
function soundOn(){
 if(muted||needsTap||soundsUsed&&audio?.state!=='running'){
  if(enableSound()&&state==='game'&&radio.mode==='off'&&!custom)startRadio();
  return
 }
 if(!soundsUsed){muted=true;soundStatus();return}
 muted=true;wakeId++;master.gain.setTargetAtTime(0,audio.currentTime,.016);
 cancelTalk();stopFX();mix();soundStatus();audioSession('auto')
}
function audioPageVisibility(){
 if(document.hidden){
  pause();wakeId++;soundStatus();
  if(audio&&audio.state==='running')audio.suspend().catch(()=>{});
  audioSession('auto')
 }else if(!soundsUsed)startDefaultSound();else wakeAudio()
}
function restoreOnInput(e){
 if(muted||e.target?.closest?.('#audio,#resumeAudio'))return;
 if(!soundsUsed)enableSound();
 else if(audio?.state!=='running')wakeAudio(true)
}
$('resumeAudio').onclick=()=>enableSound();
document.addEventListener?.('click',restoreOnInput,true);
document.addEventListener?.('keydown',restoreOnInput,true);
document.addEventListener?.('touchend',restoreOnInput,{capture:true,passive:true});
window.addEventListener?.('pageshow',()=>wakeAudio());
window.addEventListener?.('focus',()=>wakeAudio());
function bufferFor(n){return buffers[n]??=fetch('audio/'+n+'.mp3').then(r=>{if(!r.ok)throw Error(n);return r.arrayBuffer()}).then(b=>audio.decodeAudioData(b)).catch(()=>{delete buffers[n];return null})}
function source(buf,bus,v,loop=false){
 let s=audio.createBufferSource(),g=audio.createGain();s.buffer=buf;s.loop=loop;g.gain.value=v;s.connect(g).connect(bus);s.start();return {s,g}
}
async function fxPlay(n,v=1,rate=1){
 if(!audio||muted||audio.currentTime-(recent[n]??-100)<(n==='horn'?1.8:.07))return;
 recent[n]=audio.currentTime;let k=token,b=await bufferFor(n);if(k!==token||!b||muted||state==='pause')return;
 let {s}=source(b,effectBus,v);s.playbackRate.value=rate;playing.add(s);s.onended=()=>playing.delete(s)
}
function stopFX(){sampleID++;if(samplingMusic){samplingMusic=false;mix()}for(let s of playing)s.stop();playing.clear()}
let queue=[],pendingVoice=false;function cancelTalk(){queue=[];pendingVoice=false;speechID++;if(spoken){spoken.stop();spoken=null}mix()}
async function speakClip(n,wait=false){
 if(!audio||muted||!voiceReady||!lines.includes(n))return;
 if(wait&&(spoken||pendingVoice)){if(queue.length<6)queue.push(n);return}
 if(!wait)cancelTalk();pendingVoice=true;
 let id=speechID,b=await bufferFor(n);if(id!==speechID)return;pendingVoice=false;if(!b||muted)return;
 spoken=source(b,voiceBus,1.14).s;mix();spoken.onended=()=>{if(id===speechID){spoken=null;mix();if(queue.length)speakClip(queue.shift(),true)}}
}
function mix(){
 if(!audio)return;
 let on=state==='game',p=player,high=on&&chapter===1&&stage===2;
 let proximity=high?cap(1-min(...patrol.map(r=>hypot(p.x-r.x,p.z-r.z)))/15):0;
 mixRadio(on);
 let song=samplingMusic||state==='pause'?0:state==='load'?.82:on?.54:.28;
 let gain={pulse:custom||radio.mode!=='off'?0:song,personal:song,plaza:on?(chapter===1?(high?.09:.38):chapter===2?.32:chapter===3?.43:chapter===5&&sim<5?.5:.07):0,
 burn:on&&chapter<=2?.85*heat(p.x,p.z):0,hooves:.91*proximity,run:on&&chapter!==5&&chapter!==3?p.run*.32:0,
 motor:on&&chapter===5&&race.started&&ride===0?.51:0,roll:on&&chapter===5&&race.started&&ride!==0?.36:0,
 rotors:on&&chapter===5&&race.air?.some(o=>sim>=o.born&&sim-o.born<8.72)?.35:0,
 siren:on&&chapter===5&&sim>2.6?.12+.18*cap(1-race.gap/22):0};
 for(let [n,o] of Object.entries(loops))o.g.gain.setTargetAtTime((spoken?.22:1)*(gain[n]||0),audio.currentTime,.1);
 [voiceBus,effectBus,musicBus].forEach((b,i)=>b.gain.setTargetAtTime(levels[i]*(i===1&&spoken?.59:1),audio.currentTime,.05))
}
function loadMusic(){
 // Shape the existing engine recording into a quiet, pulsing rotor layer.
 bufferFor('motor').then(b=>{
  if(!b)return;
  let trem=audio.createGain(),osc=audio.createOscillator(),amount=audio.createGain();
  trem.gain.value=.62;osc.frequency.value=12.4;amount.gain.value=.37;
  osc.connect(amount).connect(trem.gain);trem.connect(effectBus);osc.start();
  loops.rotors=source(b,trem,0,true);loops.rotors.s.playbackRate.value=.67;mix()
 });
 for(let n of ['pulse','plaza','run','hooves','burn','motor','roll','siren'])bufferFor(n).then(b=>{if(b){loops[n]=source(b,n==='pulse'?musicBus:effectBus,0,true);mix()}});
 for(let n of ['speech','sky','swish','snap','hit','splash','jet','rock','ding','smoke'])bufferFor(n)
}
function enterCrew(id){speakClip('p'+id,true);fxPlay('ding',.65,.75+id*.1);notice(['','פיי הגיע. הוא עדיין מחפש חניה','דייג רשם לכולם יומיים פקק','כביד כאן. אפשר לכבות את המגפון','יוחאי הגיע. הלך החשמל בשכונה','ספי והזקן הגיעו. זה נחשב שניים?'][id]+'  +50')}
function eventSound(n){
 let count=eventsHeard[n]=(eventsHeard[n]||0)+1;
 if(n==='road')speakClip('traffic');
 else if(n==='horn'){if(count%3===1)fxPlay('horn',.42);if(count===5)speakClip('hornline',true)}
 else if(n==='fire'){fxPlay('swish',.9,.7);if(count===1)speakClip('camp',true)}
 else if(n==='stone')fxPlay('rock',1);
 else if(n==='last'){speakClip('last');notice('30 שניות לסיום!');fxPlay('buzz',.6,1.4)}
 else {fxPlay('ding');speakClip('capture')}
}
function startMusic(){
 cancelTalk();stopFX();if(!muted)enableSound();eventsHeard={};startRadio();mix();
 fxPlay('swish',.7);if(chapter!==5)speakClip(['','loading','ctf','fight','wet'][chapter])
}
const soundCatalog={
 loading:'פתיחה',speech:'הנאום בקפלן',rally:'השיגור',p1:'פיי',p2:'דייג',p3:'כביד',p4:'יוחאי',p5:'ספי',traffic:'הירידה לאיילון',pony:'פרשים',hornline:'הניווט',camp:'מרשמלו',wetline:'שטיפה',last:'זמן',ctf:'תפוס את הדגל',grab:'חטיפה',capture:'נקודה',fight:'הזירה',arena:'סיבוב ראשון',two:'סיבוב שני',three:'סיבוב מכריע',finish:'מהלך הסיום',wet:'המכת״זיות',chase:'המרדף',ramp:'רמפה',win:'ניצחון',loss:'הפסד',ending:'הסיום',
 burn:'אש',rock:'אבנים',hooves:'פרסות',neigh:'סוס',snap:'חזיז',sky:'זיקוקים',jet:'סילון מים',splash:'התזה',smoke:'עשן',chant:'מגפון',plaza:'ההמון',pulse:'נעימת התפריט',hit:'מכה',swish:'תנועה',motor:'מנוע',roll:'גלגלים',siren:'סירנה',run:'צעדים',ding:'ניקוד',buzz:'פסילה',horn:'צופר',cheer:'תרועת ניצחון'
};
function studio(){
 menu('<h2>פסקול וסאונד</h2>'+songPicker()+'<p>קריינות בעברית · ElevenLabs</p>'+['קריינות','אפקטים וקהל','מוזיקה'].map((n,i)=>'<label class="line">'+n+'<input id="vol'+i+'" type="range" min="0" max="100" value="'+round(levels[i]*100)+'"></label>').join('')+'<div class="mix"><button class="black" id="talk"></button><button class="black" id="listen">בדיקת מיקס</button></div><div id="studioStatus" role="status"></div><div class="samples"><select id="clipName" aria-label="הקלטות">'+Object.entries(soundCatalog).map(([k,v],i)=>'<option value="'+k+'">'+(i+1)+' · '+v+'</option>').join('')+'</select><button id="sample" class="black">השמעה</button></div><p id="trackname"></p><div class="mix"><button class="black" id="pick">בחירת מוזיקה</button><button class="black" id="orig">פסקול מקורי</button></div>',[['חזרה',home]]);
 function set(){$('talk').textContent=voiceReady?'קריין פעיל':'קריין כבוי';$('trackname').textContent=custom||'HAFI IN AYALON • ORIGINAL MIX'}
 levels.forEach((v,i)=>$('vol'+i).oninput=e=>{levels[i]=+e.target.value/100;mix();soundStatus();try{localStorage.setItem('vol'+i,levels[i])}catch{}});
 bindSongs();set();soundStatus();$('talk').onclick=()=>{voiceReady=!voiceReady;if(!voiceReady)cancelTalk();try{localStorage.setItem('talk',voiceReady?'on':'off')}catch{}set()};
 $('sample').onclick=async()=>{leaveRadio();if(muted&&!enableSound())return;cancelTalk();stopFX();let n=$('clipName').value,id=sampleID;
 if(lines.includes(n)){if(!voiceReady)$('talk').onclick();speakClip(n);return}
 let b=await bufferFor(n);if(id!==sampleID||muted||!b)return;
 samplingMusic=n==='pulse';mix();
 let {s}=source(b,samplingMusic?musicBus:effectBus,.88);playing.add(s);s.onended=()=>{playing.delete(s);if(sampleID===id){samplingMusic=false;mix()}}
 };
 $('listen').onclick=()=>{leaveRadio();stopFX();if(muted&&!enableSound())return;speakClip('pony');fxPlay('hooves',.45)};
 $('pick').onclick=()=>$('localTrack').click();
 $('orig').onclick=()=>{leaveRadio();loops.personal?.s.stop();delete loops.personal;custom=null;mix();set()};
 $('localTrack').onchange=async e=>{let f=e.target.files[0];if(!f)return;e.target.value='';if(f.size>20*1024*1024){$('trackname').textContent='אפשר לבחור עד 20 MB';return}
 if(muted&&!enableSound())return;try{let b=await audio.decodeAudioData(await f.arrayBuffer());leaveRadio();loops.personal?.s.stop();loops.personal=source(b,musicBus,0,true);custom=f.name;mix();set()}catch{$('trackname').textContent='קובץ שמע לא נתמך'}}
}
$('studio').onclick=studio;
