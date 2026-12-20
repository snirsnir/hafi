// Two short-lived decoded tracks at most. Long songs never enter the SFX cache.
const songs=[
 ['kaplan','Kaplan Nights','Funk',106,'1:23'],
 ['interchange','Interchange','House',122,'1:20'],
 ['afterhours','After Hours','Hip Hop',96,'1:22'],
 ['escape','Last Exit','Drum & Bass',166,'1:22']
];
const radio={index:0,active:null,waiting:null,cache:null,serial:0,offset:0,mode:'off',bus:null,showUntil:0};
const defaultSong=[0,0,1,2,1,3];
function songUI(){
 let name=songs[radio.index][1],display=radio.mode!=='off'&&!custom;
 $('nextSong').hidden=state!=='game'||!!custom;
 $('nextSong').title=name+'  ·  השיר הבא (M)';
 $('tune').hidden=!display||muted||state!=='game'||!radio.active||audio.currentTime>radio.showUntil;
 $('tuneName').textContent=name;
 if($('songList')){
  for(let i=0;i<songs.length;i++){
   let btn=$('song'+i);if(!btn)continue;
   let hot=display&&radio.index===i;
   btn.setAttribute('aria-pressed',hot);
   btn.querySelector('em').textContent=hot?(radio.waiting?'…':'Ⅱ'):'▶'
  }
 }
}
function songBuffer(i){
 if(radio.cache?.i===i)return radio.cache.promise;
 const promise=fetch('music/'+songs[i][0]+'.mp3').then(res=>{if(!res.ok)throw Error('track');return res.arrayBuffer()})
 .then(bytes=>audio.decodeAudioData(bytes)).catch(()=>{if(radio.cache?.i===i)radio.cache=null;return null});
 radio.cache={i,promise};return promise
}
function retire(deck,length){
 if(!deck)return;
 let t=audio.currentTime;
 deck.s.onended=null;deck.g.gain.cancelScheduledValues(t);deck.g.gain.setValueAtTime(deck.g.gain.value,t);
 deck.g.gain.linearRampToValueAtTime(0,t+length);deck.s.stop(t+length+.01)
}
function leaveRadio(){
 radio.serial++;retire(radio.active,.19);radio.mode='off';radio.active=null;radio.waiting=null;radio.offset=0;radio.cache=null;radio.paused=false;
 songUI()
}
function freezeSong(){
 let a=radio.active,changing=!!radio.waiting;
 radio.serial++;radio.waiting=null;radio.paused=true;
 if(changing){radio.offset=0;retire(a,.075);radio.active=null}
 else if(a){
  radio.offset=max(0,audio.currentTime-a.began);
  radio.index=a.i;radio.cache={i:a.i,promise:Promise.resolve(a.s.buffer)};
  retire(a,.075);radio.active=null
 }
 songUI()
}
async function cueSong(index,mode='game',offset=0,fade=.75,tries=0){
 if(custom||!audio)return;
 let ticket=++radio.serial;
 radio.index=index;radio.mode=mode;radio.offset=offset;radio.waiting=ticket;radio.paused=false;
 if(!radio.bus){radio.bus=audio.createGain();radio.bus.gain.value=0;radio.bus.connect(musicBus)}
 songUI();mix();
 let b=await songBuffer(index);if(ticket!==radio.serial)return;
 radio.waiting=null;
 if(!b){
  if(tries+1<songs.length)return cueSong((index+1)%songs.length,mode,0,fade,tries+1);
  leaveRadio();mix();
  if(state==='game')notice('הפסקול לא נטען. לחצו על התו לניסיון חוזר');
  else if($('trackname'))$('trackname').textContent='לא ניתן לטעון את הקטע';
  return
 }
 let t=audio.currentTime,s=audio.createBufferSource(),g=audio.createGain();
 s.buffer=b;s.connect(g).connect(radio.bus);
 if(radio.active)retire(radio.active,fade);else fade=.12;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+fade);
 offset=cap(offset,0,b.duration-.1);s.start(t,offset);
 radio.active={s,g,i:index,began:t-offset};radio.showUntil=t+3.8;
 s.onended=()=>{if(radio.active?.s===s&&!radio.waiting)cueSong((index+1)%songs.length,mode)};
 songUI();mix()
}
function advanceSong(){
 if(custom)return;
 if(muted)soundOn();
 cueSong((radio.index+1)%songs.length)
}
function mixRadio(on){
 let active=radio.mode!=='off'&&!custom;
 if(radio.bus)radio.bus.gain.setTargetAtTime(!active||state==='pause'||state==='done'?0:(spoken?.26:1)*(on?.87:1),audio.currentTime,.13);
 $('nextSong').hidden=!on||!!custom;
 if(!active)return;
 if(state==='pause'||muted){
  if(!radio.paused)freezeSong();
  return
 }
 if(radio.paused){
  radio.paused=false;cueSong(radio.index,radio.mode,radio.offset);return
 }
 let a=radio.active;
 if(a&&on){
  if(!radio.shown){radio.shown=true;radio.showUntil=audio.currentTime+3.8}
  $('tune').hidden=audio.currentTime>radio.showUntil;
 }
 if(a&&!radio.waiting){
  let left=a.began+a.s.buffer.duration-audio.currentTime,next=(a.i+1)%songs.length;
  if(left<1.94)cueSong(next,radio.mode,0,1.64);
  else if(left<12&&radio.cache?.i!==next)songBuffer(next)
 }
}
function startRadio(){
 if(!audio||custom)return;
 radio.shown=false;
 if(muted){radio.index=defaultSong[chapter];radio.offset=0;radio.mode='game';radio.paused=true;return}
 cueSong(defaultSong[chapter],'game')
}
function songPicker(){
 return '<div id="album"><div class="albumHeader"><b>AYALON FM</b><span>04 TRACKS  •  05:27</span></div><div id="songList">'+songs.map(([file,title,genre,bpm,duration],i)=>'<button id="song'+i+'" aria-label="'+title+'"><em>▶</em><strong>'+title+'</strong><small>'+genre+' · '+bpm+'</small><span>'+duration+'</span></button>').join('')+'</div></div>'
}
function bindSongs(){
 for(let i=0;i<songs.length;i++)$('song'+i).onclick=()=>{
  if(muted)soundOn();
  if(custom)$('orig').onclick();
  cancelTalk();stopFX();
  if(radio.mode==='listen'&&radio.index===i){leaveRadio();mix();return}
  cueSong(i,'listen')
 };
 songUI()
}
$('nextSong').onclick=advanceSong;
