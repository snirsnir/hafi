const titles=['','מקפלן לאיילון','CAPTURE THE FLAG','הזירה','חוצים את הרחבה','המרדף האחרון'];
const briefs=['','עברו מימין לבמה אל המשגר הצהוב. לחצו על כיוון (R), כוונו את הזיקוק בגרירה או בחצים ולחצו שוב על R לשיגור. באיילון יתחילו שתי דקות לצבירת 6,000 נקודות.','הביאו שלושה דגלים אדומים לבסיס הכחול או הובילו בתום הזמן. אש או כיתור בידי שלושה יריבים עולים בניסיון. היזהרו מהמחסומים.','נצחו בשני סיבובים. נסו אגרוף כפול ואז בעיטה גבוהה. הגנה ממש לפני פגיעה הודפת את היריב. אפרקאט שובר הגנה ממושכת.','התחמקו מהמים וקפצו מעל הכלבים. סימון אדום מזהיר מפני כדורי גומי. הגיעו לסיום לפני שאוזלים החיים או שמד הרטיבות מתמלא.','מפגיני ימין עוצרים שיירת בכירים. המשטרה מתקרבת! עלו על כלי הרכב. היעזרו במראה האחורית, צאו מעיגולי הפגיעה של המסוקים וחפשו רמפות בעפר.'];
const actionNames=[[],['אבן','מדורה','מגפון','שיגור','עשן'],['תיוג','זינוק','מגפון'],['אגרוף','בעיטה','קפיצה','אפרקאט','הגנה'],['התחמקות','','קפיצה'],['טורבו','','עלייה']];
const icons=[[],['stone','flame','sound','burst','cloud'],['people','dash','sound'],['burst','dash','play','flame','people'],['dash','','play'],['dash','','play']];
let opened=unlocked?2:1,selected=false,fighter=0,rival=0,ride=0;
const team=['אוהד · חפי','פיי','אריאל · דייג','כבידו','יוחאי','ספי'],rivales=['הנואם','האלוף','המגיש','הנשיא','השופטת'],rides=['רכב','אופניים','קורקינט'];
try{opened=cap(max(opened,+localStorage.getItem('hafi_chapter')||1),1,5)}catch{}
function refreshChapters(){$('ch2').hidden=opened<2;$('ch2').textContent='CHAPTER '+opened;$('ch2').onclick=()=>loadChapter(opened)}
refreshChapters();
$('chapters').onclick=()=>{
 const types=['','הפגנה','תפוס את הדגל','קרב','התחמקות','בריחה'];
 menu('<h2>בחירת פרק</h2>'+titles.slice(1).map((t,i)=>'<button class="chapterRow" id="row'+(i+1)+'"><b>0'+(i+1)+'</b><bdi>'+t+'</bdi><small>'+types[i+1]+'</small></button>').join(''),[['חזרה',home]]);
 for(let i=1;i<titles.length;i++)$('row'+i).onclick=()=>{panel.close();loadChapter(i)}
};
function selectFighters(){
 function drawList(arr,enemy){return '<div class="portraits">'+arr.map((n,i)=>'<button class="pickface" id="pick'+(enemy?'r':'p')+i+'"><span class="face '+(enemy?'r':'f')+i+'"></span>'+n+'</button>').join('')+'</div>'}
 menu('<h2>בחרו לוחם</h2>'+drawList(team,false)+'<h3>מול מי נלחמים?</h3>'+drawList(rivales,true)+'<p>קרב ארקייד בדיוני · הראשון לשני ניצחונות</p>',[['לזירה',()=>{selected=true;loadChapter(3)}],['חזרה',home]]);
 function mark(){for(let i=0;i<11;i++){let b=$('pick'+(i>=6?'r'+(i-6):'p'+i));b.setAttribute('aria-pressed',i<6?i===fighter:i-6===rival);b.onclick=()=>{if(i<6)fighter=i;else rival=i-6;fxPlay('ding',.4);mark()}}}mark()
}
function selectRide(){
 menu('<h2>איך בורחים?</h2><p>בחרו כלי למרדף מהרחוב ועד לרמפות בחול.</p>'+rides.map((v,i)=>'<button class="chapterRow" id="ride'+i+'"><b>0'+(i+1)+'</b>'+v+'<small>'+['מהיר וכבד','אחיזה בבוץ','זריז בפניות'][i]+'</small></button>').join(''),[['חזרה',home]]);
 rides.forEach((v,i)=>$('ride'+i).onclick=()=>{ride=i;selected=true;panel.close();loadChapter(5)})
}
function guide(){
 const tips=['','תנועה עם WASD או הג׳ויסטיק. Shift לריצה וגרירה לסיבוב. רווח למגפון, R לכיוון ושוב לשיגור. בכביש R לחזיז שמרחיק פרשים. Q לאבן, E למדורה, G לעשן. לחצו F להוספת חברים. כל שניית חסימה מוסיפה נקודות.','Q לתיוג קרוב, E לזינוק ורווח לגל הדיפה. החבר הראשון מגן על הדגל שלכם. המצלמה מסתובבת בחטיפה.','A ו־D לתנועה, Q לאגרוף, E לבעיטה, רווח לקפיצה ו־G להגנה. R לאפרקאט או להפלה בסיום. למטה ובעיטה לבעיטה נמוכה, קפיצה ואז אגרוף או בעיטה להתקפה באוויר.','A ו־D או הג׳ויסטיק לתזוזה לצדדים. Q להתחמקות לכיוון התנועה, רווח לקפיצה מעל מחסום.','רווח לעלייה, A ו־D לפנייה ו־Q לטורבו. פגיעה במחסום או ירידה לשוליים מקרבות את המשטרה.'];
 return '<h2>איך משחקים?</h2><p>לחצו על התו או על M כדי לעבור לשיר הבא.</p>'+(state==='pause'?[chapter]:[1,2,3,4,5]).map(n=>'<p><b style="color:#ffcf35">'+n+' · '+titles[n]+'</b><br>'+briefs[n]+' '+tips[n]+'</p>').join('')
}
function setupCampaign(){
 $('hud').className='ch'+chapter;$('meters').hidden=chapter<3;$('map').hidden=$('squad').hidden=$('target').hidden=chapter>2;
 $('hint').textContent=chapter<3?'WASD · תנועה   Shift · ריצה   גרירה · מבט':'A / D   ·   תנועה לצדדים';
 $('closeup').className='face f'+(chapter>2?fighter:0);$('closeup').disabled=chapter>=3;
 if(chapter===3)resetFight();if(chapter>=4)resetRace()
}
function setAction(n,text){
 let b=$(controls[n]);b.childNodes?.forEach(a=>{if(a.nodeType===3)a.textContent=text+' '})
}
function meter(t,gain,color){return '<div class="bar"><b style="background:'+color+';width:'+cap(gain)*100+'%"></b><span>'+t+'</span></div>'}
function syncCampaign(){
 $('zone').textContent=titles[chapter];
 if(chapter===3){
 $('job').textContent='סיבוב '+(duel.round)+' · '+duel.wins+' מול '+duel.losses;
 $('meters').innerHTML=meter(team[fighter]+'  '+duel.a.hp+' / 220',duel.a.hp/duel.a.maxHP,'#145ec8')+meter(rivales[rival]+'  '+duel.b.hp+' / 240',duel.b.hp/duel.b.maxHP,'#bd283c');
 $('cracker').classList?.toggle?.('lit',duel.mode==='finish')
 }else{
 $('job').textContent=chapter===4?'עוד '+Math.ceil(max(0,race.end-player.z))+' מ׳ לקו הסיום':!race.started?'רווח לעלייה · '+rides[ride]:race.dirt?'דרך העפר · חפשו רמפות':'עקבו אחרי החץ';
 $('meters').innerHTML=meter(chapter===4?'רטיבות '+Math.ceil(race.wet)+'%':'פער מהמשטרה '+Math.ceil(race.gap)+' מ׳',chapter===4?race.wet/100:race.gap/42,chapter===4?(race.wet>70?'#db3344':'#0084d6'):'#b94429')+(chapter===4?meter('חיים '+race.hp,race.hp/100,race.hp<=30?'#da4425':'#159663'):meter('עוד '+Math.ceil(max(0,race.end-player.z))+' מ׳',player.z/race.end,'#159663'))
 }
 for(let [i,id] of controls.entries())if(!$(id).hidden){$(id).querySelector('i').style.width=cap(cooldown[i]/([0,0,0,[.3,.5,.84,1.9,1.16],[2.5,0,1.1],[4,0,1]][chapter][i]||1))*100+'%';$(id).style.opacity=cooldown[i]>0?'.64':'1'}
}
let won=false;
function endGame(res){
 state='done';leaveRadio();stopFX();cancelTalk();let win=won=res??(chapter===1?score>=threshold:captures>redScore);
 let saved='hafi_best'+chapter;best=score;
 if(win){opened=max(opened,min(5,chapter+1));unlocked=true}
 try{best=max(score,+localStorage.getItem(saved)||0);localStorage.setItem(saved,best);localStorage.setItem('hafi_chapter',opened);if(unlocked)localStorage.setItem('hafi_open','yes')}catch{}
 fxPlay(win?'cheer':'buzz');speakClip(win?(chapter===5?'ending':'win'):'loss');
 let title=chapter===1?win?'היעד הושג!':'חסרות '+(threshold-score)+' נקודות':chapter===2?(strikes>=3?'אזלו הניסיונות':captures===redScore?'תיקו':win?'הדגל שלנו!':'האדומים ניצחו'):chapter===3?(win?'ניצחון בזירה!':'הקרב הוכרע')+' · '+duel.wins+' מול '+duel.losses:chapter===4?win?'עברתם את הרחבה!':race.hp<=0?'אזלו החיים':race.wet>=100?'נרטבתם לגמרי':'נגמר הזמן':win?'הצלחת במשימה!':'המשטרה השיגה אותך';
 let t='<h2>'+title+'</h2><div class="num">'+score.toLocaleString('en-US')+'</div><p>שיא במכשיר הזה · '+best.toLocaleString('en-US')+'</p>';
 if(chapter<3)(chapter===1?['קפלן והירידה','אבנים','מדורות','מכוניות שנעצרו ('+(points[3]/100)+')','חברים','משך החסימה','מפגשים עם פרשים','חזיזים','עשן']:['דגלים שהבאתם ('+captures+')','דגלים שהוחזרו','תיוגים','לקיחת דגל','חברים']).forEach((s,i)=>t+='<div class="line">'+s+'<b>'+points[i]+'</b></div>');
 if(chapter===5&&win)return finale();
 menu(t,[[win?'CHAPTER '+(chapter+1):'עוד ניסיון',()=>loadChapter(chapter+(win?1:0))],['לתפריט',home]])
}
function finale(){
 hud.hidden=true;$('pauseGame').hidden=true;
 for(let i=0;i<68&&$('ending').children.length<69;i++){let conf=document.createElement('i');conf.style.cssText='left:'+rand()*100+'%;animation-delay:-'+rand()*4+'s;animation-duration:'+(1.7+rand()*2.6)+'s';$('ending').append(conf)}
 $('ending').hidden=false;$('ending').onclick=()=>{$('ending').hidden=true;home()};fxPlay('sky');
 $('ending').querySelector('button').focus()
}
