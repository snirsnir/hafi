'use strict';
let chapter=1,lanes=[51,56,61,66];const ground=z=>chapter!==1?0:cap((46-z)/16)*4,iron=0x52637a,concrete=0x9995a0,white=0xe3e8ff,coal=0x172033,yellow=-0xffc330,blue=-0x469aff,orange=-0xff6832;
const audience=[];
function fence(x,y,z,X,Y,Z){
 let n=Math.ceil(hypot(X-x,Z-z)/3);for(let j=0;j<=n;j++){
 let a=x+(X-x)*j/n,b=y+(Y-y)*j/n,c=z+(Z-z)*j/n;box(a,b+.64,c,.088,1.28,.088,iron)}
 for(let v of [.3,.73,1.19])rod(x,y+v,z,X,Y+v,Z,.054,v===1.19?0xd9e3fb:iron,5)
}


