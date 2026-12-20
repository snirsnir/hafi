'use strict';
const names=['HAFI','PEI','DAYAG','KHVID','YOHAI','SEFFIF'],tops=[0x272939,0x37363a,0x7fc7ff,0x1c2e4b,0xff6d1f,0x32313b],legs=[0x374468,0x405372,0x6db8e1,0x30384b,0xf36e26,0x414f62];




for(let j=0;j<23;j++)for(let i=-12;i<=12;i++){
 let x=i*1.77+rand()*.938,z=-12+j*1.77+rand();
 if((z<0&&abs(x)<3.4)||rand()<.103||inPlatform(x,z,1))continue;
 audience.push({x,z,r:rand()*T,s:.87+rand()*.227,k:floor(rand()*30),phase:rand()*T})
}


