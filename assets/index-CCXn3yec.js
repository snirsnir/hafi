var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,ee=1030,te=1031,ne=1033,j=33776,re=33777,M=33778,ie=33779,ae=35840,oe=35841,se=35842,ce=35843,le=36196,N=37492,P=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,F=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,I=2300,st=2301,L=2302,ct=2303,R=2400,lt=2401,z=2402,B=3200,ut=`srgb`,dt=`srgb-linear`,ft=`linear`,pt=`srgb`,mt=7680,ht=35044,gt=35048,_t=2e3;function vt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function yt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function xt(){let e=bt(`canvas`);return e.style.display=`block`,e}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Tt(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Et(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function en(...e){let t=e.join(` `);t in St||(St[t]=!0,Tt(...e))}function tn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},an=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),on=Math.PI/180,sn=180/Math.PI;function cn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+`-`+an[t&255]+an[t>>8&255]+`-`+an[t>>16&15|64]+an[t>>24&255]+`-`+an[n&63|128]+an[n>>8&255]+`-`+an[n>>16&255]+an[n>>24&255]+an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function ln(e,t){return(e%t+t)%t}function un(e,t,n){return(1-n)*e+n*t}function dn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function fn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function pn(e,t){if(t.constructor===Float32Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mn(e,t){if(t.constructor===Float32Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Tt(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new U,_n=new hn,vn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return en(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yn.makeScale(e,t)),this}rotate(e){return en(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yn.makeRotation(-e)),this}translate(e,t){return en(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yn=new vn,bn=new vn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xn=new vn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sn=function(){let e={enabled:!0,workingColorSpace:dt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ft:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[dt]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),e}();function Cn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Tn,En=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tn===void 0&&(Tn=bt(`canvas`)),Tn.width=e.width,Tn.height=e.height;let t=Tn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Tn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Cn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Cn(t[e]/255)*255):t[e]=Cn(t[e]);return{data:t,width:e.width,height:e.height}}return Tt(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},er=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nr(r[t].image)):e.push(nr(r[t]))}else e=nr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?En.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Tt(`Texture: Unable to serialize Texture.`),{})}var rr=0,ir=new U,ar=class e extends rn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=cn(),this.name=``,this.source=new tr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Tt(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ar.DEFAULT_IMAGE=null,ar.DEFAULT_MAPPING=300,ar.DEFAULT_ANISOTROPY=1;var or=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new or(0,0,e,t),this.scissorTest=!1,this.viewport=new or(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ar({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cr=class extends sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends ar{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ur=class extends ar{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},dr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*k+c*ne,i[4]=a*S+o*E+s*A+c*j,i[8]=a*C+o*D+s*ee+c*re,i[12]=a*w+o*O+s*te+c*M,i[1]=l*x+u*T+d*k+f*ne,i[5]=l*S+u*E+d*A+f*j,i[9]=l*C+u*D+d*ee+f*re,i[13]=l*w+u*O+d*te+f*M,i[2]=p*x+m*T+h*k+g*ne,i[6]=p*S+m*E+h*A+g*j,i[10]=p*C+m*D+h*ee+g*re,i[14]=p*w+m*O+h*te+g*M,i[3]=_*x+v*T+y*k+b*ne,i[7]=_*S+v*E+y*A+b*j,i[11]=_*C+v*D+y*ee+b*re,i[15]=_*w+v*O+y*te+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new U,pr=new dr,mr=new U(0,0,0),hr=new U(1,1,1),gr=new U,_r=new U,vr=new U,yr=new dr,br=new hn,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Tt(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new U,Tr=new hn,Er=new dr,ei=new U,ti=new U,ni=new U,ri=new hn,ii=new U(1,0,0),ai=new U(0,1,0),oi=new U(0,0,1),si={type:`added`},ci={type:`removed`},li={type:`childadded`,child:null},ui={type:`childremoved`,child:null},di=class e extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=cn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new xr,r=new hn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dr},normalMatrix:{value:new vn}}),this.matrix=new dr,this.matrixWorld=new dr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ii,e)}rotateY(e){return this.rotateOnAxis(ai,e)}rotateZ(e){return this.rotateOnAxis(oi,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ii,e)}translateY(e){return this.translateOnAxis(ai,e)}translateZ(e){return this.translateOnAxis(oi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(ti,ei,this.up):Er.lookAt(ei,ti,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Et(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null):Et(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,ni),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,ri,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};di.DEFAULT_UP=new U(0,1,0),di.DEFAULT_MATRIX_AUTO_UPDATE=!0,di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var yi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Sn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Sn.workingColorSpace){if(e=ln(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return Sn.colorSpaceToWorking(this,r),this}setStyle(e,t=ut){function n(t){t!==void 0&&parseFloat(t)<1&&Tt(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Tt(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Tt(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=hi[e.toLowerCase()];return n===void 0?Tt(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Sn.workingToColorSpace(bi.copy(this),e),Math.round(V(bi.r*255,0,255))*65536+Math.round(V(bi.g*255,0,255))*256+Math.round(V(bi.b*255,0,255))}getHexString(e=ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Sn.workingColorSpace){Sn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Sn.workingColorSpace){return Sn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=ut){Sn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i);let n=un(gi.h,_i.h,t),r=un(gi.s,_i.s,t),i=un(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new yi;yi.NAMES=hi;var xi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new U,ea=new U,ta=new U,na=new U,ra=new U,ia=new U,aa=new or,oa=new or,sa=new or,ca=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return!Ca(t,pa,ma,ha,ba)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,pa,ma,ha,ba))?!1:(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],Ca(t,pa,ma,ha,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new U,new U,new U,new U,new U,new U,new U,new U],da=new U,fa=new la,pa=new U,ma=new U,ha=new U,ga=new U,_a=new U,va=new U,ya=new U,ba=new U,xa=new U,Sa=new U;function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new U,Ta=new H,Ea=0,eo=class extends rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ht,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:fn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.round(e*t)}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},ro=new la,io=new U,ao=new U,oo=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ro.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(io,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ao)),this.expandByPoint(io.copy(e.center).sub(ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},so=0,co=new dr,lo=new di,uo=new U,G=new la,fo=new la,po=new U,mo=class e extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:so++}),this.uuid=cn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(vt(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new vn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return co.makeRotationFromQuaternion(e),this.applyMatrix4(co),this}rotateX(e){return co.makeRotationX(e),this.applyMatrix4(co),this}rotateY(e){return co.makeRotationY(e),this.applyMatrix4(co),this}rotateZ(e){return co.makeRotationZ(e),this.applyMatrix4(co),this}translate(e,t,n){return co.makeTranslation(e,t,n),this.applyMatrix4(co),this}scale(e,t,n){return co.makeScale(e,t,n),this.applyMatrix4(co),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Tt(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Et(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];G.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,G.min),this.boundingBox.expandByPoint(po),po.addVectors(this.boundingBox.max,G.max),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(G.min),this.boundingBox.expandByPoint(G.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Et(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(G.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(G.min,fo.min),G.expandByPoint(po),po.addVectors(G.max,fo.max),G.expandByPoint(po)):(G.expandByPoint(fo.min),G.expandByPoint(fo.max))}G.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(uo.fromBufferAttribute(e,t),po.add(uo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Et(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return Tt(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ht,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=go(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=go(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function go(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=cn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var _o=new U,vo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:fn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix4(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyNormalMatrix(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.transformDirection(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ct(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new eo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ct(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.round(e*t)}},yo=new U,bo=new U,xo=new vn,So=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yo.subVectors(n,t).cross(bo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xo.getNormalMatrix(e),r=this.coplanarPoint(yo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Co=0,wo=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=cn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mt,this.stencilZFail=mt,this.stencilZPass=mt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Tt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Tt(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new So().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},To=new U,Eo=new U,es=new U,ts=new U,ns=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,To)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=To.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(To.copy(this.origin).addScaledVector(this.direction,t),To.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Eo.copy(e).add(t).multiplyScalar(.5),es.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Eo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(es),o=ts.dot(this.direction),s=-ts.dot(es),c=ts.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Eo).addScaledVector(es,d),f}intersectSphere(e,t){if(e.radius<0)return null;To.subVectors(e.center,this.origin);let n=To.dot(this.direction),r=To.dot(To)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,To)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,ne;if(y>=b&&y>=x?(w=s,D=u,A=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let j=S/w,re=C/w,M=1/w,ie=T-j*D,ae=E-re*D,oe=O-j*A,se=k-re*A,ce=ee-j*ne,le=te-re*ne,N=ce*se-le*oe,P=ie*le-ae*ce,ue=oe*ae-se*ie;if(r){if(N<0||P<0||ue<0)return null}else if((N<0||P<0||ue<0)&&(N>0||P>0||ue>0))return null;let de=N+P+ue;if(de===0)return null;let fe=M*(N*D+P*A+ue*ne);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends wo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new yi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},is=new dr,as=new ns,os=new oo,ss=new U,cs=new U,ls=new U,us=new U,ds=new U,fs=new U,ps=new U,ms=new U,hs=class extends di{constructor(e=new mo,t=new rs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){fs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ds.fromBufferAttribute(s,e),a?fs.addScaledVector(ds,r):fs.addScaledVector(ds.sub(t),r))}t.add(fs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere),os.applyMatrix4(i),as.copy(e.ray).recast(e.near),os.containsPoint(as.origin)===!1&&(as.intersectSphere(os,ss)===null||as.origin.distanceToSquared(ss)>(e.far-e.near)**2)||(is.copy(i).invert(),as.copy(e.ray).applyMatrix4(is),(n.boundingBox===null||as.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_s(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_s(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_s(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_s(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gs(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ms.copy(s),ms.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ms);return c<n.near||c>n.far?null:{distance:c,point:ms.clone(),object:e}}function _s(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,cs),e.getVertexPosition(c,ls),e.getVertexPosition(l,us);let u=gs(e,t,n,r,cs,ls,us,ps);if(u){let e=new U;ca.getBarycoord(ps,cs,ls,us,e),i&&(u.uv=ca.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=ca.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=ca.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};ca.getNormal(cs,ls,us,t.normal),u.face=t,u.barycoord=e}return u}var vs=class extends ar{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},K=class extends eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ys=new dr,bs=new dr,xs=[],Ss=new la,Cs=new dr,ws=new hs,Ts=new oo,Es=class extends hs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new K(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cs)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new la),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),Ss.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(Ss)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),Ts.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(Ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),e.ray.intersectsSphere(Ts)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ys),bs.multiplyMatrices(n,ys),ws.matrixWorld=bs,ws.raycast(e,xs);for(let e=0,n=xs.length;e<n;e++){let n=xs[e];n.instanceId=i,n.object=this,t.push(n)}xs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new K(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ec=new oo,tc=new H(.5,.5),nc=new U,rc=class{constructor(e=new So,t=new So,n=new So,r=new So,i=new So,a=new So){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ec.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ec.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ec)}intersectsSprite(e){return ec.center.set(0,0,0),ec.radius=.7071067811865476+tc.distanceTo(e.center),ec.applyMatrix4(e.matrixWorld),this.intersectsSphere(ec)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nc.x=r.normal.x>0?e.max.x:e.min.x,nc.y=r.normal.y>0?e.max.y:e.min.y,nc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ic=new dr,ac=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ic.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rc),n[e].setFromProjectionMatrix(ic,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},oc=class extends ar{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sc=class extends ar{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cc=class extends ar{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lc=class extends cc{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},uc=class extends ar{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dc=class e extends mo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fc=class e extends mo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pc=class e extends mo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mc=class e extends mo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},hc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Tt(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new dr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gc=class extends hc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_c=class extends gc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function vc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var yc=new U,bc=new U,xc=new vc,Sc=new vc,Cc=new vc,wc=class extends hc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(bc.subVectors(r[0],r[1]).add(r[0]),c=bc);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(yc.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=yc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),xc.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Sc.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Cc.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(xc.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Sc.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Cc.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(xc.calc(s),Sc.calc(s),Cc.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tc(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ec(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function el(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var tl=class extends hc{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(el(e,r.x,i.x,a.x,o.x),el(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends hc{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(el(e,r.x,i.x,a.x,o.x),el(e,r.y,i.y,a.y,o.y),el(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rl=class extends hc{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends hc{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends hc{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ec(e,r.x,i.x,a.x),Ec(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},q=class extends hc{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ec(e,r.x,i.x,a.x),Ec(e,r.y,i.y,a.y),Ec(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends hc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Tc(o,s.x,c.x,l.x,u.x),Tc(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},sl=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:wc,CubicBezierCurve:tl,CubicBezierCurve3:nl,EllipseCurve:gc,LineCurve:rl,LineCurve3:il,QuadraticBezierCurve:al,QuadraticBezierCurve3:q,SplineCurve:ol}),cl=class extends hc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new sl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new sl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ll=class extends cl{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rl(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new al(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new tl(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ol([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new gc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ul=class extends ll{constructor(e){super(e),this.uuid=cn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ll().fromJSON(n))}return this}};function dl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=fl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Y(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ml(a,o,n,s,c,l,0),o}function fl(e,t,n,r,i){let a;if(i===pu(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=uu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=uu(i/r|0,e[i],e[i+1],a);return a&&ru(a,a.next)&&(du(a),a=a.next),a}function pl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ru(n,n.next)||nu(n.prev,n,n.next)===0)){if(du(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ml(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Sl(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?J(e,r,i,a):hl(e))t.push(c.i,e.i,l.i),du(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gl(pl(e),t),ml(e,t,n,r,i,a,2)):o===2&&_l(e,t,n,r,i,a):ml(pl(e),t,n,r,i,a,1);break}}}function hl(e){let t=e.prev,n=e,r=e.next;if(nu(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&eu(i,s,a,c,o,l,m.x,m.y)&&nu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function J(e,t,n,r){let i=e.prev,a=e,o=e.next;if(nu(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=wl(p,m,t,n,r),v=wl(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&eu(s,u,c,d,l,f,y.x,y.y)&&nu(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&eu(s,u,c,d,l,f,b.x,b.y)&&nu(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&eu(s,u,c,d,l,f,y.x,y.y)&&nu(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&eu(s,u,c,d,l,f,b.x,b.y)&&nu(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ru(r,i)&&iu(r,n,n.next,i)&&cu(r,i)&&cu(i,r)&&(t.push(r.i,n.i,i.i),du(n),du(n.next),n=e=i),n=n.next}while(n!==e);return pl(n)}function _l(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&tu(o,e)){let s=X(o,e);o=pl(o,o.next),s=pl(s,s.next),ml(o,t,n,r,i,a,0),ml(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Y(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=fl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Tl(o))}i.sort(vl);for(let e=0;e<i.length;e++)n=yl(i[e],n);return n}function vl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function yl(e,t){let n=bl(e,t);if(!n)return t;let r=X(n,e);return pl(r,r.next),pl(n,n.next)}function bl(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ru(e,n))return n;do{if(ru(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&El(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);cu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&xl(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function xl(e,t){return nu(e.prev,e,t.prev)<0&&nu(t.next,e,e.next)<0}function Sl(e,t,n,r){let i=e;do i.z===0&&(i.z=wl(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Cl(i)}function Cl(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function wl(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Tl(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function El(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function eu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&El(e,t,n,r,i,a,o,s)}function tu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!su(e,t)&&(cu(e,t)&&cu(t,e)&&lu(e,t)&&(nu(e.prev,e,t.prev)||nu(e,t.prev,t))||ru(e,t)&&nu(e.prev,e,e.next)>0&&nu(t.prev,t,t.next)>0)}function nu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ru(e,t){return e.x===t.x&&e.y===t.y}function iu(e,t,n,r){let i=ou(nu(e,t,n)),a=ou(nu(e,t,r)),o=ou(nu(n,r,e)),s=ou(nu(n,r,t));return!!(i!==a&&o!==s||i===0&&au(e,n,t)||a===0&&au(e,r,t)||o===0&&au(n,e,r)||s===0&&au(n,t,r))}function au(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ou(e){return e>0?1:e<0?-1:0}function su(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&iu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function cu(e,t){return nu(e.prev,e,e.next)<0?nu(e,t,e.next)>=0&&nu(e,e.prev,t)>=0:nu(e,t,e.prev)<0||nu(e,e.next,t)<0}function lu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function X(e,t){let n=fu(e.i,e.x,e.y),r=fu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function uu(e,t,n,r){let i=fu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function du(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function fu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pu(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var mu=class{static triangulate(e,t,n=2){return dl(e,t,n)}},hu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];gu(e),_u(n,e);let a=e.length;t.forEach(gu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,_u(n,t[e]);let o=mu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function gu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function _u(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var vu=class e extends mo{constructor(e=new ul([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new W(r,3)),this.setAttribute(`uv`,new W(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?yu:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!hu.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];hu.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||Et(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],ne,j=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ne=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ne[e]=A(t[e],t[r],t[i]);te.push(ne),j=j.concat(ne)}let re;if(p===0)re=hu.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ne=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],ne[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=hu.triangulateShape(e,t)}let M=re.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],j[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],j[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ne=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],ne[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<M;e++){let n=re[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<M;e++){let n=re[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<M;e++){let t=re[e];se(t[2],t[1],t[0])}for(let e=0;e<M;e++){let t=re[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);N(o[0]),N(o[1]),N(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);N(s[0]),N(s[1]),N(s[3]),N(s[1]),N(s[2]),N(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function N(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return bu(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new sl[i.type]().fromJSON(i)),new e(r,t.options)}},yu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function bu(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var xu=class e extends mc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Su=class e extends mo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Cu=class e extends mo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new W(s,3)),this.setAttribute(`normal`,new W(c,3)),this.setAttribute(`uv`,new W(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},wu=class e extends mo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Tu=class e extends mo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Eu=class e extends mo{constructor(e=new q(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new sl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ed(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(nd(i))i.isRenderTargetTexture?(Tt(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(nd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function td(e){let t={};for(let n=0;n<e.length;n++){let r=ed(e[n]);for(let e in r)t[e]=r[e]}return t}function nd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function id(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var ad={clone:ed,merge:td},od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cd=class extends wo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ed(e.uniforms),this.uniformsGroups=rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new yi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new or().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new vn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new dr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ld=class extends cd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ud=class extends wo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new yi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dd=class extends wo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=B,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fd=class extends wo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function md(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gd=class extends hd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:R,endingEnd:R}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case z:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case z:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_d=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yd=class extends hd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Sd(n,t,g,y,r);i[p]=bd(x,o,_,b,m)}return i}};function bd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Sd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pd(t,this.TimeBufferType),this.values=pd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pd(e.times,Array),values:pd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),md(e.settings)&&(n.settings={inTangents:pd(e.settings.inTangents,Array),outTangents:pd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case I:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case L:t=this.InterpolantFactoryMethodSmooth;break;case ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Tt(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return I;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return L;case this.InterpolantFactoryMethodBezier:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;md(this.settings)&&(wd(this.settings.inTangents,e),wd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;md(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Et(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Et(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Et(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Et(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&yt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Et(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===L,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,md(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Td(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cd.prototype.ValueTypeName=``,Cd.prototype.TimeBufferType=Float32Array,Cd.prototype.ValueBufferType=Float32Array,Cd.prototype.DefaultInterpolation=st;var Ed=class extends Cd{constructor(e,t,n){super(e,t,n)}};Ed.prototype.ValueTypeName=`bool`,Ed.prototype.ValueBufferType=Array,Ed.prototype.DefaultInterpolation=I,Ed.prototype.InterpolantFactoryMethodLinear=void 0,Ed.prototype.InterpolantFactoryMethodSmooth=void 0;var ef=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}};ef.prototype.ValueTypeName=`color`;var tf=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}};tf.prototype.ValueTypeName=`number`;var nf=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},rf=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nf(this.times,this.values,this.getValueSize(),e)}};rf.prototype.ValueTypeName=`quaternion`,rf.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends Cd{constructor(e,t,n){super(e,t,n)}};af.prototype.ValueTypeName=`string`,af.prototype.ValueBufferType=Array,af.prototype.DefaultInterpolation=I,af.prototype.InterpolantFactoryMethodLinear=void 0,af.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}};of.prototype.ValueTypeName=`vector`;var sf=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new yi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cf=class extends sf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yi(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lf=new dr,uf=new U,df=new U,ff=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new dr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rc,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new or(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){lf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(lf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pf=new U,mf=new hn,hf=new U,gf=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new dr,this.projectionMatrix=new dr,this.projectionMatrixInverse=new dr,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pf,mf,hf),hf.x===1&&hf.y===1&&hf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,hf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(pf,mf,hf),hf.x===1&&hf.y===1&&hf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,hf.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_f=new U,vf=new H,yf=new H,bf=class extends gf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(on*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sn*2*Math.atan(Math.tan(on*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_f.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_f.x,_f.y).multiplyScalar(-e/_f.z),_f.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_f.x,_f.y).multiplyScalar(-e/_f.z)}getViewSize(e,t){return this.getViewBounds(e,vf,yf),t.subVectors(yf,vf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(on*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xf=class extends gf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sf=class extends ff{constructor(){super(new xf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cf=class extends sf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new Sf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},wf=class extends mo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Tf=-90,Ef=1,ep=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bf(Tf,Ef,e,t);r.layers=this.layers,this.add(r);let i=new bf(Tf,Ef,e,t);i.layers=this.layers,this.add(i);let a=new bf(Tf,Ef,e,t);a.layers=this.layers,this.add(a);let o=new bf(Tf,Ef,e,t);o.layers=this.layers,this.add(o);let s=new bf(Tf,Ef,e,t);s.layers=this.layers,this.add(s);let c=new bf(Tf,Ef,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tp=class extends bf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},np=RegExp(`[\\[\\]\\.:\\/]`,`g`),rp=`[^\\[\\]\\.:\\/]`,ip=`((?:WC+[\\/:])*)`.replace(`WC`,rp),ap=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rp),op=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rp),sp=RegExp(`^`+ip+`([^\\[\\]:\\/]+)?`+ap+op+`$`),cp=[`material`,`materials`,`bones`,`map`],lp=class{constructor(e,t,n){let r=n||up.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},up=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(np,``)}static parseTrackName(e){let t=sp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Tt(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Et(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Et(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Et(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Et(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Et(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Et(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Et(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Et(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Et(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Et(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};up.Composite=lp,up.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},up.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},up.prototype.GetterByBindingType=[up.prototype._getValue_direct,up.prototype._getValue_array,up.prototype._getValue_arrayElement,up.prototype._getValue_toArray],up.prototype.SetterByBindingTypeAndVersioning=[[up.prototype._setValue_direct,up.prototype._setValue_direct_setNeedsUpdate,up.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[up.prototype._setValue_array,up.prototype._setValue_array_setNeedsUpdate,up.prototype._setValue_array_setMatrixWorldNeedsUpdate],[up.prototype._setValue_arrayElement,up.prototype._setValue_arrayElement_setNeedsUpdate,up.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[up.prototype._setValue_fromArray,up.prototype._setValue_fromArray_setNeedsUpdate,up.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function dp(e,t,n,r){let i=fp(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case ee:case te:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case ne:return e*t*4/i.components*i.byteLength;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case ce:return Math.max(e,16)*Math.max(t,8)/4;case ae:case se:return Math.max(e,8)*Math.max(t,8)/2;case le:case N:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case F:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function fp(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Tt(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function pp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mp(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var hp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vn}},envmap:{envMap:{value:null},envMapRotation:{value:new vn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vn},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yi(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0},uvTransform:{value:new vn}},sprite:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}}},gp={basic:{uniforms:td([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:hp.meshbasic_vert,fragmentShader:hp.meshbasic_frag},lambert:{uniforms:td([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new yi(0)},envMapIntensity:{value:1}}]),vertexShader:hp.meshlambert_vert,fragmentShader:hp.meshlambert_frag},phong:{uniforms:td([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new yi(0)},specular:{value:new yi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:hp.meshphong_vert,fragmentShader:hp.meshphong_frag},standard:{uniforms:td([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new yi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hp.meshphysical_vert,fragmentShader:hp.meshphysical_frag},toon:{uniforms:td([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new yi(0)}}]),vertexShader:hp.meshtoon_vert,fragmentShader:hp.meshtoon_frag},matcap:{uniforms:td([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:hp.meshmatcap_vert,fragmentShader:hp.meshmatcap_frag},points:{uniforms:td([Z.points,Z.fog]),vertexShader:hp.points_vert,fragmentShader:hp.points_frag},dashed:{uniforms:td([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hp.linedashed_vert,fragmentShader:hp.linedashed_frag},depth:{uniforms:td([Z.common,Z.displacementmap]),vertexShader:hp.depth_vert,fragmentShader:hp.depth_frag},normal:{uniforms:td([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:hp.meshnormal_vert,fragmentShader:hp.meshnormal_frag},sprite:{uniforms:td([Z.sprite,Z.fog]),vertexShader:hp.sprite_vert,fragmentShader:hp.sprite_frag},background:{uniforms:{uvTransform:{value:new vn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hp.background_vert,fragmentShader:hp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vn}},vertexShader:hp.backgroundCube_vert,fragmentShader:hp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hp.cube_vert,fragmentShader:hp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hp.equirect_vert,fragmentShader:hp.equirect_frag},distance:{uniforms:td([Z.common,Z.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hp.distance_vert,fragmentShader:hp.distance_frag},shadow:{uniforms:td([Z.lights,Z.fog,{color:{value:new yi(0)},opacity:{value:1}}]),vertexShader:hp.shadow_vert,fragmentShader:hp.shadow_frag}};gp.physical={uniforms:td([gp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vn},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vn},sheen:{value:0},sheenColor:{value:new yi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vn},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vn},attenuationDistance:{value:0},attenuationColor:{value:new yi(0)},specularColor:{value:new yi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vn},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vn}}]),vertexShader:hp.meshphysical_vert,fragmentShader:hp.meshphysical_frag};var _p={r:0,b:0,g:0},vp=new dr,yp=new vn;yp.set(-1,0,0,0,1,0,0,0,1);function bp(e,t,n,r,i,a){let o=new yi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(_p,id(e)),n.buffers.color.setClear(_p.r,_p.g,_p.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new hs(new dc(1,1,1),new cd({name:`BackgroundCubeMaterial`,uniforms:ed(gp.backgroundCube.uniforms),vertexShader:gp.backgroundCube.vertexShader,fragmentShader:gp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yp),l.material.toneMapped=Sn.getTransfer(i.colorSpace)!==pt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new hs(new Su(2,2),new cd({name:`BackgroundMaterial`,uniforms:ed(gp.background.uniforms),vertexShader:gp.background.vertexShader,fragmentShader:gp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Sn.getTransfer(i.colorSpace)!==pt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function xp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Sp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Cp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Tt(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Tt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Tt(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function wp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new So,s=new vn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Tp=class extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new oc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new dc(5,5,5),i=new cd({name:`CubemapFromEquirect`,uniforms:ed(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new hs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new ep(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ep=256,em=3,tm=20,nm=256,rm=16,im=3,am=new U,om=new yi,sm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ep(1,10,null),this._boxMesh=new hs(new dc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=am}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(om));let h=new ep(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ep,dn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ep:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cm(e,!1,!1),n=Math.log2(e)-em;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=um(),this._integrationMaterial=dm());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/rm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-im)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(nm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fm());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function cm(e,t,n){return new Tp(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:dt,depthBuffer:n})}function lm(e,t,n){return new cd({name:e,uniforms:t,vertexShader:hp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function um(){return lm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dm(){return lm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fm(){return lm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function pm(){return lm(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mm(){return lm(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Tp(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new sm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new sm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function gm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&en(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _m(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?no:to)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function vm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ym(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Et(`WebGLInfo: Unknown draw mode:`,r)}}}}function bm(e,t,n){let r=new WeakMap,i=new or;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new lr(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function xm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Sm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Cm(e,t,n,r,i,a){let o=new cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mo;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new ld({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new hs(u,d),p=new xf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new cr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new cr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cc(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Sn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Sm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var wm=new ar,Tm=new cc(1,1),Em=new lc(1),eh=new lr,th=new ur,nh=new oc,rh=[],ih=[],ah=new Float32Array(16),oh=new Float32Array(9),sh=new Float32Array(4);function ch(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rh[i];if(a===void 0&&(a=new Float32Array(i),rh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function lh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function uh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function dh(e,t){let n=ih[t];n===void 0&&(n=new Int32Array(t),ih[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ph(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lh(n,t))return;e.uniform2fv(this.addr,t),uh(n,t)}}function mh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(lh(n,t))return;e.uniform3fv(this.addr,t),uh(n,t)}}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lh(n,t))return;e.uniform4fv(this.addr,t),uh(n,t)}}function gh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),uh(n,t)}else{if(lh(n,r))return;sh.set(r),e.uniformMatrix2fv(this.addr,!1,sh),uh(n,r)}}function _h(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),uh(n,t)}else{if(lh(n,r))return;oh.set(r),e.uniformMatrix3fv(this.addr,!1,oh),uh(n,r)}}function vh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),uh(n,t)}else{if(lh(n,r))return;ah.set(r),e.uniformMatrix4fv(this.addr,!1,ah),uh(n,r)}}function yh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lh(n,t))return;e.uniform2iv(this.addr,t),uh(n,t)}}function xh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lh(n,t))return;e.uniform3iv(this.addr,t),uh(n,t)}}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lh(n,t))return;e.uniform4iv(this.addr,t),uh(n,t)}}function Ch(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lh(n,t))return;e.uniform2uiv(this.addr,t),uh(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lh(n,t))return;e.uniform3uiv(this.addr,t),uh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lh(n,t))return;e.uniform4uiv(this.addr,t),uh(n,t)}}function eg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function tg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?eg(Tm):wm,n.setTexture2D(t||a,i)}function ng(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||th,i)}function rg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?eg(Em):nh,n.setTextureCube(t||a,i)}function ig(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||eh,i)}function ag(e){switch(e){case 5126:return fh;case 35664:return ph;case 35665:return mh;case 35666:return hh;case 35674:return gh;case 35675:return _h;case 35676:return vh;case 5124:case 35670:return yh;case 35667:case 35671:return bh;case 35668:case 35672:return xh;case 35669:case 35673:return Sh;case 5125:return Ch;case 36294:return wh;case 36295:return Th;case 36296:return Eh;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ig}}function og(e,t){e.uniform1fv(this.addr,t)}function sg(e,t){let n=ch(t,this.size,2);e.uniform2fv(this.addr,n)}function cg(e,t){let n=ch(t,this.size,3);e.uniform3fv(this.addr,n)}function lg(e,t){let n=ch(t,this.size,4);e.uniform4fv(this.addr,n)}function ug(e,t){let n=ch(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dg(e,t){let n=ch(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fg(e,t){let n=ch(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pg(e,t){e.uniform1iv(this.addr,t)}function mg(e,t){e.uniform2iv(this.addr,t)}function hg(e,t){e.uniform3iv(this.addr,t)}function gg(e,t){e.uniform4iv(this.addr,t)}function _g(e,t){e.uniform1uiv(this.addr,t)}function vg(e,t){e.uniform2uiv(this.addr,t)}function yg(e,t){e.uniform3uiv(this.addr,t)}function bg(e,t){e.uniform4uiv(this.addr,t)}function xg(e,t,n){let r=this.cache,i=t.length,a=dh(n,i),o;lh(r,a)||(e.uniform1iv(this.addr,a),uh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?eg(Tm):wm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Sg(e,t,n){let r=this.cache,i=t.length,a=dh(n,i);lh(r,a)||(e.uniform1iv(this.addr,a),uh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||th,a[e])}function Cg(e,t,n){let r=this.cache,i=t.length,a=dh(n,i),o;lh(r,a)||(e.uniform1iv(this.addr,a),uh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?eg(Em):nh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function wg(e,t,n){let r=this.cache,i=t.length,a=dh(n,i);lh(r,a)||(e.uniform1iv(this.addr,a),uh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||eh,a[e])}function Tg(e){switch(e){case 5126:return og;case 35664:return sg;case 35665:return cg;case 35666:return lg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return hg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return vg;case 36295:return yg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return wg}}var Eg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ag(t.type)}},e_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tg(t.type)}},t_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},n_=/(\w+)(\])?(\[|\.)?/g;function r_(e,t){e.seq.push(t),e.map[t.id]=t}function i_(e,t,n){let r=e.name,i=r.length;for(n_.lastIndex=0;;){let a=n_.exec(r),o=n_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){r_(n,l===void 0?new Eg(s,e,t):new e_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new t_(s),r_(n,e)),n=e}}}var a_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);i_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function o_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var s_=37297,c_=0;function l_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var u_=new vn;function d_(e){Sn._getMatrix(u_,Sn.workingColorSpace,e);let t=`mat3( ${u_.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(e)){case ft:return[t,`LinearTransferOETF`];case pt:return[t,`sRGBTransferOETF`];default:return Tt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function f_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+l_(e.getShaderSource(t),r)}return i}var p_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},m_=new U;function h_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function g_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function __(e){return e!==``}function v_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function x_(e){return e.replace(b_,S_)}function S_(e,t){let n=hp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return x_(n)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w_(e){return e.replace(C_,T_)}function T_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function E_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var e1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},t1={302:`ENVMAP_MODE_REFRACTION`},n1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function r1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return e1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:t1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:n1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(__).join(`
`),p=h_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(__).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(__).join(`
`)).length>0&&(g+=`
`)):(h=[E_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(__).join(`
`),g=[E_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:hp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=p_[t];return n===void 0?(Tt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,hp.colorspace_pars_fragment,function(e,t){let n=d_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Sn.getLuminanceCoefficients(m_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${m_.x.toFixed(4)}, ${m_.y.toFixed(4)}, ${m_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(__).join(`
`)),o=x_(o),o=v_(o,n),o=y_(o,n),s=x_(s),s=v_(s,n),s=y_(s,n),o=w_(o),s=w_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=o_(i,i.VERTEX_SHADER,v),x=o_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=f_(i,b,`vertex`),n=f_(i,x,`fragment`);Et(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Tt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new a_(i,m),w=g_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,s_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=c_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var i1=0,a1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new o1(e),t.set(e,n)),n}},o1=class{constructor(e){this.id=i1++,this.code=e,this.usedTimes=0}};function s1(e,t,n,r,i,a){let o=new Sr,s=new a1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&Tt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=gp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,M=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,N=!!i.displacementMap,P=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,F=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=fe&&!!i.anisotropyMap,be=pe&&!!i.clearcoatMap,xe=pe&&!!i.clearcoatNormalMap,Se=pe&&!!i.clearcoatRoughnessMap,Ce=me&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,I=!!i.alphaMap,st=i.alphaTest>0,L=!!i.alphaHash,ct=!!i.extensions,R=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(R=e.toneMapping);let lt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,z={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:M,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?lt.length-1:null,envMapSize:ae?lt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:N,emissiveMap:P,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ye,clearcoat:pe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:me,diffuseRoughnessMap:Ce,dispersion:he,retroreflection:F,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:st,alphaHash:L,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:N&&p(i.displacementMap.channel),emissiveMapUv:P&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:I&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&Sn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&i.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=gp[t];n=ad.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new r1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function c1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function l1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||l1),r.length>1&&r.sort(t||u1),i.length>1&&i.sort(t||u1)}}}function f1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new d1,e.set(t,[i])):n>=r.length?(i=new d1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function p1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new yi};break;case`SpotLight`:n={position:new U,direction:new U,color:new yi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new yi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new yi,groundColor:new yi};break;case`RectAreaLight`:n={color:new yi,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function m1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var h1=0;function g1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _1(e){let t=new p1,n=m1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new dr,o=new dr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(g1);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=h1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function v1(e){let t=new _1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function y1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new v1(e),t.set(n,[a])):r>=i.length?(a=new v1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var b1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,S1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],C1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],w1=new dr,T1=new U,E1=new U;function e0(e,t,n){let r=new rc,i=new H,o=new H,s=new or,l=new dd,u=new fd,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new cd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:b1,fragmentShader:x1}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new mo;y.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new hs(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Tt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){Tt(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Tt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new cr(i.x,i.y,{format:ee,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new cc(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new Tp(i.x),p.map.depthTexture=new lc(i.x,g)):(p.map=new cr(i.x,i.y),p.map.depthTexture=new cc(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),T1.setFromMatrixPosition(d.matrixWorld),e.position.copy(T1),E1.copy(e.position),E1.add(S1[t]),e.up.copy(C1[t]),e.lookAt(E1),e.updateMatrixWorld(),n.makeTranslation(-T1.x,-T1.y,-T1.z),w1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(w1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new cr(i.x,i.y,{format:ee,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function t0(e,t){let n=new function(){let t=!1,n=new or,r=null,i=new or(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new yi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),A=ee>=1);let ne=null,j={},re=e.getParameter(e.SCISSOR_BOX),M=e.getParameter(e.VIEWPORT),ie=new or().fromArray(re),ae=new or().fromArray(M);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),ce(e.CULL_FACE),ue(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let N={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};N[103]=e.MIN,N[104]=e.MAX;let P={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Et(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Et(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Et(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Et(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(N[n],N[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(P[r],P[i],P[o],P[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+k-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new yi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function n0(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):bt(`canvas`)}function D(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Tt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Tt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Tt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||Tt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ft:Sn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Tt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),M(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),M(e),N(e)}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function N(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&oe(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)Tt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Tt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function fe(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?be(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let pe={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},me={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,pe[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,pe[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,pe[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),re(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=ue(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=_e(r.start,n.width,4),c=_e(t.start,n.width,4);r.start<=i+1&&s===c&&_e(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function ye(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ge(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Sn.getPrimaries(Sn.workingColorSpace),r=n.colorSpace===``?null:Sn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=D(n.image,!1,p.maxTextureSize);t=tt(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=te(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);F(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=j(n,t);if(n.isDepthTexture)u=ne(n.format===O,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ve(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=dp(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else Tt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?Tt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=dp(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=nt(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=nt(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function be(t,n,r){if(n.image.length!==6)return;let i=ge(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Sn.getPrimaries(Sn.workingColorSpace),s=n.colorSpace===``?null:Sn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=tt(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=te(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=j(n,h),C;if(F(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=ne(n.format===O,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?Tt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=nt(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function xe(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=te(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),et(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Ee(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;et(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);et(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?fe(n.depthTexture,0):de(n.depthTexture,0);let s=a.__webglTexture,c=Ee(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)et(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)et(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ce(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(n.__webglFramebuffer[0],t,0):Ce(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Se(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function et(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Sn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Tt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Et(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=p.maxTextures&&Tt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=fe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&xe(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&we(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ae),re(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&et(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=te(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),F(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)xe(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),F(s,i),xe(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),F(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else xe(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(et(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=et,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function r0(e,t){return{convert:function(n,r=``){let i,a=Sn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var i0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,o0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cd({vertexShader:i0,fragmentShader:a0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hs(new Su(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s0=class extends rn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new o0,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new H,k=null,A=null,ee=new bf;ee.viewport=new or;let te=new bf;te.viewport=new or;let ne=[ee,te],j=new tp,re=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()};function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Tt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Tt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cr(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new cc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cr(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=te.near=ee.near=t,j.far=te.far=ee.far=n,(re!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,M=j.far),j.layers.mask=e.layers.mask|6,ee.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=sn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let le=null,N=new pp;N.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new bf,o.layers.enable(n),o.viewport=new or,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new uc,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},c0=new dr,l0=new vn;l0.set(-1,0,0,0,1,0,0,0,1);function u0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(c0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(l0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,id(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function d0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Tt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Tt(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var f0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),p0=null;function m0(){return p0===null&&(p0=new vs(f0,16,16,ee,v),p0.name=`DFG_LUT`,p0.minFilter=c,p0.magFilter=c,p0.wrapS=r,p0.wrapT=r,p0.generateMipmaps=!1,p0.needsUpdate=!0),p0}var h0=class{constructor(e={}){let{canvas:t=xt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([ne,te,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,ee=[],j=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=ut;let le=0,N=0,P=null,ue=-1,de=null,fe=new or,pe=new or,me=null,he=new yi(0),F=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new or(0,0,ge,_e),Se=new or(0,0,ge,_e),Ce=!1,we=new rc,Te=new ac,Ee=!1,et=!1,tt=new dr,nt=new U,rt=new or,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return P===null?ve:1}let I=n;function st(e,n){return t.getContext(e,n)}let L,ct,R,lt,z,B,dt,ft,pt,mt,ht,gt,vt,yt,bt,St,wt,en,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),I===null){let t=`webgl2`;if((I=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),Et(`WebGLRenderer: `+e.message),e}function cn(){L=new gm(I),L.init(),an=new r0(I,L),ct=new Cp(I,L,e,an),R=new t0(I,L),ct.reversedDepthBuffer&&p&&R.buffers.depth.setReversed(!0),oe=I.createFramebuffer(),se=I.createFramebuffer(),ce=I.createFramebuffer(),lt=new ym(I),z=new c1,B=new n0(I,L,R,z,ct,an,lt),dt=new hm(M),ft=new mp(I),on=new xp(I,ft),pt=new _m(I,ft,lt,on),mt=new xm(I,pt,ft,on,lt),en=new bm(I,ct,B),bt=new wp(z),ht=new s1(M,dt,L,ct,on,bt),gt=new u0(M,z),vt=new f1,yt=new y1(L),wt=new bp(M,dt,R,mt,_,s),St=new e0(M,mt,ct),sn=new d0(I,lt,ct,R),nn=new Sp(I,L,lt),rn=new vm(I,L,lt),lt.programs=ht.programs,M.capabilities=ct,M.extensions=L,M.properties=z,M.renderLists=vt,M.shadowMap=St,M.state=R,M.info=lt}S!==1009&&(re=new Cm(S,t.width,t.height,o,r,i));let V=new s0(M,I);this.xr=V,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=L.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=L.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){V.isPresenting?Tt(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Et(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Tt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.viewport(fe.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),R.scissor(pe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){R.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),wt.dispose(),vt.dispose(),yt.dispose(),B.dispose(),z.dispose(),dt.dispose(),mt.dispose(),pt.dispose(),on.dispose(),sn.dispose(),ht.dispose(),V.dispose(),V.removeEventListener(`sessionstart`,H),V.removeEventListener(`sessionend`,hn),gn.stop()};function ln(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),ie=!0}function un(){Ct(`WebGLRenderer: Context Restored.`),ie=!1;let e=lt.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;cn(),lt.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function dn(e){Et(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){ht.releaseProgram(e)}),e.isShaderMaterial&&ht.releaseShaderCache(e))})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=tr(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=ft.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*ot()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(L.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ft.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pn(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),Ee===!0&&bt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),k=yt.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ae!==null&&ae.updateLights(k.state.lightsArray),et=this.localClippingEnabled,(Ee=bt.init(this.clippingPlanes,et))===!0&&bt.setGlobalState(this.clippingPlanes,t),ae!==null&&St.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),k=j.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}L.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function H(){gn.stop()}function hn(){gn.start()}let gn=new pp;gn.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){mn=e,V.setAnimationLoop(e),e===null?gn.stop():gn.start()},V.addEventListener(`sessionstart`,H),V.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Et(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=V.enabled===!0&&V.isPresenting===!0,r=re!==null&&(P===null||n)&&re.begin(M,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(t),t=V.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,P),k=yt.get(e,j.length),k.init(t),k.state.textureUnits=B.getTextureUnits(),j.push(k),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,_t,t.reversedDepth),et=this.localClippingEnabled,Ee=bt.init(this.clippingPlanes,et),O=vt.get(e,ee.length),O.init(),ee.push(O),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,M.sortObjects)}_n(e,t,0,M.sortObjects),O.finish(),ae!==null&&ae.updateLights(k.state.lightsArray),M.sortObjects===!0&&O.sort(ye,be),(at=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1)&&wt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&bt.beginShadows();let i=k.state.shadowsArray;if(St.render(i,e,t),Ee===!0&&bt.endShadows(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);at&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(O,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),at&&wt.render(e),vn(O,e,t)}P!==null&&N===0&&(B.updateMultisampleRenderTarget(P),B.updateRenderTargetMipmap(P)),r&&re.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),on.resetDefaultState(),ue=-1,de=null,j.pop(),j.length>0?(k=j[j.length-1],B.setTextureUnits(k.state.textureUnits),Ee===!0&&bt.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,ee.pop(),O=ee.length>0?ee[ee.length-1]:null,ae!==null&&ae.renderEnd()};function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=mt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,rt.z,s,t)}}else a.visible&&O.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ee===!0&&bt.setGlobalState(M.clippingPlanes,n),r&&R.viewport(fe.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=L.has(`EXT_color_buffer_half_float`)||L.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new cr(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(he),(F=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),at&&wt.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ee===!0&&bt.setGlobalState(M.clippingPlanes,r),bn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),L.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(he,F),p!==void 0&&(r.viewport=p),M.toneMapping=f}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=it);let r=z.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=ht.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=ht.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=ht.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=ht.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=bt.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=a_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e,t,n,r,i){t.isScene!==!0&&(t=it),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Sn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=k.state.lights;if(Ee===!0&&(et===!0||e!==de)){let t=e===de&&r.id===ue;bt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==bt.numPlanes||v.numIntersection!==bt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tn(r,t,i,s,h):wn(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(R.useProgram(S.program)&&(T=w=C=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,nt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,B),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,B),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,B),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,B)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,B),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,B),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,B));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&en.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=m0()),w){if(E.setValue(I,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&nr(O,T),a&&r.fog===!0&&gt.refreshFogUniforms(O,a),gt.refreshMaterialUniforms(O,r,ve,_e,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}a_.upload(I,En(v),O,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(a_.upload(I,En(v),O,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,S),sn.bind(n,S)}}return S}function nr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,le=t,N=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,R.viewport(fe),R.scissor(pe),R.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(xe).multiplyScalar(ve).floor(),pe.copy(Se).multiplyScalar(ve).floor(),me=Ce;if(n!==0&&(r=oe),R.bindFramebuffer(I.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(fe),R.scissor(pe),R.setScissorTest(me),i){let r=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function rr(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){Et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{let e=P===null?null:z.get(P).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=rr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,an.convert(l),an.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=P===null?null:z.get(P).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await tn(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=I.TEXTURE_2D),R.activeTexture(I.TEXTURE0),R.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(I.UNPACK_ROW_LENGTH),b=R.getParameter(I.UNPACK_IMAGE_HEIGHT),x=R.getParameter(I.UNPACK_SKIP_PIXELS),S=R.getParameter(I.UNPACK_SKIP_ROWS),C=R.getParameter(I.UNPACK_SKIP_IMAGES);R.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(I.UNPACK_SKIP_PIXELS,l),R.pixelStorei(I.UNPACK_SKIP_ROWS,u),R.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(I.READ_FRAMEBUFFER,se),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(I.UNPACK_ROW_LENGTH,y),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(I.UNPACK_SKIP_PIXELS,x),R.pixelStorei(I.UNPACK_SKIP_ROWS,S),R.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){le=0,N=0,P=null,R.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Sn._getUnpackColorSpace()}},g0=new xf(-1,1,1,-1,0,1),_0=new class extends mo{constructor(){super(),this.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new W([0,2,0,0,2,0],2))}},v0=class{constructor(e){this._mesh=new hs(_0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,g0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},y0=new URLSearchParams(location.search),b0=matchMedia(`(pointer:coarse)`).matches,x0={high:{name:`high`,px:26e5,dpr:2,msaa:4,shadow:2048,refl:.5,crowd:1,near:17,parts:1},mid:{name:`mid`,px:125e4,dpr:2,msaa:4,shadow:1024,refl:.3,crowd:1,near:8,parts:.7},low:{name:`low`,px:62e4,dpr:1.5,msaa:2,shadow:1024,refl:0,crowd:.6,near:4,parts:.45}},S0=x0[y0.get(`q`)]||(b0?x0.mid:x0.high),C0=!!x0[y0.get(`q`)],w0=new h0({canvas:document.getElementById(`gl`),antialias:!1,alpha:!1,powerPreference:`high-performance`,stencil:!1});w0.shadowMap.enabled=!0,w0.shadowMap.type=1,w0.shadowMap.autoUpdate=!1,w0.info.autoReset=!1,w0.toneMapping=0;var T0=new xi,E0=new bf(50,1,.12,900);E0.layers.enable(1),E0.layers.enable(2);var ev={uLM:{value:null},uLMr:{value:new or(0,0,1/110,0)},uFogC:{value:new yi(.05,.065,.14)},uFogW:{value:new yi(.28,.13,.1)},uFogD:{value:.0075},uT:{value:0},uNoise:{value:null},uRefl:{value:null},uReflM:{value:new dr},uReflY:{value:-99},uWet:{value:.6},uRim:{value:.5},uLampY:{value:0},uAmb:{value:1}},tv=`
 uniform sampler2D uLM,uNoise; uniform vec4 uLMr; uniform vec3 uFogC,uFogW; uniform float uFogD,uT,uRim,uAmb; varying vec3 vWP;
 vec4 lmAt(vec2 p){vec4 l=texture2D(uLM,(p-uLMr.xy)*uLMr.z+.5);l.rgb=max(l.rgb,0.);l.rgb/=1.+.2*max(l.r,max(l.g,l.b));return l;}
 vec3 haze(vec3 c,vec3 p){ vec3 d=p-cameraPosition; float l=length(d),f=1.-exp(-l*uFogD-max(0.,l-60.)*uFogD*.5); vec3 k=mix(uFogC,uFogW,pow(clamp(1.-abs(d.y/l+.02)*3.,0.,1.),2.)*smoothstep(20.,160.,l)); return mix(c,k,f*smoothstep(900.,500.,l)); }`;function nv(e,{lamp:t=1,rim:n=1,ground:r=!1,vert:i,frag:a,uniforms:o,key:s=``,head:c=``,vhead:l=``}={}){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,ev,o),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP; uniform float uT;
`+l).replace(`#include <project_vertex>`,`vec4 wpN=vec4(transformed,1.);
       #ifdef USE_INSTANCING
       wpN=instanceMatrix*wpN;
       #endif
       vWP=(modelMatrix*wpN).xyz;
       #include <project_vertex>`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+tv+c).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
       { vec3 nW=inverseTransformDirection(normal,viewMatrix); vec4 L=lmAt(vWP.xz${r?``:`+nW.xz*.8`}); float up=${r?`1.`:`mix(.55,1.,nW.y*.5+.5)*(.7*exp(-max(0.,vWP.y-uLMr.w-2.4)*.13)+.3*exp(-max(0.,vWP.y-uLMr.w-2.4)*.035))`};
         reflectedLight.indirectDiffuse*=uAmb;${r?``:` reflectedLight.indirectDiffuse+=diffuseColor.rgb*mix(vec3(.13,.09,.12),vec3(.11,.14,.27),nW.y*.5+.5)*smoothstep(2.,9.,vWP.y-uLMr.w);`} reflectedLight.indirectDiffuse+=max(L.rgb,0.)*diffuseColor.rgb*up*${t.toFixed(2)};
         ${r?`float occ=clamp(1.-L.a,.18,1.); reflectedLight.indirectDiffuse*=occ; reflectedLight.directDiffuse*=mix(occ,1.,.4);`:`vec3 vv=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vv),0.,1.),3.5); reflectedLight.indirectSpecular+=fr*uRim*${n.toFixed(2)}*(lmAt(vWP.xz+nW.xz*3.).rgb*.55+vec3(.05,.08,.17))*(.35+diffuseColor.rgb);`} }`).replace(`#include <fog_fragment>`,``).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
 gl_FragColor.rgb=haze(gl_FragColor.rgb,vWP);`),i?.(e),a?.(e)},e.customProgramCacheKey=()=>`n`+t+n+r+s,e}var rv=new v0,iv=`varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,av=(e,t={},n={})=>new cd({vertexShader:iv,fragmentShader:`varying vec2 vUv;
`+e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...n}),ov=(e,t)=>{w0.setRenderTarget(t),rv.material=e,rv.render(w0)};{let e=new cr(512,512,{generateMipmaps:!0,minFilter:u,wrapS:n,wrapT:n,depthBuffer:!1,anisotropy:b0?4:8});ov(av(`vec2 h2(vec2 p){p=fract(p*vec2(.1031,.1030)+.17);p+=dot(p,p.yx+33.33);return fract((p.xx+p.yx)*p.xy);}
   float g(vec2 p,float n){p*=n;vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);
    #define H(a,b) dot(h2(mod(i+vec2(a,b),n)*1.7+3.1)*2.-1.,f-vec2(a,b))
    return mix(mix(H(0.,0.),H(1.,0.),u.x),mix(H(0.,1.),H(1.,1.),u.x),u.y);}
   float w(vec2 p,float n){p*=n;vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y),r=o+h2(mod(i+o,n)+7.3)-f;float d=dot(r,r);if(d<a){b=a;a=d;}else b=min(b,d);}return sqrt(b)-sqrt(a);}
   void main(){vec2 p=vUv;float f=0.,a=.5,n=4.;for(int i=0;i<6;i++){f+=a*g(p,n);n*=2.;a*=.55;}
    float s=g(p,3.)+.5*g(p+.31,6.)+.22*g(p+.7,14.);
    gl_FragColor=vec4(.5+f*.75,1.-smoothstep(0.,.05,w(p+.012*g(p,20.),6.)),.5+.5*g(p,120.)+.35*g(p,61.),.5+s*.8);}`),e),ev.uNoise.value=e.texture}var sv=512,cv=512,lv=new cr(b0?256:sv,b0?256:sv,{type:v,depthBuffer:!1,minFilter:c,magFilter:c});ev.uLM.value=lv.texture;var uv=new Float32Array(cv*4),dv=new Float32Array(cv*4),fv=new xi,pv=new gf,mv=0,hv=new wf;hv.setAttribute(`position`,new W([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),hv.setIndex([0,1,2,0,2,3]);var gv=(e,t)=>{let n=new K(e,t);return n.setUsage(gt),n};hv.setAttribute(`iA`,gv(uv,4)),hv.setAttribute(`iC`,gv(dv,4));{let e=new hs(hv,new cd({uniforms:{uLMr:ev.uLMr},vertexShader:`attribute vec4 iA,iC;uniform vec4 uLMr;varying vec2 p;varying vec4 c;void main(){p=position.xy;c=iC;gl_Position=vec4((iA.xy-uLMr.xy+position.xy*iA.zw)*uLMr.z*2.,0.,1.);}`,fragmentShader:`varying vec2 p;varying vec4 c;void main(){float d=max(0.,1.-dot(p,p));gl_FragColor=c*d*d;}`,blending:5,blendSrc:201,blendDst:201,depthTest:!1,depthWrite:!1,transparent:!0}));e.frustumCulled=!1,fv.add(e)}function _v(e,t,n,r,i,a,o){if(mv>=cv||Math.abs(e-ev.uLMr.value.x)>75||Math.abs(-t-ev.uLMr.value.y)>75)return;let s=mv++*4;if(uv[s]=e,uv[s+1]=-t,i<0)uv[s+2]=n*.95,uv[s+3]=r*.95,dv[s]=dv[s+1]=dv[s+2]=0,dv[s+3]=Math.min(.85,-i/85);else{uv[s+2]=n*1.25,uv[s+3]=r*1.25;let e=1/62;dv[s]=(i*e)**1.35,dv[s+1]=(a*e)**1.35,dv[s+2]=(o*e)**1.35,dv[s+3]=0}}var vv=new Cf(0x9db8ff,1.15),yv=new cf(7111368,2761267,.85);vv.castShadow=!0,vv.shadow.bias=-6e-4,vv.shadow.normalBias=.035,vv.shadow.radius=2.2,T0.add(vv,vv.target,yv);var bv=new U(-.5,1,.55),xv=17,Sv=e=>xv=e,Cv=new bf,wv=null,Tv={on:!1,y:0};function Ev(e,t){if(!S0.refl||!Tv.on||E0.position.y<Tv.y+.05){ev.uReflY.value=-99;return}let n=Math.max(64,Math.round(e*S0.refl)),r=Math.max(64,Math.round(t*S0.refl));wv&&wv.width===n&&wv.height===r||(wv?.dispose(),wv=new cr(n,r,{type:v,generateMipmaps:!0,minFilter:u}));let i=new U;E0.getWorldDirection(i);let a=E0.position,o=Tv.y;Cv.position.set(a.x,2*o-a.y,a.z),Cv.up.set(0,1,0),Cv.lookAt(a.x+i.x,2*o-a.y-i.y,a.z+i.z),Cv.updateMatrixWorld(),Cv.projectionMatrix.copy(E0.projectionMatrix),ev.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Cv.projectionMatrix).multiply(Cv.matrixWorldInverse);let s=new So(new U(0,1,0),-(o-.02)).applyMatrix4(Cv.matrixWorldInverse),c=new or(s.normal.x,s.normal.y,s.normal.z,s.constant),l=Cv.projectionMatrix.elements,d=new or((Math.sign(c.x)+l[8])/l[0],(Math.sign(c.y)+l[9])/l[5],-1,(1+l[10])/l[14]);c.multiplyScalar(2/c.dot(d)),l[2]=c.x,l[6]=c.y,l[10]=c.z+1,l[14]=c.w,Cv.projectionMatrixInverse.copy(Cv.projectionMatrix).invert(),ev.uReflY.value=-99,w0.setRenderTarget(wv),w0.clear(),w0.render(T0,Cv),ev.uRefl.value=wv.texture,ev.uReflY.value=o}var ey=2600,ty=[],ny=new Float32Array(ey*4),ry=new Float32Array(ey*4),iy=new Float32Array(ey*4),ay=new wf;ay.setAttribute(`position`,new W([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),ay.setIndex([0,1,2,0,2,3]),ay.setAttribute(`iA`,gv(ny,4)),ay.setAttribute(`iC`,gv(ry,4)),ay.setAttribute(`iT`,gv(iy,4));function oy(e,t,n,r,i,a,o,s,c=1,l=0,u=0,d=1){t+n+r+i+c+l+u+d>-1e9&&ty.length<ey&&ty.push([e,t,n,-r,i,a,o,s,c,l,u,d,0])}function sy(e,t,n,r,i,a=.6){let[o,s,c]=typeof i==`string`?i.split(`,`).map(e=>(e/255)**2.2):i;oy(0,e,t,n,r*.95,o*2.2,s*2.2,c*2.2,a)}function cy(e,t,n,r,i,a,o,s,c,l,u=1){ty.length<ey&&ty.push([3,(e+r)/2,(t+i)/2,-(n+a)/2,o,s,c,l,u,r-e,i-t,-(a-n),0])}{let e=new hs(ay,new cd({uniforms:ev,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205,side:2,vertexShader:`attribute vec4 iA,iC,iT; varying vec2 p; varying vec4 c; varying vec3 vWP,vL; varying vec4 t; uniform sampler2D uLM; uniform vec4 uLMr;
     void main(){ p=position.xy; c=iC; t=iT; vec4 o=viewMatrix*vec4(iA.xyz,1.); vec2 q=p;
      if(iT.x>2.5&&iT.x<3.5){ vec3 d=(viewMatrix*vec4(iT.yzw,0.)).xyz; vec3 e=o.xyz+d*.5*p.y; vec2 s=normalize(vec2(-d.y,d.x)+1e-5); e.xy+=s*iA.w*p.x; o.xyz=e; }
      else { float s=sin(iT.z),k=cos(iT.z); q=vec2(q.x*k-q.y*s,q.x*s+q.y*k); if(iT.x>1.5&&iT.x<2.5)q=vec2(p.x,p.y*iT.w+iT.w); o.xy+=q*iA.w; if(iT.x<.5)o.z+=min(.3,iA.w*.25); }
      vWP=iA.xyz; vL=max(texture2D(uLM,(iA.xz-uLMr.xy)*uLMr.z+.5).rgb,0.); vL/=1.+.42*max(vL.r,max(vL.g,vL.b)); gl_Position=projectionMatrix*o; }`,fragmentShader:`varying vec2 p; varying vec4 c; varying vec3 vL; varying vec4 t; ${tv}
     void main(){ float d=length(p); vec3 col=vec3(0.); float a=0.;
      if(t.x<.5){ float g=max(0.,1.-d); col=c.rgb*c.a*(g*g*g*.55+exp(-d*d*42.)*1.5); }
      else if(t.x<1.5||(t.x>3.5&&t.x<4.5)){ vec4 n=texture2D(uNoise,p*.17+t.y*.37+vec2(0.,uT*.012)); float m=smoothstep(1.,.15,d+(n.r-.5)*1.5); a=m*c.a*(.6+n.b*.6); float lit=.5+.5*clamp(p.y*.6+(n.r-.5)*3.,-1.,1.); col=c.rgb*(vec3(.1,.12,.18)+vL*.85+lit*vec3(.1,.11,.15))*a; if(t.x>3.5)col+=c.rgb*a*.28; col=haze(col/max(a,.001),vWP)*a; }
      else if(t.x<2.5){ float y=p.y*.5+.5; vec2 u=vec2(p.x*.16+t.y,y*.2*t.w-uT*.55); float n=texture2D(uNoise,u).r*.62+texture2D(uNoise,u*2.3+.4).r*.38-.5; float x=p.x+n*1.9*y+.25*sin(uT*3.+t.y*40.+y*3.)*y; float w=.78*pow(max(0.,1.-y),.65)*smoothstep(-.02,.18,y); float f=smoothstep(w,w*.12,abs(x)+max(0.,n)*.8*y); float core=smoothstep(w*.62,0.,abs(x))*(1.-y); col=(mix(vec3(1.,.16,.015),vec3(1.,.5,.07),f)+vec3(1.,.62,.22)*core*1.4)*f*c.a*1.75*c.rgb; a=f*.5*c.a; }
      else if(t.x<3.5){ float f=(1.-p.x*p.x); f*=f*smoothstep(1.,.6,abs(p.y)); col=c.rgb*f*c.a; a=0.; }
      else { float f=smoothstep(1.,.35,d); col=c.rgb*f*c.a; a=f*c.a*.6; }
      gl_FragColor=vec4(col,a); }`}));e.frustumCulled=!1,e.renderOrder=10,e.layers.set(2),T0.add(e);var ly=e}var uy=nv(new ud({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:1}),{key:`uber`,vhead:`attribute vec3 aM; varying vec3 vM;`,head:`varying vec3 vM;`,vert:e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vM=aM;`)},frag:e=>{e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`vec3 bw=abs(inverseTransformDirection(normalize(vNormal),viewMatrix)); vec2 tp=bw.y>.6?vWP.xz:bw.x>bw.z?vWP.zy:vWP.xy; vec4 tn=texture2D(uNoise,tp*.21); float roughnessFactor=clamp(vM.x+(tn.r-.5)*.35,.04,1.); diffuseColor.rgb*=.8+.4*tn.r; diffuseColor.rgb*=mix(1.,.72+.28*smoothstep(0.,1.1,vWP.y-uLMr.w),step(.5,vM.x));`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vM.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=vColor.rgb*vM.z;`)}}),dy=e=>nv(new ud({vertexColors:e===4,roughness:1,metalness:0,envMapIntensity:.5}),{ground:!0,key:`g`+e,head:`uniform sampler2D uRefl; uniform mat4 uReflM; uniform float uReflY,uWet; float gWet,gRough,gDist; vec3 gN;`,frag:t=>{t.fragmentShader=t.fragmentShader.replace(`#include <map_fragment>`,`
    vec2 gp=vWP.xz; gDist=length(vWP-cameraPosition); vec4 n1=texture2D(uNoise,gp*.31),n2=texture2D(uNoise,gp*.043+.3),n3=texture2D(uNoise,gp*1.7); float fade=exp(-gDist*.045);
    float e=.35/512.; vec2 gu=gp*1.7; float h0=n3.b+n3.r*.6; vec2 gb=vec2(texture2D(uNoise,gu+vec2(e*4.,0.)).b-n3.b,texture2D(uNoise,gu+vec2(0.,e*4.)).b-n3.b)*fade;
    float pud=texture2D(uNoise,gp*.021+.13).a*.75+n1.r*.25;
    ${e===1?`vec2 pv=gp/vec2(1.2,.6); pv.x+=.5*mod(floor(pv.y),2.); vec2 pc=fract(pv),pa=fwidth(gp/vec2(1.2,.6))+1e-4; vec2 jw=vec2(.006,.012)+pa*.6; float jn=max(smoothstep(jw.x+pa.x,0.,min(pc.x,1.-pc.x)),smoothstep(jw.y+pa.y,0.,min(pc.y,1.-pc.y)))*exp(-gDist*.035); float id=fract(sin(dot(floor(pv),vec2(12.99,78.2)))*43758.5);
      diffuseColor.rgb=mix(vec3(.115,.118,.135),vec3(.175,.165,.165),id*.6+n1.r*.4)*(.7+.5*n2.r)*(1.-.62*jn); gRough=.62+.2*n1.r; gb+=(vec2(id,fract(id*7.3))-.5)*.05; pud-=jn*-.03;`:e===2?`diffuseColor.rgb=mix(vec3(.21,.125,.07),vec3(.34,.22,.125),n1.r*.7+n2.r*.4)*(.65+.6*n3.r); gRough=.95; gb*=2.2; pud-=.12;`:e===3?`diffuseColor.rgb=mix(vec3(.05,.075,.15),vec3(.075,.1,.19),n1.r)*(.85+.3*n3.b); gRough=.42+.2*n1.r; gb*=.35; pud-=.4;`:e===4?`float wr=smoothstep(.25,.5,n1.r*.6+n3.r*.5); diffuseColor.rgb=mix(vec3(.05),vColor.rgb*.62,.25+.75*wr); gRough=.5;`:`float crk=texture2D(uNoise,gp*.06).g*smoothstep(.5,.62,n2.r)*fade; diffuseColor.rgb=mix(vec3(.034,.036,.044),vec3(.078,.077,.084),n2.r*.8+n1.r*.35)*(.62+.75*n3.b)*(1.-.6*crk); gRough=.7+.18*n1.r; diffuseColor.rgb*=1.-.22*smoothstep(.35,.1,abs(fract(vWP.z/5.+.2)-.5))*n1.r;`}
    gWet=smoothstep(.62-uWet*.22,.72-uWet*.2,pud)*smoothstep(0.,.3,uWet); float damp=clamp(uWet*.55+gWet,0.,1.); diffuseColor.rgb*=1.-.5*damp; gRough=mix(mix(gRough,.34,damp*.75),.05,gWet); gN=normalize(vec3(-gb.x*(1.-gWet)*1.6,1.,-gb.y*(1.-gWet)*1.6));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=gRough;`).replace(`#include <normal_fragment_maps>`,`if(abs(dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))>.9)normal=normalize((viewMatrix*vec4(gN,0.)).xyz);`).replace(`#include <opaque_fragment>`,`{ vec3 vd=normalize(cameraPosition-vWP); float nv=clamp(dot(vd,gN),0.,1.),F=.035+.965*pow(1.-nv,5.); float damp=clamp(uWet*.55+gWet,0.,1.); vec3 rf;
       if(uReflY>-50.&&abs(vWP.y-uReflY)<.06){ vec4 rp=uReflM*vec4(vWP,1.); vec2 ru=rp.xy/rp.w; float rip=gWet>.3?.003:0.; ru+=gN.xz*(.05+.25/max(gDist,1.))+rip*vec2(sin(uT*3.+gp.x*9.),cos(uT*2.6+gp.y*9.)); float lod=mix(4.6,.4,gWet); ru=clamp(ru,.002,.998); rf=textureLod(uRefl,ru,lod).rgb*.55+textureLod(uRefl,ru+vec2(0.,.018*(1.-gWet)),lod+.6).rgb*.45; rf=min(rf,vec3(9.)); }
       else rf=lmAt(gp+(-reflect(-vd,gN)).xz*-2.5).rgb*.22+uFogC*.8;
       outgoingLight+=rf*F*mix(.35,1.35,gWet)*damp*2.1*(1.-.65*clamp(lmAt(gp).a,0.,1.)); }
       #include <opaque_fragment>`)}}),fy={road:dy(0),pave:dy(1),dirt:dy(2),mat:dy(3),paint:dy(4)};fy.paint.polygonOffset=!0,fy.paint.polygonOffsetFactor=-2,fy.paint.polygonOffsetUnits=-2;var py=nv(new ud({vertexColors:!0,roughness:.62,metalness:.05,flatShading:!0,side:2}),{key:`leg`,vhead:`attribute float aE; varying float vE;`,head:`varying float vE;`,vert:e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vE=aE;`)},frag:e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=vColor.rgb*vE;`)}}),my=new Float32Array(256).map((e,t)=>(t/255)**2.2),hy=new Map;new dr;function gy(e,t,n,r,i,a=1,o=0,s=null){for(let a=0,o=i;a<e.length;a+=10){let i=e[a+9],s=Math.abs(i)|0,c=i<0?1.5:0,l=my[s>>16&255],u=my[s>>8&255],d=my[s&255];for(let i=0;i<3;i++,o++){let s=a+i*3;t[o*3]=e[s],t[o*3+1]=e[s+1],t[o*3+2]=-e[s+2],n[o*3]=l,n[o*3+1]=u,n[o*3+2]=d,r[o]=c}}}var _y=12e4,vy=new Float32Array(_y*3),yy=new Float32Array(_y*3),by=new Float32Array(_y),xy=new mo,Sy=0;for(let[e,t,n]of[[`position`,vy,3],[`color`,yy,3],[`aE`,by,1],[`normal`,new Float32Array(_y*3).fill(.577),3]]){let r=new eo(t,n);r.setUsage(gt),xy.setAttribute(e,r)}var Cy=new hs(xy,py);Cy.frustumCulled=!1,Cy.castShadow=!0,Cy.receiveShadow=!0,T0.add(Cy);var wy={begin:[],end:[]},Ty=e=>wy.begin.push(e),Ey=e=>wy.end.push(e),e2=1,t2=1,n2=1,r2,i2=[],a2={exposure:1.12,bloom:.62,sat:1.1,tint:new yi(1,1,1),vig:.42};function o2(e,t,n=1){n2=Math.min(S0.dpr,devicePixelRatio||1)*Math.min(1,Math.sqrt(S0.px/(e*t*Math.min(S0.dpr,devicePixelRatio||1)**2)))*n;let r=Math.max(2,Math.round(e*n2)),i=Math.max(2,Math.round(t*n2));if(r===e2&&i===t2&&r2?.samples===S0.msaa)return;e2=r,t2=i,w0.setPixelRatio(1),w0.setSize(e2,t2,!1),r2?.dispose(),i2.forEach(e=>e.dispose()),i2=[],r2=new cr(e2,t2,{type:v,samples:S0.msaa});let a=e2>>1,o=t2>>1;for(let e=0;e<6&&Math.min(a,o)>6;e++,a>>=1,o>>=1)i2.push(new cr(a,o,{type:v,depthBuffer:!1}))}function s2(e){S0=x0[e],vv.shadow.map?.dispose(),vv.shadow.map=null,vv.shadow.mapSize.set(S0.shadow,S0.shadow),e2=0}vv.shadow.mapSize.set(S0.shadow,S0.shadow);var c2=av(`uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 c=vec3(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){float w=(x==0?2.:1.)*(y==0?2.:1.)/16.;vec3 s=min(texture2D(t,vUv+vec2(x,y)*px).rgb,vec3(30.));if(first>.5){float l=max(s.r,max(s.g,s.b));s*=smoothstep(.75,2.2,l);s/=1.+l*.06;}c+=s*w;}gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new H},first:{value:0}}),l2=av(`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)c+=texture2D(t,vUv+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.)/16.;gl_FragColor=vec4(c*.82,1.);}`,{t:{value:null},px:{value:new H}},{blending:5,blendSrc:201,blendDst:201,transparent:!0}),u2=av(`uniform sampler2D t,b;uniform float ex,bl,sat,vig,uT,flip;uniform vec3 tint;
 vec3 aces(vec3 c){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=A*c;vec3 a=c*(c+.0245786)-.000090537,d=c*(.983729*c+.432951)+.238081;return clamp(B*(a/d),0.,1.);}
 void main(){vec3 c=texture2D(t,vec2(mix(vUv.x,1.-vUv.x,flip),vUv.y)).rgb;if(bl>0.)c+=texture2D(b,vUv).rgb*bl;vec2 v=vUv-.5;c*=tint*ex*1.55*(1.-vig*smoothstep(.12,.78,dot(v,v)*1.9));c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=(vec3(.012,.018,.05))*(1.-l)*.55;c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));float n=fract(sin(dot(gl_FragCoord.xy+fract(uT)*61.,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)*.016,1.);}`,{t:{value:null},b:{value:null},ex:{value:1},bl:{value:1},sat:{value:1},vig:{value:.4},flip:{value:0},uT:ev.uT,tint:{value:null}});function d2(e,t,n,r,i,a,o,s,c,l,u,d){for(let e of hy.values())e.n=0;mv=Sy=0,ty.length=0,E0.position.set(e,t,-n),E0.up.set(0,1,0),E0.lookAt(e+r*o,t+a,-(n+i*o)),E0.aspect=c/l,E0.fov=Math.atan(l/2/s)*360/Math.PI,E0.updateProjectionMatrix(),E0.updateMatrixWorld();let f=110/(b0?256:sv),p=Math.round((u.x+r*26)/f)*f,m=Math.round((-u.z-i*26)/f)*f;ev.uLMr.value.set(p,m,1/110,d);let h=2*xv/S0.shadow*4,g=Math.round((u.x+r*xv*.45)/h)*h,_=Math.round((-u.z-i*xv*.45)/h)*h;vv.target.position.set(g,d,_),vv.position.copy(vv.target.position).addScaledVector(bv,34);let v=vv.shadow.camera;v.right!==xv&&(v.left=v.bottom=-xv,v.right=v.top=xv,v.near=2,v.far=80,v.updateProjectionMatrix()),wy.begin.forEach(e=>e())}function f2(e){ev.uT.value=e,wy.end.forEach(e=>e());for(let e of hy.values())e.im.count=e.n,e.im.visible=e.n>0,e.n&&(e.im.instanceMatrix.clearUpdateRanges(),e.im.instanceMatrix.addUpdateRange(0,e.n*16),e.im.instanceMatrix.needsUpdate=!0);if(xy.setDrawRange(0,Sy),Cy.visible=Sy>0,Sy)for(let[e,t]of[[`position`,3],[`color`,3],[`aE`,1]]){let n=xy.attributes[e];n.clearUpdateRanges(),n.addUpdateRange(0,Sy*t),n.needsUpdate=!0}let t=E0.position;for(let e of ty)e[12]=(e[1]-t.x)**2+(e[2]-t.y)**2+(e[3]-t.z)**2;ty.sort((e,t)=>t[12]-e[12]),ty.forEach((e,t)=>{t*=4,ny[t]=e[1],ny[t+1]=e[2],ny[t+2]=e[3],ny[t+3]=e[4],ry[t]=e[5],ry[t+1]=e[6],ry[t+2]=e[7],ry[t+3]=e[8],iy[t]=e[0],iy[t+1]=e[9],iy[t+2]=e[10],iy[t+3]=e[11]}),ay.instanceCount=ty.length,ly.visible=ty.length>0;for(let e of[`iA`,`iC`,`iT`]){let t=ay.attributes[e];t.clearUpdateRanges(),t.addUpdateRange(0,ty.length*4),t.needsUpdate=!0}w0.info.reset(),w0.autoClear=!0,w0.setClearColor(0,0),hv.instanceCount=mv;for(let e of[`iA`,`iC`]){let t=hv.attributes[e];t.clearUpdateRanges(),t.addUpdateRange(0,mv*4),t.needsUpdate=!0}w0.setRenderTarget(lv),w0.clear(),mv&&w0.render(fv,pv),w0.shadowMap.needsUpdate=!0,Ev(e2,t2),w0.setClearColor(263695,1),w0.setRenderTarget(r2),w0.render(T0,E0),w0.autoClear=!1;let n=r2;i2.forEach((e,t)=>{c2.uniforms.t.value=n.texture,c2.uniforms.px.value.set(1/n.width,1/n.height),c2.uniforms.first.value=+(t===0),ov(c2,e),n=e});for(let e=i2.length-1;e>0;e--)l2.uniforms.t.value=i2[e].texture,l2.uniforms.px.value.set(1/i2[e].width,1/i2[e].height),ov(l2,i2[e-1]);let r=u2.uniforms;r.t.value=r2.texture,r.b.value=i2[0].texture,r.ex.value=a2.exposure,r.bl.value=a2.bloom,r.sat.value=a2.sat,r.vig.value=a2.vig,r.tint.value=a2.tint,ov(u2,null),w0.autoClear=!0}var p2=new bf(28,3.9,.3,260);p2.layers.enable(1),p2.layers.enable(2);var m2=null;function h2(e,t,n,r,i,a,o,s,c,l){let u=Math.max(96,Math.round(e2*n)),d=Math.max(24,Math.round(t2*r));m2&&m2.width===u&&m2.height===d||(m2?.dispose(),m2=new cr(u,d,{type:v,samples:S0.msaa?2:0})),p2.position.set(i,a,-o),p2.lookAt(i+s,a+l,-(o+c)),p2.aspect=u/d,p2.updateProjectionMatrix(),p2.updateMatrixWorld();let f=ev.uReflY.value;ev.uReflY.value=-99,w0.shadowMap.needsUpdate=!1,w0.autoClear=!0,w0.setRenderTarget(m2),w0.render(T0,p2),ev.uReflY.value=f;let p=u2.uniforms;p.t.value=m2.texture,p.bl.value=0,p.flip.value=1,p.vig.value=0,w0.autoClear=!1,w0.setRenderTarget(null),w0.setViewport(e2*e,t2*(1-t-r),e2*n,t2*r),ov(u2,null),w0.setViewport(0,0,e2,t2),p.flip.value=0,w0.autoClear=!0}var g2={hafi:[{v:0,n:19209,i:461016,m:107973,w:2},{v:676964,n:5700,i:813764,m:27e3,w:2}],hafi_yell:[{v:0,n:13216,i:317184,m:71997,w:2},{v:461180,n:5202,i:586028,m:24e3,w:2}],hafi_hurt:[{v:0,n:12974,i:311376,m:71997,w:2},{v:455372,n:4960,i:574412,m:24e3,w:2}],hafi_win:[{v:0,n:13214,i:317136,m:71997,w:2},{v:461132,n:5200,i:585932,m:24e3,w:2}],pei:[{v:0,n:22179,i:532296,m:108e3,w:2},{v:748296,n:8645,i:955776,m:26991,w:2}],dayag:[{v:0,n:21325,i:511800,m:107994,w:2},{v:727788,n:7826,i:915612,m:26931,w:2}],khvid:[{v:0,n:19510,i:468240,m:108e3,w:2},{v:684240,n:5972,i:827568,m:26934,w:2}],yohai:[{v:0,n:19045,i:457080,m:108e3,w:2},{v:673080,n:5515,i:805440,m:26979,w:2}],seffif:[{v:0,n:18361,i:440664,m:107994,w:2},{v:656652,n:4812,i:772140,m:26985,w:2}],orator:[{v:0,n:18424,i:442176,m:107997,w:2},{v:658172,n:4897,i:775700,m:26994,w:2}],champ:[{v:0,n:18435,i:442440,m:107997,w:2},{v:658436,n:4896,i:775940,m:27e3,w:2}],host:[{v:0,n:18422,i:442128,m:108e3,w:2},{v:658128,n:4897,i:775656,m:26979,w:2}],president:[{v:0,n:18431,i:442344,m:107997,w:2},{v:658340,n:4901,i:775964,m:26988,w:2}],judge:[{v:0,n:20487,i:491688,m:107997,w:2},{v:707684,n:6956,i:874628,m:26982,w:2}],c0:[{v:0,n:3316,i:79584,m:18e3,w:2},{v:115584,n:1044,i:140640,m:4491,w:2}],c1:[{v:0,n:3316,i:79584,m:17991,w:2},{v:115568,n:1040,i:140528,m:4473,w:2}],c2:[{v:0,n:3315,i:79560,m:17985,w:2},{v:115532,n:1040,i:140492,m:4479,w:2}],c3:[{v:0,n:3310,i:79440,m:17979,w:2},{v:115400,n:1036,i:140264,m:4470,w:2}],c4:[{v:0,n:3328,i:79872,m:17979,w:2},{v:115832,n:1056,i:141176,m:4464,w:2}],c5:[{v:0,n:3318,i:79632,m:17994,w:2},{v:115620,n:1041,i:140604,m:4482,w:2}],c6:[{v:0,n:3313,i:79512,m:18e3,w:2},{v:115512,n:1046,i:140616,m:4485,w:2}],c7:[{v:0,n:3802,i:91248,m:17991,w:2},{v:127232,n:1526,i:163856,m:4488,w:2}],c8:[{v:0,n:3726,i:89424,m:17991,w:2},{v:125408,n:1443,i:160040,m:4485,w:2}],c9:[{v:0,n:3726,i:89424,m:17985,w:2},{v:125396,n:1448,i:160148,m:4491,w:2}],cop:[{v:0,n:4414,i:105936,m:25197,w:2},{v:156332,n:1304,i:187628,m:6222,w:2}],runner:[{v:0,n:4512,i:108288,m:25197,w:2},{v:158684,n:1346,i:190988,m:6288,w:2}]},_2=t({COP:()=>w4,LOOK:()=>f4,P:()=>Q,RED:()=>T4,STUN:()=>E4,blob:()=>a6,crowdLook:()=>y4,darkLook:()=>C4,gait:()=>C3,hand:()=>w3,hasPerson:()=>l4,idle:()=>i6,loadPeople:()=>a4,mien:()=>s4,person:()=>r6,rest:()=>S3,room:()=>c4}),v2=460,y2=64,b2=new Float32Array(v2*y2*4),x2=new vs(b2,y2,v2,E,_);x2.needsUpdate=!0;var S2={value:x2},C2=0,w2=`uniform sampler2D uB; attribute vec4 aC,aB,aW; attribute float iS; varying vec4 vC; varying vec3 vBP; varying float vAO; vec4 bt(float b,int s){return texelFetch(uB,ivec2(int(b),s),0);}`,T2=`int sl=int(iS+.5); vec4 m0=vec4(0.),m1=vec4(0.),m2=vec4(0.); for(int i=0;i<3;i++){ float w=aW[i],b=floor(aB[i]*255.+.5)*3.; if(w>.004){ m0+=w*bt(b,sl); m1+=w*bt(b+1.,sl); m2+=w*bt(b+2.,sl);} } { float ws=1./max(m0.x*0.+dot(aW.xyz,step(vec3(.004),aW.xyz)),.01); m0*=ws; m1*=ws; m2*=ws; }`,E2=`vec4 pp=vec4(position*3.2767,1.); vec3 transformed=vec3(dot(m0,pp),dot(m1,pp),dot(m2,pp));`,e4=(e,t)=>{e.uniforms.uB=S2,e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,T2+`vec3 objectNormal=vec3(dot(m0.xyz,normal),dot(m1.xyz,normal),dot(m2.xyz,normal));`).replace(`#include <begin_vertex>`,t)},t4=nv(new ud({roughness:.8,metalness:0,envMapIntensity:.8}),{rim:1.25,key:`folk`,vhead:w2,head:`varying vec4 vC; varying vec3 vBP; varying float vAO;`,vert:e=>e4(e,E2+` vBP=pp.xyz; vAO=aN4; int rg=int(aC.a*255.+.5); vC=vec4(aC.rgb*aC.rgb,aC.a); if(rg<6)vC.rgb*=bt(float(48+rg),sl).rgb; vC.a=float(rg); vec4 hit=bt(54.,sl); vC.rgb=mix(vC.rgb,hit.rgb,hit.a);`),frag:e=>{e.vertexShader=e.vertexShader.replace(`attribute vec4 aC`,`attribute float aN4; attribute vec4 aC`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`vec2 cu=vec2(vBP.x+vBP.z,vBP.y); vec4 wv=texture2D(uNoise,cu*5.); float reg=floor(vC.a+.5); bool sk=reg<.5; diffuseColor.rgb=vC.rgb*mix(.5,1.,vAO)*(sk?1.:(.8+.4*wv.b)*mix(.62,1.08,smoothstep(.45,.95,vAO)));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=sk?.48:reg>2.5&&reg<3.5?.5:reg>6.5?.42:.8-.2*wv.r;`).replace(`#include <normal_fragment_maps>`,`if(!sk){ vec3 dn=vec3(wv.b-.5,wv.r-.5,wv.b-wv.r); vec4 wr=texture2D(uNoise,cu*vec2(1.1,1.9)+.37); float nr=exp(-vViewPosition.z*.12); vec2 tw=sin(vec2(cu.x+cu.y,cu.x-cu.y)*900.)*smoothstep(3.,1.2,vViewPosition.z); float hh=wr.r*.045*nr; vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px); float dt=dot(px,r1); vec3 gd=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2)/max(abs(dt),1e-9); gd*=min(1.,.6/max(length(gd),1e-4)); normal=normalize(normal-gd); normal=normalize(normal+dn*.18*nr+vec3(tw,0.)*.06); }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
 if(sk){ float wrap=1.-abs(dot(normal,normalize(vViewPosition))); reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.09,.03,.015)*wrap; } reflectedLight.indirectDiffuse*=mix(.45,1.,vAO);`)}}),n4=new dd({depthPacking:B});n4.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+w2).replace(`#include <beginnormal_vertex>`,``),e4(e,T2+E2)};var r4={},i4=new Set;function a4(e){return Promise.all(e.map(async e=>{if(r4[e]||i4.has(e))return;i4.add(e);let t=await(await fetch(`people/`+e+`.bin`)).arrayBuffer();r4[e]=g2[e].map(e=>{let n=new wf,r=new ho(new Int16Array(t,e.v,e.n*12),12),i=new ho(new Int8Array(t,e.v,e.n*24),24),a=new ho(new Uint8Array(t,e.v,e.n*24),24);n.setAttribute(`position`,new vo(r,3,0,!0)),n.setAttribute(`normal`,new vo(i,3,8,!0)),n.setAttribute(`aN4`,new vo(i,1,11,!0)),n.setAttribute(`aC`,new vo(a,4,12,!0)),n.setAttribute(`aB`,new vo(a,4,16,!0)),n.setAttribute(`aW`,new vo(a,4,20,!0)),n.setIndex(new eo(e.w===2?new Uint16Array(t,e.i,e.m):new Uint32Array(t,e.i,e.m),1));let o=new K(new Float32Array(v2),1);o.setUsage(gt),n.setAttribute(`iS`,o),n.boundingSphere=new oo(new U,1e4);let s=new hs(n,t4);return s.customDepthMaterial=n4,s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0,T0.add(s),{g:n,iS:o,mesh:s,n:0}})}))}var o4={hafi:1.62},s4=(e,t)=>t&&r4[e+`_`+t]?e+`_`+t:e,c4=()=>v2-C2,l4=e=>!!r4[e];Ty(()=>{C2=0;for(let e of Object.values(r4))for(let t of e)t.n=0}),Ey(()=>{C2&&(x2.needsUpdate=!0);for(let e of Object.values(r4))e.forEach((e,t)=>{e.mesh.visible=e.n>0,e.g.instanceCount=e.n,e.mesh.castShadow=t===0||S0.name!==`low`,e.n&&(e.iS.clearUpdateRanges(),e.iS.addUpdateRange(0,e.n),e.iS.needsUpdate=!0)})});var u4=e=>[e>>16&255,e>>8&255,e&255].map(e=>(e/255)**2.2),d4=(...e)=>e.flatMap(e=>[...u4(e),1]),f4={hafi:d4(0xe0a57c,2829364,2831696,1840402,8947848),pei:d4(0xe3a884,2434347,3359068,2365974,0xc99d62),dayag:d4(0xe9b08c,7055069,6265039,6044192,0xffffff),khvid:d4(0xe0a888,2304836,3095122,4998724,8947848),yohai:d4(0xe2a67d,0xf0691c,0xe8641c,0xffbc24,2179212),seffif:d4(0xdca27e,2500140,4477804,3875863,8947848),orator:d4(0xe6ab86,2042440,1779008,6971996,0xffffff),champ:d4(0xd8a27c,1776674,1645088,4143671,0xffffff),host:d4(0xe8b08c,3817291,3422533,2168852,0xffffff),president:d4(0xe6ac8c,1581887,1384248,0xdad7d0,0xffffff),judge:d4(0xf0bd9c,2763830,2369071,2891287,0xffffff)},p4=[0xe8b08d,0xd99c74,0xc48258,9328694,0xf0c2a2,0xdda27c,7291689],m4=[2969486,3224124,0xe9e4da,0xb23a35,3899260,0xd98b2f,8014996,4872770,9416912,0xd2698a,2106414,0xc9b27e],h4=[2899299,2303019,5068136,6969925,3886973,1645088],g4=[1905938,3810327,1183245,7029798,0xa87a3f,7828343,9387806],_4=[0xd9d4c8,0xc8352f,2777781,0xe0a52c,3092536,0xf0f0f0],v4=(e,t)=>e[Math.abs(Math.floor(t))%e.length],y4=e=>d4(v4(p4,e*3.7+1),v4(m4,e*5.3),v4(h4,e*2.9),v4(g4,e*4.1+e/7),v4(_4,e*1.7)),b4=[1316122,1579295,1908261,1316122,1712176,1447708,2500397,1316122,3104680,1579295,1842468,0xa8322e,1316122,2106673,0xcfcabf,1447708],x4=[1513501,1975345,1710880,2501171,1513501],S4=[1776674,2500655,1776674,0xb9bcc4,2306126],C4=e=>d4(v4(p4,e*3.7+1),v4(b4,e*5.3),v4(x4,e*2.9),v4(g4,e*4.1+e/7),v4(S4,e*1.7)),w4=d4(0xd9a07c,1912146,1450301,2365974,1118481),T4=d4(0xd9a07c,0xd8192c,1842986,1905938,0xff2541),E4=d4(0xb09a90,6120048,2764086,2761762,9080732),e3=Math.SQRT1_2,t3=Math.sin,n3=Math.cos,r3=Math.max,i3=Math.PI,a3=e=>[.185+e3*e,1.42-e3*e],[o3,s3]=a3(.28),[c3,l3]=a3(.53),[u3,d3]=a3(.625),f3=(e,t,n)=>{for(let r=0;r<9;r+=3){let i=n[r],a=n[r+1],o=n[r+2];e[r]=t[0]*i+t[3]*a+t[6]*o,e[r+1]=t[1]*i+t[4]*a+t[7]*o,e[r+2]=t[2]*i+t[5]*a+t[8]*o}return e},p3=Array.from({length:20},()=>new Float64Array(9)),m3=new Float64Array(9),h3=new Float64Array(9),g3=new Float64Array(9),_3=(e,t)=>{let n=n3(t),r=t3(t);return e[0]=1,e[1]=e[2]=e[3]=e[6]=0,e[4]=n,e[5]=r,e[7]=-r,e[8]=n,e},v3=(e,t)=>{let n=n3(t),r=t3(t);return e[4]=1,e[1]=e[3]=e[5]=e[7]=0,e[0]=n,e[2]=-r,e[6]=r,e[8]=n,e},y3=(e,t)=>{let n=n3(t),r=t3(t);return e[8]=1,e[2]=e[5]=e[6]=e[7]=0,e[0]=n,e[1]=r,e[3]=-r,e[4]=n,e},b3=y3(new Float64Array(9),-i3/4),x3=y3(new Float64Array(9),i3/4),Q={tilt:0,roll:0,drop:0,lean:0,twist:0,side:0,hipY:0,hp:0,hy:0,hr:0,aR:[0,0,0,0],aL:[0,0,0,0],lR:[0,0,0],lL:[0,0,0],foot:1};function S3(){return Q.tilt=Q.roll=Q.drop=Q.lean=Q.twist=Q.side=Q.hipY=Q.hp=Q.hy=Q.hr=0,Q.foot=1,Q.aR[0]=Q.aL[0]=-.06,Q.aR[1]=Q.aL[1]=.12,Q.aR[2]=Q.aL[2]=0,Q.aR[3]=Q.aL[3]=-.28,Q.lR[0]=Q.lL[0]=0,Q.lR[1]=Q.lL[1]=.03,Q.lR[2]=Q.lL[2]=.03,Q}function C3(e,t,n=t){for(let[r,i,a]of[[1,Q.lR,Q.aR],[-1,Q.lL,Q.aL]]){let o=t3(e)*r,s=n3(e)*r;i[0]+=t*((.5+.22*n)*o-.1-.16*n),i[1]+=t*(.16+(.75+.75*n)*r3(0,-s)**1.2+.1*r3(0,o)),a[0]+=t*(-o*(.5+.3*n)+.04),a[3]+=t*(-.42-.85*n-.25*o),a[1]+=t*.07}Q.twist+=-.17*t*t3(e),Q.hipY+=.12*t*t3(e),Q.side+=.035*t*n3(e),Q.lean+=t*(.06+.13*n),Q.drop+=t*(.035+.02*n)-t*(.03+.025*n)*Math.abs(n3(e)),Q.hp-=t*.05}var w3={R:[0,0,0],L:[0,0,0],head:[0,0,0]};function T3(e,t,n,r,i,a,o,s,c,l){e+=t*12;let u=n[0]*l,d=n[1]*l,f=n[2]*l,p=n[3]*l,m=n[4]*l,h=n[5]*l,g=n[6]*l,_=n[7]*l,v=n[8]*l;b2[e]=u,b2[e+1]=p,b2[e+2]=g,b2[e+3]=r-u*o-p*s-g*c,b2[e+4]=d,b2[e+5]=m,b2[e+6]=_,b2[e+7]=i-d*o-m*s-_*c,b2[e+8]=f,b2[e+9]=h,b2[e+10]=v,b2[e+11]=a-f*o-h*s-v*c}var E3,e6,t6,n6=(e,t,n,r,i)=>{E3+=(e[0]*t+e[3]*n+e[6]*r)*i,e6+=(e[1]*t+e[4]*n+e[7]*r)*i,t6+=(e[2]*t+e[5]*n+e[8]*r)*i};function r6(e,t,n,r,i,a,o=1,s=-1,c=0,l=1,u=.1,d=.05){let f=r4[e];if(!f||C2>=v2)return!1;let p=-i,m=g2[e][0].m>6e4;s<0&&(s=+(Math.hypot(n-E0.position.x,p-E0.position.z)>(m?S0.near*.6:S0.near*.55)));let h=f[s],g=C2++,_=g*y2*4;h.iS.array[h.n++]=g;let v=p3[0],y=p3[1],b=p3[2],x=p3[3],S=p3[4],C=p3[5],w=p3[6];f3(g3,v3(m3,i3-a),_3(h3,Q.tilt)),f3(v,g3,y3(m3,Q.roll)),f3(y,v,v3(m3,Q.hipY)),E3=n,e6=r,t6=p,n6(v,0,.95-Q.drop,0,o),T3(_,0,y,E3,e6,t6,0,.95,0,o);let T=E3,E=e6,D=t6;n6(y,0,.11,0,o),f3(g3,v,_3(m3,Q.lean*.5)),f3(b,g3,v3(m3,Q.twist*.5)),T3(_,1,b,E3,e6,t6,0,1.06,0,o),n6(b,0,.18,0,o),f3(g3,v,_3(m3,Q.lean)),f3(b,g3,v3(m3,Q.twist)),f3(x,b,y3(h3,Q.side)),T3(_,2,x,E3,e6,t6,0,1.24,0,o);let O=E3,k=e6,A=t6;n6(x,0,.26,-.01,o),f3(g3,v,v3(m3,Q.hy+Q.twist*.3)),f3(b,g3,_3(h3,Q.hp+Q.lean*.25)),f3(S,b,y3(m3,Q.hr));let ee=o*(o4[e.split(`_`)[0]]||1);T3(_,3,S,E3,e6,t6,0,1.5,-.01,ee),w3.head[0]=E3,w3.head[1]=e6+.2*ee,w3.head[2]=-t6;for(let e of[1,-1]){let t=e>0?Q.aL:Q.aR,n=e>0?4:7,r=e>0?b3:x3;E3=O,e6=k,t6=A,n6(x,.185*e,.18,0,o),f3(g3,x,_3(m3,t[0])),f3(b,g3,y3(h3,t[1]*e)),f3(C,b,r),T3(_,n,C,E3,e6,t6,.185*e,1.42,0,o),n6(C,(o3-.185)*e,s3-1.42,0,o),f3(g3,b,v3(m3,t[2]*e)),f3(S,g3,_3(h3,t[3])),f3(C,S,r),T3(_,n+1,C,E3,e6,t6,o3*e,s3,0,o),n6(C,(c3-o3)*e,l3-s3,0,o),T3(_,n+2,C,E3,e6,t6,c3*e,l3,0,o),n6(C,(u3-c3)*e,d3-l3,0,o);let i=e>0?w3.L:w3.R;i[0]=E3,i[1]=e6,i[2]=-t6}for(let e of[1,-1]){let t=e>0?Q.lL:Q.lR,n=e>0?10:13;E3=T,e6=E,t6=D,n6(y,.098*e,-.05,0,o),f3(g3,y,_3(m3,t[0])),f3(b,g3,y3(h3,t[2]*e)),T3(_,n,b,E3,e6,t6,.098*e,.9,0,o),n6(b,0,-.4,0,o),f3(C,b,_3(m3,t[1])),T3(_,n+1,C,E3,e6,t6,.098*e,.5,0,o),n6(C,0,-.41,0,o),f3(w,C,_3(m3,-(t[0]+t[1])*.82*Q.foot)),T3(_,n+2,w,E3,e6,t6,.098*e,.09,0,o)}b2.set(t,_+192);let te=_+216;return b2[te]=l,b2[te+1]=u,b2[te+2]=d,b2[te+3]=c,!0}function i6(e,t,n){S3();let r=t3(t*2+n),i=t3(t*4+n*2);if(Q.drop=.012+.012*i,Q.lL[0]=Q.lR[0]=-.05,Q.lL[1]=Q.lR[1]=.1+.04*i,Q.twist=.1*r,Q.side=.04*r,Q.hy=.35*t3(t*.43+n*3),Q.hp=-.08+.05*i,Q.lL[2]=.07,Q.lR[2]=.05,e===0)Q.aR[0]=-2.5+.35*t3(t*5+n),Q.aR[3]=-.65-.45*t3(t*5+n+.6),Q.aR[1]=.15;else if(e===1)Q.aR[0]=-.95,Q.aR[3]=-1.35,Q.aR[1]=.12+.05*r,Q.aL[0]=-.1;else if(e===2)Q.aR[0]=Q.aL[0]=-2.2+.1*i,Q.aR[3]=Q.aL[3]=-.75,Q.aR[1]=Q.aL[1]=-.14;else if(e===3)Q.aR[0]=-2.75,Q.aR[3]=-.25,Q.aR[1]=.1+.16*r;else if(e===4){let e=Math.abs(t3(t*5.5+n));for(let t of[Q.aR,Q.aL])t[0]=-1,t[3]=-1.25,t[2]=-.75+.45*e,t[1]=.05}else e===6?(Q.aR[0]=-2.75+.15*i,Q.aL[0]=-2.75-.15*i,Q.aR[1]=Q.aL[1]=.3,Q.aR[3]=Q.aL[3]=-.3):(Q.aR[0]=Q.aL[0]=-.55,Q.aR[3]=Q.aL[3]=-1.75,Q.aR[2]=-1,Q.aL[2]=-1)}var a6=(e,t,n=.6,r=48)=>_v(e,t,n,n,-r,0,0),o6=new U;function s6(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;o6.copy(t),o6[r]=0,o6.normalize();let l=.5*o/(o+s),u=1-o6.angleTo(e)/c;return Math.sign(o6[n])===1?u*l:s/(o+s)+l+l*(1-u)}var c6=class e extends dc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=s6(m,c,`z`,`y`,i,n),f[a+1]=1-s6(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-s6(m,c,`z`,`y`,i,n),f[a+1]=1-s6(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-s6(m,c,`x`,`z`,i,e),f[a+1]=s6(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-s6(m,c,`x`,`z`,i,e),f[a+1]=1-s6(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-s6(m,c,`x`,`y`,i,e),f[a+1]=1-s6(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=s6(m,c,`x`,`y`,i,e),f[a+1]=1-s6(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},l6=new yi,u6=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.i=[],this.M=new dr,this.stack=[]}at(e,t,n,r=0,i=0,a=0,o=1,s){let c=this.M.clone();return this.M.multiply(new dr().compose(new U(e,t,-n),new hn().setFromEuler(new xr(i,-r,a,`YXZ`)),new U(o,o,o))),s(this),this.M.copy(c),this}geo(e,t,n=.7,r=0,i=0){let a=e.attributes.position,o=e.attributes.normal,s=this.p.length/3,c=new U,l=new vn().getNormalMatrix(this.M),u=typeof t==`function`?t:null;l6.set(u?0:t);for(let e=0;e<a.count;e++)c.fromBufferAttribute(a,e),u&&l6.set(u(c)),c.applyMatrix4(this.M),this.p.push(c.x,c.y,c.z),c.fromBufferAttribute(o,e).applyMatrix3(l).normalize(),this.n.push(c.x,c.y,c.z),this.c.push(l6.r,l6.g,l6.b),this.m.push(n,r,i);if(e.index)for(let t of e.index.array)this.i.push(s+t);else for(let e=0;e<a.count;e++)this.i.push(s+e);return e.dispose(),this}box(e,t,n,r,i,a,o,s,c,l){let u=new dc(r,i,a);return u.translate(e,t,-n),this.geo(u,o,s,c,l)}rbox(e,t,n,r,i,a,o,s,c,l,u){let d=new c6(r,i,a,2,Math.min(o,r/2.01,i/2.01,a/2.01));return d.translate(e,t,-n),this.geo(d,s,c,l,u)}rod(e,t,n,r,i,a,o,s,c=.45,l=.6,u=0,d=8,f=o){let p=new U(e,t,-n),m=new U(r,i,-a),h=new pc(f,o,p.distanceTo(m),d,1);return h.applyQuaternion(new hn().setFromUnitVectors(new U(0,1,0),m.clone().sub(p).normalize())),h.translate((e+r)/2,(t+i)/2,-(n+a)/2),this.geo(h,s,c,l,u)}ball(e,t,n,r,i,a,o,s,c,l,u=14){let d=new wu(1,u,Math.ceil(u*.7));return d.scale(r,i,a),d.translate(e,t,-n),this.geo(d,o,s,c,l)}path(e,t,n,r=.45,i=.6,a=0,o=20,s=6){return this.geo(new Eu(new wc(e.map(([e,t,n])=>new U(e,t,-n))),o,t,s),n,r,i,a)}fence(e,t,n,r,i,a,o=9147304){let s=Math.ceil(Math.hypot(r-e,a-n)/2.4);for(let o=0;o<=s;o++){let c=o/s;this.rod(e+(r-e)*c,t+(i-t)*c,n+(a-n)*c,e+(r-e)*c,t+(i-t)*c+1.12,n+(a-n)*c,.035,7107720,.4,.8,0,6)}for(let s of[.18,.45,.72,1.12])this.rod(e,t+s,n,r,i+s,a,s>1?.04:.016,o,.35,.8,0,6);return this}build(e={}){let t=new mo;if(t.setAttribute(`position`,new W(this.p,3)),t.setAttribute(`normal`,new W(this.n,3)),t.setAttribute(`color`,new W(this.c,3)),t.setAttribute(`aM`,new W(this.m,3)),t.setIndex(this.i),e.geo)return t;let n=new hs(t,e.mat||uy);return n.castShadow=e.cast!==!1,n.receiveShadow=!0,n}},d6=(e,t)=>{let n=new u6;return e(n),n.build(t)},f6=(e,t,n,r=!0)=>{let i=new Es(e,t,n.length),a=new di;return n.forEach(([e,t,n,r=0,o=1,s=o],c)=>{a.position.set(e,t,-n),a.rotation.y=-r,a.scale.set(o,s,o),a.updateMatrix(),i.setMatrixAt(c,a.matrix)}),i.castShadow=r,i.receiveShadow=!0,i.frustumCulled=!1,i},p6=class e{constructor(t,n=uy,r=32,i=!0){this.m=new Es(t,n,r),this.m.frustumCulled=!1,this.m.castShadow=i,this.m.receiveShadow=!0,this.m.count=0,this.o=new di,this.o.rotation.order=`YXZ`,this.m.instanceMatrix.setUsage(gt),T0.add(this.m),e.all.push(this)}add(e,t,n,r=0,i=1,a=0,o=0){let s=this.m;if(s.count>=s.instanceMatrix.count)return;let c=this.o;c.position.set(e,t,-n),c.rotation.set(a,-r,o),i.length?c.scale.set(...i):c.scale.setScalar(i),c.updateMatrix(),s.setMatrixAt(s.count++,c.matrix),s.instanceMatrix.needsUpdate=!0}};p6.all=[];var m6=()=>p6.all.forEach(e=>{e.m.count=0}),h6=(e,t,n,r=!0)=>{let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new sc(i);return a.colorSpace=ut,a.anisotropy=4,a.generateMipmaps=r,r||(a.minFilter=c),a};function g6(e,t,n,r,i,a,o=0,{glow:s=0,rough:c=.6,alpha:l=!1}={}){let u=nv(new ud({map:e,roughness:c,emissive:s?0xffffff:0,emissiveMap:s?e:null,emissiveIntensity:s,transparent:l,alphaTest:l?.4:0,side:2}),{key:`pan`+!!s+l,frag:e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 if(!gl_FrontFacing){ diffuseColor.rgb=vec3(.09,.1,.12); totalEmissiveRadiance=vec3(0.); }`)}}),d=new hs(new Su(t,n),u);return d.position.set(r,i,-a),d.rotation.y=-o,d}var _6=nv(new ud({vertexColors:!0,roughness:.8,metalness:0,envMapIntensity:1.2}),{key:`fac`,vhead:`attribute vec4 aF; varying vec4 vF;`,head:`varying vec4 vF; float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} vec3 fE; float fR,fM;`,vert:e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vF=aF;`)},frag:e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
    fE=vec3(0.); fR=.85; fM=0.; { float sty=floor(vF.z),sd=floor(fract(vF.z)*64.+.5)*1.37; vec2 cs=sty<.5?vec2(3.1,3.2):sty<1.5?vec2(1.5,3.5):vec2(2.4,3.3); vec2 c=vF.xy/cs,id=floor(c),f=fract(c),aa=fwidth(c)+1e-4; float far=clamp(max(aa.x,aa.y)*1.6,0.,1.);
     vec2 lo=sty<.5?vec2(.17,.2):sty<1.5?vec2(.03,.09):vec2(.0,.3),hi=sty<.5?vec2(.83,.86):sty<1.5?vec2(.97,.94):vec2(1.,.84); vec2 w2=smoothstep(lo-aa,lo+aa,f)*smoothstep(hi+aa,hi-aa,f); float win=w2.x*w2.y*step(.5,vF.w); win=mix(win,.55*step(.5,vF.w),far);
     float h=h1(id+sd),fl=h1(vec2(id.y,sd+3.)),lit=step(sty<.5?.6:.66-.3*step(.72,fl),h); float k=h1(id+sd+9.1); vec3 lc=mix(vec3(1.,.62,.27),vec3(.75,.86,1.),sty>.5?step(.45,k):step(.86,k))*(.35+.9*h1(id+sd+4.));
     vec2 wp=(f-lo)/(hi-lo); float room=.55+.45*smoothstep(0.,.9,wp.y); room*=1.-.55*step(h1(id+sd+2.)*.9,wp.x)*step(.5,k)*.8; room*=1.-.5*smoothstep(.5,.0,wp.y)*step(.3,k); float mull=sty<.5?smoothstep(.025+aa.x,.0,abs(wp.x-.5)):0.;
     diffuseColor.rgb=mix(diffuseColor.rgb*(.78+.4*texture2D(uNoise,vF.xy*.11).r),vec3(.012,.018,.035),win); fE=lc*lit*win*room*(1.-mull)*mix(1.5,.8,far); fR=mix(.85,.12,win); fM=0.; diffuseColor.rgb*=.55+.45*smoothstep(0.,5.,vF.y); }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=fR;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=fE;`)}}),v6=class{constructor(){this.p=[],this.n=[],this.c=[],this.f=[],this.i=[],this.walls=[],this.tops=[]}quad(e,t,n,r,i,a,o,s,c){let l=this.p.length/3;l6.set(a);for(let i of[e,t,n,r])this.p.push(i[0],i[1],-i[2]);for(let e of o)this.n.push(i[0],i[1],-i[2]),this.c.push(l6.r,l6.g,l6.b),this.f.push(e[0],e[1],s,c);this.i.push(l,l+2,l+1,l,l+3,l+2)}prism(e,t,n,r,i,a=Math.random()){let o=r+(2+Math.floor(a%1*60))/64,s=e.length,c=0;for(let l=0;l<s;l++){let[u,d]=e[l],[f,p]=e[(l+1)%s],m=Math.hypot(f-u,p-d),h=[(p-d)/m,0,-(f-u)/m];this.quad([u,t,d],[f,t,p],[f,n,p],[u,n,d],h,i,[[c,0],[c+m,0],[c+m,n-t],[c,n-t]],o,1),this.walls.push({x:u,z:d,X:f,Z:p,L:m,u:c,nx:h[0],nz:h[2],y0:t,y1:n,sty:r,seed:a}),c+=m}this.tops.push({pts:e,y:n,seed:a,sty:r});let l=this.p.length/3;l6.set(i);for(let[t,r]of e)this.p.push(t,n,-r),this.n.push(0,1,0),this.c.push(l6.r*.4,l6.g*.4,l6.b*.4),this.f.push(0,50,0,0);for(let e=1;e<s-1;e++)this.i.push(l,l+e,l+e+1);return this}box(e,t,n,r,i,a,o,s,c){return this.prism([[e-n/2,t-r/2],[e+n/2,t-r/2],[e+n/2,t+r/2],[e-n/2,t+r/2]],i,a,o,s,c)}round(e,t,n,r,i,a,o,s,c=28){return this.prism(Array.from({length:c},(r,i)=>[e+n*Math.cos(i/c*6.28319),t+n*Math.sin(i/c*6.28319)]),r,i,a,o,s)}build(e=!1){let t=new mo;for(let[e,n,r]of[[`position`,this.p,3],[`normal`,this.n,3],[`color`,this.c,3],[`aF`,this.f,4]])t.setAttribute(e,new W(n,r));t.setIndex(this.i);let n=_6;n.side=2;let r=new hs(t,n);return r.castShadow=e,r.receiveShadow=!1,r}};function y6(e,t,n=1,r){let i=new mo,a=[],o=[],s=[];l6.set(r??0xffffff);for(let[e,n,r]of t)a.push(e,n,-r),s.push(l6.r,l6.g,l6.b);for(let e=1;e<t.length-1;e++)o.push(0,e,e+1);i.setAttribute(`position`,new W(a,3)),i.setAttribute(`color`,new W(s,3)),i.setIndex(o),i.computeVertexNormals(),i.attributes.normal.getY(0)<0&&(o.reverse(),i.setIndex(o),i.computeVertexNormals());let c=new hs(i,e);return c.receiveShadow=!0,c.layers.set(n),c}var b6=(e,t,n,r,i,a,o)=>y6(e,[[t-r/2,a,n-i/2],[t+r/2,a,n-i/2],[t+r/2,a,n+i/2],[t-r/2,a,n+i/2]],1,o);function x6(e,t){let n=new mo,r=[],i=[],a=[],o=[];for(let[t,n,s,c,l,u,d=0]of e){let e=r.length/3,f=Math.cos(d),p=Math.sin(d);l6.set(u);for(let[e,a]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let u=e*s/2,d=a*c/2;r.push(t+u*f+d*p,l,-(n+d*f-u*p)),o.push(0,1,0),i.push(l6.r,l6.g,l6.b)}a.push(e,e+1,e+2,e,e+2,e+3)}n.setAttribute(`position`,new W(r,3)),n.setAttribute(`normal`,new W(o,3)),n.setAttribute(`color`,new W(i,3)),n.setIndex(a);let s=new hs(n,t);return s.receiveShadow=!0,s.layers.set(1),s}var S6={hatch:{hi:{s:2.040557,v:0,n:50111,i:801776,m:233292,w:2},lo:{s:2.17675,v:0,n:7623,i:121968,m:23838,w:2}},sedan:{hi:{s:2.220574,v:1268360,n:50821,i:2081496,m:234372,w:2},lo:{s:2.356769,v:169644,n:8093,i:299132,m:23940,w:2}},suv:{hi:{s:2.190579,v:2550240,n:56479,i:3453904,m:268218,w:2},lo:{s:2.326766,v:347012,n:8292,i:479684,m:27327,w:2}},police:{hi:{s:2.332073,v:3990340,n:54400,i:4860740,m:256218,w:2},lo:{s:2.356769,v:534340,n:8840,i:675780,m:26124,w:2}},cannon:{hi:{s:3.573317,v:5373176,n:43035,i:6061736,m:163836,w:2},lo:{s:3.581514,v:728028,n:10858,i:901756,m:26889,w:2}},chopper:{hi:{s:6.058944,v:6389408,n:17348,i:6666976,m:88578,w:2},lo:{s:6.059582,v:955536,n:5595,i:0xff240,m:22395,w:2}},blades:{hi:{s:5.250685,v:6844132,n:832,i:6857444,m:2256,w:2},lo:{s:5.250699,v:1089848,n:551,i:1098664,m:1344,w:2}},tailrotor:{hi:{s:.820082,v:6861956,n:828,i:6875204,m:2700,w:2},lo:{s:.820484,v:1101352,n:610,i:1111112,m:1920,w:2}},bike:{hi:{s:1.157843,v:6880604,n:6508,i:6984732,m:19128,w:2},lo:{s:1.157654,v:1114952,n:3145,i:1165272,m:8703,w:2}},scooter:{hi:{s:1.235624,v:7022988,n:4217,i:7090460,m:14778,w:2},lo:{s:1.235624,v:1182680,n:2127,i:1216712,m:7521,w:2}},winA:{hi:{s:2.80028,v:7120016,n:960,i:7135376,m:3240,w:2},lo:{s:2.799501,v:1231756,n:450,i:1238956,m:1110,w:2}},winB:{hi:{s:2.80028,v:7141856,n:1260,i:7162016,m:3870,w:2},lo:{s:2.799501,v:1241176,n:637,i:1251368,m:1335,w:2}},winC:{hi:{s:2.80028,v:7169756,n:2800,i:7214556,m:8286,w:2},lo:{s:2.799501,v:1254040,n:1506,i:1278136,m:3084,w:2}},winD:{hi:{s:2.80028,v:7231128,n:1452,i:7254360,m:4158,w:2},lo:{s:2.799501,v:1284304,n:744,i:1296208,m:1434,w:2}},winE:{hi:{s:2.80028,v:7262676,n:2490,i:7302516,m:5724,w:2},lo:{s:2.799501,v:1299076,n:1217,i:1318548,m:1956,w:2}},winF:{hi:{s:2.80028,v:7313964,n:1651,i:7340380,m:5046,w:2},lo:{s:2.799501,v:1322460,n:859,i:1336204,m:1929,w:2}},balcA:{hi:{s:2.860286,v:7350472,n:3942,i:7413544,m:11226,w:2},lo:{s:2.858338,v:1340064,n:2197,i:1375216,m:4617,w:2}},balcB:{hi:{s:2.860286,v:7435996,n:3954,i:7499260,m:9882,w:2},lo:{s:2.858338,v:1384452,n:2187,i:1419444,m:4185,w:2}},balcC:{hi:{s:2.860286,v:7519024,n:3183,i:7569952,m:9258,w:2},lo:{s:2.858338,v:1427816,n:1800,i:1456616,m:3831,w:2}},balcD:{hi:{s:2.860286,v:7588468,n:2992,i:7636340,m:9294,w:2},lo:{s:2.858338,v:1464280,n:1624,i:1490264,m:3723,w:2}},balcE:{hi:{s:2.860286,v:7654928,n:4887,i:7733120,m:11814,w:2},lo:{s:2.858338,v:1497712,n:2754,i:1541776,m:5079,w:2}},balcF:{hi:{s:2.860286,v:7756748,n:2248,i:7792716,m:7332,w:2},lo:{s:2.858338,v:1551936,n:1227,i:1571568,m:2943,w:2}},fins:{hi:{s:3.50035,v:7807380,n:768,i:7819668,m:2592,w:2},lo:{s:3.499831,v:1577456,n:445,i:1584576,m:1296,w:2}},finsB:{hi:{s:3.50035,v:7824852,n:864,i:7838676,m:2916,w:2},lo:{s:3.499051,v:1587168,n:440,i:1594208,m:1458,w:2}},ribbon:{hi:{s:2.960296,v:7844508,n:816,i:7857564,m:2736,w:2},lo:{s:2.958348,v:1597124,n:487,i:1604916,m:1440,w:2}},ribbonB:{hi:{s:2.960296,v:7863036,n:1682,i:7889948,m:4140,w:2},lo:{s:2.958348,v:1607796,n:954,i:1623060,m:1842,w:2}},solar:{hi:{s:2.020202,v:7898228,n:1772,i:7926580,m:4896,w:2},lo:{s:2.331306,v:1626744,n:1100,i:1644344,m:1977,w:2}},roofbox:{hi:{s:5.80058,v:7936372,n:888,i:7950580,m:3216,w:2},lo:{s:5.80058,v:1648300,n:576,i:1657516,m:1290,w:2}},hvac:{hi:{s:2.901607,v:7957012,n:4016,i:8021268,m:13428,w:2},lo:{s:2.901608,v:1660096,n:2135,i:1694256,m:6030,w:2}},parapet:{hi:{s:1.520152,v:8048124,n:192,i:8051196,m:648,w:2},lo:{s:1.520152,v:1706316,n:192,i:1709388,m:648,w:2}},shopA:{hi:{s:4.60046,v:8052492,n:5294,i:8137196,m:17016,w:2},lo:{s:4.597973,v:1710684,n:2837,i:1756076,m:6810,w:2}},shopB:{hi:{s:4.60046,v:8171228,n:5216,i:8254684,m:17292,w:2},lo:{s:4.597973,v:1769696,n:2973,i:1817264,m:7137,w:2}},shopC:{hi:{s:4.60046,v:8289268,n:5294,i:8373972,m:17016,w:2},lo:{s:4.597973,v:1831540,n:2837,i:1876932,m:6810,w:2}},shopL:{hi:{s:4.670467,v:8408004,n:6274,i:8508388,m:19932,w:2},lo:{s:4.670467,v:1890552,n:3432,i:1945464,m:7977,w:2}},shopM:{hi:{s:4.670467,v:8548252,n:5972,i:8643804,m:19728,w:2},lo:{s:4.670467,v:1961420,n:3453,i:2016668,m:8118,w:2}},shopN:{hi:{s:4.670467,v:8683260,n:6274,i:8783644,m:19932,w:2},lo:{s:4.670467,v:2032904,n:3432,i:2087816,m:7977,w:2}},lamp:{hi:{s:6.422651,v:8823508,n:2312,i:8860500,m:9684,w:2},lo:{s:6.422686,v:2103772,n:1227,i:2123404,m:4860,w:2}},signal:{hi:{s:6.150615,v:8879868,n:6022,i:8976220,m:20700,w:2},lo:{s:6.147308,v:2133124,n:4156,i:2199620,m:9723,w:2}},bench:{hi:{s:.925576,v:9017620,n:2188,i:9052628,m:6480,w:2},lo:{s:.925593,v:2219068,n:1197,i:2238220,m:3240,w:2}},bin:{hi:{s:1.090109,v:9065588,n:2178,i:9100436,m:6972,w:2},lo:{s:1.090109,v:2244700,n:1337,i:2266092,m:3591,w:2}},bottles:{hi:{s:1.532653,v:9114380,n:8004,i:9242444,m:19116,w:2},lo:{s:1.5312,v:2273276,n:3752,i:2333308,m:6666,w:2}},hydrant:{hi:{s:.750075,v:9280676,n:658,i:9291204,m:1992,w:2},lo:{s:.750075,v:2346640,n:377,i:2352672,m:996,w:2}},bollard:{hi:{s:.880088,v:9295188,n:279,i:9299652,m:906,w:2},lo:{s:.880088,v:2354664,n:211,i:2358040,m:675,w:2}},planter:{hi:{s:1.024542,v:9301464,n:2804,i:9346328,m:5328,w:2},lo:{s:1.025372,v:2359392,n:1426,i:2382208,m:1830,w:2}},cabinet:{hi:{s:1.295129,v:9356984,n:1574,i:9382168,m:5568,w:2},lo:{s:1.295129,v:2385868,n:810,i:2398828,m:3384,w:2}},busstop:{hi:{s:3.050305,v:9393304,n:2009,i:9425448,m:7464,w:2},lo:{s:3.050376,v:2405596,n:1013,i:2421804,m:3054,w:2}},cafe:{hi:{s:2.70027,v:9440376,n:2227,i:9476008,m:6006,w:2},lo:{s:2.70027,v:2427912,n:1349,i:2449496,m:2718,w:2}},kiosk:{hi:{s:3.620362,v:9488020,n:16824,i:9757204,m:55824,w:2},lo:{s:3.620362,v:2454932,n:6440,i:2557972,m:14088,w:2}},postB:{hi:{s:1.875188,v:9868852,n:5271,i:9953188,m:23910,w:2},lo:{s:1.875188,v:2586148,n:2431,i:2625044,m:9546,w:2}},postR:{hi:{s:1.875188,v:0x989a70,n:5271,i:0x99e3e0,m:23910,w:2},lo:{s:1.875188,v:2644136,n:2449,i:2683320,m:9546,w:2}},ropeB:{hi:{s:9.301067,v:0x9a9eac,n:776,i:0x9acf2c,m:2004,w:2},lo:{s:9.301067,v:2702412,n:776,i:2714828,m:2004,w:2}},ropeW:{hi:{s:9.301067,v:0x9aded4,n:776,i:0x9b0f54,m:2004,w:2},lo:{s:9.301067,v:2718836,n:776,i:2731252,m:2004,w:2}},ropeR:{hi:{s:9.301067,v:0x9b1efc,n:776,i:0x9b4f7c,m:2004,w:2},lo:{s:9.301067,v:2735260,n:776,i:2747676,m:2004,w:2}},ropetie:{hi:{s:1.455146,v:0x9b5f24,n:480,i:0x9b7d24,m:1620,w:2},lo:{s:1.455146,v:2751684,n:480,i:2759364,m:1620,w:2}},apron:{hi:{s:5.479675,v:0x9b89cc,n:1200,i:0x9bd4cc,m:3336,w:2},lo:{s:5.479447,v:2762604,n:812,i:2775596,m:1668,w:2}},stool:{hi:{s:.530053,v:0x9beedc,n:716,i:0x9c1b9c,m:1932,w:2},lo:{s:.530124,v:2778932,n:438,i:2785940,m:966,w:2}},steps:{hi:{s:1.050105,v:0x9c2ab4,n:1032,i:0x9c6b34,m:3360,w:2},lo:{s:1.050105,v:2787872,n:640,i:2798112,m:2004,w:2}},camera:{hi:{s:1.550155,v:0x9c8574,n:732,i:0x9cb334,m:2484,w:2},lo:{s:1.550155,v:2802120,n:377,i:2808152,m:1164,w:2}},gloveB:{hi:{s:.165017,v:0x9cc69c,n:1339,i:0x9d1a4c,m:7434,w:2},lo:{s:.165047,v:2810480,n:674,i:2821264,m:3714,w:2}},gloveR:{hi:{s:.165017,v:0x9d5460,n:1339,i:0x9da810,m:7434,w:2},lo:{s:.165047,v:2828692,n:674,i:2839476,m:3714,w:2}},mover:{hi:{s:.541851,v:0x9de224,n:1240,i:0x9e2fa4,m:3942,w:2},lo:{s:.541851,v:2846904,n:981,i:2862600,m:1860,w:2}},moverB:{hi:{s:.541851,v:0x9e4e70,n:1240,i:0x9e9bf0,m:3942,w:2},lo:{s:.541851,v:2866320,n:981,i:2882016,m:1860,w:2}},array:{hi:{s:3.527591,v:0x9ebabc,n:11004,i:0xa16a7c,m:36564,w:2},lo:{s:3.528686,v:2885736,n:4226,i:2953352,m:9180,w:2}},sub:{hi:{s:1.065107,v:0xa28824,n:1142,i:0xa2cf84,m:3720,w:2},lo:{s:1.065106,v:2971712,n:659,i:2982256,m:1437,w:2}},wedge:{hi:{s:.40004,v:0xa2ec94,n:166,i:0xa2f6f4,m:492,w:2},lo:{s:.399865,v:2985132,n:94,i:2986636,m:246,w:2}},podium:{hi:{s:1.486667,v:0xa2facc,n:2364,i:0xa38e8c,m:11988,w:2},lo:{s:1.486667,v:2987128,n:1296,i:3007864,m:5955,w:2}},barrier:{hi:{s:4.160416,v:0xa3ec34,n:5286,i:0xa53694,m:13872,w:2},lo:{s:4.160498,v:3019776,n:2674,i:3062560,m:5757,w:2}},ramp:{hi:{s:4.01839,v:0xa5a2f4,n:2074,i:0xa62494,m:5052,w:2},lo:{s:4.01839,v:3074076,n:1322,i:3095228,m:2652,w:2}},jersey:{hi:{s:1.485149,v:0xa64c0c,n:672,i:0xa6760c,m:2220,w:2},lo:{s:1.485149,v:3100532,n:672,i:3111284,m:2220,w:2}}},C6=async e=>{let t=await fetch(e);if(!t.ok)throw Error(e+` `+t.status);return t.arrayBuffer()},w6=S0.name===`high`,[T6,E6]=await Promise.all([C6(`props_lo.bin`),w6?C6(`props.bin`):null]),eb=new yi,tb=new Float32Array(256).map((e,t)=>(t/255)**2.2),nb=new Map;function rb(e,{paint:t=0xffffff,lo:n=!w6}={}){let r=e+t+n;if(nb.has(r))return nb.get(r);let i=S6[e][n?`lo`:`hi`],a=n?T6:E6,o=i.n,s=new Int16Array(a,i.v,o*8),c=new Uint8Array(a,i.v,o*16),l=new Int8Array(a,i.v,o*16),u=new Float32Array(o*3),d=new Float32Array(o*3),f=new Float32Array(o*3),p=new Float32Array(o*3);eb.set(t);for(let e=0;e<o;e++){let t=e*3,n=e*16,r=c[n+9]>127;for(let r=0;r<3;r++)u[t+r]=s[e*8+r]/32767*i.s,d[t+r]=l[n+6+r]/127;f[t]=tb[c[n+10]]*(r?eb.r:1),f[t+1]=tb[c[n+11]]*(r?eb.g:1),f[t+2]=tb[c[n+12]]*(r?eb.b:1),p[t]=c[n+13]/255,p[t+1]=c[n+14]/255,p[t+2]=c[n+15]/255*16}let m=new mo;for(let[e,t]of[[`position`,u],[`normal`,d],[`color`,f],[`aM`,p]])m.setAttribute(e,new eo(t,3));return m.setIndex(new eo(i.w===2?new Uint16Array(a,i.i,i.m):new Uint32Array(a,i.i,i.m),1)),nb.set(r,m),m}var ib=class{constructor(e,{cap:t=32,near:n=13,paint:r}={}){this.lo=new p6(rb(e,{paint:r,lo:!0}),uy,t),this.hi=w6?new p6(rb(e,{paint:r,lo:!1}),uy,Math.min(t,12)):null,this.r=n*n}add(e,t,n,...r){let i=this.hi;(i&&i.m.count<i.m.instanceMatrix.count&&(e-E0.position.x)**2+(t-E0.position.y)**2+(n+E0.position.z)**2<this.r?i:this.lo).add(e,t,n,...r)}},ab=new di,ob=[];function sb(e,t,n,{paint:r,cell:i=40,far:a=18,cast:o=!0}={}){let s=new Map;for(let e of n){let t=Math.floor(e[0]/i)+`|`+Math.floor(e[2]/i);s.has(t)?s.get(t).push(e):s.set(t,[e])}for(let n of s.values()){let i=i=>{let a=new Es(rb(t,{paint:r,lo:i}),uy,n.length);return n.forEach(([e,t,n,r=0,i=1,o=1,s=1],c)=>{ab.position.set(e,t,-n),ab.rotation.set(0,-r,0),ab.scale.set(i,o,s),ab.updateMatrix(),a.setMatrixAt(c,ab.matrix)}),a.castShadow=o,a.receiveShadow=!0,a.computeBoundingSphere(),e.add(a),a},s=i(!0),c=s.boundingSphere,l=null;w6&&a&&S6[t].hi.m!==S6[t].lo.m&&(l=i(!1),l.visible=!1),ob.push([s,l,c.center,l?(a+c.radius)**2:0,((S6[t].lo.s<2.2?60:95)*(w6?1:.75)+c.radius)**2])}return e}Ty(()=>{let e=E0.position;for(let[t,n,r,i,a]of ob){let o=(r.x-e.x)**2+(r.z-e.z)**2,s=o<i;n&&(n.visible=s),t.visible=!s&&o<a}});var cb=Math.hypot,lb=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25},ub=(e,t,n)=>-lb(-e,-t,n),db=(e,t,n,r,i,a,o,s,c)=>{let l=(e-r)/o,u=(t-i)/s,d=(n-a)/c,f=cb(l,u,d),p=cb(l/o,u/s,d/c);return p<1e-9?-Math.min(o,s,c):f*(f-1)/p};function fb(e,t,n,r,i,a,o=a){let s=i[0]-r[0],c=i[1]-r[1],l=i[2]-r[2],u=e-r[0],d=t-r[1],f=n-r[2],p=Math.min(1,Math.max(0,(u*s+d*c+f*l)/(s*s+c*c+l*l)));return cb(u-s*p,d-c*p,f-l*p)-(a+(o-a)*p)}function pb(e,t,n,r){let[i,a,o]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),s=new Float32Array(i*a*o),c=(e,t,n)=>(n*a+t)*i+e,l=6*r*.5*1.733*1.5+r;for(let n=0;n<o;n+=6)for(let u=0;u<a;u+=6)for(let d=0;d<i;d+=6){let f=e(t[0]+(d+3)*r,t[1]+(u+3)*r,t[2]+(n+3)*r),p=Math.abs(f)>l;for(let l=n;l<Math.min(o,n+6);l++)for(let n=u;n<Math.min(a,u+6);n++)for(let a=d;a<Math.min(i,d+6);a++)s[c(a,n,l)]=p?f:e(t[0]+a*r,t[1]+n*r,t[2]+l*r)}let u=new Int32Array(i*a*o).fill(-1),d=[],f=[];for(let e=0;e<o-1;e++)for(let n=0;n<a-1;n++)for(let a=0;a<i-1;a++){let i=0,o=0,l=0,f=0,p=[];for(let t=0;t<8;t++)p.push(s[c(a+(t&1),n+(t>>1&1),e+(t>>2))]);for(let e=0;e<8;e++)for(let t of[1,2,4])if(!(e&t)){let n=e|t,r=p[e],a=p[n];if(r<0!=a<0){let n=r/(r-a);o+=(e&1)+(t===1?n:0),l+=(e>>1&1)+(t===2?n:0),f+=(e>>2)+(t===4?n:0),i++}}i&&(u[c(a,n,e)]=d.length/3,d.push(t[0]+(a+o/i)*r,t[1]+(n+l/i)*r,t[2]+(e+f/i)*r))}let p=new Float32Array(d.length),m=r*.7;for(let t=0;t<d.length;t+=3){let[n,r,i]=[d[t],d[t+1],d[t+2]],a=e(n+m,r,i)-e(n-m,r,i),o=e(n,r+m,i)-e(n,r-m,i),s=e(n,r,i+m)-e(n,r,i-m),c=cb(a,o,s)||1;p[t]=a/c,p[t+1]=o/c,p[t+2]=s/c}let h=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||(i?f.push(e,n,t,e,r,n):f.push(e,t,n,e,n,r))};for(let e=1;e<o-1;e++)for(let t=1;t<a-1;t++)for(let n=1;n<i-1;n++){let r=s[c(n,t,e)]<0;r!==s[c(n+1,t,e)]<0&&h(u[c(n,t-1,e-1)],u[c(n,t,e-1)],u[c(n,t,e)],u[c(n,t-1,e)],!r),r!==s[c(n,t+1,e)]<0&&h(u[c(n-1,t,e-1)],u[c(n-1,t,e)],u[c(n,t,e)],u[c(n,t,e-1)],!r),r!==s[c(n,t,e+1)]<0&&h(u[c(n-1,t-1,e)],u[c(n,t-1,e)],u[c(n,t,e)],u[c(n-1,t,e)],!r)}let g=new mo;return g.setAttribute(`position`,new W(d,3)),g.setAttribute(`normal`,new eo(p,3)),g.setIndex(f),g}var mb=77,$=()=>(mb=Math.imul(mb,1664525)+0x3c6ef35f>>>0)/4294967296,hb=Math.sin,gb=Math.cos,_b=Math.PI,vb={uTop:{value:new yi(.006,.011,.042)},uMid:{value:new yi(.06,.045,.16)},uLow:{value:new yi(.62,.24,.13)},uStar:{value:1}},yb=new fi;T0.add(yb);{let e=new hs(new wu(700,48,24),new cd({uniforms:{...ev,...vb},side:1,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec3 d; void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 d; uniform sampler2D uNoise; uniform vec3 uTop,uMid,uLow; uniform float uT,uStar; float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
     void main(){ vec3 v=normalize(d); float y=max(v.y,0.); float w=.55+.45*dot(normalize(v.xz+1e-4),normalize(vec2(.25,-1.))); vec3 c=mix(uMid,uTop,smoothstep(.03,.5,y)); c=mix(c,uLow*mix(.35,1.,w),exp(-y*11.)*.9); c+=vec3(.2,.07,.12)*exp(-y*5.)*w*.35;
      vec2 cu=v.xz/(y+.16)*.16; float n=texture2D(uNoise,cu+vec2(uT*.0009,0.)).r*.6+texture2D(uNoise,cu*2.7-vec2(uT*.0013,.3)).r*.4; float cl=smoothstep(.47,.72,n)*smoothstep(0.,.09,y); vec3 cc=mix(vec3(.3,.12,.13),vec3(.03,.035,.085),smoothstep(0.,.34,y)); cc+=uLow*.5*smoothstep(.5,.8,n)*exp(-y*6.)*w; c=mix(c,cc,cl*.8);
      vec2 s=vec2(atan(v.x,v.z)*60.,v.y*95.),id=floor(s); float r=h(id); if(r>.955){ float t=length(fract(s)-.5-(vec2(h(id+3.),h(id+7.))-.5)*.6); c+=vec3(.75,.85,1.)*smoothstep(.11,.0,t)*(r-.95)*16.*smoothstep(.08,.35,y)*(1.-cl)*uStar*(.7+.3*sin(uT*2.+r*900.)); }
      vec3 ml=normalize(vec3(-.62,.5,-.62)); float md=dot(v,ml); c+=vec3(1.1,1.08,.95)*smoothstep(.99964,.99974,md)*(.5+.6*texture2D(uNoise,v.xy*9.).r)*.95+vec3(.1,.13,.2)*pow(max(md,0.),900.)+vec3(.03,.04,.07)*pow(max(md,0.),40.);
      gl_FragColor=vec4(c,1.); }`}));e.frustumCulled=!1,e.renderOrder=-5,yb.add(e);let t=new v6,n=[];for(let e=0;e<3;e++){let t=.3+e*2*_b/3;for(let e of[-.16,.16])n.push([-74+25*gb(t+e),372+25*hb(t+e)])}t.round(8,372,22,0,158,1,9414340,.31,40),t.prism(n,0,138,1,9347773,.52),t.prism([[62,350],[98,358],[90,394],[54,386]],0,124,1,9215414,.77);for(let e=0;e<150;e++){let n=e/150*2*_b+$()*.04,r=e%3==0,i=r?170+$()*70:260+$()*180,a=(r?18:28)+$()**2.4*84;Math.abs(Math.atan2(hb(n),gb(n)))<.36&&(a=Math.min(a,r?20:44));let o=16+$()*20,s=14+$()*18;t.box(hb(n)*i,gb(n)*i,o,s,0,a,$()<.5?1:$()<.5?0:2,[7042704,8090754,5792636,9077904][e%4],$())}let r=t.build();r.frustumCulled=!1,yb.add(r);let i=d6(e=>{for(let[t,n,r]of[[8,372,158],[-74,372,138],[76,372,124]]){e.rod(t,r,n,t,r+17,n,.5,0x99a3b5,.5,.4,0,5,.12),e.ball(t,r+17.4,n,1.1,1.1,1.1,0xff2436,.5,0,9,6);for(let i=0;i<24;i++){let a=i/24*2*_b;t===8&&e.box(t+22.3*gb(a),r-1.2,n+22.3*hb(a),2.2,.7,2.2,4164863,.5,0,3.4)}}for(let t of[-1,1])e.box(0,0,0,0,0,0,0)},{cast:!1});yb.add(i)}Ty(()=>{let e=ev.uLMr.value;yb.position.set(E0.position.x*.93,-2+e.w*.5,E0.position.z*.93)});var bb=nv(new ud({vertexColors:!0,roughness:.6,side:2}),{key:`leaf`,rim:1.4,vert:e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
  { vec3 ip=instanceMatrix[3].xyz; float a=max(0.,length(position.xz)-.1); transformed.y+=sin(uT*1.3+ip.x*1.7+ip.z+position.x*1.1)*.05*a*a*.35; transformed.xz+=sin(uT*1.9+ip.z*2.+position.y*2.)*.022*a; }`)}}),xb=function(e,t){let n=new u6,r=7.4;n.path([[0,0,0],[.1,2.5,.02],[.06,5,.04],[0,r,0]],.17,7033922,.9,0,0,22,9);for(let e=0;e<24;e++){let t=e*.305+.1;n.geo(new pc(.205-t*.006,.17,.12,9,1).translate(.1*hb(t/r*_b),t,0),e%2?8217163:5981750,.95)}n.ball(0,r,0,.26,.34,.26,7232052,.9);let i=[],a=[],o=[],s=[],c=new yi,l=new U,u=(e,t,n,r,l)=>{let u=i.length/3;c.set(l);for(let s of[e,t,n])i.push(...s),a.push(r.x,r.y,r.z),o.push(c.r,c.g,c.b);s.push(u,u+1,u+2)};for(let n=0;n<e;n++){let r=n*2.39996,i=1-n/e,a=2.5+.5*hb(n*3),o=gb(r),s=hb(r),c=.2+1.5*i,d=e=>[o*a*e*(1-.18*e*e),7.550000000000001+c*e*1.25-(1.1+1.65*i*.6+.9*(1-i))*e*e*1.15,s*a*e*(1-.18*e*e)],f=n>e*.86?7035441:n%3?2972987:3895364;for(let e=0;e<t;e++){let n=.12+.88*e/t,r=d(n),i=d(Math.min(1,n+.9/t)),a=.62*hb(Math.min(1,n*1.02)*_b*.94+.12)**.6+.07;for(let e of[-1,1]){let t=-s*e,n=o*e,c=[r[0]+t*a*.82+o*a*.6,r[1]-a*.34,r[2]+n*a*.82+s*a*.6];l.set(t*.35,.9,n*.35).normalize(),u(r,i,c,l,f)}}}let d=new mo;return d.setAttribute(`position`,new W(i,3)),d.setAttribute(`normal`,new W(a,3)),d.setAttribute(`color`,new W(o,3)),d.setIndex(s),[n.build({geo:!0}),d]}(22,S0.name===`high`?20:12),Sb=(e,t=!0)=>{let n=new fi;return n.add(f6(xb[0],uy,e,t),f6(xb[1],bb,e,t)),n},Cb=(e,t,n)=>e+(t-e)*n,wb=[0xcfd8e4,0xc22d22,1858480,6054770,0xf0a21c,1777450],Tb=[`sedan`,`suv`,`hatch`,`sedan`,`hatch`,`suv`],Eb,e8=e=>(Eb||=wb.map((e,t)=>new ib(Tb[t],{paint:e,cap:40,near:14})))[e%6],t8=[[3.1,3.2],[1.5,3.5],[2.4,3.3]],n8=[`winA`,`winB`,`winC`,`winD`,`winE`,`winF`],r8=[[`balcA`,`balcD`],[`balcB`,`balcE`],[`balcC`,`balcF`]],i8=0xcfc8ba;function a8(e,t,n,{far:r=9,cast:i=!0}={}){let a={},o=(e,...t)=>(a[e]||=[]).push(t),s=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};for(let e of t.walls){if(!n(e))continue;let[t,r]=t8[e.sty],i=e.sty===1?2:1,a=(e.X-e.x)/e.L,c=(e.Z-e.z)/e.L,l=Math.atan2(e.nx,e.nz),u=e.y1-e.y0,d=e.seed%1*97,f=r8[Math.floor(s(d,1,1)*3)],p=s(d,2,2)<.3?9:2+Math.floor(s(d,3,3)*2),m=Math.floor(s(d,4,4)*p);for(let n=Math.ceil(e.u/t-.01);(n+i)*t<=e.u+e.L+.03;n+=i){let h=(n+i/2)*t-e.u,g=e.x+a*h,_=e.z+c*h;for(let t=0;(t+1)*r<=u+.02;t++){let i=e.y0+t*r,a=s(n+d,t,5);e.sty===1?o(s(d,t,8)<.3?`finsB`:`fins`,g,i,_,l):e.sty===2?o(s(n,t,d)<.25?`ribbonB`:`ribbon`,g,i,_,l):(n%p+p)%p===m&&t>0?o(f[a<.5?0:1],g,i,_,l):o(t?n8[Math.min(5,Math.floor(a*6.6))%6]:n8[a<.5?0:1],g,i,_,l)}}let h=Math.max(1,Math.round(e.L/3)),g=e.L/h/3;for(let t=0;t<h;t++){let n=(t+.5)*(e.L/h);o(`parapet`,e.x+a*n-e.nx*.08,e.y1,e.z+c*n-e.nz*.08,l,g)}let _=(t,n,r,i)=>o(t,e.x+a*n-e.nx*r,e.y1,e.z+c*n-e.nz*r,i);if(e.L>7){let t=s(d,6,6);_(`solar`,e.L*.25,1.9,l+.5*(t-.5)),t>.3&&_(`solar`,e.L*.25+2.6,2,l+.5*(t-.5)),_(t<.55?`roofbox`:`hvac`,e.L*.74,3.6,l)}}for(let[t,n]of Object.entries(a))sb(e,t,n,{paint:i8,far:r,cast:i})}var o8;function s8(){if(o8)return o8;let e=(e,t,n)=>{let r=Math.abs(e),i=lb(db(r,t,n,0,1.27,.02,.29,.34,.72),db(r,t,n,0,1.28,-.56,.3,.37,.34),.12);return i=lb(i,db(r,t,n,0,1.26,.5,.28,.38,.33),.12),i=lb(i,fb(r,t,n,[0,1.42,.62],[0,2.02,1.05],.235,.13),.14),i=lb(i,db(r,t,n,0,2.06,1.12,.105,.135,.16),.07),i=lb(i,fb(r,t,n,[0,2.04,1.16],[0,1.74,1.5],.1,.066),.07),i=lb(i,db(r,t,n,0,1.72,1.52,.072,.07,.085),.04),i=lb(i,fb(r,t,n,[.06,2.14,1.04],[.09,2.32,1.06],.034,.008),.03),i=ub(i,-db(r,t,n,.1,2.07,1.2,.02,.022,.026),.02),i=lb(i,fb(r,t,n,[.13,1.1,.56],[.15,.95,.55],.14,.1),.1),lb(i,fb(r,t,n,[.14,1.15,-.62],[.16,.95,-.64],.19,.115),.1)},t=d6(t=>{let n=pb(e,[-.5,.75,-1.1],[.5,2.45,1.75],.036);n.rotateY(_b),t.geo(n,e=>-e.z>1.43&&e.y<1.85?1774096:5911330,.5);for(let e=0;e<17;e++){let n=e/16;t.ball(.03*hb(e*2),Cb(1.62,2.23,n),Cb(.42,.98,n),.05,.13,.1,1511438,.7,0,0,8)}t.path([[0,1.5,-.85],[0,1.42,-1.08],[.03,1,-1.16],[0,.55,-1.1]],.075,1511438,.7,0,0,14,7),t.rbox(0,1.6,-.05,.5,.1,.62,.05,1708560,.5);for(let e of[1,-1])t.rbox(.3*e,1.28,-.08,.05,.5,.62,.02,1583704,.7),t.box(.328*e,1.12,-.08,.012,.05,.6,0xd6f0ff,.4,0,.8),t.ball(.098*e,2.075,1.19,.02,.022,.024,328965,.1),t.path([[.11*e,1.84,1.36],[.2*e,1.75,.8],[.12*e,1.82,.25]],.012,1182730,.6,0,0,10,5);t.geo(new Tu(.108,.013,6,18).rotateX(.9).translate(0,1.86,-1.36),1182730,.6)},{geo:!0}),n=d6(e=>{e.rod(0,0,0,0,-.48,0,.125,5911330,.5,0,0,12,.07),e.ball(0,-.48,0,.074,.08,.08,4860444,.5)},{geo:!0}),r=d6(e=>{e.rod(0,0,0,0,-.42,0,.066,2758933,.5,0,0,12,.046);for(let t of[-.16,-.26])e.rod(0,t,0,0,t-.05,0,.068,0xe4f36a,.4,0,1.2,12);e.rod(0,-.42,0,0,-.54,.03,.055,1051659,.5,0,0,12,.078)},{geo:!0});return o8={body:new p6(t,uy,6),up:new p6(n,uy,24),low:new p6(r,uy,24)}}var c8=h6(440,320,(e,t,n)=>{e.createLinearGradient(0,0,t,0),e.fillStyle=`#f4f6fb`,e.fillRect(0,0,t,n),e.fillStyle=`#1b50b4`,e.fillRect(0,n*.094,t,n*.156),e.fillRect(0,n*.75,t,n*.156),e.strokeStyle=`#1b50b4`,e.lineWidth=n*.034,e.lineJoin=`miter`;for(let r of[1,-1]){e.beginPath();for(let i=0;i<3;i++){let a=-_b/2*r+i*2*_b/3;e.lineTo(t/2+gb(a)*n*.19,n/2+hb(a)*n*.19)}e.closePath(),e.stroke()}}),l8=(e,t)=>h6(256,176,(n,r,i)=>{n.fillStyle=e,n.fillRect(0,0,r,i),n.fillStyle=`#fff`,n.fillRect(0,i*.4,r,i*.2),n.fillStyle=t,n.font=`900 30px Arial`}),u8=h6(440,300,(e,t,n)=>{e.fillStyle=`#f09a12`,e.fillRect(0,0,t,n)});{let e=new Image;e.onload=()=>{u8.image.getContext(`2d`).drawImage(e,110,4,212,292),u8.needsUpdate=!0},e.src=`golani.webp`}var d8=class{constructor(e,t){let n=new wf,r=new Su(1,1,18,8);n.index=r.index;for(let e of[`position`,`normal`,`uv`])n.setAttribute(e,r.attributes[e]);this.a=new Float32Array(t*4),this.b=new Float32Array(t*4),this.cap=t,this.n=0,this.g=n;for(let[e,t]of[[`iA`,this.a],[`iB`,this.b]]){let r=new K(t,4);r.setUsage(gt),n.setAttribute(e,r)}let i=nv(new ud({map:e,roughness:.75,side:2,emissive:0xffffff,emissiveMap:e,emissiveIntensity:.07}),{key:`flag`,rim:.8,vhead:`attribute vec4 iA,iB;`,vert:e=>{e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`float fu=uv.x,fv=1.-uv.y,ft=uT*5.2+iB.z; float wa=fu*8.-ft+fv*1.4; float am=iB.y*.16*smoothstep(0.,.35,fu); float wv=sin(wa)*am+sin(wa*1.9+1.3)*am*.35; float dw=(cos(wa)*8.*am+cos(wa*1.9+1.3)*15.2*am*.35)/iB.x; vec2 fd=vec2(cos(iA.w),sin(iA.w)); vec3 objectNormal=normalize(vec3(fd.y,0.,-fd.x)*-1.-vec3(fd.x,0.,fd.y)*-dw*-1.+vec3(0.,.12*sin(wa),0.));`).replace(`#include <begin_vertex>`,`vec3 transformed=iA.xyz+vec3(fd.x,0.,fd.y)*fu*iB.x*(1.-.05*fu)+vec3(-fd.y,0.,fd.x)*wv+vec3(0.,-fv*iB.y-fu*fu*.1*iB.x+.05*sin(wa*.7)*fu*iB.y,0.);`)}});this.m=new hs(n,i),this.m.frustumCulled=!1,this.m.receiveShadow=!0,T0.add(this.m)}add(e,t,n,r,i,a,o){if(this.n>=this.cap)return;let s=this.n++*4;this.a[s]=e,this.a[s+1]=t,this.a[s+2]=-n,this.a[s+3]=r,this.b[s]=i,this.b[s+1]=a,this.b[s+2]=o}},f8={israel:new d8(c8,130),golani:new d8(u8,24),red:new d8(l8(`#e01e3c`),6),blue:new d8(l8(`#2468f0`),6)},p8=new p6(d6(e=>e.rod(0,0,0,0,1,0,.016,0xc9945c,.6,0,0,6),{geo:!0}),uy,170);Ty(()=>{for(let e of Object.values(f8))e.n=0}),Ey(()=>{for(let e of Object.values(f8))e.g.instanceCount=e.n,e.m.visible=e.n>0,e.g.attributes.iA.needsUpdate=e.g.attributes.iB.needsUpdate=!0});function m8(e,t,n,r,i,a,o=1,s=1){p8.add(e,t,n,0,[s,r,s]);let c=(a===`golani`?1.12:1.06)*o;f8[a].add(e,t+r-.02,n,i,c,c*.68,e*3+n)}var h8=[[`ממשלה של|שמאלנים`,`#163a86`,`#fff`],[`לכו|הביתה`,`#111`,`#ffd21f`],[`נוחבות|הביתה`,`#fff`,`#c4212b`],[`רק ביבי`,`#fff`,`#1c57b8`],[`אייזנקוט|הביתה`,`#fff`,`#222d4a`]].map(([e,t,n])=>{let r=h6(256,168,(r,i,a)=>{r.fillStyle=n,r.fillRect(0,0,i,a),r.strokeStyle=t,r.globalAlpha=.35,r.lineWidth=5,r.strokeRect(9,9,i-18,a-18),r.globalAlpha=1,r.fillStyle=t,r.direction=`rtl`,r.textAlign=`center`,r.textBaseline=`middle`,r.font=`900 84px Arial`;let o=e.split(`|`),s=o.length>1?a*.36:a*.5;do r.font=`900 `+s+`px Arial`,s-=2;while(o.some(e=>r.measureText(e).width>i*.86));o.forEach((e,t)=>r.fillText(e,i/2,a*.53+(t-(o.length-1)/2)*a*.39))});return new p6(new Su(.92,.6),nv(new ud({map:r,roughness:.8,side:0,emissive:0xffffff,emissiveMap:r,emissiveIntensity:.05}),{key:`sign`}),40)});function g8(e,t,n,r,i,a=0){let o=h8[Math.abs(e)%h8.length];o.add(t+.012*hb(i),n+.55,r+.012*gb(i),i+_b,1,0,a),o.add(t,n+.55,r,i,1,0,-a),p8.add(t,n-.35,r,0,[1.1,1.2,1.1])}function _8(e,t,n,r,i=1,a=S0.parts){let o=.85+.15*hb(r*11+e)*hb(r*7.3+n);_v(e,n,6.5*i,6.5*i,190*o,78*o,14),_v(e,n,2.2*i,2.2*i,150*o,70*o,12);for(let a=0;a<11;a++){let o=a*2.4,s=.4*Math.sqrt(a/11)*i;oy(2,e+s*gb(o),t+.02,n+s*hb(o)*.8,(.34+.12*hb(a*5))*i,1,1,1,.9,a*.37+e,0,1.5+.7*(1-a/11)+.2*hb(r*6+a))}let s=Math.round(26*a);for(let a=0;a<s;a++){let o=(r*.55+a*.372)%1;oy(5,e+hb(a*17+o*3)*.5*i+o*.7,t+.3+o*3.6*i,n+gb(a*31+o*2)*.4*i,.016*(1.2-o),6,2.2,.4,1-o)}for(let a=0;a<7;a++){let o=(r*.2+a/7)%1;oy(1,e+o*1.4+.2*hb(a*5),t+1.1*i+o*4.2,n+.3*gb(a*7),(.4+o*1.5)*i,.5,.45,.45,.3*hb(o*_b),a*.7+e,a)}sy(e,t+.7*i,n,3.2*i,`255,96,20`,.26*o)}var{min:v8,PI:y8}=Math,b8=[0xff4f7a,3782911,0xffd23f,8257434,0xff7a2f,0xb07bff],x8=e=>{let t;return()=>t||=e()};function S8(e,t,n,r=60){let i=new Map;for(let e of t){let t=Math.floor(e[2]/r);i.has(t)?i.get(t).push(e):i.set(t,[e])}for(let t of i.values()){let r=n(t);r.traverse(e=>{e.frustumCulled=!0}),e.add(r)}}var C8=(e,t,n)=>h6(e,t,r=>n(r,e,t)),w8=e=>{let t=Math.sin(e*91.7)*4375.5;return t-Math.floor(t)},T8=e=>C8(1024,384,(t,n,r)=>{let i=[[`#3a2412`,`#ffb566`],[`#22303f`,`#bfe2ff`],[`#33301d`,`#ffe6a6`],[`#3a1c2c`,`#ff9cc4`],[`#15332b`,`#a6ffd6`],[`#2b2036`,`#ffc890`]][e],a=t.createLinearGradient(0,0,0,r);a.addColorStop(0,i[1]),a.addColorStop(.22,i[0]),a.addColorStop(1,`#0d0b10`),t.fillStyle=a,t.fillRect(0,0,n,r);for(let e=0;e<9;e++){let n=60+e*113,r=t.createRadialGradient(n,30,2,n,60,150);r.addColorStop(0,`#fff6df`),r.addColorStop(.1,i[1]),r.addColorStop(1,`rgba(0,0,0,0)`),t.globalAlpha=.5,t.fillStyle=r,t.fillRect(n-150,0,300,260),t.globalAlpha=1}let o=[`#c8452f`,`#e0a12e`,`#3d7cc9`,`#4f9c58`,`#d8d2c4`,`#8a4fae`,`#d97b96`,`#2f3b4c`];if(e===0||e===2)for(let r=0;r<3;r++){t.fillStyle=`#5a3a20`,t.fillRect(30,130+r*62,n-60,8);for(let n=0;n<60;n++){let i=7+w8(n+r*70)*9,a=20+w8(n*3+r)*30;t.fillStyle=o[Math.floor(w8(n*7+r*13)*8)],t.beginPath(),t.roundRect(38+n*16,130+r*62-a,i,a,e?1:5),t.fill()}}if(e===0||e===5){t.fillStyle=`#6b4022`,t.fillRect(0,285,n,99),t.fillStyle=`#94602f`,t.fillRect(0,278,n,12);for(let e=0;e<4;e++)E8(t,130+e*240+w8(e)*60,286,130,e%2?`#1b1a22`:`#2d2430`,o[e])}if(e===1||e===3){t.fillStyle=`#8d8a92`,t.fillRect(60,128,n-120,4);for(let n=0;n<34;n++)t.fillStyle=o[Math.floor(w8(n*5+e)*8)],t.beginPath(),t.moveTo(70+n*26,132),t.lineTo(92+n*26,138),t.lineTo(90+n*26,215+w8(n)*30),t.lineTo(68+n*26,215+w8(n)*30),t.fill();for(let n=0;n<5;n++)E8(t,110+n*200,384,215,`#e7ded4`,o[(n*3+e)%8])}if(e===4)for(let e=0;e<70;e++){let r=w8(e)*n,i=200+w8(e*3)*170;t.strokeStyle=`#2f7a3f`,t.lineWidth=4,t.beginPath(),t.moveTo(r,384),t.quadraticCurveTo(r,i+60,r+w8(e*9)*30-15,i),t.stroke(),t.fillStyle=[`#ff5d7a`,`#ffd04f`,`#ffffff`,`#ff8f3d`,`#c86bff`][e%5];for(let e=0;e<6;e++)t.beginPath(),t.arc(r+11*Math.cos(e),i+11*Math.sin(e),8,0,7),t.fill()}if(e===5)for(let e=0;e<46;e++){let n=40+e*21;t.fillStyle=[`#2f8f5a`,`#c98a2b`,`#b5412f`,`#d9e2ea`][e%4],t.globalAlpha=.9,t.beginPath(),t.roundRect(n,160,11,48,4),t.fill(),t.fillRect(n+3,144,5,18),t.globalAlpha=1}let s=t.createLinearGradient(0,0,n,r);s.addColorStop(.3,`rgba(255,255,255,0)`),s.addColorStop(.36,`rgba(255,255,255,.1)`),s.addColorStop(.44,`rgba(255,255,255,.02)`),s.addColorStop(.5,`rgba(255,255,255,.08)`),s.addColorStop(.54,`rgba(255,255,255,0)`),t.fillStyle=s,t.fillRect(0,0,n,r)});function E8(e,t,n,r,i,a){e.fillStyle=i,e.beginPath(),e.ellipse(t,n-r*.9,r*.075,r*.1,0,0,7),e.fill(),e.fillRect(t-r*.03,n-r*.82,r*.06,r*.1),e.fillStyle=a,e.beginPath(),e.moveTo(t-r*.17,n-r*.72),e.quadraticCurveTo(t,n-r*.8,t+r*.17,n-r*.72),e.lineTo(t+r*.13,n-r*.28),e.lineTo(t-r*.13,n-r*.28),e.fill(),e.fillRect(t-r*.22,n-r*.7,r*.07,r*.34),e.fillRect(t+r*.15,n-r*.7,r*.07,r*.34),e.fillStyle=`#20222c`,e.fillRect(t-r*.11,n-r*.28,r*.09,r*.28),e.fillRect(t+r*.02,n-r*.28,r*.09,r*.28)}var ex=[`קפה הפינה`,`סטייל`,`ספרים`,`בוטיק לילה`,`פרחים`,`בר השדרה`,`מאפייה`,`אופנה`,`מכולת`,`נעליים`,`משתלה`,`קוקטיילים`],tx=(e,t,n)=>nv(new ud({map:e,emissive:0xffffff,emissiveMap:e,emissiveIntensity:t,roughness:.25,transparent:n,alphaTest:n?.15:0}),{key:`lit`+n}),nx=x8(()=>({plane:new Su(1,1),win:[0,1,2,3,4,5].map(e=>tx(T8(e),.9,!1)),sign:ex.map((e,t)=>tx(C8(640,112,(n,r,i)=>{let a=`#`+b8[t%6].toString(16).padStart(6,`0`);n.direction=`rtl`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`900 84px Arial`,n.lineJoin=`round`,n.strokeStyle=a,n.lineWidth=5,n.strokeText(e,r/2,i/2+4),n.globalAlpha=1,n.fillStyle=`#ffe9c8`,n.fillText(e,r/2,i/2+4)}),.75,!0))})),rx=null,ix=()=>{rx={win:[[],[],[],[],[],[]],sign:ex.map(()=>[]),face:{}}},ax=e=>{let t=nx();for(let n of[`win`,`sign`])rx[n].forEach((r,i)=>r.length&&S8(e,r,e=>f6(t.plane,t[n][i],e,!1),120));for(let[t,n]of Object.entries(rx.face))sb(e,t,n,{far:14})};function ox(e,t,n,r,i,a){let o=t=>[e+t*Math.cos(r),n-t*Math.sin(r)],s=a>7,c=s?8.4:6,l=rx.win[i%6],[u,d]=o(-.09),[f,p]=o(-.355),[m,h]=o(-.1-i%2*.012),g=a/c;l.push([u,t+1.75,d,r+y8/2,a,2.7]),rx.sign[i%12].push([f,t+3.71,p,r+y8/2,v8(4.4,a*.7),v8(4.4,a*.7)*.175]);let _=(s?[`shopL`,`shopM`,`shopN`]:[`shopA`,`shopB`,`shopC`])[(i*7+(i>>2))%3];(rx.face[_]||=[]).push([m,t,h,Math.atan2(-Math.cos(r),Math.sin(r)),g,.96,1])}var sx=Math.sin,cx=Math.PI,lx=new fi;lx.visible=!1,T0.add(lx);var ux=lx,dx=[],fx=(e,t,n,r={})=>h6(t,n,i=>{i.fillStyle=r.bg||`#0a3fa8`,i.fillRect(0,0,t,n),r.pre?.(i,t,n),i.direction=`rtl`,i.textAlign=`center`,i.textBaseline=`middle`,e.forEach(([e,r,a,o])=>{i.fillStyle=o||`#fff`,i.font=`900 ${a}px Arial`,i.fillText(e,t/2,r*n,t*.92)})});lx.add(b6(fy.pave,0,2,64,56,4),y6(fy.road,[[-6,4,30],[6,4,30],[6,0,46],[-6,0,46]]),b6(fy.road,0,60,320,28,0),b6(fy.road,0,-60,90,68,3.99),b6(fy.pave,-150,2,236,56,3.97),b6(fy.pave,150,2,236,56,3.97));var px=[];for(let e of[48.5,53.5,58.5,63.5,68.5])for(let t=-22;t<22;t++)px.push([t*6,e,e===58.5?6:3.1,.15,.004,e===58.5?0xffc23a:0xf1f3fa]);px.push([0,47.1,300,.16,.004,0xffb52e],[0,70.6,300,.16,.004,0xffb52e]);for(let e=0;e<15;e++)px.push([e*3-21,24.2,1.5,2.6,4.004,0xe9ebf2]);for(let e=0;e<13;e++)for(let t of[-1,1])px.push([t*6.4,-10+e*3.15,.12,1.9,4.004,0xf2d27a]);for(let[e,t]of[[-40,51],[30,56],[-12,61],[44,66]]){let n=t<58?1:-1;px.push([e,t,2.6,.16,.004,0xeef1f8]);for(let r of[1,-1])px.push([e+n*1.1,t+r*.28,.8,.15,.004,0xeef1f8,n*r*.7])}lx.add(x6(px,fy.paint));var mx=6121084,hx=9144980;lx.add(d6(e=>{for(let t of[-1,1]){e.fence(t*23,4,-16,t*23,4,29.6),e.fence(t*6.15,4,29.6,t*23,4,29.6),e.fence(t*6.1,4,30,t*6.1,.02,46),e.box(t*63,1.95,30.05,114,4.1,.5,hx,.9);for(let n=0;n<30;n++)e.box(t*(7.6+n*3.6),1.95,30.36,.34,4.1,.22,0x9a98a0,.9);e.box(t*63,4.06,30.1,114,.18,.78,0xa8a6ad,.8),e.box(t*63,3.9,30.38,112,.05,.05,3966719,.4,0,5),e.box(t*6.15,1.6,38,.36,4.6,16,hx,.9),e.box(t*56,-.12,38.3,99,.2,16.2,2237742,.95);for(let n=0;n<26;n++)e.ball(t*(8.5+n*3.7%88),.35,33+n*5.3%11,.8+.5*sx(n),.5,.8,2377007,.9,0,0,8);for(let n=0;n<31;n++)e.rbox(t*22.5,4.12,-15+n*1.48,.42,.26,1.45,.04,n%2?0xc8322c:0xdfe3ea,.6);e.rbox(36*t,4.1,47,1.7,8.2,2,.25,hx,.85),e.rbox(36*t,4.1,71.4,1.7,8.2,2,.25,hx,.85),e.rbox(36*t,8.6,59,7.4,.9,58,.1,0x9a99a2,.85);for(let n of[-2.6,-.9,.9,2.6])e.box(36*t+n,7.9,59,.5,.7,56,7631999,.9);for(let n of[-1,1])e.box(36*t+n*3.6,9.35,59,.22,.75,58,0xa6a4ad,.8),e.box(36*t+n*3.73,8.5,59,.05,.1,57,n*t<0?3114751:0xff9a3c,.4,0,7),e.fence(36*t+n*3.6,9.7,33,36*t+n*3.6,9.7,86)}e.fence(-23,4,-16,23,4,-16);for(let t=-110;t<111;t+=5)e.box(t,1.75,73.3,4.94,3.5,.45,7039606,.9),e.box(t,3,73.02,4.9,.1,.12,0xb27f4f,.8),e.box(t,1.2,73.02,4.4,1.5,.1,t%10?5921126:6447472,.95);e.geo(gx(220).translate(0,0,-71.7),0xa7a9b4,.8);for(let t=-108;t<109;t+=4)e.box(t,.62,71.42,.16,.1,.03,0xff7a28,.3,0,2.2);e.fence(-110,3.5,73.3,110,3.5,73.3),e.box(0,1.7,88,320,3.4,29,1909033,.95);for(let t of[-5.7,5.7])e.rod(t,3.9,30,t,10.3,30,.14,mx,.4,.8,0,10),e.rod(t,10.1,30,t*.7,10.1,30,.09,mx);for(let t of[9.7,10.2])e.rod(-5.7,t,30,5.7,t,30,.07,mx);for(let t=0;t<12;t++)e.rod(-5.7+t*.95,t%2?9.7:10.2,30,-4.75+t*.95,t%2?10.2:9.7,30,.035,mx);for(let t of[46.2,72])e.rod(-22,0,t,-22,8.2,t,.2,mx,.4,.8,0,10);for(let t of[7.3,8.1])for(let n of[-.35,.35])e.rod(-22+n,t,46.2,-22+n,t,72,.07,mx);for(let t=0;t<26;t++)e.rod(-21.65,t%2?7.3:8.1,46.2+t,-21.65,t%2?8.1:7.3,47.2+t,.035,mx)}));function gx(e){let t=new ul;t.moveTo(-.32,0),t.lineTo(-.32,.09),t.lineTo(-.17,.32),t.lineTo(-.1,.86),t.lineTo(.1,.86),t.lineTo(.17,.32),t.lineTo(.32,.09),t.lineTo(.32,0);let n=new vu(t,{depth:e,bevelEnabled:!1});return n.rotateY(cx/2),n.translate(-e/2,0,0),n}{let e={},t=(t,...n)=>(e[t]||=[]).push(n);ix();for(let e of[-1,1]){let n=-e*cx/2;for(let r of[-9,2,13])t(`bench`,e*20.5,4,r,n),t(`bin`,e*20.5,4,r+1.7,n),t(`planter`,e*21.3,4,r+4.6,n);for(let n=0;n<5;n++)t(`jersey`,e*(8.2+n*3.1),4,28.8);for(let n=0;n<9;n++)t(`bollard`,e*23.6,4,-14+n*4.6);for(let r=0;r<6;r++){let i=-17+r*8.6;ox(e*32,4,i,e>0?0:cx,r+(e>0?6:0),8),r%2?t(`cafe`,e*30.3,4,i-2.2,r):t(`planter`,e*30.6,4,i+3.6,n),r%3==1&&t(`cabinet`,e*31.2,4,i+4.3,n),r%3==2&&t(`bottles`,e*30.8,4,i+4.3,n)}t(`kiosk`,e*26.6,4,20.5),t(`busstop`,e*26.6,4,-6,n),t(`hydrant`,e*24.6,4,9),t(`bike`,e*24.8,4,3,.4),t(`scooter`,e*24.8,4,4.1,.6),t(`scooter`,e*24.7,4,5.1,.5)}for(let[t,n]of Object.entries(e))sb(lx,t,n);ax(lx)}lx.add(g6(fx([[`איילון`,.36,120],[`Ayalon Hwy 20`,.68,48],[`↓`,.88,60,`#ffd23f`]],720,260,{pre:(e,t,n)=>{e.strokeStyle=`#fff`,e.lineWidth=8,e.strokeRect(10,10,t-20,n-20)}}),5.6,1.95,0,8.6,29.8,0,{glow:.42}));for(let[e,t,n]of[[52,`איילון דרום`,`Ayalon South`],[65.5,`חיפה`,`Haifa  ·  נתניה`]])for(let r of[1,-1])lx.add(g6(fx([[t,.36,92],[n,.74,46]],640,250,{bg:`#0b6b45`,pre:(e,t,n)=>{e.strokeStyle=`#fff`,e.lineWidth=7,e.strokeRect(9,9,t-18,n-18)}}),6.4,2.5,-22-r*.5,7.7,e,r*cx/2,{glow:.35}));{let e=new v6,t=[0xb9b2a8,0x9aa3b4,0xc4b59c,9080992,0xad9f97];for(let n of[-1,1])for(let r=0;r<6;r++){let i=-17+r*8.6,a=15+$()*22;e.box(n*40,i,16,8.5,8.2,4+a,r%3==1?2:0,t[(r+(n>0?2:0))%5],$()),e.box(n*40.1,i,15.8,8.4,4,8.2,0,2895928,.1)}for(let n=0;n<9;n++)for(let r of[-1,1])e.box(r*(20+$()*3),-32-n*13,22,12,4,16+$()*30,+(n%3==0),t[n%5],$());for(let n=0;n<15;n++)e.box(-118+n*17+$()*3,112+$()*16,14.5,14,3,18+$()*34,n%3==2?1:n%2?0:2,t[n%5],$());for(let n of[-1,1])for(let r=0;r<5;r++)e.box(n*(58+r*15),20-$()*5,13,14,4,18+$()*26,r%2?0:1,t[r%5],$());lx.add(e.build()),a8(lx,e,e=>e.y0>=3&&(Math.abs(e.x)<34&&Math.abs(e.X)<34&&e.z>-30&&e.nx*e.x<-.5||e.z<-26&&Math.abs(e.x)<14&&e.nx*e.x<-.5||e.nz<-.9&&e.z>90&&Math.abs(e.x)<75))}{let e=[];for(let t of[-1,1])for(let n=0;n<5;n++)e.push([t*19,4,-9+n*10,$()*6,.95+$()*.2],[t*28.5,4,-14+n*10,$()*6,.9+$()*.25]);for(let t=0;t<34;t++)e.push([-82+5*t,3.4,77+$()*6,$()*6,.75+$()*.35]);for(let t of[-1,1])for(let n=0;n<6;n++)e.push([t*(12+n*12),-.1,36+$()*6,$()*6,.8+$()*.2]);lx.add(Sb(e));let t=[],n=(e,n,r,i)=>{dx.push([e,n,r,i]),t.push([e,n,r,i>0?0:cx])};for(let e of[-1,1]){for(let t=0;t<5;t++)n(e*21,4,-13+t*10,-e),(t!==2||e>0)&&n(e*12.6,4,-18+t*11.4,-e);for(let t=0;t<3;t++)n(e*5.85,(46-(31+t*6.6))/4,31+t*6.6,-e);for(let t=0;t<6;t++)n(e*(7+t*15),0,72.6,-e)}sb(lx,`lamp`,t)}var _x=-6.3,vx=5.58,yx=5.6,bx=(e,t,n,r,i,a,o)=>{let s=[i-t,a-n,o-r],c=Math.hypot(...s),l=Math.abs(s[1])>c*.5?[[.16,0,.16],[-.16,0,.16],[.16,0,-.16],[-.16,0,-.16]]:[[0,.16,.16],[0,-.16,.16],[0,.16,-.16],[0,-.16,-.16]];for(let[s,c,u]of l)e.rod(t+s,n+c,r+u,i+s,a+c,o+u,.028,0xb9c1d0,.3,.9,0,6);let u=Math.round(c/.42);for(let i=0;i<u;i++){let a=i/u,o=(i+1)/u,c=l[i%4],d=l[[1,3,0,2][i%4]];e.rod(t+s[0]*a+c[0],n+s[1]*a+c[1],r+s[2]*a+c[2],t+s[0]*o+d[0],n+s[1]*o+d[1],r+s[2]*o+d[2],.016,0x9aa3b5,.3,.9,0,5)}};lx.add(d6(e=>e.at(_x,vx,yx,0,0,0,1,()=>{e.rbox(0,-.82,0,12.7,1.5,4.6,.04,1316900,.7),e.box(0,-.04,0,12.8,.1,4.7,2896188,.35,.2),e.box(0,-.03,-2.37,12.8,.07,.05,4165119,.4,0,8);for(let t=0;t<16;t++)e.box(-5.9+t*.787,-.85,-2.31,.04,1.4,.03,2831174,.5,.5);for(let t of[-1,1])bx(e,t*6.15,-1.5,.4,t*6.15,5.6,.4),bx(e,t*6.15,-1.5,2.3,t*6.15,5.6,2.3);bx(e,-6.15,5.45,.4,6.15,5.45,.4),bx(e,-6.15,5.45,2.3,6.15,5.45,2.3),e.rbox(0,5.85,1.35,13.2,.1,3.2,.04,1119261,.8),e.rbox(0,2.5,2.15,10.9,4.5,.25,.05,790036,.6);for(let t=0;t<5;t++)e.rbox(6.9+t*.3,-.35-t*.28,1.2,.34,.1,1.5,.02,3752014,.5,.5)})));{let e=(e,...t)=>sb(lx,e,t.map(([e,t,n,r=cx,...i])=>[_x+e,vx+t,yx+n,r,...i]),{far:40}),t=[],n=[];for(let e=0;e<12;e++)(e%3?n:t).push([-5.5+e,5.24,.3]);e(`mover`,...t),e(`moverB`,...n),e(`array`,[-5.1,5.2,-.9],[5.1,5.2,-.9]),e(`podium`,[0,0,-1.55]),e(`wedge`,[-2.1,.01,-1.95,0],[2.1,.01,-1.95,0],[-3.6,.01,-1.95,0],[3.6,.01,-1.95,0]),e(`sub`,...[-1,1].flatMap(e=>[0,1,2].map(t=>[e*(3.45+t*1.06),-1.56,-2.85])))}var xx=new ud({color:329484,roughness:.4,emissive:0xffffff,emissiveMap:h6(1200,480,(e,t,n)=>{let r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,`#0a2d8c`),r.addColorStop(.5,`#1757d6`),r.addColorStop(1,`#0a2470`),e.fillStyle=r,e.fillRect(0,0,t,n),e.globalAlpha=.16,e.fillStyle=`#9fd0ff`;for(let r=0;r<9;r++)e.beginPath(),e.moveTo(t/2,n*1.2),e.lineTo(r/8*t*1.4-t*.2,-40),e.lineTo(r/8*t*1.4-t*.13,-40),e.fill();e.globalAlpha=1,e.direction=`rtl`,e.textAlign=`center`,e.textBaseline=`middle`,e.shadowColor=`#001040`,e.shadowBlur=18,e.fillStyle=`#fff`,e.font=`900 230px Arial`,e.fillText(`קפלן`,t/2,n*.36),e.fillStyle=`#ffd230`,e.font=`900 108px Arial`,e.fillText(`נגד ממשלת ההונאה`,t/2,n*.79,t*.92)}),emissiveIntensity:1.15});nv(xx,{key:`led`,frag:e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 { vec2 g=fract(vEmissiveMapUv*vec2(300.,120.)); float far=clamp(fwidth(vEmissiveMapUv.x)*300.,0.,1.); totalEmissiveRadiance*=mix(.45+.9*smoothstep(.5,.15,length(g-.5)),.75,far)*(1.+.5*exp(-pow(fract(vEmissiveMapUv.x*.5+vEmissiveMapUv.y*.16-uT*.12)-.5,2.)*260.)); }`)}});{let e=new hs(new Su(10.5,4.2),xx);e.position.set(_x,8.129999999999999,-7.59),e.rotation.y=0,lx.add(e)}lx.add(g6(fx([[`דמוקרטיה`,.54,150,`#ffde46`]],1e3,190,{bg:`#0d1d52`}),8,1.1,_x,4.73,3.2399999999999998,0,{glow:.45}));var Sx=new cd({uniforms:{...ev},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying float v; varying vec3 c; varying vec3 n; varying vec3 e; void main(){ v=uv.y; c=instanceColor; vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.); n=normalize((modelViewMatrix*instanceMatrix*vec4(normal.x,0.,normal.z,0.)).xyz); e=normalize(-p.xyz); gl_Position=projectionMatrix*p; }`,fragmentShader:`varying float v; varying vec3 c,n,e; void main(){ float f=pow(abs(dot(normalize(n),normalize(e))),2.2); gl_FragColor=vec4(c*f*pow(clamp(v,0.,1.),2.4)*.5,1.); }`}),Cx=new Es(new pc(.1,1,1,20,1,!0).translate(0,-.5,0),Sx,14);Cx.frustumCulled=!1,Cx.layers.set(2),Cx.setColorAt(0,new yi),lx.add(Cx);var wx=new di,Tx=new yi;function Ex(e){for(let t=0;t<14;t++){let n=t>=10,r=t-10;if(n)wx.position.set(_x+(r<2?-6:6),11.18,-6.8),wx.rotation.set(cx+.35*sx(e*.3+r*2)+.3,0,.6*sx(e*.37+r*1.9)),wx.scale.set(2.6,46,2.6),Tx.set(r%2?5999871:0xff7a4a).multiplyScalar(.3);else{let n=-11.25+t*1.1;wx.position.set(n,10.48,-5.85),wx.rotation.set(-.75+.25*sx(e*.9+t),0,.42*sx(e*.7+t*1.7)),wx.scale.set(1.5,8,1.5),Tx.set(t%3?3107839:0xffc98a).multiplyScalar(.42)}wx.updateMatrix(),Cx.setMatrixAt(t,wx.matrix),Cx.setColorAt(t,Tx)}Cx.instanceMatrix.needsUpdate=Cx.instanceColor.needsUpdate=!0;for(let t=0;t<5;t++)_v(-10.7+t*2.2+1.5*sx(e*.7+t*1.7),.09999999999999964+1.2*sx(e*.9+t),3.4,3.6,t%2?30:108,t%2?66:74,t%2?190:50);_v(_x,4.6,7.5,4,70,92,168),_v(_x,4.3999999999999995,2.2,1.6,120,112,96);for(let e of[-1,1])m8(_x+e*4,vx,6.1,3.38,e>0?0:cx,`israel`,1.24,1.4);for(let e=0;e<12;e++)sy(-11.8+e,10.43,5.72,.9,e%3?`70,140,255`:`255,226,180`,.5)}function e5(e){for(let[t,n,r,i]of dx){let a=t+1.36*i,o=Math.abs(t)<7&&r>30?.36:1;_v(a,r,7.5,8,92*o,56*o,22*o),e(a,n+5,r,6)&&sy(a,n+6.2,r,1.7,`255,172,84`,.5)}for(let e of[-1,1]){for(let t=0;t<6;t++){let n=[[92,62,34],[38,62,92],[96,80,52],[92,40,60],[44,92,66],[96,66,34]][t];_v(e*28.5,-17+t*8.6,6,5.5,...n)}for(let t of[-1,1])_v(36*e+t*4.2,59,4.5,16,t*e<0?16:70,t*e<0?46:42,t*e<0?110:18);_v(e*40,33,38,3.2,12,34,92)}}var t5=t({barrier:()=>E5,beacon:()=>w5,bike:()=>x5,chopper:()=>n7,dog:()=>t7,glove:()=>T5,makeSet:()=>b5,patrolCar:()=>C5,ramp:()=>e7,scooter:()=>S5,shirt:()=>i7}),{sin:n5,cos:r5,PI:i5,abs:a5,min:o5,max:s5,atan2:c5,hypot:l5}=Math,u5=[0xb9b2a8,0x9aa3b4,0xc4b59c,9080992,0xad9f97],d5=e=>{let t;return()=>t||=e()},f5=(e,t,n,r,i={})=>h6(e,t,a=>{a.fillStyle=n,a.fillRect(0,0,e,t),i.pre?.(a,e,t),a.direction=i.ltr?`ltr`:`rtl`,a.textAlign=`center`,a.textBaseline=`middle`;for(let[n,i,o,s]of r)a.fillStyle=s||`#fff`,a.font=`900 ${o}px Arial`,a.fillText(n,e/2,i*t,e*.94)});function p5(e,t,n,r,i,a,o,s=3,c=0xffffff){let l=[],u=[],d=[],f=[],p=new yi(c),m=0;for(let e=n;e<=r+.01;e+=s,m++){let n=t(e);for(let t of[i,a])l.push(n+t,o,-e),f.push(0,1,0),u.push(p.r,p.g,p.b);if(m){let e=m*2;d.push(e-2,e-1,e,e,e-1,e+1)}}return m5(e,l,f,u,d)}function m5(e,t,n,r,i,a){let o=new mo;o.setAttribute(`position`,new W(t,3)),n&&o.setAttribute(`normal`,new W(n,3)),o.setAttribute(`color`,new W(r,3)),o.setIndex(i),a&&o.computeVertexNormals();let s=new hs(o,e);return s.receiveShadow=!0,s.layers.set(1),s}function h5(e,t,n,r,i,a,o,s,c){let l=[],u=[],d=[],f=[],p=new yi(c);for(let c=t;c<n;c+=r){let t=l.length/3;for(let t of[c,c+i])for(let n of[-1,1])l.push(e(t)+a+n*o/2,s,-t),u.push(0,1,0),d.push(p.r,p.g,p.b);f.push(t,t+1,t+2,t+2,t+1,t+3)}return m5(fy.paint,l,u,d,f)}function g5(e){ix();let t=fy.road,n=[],r=[19,48,77,106];e.add(b6(t,0,66,260,400,-.02));let i=new v6,a=[],o=[],s={},c=(e,...t)=>(s[e]||=[]).push(t);for(let t=-3;t<9;t++)e.add(d6(n=>{for(let r of[-1,1]){let s=4.5+t*29;e.add(b6(fy.pave,r*35,s,50,16,.14));for(let e=0;e<16;e++)n.box(r*10.05,.07,s-7.5+e,.26,.2,.98,e%2?0xc8322c:0xdfe3ea,.6);for(let e of[-1,1])n.box(r*35,.06,s+e*8,50,.18,.2,0xa9abb5,.8);for(let e=0;e<4;e++){let a=12+$()*22;i.box(r*(20.4+e*11.4),s,11,13.6,3.6,a,(t+e)%3==0?1:(t+e)%3==1?2:0,u5[(t+e+9)%5],$()),i.box(r*(20.5+e*11.4),s,10.8,13.4,.1,3.6,0,2895928,.1),n.rbox(r*(20.4+e*11.4),a+.1,s,11.3,.35,13.9,.05,7369855,.8)}for(let e of[-1,1])ox(r*15,.14,s+e*3.3,r>0?0:i5,t*2+ +(e>0)+(r>0?24:29),6);for(let e of[-1,1])for(let n=0;n<2;n++)ox(r*(20.4+n*11.4),.14,s+e*6.81,e*i5/2,t*3+n*5+ +(e>0)+(r>0?31:38),8.4);let l=-r*i5/2,u=(t+3)*2+ +(r>0);for(let e of[-1,1])c(`bin`,r*12.9,.14,s+e*7,l),c(`bench`,r*13,.14,s+e*1.45,l),c(`bollard`,r*10.5,.14,s+e*7.6),c(`bollard`,r*10.5,.14,s+e*6.4);c(u%3?`cafe`:`planter`,r*13.9,.14,s+(u%2?5.6:-5.5),u%3?u:l),u%2?c(`bottles`,r*13.6,.14,s-7.1*(u%4==1?1:-1),l):c(`cabinet`,r*14.3,.14,s+7.3,l),c(`hydrant`,r*11,.14,s-7.4),c(u%2?`scooter`:`bike`,r*12.7,.14,s+.1,l+.7,1),a.push([r*13,.14,s+3.6,$()*6,.9+$()*.2],[r*13,.14,s-3.6,$()*6,.9+$()*.2]),o.push([r*10.7,.14,s,r>0?i5:0])}}));for(let e of r)for(let t of[-1,1])for(let n of[-1,1])c(`signal`,t*10.6,0,e+6.7*n,t>0?0:i5);e.add(d6(e=>{for(let[t,n]of[[0,3111167],[77,0xff2746]]){e.geo(new Cu(3.45,3.8,64).rotateX(-i5/2).translate(0,.012,-t),n,.4,0,2.2),e.geo(new Cu(3.95,4.02,64).rotateX(-i5/2).translate(0,.012,-t),n,.4,0,1.4);for(let r of[-1,1]){e.rbox(4.05*r,.24,t,.9,.48,.9,.06,1514278,.5,.4);for(let[n,i]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]])e.rod(4.05*r+n,.4,t+i,4.05*r+n,4.5,t+i,.03,0xb9c1d0,.3,.9,0,6);for(let n=0;n<10;n++)e.rod(4.05*r-.16,.5+n*.4,t-.16,4.05*r+.16,.9+n*.4,t-.16,.016,0x9aa3b5,.3,.9,0,5);e.box(4.05*r,2.4,t-.2,.08,3.7,.04,n,.3,0,4),e.box(4.05*r,2.4,t+.2,.08,3.7,.04,n,.3,0,4)}for(let n of[-.16,.16])for(let r of[4.3,4.62])e.rod(-4.2,r,t+n,4.2,r,t+n,.03,0xb9c1d0,.3,.9,0,6);e.box(0,4.46,t,7.6,.1,.1,n,.3,0,5),e.rod(n===3111167?-1.07:1.07,0,t,n===3111167?-1.07:1.07,.3,t,.34,1843760,.4,.6,0,20,.22)}}));for(let e=-60;e<220;e+=5)n.push([0,e,.15,2.8,-.016,0xf1f3fa]);for(let e of r){for(let t of[-1,1]){for(let r=0;r<17;r++)n.push([(r-8)*1.14,e+4.9*t,.6,2.3,-.015,0xeef0f6]);for(let r of[-1,1])n.push([r*4.9,e+t*6.9,8.6,.32,-.015,0xeef0f6])}for(let t=0;t<12;t++)for(let r of[-1,1])n.push([r*(12+t*4),e,2.5,.14,-.015,0xf1f3fa])}ax(e),e.add(x6(n,fy.paint),i.build()),S8(e,a,e=>Sb(e)),sb(e,`lamp`,o);for(let[t,n]of Object.entries(s))sb(e,t,n);a8(e,i,e=>e.y0>3&&Math.abs(e.x)<28&&Math.abs(e.X)<28&&e.nx*e.x<.01);for(let[t,n,r]of[[0,`כחולים`,`#1746b8`],[77,`אדומים`,`#b5162c`]])for(let i of[0,i5])e.add(g6(f5(512,110,r,[[n,.55,88]]),3.1,.66,0,5.05,t+(i?.06:-.06),i,{glow:.9}))}function _5(e){e.add(b6(fy.mat,0,-3.9,10.6,14,0),b6(fy.pave,0,8,90,50,-1.1));let t=h6(1024,1024,e=>{e.clearRect(0,0,1024,1024),e.strokeStyle=`#a87a1c`,e.lineWidth=16,e.beginPath(),e.arc(512,512,480,0,7),e.stroke(),e.lineWidth=5,e.beginPath(),e.arc(512,512,450,0,7),e.stroke(),e.fillStyle=`#b98a20`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`900 170px Arial`,e.fillText(`AYALON`,512,470),e.fillStyle=`#8f9ab5`,e.font=`900 82px Arial`,e.fillText(`FIGHT NIGHT`,512,610)}),n=new hs(new Su(4.3,4.3).rotateX(-i5/2),nv(new ud({map:t,transparent:!0,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{key:`logo`,ground:!1}));n.position.y=.004,n.receiveShadow=!0,n.layers.set(1),e.add(n),e.add(d6(e=>{e.rbox(0,-.6,-3.9,10.9,1.16,14.3,.05,1054764,.7);for(let t=0;t<5;t++)e.rbox(0,-1.1+t*.45/2+.1,5.2+t*1.25,26,.25+t*.45,1.24,.03,2764864,.8),e.box(0,-.87+t*.45,4.6+t*1.25,26,.04,.04,t%2?0xff7a2f:3114751,.4,0,1.6);e.fence(-13,-1.1,4.1,13,-1.1,4.1);let t=(t,n,r,i,a,o)=>{let s=Math.round(l5(i-t,a-n,o-r)/.5),c=a5(a-n)>1?[[.17,0,.17],[-.17,0,.17],[-.17,0,-.17],[.17,0,-.17]]:[[0,.17,.17],[0,-.17,.17],[0,-.17,-.17],[0,.17,-.17]],l=(e,s)=>[t+(i-t)*e+s[0],n+(a-n)*e+s[1],r+(o-r)*e+s[2]];for(let t of c)e.rod(...l(0,t),...l(1,t),.03,0xb9c1d0,.3,.9,0,6);for(let t=0;t<s;t++)e.rod(...l(t/s,c[t%4]),...l((t+1)/s,c[(t+1)%4]),.016,0x9aa3b5,.3,.9,0,5)};for(let e of[-1,1])t(e*9.4,-1.1,11.6,e*9.4,7.4,11.6);t(-9.4,7.2,11.6,9.4,7.2,11.6),t(-9.4,6.4,3.6,9.4,6.4,3.6);for(let e of[-1,1])t(e*9.2,6.4,3.6,e*9.2,7.2,11.6);e.rbox(0,5.05,11.75,16.8,3.9,.3,.05,790036,.6)}));let r=(t,...n)=>sb(e,t,n,{far:60}),i=[],a=[];for(let e=0;e<12;e++)(e%2?a:i).push([-8.2+e*1.49,6.28,3.6,i5]);r(`mover`,...i),r(`moverB`,...a),r(`postB`,[-4.95,0,2.7]),r(`postR`,[4.95,0,2.7]),[`ropeB`,`ropeW`,`ropeR`].forEach((e,t)=>{let n=.48+t*.46;r(e,[4.65,n,2.7],[4.95,n,2.42,-i5/2],[-4.95,n,2.42,-i5/2])}),r(`ropetie`,[-2.4,0,2.7],[0,0,2.7],[2.4,0,2.7],[-4.95,0,.2,i5/2],[4.95,0,.2,i5/2]),r(`apron`,[0,0,3.24]),r(`stool`,[-4.3,0,2],[4.3,0,2]),r(`array`,[-8.3,5.9,4.2,i5],[8.3,5.9,4.2,i5]),r(`camera`,[-6.6,-1.1,3.1,2.4],[6.6,-1.1,3.1,-2.4]),r(`steps`,[-6.9,-1.1,1.2,-i5/2]),r(`sub`,[-7.6,-1.1,3.4,i5],[7.6,-1.1,3.4,i5],[-8.65,-1.1,3.4,i5],[8.65,-1.1,3.4,i5]);let o=f5(1400,320,`#0b1030`,[[`AYALON`,.36,190,`#ffd232`],[`FIGHT NIGHT`,.81,96,`#ffffff`]],{ltr:1,pre:(e,t,n)=>{let r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,`#0f3fb0`),r.addColorStop(.5,`#150a30`),r.addColorStop(1,`#b01c2c`),e.fillStyle=r,e.fillRect(0,0,t,n),e.globalAlpha=.14,e.fillStyle=`#fff`;for(let t=0;t<16;t++)e.beginPath(),e.moveTo(t*100-40,0),e.lineTo(t*100,0),e.lineTo(t*100-90,n),e.lineTo(t*100-130,n),e.fill();e.globalAlpha=1}});e.add(g6(o,16.2,3.6,0,5.05,11.55,0,{glow:.42}));let s=new Es(new pc(.1,1,1,20,1,!0).translate(0,-.5,0),Sx,10),c=new di;s.frustumCulled=!1,s.layers.set(2);for(let e=0;e<10;e++){let t=-7.4+e*1.65;c.position.set(t,5.95,-3.45),c.rotation.set(-.25-e%3*.12,0,-t*.09),c.scale.set(1.5,7.6,1.5),c.updateMatrix(),s.setMatrixAt(e,c.matrix),s.setColorAt(e,new yi(e%2?3107839:0xffb070).multiplyScalar(.3))}e.add(s);let l=new v6;for(let e=0;e<13;e++)l.box(-66+e*11,48+$()*12,10,10,-1,10+$()*20,e%3,u5[e%5],$());e.add(l.build()),a8(e,l,e=>e.nz<-.5&&Math.abs(e.x)<40,{far:0,cast:!1})}function v5(e,t,n,r,i){let a=r+130,o=o5(i,a),s=e=>c5(t(e+2)-t(e-2),4);for(let r=n;r<o;r+=60){let n=o5(o,r+60);e.add(p5(fy.road,t,r,n,-9,9,0,2),p5(fy.pave,t,r,n,-15.5,-9.1,.14,2),p5(fy.pave,t,r,n,9.1,15.5,.14,2),p5(fy.road,t,r,n,-120,-15.4,.1,4),p5(fy.road,t,r,n,15.4,120,.1,4))}for(let r of[-1,1])e.add(p5(fy.paint,t,n,o,r*7.33-.07,r*7.33+.07,.004,2,0xf1f3fa));e.add(h5(t,n,o,5,2.6,0,.15,.004,0xf1f3fa)),ix();let c=new v6,l=[],u=[],d={},f=(e,...t)=>(d[e]||=[]).push(t);for(let r=n,i=0;r<o;r+=60)e.add(d6(e=>{for(let n=r;n<o5(o,r+60);n+=1.5){let r=s(n);for(let i of[-1,1])e.at(t(n)+i*9.1,.08,n,r,0,0,1,()=>e.box(0,0,0,.26,.2,1.5/r5(r)+.02,Math.round(n/1.5)%2?0xdfe3ea:0xc8322c,.6))}for(let e=r;e<o5(o,r+60);e+=10,i++)for(let n of[-1,1]){let r=s(e),a=t(e),o=10.3/r5(r)+.4,d=11+$()*(i%4==0?26:14),p=(t,i)=>[a+n*20.6+t*r5(r)+i*n5(r),e+i*r5(r)-t*n5(r)],m=(e,t,n,r,i,a)=>c.prism([p(-e/2,-t/2),p(e/2,-t/2),p(e/2,t/2),p(-e/2,t/2)],n,r,i,a,$());m(10,o,3.7,d,(i+ +(n>0))%3,u5[(i+(n>0?2:0))%5]),m(9.8,o,.1,3.7,0,2895928);let h=p(-n*5.05,0);ox(h[0],.14,h[1],r+(n>0?0:i5),i*5+(n>0?3:12),o5(8.4,o-1.4)),l.push([a+n*12.1,.14,e+4,$()*6,.85+$()*.25]),i%2==0&&u.push([a+n*9.9,.14,e,n>0?i5:0]);let g=r-n*i5/2,_=i*2+ +(n>0),v=(e,t,r,i=g)=>{let a=p(-n*(20.6-t),r);f(e,a[0],.14,a[1],i)};v(`bin`,12.6,-4.4),_%3==0&&v(`bench`,13.2,.6),_%3==1&&v(`cafe`,13.7,-1.8,_),_%4==1&&v(`planter`,13.9,4.6),_%7==3&&v(`busstop`,12.9,0),_%5==2&&v(`bottles`,13.5,-4),_%6==4&&v(`cabinet`,14.6,4.7),_%4==2&&v(`hydrant`,11,1.9),_%2&&v(_%4==1?`scooter`:`bike`,12.3,1.6,g+.8);for(let e of[-1.5,3.4])v(`bollard`,9.75,e)}}));ax(e),e.add(c.build()),S8(e,l,e=>Sb(e,S0.name!==`low`)),sb(e,`lamp`,u);for(let[t,n]of Object.entries(d))sb(e,t,n);a8(e,c,e=>{let n=t((e.z+e.Z)/2);return e.y0>3&&e.nx*((e.x+e.X)/2-n)<-.5}),i<a&&y5(e,t,i,a,s),e.add(d6(e=>{for(let i=n+30;i<r;i+=10)for(let n of[-1,1])(t(i+11)-t(i))*n<-3.55&&e.at(t(i)+n*8.9,0,i,0,0,0,1,()=>{for(let t of[-.6,.6])e.rod(t,0,0,t,1.1,0,.05,6121084);e.rbox(0,1.35,0,2.2,.9,.08,.05,1053466,.5);for(let t of[-.55,.15])for(let r of[-1,1])e.rod(t+n*.2,1.35+.32*r,-.06,t-n*.2,1.35,-.06,.06,0xffd21f,.4,0,3.2,6)});e.box(0,-9,0,.01,.01,.01,0)}));let p=s(r),m=t(r),h=new fi;h.add(d6(e=>{for(let t of[-1,1]){e.rbox(t*8.2,.3,0,1.2,.6,1.2,.08,1514278,.5,.4);for(let n of[-.25,.25])for(let r of[-.25,.25])e.rod(t*8.2+n,.4,r,t*8.2+n,5.6,r,.045,0xb9c1d0,.3,.9,0,8);for(let n=0;n<10;n++)e.rod(t*8.2-.25,.6+n*.5,-.25,t*8.2+.25,1.1+n*.5,-.25,.02,0x9aa3b5,.3,.9,0,5);e.box(t*8.2,2.9,-.32,.12,4.4,.05,3114751,.3,0,5)}e.rbox(0,5.1,0,16.2,1.5,.35,.06,790036,.6),e.box(0,4.3,-.2,16,.07,.07,0xffc23a,.3,0,7);for(let t=-8;t<8;t++)for(let n=0;n<3;n++)e.box(t+.5,.012,n,1,.012,1,(t+n)%2?0xe9edf6:1119001,.6)}),g6(f5(1300,140,`#101730`,[[`FINISH`,.55,122,`#ffd232`]],{ltr:1,pre:(e,t,n)=>{for(let t=0;t<40;t++)for(let n=0;n<7;n++)(t+n)%2&&(t<9||t>30)&&(e.fillStyle=`#e9edf6`,e.fillRect(t*32.5,n*20,32.5,20))}}),15.6,1.3,0,5.1,-.2,0,{glow:.8})),h.position.set(m,0,-r),h.rotation.y=-p,e.add(h)}function y5(e,t,n,r,i){let a=[8.6,9.6,11.5,14.5,18.5,24,31,41,55,76,110],o=(e,t,n)=>{let r=a5(e),i=o5(1,s5(0,(r-9)/15));return-.03+i*i*(3-2*i)*(1.5+1.5*n5(t*.061+n*2)+1.1*n5(t*.023+r*.11)+.7*n5(t*.14+r*.3))+(r/110)**2*26*(.75+.4*n5(t*.019+n))+(r<12?.16*s5(0,n5(r*2.2+t)):0)};for(let i=n;i<r;i+=80){let n=o5(r,i+80);e.add(p5(fy.dirt,t,i,n,-8.8,8.8,0,2));for(let r of[-1,1]){let s=[],c=[],l=[],u=a.length,d=0;for(let e=i;e<=n+.01;e+=2.5,d++)a.forEach((n,i)=>{if(s.push(t(e)+r*n,o(n,e,r),-e),c.push(1,1,1),d&&i){let e=d*u+i,t=[e-u-1,e-u,e-1,e];r>0?l.push(t[0],t[1],t[2],t[2],t[1],t[3]):l.push(t[0],t[2],t[1],t[1],t[2],t[3])}});e.add(m5(fy.dirt,s,null,c,l,!0))}}for(let i of[-4.31,-1.11,1.11,4.31])e.add(p5(fy.paint,t,n+6,r,i-.24,i+.24,.004,2,4006931));let s=new xu(1,2),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e),r=c.getZ(e),i=1+.2*n5(t*5+n*3)*r5(r*4+t*2)+.07*n5(n*13+r*9);c.setXYZ(e,t*i,n*i*.72,r*i)}s.computeVertexNormals();let l=d6(e=>e.geo(s,8018498,.95),{geo:!0}),u=d6(e=>{for(let t=0;t<16;t++){let n=t*2.4,r=.25+t%4*.12;e.rod(0,0,0,r*r5(n)*2,.35+t%5*.13,r*n5(n)*2,.02,t%2?7170620:5726255,.9,0,0,4,.004)}e.ball(0,.2,0,.4,.26,.4,5068080,.95,0,0,8)},{geo:!0}),d=[],f=[];for(let e=n+3;e<r;e+=1.6){let n=$()<.5?-1:1,r=10+$()*$()*46,i=.18+$()*$()*1.5;d.push([t(e)+n*r,o(r,e,n)+i*.1,e,$()*6,i]);let a=10+$()*26;f.push([t(e)-n*a,o(a,e,-n),e,$()*6,.7+$()*1.3])}S8(e,d,e=>f6(l,uy,e)),S8(e,f,e=>f6(u,uy,e,!1)),e.add(d6(e=>{for(let i=n+2,a=0;i<r;i+=5,a++)for(let n of[-1,1]){let r=t(i)+n*8.35;e.rod(r,0,i,r,.95,i,.055,a%2?0xd8d4c8:2761762,.8,0,0,7),e.box(r,.82,i-.06,.09,.14,.03,0xff7a28,.3,0,4)}for(let i=n+10;i<r;i+=30)for(let n of[-1,1]){let r=t(i)+n*10.4;e.rod(r,0,i,r,5.4,i,.07,4871016,.45,.7),e.rbox(r-n*.3,5.4,i,1.1,.3,.3,.05,2896708,.4,.6),e.box(r-n*.3,5.36,i-.17,.95,.2,.03,0xffc98a,.5,0,12)}}))}function b5(e,t,n){let r=new fi;return T0.add(r),e===2?g5(r):e===3?_5(r):e===4?v5(r,t,-40,n,1e9):v5(r,t,-40,n,280),r.traverse(e=>{e.isMesh&&!e.isInstancedMesh&&(e.matrixAutoUpdate=!1,e.updateMatrix())}),r}var x5=d5(()=>new ib(`bike`,{cap:4})),S5=d5(()=>new ib(`scooter`,{cap:4})),C5=d5(()=>new ib(`police`,{cap:8,near:16})),w5=d5(()=>[2778879,0xff2a1c].map(e=>new p6(d6(t=>t.rbox(0,0,0,.54,.13,.28,.05,e,.3,0,9),{geo:!0}),uy,16))),T5=d5(()=>[`gloveB`,`gloveR`].map(e=>new ib(e,{cap:4}))),E5=d5(()=>new ib(`barrier`,{cap:30,near:16})),e7=d5(()=>new ib(`ramp`,{cap:12,near:18})),t7=d5(()=>{let e=(e,t,n)=>{let r=a5(e),i=lb(db(r,t,n,0,.63,-.06,.145,.15,.4),db(r,t,n,0,.64,.26,.15,.195,.2),.08);return i=lb(i,fb(r,t,n,[0,.72,.34],[0,.95,.52],.12,.088),.08),i=lb(i,db(r,t,n,0,1,.58,.088,.085,.115),.05),i=lb(i,fb(r,t,n,[0,.965,.66],[0,.945,.8],.052,.034),.04),i=lb(i,fb(r,t,n,[.052,1.06,.53],[.074,1.21,.49],.036,.006),.02),i=lb(i,db(r,t,n,.075,.57,-.33,.085,.16,.14),.07),lb(i,fb(r,t,n,[0,.68,-.42],[0,.47,-.78],.045,.022),.06)},t=[-.28,.35,-.9],n=[.28,1.26,.92],r=d6(r=>{let i=pb(e,t,n,.018);i.rotateY(i5),r.geo(i,e=>{let t=-e.z,n=e.y;return t>.69&&n<1?1840659:n>.66&&t<.34&&t>-.5||n>1.1?2366230:0xa5642f},.75);let a=pb((t,n,r)=>ub(ub(e(t,n,r)-.016,s5(-.16-r,r-.33),.01),.5-n,.01),t,n,.018);a.rotateY(i5),r.geo(a,1521022,.6);for(let e of[-1,1])r.ball(.057*e,1.022,.672,.014,.014,.012,0xffb13d,.2,0,2.5,8),r.box(.168*e,.66,.06,.012,.07,.3,0xe9f1ff,.4,0,.9);r.ball(0,.965,.83,.02,.016,.016,328965,.2),r.rbox(0,.845,.1,.05,.03,.2,.01,789777)},{geo:!0}),i=d6(e=>e.rod(0,.04,0,0,-.27,0,.068,0xa5642f,.75,0,0,10,.036),{geo:!0}),a=d6(e=>{e.rod(0,.01,0,0,-.24,0,.036,0x9a5c2b,.75,0,0,8,.025),e.ball(0,-.25,.03,.034,.028,.055,2366230,.8,0,0,8)},{geo:!0});return{body:new p6(r,uy,8),up:new p6(i,uy,32),low:new p6(a,uy,32)}}),n7=d5(()=>{let e=new p6(new fc(5.3,48).rotateX(-i5/2),new rs({color:9413832,transparent:!0,opacity:.1,depthWrite:!1,side:2}),4,!1);return e.m.layers.set(2),{body:new ib(`chopper`,{cap:4,near:24}),blades:new ib(`blades`,{cap:4}),tail:new ib(`tailrotor`,{cap:4}),disc:e}}),r7=d5(()=>[[[`לך!`,.5,150]],[[`אני`,.28,92],[`שמאלני`,.72,92]]].map(e=>new p6(new Su(.33,.24),nv(new ud({map:h6(256,188,(t,n,r)=>{t.clearRect(0,0,n,r),t.direction=`rtl`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#fff8ec`;for(let[i,a,o]of e)t.font=`900 ${o}px Arial`,t.fillText(i,n/2,a*r,n*.96)}),transparent:!0,alphaTest:.35,roughness:.8,side:0}),{key:`print`}),20,!1))),i7=(e,t,n,r,i,a)=>r7()[+!e].add(t,n,r,i,1,a);(function(){let e=e=>document.getElementById(e),t=e(`scene`),n=t.getContext(`2d`),{cos:r,sin:i,PI:a,hypot:o,max:s,min:c,round:l,floor:u,abs:d,atan2:f,sqrt:p}=Math,m=2*a,h=(e,t=0,n=1)=>s(t,c(n,e)),g=()=>(_=Math.imul(_,1664525)+0x3c6ef35f>>>0)/4294967296,_=4104,v=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n},y,b,x,S,C,w,T,E,D,O,k,A,ee=1,te=[];function ne(){let e=s(1,innerWidth),n=s(1,innerHeight),r=c(1.5,devicePixelRatio||1);y=l(e*r),b=l(n*r),(t.width!==y||t.height!==b)&&(t.width=y,t.height=b),S=y/2,C=b/2,x=c(b*.916,y*(y/b<.78?1.16:1.06)),o2(e,n,ee)}function j(e,t,n,r){te.push(...e,...t,...n,r)}function re(e,t,n,r,i){j(e,t,n,i),j(e,n,r,i)}function M(e,t,n,r,i,a,o){let s=e-r/2,c=e+r/2,l=t-i/2,u=t+i/2,d=n-a/2,f=n+a/2,p=[s,l,d],m=[c,l,d],h=[c,u,d],g=[s,u,d],_=[s,l,f],v=[c,l,f],y=[c,u,f],b=[s,u,f];re(p,m,h,g,o),re(_,v,y,b,o),re(m,v,y,h,o),re(p,_,b,g,o),re(g,h,y,b,o),re(p,m,v,_,o)}function ie(e,t,n,a,o,s=10){let c;for(let[l,u,d,f=0]of a){let a=[];for(let o=0;o<s;o++)a.push([e+u*i(o*m/s),t+l,n+d*r(o*m/s)+f]);if(c)for(let e=0;e<s;e++){let t=(e+1)%s;re(c[e],c[t],a[t],a[e],o)}c=a}}function ae(e,t,n,o,s,c,l,u=10,d=7){let f=[];for(let e=0;e<=d;e++){let t=a*(e/d-.5);f.push([s*i(t),o*r(t),c*r(t)])}ie(e,t,n,f,l,u)}function oe(e,t,n,a,s,c,l,u,f=7,p=l){let h=a-e,g=s-t,_=c-n,v=o(h,g,_)||1;h/=v,g/=v,_/=v;let y=o(h,g)||1,b=d(_)>.999?1:-g/y,x=h/y,S=-_*x,C=_*b,w=h*x-g*b,T,E;for(let o=0;o<=f;o++){let d=o*m/f,h=r(d)*b+i(d)*S,g=r(d)*x+i(d)*C,_=i(d)*w,v=[e+h*l,t+g*l,n+_*l],y=[a+h*p,s+g*p,c+_*p];o&&re(T,E,y,v,u),T=v,E=y}}function se(){te.length&&function(e){let t=e.length/10*3;Sy+t>_y||(gy(e,vy,yy,by,Sy),Sy+=t)}(function(){let e=new Float32Array(te);return te=[],e}())}function ce(e,t,n){let r=e-w,i=t-T,a=n-E,o=r*D+a*O,s=o*A+i*k;return[S+x*(r*O-a*D)/s,C-x*(i*A-o*k)/s,s]}function le(e,t,n,r=2){let i=e-w,a=t-T,o=n-E,s=i*D+o*O,c=s*A+a*k;return c>-r&&d(i*O-o*D)<S/x*c+r*1.9&&d(a*A-s*k)<C/x*c+r*1.9}let N=_v,P=sy;function ue(e,t,n,r,i,a){let o=e.createRadialGradient(t,n,0,t,n,r);o.addColorStop(0,`rgba(`+i+`,`+a+`)`),o.addColorStop(.25,`rgba(`+i+`,`+a*.4+`)`),o.addColorStop(1,`rgba(`+i+`,0)`),e.fillStyle=o,e.fillRect(t-r,n-r,r*2,r*2)}let de={1:()=>{let e=Y.z>43;return Tv.on=!(Y.z>29&&!e),Tv.y=e?0:4,{wet:e?.8:.5,fog:.0075,key:[-.6,1.1,.8],k:3.5,span:17}},2:()=>(Tv.on=!0,Tv.y=-.02,{wet:.72,fog:.0095,key:[-.6,1.1,.8],k:3.2,span:17}),3:()=>(Tv.on=!0,Tv.y=0,{wet:.22,fog:.006,key:[-.4,1,.8],k:3,span:8}),4:()=>(Tv.on=!0,Tv.y=0,{wet:.95,fog:.009,key:[-.6,1.1,.8],k:3.2,span:17}),5:()=>{let e=G&&Y.z>285;return Tv.on=!e,Tv.y=0,{wet:e?.15:.75,fog:e?.009:.0085,key:[-.6,1.1,.8],k:e?3.6:3.2,span:20}}},fe=.5;function pe(){n.clearRect(0,0,y,b),te.length=0;let e=de[F]();fe+=(e.wet-fe)*.06,ev.uWet.value=fe,ev.uFogD.value=e.fog,vv.intensity=e.k,bv.set(...e.key),Sv(e.span),ux.visible=F===1;for(let e in me)me[e].visible=+e===F;let t=F===3?{x:(no.a.x+no.b.x)/2,z:0}:Y;m6(),d2(w,T,E,D,O,k,A,x,y,b,t,F===1?_e(t.z):0)}let me={};function he(){se(),f2(J)}let F=1,ge=[51,56,61,66],_e=e=>F===1?h((46-e)/16)*4:0,ve=5399418,ye=1515571,be=-0xffc330,xe=-4627199,Se=-0xff6832,Ce=[];function we(e,t,n=0){return d(e+6.3)<6.35+n&&d(t-5.6)<2.3+n}function Te(e,t,n,a){let s=0;for(let c of Ce){if(c.push*=Math.exp(-a*1.27),c.xx=c.x+i(J*(.46+.16*r(c.phase))+c.phase)*(d(c.x)<5?1.45:.55)+c.push,c.zz=c.z+.34*r(J*.6+c.phase*1.7),e.z>30||d(c.zz-e.z)>1.5||we(c.xx,c.zz,.31))continue;let l=e.x+t-c.xx,u=e.z+n-c.zz,f=o(l,u);if(f<1.09&&su<.14&&(s++,f<.77)){let e=.77-f,r=l<0?-1:1;t+=l*e*a*11,n+=u*e*a*9,c.push-=r*a*1.48}}let c=1/(1+s*.65);return[t*c,n*c]}let Ee=[],et=[],tt=0,nt=-1,rt=0,it=0;function at(){et=[],tt=it=0,nt=-1,rt=4,Ee=[[-11,53.5,1],[13,58.5,-1],[-21,63.5,1]].map(([e,t,n],r)=>({x:e,z:t,dir:n,step:r,t:0,goal:t,base:t}))}function ot(e){let t=Y;if(El!==2)return;nt<0&&(nt=J);let n=J-nt;if(n>=6&&n-e<6&&ul(`pony`,!0),n>=rt){let e=h(t.x+3.4*i(n),-26,26),r=h(t.z+3.5,49,67);et.push({x:e,z:r,t:0}),rt=n+10+g()*4,Cu(`רימון עשן! הראות יורדת`,1.35),q(`smoke`,.54)}for(let t of et)t.t+=e;et=et.filter(e=>e.t<9);for(let[n,r]of Ee.entries()){let n=o(r.x-t.x,r.z-t.z),i=(t.x-r.x)*r.dir>0,a=r.away>J,s=a?8:n<11&&i?6.44:4.72;!a&&d(r.x)>31&&r.x*r.dir>0&&(r.dir*=-1),r.x=h(r.x+r.dir*e*s,-32,32),r.step+=e*s*1.67;let l=!a&&i&&n<16&&t.z>46?h(t.z,r.base-5.9,r.base+5.9):r.base;if(r.z+=h(l-r.z,-2.17*e,2.17*e),!a){if(n<1.53&&J>tt&&t.z>46.6){it++,tt=J+2.24,t.x=h(t.x+r.dir*2.35,-30,30),t.z=h(t.z+(t.z<r.z?-1.61:1.61),46.7,70);let e=c(Cl,90);Cl-=e,Tl[6]-=e,Cu(`פרש הדף את חפי  ‎−`+e,1.23),q(`hit`)}for(let t of vl)o(r.x-t.x,r.z-t.z)<1.4&&(t.x=h(t.x+e*r.dir*8,-30,30),t.z=h(t.z+(t.z>r.z?1:-1)*e*8,46.7,70))}}}let I=[`HAFI`,`PEI`,`DAYAG`,`KHVID`,`YOHAI`,`SEFFIF`];for(let e=0;e<23;e++)for(let t=-12;t<=12;t++){let n=t*1.77+g()*.938,r=-12+e*1.77+g();r<0&&d(n)<3.4||g()<.103||we(n,r,1)||Ce.push({x:n,z:r,r:g()*m,s:.87+g()*.227,k:u(g()*30),phase:g()*m})}let st=[`hafi`,`pei`,`dayag`,`khvid`,`yohai`,`seffif`,`orator`,`champ`,`host`,`president`,`judge`],{P:L,rest:ct,gait:R,idle:lt,person:z,hand:B,LOOK:ut,blob:dt}=_2,ft=[...st.slice(0,6),`c0`,`c1`,`c2`,`c3`,`c4`,`c5`,`c6`,`c7`,`c8`,`c9`,`cop`,`runner`],pt=Array.from({length:97},(e,t)=>C4(t*7+3)),mt=[`c8`,`c9`,`c0`,`c8`,`c2`,`c9`,`c8`,`c7`,`c3`,`c8`,`c0`,`c9`,`c5`,`c8`,`c6`,`c8`],ht=Array.from({length:97},(e,t)=>y4(t*7+3));function gt(e,t,n,r,i,a){m8(e,t,n,r,i,a?`red`:`blue`,1.35,1.3)}function _t(){e5(le)}function vt(){if(Ex(J),le(-6.3,7,5.6,9))for(let[e,t]of[0,-3,-1.65,1.74,3.13].entries()){if(lt(e?[0,4,5,1,6][e]===1?4:[0,4,5,1,6][e]:5,J,e*2),!e){ct();let e=i(J*3),t=i(J*1.3);L.aR[0]=-1.5-.55*e,L.aR[3]=-.9+.5*e,L.aR[1]=.35,L.aL[0]=-.75,L.aL[3]=-.95,L.hp=.08+.06*e,L.hy=.3*t,L.twist=.1*t}z([`c7`,`c3`,`c8`,`c5`,`c9`][e],pt[e*9+4],-6.3+t,5.58,5.6+(e?.15:-.95),a+t*.06,1.02)}}let yt=[`hafi_yell`,`hafi_hurt`,`hafi_win`],bt=-9,xt=0;function St(){return F>3&&G&&(G.hp<xt&&(bt=J),xt=G.hp),Eu||_l===`done`&&Ea?`win`:J-bt<.8&&J>=bt?`hurt`:su>.05&&F<3?`yell`:``}function Ct(e,t=!1){let{id:n,x:s,z:c,dir:l,ph:u,run:d}=e,f=_e(c)+(e.jump||0)+(e.lift||0),p=t?1.06:[1,1.02,1.05,1.03,1.05,1][n];if(!t&&!le(s,f+1,c,1.52)||o(s-w,c-E)<.95&&!Eu)return;ct();let m=h(d),g=(e.jump||0)>.12&&F>3;L.drop=.01+.006*i(J*2.6+n),L.side=.02*i(J*1.1+n),L.hy=.16*i(J*.7+n*2)*(1-m),L.hp=.03*i(J*1.7+n),R(u,m,F>3?1:.75),g&&(L.lR[0]=-1.15,L.lR[1]=1.2,L.lL[0]=.5,L.lL[1]=1.1,L.aR[0]=-1.5,L.aL[0]=.9,L.lean=.28);let _=t&&F<3;if(_&&(L.aR[0]=-.8-.1*m+.05*i(u*2)*m,L.aR[1]=.2,L.aR[2]=0,L.aR[3]=-1.5,L.twist*=.5),t&&e.swing>0){let t=e.swing;L.aL[0]=-.4-2.5*i(t*a*.9),L.aL[3]=-.3-1.1*t,L.twist=.45*(1-2*t),L.lean+=.12}if(t&&su>.05&&F<3&&(L.aL[0]=-1.9,L.aL[3]=-1.9,L.aL[2]=-.4,L.hp=-.12),(e.lift||0)>.05&&(L.tilt=-.75,L.aL[0]=-2.2,L.lR[0]=-.9,L.lL[0]=-.5),Eu&&t&&(_v(s+.75*i(l),c+.75*r(l),1.7,1.7,150,122,98),_v(s,c,1.2,1.2,90,74,62),L.hy=0,L.hp=-.04,L.aL[0]=-1.35,L.aL[3]=-.35,L.aL[1]=.35),z(t?s4(st[n],St()):st[n],ut[st[n]],s,f,c,l,p,t?0:-1),_){let[e,t,n]=B.R;F===2&&En?gt(e,t-.62,n,2.3,l+.35,1):m8(e,t-.62,n,2.15,l+.35,`golani`,1.18,1.5)}if(dt(s,c,.72,62),!t){let[e,t,r]=ce(s,f+2.2,c);r>.7&&Sl.push([e,t,I[n],r])}}function wt(e,t,n){let a=J-(e.lt??J);if(a>0&&a<.3){let s=(t-e.lx)/a,l=(n-e.lz)/a,u=o(s,l),d=c(1,a*6);if(e.mv+=(h((u-.1)/.75)-e.mv)*d,e.st+=u*a*(u<1?3.6:2.9),u>.12){let t=f(s,l)-e.md;e.md+=f(i(t),r(t))*c(1,a*4)}}else a&&(e.mv=0);return(e.mv===void 0||a<0)&&(e.mv=0,e.st=e.phase,e.md=e.phase),e.lx=t,e.lz=n,e.lt=J,e.mv}let Tt=(e,t,n)=>{let r=[...L.aR],i=[...L.aL];if(n&&(L.aR[0]=L.aL[0]=-.06,L.aR[3]=L.aL[3]=-.3,L.aR[2]=L.aL[2]=0,L.aR[1]=L.aL[1]=.12),R(e,t,.45),n)for(let e=0;e<4;e++)L.aR[e]=r[e]+(L.aR[e]-r[e])*t,L.aL[e]=i[e]+(L.aL[e]-i[e])*t;else for(let e=0;e<4;e++)L.aR[e]=r[e],L.aL[e]=i[e]};function Et(){let e=S0.crowd<1?16:S0.name===`mid`?26:38;i(eu),r(eu);for(let[t,n]of Ce.entries()){if(c4()<26)break;let a=n.xx??n.x,c=n.zz??n.z,l=wt(n,a,c);if(F===1&&!mr&&o(a-wr,c-Tr)<2.35)continue;let u=o(a-w,c-E);if(u<3.3||!le(a,5,c,1.64)||u>e&&t%2)continue;let p=(a-w)*D+(c-E)*O,m=d((a-w)*O-(c-E)*D);if(p>0&&p<4.6&&m<.95||we(a,c,.31)||o(a-Y.x,c-Y.z)<.49||vl.some(e=>o(a-e.x,c-e.z)<.6))continue;let h=f(-5-a,5.5-c)+.3*i(n.phase+J*.5)*(1-l);{let e=n.md-h;h+=f(i(e),r(e))*.85*l}let g=n.k%3==1?2:n.k%3==2&&t%2==0?1:t%9==0?3:[0,4,5,6,4,0,5][t%7];g===2&&u<5&&(g=4),lt(g,J,n.phase);let _=(g===0||g===6?.06*s(0,i(J*4+n.phase)):0)*(1-l);if(l>.02&&Tt(n.st,l,g>3&&g<6),z(mt[(t*5+n.k)%16],pt[t*13%97],a,4+_,c,h,n.s),g===1)m8(B.R[0],B.R[1]-.5,B.R[2],1.85+.1*r(n.phase),h*.42+.5*i(n.phase),`israel`,1.02);else if(g===2)g8(t,(B.R[0]+B.L[0])/2,s(B.R[1],B.L[1])-.05,(B.R[2]+B.L[2])/2,h,.09*i(J*2+n.phase));else if(g===3){let[e,t,n]=B.R;P(e,t+.1,n,.5,`205,228,255`,.9)}u<22&&dt(a,c,.66,44)}}function en(e){if(!le(e.x,.76,e.z,3.3))return;e8(e.c).add(e.x,0,e.z,e.dir*a/2);let t=e.dir,n=e.x+t*2.2,r=e.x-t*2.2;N(e.x+t*5,e.z,4.6,1.9,62,68,78),N(e.x-t*3,e.z,2.6,1.5,e.stopped?150:52,8,5),_v(e.x,e.z,2.5,1.15,-70,0,0);for(let t of[-1,1])P(n,.66,e.z+.64*t,1.05,`214,232,255`,.26),P(r,.72,e.z+.66*t,e.stopped?1.1:.6,`255,34,16`,.45)}function tn(e,t,n,o,c){let l=s8(),u=r(n),f=i(n),p=(n,r,i)=>[e+n*u+i*f,r,t+i*u-n*f];l.body.add(e,c,t,n,1,.02*i(o*2));for(let e of[-1,1])for(let t of[-1,1]){let u=o+(e===t?a:0),d=.46*i(u)+(t>0?.04:-.1),f=s(0,r(u)),m=t>0?-(.12+1.05*f):.28+.5*f,h=p(e*.16,1.06+c,t*.58);l.up.add(...h,n,1,d);let g=p(e*.16,1.06+c-.48*r(d),t*.58+.48*i(d));l.low.add(...g,n,1,d+m)}ct(),L.lR[0]=L.lL[0]=-.95,L.lR[2]=L.lL[2]=.42,L.lR[1]=L.lL[1]=1.05,L.aR[0]=L.aL[0]=-.62,L.aR[3]=L.aL[3]=-.85,L.aR[2]=L.aL[2]=-.3,L.foot=.4,L.lean=.05+.03*i(o*2);let[m,h,g]=p(0,.72+c,-.1);z(`cop`,w4,m,h,g,n,1.04),_v(e,t,d(f)>.7?1.5:.7,d(f)>.7?.7:1.5,-62,0,0)}function nn(){for(let e of Ee)le(e.x,1.3,e.z,2.66)&&tn(e.x,e.z,e.dir*a/2,e.step,.05*d(i(e.step)));for(let e of et){let t=h(e.t/.81);oe(e.x+(1-t)*6,.098+i(t*a)*3.8,e.z,e.x+(1-t)*6+.28,.126+i(t*a)*3.8,e.z,.07,ve),t<1&&cy(e.x+(1-t)*6,.1+i(t*a)*3.8,e.z,e.x+(1-t)*6+1.4,.1+i(s(0,t-.14)*a)*3.8,e.z,.05,1.4,1.2,1,.7)}se()}function rn(e,t,n,o,s=[.82,.86,.95],u=1){let d=l(34*(.5+.5*S0.parts));for(let l=0;l<d;l++){let d=(l*.618+n*.11)%1,f=(.5+d*2.9)*u*c(1,n*1.3);oy(1,e+f*i(l*45)+d*1.5,.35+d*2.9,t+f*r(l*3),(1.1+d*1.5)*u,...s,.34*o*i(a*c(1,d+.12)),l*.31,l*2+n*.1*(l%2?1:-1))}}function an(){for(let e of et){if(e.t<.77)continue;let t=h((e.t-.77)*.92)*h((9-e.t)/2.75);rn(e.x,e.z,e.t-.77,t);let n=h(1-o(Y.x-e.x,Y.z-e.z)/4.47)*t*.4;n>.01&&on.push([`218,227,243`,n])}tt-J>1.48&&on.push([`237,76,43`,h((tt-J-1.48)*.35)])}let on=[];function sn(){for(let[e,t]of on){let r=n.createRadialGradient(S,C,b*.1,S,C,o(S,C));r.addColorStop(0,`rgba(`+e+`,`+t*.55+`)`),r.addColorStop(1,`rgba(`+e+`,`+t+`)`),n.fillStyle=r,n.fillRect(0,0,y,b)}on=[]}let cn=new p6(d6(e=>{for(let t=0;t<9;t++){let n=new xu(.24+.1*g(),1),a=n.attributes.position;for(let e=0;e<a.count;e++){let n=a.getX(e),o=a.getY(e),s=a.getZ(e),c=1+.16*i(n*23+t)*r(s*19+o*17);a.setXYZ(e,n*c*1.15,o*c*.8,s*c)}n.computeVertexNormals();let o=t*2.4,s=.42*p(t/9);n.translate(s*r(o),.14+.2*(1-t/9),s*i(o)),e.geo(n,t%2?9341574:7039598,.9)}},{geo:!0}),uy,60),V=new p6(d6(e=>{for(let t=0;t<7;t++){let n=t*.9,a=r(n),o=i(n);e.rod(.52*a,.05,.52*o,-.1*a,.42,-.1*o,.055,3810327,.95,0,0,8),e.ball(.06*a,.16,.06*o,.1,.06,.1,0xff5a14,.6,0,4,8)}for(let t=0;t<11;t++){let n=t*m/11;e.ball(.66*r(n),.07,.66*i(n),.13,.1,.12,5592154,.95,0,0,8)}},{geo:!0}),uy,60);function ln(){for(let e of yl)if(le(e.x,.8,e.z,2.3)){if(e.fire){let t=e.seed??e.x*3+e.z;V.add(e.x,0,e.z,t),_8(e.x,0,e.z,J+t,F===2?1.05:1)}else cn.add(e.x,0,e.z,e.seed,1.15),dt(e.x,e.z,1,50)}for(let e of bl){let t=e.t;cn.add(e.x+(e.X-e.x)*t,1.38*(1-t)+1.54*i(a*t),e.z+(e.Z-e.z)*t,t*6,.4,t*9)}se()}function un(){if(!mr){for(let e=0;e<40;e++){let t=m*e/40+J*.35,n=.55+.45*i(e*.63-J*4);M(wr+2.5*i(t),4.05,Tr+2.5*r(t),.2,.05,.2,n>.5?be:-0xb37400)}N(wr,Tr,4.2,4.2,56,36,5),Si()}for(let e of _r){let t=e.x+(e.X-e.x)*e.t,n=1.36*(1-e.t)+2.19*i(a*e.t),r=e.z+(e.Z-e.z)*e.t;ae(t,n,r,.1,.15,.1,e.i===3?Se:ve),e.i===3&&(P(t,n,r,.9,`255,150,40`,.8),cy(t,n,r,t-(e.X-e.x)*.08,n-.1,r-(e.Z-e.z)*.08,.04,5,2,.5,.8))}for(let e of vr){let t=J-e.t;N(e.x,e.z,7,7,240*(1-t),120,40),P(e.x,.8,e.z,5,`255,170,70`,1.3*h(1-t*1.6));for(let n=0;n<64;n++){let a=2.4+3.6*d(i(n*41)),o=n*2.4,c=e=>s(.04,.5+e*(2+4*d(i(n*23)))-6*e*e),l=s(0,t-.045);cy(e.x+a*t*i(o),c(t),e.z+a*t*r(o),e.x+a*l*i(o),c(l),e.z+a*l*r(o),.02,7,n%3?3:5,n%3?.6:3,h(1.2-t*1.6))}for(let n=0;n<6;n++)oy(1,e.x+i(n*9)*t,.6+t*1.4,e.z+r(n*7)*t,.5+t*1.6,.7,.68,.66,.4*h(1-t*1.3),n,n)}se(),H()}let dn=new ib(`cannon`,{cap:24,near:15}),fn=new p6(new Su(1.5,.36),nv(new ud({map:h6(400,96,(e,t,n)=>{e.fillStyle=`#1642b4`,e.fillRect(0,0,t,n),e.fillStyle=`#fff`,e.font=`900 78px Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`משטרה`,t/2,n/2+4)}),roughness:.4}),{key:`sign`}),24);function pn(e,t,n,o,s=0){let c=n||0,l=r(c),u=i(c);dn.add(e,0,t,c+a);let f=-3.46;fn.add(e+f*u,1.28,t+f*l,c);let p=i(J*14)>0?1:-1;for(let n of[-1,1])n===p&&P(e+n*.72*l-2.4*u,2.85,t-2.4*l-n*.72*u,4,n>0?`50,110,255`:`255,44,24`,.9);N(e,t,9,9,p>0?10:130,p>0?40:14,p>0?180:8),_v(e,t,d(u)>.7?3.4:1.5,d(u)>.7?1.5:3.4,-75,0,0);for(let n of[-1,1])P(e+.95*n*l-3.2*u,1.05,t-3.2*l-n*.95*u,1.6,`255,240,214`,.5)}function mn(e,t,n,o,s,u,d){let f=r=>[e+(o-e)*r,t*(1-r)+1.1*i(a*r),n+(s-n)*r],p=l(30*(.5+.5*S0.parts)),m=h((u-1)*3.4);for(let e=0;e<p;e++){let t=e/p,n=c(m,t+1.35/p);if(t>m)break;let r=f(t),i=f(n);cy(...r,...i,.07+.16*t,.66,.81,.96,.7),cy(r[0],r[1]+.05,r[2],...i,.03,1.5,1.75,2,.6)}for(let e=0;e<p*2;e++){let t=(e*.618+J*1.9)%1;if(t>m)continue;let n=f(t),a=.12+.5*t;oy(4,n[0]+a*i(e*7+J*5),n[1]+a*r(e*11),n[2]+a*i(e*3),.14+.42*t,.75,.9,1.05,.2,e*.3,e)}if(m>=1)for(let e=0;e<p*2;e++){let t=(e*.381+J*1.6)%1,n=e*2.4,a=.4+t*2.4;oy(4,o+a*r(n),.15+2.1*t*(1-t)*2*(.5+.5*i(e*5)**2),s+a*i(n),.25+.6*t,.6,.72,.85,.24*(1-t),e*.2,e),cy(o+a*r(n),.1+3.4*t*(1-t),s+a*i(n),o+(a-.22)*r(n),.1+3.4*(t-.06)*(1.06-t),s+(a-.22)*i(n),.014,1.2,1.45,1.7,.7*(1-t))}}function H(){for(let e of yr){if((!le(e.x,2,e.z,9)||F===4&&e.z-Y.z>140)&&J-(e.at??-20)>2)continue;let t=J-(e.at??-20),n=f(e.X-e.x,e.Z-e.z)||0;pn(e.x,e.z,e.rot||0);let o=e.x+i(n)*1.6,s=e.z+r(n)*1.6;if(oe(e.x,3.1,e.z,o,3.3,s,.12,ve,10,.09),t>1.86)continue;let c=e.X,l=e.Z,u=.5+.5*i(J*16);for(let e=0;e<40;e++){let n=e*m/40+J*.8;e%4!=3&&M(c+1.91*i(n),.06,l+1.91*r(n),.16,.03,.16,t<1?Se:xe)}if(N(c,l,3.6,3.6,t<1?120+110*u:8,61,t<1?2:200),t>=1)mn(o,3.3,s,c,l,t);else for(let e=0;e<22;e+=2){let t=e/22;M(o+(c-o)*t,3.3*(1-t)+.81*i(a*t),s+(l-s)*t,.05,.05,.09,Se)}}se()}let hn=6e3,U=[19,48,77,106],gn=!1,_n=0,vn=[],yn=[],bn=0,xn=-1;try{gn=localStorage.getItem(`hafi_open`)===`yes`}catch{}function Sn(){if(!yn.length){yn=Array.from({length:10},(e,t)=>t);for(let e=9;e>0;e--){let t=u(Math.random()*(e+1));[yn[e],yn[t]]=[yn[t],yn[e]]}yn[9]===xn&&yn.reverse()}return xn=yn.pop()}let Cn=[1,2,3].map(e=>{let t=new Image;return t.src=`art`+e+`.webp`,t});function wn(e){let t=+e.dataset.card,n=Cn[u(t/4)],r=t>=8?1:2,i=(n.naturalWidth||1600)/(n.naturalHeight||900)*2/r,a=(_l===`gallery`?c(innerWidth,innerHeight*i):s(innerWidth,innerHeight*i))*1.022,o=a/i;e.style.clipPath=_l===`gallery`?`inset(`+s(0,(innerHeight-o*.979)/2)+`px `+s(0,(innerWidth-a*.979)/2)+`px)`:`none`,e.style.backgroundSize=a*r+`px `+o*2+`px`,e.style.backgroundPosition=(innerWidth-a)/2-t%r*a+`px `+((innerHeight-o)/2-u(t%4/r)*o)+`px`}function Tn(t){if(!Number.isInteger(t)||t<1||t>=oa.length)return;if(t===3&&!da)return ya();if(t===5&&!da)return ba();da=!1,fd(),F=t,ge=t===1?[51,56,61,66]:U;let n=++bn;_l=`load`,ml(),document.body.classList.remove(`gallery`),e(`splash`).hidden=_u.hidden=e(`pauseGame`).hidden=!0,e(`loading`).hidden=!1,e(`numCh`).textContent=`CHAPTER `+t,e(`loadName`).textContent=oa[t],e(`goal`).textContent=sa[t],e(`progress`).style.width=`0%`,e(`slides`).innerHTML=``;let r=performance.now(),i=-1;async function a(){if(n===bn&&_l===`load`&&(_l=`wait`,e(`loading`).classList.add(`wait`),await bd(F),e(`loading`).classList.remove(`wait`),n===bn)){_l=`ready`;try{ed(),md()}catch(e){wd(e);return}F===1&&ul(`speech`),F===5&&ul(`chase`),q(`ding`,.52)}}e(`skip`).onclick=a;function o(t){if(n!==bn||_l!==`load`)return;let c=s(0,(t-r)/1e3);if(c>=12)a();else{if(u(c/4)!==i){i=u(c/4);let t=Sn(),n=document.createElement(`div`),r=Cn[u(t/4)];n.dataset.card=t,n.className=`still`,n.style.backgroundImage=`url(`+r.src+`)`,wn(n),r.complete||(r.onload=()=>wn(n));let a=e(`slides`).lastElementChild;a&&setTimeout(()=>a.remove(),540),e(`slides`).append(n)}e(`progress`).style.width=c*100/12+`%`,requestAnimationFrame(o)}}requestAnimationFrame(o)}let En=!1,er=null,tr=0,nr=0,rr=0,ir=0;function ar(){_n=tr=nr=rr=0,En=!1,er=null,ir=4,vn=[[-4,67],[4,59],[-2,44],[3,76],[-7,18],[7,23],[-6,35],[6,42],[-7,52],[7,60],[5,71],[-5,69],[7,28],[-7,50]].map(([e,t],n)=>({x:e,z:t,id:n,dir:a,ph:n,stun:0})),document.body?.classList[F===2?`add`:`remove`](`ctf`);for(let[t,n]of yu.entries()){let r=ca[F][t];if(e(n).hidden=!r,r){e(n).querySelector(`use`).setAttribute(`href`,`#`+la[F][t]);for(let t of e(n).childNodes||[])t.nodeType===3&&(t.textContent=r+` `)}}F===2&&(Y.z=5,tu=-.238,Y.x=0),at(),ni(),Sa()}function or(e){e.stun>J||(e.stun=J+2.8,er===e?(er=null,ir=J+7,e.z=57,e.x=-6,wu(1,250),Cu(`הדגל שלנו חזר!  ‎+250`),q(`ding`)):(wu(2,35),Cu(`תיוג  ‎+35`,.67)))}function sr(e){let t=Y;if(e===1){au[1]=4,rr=J+.86,Cu(`זינוק!`,.58),q(`swish`);return}au[e]=e===0?.75:5,su=1,q(e?`horn`:`swish`,.58);let n=vn.filter(n=>o(n.x-t.x,n.z-t.z)<(e?6.4:3.5)&&n.stun<=J);n.length||Cu(e?`גל הדיפה`:`אין יריב בטווח`,.61),n.forEach(or)}function cr(e,t){eu=f(e-Y.x,t-Y.z),tu=-.24,iu=null}function lr(e){let t=Y;!En&&o(t.x,t.z-77)<3.58&&(En=!0,wu(3,150),nr=J+3.15,Cu(`הדגל האדום אצלך! חזרה לכחול`),cr(0,0),ul(`grab`)),En&&o(t.x,t.z)<3.58&&(_n++,En=!1,wu(0,1e3),Cu(`הבאת דגל!  ‎+1,000`),pl(`point`),cr(0,77),nr=J+2);for(let n of vn){if(n.stun>J)continue;let a=n===er,l=n.id===0||n.id===1&&J>28,u=o(n.x-t.x,n.z-t.z),d=!a&&(!l||En&&u<9)&&u<(En?22:11),p=d?t.x:a?0:l?n.z<9?0:(n.id?4:-4)+1.6*i(J*.5):5.25*i(J*.7+n.id*4),m=d?t.z:a?77:l?!er&&J>ir?0:21:n.id===2?43:68;if(n.id>=4){let e=n.id%2?1:-1,a=[20,20,37,37,54,54,68,68,27,49][n.id-4];u<15&&u>2.6&&(p=h(t.x+e*c(4,u*.34),-8.7,8.7),m=t.z+(n.id%4>1?-1:1)*c(4,u*.3)),u>=15&&(p=e*(5+2*i(J+n.id)),m=a+4*r(n.id+J*.7))}let g=p-n.x,_=m-n.z,v=o(g,_),y=c(1,e*(a?3.28:d?3.95:l?3.25:2.4)/s(.02,v));n.x+=g*y,n.z+=_*y,n.ph+=v*y*2.4,v>.02&&(n.dir=f(g,_)),!er&&o(n.x,n.z)<2.9&&J>ir&&(er=n,Cu(`היריבים לקחו את הדגל הכחול! תייגו את הרץ`),q(`buzz`)),er===n&&o(n.x,n.z-77)<3.53&&(tr++,er=null,ir=J+6,Cu(`נקודה לאדומים!`),q(`buzz`)),er===n&&(u<1.63||vl.some(e=>o(e.x-n.x,e.z-n.z)<1.54))?or(n):En&&u<1.22&&J>nr&&J>rr&&(En=!1,nr=J+2,Cu(`תויגת! הדגל חזר לבסיס האדום`),cr(0,77),q(`buzz`),n.stun=J+2)}si(),_l===`game`&&(_n>=3||tr>=3)&&(sd(),eo())}function ur(){let t=e(`map`).getContext(`2d`);t.clearRect(0,0,260,206),t.save(),t.translate(130,177),t.scale(6,-1.9),t.fillStyle=`#425571`,t.fillRect(-10,-10,20,105);for(let e of ge)t.fillRect(-30,e-4,60,8);t.fillStyle=`#487aff`,t.fillRect(-4,-4,8,8),t.fillStyle=`#fe465f`,t.fillRect(-4,73,8,8),t.fillStyle=`#ffc23e`;for(let[e,n]of ti)t.fillRect(e-1,n-2,2,4);t.fillStyle=`white`;for(let[e,n]of ei)t.fillRect(e-4,n-1,8,2);for(let e of vn)t.fillStyle=e===er?`#92edff`:e.stun>J?`gray`:`#ff425f`,t.fillRect(e.x-1.2,e.z-3,2.4,6);for(let e of vl)t.fillStyle=`#89beff`,t.fillRect(e.x-.7,e.z-1.6,1.4,3.2);t.translate(Y.x,Y.z),t.scale(1/6,1/1.9),t.rotate(-eu),t.beginPath(),t.moveTo(0,15),t.lineTo(10,-10),t.lineTo(0,-6),t.lineTo(-10,-10),t.closePath(),t.fillStyle=`#ffdc38`,t.fill(),t.strokeStyle=`black`,t.lineWidth=2.8,t.stroke(),t.restore()}function dr(t){artIndex=(artIndex+t+10)%10;let n=document.createElement(`div`);n.className=`still`,n.dataset.card=artIndex,n.style.backgroundImage=`url(`+Cn[u(artIndex/4)].src+`)`,wn(n),e(`slides`).replaceChildren(n),e(`numCh`).textContent=String(artIndex+1).padStart(2,`0`)+` / 10`,e(`loadName`).textContent=[`HAFI`,`PEI`,`DAYAG`,`KHVID`,`SEFFIF`,`YOHAI`,`CAPTURE THE FLAG`,`סלפי על הגשר`,`שקיעה בקפלן`,`החבורה`][artIndex]}let fr=document.createElement(`div`);fr.id=`browse`,fr.innerHTML=`<button class="black">הבא</button><button class="black">הקודם</button>`,fr.firstElementChild.onclick=()=>dr(1),fr.children[1].onclick=()=>dr(-1),e(`loading`).append(fr);function pr(){e(`skip`).textContent=`דילוג`,document.body.classList.remove(`gallery`),gd()}e(`gallery`).onclick=()=>{_l=`gallery`,document.body.classList.add(`gallery`),e(`splash`).hidden=!0,e(`loading`).hidden=!1,e(`skip`).textContent=`לתפריט`,e(`skip`).onclick=pr,dr(0)};let mr=!1,hr=-20,gr=-1,_r=[],vr=[],yr=[],br=-10,xr=0,Sr=0,Cr=0,wr=3.1,Tr=10,Er=()=>o(Y.x-wr,Y.z-10)<3.5,ei=[[-5,24],[5,41],[-5,60]],ti=[[4,18],[-4,34],[4,52],[-4,69]];function ni(){_i(),mr=!1,hr=br=-20,gr=-1,_r=[],vr=[],yr=[],xr=Sr=Cr=0,F===2&&(yl=ti.map(([e,t])=>({x:e,z:t,fire:!0}))),e(`warning`).hidden=!0}function ri(e){if(El!==2){Cu(`הפעולה זמינה באיילון`);return}let t=Y,n=eu,a=Ee.filter(e=>o(t.x-e.x,t.z-e.z)<9).sort((e,n)=>o(e.x-t.x,e.z-t.z)-o(n.x-t.x,n.z-t.z))[0],s=t.x+i(n)*5,c=t.z+r(n)*5;e===3&&a&&(s=a.x,c=a.z),_r.push({x:t.x,z:t.z,X:h(s,-30,30),Z:h(c,47,69),i:e,t:0}),t.swing=1,au[e]=bu[e],q(`swish`)}function ii(e){let t=Y;for(let n of _r){if(n.t+=e*2.1,n.t<1)continue;let{X:r,Z:i}=n;if(n.i===3){let e=0;for(let n of Ee)o(r-n.x,i-n.z)<7&&(e++,n.dir=n.x>t.x?1:-1,n.away=J+3.4);vr.push({x:r,z:i,t:J}),q(`snap`),e&&q(`neigh`,.47);let n=e*95+15;wu(7,n),Cu((e?`הפרשים נסוגו`:`חזיז`)+`  +`+n)}else et.push({x:r,z:i,t:.81,own:!0}),wu(8,35),q(`smoke`),Cu(`מסך עשן  +35`)}_r=_r.filter(e=>e.t<1),vr=vr.filter(e=>J-e.t<.71),El===2&&(yr.length||(yr=[{x:0,z:72,next:J+3}]),ai(e,!1),xr>0&&(xr=s(0,xr-e),t.lift=1.45*i(a*xr/.61),t.z=s(46.85,t.z-16*e*xr/.61)))}function ai(t,n){let r=Y,i=!1;for(let e of yr){if(n&&(e.z-r.z>35||e.z-r.z<-9))continue;(n?e.at==null&&e.z-r.z<17:J>=e.next)&&(e.at=J,e.next=J+(n?3.4:7.4),e.hit=!1,e.X=n?h(r.x+G.vx*.58,-8.7,8.7):r.x,e.Z=n?r.z+G.speed*1.28:r.z,q(`siren`,.24,1.38));let a=J-(e.at??-20);if(!(a>1.88)&&(a<1&&(i=!0),a>=1&&a-t<1&&q(`jet`,.9),a>=1&&a<1.83&&!e.hit)){let t=e.X-e.x,i=e.Z-e.z,a=h(((r.x-e.x)*t+(r.z-e.z)*i)/(t*t+i*i+.01),.52,1);if((n?o(r.x-e.X,r.z-e.Z):o(r.x-e.x-a*t,r.z-e.z-a*i))<(n?1.83:2.08)&&J-br>.69){if(e.hit=!0,!n&&et.some(e=>e.own&&o(e.x-r.x,e.z-r.z)<4)){Cu(`מסך העשן הסתיר אותך`);continue}br=J,q(`splash`),uc.wetline||(uc.wetline=1,ul(`wetline`)),n?(G.wet=c(100,G.wet+21),Cu(`פגיעה! רטיבות +21%`,.8)):(xr=.61,Cu(`המכת״זית הדפה אותך!`))}}}e(`warning`).hidden=!i,e(`warning`).textContent=`מכת״זית מכוונת · צאו מהעיגול`}function oi(){let e=J-br;if(!(e>=1.33)){n.save(),n.globalAlpha=h(1-e*.75),n.fillStyle=`#6dceff66`,n.fillRect(0,0,y,b);for(let t=0;t<45;t++){let r=y*(.5+i(t*73)*.49),a=b*((t*.233+e*e*.3)%1);ue(n,r,a,6+t%13,`155,222,255`,.9)}n.restore()}}function si(){let e=Y;if(J<Cr)return;let t=ti.some(([t,n])=>o(e.x-t,e.z-n)<1.32),n=vn.filter(t=>t.stun<J&&o(t.x-e.x,t.z-e.z)<1.94).length>=3;!t&&(!n||J<rr||J<nr)||(Sr++,Cr=J+3.1,nr=Cr,En=!1,q(`buzz`),e.x=0,e.z=4,cr(0,77),Cu((t?`נכנסתם לאש`:`הקהל סגר עליכם`)+` · נשארו `+(3-Sr)+` ניסיונות`),Sr>=3&&eo(!1))}let ci=``,li=0,ui=1,di=0,fi=0,pi=0,mi=1.43,hi=6.32,gi=e=>(e=h(e))*e*(3-2*e);function _i(){ci&&(ci=``,fd(),_u.className=`ch`+F,e(`padUI`).hidden=!0,Y.run=0)}function vi(){Er()?(fd(),Eu=!1,gu.hidden=!0,Y.run=0,su=0,ci=`aim`,di=J,fi=eu,pi=tu,li=0,ui=1.02,_u.className=`ch1 aiming`,e(`padUI`).hidden=!1,q(`ding`,.47,.83)):Cu(`התקרבו לעמדת השיגור המסומנת בצהוב`)}function yi(){ci===`aim`&&(fd(),ci=`flight`,hr=J,na(),_u.className=`ch1 inFlight`,e(`padUI`).hidden=!0,ll(),q(`swish`,1.32,.5))}e(`shootSky`).onclick=yi,e(`backSky`).onclick=_i;function bi(e){if(ci===`aim`){let t=(ru.KeyD||ru.ArrowRight?1:0)-(ru.KeyA||ru.ArrowLeft?1:0)+nu[0],n=(ru.KeyW||ru.ArrowUp?1:0)-(ru.KeyS||ru.ArrowDown?1:0)+nu[1];li=h(li+t*e*1.02,-1.02,1.02),ui=h(ui+n*e*.53,.75,1.38);return}let t=J-hr;t>=mi&&t-e<mi&&(mr=!0,wu(0,500),q(`sky`,1.47),q(`snap`,.79,.59),q(`hit`,.74,.54)),t>=2.05&&t-e<2.05&&ul(`rally`),t>=hi&&t-e<hi&&cr(0,30),t>=7.42&&(_i(),cr(0,30),Cu(`השיגור הצליח! הדרך לאיילון פתוחה  +500`,2.35),sd())}function xi(e,t=0){let n=ui+s(0,.96-ui)*gi((e-7)/33),a=e*r(n);return[wr+i(li)*a+t*r(li),5.45+i(n)*e,10+r(li)*a-t*i(li)]}function Si(){let e=xi(0,-.39),t=xi(0,.39);oe(wr,4.02,10,wr,4.21,10,.84,ve,16),oe(wr,4.21,10,wr,4.27,10,.71,be,16),oe(wr,4.27,10,wr,4.82,10,.41,ye,12);for(let e of[-1,1]){let t=xi(0,.346*e);oe(t[0],4.49,t[2],...t,.085,ve,8),ae(...t,.143,.143,.143,be,9,6),oe(...xi(-.58,.233*e),...xi(.96,.233*e),.04,ve,7);for(let t of[-1,1])oe(wr+.67*e,4.1,10+.67*t,wr,4.79,10,.067,ve)}oe(...e,...t,.089,1053212),oe(...xi(-.64),...xi(.64),.204,3624299,14);for(let e of[-.58,-.4,.42,.58])oe(...xi(e),...xi(e+.065),.212,e<0?ve:be,14);if(ci!==`flight`){oe(...xi(.67),...xi(1.38),.157,-0xdd331c,12);for(let e of[.73,1.05,1.27])oe(...xi(e),...xi(e+.09),.159,-0xffe5a6,12);oe(...xi(1.39),...xi(1.82),.228,Se,13,.008),P(...xi(1.8),.74,`255,109,20`,.7)}N(wr,10,4,4,44,28,4),se()}function Ci(e){return 1.58+39*(.51*e+.49*e*e)}function wi(){let e=ci===`flight`,t=e?J-hr:0,n=h(t/mi),a=t-mi,s=gi((J-di)/.47)*(1-gi((t-hi)/1.0999999999999996)),[c,l,u]=xi(Ci(n)),d=5.02+4.5*gi((n-.35)/.65),p=6.5,m=gi(a/4.95),g=wr+1.65*m*r(li),_=f(c-g,u-p),v=f(l-d,o(c-g,u-p)),x=gi(n*1.96),S=e&&a>=0?.024*Math.exp(-a*6):0,C=li*.37*(1-x)+_*x+S*i(a*91),ee=(.37+(ui-1)*.255)*(1-x)+(v-.055*m)*x+S*r(a*76),te=t>=hi?eu:fi,ne=t>=hi?tu:pi,j=te+f(i(C-te),r(C-te))*s,re=ne+(ee-ne)*s;D=i(j),O=r(j),k=i(re),A=r(re);let M=y/b<.78?5.18:4.58;if(w=(Y.x-M*i(te))*(1-s)+g*s,E=(Y.z-M*r(te))*(1-s)+p*s,T=(5.72-M*i(ne))*(1-s)+d*s,pe(),Sl=[],re<1.02&&(_t(),vt(),Et(),s<.3)){Ct(Y,!0);for(let e of vl)Ct(e)}if(mr||un(),e&&a<0){let e=Ci(n);oe(...xi(e-.75),...xi(e),.108,-0xffaa22,8,.053),P(c,l,u,1.36,`255,182,55`,.84)}se(),he(),e?aa(n,a):Ti()}function Ti(){let[e,t]=ce(...xi(3.95)),r=h(c(y,b)*.037,12,31);n.save(),n.globalCompositeOperation=`lighter`;for(let e=0;e<18;e++){let[t,i]=ce(...xi(1.96+(e+J*3)%18*.265));n.fillStyle=e<8?`#ffd339`:`#ffe9bd`,n.globalAlpha=.8,n.beginPath(),n.arc(t,i,s(1,r*.087),0,m),n.fill()}n.restore(),n.save(),n.translate(e,t),n.strokeStyle=`#ffcf30`,n.lineWidth=s(1.5,r*.11),n.shadowColor=`#0b1227`,n.shadowBlur=5;for(let e=0;e<4;e++)n.rotate(a/2),n.beginPath(),n.arc(0,0,r,.21,1.36),n.stroke(),n.beginPath(),n.moveTo(.76*r,0),n.lineTo(1.46*r,0),n.stroke();n.fillStyle=`white`,n.fillRect(-2,-2,4,4),n.restore()}let Ei=(()=>{let e=v(860,150).getContext(`2d`);e.font=`900 112px "DejaVu Sans", Arial`,e.textAlign=`center`,e.direction=`rtl`,e.fillText(`ממשלת ההונאה!!`,430,110,838);let t=e.getImageData(0,0,860,150).data,n=[],a=48313,o=()=>(a=Math.imul(1664525,a)+0x3c6ef35f>>>0)/4294967296,l=860,d=0,f=150,p=0;for(let e=0;e<150;e+=4)for(let r=e%8?2:0;r<860;r+=4.5){let i=r+o()*2.6-1.3,a=e+o()*2.6-1.3;i<0||i>=860||a<0||a>=150||t[(u(a)*860+u(i))*4+3]<88||(l=c(l,i),d=s(d,i),f=c(f,a),p=s(p,a),n.push({x:i,y:a}))}for(let e of n){e.x-=(l+d)/2,e.y=(f+p)/2-e.y;let t=o()*m,n=78+o()*204;e.dx=r(t)*n,e.dy=i(t)*n*.77,e.dz=(o()-.5)*285,e.depth=(o()-.5)*13+18*(e.x/420)**2,e.arrival=1.15-82e-5*e.x+o()*.32,e.fall=3.14+o()*.79,e.life=.8+o()*.66,e.phase=o()*m,e.wind=o()*74-23,e.gravity=62+o()*126,e.size=.66+.74*o(),e.tint=o()<.14?2:+(o()<.34)}return n})(),ea=[`255,151,28`,`255,74,10`,`255,222,119`].map(e=>{let t=v(48,48),n=t.getContext(`2d`);return ue(n,24,24,24,e,.45),ue(n,24,24,11,e,.86),n.fillStyle=`#fff5c6`,n.beginPath(),n.arc(24,24,5.4,0,m),n.fill(),t}),ta;function na(){let[e,t,n]=xi(Ci(1)),a=f(e-wr,n-10+3.5),s=o(e-wr,n-10+3.5),l=f(t-9.52,s);ta={x:e,y:t,z:n,scale:o(s,t-9.52)*c(y*.853,b*1.56)/(x*850),stretch:h(1.67*b/y,1,1.43),sa:i(a),ca:r(a),sb:i(l),cb:r(l)}}function ra(e,t){let{x:n,y:a,z:o,scale:c,stretch:l,sa:u,ca:d,sb:f,cb:p}=ta,m=1-Math.exp(-t*5.8),h=gi((t-.23)/(e.arrival-.23)),g=m*(1-h),_=s(0,t-e.fall),v=t*3+e.phase,y=c*(e.dx*g+h*(e.x+i(v)*1.16+2.7*t)+e.wind*_),b=c*(e.dy*g+h*(l*e.y+r(v)*1.1+13-2.65*t*t)-e.gravity*_*_),x=c*(e.dz*g+e.depth*h+_*e.wind*.62),S=x*p-b*f;return ce(n+y*d+S*u,a+b*p+x*f,o-y*u+S*d)}function ia(e){if(e<0||e>5.4)return;let t=h(ta.scale*x/o(ta.x-w,ta.y-T,ta.z-E),.38,2.5);n.save(),n.globalCompositeOperation=`lighter`,n.lineWidth=s(.6,t*.88),n.strokeStyle=`#ffac4c`,n.lineCap=`round`;for(let r of Ei){let a=e-r.fall;if(a>=r.life)continue;let[o,c,l]=ra(r,e);if(l<1||o<0||o>y-1||c<0||c>b-1)continue;let u=.78+.22*i(e*13+r.phase*7)+.12*i(e*29+r.phase),d=(.29+.71*gi((e-.35)/(r.arrival-.35)))*(1-gi(a/r.life)),f=h(u*d);if(e<r.arrival||a>0){let[t,i]=ra(r,s(0,e-.044));(o-t)**2+(c-i)**2>1.7&&(n.globalAlpha=f*.72,n.beginPath(),n.moveTo(t,i),n.lineTo(o,c),n.stroke())}let p=(.85+t*4.32)*r.size*(.84+.21*u);n.globalAlpha=f,n.drawImage(ea[a>.28?1:r.tint],o-p,c-p,2*p,2*p),u>1.06&&r.size>1.17&&(n.globalAlpha=f*.68,n.fillStyle=`#fff2b8`,n.fillRect(o-p,c-.48,2*p,.96),n.fillRect(o-.48,c-p*1.6,.96,3.2*p))}n.restore()}function aa(e,t){let[a,o]=ce(...xi(Ci(e)));if(t>2.8){ia(t);return}if(n.save(),n.globalCompositeOperation=`lighter`,t<.56){let r=[a,o];n.globalAlpha=h(1-s(0,t)/.56);for(let t=1;t<68;t++){let a=h(e-t*.008),[o,c,l]=ce(...xi(Ci(a)));if(a<=0||l<.1)break;n.strokeStyle=`rgba(255,157,39,`+(.92-t*.013)+`)`,n.lineWidth=s(1,7-t*.094),n.beginPath(),n.moveTo(...r),n.lineTo(o,c),n.stroke(),r=[o,c],n.fillStyle=t%2?`#ffb635`:`#ffe89f`,n.fillRect(o+i(741*a)*t*.32,c+t*.24,2,3)}ue(n,a,o,52,`255,180,61`,1),ue(n,a,o,18,`255,245,152`,1)}if(t<0){n.restore();return}let l=c(y*.54,b*.7);n.globalAlpha=1,n.fillStyle=`rgba(255,229,183,`+.73*Math.exp(-t*13)+`)`,n.fillRect(0,0,y,b),ue(n,a,o,l*1.14,`243,93,16`,.62*Math.exp(-t*1.85));let u=[`#ffe4a1`,`#f99127`,`#ff5034`,`#67c2ff`,`#fff7da`];for(let e=0;e<335;e++){let c=e*2.39996,d=l*(.47+.54*(.5+.5*r(e*88))),f=1.85+.55*i(e*36),p=2.11+1.06*i(e*65);if(t>=p)continue;let m=d*(1-Math.exp(-f*t)),g=d*(1-Math.exp(-f*s(0,t-.063))),_=a+m*r(c),v=o+m*i(c)*.85+l*.114*t*t;n.globalAlpha=h(1-t/p)*(.73+.27*i(e+t*12)),n.strokeStyle=u[e%5],n.lineWidth=e%7==0?2.42:1.31,n.beginPath(),n.moveTo(a+g*r(c),o+g*i(c)*.85+l*.114*(t-.063)**2),n.lineTo(_,v),n.stroke(),n.fillStyle=`#fff3ca`,n.fillRect(_-1,v-1,2,2)}n.restore(),ia(t)}let oa=[``,`מקפלן לאיילון`,`CAPTURE THE FLAG`,`הזירה`,`חוצים את הרחבה`,`המרדף האחרון`],sa=[``,`עברו מימין לבמה אל המשגר הצהוב. לחצו על כיוון (R), כוונו את הזיקוק בגרירה או בחצים ולחצו שוב על R לשיגור. באיילון יתחילו שתי דקות לצבירת 6,000 נקודות.`,`הביאו שלושה דגלים אדומים לבסיס הכחול או הובילו בתום הזמן. אש או כיתור בידי שלושה יריבים עולים בניסיון. היזהרו מהמחסומים.`,`נצחו בשני סיבובים. נסו אגרוף כפול ואז בעיטה גבוהה. הגנה ממש לפני פגיעה הודפת את היריב. אפרקאט שובר הגנה ממושכת.`,`התחמקו מהמים וקפצו מעל הכלבים. סימון אדום מזהיר מפני כדורי גומי. הגיעו לסיום לפני שאוזלים החיים או שמד הרטיבות מתמלא.`,`מפגיני ימין עוצרים שיירת בכירים. המשטרה מתקרבת! עלו על כלי הרכב. היעזרו במראה האחורית, צאו מעיגולי הפגיעה של המסוקים וחפשו רמפות בעפר.`],ca=[[],[`אבן`,`מדורה`,`מגפון`,`שיגור`,`עשן`],[`תיוג`,`זינוק`,`מגפון`],[`אגרוף`,`בעיטה`,`קפיצה`,`אפרקאט`,`הגנה`],[`התחמקות`,``,`קפיצה`],[`טורבו`,``,`עלייה`]],la=[[],[`stone`,`flame`,`sound`,`burst`,`cloud`],[`people`,`dash`,`sound`],[`burst`,`dash`,`play`,`flame`,`people`],[`dash`,``,`play`],[`dash`,``,`play`]],ua=gn?2:1,da=!1,fa=0,pa=0,ma=0,ha=[`אוהד · חפי`,`פיי`,`אריאל · דייג`,`כבידו`,`יוחאי`,`ספי`],ga=[`הנואם`,`האלוף`,`המגיש`,`הנשיא`,`השופטת`],_a=[`רכב`,`אופניים`,`קורקינט`];try{ua=h(s(ua,+localStorage.getItem(`hafi_chapter`)||1),1,5)}catch{}function va(){e(`ch2`).hidden=ua<2,e(`ch2`).textContent=`CHAPTER `+ua,e(`ch2`).onclick=()=>Tn(ua)}va(),e(`chapters`).onclick=()=>{let t=[``,`הפגנה`,`תפוס את הדגל`,`קרב`,`התחמקות`,`בריחה`];pd(`<h2>בחירת פרק</h2>`+oa.slice(1).map((e,n)=>`<button class="chapterRow" id="row`+(n+1)+`"><b>0`+(n+1)+`</b><bdi>`+e+`</bdi><small>`+t[n+1]+`</small></button>`).join(``),[[`חזרה`,gd]]);for(let t=1;t<oa.length;t++)e(`row`+t).onclick=()=>{vu.close(),Tn(t)}};function ya(){function t(e,t){return`<div class="portraits">`+e.map((e,n)=>`<button class="pickface" id="pick`+(t?`r`:`p`)+n+`"><span class="face `+(t?`r`:`f`)+n+`"></span>`+e+`</button>`).join(``)+`</div>`}pd(`<h2>בחרו לוחם</h2>`+t(ha,!1)+`<h3>מול מי נלחמים?</h3>`+t(ga,!0)+`<p>קרב ארקייד בדיוני · הראשון לשני ניצחונות</p>`,[[`לזירה`,()=>{da=!0,Tn(3)}],[`חזרה`,gd]]);function n(){for(let t=0;t<11;t++){let r=e(`pick`+(t>=6?`r`+(t-6):`p`+t));r.setAttribute(`aria-pressed`,t<6?t===fa:t-6===pa),r.onclick=()=>{t<6?fa=t:pa=t-6,q(`ding`,.4),n()}}}n()}function ba(){pd(`<h2>איך בורחים?</h2><p>בחרו כלי למרדף מהרחוב ועד לרמפות בחול.</p>`+_a.map((e,t)=>`<button class="chapterRow" id="ride`+t+`"><b>0`+(t+1)+`</b>`+e+`<small>`+[`מהיר וכבד`,`אחיזה בבוץ`,`זריז בפניות`][t]+`</small></button>`).join(``),[[`חזרה`,gd]]),_a.forEach((t,n)=>e(`ride`+n).onclick=()=>{ma=n,da=!0,vu.close(),Tn(5)})}function xa(){let e=[``,`תנועה עם WASD או הג׳ויסטיק. Shift לריצה וגרירה לסיבוב. רווח למגפון, R לכיוון ושוב לשיגור. בכביש R לחזיז שמרחיק פרשים. Q לאבן, E למדורה, G לעשן. לחצו F להוספת חברים. כל שניית חסימה מוסיפה נקודות.`,`Q לתיוג קרוב, E לזינוק ורווח לגל הדיפה. החבר הראשון מגן על הדגל שלכם. המצלמה מסתובבת בחטיפה.`,`A ו־D לתנועה, Q לאגרוף, E לבעיטה, רווח לקפיצה ו־G להגנה. R לאפרקאט או להפלה בסיום. למטה ובעיטה לבעיטה נמוכה, קפיצה ואז אגרוף או בעיטה להתקפה באוויר.`,`A ו־D או הג׳ויסטיק לתזוזה לצדדים. Q להתחמקות לכיוון התנועה, רווח לקפיצה מעל מחסום.`,`רווח לעלייה, A ו־D לפנייה ו־Q לטורבו. פגיעה במחסום או ירידה לשוליים מקרבות את המשטרה.`];return`<h2>איך משחקים?</h2><p>לחצו על התו או על M כדי לעבור לשיר הבא.</p>`+(_l===`pause`?[F]:[1,2,3,4,5]).map(t=>`<p><b style="color:#ffcf35">`+t+` · `+oa[t]+`</b><br>`+sa[t]+` `+e[t]+`</p>`).join(``)}function Sa(){e(`hud`).className=`ch`+F,e(`meters`).hidden=F<3,e(`map`).hidden=e(`squad`).hidden=e(`target`).hidden=F>2,e(`hint`).textContent=F<3?`WASD · תנועה   Shift · ריצה   גרירה · מבט`:`A / D   ·   תנועה לצדדים`,e(`closeup`).className=`face f`+(F>2?fa:0),e(`closeup`).disabled=F>=3,F===3&&(no={wins:0,losses:0,round:0},ro()),F>=4&&mo()}function Ca(t,n){e(yu[t]).childNodes?.forEach(e=>{e.nodeType===3&&(e.textContent=n+` `)})}function wa(e,t,n){return`<div class="bar"><b style="background:`+n+`;width:`+h(t)*100+`%"></b><span>`+e+`</span></div>`}function Ta(){e(`zone`).textContent=oa[F],F===3?(e(`job`).textContent=`סיבוב `+no.round+` · `+no.wins+` מול `+no.losses,e(`meters`).innerHTML=wa(ha[fa]+`  `+no.a.hp+` / 220`,no.a.hp/no.a.maxHP,`#145ec8`)+wa(ga[pa]+`  `+no.b.hp+` / 240`,no.b.hp/no.b.maxHP,`#bd283c`),e(`cracker`).classList?.toggle?.(`lit`,no.mode===`finish`)):(e(`job`).textContent=F===4?`עוד `+Math.ceil(s(0,G.end-Y.z))+` מ׳ לקו הסיום`:G.started?G.dirt?`דרך העפר · חפשו רמפות`:`עקבו אחרי החץ`:`רווח לעלייה · `+_a[ma],e(`meters`).innerHTML=wa(F===4?`רטיבות `+Math.ceil(G.wet)+`%`:`פער מהמשטרה `+Math.ceil(G.gap)+` מ׳`,F===4?G.wet/100:G.gap/42,F===4?G.wet>70?`#db3344`:`#0084d6`:`#b94429`)+(F===4?wa(`חיים `+G.hp,G.hp/100,G.hp<=30?`#da4425`:`#159663`):wa(`עוד `+Math.ceil(s(0,G.end-Y.z))+` מ׳`,Y.z/G.end,`#159663`)));for(let[t,n]of yu.entries())e(n).hidden||(e(n).querySelector(`i`).style.width=h(au[t]/([0,0,0,[.3,.5,.84,1.9,1.16],[2.5,0,1.1],[4,0,1]][F][t]||1))*100+`%`,e(n).style.opacity=au[t]>0?`.64`:`1`)}let Ea=!1;function eo(e){_l=`done`,Cs(),ol(),ll();let t=Ea=e??(F===1?Cl>=hn:_n>tr),n=`hafi_best`+F;cu=Cl,t&&(ua=s(ua,c(5,F+1)),gn=!0);try{cu=s(Cl,+localStorage.getItem(n)||0),localStorage.setItem(n,cu),localStorage.setItem(`hafi_chapter`,ua),gn&&localStorage.setItem(`hafi_open`,`yes`)}catch{}q(t?`cheer`:`buzz`),ul(t?F===5?`ending`:`win`:`loss`);let r=`<h2>`+(F===1?t?`היעד הושג!`:`חסרות `+(hn-Cl)+` נקודות`:F===2?Sr>=3?`אזלו הניסיונות`:_n===tr?`תיקו`:t?`הדגל שלנו!`:`האדומים ניצחו`:F===3?(t?`ניצחון בזירה!`:`הקרב הוכרע`)+` · `+no.wins+` מול `+no.losses:F===4?t?`עברתם את הרחבה!`:G.hp<=0?`אזלו החיים`:G.wet>=100?`נרטבתם לגמרי`:`נגמר הזמן`:t?`הצלחת במשימה!`:`המשטרה השיגה אותך`)+`</h2><div class="num">`+Cl.toLocaleString(`en-US`)+`</div><p>שיא במכשיר הזה · `+cu.toLocaleString(`en-US`)+`</p>`;if(F<3&&(F===1?[`קפלן והירידה`,`אבנים`,`מדורות`,`מכוניות שנעצרו (`+Tl[3]/100+`)`,`חברים`,`משך החסימה`,`מפגשים עם פרשים`,`חזיזים`,`עשן`]:[`דגלים שהבאתם (`+_n+`)`,`דגלים שהוחזרו`,`תיוגים`,`לקיחת דגל`,`חברים`]).forEach((e,t)=>r+=`<div class="line">`+e+`<b>`+Tl[t]+`</b></div>`),F===5&&t)return to();pd(r,[[t?`CHAPTER `+(F+1):`עוד ניסיון`,()=>Tn(F+ +!!t)],[`לתפריט`,gd]])}function to(){_u.hidden=!0,e(`pauseGame`).hidden=!0;for(let t=0;t<68&&e(`ending`).children.length<69;t++){let t=document.createElement(`i`);t.style.cssText=`left:`+g()*100+`%;animation-delay:-`+g()*4+`s;animation-duration:`+(1.7+g()*2.6)+`s`,e(`ending`).append(t)}e(`ending`).hidden=!1,e(`ending`).onclick=()=>{e(`ending`).hidden=!0,gd()},q(`sky`),e(`ending`).querySelector(`button`).focus()}let no,W=[[`ישיר`,.135,.34,1.13,11,.12],[`בעיטת גוף`,.265,.61,1.47,19,.26],[`וו שמאלי`,.19,.44,1.17,15,.16],[`אפרקאט`,.32,.8,1.19,29,.38],[`בעיטה נמוכה`,.21,.56,1.42,14,.18],[`בעיטה מעופפת`,.17,.56,1.59,24,.37],[`מכת אוויר`,.145,.39,1.34,16,.22],[`בעיטה גבוהה`,.31,.68,1.49,24,.34]].map(([e,t,n,r,i,a])=>({name:e,hit:t,duration:n,reach:r,damage:i,push:a}));function ro(){function e(e,t,n){return{id:e,x:t,maxHP:n,hp:n,jump:-8,hurt:-8,guard:-8,at:-8,type:0,done:!0,lock:0,v:0,step:0,blocked:-8,stun:0,kickback:0}}Object.assign(no,{a:e(fa,-1.24,220),b:e(6+pa,1.24,240),mode:`ready`,until:J+1.3,think:J+1.62,round:no.round+1,impact:-3,combo:0,flash:-8,repeat:0,last:-1,follow:-1,back:0,queue:null}),wl=90,au.fill(0),Ca(3,`אפרקאט`),ul([``,`arena`,`two`,`three`][no.round]),q(`ding`,1,.8+no.round*.12)}function io(e){let t=h((J-e.jump)/.78);return 3.76*t*(1-t)}function ao(e,t){let n=W[t];e.at=J,e.type=t,e.done=!1,e.lock=J+n.duration,e.guard=-1,q(`swish`,.48,t===3?.63:t===0?1.33:.93)}function oo(e){let t=no,n=t.a;if(t.mode===`finish`&&e===3){t.mode=`slam`,t.until=J+1.36,Cl+=550,q(`swish`);return}if(t.mode!==`live`||J<n.stun)return;if(n.lock>J){n.lock-J<.17&&(t.queue={i:e,to:J+.2});return}if(t.queue=null,e===2){if(J-n.jump<.83)return;n.jump=J,n.guard=-1,au[e]=.84,q(`swish`,.42);return}if(e===4){if(io(n)>.1)return;n.guard=J+.61,n.parry=J+.19,au[e]=1.16,q(`ding`,.32,.72);return}let r=J-n.jump<.61,i=ru.KeyS||ru.ArrowDown||nu[1]<-.48,a=J-n.at<.94,o=e===3?3:e===0?r?6:a&&n.type===0?2:0:r?5:i?4:a&&(n.type===2||n.type===1)?7:1;t.repeat=t.last===e?t.repeat+1:0,t.last=e,au[e]=e===3?1.9:W[o].duration-.12,ao(n,o)}function so(e,t){let n=W[e.type];if(e.done||J-e.at<n.hit)return;e.done=!0;let r=no,i=e===r.a;if(d(e.x-t.x)>n.reach||io(t)-io(e)>(e.type===4?.14:e.type===3?.98:.57))return;let a=t.guard>J,o=a&&J<t.parry,c=a&&!o&&e.type===3,l=o?0:c?16:a?e.type===4?7:2:n.damage;!i&&!a&&(l+=2+r.round);let u=i?1:-1;r.flash=J,r.fxX=t.x-u*.18,r.fxY=io(t)+(e.type===4?.44:e.type===1?1.04:1.43),r.strong=l>=21,r.block=a&&!c,r.sign=u,o?(e.stun=J+.5,e.hurt=J,e.kickback=-u*2.2,t.guard=J,q(`rock`,.82,1.35),r.follow=-1,r.think=J+(i?.08:.65)):a&&!c?q(`rock`,.56,.91):(t.hurt=J,t.guard=-1,t.stun=J+(r.strong?.24:.135),(r.strong||c)&&(t.done=!0,t.lock=t.stun),q(`hit`,r.strong?1.18:.87,r.strong?.69:e.type===0?1.16:.91)),r.caption=o?`הדיפה מושלמת`:c?`שבירת הגנה`:a?`חסימה`:n.name,t.kickback=u*n.push*(a?4:8),t.hp=s(0,t.hp-l),i?(r.combo=a?0:J-r.impact<1.06?r.combo+1:1,Cl+=l*10,r.impact=J):a||(r.combo=0),t.hp||co(i)}function co(e){let t=no;e?t.wins++:t.losses++,t.win=e,e&&t.wins===2&&(ul(`finish`),au[3]=0,Ca(3,`הפלה`)),t.mode=e&&t.wins===2?`finish`:`result`,t.until=J+(t.mode===`finish`?2.8:1.73),q(e?`ding`:`buzz`)}function lo(e,t,n,r){let a=r.x-n.x;if(J>r.lock&&J>=r.stun&&J>r.guard&&J>=t.think){if(t.follow>=0&&a<1.65)ao(r,t.follow),t.follow=-1,t.think=r.lock+.19+g()*.29,t.back=r.lock+.22;else if(a>1.53)t.follow=-1,t.think=J+.12,a>2.21&&g()<.085&&J-r.jump>2.1&&(r.jump=J);else if(g()<h(.16+.11*t.repeat+.07*t.losses+.045*t.round,.18,.66)&&n.guard<J&&J-r.blocked>1.23)r.blocked=J,r.guard=J+.4+g()*.22,r.parry=J+(t.repeat>1?.205:.09),t.think=r.guard+.025;else{let e=io(r)>.28?5:n.guard>J?3:a>1.23?[1,4,7][u(g()*3)]:[0,2,0,3,4,1,7][u(g()*7)];ao(r,e),t.follow=e===0?2:e===2?7:g()<.36?0:-1,t.think=r.lock+(t.follow>=0?.045:.19+g()*.23),t.follow<0&&g()<.42&&(t.back=r.lock+.23)}}let o=1+.1*i(2.8*J+pa),s=J<t.back&&r.x<3.85?1.91:a>o?-(2.52+.15*pa+.14*t.round):+(a<.81);for(let t of[n,r]){let r=t===n?fo()*3.85:s;J<t.stun?r=0:J<t.lock?r*=.32:t.guard>J&&(r*=.42),t.v+=(r-t.v)*c(1,e*18);let i=!t.done&&(t===n?a>1:a>1.03)?(t===n?1:-1)*1.04:0;t.x=h(t.x+(t.v+t.kickback+i)*e,-4.08,4.08),t.kickback*=Math.exp(-e*8),t.step+=e*t.v*4.5}if(r.x-n.x<.715){let e=h((n.x+r.x)*.5,-3.72,3.72);r.x=e+.358,n.x=e-.358}}function uo(e){let t=no,n=t.a,r=t.b;if(t.mode!==`live`){if(t.mode===`slam`&&t.until-J<.57&&t.until-J+e>=.57&&q(`hit`,1.2,.62),J<t.until)return;if(t.mode===`ready`){t.mode=`live`,q(`snap`,.4);return}return t.wins===2||t.losses===2?eo(t.wins===2):ro()}if((wl-=e)<=0)wl=0,n.hp===r.hp?(wl=10,Cu(`שוויון · הארכה`)):co(n.hp>r.hp);else{if(t.queue&&J>n.lock){let{i:e,to:n}=t.queue;t.queue=null,J<=n&&id(e)}(ru.KeyW||ru.ArrowUp||nu[1]>.63)&&J-n.jump>.85&&oo(2),lo(e,t,n,r),!r.done&&!n.done&&r.at+W[r.type].hit<n.at+W[n.type].hit&&so(r,n),t.mode===`live`&&so(n,r),t.mode===`live`&&so(r,n)}}let G;function fo(){return h((ru.KeyD||ru.ArrowRight?1:0)-(ru.KeyA||ru.ArrowLeft?1:0)+nu[0],-1,1)}let po=e=>F===4?0:_o(e);function mo(){let e=F===5;if(G={started:!e,speed:e?0:8.4,vx:0,wet:0,end:e?672:393,gap:21,dirt:!1,boost:0,leap:-8,jolt:-8,barriers:[],ramps:[],dodge:0,side:0,slow:0,dogs:[],nextDog:16,wave:0,shots:0,nextShot:44,hp:100,safe:0,units:[],drops:[],airAt:32,smoked:-8,sortie:0,cam:0},Y.id=fa,Y.x=Y.z=0,wl=e?78:60,e){for(let e=0;e<15;e++){let t=47+e*40;G.barriers.push({x:po(t)+(e%2?3.35:-3.35),z:t})}for(let e=0;e<8;e++){let t=305+40*e;G.ramps.push({x:po(t)+(e%2?3.58:-3.58),z:t})}}else{for(let e=0;e<21;e++)yr.push({z:30+e*18.6,x:(e%2?1:-1)*10.4,rot:e%2?.56:-.56,next:1.12+e*2.21});yr.push({z:400,x:0,next:39.71});for(let e=0;e<7;e++)G.barriers.push({x:e%2?4.1:-4.1,z:39+45*e})}}function ho(e){let t=G;if(F===4)e===2&&(au[e]=1.1,t.leap=J,q(`swish`,.58)),e===0&&(au[0]=2.5,t.dodge=J+.34,t.side=Math.sign(fo())||(Y.x>0?-1:1),q(`swish`));else if(t.started)e===0?(au[0]=4,t.boost=J+1.29,q(`swish`,1,.71)):e===2&&(au[2]=1,t.leap=J,q(`swish`,.55));else{if(e!==2)return;if(J<2.55){Cu(`חכו להגעת המשטרה`,1);return}t.started=!0,t.gap=h(26-(J-2.55)*2.35,5,26),Y.z=3,vo(),q(`motor`,.65),Ca(2,`ניתור`)}}function go(e){let t=G,n=Y,r=F===5;if(!(wl=s(0,(r?78:60)-J)))return eo(!1);if(!t.started){J>=2.55&&J-e<2.55&&q(`siren`,.56),t.gap=h(26-s(0,J-2.55)*2.35,0,26),t.gap||eo(!1);return}let o=fo(),p=n.x-po(n.z),m=d(p)>6.5;t.dirt=r&&n.z>=280;let g=r?([13.1,11.9,12.45][ma]+(t.boost>J?6:0))*(m?t.dirt&&ma===1?.85:.54:1):8.4;t.slow>J&&(g*=.41),t.speed+=(g-t.speed)*c(1,e*6);let _=r?(po(n.z+1)-po(n.z))*t.speed*(ma===0?.42:.33):0;t.vx+=((J<t.dodge?t.side*15:o*(r?[10.4,11.4,12.8][ma]:8.6)+_)-t.vx)*c(1,e*(r&&ma===0?5:11)),n.z+=t.speed*e,r&&(t.cam+=(f(po(n.z+13)-po(n.z),13)*.51-t.cam)*c(1,e*4.2));let v=po(n.z);n.x=h(n.x+t.vx*e,v-8.38,v+8.38),n.run=1,n.ph+=e*15,n.dir=f(t.vx*.73,t.speed),n.jump=(t.high>J?2.93:1.49)*i(a*h((J-t.leap)/(t.high>J?1.08:.75)));for(let e of t.barriers)!e.done&&d(n.z-e.z)<.85&&d(n.x-e.x)<(r&&ma===0?4.47:4.03)&&n.jump<1.07&&(e.done=!0,t.jolt=J,t.slow=J+(r?.66:.79),q(`hit`),Cu(r?`מחסום! המשטרה מתקרבת`:`מחסום · האטה`,.87));if(r){for(let e of t.ramps)!e.done&&d(n.z-e.z)<1.5&&d(n.x-e.x)<2.6&&(e.done=!0,t.leap=J,t.high=J+1.08,au[2]=1.2,t.boost=J+1.54,Cl+=550,q(`ding`),uc.ramp||(uc.ramp=1,ul(`ramp`)),Cu(`רמפה מושלמת!  +550`,1.2));if(wo(e),yo(e),_l!==`game`)return}else if(xo(e),t.wet>=100||t.hp<=0)return eo(!1);Cl+=u(n.z*10)-u((n.z-t.speed*e)*10),n.z>=t.end&&(Cl+=l(r?100*t.gap:(100-t.wet)*30),eo(!0))}function _o(e){let t=gi((e-237)/95);return gi((e-4)/28)*(10.6*i(e*.041)+4.3*i(e*.079+.37)+t*(4.9*i(e*.093)-2.4*i(e*.047)))}function vo(){let e=G,t=Y;e.units=[-1,1].map((n,r)=>{let i=t.z-e.gap-r*3.6;return{s:n,z:i,x:po(i)+n*2.17,vx:0,speed:5+r,yaw:0,slow:0,think:0,aim:0,jump:0,last:0}})}function yo(e){let t=G,n=Y,r=[13.1,11.9,12.45][ma];for(let o of t.units){let s=n.z-o.z,l=t.units[+(o.s<0)];if(J>=o.think){o.think=J+(o.s>0?.36:.23)+g()*.17;let e=h((n.x-po(n.z))*.51,-2.9,2.9);o.aim=h(o.s*(s<9?1.32:2.42)+e+.89*i(J*1.27+o.s),-5,5)}let u=o.z+5.2,p=po(u)+o.aim,m=t.barriers.find(e=>e.z>o.z-.44&&e.z<o.z+12);if(m){let e=m.x-po(m.z)>0?-1:1;p=po(u)+e*(3.8+1.28*o.s),d(m.z-o.z)<.65&&d(m.x-o.x)<4.45&&o.last!==m.z&&(o.last=m.z,o.slow=J+.59)}d(l.z-o.z)<4.7&&d(l.x-o.x)<2.45&&(p+=o.s*2.67);let _=r+(o.s<0?.71:.57)+.36*i(J*1.1+o.s)+h((s-24)*.18,0,5);o.slow>J&&(_*=.64),l.z>o.z&&l.z-o.z<4.3&&d(l.x-o.x)<2.2&&(_*=.81),o.speed+=(_-o.speed)*c(1,e*2.4);let v=h((p-o.x)*2.17,-11.8,11.8);o.vx+=h(v-o.vx,-e*29,e*29),o.z+=e*o.speed;let y=po(o.z);o.x=h(o.x+o.vx*e,y-7.8,y+7.8),o.yaw+=(f(o.vx,o.speed)-o.yaw)*c(1,e*7),t.ramps.find(e=>d(e.z-o.z)<.38&&d(e.x-o.x)<2.68)&&!o.jump&&(o.jump=J),o.lift=o.jump?1.67*i(a*h((J-o.jump)/.89)):0,J-o.jump>.89&&(o.jump=0)}t.gap=s(0,c(...t.units.map(e=>n.z-e.z-2.14))),t.gap<=0&&eo(!1)}function bo(e,t){let n=G;J<n.safe||J<n.dodge||(n.hp=s(0,n.hp-e),n.safe=J+.83,n.jolt=J,n.slow=J+.74,Cu(t+`  −`+e,.82),q(`hit`,.86,.82))}function xo(t){let n=G,r=Y;if(ai(t,!0),r.z>n.nextDog){let e=n.wave++,t=e%2?-1:1;for(let i=0;i<(e>=3?2:1);i++){let a=i?-t:t;n.dogs.push({x:a*7,z:r.z+27+i*6,s:a,vx:0,leap:0,phase:e,offset:i?2.35*a:0})}n.nextDog+=e<3?45:38,q(`buzz`,.26,1.73)}let i=!1;for(let e of n.dogs){let a=e.z-r.z;if(!e.leap&&a<5.45&&(e.leap=J,e.vx=h((r.x-e.x)*2.45,-4,4)),!e.leap){let i=h(r.x+n.vx*.19+e.offset+e.s*h((a-5.7)/8)*3.2,-8,8);e.vx+=(h((i-e.x)*3.75,-8.8,8.8)-e.vx)*c(1,t*7)}e.z-=t*(e.leap?10:8.34),e.x+=t*e.vx,e.phase+=t*14,a>0&&a<15.5&&d(e.x-r.x)<4.4&&(i=!0),!e.done&&d(e.z-r.z)<.82&&d(r.x-e.x)<1.08&&(e.done=!0,r.jump<1.14&&bo(23,`כלב משטרה`))}n.dogs=n.dogs.filter(e=>e.z>r.z-4),r.z>n.nextShot&&!n.shot&&(n.shot={x:8.64*(n.shots++%2?-1:1),z:r.z+16,X:h(r.x+n.vx*.34,-8.2,8.2),Z:r.z+n.speed*1.19,at:J},n.nextShot+=n.shots<4?37:28,q(`ding`,.38,1.64));let a=n.shot;if(a){let e=J-a.at;if(e>.72&&!a.fired&&(a.fired=!0,q(`snap`,.64,1.39)),e>.72&&e<1.33&&!a.done){let t=h((e-.72)/.47);o(r.x-(a.x+(a.X-a.x)*t),r.z-(a.z+(a.Z-a.z)*t))<1.19&&(a.done=!0,r.jump<.89&&bo(16,`כדור גומי`))}e>1.7&&(n.shot=null)}(i||a&&J-a.at<1.19)&&(e(`warning`).hidden=!1,e(`warning`).textContent=i?`כלבים מלפנים · קפצו או התחמקו`:`כדור גומי · צאו מהסימון האדום`)}function So(e,t,n,a){for(let o=0;o<24;o++){let s=o*m/24,c=s+.194;oe(e+i(s)*n,.084,t+r(s)*n,e+i(c)*n,.084,t+r(c)*n,.049,a,4)}}function Co(e){let t=J-e.born,n=gi(t/2.56),a=gi((t-7.04)/2.15),o=e.z+32-18*n+18*a,s=po(o)*.39+e.x*.61+e.side*(4.44+9.8*(1-n)+13*a+i(t*1.48)*1.2),c=7.23+.42*i(t*2.6)+1.23*(1-n)+5*a,l=4.37*gi((t-.52)/1.67),u=gi((t-1.31)/1.58)*(1-gi((t-6.54)/1.99)),d=e.side*-.58;return{x:s,y:c,z:o,a:d,t,length:l,climb:u,X:s-e.side*1.21*r(d),Z:o+e.side*1.21*i(d)}}function wo(t){let n=G,r=Y;if(r.z>n.airAt&&r.z<n.end-54){let e=n.sortie++%2?-1:1;n.air=[{side:e,born:J,n:0}],n.sortie>=3&&n.air.push({side:-e,born:J+1.85,n:0}),n.airAt+=153,q(`swish`,.68,.47)}let i=!1;for(let e of n.air||[]){e.z??(e.z=r.z,e.x=r.x,e.speed=n.speed),e.speed+=(n.speed+(r.z-e.z)*1.72-e.speed)*c(1,t*2.1),e.z+=e.speed*t,e.x+=(r.x-e.x)*c(1,t*1.38);let{y:i,t:a,X:o,Z:l}=Co(e);if(!(a<0||a>9.14)&&a>=3.06+e.n*2.68&&e.n<2){let t=r.z+s(10.6,n.speed*1.38),a=h((r.x-po(r.z))*.57+(n.vx-(po(r.z+1)-po(r.z))*n.speed)*.29,-5.66,5.66);n.drops.push({x:o,y:i-2.46,z:l,X:po(t)+a,Z:t,t:J,side:e.side}),e.thrown=J,e.n++,q(`swish`,.76,.78)}}for(let e of n.drops){let t=J-e.t;t<1.38?i=!0:(e.exploded||(e.exploded=!0,q(`snap`,.86,.62),q(`smoke`,.71,.94)),!e.hit&&t<3.1&&o(e.X-r.x,e.Z-r.z)<4.34&&(e.hit=!0,n.smoked=J,n.smokeSide=e.side,r.jump<1&&o(e.X-r.x,e.Z-r.z)<2.48&&(n.jolt=J,n.slow=J+.33),Cu(`ענן עשן · עקבו אחרי החץ`,1.23)))}n.drops=n.drops.filter(e=>J-e.t<3.18),e(`warning`).hidden=!i,e(`warning`).textContent=`רימון מהמסוק · צאו מהעיגול`}let To=(()=>{let e=v(192,192),t=e.getContext(`2d`);for(let e=0;e<56;e++){let n=2.4*e,a=p(e/56)*52;ue(t,96+a*r(n),96+a*i(n),31+12*i(e*37),[`129,143,167`,`69,78,102`,`193,189,187`][e%3],.43)}return e})(),Eo=e=>{e>1&&!me[e]&&(me[e]=b5(e,e===5?_o:()=>0,e===4?393:672))},es=(e,t,n)=>{for(let r=0;r<t.length;r++)e[r]+=(t[r]-e[r])*n};function ts(e,t){E5().add(e,0,t);let n=i(J*7+t)>0;for(let r of[-1,0,1])n===(r!==0)&&P(e+r*3.3,1.24,t-.08,1.25,`255,150,24`,.75);N(e,t,4.6,2.4,60,30,5),_v(e,t,3.6,.5,-40,0,0)}function ns(){for(let e=-1;e<7;e++)for(let t of[-1,1]){let n=4.5+e*29;if(N(t*9.2,n,8,9,92,56,22),le(t*9.3,6,n,3)&&P(t*9.3,6.2,n,1.7,`255,172,84`,.5),N(t*13.5,n,5,8,e%2?70:26,46,e%2?30:84),!(e<0||e>4))for(let r=0;r<24;r++){let a=t*(10.75+r%3*.78),c=n+(u(r/3)-3.5)*1.75+.3*i(r*7);if(r%2&&S0.name!==`high`||!le(a,1,c,1.6)||o(a-w,c-E)<1.6)continue;let l=(r*7+e*3)%30,d=r%7==0?1:r%5==1?2:[0,4,6,5,4,3][l%6],f=-t*1.54+.3*i(r*3);lt(d,J,r*1.7+e);let p=d===0||d===6?.07*s(0,i(J*5+r)):0;z(`c`+(r*5+e)%8,ht[(r*37+e*19+(t>0?41:0)+97)%97],a,.14+p,c,f,.94+.1*i(r*9)),d===1?m8(B.R[0],B.R[1]-.5,B.R[2],1.8,t*.62+r,`israel`,.98):d===2&&g8(r+e,(B.R[0]+B.L[0])/2,s(B.R[1],B.L[1])-.05,(B.R[2]+B.L[2])/2,f,.08*i(J*2+r)),o(a-w,c-E)<18&&dt(a,c,.6,40)}}for(let e of U)for(let t of[-1,1])for(let n of[-1,1])P(5*t,5.65,e+6.7*n-.36*O,1.5,`255,30,18`,.5),N(5*t,e+6*n,2.6,6,66,9,4);for(let[e,t]of ei)ts(e,t);for(let[e,t]of[[0,0],[77,1]])N(0,e,6,6,t?130:14,t?16:52,t?30:190),(t?!En:!er)&&gt(t?1.07:-1.07,.2,e,3.3,t?.04:a,t);for(let e of vn)rs(e);se()}function rs(e){if(!le(e.x,1,e.z)||o(e.x-w,e.z-E)<1.17)return;let{x:t,z:n,dir:s}=e,c=e.stun>J;if(ct(),c?(L.lean=.75,L.drop=.1,L.lR[0]=L.lL[0]=-.35,L.lR[1]=L.lL[1]=.6,L.aR[0]=L.aL[0]=-.35,L.aR[3]=L.aL[3]=-.5,L.hp=.3+.06*i(J*7)):(R(e.ph*1.05,1,1),o(t-Y.x,n-Y.z)<2.6&&e!==er&&(L.aR[0]=-1.35,L.aR[3]=-.4),e===er&&(L.aR[0]=-.9,L.aR[1]=.2,L.aR[3]=-1.4)),z(`runner`,c?E4:T4,t,0,n,s,1.02),dt(t,n,.72,60),e===er&&m8(B.R[0],B.R[1]-.6,B.R[2],2.1,s+a,`blue`,1.1,1.3),!c&&o(w-t,E-n)<17){let e=L.lean,o=.27,c=.155,l=r(s),u=i(s),d=o*i(e),f=1-L.drop+o*r(e);i7(!1,t+(d-c*r(e))*u,f+c*i(e),n+(d-c*r(e))*l,s,-e),i7(!0,t+(d+c*r(e))*u,f-c*i(e),n+(d+c*r(e))*l,s+a,e)}let[l,u,d]=ce(t,2.26,n);d>1&&d<10&&Sl.push([l,u,c?`תויג`:e===er?`הדגל שלנו`:`יריב`,d,`#ff8291`])}function is(e){let t=no,n=e===t.a,o=n?1:-1,c=h(1-(J-e.hurt)*4.7),l=io(e),u=e.x,f=J-e.at,p=e.type,m=W[p],g=gi(f/m.hit)*(1-gi((f-m.hit)/(m.duration-m.hit))),_=+(e.guard>J),v=[1,4,5,7].includes(p),y=v?g:0,b=v?0:g,x=i(a*h(f/m.hit)),S=i(J*5.5+e.id),C=h(d(e.v)*.4)*i(e.step),w=h(l*1.4),T=n?L.aL:L.aR,E=n?L.aR:L.aL,D=n?L.lL:L.lR,O=n?L.lR:L.lL;if(ct(),L.drop=.065+.012*S+.04*_+.13*x*(p===3)+.07*y*(p===4),L.lean=.17+.15*_+.02*S,L.hp=.06,es(T,[-.95,.1,-.3,-1.95],1),es(E,[-.72+.04*S,.12,-.35,-2.12],1),_&&(es(T,[-1.3,.02,-.5,-2.2],.9),es(E,[-1.25,.02,-.5,-2.25],.9)),D[0]=-.45-C*.4,D[1]=.5,O[0]=.3+C*.4,O[1]=.5,D[2]=O[2]=.1,w&&(D[0]-=.65*w,D[1]+=+w,O[0]-=.35*w,O[1]+=1.05*w,L.foot=1-.6*w),b){let e=p===0||p===6;es(e?T:E,[0,0,[-1.5,.5,.2,-1.1],[-2.15,0,0,-.95],0,0,0][p]||[p===6?-1.3:-1.6,.02,0,-.04],b),L.twist=o*(e?-.42:.62)*b,L.lean+=(p===3?-.05:.2)*b,p===3&&(L.drop-=.05*b)}else!v&&f<m.duration&&(L.twist=-o*.12*x);if(v&&f<m.duration){let e={1:-1.55,4:-.78,5:-1.45,7:-2.2}[p];D[0]+=(e-D[0])*s(y,.55*x),D[1]=.5*(1-y)+.04+1.25*x*(1-y*.9),D[2]=.1,O[0]+=(.12-O[0])*y,p!==5&&(O[1]*=1-.6*y),L.lean-={1:.42,4:.16,5:.35,7:.78}[p]*y,L.hipY=-o*.35*y,L.foot=1-.7*y,E[0]+=.5*y,T[3]+=.6*y}L.lean-=.5*c,L.hp-=.45*c,L.twist+=o*.3*c;let k=o*(a*.5+.36);if(t.mode===`result`||t.mode===`finish`||t.mode===`slam`){if(t.mode===`slam`){let e=h((J-t.until+1.36)/.81),s=gi(e);if(n)L.lean=.7*i(e*a),L.twist=-.7*i(e*a),es(T,[-1.9-.9*e,.1,0,-.4],i(e*a)),es(E,[-1.9-.9*e,.1,0,-.4],i(e*a)),e>=1&&lt(6,J,0);else{let n=s*a*1.5,c=t.a.x+o*-.95*r(e*a),d=1+1.1*i(e*a)-.78*e;L.tilt=n,u=c-o*.95*i(n),l=d-.95*r(n),k=o*a/2,L.lean=.2,D[0]=O[0]=-.4}}else if(e.hp)t.mode===`result`&&lt(6,J,e.id);else{let e=t.mode===`result`?gi((J-t.until+1.73)*2):0;t.mode===`finish`?(L.lean=.35+.12*i(J*4),L.hp=.4,L.roll=.09*i(J*3),es(T,[-.15,.15,0,-.2],1),es(E,[-.1,.15,0,-.2],1),L.drop=.16,D[1]=O[1]=.8):(L.tilt=-1.48*e,l+=.13*e,u-=o*.1*e,es(T,[-.3,1.1,0,-.3],e),es(E,[-.3,1.1,0,-.3],e),D[0]=-.3,O[0]=-.1,L.lean*=1-e)}}let A=!e.hp||c>.12||t.mode===`slam`&&!n?`hurt`:t.mode===`result`?`win`:f<m.duration?`yell`:``;z(s4(st[e.id],A),ut[st[e.id]],u,l,0,k,e.id>5?1.05:1.03,0,c*.1,1,.12,.06);let ee=T5()[+!n];for(let e of[B.R,B.L])ee.add(e[0],e[1],e[2],k,1.06);dt(u,0,.85,78),N(u,-.1,2.2,1.8,34,34,38)}function as(){let e=no,t=e.b.x-e.a.x,n=c(1,y/b/1.37),o=J-e.flash,l=h(1-o/.29),f=l**2*(e.strong?.063:.021),m=e.mode===`slam`,g=s(io(e.a),io(e.b));w=(e.a.x+e.b.x)*.5+f*i(131*o),T=1.25+.22*g+f*r(86*o),E=-s(3.2+.49*g,(t+2.3)*x/y,y/b<.9?0:2.5/n)+.15*l,m&&(w=e.a.x,E-=.7,T=1.47),D=0,k=y/b<.9?-.13:-.054,O=1,A=p(1-k*k),pe();for(let e=0;e<4;e++)for(let t=-9;t<=9;t++){let n=(t+9)*4+e,r=t*.86+e%2*.4+.12*i(n*5),o=4.85+e*1.25,c=-.85+e*.45;if(!le(r,c+1,o,1.4))continue;let d=[0,4,6,4,0,3,6][n*3%7];e===2&&n%5==0&&(d=2),lt(d,J*(1+.25*l),n*1.3),z(`c`+n*5%8,ht[n*13%97],r,c+(d===0||d===6?(.08+.14*l)*s(0,i(J*5+n)):0),o,a+.25*i(n),.96,1),d===2&&g8(u(n/5),(B.R[0]+B.L[0])/2,s(B.R[1],B.L[1])-.05,(B.R[2]+B.L[2])/2,a,.06*i(J*2+n));let f=s(0,i(7*J+5*n))**60;f>.03&&n%3==0&&P(r,c+1.6,o-.25,.75,`226,242,255`,f*.8)}for(let e of[-1,1])N(e*3,.4,4.5,3.4,e>0?74:14,24,e>0?16:92),N(e*5,7,8,4,e>0?70:14,24,e>0?16:84),P(e*4.95,1.86,2.7,.9,e>0?`255,70,40`:`50,120,255`,.6);N(0,-.2,5,3,44,42,42),N(0,6.5,10,4,30,29,38);for(let e=0;e<12;e++)P(-8.2+e*1.49,5.92,3.4,1.15,e%2?`80,150,255`:`255,214,160`,.55+.25*i(J*3+e));for(let e=0;e<26;e++){let t=(J*.04+e*.37)%1;oy(1,-6+12*(e*.618%1)+i(J*.2+e),.3+t*3,1.5+e%5*.8,1.5,.7,.75,.95,.035*i(t*a),e,e)}if(is(e.a),is(e.b),l>0){let t=e.block,n=e.fxX,a=e.fxY;P(n,a,-.42,e.strong?1.15:.75,t?`71,189,255`:`255,170,70`,l*.8),N(n,0,2.6,2,t?10:60*l,34*l,t?70*l:10);for(let c=0;c<34;c++){let u=c*2.4,f=(1.1+1.9*d(i(c*91)))*(e.strong?1.35:1),p=e=>[n+r(u)*f*e,a+i(u)*f*e-3*e*e,-.4+.3*i(c*7)*e];cy(...p(o),...p(s(0,o-.05)),.011,t?1:6,t?3.4:2.6,t?7:.6,l)}if(e.strong)for(let e=0;e<10;e++){let t=e*.63,s=.25+o*4;oy(1,n+s*r(t)*.6,a+s*i(t)*.6,-.3,.22+o,.9,.85,.8,.16*l,e,e)}}if(e.mode===`slam`){let t=J-e.until+1.36-.81;if(t>0&&t<.6)for(let n=0;n<20;n++){let a=n*.314,o=.4+t*3;oy(1,e.a.x-.95+o*r(a),.12,o*i(a),.25+t*.8,.7,.72,.8,.3*(1-t/.6),n,n)}}se(),he();let _=e.mode===`ready`?e.round===3?`סיבוב מכריע`:`ROUND 0`+e.round:e.mode===`finish`?`FINISH  ·  R  /  הפלה`:e.mode===`result`?e.win?`ניצחון בסיבוב`:`הפסד בסיבוב`:m?`‎K.O.‎`:``;_?ld(S,b*.38,_,`#ffcf2a`,c(1.6,y/340)):o<.61&&ld(S,b*.29,e.caption+(e.combo>1&&e.sign===1?`  ×`+e.combo:``),e.block?`#74edff`:e.sign===1?`#ffd264`:`#ff8465`,1.06),sd()}function os(e,t,n,a,o,s){let c=r(a),l=i(a);if(N(e+7*l,n+7*c,4.5,6,84,78,66),o===0){e8(4).add(e,t,n,a,1,-.1*(t>.2));for(let r of[-1,1])P(e+r*.66*c-2.16*l,t+.72,n-2.16*c-r*.66*l,G.boost>J?1.5:1,`255,34,18`,.6),P(e+r*.64*c+2.2*l,t+.66,n+2.2*c-r*.64*l,1.2,`255,236,205`,.3);_v(e,n,1.5,2.5,-80,0,0)}else{let u=h(-G.vx*.035,-.35,.35);if(t5[o===1?`bike`:`scooter`]().add(e,t,n,a,1.06,0,s?u:0),_v(e,n,.6,1.1,-60,0,0),P(e+.5*l,t+1.02,n+.5*c,.9,`255,240,214`,.4),P(e-.5*l,t+(o===1?.87:.32),n-.5*c,.8,`255,32,21`,.7),s){ct();let s=J*11;if(o===1){L.lean=.62,L.hp=-.35;for(let[e,t]of[[L.lR,1],[L.lL,-1]])e[0]=-.95+.36*i(s)*t,e[1]=1.15-.42*r(s)*t,e[2]=.04;L.aR[0]=L.aL[0]=-1.42,L.aR[3]=L.aL[3]=-.32,L.aR[1]=L.aL[1]=.12,L.roll=u,z(s4(st[Y.id],St()),ut[st[Y.id]],e-.2*l,t+.09,n-.2*c,a,1.02,0)}else L.lean=.1+.05*i(J*5),L.drop=.05,L.lR[0]=.16,L.lL[0]=-.2,L.lR[1]=L.lL[1]=.2,L.aR[0]=L.aL[0]=-.95,L.aR[3]=L.aL[3]=-.5,L.roll=u,z(s4(st[Y.id],St()),ut[st[Y.id]],e-.06*l,t+.23,n-.06*c,a,1.02,0)}}if(s&&G.boost>J)for(let r=0;r<26;r++){let i=(r*.618+J*3)%1,a=r%2?-1:1;cy(e+a*(1+i)*c-(2+i*5)*l,t+.3+i,n-(2+i*5)*c-a*(1+i)*l,e+a*(1+i)*c-(3.2+i*5)*l,t+.3+i,n-(3.2+i*5)*c-a*(1+i)*l,.02,1.2,2.2,4,.7*(1-i)),P(e-2.3*l,t+.4,n-2.3*c,2.2,`70,150,255`,.5)}if(s&&t<.15){let t=G.dirt;for(let r=0;r<(t?30:14);r++){let a=(r*.618+J*1.6)%1,o=r%2?-.7:.7;oy(t?1:4,e+o*c-(1.8+a*4.5)*l+.4*i(r*9),.15+a*(t?1.5:.5),n-(1.8+a*4.5)*c-o*l,.25+a*(t?1.3:.4),t?.72:.7,t?.5:.8,t?.34:.95,(t?.32:.12)*(1-a),r,r)}}}function ss(e){let{x:t,z:n,yaw:a,lift:o,s}=e,c=i(a),l=r(a),u=i(J*19)*s>0,d=w5();o||=0,C5().add(t,o,n,a),_v(t,n,1.5,2.5,-80,0,0),N(t+6*c,n+6*l,4,5,84,90,104);for(let e of[-1,1]){let r=t+.36*e*l-.35*c,i=n-.36*e*c-.35*l;u===e>0&&(d[e>0?0:1].add(r,o+1.53,i,a),P(r,o+1.6,i,3.4,e>0?`45,116,255`:`255,47,38`,.95),N(t+e*2,n,6,6,e>0?8:150,18,e>0?180:8)),P(t+e*.64*l+2.2*c,o+.66,n+2.2*l-e*.64*c,1.5,`225,238,255`,.5)}}let cs=[0,1].map(e=>{let t=[...ht[e*5+2]];for(let n=4;n<12;n++)t[n]=n%4==3?1:.015+.01*e;return t});function ls(){ct(),L.drop=.06,L.lR[0]=.28,L.lL[0]=-.35,L.lL[1]=.35,L.aR[0]=-1.25,L.aR[3]=-.85,L.aR[2]=-.35,L.aL[0]=-1.45,L.aL[3]=-.35,L.aL[2]=-.45,L.twist=.25,L.hp=.1}function us(){for(let e=0;e<32;e++){let t=e%11-5+.2*i(e*5),n=8.6+u(e/11)*1.05+.12*i(e+J*2),r=e%5==0?1:e%4==1?2:[0,4,6][e%3];lt(r,J,e),z(`c`+e*5%8,ht[e*13%97],t,r===0||r===6?.06*s(0,i(J*5+e)):0,n,.25*i(e*3),1),dt(t,n,.6,44),r===1?m8(B.R[0],B.R[1]-.5,B.R[2],1.8,e,`israel`,1):r===2&&g8(e,(B.R[0]+B.L[0])/2,s(B.R[1],B.L[1])-.05,(B.R[2]+B.L[2])/2,0,.07*i(J*2+e))}for(let e of[-1,1]){e8(5).add(e*2.4,0,15.5,a);for(let t of[-1,1])P(e*2.4+t*.64,.66,13.3,1.5,`225,238,255`,.5);_v(e*2.4,15.5,1.5,2.5,-80,0,0),ct(),L.aR[0]=L.aL[0]=-.4,L.aR[3]=L.aL[3]=-1.5,z(e>0?`c2`:`c7`,cs[e>0?0:1],e*.8,0,12.9,a,1.02)}if(N(0,13,8,5,110,110,124),J>=2.4)for(let e=0;e<14;e++){let t=(e%2?1:-1)*(7.8-c(4,s(0,J-2)*1.35)),n=17-e*1.03-s(0,J-2)*2.6;if(!(n<-4)&&(ct(),R(J*9+e,1,.8),z(`cop`,w4,t,0,n,a,1.04),dt(t,n,.7,56),e%4==0)){let r=i(J*15+e)>0;P(t,2,n,2.2,r?`36,129,255`:`255,50,36`,.7),N(t,n,5,5,r?8:110,20,r?150:8)}}Ct(Y,!0),os(1.7,0,3,0,ma,!1)}function ds(e){let t=t7(),n=1.27,o=.05*d(i(e.phase))+(e.leap?.375*i(a*h((J-e.leap)/.53)):0),c=f(e.vx,-8.8),l=r(c),u=i(c),p=(t,r,i)=>[e.x+(t*l+i*u)*n,o+r*n,e.z+(i*l-t*u)*n],m=e.leap?.22*r(a*h((J-e.leap)/.53)):.07*i(e.phase);t.body.add(e.x,o,e.z,c,n,m);for(let o of[-1,1])for(let l of[-1,1]){let u=e.phase+o*.45+(l<0?a:0),d=e.leap?l>0?-.9:.95:.75*i(u),f=e.leap?.3*-l:l>0?.15+.9*s(0,r(u)):-.35-.6*s(0,r(u)),m=[o*.085,.55,l>0?.27:-.33];t.up.add(...p(...m),c,n,d),t.low.add(...p(m[0],m[1]-.27*r(d),m[2]+.27*i(d)*-1*-1),c,n,d-f)}dt(e.x,e.z,.75,70),e.z>Y.z&&P(e.x,o+1.1,e.z-.4,.4,`60,140,255`,.35)}function fs(){for(let e=u(Y.z/10)-1;e<Y.z/10+6;e++)for(let t of[-1,1])for(let n=0;n<3;n++){let r=t*(10.6+n%2*.8),i=e*10+n*2.6+.5,a=d(e*7+n*3+(t>0?11:0));if(i>385||!le(r,1,i,1.6)||o(r-w,i-E)<2)continue;let c=a%4==0?1:a%5==1?2:[0,4,6,3][a%4];lt(c,J,a),z(`c`+a*5%8,ht[a*13%97],r,.14,i,-t*1.5,1),c===1?m8(B.R[0],B.R[1]-.5,B.R[2],1.8,a,`israel`,1):c===2&&g8(u(a/5),(B.R[0]+B.L[0])/2,s(B.R[1],B.L[1])-.05,(B.R[2]+B.L[2])/2,-t*1.5,0)}for(let e of G.dogs)ds(e);let e=G.shot;if(!e)return;let t=J-e.at,n=f(e.X-e.x,e.Z-e.z);ls(),t>.72&&t<.9&&(L.lean-=.12),z(`cop`,w4,e.x,0,e.z,n,1.05),dt(e.x,e.z,.75,60);let[a,c,l]=B.L;oe(a-.55*i(n),c-.02,l-.55*r(n),a+.35*i(n),c+.03,l+.35*r(n),.035,ye);let p=t=>[e.x+(e.X-e.x)*t,1.35-.75*t,e.z+(e.Z-e.z)*t];if(t<1.24){if(t>.7&&t<.82&&P(a+.4*i(n),c+.05,l+.4*r(n),1.8,`255,190,90`,1),So(e.X,e.Z,1.26,-0xff3434),N(e.X,e.Z,2.4,2.4,130,4,4),t<.72)for(let e=0;e<16;e++)cy(...p(e/16),...p((e+.5)/16),.014,5,.4,.3,.8);else{let e=h((t-.72)/.47);cy(...p(s(0,e-.16)),...p(e),.03,6,2,.4,.9),ae(...p(e),.09,.09,.09,ye),P(...p(e),.7,`255,73,19`,.9)}}}function ps(){let e=G,t=n7();for(let n of e.air||[]){let{x:e,y:o,z:s,a:c,t:l,length:u,climb:d,X:f,Z:p}=Co(n);if(l<0||l>9.14)continue;let m=r(c),g=i(c),_=.1*i(l*1.5);t.body.add(e,o,s,c+a,1,-_),t.blades.add(e,o+1.45,s,J*31),t.disc.add(e,o+1.46,s),t.tail.add(e+5.25*g,o+.72,s+5.25*m,c+a,1,J*47);let v=i(J*15)>.1;P(e+1.08*m,o-.1,s-1.08*g,1.9,v?`31,106,255`:`255,49,33`,.95),P(e-1.08*m,o-.1,s+1.08*g,1.9,v?`255,49,33`:`31,106,255`,.95);let y=Y.x,b=Y.z+4;N(y,b,4.5,4.5,120,130,150),P(e,o-.95,s-1.2,2.4,`226,240,255`,.8);for(let t=0;t<5;t++){let n=t/5,r=(t+1)/5;cy(e+(y-e)*n,(o-1)*(1-n),s-1.2+(b-s+1.2)*n,e+(y-e)*r,(o-1)*(1-r),s-1.2+(b-s+1.2)*r,.25+1.5*n,.05,.06,.08,.8)}let x=(e,t)=>[f+.13*i(3.4*l)*e+t*.2,o-.6-e,p-.25*e];for(let e of[-1,1])oe(...x(0,e),...x(u,e),.022,ve,5);for(let e=.29;e<u;e+=.352)oe(...x(e,-1),...x(e,1),.02,0xe3e8ff,5);if(d>0){let[e,t,r]=x(d*3.57,0),o=i(a*h((J-(n.thrown??-2)+.21)/.49));ct(),L.aL[0]=-2.5,L.aL[3]=-.5,L.aR[0]=-1.1-1.4*o,L.aR[3]=-.5-.7*o,L.lean=.12;for(let[e,t]of[[L.lR,1],[L.lL,-1]])e[0]=-.55+.25*t*i(d*21),e[1]=.95-.25*t*i(d*21);z(`cop`,w4,e,t+.35,r-.22,a*0,1.05)}}for(let t of e.drops){let e=J-t.t,n=h(e/1.38);if(n<1){let e=e=>[t.x+(t.X-t.x)*e,t.y*(1-e)+10.72*e*(1-e)+.14,t.z+(t.Z-t.z)*e],r=e(n);ae(...r,.12,.17,.12,ye);for(let t=0;t<6;t++)cy(...e(s(0,n-.02*t)),...e(s(0,n-.02*(t+1))),.05*(1-t/7),5,1.8,.4,.8-.12*t);P(...r,1.2,`255,119,17`,.9),So(t.X,t.Z,4.34,-0xff5a22),N(t.X,t.Z,4.4,4.4,80,18,4)}else{let n=e-1.38;if(n<.5){P(t.X,.5,t.Z,3.6,`255,160,60`,.8-n*1.6),N(t.X,t.Z,7,7,s(0,70*(1-n*2)),s(0,34*(1-n*2)),8);for(let e=0;e<40;e++){let a=e*2.4,o=4+7*d(i(e*47)),c=n=>[t.X+i(a)*o*n,s(.05,.2+5*d(i(e*61))*n-7*n*n),t.Z+r(a)*o*n];cy(...c(n),...c(s(0,n-.05)),.02,7,2.6,.6,1-n*2)}}rn(t.X,t.Z,n+.25,h(1.35-n*.72),[.46,.49,.56],1.5)}}}function ms(){let e=J-G.smoked;if(e>=2.87)return;n.save();let t=.38*gi(e/.24)*(1-gi((e-.62)/2.25));for(let a=0;a<10;a++){let o=y*(.5+.49*i(a*5.45+e*.48)*G.smokeSide),c=b*(.72+.32*r(a*2.64)-e*.19),l=s(y,b)*(.48+.14*i(a*35));n.globalAlpha=t,n.drawImage(To,o-l,c-l,l*2,l*2)}n.restore()}function hs(){let e=c(y*.32,b*.59,384*y/innerWidth),t=y/b<.9;t&&(e=y*.56);let n=e*92/360,r=t?b*.23:b-n-b*.044;return[(t||y/b<1.47||innerWidth<970||matchMedia(`(pointer:coarse)`).matches?S:e*.5+y*.036)-e/2,r,e,n]}function gs(){let[e,t,a,o]=hs(),c=Y,l=f(c.x-po(c.z-14),14);h2(e/y,t/b,a/y,o/b,c.x,2.3+(c.jump||0),c.z-2.6,-i(l),-r(l),-.1),n.save(),n.strokeStyle=`#0c1220`,n.lineWidth=o*.09,n.beginPath(),n.roundRect(e,t,a,o,o*.12),n.stroke(),n.strokeStyle=`#adbfce`,n.lineWidth=s(1.5,o*.025),n.beginPath(),n.roundRect(e-o*.045,t-o*.045,a+o*.09,o*1.09,o*.15),n.stroke(),n.restore()}function _s(){let e=G,t=Y,a=F===5,s=po(t.z),l=a?e.cam:0,m=h(1-(J-e.jolt)*3);w=t.x*.86+s*.14-6.1*i(l)+(a?0:c(1.54,y/b*.91))+.126*m*i(72*J),T=(a?4:3.2)+.11*m*r(J*51),E=t.z-(a?8.42:5.38),D=i(l),O=r(l),k=a?-.165:-.185,A=p(1-k*k);let g=x;a&&(x*=e.boost>J?.8:.874),pe(),Sl=[];for(let e=u((t.z-30)/10);e<t.z/10+11;e++){let t=e*10,n=po(t),r=a&&t>=280;for(let i of[-1,1])r?(t-290)%30==0&&(N(n+i*8.5,t,10,11,104,62,24),P(n+i*10.1,5.36,t-.2,2.2,`255,190,110`,.7)):((t+40)%20==0&&(N(n+i*8.6,t,8.5,9,92,56,22),P(n+i*8.55,6.25,t,1.7,`255,172,84`,.5)),e%2&&N(n+i*13,t,5,5,i<0?28:88,i<0?58:50,i<0?100:26))}for(let n of e.barriers)!n.done&&d(n.z-t.z)<78&&ts(n.x,n.z);for(let n of e.ramps)d(n.z-t.z)<90&&(e7().add(n.x,0,n.z),N(n.x,n.z-2,3.4,3.4,70,46,8),P(n.x,1.3,n.z,2.6,`255,190,40`,.35));if(d(e.end-t.z)<120){let t=po(e.end);N(t,e.end,11,7,96,80,40)}if(!a)H(),fs(),Ct(t,!0);else if(!e.started)us();else{os(t.x,t.jump,t.z,t.dir,ma,!0);for(let t of e.units)ss(t);ps()}if(se(),he(),a&&e.started&&gs(),oi(),a&&e.started&&ms(),m>0){n.save();let e=n.createRadialGradient(S,C,b*.24,S,C,o(S,C));e.addColorStop(0,`#ff2e1600`),e.addColorStop(1,`#ff2e1699`),n.globalAlpha=m,n.fillStyle=e,n.fillRect(0,0,y,b),n.restore()}if(!e.started)ld(S,b*.36,J<2.55?`מפגיני ימין חסמו את שיירת הבכירים`:`המשטרה בדרך! עלו על כלי הרכב`,`#ffdb32`,c(1,y/366));else if(a){let r=po(t.z+14),i=e.ramps.find(e=>!e.done&&e.z>t.z&&e.z<t.z+24);i&&(r=i.x);let a=f(r-t.x,8)-l*.56,o=c(y,b)/530;n.save(),n.translate(S,b*(y/b<.9?.405:.36)),n.rotate(a),n.scale(o,o),n.fillStyle=`#ffdd39`,n.strokeStyle=`#211831`,n.lineWidth=3,n.beginPath(),n.moveTo(0,-21),n.lineTo(20,9),n.lineTo(0,2),n.lineTo(-20,9),n.closePath(),n.stroke(),n.fill(),n.restore()}x=g,sd()}let vs=[[`kaplan`,`Kaplan Nights`,`Funk`,106,`1:23`],[`interchange`,`Interchange`,`House`,122,`1:20`],[`afterhours`,`After Hours`,`Hip Hop`,96,`1:22`],[`escape`,`Last Exit`,`Drum & Bass`,166,`1:22`]],K={index:0,active:null,waiting:null,cache:null,serial:0,offset:0,mode:`off`,bus:null,showUntil:0},ys=[0,0,1,2,1,3];function bs(){let t=vs[K.index][1],n=K.mode!==`off`&&!dc;if(e(`nextSong`).hidden=_l!==`game`||!!dc,e(`nextSong`).title=t+`  ·  השיר הבא (M)`,e(`tune`).hidden=!n||lu||_l!==`game`||!K.active||X.currentTime>K.showUntil,e(`tuneName`).textContent=t,e(`songList`))for(let t=0;t<vs.length;t++){let r=e(`song`+t);if(!r)continue;let i=n&&K.index===t;r.setAttribute(`aria-pressed`,i),r.querySelector(`em`).textContent=i?K.waiting?`…`:`Ⅱ`:`▶`}}function xs(e){if(K.cache?.i===e)return K.cache.promise;let t=fetch(`music/`+vs[e][0]+`.mp3`).then(e=>{if(!e.ok)throw Error(`track`);return e.arrayBuffer()}).then(e=>X.decodeAudioData(e)).catch(()=>(K.cache?.i===e&&(K.cache=null),null));return K.cache={i:e,promise:t},t}function Ss(e,t){if(!e)return;let n=X.currentTime;e.s.onended=null,e.g.gain.cancelScheduledValues(n),e.g.gain.setValueAtTime(e.g.gain.value,n),e.g.gain.linearRampToValueAtTime(0,n+t),e.s.stop(n+t+.01)}function Cs(){K.serial++,Ss(K.active,.19),K.mode=`off`,K.active=null,K.waiting=null,K.offset=0,K.cache=null,K.paused=!1,bs()}function ws(){let e=K.active,t=!!K.waiting;K.serial++,K.waiting=null,K.paused=!0,t?(K.offset=0,Ss(e,.075),K.active=null):e&&(K.offset=s(0,X.currentTime-e.began),K.index=e.i,K.cache={i:e.i,promise:Promise.resolve(e.s.buffer)},Ss(e,.075),K.active=null),bs()}async function Ts(t,n=`game`,r=0,i=.75,a=0){if(dc||!X)return;let o=++K.serial;K.index=t,K.mode=n,K.offset=r,K.waiting=o,K.paused=!1,K.bus||(K.bus=X.createGain(),K.bus.gain.value=0,K.bus.connect(mc)),bs(),dl();let s=await xs(t);if(o!==K.serial)return;if(K.waiting=null,!s){if(a+1<vs.length)return Ts((t+1)%vs.length,n,0,i,a+1);Cs(),dl(),_l===`game`?Cu(`הפסקול לא נטען. לחצו על התו לניסיון חוזר`):e(`trackname`)&&(e(`trackname`).textContent=`לא ניתן לטעון את הקטע`);return}let c=X.currentTime,l=X.createBufferSource(),u=X.createGain();l.buffer=s,l.connect(u).connect(K.bus),K.active?Ss(K.active,i):i=.12,u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(1,c+i),r=h(r,0,s.duration-.1),l.start(c,r),K.active={s:l,g:u,i:t,began:c-r},K.showUntil=c+3.8,l.onended=()=>{K.active?.s===l&&!K.waiting&&Ts((t+1)%vs.length,n)},bs(),dl()}function Es(){dc||(lu&&nl(),Ts((K.index+1)%vs.length))}function ec(t){let n=K.mode!==`off`&&!dc;if(K.bus&&K.bus.gain.setTargetAtTime(!n||_l===`pause`||_l===`done`?0:(cc?.26:1)*(t?.87:1),X.currentTime,.13),e(`nextSong`).hidden=!t||!!dc,!n)return;if(_l===`pause`||lu){K.paused||ws();return}if(K.paused){K.paused=!1,Ts(K.index,K.mode,K.offset);return}let r=K.active;if(r&&t&&(K.shown||(K.shown=!0,K.showUntil=X.currentTime+3.8),e(`tune`).hidden=X.currentTime>K.showUntil),r&&!K.waiting){let e=r.began+r.s.buffer.duration-X.currentTime,t=(r.i+1)%vs.length;e<1.94?Ts(t,K.mode,0,1.64):e<12&&K.cache?.i!==t&&xs(t)}}function tc(){X&&!dc&&(K.shown=!1,lu?(K.index=ys[F],K.offset=0,K.mode=`game`,K.paused=!0):Ts(ys[F],`game`))}function nc(){return`<div id="album"><div class="albumHeader"><b>AYALON FM</b><span>04 TRACKS  •  05:27</span></div><div id="songList">`+vs.map(([e,t,n,r,i],a)=>`<button id="song`+a+`" aria-label="`+t+`"><em>▶</em><strong>`+t+`</strong><small>`+n+` · `+r+`</small><span>`+i+`</span></button>`).join(``)+`</div></div>`}function rc(){for(let t=0;t<vs.length;t++)e(`song`+t).onclick=()=>{lu&&nl(),dc&&e(`orig`).onclick(),ll(),ol(),K.mode===`listen`&&K.index===t?(Cs(),dl()):Ts(t,`listen`)};bs()}e(`nextSong`).onclick=Es;let ic=!1,ac=0,oc=!0,sc=!1,cc=null,lc=0,uc={},dc=null,fc,pc,mc,hc=[1,.68,.44],gc={},_c={},vc={},yc=new Set,bc=`loading.speech.traffic.pony.ctf.grab.rally.p1.p2.p3.p4.p5.arena.two.three.win.loss.fight.finish.wet.chase.ending.wetline.hornline.camp.last.capture.ramp`.split(`.`);try{oc=localStorage.getItem(`talk`)!==`off`,hc.forEach((e,t)=>hc[t]=h(Number(localStorage.getItem(`vol`+t)??e)))}catch{}let xc=0,Sc=!1;function Cc(e){try{let t=window.navigator?.audioSession;t&&t.type!==e&&(t.type=e)}catch{}}function wc(){let t=X?.state===`running`;(t||lu)&&(Sc=!1);let n=!sc&&!lu,r=!lu&&(n||t),i=e(`audio`);i.innerHTML=`<svg><use href="#`+(r?`sound`:`mute`)+`"/></svg>`,i.setAttribute(`aria-label`,n?`שמע בנגיעה הראשונה · לחצו להשתקה`:r?`השתקה`:Sc?`חידוש שמע`:`הפעלת צליל`),e(`resumeAudio`).hidden=lu||!Sc||document.hidden,e(`studioStatus`)&&(e(`studioStatus`).textContent=Sc?`השמע נעצר. לחצו שוב על בדיקת מיקס`:r&&hc.every(e=>e===0)?`כל ערוצי השמע בעוצמה אפס`:``)}function Tc(e=!1){if(!sc||!X||lu||document.hidden)return;let t=X,n=++xc;Cc(`playback`);let r=()=>{t!==X||n!==xc||lu||document.hidden||(Sc=t.state!==`running`,wc())};if(t.state===`running`&&!e)wc();else{try{let n=t.resume();if(e){let e=t.createBufferSource();e.buffer=t.createBuffer(1,1,t.sampleRate),e.connect(uu),e.start(0),e.onended=()=>e.disconnect()}Promise.resolve(n).then(r,r)}catch{r()}setTimeout(r,650)}}function Ec(e=!1){let t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;e||Cc(`playback`);try{X=new t,uu=X.createGain();let e=X.createDynamicsCompressor();e.threshold.value=-12,e.ratio.value=5,e.knee.value=9,e.attack.value=.004,e.release.value=.19,uu.connect(e).connect(X.destination),uu.gain.value=0,[fc,pc,mc]=hc.map(e=>{let t=X.createGain();return t.gain.value=e,t.connect(uu),t})}catch{return X=null,Cc(`auto`),!1}return X.onstatechange=()=>{!sc&&!lu&&X.state===`running`&&!document.hidden?tl(!1):(Sc=sc&&!lu&&X.state!==`running`&&!document.hidden,wc())},!0}function el(){document.hidden||lu||sc||(X||Ec(!0))&&(X.state===`running`?tl(!1):wc())}function tl(t=!0){let n=!sc;return!X&&!Ec()?(lu=!0,wc(),e(`resumeAudio`).hidden=!1,e(`resumeAudio`).textContent=`השמע לא זמין · נסו שוב`,!1):(sc=!0,lu=!1,Tc(t),uu.gain.setTargetAtTime(.88,X.currentTime,.024),n&&fl(),dl(),wc(),!0)}function nl(){lu||Sc||sc&&X?.state!==`running`?tl()&&_l===`game`&&K.mode===`off`&&!dc&&tc():sc?(lu=!0,xc++,uu.gain.setTargetAtTime(0,X.currentTime,.016),ll(),ol(),dl(),wc(),Cc(`auto`)):(lu=!0,wc())}function rl(e){lu||e.target?.closest?.(`#audio,#resumeAudio`)||(sc?X?.state!==`running`&&Tc(!0):tl())}e(`resumeAudio`).onclick=()=>tl(),document.addEventListener?.(`click`,rl,!0),document.addEventListener?.(`keydown`,rl,!0),document.addEventListener?.(`touchend`,rl,{capture:!0,passive:!0}),window.addEventListener?.(`pageshow`,()=>Tc()),window.addEventListener?.(`focus`,()=>Tc());function il(e){return gc[e]??=fetch(`audio/`+e+`.mp3`).then(t=>{if(!t.ok)throw Error(e);return t.arrayBuffer()}).then(e=>X.decodeAudioData(e)).catch(()=>(delete gc[e],null))}function al(e,t,n,r=!1){let i=X.createBufferSource(),a=X.createGain();return i.buffer=e,i.loop=r,a.gain.value=n,i.connect(a).connect(t),i.start(),{s:i,g:a}}async function q(e,t=1,n=1){if(!X||lu||X.currentTime-(vc[e]??-100)<(e===`horn`?1.8:.07))return;vc[e]=X.currentTime;let r=bn,i=await il(e);if(r!==bn||!i||lu||_l===`pause`)return;let{s:a}=al(i,pc,t);a.playbackRate.value=n,yc.add(a),a.onended=()=>yc.delete(a)}function ol(){ac++,ic&&(ic=!1,dl());for(let e of yc)e.stop();yc.clear()}let sl=[],cl=!1;function ll(){sl=[],cl=!1,lc++,cc&&=(cc.stop(),null),dl()}async function ul(e,t=!1){if(!X||lu||!oc||!bc.includes(e))return;if(t&&(cc||cl)){sl.length<6&&sl.push(e);return}t||ll(),cl=!0;let n=lc,r=await il(e);n===lc&&(cl=!1,r&&!lu&&(cc=al(r,fc,1.14).s,dl(),cc.onended=()=>{n===lc&&(cc=null,dl(),sl.length&&ul(sl.shift(),!0))}))}function dl(){if(!X)return;let e=_l===`game`,t=Y,n=e&&F===1&&El===2,r=n?h(1-c(...Ee.map(e=>o(t.x-e.x,t.z-e.z)))/15):0;ec(e);let i=ic||_l===`pause`?0:_l===`load`?.82:e?.54:.28,a={pulse:dc||K.mode!==`off`?0:i,personal:i,plaza:e?F===1?n?.09:.38:F===2?.32:F===3?.43:F===5&&J<5?.5:.07:0,burn:e&&F<=2?.85*nd(t.x,t.z):0,hooves:.91*r,run:e&&F!==5&&F!==3?t.run*.32:0,motor:e&&F===5&&G.started&&ma===0?.51:0,roll:e&&F===5&&G.started&&ma!==0?.36:0,rotors:e&&F===5&&G.air?.some(e=>J>=e.born&&J-e.born<8.72)?.35:0,siren:e&&F===5&&J>2.6?.12+.18*h(1-G.gap/22):0};for(let[e,t]of Object.entries(_c))t.g.gain.setTargetAtTime((cc?.22:1)*(a[e]||0),X.currentTime,.1);[fc,pc,mc].forEach((e,t)=>e.gain.setTargetAtTime(hc[t]*(t===1&&cc?.59:1),X.currentTime,.05))}function fl(){il(`motor`).then(e=>{if(!e)return;let t=X.createGain(),n=X.createOscillator(),r=X.createGain();t.gain.value=.62,n.frequency.value=12.4,r.gain.value=.37,n.connect(r).connect(t.gain),t.connect(pc),n.start(),_c.rotors=al(e,t,0,!0),_c.rotors.s.playbackRate.value=.67,dl()});for(let e of[`pulse`,`plaza`,`run`,`hooves`,`burn`,`motor`,`roll`,`siren`])il(e).then(t=>{t&&(_c[e]=al(t,e===`pulse`?mc:pc,0,!0),dl())});for(let e of[`speech`,`sky`,`swish`,`snap`,`hit`,`splash`,`jet`,`rock`,`ding`,`smoke`])il(e)}function pl(e){let t=uc[e]=(uc[e]||0)+1;e===`road`?ul(`traffic`):e===`horn`?(t%3==1&&q(`horn`,.42),t===5&&ul(`hornline`,!0)):e===`fire`?(q(`swish`,.9,.7),t===1&&ul(`camp`,!0)):e===`stone`?q(`rock`,1):e===`last`?(ul(`last`),Cu(`30 שניות לסיום!`),q(`buzz`,.6,1.4)):(q(`ding`),ul(`capture`))}function ml(){ll(),ol(),lu||tl(),uc={},tc(),dl(),q(`swish`,.7),F!==5&&ul([``,`loading`,`ctf`,`fight`,`wet`][F])}let hl={loading:`פתיחה`,speech:`הנאום בקפלן`,rally:`השיגור`,p1:`פיי`,p2:`דייג`,p3:`כביד`,p4:`יוחאי`,p5:`ספי`,traffic:`הירידה לאיילון`,pony:`פרשים`,hornline:`הניווט`,camp:`מרשמלו`,wetline:`שטיפה`,last:`זמן`,ctf:`תפוס את הדגל`,grab:`חטיפה`,capture:`נקודה`,fight:`הזירה`,arena:`סיבוב ראשון`,two:`סיבוב שני`,three:`סיבוב מכריע`,finish:`מהלך הסיום`,wet:`המכת״זיות`,chase:`המרדף`,ramp:`רמפה`,win:`ניצחון`,loss:`הפסד`,ending:`הסיום`,burn:`אש`,rock:`אבנים`,hooves:`פרסות`,neigh:`סוס`,snap:`חזיז`,sky:`זיקוקים`,jet:`סילון מים`,splash:`התזה`,smoke:`עשן`,chant:`מגפון`,plaza:`ההמון`,pulse:`נעימת התפריט`,hit:`מכה`,swish:`תנועה`,motor:`מנוע`,roll:`גלגלים`,siren:`סירנה`,run:`צעדים`,ding:`ניקוד`,buzz:`פסילה`,horn:`צופר`,cheer:`תרועת ניצחון`};e(`studio`).onclick=function(){pd(`<h2>פסקול וסאונד</h2>`+nc()+`<p>קריינות בעברית · ElevenLabs</p>`+[`קריינות`,`אפקטים וקהל`,`מוזיקה`].map((e,t)=>`<label class="line">`+e+`<input id="vol`+t+`" type="range" min="0" max="100" value="`+l(hc[t]*100)+`"></label>`).join(``)+`<div class="mix"><button class="black" id="talk"></button><button class="black" id="listen">בדיקת מיקס</button></div><div id="studioStatus" role="status"></div><div class="samples"><select id="clipName" aria-label="הקלטות">`+Object.entries(hl).map(([e,t],n)=>`<option value="`+e+`">`+(n+1)+` · `+t+`</option>`).join(``)+`</select><button id="sample" class="black">השמעה</button></div><p id="trackname"></p><div class="mix"><button class="black" id="pick">בחירת מוזיקה</button><button class="black" id="orig">פסקול מקורי</button></div>`,[[`חזרה`,gd]]);function t(){e(`talk`).textContent=oc?`קריין פעיל`:`קריין כבוי`,e(`trackname`).textContent=dc||`HAFI IN AYALON • ORIGINAL MIX`}hc.forEach((t,n)=>e(`vol`+n).oninput=e=>{hc[n]=e.target.value/100,dl(),wc();try{localStorage.setItem(`vol`+n,hc[n])}catch{}}),rc(),t(),wc(),e(`talk`).onclick=()=>{(oc=!oc)||ll();try{localStorage.setItem(`talk`,oc?`on`:`off`)}catch{}t()},e(`sample`).onclick=async()=>{if(Cs(),lu&&!tl())return;ll(),ol();let t=e(`clipName`).value,n=ac;if(bc.includes(t)){oc||e(`talk`).onclick(),ul(t);return}let r=await il(t);if(n!==ac||lu||!r)return;ic=t===`pulse`,dl();let{s:i}=al(r,ic?mc:pc,.88);yc.add(i),i.onended=()=>{yc.delete(i),ac===n&&(ic=!1,dl())}},e(`listen`).onclick=()=>{Cs(),ol(),(!lu||tl())&&(ul(`pony`),q(`hooves`,.45))},e(`pick`).onclick=()=>e(`localTrack`).click(),e(`orig`).onclick=()=>{Cs(),_c.personal?.s.stop(),delete _c.personal,dc=null,dl(),t()},e(`localTrack`).onchange=async n=>{let r=n.target.files[0];if(r){if(n.target.value=``,r.size>20971520)e(`trackname`).textContent=`אפשר לבחור עד 20 MB`;else if(!lu||tl())try{let e=await X.decodeAudioData(await r.arrayBuffer());Cs(),_c.personal?.s.stop(),_c.personal=al(e,mc,0,!0),dc=r.name,dl(),t()}catch{e(`trackname`).textContent=`קובץ שמע לא נתמך`}}}};let J=0,gl=0,_l=`intro`,Y,vl,yl,bl,xl,Sl=[],Cl=0,wl=F===1?120:300,Tl,El,eu,tu,nu=[0,0],ru={},iu=null,au,ou,su=0,cu=0,lu=!1,X,uu,du=0,fu=0,pu=0,mu=[1,3,5,4,2],hu=e(`joy`),gu=e(`tray`),_u=e(`hud`),vu=e(`panel`),yu=[`rock`,`fire`,`blast`,`cracker`,`fog`],bu=[.64,3.4,2.45,3.5,6];try{cu=Number(localStorage.getItem(`hafi_best`))||0}catch{}function Cu(t,n=1.9){e(`feed`).textContent=t,ou=J+n}function wu(e,t){Tl[e]+=t,Cl+=t}function Tu(t){F>2||_l!==`game`||vl.some(e=>e.id===t)||(vl.push({id:t,x:Y.x,z:Y.z,dir:Y.dir,ph:2*t,run:0}),e(`add`+t).classList.add(`joined`),e(`add`+t).querySelector(`b`).textContent=`✓`,e(`add`+t).disabled=!0,e(`count`).textContent=vl.length+`/5`,wu(4,50),Cu(I[t]+` הצטרף לחבורה!  ‎+50`),function(e){ul(`p`+e,!0),q(`ding`,.65,.75+e*.1),Cu([``,`פיי הגיע. הוא עדיין מחפש חניה`,`דייג רשם לכולם יומיים פקק`,`כביד כאן. אפשר לכבות את המגפון`,`יוחאי הגיע. הלך החשמל בשכונה`,`ספי והזקן הגיעו. זה נחשב שניים?`][e]+`  +50`)}(t),vl.length===5&&(gu.hidden=!0))}let Eu=!1;function ed(){Eu=!1,J=0,El=0,eu=F===1?-.231:0,tu=F===1?-.125:-.22,Cl=0,wl=F===1?120:300,su=0,fu=0,du=0,pu=0,ou=0,ru={},nu=[0,0],Y={id:0,x:0,z:-7,ph:0,dir:0,run:0,swing:0},Tl=Array(9).fill(0),vl=[],yl=[],bl=[],xl=[],au=[,,,,,].fill(0),ar();for(let e of Ce)e.push=0;if(F===1)for(let e=0;e<4;e++)for(let t=-62;t<=62;t+=14+g()*13)td(e,t);gu.innerHTML=``,mu.forEach((e,t)=>{let n=document.createElement(`button`);n.id=`add`+e,n.innerHTML=`<div class="face f`+e+`"></div><span>ADD `+I[e]+`</span><b>+</b><kbd>`+(t+1)+`</kbd>`,n.onclick=()=>Tu(e),gu.append(n)}),gu.hidden=!0,e(`count`).textContent=`0/5`,e(`feed`).textContent=``,sd()}function td(e,t){xl.push({lane:e,x:t,z:ge[e],dir:e<2?1:-1,c:u(g()*6),s:9+g()*5,stopped:!1,credit:!1})}function nd(e,t){let n=0;for(let r of yl)r.fire&&(n+=h(1-o(r.x-e,r.z-t)/5));return c(1,n)}function rd(e,t,n){yl.push({x:e,z:t,fire:n,life:n?17:12,seed:g()*22}),wu(n?2:1,n?40:15),Cu(n?`מדורה על הכביש  ‎+40`:`אבן על הכביש  ‎+15`,.8),pl(n?`fire`:`stone`)}function id(e){if(_l!==`game`||au[e]>0)return;if(ci){ci===`aim`&&(e===3||e===2)&&yi();return}let t=Y;if(F===2){e<3&&sr(e);return}if(F===3)return oo(e);if(F>=4)return ho(e);if(e===3&&!mr)return vi();if(e>=3)return ri(e);if(e===2){au[e]=bu[e],su=1,q(`chant`,.68);let n=0;for(let e of Ce)o(t.x-e.xx,t.z-e.zz)<6&&(e.push=3.3*(e.xx>t.x?1:-1),n++);if(n>0&&t.z>du-9&&t.z<30){let e=c(n,10)*3;wu(0,e),Cu(`הקהל זז  ‎+`+e,1.23)}else Cu(`המגפון נשמע ברחבה`,1.2);return}if(F===1&&t.z<46){Cu(`אבנים ומדורות זמינות באיילון. עקבו אחרי הסימון הצהוב`);return}let n=e?1.75:4.5,a=t.z+r(eu)*n,s=h(t.x+i(eu)*n,-29.8,29.8),l=ge.reduce((e,t)=>d(t-a)<d(e-a)?t:e);if(d(a-l)>3.9)Cu(`כוונו לאחד הנתיבים`);else if(yl.some(e=>e.z===l&&d(s-e.x)<2.1))Cu(`כבר יש כאן חסימה. עברו לנתיב אחר`);else{if(xl.some(e=>e.z===l&&d(e.x-s)<2.48)){let e=[s+2.6,s-2.6,s+3.2,s-3.2].find(e=>d(e)<(F===2?10:30)&&!xl.some(t=>t.z===l&&d(t.x-e)<2.48)&&!yl.some(t=>t.z===l&&d(t.x-e)<2.1));if(e!==void 0)s=e;else{Cu(`המקום תפוס. כוונו לשטח כביש פנוי`);return}}au[e]=bu[e],t.swing=1,e?rd(s,l,!0):(bl.push({x:t.x,z:t.z,X:s,Z:l,t:0}),q(`swish`))}}function ad(e,t){return F===1&&!mr&&t>=27||F===1&&d(e)<1.76&&t>67.9?!1:F===2?!ei.some(([n,r])=>d(t-r)<.63&&d(e-n)<4.03)&&d(e)<9.18&&t>=-10&&t<87:we(e,t,.47)||t<-14.95||t>70.36?!1:t<29.63?d(e)<21.8:t<46.6?d(e)<5.23:d(e)<30.4}function od(t){let n=Y;J+=t,u(J*9)!==u((J-t)*9)&&dl();for(let e=0;e<au.length;e++)au[e]=s(0,au[e]-t);if(J>ou&&(e(`feed`).textContent=``),ci)return bi(t);if(F===3)return uo(t);if(F>=4)return go(t);if((wl=s(0,F===1?gr<0?120:120-(J-gr):300-J))<=0){sd(),eo();return}J>ou&&(e(`feed`).textContent=``),su=s(0,su-t*1.24),n.swing=s(0,n.swing-t*2.8),wl<=30&&wl+t>30&&pl(`last`);let l=+!!ru.ArrowRight-!!ru.ArrowLeft;eu+=t*l*2.1;let p=+!!ru.KeyD-!!ru.KeyA+nu[0],m=(ru.KeyW||ru.ArrowUp?1:0)-(ru.KeyS||ru.ArrowDown?1:0)+nu[1];(p||m||l)&&(Eu=!1),(p||m)&&F===1&&n.z<0&&d(eu+.231)<1e-4&&(eu=.178,tu=-.196);let g=o(p,m),_=(ru.ShiftLeft||ru.ShiftRight||o(...nu)>.85?7.6:4.85)/s(1,g),v=(p*r(eu)+m*i(eu))*_*t,y=(m*r(eu)-p*i(eu))*_*t;if(F===2&&J<rr&&(v*=1.82,y*=1.82),F===1&&([v,y]=Te(n,v,y,t),ot(t),ii(t),xr>0&&(v=y=0)),F===1&&n.z>=8&&n.z<26&&d(eu-.178)<.002&&!iu&&(eu=-.098),ad(n.x+v,n.z)&&(n.x+=v),ad(n.x,n.z+y)&&(n.z+=y),g>.02){let e=f(v,y)-n.dir;n.dir+=f(i(e),r(e))*c(1,t*15)}if(n.run+=(c(1,g)-n.run)*c(1,t*12),n.ph+=n.run*_*t*2.47,F===2){if(lr(t),_l!==`game`)return}else n.z>du+4&&n.z<30&&(du+=4,wu(0,30),Cu(`התקדמות בקפלן  ‎+30`,.7)),n.z>=30&&El===0&&(El=1,wu(0,150),Cu(`עברתם את ההמון!  ‎+150`),q(`ding`)),n.z>=46&&El===1&&(El=2,gr=J,wu(0,250),Cu(`הגעתם לאיילון!  ‎+250`,2),dl(),pl(`road`));for(let[e,l]of vl.entries()){let d=eu+a+(e%2?1:-1)*(.78+e%3*.23),p=1.43+.62*u(e/2),m=n.x+i(d)*p,g=n.z+r(d)*p;F===2&&er&&e===0&&(m=er.x,g=er.z),ad(m,g)||(m=h(m,-5,5),ad(m,g)||(m=n.x,g=n.z));let _=m-l.x,v=g-l.z,y=o(_,v),b=F===2&&e===0?c(1,t*6.94/s(.01,y)):c(1,t*3.3);l.x+=_*b,l.z+=v*b,l.run=h(y*.97),l.ph+=y*b*2.29,l.dir=y>.23?f(_,v):n.dir}if(F===2)return;for(let e=bl.length-1;e>=0;e--){let n=bl[e];n.t+=t*2.2,n.t>=1&&(rd(n.X,n.Z,!1),bl.splice(e,1))}yl=yl.filter(e=>(e.life-=t)>0),xl=xl.filter(e=>d(e.x)<76);let b=0,x=new Set;for(let e=0;e<4;e++){let r=e<2?1:-1,i=xl.filter(t=>t.lane===e).sort((e,t)=>(t.x-e.x)*r),a=999;for(let o of i){let i=o.x*r,s=a-5.52;for(let e of yl)e.z===o.z&&e.x*r>i+1.97&&(s=c(s,e.x*r-3.19));for(let e of[n,...vl])d(e.z-o.z)<1.46&&e.x*r>i+1.96&&(s=c(s,e.x*r-2.86));let l=h(s-i,0,o.s*t);o.x+=r*l,a=o.x*r,o.stopped=l<.001,o.stopped&&d(o.x)<35&&(b++,x.add(e),o.credit||(o.credit=!0,wu(3,100),Cu(`רכב נעצר  ‎+100`,1.5),pl(`horn`)))}a>-51&&td(e,-73*r)}pu=x.size;for(let e of[n,...vl]){let n=0;for(let t of xl){let r=d(t.x-e.x),i=d(t.z-e.z);r<2.69&&i<1.6&&(n=s(n,h((1.6-i)*1.96)*h((2.69-r)*2.22)*(1.05+.41*h(2.2-r))))}e.jump=(e.jump||0)+(n-(e.jump||0))*c(1,t*23)}let S=(b*3+pu*5+vl.length*c(1,pu))*t;if((fu+=S)>=1){let e=u(fu);fu-=e,wu(5,e)}}function sd(){e(`score`).textContent=Cl.toLocaleString(`en-US`);let t=Math.ceil(wl);e(`timer`).textContent=String(u(t/60)).padStart(2,`0`)+`:`+String(t%60).padStart(2,`0`),e(`timer`).style.color=t<=30?`#ff6741`:`white`;let n=Y.z;if(F>=3)return Ta();e(`target`).textContent=F===1?Cl>=hn?`✓ 6,000 XP`:`CH 1  /  6,000 XP`:`BLUE `+_n+`   /   `+tr+` RED`,e(`zone`).textContent=n<30?`קפלן`:n<46?`הירידה`:`איילון`,e(`job`).textContent=n<30?`עברו בהמון לכיוון הסימון הצהוב`:n<46?`רדו לאיילון דרך הכבש`:`נתיבים חסומים  `+pu+` מתוך 4`,F===2?(e(`zone`).textContent=`CTF`,e(`job`).textContent=(En?`חזרה לבסיס הכחול`:`קחו את הדגל האדום`)+(er?` · הדגל שלנו נגנב!`:``)):mr||(e(`job`).textContent=Er()?`לחצו על כיוון כדי לכוון את הזיקוק`:`נגד ממשלת ההונאה · הגיעו למשגר`),F===1?(e(`timer`).textContent=gr<0?`–:––`:e(`timer`).textContent,e(`cracker`).childNodes?.forEach(e=>{e.nodeType===3&&(e.textContent=mr?`חזיז `:`כיוון `)}),e(`cracker`).classList?.toggle?.(`lit`,!mr&&Er())):e(`job`).textContent+=` · `+(3-Sr)+` ♥`;for(let[t,r]of yu.entries())e(r).hidden||(e(r).querySelector(`i`).style.width=au[t]/(F===2?[.75,4,5][t]:bu[t])*100+`%`,e(r).style.opacity=F===1&&n<46&&t!==2&&(t!==3||mr)||au[t]>0?`.59`:`1`)}function cd(){if(F===2)return ur();let t=e(`map`).getContext(`2d`);t.clearRect(0,0,260,206),t.save(),t.translate(130,160),t.scale(2.48,-2.07),t.fillStyle=`#3b4a64`,t.fillRect(-23,-15,46,45),t.fillRect(-6,29,12,19),t.fillStyle=`#5a687b`,t.fillRect(-52,46,104,27),t.fillStyle=`#162542`;for(let e of[53.5,58.5,63.5])t.fillRect(-52,e,104,.72);t.fillStyle=`#2678ff`,t.fillRect(-12.6,3.3,12.7,4.6);for(let e of Ee)t.fillStyle=`#ff5e57`,t.fillRect(e.x-1.4,e.z-1.4,2.8,2.8);t.fillStyle=`#ffce2a`,t.fillRect(-1.22,27,2.44,19);for(let e of Ce)t.fillStyle=`#9da6b9`,t.fillRect(e.x,e.z,.5,.61);for(let e of xl)t.fillStyle=e.stopped?`#ff6139`:`white`,t.fillRect(e.x-1.8,e.z-.65,3.6,1.3);for(let e of yl)t.fillStyle=e.fire?`#ff5416`:`#ffdc33`,t.fillRect(e.x-1.1,e.z-1.5,2.2,3);for(let e of vl)t.fillStyle=`#4be6f4`,t.fillRect(e.x-1,e.z-1,2,2);mr||(t.fillStyle=`#ffe412`,t.fillRect(1.1,8,4,4)),t.translate(Y.x,Y.z),t.rotate(-eu),t.beginPath(),t.moveTo(0,6),t.lineTo(3.5,-4),t.lineTo(0,-2.4),t.lineTo(-3.5,-4),t.closePath(),t.strokeStyle=`#101622`,t.lineWidth=1.2,t.stroke(),t.fillStyle=`#ffe353`,t.fill(),t.restore()}function ld(e,t,r,i=`#ffdb30`,a=1){let o=h(c(b,y)/42,13,23)*a;n.font=`bold `+o+`px Arial`,n.textAlign=`center`,n.textBaseline=`middle`;let s=n.measureText(r).width+o*1.4;n.fillStyle=`#081126ea`,n.beginPath(),n.roundRect?n.roundRect(e-s/2,t-o*.82,s,o*1.65,o*.32):n.rect(e-s/2,t-o*.82,s,o*1.65),n.fill(),n.fillStyle=i,n.fillText(r,e,t+.5)}function dd(){if(ci)return wi();if(F===3)return as();if(F>=4)return _s();let e=Y,t=Eu?e.dir+a:eu,l=Eu?-.087:tu;D=i(t),O=r(t),k=i(l),A=r(l);let u=Eu?1.63:y/b<.78?5.18:4.58;w=e.x-u*D,E=e.z-u*O,T=s(_e(E)+1.57,_e(e.z)+.68*(e.jump||0)+1.38+u*-k+.34),Eu&&(T=_e(e.z)+(e.jump||0)+1.84),pe(),Sl=[],F===2?ns():(_t(),vt(),nn(),un(),(T>2.6||E<49||O<0)&&Et());for(let e of xl)en(e);ln();for(let e of vl)Ct(e);if(Ct(e,!0),su>0){let t=(1-su)*5+.36;for(let n=0;n<40;n++){let a=n*m/40,o=a+m/40;oe(e.x+t*i(a),_e(e.z)+.21,e.z+t*r(a),e.x+t*i(o),_e(e.z)+.21,e.z+t*r(o),.042*su,xe,4)}se()}if(e.z>=46&&F===1){let t=h(e.x+i(eu)*4.5,-29.8,29.8),n=e.z+r(eu)*4.5,a=ge.reduce((e,t)=>d(e-n)<d(t-n)?e:t);if(d(a-n)<3.9)for(let e=0;e<16;e++){let n=m*e/16;M(t+r(n)*.83,.062,a+i(n)*.83,.128,.064,.128,be)}se()}if(F===1&&an(),he(),sn(),F===1&&oi(),Eu)cd(),sd();else{for(let[e,t,n,r,i]of Sl)r>1.3&&r<12&&t>0&&t<b&&ld(e,t,n,i||`#a6f2ff`,.77);if(e.z<45.8||F===2){let t=e.z<25?30:46,s=F===1&&e.z<8?4.8:0,l=F===1?e.z<8?10:t:En?0:77,u=_e(l)+.45+.15*i(J*3);F===1&&!mr&&(s=wr,l=10,u=6.6);let[p,m,g]=ce(s,u,l),_=f(s-e.x,l-e.z)-eu,v=f(i(_),r(_));(g<1.6||p<28||p>y-28)&&(p=v>0?y*.88:y*.12,m=b*.46),p=h(p,y*.135,y*.865),m=h(m,b*.32,b*.72),d(p-S)<b*.11&&m>b*.42&&(m=b*.42);let x=h(c(y,b)*.041,11,33);n.fillStyle=`#ffcf21`,n.strokeStyle=`#472802aa`,n.lineWidth=x*.087,n.save(),n.translate(p,m),n.rotate(d(v)>.8?v>0?-a/2:a/2:0),n.beginPath(),n.moveTo(-x,-x),n.lineTo(0,-x*.54),n.lineTo(x,-x),n.lineTo(0,0),n.closePath(),n.fill(),n.stroke(),n.restore(),ld(p,m-x*1.86,(F===2?En?`לבסיס`:`לדגל`:mr?e.z<8?`עקפו את הבמה`:t===30?`ליציאה`:`לאיילון`:Er()?`כיוון · R`:`לעמדת השיגור`)+` · `+Math.ceil(o(s-e.x,l-e.z))+` מ׳`)}cd(),sd()}}function fd(){ru={},nu=[0,0],iu=null,hu.firstElementChild.style.transform=`none`}function pd(t,n){fd(),e(`content`).innerHTML=t,e(`buttons`).innerHTML=``;for(let[t,[r,i]]of n.entries()){let n=document.createElement(`button`);n.className=t?`outline`:`primary`,n.textContent=r,n.onclick=()=>{vu.close(),i()},e(`buttons`).append(n)}vu.open||vu.showModal()}function md(){_l=`ready`,ne(),Cd(),e(`splash`).hidden=!0,e(`loading`).hidden=!0,_u.hidden=!1,e(`pauseGame`).hidden=!1,_l=`game`,gl=performance.now(),dl()}function hd(){Tn(1)}function gd(){_i(),Cs(),ol(),va(),e(`loading`).hidden=!0,_l=`intro`,ll(),e(`splash`).hidden=!1,_u.hidden=!0,e(`pauseGame`).hidden=!0,fd()}function _d(){_l===`game`&&(_l=`pause`,ol(),ll(),pd(`<h2>המשחק מושהה</h2>`+xa().replace(`<h2>מקפלן לאיילון</h2>`,``),[[`המשך`,md],[`לתפריט`,gd]]))}e(`manual`).onclick=()=>pd(xa(),[[`התחלה`,hd],[`חזרה`,gd]]),e(`audio`).onclick=nl,e(`start`).onclick=hd,e(`pauseGame`).onclick=_d,e(`squad`).setAttribute(`aria-label`,`הוספת חברים`),e(`squad`).onclick=()=>gu.hidden=!gu.hidden,document.fullscreenEnabled||(e(`full`).hidden=!0),e(`full`).onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),vu.oncancel=e=>{e.preventDefault(),vu.close(),_l===`pause`?md():gd()},window.onkeydown=t=>{if(vu.open)return;let n=t.code;_l===`gallery`?(n===`Escape`&&pr(),n===`ArrowLeft`&&dr(1),n===`ArrowRight`&&dr(-1)):_l===`load`&&(n===`Space`||n===`Enter`)?(t.preventDefault(),e(`skip`).onclick()):_l===`intro`&&n===`Enter`&&document.activeElement.tagName!==`BUTTON`?hd():_l===`game`&&((n===`Space`||n.startsWith(`Arrow`))&&t.preventDefault(),ru[n]=!0,t.repeat||(ci?n===`KeyP`?_d():n===`Escape`&&ci===`aim`?_i():(n===`Space`||n===`KeyR`||n===`Enter`)&&(t.preventDefault(),yi()):((n===`Escape`||n===`KeyP`)&&_d(),n===`KeyM`&&Es(),n===`KeyR`&&id(3),n===`KeyG`&&id(4),F<3&&n===`KeyV`&&(Eu=!Eu),F<3&&n===`KeyF`&&e(`squad`).click(),/^Digit[1-5]$/.test(n)&&Tu(mu[n.slice(-1)-1]),n===`KeyQ`&&id(0),n===`KeyE`&&id(1),n===`Space`&&id(2))))},window.onkeyup=e=>ru[e.code]=!1,window.onblur=()=>{fd(),_d()},document.onvisibilitychange=function(){document.hidden?(_d(),xc++,wc(),X&&X.state===`running`&&X.suspend().catch(()=>{}),Cc(`auto`)):sc?Tc():el()},e(`closeup`).onclick=()=>Eu=!Eu,t.onpointerdown=e=>{_l===`game`&&(ci?ci===`aim`&&(iu=[e.clientX,e.clientY,li,ui,e.pointerId],t.setPointerCapture(e.pointerId)):F>=3?id(+(e.button===2)):Eu?Eu=!1:(gu.hidden=!0,iu=[e.clientX,e.clientY,eu,tu,e.pointerId],t.setPointerCapture(e.pointerId)))},t.onpointermove=e=>{if(iu&&iu[4]===e.pointerId){if(ci){li=h(iu[2]+(e.clientX-iu[0])*2.55/innerWidth,-1.02,1.02),ui=h(iu[3]+(iu[1]-e.clientY)*1.13/innerHeight,.75,1.38);return}eu=iu[2]+(e.clientX-iu[0])*4.12/c(innerWidth,innerHeight*1.5),tu=h(iu[3]+(iu[1]-e.clientY)*1.85/innerHeight,-.679,.066)}},t.onpointerup=e=>{ci||iu&&iu[4]===e.pointerId&&o(e.clientX-iu[0],e.clientY-iu[1])<7&&id(+(e.button===2)),iu=null},t.onlostpointercapture=()=>iu=null,t.oncontextmenu=e=>e.preventDefault();function vd(e){let t=hu.getBoundingClientRect(),n=e.clientX-t.x-t.width/2,r=e.clientY-t.y-t.height/2,i=t.width*.323,a=s(i,o(n,r));nu=[n/a,-r/a],hu.firstElementChild.style.transform=`translate(`+i*n/a+`px,`+i*r/a+`px)`}hu.onpointerdown=e=>{hu.setPointerCapture(e.pointerId),vd(e)},hu.onpointermove=e=>{hu.hasPointerCapture(e.pointerId)&&vd(e)},hu.onlostpointercapture=()=>{nu=[0,0],hu.firstElementChild.style.transform=`none`},yu.forEach((t,n)=>e(t).onclick=()=>id(n));let yd=a4(ft);yd.then(()=>a4(yt));async function bd(e){await yd,Eo(e),e===3&&await a4([st[6+pa]]),w0.compile(T0,E0)}let xd=16,Sd=0;function Cd(){dd()}function wd(t){console.error(`Game frame unavailable`,t),_l=`retry`,ws(),fd(),e(`loading`).hidden=!0,pd(`<h2>התצוגה נעצרה</h2><p>אפשר לחזור לאותו סיבוב. השעון מושהה.</p>`,[[`המשך`,()=>{try{te.length=0,md()}catch{gd()}}],[`לתפריט`,gd]])}function Td(e){if(requestAnimationFrame(Td),!(_l!==`game`||document.hidden))try{let t=e-gl,n=c(.25,s(0,t*.001));for(gl=e;n>1e-5&&_l===`game`;){let e=c(.024,n);od(e),n-=e}if(_l!==`game`)return;Cd(),t<250&&(xd=xd*.95+t*.05,++Sd>90&&xd>20.5&&!C0&&(Sd=0,ee>.62?ee=s(.6,ee*.85):S0.name!==`low`&&(s2(S0.name===`high`?`mid`:`low`),ee=.9),ne()))}catch(e){wd(e)}}window.onresize=()=>{if(_l===`gallery`||_l===`load`)for(let t of e(`slides`).children)wn(t);else if(_l===`game`||_l===`pause`)try{ne(),Cd()}catch(e){wd(e)}};for(let t=0;t<43;t++){let t=document.createElement(`i`);t.style.cssText=`left:`+g()*96+`%;bottom:`+g()*47+`%;animation-delay:-`+g()*8+`s;animation-duration:`+(2.67+g()*5)+`s`,e(`cinders`).append(t)}requestAnimationFrame(Td),el()})();