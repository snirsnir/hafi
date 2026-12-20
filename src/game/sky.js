// In-game firework camera. Timing is tied to the game clock, including pause.
let skyMode='',skyYaw=0,skyTilt=1,skyEnter=0,skyFrom=0,skyPitch=0;
const popAt=1.43,returnAt=6.32,skyEnd=7.42;
const easeSky=t=>{t=cap(t);return t*t*(3-2*t)};
function closeSky(){
 if(!skyMode)return;
 skyMode='';clear();hud.className='ch'+chapter;$('padUI').hidden=true;player.run=0
}
function rocket(){
 if(!nearPad()){notice('התקרבו לעמדת השיגור המסומנת בצהוב');return}
 clear();selfie=false;tray.hidden=true;player.run=0;ring=0;skyMode='aim';skyEnter=sim;skyFrom=angle;skyPitch=pitch;
 skyYaw=0;skyTilt=1.02;hud.className='ch1 aiming';$('padUI').hidden=false;
 fxPlay('ding',.47,.83)
}
function shootSky(){
 if(skyMode!=='aim')return;
 clear();skyMode='flight';rocketAt=sim;initShell();hud.className='ch1 inFlight';$('padUI').hidden=true;
 cancelTalk();fxPlay('swish',1.32,.5)
}
$('shootSky').onclick=shootSky;$('backSky').onclick=closeSky;
function skyStep(dt){
 if(skyMode==='aim'){
  let yaw=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+stick[0];
  let up=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)+stick[1];
  skyYaw=cap(skyYaw+yaw*dt*1.02,-1.02,1.02);skyTilt=cap(skyTilt+up*dt*.53,.75,1.38);
  return
 }
 let t=sim-rocketAt;
 if(t>=popAt&&t-dt<popAt){
  launched=true;award(0,500);fxPlay('sky',1.47);fxPlay('snap',.79,.59);fxPlay('hit',.74,.54)
 }
 if(t>=popAt+.62&&t-dt<popAt+.62)speakClip('rally');
 if(t>=returnAt&&t-dt<returnAt)guideTo(0,30);
 if(t>=skyEnd){
  closeSky();guideTo(0,30);notice('השיגור הצליח! הדרך לאיילון פתוחה  +500',2.35);sync()
 }
}
function skyPoint(d,offset=0){
 // Above the guide the shell climbs clear of the rooftops, even on a low shot.
 let rise=skyTilt+max(0,.96-skyTilt)*easeSky((d-7)/33);
 let f=d*cos(rise);
 return [padX+sin(skyYaw)*f+offset*cos(skyYaw),5.45+sin(rise)*d,padZ+cos(skyYaw)*f-offset*sin(skyYaw)]
}
function drawLauncher(){
 let left=skyPoint(0,-.39),right=skyPoint(0,.39);
 rod(padX,4.02,padZ,padX,4.21,padZ,.84,iron,16);
 rod(padX,4.21,padZ,padX,4.27,padZ,.71,yellow,16);
 rod(padX,4.27,padZ,padX,4.82,padZ,.41,coal,12);
 for(let q of [-1,1]){
  let a=skyPoint(0,.346*q);
  rod(a[0],4.49,a[2],...a,.085,iron,8);
  orb(...a,.143,.143,.143,yellow,9,6);
  rod(...skyPoint(-.58,.233*q),...skyPoint(.96,.233*q),.04,iron,7);
  for(let v of [-1,1])rod(padX+.67*q,4.1,padZ+.67*v,padX,4.79,padZ,.067,iron)
 }
 rod(...left,...right,.089,black);
 rod(...skyPoint(-.64),...skyPoint(.64),.204,0x374d6b,14);
 for(let u of [-.58,-.4,.42,.58])rod(...skyPoint(u),...skyPoint(u+.065),.212,u<0?iron:yellow,14);
 if(skyMode!=='flight'){
  rod(...skyPoint(.67),...skyPoint(1.38),.157,-0xdd331c,12);
  for(let u of [.73,1.05,1.27])rod(...skyPoint(u),...skyPoint(u+.09),.159,-0xffe5a6,12);
  rod(...skyPoint(1.39),...skyPoint(1.82),.228,orange,13,.008);
  glow(...skyPoint(1.8),.74,'255,109,20',.7)
 }
 light(padX,padZ,4,4,44,28,4);flush()
}
function skyDistance(u){return 1.58+39*(.51*u+.49*u*u)}
function skyDraw(){
 const fired=skyMode==='flight',t=fired?sim-rocketAt:0,u=cap(t/popAt),v=t-popAt;
 const blend=easeSky((sim-skyEnter)/.47)*(1-easeSky((t-returnAt)/(skyEnd-returnAt)));
 const [x,y,z]=skyPoint(skyDistance(u)),eyeY=5.02+4.5*easeSky((u-.35)/.65),eyeZ=padZ-3.5;
 const glide=easeSky(v/4.95);
 const eyeX=padX+1.65*glide*cos(skyYaw);
 const target=atan2(x-eyeX,z-eyeZ),up=atan2(y-eyeY,hypot(x-eyeX,z-eyeZ));
 const track=easeSky(u*1.96);
 const shake=fired&&v>=0?.024*Math.exp(-v*6):0;
 const view=skyYaw*.37*(1-track)+target*track+shake*sin(v*91);
 const elevation=(.37+(skyTilt-1)*.255)*(1-track)+(up-.055*glide)*track+shake*cos(v*76);
 const a=t>=returnAt?angle:skyFrom,b=t>=returnAt?pitch:skyPitch;
 const delta=atan2(sin(view-a),cos(view-a)),r=a+delta*blend,p=b+(elevation-b)*blend;
 sy=sin(r);cc=cos(r);sp=sin(p);cp=cos(p);
 let dist=w/h<.78?5.18:4.58;
 ex=(player.x-dist*sin(a))*(1-blend)+eyeX*blend;
 ez=(player.z-dist*cos(a))*(1-blend)+eyeZ*blend;
 ey=(5.72-dist*sin(b))*(1-blend)+eyeY*blend;
 begin();labels=[];
 if(p<1.02){street();stageDraw();crowd();if(blend<.3){actor(player,true);for(let o of group)actor(o)}}
 if(!launched)drawRoad();
 if(fired&&v<0){
  let d=skyDistance(u);
  rod(...skyPoint(d-.75),...skyPoint(d),.108,-0xffaa22,8,.053);
  glow(x,y,z,1.36,'255,182,55',.84)
 }
 flush();finish();
 if(fired)skyBurst(u,v);else aimGuide()
}
function aimGuide(){
 let [x,y]=project(...skyPoint(3.95)),k=cap(min(w,h)*.037,12,31);
 G.save();G.globalCompositeOperation='lighter';
 for(let i=0;i<18;i++){
  let [u,v]=project(...skyPoint(1.96+((i+sim*3)%18)*.265));
  G.fillStyle=i<8?'#ffd339':'#ffe9bd';G.globalAlpha=.8;G.beginPath();G.arc(u,v,max(1,k*.087),0,T);G.fill()
 }
 G.restore();G.save();G.translate(x,y);
 G.strokeStyle='#ffcf30';G.lineWidth=max(1.5,k*.11);G.shadowColor='#0b1227';G.shadowBlur=5;
 for(let i=0;i<4;i++){G.rotate(PI/2);G.beginPath();G.arc(0,0,k,.21,1.36);G.stroke();G.beginPath();G.moveTo(.76*k,0);G.lineTo(1.46*k,0);G.stroke()}
 G.fillStyle='white';G.fillRect(-2,-2,4,4);G.restore()
}
// Use the glyphs only to sample destinations. The mask never goes to the screen.
const skySeeds=(()=>{
 const mask=make(860,150),ink=mask.getContext('2d');
 ink.font='900 112px "DejaVu Sans", Arial';
 ink.textAlign='center';ink.direction='rtl';
 ink.fillText('ממשלת ההונאה!!',430,110,838);
 const alpha=ink.getImageData(0,0,860,150).data,sites=[];
 let n=48313;
 const noise=()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296);
 let xmin=860,xmax=0,ymin=150,ymax=0;
 for(let j=0;j<150;j+=4){
  for(let i=(j%8?2:0);i<860;i+=4.5){
   let x=i+noise()*2.6-1.3,y=j+noise()*2.6-1.3;
   if(x<0||x>=860||y<0||y>=150||alpha[(floor(y)*860+floor(x))*4+3]<88)continue;
   xmin=min(xmin,x);xmax=max(xmax,x);ymin=min(ymin,y);ymax=max(ymax,y);
   sites.push({x,y})
  }
 }
 for(let s of sites){
  s.x-=(xmin+xmax)/2;s.y=(ymin+ymax)/2-s.y;
  // An expanding shell settles in a wave from right to left.
  let a=noise()*T,r=78+noise()*204;
  s.dx=cos(a)*r;s.dy=sin(a)*r*.77;s.dz=(noise()-.5)*285;
  s.depth=(noise()-.5)*13+18*(s.x/420)**2;
  s.arrival=1.15-.00082*s.x+noise()*.32;
  s.fall=3.14+noise()*.79;s.life=.8+noise()*.66;
  s.phase=noise()*T;s.wind=noise()*74-23;s.gravity=62+noise()*126;
  s.size=.66+.74*noise();s.tint=noise()<.14?2:noise()<.34?1:0;
 }
 return sites
})();
const emberLight=['255,151,28','255,74,10','255,222,119'].map(rgb=>{
 const c=make(48,48),g=c.getContext('2d');
 halo(g,24,24,24,rgb,.45);halo(g,24,24,11,rgb,.86);
 g.fillStyle='#fff5c6';g.beginPath();g.arc(24,24,5.4,0,T);g.fill();
 return c
});
let shell;
function initShell(){
 const [x,y,z]=skyPoint(skyDistance(1)),a=atan2(x-padX,z-padZ+3.5);
 const range=hypot(x-padX,z-padZ+3.5),b=atan2(y-9.52,range);
 const scale=hypot(range,y-9.52)*min(w*.853,h*1.56)/(F*850);
 // Fix the explosion and the three local axes in world space when fired.
 shell={x,y,z,scale,stretch:cap(1.67*h/w,1,1.43),sa:sin(a),ca:cos(a),sb:sin(b),cb:cos(b)}
}
function projectEmber(s,t){
 let {x,y,z,scale,stretch,sa,ca,sb,cb}=shell;
 let travel=1-Math.exp(-t*5.8),join=easeSky((t-.23)/(s.arrival-.23));
 let scatter=travel*(1-join),drop=max(0,t-s.fall),phase=t*3+s.phase;
 let right=scale*(s.dx*scatter+join*(s.x+sin(phase)*1.16+2.7*t)+s.wind*drop);
 let lift=scale*(s.dy*scatter+join*(stretch*s.y+cos(phase)*1.1+13-2.65*t*t)-s.gravity*drop*drop);
 let depth=scale*(s.dz*scatter+s.depth*join+drop*s.wind*.62);
 let along=depth*cb-lift*sb;
 return project(x+right*ca+along*sa,y+lift*cb+depth*sb,z-right*sa+along*ca)
}
function drawEmbers(v){
 if(v<0||v>5.4)return;
 const size=cap(shell.scale*F/hypot(shell.x-ex,shell.y-ey,shell.z-ez),.38,2.5);
 G.save();G.globalCompositeOperation='lighter';
 G.lineWidth=max(.6,size*.88);G.strokeStyle='#ffac4c';G.lineCap='round';
 for(let s of skySeeds){
  let age=v-s.fall;
  if(age>=s.life)continue;
  let [X,Y,d]=projectEmber(s,v);
  if(d<1||X<0||X>w-1||Y<0||Y>h-1)continue;
  let hot=.78+.22*sin(v*13+s.phase*7)+.12*sin(v*29+s.phase);
  let strength=(.29+.71*easeSky((v-.35)/(s.arrival-.35)))*(1-easeSky(age/s.life));
  let bright=cap(hot*strength);
  if(v<s.arrival||age>0){
   let [U,V]=projectEmber(s,max(0,v-.044));
   if((X-U)**2+(Y-V)**2>1.7){
    G.globalAlpha=bright*.72;
    G.beginPath();G.moveTo(U,V);G.lineTo(X,Y);G.stroke()
   }
  }
  let rad=(.85+size*4.32)*s.size*(.84+.21*hot);
  G.globalAlpha=bright;
  G.drawImage(emberLight[age>.28?1:s.tint],X-rad,Y-rad,2*rad,2*rad);
  if(hot>1.06&&s.size>1.17){
   G.globalAlpha=bright*.68;G.fillStyle='#fff2b8';
   G.fillRect(X-rad,Y-.48,2*rad,.96);G.fillRect(X-.48,Y-rad*1.6,.96,3.2*rad)
  }
 }
 G.restore()
}
function skyBurst(u,v){
 let [x,y]=project(...skyPoint(skyDistance(u)));
 if(v>2.8){drawEmbers(v);return}
 G.save();G.globalCompositeOperation='lighter';
 // Each trailing point is projected from the actual path as the camera turns.
 if(v<.56){
  let prev=[x,y];G.globalAlpha=cap(1-max(0,v)/.56);
  for(let i=1;i<68;i++){
   let k=cap(u-i*.008),[X,Y,d]=project(...skyPoint(skyDistance(k)));
   if(k<=0||d<.1)break;
   G.strokeStyle='rgba(255,157,39,'+(.92-i*.013)+')';G.lineWidth=max(1,7-i*.094);
   G.beginPath();G.moveTo(...prev);G.lineTo(X,Y);G.stroke();prev=[X,Y];
   G.fillStyle=i%2?'#ffb635':'#ffe89f';G.fillRect(X+sin(741*k)*i*.32,Y+i*.24,2,3)
  }
  halo(G,x,y,52,'255,180,61',1);halo(G,x,y,18,'255,245,152',1)
 }
 if(v<0){G.restore();return}
 let unit=min(w*.54,h*.7);
 G.globalAlpha=1;G.fillStyle='rgba(255,229,183,'+(.73*Math.exp(-v*13))+')';G.fillRect(0,0,w,h);
 halo(G,x,y,unit*1.14,'243,93,16',.62*Math.exp(-v*1.85));

 let hues=['#ffe4a1','#f99127','#ff5034','#67c2ff','#fff7da'];
 for(let i=0;i<335;i++){
  let a=i*2.39996,r=unit*(.47+.54*(.5+.5*cos(i*88))),speed=1.85+.55*sin(i*36),life=2.11+1.06*sin(i*65);
  if(v>=life)continue;
  let d=r*(1-Math.exp(-speed*v)),e=r*(1-Math.exp(-speed*max(0,v-.063)));
  let X=x+d*cos(a),Y=y+d*sin(a)*.85+unit*.114*v*v;
  G.globalAlpha=cap(1-v/life)*(.73+.27*sin(i+v*12));
  G.strokeStyle=hues[i%5];G.lineWidth=i%7===0?2.42:1.31;
  G.beginPath();G.moveTo(x+e*cos(a),y+e*sin(a)*.85+unit*.114*(v-.063)**2);G.lineTo(X,Y);G.stroke();
  G.fillStyle='#fff3ca';G.fillRect(X-1,Y-1,2,2)
 }
 G.restore();drawEmbers(v)
}
