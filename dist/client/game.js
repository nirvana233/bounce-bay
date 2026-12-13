(()=>{var Sm=Object.defineProperty;var wm=(i,t,e)=>t in i?Sm(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ms=(i,t,e)=>wm(i,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var wf=0,wh=1,Tf=2;var Th=1,Af=2,si=3,bi=0,Ye=1,gn=2,Ai=0,Ms=1,Ds=2,Ah=3,Eh=4,Ef=5,Yi=100,Cf=101,Rf=102,If=103,Pf=104,Df=200,Lf=201,Uf=202,Nf=203,Fa=204,ka=205,Ff=206,kf=207,Bf=208,Of=209,zf=210,Vf=211,Hf=212,Gf=213,Wf=214,cc=0,lc=1,hc=2,bs=3,uc=4,fc=5,dc=6,pc=7,Ch=0,Xf=1,qf=2,Ei=0,$f=1,Yf=2,Zf=3,Jf=4,jf=5,Kf=6,Qf=7;var Rh=300,Ls=301,Us=302,mc=303,gc=304,Uo=306,xr=1e3,$i=1001,Ba=1002,pn=1003,td=1004;var No=1005;var tn=1006,xc=1007;var ri=1008;var oi=1009,Ih=1010,Ph=1011,Er=1012,yc=1013,ai=1014,Yn=1015,Cr=1016,vc=1017,_c=1018,Rr=1020,Dh=35902,Lh=1021,Uh=1022,Fn=1023,yr=1026,Ir=1027,Mc=1028,bc=1029,Nh=1030,Sc=1031;var wc=1033,Fo=33776,ko=33777,Bo=33778,Oo=33779,Tc=35840,Ac=35841,Ec=35842,Cc=35843,Rc=36196,Ic=37492,Pc=37496,Dc=37808,Lc=37809,Uc=37810,Nc=37811,Fc=37812,kc=37813,Bc=37814,Oc=37815,zc=37816,Vc=37817,Hc=37818,Gc=37819,Wc=37820,Xc=37821,zo=36492,qc=36494,$c=36495,Fh=36283,Yc=36284,Zc=36285,Jc=36286;var so=2300,Oa=2301,Na=2302,ph=2400,mh=2401,gh=2402;var ed=3200,nd=3201;var id=0,sd=1,Ci="",Qe="srgb",Ss="srgb-linear",ro="linear",ue="srgb";var _s=7680;var xh=519,rd=512,od=513,ad=514,Vo=515,cd=516,ld=517,hd=518,ud=519,yh=35044,Ri=35048;var kh="300 es",ti=2e3,oo=2001;var Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ju=1234567,to=Math.PI/180,vr=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Bh(i,t){return(i%t+t)%t}function Tm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Am(i,t,e){return i!==t?(e-i)/(t-i):0}function eo(i,t,e){return(1-e)*i+e*t}function Em(i,t,e,n){return eo(i,t,1-Math.exp(-e*n))}function Cm(i,t=1){return t-Math.abs(Bh(i,t*2)-t)}function Rm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Im(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Dm(i,t){return i+Math.random()*(t-i)}function Lm(i){return i*(.5-Math.random())}function Um(i){i!==void 0&&(ju=i);let t=ju+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nm(i){return i*to}function Fm(i){return i*vr}function km(i){return(i&i-1)===0&&i!==0}function Bm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Om(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ho={DEG2RAD:to,RAD2DEG:vr,generateUUID:Ns,clamp:Kt,euclideanModulo:Bh,mapLinear:Tm,inverseLerp:Am,lerp:eo,damp:Em,pingpong:Cm,smoothstep:Rm,smootherstep:Im,randInt:Pm,randFloat:Dm,randFloatSpread:Lm,seededRandom:Um,degToRad:Nm,radToDeg:Fm,isPowerOfTwo:km,ceilPowerOfTwo:Bm,floorPowerOfTwo:Om,setQuaternionFromProperEuler:zm,normalize:cn,denormalize:mr},ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(h!==x||c!==f||l!==d||u!==m){let g=1-a,p=c*f+l*d+u*m+h*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),T=Math.atan2(E,p*y);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}let _=a*y;if(c=c*g+f*_,l=l*g+d*_,u=u*g+m*_,h=h*g+x*_,g===1-a){let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*h+c*d-l*f,t[e+1]=c*m+u*f+l*h-a*d,t[e+2]=l*m+u*d+a*f-c*h,t[e+3]=u*m-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new U,Ku=new wi,$t=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],_=s[7],E=s[2],T=s[5],S=s[8];return r[0]=o*x+a*y+c*E,r[3]=o*g+a*v+c*T,r[6]=o*p+a*_+c*S,r[1]=l*x+u*y+h*E,r[4]=l*g+u*v+h*T,r[7]=l*p+u*_+h*S,r[2]=f*x+d*y+m*E,r[5]=f*g+d*v+m*T,r[8]=f*p+d*_+m*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new $t;function Oh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){let i=ao("canvas");return i.style.display="block",i}var Qu={};function ws(i){i in Qu||(Qu[i]=!0,console.warn(i))}function dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function pd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function md(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var tf=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vm(){let i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?ro:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:t,whitePoint:n,transfer:ro,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var re=Vm();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{nr===void 0&&(nr=ao("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hm=0,_r=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ql(s[o].image)):r.push(ql(s[o]))}else r=ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gm=0,$l=new U,ln=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$i,s=$i,r=tn,o=ri,a=Fn,c=oi,l=i.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ns(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($l).x}get height(){return this.source.getSize($l).y}get depth(){return this.source.getSize($l).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xr:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xr:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Rh;ln.DEFAULT_ANISOTROPY=1;var De=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(d+1)/2,E=(p+1)/2,T=(u+f)/4,S=(h+x)/4,w=(m+g)/4;return v>_&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=S/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=S/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new ln(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},co=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),fa.subVectors(this.max,$r),ir.subVectors(t.a,$r),sr.subVectors(t.b,$r),rr.subVectors(t.c,$r),zi.subVectors(sr,ir),Vi.subVectors(rr,sr),gs.subVectors(ir,rr);let e=[0,-zi.z,zi.y,0,-Vi.z,Vi.y,0,-gs.z,gs.y,zi.z,0,-zi.x,Vi.z,0,-Vi.x,gs.z,0,-gs.x,-zi.y,zi.x,0,-Vi.y,Vi.x,0,-gs.y,gs.x,0];return!Yl(e,ir,sr,rr,fa)||(e=[1,0,0,0,1,0,0,0,1],!Yl(e,ir,sr,rr,fa))?!1:(da.crossVectors(zi,Vi),e=[da.x,da.y,da.z],Yl(e,ir,sr,rr,fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new U,new U,new U,new U,new U,new U,new U,new U],Gn=new U,ua=new ei,ir=new U,sr=new U,rr=new U,zi=new U,Vi=new U,gs=new U,$r=new U,fa=new U,da=new U,xs=new U;function Yl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=t.dot(xs),l=e.dot(xs),u=n.dot(xs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Wm=new ei,Yr=new U,Zl=new U,Ti=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Zl)),this.expandByPoint(Yr.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xi=new U,Jl=new U,pa=new U,Hi=new U,jl=new U,ma=new U,Kl=new U,lo=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jl.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),Hi.copy(this.origin).sub(Jl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(pa),a=Hi.dot(this.direction),c=-Hi.dot(pa),l=Hi.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Jl).addScaledVector(pa,f),d}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){jl.subVectors(e,t),ma.subVectors(n,t),Kl.crossVectors(jl,ma);let o=this.direction.dot(Kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,t);let c=a*this.direction.dot(ma.crossVectors(Hi,ma));if(c<0)return null;let l=a*this.direction.dot(jl.cross(Hi));if(l<0||c+l>o)return null;let u=-a*Hi.dot(Kl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,m,x,g)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,m=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,m=l*u,x=l*h;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,m=l*u,x=l*h;e[0]=f-x*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,m=a*u,x=a*h;e[0]=c*u,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+m,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xm,t,qm)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Gi.crossVectors(n,Mn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Gi.crossVectors(n,Mn)),Gi.normalize(),ga.crossVectors(Mn,Gi),s[0]=Gi.x,s[4]=ga.x,s[8]=Mn.x,s[1]=Gi.y,s[5]=ga.y,s[9]=Mn.y,s[2]=Gi.z,s[6]=ga.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],v=n[7],_=n[11],E=n[15],T=s[0],S=s[4],w=s[8],M=s[12],b=s[1],C=s[5],L=s[9],D=s[13],F=s[2],V=s[6],z=s[10],G=s[14],O=s[3],J=s[7],rt=s[11],mt=s[15];return r[0]=o*T+a*b+c*F+l*O,r[4]=o*S+a*C+c*V+l*J,r[8]=o*w+a*L+c*z+l*rt,r[12]=o*M+a*D+c*G+l*mt,r[1]=u*T+h*b+f*F+d*O,r[5]=u*S+h*C+f*V+d*J,r[9]=u*w+h*L+f*z+d*rt,r[13]=u*M+h*D+f*G+d*mt,r[2]=m*T+x*b+g*F+p*O,r[6]=m*S+x*C+g*V+p*J,r[10]=m*w+x*L+g*z+p*rt,r[14]=m*M+x*D+g*G+p*mt,r[3]=y*T+v*b+_*F+E*O,r[7]=y*S+v*C+_*V+E*J,r[11]=y*w+v*L+_*z+E*rt,r[15]=y*M+v*D+_*G+E*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=h*g*l-x*f*l+x*c*d-a*g*d-h*c*p+a*f*p,v=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,_=u*x*l-m*h*l+m*a*d-o*x*d-u*a*p+o*h*p,E=m*h*c-u*x*c-m*a*f+o*x*f+u*a*g-o*h*g,T=e*y+n*v+s*_+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return t[0]=y*S,t[1]=(x*f*r-h*g*r-x*s*d+n*g*d+h*s*p-n*f*p)*S,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*S,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*S,t[4]=v*S,t[5]=(u*g*r-m*f*r+m*s*d-e*g*d-u*s*p+e*f*p)*S,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*S,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*S,t[8]=_*S,t[9]=(m*h*r-u*x*r-m*n*d+e*x*d+u*n*p-e*h*p)*S,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*S,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*S,t[12]=E*S,t[13]=(u*x*s-m*h*s+m*n*f-e*x*f-u*n*g+e*h*g)*S,t[14]=(m*a*s-o*x*s-m*n*c+e*x*c+o*n*g-e*a*g)*S,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,x=o*u,g=o*h,p=a*h,y=c*l,v=c*u,_=c*h,E=n.x,T=n.y,S=n.z;return s[0]=(1-(x+p))*E,s[1]=(d+_)*E,s[2]=(m-v)*E,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(m+v)*S,s[9]=(g-y)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let l=1/r,u=1/o,h=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=h,Wn.elements[9]*=h,Wn.elements[10]*=h,e.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ti){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(a===ti)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===oo)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ti){let c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(o-r),f=(e+t)*l,d=(n+s)*u,m,x;if(a===ti)m=(o+r)*h,x=-2*h;else if(a===oo)m=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},or=new U,Wn=new de,Xm=new U(0,0,0),qm=new U(1,1,1),Gi=new U,ga=new U,Mn=new U,nf=new de,sf=new wi,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sf.setFromEuler(this),this.setFromQuaternion(sf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$m=0,rf=new U,ar=new wi,yi=new de,xa=new U,Zr=new U,Ym=new U,Zm=new wi,of=new U(1,0,0),af=new U(0,1,0),cf=new U(0,0,1),lf={type:"added"},Jm={type:"removed"},cr={type:"childadded",child:null},Ql={type:"childremoved",child:null},$e=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new ni,n=new wi,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new $t}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(of,t)}rotateY(t){return this.rotateOnAxis(af,t)}rotateZ(t){return this.rotateOnAxis(cf,t)}translateOnAxis(t,e){return rf.copy(t).applyQuaternion(this.quaternion),this.position.add(rf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(of,t)}translateY(t){return this.translateOnAxis(af,t)}translateZ(t){return this.translateOnAxis(cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xa.copy(t):xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Zr,xa,this.up):yi.lookAt(xa,Zr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(yi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lf),cr.child=t,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jm),Ql.child=t,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lf),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};$e.DEFAULT_UP=new U(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new U,vi=new U,th=new U,_i=new U,lr=new U,hr=new U,hf=new U,eh=new U,nh=new U,ih=new U,sh=new De,rh=new De,oh=new De,qi=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),vi.subVectors(n,e),th.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(vi),c=Xn.dot(th),l=vi.dot(vi),u=vi.dot(th),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return sh.setScalar(0),rh.setScalar(0),oh.setScalar(0),sh.fromBufferAttribute(t,e),rh.fromBufferAttribute(t,n),oh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sh,r.x),o.addScaledVector(rh,r.y),o.addScaledVector(oh,r.z),o}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),vi.subVectors(t,e),Xn.cross(vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Xn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),hr.subVectors(r,n),eh.subVectors(t,n);let c=lr.dot(eh),l=hr.dot(eh);if(c<=0&&l<=0)return e.copy(n);nh.subVectors(t,s);let u=lr.dot(nh),h=hr.dot(nh);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(lr,o);ih.subVectors(t,r);let d=lr.dot(ih),m=hr.dot(ih);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(hr,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return hf.subVectors(r,s),a=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(hf,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(lr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},ya={h:0,s:0,l:0};function ah(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Bh(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ah(o,r,t+1/3),this.g=ah(o,r,t),this.b=ah(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=gd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return re.workingToColorSpace(Ke.copy(this),t),Math.round(Kt(Ke.r*255,0,255))*65536+Math.round(Kt(Ke.g*255,0,255))*256+Math.round(Kt(Ke.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Qe){re.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(ya);let n=eo(Wi.h,ya.h,e),s=eo(Wi.s,ya.s,e),r=eo(Wi.l,ya.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Vt;Vt.NAMES=gd;var jm=0,Zi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Ms,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=ka,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},mn=class extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new U,va=new ot,Km=0,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=cn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yh&&(t.usage=this.usage),t}};var uo=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fo=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qm=0,Pn=new de,ch=new $e,ur=new U,bn=new ei,Jr=new ei,Ge=new U,me=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oh(t)?fo:uo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return ch.lookAt(t),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(bn.min,Jr.min),bn.expandByPoint(Ge),Ge.addVectors(bn.max,Jr.max),bn.expandByPoint(Ge)):(bn.expandByPoint(Jr.min),bn.expandByPoint(Jr.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ge.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(t,l),Ge.add(ur)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new U,c[w]=new U;let l=new U,u=new U,h=new U,f=new ot,d=new ot,m=new ot,x=new U,g=new U;function p(w,M,b){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(C),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(C),a[w].add(x),a[M].add(x),a[b].add(x),c[w].add(g),c[M].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let w=0,M=y.length;w<M;++w){let b=y[w],C=b.start,L=b.count;for(let D=C,F=C+L;D<F;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new U,_=new U,E=new U,T=new U;function S(w){E.fromBufferAttribute(s,w),T.copy(E);let M=a[w];v.copy(M),v.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(T,M);let C=_.dot(c[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,C)}for(let w=0,M=y.length;w<M;++w){let b=y[w],C=b.start,L=b.count;for(let D=C,F=C+L;D<F;D+=3)S(t.getX(D+0)),S(t.getX(D+1)),S(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new Ae(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uf=new de,ys=new lo,_a=new Ti,ff=new U,Ma=new U,ba=new U,Sa=new U,lh=new U,wa=new U,df=new U,Ta=new U,te=class extends $e{constructor(t=new me,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){wa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(lh.fromBufferAttribute(h,t),o?wa.addScaledVector(lh,u):wa.addScaledVector(lh.sub(e),u))}e.add(wa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(_a.containsPoint(ys.origin)===!1&&(ys.intersectSphere(_a,ff)===null||ys.origin.distanceToSquared(ff)>(t.far-t.near)**2))&&(uf.copy(r).invert(),ys.copy(t.ray).applyMatrix4(uf),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,E=v;_<E;_+=3){let T=a.getX(_),S=a.getX(_+1),w=a.getX(_+2);s=Aa(this,p,t,n,l,u,h,T,S,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);s=Aa(this,o,t,n,l,u,h,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,E=v;_<E;_+=3){let T=_,S=_+1,w=_+2;s=Aa(this,p,t,n,l,u,h,T,S,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;s=Aa(this,o,t,n,l,u,h,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function t0(i,t,e,n,s,r,o,a){let c;if(t.side===Ye?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===bi,a),c===null)return null;Ta.copy(a),Ta.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ta);return l<e.near||l>e.far?null:{distance:l,point:Ta.clone(),object:i}}function Aa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ma),i.getVertexPosition(c,ba),i.getVertexPosition(l,Sa);let u=t0(i,t,e,n,Ma,ba,Sa,df);if(u){let h=new U;qi.getBarycoord(df,Ma,ba,Sa,h),s&&(u.uv=qi.getInterpolatedAttribute(s,a,c,l,h,new ot)),r&&(u.uv1=qi.getInterpolatedAttribute(r,a,c,l,h,new ot)),o&&(u.normal=qi.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};qi.getNormal(Ma,ba,Sa,f.normal),u.face=f,u.barycoord=h}return u}var Un=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2));function m(x,g,p,y,v,_,E,T,S,w,M){let b=_/S,C=E/w,L=_/2,D=E/2,F=T/2,V=S+1,z=w+1,G=0,O=0,J=new U;for(let rt=0;rt<z;rt++){let mt=rt*C-D;for(let Lt=0;Lt<V;Lt++){let Ot=Lt*b-L;J[x]=Ot*y,J[g]=mt*v,J[p]=F,l.push(J.x,J.y,J.z),J[x]=0,J[g]=0,J[p]=T>0?1:-1,u.push(J.x,J.y,J.z),h.push(Lt/S),h.push(1-rt/w),G+=1}}for(let rt=0;rt<w;rt++)for(let mt=0;mt<S;mt++){let Lt=f+mt+V*rt,Ot=f+mt+V*(rt+1),Y=f+(mt+1)+V*(rt+1),at=f+(mt+1)+V*rt;c.push(Lt,Ot,at),c.push(Ot,Y,at),O+=6}a.addGroup(d,O,M),d+=O,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function e0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var ks={clone:Fs,merge:en},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,le=class extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=e0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},po=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new U,pf=new ot,mf=new ot,We=class extends po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,pf,mf),e.subVectors(mf,pf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(to*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fr=-90,dr=1,Ga=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(fr,dr,t,e);s.layers=this.layers,this.add(s);let r=new We(fr,dr,t,e);r.layers=this.layers,this.add(r);let o=new We(fr,dr,t,e);o.layers=this.layers,this.add(o);let a=new We(fr,dr,t,e);a.layers=this.layers,this.add(a);let c=new We(fr,dr,t,e);c.layers=this.layers,this.add(c);let l=new We(fr,dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},mo=class extends ln{constructor(t=[],e=Ls,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wa=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new le({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Ai});r.uniforms.tEquirect.value=e;let o=new te(s,r),a=e.minFilter;return e.minFilter===ri&&(e.minFilter=tn),new Ga(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},qn=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var go=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var As=class extends ln{constructor(t=null,e=1,n=1,s,r,o,a,c,l=pn,u=pn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xo=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new de,gf=new de,Ea=[],xf=new ei,r0=new de,jr=new te,Kr=new Ti,Es=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,r0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),xf.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(xf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Kr.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),gf.multiplyMatrices(n,pr),jr.matrixWorld=gf,jr.raycast(t,Ea);for(let o=0,a=Ea.length;o<a;o++){let c=Ea[o];c.instanceId=r,c.object=this,e.push(c)}Ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(s*this.count),s,this.count,Mc,Yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hh=new U,o0=new U,a0=new $t,Qn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hh.subVectors(n,e).cross(o0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(hh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||a0.getNormalMatrix(t),s=this.coplanarPoint(hh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Ti,c0=new ot(.5,.5),Ca=new U,yo=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],v=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,g-d,_-p).normalize(),n[1].setComponents(c+r,f+l,g+d,_+p).normalize(),n[2].setComponents(c+o,f+u,g+m,_+y).normalize(),n[3].setComponents(c-o,f-u,g-m,_-y).normalize(),n[4].setComponents(c-a,f-h,g-x,_-v).normalize(),e===ti)n[5].setComponents(c+a,f+h,g+x,_+v).normalize();else if(e===oo)n[5].setComponents(a,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=c0.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xa=class extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yf=new de,vh=new lo,Ra=new Ti,Ia=new U,vo=class extends $e{constructor(t=new me,e=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,t.ray.intersectsSphere(Ra)===!1)return;yf.copy(s).invert(),vh.copy(t.ray).applyMatrix4(yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);Ia.fromBufferAttribute(h,g),vf(Ia,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Ia.fromBufferAttribute(h,m),vf(Ia,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vf(i,t,e,n,s,r,o){let a=vh.distanceSqToPoint(i);if(a<e){let c=new U;vh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ji=class extends ln{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cs=class extends ln{constructor(t,e,n=ai,s,r,o,a=pn,c=pn,l,u=yr,h=1){if(u!==yr&&u!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var br=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new U,u=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_o=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function y(){let _=new U,E=new U,T=0,S=(e-t)/n;for(let w=0;w<=r;w++){let M=[],b=w/r,C=b*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,F=D*c+a,V=Math.sin(F),z=Math.cos(F);E.x=C*V,E.y=-b*n+g,E.z=C*z,h.push(E.x,E.y,E.z),_.set(V,S,z).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-b),M.push(m++)}x.push(M)}for(let w=0;w<s;w++)for(let M=0;M<r;M++){let b=x[M][w],C=x[M+1][w],L=x[M+1][w+1],D=x[M][w+1];(t>0||M!==0)&&(u.push(b,C,D),T+=3),(e>0||M!==r-1)&&(u.push(C,L,D),T+=3)}l.addGroup(p,T,0),p+=T}function v(_){let E=m,T=new ot,S=new U,w=0,M=_===!0?t:e,b=_===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let C=m;for(let L=0;L<=s;L++){let F=L/s*c+a,V=Math.cos(F),z=Math.sin(F);S.x=M*z,S.y=g*b,S.z=M*V,h.push(S.x,S.y,S.z),f.push(0,b,0),T.x=V*.5+.5,T.y=z*.5*b+.5,d.push(T.x,T.y),m++}for(let L=0;L<s;L++){let D=E+L,F=C+L;_===!0?u.push(F,F+1,D):u.push(F+1,F,D),w+=3}l.addGroup(p,w,_===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,c=new de;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Sr=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qa=class extends Sr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Pa=new U,uh=new Vh,fh=new Vh,dh=new Vh,ji=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Pa.subVectors(s[0],s[1]).add(s[0]),l=Pa);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Pa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),uh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,x,g),fh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,x,g),dh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),fh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),dh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(uh.calc(c),fh.calc(c),dh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _f(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function l0(i,t){let e=1-i;return e*e*t}function h0(i,t){return 2*(1-i)*i*t}function u0(i,t){return i*i*t}function no(i,t,e,n){return l0(i,t)+h0(i,e)+u0(i,n)}function f0(i,t){let e=1-i;return e*e*e*t}function d0(i,t){let e=1-i;return 3*e*e*i*t}function p0(i,t){return 3*(1-i)*i*i*t}function m0(i,t){return i*i*i*t}function io(i,t,e,n,s){return f0(i,t)+d0(i,e)+p0(i,n)+m0(i,s)}var Mo=class extends Sn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(io(t,s.x,r.x,o.x,a.x),io(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$a=class extends Sn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(io(t,s.x,r.x,o.x,a.x),io(t,s.y,r.y,o.y,a.y),io(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bo=class extends Sn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Sn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends Sn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(no(t,s.x,r.x,o.x),no(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends Sn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(no(t,s.x,r.x,o.x),no(t,s.y,r.y,o.y),no(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(_f(a,c.x,l.x,u.x,h.x),_f(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},Za=Object.freeze({__proto__:null,ArcCurve:qa,CatmullRomCurve3:ji,CubicBezierCurve:Mo,CubicBezierCurve3:$a,EllipseCurve:Sr,LineCurve:bo,LineCurve3:Ya,QuadraticBezierCurve:So,QuadraticBezierCurve3:wo,SplineCurve:To}),Ja=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Za[s.type]().fromJSON(s))}return this}},Ao=class extends Ja{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new bo(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new So(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Mo(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new To(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Sr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Nn=class extends Ao{constructor(t){super(t),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ao().fromJSON(s))}return this}};function g0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=xd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=M0(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Eo(r,o,e,a,c,l,0),o}function xd(i,t,e,n,s){let r;if(s===D0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Mf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Mf(o/n|0,i[o],i[o+1],r);return r&&wr(r,r.next)&&(Ro(r),r=r.next),r}function Rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(wr(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Eo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&A0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?y0(i,n,s,r):x0(i)){t.push(c.i,i.i,l.i),Ro(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=v0(Rs(i),t),Eo(i,t,e,n,s,r,2)):o===2&&_0(i,t,e,n,s,r):Eo(Rs(i),t,e,n,s,r,1);break}}}function x0(i){let t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Qr(s,a,r,c,o,l,m.x,m.y)&&Ce(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function y0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ce(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),x=Math.max(a,c,l),g=Math.max(u,h,f),p=_h(d,m,t,e,n),y=_h(x,g,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Qr(a,u,c,h,l,f,v.x,v.y)&&Ce(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Qr(a,u,c,h,l,f,_.x,_.y)&&Ce(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Qr(a,u,c,h,l,f,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Qr(a,u,c,h,l,f,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function v0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!wr(n,s)&&vd(n,e,e.next,s)&&Co(n,s)&&Co(s,n)&&(t.push(n.i,e.i,s.i),Ro(e),Ro(e.next),e=i=s),e=e.next}while(e!==i);return Rs(e)}function _0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&R0(o,a)){let c=_d(o,a);o=Rs(o,o.next),c=Rs(c,c.next),Eo(o,t,e,n,s,r,0),Eo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function M0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=xd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(C0(l))}s.sort(b0);for(let r=0;r<s.length;r++)e=S0(s[r],e);return e}function b0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function S0(i,t){let e=w0(i,t);if(!e)return t;let n=_d(e,i);return Rs(n,n.next),Rs(e,e.next)}function w0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(wr(i,e))return e;do{if(wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&yd(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Co(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&T0(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function T0(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function A0(i,t,e,n){let s=i;do s.z===0&&(s.z=_h(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,E0(s)}function E0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _h(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function C0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function yd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Qr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&yd(i,t,e,n,s,r,o,a)}function R0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!I0(i,t)&&(Co(i,t)&&Co(t,i)&&P0(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||wr(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function wr(i,t){return i.x===t.x&&i.y===t.y}function vd(i,t,e,n){let s=La(Ce(i,t,e)),r=La(Ce(i,t,n)),o=La(Ce(e,n,i)),a=La(Ce(e,n,t));return!!(s!==r&&o!==a||s===0&&Da(i,e,t)||r===0&&Da(i,n,t)||o===0&&Da(e,i,n)||a===0&&Da(e,t,n))}function Da(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function La(i){return i>0?1:i<0?-1:0}function I0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Co(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function P0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _d(i,t){let e=Mh(i.i,i.x,i.y),n=Mh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mf(i,t,e,n){let s=Mh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bh=class{static triangulate(t,e,n=2){return g0(t,e,n)}},Dn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bf(t),Sf(n,t);let o=t.length;e.forEach(bf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Sf(n,e[c]);let a=bh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function bf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Io=class i extends me{constructor(t=new Nn([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:L0,v,_=!1,E,T,S,w;p&&(v=p.getSpacedPoints(u),_=!0,f=!1,E=p.computeFrenetFrames(u,!1),T=new U,S=new U,w=new U),f||(g=0,d=0,m=0,x=0);let M=a.extractPoints(l),b=M.shape,C=M.holes;if(!Dn.isClockWise(b)){b=b.reverse();for(let I=0,ct=C.length;I<ct;I++){let tt=C[I];Dn.isClockWise(tt)&&(C[I]=tt.reverse())}}function D(I){let tt=10000000000000001e-36,lt=I[0];for(let Z=1;Z<=I.length;Z++){let xt=Z%I.length,nt=I[xt],yt=nt.x-lt.x,Wt=nt.y-lt.y,P=yt*yt+Wt*Wt,A=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(lt.x),Math.abs(lt.y)),H=tt*A*A;if(P<=H){I.splice(xt,1),Z--;continue}lt=nt}}D(b),C.forEach(D);let F=C.length,V=b;for(let I=0;I<F;I++){let ct=C[I];b=b.concat(ct)}function z(I,ct,tt){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(ct,tt)}let G=b.length;function O(I,ct,tt){let lt,Z,xt,nt=I.x-ct.x,yt=I.y-ct.y,Wt=tt.x-I.x,P=tt.y-I.y,A=nt*nt+yt*yt,H=nt*P-yt*Wt;if(Math.abs(H)>Number.EPSILON){let q=Math.sqrt(A),K=Math.sqrt(Wt*Wt+P*P),$=ct.x-yt/q,At=ct.y+nt/q,ut=tt.x-P/K,St=tt.y+Wt/K,Et=((ut-$)*P-(St-At)*Wt)/(nt*P-yt*Wt);lt=$+nt*Et-I.x,Z=At+yt*Et-I.y;let Q=lt*lt+Z*Z;if(Q<=2)return new ot(lt,Z);xt=Math.sqrt(Q/2)}else{let q=!1;nt>Number.EPSILON?Wt>Number.EPSILON&&(q=!0):nt<-Number.EPSILON?Wt<-Number.EPSILON&&(q=!0):Math.sign(yt)===Math.sign(P)&&(q=!0),q?(lt=-yt,Z=nt,xt=Math.sqrt(A)):(lt=nt,Z=yt,xt=Math.sqrt(A/2))}return new ot(lt/xt,Z/xt)}let J=[];for(let I=0,ct=V.length,tt=ct-1,lt=I+1;I<ct;I++,tt++,lt++)tt===ct&&(tt=0),lt===ct&&(lt=0),J[I]=O(V[I],V[tt],V[lt]);let rt=[],mt,Lt=J.concat();for(let I=0,ct=F;I<ct;I++){let tt=C[I];mt=[];for(let lt=0,Z=tt.length,xt=Z-1,nt=lt+1;lt<Z;lt++,xt++,nt++)xt===Z&&(xt=0),nt===Z&&(nt=0),mt[lt]=O(tt[lt],tt[xt],tt[nt]);rt.push(mt),Lt=Lt.concat(mt)}let Ot;if(g===0)Ot=Dn.triangulateShape(V,C);else{let I=[],ct=[];for(let tt=0;tt<g;tt++){let lt=tt/g,Z=d*Math.cos(lt*Math.PI/2),xt=m*Math.sin(lt*Math.PI/2)+x;for(let nt=0,yt=V.length;nt<yt;nt++){let Wt=z(V[nt],J[nt],xt);Yt(Wt.x,Wt.y,-Z),lt===0&&I.push(Wt)}for(let nt=0,yt=F;nt<yt;nt++){let Wt=C[nt];mt=rt[nt];let P=[];for(let A=0,H=Wt.length;A<H;A++){let q=z(Wt[A],mt[A],xt);Yt(q.x,q.y,-Z),lt===0&&P.push(q)}lt===0&&ct.push(P)}}Ot=Dn.triangulateShape(I,ct)}let Y=Ot.length,at=m+x;for(let I=0;I<G;I++){let ct=f?z(b[I],Lt[I],at):b[I];_?(S.copy(E.normals[0]).multiplyScalar(ct.x),T.copy(E.binormals[0]).multiplyScalar(ct.y),w.copy(v[0]).add(S).add(T),Yt(w.x,w.y,w.z)):Yt(ct.x,ct.y,0)}for(let I=1;I<=u;I++)for(let ct=0;ct<G;ct++){let tt=f?z(b[ct],Lt[ct],at):b[ct];_?(S.copy(E.normals[I]).multiplyScalar(tt.x),T.copy(E.binormals[I]).multiplyScalar(tt.y),w.copy(v[I]).add(S).add(T),Yt(w.x,w.y,w.z)):Yt(tt.x,tt.y,h/u*I)}for(let I=g-1;I>=0;I--){let ct=I/g,tt=d*Math.cos(ct*Math.PI/2),lt=m*Math.sin(ct*Math.PI/2)+x;for(let Z=0,xt=V.length;Z<xt;Z++){let nt=z(V[Z],J[Z],lt);Yt(nt.x,nt.y,h+tt)}for(let Z=0,xt=C.length;Z<xt;Z++){let nt=C[Z];mt=rt[Z];for(let yt=0,Wt=nt.length;yt<Wt;yt++){let P=z(nt[yt],mt[yt],lt);_?Yt(P.x,P.y+v[u-1].y,v[u-1].x+tt):Yt(P.x,P.y,h+tt)}}}Ct(),gt();function Ct(){let I=s.length/3;if(f){let ct=0,tt=G*ct;for(let lt=0;lt<Y;lt++){let Z=Ot[lt];Dt(Z[2]+tt,Z[1]+tt,Z[0]+tt)}ct=u+g*2,tt=G*ct;for(let lt=0;lt<Y;lt++){let Z=Ot[lt];Dt(Z[0]+tt,Z[1]+tt,Z[2]+tt)}}else{for(let ct=0;ct<Y;ct++){let tt=Ot[ct];Dt(tt[2],tt[1],tt[0])}for(let ct=0;ct<Y;ct++){let tt=Ot[ct];Dt(tt[0]+G*u,tt[1]+G*u,tt[2]+G*u)}}n.addGroup(I,s.length/3-I,0)}function gt(){let I=s.length/3,ct=0;Rt(V,ct),ct+=V.length;for(let tt=0,lt=C.length;tt<lt;tt++){let Z=C[tt];Rt(Z,ct),ct+=Z.length}n.addGroup(I,s.length/3-I,1)}function Rt(I,ct){let tt=I.length;for(;--tt>=0;){let lt=tt,Z=tt-1;Z<0&&(Z=I.length-1);for(let xt=0,nt=u+g*2;xt<nt;xt++){let yt=G*xt,Wt=G*(xt+1),P=ct+lt+yt,A=ct+Z+yt,H=ct+Z+Wt,q=ct+lt+Wt;_e(P,A,H,q)}}}function Yt(I,ct,tt){c.push(I),c.push(ct),c.push(tt)}function Dt(I,ct,tt){se(I),se(ct),se(tt);let lt=s.length/3,Z=y.generateTopUV(n,s,lt-3,lt-2,lt-1);Zt(Z[0]),Zt(Z[1]),Zt(Z[2])}function _e(I,ct,tt,lt){se(I),se(ct),se(lt),se(ct),se(tt),se(lt);let Z=s.length/3,xt=y.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);Zt(xt[0]),Zt(xt[1]),Zt(xt[3]),Zt(xt[1]),Zt(xt[2]),Zt(xt[3])}function se(I){s.push(c[I*3+0]),s.push(c[I*3+1]),s.push(c[I*3+2])}function Zt(I){r.push(I.x),r.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return U0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Za[s.type]().fromJSON(s)),new i(n,t.options)}},L0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-h),new ot(f,1-m),new ot(x,1-p)]:[new ot(a,1-c),new ot(u,1-h),new ot(d,1-m),new ot(g,1-p)]}};function U0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fe=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*f-o;for(let v=0;v<l;v++){let _=v*h-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),E=y+1+l*(p+1),T=y+1+l*p;d.push(v,_,T),d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Po=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=t,f=(e-t)/s,d=new U,m=new ot;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,v=y,_=y+n+1,E=y+n+2,T=y+1;a.push(v,_,T),a.push(_,E,T)}}this.setIndex(a),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Do=class i extends me{constructor(t=new Nn([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(r,3)),this.setAttribute("uv",new Bt(o,2));function l(u){let h=s.length/3,f=u.extractPoints(e),d=f.shape,m=f.holes;Dn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Dn.isClockWise(y)===!0&&(m[g]=y.reverse())}let x=Dn.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=x.length;g<p;g++){let y=x[g],v=y[0]+h,_=y[1]+h,E=y[2]+h;n.push(v,_,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return N0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function N0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ii=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new U,f=new U,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let T=E/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(T+_,1-v),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=u[p][y+1],_=u[p][y],E=u[p+1][y],T=u[p+1][y+1];(p!==0||o>0)&&d.push(v,_,T),(p!==n-1||c<Math.PI)&&d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $n=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new U,h=new U,f=new U;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Is=class i extends me{constructor(t=new wo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new ot,u=new U,h=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),y(),p()}function g(v){u=t.getPointAt(v/e,u);let _=o.normals[v],E=o.binormals[v];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,w=Math.sin(S),M=-Math.cos(S);c.x=M*_.x+w*E.x,c.y=M*_.y+w*E.y,c.z=M*_.z+w*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let E=(s+1)*(v-1)+(_-1),T=(s+1)*v+(_-1),S=(s+1)*v+_,w=(s+1)*(v-1)+_;m.push(E,T,w),m.push(T,S,w)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)l.x=v/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Za[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Tr=class extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ua(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function F0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ka=class extends Ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mh:r=t,a=2*e-n;break;case gh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mh:o=t,c=2*n-e;break;case gh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+y*o[l+E]+v*o[c+E]+_*o[h+E];return r}},Qa=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},tc=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ua(e,this.TimeBufferType),this.values=Ua(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ua(t.times,Array),values:Ua(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ka(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case so:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&F0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let x=e[h+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Oa;var Ki=class extends wn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=so;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};ec.prototype.ValueTypeName="color";var nc=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="number";var ic=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)wi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Lo=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends wn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=so;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="vector";var rc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},Md=new rc,oc=class{constructor(t){this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends po{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ac=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Hh="\\[\\]\\.:\\/",k0=new RegExp("["+Hh+"]","g"),Gh="[^"+Hh+"]",B0="[^"+Hh.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",Gh),z0=/(WCOD+)?/.source.replace("WCOD",B0),V0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),G0=new RegExp("^"+O0+z0+V0+H0+"$"),W0=["material","materials","bones","map"],Sh=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k0,"")}static parseTrackName(t){let e=G0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Sh;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CM=new Float32Array(1);function Wh(i,t,e,n){let s=X0(n);switch(e){case Lh:return i*t;case Mc:return i*t/s.components*s.byteLength;case bc:return i*t/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case Uh:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case wc:return i*t*4/s.components*s.byteLength;case Fo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:case Cc:return Math.max(i,16)*Math.max(t,8)/4;case Tc:case Ec:return Math.max(i,8)*Math.max(t,8)/2;case Rc:case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zo:case qc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fh:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X0(i){switch(i){case oi:case Ih:return{byteLength:1,components:1};case Er:case Ph:case Cr:return{byteLength:2,components:1};case vc:case _c:return{byteLength:2,components:4};case ai:case yc:case Yn:return{byteLength:4,components:1};case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"178"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="178");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $0(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ag=`#ifdef USE_IRIDESCENCE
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
#endif`,cg=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,yg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,zg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,qg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$g=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i1=`#if defined( USE_POINTS_UV )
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
#endif`,s1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`#ifdef USE_MORPHTARGETS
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
#endif`,h1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,f1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g1=`#ifdef USE_NORMALMAP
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
#endif`,x1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,S1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,P1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,D1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,L1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,N1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,k1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y1=`uniform sampler2D t2D;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ex=`#define DISTANCE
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
}`,nx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,cx=`uniform vec3 diffuse;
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
}`,lx=`#define LAMBERT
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
}`,hx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ux=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,dx=`#define NORMAL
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
}`,px=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xx=`#define STANDARD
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
}`,yx=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,vx=`#define TOON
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
}`,_x=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Mx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,wx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Tx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Y0,alphahash_pars_fragment:Z0,alphamap_fragment:J0,alphamap_pars_fragment:j0,alphatest_fragment:K0,alphatest_pars_fragment:Q0,aomap_fragment:tg,aomap_pars_fragment:eg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:og,iridescence_fragment:ag,bumpmap_pars_fragment:cg,clipping_planes_fragment:lg,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:fg,color_fragment:dg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:xg,cube_uv_reflection_fragment:yg,defaultnormal_vertex:vg,displacementmap_pars_vertex:_g,displacementmap_vertex:Mg,emissivemap_fragment:bg,emissivemap_pars_fragment:Sg,colorspace_fragment:wg,colorspace_pars_fragment:Tg,envmap_fragment:Ag,envmap_common_pars_fragment:Eg,envmap_pars_fragment:Cg,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:zg,envmap_vertex:Ig,fog_vertex:Pg,fog_pars_vertex:Dg,fog_fragment:Lg,fog_pars_fragment:Ug,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Fg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Bg,lights_pars_begin:Og,lights_toon_fragment:Vg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:$g,lights_fragment_maps:Yg,lights_fragment_end:Zg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Qg,map_fragment:t1,map_pars_fragment:e1,map_particle_fragment:n1,map_particle_pars_fragment:i1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:r1,morphinstance_vertex:o1,morphcolor_vertex:a1,morphnormal_vertex:c1,morphtarget_pars_vertex:l1,morphtarget_vertex:h1,normal_fragment_begin:u1,normal_fragment_maps:f1,normal_pars_fragment:d1,normal_pars_vertex:p1,normal_vertex:m1,normalmap_pars_fragment:g1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:y1,clearcoat_pars_fragment:v1,iridescence_pars_fragment:_1,opaque_fragment:M1,packing:b1,premultiplied_alpha_fragment:S1,project_vertex:w1,dithering_fragment:T1,dithering_pars_fragment:A1,roughnessmap_fragment:E1,roughnessmap_pars_fragment:C1,shadowmap_pars_fragment:R1,shadowmap_pars_vertex:I1,shadowmap_vertex:P1,shadowmask_pars_fragment:D1,skinbase_vertex:L1,skinning_pars_vertex:U1,skinning_vertex:N1,skinnormal_vertex:F1,specularmap_fragment:k1,specularmap_pars_fragment:B1,tonemapping_fragment:O1,tonemapping_pars_fragment:z1,transmission_fragment:V1,transmission_pars_fragment:H1,uv_pars_fragment:G1,uv_pars_vertex:W1,uv_vertex:X1,worldpos_vertex:q1,background_vert:$1,background_frag:Y1,backgroundCube_vert:Z1,backgroundCube_frag:J1,cube_vert:j1,cube_frag:K1,depth_vert:Q1,depth_frag:tx,distanceRGBA_vert:ex,distanceRGBA_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:cx,meshlambert_vert:lx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:yx,meshtoon_vert:vx,meshtoon_frag:_x,points_vert:Mx,points_frag:bx,shadow_vert:Sx,shadow_frag:wx,sprite_vert:Tx,sprite_frag:Ax},ht={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ci={basic:{uniforms:en([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:en([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:en([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:en([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:en([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:en([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:en([ht.points,ht.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:en([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:en([ht.common,ht.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:en([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:en([ht.sprite,ht.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:en([ht.common,ht.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:en([ht.lights,ht.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ci.physical={uniforms:en([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var jc={r:0,b:0,g:0},Bs=new ni,Ex=new de;function Cx(i,t,e,n,s,r,o){let a=new Vt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,E=m(v);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,_){let E=m(_);E&&(E.isCubeTexture||E.mapping===Uo)?(u===void 0&&(u=new te(new Un(1,1,1),new le({name:"BackgroundCubeMaterial",uniforms:Fs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Bs.copy(_.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(Bs)),u.material.toneMapped=re.getTransfer(E.colorSpace)!==ue,(h!==E||f!==E.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new te(new Fe(2,2),new le({name:"BackgroundMaterial",uniforms:Fs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=re.getTransfer(E.colorSpace)!==ue,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(jc,zh(i)),n.buffers.color.setClear(jc.r,jc.g,jc.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:y}}function Rx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,C,L,D,F){let V=!1,z=h(D,L,C);r!==z&&(r=z,l(r.object)),V=d(b,D,L,F),V&&m(b,D,L,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(b,C,L,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,C,L){let D=L.wireframe===!0,F=n[b.id];F===void 0&&(F={},n[b.id]=F);let V=F[C.id];V===void 0&&(V={},F[C.id]=V);let z=V[D];return z===void 0&&(z=f(c()),V[D]=z),z}function f(b){let C=[],L=[],D=[];for(let F=0;F<e;F++)C[F]=0,L[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:D,object:b,attributes:{},index:null}}function d(b,C,L,D){let F=r.attributes,V=C.attributes,z=0,G=L.getAttributes();for(let O in G)if(G[O].location>=0){let rt=F[O],mt=V[O];if(mt===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor)),rt===void 0||rt.attribute!==mt||mt&&rt.data!==mt.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function m(b,C,L,D){let F={},V=C.attributes,z=0,G=L.getAttributes();for(let O in G)if(G[O].location>=0){let rt=V[O];rt===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor));let mt={};mt.attribute=rt,rt&&rt.data&&(mt.data=rt.data),F[O]=mt,z++}r.attributes=F,r.attributesNum=z,r.index=D}function x(){let b=r.newAttributes;for(let C=0,L=b.length;C<L;C++)b[C]=0}function g(b){p(b,0)}function p(b,C){let L=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;L[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),F[b]!==C&&(i.vertexAttribDivisor(b,C),F[b]=C)}function y(){let b=r.newAttributes,C=r.enabledAttributes;for(let L=0,D=C.length;L<D;L++)C[L]!==b[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function v(b,C,L,D,F,V,z){z===!0?i.vertexAttribIPointer(b,C,L,F,V):i.vertexAttribPointer(b,C,L,D,F,V)}function _(b,C,L,D){x();let F=D.attributes,V=L.getAttributes(),z=C.defaultAttributeValues;for(let G in V){let O=V[G];if(O.location>=0){let J=F[G];if(J===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){let rt=J.normalized,mt=J.itemSize,Lt=t.get(J);if(Lt===void 0)continue;let Ot=Lt.buffer,Y=Lt.type,at=Lt.bytesPerElement,Ct=Y===i.INT||Y===i.UNSIGNED_INT||J.gpuType===yc;if(J.isInterleavedBufferAttribute){let gt=J.data,Rt=gt.stride,Yt=J.offset;if(gt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<O.locationSize;Dt++)p(O.location+Dt,gt.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Dt=0;Dt<O.locationSize;Dt++)g(O.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let Dt=0;Dt<O.locationSize;Dt++)v(O.location+Dt,mt/O.locationSize,Y,rt,Rt*at,(Yt+mt/O.locationSize*Dt)*at,Ct)}else{if(J.isInstancedBufferAttribute){for(let gt=0;gt<O.locationSize;gt++)p(O.location+gt,J.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let gt=0;gt<O.locationSize;gt++)g(O.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let gt=0;gt<O.locationSize;gt++)v(O.location+gt,mt/O.locationSize,Y,rt,mt*at,mt/O.locationSize*gt*at,Ct)}}else if(z!==void 0){let rt=z[G];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(O.location,rt);break;case 3:i.vertexAttrib3fv(O.location,rt);break;case 4:i.vertexAttrib4fv(O.location,rt);break;default:i.vertexAttrib1fv(O.location,rt)}}}}y()}function E(){w();for(let b in n){let C=n[b];for(let L in C){let D=C[L];for(let F in D)u(D[F].object),delete D[F];delete C[L]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let L in C){let D=C[L];for(let F in D)u(D[F].object),delete D[F];delete C[L]}delete n[b.id]}function S(b){for(let C in n){let L=n[C];if(L[b.id]===void 0)continue;let D=L[b.id];for(let F in D)u(D[F].object),delete D[F];delete L[b.id]}}function w(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Ix(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Px(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Fn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let w=S===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==oi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Yn&&!w)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function Dx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let y=r?0:n,v=y*4,_=p.clippingState||null;c.value=_,_=u(m,f,v,d);for(let E=0;E!==v;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Lx(i){let t=new WeakMap;function e(o,a){return a===mc?o.mapping=Ls:a===gc&&(o.mapping=Us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mc||a===gc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dr=4,bd=[.125,.215,.35,.446,.526,.582],Vs=20,Xh=new Ar,Sd=new Vt,qh=null,$h=0,Yh=0,Zh=!1,zs=(1+Math.sqrt(5))/2,Pr=1/zs,wd=[new U(-zs,Pr,0),new U(zs,Pr,0),new U(-Pr,0,zs),new U(Pr,0,zs),new U(0,zs,-Pr),new U(0,zs,Pr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ux=new U,tl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ux}=r;qh=this._renderer.getRenderTarget(),$h=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qh,$h,Yh),this._renderer.xr.enabled=Zh,t.scissorTest=!1,Kc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qh=this._renderer.getRenderTarget(),$h=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Cr,format:Fn,colorSpace:Ss,depthBuffer:!1},s=Td(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nx(r)),this._blurMaterial=Fx(r,t,e)}return s}_compileMaterial(t){let e=new te(this._lodPlanes[0],t);this._renderer.compile(e,Xh)}_sceneToCubeUV(t,e,n,s,r){let c=new We(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Sd),h.toneMapping=Ei,h.autoClear=!1;let m=new mn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),x=new te(new Un,m),g=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Sd),g=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let _=this._cubeSize;Kc(s,v*_,y>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(x,c),h.render(t,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ls||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ad());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Kc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Xh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wd[(s-r-1)%wd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new te(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vs-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Vs;g>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vs}`);let p=[],y=0;for(let S=0;S<Vs;++S){let w=S/x,M=Math.exp(-w*w/2);p.push(M),S===0?y+=M:S<g&&(y+=2*M)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;let _=this._sizeLods[s],E=3*_*(s>v-Dr?s-v+Dr:0),T=4*(this._cubeSize-_);Kc(e,E,T,3*_,2*_),c.setRenderTarget(e),c.render(h,Xh)}};function Nx(i){let t=[],e=[],n=[],s=i,r=i-Dr+1+bd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Dr?c=bd[o-i+Dr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),v=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,w=T>2?0:-1,M=[S,w,0,S+2/3,w,0,S+2/3,w+1,0,S,w,0,S+2/3,w+1,0,S,w+1,0];y.set(M,x*m*T),v.set(f,g*m*T);let b=[T,T,T,T,T,T];_.set(b,p*m*T)}let E=new me;E.setAttribute("position",new Ae(y,x)),E.setAttribute("uv",new Ae(v,g)),E.setAttribute("faceIndex",new Ae(_,p)),t.push(E),s>Dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Td(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=Uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fx(i,t,e){let n=new Float32Array(Vs),s=new U(0,1,0);return new le({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Ad(){return new le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Ed(){return new le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function ru(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function kx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===mc||c===gc,u=c===Ls||c===Us;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new tl(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new tl(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Bx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ox(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let E=y[v+0],T=y[v+1],S=y[v+2];f.push(E,T,T,S,S,E)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let E=v+0,T=v+1,S=v+2;f.push(E,T,T,S,S,E)}}else return;let g=new(Oh(f)?fo:uo)(f,1);g.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function zx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function h(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Vx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hx(i,t,e){let n=new WeakMap,s=new De;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*E*4*h),S=new co(T,_,E,h);S.type=Yn,S.needsUpdate=!0;let w=v*4;for(let b=0;b<h;b++){let C=g[b],L=p[b],D=y[b],F=_*E*4*b;for(let V=0;V<C.count;V++){let z=V*w;d===!0&&(s.fromBufferAttribute(C,V),T[F+z+0]=s.x,T[F+z+1]=s.y,T[F+z+2]=s.z,T[F+z+3]=0),m===!0&&(s.fromBufferAttribute(L,V),T[F+z+4]=s.x,T[F+z+5]=s.y,T[F+z+6]=s.z,T[F+z+7]=0),x===!0&&(s.fromBufferAttribute(D,V),T[F+z+8]=s.x,T[F+z+9]=s.y,T[F+z+10]=s.z,T[F+z+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:S,size:new ot(_,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Gx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var qd=new ln,Cd=new Cs(1,1),$d=new co,Yd=new Ha,Zd=new mo,Rd=[],Id=[],Pd=new Float32Array(16),Dd=new Float32Array(9),Ld=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rd[s];if(r===void 0&&(r=new Float32Array(s),Rd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nl(i,t){let e=Id[t];e===void 0&&(e=new Int32Array(t),Id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function Yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Ld.set(n),i.uniformMatrix2fv(this.addr,!1,Ld),ze(e,n)}}function Zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Dd.set(n),i.uniformMatrix3fv(this.addr,!1,Dd),ze(e,n)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Pd.set(n),i.uniformMatrix4fv(this.addr,!1,Pd),ze(e,n)}}function jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function ry(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cd.compareFunction=Vo,r=Cd):r=qd,e.setTexture2D(t||r,s)}function oy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yd,s)}function ay(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Zd,s)}function cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$d,s)}function ly(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return $x;case 35674:return Yx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return jx;case 35667:case 35671:return Kx;case 35668:case 35672:return Qx;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return cy}}function hy(i,t){i.uniform1fv(this.addr,t)}function uy(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function fy(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function dy(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function py(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function my(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gy(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xy(i,t){i.uniform1iv(this.addr,t)}function yy(i,t){i.uniform2iv(this.addr,t)}function vy(i,t){i.uniform3iv(this.addr,t)}function _y(i,t){i.uniform4iv(this.addr,t)}function My(i,t){i.uniform1uiv(this.addr,t)}function by(i,t){i.uniform2uiv(this.addr,t)}function Sy(i,t){i.uniform3uiv(this.addr,t)}function wy(i,t){i.uniform4uiv(this.addr,t)}function Ty(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qd,r[o])}function Ay(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yd,r[o])}function Ey(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Zd,r[o])}function Cy(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$d,r[o])}function Ry(i){switch(i){case 5126:return hy;case 35664:return uy;case 35665:return fy;case 35666:return dy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return xy;case 35667:case 35671:return yy;case 35668:case 35672:return vy;case 35669:case 35673:return _y;case 5125:return My;case 36294:return by;case 36295:return Sy;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return Cy}}var jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ly(e.type)}},Kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ry(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function Ud(i,t){i.seq.push(t),i.map[t.id]=t}function Iy(i,t,e){let n=i.name,s=n.length;for(Jh.lastIndex=0;;){let r=Jh.exec(n),o=Jh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ud(e,l===void 0?new jh(a,i,t):new Kh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Qh(a),Ud(e,h)),e=h}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Iy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Nd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Py=37297,Dy=0;function Ly(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Fd=new $t;function Uy(i){re._getMatrix(Fd,re.workingColorSpace,i);let t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case ro:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ly(i.getShaderSource(t),o)}else return s}function Ny(i,t){let e=Uy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fy(i,t){let e;switch(t){case $f:e="Linear";break;case Yf:e="Reinhard";break;case Zf:e="Cineon";break;case Jf:e="ACESFilmic";break;case Kf:e="AgX";break;case Qf:e="Neutral";break;case jf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qc=new U;function ky(){re.getLuminanceCoefficients(Qc);let i=Qc.x.toFixed(4),t=Qc.y.toFixed(4),e=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function Oy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Go(i){return i!==""}function Bd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Od(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(i){return i.replace(Vy,Gy)}var Hy=new Map;function Gy(i,t){let e=Jt[t];if(e===void 0){let n=Hy.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tu(e)}var Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(i){return i.replace(Wy,Xy)}function Xy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function qy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Af?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===si&&(t="SHADOWMAP_TYPE_VSM"),t}function $y(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Us:t="ENVMAP_TYPE_CUBE";break;case Uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function Zy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ch:t="ENVMAP_BLENDING_MULTIPLY";break;case Xf:t="ENVMAP_BLENDING_MIX";break;case qf:t="ENVMAP_BLENDING_ADD";break}return t}function Jy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=qy(e),l=$y(e),u=Yy(e),h=Zy(e),f=Jy(e),d=By(e),m=Oy(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Go).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Go).join(`
`),p.length>0&&(p+=`
`)):(g=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),p=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Ny("linearToOutputTexel",e.outputColorSpace),ky(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Go).join(`
`)),o=tu(o),o=Bd(o,e),o=Od(o,e),a=tu(a),a=Bd(a,e),a=Od(a,e),o=zd(o),a=zd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,_=y+p+a,E=Nd(s,s.VERTEX_SHADER,v),T=Nd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(E).trim(),F=s.getShaderInfoLog(T).trim(),V=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,T);else{let G=kd(s,E,"vertex"),O=kd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+G+`
`+O)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||F==="")&&(z=!1);z&&(C.diagnostics={runnable:V,programLog:L,vertexShader:{log:D,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(E),s.deleteShader(T),w=new Lr(s,x),M=zy(s,x)}let w;this.getUniforms=function(){return w===void 0&&S(this),w};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Py)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var Ky=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nu(t),e.set(t,n)),n}},nu=class{constructor(t){this.id=Ky++,this.code=t,this.usedTimes=0}};function Qy(i,t,e,n,s,r,o){let a=new ho,c=new eu,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,C,L,D){let F=L.fog,V=D.geometry,z=M.isMeshStandardMaterial?L.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||z),O=G&&G.mapping===Uo?G.image.height:null,J=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,mt=rt!==void 0?rt.length:0,Lt=0;V.morphAttributes.position!==void 0&&(Lt=1),V.morphAttributes.normal!==void 0&&(Lt=2),V.morphAttributes.color!==void 0&&(Lt=3);let Ot,Y,at,Ct;if(J){let he=ci[J];Ot=he.vertexShader,Y=he.fragmentShader}else Ot=M.vertexShader,Y=M.fragmentShader,c.update(M),at=c.getVertexShaderID(M),Ct=c.getFragmentShaderID(M);let gt=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Yt=D.isInstancedMesh===!0,Dt=D.isBatchedMesh===!0,_e=!!M.map,se=!!M.matcap,Zt=!!G,I=!!M.aoMap,ct=!!M.lightMap,tt=!!M.bumpMap,lt=!!M.normalMap,Z=!!M.displacementMap,xt=!!M.emissiveMap,nt=!!M.metalnessMap,yt=!!M.roughnessMap,Wt=M.anisotropy>0,P=M.clearcoat>0,A=M.dispersion>0,H=M.iridescence>0,q=M.sheen>0,K=M.transmission>0,$=Wt&&!!M.anisotropyMap,At=P&&!!M.clearcoatMap,ut=P&&!!M.clearcoatNormalMap,St=P&&!!M.clearcoatRoughnessMap,Et=H&&!!M.iridescenceMap,Q=H&&!!M.iridescenceThicknessMap,vt=q&&!!M.sheenColorMap,Ft=q&&!!M.sheenRoughnessMap,Nt=!!M.specularMap,ft=!!M.specularColorMap,Ht=!!M.specularIntensityMap,N=K&&!!M.transmissionMap,dt=K&&!!M.thicknessMap,et=!!M.gradientMap,Mt=!!M.alphaMap,it=M.alphaTest>0,j=!!M.alphaHash,wt=!!M.extensions,Xt=Ei;M.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Xt=i.toneMapping);let Me={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:Ot,fragmentShader:Y,defines:M.defines,customVertexShaderID:at,customFragmentShaderID:Ct,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Dt,batchingColor:Dt&&D._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&D.instanceColor!==null,instancingMorph:Yt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ss,alphaToCoverage:!!M.alphaToCoverage,map:_e,matcap:se,envMap:Zt,envMapMode:Zt&&G.mapping,envMapCubeUVHeight:O,aoMap:I,lightMap:ct,bumpMap:tt,normalMap:lt,displacementMap:f&&Z,emissiveMap:xt,normalMapObjectSpace:lt&&M.normalMapType===sd,normalMapTangentSpace:lt&&M.normalMapType===id,metalnessMap:nt,roughnessMap:yt,anisotropy:Wt,anisotropyMap:$,clearcoat:P,clearcoatMap:At,clearcoatNormalMap:ut,clearcoatRoughnessMap:St,dispersion:A,iridescence:H,iridescenceMap:Et,iridescenceThicknessMap:Q,sheen:q,sheenColorMap:vt,sheenRoughnessMap:Ft,specularMap:Nt,specularColorMap:ft,specularIntensityMap:Ht,transmission:K,transmissionMap:N,thicknessMap:dt,gradientMap:et,opaque:M.transparent===!1&&M.blending===Ms&&M.alphaToCoverage===!1,alphaMap:Mt,alphaTest:it,alphaHash:j,combine:M.combine,mapUv:_e&&x(M.map.channel),aoMapUv:I&&x(M.aoMap.channel),lightMapUv:ct&&x(M.lightMap.channel),bumpMapUv:tt&&x(M.bumpMap.channel),normalMapUv:lt&&x(M.normalMap.channel),displacementMapUv:Z&&x(M.displacementMap.channel),emissiveMapUv:xt&&x(M.emissiveMap.channel),metalnessMapUv:nt&&x(M.metalnessMap.channel),roughnessMapUv:yt&&x(M.roughnessMap.channel),anisotropyMapUv:$&&x(M.anisotropyMap.channel),clearcoatMapUv:At&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(M.sheenRoughnessMap.channel),specularMapUv:Nt&&x(M.specularMap.channel),specularColorMapUv:ft&&x(M.specularColorMap.channel),specularIntensityMapUv:Ht&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:dt&&x(M.thicknessMap.channel),alphaMapUv:Mt&&x(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(lt||Wt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(_e||Mt),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Rt,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Lt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&re.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:xt&&M.emissiveMap.isVideoTexture===!0&&re.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===gn,flipSided:M.side===Ye,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:wt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&M.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(y(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=m[M.type],C;if(b){let L=ci[b];C=ks.clone(L.uniforms)}else C=M.uniforms;return C}function E(M,b){let C;for(let L=0,D=u.length;L<D;L++){let F=u[L];if(F.cacheKey===b){C=F,++C.usedTimes;break}}return C===void 0&&(C=new jy(i,b,M,r),u.push(C)),C}function T(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function S(M){c.remove(M)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:S,programs:u,dispose:w}}function tv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ev(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),t++,p}function a(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||ev),n.length>1&&n.sort(f||Hd),s.length>1&&s.sort(f||Hd)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function nv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Gd,i.set(n,[o])):s>=r.length?(o=new Gd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function iv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Vt};break;case"SpotLight":e={position:new U,direction:new U,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var rv=0;function ov(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function av(i){let t=new iv,e=sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new de,o=new de;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,E=0,T=0,S=0;l.sort(ov);for(let M=0,b=l.length;M<b;M++){let C=l[M],L=C.color,D=C.intensity,F=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=L.r*D,h+=L.g*D,f+=L.b*D;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],D);S++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,O=e.get(C);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=z,d++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(L).multiplyScalar(D),z.distance=F,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[x]=z;let G=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,G.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=G.matrix,C.castShadow){let O=e.get(C);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=V,_++}x++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(L).multiplyScalar(D),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=z,g++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let G=C.shadow,O=e.get(C);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=C.shadow.matrix,v++}n.point[m]=z,m++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(D),z.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[p]=z,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==d||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==y||w.numPointShadows!==v||w.numSpotShadows!==_||w.numSpotMaps!==E||w.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,w.directionalLength=d,w.pointLength=m,w.spotLength=x,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=y,w.numPointShadows=v,w.numSpotShadows=_,w.numSpotMaps=E,w.numLightProbes=S,n.version=rv++)}function c(l,u){let h=0,f=0,d=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Wd(i){let t=new av(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function cv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wd(i),t.set(s,[a])):r>=o.length?(a=new Wd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function uv(i,t,e){let n=new yo,s=new ot,r=new ot,o=new De,a=new Tr({depthPacking:nd}),c=new ja,l={},u=e.maxTextureSize,h={[bi]:Ye,[Ye]:bi,[gn]:gn},f=new le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:lv,fragmentShader:hv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new me;m.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new te(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let p=this.type;this.render=function(T,S,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ai),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==si&&this.type===si,F=p===si&&this.type!==si;for(let V=0,z=T.length;V<z;V++){let G=T[V],O=G.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let J=O.getFrameExtents();if(s.multiply(J),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,O.mapSize.y=r.y)),O.map===null||D===!0||F===!0){let mt=this.type!==si?{minFilter:pn,magFilter:pn}:{};O.map!==null&&O.map.dispose(),O.map=new Ln(s.x,s.y,mt),O.map.texture.name=G.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let rt=O.getViewportCount();for(let mt=0;mt<rt;mt++){let Lt=O.getViewport(mt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),L.viewport(o),O.updateMatrices(G,mt),n=O.getFrustum(),_(S,w,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===si&&y(O,w),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,C)};function y(T,S){let w=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ln(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(S,null,w,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(S,null,w,d,x,null)}function v(T,S,w,M){let b=null,C=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)b=C;else if(b=w.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=b.uuid,D=S.uuid,F=l[L];F===void 0&&(F={},l[L]=F);let V=F[D];V===void 0&&(V=b.clone(),F[D]=V,S.addEventListener("dispose",E)),b=V}if(b.visible=S.visible,b.wireframe=S.wireframe,M===si?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:h[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=i.properties.get(b);L.light=w}return b}function _(T,S,w,M,b){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===si)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let D=t.update(T),F=T.material;if(Array.isArray(F)){let V=D.groups;for(let z=0,G=V.length;z<G;z++){let O=V[z],J=F[O.materialIndex];if(J&&J.visible){let rt=v(T,J,M,b);T.onBeforeShadow(i,T,S,w,D,rt,O),i.renderBufferDirect(w,null,D,rt,T,O),T.onAfterShadow(i,T,S,w,D,rt,O)}}}else if(F.visible){let V=v(T,F,M,b);T.onBeforeShadow(i,T,S,w,D,V,null),i.renderBufferDirect(w,null,D,V,T,null),T.onAfterShadow(i,T,S,w,D,V,null)}}let L=T.children;for(let D=0,F=L.length;D<F;D++)_(L[D],S,w,M,b)}function E(T){T.target.removeEventListener("dispose",E);for(let w in l){let M=l[w],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var fv={[cc]:lc,[hc]:dc,[uc]:pc,[bs]:fc,[lc]:cc,[dc]:hc,[pc]:uc,[fc]:bs};function dv(i,t){function e(){let N=!1,dt=new De,et=null,Mt=new De(0,0,0,0);return{setMask:function(it){et!==it&&!N&&(i.colorMask(it,it,it,it),et=it)},setLocked:function(it){N=it},setClear:function(it,j,wt,Xt,Me){Me===!0&&(it*=Xt,j*=Xt,wt*=Xt),dt.set(it,j,wt,Xt),Mt.equals(dt)===!1&&(i.clearColor(it,j,wt,Xt),Mt.copy(dt))},reset:function(){N=!1,et=null,Mt.set(-1,0,0,0)}}}function n(){let N=!1,dt=!1,et=null,Mt=null,it=null;return{setReversed:function(j){if(dt!==j){let wt=t.get("EXT_clip_control");j?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),dt=j;let Xt=it;it=null,this.setClear(Xt)}},getReversed:function(){return dt},setTest:function(j){j?gt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(j){et!==j&&!N&&(i.depthMask(j),et=j)},setFunc:function(j){if(dt&&(j=fv[j]),Mt!==j){switch(j){case cc:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case hc:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=j}},setLocked:function(j){N=j},setClear:function(j){it!==j&&(dt&&(j=1-j),i.clearDepth(j),it=j)},reset:function(){N=!1,et=null,Mt=null,it=null,dt=!1}}}function s(){let N=!1,dt=null,et=null,Mt=null,it=null,j=null,wt=null,Xt=null,Me=null;return{setTest:function(he){N||(he?gt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(he){dt!==he&&!N&&(i.stencilMask(he),dt=he)},setFunc:function(he,Hn,mi){(et!==he||Mt!==Hn||it!==mi)&&(i.stencilFunc(he,Hn,mi),et=he,Mt=Hn,it=mi)},setOp:function(he,Hn,mi){(j!==he||wt!==Hn||Xt!==mi)&&(i.stencilOp(he,Hn,mi),j=he,wt=Hn,Xt=mi)},setLocked:function(he){N=he},setClear:function(he){Me!==he&&(i.clearStencil(he),Me=he)},reset:function(){N=!1,dt=null,et=null,Mt=null,it=null,j=null,wt=null,Xt=null,Me=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,E=null,T=null,S=new Vt(0,0,0),w=0,M=!1,b=null,C=null,L=null,D=null,F=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,G=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=G>=2);let J=null,rt={},mt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),Ot=new De().fromArray(mt),Y=new De().fromArray(Lt);function at(N,dt,et,Mt){let it=new Uint8Array(4),j=i.createTexture();i.bindTexture(N,j),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<et;wt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(dt+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return j}let Ct={};Ct[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(bs),tt(!1),lt(wh),gt(i.CULL_FACE),I(Ai);function gt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Rt(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Yt(N,dt){return h[N]!==dt?(i.bindFramebuffer(N,dt),h[N]=dt,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=dt),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Dt(N,dt){let et=d,Mt=!1;if(N){et=f.get(dt),et===void 0&&(et=[],f.set(dt,et));let it=N.textures;if(et.length!==it.length||et[0]!==i.COLOR_ATTACHMENT0){for(let j=0,wt=it.length;j<wt;j++)et[j]=i.COLOR_ATTACHMENT0+j;et.length=it.length,Mt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(et)}function _e(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let se={[Yi]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};se[If]=i.MIN,se[Pf]=i.MAX;let Zt={[Df]:i.ZERO,[Lf]:i.ONE,[Uf]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[zf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[Of]:i.ONE_MINUS_DST_COLOR,[kf]:i.ONE_MINUS_DST_ALPHA,[Vf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[Wf]:i.ONE_MINUS_CONSTANT_ALPHA};function I(N,dt,et,Mt,it,j,wt,Xt,Me,he){if(N===Ai){x===!0&&(Rt(i.BLEND),x=!1);return}if(x===!1&&(gt(i.BLEND),x=!0),N!==Ef){if(N!==g||he!==M){if((p!==Yi||_!==Yi)&&(i.blendEquation(i.FUNC_ADD),p=Yi,_=Yi),he)switch(N){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,v=null,E=null,T=null,S.set(0,0,0),w=0,g=N,M=he}return}it=it||dt,j=j||et,wt=wt||Mt,(dt!==p||it!==_)&&(i.blendEquationSeparate(se[dt],se[it]),p=dt,_=it),(et!==y||Mt!==v||j!==E||wt!==T)&&(i.blendFuncSeparate(Zt[et],Zt[Mt],Zt[j],Zt[wt]),y=et,v=Mt,E=j,T=wt),(Xt.equals(S)===!1||Me!==w)&&(i.blendColor(Xt.r,Xt.g,Xt.b,Me),S.copy(Xt),w=Me),g=N,M=!1}function ct(N,dt){N.side===gn?Rt(i.CULL_FACE):gt(i.CULL_FACE);let et=N.side===Ye;dt&&(et=!et),tt(et),N.blending===Ms&&N.transparent===!1?I(Ai):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Mt=N.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),xt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function lt(N){N!==wf?(gt(i.CULL_FACE),N!==C&&(N===wh?i.cullFace(i.BACK):N===Tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),C=N}function Z(N){N!==L&&(z&&i.lineWidth(N),L=N)}function xt(N,dt,et){N?(gt(i.POLYGON_OFFSET_FILL),(D!==dt||F!==et)&&(i.polygonOffset(dt,et),D=dt,F=et)):Rt(i.POLYGON_OFFSET_FILL)}function nt(N){N?gt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function yt(N){N===void 0&&(N=i.TEXTURE0+V-1),J!==N&&(i.activeTexture(N),J=N)}function Wt(N,dt,et){et===void 0&&(J===null?et=i.TEXTURE0+V-1:et=J);let Mt=rt[et];Mt===void 0&&(Mt={type:void 0,texture:void 0},rt[et]=Mt),(Mt.type!==N||Mt.texture!==dt)&&(J!==et&&(i.activeTexture(et),J=et),i.bindTexture(N,dt||Ct[N]),Mt.type=N,Mt.texture=dt)}function P(){let N=rt[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(N){Ot.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ot.copy(N))}function Ft(N){Y.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function Nt(N,dt){let et=l.get(dt);et===void 0&&(et=new WeakMap,l.set(dt,et));let Mt=et.get(N);Mt===void 0&&(Mt=i.getUniformBlockIndex(dt,N.name),et.set(N,Mt))}function ft(N,dt){let Mt=l.get(dt).get(N);c.get(dt)!==Mt&&(i.uniformBlockBinding(dt,Mt,N.__bindingPointIndex),c.set(dt,Mt))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},J=null,rt={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,E=null,T=null,S=new Vt(0,0,0),w=0,M=!1,b=null,C=null,L=null,D=null,F=null,Ot.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Rt,bindFramebuffer:Yt,drawBuffers:Dt,useProgram:_e,setBlending:I,setMaterial:ct,setFlipSided:tt,setCullFace:lt,setLineWidth:Z,setPolygonOffset:xt,setScissorTest:nt,activeTexture:yt,bindTexture:Wt,unbindTexture:P,compressedTexImage2D:A,compressedTexImage3D:H,texImage2D:Et,texImage3D:Q,updateUBOMapping:Nt,uniformBlockBinding:ft,texStorage2D:ut,texStorage3D:St,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:$,compressedTexSubImage3D:At,scissor:vt,viewport:Ft,reset:Ht}}function pv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,A){return d?new OffscreenCanvas(P,A):ao("canvas")}function x(P,A,H){let q=1,K=Wt(P);if((K.width>H||K.height>H)&&(q=H/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(q*K.width),At=Math.floor(q*K.height);h===void 0&&(h=m($,At));let ut=A?m($,At):h;return ut.width=$,ut.height=At,ut.getContext("2d").drawImage(P,0,0,$,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+$+"x"+At+")."),ut}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,A,H,q,K=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=A;if(A===i.RED&&(H===i.FLOAT&&($=i.R32F),H===i.HALF_FLOAT&&($=i.R16F),H===i.UNSIGNED_BYTE&&($=i.R8)),A===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.R8UI),H===i.UNSIGNED_SHORT&&($=i.R16UI),H===i.UNSIGNED_INT&&($=i.R32UI),H===i.BYTE&&($=i.R8I),H===i.SHORT&&($=i.R16I),H===i.INT&&($=i.R32I)),A===i.RG&&(H===i.FLOAT&&($=i.RG32F),H===i.HALF_FLOAT&&($=i.RG16F),H===i.UNSIGNED_BYTE&&($=i.RG8)),A===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RG8UI),H===i.UNSIGNED_SHORT&&($=i.RG16UI),H===i.UNSIGNED_INT&&($=i.RG32UI),H===i.BYTE&&($=i.RG8I),H===i.SHORT&&($=i.RG16I),H===i.INT&&($=i.RG32I)),A===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGB8UI),H===i.UNSIGNED_SHORT&&($=i.RGB16UI),H===i.UNSIGNED_INT&&($=i.RGB32UI),H===i.BYTE&&($=i.RGB8I),H===i.SHORT&&($=i.RGB16I),H===i.INT&&($=i.RGB32I)),A===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGBA8UI),H===i.UNSIGNED_SHORT&&($=i.RGBA16UI),H===i.UNSIGNED_INT&&($=i.RGBA32UI),H===i.BYTE&&($=i.RGBA8I),H===i.SHORT&&($=i.RGBA16I),H===i.INT&&($=i.RGBA32I)),A===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),A===i.RGBA){let At=K?ro:re.getTransfer(q);H===i.FLOAT&&($=i.RGBA32F),H===i.HALF_FLOAT&&($=i.RGBA16F),H===i.UNSIGNED_BYTE&&($=At===ue?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(P,A){let H;return P?A===null||A===ai||A===Rr?H=i.DEPTH24_STENCIL8:A===Yn?H=i.DEPTH32F_STENCIL8:A===Er&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ai||A===Rr?H=i.DEPTH_COMPONENT24:A===Yn?H=i.DEPTH_COMPONENT32F:A===Er&&(H=i.DEPTH_COMPONENT16),H}function E(P,A){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==tn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function T(P){let A=P.target;A.removeEventListener("dispose",T),w(A),A.isVideoTexture&&u.delete(A)}function S(P){let A=P.target;A.removeEventListener("dispose",S),b(A)}function w(P){let A=n.get(P);if(A.__webglInit===void 0)return;let H=P.source,q=f.get(H);if(q){let K=q[A.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(P),Object.keys(q).length===0&&f.delete(H)}n.remove(P)}function M(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let H=P.source,q=f.get(H);delete q[A.__cacheKey],o.memory.textures--}function b(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(A.__webglFramebuffer[q]))for(let K=0;K<A.__webglFramebuffer[q].length;K++)i.deleteFramebuffer(A.__webglFramebuffer[q][K]);else i.deleteFramebuffer(A.__webglFramebuffer[q]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[q])}else{if(Array.isArray(A.__webglFramebuffer))for(let q=0;q<A.__webglFramebuffer.length;q++)i.deleteFramebuffer(A.__webglFramebuffer[q]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let q=0;q<A.__webglColorRenderbuffer.length;q++)A.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[q]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=P.textures;for(let q=0,K=H.length;q<K;q++){let $=n.get(H[q]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(H[q])}n.remove(P)}let C=0;function L(){C=0}function D(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function F(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function V(P,A){let H=n.get(P);if(P.isVideoTexture&&nt(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){let q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(H,P,A);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+A)}function z(P,A){let H=n.get(P);if(P.version>0&&H.__version!==P.version){Ct(H,P,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+A)}function G(P,A){let H=n.get(P);if(P.version>0&&H.__version!==P.version){Ct(H,P,A);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+A)}function O(P,A){let H=n.get(P);if(P.version>0&&H.__version!==P.version){gt(H,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+A)}let J={[xr]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},rt={[pn]:i.NEAREST,[td]:i.NEAREST_MIPMAP_NEAREST,[No]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[xc]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},mt={[rd]:i.NEVER,[ud]:i.ALWAYS,[od]:i.LESS,[Vo]:i.LEQUAL,[ad]:i.EQUAL,[hd]:i.GEQUAL,[cd]:i.GREATER,[ld]:i.NOTEQUAL};function Lt(P,A){if(A.type===Yn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===tn||A.magFilter===xc||A.magFilter===No||A.magFilter===ri||A.minFilter===tn||A.minFilter===xc||A.minFilter===No||A.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,J[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,J[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,J[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,rt[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,rt[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,mt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===pn||A.minFilter!==No&&A.minFilter!==ri||A.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ot(P,A){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",T));let q=A.source,K=f.get(q);K===void 0&&(K={},f.set(q,K));let $=F(A);if($!==P.__cacheKey){K[$]===void 0&&(K[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),K[$].usedTimes++;let At=K[P.__cacheKey];At!==void 0&&(K[P.__cacheKey].usedTimes--,At.usedTimes===0&&M(A)),P.__cacheKey=$,P.__webglTexture=K[$].texture}return H}function Y(P,A,H){return Math.floor(Math.floor(P/H)/A)}function at(P,A,H,q){let $=P.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,H,q,A.data);else{$.sort((Q,vt)=>Q.start-vt.start);let At=0;for(let Q=1;Q<$.length;Q++){let vt=$[At],Ft=$[Q],Nt=vt.start+vt.count,ft=Y(Ft.start,A.width,4),Ht=Y(vt.start,A.width,4);Ft.start<=Nt+1&&ft===Ht&&Y(Ft.start+Ft.count-1,A.width,4)===ft?vt.count=Math.max(vt.count,Ft.start+Ft.count-vt.start):(++At,$[At]=Ft)}$.length=At+1;let ut=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Q=0,vt=$.length;Q<vt;Q++){let Ft=$[Q],Nt=Math.floor(Ft.start/4),ft=Math.ceil(Ft.count/4),Ht=Nt%A.width,N=Math.floor(Nt/A.width),dt=ft,et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Ht,N,dt,et,H,q,A.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function Ct(P,A,H){let q=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(q=i.TEXTURE_3D);let K=Ot(P,A),$=A.source;e.bindTexture(q,P.__webglTexture,i.TEXTURE0+H);let At=n.get($);if($.version!==At.__version||K===!0){e.activeTexture(i.TEXTURE0+H);let ut=re.getPrimaries(re.workingColorSpace),St=A.colorSpace===Ci?null:re.getPrimaries(A.colorSpace),Et=A.colorSpace===Ci||ut===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Q=x(A.image,!1,s.maxTextureSize);Q=yt(A,Q);let vt=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type),Nt=v(A.internalFormat,vt,Ft,A.colorSpace,A.isVideoTexture);Lt(q,A);let ft,Ht=A.mipmaps,N=A.isVideoTexture!==!0,dt=At.__version===void 0||K===!0,et=$.dataReady,Mt=E(A,Q);if(A.isDepthTexture)Nt=_(A.format===Ir,A.type),dt&&(N?e.texStorage2D(i.TEXTURE_2D,1,Nt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Nt,Q.width,Q.height,0,vt,Ft,null));else if(A.isDataTexture)if(Ht.length>0){N&&dt&&e.texStorage2D(i.TEXTURE_2D,Mt,Nt,Ht[0].width,Ht[0].height);for(let it=0,j=Ht.length;it<j;it++)ft=Ht[it],N?et&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ft.width,ft.height,vt,Ft,ft.data):e.texImage2D(i.TEXTURE_2D,it,Nt,ft.width,ft.height,0,vt,Ft,ft.data);A.generateMipmaps=!1}else N?(dt&&e.texStorage2D(i.TEXTURE_2D,Mt,Nt,Q.width,Q.height),et&&at(A,Q,vt,Ft)):e.texImage2D(i.TEXTURE_2D,0,Nt,Q.width,Q.height,0,vt,Ft,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){N&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Nt,Ht[0].width,Ht[0].height,Q.depth);for(let it=0,j=Ht.length;it<j;it++)if(ft=Ht[it],A.format!==Fn)if(vt!==null)if(N){if(et)if(A.layerUpdates.size>0){let wt=Wh(ft.width,ft.height,A.format,A.type);for(let Xt of A.layerUpdates){let Me=ft.data.subarray(Xt*wt/ft.data.BYTES_PER_ELEMENT,(Xt+1)*wt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Xt,ft.width,ft.height,1,vt,Me)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,ft.width,ft.height,Q.depth,vt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Nt,ft.width,ft.height,Q.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,ft.width,ft.height,Q.depth,vt,Ft,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Nt,ft.width,ft.height,Q.depth,0,vt,Ft,ft.data)}else{N&&dt&&e.texStorage2D(i.TEXTURE_2D,Mt,Nt,Ht[0].width,Ht[0].height);for(let it=0,j=Ht.length;it<j;it++)ft=Ht[it],A.format!==Fn?vt!==null?N?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,ft.width,ft.height,vt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Nt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?et&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ft.width,ft.height,vt,Ft,ft.data):e.texImage2D(i.TEXTURE_2D,it,Nt,ft.width,ft.height,0,vt,Ft,ft.data)}else if(A.isDataArrayTexture)if(N){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Nt,Q.width,Q.height,Q.depth),et)if(A.layerUpdates.size>0){let it=Wh(Q.width,Q.height,A.format,A.type);for(let j of A.layerUpdates){let wt=Q.data.subarray(j*it/Q.data.BYTES_PER_ELEMENT,(j+1)*it/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,Q.width,Q.height,1,vt,Ft,wt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,vt,Ft,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,Q.width,Q.height,Q.depth,0,vt,Ft,Q.data);else if(A.isData3DTexture)N?(dt&&e.texStorage3D(i.TEXTURE_3D,Mt,Nt,Q.width,Q.height,Q.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,vt,Ft,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,Q.width,Q.height,Q.depth,0,vt,Ft,Q.data);else if(A.isFramebufferTexture){if(dt)if(N)e.texStorage2D(i.TEXTURE_2D,Mt,Nt,Q.width,Q.height);else{let it=Q.width,j=Q.height;for(let wt=0;wt<Mt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Nt,it,j,0,vt,Ft,null),it>>=1,j>>=1}}else if(Ht.length>0){if(N&&dt){let it=Wt(Ht[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Nt,it.width,it.height)}for(let it=0,j=Ht.length;it<j;it++)ft=Ht[it],N?et&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,vt,Ft,ft):e.texImage2D(i.TEXTURE_2D,it,Nt,vt,Ft,ft);A.generateMipmaps=!1}else if(N){if(dt){let it=Wt(Q);e.texStorage2D(i.TEXTURE_2D,Mt,Nt,it.width,it.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ft,Q)}else e.texImage2D(i.TEXTURE_2D,0,Nt,vt,Ft,Q);g(A)&&p(q),At.__version=$.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function gt(P,A,H){if(A.image.length!==6)return;let q=Ot(P,A),K=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);let $=n.get(K);if(K.version!==$.__version||q===!0){e.activeTexture(i.TEXTURE0+H);let At=re.getPrimaries(re.workingColorSpace),ut=A.colorSpace===Ci?null:re.getPrimaries(A.colorSpace),St=A.colorSpace===Ci||At===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Et=A.isCompressedTexture||A.image[0].isCompressedTexture,Q=A.image[0]&&A.image[0].isDataTexture,vt=[];for(let j=0;j<6;j++)!Et&&!Q?vt[j]=x(A.image[j],!0,s.maxCubemapSize):vt[j]=Q?A.image[j].image:A.image[j],vt[j]=yt(A,vt[j]);let Ft=vt[0],Nt=r.convert(A.format,A.colorSpace),ft=r.convert(A.type),Ht=v(A.internalFormat,Nt,ft,A.colorSpace),N=A.isVideoTexture!==!0,dt=$.__version===void 0||q===!0,et=K.dataReady,Mt=E(A,Ft);Lt(i.TEXTURE_CUBE_MAP,A);let it;if(Et){N&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Ht,Ft.width,Ft.height);for(let j=0;j<6;j++){it=vt[j].mipmaps;for(let wt=0;wt<it.length;wt++){let Xt=it[wt];A.format!==Fn?Nt!==null?N?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt,0,0,Xt.width,Xt.height,Nt,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt,Ht,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt,0,0,Xt.width,Xt.height,Nt,ft,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt,Ht,Xt.width,Xt.height,0,Nt,ft,Xt.data)}}}else{if(it=A.mipmaps,N&&dt){it.length>0&&Mt++;let j=Wt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Ht,j.width,j.height)}for(let j=0;j<6;j++)if(Q){N?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,vt[j].width,vt[j].height,Nt,ft,vt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,vt[j].width,vt[j].height,0,Nt,ft,vt[j].data);for(let wt=0;wt<it.length;wt++){let Me=it[wt].image[j].image;N?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt+1,0,0,Me.width,Me.height,Nt,ft,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt+1,Ht,Me.width,Me.height,0,Nt,ft,Me.data)}}else{N?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Nt,ft,vt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,Nt,ft,vt[j]);for(let wt=0;wt<it.length;wt++){let Xt=it[wt];N?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt+1,0,0,Nt,ft,Xt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,wt+1,Ht,Nt,ft,Xt.image[j])}}}g(A)&&p(i.TEXTURE_CUBE_MAP),$.__version=K.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Rt(P,A,H,q,K,$){let At=r.convert(H.format,H.colorSpace),ut=r.convert(H.type),St=v(H.internalFormat,At,ut,H.colorSpace),Et=n.get(A),Q=n.get(H);if(Q.__renderTarget=A,!Et.__hasExternalTextures){let vt=Math.max(1,A.width>>$),Ft=Math.max(1,A.height>>$);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,$,St,vt,Ft,A.depth,0,At,ut,null):e.texImage2D(K,$,St,vt,Ft,0,At,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),xt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,K,Q.__webglTexture,0,Z(A)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,K,Q.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(P,A,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let q=A.depthTexture,K=q&&q.isDepthTexture?q.type:null,$=_(A.stencilBuffer,K),At=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Z(A);xt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,$,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,$,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,$,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,P)}else{let q=A.textures;for(let K=0;K<q.length;K++){let $=q[K],At=r.convert($.format,$.colorSpace),ut=r.convert($.type),St=v($.internalFormat,At,ut,$.colorSpace),Et=Z(A);H&&xt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,St,A.width,A.height):xt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,St,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,St,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(A.depthTexture);q.__renderTarget=A,(!q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);let K=q.__webglTexture,$=Z(A);if(A.depthTexture.format===yr)xt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(A.depthTexture.format===Ir)xt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function _e(P){let A=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let q=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),q){let K=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),A.__depthDisposeCallback=K}A.__boundDepthTexture=q}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let q=P.texture.mipmaps;q&&q.length>0?Dt(A.__webglFramebuffer[0],P):Dt(A.__webglFramebuffer,P)}else if(H){A.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[q]),A.__webglDepthbuffer[q]===void 0)A.__webglDepthbuffer[q]=i.createRenderbuffer(),Yt(A.__webglDepthbuffer[q],P,!1);else{let K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,$)}}else{let q=P.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Yt(A.__webglDepthbuffer,P,!1);else{let K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(P,A,H){let q=n.get(P);A!==void 0&&Rt(q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&_e(P)}function Zt(P){let A=P.texture,H=n.get(P),q=n.get(A);P.addEventListener("dispose",S);let K=P.textures,$=P.isWebGLCubeRenderTarget===!0,At=K.length>1;if(At||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=A.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let St=0;St<A.mipmaps.length;St++)H.__webglFramebuffer[ut][St]=i.createFramebuffer()}else H.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<A.mipmaps.length;ut++)H.__webglFramebuffer[ut]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(At)for(let ut=0,St=K.length;ut<St;ut++){let Et=n.get(K[ut]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&xt(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ut=0;ut<K.length;ut++){let St=K[ut];H.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ut]);let Et=r.convert(St.format,St.colorSpace),Q=r.convert(St.type),vt=v(St.internalFormat,Et,Q,St.colorSpace,P.isXRRenderTarget===!0),Ft=Z(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,vt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,H.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,A);for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0)for(let St=0;St<A.mipmaps.length;St++)Rt(H.__webglFramebuffer[ut][St],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,St);else Rt(H.__webglFramebuffer[ut],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ut=0,St=K.length;ut<St;ut++){let Et=K[ut],Q=n.get(Et);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Lt(i.TEXTURE_2D,Et),Rt(H.__webglFramebuffer,P,Et,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),g(Et)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,q.__webglTexture),Lt(ut,A),A.mipmaps&&A.mipmaps.length>0)for(let St=0;St<A.mipmaps.length;St++)Rt(H.__webglFramebuffer[St],P,A,i.COLOR_ATTACHMENT0,ut,St);else Rt(H.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,ut,0);g(A)&&p(ut),e.unbindTexture()}P.depthBuffer&&_e(P)}function I(P){let A=P.textures;for(let H=0,q=A.length;H<q;H++){let K=A[H];if(g(K)){let $=y(P),At=n.get(K).__webglTexture;e.bindTexture($,At),p($),e.unbindTexture()}}}let ct=[],tt=[];function lt(P){if(P.samples>0){if(xt(P)===!1){let A=P.textures,H=P.width,q=P.height,K=i.COLOR_BUFFER_BIT,$=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(P),ut=A.length>1;if(ut)for(let Et=0;Et<A.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let St=P.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Et=0;Et<A.length;Et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let Q=n.get(A[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,H,q,0,0,H,q,K,i.NEAREST),c===!0&&(ct.length=0,tt.length=0,ct.push(i.COLOR_ATTACHMENT0+Et),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ct.push($),tt.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Et=0;Et<A.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let Q=n.get(A[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Z(P){return Math.min(s.maxSamples,P.samples)}function xt(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function nt(P){let A=o.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function yt(P,A){let H=P.colorSpace,q=P.format,K=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Ss&&H!==Ci&&(re.getTransfer(H)===ue?(q!==Fn||K!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function Wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=se,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=xt}function mv(i,t){function e(n,s=Ci){let r,o=re.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.BYTE;if(n===Ph)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===yc)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Uh)return i.RGB;if(n===Fn)return i.RGBA;if(n===yr)return i.DEPTH_COMPONENT;if(n===Ir)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===Fo||n===ko||n===Bo||n===Oo)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Ac||n===Ec||n===Cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Ic||n===Pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Ic)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Lc||n===Uc||n===Nc||n===Fc||n===kc||n===Bc||n===Oc||n===zc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===qc||n===$c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===Yc||n===Zc||n===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ln,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new le({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends Si{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,x=new iu,g=e.getContextAttributes(),p=null,y=null,v=[],_=[],E=new ot,T=null,S=new We;S.viewport=new De;let w=new We;w.viewport=new De;let M=[S,w],b=new ac,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=v[Y];return at===void 0&&(at=new Mr,v[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=v[Y];return at===void 0&&(at=new Mr,v[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=v[Y];return at===void 0&&(at=new Mr,v[Y]=at),at.getHandSpace()};function D(Y){let at=_.indexOf(Y.inputSource);if(at===-1)return;let Ct=v[at];Ct!==void 0&&(Ct.update(Y.inputSource,Y.frame,l||o),Ct.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<v.length;Y++){let at=_[Y];at!==null&&(_[Y]=null,v[Y].disconnect(at))}C=null,L=null,x.reset(),t.setRenderTarget(p),d=null,f=null,h=null,s=null,y=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,gt=null,Rt=null;g.depth&&(Rt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=g.stencil?Ir:yr,gt=g.stencil?Rr:ai);let Yt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ln(f.textureWidth,f.textureHeight,{format:Fn,type:oi,depthTexture:new Cs(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ct={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ln(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(Y){for(let at=0;at<Y.removed.length;at++){let Ct=Y.removed[at],gt=_.indexOf(Ct);gt>=0&&(_[gt]=null,v[gt].disconnect(Ct))}for(let at=0;at<Y.added.length;at++){let Ct=Y.added[at],gt=_.indexOf(Ct);if(gt===-1){for(let Yt=0;Yt<v.length;Yt++)if(Yt>=_.length){_.push(Ct),gt=Yt;break}else if(_[Yt]===null){_[Yt]=Ct,gt=Yt;break}if(gt===-1)break}let Rt=v[gt];Rt&&Rt.connect(Ct)}}let z=new U,G=new U;function O(Y,at,Ct){z.setFromMatrixPosition(at.matrixWorld),G.setFromMatrixPosition(Ct.matrixWorld);let gt=z.distanceTo(G),Rt=at.projectionMatrix.elements,Yt=Ct.projectionMatrix.elements,Dt=Rt[14]/(Rt[10]-1),_e=Rt[14]/(Rt[10]+1),se=(Rt[9]+1)/Rt[5],Zt=(Rt[9]-1)/Rt[5],I=(Rt[8]-1)/Rt[0],ct=(Yt[8]+1)/Yt[0],tt=Dt*I,lt=Dt*ct,Z=gt/(-I+ct),xt=Z*-I;if(at.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(xt),Y.translateZ(Z),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Rt[10]===-1)Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let nt=Dt+Z,yt=_e+Z,Wt=tt-xt,P=lt+(gt-xt),A=se*_e/yt*nt,H=Zt*_e/yt*nt;Y.projectionMatrix.makePerspective(Wt,P,A,H,nt,yt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let at=Y.near,Ct=Y.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(Ct=x.depthFar)),b.near=w.near=S.near=at,b.far=w.far=S.far=Ct,(C!==b.near||L!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,L=b.far),S.layers.mask=Y.layers.mask|2,w.layers.mask=Y.layers.mask|4,b.layers.mask=S.layers.mask|w.layers.mask;let gt=Y.parent,Rt=b.cameras;J(b,gt);for(let Yt=0;Yt<Rt.length;Yt++)J(Rt[Yt],gt);Rt.length===2?O(b,S,w):b.projectionMatrix.copy(S.projectionMatrix),rt(Y,b,gt)};function rt(Y,at,Ct){Ct===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(Ct.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=vr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let mt=null;function Lt(Y,at){if(u=at.getViewerPose(l||o),m=at,u!==null){let Ct=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let gt=!1;Ct.length!==b.cameras.length&&(b.cameras.length=0,gt=!0);for(let Dt=0;Dt<Ct.length;Dt++){let _e=Ct[Dt],se=null;if(d!==null)se=d.getViewport(_e);else{let I=h.getViewSubImage(f,_e);se=I.viewport,Dt===0&&(t.setRenderTargetTextures(y,I.colorTexture,I.depthStencilTexture),t.setRenderTarget(y))}let Zt=M[Dt];Zt===void 0&&(Zt=new We,Zt.layers.enable(Dt),Zt.viewport=new De,M[Dt]=Zt),Zt.matrix.fromArray(_e.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(_e.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(se.x,se.y,se.width,se.height),Dt===0&&(b.matrix.copy(Zt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),gt===!0&&b.cameras.push(Zt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let Dt=h.getDepthInformation(Ct[0]);Dt&&Dt.isValid&&Dt.texture&&x.init(t,Dt,s.renderState)}}for(let Ct=0;Ct<v.length;Ct++){let gt=_[Ct],Rt=v[Ct];gt!==null&&Rt!==void 0&&Rt.update(gt,at,l||o)}mt&&mt(Y,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}let Ot=new Xd;Ot.setAnimationLoop(Lt),this.setAnimationLoop=function(Y){mt=Y},this.dispose=function(){}}},Os=new ni,yv=new de;function vv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,zh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ye&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ye&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,Os.copy(_),Os.x*=-1,Os.y*=-1,Os.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),g.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(Os)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _v(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(m(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",g));let E=v.program;n.updateUBOMapping(y,E);let T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function u(y){let v=h();y.__bindingPointIndex=v;let _=i.createBuffer(),E=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,S=_.length;T<S;T++){let w=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,b=w.length;M<b;M++){let C=w[M];if(d(C,T,M,E)===!0){let L=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],F=0;for(let V=0;V<D.length;V++){let z=D[V],G=x(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,L+F,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,_,E){let T=y.value,S=v+"_"+_;if(E[S]===void 0)return typeof T=="number"||typeof T=="boolean"?E[S]=T:E[S]=T.clone(),!0;{let w=E[S];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return E[S]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function m(y){let v=y.uniforms,_=0,E=16;for(let S=0,w=v.length;S<w;S++){let M=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,C=M.length;b<C;b++){let L=M[b],D=Array.isArray(L.value)?L.value:[L.value];for(let F=0,V=D.length;F<V;F++){let z=D[F],G=x(z),O=_%E,J=O%G.boundary,rt=O+J;_+=J,rt!==0&&E-rt<G.storage&&(_+=E-rt),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=G.storage}}}let T=_%E;return T>0&&(_+=E-T),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var el=class{constructor(t={}){let{canvas:e=fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Qe;let T=0,S=0,w=null,M=-1,b=null,C=new De,L=new De,D=null,F=new Vt(0),V=0,z=e.width,G=e.height,O=1,J=null,rt=null,mt=new De(0,0,z,G),Lt=new De(0,0,z,G),Ot=!1,Y=new yo,at=!1,Ct=!1,gt=new de,Rt=new de,Yt=new U,Dt=new De,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Zt(){return w===null?O:1}let I=n;function ct(R,k){return e.getContext(R,k)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"178"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",it,!1),e.addEventListener("webglcontextcreationerror",j,!1),I===null){let k="webgl2";if(I=ct(k,R),I===null)throw ct(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let tt,lt,Z,xt,nt,yt,Wt,P,A,H,q,K,$,At,ut,St,Et,Q,vt,Ft,Nt,ft,Ht,N;function dt(){tt=new Bx(I),tt.init(),ft=new mv(I,tt),lt=new Px(I,tt,t,ft),Z=new dv(I,tt),lt.reverseDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),xt=new Vx(I),nt=new tv,yt=new pv(I,tt,Z,nt,lt,ft,xt),Wt=new Lx(_),P=new kx(_),A=new $0(I),Ht=new Rx(I,A),H=new Ox(I,A,xt,Ht),q=new Gx(I,H,A,xt),vt=new Hx(I,lt,yt),St=new Dx(nt),K=new Qy(_,Wt,P,tt,lt,Ht,St),$=new vv(_,nt),At=new nv,ut=new cv(tt),Q=new Cx(_,Wt,P,Z,q,d,c),Et=new uv(_,q,lt),N=new _v(I,xt,lt,Z),Ft=new Ix(I,tt,xt),Nt=new zx(I,tt,xt),xt.programs=K.programs,_.capabilities=lt,_.extensions=tt,_.properties=nt,_.renderLists=At,_.shadowMap=Et,_.state=Z,_.info=xt}dt();let et=new su(_,I);this.xr=et,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let R=tt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=tt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(z,G,!1))},this.getSize=function(R){return R.set(z,G)},this.setSize=function(R,k,W=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,G=k,e.width=Math.floor(R*O),e.height=Math.floor(k*O),W===!0&&(e.style.width=R+"px",e.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(z*O,G*O).floor()},this.setDrawingBufferSize=function(R,k,W){z=R,G=k,O=W,e.width=Math.floor(R*W),e.height=Math.floor(k*W),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(mt)},this.setViewport=function(R,k,W,X){R.isVector4?mt.set(R.x,R.y,R.z,R.w):mt.set(R,k,W,X),Z.viewport(C.copy(mt).multiplyScalar(O).round())},this.getScissor=function(R){return R.copy(Lt)},this.setScissor=function(R,k,W,X){R.isVector4?Lt.set(R.x,R.y,R.z,R.w):Lt.set(R,k,W,X),Z.scissor(L.copy(Lt).multiplyScalar(O).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(R){Z.setScissorTest(Ot=R)},this.setOpaqueSort=function(R){J=R},this.setTransparentSort=function(R){rt=R},this.getClearColor=function(R){return R.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,W=!0){let X=0;if(R){let B=!1;if(w!==null){let st=w.texture.format;B=st===wc||st===Sc||st===bc}if(B){let st=w.texture.type,pt=st===oi||st===ai||st===Er||st===Rr||st===vc||st===_c,Tt=Q.getClearColor(),_t=Q.getClearAlpha(),kt=Tt.r,zt=Tt.g,Pt=Tt.b;pt?(m[0]=kt,m[1]=zt,m[2]=Pt,m[3]=_t,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=kt,x[1]=zt,x[2]=Pt,x[3]=_t,I.clearBufferiv(I.COLOR,0,x))}else X|=I.COLOR_BUFFER_BIT}k&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",j,!1),Q.dispose(),At.dispose(),ut.dispose(),nt.dispose(),Wt.dispose(),P.dispose(),q.dispose(),Ht.dispose(),N.dispose(),K.dispose(),et.dispose(),et.removeEventListener("sessionstart",Wu),et.removeEventListener("sessionend",Xu),ds.stop()};function Mt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function it(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=xt.autoReset,k=Et.enabled,W=Et.autoUpdate,X=Et.needsUpdate,B=Et.type;dt(),xt.autoReset=R,Et.enabled=k,Et.autoUpdate=W,Et.needsUpdate=X,Et.type=B}function j(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function wt(R){let k=R.target;k.removeEventListener("dispose",wt),Xt(k)}function Xt(R){Me(R),nt.remove(R)}function Me(R){let k=nt.get(R).programs;k!==void 0&&(k.forEach(function(W){K.releaseProgram(W)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,W,X,B,st){k===null&&(k=_e);let pt=B.isMesh&&B.matrixWorld.determinant()<0,Tt=xm(R,k,W,X,B);Z.setMaterial(X,pt);let _t=W.index,kt=1;if(X.wireframe===!0){if(_t=H.getWireframeAttribute(W),_t===void 0)return;kt=2}let zt=W.drawRange,Pt=W.attributes.position,Qt=zt.start*kt,fe=(zt.start+zt.count)*kt;st!==null&&(Qt=Math.max(Qt,st.start*kt),fe=Math.min(fe,(st.start+st.count)*kt)),_t!==null?(Qt=Math.max(Qt,0),fe=Math.min(fe,_t.count)):Pt!=null&&(Qt=Math.max(Qt,0),fe=Math.min(fe,Pt.count));let Pe=fe-Qt;if(Pe<0||Pe===1/0)return;Ht.setup(B,X,Tt,W,_t);let be,pe=Ft;if(_t!==null&&(be=A.get(_t),pe=Nt,pe.setIndex(be)),B.isMesh)X.wireframe===!0?(Z.setLineWidth(X.wireframeLinewidth*Zt()),pe.setMode(I.LINES)):pe.setMode(I.TRIANGLES);else if(B.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),Z.setLineWidth(Ut*Zt()),B.isLineSegments?pe.setMode(I.LINES):B.isLineLoop?pe.setMode(I.LINE_LOOP):pe.setMode(I.LINE_STRIP)}else B.isPoints?pe.setMode(I.POINTS):B.isSprite&&pe.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))pe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ut=B._multiDrawStarts,Ee=B._multiDrawCounts,ae=B._multiDrawCount,vn=_t?A.get(_t).bytesPerElement:1,er=nt.get(X).currentProgram.getUniforms();for(let _n=0;_n<ae;_n++)er.setValue(I,"_gl_DrawID",_n),pe.render(Ut[_n]/vn,Ee[_n])}else if(B.isInstancedMesh)pe.renderInstances(Qt,Pe,B.count);else if(W.isInstancedBufferGeometry){let Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,Ut);pe.renderInstances(Qt,Pe,Ee)}else pe.render(Qt,Pe)};function he(R,k,W){R.transparent===!0&&R.side===gn&&R.forceSinglePass===!1?(R.side=Ye,R.needsUpdate=!0,ha(R,k,W),R.side=bi,R.needsUpdate=!0,ha(R,k,W),R.side=gn):ha(R,k,W)}this.compile=function(R,k,W=null){W===null&&(W=R),p=ut.get(W),p.init(k),v.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),R!==W&&R.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let st=B.material;if(st)if(Array.isArray(st))for(let pt=0;pt<st.length;pt++){let Tt=st[pt];he(Tt,W,B),X.add(Tt)}else he(st,W,B),X.add(st)}),p=v.pop(),X},this.compileAsync=function(R,k,W=null){let X=this.compile(R,k,W);return new Promise(B=>{function st(){if(X.forEach(function(pt){nt.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){B(R);return}setTimeout(st,10)}tt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Hn=null;function mi(R){Hn&&Hn(R)}function Wu(){ds.stop()}function Xu(){ds.start()}let ds=new Xd;ds.setAnimationLoop(mi),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(R){Hn=R,et.setAnimationLoop(R),R===null?ds.stop():ds.start()},et.addEventListener("sessionstart",Wu),et.addEventListener("sessionend",Xu),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(k),k=et.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,k,w),p=ut.get(R,v.length),p.init(k),v.push(p),Rt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(Rt),Ct=this.localClippingEnabled,at=St.init(this.clippingPlanes,Ct),g=At.get(R,y.length),g.init(),y.push(g),et.enabled===!0&&et.isPresenting===!0){let st=_.xr.getDepthSensingMesh();st!==null&&Hl(st,k,-1/0,_.sortObjects)}Hl(R,k,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(J,rt),se=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,se&&Q.addToRenderList(g,R),this.info.render.frame++,at===!0&&St.beginShadows();let W=p.state.shadowsArray;Et.render(W,R,k),at===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,B=g.transmissive;if(p.setupLights(),k.isArrayCamera){let st=k.cameras;if(B.length>0)for(let pt=0,Tt=st.length;pt<Tt;pt++){let _t=st[pt];$u(X,B,R,_t)}se&&Q.render(R);for(let pt=0,Tt=st.length;pt<Tt;pt++){let _t=st[pt];qu(g,R,_t,_t.viewport)}}else B.length>0&&$u(X,B,R,k),se&&Q.render(R),qu(g,R,k);w!==null&&S===0&&(yt.updateMultisampleRenderTarget(w),yt.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(_,R,k),Ht.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],at===!0&&St.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Hl(R,k,W,X){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Y.intersectsSprite(R)){X&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Rt);let pt=q.update(R),Tt=R.material;Tt.visible&&g.push(R,pt,Tt,W,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Y.intersectsObject(R))){let pt=q.update(R),Tt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Dt.copy(pt.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(Rt)),Array.isArray(Tt)){let _t=pt.groups;for(let kt=0,zt=_t.length;kt<zt;kt++){let Pt=_t[kt],Qt=Tt[Pt.materialIndex];Qt&&Qt.visible&&g.push(R,pt,Qt,W,Dt.z,Pt)}}else Tt.visible&&g.push(R,pt,Tt,W,Dt.z,null)}}let st=R.children;for(let pt=0,Tt=st.length;pt<Tt;pt++)Hl(st[pt],k,W,X)}function qu(R,k,W,X){let B=R.opaque,st=R.transmissive,pt=R.transparent;p.setupLightsView(W),at===!0&&St.setGlobalState(_.clippingPlanes,W),X&&Z.viewport(C.copy(X)),B.length>0&&la(B,k,W),st.length>0&&la(st,k,W),pt.length>0&&la(pt,k,W),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function $u(R,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ln(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Cr:oi,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let st=p.state.transmissionRenderTarget[X.id],pt=X.viewport||C;st.setSize(pt.z*_.transmissionResolutionScale,pt.w*_.transmissionResolutionScale);let Tt=_.getRenderTarget(),_t=_.getActiveCubeFace(),kt=_.getActiveMipmapLevel();_.setRenderTarget(st),_.getClearColor(F),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),se&&Q.render(W);let zt=_.toneMapping;_.toneMapping=Ei;let Pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),at===!0&&St.setGlobalState(_.clippingPlanes,X),la(R,W,X),yt.updateMultisampleRenderTarget(st),yt.updateRenderTargetMipmap(st),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let fe=0,Pe=k.length;fe<Pe;fe++){let be=k[fe],pe=be.object,Ut=be.geometry,Ee=be.material,ae=be.group;if(Ee.side===gn&&pe.layers.test(X.layers)){let vn=Ee.side;Ee.side=Ye,Ee.needsUpdate=!0,Yu(pe,W,X,Ut,Ee,ae),Ee.side=vn,Ee.needsUpdate=!0,Qt=!0}}Qt===!0&&(yt.updateMultisampleRenderTarget(st),yt.updateRenderTargetMipmap(st))}_.setRenderTarget(Tt,_t,kt),_.setClearColor(F,V),Pt!==void 0&&(X.viewport=Pt),_.toneMapping=zt}function la(R,k,W){let X=k.isScene===!0?k.overrideMaterial:null;for(let B=0,st=R.length;B<st;B++){let pt=R[B],Tt=pt.object,_t=pt.geometry,kt=pt.group,zt=pt.material;zt.allowOverride===!0&&X!==null&&(zt=X),Tt.layers.test(W.layers)&&Yu(Tt,k,W,_t,zt,kt)}}function Yu(R,k,W,X,B,st){R.onBeforeRender(_,k,W,X,B,st),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(_,k,W,X,R,st),B.transparent===!0&&B.side===gn&&B.forceSinglePass===!1?(B.side=Ye,B.needsUpdate=!0,_.renderBufferDirect(W,k,X,B,R,st),B.side=bi,B.needsUpdate=!0,_.renderBufferDirect(W,k,X,B,R,st),B.side=gn):_.renderBufferDirect(W,k,X,B,R,st),R.onAfterRender(_,k,W,X,B,st)}function ha(R,k,W){k.isScene!==!0&&(k=_e);let X=nt.get(R),B=p.state.lights,st=p.state.shadowsArray,pt=B.state.version,Tt=K.getParameters(R,B.state,st,k,W),_t=K.getProgramCacheKey(Tt),kt=X.programs;X.environment=R.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(R.isMeshStandardMaterial?P:Wt).get(R.envMap||X.environment),X.envMapRotation=X.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,kt===void 0&&(R.addEventListener("dispose",wt),kt=new Map,X.programs=kt);let zt=kt.get(_t);if(zt!==void 0){if(X.currentProgram===zt&&X.lightsStateVersion===pt)return Ju(R,Tt),zt}else Tt.uniforms=K.getUniforms(R),R.onBeforeCompile(Tt,_),zt=K.acquireProgram(Tt,_t),kt.set(_t,zt),X.uniforms=Tt.uniforms;let Pt=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pt.clippingPlanes=St.uniform),Ju(R,Tt),X.needsLights=vm(R),X.lightsStateVersion=pt,X.needsLights&&(Pt.ambientLightColor.value=B.state.ambient,Pt.lightProbe.value=B.state.probe,Pt.directionalLights.value=B.state.directional,Pt.directionalLightShadows.value=B.state.directionalShadow,Pt.spotLights.value=B.state.spot,Pt.spotLightShadows.value=B.state.spotShadow,Pt.rectAreaLights.value=B.state.rectArea,Pt.ltc_1.value=B.state.rectAreaLTC1,Pt.ltc_2.value=B.state.rectAreaLTC2,Pt.pointLights.value=B.state.point,Pt.pointLightShadows.value=B.state.pointShadow,Pt.hemisphereLights.value=B.state.hemi,Pt.directionalShadowMap.value=B.state.directionalShadowMap,Pt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pt.spotShadowMap.value=B.state.spotShadowMap,Pt.spotLightMatrix.value=B.state.spotLightMatrix,Pt.spotLightMap.value=B.state.spotLightMap,Pt.pointShadowMap.value=B.state.pointShadowMap,Pt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=zt,X.uniformsList=null,zt}function Zu(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=Lr.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Ju(R,k){let W=nt.get(R);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function xm(R,k,W,X,B){k.isScene!==!0&&(k=_e),yt.resetTextureUnits();let st=k.fog,pt=X.isMeshStandardMaterial?k.environment:null,Tt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ss,_t=(X.isMeshStandardMaterial?P:Wt).get(X.envMap||pt),kt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!W.morphAttributes.position,Qt=!!W.morphAttributes.normal,fe=!!W.morphAttributes.color,Pe=Ei;X.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Pe=_.toneMapping);let be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pe=be!==void 0?be.length:0,Ut=nt.get(X),Ee=p.state.lights;if(at===!0&&(Ct===!0||R!==b)){let an=R===b&&X.id===M;St.setState(X,R,an)}let ae=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Ee.state.version||Ut.outputColorSpace!==Tt||B.isBatchedMesh&&Ut.batching===!1||!B.isBatchedMesh&&Ut.batching===!0||B.isBatchedMesh&&Ut.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ut.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ut.instancing===!1||!B.isInstancedMesh&&Ut.instancing===!0||B.isSkinnedMesh&&Ut.skinning===!1||!B.isSkinnedMesh&&Ut.skinning===!0||B.isInstancedMesh&&Ut.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ut.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ut.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ut.instancingMorph===!1&&B.morphTexture!==null||Ut.envMap!==_t||X.fog===!0&&Ut.fog!==st||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==St.numPlanes||Ut.numIntersection!==St.numIntersection)||Ut.vertexAlphas!==kt||Ut.vertexTangents!==zt||Ut.morphTargets!==Pt||Ut.morphNormals!==Qt||Ut.morphColors!==fe||Ut.toneMapping!==Pe||Ut.morphTargetsCount!==pe)&&(ae=!0):(ae=!0,Ut.__version=X.version);let vn=Ut.currentProgram;ae===!0&&(vn=ha(X,k,B));let er=!1,_n=!1,qr=!1,Te=vn.getUniforms(),Rn=Ut.uniforms;if(Z.useProgram(vn.program)&&(er=!0,_n=!0,qr=!0),X.id!==M&&(M=X.id,_n=!0),er||b!==R){Z.buffers.depth.getReversed()?(gt.copy(R.projectionMatrix),pd(gt),md(gt),Te.setValue(I,"projectionMatrix",gt)):Te.setValue(I,"projectionMatrix",R.projectionMatrix),Te.setValue(I,"viewMatrix",R.matrixWorldInverse);let dn=Te.map.cameraPosition;dn!==void 0&&dn.setValue(I,Yt.setFromMatrixPosition(R.matrixWorld)),lt.logarithmicDepthBuffer&&Te.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Te.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,_n=!0,qr=!0)}if(B.isSkinnedMesh){Te.setOptional(I,B,"bindMatrix"),Te.setOptional(I,B,"bindMatrixInverse");let an=B.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Te.setValue(I,"boneTexture",an.boneTexture,yt))}B.isBatchedMesh&&(Te.setOptional(I,B,"batchingTexture"),Te.setValue(I,"batchingTexture",B._matricesTexture,yt),Te.setOptional(I,B,"batchingIdTexture"),Te.setValue(I,"batchingIdTexture",B._indirectTexture,yt),Te.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&Te.setValue(I,"batchingColorTexture",B._colorsTexture,yt));let In=W.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&vt.update(B,W,vn),(_n||Ut.receiveShadow!==B.receiveShadow)&&(Ut.receiveShadow=B.receiveShadow,Te.setValue(I,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Rn.envMap.value=_t,Rn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(Rn.envMapIntensity.value=k.environmentIntensity),_n&&(Te.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&ym(Rn,qr),st&&X.fog===!0&&$.refreshFogUniforms(Rn,st),$.refreshMaterialUniforms(Rn,X,O,G,p.state.transmissionRenderTarget[R.id]),Lr.upload(I,Zu(Ut),Rn,yt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Lr.upload(I,Zu(Ut),Rn,yt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Te.setValue(I,"center",B.center),Te.setValue(I,"modelViewMatrix",B.modelViewMatrix),Te.setValue(I,"normalMatrix",B.normalMatrix),Te.setValue(I,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let an=X.uniformsGroups;for(let dn=0,Gl=an.length;dn<Gl;dn++){let ps=an[dn];N.update(ps,vn),N.bind(ps,vn)}}return vn}function ym(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function vm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,k,W){let X=nt.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),nt.get(R.texture).__webglTexture=k,nt.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let W=nt.get(R);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};let _m=I.createFramebuffer();this.setRenderTarget=function(R,k=0,W=0){w=R,T=k,S=W;let X=!0,B=null,st=!1,pt=!1;if(R){let _t=nt.get(R);if(_t.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(_t.__webglFramebuffer===void 0)yt.setupRenderTarget(R);else if(_t.__hasExternalTextures)yt.rebindTextures(R,nt.get(R.texture).__webglTexture,nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Pt=R.depthTexture;if(_t.__boundDepthTexture!==Pt){if(Pt!==null&&nt.has(Pt)&&(R.width!==Pt.image.width||R.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(R)}}let kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(pt=!0);let zt=nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?B=zt[k][W]:B=zt[k],st=!0):R.samples>0&&yt.useMultisampledRTT(R)===!1?B=nt.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?B=zt[W]:B=zt,C.copy(R.viewport),L.copy(R.scissor),D=R.scissorTest}else C.copy(mt).multiplyScalar(O).floor(),L.copy(Lt).multiplyScalar(O).floor(),D=Ot;if(W!==0&&(B=_m),Z.bindFramebuffer(I.FRAMEBUFFER,B)&&X&&Z.drawBuffers(R,B),Z.viewport(C),Z.scissor(L),Z.setScissorTest(D),st){let _t=nt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,_t.__webglTexture,W)}else if(pt){let _t=nt.get(R.texture),kt=k;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.__webglTexture,W,kt)}else if(R!==null&&W!==0){let _t=nt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(R,k,W,X,B,st,pt,Tt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&pt!==void 0&&(_t=_t[pt]),_t){Z.bindFramebuffer(I.FRAMEBUFFER,_t);try{let kt=R.textures[Tt],zt=kt.format,Pt=kt.type;if(!lt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-X&&W>=0&&W<=R.height-B&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Tt),I.readPixels(k,W,X,B,ft.convert(zt),ft.convert(Pt),st))}finally{let kt=w!==null?nt.get(w).__webglFramebuffer:null;Z.bindFramebuffer(I.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,k,W,X,B,st,pt,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&pt!==void 0&&(_t=_t[pt]),_t)if(k>=0&&k<=R.width-X&&W>=0&&W<=R.height-B){Z.bindFramebuffer(I.FRAMEBUFFER,_t);let kt=R.textures[Tt],zt=kt.format,Pt=kt.type;if(!lt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Qt),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Tt),I.readPixels(k,W,X,B,ft.convert(zt),ft.convert(Pt),0);let fe=w!==null?nt.get(w).__webglFramebuffer:null;Z.bindFramebuffer(I.FRAMEBUFFER,fe);let Pe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await dd(I,Pe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Qt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(Qt),I.deleteSync(Pe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,W=0){let X=Math.pow(2,-W),B=Math.floor(R.image.width*X),st=Math.floor(R.image.height*X),pt=k!==null?k.x:0,Tt=k!==null?k.y:0;yt.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,pt,Tt,B,st),Z.unbindTexture()};let Mm=I.createFramebuffer(),bm=I.createFramebuffer();this.copyTextureToTexture=function(R,k,W=null,X=null,B=0,st=null){st===null&&(B!==0?(ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=B,B=0):st=0);let pt,Tt,_t,kt,zt,Pt,Qt,fe,Pe,be=R.isCompressedTexture?R.mipmaps[st]:R.image;if(W!==null)pt=W.max.x-W.min.x,Tt=W.max.y-W.min.y,_t=W.isBox3?W.max.z-W.min.z:1,kt=W.min.x,zt=W.min.y,Pt=W.isBox3?W.min.z:0;else{let In=Math.pow(2,-B);pt=Math.floor(be.width*In),Tt=Math.floor(be.height*In),R.isDataArrayTexture?_t=be.depth:R.isData3DTexture?_t=Math.floor(be.depth*In):_t=1,kt=0,zt=0,Pt=0}X!==null?(Qt=X.x,fe=X.y,Pe=X.z):(Qt=0,fe=0,Pe=0);let pe=ft.convert(k.format),Ut=ft.convert(k.type),Ee;k.isData3DTexture?(yt.setTexture3D(k,0),Ee=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(yt.setTexture2DArray(k,0),Ee=I.TEXTURE_2D_ARRAY):(yt.setTexture2D(k,0),Ee=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);let ae=I.getParameter(I.UNPACK_ROW_LENGTH),vn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),er=I.getParameter(I.UNPACK_SKIP_PIXELS),_n=I.getParameter(I.UNPACK_SKIP_ROWS),qr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,be.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,be.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,kt),I.pixelStorei(I.UNPACK_SKIP_ROWS,zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pt);let Te=R.isDataArrayTexture||R.isData3DTexture,Rn=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let In=nt.get(R),an=nt.get(k),dn=nt.get(In.__renderTarget),Gl=nt.get(an.__renderTarget);Z.bindFramebuffer(I.READ_FRAMEBUFFER,dn.__webglFramebuffer),Z.bindFramebuffer(I.DRAW_FRAMEBUFFER,Gl.__webglFramebuffer);for(let ps=0;ps<_t;ps++)Te&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nt.get(R).__webglTexture,B,Pt+ps),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nt.get(k).__webglTexture,st,Pe+ps)),I.blitFramebuffer(kt,zt,pt,Tt,Qt,fe,pt,Tt,I.DEPTH_BUFFER_BIT,I.NEAREST);Z.bindFramebuffer(I.READ_FRAMEBUFFER,null),Z.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||R.isRenderTargetTexture||nt.has(R)){let In=nt.get(R),an=nt.get(k);Z.bindFramebuffer(I.READ_FRAMEBUFFER,Mm),Z.bindFramebuffer(I.DRAW_FRAMEBUFFER,bm);for(let dn=0;dn<_t;dn++)Te?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,In.__webglTexture,B,Pt+dn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,In.__webglTexture,B),Rn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,st,Pe+dn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,st),B!==0?I.blitFramebuffer(kt,zt,pt,Tt,Qt,fe,pt,Tt,I.COLOR_BUFFER_BIT,I.NEAREST):Rn?I.copyTexSubImage3D(Ee,st,Qt,fe,Pe+dn,kt,zt,pt,Tt):I.copyTexSubImage2D(Ee,st,Qt,fe,kt,zt,pt,Tt);Z.bindFramebuffer(I.READ_FRAMEBUFFER,null),Z.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Rn?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Ee,st,Qt,fe,Pe,pt,Tt,_t,pe,Ut,be.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(Ee,st,Qt,fe,Pe,pt,Tt,_t,pe,be.data):I.texSubImage3D(Ee,st,Qt,fe,Pe,pt,Tt,_t,pe,Ut,be):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,st,Qt,fe,pt,Tt,pe,Ut,be.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,st,Qt,fe,be.width,be.height,pe,be.data):I.texSubImage2D(I.TEXTURE_2D,st,Qt,fe,pt,Tt,pe,Ut,be);I.pixelStorei(I.UNPACK_ROW_LENGTH,ae),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,er),I.pixelStorei(I.UNPACK_SKIP_ROWS,_n),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qr),st===0&&k.generateMipmaps&&I.generateMipmap(Ee),Z.unbindTexture()},this.copyTextureToTexture3D=function(R,k,W=null,X=null,B=0){return ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,k,W,X,B)},this.initRenderTarget=function(R){nt.get(R).__webglFramebuffer===void 0&&yt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?yt.setTextureCube(R,0):R.isData3DTexture?yt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?yt.setTexture2DArray(R,0):yt.setTexture2D(R,0),Z.unbindTexture()},this.resetState=function(){T=0,S=0,w=null,Z.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Mv={pencil:'<path d="m4 16 12-12q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4"/>',plus:'<path d="M5 12h14M12 5v14"/>',sound:'<path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',gear:'<path fill="currentColor" stroke-width="1.3" fill-rule="evenodd" d="M10 2h4l.8 2.4 2 .9 2.4-1.1 2.2 3.5-1.8 2 .3 2.1 2.1 1.6-1.3 3.9-2.7-.1-1.6 1.5-.2 2.6-4 1-1.4-2.1-2.3-.4-2 1.3-3.2-2.5 1.1-2.5-.9-2L1.3 13l.5-4 2.6-.5 1.4-1.8L5.2 4 9 2.8z M12 7.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 1 0 0-8.8Z"/>',play:'<path fill="currentColor" d="M6 4q0-1 1.6-.3l13 7.6q1.5.7 0 1.5l-13 7.6Q6 21 6 20z"/>',swap:'<path stroke-width="3" d="M4 8h16l-4-4m4 12H4l4 4"/>',close:'<path stroke-width="3.5" d="m6 6 12 12m0-12L6 18"/>',check:'<path stroke-width="3.5" d="m4 12 5 5L20 6"/>',pause:'<rect x="5" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="15" y="4" width="4" height="16" rx="1" fill="currentColor"/>',full:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',jump:'<path d="M5 11l7-7 7 7m-7-6v11M5 20h14" stroke-width="3.2"/>',dash:'<path d="M14 2 4 14h7l-1 8 10-13h-7z" fill="currentColor"/>',heart:'<path d="M12 21 4.9 14C-3 6 7 0 12 7 17 0 27 6 19.1 14Z" fill="currentColor"/>',retry:'<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6" stroke-width="3"/>',share:'<path d="M12 14V3m0 0 4 4m-4-4L8 7M5 11H3v9h18v-9h-2"/>',lock:'<path d="M7 10V7a5 5 0 0 1 10 0v3"/><rect x="4" y="10" width="16" height="11" rx="3" fill="currentColor"/>',home:'<path d="M2 11 12 3 22 11M5 9v11h5v-6h4v6h5V9"/>'};function Be(i){return'<svg width="100%" height="100%" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">'+Mv[i]+"</svg>"}var Jd=(i=document)=>i.querySelectorAll("[data-icon]").forEach(t=>t.innerHTML=Be(t.dataset.icon));var Wo=new U;function Bn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Wo.copy(t),Wo[n]=0,Wo.normalize();let l=.5*o/(o+a),u=1-Wo.angleTo(i)/c;return Math.sign(Wo[e])===1?u*l:a/(o+a)+l+l*(1-u)}var il=class extends Un{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(t,e,n,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,c=new U,l=new U(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,m=new U,x=.5/s;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*r,u[g+1]=l.y*Math.sign(a.y)+c.y*r,u[g+2]=l.z*Math.sign(a.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=Bn(m,c,"z","y",r,n),f[p+1]=1-Bn(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),f[p+0]=1-Bn(m,c,"z","y",r,n),f[p+1]=1-Bn(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),f[p+0]=1-Bn(m,c,"x","z",r,t),f[p+1]=Bn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),f[p+0]=1-Bn(m,c,"x","z",r,t),f[p+1]=1-Bn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),f[p+0]=1-Bn(m,c,"x","y",r,t),f[p+1]=1-Bn(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),f[p+0]=Bn(m,c,"x","y",r,t),f[p+1]=1-Bn(m,c,"y","x",r,e);break}}};var rl={value:new U(-.55,.72,.45).normalize()},Xo={value:new U(1,1,1)},qo={value:new U(1,.98,.93)},Ze=new le({fog:!0,uniforms:{...ks.clone(ht.fog),sun:rl,skyFill:Xo,sunshine:qo},vertexShader:`
    attribute vec3 tint;
    attribute vec3 surface;
    varying vec3 vN, vP, vC, vS;
    void main(){
      vec4 local=vec4(position,1.);
      vec3 norm=normal;
      #ifdef USE_INSTANCING
        local=instanceMatrix*local;
        mat3 im=mat3(instanceMatrix);
        norm=im*(norm/vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])));
      #endif
      vec4 pos=modelViewMatrix*local;
      vP=pos.xyz;
      vN=normalMatrix*norm;
      vC=tint; vS=surface;
      gl_Position=projectionMatrix*pos;
    }`,fragmentShader:`
    uniform vec3 sun, skyFill, sunshine;
    varying vec3 vN,vP,vC,vS;
    #include <fog_pars_fragment>
    float square(float f){ return f*f; }
    void main(){
      vec3 n=normalize(vN), v=normalize(-vP);
      vec3 worldN=n*mat3(viewMatrix);
      vec3 l=mat3(viewMatrix)*sun;
      float d=dot(n,l);
      float nv=max(dot(v,n),0.);
      float top=worldN.y*.5+.5;
      float wrap=smoothstep(-.68,1.13,d);
      float gloss=vS.x, ao=vS.y;
      // Soft hemisphere, bounce light and a warm, wide key.
      vec3 amb=mix(vec3(.79,.63,.72),vec3(.70,.83,1.),top);
      vec3 base=vC;
      if(vS.z< -1.) {
        float mask=1.-smoothstep(-.004,.004,vS.z+4.);
        base=mix(vC,vec3(1.,.972,.91),mask);
      }
      vec3 col=base*(amb*(.734+.11*top)*skyFill+(.373*wrap+.07)*sunshine);
      col+=base*vec3(.066,.031,.006)*smoothstep(.35,.87,d);
      col+=vec3(.038,.064,.12)*(1.-wrap)*top;
      col+=vec3(.105,.035,.016)*square(1.-top);
      vec3 h=normalize(l+v);
      float nh=max(0.,dot(n,h));
      float spec=(.018+.114*gloss)*pow(nh,8.+18.*gloss)
         +.37*square(gloss)*pow(nh,55.+135.*gloss);
      vec3 ref=reflect(-v,n);
      // Curved reflections of two soft boxes.
      float band=smoothstep(.2,.36,ref.y)*(1.-smoothstep(.52,.64,ref.y));
      spec+=square(gloss)*.26*band*smoothstep(.25,.9,ref.z);
      float edge=square(1.-nv);
      float upRim=smoothstep(.07,.68,dot(n,normalize(vec3(-.76,.66,-.24))));
      float blueRim=max(0.,dot(n,vec3(.9,.48,-.1)));
      col+=sunshine*spec;
      col+=edge*(.073+.25*gloss)*vec3(.67,.87,1.);
      col+=(edge+.21*(1.-nv))*upRim*sunshine*vec3(.73,.56,.32);
      col+=edge*blueRim*skyFill*vec3(.31,.56,.65);
      col*=vec3(ao,ao*ao*.24+ao*.76,ao*.91+.09);
      // Chocolaty shadow values, compress bright highlights without bleaching the base pigment.
      vec3 high=max(vec3(0.),col-vec3(.91));
      col=min(col,vec3(.91))+.115*high/(high+vec3(.083));
      col=mix(col,base,max(0.,vS.z));
      gl_FragColor=vec4(col,1.);
      #ifdef USE_FOG
        float fogAmt=smoothstep(fogNear,fogFar,-vP.z);
        gl_FragColor.rgb=mix(col,fogColor,fogAmt);
      #endif
    }`});function ee(i,t=0,e=0,n=0){let s=new qn;return s.position.set(t,e,n),i?.add(s),s}var sl=new Vt;function ge(i,t,e,n=0,s=0,r=0,o=.28,a=0){let c=t.attributes.position.count,l=new Float32Array(c*3),u=new Float32Array(c*3);sl.set(e).convertLinearToSRGB();for(let f=0;f<c*3;f+=3)l[f]=sl.r,l[f+1]=sl.g,l[f+2]=sl.b,u[f]=o,u[f+1]=1,u[f+2]=a;t.setAttribute("tint",new Ae(l,3)),t.setAttribute("surface",new Ae(u,3));let h=new te(t,Ze);return h.position.set(n,s,r),i?.add(h),h}function qt(i,t,e,n,s,r,o=r,a=r,c=16,l=.28,u=0){let h=ge(i,new ii(1,c,Math.max(5,Math.round(c*.67))),t,e,n,s,l,u);return h.scale.set(r,o,a),h}function Ii(i,t,e,n,s,r,o,a,c=0,l=1,u=.28,h=0){return ge(i,c>0?new il(r,o,a,l,c):new Un(r,o,a),t,e,n,s,u,h)}function nn(i,t,e,n,s,r,o,a,c=24,l=.28,u=0){return ge(i,new _o(r,o,a,c),t,e,n,s,l,u)}function Zn(i,t,e,n,s,r,o,a=32,c=.28,l=0){return ge(i,new $n(r,o,Math.max(6,Math.min(18,Math.floor(a/4))),a),t,e,n,s,c,l)}function jd(i,t,e,n,s=16,r=8,o=.28,a=0){return ge(i,new Is(new ji(e.map(c=>new U(...c))),s,n,r),t,0,0,0,o,a)}function Hs(i,t=.22){let e=new Nn,n=i.length,s=(r,o,a=t)=>r.map((c,l)=>c+(o[l]-c)*a);e.moveTo(...s(i[0],i[n-1]));for(let r=0;r<n;r++){let o=i[r],a=i[(r+1)%n];r&&e.lineTo(...s(o,i[r-1])),e.quadraticCurveTo(...o,...s(o,a))}return e.closePath(),e}function Pi(i,t,e,n,s,r,o=.03,a=.03,c=.28,l=0,u=3){let h=new Io(e,{depth:a,bevelSegments:u,bevelSize:o,bevelThickness:o,curveSegments:Math.max(2,u)});return h.translate(0,0,-a/2),ge(i,h,t,n,s,r,c,l)}function li(i,t,e,n,s,r,o=.12,a=.55,c=0){let l=[];for(let u=0;u<10;u++){let h=u*Math.PI*.2,f=u%2?r*.5:r*.94;l.push([f*Math.sin(h),f*Math.cos(h)])}return Pi(i,t,Hs(l,.24),e,n,s,Math.min(.145*r,.4*o),.36*o,a,c,2)}function xe(i){let t=i.children.filter(u=>u.isMesh&&u.material===Ze);if(!t.length)return null;if(t.length===1)return t[0];let e=new me,n=0,s=0;for(let u of t)n+=u.geometry.attributes.position.count,s+=u.geometry.index?.count||u.geometry.attributes.position.count;let r=n>=65535?new Uint32Array(s):new Uint16Array(s),o=["position","normal","tint","surface"];for(let u of o)e.setAttribute(u,new Ae(new Float32Array(n*3),3));let a=0,c=0;for(let u of t){let h=u.geometry;u.updateMatrix(),h.applyMatrix4(u.matrix);for(let d of o)e.attributes[d].array.set(h.attributes[d].array,3*a);let f=h.attributes.position.count;if(h.index){let d=h.index.array;for(let m=0;m<d.length;m++)r[c++]=a+d[m]}else for(let d=0;d<f;d++)r[c++]=a+d;a+=f,i.remove(u),h.dispose()}e.setIndex(new Ae(r,1));let l=new te(e,Ze);return i.add(l),l}var ou;function bv(){if(!ou){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,1],[.33,.88],[.62,.42],[.84,.088],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");t.fillStyle=e,t.fillRect(0,0,128,128),ou=new Ji(i)}return ou}function Nr(i,t,e,n,s,r,o=.29,a=3154269){let c=new te(new Fe(s,r),new mn({map:bv(),color:a,transparent:!0,depthWrite:!1,opacity:o,polygonOffset:!0,polygonOffsetFactor:-1}));return c.rotation.x=-Math.PI/2,c.position.set(t,e,n),i.add(c),c}function ts(i){i&&(i.traverse(t=>{t.geometry?.dispose(),t.material&&t.material!==Ze&&!t.material.userData?.keep&&t.material.dispose?.()}),i.removeFromParent())}var hi=[{name:"\u6A58\u6C7D\u5C0F\u72F8",kind:"tanuki",fur:16738595,light:16753724,tip:7615287,milk:16774361,pink:16745330,scarf:771838,trim:615628,gold:16764697,bg:"#ffac40",cost:0},{name:"\u871C\u6843\u5154\u5154",kind:"bun",fur:16743075,light:16757440,tip:13253746,milk:16775405,pink:16740752,scarf:11630591,trim:7880420,gold:16765483,bg:"#ff92c0",cost:0},{name:"\u8584\u8377\u5C0F\u718A",kind:"bear",fur:2545085,light:7730645,tip:1406089,milk:16318456,pink:16749716,scarf:16762141,trim:16737845,gold:16341109,bg:"#2fd4c1",cost:0},{name:"\u8461\u8404\u732B\u732B",kind:"cat",fur:9201388,light:13474815,tip:4400257,milk:16772599,pink:16745146,scarf:16467881,trim:11412358,gold:16769336,bg:"#ba93ff",cost:60},{name:"\u67E0\u6AAC\u718A\u4ED4",kind:"bear",fur:16762659,light:16770130,tip:9454912,milk:16775902,pink:16749688,scarf:2612121,trim:431753,gold:16742726,bg:"#ffc547",cost:85},{name:"\u6D77\u76D0\u5C0F\u72F8",kind:"tanuki",fur:2723051,light:4383487,tip:1652099,milk:15137535,pink:16752025,scarf:16737618,trim:12917817,gold:16769074,bg:"#55bafa",cost:110},{name:"\u5976\u7CD6\u5154\u5154",kind:"bun",fur:16774379,light:16776188,tip:15504052,milk:16777215,pink:16745113,scarf:445183,trim:3822299,gold:16563481,bg:"#febdd6",cost:140},{name:"\u661F\u591C\u55B5",kind:"cat",fur:3682921,light:7232682,tip:2302031,milk:16709869,pink:16413849,scarf:10187263,trim:5980072,gold:16759836,bg:"#7666d2",cost:180}],ol=i=>hi[i]||hi[0];var{sin:Jn,cos:Kd,abs:$o,min:Qd,max:tp,PI:al,sqrt:Sv,pow:cu,exp:es}=Math,ep=(i,t=0,e=1)=>Qd(e,tp(t,i)),ne=(i,t,e)=>{let n=ep((i-t)/(e-t));return n*n*(3-2*n)},Di=(i,t)=>Math.sign(i)*cu($o(i),t),au=new Map;function Xe(i){return au.has(i)||au.set(i,new Vt(i).convertLinearToSRGB().toArray()),au.get(i)}var jn=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function Li(i,t){let e=i.geometry,{position:n,tint:s,surface:r}=e.attributes,o=new U;for(let a=0;a<n.count;a++){o.fromBufferAttribute(n,a);let c=t(o.x,o.y,o.z,o,a);if(c){let[l,u=1,h]=c;l!=null&&s.setXYZ(a,...Array.isArray(l)?l:Xe(l)),r.setY(a,u),h!==void 0&&r.setX(a,h),c[3]!==void 0&&r.setZ(a,c[3])}n.setXYZ(a,o.x,o.y,o.z)}return e.computeVertexNormals(),i}function cl(i,t,e,n,s,r,o,a,c,l,u=.92){return Li(qt(i,t,e,n,s,r,o,a,c,l),(h,f,d,m)=>{m.set(Di(h,u),Di(f,u),Di(d,u))})}function wv(i,t,e,n){let s=ee(i,0,.622,.518);s.rotation.x=-.67;let r=Zn(i,t.trim,0,.464,-.045,.791,.072,e*2,.45);r.scale.set(1.053,.889,1.48),r.rotation.x=Math.PI/2-.145;let o=Zn(i,t.scarf,0,.464,-.045,.847,.022,e*2,.55);o.scale.set(1.052,.89,1.4),o.rotation.copy(r.rotation),Ii(s,t.trim,0,0,0,.41,.125,.155,.06,1,.4);for(let c of[-1,1]){let l=ee(s,.323*c,0,0);l.rotation.y=.37*c,l.rotation.z=-.065*c,cl(l,t.trim,0,0,-.045,.324,.265,.115,e,.4,.73),cl(l,t.gold,0,.005,.005,.315,.255,.121,e,.77,.74),cl(l,16772761,0,.015,.043,.277,.218,.11,e,.72,.76);let u=qt(l,1140165,0,.008,.094,.256,.193,.088,e,.91);Li(u,(f,d,m,x)=>{x.set(Di(f,.74),Di(d,.74),Di(m,.84));let g=jn(Xe(1699306),Xe(1458358),ne(x.y,-.9,.55));g=jn(g,Xe(3725567),ne(x.y,.05,.84)*.8);let p=x.x-x.y*.52;return g=jn(g,Xe(14745599),.38*(ne(p,-.57,-.48)-ne(p,-.22,-.16)+ne(p,-.04,.02)-ne(p,.1,.15))),[g,1,.86]}),n&&(qt(l,16777215,-.13,.08,.169,.05,.018,.009,12,.1,1).rotation.z=.72,qt(l,12779519,.16,-.069,.168,.016,.016,.009,12,.1,.8),qt(l,t.gold,.314*c,0,-.06,.071,.09,.072,e*.55,.64));let h=xe(l);s.add(h),h.position.copy(l.position),h.rotation.copy(l.rotation),l.removeFromParent()}let a=xe(s);i.add(a),a.position.copy(s.position),a.rotation.copy(s.rotation),s.removeFromParent()}function Tv(i,t,e,n,s){let r=t.kind==="bun",o=t.kind==="bear",a=ee(i,e*(r?.473:o?.701:.678),r?.799:o?.573:.58,-.037);if(a.rotation.z=e*(r?-.26:o?-.47:-.525),o||r){let l=r?.529:.34,u=r?.213:.325;Li(qt(a,t.fur,0,.04,0,u,l,.17,n,.19),(h,f)=>[null,.72+.28*ne(f,-1,.3)]),qt(a,t.milk,0,.055,.085,u*.813,l*.805,.113,n,.15),qt(a,t.pink,0,.07,.122,u*.566,l*.644,.088,n,.16)}else{let l=Hs([[-.327,-.164],[0,.49],[.344,-.164]],.268);Pi(a,t.fur,l,0,.041,0,.098,.13,.21,0,s?7:3);let u=Hs([[-.246,-.124],[0,.35],[.246,-.124]],.285);Pi(a,t.milk,u,0,.045,.153,.053,.026,.16,0,s?6:3);let h=Hs([[-.185,-.085],[0,.233],[.185,-.085]],.31);Pi(a,t.pink,h,0,.046,.205,.03,.012,.22,0,s?5:2)}s&&e===1&&(li(a,t.gold,.236,-.067,.172,.116,.048,.65).rotation.z=.4);let c=xe(a);i.add(c),c.position.copy(a.position),c.rotation.copy(a.rotation),a.removeFromParent()}function Av(i,t,e,n,s){let r=ee(i,0,1.748,0),o=t.kind==="tanuki",a=t.kind==="cat",c=[];Li(qt(r,t.fur,0,0,0,1,.832,.834,n?168:s?46:21,.14),(d,m,x,g)=>{let p=$o(d);g.set(Di(d,.901)*(1-.076*m),Di(m,.924),Di(x,.93));let y=jn(Xe(t.fur),Xe(t.light),.49*ne(m,-.25,1)),_=(o?-.393+.257*ne(p,.38,.764):-.365+.157*ne(p,.4,.757))+.263*es(-9.4*d*d)+.038*es(-17*(p-.285)**2);o||(_+=.046);let E=ne(g.y,_+.021,_-.025)*ne(x,-.02,.59);if(n||(y=jn(y,Xe(t.milk),E)),o||a){let w=(1-ne(x,-.21,.36))*(1-ne(x,-.12,-.46)),M=(es(-427*(m-.043-.13*x)**2)+es(-550*(m-.195+.02*x)**2))*.41;y=jn(y,Xe(t.tip),w*M*ne(p,.74,.94))}let T=es(-((p-.611)**2/.024+(g.y+.22)**2/.012))*ne(x,.32,.58);y=jn(y,Xe(t.pink),T*.87);let S=1-.194*ne(m,-.55,-1)-.235*ne(x,.03,.6)*ne(m,.386,.692)*(1-ne(m,.76,.91));return n&&(S-=.105*es(-((p-.335)**2/.022+(g.y+.045)**2/.052))*ne(x,.41,.75),S-=.08*es(-((p-.365)**2/.016+(g.y-.25)**2/.012))*ne(x,.41,.75)),[y,S,void 0,n?-4+g.y-_+(1-ne(x,.04,.64))*1.72:0]});for(let d of[-1,1]){Tv(r,t,d,e,n);let m=ee(r,d*.378,-.037,.782);m.rotation.y=d*.29,m.rotation.x=.012;let x=qt(m,2692906,0,0,0,.114,.145,.065,e,.57);if(s&&Li(x,(g,p,y)=>[jn(Xe(2364200),Xe(10043950),ne(p,-.1,-.92)*.82),1,.37]),qt(m,16777215,-.027,.052,.061,.032,.035,.011,n?20:8,.01,1),s&&qt(m,16776444,.04,-.045,.058,.015,.015,.01,12,.1,.95),xe(m),c.push(m),qt(r,t.milk,.405*d,.233,.737,.123,.057,.033,e,.15).rotation.set(-.275,d*.35,-d*.19),n){let g=ee(r,.601*d,-.183,.696);g.rotation.y=d*.485,g.rotation.x=.178,qt(g,16746104,0,0,-.013,.115,.057,.024,30,.09,.25);for(let y of[-.055,.004,.062])qt(g,16760472,y,-.006,.008-d*y*.022,.008,.021,.007,14,.17).rotation.z=-.35;let p=xe(g);r.add(p),p.position.copy(g.position),p.rotation.copy(g.rotation),g.removeFromParent()}}let l=Hs([[-.075,.031],[.075,.031],[0,-.056]],.32);Pi(r,4661560,l,0,-.123,.846,.015,.018,.47,0,n?5:2),n&&qt(r,16764359,-.022,-.111,.877,.015,.006,.004,12,.32);let u=new Nn;u.moveTo(-.131,0),u.bezierCurveTo(-.075,-.028,-.034,-.012,0,.006),u.bezierCurveTo(.043,-.019,.095,-.023,.131,0),u.bezierCurveTo(.11,-.222,-.11,-.222,-.131,0);let h=Pi(r,5054771,u,0,-.194,.818,.012,.016,.1,0,n?10:3);h.rotation.x=.25;let f=new Nn;if(f.moveTo(-.091,-.099),f.bezierCurveTo(-.067,-.065,.056,-.059,.09,-.098),f.bezierCurveTo(.04,-.186,-.056,-.17,-.091,-.099),Pi(r,16737400,f,0,-.196,.842,.004,.008,.24,0,n?8:3).rotation.x=.25,n)for(let d of[-1,1])jd(r,5514038,[[0,-.143,.85],[0,-.182,.849],[.069*d,-.207,.844],[.145*d,-.18,.837]],.014,14,8,.16),qt(r,5514038,.145*d,-.18,.837,.014,.014,.014,12,.18);if(s)wv(r,t,e,n);else{Zn(r,t.trim,0,.481,0,.76,.084,16,.27).rotation.x=Math.PI/2;for(let d of[-1,1])qt(r,t.gold,d*.314,.626,.504,.309,.223,.187,10,.6),qt(r,1629946,d*.314,.656,.58,.262,.18,.16,10,.65)}return xe(r),{head:r,eyeGroups:c}}function Ev(i,t,e,n){let s=ee(i,.12,.48,-.392);if(t.kind==="bear"||t.kind==="bun")qt(s,t.kind==="bun"?t.milk:t.light,-.12,.012,-.174,.25,.25,.245,e?36:14,.17);else{let r=new ji([[0,0,.02],[.393,-.108,-.22],[.88,-.083,-.296],[1.167,.174,-.324],[1.228,.474,-.363],[1.103,.707,-.352]].map(u=>new U(...u))),o=e?120:n?42:22,a=e?32:n?14:8,c=new Is(r,o,1,a),l=new U;Li(ge(s,c,t.fur,0,0,0,.15),(u,h,f,d,m)=>{let x=Math.floor(m/(a+1))/o,g=x*.995,y=(t.kind==="cat"?.135:.169+.115*Jn(al*cu(x,1.4)))*Qd(1,Sv(tp(1e-5,1-cu(x,8))));r.getPointAt(x,l),d.sub(l).multiplyScalar(y).add(l);let v=Xe(t.fur);for(let[_,E,T]of[[.158,.252,t.tip],[.36,.463,t.milk],[.59,.71,t.tip],[.824,1.1,t.milk]]){let S=ne(g,_-.011,_+.011)*ne(g,E+.012,E-.012);v=jn(v,Xe(T),S*(T===t.tip?.66:1))}return[v,.61+.39*ne(x,.01,.58)]})}return s}function ll(i,t=0,e=2){let n=ol(t),s=e===2,r=e>0,o=s?42:r?15:9,a=ee(i),c=ee(a,0,1.298,0),l=ee(c,0,-1.298,0),{head:u,eyeGroups:h}=Av(l,n,o,s,r),f=Ev(l,n,s,r);Li(qt(l,n.fur,0,.642,0,.614,.637,.529,s?92:o*2,.17),(y,v,_,E)=>{E.x*=1-.12*v;let T=ne(_,.57,.664)*ne(v,-.95,-.804);return[jn(Xe(n.fur),Xe(n.milk),T),.985-.42*ne(v,-.018,.64)-.25*ne(v,-.51,-.998)]});let d=[];for(let y of[-1,1]){let v=ee(l,y*.467,.805,.019),_=ee(l,y*.316,.326,.015),E=qt(v,n.fur,0,-.217,0,.18,.343,.195,o,.2);if(Li(E,(S,w,M,b)=>[jn(Xe(n.tip),Xe(n.fur),ne(w,-.235,-.124)),.64+.36*ne(w,1,-.32)]),s){qt(v,n.tip,-y*.092,-.358,.116,.081,.094,.073,22,.21),qt(v,n.pink,y*.005,-.385,.164,.067,.059,.019,24,.22);for(let S=-1;S<=1;S++)qt(v,n.pink,y*.005+.056*S,-.458+$o(S)*.016,.126,.019,.022,.018,14,.17)}xe(v);let T=cl(_,n.tip,0,-.131,.08,.232,.205,.296,o,.21,.89);if(Li(T,(S,w,M)=>[null,.996-.36*ne(w,.06,1)-.21*ne(w,-.45,-1)]),s){for(let S of[-1,0,1])qt(_,16760194,S*.079,-.163,.372-.012*$o(S),.022,.015,.018,12,.22);xe(_)}d.push({k:y,arm:v,leg:_})}let m=Zn(l,n.scarf,0,.921,.008,.494,.15,s?80:r?36:18,.36);if(m.rotation.x=al/2+.053,m.scale.y=.951,r){let y=Zn(l,n.trim,0,.88,.007,.476,.14,s?64:28,.21);y.rotation.x=al/2+.053,y.scale.y=.981;let v=Zn(l,11009258,0,.929,.006,.642,.013,s?64:24,.26);v.rotation.x=al/2+.053,v.scale.y=.951}let x=li(l,n.gold,0,.813,.621,.192,.073,.71);if(x.rotation.x=.078,s){li(l,16774277,0,.834,.662,.114,.032,.57).rotation.x=.078;for(let y of[-1,1])qt(l,7945266,.041*y,.814,.687,.009,.019,.008,10,.15)}qt(l,n.scarf,0,.836,-.56,.177,.152,.142,o,.42);let g=ee(l,.016,.836,-.546);for(let y of[-1,1]){let v=Hs([[-.105,.039],[.058,.039],[.18,-.464],[.01,-.401],[-.114,-.49]],.17);Pi(g,y===1?n.scarf:n.trim,v,y*.047,0,-.108,.034,.03,.23,0,s?4:2).rotation.set(.49+y*.24,.03*y,.42*y)}xe(g),xe(l);let p=(y,{run:v=0,step:_=y*11,air:E=0,spin:T=0,hit:S=0,wave:w=0,lean:M=0,hop:b=0,dance:C=0,land:L=0}={})=>{let D=Jn(_)*v,F=(1-v)*Jn(y*3),V=w+C,z=.014*F+.072*Math.abs(D)+b;c.position.y=1.304+z,c.rotation.set(.142*v+T+.09*E,.058*D,.071*F*(s?1:0)+S*.5+.166*M+.125*V*Jn(y*7),"ZXY"),c.scale.set(1+L*.067,1-L*.105+.018*F,1+L*.05),u.rotation.z=.034*Jn(y*2.37)+.055*D+.073*V*Kd(y*6),u.rotation.x=-.028-.024*Kd(y*2.78)-.09*v-.05*E,u.rotation.y=.046*Jn(y*1.7),u.position.y=1.753+.017*F;let G=(y+1.34)%4.53,O=1-.972*es(-((G-3.22)**2)/.004);for(let J of h)J.scale.y=O;f.rotation.z=-.107+.105*Jn(y*3.86)+.18*D+.16*E,f.rotation.y=.084+.113*Jn(y*2.5)+.18*v,g.rotation.x=.072*Jn(y*4.2)+.626*v+.46*E,g.rotation.z=.135*Jn(y*3.2)+.27*D;for(let{k:J,arm:rt,leg:mt}of d){let Lt=ep((J<0?w:0)+C);rt.position.x=J*(.478+Lt*.05),rt.position.z=.06+Lt*.46,rt.rotation.set(-J*D*.836-.092-.09*E+.12*Lt,-J*Lt*.59,J*(.47+.074*F+.33*v+.868*E+Lt*(1.36+.27*Jn(y*12))),"YZX"),mt.rotation.x=J*D*.899-.065+.43*E*J,mt.position.y=.326+.073*$o(D)+.073*E-.013*F,mt.rotation.z=J*(.074+.22*E)}};return p(0),{root:a,turn:c,head:u,pose:p,dispose:()=>ts(a)}}var ns=Math.PI;function Cv(i){let t=ee(i),e=(s,r,o,a,c=.47)=>{let l=Zn(t,a,0,s,0,r,o,128,c);return l.rotation.x=-ns*.5,l};nn(t,2323420,0,-.31,0,1.87,1.91,.389,84,.42),e(-.395,1.81,.136,1268434),e(-.302,1.927,.052,10353407),e(-.17,1.93,.135,509938);let n=nn(t,4577013,0,-.083,0,1.84,1.88,.164,120,.28);e(-.114,1.85,.148,16774105,.25),e(-.057,1.685,.081,2281212),e(-.003,1.49,.014,15007743);for(let s=0;s<16;s++){let r=2*ns*s/16,o=s%2?16760086:16737099,a=ge(t,new $n(1.855,.152,22,12,.232),o,0,-.114,0,.51);a.rotation.order="YXZ",a.rotation.x=-ns*.5,a.rotation.y=r-.116;let c=1.243,l=li(t,12909567,c*Math.sin(r),.002,c*Math.cos(r),s%2?.068:.091,.006,.21,.15);l.rotation.order="YXZ",l.rotation.x=-ns*.5,l.rotation.y=r+ns}for(let s of[-1,1])for(let r=0;r<4;r++){let o=s*(.73+.075*r),a=Ii(t,12909823,1.904*Math.sin(o),-.378,1.904*Math.cos(o),.054,.092,.021,.008);a.rotation.y=o,a.rotation.z=-s*.29}xe(t),Nr(t,.345,.015,-.047,3.05,1.7,.37,1590190),Nr(t,.167,.018,.079,1.96,1.012,.37,6897287);for(let s of[-1,1])Nr(t,s*.316,.022,.083,.67,.761,.78,4659793);return t}function lu(i=-1){let t=(e,n)=>e.value.set(...n);t(rl,i===2?[.54,.76,.36]:i===1?[-.67,.68,.325]:[-.57,.722,.435]),rl.value.normalize(),t(Xo,i===2?[.83,.81,1.114]:i===1?[1,.865,1.06]:[1,1,1.024]),t(qo,i===2?[.887,.96,1.075]:i===1?[1.11,.967,.84]:[1,.984,.93])}var hl=class{constructor(t,e){this.renderer=t,this.scene=new Ts,this.cam=new We(27,1,.1,80),this.stage=ee(this.scene),this.pad=Cv(this.stage),this.t=0,this.angle=-.206,this.desired=-.206,this.waveAt=-2.55,this.popAt=-10,this.setSkin(e,!1)}setSkin(t,e=!0){this.toy&&this.toy.dispose(),this.toy=ll(this.stage,t,2),this.skin=t,e&&(this.popAt=this.t,this.waveAt=this.t,this.desired=-.206)}resize(t,e){let n=t/e,s=n<.86,o=(s?Math.max(6.97,3.31/n):n<1.27?5.84:5.61)*.5/Math.tan(this.cam.fov*ns/360),a=s?1.122:1.407,c=.19;this.cam.position.set(0,a+o*Math.sin(c),o*Math.cos(c)),this.cam.lookAt(0,a,0),this.cam.aspect=n,this.cam.updateProjectionMatrix()}turn(t){this.desired+=t}pop(){this.popAt=this.t,this.waveAt=this.t+.3,this.desired=2*ns*(Math.round(this.desired/(ns*2))+1)-.206}draw(t){lu(),this.t+=t;let e=this.t;this.angle+=(this.desired-this.angle)*(1-Math.exp(-t*7.6)),this.toy.root.rotation.y=this.angle+Math.sin(e*.89)*.104;let n=(e-this.popAt)/.644,s=n>=0&&n<=1?1.09*n*(1-n):0,r=(e-this.waveAt)%8.8;this.toy.pose(e,{wave:r<0?0:Math.min(1,r*4,Math.max(0,(2.49-r)*3)),hop:s,land:Math.max(0,1-Math.abs(n-1.05)*8)}),this.stage.position.y=Math.sin(e*2.1)*.031,this.stage.rotation.z=Math.sin(e*1.22)*.01,this.renderer.render(this.scene,this.cam)}dispose(){ts(this.stage)}};function Gs(i){i.traverse(t=>{t.isMesh&&t.layers.enable(4)})}var Rv=new U(.25,.23,.12),Iv=new U(.28,.26,.15),Pv=new U(.2,.19,.14),ul=class{constructor(t){let n=new Cs(1024,1024,ai);n.minFilter=n.magFilter=tn,n.compareFunction=Vo,this.target=new Ln(1024,1024,{depthTexture:n,generateMipmaps:!1}),this.depth=new Tr({side:gn}),this.depth.colorWrite=!1,this.cam=new Ar(-16,16,15,-15,.3,72),this.cam.layers.set(4),this.dir=new U(...[[-.52,1,-.71],[-.59,.87,-.91],[.63,1,-.5]][t]).normalize(),this.stage=t,this.focus=new U,this.lightSpace=new de,this.lightSpaceBias=new de().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.uniforms={bbSunDepth:{value:n},bbSunSpace:{value:this.lightSpace},bbShadeTint:{value:[Rv,Iv,Pv][t]},bbSunBlur:{value:(t===1?1.5:1.21)/1024}}}capture(t,e,n){let{cam:s,focus:r,target:o}=this;this.stage===2?r.set(0,0,0):r.set(n.x*.42,1,-n.s-9),s.position.copy(r).addScaledVector(this.dir,32),s.lookAt(r),s.updateMatrixWorld();let a=s.matrixWorldInverse.elements;a[12]=Math.round(a[12]*o.width/32)*32/o.width,a[13]=Math.round(a[13]*o.height/30)*30/o.height,s.matrixAutoUpdate=!1,s.matrixWorldAutoUpdate=!1,s.matrixWorld.copy(s.matrixWorldInverse).invert(),this.lightSpace.copy(this.lightSpaceBias).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);let c=t.getRenderTarget(),l=e.background,u=e.overrideMaterial;e.background=null,e.overrideMaterial=this.depth;try{t.setRenderTarget(o),t.render(e,s)}finally{t.setRenderTarget(c),e.overrideMaterial=u,e.background=l,s.matrixAutoUpdate=!0,s.matrixWorldAutoUpdate=!0}}dispose(){this.target.dispose(),this.depth.dispose()}},hu=`
#ifdef BB_CAST
  uniform mat4 bbSunSpace;
  varying vec3 bbLightCoord;
  void bbLightPosition(){
    bbLightCoord=(bbSunSpace*modelMatrix*vec4(position,1.)).xyz;
  }
#else
  void bbLightPosition(){}
#endif
`,uu=`
#ifdef BB_CAST
  uniform highp sampler2DShadow bbSunDepth;
  uniform vec3 bbShadeTint;
  uniform float bbSunBlur;
  varying vec3 bbLightCoord;
  vec3 sunFilter(vec3 color){
    vec3 q=bbLightCoord;
    float mask=min(min(q.x,1.-q.x),min(q.y,1.-q.y));
    if(mask<=0.)return color;
    q.z-=.00105;
    vec2 r=vec2(.92388,.38268)*bbSunBlur;
    vec2 v=vec2(r.y,-r.x);
    float light=texture(bbSunDepth,q+vec3(r,0.))+texture(bbSunDepth,q-vec3(r,0.))+
                texture(bbSunDepth,q+vec3(v,0.))+texture(bbSunDepth,q-vec3(v,0.));
    vec2 a=1.29*(r+v),b=1.29*(r-v);
    light+=texture(bbSunDepth,q+vec3(a,0.))+texture(bbSunDepth,q-vec3(a,0.))+
           texture(bbSunDepth,q+vec3(b,0.))+texture(bbSunDepth,q-vec3(b,0.));
    float coverage=(1.-light*.125)*smoothstep(.0,.105,mask);
    return color*(1.-bbShadeTint*coverage);
  }
#else
  vec3 sunFilter(vec3 color){return color;}
#endif
`;var hn=Math.PI*2,ce=Math.PI,Dv=(i,t,e)=>Math.max(t,Math.min(i,e));function Ws(i,t,e){let n=new me;return n.setAttribute("position",new Bt(i,3)),t&&n.setAttribute("normal",new Bt(t,3)),n.setIndex(e),t||n.computeVertexNormals(),n}function ui(i,t,e,n,s,r,o,a,c=.36,l=.16,u=.28,h=3){c=Dv(c,.005,Math.min(r,a)*.5-.001),l=Math.min(l,o*.496,c*.995);let f=[],d=[],m=[],x=4*(h+1),g=[];for(let y=0;y<4;y++){let v=(y===1||y===2?-1:1)*(r*.5-c),_=(y>=2?-1:1)*(a*.5-c);for(let E=0;E<=h;E++){let T=(y+E/h)*ce*.5;g.push([v,_,Math.cos(T),Math.sin(T)])}}function p(y,v){let _=Math.cos(y),E=Math.sin(y),T=c-l*(1-_);for(let[S,w,M,b]of g)f.push(S+M*T,v+E*l,w+b*T),d.push(M*_,E,b*_)}for(let y of[-ce*.5,-ce*.24,0])p(y,-o*.5+l);for(let y of[0,ce*.24,ce*.5])p(y,o*.5-l);for(let y=0;y<5;y++)for(let v=0;v<x;v++){let _=y*x+v,E=y*x+(v+1)%x;m.push(_,_+x,E,E,_+x,E+x)}for(let y=1;y<x-1;y++)m.push(0,y,y+1,5*x,5*x+y+1,5*x+y);return ge(i,Ws(f,d,m),t,e,n,s,u)}function Lv(i,t,e,n,s,r,o=.45){let a=r.map(([l,u])=>new ot(l,-u)),c=Dn.triangulateShape(a,[]);return ge(i,Ws(r.flatMap(([l,u])=>[l,0,u]),null,c.flat()),t,e,n,s,.03,o)}function Fr(i,t,e,n,s,r,o,a,c=.65){return Lv(i,t,e,n,s,[[-r*.5,o*.5-a],[0,-o*.5],[r*.5,o*.5-a],[r*.5,o*.5],[0,-o*.5+a],[-r*.5,o*.5]],c)}function Xs(i,t,e,n,s,r,o,a=0,c=hn,l=36,u=.62){let h=[],f=[];for(let d=0;d<=l;d++){let m=a+(c-a)*d/l,x=Math.cos(m),g=Math.sin(m);h.push(r*x,0,r*g,o*x,0,o*g);let p=d*2;d&&f.push(p-2,p,p-1,p,p+1,p-1)}return ge(i,Ws(h,null,f),t,e,n,s,.02,u)}function kr(i,t,e,n,s,r,o,a=10,c=.17,l=16,u=!1){let h=o.map(()=>({p:[],n:[],i:[]}));for(let f=0;f<a;f++){let{p:d,n:m,i:x}=h[f%h.length],g=d.length/3;for(let p=0;p<=l;p++){let y=hn*p/l,v=Math.cos(y),_=Math.sin(y);for(let T=f;T<=f+1;T++){let S=s*(T/a-.5)+(T===0||T===a?0:c*v);d.push(r*v,S,r*_),m.push(v,0,_)}let E=g+p*2;p&&x.push(E-2,E-1,E,E,E-1,E+1)}}h.forEach(({p:f,n:d,i:m},x)=>{if(!f.length)return;let g=ge(i,Ws(f,d,m),o[x],t,e,n,.44);u&&(g.rotation.z=-ce*.5)})}function ye(i,t,e,n,s,r,o,a,c=24,l=.4,u=0){let h=[],f=[],d=[];a=Math.min(o*.485,r*.9,a);for(let m of[-ce*.5,-ce*.22,-.001,.001,ce*.22,ce*.5]){let x=r-a*(1-Math.cos(m)),g=Math.sign(m)*(o*.5-a)+a*Math.sin(m);for(let p=0;p<c;p++){let y=hn*p/c,v=Math.cos(y),_=Math.sin(y);h.push(x*v,g,x*_),f.push(v*Math.cos(m),Math.sin(m),_*Math.cos(m))}}for(let m=0;m<5;m++)for(let x=0;x<c;x++){let g=m*c+x,p=m*c+(x+1)%c;d.push(g,g+c,p,p,g+c,p+c)}for(let m=1;m<c-1;m++)d.push(0,m,m+1,5*c,5*c+m+1,5*c+m);return ge(i,Ws(h,f,d),t,e,n,s,l,u)}function np(i,t,e,n,s,r,o=8,a=6){for(let c=0;c<o;c++){let l=hn*c/o;ge(i,new ii(s,a,Math.max(10,a*3),l,hn/o),r[c%r.length],t,e,n,.58)}for(let c of[-1,1])qt(i,16774337,t,e+c*s*.96,n,s*.245,s*.057,s*.245,16,.5)}function ip(i,t,e,n,s,r,o,a,c=28,l=8){let u=[],h=[],f=[];for(let d=0;d<=c;d++){let m=ce*d/c,x=Math.cos(m),g=Math.sin(m),p=Math.atan2(g*r,x*o),y=Math.cos(p),v=Math.sin(p);for(let _=0;_<l;_++){let E=hn*_/l,T=Math.sin(E),S=Math.cos(E);if(u.push(x*r+y*a*S,g*o+v*a*S,a*T),h.push(y*S,v*S,T),d){let w=d*l+_,M=d*l+(_+1)%l;f.push(w-l,w,M-l,w,M,M-l)}}}return ge(i,Ws(u,h,f),t,e,n,s,.44)}function qs(i,t,e){let n=e.flat();return ge(i,Ws(n.concat(n),null,[0,1,2,5,4,3]),t,0,0,0,.17,.14)}var Uv=hu+`
  attribute vec2 coord;
  attribute vec4 dimensions;
  attribute vec3 ink;
  varying vec2 vCoord;
  varying vec4 vDims;
  varying vec3 vInk, vEye;
  #include <fog_pars_vertex>
  void main(){
    bbLightPosition();
    vCoord=coord;
    vDims=dimensions;
    vInk=ink;
    vEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
    vec4 mvPosition=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
  }`,Nv=uu+`
  uniform vec3 skyFill, sunshine;
  varying vec2 vCoord;
  varying vec4 vDims;
  varying vec3 vInk, vEye;
  #include <fog_pars_fragment>
  float line(float d,float at,float w,float aa) {
    return 1.-smoothstep(w-aa,w+aa,abs(d-at));
  }
  void main(){
    vec2 p=vCoord;
    vec2 sz=vDims.xy;
    vec2 inside=sz-abs(p);
    float r=abs(vDims.z);
    vec2 q=r-inside;
    float edge=r-length(max(q,0.))-min(max(q.x,q.y),0.);
    float radius=length(p);
    bool disc=vDims.z<0.;
    if(disc) edge=sz.x-radius;
    vec2 w=fwidth(p);
    float aa=max(.006,.6*max(w.x,w.y));
    if(edge<0.)discard;

    // Bounced skylight and a warm sheen across the taut top.
    vec3 col=vInk*(.58*skyFill+.42*sunshine+vec3(.06,.055,.02));
    float falloff=clamp(edge*.93,0.,1.);
    float rim=1.-falloff;
    col*=1.-.16*rim*rim;
    col+=.048*sunshine*(.48-.26*p.x/sz.x-.24*p.y/sz.y);
    // Soft reflected sky and a broad warm glint towards the low island sun.
    vec3 eye=normalize(vEye);
    float horizon=1.-smoothstep(.12,.72,eye.y);
    float gloss=smoothstep(.86,.995,dot(eye,vec3(.313,.244,.917)));
    col*=vec3(.94,.875,.96)+horizon*vec3(.05,.154,.05);
    col+=horizon*vec3(.062,.06,.025)+.071*sunshine*gloss;
    float welting=1.-smoothstep(.17,1.53,edge);
    col*=1.-vec3(.215,.178,.085)*welting;
    col+=.011*sin(.42*p.y+.24*p.x);
    vec3 white=vec3(.96,1.,1.);
    vec3 pale=mix(col,white,.6);

    // Broad saturated edge piping, pinstripe and stitch seam.
    col=mix(col,pale,.58*(1.-smoothstep(.16-aa,.16+aa,edge)));
    col=mix(col,white,.76*line(edge,.17,.042,aa));
    col*=1.-.19*line(edge,.276,.018,aa);
    col=mix(col,white,.38*line(edge,.305,.012,aa));
    float lane=inside.x;
    if(!disc) {
      float cut=smoothstep(.52,.8,inside.y);
      float dash=1.-smoothstep(.43-aa,.43+aa,abs(mod(p.y+.72,1.44)-.72));
      // Continuous inside boundary and crisp segmented rail markings.
      col*=1.-.11*line(lane,1.648,.029,aa)*cut;
      col=mix(col,white,.78*line(lane,1.58,.038,aa)*cut);
      col=mix(col,white,.92*line(lane,.605,.068,aa)*dash*cut);
      float front=sz.y+p.y;
      float side=inside.x;
      float panel=1.-smoothstep(.4,.4+aa,abs(front-.44));
      float barber=mod(.76*p.x-.86*front,1.);
      float marks=smoothstep(.6-aa,.6+aa,barber);
      float endStripes=marks*panel*smoothstep(.18,.31,edge);
      col=mix(col,white,.34*endStripes);
      // Shallow transverse welds every few metres; stay still as rafts move.
      float join=abs(mod(p.y+2.8,5.6)-2.8);
      col*=1.-.078*line(join,.0,.018,aa)*cut;
      col+=.019*line(join,.055,.023,aa)*cut;
      if(side<1.68 && front>.95) {
        float chevr=abs(mod(p.y-abs(side-1.17)*.66+2.1,4.2)-2.1);
        float pair=line(chevr,.17,.085,aa);
        pair*=1.-smoothstep(.265-aa,.265+aa,abs(side-1.17));
        col=mix(col,white,(.54*pair)*cut);
      }
    } else {
      col=mix(col,white,.75*line(edge,.54,.072,aa));
      col=mix(col,white,.16*line(radius,r*.51,.21,aa));
    }
    #if BB_GRIP
      // Tiny anti-slip bumps fade into the base before they can shimmer.
      vec2 cell=fract(vec2(p.x+p.y,p.x-p.y)*4.5)-.5;
      float grip=(1.-smoothstep(.11,.22,length(cell)))*(1.-smoothstep(.014,.05,aa));
      col+=grip*vec3(.041,.044,.039);
    #endif
    gl_FragColor=vec4(sunFilter(col),1.);
    #include <fog_fragment>
  }
`;function sp(i,t){return new le({uniforms:{...ks.clone(ht.fog),skyFill:Xo,sunshine:qo,...t?.uniforms},defines:{BB_GRIP:i>0?1:0,...t?{BB_CAST:1}:{}},fog:!0,vertexShader:Uv,fragmentShader:Nv,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}function fu(i,t,e,n,s,r,o,a,c,l=!1){let u=new Vt(c).convertLinearToSRGB(),h=new Fe(r,o);h.rotateX(-Math.PI*.5);let f=[],d=[],m=[],x=h.attributes.position;for(let p=0;p<4;p++)f.push(x.getX(p),x.getZ(p)),d.push(r/2,o/2,l?-a:a,0),m.push(u.r,u.g,u.b);h.setAttribute("coord",new Bt(f,2)),h.setAttribute("dimensions",new Bt(d,4)),h.setAttribute("ink",new Bt(m,3));let g=new te(h,t);return g.position.set(e,n,s),i.add(g),g}var fl=class{constructor(t,e=128){let n=new me,s=[];for(let r=0;r<e;r++){let o=r*4;s.push(o,o+1,o+2,o+1,o+3,o+2)}n.setIndex(s),this.pos=new Ae(new Float32Array(e*12),3).setUsage(Ri),this.clipX=new Ae(new Float32Array(e*8),2).setUsage(Ri),this.form=new Ae(new Float32Array(e*16),4).setUsage(Ri),n.setAttribute("position",this.pos),n.setAttribute("foot",this.form),n.setAttribute("clipX",this.clipX),n.setDrawRange(0,0),this.mesh=new te(n,new le({fog:!0,uniforms:ks.clone(ht.fog),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-2,vertexShader:`
        attribute vec4 foot;
        attribute vec2 clipX;
        varying vec4 form;
        varying vec2 edges;
        #include <fog_pars_vertex>
        void main(){
          form=foot;
          edges=vec2(position.x-clipX.x,clipX.y-position.x);
          vec4 mvPosition=modelViewMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        varying vec4 form;
        varying vec2 edges;
        #include <fog_pars_fragment>
        void main(){
          vec2 delta=vec2(max(abs(form.x)-form.z,0.),form.y);
          float alpha=1.-smoothstep(.02,.99,dot(delta,delta));
          alpha*=smoothstep(.01,.24,min(edges.x,edges.y));
          #ifdef USE_FOG
            alpha*=1.-smoothstep(fogNear,fogFar,vFogDepth);
          #endif
          gl_FragColor=vec4(.115,.071,.35,alpha*alpha*form.w);
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-2,t.add(this.mesh),this.cursor=0}add(t,e,n,s,r,o=.32,a=0,c=0,l=-500,u=500){if(this.cursor>=this.pos.count||s<=0||r<=0)return;let h=Math.cos(c),f=Math.sin(c),d=(a+s)*h,m=-(a+s)*f,x=r*f,g=r*h,p=a/s,y=this.cursor;this.pos.setXYZ(y,t-d+x,e,n-m+g),this.pos.setXYZ(y+1,t+d+x,e,n+m+g),this.pos.setXYZ(y+2,t-d-x,e,n-m-g),this.pos.setXYZ(y+3,t+d-x,e,n+m-g),this.form.setXYZW(y,-1-p,1,p,o),this.form.setXYZW(y+1,1+p,1,p,o),this.form.setXYZW(y+2,-1-p,-1,p,o),this.form.setXYZW(y+3,1+p,-1,p,o);for(let v=y;v<y+4;v++)this.clipX.setXY(v,l,u);this.cursor+=4}flush(){this.pos.needsUpdate=!0,this.form.needsUpdate=!0,this.clipX.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,this.cursor*1.5),this.cursor=0}};function rp(i){return new le({defines:i?{BB_CAST:1}:{},uniforms:{time:{value:0},alarm:{value:0},...i?.uniforms},vertexShader:hu+`
      varying vec2 xy;
      void main(){
        bbLightPosition();
        xy=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:uu+`
      uniform float time,alarm;
      varying vec2 xy;
      float arc(float d,float r,float w) {
        return 1.-smoothstep(.15*w,w,abs(d-r));
      }
      void main(){
        vec2 p=2.*xy;
        float d=length(p);
        float angle=atan(p.y,p.x);
        float a=angle*1.9098593;
        float spokes=abs(fract(a+.5)-.5);
        float slice=step(.5,fract(a*.5+.5));
        float seam=1.-smoothstep(.006,.022,spokes*d);
        vec3 dark=vec3(.144,.12,.46);
        vec3 blue=vec3(.32,.38,.87);
        vec3 ice=vec3(.25,1.,1.);
        vec3 pink=vec3(1.,.27,.72);
        vec3 sign=mix(ice,pink,.5+.5*cos(angle*3.+time*.83));
        vec3 col=mix(blue,dark,smoothstep(.18,.99,d));
        col+=vec3(.024*slice)+.03*cos(d*25.+.68);
        col-=vec3(.06)*seam*smoothstep(.16,.42,d);
        col+=vec3(.075)*arc(d,.67,.013)+.025*arc(d,.48,.008);
        col+=sign*(.32*arc(d,.69,.004)+.20*arc(d,.669,.008));
        col+=.13*arc(d,.87,.011);
        col+=.43*sign*arc(d,.82+.05*spokes,.035)*step(spokes,.42);
        col+=sign*(.24*arc(d,.38,.02)+.17*arc(d,.414,.009));
        col+=.33*ice*arc(d,.199,.011)*step(spokes,.43);
        col+=.08*sin(time*1.1+d*8.);
        float warning=alarm*(.77+.23*sin(time*30.));
        col=mix(col,vec3(.99,.28,.35),warning*(.7*arc(d,.22,.17)+.55*arc(d,.95,.18)));
        float marker=step(.2,fract(a*2.-time*.56));
        col+=.58*sign*arc(d,.936,.014)*marker;
        col+=sign*(.32*arc(d,.96,.07)+.84*arc(d,.978,.01));
        col+=vec3(.44,.6,.72)*arc(d,.992,.007);
        gl_FragColor=vec4(sunFilter(col),1.);
      }`})}function op(i,t){let e=[],n=[],s=[];for(let u of t){let h=e.length/3,f=u.type==="spring",d=f?Math.max(1,Math.round(u.w/3.15)):1;for(let m=0;m<2;m++)for(let x=0;x<2;x++)e.push(u.x+(x-.5)*(u.w-.38),u.y+.173,-u.s+(.5-m)*(u.d-.34)),n.push(x,m,d,f?1:0);s.push(h,h+1,h+2,h+1,h+3,h+2)}let r=new me;r.setIndex(s),r.setAttribute("position",new Bt(e,3)),r.setAttribute("flow",new Bt(n,4));let o=new Ae(new Float32Array(t.length*4).fill(-10),1);o.setUsage(Ri),r.setAttribute("tap",o);let a=new le({uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,blending:Ds,vertexShader:`
      attribute vec4 flow;
      attribute float tap;
      uniform float time;
      varying vec4 vFlow;
      varying vec2 vFlash;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        vFlow=flow;
        vFlash=vec2(max(0.,1.-3.1*(time-tap)),1.-smoothstep(30.,56.,-p.z));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec4 vFlow;
      varying vec2 vFlash;
      uniform float time;
      void main(){
        float x=vFlow.x,y=vFlow.y;
        float wing=abs(2.*fract(x*vFlow.z)-1.);
        float spring=vFlow.w;
        float beam=y+.204*wing;
        float sweep=fract(.82*beam-time*mix(1.23,.8,spring)+.1);
        float sheen=1.-smoothstep(.013,.203,abs(sweep-.49));
        float pulse=.5+.5*cos(5.*time-2.1*wing);
        float glint=mix(.17*sheen,.095*sheen+.109*pulse*pulse,spring);
        float edge=min(1.-abs(2.*x-1.),1.-abs(2.*y-1.));
        float mask=smoothstep(.001,.094,edge)*vFlash.y;
        float light=(glint+.21*vFlash.x*vFlash.x)*mask;
        gl_FragColor=vec4(mix(vec3(.84,1.,.79),vec3(1.,.67,.29),spring),light);
      }`}),c=new te(r,a);c.renderOrder=-3,i.add(c);let l=[];return u=>{if(a.uniforms.time.value=u.time,!!u.players)for(let h of u.players)!h.human||h.pad===l[h.id]||(l[h.id]=h.pad,h.pad>=0&&h.pad<t.length&&(o.array.fill(u.time,h.pad*4,h.pad*4+4),o.needsUpdate=!0))}}var bt={white:16776431,cream:16773041,pink:16725112,rose:15537759,berry:11602009,red:16206670,orange:16746514,mango:16757782,lemon:16767539,mint:2552764,jade:444302,grass:9891649,ice:9305087,cyan:2084604,blue:624612,ocean:1205964,navy:2241672,plum:8862949,purple:6174138,violet:7683315,midnight:2627422},Fv=[{floor:[1878769,769986,4038399,2473943,2202346],rim:bt.cyan,dark:bt.ocean,stripe:bt.pink,trim:bt.lemon,rail:[bt.pink,bt.mango],flag:bt.pink,check:bt.navy,sign:bt.blue,disc:[16747830,16339360]},{floor:[10840293,14643374,8487926,11428826,14972061],rim:16748991,dark:bt.purple,stripe:bt.violet,trim:bt.mango,rail:[bt.mango,bt.pink],flag:bt.violet,check:4597645,sign:bt.purple,disc:[16750914,15100336,9998591]},{dark:bt.midnight,check:bt.violet,sign:bt.plum}],sn=[-1,1],ve=bt.white,cp=(i,t,e)=>Math.min(e,Math.max(t,i));function lp(i,t,e,n,s,r,o,a,c,l){let u=s/r,h=l||u;for(let f=0;f<r;f++)for(let d=0;d<o;d++){let m=new Fe(u+.001,h+.001);m.rotateX(-ce*.5),ge(i,m,(f+d)%2?c:a,t+(f+.5-r*.5)*u,e,n+(d+.5-o*.5)*h,.05,.57)}}function pl(i,t,e,n,s,r,o=.5){let a=[];for(let l=0;l<10;l++){let u=l%2?.54:1,h=l*ce*.2;a.push(new ot(Math.sin(h)*r*u,Math.cos(h)*r*u))}let c=ge(i,new Do(new Nn(a)),t,e,n,s,.1,o);return c.rotation.x=-ce*.5,c}function kv(i,t,e,n,s,r){let{w:o,d:a,id:c,rail:l}=e,u=t.floor[c%t.floor.length],h=.21,f=.78;ui(i,t.dark,0,-.89,0,o-.26,.64,a-.26,.95,.27,.29,3),ui(i,t.trim,0,-.645,0,o-.05,.25,a-.05,.85,.11,.28,3),ui(i,u,0,-.317,0,o,.634,a,f,h,.32,3),fu(i,n,0,.002,0,o-2*h,a-2*h,f-h,u);for(let d of sn){if(l){let m=d*(o*.5-.085),x=a-1.1,g=Math.round(x/2.45),p=i.children.length;kr(i,m,.14,0,x,.325,t.rail,g,.16,s?12:9);for(let y=p;y<i.children.length;y++)i.children[y].rotation.x=ce*.5;for(let y=2;y<g;y+=3){let v=x*(y/g-.5);nn(i,ve,m,.14,v,.339,.339,.19,12,.31).rotation.x=ce*.5}for(let y of sn)qt(i,t.trim,m,.14,x*.5*y,.327,.327,.327,10,.4)}else for(let m=-a*.5+1.5;m<a*.5-.55;m+=2.3){let x=ge(i,new Fe(.17,1.37),t.trim,d*(o*.5-.34),.009,m,.22,.5);x.rotation.x=-ce*.5}if(o>=11.5){let m=Math.max(1,Math.floor(a/18));for(let x=0;x<m;x++){let g=a*(.5-(x+.62)/m),p=e.s-g;p<10||c===0&&p<16||Bv(i,t,d*(o*.5+.3),-.52,g,d,2.32+x%2*.45,x+c)}}}if(o>6.5&&!r)for(let d of sn){let m=Math.min(o*.22,3.2);for(let x=0;x<2;x++)Fr(i,15466495,m*d,.013,-a*.5+4.85+x*.66,1.6,.69,.255,.67)}}function Bv(i,t,e,n,s,r,o,a){let c=a%2?t.flag:t.trim,l=1.15,u=.84,h=e+r*l,f=n+o;nn(i,ve,e,n+o*.5,s,.047,.065,o,7,.24),nn(i,t.dark,e,n+.52,s,.134,.18,.62,9,.28),qt(i,t.trim,e,f,s,.115,.115,.115,8,.35);let d=[e,f-.12,s],m=[h,f-.04,s+.2],x=[e,f-u-.12,s],g=[h,f-u,s+.2];qs(i,c,[d,m,x]),qs(i,c,[m,x,g]);let p=h+r*.54;qs(i,t.rim,[[h,f-.04,s+.2],[p,f-u*.26,s-.04],[h,f-u*.53,s+.2]]),qs(i,t.rim,[[h,f-u*.53,s+.2],[p,f-u-.15,s-.04],[h,f-u,s+.2]]);let y=ge(i,new Fe(.31,.745),ve,(e+h)*.5,f-.48,s+.136,.17,.39);y.rotation.y=-r*.17,y.rotation.z=-r*.23}function Ov(i,t,e,n,s){let r=e.r,o=s?48:32,a=t.disc[e.id%t.disc.length];ye(i,t.dark,0,-1,0,r-.32,.62,.23,o,.35),ye(i,t.trim,0,-.7,0,r-.06,.32,.15,o,.35),ye(i,a,0,-.337,0,r,.674,.266,o,.33),fu(i,n,0,.004,0,(r-.266)*2,(r-.266)*2,r-.266,a,!0);for(let c=0;c<20;c++)Xs(i,c%2?ve:t.trim,0,.013,0,r-1.26,r-1,hn*c/20,hn*(c+.73)/20,4);for(let c=0;c<3;c++)Fr(i,ve,0,.018,(c-1)*.86,3.66,1.26,.38);for(let c of sn)if(pl(i,t.trim,c*r*.55,.012,0,.56,.45),e.moving){let l=c*(r-.53);nn(i,t.dark,l,-.75,0,.24,.24,1.6,12).rotation.z=ce*.5,qt(i,t.trim,l+c*.78,-.75,0,.29,.29,.29,9,.6)}}function zv(i,t){let e=i.sections[t.section],n=i.sections[t.section+1];if(!n)return null;if(n.options.length>1){let s=n.options[n.options.length-1];return{x:s.x-.32,target:s.x,end:n.from,dy:s.y-t.y}}if(e.options.length>1){let s=t.x*.85;return{x:t.x,target:s,end:n.from,dy:n.options[0].y-t.y}}if(n.options[0].type==="disc"&&!i.pads.some(s=>s.pid===t.id&&s.type==="spring")){let s=n.options[0].baseX;return{x:t.x*.5+s*.5,target:s,end:n.from,dy:n.options[0].y-t.y}}return null}function Vv(i,t,e,n){let{x:s,target:r,end:o,dy:a}=e,c=t.y+.034,l=-t.to;if(typeof document<"u"){if(!n.jump){let h=document.createElement("canvas");h.width=640,h.height=252;let f=h.getContext("2d");f.save(),f.translate(320,133),f.transform(1,0,-.1,1,0,0),f.font="900 192px BB, sans-serif",f.textAlign="center",f.textBaseline="middle",f.lineWidth=24,f.lineJoin="round",f.strokeStyle="#255590",f.strokeText("\u8DF3\u8DC3",0,2),f.fillStyle="#fbffff",f.fillText("\u8DF3\u8DC3",0,0),f.restore();let d=new Ji(h);d.colorSpace=Qe,d.anisotropy=4,n.push(d),n.jump=d}let u=new te(new Fe(4.56,3.43),new mn({map:n.jump,alphaTest:.27,polygonOffset:!0,polygonOffsetFactor:-1}));u.rotation.x=-ce*.5,u.position.set(s,c,l+2.94),i.add(u)}for(let u of sn)for(let h=0;h<2;h++){let f=s+u*1.97;Fr(i,ve,f,c,l+2.54+h*.82,.88,1,.37,.75)}for(let u=0;u<7;u++){let h=(u+1)/8,f=.055+.053*Math.sin(h*ce),d=t.y+a*h+1.52*4*h*(1-h);qt(i,ve,s+h*(r-s),d,l+.73-(o-t.to+1.46)*h,f,f,f,7,.05,.78)}}function Hv(i,t){let e=t.type==="spring",{w:n,d:s,x:r}=t,o=-t.s,a=t.y,c=e?15550045:290478,l=e?16749593:52884,u=e?16764969:7798700,h=e?16773010:12451827,f=e?15424290:39582;ui(i,c,r,a+.034,o,n,.11,s,.46,.045,.2,2),ui(i,u,r,a+.076,o,n-.16,.077,s-.16,.39,.032,.25,2),ui(i,l,r,a+.115,o,n-.38,.047,s-.34,.32,.022,.21,2);let d=e?Math.max(1,Math.round(n/3.15)):1,m=(n-.56)/d;for(let x=0;x<d;x++){let g=r+m*(x+.5-d*.5),p=e?2:3,y=(s-.57)/(p+.36);for(let v=0;v<p;v++){let _=o+(v-(p-1)*.5)*y,E=m*(e?.66:.74);Fr(i,f,g,a+.149,_+.091,E,y*1.06,y*.44),Fr(i,v===0?ve:v===1?h:u,g,a+.166,_,E,y*1.06,y*.44,.8)}}for(let x of sn)for(let g=0;g<(e?2:3);g++){let p=(s-.6)/(e?2:3);Ii(i,h,r+x*(n*.5-.275),a+.155,o+(g+.5)*p-(s-.6)*.5,.11,.026,p*.75,0,1,.05,.65)}}function Gv(i,t,e,n){let{w:s,x:r,y:o,s:a}=e,c=-a;lp(i,r,o+.019,c,s-.94,Math.max(14,Math.round(s*1.58)),2,ve,t.check,.38);for(let l of sn){let u=r+l*(s*.5+.15);ye(i,t.dark,u,o+.22,c,.52,1,.17,14,.36),ye(i,1233834,u,o+.83,c,.425,.6,.16,14),nn(i,ve,u,o+1.92,c,.106,.154,2.25,10,.31);for(let m=0;m<3;m++)nn(i,1103007,u,o+1.52+.52*m,c,.149-.011*m,.15-.011*m,.26,10,.27);qt(i,t.trim,u,o+3.12,c,.66,.66,.28,14,.42),li(i,ve,u,o+3.12,c+.27,.54,.085,.3,.55);let h=[u,o+2.62,c],f=[u+l*1.7,o+2.78,c+.25],d=[u,o+1.6,c];qs(i,n%2?bt.mint:bt.jade,[h,f,d])}}function Wv(i,t,e,n,s,r){if(typeof document>"u")return;let o=document.createElement("canvas");o.width=1024,o.height=256;let a=o.getContext("2d");a.save(),a.translate(512,136),a.font='190px Lilita, "Arial Black", sans-serif';let c=a.measureText(t).width;a.scale(930/Math.max(1,c),1.16),a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.strokeStyle="#142983",a.lineWidth=20,a.strokeText(t,0,7),a.fillStyle="#f58714",a.fillText(t,0,6);let l=a.createLinearGradient(0,-84,0,60);l.addColorStop(0,"#ffffff"),l.addColorStop(.42,"#fffcee"),l.addColorStop(1,"#ffe27d"),a.fillStyle=l,a.fillText(t,0,-2),a.restore();let u=new Ji(o);u.colorSpace=Qe,r.push(u);let h=new te(new Fe(n,s),new mn({map:u,alphaTest:.25}));h.position.set(0,e,.496),i.add(h)}function Xv(i,t,e,n,s,r,o){let{x:a,y:c,w:l}=e,u=l*.5+.23,h=ee(i,a,c,-n),f=s?5.5:4.98,d=t.trim,m=s?bt.pink:t.flag,x=Math.round((l-1)/.67);lp(h,0,.025,0,l-.9,x,s?3:2,ve,t.check,.58);for(let y of sn){let v=y*u;ye(h,t.dark,v,.1,0,.78,1.48,.22,16),ye(h,m,v,.97,0,.665,.72,.17,16,.43),kr(h,v,(1.26+f)/2,0,f-1.24,.44,[d,ve],8,.1,14),ye(h,t.sign,v,f-.04,0,.565,.53,.17,16),qt(h,m,v,f+.28,0,.72,.72,.72,14,.44),li(h,d,v,f+.28,.65,.51,.12,.35,.27);let _=y*1.97,E=f-.45;for(let T=0;T<5;T++)for(let S=0;S<3;S++){let w=v+_*(T+.5)/5,M=ge(h,new Fe(.414,.387),(S+T)%2?ve:t.check,w,E-(S+.5)*.386+(T+.5)*.043,(T+.5)*.045,.24,.25);M.rotation.z=.108*y,M.rotation.y=-.11*y}if(s||o)for(let T=0;T<3;T++){let S=v+y*(.74+T*.57),w=f+1.17+T%2*.53,M=-.67-T*.16,b=[bt.mint,m,d][T],C=new U(v,f-.35,-.2),L=new U(S,w,M);nn(h,ve,(S+v)/2,(w+f-.35)/2,(M-.2)/2,.018,.022,L.distanceTo(C),5).quaternion.setFromUnitVectors(new U(0,1,0),L.sub(C).normalize()),qt(h,b,S,w,M,.56,.68,.56,12,.51)}}xe(h);let g=ee(h);if(s){for(let y=0;y<3;y++)ip(g,[bt.cyan,bt.mango,bt.pink][y],0,f-1,-.7,u-1.48+y*.77,2.42+y*.75,.43,32,9);for(let y of sn)for(let v=0;v<3;v++){let _=.83+v%2*.39;qt(g,ve,y*(u-1.8+v*.75),f-1.15+.23*(v%2),-.28,_,_*.88,_*.7,12,.2)}}else for(let y of sn){let v=y*u;nn(g,bt.orange,v*.5,f+.14,0,.14,.14,u,10,.33).rotation.z=ce*.5;let _=3.39,E=6;for(let T=0;T<E;T++){let S=_+(u-_)*T/E,w=_+(u-_)*(T+1)/E;qs(g,[bt.pink,bt.lemon,bt.cyan,ve][T%4],[[y*S,f+.08,.07],[y*w,f+.08,.07],[y*(S+w)*.5,f-.68,-.19]])}}let p=s?7.8:7;ui(g,t.dark,0,f,0,p,.61,1.7,.63,.22,.4,5).rotation.x=ce*.5,ui(g,bt.lemon,0,f,.2,p-.16,.33,1.63,.55,.13,.3,5).rotation.x=ce*.5,ui(g,t.sign,0,f,.36,p-.36,.24,1.42,.49,.11,.37,5).rotation.x=ce*.5,Wv(g,s?"FINISH":"START",f,p-2.2,1.48,r);for(let y of sn)li(g,bt.lemon,y*(p*.5-.66),f,.51,.43,.17,.34,.34);return xe(g),{g:h,overhead:g}}function qv(i,t,e){let n=t.r,s=t.h,r=e?23:16;ye(i,bt.berry,0,.18,0,n*.93,.38,.12,r,.35),ye(i,bt.orange,0,.35,0,n*.99,.27,.12,r,.44);let o=s-.52;kr(i,0,.37+o*.5,0,o,n*.975,[bt.rose,ve,bt.pink],3,Math.min(.23,o*.22),r),ye(i,bt.pink,0,s-.2,0,n,.4,.165,r,.46),ye(i,16742029,0,s-.03,0,n*.796,.095,.045,r,.34),Xs(i,ve,0,s+.024,0,n*.62,n*.686,0,hn,r),pl(i,16773007,0,s+.032,0,.53*n,.45),t.moving&&ye(i,bt.mango,0,.38,0,n*1.005,.2,.056,r,.46)}function $v(i,t,e){let n=t.motion[0],s=t.r;for(let o of sn){let a=t.baseX+o*n,c=-t.s;Xs(i,e.check,a,t.y+.017,c,s*.81,s*.96,0,hn,18,.43),Xs(i,bt.lemon,a,t.y+.02,c,s*.74,s*.86,0,hn,18,.42)}let r=Math.ceil(2*n/.72);for(let o=0;o<r;o++)Ii(i,bt.cream,t.baseX+2*n*((o+.5)/r-.5),t.y+.012,-t.s,.39,.014,.12,0,1,.28,.37)}function Yv(i,t,e){let n=t.h,s=e?bt.violet:bt.ocean,r=e?bt.cyan:bt.mango,o=e?bt.pink:bt.rose;Xs(i,e?bt.ice:bt.cream,0,.013,0,.92,1.02,0,hn,32),ye(i,s,0,.158,0,.78,.34,.14,20),ye(i,r,0,.305,0,.67,.18,.067,20),nn(i,s,0,n,0,.54,.55,.8,22,.37),ye(i,o,0,1.12,0,.66,.52,.19,22,.52),Xs(i,bt.cream,0,1.39,0,.385,.428,0,hn,22),pl(i,ve,0,1.399,0,.34,.65)}function Zv(i,t,e,n){let s=t.r,r=t.arm;kr(i,0,t.h,0,2*r,s,[e?16720267:16393051,ve],Math.round(r*2.46),.16,n?12:9,!0);for(let o of sn){let a=r*o;ye(i,e?bt.ice:bt.mango,a-o*.22,t.h,0,s*1.19,.24,.078,12,.41,.2).rotation.z=ce*.5,qt(i,bt.pink,a,t.h,0,s*1.22,s*1.21,s*1.21,10,.53)}}function Jv(i,t,e,n){let s=-e.s,r=n.w/2+.42,o=e.cy+.23,a=e.y,c=o-a;for(let l of sn){let u=n.x+l*r;nn(i,t.dark,u,a+c*.5,s,.17,.29,c,10,.37),ye(i,t.trim,u,a+.57,s,.53,1.75,.23,13,.38),ye(i,bt.pink,u,a+1.67,s,.42,.7,.17,13,.41);for(let h=0;h<4;h++)nn(i,ve,u,a+c-1.5*h-.7,s,.192+.019*h,.192+.019*h,.32,9,.27);qt(i,t.trim,u,o,s,.58,.58,.58,12,.36)}kr(i,n.x,o,s,r*2,.235,[t.flag,t.trim],14,.1,11,!0),Ii(i,t.dark,e.cx,e.cy,s,1.2,.7,.91,.24,1,.34),qt(i,t.trim,e.cx,e.cy,s+.43,.25,.25,.16,11,.39)}function jv(i,t,e){let n=Math.hypot(t.x-t.cx,t.cy-t.y-t.h);nn(i,3749753,0,-n*.5,0,.074,.09,n,9,.32),ye(i,bt.mango,0,-n+t.r+.09,0,.276,.31,.11,13,.5),np(i,0,-n,0,t.r,[bt.pink,ve,bt.mango,ve,bt.cyan,ve,bt.rose,ve],8,e?5:3)}function Kv(i,t,e,n){let s=ee(i),r=t.r,o=e?96:64;ye(s,bt.midnight,0,-1.22,0,r-.43,.77,.32,o,.4),ye(s,15481803,0,-.97,0,r-.18,.32,.156,o,.33,.38),ye(s,5716162,0,-.53,0,r,.89,.36,o,.34),ye(s,3529466,0,-.18,0,r,.27,.1,o,.39,.39),ye(s,2761607,0,-.081,0,r-.116,.156,.054,o,.25);for(let l=0;l<36;l++){let u=l*hn/36,h=Ii(s,l%3?bt.ice:bt.pink,(r-.01)*Math.cos(u),-.56,(r-.01)*Math.sin(u),.096,.27,1.1,.045,1,.3,.7);h.rotation.y=-u}xe(s);let a=rp(n),c=new te(new br(r-.123,o),a);return c.position.y=.004,c.rotation.x=-ce*.5,s.add(c),(l,u)=>{s.scale.set(t.r/r,1,t.r/r),a.uniforms.time.value=l,a.uniforms.alarm.value=Number(u.warning)}}function Qv(i,t){let e=ee(i),n=new $n(.74,.179,8,84),s=ge(e,n,16760098,0,t.h,0,.36,.42);s.rotation.x=-ce*.5,s.frustumCulled=!1;let r=n.attributes.position,o=n.attributes.normal,a=new Float32Array(r.count),c=new Float32Array(r.count);r.setUsage(Ri);for(let u=0;u<r.count;u++){a[u]=(r.getX(u)-.179*o.getX(u))/.74,c[u]=(r.getY(u)-.179*o.getY(u))/.74;let h=o.getZ(u);n.attributes.tint.setXYZ(u,1,.2+.73*Math.max(0,h),.09+.34*Math.max(0,h))}let l=new te(new Po(.93,1.02,84),new mn({color:16734555,transparent:!0,opacity:.42,depthWrite:!1,side:gn}));return l.rotation.x=-ce*.5,l.position.y=.046,e.add(l),u=>{if(e.visible=t.active||t.warning,!e.visible)return;let h=t.warning?.89+.14*Math.sin(u*21):t.r,f=t.warning?.082:.179;for(let d=0;d<r.count;d++)r.setXYZ(d,a[d]*h+f*o.getX(d),c[d]*h+f*o.getY(d),f*o.getZ(d));r.needsUpdate=!0,l.scale.setScalar(h)}}function t_(i,t,e){let n=ee(null),s=e?20:14;ye(n,16749315,0,0,0,.372,.145,.047,s,.55,.15).rotation.x=ce*.5;for(let a of sn){let l=ge(n,new br(.312,s),16762134,0,0,a*.074,.26,.31);l.rotation.y=a<0?ce:0;let u=pl(n,16775898,0,0,a*.081,.247,.81);u.rotation.x=0,u.rotation.y=l.rotation.y}let r=xe(n),o=new Es(r.geometry,r.material,t);return o.instanceMatrix.setUsage(Ri),o.frustumCulled=!1,i.add(o),o}var mu=(i,t,e)=>Ho.smoothstep(e,i,t);function du(i,t){let e=i.children.filter(o=>o.isMesh&&o.material===Ze),n=i.children.filter(o=>o.isMesh&&o.material!==Ze),s={value:1},r=new le({fog:!0,transparent:!0,depthWrite:!1,uniforms:{...Ze.uniforms,visibilityBB:s},vertexShader:Ze.vertexShader,fragmentShader:`#define main vinylMainBB
`+Ze.fragmentShader+`
#undef main
uniform float visibilityBB;
void main(){vinylMainBB();gl_FragColor.a=visibilityBB;}`});r.userData.keep=!0,t.push(r);for(let o of n)o.material.transparent=!0,o.renderOrder=9;return o=>{if(i.visible=o>.014,!!i.visible){s.value=o;for(let a of e)a.material=o>.996?Ze:r;for(let a of n)a.material.opacity=o}}}function ap(i,t){let e=i.s-t.s;if(e<=.16)return 1;let n=cp(e/(i.s-i.camS),0,1),s=i.x+(i.camX-i.x)*n,r=Math.abs(t.x-s);return 1-.903*(mu(.16,2.06,e)*(1-mu(t.r+.56,t.r+1.73,r)))}function pu(i,t,e,n=1,s=!1){let r=t.x-t.w*.5+.12,o=t.x+t.w*.5-.12,a=t.y+.031,c=-e;for(let l of sn){let u=t.x+l*(t.w*.5+.18);i.add(u,a,c,1.52*n,1.33*n,.51,0,0,r,o),i.add(u+.76*n,a,c+1.09*n,.81*n,.82*n,.237,1.25*n,-.96,r,o)}s&&(i.add(t.x+1.56,a,c+2.41,.49,.49,.15,t.w*.51,0,r,o),i.add(t.x+1.52,a,c+2.43,1.21,1.19,.186,2.93,0,r,o))}var dl=class{constructor(t,e,n=1,s=null){let{map:r}=e,{stage:o,platforms:a,checkpoints:c,pads:l,hazards:u,coins:h}=r,f=Fv[o],d=o===2,m=this.root=ee(t);m.name="Bounce Bay \xB7 "+r.name,this.stage=o,this.quality=n,this.textures=[],this.fadeMaterials=[],this.sight={x:0,s:0,camS:0,camX:0},this.parts=[],this.coinTransform=new $e,this.coins=t_(m,h.length,n);let x=this.contact=new fl(m,h.length+u.length*5+48),g=(p,y,v,_=null)=>{this.parts.push({g:p,s:y,half:v,animate:_})};if(d)this.arena=Kv(m,a[0],n,s),this.wave=Qv(m,u[1]);else{n>0&&l.length&&(this.lights=op(m,l));let p=sp(n,s);p.userData.keep=!0,this.mat=p;for(let y of a){let v=ee(m,y.x,y.y,-y.s);if(y.type==="disc")Ov(v,f,y,p,n);else{let E=zv(r,y);if(kv(v,f,y,p,n,!!E||y.to>r.finish),E){let T=ee(m);Vv(T,y,E,this.textures),xe(T),g(T,y.to,6)}}xe(v),g(v,y.s,y.d*.5,y.moving?()=>{v.position.x=y.x}:null);let _=ee(m);for(let E of l)E.pid===y.id&&Hv(_,E);if(c.forEach((E,T)=>{E.pid===y.id&&Gv(_,f,E,T)}),_.children.length){xe(_);let E=c.filter(T=>T.pid===y.id);g(_,y.s,y.d*.5,()=>{for(let T of E)pu(x,y,T.s,.66)})}else _.removeFromParent()}for(let y of[!1,!0]){let v=y?a[a.length-1]:a[0],_=y?r.finish:4.2,{g:E,overhead:T}=Xv(m,f,v,_,y,this.textures,n);s&&Gs(T);let S=du(T,this.fadeMaterials);g(E,_,4,()=>{let w=Math.max(0,this.sight.y-v.y-1.85);S(1-mu(y?.32:-.62,y?2.35:1.31,this.sight.s-_+w)),pu(x,v,_,1,!0)})}}for(let p of u){let y=p.x,v=p.y,_=-p.s,E=p.r;if(p.type==="bumper"){let T=ee(m,y,v,_);qv(T,p,n),xe(T),s&&Gs(T);let S=du(T,this.fadeMaterials);if(p.moving){let w=ee(m);$v(w,p,f),xe(w),g(w,p.s,2)}g(T,p.s,2,()=>{T.position.x=p.x;let w=ap(this.sight,p);S(w);let M=.24+.76*w;x.add(p.x+.085,v+.034,_+.075,1.63*E,1.63*E,.57*M),s||x.add(p.x+.52*E,v+.029,_+.48*E,1.65*E,1.6*E,.28*M,.36*E,-.72)})}else if(p.type==="bar"){let T=ee(m,y,v,_);Yv(T,p,d),xe(T),g(T,p.s,3);let S=ee(m,y,v,_),w=p.arm;Zv(S,p,d,n),xe(S),s&&Gs(S),g(S,p.s,w+.6,()=>{S.rotation.y=p.a,d&&(S.scale.x=p.arm/w),x.add(y+.13,v+.026,_+.14,1.51,1.42,.44),x.add(y+.23,v+.026,_+.23,.49,.49,s?.15:.34,p.arm,p.a)})}else if(p.type==="swing"){let T=a.find(b=>p.s>=b.from&&p.s<=b.to),S=ee(m);Jv(S,f,p,T),xe(S),g(S,p.s,3,()=>pu(x,T,p.s,.86));let w=ee(m,p.cx,p.cy,_);jv(w,p,n),xe(w),s&&Gs(w);let M=du(w,this.fadeMaterials);g(w,p.s,3,()=>{let b=ap(this.sight,p);M(b),w.rotation.z=Math.atan2(p.x-p.cx,p.cy-p.y-p.h);let C=cp(1.45/p.h,.25,1)*(.24+.76*b),L=T.x-T.w*.5+.13,D=T.x+T.w*.5-.13;x.add(p.x,v+.024,_,E*1.66,E*1.54,.45*C,0,0,L,D),s||x.add(p.x+.29*p.h,v+.024,_+.34*p.h,E*1.62,E*1.54,.23*C,0,0,L,D)})}}}update(t,e,n){let{map:s,time:r}=t,o=-n.position.z,a=this.stage===2,c=this.quality?113:88,l=this.sight;l.camS=o,l.camX=n.position.x;let u=o+(n.aspect<1?10.62:8.41),h=t.players?.[0];if(t.mode==="duo"&&t.players?.[1]){let x=g=>Math.abs(g.s-u)+.45*Math.abs(g.x*.908-n.position.x);x(t.players[1])<x(h)&&(h=t.players[1])}l.x=h?.x??n.position.x,l.s=h?.s??u,l.y=h?.y??0,this.lights?.(t),a&&(this.arena(r,s.hazards[1]),this.wave(r));for(let x of this.parts){let g=x.s-o;x.g.visible=a||g+x.half>-3&&g-x.half<c,x.g.visible&&x.animate&&x.animate(r,g)}let f=this.coins,d=this.coinTransform,m=0;for(let x=0;x<s.coins.length;x++){let g=s.coins[x];if(!g.active)continue;let p=g.s-o;if(!a&&(p<-.5||p>61))continue;let y=x*.83+r*3.52;if(d.position.set(g.x,g.y+.092*Math.sin(y),-g.s),d.rotation.set(-.19,.88*Math.sin(y*.72),.092*Math.cos(y)),d.updateMatrix(),f.setMatrixAt(m++,d.matrix),a||p<38){let v=a?0:t.floorAt?.(g.x,g.s,g.y)??s.platforms[g.pid].y;this.contact.add(g.x+.04,v+.033,-g.s,.48,.36,.24)}}f.count=m,f.instanceMatrix.needsUpdate=!0,this.contact.flush()}dispose(){this.coins.dispose(),this.mat?.dispose();for(let t of this.textures)t.dispose();for(let t of this.fadeMaterials)t.dispose();this.fadeMaterials.length=0,ts(this.root),this.parts.length=0,this.textures.length=0,this.textures.jump=null}};var hp=[{fog:[11331839,34,116],sun:[-.48,.195,-1],sky:1534953,middle:698879,horizon:13038847,bloom:16769433,cloud:12241399,cloudTop:16776446,shade:9549297,key:16776173,water:384202,deep:237543,shallows:8257502,glitter:15073279},{fog:[16759498,32,110],sun:[-.39,.098,-1],sky:5588955,middle:16737695,horizon:16767388,bloom:16756820,cloud:10843331,cloudTop:16764855,shade:10124252,key:16768429,water:6905563,deep:16747709,shallows:16758991,glitter:16770218},{fog:[7038657,38,125],sun:[.49,.28,-1],sky:922702,middle:4211899,horizon:15959012,bloom:8585192,cloud:2961787,cloudTop:9926619,shade:5329588,key:8052223,water:858734,deep:4659591,shallows:2402538,glitter:7012318}],up=i=>new go(...hp[i].fog);function fp(i){let t=hp[i],e={uTime:{value:0},uSun:{value:new U(...t.sun).normalize()},uStage:{value:i},uFog:{value:new Vt(t.fog[0]).convertLinearToSRGB()}};for(let[n,s]of Object.entries(t))typeof s=="number"&&(e["u"+n]={value:new Vt(s).convertLinearToSRGB()});return e}var Br=`
uniform float uTime;
uniform int uStage;
uniform vec3 uSun, uFog, usky, umiddle, uhorizon, ubloom;
uniform vec3 ucloud, ucloudTop, ushade, ukey;
uniform vec3 uwater, udeep, ushallows, uglitter;
float saturateBB(float v){ return clamp(v,0.,1.); }
float sqBB(float v){ return v*v; }
float twinkleBB(vec2 p){
  // A four-point glint, with broad glow and a bright pin centre.
  p=abs(p);
  return pow(max(0.,1.-length(p)),2.) + .8*max(0.,1.-max(p.x,p.y))*
    max(0.,1.-min(p.x,p.y)*16.);
}
vec3 auroraBB(vec2 q) {
  float t=uTime*.17;
  float bend = sin(4.6*q.x+t)*.11 + sin(8.*q.x-t*.6)*.041;
  float a = q.y - (.32+bend);
  float b = q.y - (.44 - .1*sin(4.9*q.x-t));
  float w = .77+.17*sin(94.*q.x+15.*a+t)+.06*cos(264.*q.x-8.*a);
  vec3 c = vec3(.04,.93,.84)*exp(-abs(a)*9.)*smoothstep(-.015,.024,a);
  c += vec3(.65,.24,1.)*exp(-abs(b)*7.)*smoothstep(-.014,.031,b);
  return w*c;
}
`,dp=`
varying vec3 vRay;
void main(){
  vRay = vec3((position.x+projectionMatrix[2][0])/projectionMatrix[0][0],
              (position.y+projectionMatrix[2][1])/projectionMatrix[1][1],-1.) * mat3(viewMatrix);
  gl_Position=vec4(position.xy,1.,1.);
}`,pp=Br+`
varying vec3 vRay;
void main(){
  vec3 d=normalize(vRay);
  float h=max(0.,d.y);
  vec3 c=mix(uhorizon,umiddle,1.-exp(-h*8.));
  c=mix(c,usky,smoothstep(.085,.68,h));
  vec2 p=(d-uSun).xy;
  float radius=length(d-uSun);
  float angle=atan(p.y,p.x+.00001);
  if(uStage==2){
    c+=auroraBB(vec2(d.x,h))*.76;
    vec2 st=vec2(atan(d.x,d.z),asin(d.y))*46.;
    vec2 g=floor(st);
    vec2 r=fract(sin(vec2(dot(g,vec2(92.7,13.4)),dot(g,vec2(41.4,73.5))))*785.47);
    float glint=twinkleBB((fract(st)-r*.67-.165)*5.8)*r.y;
    c += (.6+.4*sin(uTime*2.1+g.x))*glint*smoothstep(.01,.17,h);
  }
  float rays=uStage==2?.25:.17+.088*sin(14.*angle)+.055*sin(37.*angle)+.036*sin(61.*angle);
  float disk=uStage==1?.048:.036;
  c+=ubloom*(.31+rays)*exp(-4.*radius);
  c+=ubloom*.45*exp(-19.*radius);
  c=mix(c,vec3(1.,1.,uStage==1?.83:1.),1.-smoothstep(disk-.001,disk+.001,radius));
  gl_FragColor=vec4(c,1.);
}`,mp=`
varying vec3 vWorld;
void main(){
  vWorld = vec3(position.x + cameraPosition.x,-4.,position.y + cameraPosition.z);
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld,1.);
}`,gp=Br+`
varying vec3 vWorld;
uniform sampler2D uWave;
uniform sampler2D uShore;
uniform vec2 uMapScale;
void main(){
  vec3 viewDir = normalize(cameraPosition-vWorld);
  float t = uTime;
  vec2 w = vWorld.xz;
  vec2 uv = w*vec2(.027,.040);
  vec4 n1 = texture2D(uWave,uv+vec2(.007*t,-.012*t));
  vec4 n2 = texture2D(uWave,uv.yx*vec2(.61,.9) + vec2(-.012*t,.009*t)+.026*(n1.rg-.5));
  vec2 ripple = n1.rg+n2.gr-1.;
  float caustic = max(n1.b,n2.b);
  float d = distance(cameraPosition,vWorld);
  float fresnel = pow(max(0.,1.-viewDir.y+.061*ripple.y),2.);
  vec2 lookup = (w + ripple*vec2(1.,1.6))*uMapScale + vec2(.5,.25);
  vec4 shore = texture2D(uShore,lookup);
  float surf = smoothstep(.42,.93,shore.r);
  vec3 c = mix(uwater,udeep,saturateBB(fresnel*1.31+.08*ripple.y));
  c = mix(c,ushallows,.64*shore.r);
  c *= 1.-shore.g*.27;
  c += (.039*ripple.x + .062*ripple.y)*vec3(.56,1.,1.);
  c += uglitter*caustic*(.13+.18*surf)*(1.-smoothstep(11.,45.,d));
  // A reflected sky glow above the far water, dappled by the travelling normal field.
  vec3 refl=reflect(-viewDir,normalize(vec3(ripple.x*.115,1.,ripple.y*.081)));
  float glimmer = pow(saturateBB(dot(refl,uSun)),30.);
  c = mix(c,uhorizon,smoothstep(69.,165.,d)*.62);
  c += ubloom*(.27*glimmer+.78*pow(glimmer,11.));
  float streak = smoothstep(.31,.82,n1.a+n2.a-.72);
  c += uglitter * (.16+.64*glimmer) * streak;
  #if BB_REFLECT
    // Follow the reflected ray across the same shoreline texture. No second scene render.
    vec2 stride=(refl.xz/max(.19,viewDir.y+.054*ripple.y))*uMapScale;
    float nearBank=texture2D(uShore,lookup+stride*.72).b;
    float midBank=texture2D(uShore,lookup+stride*2.1).b;
    float crown=texture2D(uShore,lookup+stride*(5.9+.73*ripple.x)).a;
    float cover=.59*nearBank+.41*midBank;
    vec3 mirror=uStage==0?vec3(.04,.52,.61):uStage==1?vec3(.51,.23,.49):vec3(.08,.09,.31);
    float mask=1.-smoothstep(66.,150.,d);
    c=mix(c,mirror,mask*(.49*cover+.27*crown)*(.7+.48*fresnel));
    c+=.11*vec3(.54,.73,.64)*streak*(cover+crown);
  #endif
  // Two bands of white surf run around the waterline of each beach.
  float foam = smoothstep(.78,.91,shore.r+.042*sin(66.*shore.r+2.8*t)+.071*ripple.x);
  foam += max(0.,1.-abs(shore.r-.675-.05*sin(2.6*t+3.*ripple.y))*39.)*.63;
  c=mix(c,mix(uglitter,vec3(1.),.46),saturateBB(foam));
  if(uStage==2){
    vec2 a = vec2(viewDir.x+ripple.x*.08,viewDir.y+ripple.y*.078);
    c+=auroraBB(a)*.36;
    c+=vec3(.06,.075,.23)*(1.-pow(abs(viewDir.y),1.45));
  }
  gl_FragColor=vec4(mix(c,uhorizon,smoothstep(135.,204.,d)),1.);
}`,xp=Br+`
attribute vec3 tint;
attribute vec2 effect;
varying vec3 vTint;
varying vec3 vNormalBB;
varying vec3 vWorld;
varying vec2 vEffect;
void main(){
  vec3 p=(modelMatrix*vec4(position,1.)).xyz;
  float phase=effect.y;
  float kind=effect.x;
  if(kind==1.){
    p.x+=1.5*sin(uTime*.11+phase*.37);
  } else if(kind==2.){
    p.x+=1.1*sin(uTime*.26+phase);
    p.y+=.59*cos(uTime*.51+phase);
    p.z+=.29*cos(uTime*.28+phase);
  } else if(kind==4.){
    p.y+=.12*sin(uTime*5.+phase);
  } else if(kind==6.){
    p.x+=.18*phase*sin(uTime*1.5+p.x*.49+p.z*.8);
    p.y+=.09*phase*sin(uTime*1.1+p.x*.9+p.z*.8);
  } else if(kind==7.){
    p.y+=.16*sin(uTime*2.+phase);
    p.x+=.19*sin(uTime+phase);
  } else if(kind==8.){
    p.x+=18.*sin(uTime*.081);
    p.y+=.7*sin(uTime*.52+p.z)+phase*(.39*sin(uTime*3.6+p.z*.7)+.15);
  }
  vWorld=p;
  vTint=tint;
  vNormalBB=normal;
  vEffect=effect;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,yp=Br+`
varying vec3 vTint;
varying vec3 vNormalBB;
varying vec3 vWorld;
varying vec2 vEffect;
void main(){
  vec3 n=normalize(vNormalBB);
  vec3 view=normalize(cameraPosition-vWorld);
  float d=distance(cameraPosition,vWorld);
  vec3 light=normalize(vec3(uSun.x*1.7,.89,.32));
  float nl=dot(n,light);
  float wrap=smoothstep(-.63,1.,nl);
  float rim=pow(saturateBB(1.-abs(dot(n,view))),2.6);
  float skyLight=.5+.5*n.y;
  float shine=dot(n,normalize(view+light));
  float back=saturateBB(dot(n,uSun)*.79+.36);
  float spec=pow(saturateBB(shine),34.);
  float kind=floor(vEffect.x+.5);
  vec3 fog=uFog;
  vec3 tint=vTint;
  float haze=smoothstep(27.,150.,d)*.49+.44*smoothstep(88.,157.,d);
  vec3 c;
  if(kind==1.){
    // The flattened bases are cool, with broad peach-coloured tops and a translucent edge.
    float body=smoothstep(-.36,1.16,nl*.47+n.y*.54+tint.r*.84-.24);
    c=mix(ucloud,ucloudTop,body);
    c+=.19*ubloom*rim*back+.08*ubloom*spec;
    c+=.076*vec3(.81,.72,1.)*rim;
    haze=.08+.19*smoothstep(77.,218.,d);
    fog=mix(uhorizon,umiddle,.23);
  }else if(kind==3.){
    // Falling threads of light, wrapping around a rounded rock lip.
    float v=vEffect.y;
    float streak=sin(vWorld.y*1.74+uTime*13.+v*8.);
    float ribbon=.55*sin(v*23.)+.29*cos(v*55.)+.16*cos(v*91.);
    c=mix(tint,uglitter,.65+.21*ribbon+.12*streak);
    c+=.32*vec3(1.)*pow(abs(ribbon),3.);
  } else if(kind==5.){
    c=tint*(.85+.23*cos(vEffect.y+uTime*2.))+.34*uglitter*rim;
  } else {
    vec3 ambient=ushade*(.52+.23*skyLight)+.058;
    vec3 bounce=vec3(.057,.065,.14)*(1.-skyLight)*(.96-.65*wrap);
    vec3 direct=ukey*vec3(1.12,1.09,1.06)+vec3(.08,.052,.04);
    float diff=smoothstep(-.52,1.,nl);
    float gloss=.13;
    if(kind==9.){
      // Weathered slate, with damp ledges below mossy caps.
      vec2 q=vWorld.xz;
      float r=sin(q.x*1.8+q.y*.75+vWorld.y*.095)+.55*cos(q.y*2.3+q.x*.9);
      float cap=smoothstep(.68,.88,vEffect.y+.033*r);
      tint*=.93+.124*r;
      tint=mix(tint,vec3(.23,.63,.29),cap*.63);
      tint*=1.-.26*smoothstep(.69,.81,vEffect.y);
      bounce+=vec3(.02,.12,.16)*(1.-smoothstep(-4.,.5,vWorld.y));
      gloss=.08;
    }else if(kind==2.||kind==7.){
      // Pearlescent fabric. The sky forms a soft second reflection in the rim.
      float band=smoothstep(.48,.88,shine);
      gloss=.29;
      bounce+=vec3(.11,.06,.04)*pow(1.-skyLight,2.);
      bounce+=.135*band*ubloom;
      bounce+=.17*rim*vec3(.41,.78,1.);
      bounce+=.35*pow(saturateBB(shine),131.)*ukey;
      haze*=.94;
    }else if(kind==10.||kind==6.){
      bounce+=.18*back*vec3(1.,1.,.06)*skyLight;
      gloss=.16;
    }
    c=tint*mix(ambient,direct,diff)+bounce;
    c+=(.24*ubloom*back+.1*vec3(.43,.76,1.))*rim;
    c+=spec*ukey*gloss;
    if(kind==4.)c=mix(c,uglitter,.4);
    if(uStage==2)c+=.29*rim*uglitter;
  }
  float mist=(1.-smoothstep(-5.,2.6,vWorld.y))*smoothstep(34.,98.,d);
  c=mix(c,fog,clamp(haze+.24*mist,0.,.96));
  gl_FragColor=vec4(c,1.);
}`,vp=Br+`
attribute vec2 info;
varying float vFade;
void main(){
  vec3 p=position;
  float pulse=sin(uTime*info.x+info.y)*.5+.5;
  vFade=pulse*pulse*pulse;
  vec4 eye=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*eye;
  gl_PointSize=clamp((6.+vFade*11.)*22./max(13.,-eye.z),1.,27.);
}`,_p=Br+`
varying float vFade;
void main(){
  vec2 uv=gl_PointCoord*2.-1.;
  float k=twinkleBB(uv);
  gl_FragColor=vec4(mix(vec3(1.),uglitter,.39),vFade*k);
}`;var Re=Math.PI*2,we=-4,{sin:Gt,cos:ie,pow:Or,abs:Ni,max:Je,min:On,sqrt:Jo,floor:is}=Math,zr=i=>On(1,Je(0,i));function xu(i){return()=>(i=Math.imul(1664525,i)+1013904223|0,(i>>>0)/4294967296)}var gu;function e_(){if(!gu){let e=gu=new Uint8Array(147456),n=xu(710),s=13,r=Array.from({length:s*s},()=>[.07+.86*n(),.07+.86*n()]);for(let o=0,a=0;o<192;o++)for(let c=0;c<192;c++){let l=c*Re/192,u=o*Re/192,h=c*s/192+.16*Gt(4*l+Gt(4*u))+.11*Gt(8*u+2*l),f=o*s/192+.16*ie(6*u+2*l)+.06*ie(9*l+8*u),d=is(h),m=is(f),x=10,g=10;for(let E=m-1;E<=m+1;E++)for(let T=d-1;T<=d+1;T++){let S=r[(T+s)%s+(E+s)%s*s],w=(S[0]+T-h)**2+(S[1]+E-f)**2;w<x?(g=x,x=w):w<g&&(g=w)}let p=l+Gt(u*5)*.13,y=u+Gt(l*4)*.11,v=Gt(p*5+y*2)+.62*ie(16*l+9*y)+.28*Gt(23*y+30*l),_=Gt(y*7-p*4)+.59*Gt(16*y+5*p)+.27*ie(24*p+34*u);e[a++]=128+60*v,e[a++]=128+60*_,e[a++]=255*Or(1-zr((Jo(g)-Jo(x))*4.7),2),e[a++]=255*zr(.33*_+.21*v+.17*n()+.239)}}let t=new As(gu,192,192);return t.wrapS=t.wrapT=xr,t.generateMipmaps=!0,t.minFilter=ri,t.magFilter=tn,t.needsUpdate=!0,t}var yu=class{constructor(t){this.w=288,this.h=Je(384,Math.ceil(t*2)+256),this.d=new Uint8Array(this.w*this.h*4),this.scale=new ot(1/this.w,-1/this.h)}beach(t,e,n,s){let r=t+this.w*.5,o=-e+this.h*.25,a=Je(2.4,On(7,n*.75));for(let c=Je(0,is(o-s-a));c<On(this.h,o+s+a+1);c++)for(let l=Je(0,is(r-n-a));l<On(this.w,r+n+a+1);l++){let u=Jo(((l+.5-r)/n)**2+((c+.5-o)/s)**2),h=zr(1.06+(1-u)*n/a),f=4*(c*this.w+l);this.d[f]=Je(this.d[f],255*h)}}occupancy(t,e,n,s,r=!1,o=1){let a=t+this.w*.5,c=-e+this.h*.25;for(let l=Je(0,is(c-s-1));l<On(this.h,c+s+1);l++)for(let u=Je(0,is(a-n-1));u<On(this.w,a+n+1);u++){let h=((u+.5-a)/n)**2+((l+.5-c)/s)**2,f=4*(l*this.w+u)+(r?3:2);this.d[f]=Je(this.d[f],255*zr((1-h)*2)*o)}}shade(t,e,n,s){let r=t+this.w*.5,o=-e+this.h*.25;for(let a=Je(0,is(o-s-2));a<On(this.h,o+s+2);a++)for(let c=Je(0,is(r-n-2));c<On(this.w,r+n+2);c++){let l=zr(On(n-Ni(c+.5-r),s-Ni(a+.5-o))*.38+.62),u=4*(a*this.w+c)+1;this.d[u]=Je(this.d[u],255*l)}}map(){let t=new As(this.d,this.w,this.h);return t.magFilter=t.minFilter=tn,t.needsUpdate=!0,t}},Ui=class{constructor(){ms(this,"p",[]);ms(this,"n",[]);ms(this,"c",[]);ms(this,"fx",[]);ms(this,"index",[]);ms(this,"coarse",[])}point(t,e,n,s,r,o,a,c=0,l=0,u=1){let h=this.p.length/3;return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push((a>>16&255)/255*u,(a>>8&255)/255*u,(a&255)/255*u),this.fx.push(c,l),h}quad(t,e,n,s,r=!1){this.index.push(t,e,n,n,s,t),r&&this.index.push(n,e,t,t,s,n),this.coarse.push(t,e,n,n,s,t),r&&this.coarse.push(n,e,t,t,s,n)}ball(t,e,n,s,r,o,a,c=8,l=5,u=0,h=0,f=1){let d=this.p.length/3;for(let g=0;g<=l;g++){let p=(g/l-.5)*Math.PI,y=Gt(p),v=ie(p),_=f===1?v:Or(v,f),E=f===1?y:Math.sign(y)*Or(Ni(y),f);for(let T=0;T<c;T++){let S=Re*T/c,w=ie(S),M=Gt(S),b=u===9,C=b?1+.058*Gt(4*S+t)+.072*ie(3*S-n)+.045*ie(5*S+E):1,L=b?.27*Gt(3*S+n)-.23*ie(4*S+t):0,D=(w-L*M)*v/s,F=y/r,V=(M+L*w)*v/o,z=1/Jo(D*D+F*F+V*V),G=u===1?.54+.44*y:u===10?.82+.18*y:.89+.11*y,O=b?.26+.74*E:h,J=this.point(t+s*_*w*C,e+r*E,n+o*_*M*C,D*z,F*z,V*z,a,u,O,G);if(g>0){let rt=J-c,mt=d+g*c+(T+1)%c;g<l&&this.index.push(rt,J,mt),g>1&&this.index.push(mt,mt-c,rt)}}}if(s<.32)return;let m=c<=6?1:2,x=l<=4||u===10&&s>3?1:2;for(let g=0;g<l;g+=x){let p=d+g*c,y=d+On(l,g+x)*c;for(let v=0;v<c;v+=m){let _=v+m>=c?0:v+m;g+x<l&&this.coarse.push(p+v,y+v,y+_),g>0&&this.coarse.push(y+_,p+_,p+v)}}}lathe(t,e,n,s,r,o=8,a=0,c=0){let l=this.p.length/3;for(let u=0;u<s.length;u++){let[h,f,d=0,m=0,x=1]=s[u],g=s[Je(0,u-1)],p=s[On(s.length-1,u+1)],y=p[0]-g[0],v=p[1]-g[1],_=Je(1e-4,Math.hypot(y,v));for(let E=0;E<o;E++){let T=Re*E/o,S=ie(T),w=Gt(T),M=this.point(t+d+f*S,e+h,n+m+f*w,S*y/_,-v/_,w*y/_,r,a,c,x);if(u){let b=l+u*o+(E+1)%o;this.quad(M-o,M,b,b-o)}}}}darken(t,e,n,s,r,o,a,c,l){let u=this.p,h=this.c;for(let f=t;f<e;f+=3){let d=(u[f+1]-s)/a;if(Ni(d)>1)continue;let m=(u[f]-n)/o,x=(u[f+2]-r)/c,g=Je(0,1-m*m-d*d-x*x),p=g*g*l;h[f]*=1-p,h[f+1]*=1-p*.92,h[f+2]*=1-p*.57}}finish(t){let e=new me;for(let[n,s,r]of[["position",this.p,3],["normal",this.n,3],["tint",this.c,3],["effect",this.fx,2]])e.setAttribute(n,new Bt(s,r));return e.setIndex(t?this.index.concat(this.coarse):this.index),e.userData.fullCount=this.index.length,e.setDrawRange(0,this.index.length),e.computeBoundingSphere(),e}};function Mp(i,t,e,n,s,r,o,a,c,l){let u=[],h=ie(o)*r,f=Gt(o)*r,d=l?6:4;for(let v=0;v<d;v++){let _=v/d,E=s*(.05-.021*_);u.push([s*_,E,h*Or(_,1.86),f*_*_,.72]);let T=(v+.9)/d;u.push([s*T,E,h*Or(T,1.86),f*T*T,1])}let m=t+h,x=e+s,g=n+f;u.push([s,s*.038,h,f,.7]),i.lathe(t,e,n,u,14121271,7);let p=c===2?[6678527,5354751,9929981]:[8510761,4374081,11855148],y=l?9:7;for(let v=0;v<y;v++){let _=o+Re*v/y,E=ie(_),T=Gt(_),S=v%2?.07:.205,w=(.39+.18*a())*s,M=.1+a()*.14,b=p[v%3],C=l?9:6;for(let L=0;L<=C;L++){let D=L/C,F=.106*s*Or(Gt(Math.PI*D),.63)*(L%2?1:.82),V=4*S*D*(1-D)-M*D*D,z=.54,G=2*D*M-4*S*(1-2*D);for(let O=-1;O<=1;O++){let J=O*F,rt=i.point(m+E*w*D-T*J,x+s*V-.29*Ni(J),g+T*w*D+E*J,E*G-T*O*.39,z,T*G+E*O*.39,b,6,D,.88+.12*D-.04*Ni(O));L&&O>-1&&i.quad(rt-4,rt-3,rt,rt-1,!0)}}}for(let v=0;v<3;v++){let _=v*Re/3;i.ball(m+ie(_)*.064*s,x-.042*s,g+Gt(_)*.064*s,.06*s,.068*s,.063*s,9981983,6,4)}}function gl(i,t,e,n,s,r,o,a,c,l,u,h){for(let f=0;f<a;f++){let d=o[f%o.length];for(let m=0;m<r.length;m++){let[x,g]=r[m],p=r[Je(m-1,0)],y=r[On(m+1,r.length-1)],v=y[0]-p[0],_=y[1]-p[1],E=Je(.001,Math.hypot(v,_));for(let T=0;T<=c;T++){let S=(f+T/c)*Re/a,w=ie(S),M=Gt(S),b=Gt(T/c*Math.PI),C=h===0?.035*b:0,L=h===1?.11*(1-b)*(1-m/(r.length-1)):0,D=h===0?.23*ie(T/c*Math.PI):0,F=i.point(t+s*g*(1+C)*w,e+s*(x+L),n+s*g*(1+C)*M,ie(S-D)*v/E,-_/E,Gt(S-D)*v/E,d,l,u,.9+.1*b);m&&T&&i.quad(F-c-2,F-1,F,F-c-1,h===1)}}}}var Yo=16774882;function n_(i,t,e,n,s,r,o,a,c){for(let h=0;h<4;h++){let f=Re*(h+.5)/4;i.lathe(t,e,n,[[-1.57*s,.013*s,.15*s*ie(f),.15*s*Gt(f)],[-.87*s,.015*s,.42*s*ie(f),.42*s*Gt(f)]],11690030,4,2,o)}let l=[[-1.89,.005],[-1.86,.164],[-1.58,.185],[-1.56,.213],[-1.5,.213],[-1.49,.155]].map(([h,f])=>[h*s,f*s]);i.lathe(t,e,n,l,12477742,10,2,o),gl(i,t,e,n,s,[[-1.1,.24],[-.87,.41],[-.56,.72],[-.26,.91],[0,.981],[.31,.95],[.62,.77],[.83,.52],[.98,.245],[1,0]],r,10,a?4:2,2,o,0),i.lathe(t,e,n,[[-1.17*s,.24*s],[-1.14*s,.28*s],[-1.06*s,.28*s],[-1.03*s,.21*s]],c===2?10419199:16758829,10,2,o)}function i_(i,t,e,n,s,r){i.lathe(t,e,n,[[0,.047*s],[1.52*s,.047*s]],16771998,6),gl(i,t,e+1.1*s,n,s,[[0,1],[.26,.8],[.44,.52],[.55,.18],[.56,0]],[r,Yo],8,3,0,0,1),i.ball(t,e+1.66*s,n,.076*s,.09*s,.076*s,16764463,6,4)}function bp(i,t,e,n,s){let r=[];for(let o=0;o<=10;o++){let a=Math.PI*o*.1;r.push([-ie(a),Gt(a)])}gl(i,t,we+.29*n,e,n,r,[16532358,Yo,16763959,4709114,Yo,16763959],6,3,7,s,2),i.ball(t,we+1.26*n,e,.21*n,.07*n,.21*n,Yo,8,4,7,s)}function s_(i,t,e,n,s){for(let r of[-1,1])for(let o=0;o<=4;o++){let a=o/4,c=t+r*a*s,l=e+(.29*Gt(a*Math.PI)+.27*a)*s,u=n-.16*s*a,h=i.point(c,l,u-.075*s,0,.55,.82,16777215,8,a);i.point(c,l-.125*s*(1-a),u+.1*s,0,.68,.75,16776951,8,a),o&&i.quad(h-2,h-1,h+1,h,!0)}}function r_(i,t,e,n,s,r,o){let a=o?11:8,c=r()*Re;i.ball(t,e,n,1.54*s,.61*s,.91*s,16777215,a+1,6,1,c);for(let l=0;l<(o?10:6);l++){let u=s*(.35+.48*r()),h=l%3-1,f=Gt(l*2.2)*s*1.4,d=e+.32*s+.39*s*ie(l*2.2);i.ball(t+f,d+h*s*.11,n+h*.47*s,u*1.2,u,.94*u,16777215,a,o?7:5,1,c)}}function Sp(i,t,e,n,s,r,o,a){let c=e<0?-1:1,l=o===2?8285437:16767881,u=o===2?[6412015,10514943,15693311]:[5032780,9691955,3387725],h=o===2?5722284:11772048,f=i.p.length;i.ball(e,we-.16,n,s,1.5,s*.81,l,a?22:15,9),i.ball(e+.07*s*c,we+.18,n+.06*s,.78*s,1.81,.62*s,u[0],a?24:16,10,10);let d=i.p.length;i.darken(f,d,e+.2*s,we+1.7,n-.05*s,s*.62,2.5,s*.49,.38),i.darken(f,d,e,we+1.8,n,s*.22,2.5,s*.24,.57),i.darken(f,d,e-c*s*.42,we+1.4,n+s*.35,s*.34,1.2,s*.28,.55),t.beach(e,n,s,s*.82),t.occupancy(e,n,s*.93,s*.78),t.occupancy(e-c*.21*s,n,s*.43,s*.41,!0);for(let x=0;x<(a?12:8);x++){let g=Re*x/12,p=.07*s+r()*.11*s,y=e+ie(g)*s*.65,v=n+Gt(g)*s*.53,_=we+.98;if(i.ball(y,_,v,p,p*.91,p,u[x%3],8,5,10),i.darken(f,d,y,_-.11,v,p*1.89,p*1.72,p*1.83,.6),x%2===0&&i.ball(y+ie(g)*.3*s,we+.16,v+Gt(g)*.25*s,p,p*.86,p*.71,h,7,5),x%3===0&&a){for(let E=0;E<5;E++){let T=E*Re/5;i.ball(y+.19*ie(T)-.6*c,_+.48*p+.16*Gt(T),v+.46*p,.17,.16,.15,16733068,5,3)}i.ball(y-.67*c,_+.48*p,v+.58*p,.12,.13,.12,16768283,5,3)}}let m=1.08*s;Mp(i,e,we+1.65,n,m,m*.24,c>0?2.85:.32,r,o,a),Mp(i,e+c*.34*s,we+1.49,n-.17*s,m*.74,m*.19,c>0?-.28:3.11,r,o,!1),o!==2&&i_(i,e-c*s*.46,we+1.4,n+s*.35,s*.31,r()<.54?16727680:499711)}function o_(i,t,e,n,s,r,o,a){let c=n-we,l=a===2?[765865,8936946]:[562911,1367275];for(let u=0;u<3;u++){let h=s*(u===0?0:u===1?-.73:.84),f=s*(u===0?1.33:u===1?.41:.24),d=n-(u===0?0:s*.23);for(let m=0;m<=6;m++){let x=[0,.025,.062,.17,.32,.68,1][m],g=d-x*c,p=Jo(x)*s*1.16;for(let y=0;y<=6;y++){let v=y/6-.5,_=t-r*(p+.5*v*f-.34*v*v*f),E=e+p*.5+h+f*v,T=i.point(_,g,E,-.8*r,1/(m*4+1),.36,l[y%2],3,y/6+u*.71);y&&m&&i.quad(T-8,T-7,T,T-1,!0)}}}for(let u=0;u<12;u++){let h=(.1+.26*o())*s;i.ball(t-r*s*(1.1+.56*o()),we+h*.29,e+s*(o()*1.96-.47),h*1.3,h,h,16777215,6,4,4,u)}}function Zo(i,t,e,n,s,r,o,a,c,l){let u=e<0?-1:1,h=a===2?[4340374,4665488,3232429]:[4750235,5736843,8557955],f=a===2?[5487080,12476633,9218303]:[6800452,3379545,10475073],d=c?10:7,m=i.p.length;for(let x=0;x<d;x++){let g=Re*x/d,p=x>0?s*(.29+.19*o()):s*.69,y=e+(x?ie(g)*s*.75:0),v=n+(x?Gt(g)*s*.75:0),_=r*(1-(x?.19+.26*o():0)),E=h[x%3],T=i.p.length;if(i.ball(y,we+.26*_,v,p,.74*_,p*.89,E,c?12:8,7,9,0,.53),i.ball(y,we+.928*_,v,.99*p,.14*_,p*.89,f[x%3],9,6,10),i.darken(m,T,y,we+.51*_,v,p*1.66,_*.81,p*1.42,.61),c)for(let S=0;S<3;S++){let w=o()*Re,M=p*(.37+.13*Gt(1.74*w));if(i.ball(y+p*.67*ie(w),we+_,v+p*.62*Gt(w),M,M*.84,M,f[S],8,5,10),S===1){let b=p*.22;i.ball(y+p*.95*ie(w),we+.92*_,v+p*.91*Gt(w),b,b,b,f[2],6,4,10)}}}t&&(t.beach(e,n,s*1.12,s),t.occupancy(e,n,s*1.15,s*1.09),t.occupancy(e,n,s,s*.95,!0)),l&&o_(i,e-u*s*.68,n+s*.32,we+r*.94,s*.57,u,o,a)}function a_(i,t,e,n,s,r,o){gl(i,t,e,n,s,[[-.05,.96],[.13,1],[.46,.88],[.73,.6],[.84,.34],[.89,.08],[.89,0]],[o,9371644,o,o],12,2,2,r,1);for(let l=0;l<8;l++){let u=Re*l/8;i.ball(t+ie(u)*s*.99,e+.09*s,n+Gt(u)*s*.99,.068*s,.095*s,.068*s,9371644,5,4,2,r);let h=[];for(let f=0;f<=8;f++){let d=f/8,m=s*(.59+.11*Gt(f*1.26+l));h.unshift([-s*d*(1.25+.4*Gt(u*3)),s*(.075-.049*d),m*ie(u),m*Gt(u)])}i.lathe(t,e+.01*s,n,h,l%2?o:9371644,5,2,r)}}function c_(i,t,e,n,s){let r=[],o=[],a=e===2?350:Math.ceil(t*2.2+235);for(let u=0;u<a;u++)if(r.push((i()-.5)*(e===2?70:56),we+.12,20-i()*(t+85)),o.push(1.6+3.4*i(),i()*Re),e===2&&u<(n===0?43:94)){let h=i()*Re,f=16+i()*18;r.push(ie(h)*f,we+1.2+6*i(),Gt(h)*f),o.push(1.4+i()*2,i()*Re)}let c=new me;c.setAttribute("position",new Bt(r,3)),c.setAttribute("info",new Bt(o,2));let l=new le({uniforms:s,vertexShader:vp,fragmentShader:_p,transparent:!0,depthWrite:!1,blending:Ds});return new vo(c,l)}function l_(i,t,e,n){let s=[[-98,14,-86,16],[-88,15,-119,11],[-32,9,-141,6],[-15,4,-159,3.4],[35,8,-151,7],[75,14,-112,11],[95,22,-104,16],[109,14,-54,14]];for(let o=0;o<s.length;o++){let[a,c,l,u]=s[o];r_(i,a,c,l,u,t,n&&(o<2||o>4))}let r=e===2?6765725:4037275;for(let o=0;o<21;o++){let a=o%2?1:-1,c=(9+o*5.51)*a,l=zr(Ni(c)/94);i.ball(c,we-4-t()*4,-156+t()*28,14+t()*14,12+t()*8+l*7,18,r,11,8,0,0,.97)}}function h_(i,t,e,n,s,r){let o=r===0?[47354,16762918,16726382]:[9793784,16736411,16757845],a=.84,c=.54*s,l=24,u=8;for(let h=0;h<3;h++){let f=8.6+h*1.34;for(let d=0;d<=l;d++){let m=d*Math.PI/l;for(let x=0;x<=u;x++){let g=x*Re/u,p=f+.73*ie(g),y=ie(m)*p,v=ie(m)*ie(g),_=Gt(g),E=i.point(e+y*a-.73*_*c,we+.36+Gt(m)*p,n+y*c+.73*_*a,v*a-_*c,Gt(m)*ie(g),v*c+_*a,o[h],7,2.3);d&&x&&i.quad(E-u-2,E-1,E,E-u-1)}}}for(let h of[-1,1]){let f=e+h*9.7*a,d=n+h*9.7*c;t.beach(f,d,3.7,1.72),t.occupancy(f,d,5,2.8);for(let m=0;m<6;m++){let x=(m-2.5)*1.26,g=2.33-.28*Ni(x);i.ball(f+x,we+.31,d+.91*Gt(m),g,g*1.08,g,16776703,8,5,4,m)}}}function u_(i,t,e,n,s,r){let o=s!==0,a=n===0?[[16728184,16760877],[2733559,Yo],[16399998,16775382]]:[[7560436,15886283],[16745293,16774298],[16728972,16762981]];for(let l of e.platforms)t.shade(l.baseX+2,-l.s+1,l.w*.5,l.d*.5);for(let l=-1;l<=Math.ceil((e.length+50)/36);l++){let u=l%2?1:-1,h=19+l*36,f=6.4+r()*1.8,d=u*(16+f+3.6*r()),m=new Ui;Sp(m,t,d,-h,f,r,n,o);let x=u*(15.3+r()*1.17);bp(m,x,-h+5.2,1.19,r()*Re),t.occupancy(x,-h+5.2,1.35,1.35,!1,.78),t.shade(x,-h+5.2,1.08,1.2),l%3===0&&(bp(m,-u*16.1,-h-7.7,1.12,r()*Re),t.occupancy(-u*16.1,-h-7.7,1.35,1.35,!1,.72),t.shade(-u*16.1,-h-7.7,1.1,1.2)),(l===1||l===4||l===7)&&h_(m,t,-u*30.2,-h-7,-u,n),i(m,"Lagoon",139);let g=new Ui,p=n===0?2.76:2.45,y=17+r()*10;if(n_(g,-u*(l===0?19.25:y),7+r()*5,-h-13,p+r()*1.3,a[(l+3)%3],r()*Re,o,n),l%3===0)for(let v=0;v<4;v++)s_(g,-u*(16+v*2.4),8.3+Gt(v)*2,-h-35-v*1.5,1.16);if(i(g,"Airships",141),l%3!==1){let v=new Ui,_=12+r()*11,E=-u*(42+r()*21);Zo(v,t,E,-h,12+r()*6,_,r,n,o,!0),Zo(v,t,E*1.11,-h-21,11,_*.62,r,n,!1,!1),i(v,"Falls",166)}}let c=new Ui;Zo(c,t,5,-e.length-82,22,18,r,n,o,!0),i(c,"Headland",170)}function f_(i,t,e,n,s){let r=[16542443,909802,9656319,16746949],o=n!==0,a=new Ui;for(let c=0;c<10;c++){let l=c*Re/10+.17,u=23+s()*6,h=u*ie(l),f=u*Gt(l);f>5||(a_(a,h,-2+s()*3.5,f,1.4+s()*.77,s()*Re,r[c%4]),t.shade(h,-1+f,2.7,2.4),t.occupancy(h,f,2.5,2.7))}i(a,"Jellies");for(let c of[-1,1]){let l=new Ui;Sp(l,t,c*31,-9,7.2,s,e,o),Zo(l,t,c*33,-56,14,16,s,e,o,!0),Zo(l,t,c*15,-69,12,9,s,e,!1,!1),i(l,"Moonlight")}}var ml=class{constructor(t,e,n=1){let{stage:s,map:r}=e,o=xu([2677936890,2334645819,1991354748][s]);this.scene=t,this.previousFog=t.fog,this.fog=t.fog=up(s);let a=this.root=new qn;a.name="Bounce Bay \xB7 environment",t.add(a);let c=this.uniforms=fp(s),l=new yu(r.length),u=new le({uniforms:c,vertexShader:xp,fragmentShader:yp});this.parts=[],this.lodDistance=[64,76,92][n]||76;let h=(x,g,p)=>{let y=new te(x.finish(p),u);return y.name=g,y.renderOrder=20,a.add(y),p&&this.parts.push({mesh:y,far:p}),y},f=new Ui;l_(f,xu(782+s*977),s,n===2),this.horizon=h(f,"Clouds"),s===2?f_(h,l,s,n,o):u_(h,l,r,s,n,o);let d=new te(new Fe(2,2),new le({uniforms:c,vertexShader:dp,fragmentShader:pp,depthWrite:!1}));this.wave=e_(),this.shore=l.map();let m=new te(new Fe(520,520),new le({defines:{BB_REFLECT:n?1:0},uniforms:{...c,uWave:{value:this.wave},uShore:{value:this.shore},uMapScale:{value:l.scale}},vertexShader:mp,fragmentShader:gp,side:Ye}));d.frustumCulled=m.frustumCulled=!1,d.renderOrder=24,m.renderOrder=19,a.add(m,d,c_(o,r.length,s,n,c))}update(t,e,n){this.uniforms.uTime.value+=e;let s=n.position;this.horizon.position.set(s.x*.91,0,s.z);for(let{mesh:r,far:o}of this.parts){let a=r.geometry,c=a.boundingSphere;if(r.visible=Ni(c.center.z-s.z)<o,!r.visible)continue;let l=a.userData.fullCount;c.center.distanceTo(s)>this.lodDistance?a.setDrawRange(l,a.index.count-l):a.setDrawRange(0,l)}}dispose(){this.scene.fog===this.fog&&(this.scene.fog=this.previousFog);let t=new Set;this.root.traverse(e=>{e.geometry?.dispose(),e.material&&t.add(e.material)});for(let e of t)e.dispose();this.shore.dispose(),this.wave.dispose(),this.root.removeFromParent()}};var d_=Math.PI*2,_u=35,Tp=120,xn=["\u6674\u6D6A\u51B2\u523A","\u665A\u971E\u98DE\u8DC3","\u6781\u5149\u661F\u73AF"];function p_(i){let t={stage:i,name:xn[i],start:0,length:0,finish:0,radius:0,platforms:[],sections:[],checkpoints:[],hazards:[],pads:[],coins:[]};function e(m,x,g,p,y,v,_=!1,E=null){let T=t.sections[t.sections.length-1];(!T||T.from!==x)&&(T={from:x,to:g,options:[]},t.sections.push(T));let S={id:t.platforms.length,section:t.sections.length-1,type:m,x:p,s:(x+g)/2,w:y,d:g-x,y:v,rail:_,r:m==="disc"?y/2:0,from:x,to:g,baseX:p,moving:!!E,motion:E,vx:0};return T.options.push(S),t.platforms.push(S),S}function n(m,x,g,p,y,v){return e("deck",m,x,g,p,y,!!v)}function s(m,x,g,p,y){return e("disc",m,x,g,x-m,p,!1,y)}function r(m,x){t.checkpoints.push({x:m.x,y:m.y,s:x,w:m.w,pid:m.id})}function o(m){t.length=t.finish=m}function a(m,x,g,p,y,v){t.pads.push({type:m,x:g,s:p,y:x.y,w:y,d:v,pid:x.id})}function c(m,x,g,p=3.2,y=4.2){a("boost",m,x,g,p,y)}function l(m,x,g,p,y=2.6){a("spring",m,x,g,p,y)}function u(m,x,...g){for(let p of g)t.coins.push({x,y:m.y+1.02,s:p,active:!0,pid:m.id,dx:x-m.baseX,moving:m.moving,respawn:0})}function h(m,x,g,p,y,v=0){t.hazards.push({type:"bar",x,s:g,y:m.y,r:.23,h:.67,arm:p,speed:y,phase:v,a:v})}function f(m,x,g,p=1,y=null,v=1.85){t.hazards.push({type:"bumper",x,s:g,y:m.y,h:v,r:p,moving:!!y,baseX:x,motion:y,vx:0})}function d(m,x,g,p,y,v=0){t.hazards.push({type:"swing",x,s:g,y:m.y,r:1.37,h:1.37,cx:x,cy:m.y+9.7,amplitude:p,speed:y,phase:v,vx:0,moving:!0})}return{map:t,deck:n,disc:s,checkpoint:r,finish:o,boost:c,spring:l,coins:u,bar:h,bumper:f,swing:d}}function m_(i){let{deck:t,disc:e,checkpoint:n,finish:s,boost:r,spring:o,coins:a,bar:c,bumper:l,swing:u}=i,h=t(-8,55,0,16,0,!0);r(h,0,11,4.3),r(h,-5.35,28),r(h,5.35,28),l(h,-3.35,21,1.04),l(h,3.35,21,1.04),l(h,0,34,1.12,[2.7,1.42,.8]),l(h,-5.8,41,1.02),l(h,5.8,41,1.02),o(h,0,52.8,15.7),a(h,0,7,14,19,24,43,47,51),a(h,-5.35,26,31,36),a(h,5.35,26,31,36),h=t(59,108,1,15.5,1,!0),n(h,65),r(h,-4.7,69,2.85),r(h,6.7,69,2.85),c(h,1,78,5.35,1.27,1.2),u(h,1,93,5.55,1.09,.38),o(h,-3.4,105.8,6.2),a(h,-4.7,66,72,78,84),a(h,6.7,66,72,78,84),a(h,-2.9,99,104),a(h,2.8,99,104),h=t(111,147,-4.35,7.25,2.45),r(h,-4.35,119,4.9),r(h,-4.35,134,4.9),a(h,-4.35,118,122,126,130,134,138,142),h=t(111,147,3.82,8.45,.45),c(h,3.82,127,3.12,-1.55),a(h,1.05,117,121,126,131,136,141),h=t(149,201,-1,16.5,.5),n(h,155),c(h,-3.45,166,5.05,1.23,-.5),c(h,2.25,181,4.45,-1.44,1),r(h,3.9,163,3.8),r(h,-5.6,178,3.8),o(h,.65,198.8,12.5),a(h,3.9,158,162,166,170),a(h,-5.6,174,178,182,186),a(h,.6,190,194,198),h=e(206,220,1.55,1.65),o(h,1.55,217.35,8,2),a(h,1.55,211,215),h=e(223,237,-1.35,2),a(h,-1.35,228,232),h=t(239,285,-.4,16,.55,!0),n(h,245),u(h,-.4,255,6.1,1.28,-1.2),l(h,-4.35,266,1.2),l(h,3.55,266,1.2),l(h,-.4,274,1.23,[3,1.53,1.3]),o(h,-.4,282.8,7.75),a(h,-3.5,248,252),a(h,2.7,248,252),a(h,-.4,261,265,269,279),h=t(289,342,0,16,.25,!0),n(h,295),c(h,0,304,5.65,-1.42,.6),r(h,-4.6,313,4.1),r(h,4.6,313,4.1),l(h,0,320,1.25,[2.7,1.71,0]),a(h,-4.6,308,312,316,320,324,328),a(h,4.6,308,312,316,320,324,328),s(331)}function g_(i){let{deck:t,disc:e,checkpoint:n,finish:s,boost:r,spring:o,coins:a,bar:c,bumper:l,swing:u}=i,h=t(-8,48,0,16,0,!0);r(h,0,11,4.4),l(h,-3.5,23,1.25,[2.2,1.41,0],2.15),l(h,3.5,23,1.25,[2.2,1.41,Math.PI],2.15),u(h,0,35,6,1.2,-.55),o(h,-.95,45.8,13.5),a(h,0,7,14,18,23,28),a(h,-2.55,39,43),a(h,2.55,39,43),h=t(52,81,-1.7,13,1.35),n(h,57),l(h,-1.6,65,1.25,[3.9,1.25,2],2),r(h,-3.9,73),a(h,-3.9,70,74,78),a(h,1.8,70,74,78),h=e(84,96,0,1.75,[2.55,1.04,.55]),a(h,0,88,92),h=e(98.5,110.5,2,2.15,[3.2,1.17,3.25]),a(h,2,102.5,106.5),h=t(113.5,158,2,16,.95,!0),n(h,119),c(h,2,132,5.5,1.48,.9),u(h,2,145,6.3,1.35,1.4),o(h,-3.3,155.8,4.9),a(h,-3.45,123,127,131,135),a(h,7.45,123,127,131,135),a(h,-3.3,150,154),a(h,4.4,150,154),h=t(161.5,195,-4.4,6.8,2.8),r(h,-4.4,170,4.4),l(h,-4.4,183,1,[1.85,1.64,-.6],1.5),a(h,-4.4,167,171,175,179,188,192),h=t(161.5,195,4.45,8.1,.45),c(h,4.45,178,3.1,-1.63,1.5),a(h,1.85,167,171,175,179,183,187,191),h=t(197.5,232,.3,15.5,.25,!0),n(h,204),c(h,.3,218,5.8,-1.67,.4),o(h,-.65,229.8,12.4),a(h,-4.8,208,212,216,220,224),a(h,5.4,208,212,216,220,224),h=e(237,250,-2,1.75,[1.8,.88,0]),a(h,-2,242,246),h=e(252,264,1.75,2.15,[2.9,1.18,1.8]),a(h,1.75,256,260),h=e(266.5,278.5,-1.6,2.65,[1.15,1.6,0]),a(h,-1.6,270.5,274.5),h=t(281,349,0,16,.35,!0),n(h,287),u(h,0,299,6.45,1.28),c(h,0,312,5.75,1.62,-.45),r(h,-5.5,318,3.6),r(h,5.5,318,3.6),l(h,0,327,1.26,[3.45,1.84,.38],2.2),a(h,-5.5,307,311,315,319,323,327,331,335),a(h,5.5,307,311,315,319,323,327,331,335),s(337)}function x_({map:i,disc:t,bar:e}){i.radius=11.25;let n=t(-i.radius,i.radius,0,0);e(n,0,0,10.6,.66,0),i.hazards.push({type:"wave",x:0,s:0,y:0,h:.32,r:0,speed:0,warning:!1,active:!1});for(let s=0;s<8;s++){let r=s/8*d_+.26,o=s%2?.47:.78;i.coins.push({x:0,y:1.05,s:0,active:!0,respawn:0,moving:!0,ax:o*Math.cos(r),as:o*Math.sin(r)})}}function xl(i=0){let t=p_(i);return[m_,g_,x_][i](t),Ko(t.map,0),t.map}function jo(i,t){if(!i.motion)return i.x;let[e,n,s]=i.motion;return i.baseX+e*Math.sin(n*t+s)}function wp(i,t){let[e,n,s]=i.motion,r=n*t+s;i.x=i.baseX+e*Math.sin(r),i.vx=e*n*Math.cos(r)}var vu=[6,12,18,23.5,28.5,33];function y_(i,t){let e=i.platforms[0],n=Math.min(1,Math.max(0,(t-2)/(_u-2)));e.r=i.radius=11.25-5.15*n,e.w=e.d=e.r*2,e.to=e.r,e.from=-e.r;let[s,r]=i.hazards;s.arm=e.r-.65,s.speed=.66+.032*t,s.a=.66*t+.016*t*t;let o=0;for(;o+1<vu.length&&t>=vu[o+1]-1;)o++;let a=t-vu[o];r.speed=5.1+o*.26,r.warning=a>=-1&&a<0,r.r=.74+Math.max(0,a)*r.speed,r.active=a>=0&&r.r<=e.r+.6;for(let c of i.coins)c.x=c.ax*e.r,c.s=c.as*e.r,!c.active&&t>=c.respawn&&(c.active=!0)}function Ko(i,t){if(i.stage===2)return y_(i,t);for(let e of i.platforms)e.moving&&wp(e,t);for(let e of i.coins)e.moving&&(e.x=i.platforms[e.pid].x+e.dx);for(let e of i.hazards)if(e.type==="bar")e.a=e.phase+t*e.speed;else if(e.type==="swing"){let n=t*e.speed+e.phase,s=e.amplitude*Math.sin(n),r=e.cy-e.y-e.r+.08;e.x=e.cx+s,e.h=e.cy-e.y-Math.sqrt(r*r-s*s),e.vx=e.amplitude*e.speed*Math.cos(n)}else e.moving&&wp(e,t)}var rn=1/60,Qo=.32,Su=3,Rp=8.65,Mu=.55,v_=25.5,Ap=-3.46,yl=Object.freeze({x:0,s:0,jump:!1,dash:!1}),Ep=["\u871C\u6843\u6C7D\u6C34","\u6D77\u76D0\u5377","\u5C0F\u9EA6\u82BD","\u67E0\u6AAC\u8336","\u9165\u9165","\u4E91\u6735\u7CD6","\u897F\u74DC\u51B0","\u5C0F\u6CE1\u8299","\u6930\u5976\u51BB","\u5575\u5575","\u6A58\u5B50\u9171"],yn=(i,t,e)=>Math.max(t,Math.min(i,e)),Fi=i=>i*i,ss=i=>i>rn+1e-8?i-rn:0;function rs(i,t,e){let n=i^Math.imul(t+1,73244475)^Math.imul(e+73,668265261);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function bu(i,t,e,n=0){return i.type==="disc"?Fi(t-i.x)+Fi(e-i.s)<=Fi(i.r+n):Math.abs(t-i.x)<=i.w/2+n&&Math.abs(e-i.s)<=i.d/2+n}function __(i,t){return Math.abs(i.s-t.s)<=t.d/2+.09&&Math.abs(i.x-t.x)<=t.w/2+.09}function M_(i,t,e,n){let s=t===0||i.mode==="duo",r=i.seed,o=0,a=0;i.stage===2?(o=t%2?3.95:-3.95,a=t<2?-3.95:3.95):i.mode==="duo"?o=t?2.25:-2.25:i.count>1&&([o,a]=[[0,-2.15],[-4.35,0],[1.45,0],[-1.45,0],[4.35,0],[-2.8,2.15],[2.8,2.15],[0,2.15],[-5.6,2.15],[5.6,2.15],[-3.15,-2.15],[3.15,-2.15]][t]);let c=s?1:yn((i.count-t-.5)/(i.count-1)+(rs(r,t,1)-.5)*.16,.05,.97),l=s?1:i.stage===0?.65+.34*c:i.stage===1?.72+.28*c:.742+.241*c,u=o===0?rs(r,t,2)<.5?-.46:.46:o/7;return{id:t,skin:e,name:n,human:s,x:o,s:a,y:0,vx:0,vy:0,vs:0,grounded:!0,jumps:0,dash:0,cooldown:0,stun:0,invuln:0,boost:0,rescue:0,lives:3,coins:0,rank:t+1,time:0,previousS:a,crossing:0,out:!1,finished:!1,checkpoint:0,jumpsMade:0,falls:0,bumps:0,hits:0,dashes:0,platform:0,coyote:0,buffered:0,pad:-1,aimX:0,aimS:1,dashX:0,dashS:1,safe:{pid:0,dx:o,s:a},retryPid:-1,assist:!1,best:a,lastHit:-1,lastHitTime:-10,steerX:0,steerS:0,decision:s?1:11+Math.round(13*(1-c)),grade:c,lane:u,cruise:l,reaction:s?0:.1+rs(r,t,3)*.46+(1-c)*.25}}var os=class{constructor({stage:t=0,mode:e="cup",seed:n=1,skins:s=[0],names:r=["\u73A9\u5BB6"],count:o}={}){this.mode=e,this.seed=n|0,this.stage=e==="arena"?2:yn(t|0,0,2),this.map=xl(this.stage),this.limit=this.stage===2?_u:Tp,this.count=e==="duo"?2:e==="time"?1:yn(o??[12,8,4][this.stage],1,this.stage===2?4:12),this.quota=e==="duo"||e==="time"?1:Math.min(this.count,[8,4,1][this.stage]),this.time=this.frame=this.finished=0,this.result=null,this.events=[],this.players=[];for(let a=0;a<this.count;a++){let c=r[a]??(e==="duo"?"\u73A9\u5BB6\u4E8C":Ep[(a-1+Math.abs(this.seed))%Ep.length]??"\u73A9\u5BB6"),l=s[a]??(a+(s[0]||0))%8;this.players.push(M_(this,a,l,c))}this.order=this.players.slice(),this._rank()}floorAt(t,e,n=1/0){let s=-4;for(let r of this.map.platforms)r.y>s&&r.y<=n+.08&&bu(r,t,e)&&(s=r.y);for(let r of this.map.pads)if(r.y===s&&Math.abs(e-r.s)<=r.d/2&&Math.abs(t-r.x)<=r.w/2)return s+.16;return s}botInput(t){return t.out||t.finished||t.rescue>0||this.time<t.reaction?yl:this.stage===2&&!t.human&&(this.frame+t.id)%t.decision?{x:t.steerX,s:t.steerS,jump:!1,dash:!1}:this.stage===2?S_(this,t):b_(this,t)}_emit(t,e,n){this.events.push({type:t,id:e?.id??-1,x:e?.x??0,y:e?.y??0,s:e?.s??0,...n})}step(t=yl,e=yl){if(this.events.length=0,this.result)return;this.time=++this.frame*rn;let n=this.stage===2?this.map.hazards[1]:null,s=n?.warning;Ko(this.map,this.time),n?.warning&&!s&&this._emit("danger");for(let r of this.players){if(r.finished||r.out)continue;if(r.rescue>0){r.rescue=ss(r.rescue),r.rescue||this._respawn(r);continue}let o=r.id===0?t:r.human?e:this.botInput(r);this._move(r,o||yl)}this._contacts();for(let r of this.players)if(!(r.out||r.finished||r.rescue>0)){if(this._obstacles(r),this._rails(r),r.y<Ap){this._fall(r);continue}this._coins(r),this.stage!==2&&this._progress(r)}this._rank(),this._result()}_move(t,e){if(t.previousS=t.s,t.dash=ss(t.dash),t.cooldown=ss(t.cooldown),t.stun=ss(t.stun),t.invuln=ss(t.invuln),t.boost=ss(t.boost),t.buffered=ss(t.buffered),t.coyote=ss(t.coyote),t.grounded){let c=this.map.platforms[t.platform];c?.moving&&(t.x+=c.x-jo(c,this.time-rn))}let n=+e.x||0,s=+e.s||0;t.steerX=n,t.steerS=s;let r=Math.hypot(n,s);if(r>1&&(n/=r,s/=r),r<.04&&(n=s=0),!t.stun&&(n||s)){let c=Math.hypot(n,s);t.aimX=n/c,t.aimS=s/c}if(e.jump&&(t.buffered=.116),!t.stun&&t.buffered&&t.jumps<2){let c=t.grounded||t.coyote>0;t.jumps=c?1:2,t.vy=c?9.85:Math.max(9.3,t.vy),t.buffered=t.coyote=0,t.grounded=!1,t.jumpsMade++,this._emit(c?"jump":"double",t)}if(!t.stun&&e.dash&&!t.cooldown&&(t.dash=Qo,t.cooldown=Su,t.dashX=t.aimX,t.dashS=t.aimS,t.grounded||(t.vy=Math.max(t.vy,0)),t.dashes++,this._emit("dash",t)),t.dash){if(n||s){let l=t.dashX*.944+t.aimX*.056,u=t.dashS*.944+t.aimS*.056,h=Math.hypot(l,u);t.dashX=l/h,t.dashS=u/h}let c=t.boost>.15?19.4:17.25;t.vx=t.dashX*c,t.vs=t.dashS*c}else if(t.stun)t.vs*=.985,t.vx*=.985;else{let c=Rp*t.cruise+4.4*Math.min(1,t.boost*3.6),l=t.grounded?n||s?52:66:31,u=n*c-t.vx,h=s*c-t.vs,f=Math.min(1,l*rn/(Math.hypot(u,h)||1));t.vx+=u*f,t.vs+=h*f}let o=t.y,a=t.grounded;if(t.x+=t.vx*rn,t.s+=t.vs*rn,t.vy-=v_*(t.dash&&t.vy<1.5?.44:t.vy<0?1.11:1)*rn,t.y+=t.vy*rn,t.grounded=!1,t.vy<=0){let c=null;for(let l of this.map.platforms)l.y>o+.13||t.y>l.y||c&&l.y<=c.y||bu(l,t.x,t.s,.19)&&(c=l);c?(!a&&t.vy<-6&&this._emit("land",t,{y:c.y,force:-t.vy}),t.y=c.y,t.vy=t.jumps=0,t.grounded=!0,t.platform=c.id,t.coyote=.115):a&&(t.coyote=.115)}t.grounded&&this.stage!==2&&this._pads(t)}_pads(t){let e=this.map.pads;for(let n=0;n<e.length;n++){let s=e[n];if(!(s.pid!==t.platform||!__(t,s))){if(t.pad===n)return;t.pad=n,s.type==="spring"?(t.vy=14.5,t.vs=Math.max(12.1,t.vs),t.grounded=!1,t.jumps=1,t.coyote=t.stun=0,t.boost=Math.max(t.boost,.94),this._emit("bounce",t)):(t.vs=Math.max(12.5,t.vs),t.boost=1.35,this._emit("boost",t));return}}t.pad=-1}_rails(t){if(this.stage!==2)for(let e of this.map.platforms){if(!e.rail||t.s<e.from||t.s>e.to||t.y<e.y-.14||t.y>e.y+.75)continue;let n=e.w/2-Mu,s=t.x-e.x;Math.abs(s)>n&&Math.abs(s)<n+1.25&&(t.x=e.x+Math.sign(s)*n,t.vx*s>0&&(t.vx*=-.36))}}_hit(t,e,n,s,r,o=null){t.stun=this.stage===2?.26:.255,t.invuln=this.stage===2?.98:1.08,t.boost=t.dash=t.coyote=0,t.vx=e,t.vs=n,t.vy=s,t.grounded=!1,t.jumps=1,t.hits++,o&&(t.lastHit=o.id,t.lastHitTime=this.time,o.bumps++),this._emit("hit",t,{cause:r,by:o?.id??-1})}_contacts(){for(let t=0;t<this.count;t++){let e=this.players[t];if(!(e.out||e.finished||e.rescue))for(let n=t+1;n<this.count;n++){let s=this.players[n];if(s.out||s.finished||s.rescue||Math.abs(e.y-s.y)>1.34)continue;let r=s.x-e.x,o=s.s-e.s,a=r*r+o*o;if(a>1.21)continue;let c=Math.sqrt(a),l=c?r/c:1,u=c?o/c:0,h=(1.1-c)*.42,f=e.dash?0:s.dash?2:1,d=s.dash?0:e.dash?2:1;if(e.x-=l*h*f,e.s-=u*h*f,s.x+=l*h*d,s.s+=u*h*d,!!e.dash!=!!s.dash){let x=e.dash?e:s,g=e.dash?s:e;if(!g.invuln){let p=this.stage===2?15.4:9.5,y=e.dash?1:-1;this._hit(g,p*(l*y*.72+x.dashX*.28),p*(u*y*.72+x.dashS*.28),5.15,"dash",x)}continue}let m=(e.vx-s.vx)*l+(e.vs-s.vs)*u;if(m>0&&!e.dash&&!s.dash){let x=m*.58;e.vx-=x*l,e.vs-=x*u,s.vx+=x*l,s.vs+=x*u}}}}_obstacles(t){let e=this.stage===2;for(let n of this.map.hazards){let s=t.x-n.x,r=t.s-n.s;if(n.type==="wave"){if(!n.active||t.invuln||t.dash||t.y>n.h+.16||t.y<-.45)continue;let f=Math.hypot(s,r);if(Math.abs(f-n.r)<.63){let d=14.8/(f||1);this._hit(t,s*d,r*d,5.15,"wave")}continue}let o=t.y-n.y;if(o<-1||Math.abs(r)>(n.arm||n.r)+1.6)continue;let a=n.r+Mu;if(n.type==="bar"){if(!t.dash&&!t.invuln&&o<n.h+n.r-.04){let f=Math.cos(n.a),d=Math.sin(n.a),m=yn(s*f+r*d,-n.arm,n.arm);if(Fi(s-f*m)+Fi(r-d*m)<a*a){let x=Math.sign(m*n.speed)||1,g=e?12.15:8.95,p=e?6.1/Math.max(1,Math.hypot(s,r)):0;this._hit(t,-d*g*x+s*p,f*g*x+r*p,5.05,"bar")}}if(o>=1.3)continue;a=.66+Mu}else if(n.type==="swing"){let f=n.h-yn(n.h,o+.46,o+1.18);if(Math.abs(f)>=a)continue;a=Math.sqrt(a*a-f*f)}else if(o>=n.h-.095)continue;let c=s*s+r*r;if(c>=a*a)continue;let l=Math.sqrt(c),u=l?s/l:1,h=l?r/l:0;if(t.x=n.x+u*a,t.s=n.s+h*a,t.invuln){let f=t.vx*u+t.vs*h;f<0&&(t.vx-=f*u,t.vs-=f*h)}else{let f=Math.abs(u)<.25?(t.id%2?-1:1)*4.8:0,d=e?7.8:6.4;this._hit(t,u*d+f+(n.vx||0)*.6,h*d,4.5,n.type)}}}_coins(t){let e=this.stage===2;if(!(!e&&!t.human||t.y<-.2))for(let n of this.map.coins)!n.active||Math.abs(t.s-n.s)>1.13||Fi(t.x-n.x)+Fi(t.s-n.s)>1.23||Math.abs(t.y+.85-n.y)>1.26||(t.coins++,n.active=!1,e&&(n.respawn=this.time+4.65),this._emit("coin",t,{x:n.x,y:n.y,s:n.s,coins:t.coins}))}_progress(t){let e=this.map;t.best=Math.max(t.best,t.s);let n=e.checkpoints[t.checkpoint];if(n&&t.s>=n.s&&t.y>n.y-.2&&Math.abs(t.x-n.x)<n.w*.5+.45&&(t.checkpoint++,t.safe={pid:n.pid,dx:0,s:n.s},this._emit("checkpoint",t,{index:t.checkpoint})),t.grounded&&!t.stun){let s=e.platforms[t.platform],r=s.type==="disc"?s.s:yn(t.s-2,s.from+2.55,s.to-8.1);r>t.safe.s+1.5&&!e.hazards.some(o=>Math.abs(o.s-r)<3.6)&&(t.safe.pid=s.id,t.safe.s=r,t.safe.dx=s.type==="disc"?0:yn(t.x-s.x,-s.w*.3,s.w*.3))}if(t.s>=e.finish&&t.y>-.25){let s=e.platforms[e.platforms.length-1];if(Math.abs(t.x-s.x)>s.w/2+.2)return;t.finished=!0,t.time=this.time,t.crossing=yn((e.finish-t.previousS)/(t.s-t.previousS||1),0,1),t.vx=t.vy=t.vs=t.dash=0,this.finished++,this._emit("finish",t),this.mode==="duo"&&this.finished===1&&(this.limit=this.time+15)}}_fall(t){t.grounded=!1,t.vx=t.vy=t.vs=t.dash=t.boost=0,t.y=Ap,t.pad=-1,t.rescue=.55,t.falls++,this.stage===2?t.lives--:this._retryGap(t),this._emit("fall",t,{lives:t.lives,by:this.time-t.lastHitTime<1.6?t.lastHit:-1}),t.lives<=0&&(t.out=!0,t.time=this.time,t.rescue=0,this._emit("out",t))}_retryGap(t){let e=this.map.platforms[t.safe.pid],n=this.map.sections[e.section+1];if(!n||t.s<e.to-1.8)return;if(t.retryPid!==e.id){t.retryPid=e.id;return}let s=n.options[0];for(let r of n.options)Math.abs(r.x-t.x)<Math.abs(s.x-t.x)&&(s=r);t.safe={pid:s.id,dx:0,s:s.type==="disc"?s.s:s.from+2.7},t.assist=!0,t.retryPid=-1}_respawn(t){if(this.stage===2){let e=this.map.hazards[0].a+1.8+t.id%2*Math.PI,n=this.map.radius*(t.id<2?.4:.61);t.x=Math.cos(e)*n,t.s=Math.sin(e)*n,t.y=1.1,t.aimX=-Math.cos(e),t.aimS=-Math.sin(e),t.invuln=1.55}else{let e=this.map.platforms[t.safe.pid];t.x=e.x+t.safe.dx,t.s=t.safe.s,t.y=e.y+.6,t.platform=e.id,t.boost=.86,t.invuln=1.38,t.aimX=0,t.aimS=1}t.jumps=t.cooldown=t.stun=t.coyote=t.buffered=0,t.grounded=!1,this._emit("respawn",t,{assist:t.assist}),t.assist=!1}_rank(){this.stage===2?this.order.sort((t,e)=>e.lives-t.lives||(t.out&&e.out?e.time-t.time:0)||e.coins-t.coins||t.id-e.id):this.order.sort((t,e)=>e.finished-t.finished||(t.finished?t.time-e.time||t.crossing-e.crossing||e.coins-t.coins:e.s-t.s)||t.id-e.id);for(let t=0;t<this.count;t++)this.order[t].rank=t+1}_result(){let t=this.players[0],e=this.time+1e-8>=this.limit,n;if(this.stage===2){let s=this.players.reduce((r,o)=>r+!o.out,0);if(!t.out&&!e&&(s>1||this.count===1))return;n=t.rank===1&&!t.out,t.out||(t.finished=!0,t.time=this.time,this._emit("finish",t))}else if(this.mode==="duo"){if(!e&&this.finished<2)return;n=t.finished&&t.rank===1;for(let s of this.players)s.finished||(s.out=!0,this._emit("out",s))}else{if(!t.finished&&this.finished<this.quota&&!e)return;n=t.finished&&t.rank<=this.quota,n||(t.out=!0,this._emit("out",t))}this.result={won:n,rank:t.rank,time:t.time||this.time}}};function Cp(i,t,e){if(e.options.length===1)return e.options[0];if(t.grounded&&i.map.platforms[t.platform].section===e.options[0].section)return i.map.platforms[t.platform];if(t.s>=e.from-2.2){let n=e.options[0];for(let s of e.options)Math.abs(t.x-s.x)<Math.abs(t.x-n.x)&&(n=s);return n}return e.options[t.lane<0?0:1]}function b_(i,t){let e=i.map,n=e.sections.findIndex(w=>w.to+.05>=t.s);if(n<0)return{x:0,s:1,jump:!1,dash:!1};let s=Cp(i,t,e.sections[n]),r=e.sections[n+1]&&Cp(i,t,e.sections[n+1]),o=i.time,a=t.s<s.from,c=s.to-t.s,u=(s.type==="deck"?s.to:s.s+Math.sqrt(Math.max(0,Fi(s.r)-Fi(t.x-s.x))))-t.s,h=Math.max(t.vs,Rp*t.cruise),f=yn((s.from+2-t.s)/h,.12,.78),d=t.lane,m=s.type==="disc"?0:d*(s.w/2-1.3),x=jo(s,o+f)+m,g=!1,p=!1,y=!1,v=t.grade,_=100;for(let w of e.pads){if(w.pid!==s.id||w.type!=="boost")continue;let M=w.s-t.s;M<-1.3||M>12||M>=_||Math.abs(w.x-t.x)<2+3.25*v&&(x=w.x,_=M)}if(r&&c<12&&!a){let w=jo(r,o+yn((r.from+2.6-t.s)/h,.2,1.25)),M=r.type==="disc"?0:d*Math.min(3,r.w*.22),b=s.type==="disc"?s.r*.52:s.w/2-1.22,C=w+M;x=yn(C,s.x-b,s.x+b);for(let L of e.pads)L.pid!==s.id||L.type!=="spring"||L.s<t.s-L.d*.5||(Math.abs(C-L.x)<L.w/2+1.8||L.w>=s.w*.6)&&(x=yn(x,L.x-L.w/2+.7,L.x+L.w/2-.7),y=!0);t.grounded&&!y&&u<1.05+rs(i.seed,t.id,n+50)*.9&&(g=!0),!t.grounded&&t.y>s.y+.2&&c<4.75&&(x=C)}for(let w=0;w<e.hazards.length;w++){let M=e.hazards[w],b=M.s-t.s;if(b<-1.2||b>11||M.s<s.from||M.s>s.to||M.y!==s.y)continue;let C=Math.max(0,b)/h,L=rs(i.seed,t.id,w+30)>.52+v*.46,D=M.type==="swing"?M.cx+M.amplitude*Math.sin(M.phase+M.speed*(o+C)):jo(M,o+C),F=M.type==="swing"?2.6:M.type==="bar"?1.89:M.r+.99,V=s.x-s.w*.5+1.04,z=s.x+s.w*.5-1.04,G=D-F<V?1:D+F>z||(t.x+x)*.5<D?-1:1;!L&&Math.abs(x-D)<F&&b>-.2&&(x=yn(D+G*(F+.36),V,z)),M.type==="bar"&&!L?b>.3&&b<h*.4+.35&&t.grounded&&!t.dash&&(g=!0):M.type==="bumper"&&!L&&Math.abs(D-t.x)<F&&b>1&&b<h*.36&&t.grounded&&(g=!0)}!t.grounded&&t.vy<-.8&&t.jumps<2&&t.y>-.3&&(a&&t.y-s.y<1.32||u<1.75&&r&&t.y-r.y<.97||s.type==="disc"&&!bu(s,t.x,t.s)&&t.y<s.y+.64)&&(g=!0),t.coyote>0&&!t.grounded&&!t.jumps&&(g=!0);let E=x-t.x,T=t.grounded?.38:.46,S=yn((E-t.vx*.075)/(h*T),-1,1);return!t.cooldown&&!t.stun&&!g&&t.grounded&&t.s>1.1&&c>10&&s.type==="deck"&&Math.abs(S)<.32&&t.boost<.24&&rs(i.seed,t.id,Math.floor(t.s/8)+98)<v*v*.76+.02&&(p=!0),{x:S,s:1,jump:g,dash:p}}function S_(i,t){let{radius:e,coins:n,hazards:s}=i.map,[r,o]=s,a=i.time,c=t.grade,l=Math.hypot(t.x,t.s),u=0,h=0,f=1/0;for(let b=0;b<n.length;b++){let C=n[b];if(!C.active)continue;let L=Math.hypot(C.x-t.x,C.s-t.s),D=rs(i.seed,t.id,b+16*Math.floor(a/2)),F=L*(1+D*(1-c)*.6);F<f&&(f=F,u=C.x,h=C.s)}if(f===1/0){let b=a*.89+t.id*2.45;u=Math.cos(b)*e*.44,h=Math.sin(b)*e*.44}let d=!1,m=!1;(l>e-(.28+.7*c)||t.y<0)&&(u=h=0,!t.grounded&&t.y<.7&&t.jumps<2&&(m=!0));let x=.21+c*.07,g=r.a+r.speed*x,p=t.x+t.vx*x,y=t.s+t.vs*x,v=Math.abs(p*Math.sin(g)-y*Math.cos(g)),_=o.active&&Math.abs(Math.hypot(p,y)-o.r-o.speed*x)<1.08,E=v<1.12||_,T=rs(i.seed,t.id,Math.floor(a*.56)+300)<(t.human?.995:.27+c*.43);E&&T&&!t.invuln&&(t.grounded||t.vy<-2.5&&t.y<1.22&&t.jumps<2)&&(m=!0);let S=Math.hypot(u-t.x,h-t.s)||1,w=(u-t.x)/S,M=(h-t.s)/S;if(!t.cooldown&&!t.stun&&!m&&t.grounded&&Math.hypot(t.x+w*6,t.s+M*6)<e-(.52+1.28*c))for(let b of i.players){if(b===t||b.out||b.rescue||b.invuln)continue;let C=b.x-t.x,L=b.s-t.s,D=C*w+L*M;D>0&&D<4.35&&Math.abs(C*M-L*w)<.89&&(d=!0)}return{x:w,s:M,jump:m,dash:d}}var{hypot:wu,abs:Ip,min:ta,max:Tu}=Math,Pp=new WeakMap;function w_(i,t,e){if(i.stage!==2)return 1;let n=1;for(let s of i.players){if(s===t||s.finished||s.out||s.rescue)continue;let r=s.x-t.x,o=s.s-t.s,a=s.vx-t.vx,c=s.vs-t.vs,l=ta(.5,e,Tu(0,-(r*a+o*c)/(a*a+c*c||1))),u=wu(r+a*l,o+c*l);n=ta(n,.52+.48*ta(1,Tu(0,(u-.75)/.7)))}return n}function vl(i,t){if(!t.human||t.finished||t.out||t.rescue||t.grounded||t.stun||t.y<-.8)return null;let e=Pp.get(i);e||(e=Object.create(i),e.map=xl(i.stage),e.events=[],e._pads=()=>{},Pp.set(i,e)),e.events.length=0;let n={...t},s={x:t.steerX,s:t.steerS};for(let r=1;r<=92;r++){if(e.time=i.time+r*rn,e.time>i.limit+1e-8)return null;if(Ko(e.map,e.time),e._move(n,s),n.grounded){let o=e.map.platforms[n.platform],a=n.x-o.x,c=n.s-o.s,l=o.type==="disc"?o.r-wu(a,c):ta(o.w*.5-Ip(a),o.d*.5-Ip(c)),u=i.map.platforms[o.id].x+a,h=wu(u-t.x,n.s-t.s),f=ta(1,(h-.81)/1.2,r/10)*w_(i,t,r*rn);return f<=0||r<4?null:{x:u,s:n.s,y:Math.max(o.y,i.floorAt(u,n.s,o.y))+.08,edge:l,alpha:f,time:r*rn,hitX:n.x,pid:n.platform,turn:Tu(0,r-10)*.017}}if(n.y<-1||i.stage!==2&&n.s>=i.map.finish&&n.y>-.25||(e._obstacles(n),e._rails(n),n.stun))return null}return null}function Dp(i,t){let e=new le({transparent:!0,depthWrite:!1,uniforms:{phase:{value:0},alpha:{value:1},tint:{value:new U}},vertexShader:`
      varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform float alpha,phase;
      uniform vec3 tint;
      void main(){
        float r=length(p);
        float aa=clamp(fwidth(r),.01,.087);
        float a=atan(p.y,p.x);
        float cut=smoothstep(.04,.26,abs(sin(a*2.+phase)));
        float band=(1.-smoothstep(.055,.055+aa,abs(r-.67)))*cut;
        float rim=1.-smoothstep(.011,.011+aa,abs(r-.505));
        float spark=1.-smoothstep(.106,.11+aa,abs(p.y)+abs(p.x));
        float halo=max(0.,1.-abs(r-.64)*3.16);
        vec3 col=mix(vec3(.026,.163,.41),tint,smoothstep(.0,.5,band+spark+rim));
        col=mix(col,vec3(1.),clamp(rim+spark+band*.193,0.,1.));
        float opacity=max(halo*.54,max(spark,max(rim*.87,band)));
        gl_FragColor=vec4(col,alpha*opacity);
      }`}),n=new te(new Fe(2.62,2.62),e);return n.rotation.x=-Math.PI/2,n.renderOrder=7,n.visible=!1,i.add(n),(s,r,o)=>{let a=o&&vl(s,r);if(n.visible=!!a,!a)return;let{x:c,y:l,s:u,turn:h,alpha:f,edge:d}=a;if(l<-2){n.visible=!1;return}n.position.set(c,l,-u),n.scale.setScalar(.84+Math.min(.33,a.time*.45));let m=e.uniforms;m.phase.value=h,m.alpha.value=f,d<.57?m.tint.value.set(1,.32,.08):t===1?m.tint.value.set(1,.31,.81):m.tint.value.set(1,.91,.12)}}var{abs:Fp,min:ea,max:Zs,PI:na,atan2:kp,hypot:Bp,sin:Js,cos:_l,exp:Op}=Math,T_=na*2,Ml=(i,t=0,e=1)=>ea(e,Zs(t,i)),as=(i,t,e,n)=>i+(t-i)*(1-Op(-e*n)),Lp=i=>kp(Js(i),_l(i)),Up=[16756758,16768521,16775850,16777215,16765477],A_=[5825535,9170942,16777215,9502719,15334655],E_=[4193530,16768816,16733873,10418763,16318463,16402721,10320895],$s=new $e,C_=new Vt,Tn=new U,Eu=class{constructor(t,e){this.slots=e?220:98,this.all=[],this.shapes=[new ii(1,7,4),new Un(1.3,2,.38),new $n(1,.047,5,32)].map((n,s)=>{let r=new Es(n,new mn({transparent:!0,depthWrite:!1,opacity:s===0?.78:.91,fog:!1}),this.slots);return r.frustumCulled=!1,r.renderOrder=26-s,r.count=0,t.add(r),r})}burst(t,e,n,s,r=1){let o=7,a=0,c=A_,l=.437,u=.13,h=1.53,f=2.9;t==="coin"&&(o=10,a=1,c=Up,u=.11,h=2.39,l=.35),(t==="finish"||t==="checkpoint")&&(o=t==="finish"?100:28,c=E_,l=1.34,a=1,f=8,u=.134,h=6.5,n+=1),t==="hit"&&(a=1,o=16,c=[16734510,16766217,16748317,16777215],f=5.77,h=3.35,n+=.56),(t==="fall"||t==="respawn")&&(o=17,h=5.25,u=.22,l=.58),(t==="boost"||t==="dash")&&(o=13,u=.16,f=3.15),(t==="jump"||t==="double"||t==="bounce"||t==="land"||t==="dash"||t==="respawn")&&this.all.push({x:e,y:n+.166,z:-s,vx:0,vy:.06,vz:0,life:.32,time:0,r:.95*r,c:t==="dash"?16772170:16777215,type:2}),t==="land"&&(o=9,f=3.76,l=.29);for(let d=0;d<o;d++){let m=d*2.4+Math.random()*.33,x=f*(.67+Math.random()*.44),g=h*(.66+Math.random()*.79);this.all.push({x:e+_l(m)*.26*r,y:n+Math.random()*.17,z:-s+Js(m)*.26*r,vx:_l(m)*x*r,vy:g*r,vz:Js(m)*x*r,life:l*(.64+.56*Math.random()),time:0,r:u*(.6+Math.random()*.59)*r,c:c[d%c.length],type:a})}}trail(t,e){let n=Math.random()-.5;this.all.push({x:t.x+n*.92,y:t.y+.02+Math.random()*(e?.74:.17),z:-t.s+.11,vx:n*1.49,vy:.61+Math.random()*.52,vz:1.1,time:0,life:e?.29:.23,r:e?.16:.095,c:e?Up[Math.floor(Math.random()*5)]:16777215,type:0})}update(t){for(;this.all.length>this.slots;)this.all.shift();for(let n of this.shapes)n.count=0;let e=0;for(let n of this.all){if(n.time+=t,n.time>=n.life)continue;let s=n.time/n.life,r=this.shapes[n.type],o=r.count++;this.all[e++]=n,n.x+=n.vx*t,n.z+=n.vz*t,n.y+=n.vy*t,n.vy-=t*(n.type===2?0:n.type===1?11:4),$s.position.set(n.x,n.y,n.z),$s.scale.setScalar(n.r*(1-s*s)),n.type===2?($s.rotation.set(-na/2,0,0),$s.scale.set(1,1,1-s).multiplyScalar(.36+n.r*s)):$s.rotation.set(n.x+s*4,n.vz,n.z+s*5),$s.updateMatrix(),r.setMatrixAt(o,$s.matrix),r.setColorAt(o,C_.setHex(n.c))}this.all.length=e;for(let n of this.shapes)n.count&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0)}dispose(){for(let t of this.shapes)t.dispose()}};function Np(i,t,e=!1){let n=ll(i,t.skin,t.human?1:0);n.root.scale.setScalar(.588),n.root.rotation.y=Math.PI;let s=Nr(i,t.x,.018,-t.s,1.99,1.46,.42,2560093),r=t.human&&!e?Zn(i,t.id===1?16736955:16768284,0,0,0,.744,.047,40,.47,.54):null;r&&(r.rotation.x=-na/2);let o=[],a=null;if(e){let l=a=new mn({color:8978431,transparent:!0,opacity:.27,depthWrite:!1});n.root.traverse(u=>{u.isMesh&&(u.material=l,u.renderOrder=24)})}else n.root.traverse(l=>{l.isMesh&&l.material===Ze&&o.push(l)}),a=new le({transparent:!0,fog:!0,uniforms:{...Ze.uniforms,alpha:{value:1}},vertexShader:Ze.vertexShader,fragmentShader:`uniform float alpha;
`+Ze.fragmentShader.replace("vec4(col,1.)","vec4(col,alpha)")}),a.userData.keep=!0;let c=new te(new ii(1.15,20,12),new le({transparent:!0,depthWrite:!1,vertexShader:`varying float f;
    void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;f=1.-max(0.,dot(normalize(normalMatrix*normal),normalize(-p.xyz)));}`,fragmentShader:"varying float f;void main(){gl_FragColor=vec4(.42,.97,1.,.063+.89*f*f);}"}));return c.visible=!1,i.add(c),{p:t,toy:n,shade:s,shield:c,accent:r,isGhost:e,parts:o,fade:a,dir:na,step:t.id*.51,run:0,air:0,land:0,blink:0,trail:0}}function R_(i,t,e,n,s,r){let{p:o,toy:a,shade:c,shield:l,accent:u}=i,h=!o.out&&o.rescue<=0&&(!o.finished||o.human);a.root.visible=h,l.visible=h&&o.invuln>0;let f=t.floorAt(o.x,o.s,o.y),d=Zs(o.y,f),m=Ml(d-f,0,6);if(c.visible=h&&f>-3.5,u&&(u.visible=c.visible),!h)return;let x=Bp(o.vx,o.vs),g=ea(1,x*.143),p=kp(o.aimX,-o.aimS),y=Lp(p-i.dir);o.finished?i.dir=as(Lp(i.dir),0,7,n):i.dir+=y*(1-Op(-n*19.02)),i.step+=n*ea(21,x*1.626),i.run=as(i.run,g,20,n),i.air=as(i.air,o.grounded?0:1,17,n),i.land=Zs(0,i.land-n*4.8),c.visible&&(c.position.set(o.x+.136+ea(.45,m*.084),f+.038,-o.s-.036),c.material.opacity=.49/(1+m*.43),c.scale.setScalar(1+.063*m),u&&(u.position.set(o.x,f+.069,-o.s),u.scale.setScalar(1+.056*Js(4.5*e)+m*.037)));let _=.598*(o.dash?.91:1);a.root.scale.setScalar(_),a.root.position.set(o.x,d+(o.dash?.033:0),-o.s),l.visible&&l.position.set(o.x,d+.8,-o.s),a.root.rotation.y=i.dir,a.pose(e+o.id*.77,{run:i.run,step:i.step,air:i.air,lean:Ml(y,-.6,.6),land:Js(i.land*na),spin:o.dash?T_*(1-o.dash/Qo):0,hit:o.stun?Js(o.stun*36)*1.24:0,dance:o.finished?1:0}),r&&!i.isGhost&&(i.trail+=n,x>5&&i.trail>.046&&(o.grounded||o.dash||o.boost)&&(s.trail(o,!!(o.boost||o.dash)),i.trail=0))}var Ys=new U;function I_(i,t,e){Ys.copy(t.toy.root.position),Ys.y+=.92,Ys.applyMatrix4(e.matrixWorldInverse);for(let n of i){let s=n.toy.root;if(!s.visible)continue;Tn.copy(s.position),Tn.y+=.92,Tn.applyMatrix4(e.matrixWorldInverse);let r=Tn.z/Ys.z,o=Bp(Tn.x-Ys.x*r,Tn.y-Ys.y*r),a=Tn.z-Ys.z,c=n===t?1:a>0?Zs(.115,Ho.smoothstep(o,.28,1.48)):1;if(n.isGhost)n.hidden=o<.94&&Fp(a)<1.63,n.fade.opacity=n.hidden?.044:.27*c;else if(n.fade){n.fade.uniforms.alpha.value=c;let l=c<.998?n.fade:Ze;if(n.parts[0]?.material!==l)for(let u of n.parts)u.material=l}}}function Au(){return{camera:new We(52,1,.096,250),x:null,ground:null,bob:0,smash:0,rush:0}}function P_(i,t,e,n,s,r,o){let{camera:a}=i,c=n<1,l=s<=.96?0:Ml((s-.96)/2.28)**2;i.smash=Zs(0,i.smash-r*2),i.rush=as(i.rush,t.dash?1:t.boost?.56:0,9.5,r);let u=o?0:i.rush,h=o?0:i.smash*.095;if(a.aspect=n,e.stage===2){let f=e.map.radius,d=c?ea(1.7,1/n):1,m=c?.68:.23;i.x=as(i.x??t.x*m,t.x*m,6.5,r),i.bob=as(i.bob,t.s*m,7,r);let x=(f*1.27+7.9)*(1+Zs(0,d-1)*.24);a.position.set(i.x+h,x*.82,x*.81-i.bob),a.fov=c?57:51,a.lookAt(i.x,0,-i.bob+.6)}else{let f=t.y<-1.6?e.map.platforms[t.platform]?.y||0:t.y,d=t.grounded?f:Zs(0,f*.618);i.ground=as(i.ground??d,d,6.48,r),i.x=as(i.x??t.x,t.x,8,r);let m=(c?10.62:8.41)+l*1.84+u*.56,x=(c?6.19:4.68)+i.ground+l*1.64-u*.178;a.position.set(i.x*.908+h*Js(e.time*76)-l*3.17,x+h*_l(e.time*84),-t.s+m);let g=c?6.76:6.15;a.lookAt(i.x*.872,.77+i.ground*.721+l*.91,-t.s-g),a.fov=(c?59.5:51.75)+6.22*u+l*2.71,a.rotateZ((o?0:Ml(t.vx*.0026,-.035,.035))+l*.024)}a.updateProjectionMatrix(),a.updateMatrixWorld()}var bl=class{constructor(t,e,n,s=null){if(this.renderer=t,this.sim=e,this.quality=n,this.scene=new Ts,this.scene.background=new Vt([8574972,16759705,4865682][e.stage]),this.world=new ml(this.scene,e,n),this.sunlight=n>1?new ul(e.stage):null,this.track=new dl(this.scene,e,n,this.sunlight),this.root=ee(this.scene),this.fx=new Eu(this.root,n),this.players=e.players.map(r=>Np(this.root,r)),this.sunlight)for(let r of this.players)Gs(r.toy.root);s&&this.players.push(Np(this.root,s.players[0],!0)),this.rigs=e.mode==="duo"?[Au(),Au()]:[Au()],this.t=0,this.markers=[],this.forecast=this.rigs.map((r,o)=>Dp(this.root,o)),this.resize(innerWidth,innerHeight),lu(e.stage)}resize(t,e){this.width=t,this.height=e,this.split=this.rigs.length>1,this.wide=t>=e,this.sw=this.split&&this.wide?t/2:t,this.sh=this.split&&!this.wide?e/2:e}react(t){let e=this.players[t.id];if(e){if(t.type==="land"&&(e.land=1),t.type==="hit"||t.type==="fall"){let n=this.rigs[t.id];n&&(n.smash=.61)}!e.p.human&&!["hit","fall"].includes(t.type)||["out","danger"].includes(t.type)||this.fx.burst(t.type,t.x,t.y,t.s,e.p.human?1:.65)}}render(t,e=0,n=!1){let{sim:s,renderer:r,sw:o,sh:a}=this;this.t+=t;for(let c of this.players)R_(c,s,this.t,t,this.fx,c.p.human);this.fx.update(t),this.split&&r.setScissorTest(!0);for(let c=0;c<this.rigs.length;c++){let l=this.rigs[c],u=l.camera,h=s.players[c];P_(l,h,s,o/a,e,t,n);let f=this.wide?o*c:0,d=this.wide?0:a*c;if(this.split&&(r.setViewport(f,this.height-d-a,o,a),r.setScissor(f,this.height-d-a,o,a)),this.world.update(s,c===0?t:0,u),this.track.update(s,c===0?t:0,u),this.forecast.forEach((x,g)=>x(s,s.players[g],g===c&&this.assist!==!1)),I_(this.players,this.players[c],u),this.sunlight?.capture(r,this.scene,h),r.render(this.scene,u),this.markers[c]=this.project(this.players[c],u,o,a,f,d),s.mode==="room")for(let x=1;x<this.players.length;x++){let g=this.players[x];this.markers[x]=h.s-g.p.s<3&&g.p.s-h.s<34?this.project(g,u,o,a,f,d):null}let m=this.players[this.players.length-1];m.isGhost&&(this.ghostMarker=m.hidden?null:this.project(m,u,o,a,f,d))}this.split&&(r.setScissorTest(!1),r.setViewport(0,0,this.width,this.height))}project(t,e,n,s,r,o){return t.toy.root.visible?(Tn.copy(t.toy.root.position),Tn.y+=1.886,Tn.project(e),Fp(Tn.z)<1?{x:r+(Tn.x+1)*.5*n,y:o+(1-Tn.y)*.5*s}:null):null}dispose(){this.sunlight?.dispose(),this.world.dispose(),this.track.dispose(),this.fx.dispose();for(let t of this.players)t.isGhost||t.fade?.dispose();ts(this.root)}};var Ru=i=>window.BB_FILES?.[i]||i,An=i=>Ru("assets/"+i+".webp"),It=i=>document.getElementById(i),Le=(i,t="")=>'<img alt="" class="'+t+'" draggable="false" src="'+An(i)+'">';function Ve(i,t=!0){let e=Math.floor(i*100+1e-4),n=e%100,s=Math.floor(e/100)%60,r=Math.floor(e/6e3),o=a=>String(a).padStart(2,"0");return o(r)+":"+o(s)+(t?"."+o(n):"")}var ia={cup:{title:"\u7ECF\u5178\u6D3E\u5BF9",desc:"12 \u4EBA \xB7 3 \u8F6E\u6DD8\u6C70",icon:"flags",explain:"\u548C 11 \u540D\u7535\u8111\u9009\u624B\u540C\u573A\u7ADE\u6280\uFF0C\u95EF\u8FC7\u4E24\u573A\u7ADE\u901F\u548C\u4E00\u573A\u51B3\u8D5B\u3002"},time:{title:"\u8BA1\u65F6\u6311\u6218",desc:"\u8D85\u8D8A\u81EA\u5DF1\u7684\u5F71\u5B50",icon:"rocket",explain:"\u9996\u8DD1\u53EF\u8DDF\u968F\u9886\u8DD1\u5458\uFF0C\u4E4B\u540E\u6311\u6218\u4E2A\u4EBA\u6700\u4F73\u3002\u901A\u5173\u540E\u53EF\u5206\u4EAB\u5F71\u5B50\u94FE\u63A5\u3002"},arena:{title:"\u661F\u73AF\u5BF9\u51B3",desc:"4 \u4EBA \xB7 \u751F\u5B58\u593A\u51A0",icon:"crown",explain:"\u4E0E 3 \u540D\u7535\u8111\u9009\u624B\u4E89\u593A\u661F\u5E01\u3002\u5012\u8BA1\u65F6\u7ED3\u675F\uFF0C\u5148\u6BD4\u751F\u547D\u518D\u6BD4\u661F\u5E01\u3002"},duo:{title:"\u540C\u5C4F\u53CC\u4EBA",desc:"\u672C\u5730\u5206\u5C4F \xB7 \u5171\u7528\u952E\u76D8",icon:"pad",explain:"\u5171\u7528\u4E00\u526F\u952E\u76D8\uFF0C\u5206\u5C4F\u6BD4\u901F\u5EA6\u3002\u5148\u51B2\u8FC7\u7EC8\u70B9\u7684\u4EBA\u83B7\u80DC\u3002"}},Cu=(i,t=1e7)=>Number.isFinite(i)?Math.max(0,Math.min(t,Math.round(i))):0,zp="bouncebay-v1",D_={name:"\u6D77\u76D0\u5E03\u4E01",skin:0,unlocked:[0,1,2],coins:120,xp:0,rounds:0,crowns:0,qualified:0,jumps:0,bumps:0,records:[0,0],ghosts:["",""],prefs:{music:!0,fx:!0,quality:0,control:0,calm:!1,assist:!0,pace:!0}};function Iu(i){return Array.from(i.replace(/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069<>]/g,"").trim()).slice(0,8).join("")}function Vp(){let i=JSON.parse(JSON.stringify(D_));i.prefs.calm=matchMedia("(prefers-reduced-motion: reduce)").matches;try{let t=JSON.parse(localStorage.getItem(zp));if(!t||typeof t!="object")return i;typeof t.name=="string"&&(i.name=Iu(t.name)||i.name);for(let e of["skin","coins","xp","rounds","crowns","qualified","jumps","bumps"])e in t&&(i[e]=Cu(t[e]));for(let e=0;e<2;e++)typeof t.ghosts?.[e]=="string"&&t.ghosts[e].length<2e4&&(i.ghosts[e]=t.ghosts[e]),i.records[e]=Cu(t.records?.[e],12e3);if(Array.isArray(t.unlocked))for(let e of[3,4,5,6,7])t.unlocked.includes(e)&&i.unlocked.push(e);i.unlocked.includes(i.skin)||(i.skin=0);for(let[e,n]of Object.entries(t.prefs||{}))["fx","music","calm","assist","pace"].includes(e)&&(i.prefs[e]=!!n),["control","quality"].includes(e)&&(i.prefs[e]=Cu(n,e==="quality"?3:2))}catch{}return i}function Hp(i){try{return localStorage.setItem(zp,JSON.stringify(i)),!0}catch{return!1}}var{abs:ki,min:Hr,max:Ue,PI:Ks,sin:oe,cos:un,hypot:Uu,atan:Lu,exp:L_}=Math,En=2*Ks,Bi=(i,t=0,e=1)=>Hr(e,Ue(t,i)),Vr=(i,t,e,n)=>i+(t-i)*(1-L_(-e*n)),Pu=new Map;function fi(i){if(!Pu.has(i)){let e=new Image;e.src=An(i),Pu.set(i,e)}let t=Pu.get(i);return t.complete&&t.naturalWidth>0?t:null}function Xp(i){let{ctx:t,width:e,height:n}=i;t.setTransform(t.canvas.width/e,0,0,t.canvas.height/n,0,0),t.globalAlpha=1,t.lineJoin=t.lineCap="round",t.imageSmoothingEnabled=!0,t.clearRect(0,0,e,n)}function qp(i,t){return t.forEach((e,n)=>i.addColorStop(n/(t.length-1),e)),i}var qe=(i,t,e,n,s,...r)=>qp(i.createLinearGradient(t,e,n,s),r),Kn=(i,t,e,n,...s)=>qp(i.createRadialGradient(t,e,0,t,e,Ue(.01,n)),s);function di(i,t,e,n){t&&(i.fillStyle=t,i.fill()),e&&n>0&&(i.strokeStyle=e,i.lineWidth=n,i.stroke())}function jt(i,t,e,n,s,r,o,a=1){i.beginPath(),i.ellipse(t,e,ki(n),ki(s),0,0,En),di(i,r,o,a)}function Ne(i,t,e,n,s){n<=0||(i.beginPath(),i.moveTo(t.x,t.y),i.lineTo(e.x,e.y),di(i,null,s,n))}function He(i,t,e,n,s=1){if(!(t.length<2)){i.beginPath();for(let r of t)i.lineTo(r.x,r.y);i.closePath(),di(i,e,n,s)}}function Nu(i,t,e,n,s,r,o,a,c=1){r=Hr(r,n/2,s/2),i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath(),di(i,o,a,c)}function zn(i,t,e,n,s,r=0,o=5){i.beginPath();for(let a=0;a<2*o;a++){let c=r+Ks*a/o,l=a%2?(o===4?.25:.52)*n:n;i.lineTo(t+l*oe(c),e-l*un(c))}i.closePath(),di(i,s)}function Gr(i,t,e,n,s,r=.48){i.save(),i.translate(t,e),i.scale(n,s),i.globalAlpha*=r,jt(i,0,0,1,1,Kn(i,0,0,1,"#241252","#47328595","#25389100")),i.restore()}function $p(i,t,e,n,s,r,o,a=1){let c=(e?fi("back"+t):null)||fi("toy"+t);if(i.save(),i.translate(n,s-r*.431),i.rotate(o),i.scale(a,1),c)i.drawImage(c,-r*.5,-r*.49,r,r);else{let l=ol(t);if(jt(i,0,0,r*.317,r*.407,l.bg),!e)for(let u of[-1,1])jt(i,r*u*.129,-r*.07,r*.034,r*.048,"#321641");zn(i,0,r*.13,r*.095,"#fff7bb")}i.restore()}function U_(i,t){jt(i,0,.32,2.03,.57,"#0080da64");for(let[e,n,s]of[[.425,1.972,["#1362e6","#2e98ff","#1058c5"]],[.31,1.997,["#3b90ea","#78edff","#1684e6"]],[.19,2.015,["#009bd5","#24effc","#008cce"]],[.08,2,["#fffbee","#fff","#c6e2ee"]]])jt(i,0,e,n,.485,qe(i,-2,0,2,0,...s));i.save(),i.scale(1,.238);for(let e=0;e<16;e++){let n=e*En/16;i.beginPath(),i.arc(0,.335,1.845,n-.102,n+.102),i.lineCap="butt",di(i,null,e%2?"#ff6f4a":"#ffbf1c",.303)}i.restore(),jt(i,0,.016,1.902,.442,null,"#ffffff86",.024),jt(i,0,0,1.73,.412,"#10bbf4","#89f5ff",.029),jt(i,0,0,1.649,.393,qe(i,0,-.43,0,.44,"#56caea","#97faff","#d1f6ff")),jt(i,0,0,1.49,.363,null,"#ffffffda",.014),i.save(),i.scale(1,.246);for(let e=0;e<14;e++){let n=e*En/14+t*.029;zn(i,1.27*oe(n),1.27*un(n),.087,"#fff9",-n)}i.restore()}var Sl=class{constructor(t,e){this.ctx=t,this.t=0,this.angle=this.desired=0,this.popAt=-5,this.resize(innerWidth,innerHeight),this.setSkin(e,!1)}resize(t,e){this.width=Ue(1,t),this.height=Ue(1,e)}setSkin(t,e=!0){this.skin=t,fi("toy"+t),fi("back"+t),e&&(this.popAt=this.t,this.desired=0)}turn(t){this.desired+=t}pop(){this.popAt=this.t,this.desired=En*(Math.round(this.desired/En)+1)}draw(t){Xp(this);let{ctx:e,width:n,height:s}=this,r=n/s,o=r<.86,a=s/(o?Ue(6.97,3.31/r):r<1.27?5.84:5.61);this.t+=t,this.angle=Vr(this.angle,this.desired,7.6,t);let c=this.t,l=Bi((c-this.popAt)/.644),u=1.09*l*(1-l);if(e.save(),e.translate(n/2,s*.5+a*((o?1.122:1.407)-.031*oe(2.1*c))),e.scale(a,a),e.rotate(.01*oe(c*1.22)),U_(e,c),Gr(e,.114,.061,1.26,.326,.42-u*.38),Gr(e,.023,.018,.774,.176,.53-u*.48),$p(e,this.skin,un(this.angle)<0,0,.023-u,3.09+.038*oe(3*c),.038*oe(c*2.41),.69+.31*ki(un(this.angle))),l>0&&l<1){e.globalAlpha=oe(l*Ks);for(let h=0;h<9;h++){let f=h*En/9;zn(e,(1.12+.46*l)*un(f),-1.49+oe(f)*(1.2+l),.121,"#fff48f",l*4,4)}}e.restore()}dispose(){}},N_=[[["#32ceff","#159ef0","#2459ce"],["#3debd9","#0db9b9","#2184b9"],["#5dc8ff","#3276ee","#4a4ac9"]],[["#eaa5ff","#ad59f2","#7933d8"],["#ff9ac8","#f340a2","#a649df"],["#ffc679","#ff8946","#ce4293"]]],Yp=["#ff4c94","#ffbc18","#67ffcd","#fff263","#65ebff","#f2bcff"];function F_(i,t,e,n,s,r,o,a){let c=e.stage===2,l=n<s,u=Bi((r-.96)/2.28)**2,h=i.rush=Vr(i.rush,t.dash?1:t.boost?.58:0,9,o),f=a?0:h,d,m,x,g;if(c){let S=(e.map.radius*1.38+7.7)*Bi(s/n,1,1.66),w=l?.67:.17;i.x=Vr(i.x??t.x*w,t.x*w,7,o),i.s=Vr(i.s??t.s*w,t.s*w,7,o),d=S*.836,m=i.s-S*.84,x=Lu(d/(S*.84-.4)),g=l?56:50}else{let T=t.y<-1.6?e.map.platforms[t.platform]?.y||0:t.y,S=t.grounded?T:Ue(0,T*.609);i.x=Vr(i.x??t.x,t.x,9,o),i.ground=Vr(i.ground??S,S,6.45,o);let w=(l?10.82:8.44)+u*2+f*.41;m=t.s-w,d=(l?6.18:4.65)+i.ground+u*1.56-f*.17,x=Lu((d-.76-i.ground*.727-u*.91)/(w+(l?6.95:6.2))),g=(l?59.5:52.05)+f*6.12+u*2.61}let p=s/(2*Math.tan(g*Ks/360)),y=oe(x),v=un(x),_=i.x*(c?1:.88)+u*1.2;return{project:(T,S,w)=>{let M=(w-m)*v+(d-S)*y,b=p/Ue(.8,M);return{x:n*.5+(T-_)*b,y:s*.5-((w-m)*y+(S-d)*v)*b,k:b,depth:M}},cx:_,near:m,eye:d,px:t.x,ps:t.s,w:n,h:s,horizon:s*.5-p*y/v}}function k_(i,t,e,n,s){let r=s?"#e63c91":"#4264e9";i.save(),i.translate(t,e),i.scale(n,n);for(let o of[-1,1])Ne(i,{x:.49*o,y:.81},{x:o*.21,y:1.49},.036,"#795280");Nu(i,-.26,1.35,.52,.42,.12,qe(i,-.26,0,.26,0,"#fff4ba","#ffb654","#c67345")),jt(i,0,0,1,1.11,r),jt(i,0,0,.82,1.11,s?"#ffd243":"#fff"),jt(i,0,0,.48,1.1,r),jt(i,0,0,1,1.11,Kn(i,-.44,-.54,1.54,"#fff9","#fff0","#55298988")),jt(i,-.51,-.58,.136,.092,"#fffc"),i.restore()}function B_(i,t,e,n,s){let{w:r,h:o,cx:a,horizon:c}=t,l=e===2,u=e===1,h=fi("bay");if(i.fillStyle=l?qe(i,0,0,0,o,"#281359","#314ff1","#261459"):u?qe(i,0,0,0,o,"#ff958d","#fd90ce","#cb5de2","#5a42a0"):qe(i,0,0,0,o,"#96edff","#25b4fb","#21dce7","#09bfcf"),i.fillRect(0,0,r,o),l){if(h){let f=h.naturalWidth,d=h.naturalHeight,m=f*Bi(r/o*.324,.16,.92),x=.5*(f-m)+.012*f*oe(n*.22)+a*.0024*f;i.save(),i.globalAlpha=.32,i.drawImage(h,x,d*(.672+.017*oe(n*.18)),m,d*.308,0,0,r,o),i.restore(),i.fillStyle=qe(i,0,0,0,o,"#8129dc38","#3216bd74","#22076292"),i.fillRect(0,0,r,o)}for(let f=0;f<9;f++){let d=(f+.5)*r/9+o*.036*un(f+n*.29)-a*o*.023,m=o*(.13+.35*oe(f*8.5+n*.37)),x=o*(.027+.017*(f*7%5)/4),g=f%2?"#c67eff":"#68faff";i.fillStyle=Kn(i,d,m,x*4,g+"73",g+"00"),i.fillRect(d-x*4,m-x*4,x*8,x*8);for(let p=-1;p<=1;p++)i.beginPath(),i.moveTo(d+p*x*.46,m),i.quadraticCurveTo(d+x*(.46*p+.66*oe(f+n*1.4)),m+x*.75,d+x*(.46*p-.52*oe(f+n*1.4)),m+x*1.89),di(i,null,g,x*.071);jt(i,d,m,x,x*.87,Kn(i,d-.41*x,m-.39*x,1.47*x,"#edffff",g,"#7556ff")),jt(i,d,m+x*.34,x*.85,x*.18,"#3131a895")}}else{let f=Ue(r*1.13,o*1.47),d=.5*(r-f)-a*o*.006,m=c-.299*f;if(h&&i.drawImage(h,d,m,f,f*.5625),u){i.fillStyle=qe(i,0,0,0,o*.78,"#f97690a8","#ff914e68","#ed46c553","#fd7c8ea1"),i.fillRect(0,0,r,o);let p=r*.32,y=c*.68;if(i.fillStyle=Kn(i,p,y,o*.37,"#fffece","#ffb15cbb","#ff63922c"),i.fillRect(0,0,r,o),s>0){let v=Kn(i,p,y,o*.41,"#fffde970","#fff5ea35","#ffecbf00"),_=E=>({x:p+o*.41*un(E),y:y+o*.41*oe(E)});for(let E=0;E<24;E++){let T=E*En/24+n*.014;He(i,[{x:p,y},_(T),_(T+.048+.05*oe(E*2.8))],v)}}jt(i,p,y,o*.045,o*.045,"#fffbdb")}let x=c+f*.072,g=c+f*.242;i.fillStyle=u?qe(i,0,x,0,g,"#f295f000","#df86dc","#c365bf"):qe(i,0,x,0,g,"#34d8ee00","#2fd2ef9d","#10bde1"),i.fillRect(0,x,r,o);for(let p=0;p<4;p++){let y=(p%2?.8:.18)*r+(.07*oe(p+n*.13)-.006*a)*o,v=c-o*(.062+p*.047+.012*un(n*.83+p));k_(i,y,v,o*(.028+.009*p),p<2)}}for(let f=0;f<(s>0?90:38);f++){let d=f*7.137,m=r*(.49+.489*oe(d))-.002*a*o,x=l?o*(.5+.49*oe(d*3.19)):c+(o-c)*(.54+.46*un(d*1.992)),g=.5+.5*oe(2.3*n+f*7.82);if(g<.2)continue;let p=o*(.0015+.008*g**4);f%4===0||l?zn(i,m,x,p,"#ffffffbb",0,4):jt(i,m,x,p*3.2,o*.0016,"#ffffff67")}}var Qs=(i,t,e,n,s,r)=>[i(t-r/2,e,n),i(t+r/2,e,n),i(t+r/2,e,s),i(t-r/2,e,s)];function js(i,t,e,n,s,r=En,o=0,a=42){let c=[];for(let l=0;l<=a;l++){let u=o+r*l/a;c.push(i(t+s*un(u),e,n+s*oe(u)))}return c}function Fu(i,t,e,n,s,r,o,a){let c=r/2;He(i,[[0,0],[c,-.58],[c,-.16],[0,.42],[-c,-.16],[-c,-.58]].map(([l,u])=>t(e+l,n,s+o*u)),a)}function O_(i,t,e,n,s,r){let o=e.x+n*(e.w*.5+.1),a=t(o,e.y-.4,s),c=t(o,e.y+1.935,s),l=c.k;Ne(i,a,c,.117*l,"#efffff"),He(i,[c,t(o+1.57*n,e.y+2.08,s),t(o+1.27*n,e.y+1.6,s),t(o+1.57*n,e.y+1.18,s),t(o,e.y+1.04,s)],r),Ne(i,t(o+.86*n,e.y+1.96,s),t(o+.64*n,e.y+1.18,s),l*.23,"#fffbf2"),jt(i,c.x,c.y,l*.108,l*.108,"#ffcf41")}function Gp(i,t,e,n,s,r){let o=t(e,n+.02,s),a=t(e,n,s+1.2);o.k<9||(Fu(i,t,e,n+.025,s+1.25,r,1,"#fff9e4"),i.save(),i.translate(o.x,o.y),i.scale(1,Bi((o.y-a.y)/o.k,.3,.83)),i.strokeStyle="#1942a3",i.lineWidth=o.k*.17,i.fillStyle="white",i.font="900 "+o.k*.95+"px BB,sans-serif",i.textAlign="center",i.textBaseline="middle",i.strokeText("\u8DF3\u8DC3",0,0),i.fillText("\u8DF3\u8DC3",0,0),i.restore())}function z_(i,t,e,n){let s=t.project,{w:r,x:o,y:a,to:c}=e,l=Ue(e.from,t.near+1);if(c<=l)return;let u=N_[n.stage][e.id%3],h=n.stage===1?"#ffb234":"#ffcc2c",f=n.stage===1?"#c645fd":"#ff5197",d=s(o,a,c),m=s(o,a,l),x=Qs(s,o,a,l,c,r),g=Qs(s,o,a-1.16,l,c,r-.25);for(let v=0;v<4;v++){let _=(v+1)%4;He(i,[x[v],x[_],g[_],g[v]],u[2])}for(let[v,_]of[[.83,h],[.64,u[1]],[.18,u[0]]]){let E=s(o-r*.5,a-v,l),T=s(o+r*.5,a-v,l);He(i,[x[0],E,T,x[1]],_)}let p=Ue(d.y+1,Hr(t.h,m.y));He(i,x,qe(i,0,d.y,0,p,u[0],u[1],u[0]),"#ffffff6e",Ue(1,d.k*.06));let y=0;for(let v=e.to-.36;v>l;v-=2.36,y++){let _=Ue(l,v-2.37);if(s(o,a,v).y>t.h+10)break;y%3===0&&Ne(i,s(o-r*.5,a,v),s(o+r*.5,a,v),Ue(1,s(o,a,v).k*.02),"#0b387829");for(let E of[-1,1]){let T=o+E*(r*.5-.135),S=s(T,a+.1,v),w=s(T,a+.1,_),M=.5*(S.k+w.k);e.rail&&(Ne(i,s(T-E*.1,a,v),s(T-E*.1,a,_),M*.73,"#224d9349"),Ne(i,S,w,M*.558,y%2?f:h),Ne(i,s(T,a+.259,v),s(T,a+.259,_),M*.133,"#ffffff80"),y%3===2&&Ne(i,S,s(T,a+.1,v-.09),M*.48,"#fff6fe")),He(i,Qs(s,T-E*(e.rail?.55:.16),a+.014,Ue(v-1.1,l),v,.163),"#fffff7b9"),y%7===3&&r>11.4&&v>11&&v<n.map.finish-2&&O_(i,s,e,E,v,f)}}if(e.to<n.map.finish&&e.to>t.near+3){let v=n.map.pads.find(_=>_.pid===e.id&&_.type==="spring");if(!v)Gp(i,s,o,a,e.to-2.15,Hr(r*.47,3.8));else if(v.w<r*.64){let _=v.x<e.x?1:-1;Gp(i,s,o+_*r*.249,a,e.to-2.16,Hr(r*.36,3.5))}}}function V_(i,t,e,n){let{x:s,y:r,s:o,r:a}=e,c=t.project,l=n.stage===2,u=l?["#6058fb","#231355","#16083e"]:e.id%2?["#ffc16b","#ff7d34","#9748ae"]:["#cf99fc","#9c52fb","#4e39b4"],h=c(s,r,o),f=js(c,s,r,o,a),d=l?"#49faff":"#ffd837";for(let[x,g]of[[1.14,u[2]],[.74,d],[.54,u[1]]])He(i,js(c,s,r-x,o,a),g);He(i,f,Kn(i,h.x,h.y,h.k*a,u[0],u[1]),l?"#bb7aff":"#ffffffa6",.136*h.k),He(i,js(c,s,r+.008,o,a-.48),null,l?"#a15af8":"#ffffff71",.106*h.k);let m=l?18:14;for(let x=0;x<m;x++){let g=x*En/m,p=.82*En/m,y=js(c,s,r+.011,o,a-.91,p,g,4),v=js(c,s,r+.011,o,a-1.12,p,g,4).reverse();He(i,y.concat(v),x%2?d:l?"#ff5bd7":"#ffffffce")}if(l){for(let x=1;x<=3;x++)He(i,js(c,s,r+.012,o,a*.24*x),null,x%2?"#aeadff57":"#ff7ae669",.11*h.k);for(let x=0;x<12;x++){let g=x*En/12;Ne(i,h,c(s+.91*a*un(g),r+.012,o+.91*a*oe(g)),h.k*.049,"#08053659")}}else for(let x=-1;x<=1;x++)Fu(i,c,s,r+.025,o+x*.878,3.55,1.04,"#ffffffdf")}function H_(i,t,e){let{x:n,y:s,s:r,w:o,d:a}=e,c=t.project,l=r-a*.5,u=r+a*.5,h=c(n,s,r).k;if(r<t.near+2||r>t.near+67)return;let f=e.type==="spring";He(i,Qs(c,n,s+.012,l,u,o),f?"#cf583b":"#1c80ba");let d=f?["#fff166","#ff9125"]:["#88ffeb","#00cbbb"];He(i,Qs(c,n,s+.156,l,u,o),qe(i,0,c(n,s,u).y,0,c(n,s,l).y,...d),"#fffbde",.087*h);let m=f?Ue(1,Math.round(o/3.75)):1;for(let x=0;x<m;x++)for(let g=-1;g<=1;g++){let p=n+((x+.5)/m-.5)*o;Fu(i,c,p,s+.184,r+g*.24*a,o/m*.7,a*.235,"#fff")}}function G_(i,t,e,n,s,r){let a=r/20;for(let c=0;c<20;c++)for(let l=0;l<2;l++)He(i,Qs(t,e-r/2+(c+.5)*a,n+.02,s-l*a,s+(1-l)*a,a+.025),(l+c)%2?"#fff":"#192d78")}function Du(i,t,e,n,s=!1,r=!1){if(n<t.near+2||n>t.near+82)return;let{x:o,y:a,w:c}=e,l=t.project,u=l(o,a,n),h=u.k,f=r?2.84:5.03,d=s?"#ff6261":"#197ee4";r?He(i,Qs(l,o,a+.035,n-.35,n+.35,c),"#fff9"):G_(i,l,o,a,n,c);for(let y of[-1,1]){let v=o+y*(c*.5-.49),_=f/6,E=l(v,a,n),T=l(v,a+f,n);Gr(i,E.x,E.y,h*.86,h*.34,.58),Ne(i,E,T,h*(r?.25:.64),"#fff");for(let S=0;S<6;S+=2)Ne(i,l(v,a+_*S,n),l(v,a+_*(S+1),n),h*(r?.26:.65),"#ffbe20");if(Ne(i,E,l(v,a+.56,n),h*.9,"#ed4c9b"),jt(i,T.x,T.y,h*.5,h*.5,"#ffab21","#fff2bb",h*.059),zn(i,T.x,T.y,h*.478,"#fffdea"),!r&&n>t.near+6.4)for(let S=0;S<3;S++){let w=h*(.44+.12*oe(Ks*S/2));jt(i,T.x+y*h*(.61-.43*S),T.y-h*(.61+.53*oe(Ks*S/2)),w,w*1.15,Kn(i,T.x+y*h*(.47-.43*S),T.y-h*(.92+.53*oe(Ks*S/2)),w*1.91,"#fff",["#ff548f","#08dcf5","#ffbc21"][S]))}}if(r||n<t.near+6.6)return;let m=l(o,a+f,n),x=m.k;for(let y=0;y<16;y++){let v=o-c/2+(y+.5)*c/16;He(i,[l(v-.42,a+f,n),l(v+.42,a+f,n),l(v,a+f-.72,n)],Yp[y%6])}Ne(i,l(o-c/2,a+f,n),l(o+c/2,a+f,n),x*.21,"#ffb111");let g=(s?6.4:5.46)*x;Nu(i,m.x-g/2,m.y-x*.66,g,1.32*x,x*.33,qe(i,0,m.y-x,0,m.y+x,d,"#1645ae"),"#ffe46d",x*.096);for(let y of[-1,1])zn(i,m.x+y*(g*.5-.54*x),m.y,.402*x,"#ffe537");i.fillStyle="#fff",i.strokeStyle="#103686",i.lineWidth=.124*x,i.font="900 "+x*1.04+"px Lilita,sans-serif",i.textAlign="center",i.textBaseline="middle";let p=s?"FINISH":"START";i.strokeText(p,m.x,m.y+x*.08,g-2.2*x),i.fillText(p,m.x,m.y+x*.08,g-2.2*x)}function W_(i,t,e){let n=t.project,{x:s,y:r,s:o,r:a}=e,c=n(s,r,o),l=n(s,r+e.h,o),u=a*c.k,h=ki(Bi((t.eye-r)/(o-t.near),.11,.74))*u,f=qe(i,c.x-u,0,c.x+u,0,"#d83a89","#ff82ad","#ff428c","#de1777","#ad1a82");jt(i,c.x,c.y,u,h,f),i.beginPath(),i.moveTo(c.x-u,c.y),i.lineTo(l.x-u,l.y),i.lineTo(l.x+u,l.y),i.lineTo(c.x+u,c.y),di(i,f),i.beginPath(),i.moveTo(c.x-u,c.y),i.lineTo(l.x-u,l.y),i.lineTo(l.x+u,l.y),i.lineTo(c.x+u,c.y),i.quadraticCurveTo(c.x,c.y+h*1.8,c.x-u,c.y),i.closePath(),i.save(),i.clip();for(let d=0;d<2;d++){let m=c.y-(c.y-l.y)*(.07+d*.437);i.beginPath(),i.moveTo(c.x-u*1.31,m+.2*u),i.quadraticCurveTo(c.x,m+h,c.x+u*1.29,m-u*.46),di(i,null,d===1?qe(i,c.x-u,0,c.x+u,0,"#e5e9ff","#fff","#d1b4dd"):"#ffb431",u*(d?.376:.19))}i.restore(),jt(i,l.x,l.y,u,h,qe(i,0,l.y-h,0,l.y+h,"#ffc4e3","#ef508d"),"#ffe0ed",u*.053),i.save(),i.translate(l.x,l.y),i.scale(1,h/u),zn(i,0,0,u*.75,"#fff6ec"),i.restore()}function X_(i,t,e,n){if(!n)return;let s=t.project,r=n.w*.5+.42,o=e.cy+.23,a=s(e.cx,e.cy,e.s),c=a.k;for(let l of[-1,1]){let u=n.x+l*r,h=s(u,e.y,e.s),f=s(u,o,e.s);Ne(i,h,f,.46*c,"#5134cc");for(let d=0;d<4;d++)Ne(i,s(u,o-1.1-d*1.47,e.s),s(u,o-1.16-d*1.47,e.s),.48*c,"#faf5ff");Ne(i,h,s(u,e.y+1.6,e.s),.883*c,"#ffae19"),Ne(i,h,s(u,e.y+1.08,e.s),.93*c,"#fa468f"),jt(i,f.x,f.y,c*.59,c*.59,Kn(i,f.x-c*.25,f.y-c*.29,c*.92,"#fffad1","#ffbb21","#ed751f"))}for(let l=0;l<14;l++){let u=n.x+r*(l/7-1);Ne(i,s(u,o,e.s),s(u+r/7,o,e.s),.46*c,l%2?"#ffbb18":"#6337ec")}Nu(i,a.x-.59*c,a.y-.4*c,1.18*c,.8*c,.2*c,"#5824b8"),jt(i,a.x,a.y,c*.24,c*.24,"#ffdd24")}function q_(i,t,e){let n=t.project(e.cx,e.cy,e.s),s=t.project(e.x,e.y+e.h,e.s),r=s.k*e.r;Ne(i,n,s,.125*s.k,"#67358e"),Ne(i,n,s,.045*s.k,"#fffaeb"),i.save(),i.translate(s.x,s.y),i.rotate(Lu((e.x-e.cx)/Ue(.01,e.cy-e.y-e.h))*.89),jt(i,0,0,r,r,"#ff4285"),i.clip();for(let o=-2;o<=2;o++)i.beginPath(),i.moveTo((o-.45)*r*.79,-r*1.23),i.bezierCurveTo((o-.72)*r*.77,-.36*r,(o+.75)*r*.9,.36*r,(o+.47)*r*.82,r*1.25),di(i,null,["#ffe5b1","#fff","#ffb718","#fff","#fb2577"][o+2],.432*r);jt(i,0,0,r,r,Kn(i,-r*.35,-r*.49,r*1.52,"#fffc","#fff0","#47137181")),jt(i,-r*.42,-r*.56,.12*r,.062*r,"#ffffffa4"),i.restore()}function $_(i,t,e,n){let s=e.warning?.96+.17*oe(n*18):e.r,r=t.project(0,0,0).k,o=js(t.project,0,e.h,0,s,En,0,58);for(let[a,c]of[[1.1,"#ff3d5654"],[.63,"#ff6b49"],[.28,"#ffdf37"],[.1,"#fffdf5"]])He(i,o,null,c,a*r)}function Y_(i,t,e,n,s,r){let o=Uu(t.x-e.x,t.y-e.y);if(o<.1){jt(i,t.x,t.y,n,n,r);return}let a=(e.y-t.y)/o,c=(t.x-e.x)/o,l=[{x:t.x+a*n,y:t.y+c*n},{x:t.x-a*n,y:t.y-c*n},{x:e.x-a*s,y:e.y-c*s},{x:e.x+a*s,y:e.y+c*s}];He(i,l,r,r,.7)}function Z_(i,t,e,n,s){let r=2*Math.round(n.arm/.704),o=un(n.a),a=oe(n.a),c=e.project,l=(f,d)=>c(n.x+f*o,n.y+d,n.s+f*a),u=l(-n.arm,.03),h=l(n.arm,.03);Ne(t,u,h,n.r*(u.k+h.k),"#1725765c");for(let f=0;f<r;f++){let d=n.arm*(f*2/r-1),m=d+n.arm*2/r,x=n.s+(d+m)*a*.5;x<e.near+1||i(x,()=>{let g=l(d,n.h),p=l(m,n.h),y=n.r*g.k,v=n.r*p.k,_=f%2?"#ffffff":"#fb2c8c",E=.5*(g.x+p.x),T=.5*(g.y+p.y),S=p.x-g.x,w=p.y-g.y,M=Uu(S,w),b=M<.01?0:w/M,C=M<.01?1:-S/M,L=qe(t,E-b*y,T-C*y,E+b*y,T+C*y,f%2?"#b295e8":"#b20a6a",_,f%2?"#fff":"#ff9ad2",_);(f===0||f===r-1)&&jt(t,f===0?g.x:p.x,f===0?g.y:p.y,y,y,L),Y_(t,g,p,y,v,L)})}i(n.s-.25,()=>{let f=l(0,0),d=l(0,1.32),m=d.k*.631,x=s?"#bf61fe":"#1979e7";Ne(t,f,d,1.8*m,qe(t,f.x-m,0,f.x+m,0,x,"#82e8ff",x,"#39339f")),jt(t,d.x,d.y,m,m*(s?.71:.42),"#ff6ca8","#fffaa6",m*.114),zn(t,d.x,d.y,m*.475,"#fff")})}function J_(i,t,e,n){let s=t.k*.429,r=fi("coin"),o=ki(un(n*2.315+e*.71));i.save(),i.translate(t.x,t.y),i.scale(.55+.45*o,1),r?i.drawImage(r,-s,-s,s*2,s*2):(jt(i,0,0,.88*s,.88*s,"#ffcd12","#ff7a00",s*.136),zn(i,0,0,.575*s,"#fff1b7")),o>.96&&zn(i,-s*.52,-s*.57,.31*s,"#fffcea",.45,4),i.restore()}function Wp(i,t,e,n,s,r){let{ctx:o,sim:a,t:c}=i,l=s,u=l.id===e&&!r;if(l.out||l.rescue>0||l.finished&&!l.human||l.s<t.near+.87||l.s>t.near+72)return;let{x:h,s:f}=l,d=t.project,m=a.floorAt(h,f,l.y),x=Ue(m,l.y),g=d(h,x,f),p=d(h,x+1.89,f),y=d(h,m+.06,f),v=g.k;if(g.x<-2*v||g.x>t.w+2*v)return;if(m>-3.5){let L=Ue(0,x-m),D=Bi((t.eye-m)/Ue(.1,f-t.near),.13,.78);Gr(o,y.x+y.k*.141,y.y,y.k*.9,y.k*D*.78,.54/(1+.3*L)),u&&jt(o,y.x,y.y,y.k*.734,y.k*D*.734,null,e?"#ff67b5":"#ffdd24",.091*y.k)}(u||a.mode==="room")&&(i.markers[l.id]={x:p.x,y:p.y}),r&&(i.ghostMarker={x:p.x,y:p.y});let _=l.dash&&!i.calm,E=Hr(1,Uu(l.vs,l.vx)/8.6),T=oe(c*(l.boost?19:14)+l.id*.671),S=_?En*(1-l.dash/Qo):l.stun?.42*oe(34*c):.073*T*E+.017*l.vx,w=Bi(l.vx*.158,-1,1),M=v*(a.stage===2?1.78:1.84),b=!u&&a.stage!==2&&l.s<t.ps&&ki(l.x-t.px)<1.36,C=r?.41:b?.21:1;n(f-(x-m)*.8,()=>{if(g.y>t.h+M)return;if(o.save(),o.globalAlpha*=C,l.boost||_)for(let D=0;D<5;D++){let F=(D*.21+c*2)%1,V=g.x+(oe(D*3.8)*.61-F*.63*w)*v,z=g.y+v*(F*.546-.05);jt(o,V,z,v*.151*(1-F),v*.186*(1-F),D%2?"#fffce1b8":"#ffc829cb")}let L=ki(T)*E*.12+.023*oe(3*c+l.id);if($p(o,l.skin,!l.finished&&l.aimS>-.136,g.x,g.y-L*v,M,S,(1-.12*ki(w))*(1+.021*T*E)),l.invuln||r){let D=g.x,F=g.y-.781*v,V=1.12*v;jt(o,D,F,V,V,Kn(o,D,F,V,"#7beeff0a","#68dbed22","#75fbff7a"),"#aeffffc9",.044*v),jt(o,D-.54*V,F-.654*V,V*.14,V*.075,"#ffffffdc")}o.restore()})}function j_(i,t,e){let{ctx:n,sim:s,t:r}=i,{stage:o,map:a}=s,c=t.project,l=o===2,u=[],h=(f,d)=>u.push({s:f,paint:d});if(!l){for(let f of a.checkpoints)h(f.s,()=>Du(n,t,f,f.s,!1,!0));h(4.2,()=>Du(n,t,a.platforms[0],4.2)),h(a.finish,()=>Du(n,t,a.platforms[a.platforms.length-1],a.finish,!0))}for(let f of a.hazards){if(f.s+(f.arm||f.r)<t.near+1.1||f.s>t.near+69)continue;if(f.type==="wave"){(f.warning||f.active)&&$_(n,t,f,s.time);continue}if(f.type==="bar"){Z_(h,n,t,f,l);continue}if(f.s<t.near+2)continue;let d=c(f.x,f.y,f.s);Gr(n,d.x+.17*d.k,d.y,d.k*f.r*1.7,d.k*f.r*.61,.59),h(f.s,()=>{f.type==="swing"&&X_(n,t,f,a.platforms.find(m=>f.s>=m.from&&f.s<=m.to)),n.save(),f.s<t.ps-.67&&ki(f.x-t.px)<f.r+1.07&&(n.globalAlpha=.3),f.type==="swing"?q_(n,t,f):W_(n,t,f),n.restore()})}for(let f=0;f<a.coins.length;f++){let d=a.coins[f];if(!d.active||d.s<t.near+2.2||d.s>t.near+53)continue;let m=c(d.x,d.y+.106*oe(f*.837+r*3.52),d.s);if(m.x<-m.k||m.x>t.w+m.k)continue;let x=c(d.x,l?0:a.platforms[d.pid].y+.02,d.s);Gr(n,x.x,x.y,.407*x.k,.219*x.k,.39),h(d.s,()=>J_(n,m,f,r))}for(let f of s.players)Wp(i,t,e,h,f,!1);i.ghost&&Wp(i,t,e,h,i.ghost.players[0],!0),u.sort((f,d)=>d.s-f.s);for(let f of u)f.paint()}var wl=class{constructor(t,e,n,s=null){this.ctx=t,this.sim=e,this.quality=n,this.ghost=s,this.rigs=Array.from({length:e.mode==="duo"?2:1},()=>({x:null,s:null,ground:null,rush:0})),this.markers=[],this.t=0,this.particles=[],this.resize(innerWidth,innerHeight),fi("bay"),fi("coin");for(let r of[...e.players,...s?.players||[]])fi("toy"+r.skin),fi("back"+r.skin)}resize(t,e){this.width=Ue(1,t),this.height=Ue(1,e),this.split=this.rigs.length===2,this.wide=t>=e,this.sw=this.split&&this.wide?t*.5:t,this.sh=this.split&&!this.wide?e*.5:e}react(t){if(t.id<0||!this.sim.players[t.id]?.human)return;let e=t.type==="finish"||t.type==="checkpoint",n=e?43:10,s=t.type==="hit"?"#ff494d":t.type==="coin"?"#ffb406":"#dfffff";for(let r=0;r<n;r++){let o=r*2.4+Math.random()*.136;this.particles.push({x:t.x,y:t.y+.23,s:t.s,dx:un(o)*(e?7:2.78),dy:Math.random()*(e?8:2.76)+2,ds:oe(o)*(e?6:2.36),t:0,life:e?1.29:.44,r:.059+Math.random()*.079,c:e?Yp[r%6]:s})}this.particles.length>127&&this.particles.splice(0,this.particles.length-127)}render(t,e=0,n=!1){Xp(this);let{ctx:s,sim:r,sw:o,sh:a}=this,{map:c}=r;this.calm=n,this.t+=t,this.particles=this.particles.filter(l=>(l.t+=t,l.t<l.life)),this.ghostMarker=null,r.mode==="room"&&(this.markers.length=0);for(let l=0;l<this.rigs.length;l++){this.markers[l]=null;let u=this.wide?l*o:0,h=this.wide?0:l*a;s.save(),s.translate(u,h),s.beginPath(),s.rect(0,0,o,a),s.clip();let f=F_(this.rigs[l],r.players[l],r,o,a,e,t,n);B_(s,f,r.stage,this.t,this.quality);for(let m=c.platforms.length-1;m>=0;m--){let x=c.platforms[m];x.to<f.near+.8||x.from>f.near+86||(x.type==="disc"?V_(s,f,x,r):z_(s,f,x,r))}for(let m of c.pads)H_(s,f,m);let d=this.assist!==!1&&vl(r,r.players[l]);if(d&&d.y>-2&&d.s>f.near+1.14){let m=f.project(d.x,d.y,d.s),x=.875*m.k,g=Bi((f.eye-d.y)/Ue(.1,d.s-f.near),.12,.83);s.save(),s.globalAlpha=d.alpha,s.translate(m.x,m.y),s.scale(1,g),jt(s,0,0,x,x,null,"#1336708a",.278*x),jt(s,0,0,.81*x,.81*x,null,"#fff",.04*x),s.rotate(d.turn),s.setLineDash([1.27*x,.3*x]),jt(s,0,0,x,x,null,d.edge<.57?"#ff6c25":l?"#ff69df":"#ffec29",.14*x),zn(s,0,0,x*.235,"#fff",0,4),s.restore()}if(j_(this,f,l),this.markers[l]&&(this.markers[l].x+=u,this.markers[l].y+=h),!n)for(let m of this.particles){let x=m.t,g=f.project(m.x+x*m.dx,m.y+m.dy*x-5.12*x*x,m.s+m.ds*x);g.depth<2.2||zn(s,g.x,g.y,g.k*m.r*(1-x/m.life),m.c,x*7,4)}s.restore()}}dispose(){this.particles.length=0,this.markers.length=0,this.ghost=null}};var Wr=function(i,t){let s=i,r=sa[t],o=null,a=0,c=null,l=[],u={},h=function(S,w){a=s*4+17,o=function(M){let b=new Array(M);for(let C=0;C<M;C+=1){b[C]=new Array(M);for(let L=0;L<M;L+=1)b[C][L]=null}return b}(a),f(0,0),f(a-7,0),f(0,a-7),x(),m(),p(S,w),s>=7&&g(S),c==null&&(c=_(s,r,l)),y(c,w)},f=function(S,w){for(let M=-1;M<=7;M+=1)if(!(S+M<=-1||a<=S+M))for(let b=-1;b<=7;b+=1)w+b<=-1||a<=w+b||(0<=M&&M<=6&&(b==0||b==6)||0<=b&&b<=6&&(M==0||M==6)||2<=M&&M<=4&&2<=b&&b<=4?o[S+M][w+b]=!0:o[S+M][w+b]=!1)},d=function(){let S=0,w=0;for(let M=0;M<8;M+=1){h(!0,M);let b=ls.getLostPoint(u);(M==0||S>b)&&(S=b,w=M)}return w},m=function(){for(let S=8;S<a-8;S+=1)o[S][6]==null&&(o[S][6]=S%2==0);for(let S=8;S<a-8;S+=1)o[6][S]==null&&(o[6][S]=S%2==0)},x=function(){let S=ls.getPatternPosition(s);for(let w=0;w<S.length;w+=1)for(let M=0;M<S.length;M+=1){let b=S[w],C=S[M];if(o[b][C]==null)for(let L=-2;L<=2;L+=1)for(let D=-2;D<=2;D+=1)L==-2||L==2||D==-2||D==2||L==0&&D==0?o[b+L][C+D]=!0:o[b+L][C+D]=!1}},g=function(S){let w=ls.getBCHTypeNumber(s);for(let M=0;M<18;M+=1){let b=!S&&(w>>M&1)==1;o[Math.floor(M/3)][M%3+a-8-3]=b}for(let M=0;M<18;M+=1){let b=!S&&(w>>M&1)==1;o[M%3+a-8-3][Math.floor(M/3)]=b}},p=function(S,w){let M=r<<3|w,b=ls.getBCHTypeInfo(M);for(let C=0;C<15;C+=1){let L=!S&&(b>>C&1)==1;C<6?o[C][8]=L:C<8?o[C+1][8]=L:o[a-15+C][8]=L}for(let C=0;C<15;C+=1){let L=!S&&(b>>C&1)==1;C<8?o[8][a-C-1]=L:C<9?o[8][15-C-1+1]=L:o[8][15-C-1]=L}o[a-8][8]=!S},y=function(S,w){let M=-1,b=a-1,C=7,L=0,D=ls.getMaskFunction(w);for(let F=a-1;F>0;F-=2)for(F==6&&(F-=1);;){for(let V=0;V<2;V+=1)if(o[b][F-V]==null){let z=!1;L<S.length&&(z=(S[L]>>>C&1)==1),D(b,F-V)&&(z=!z),o[b][F-V]=z,C-=1,C==-1&&(L+=1,C=7)}if(b+=M,b<0||a<=b){b-=M,M=-M;break}}},v=function(S,w){let M=0,b=0,C=0,L=new Array(w.length),D=new Array(w.length);for(let G=0;G<w.length;G+=1){let O=w[G].dataCount,J=w[G].totalCount-O;b=Math.max(b,O),C=Math.max(C,J),L[G]=new Array(O);for(let Ot=0;Ot<L[G].length;Ot+=1)L[G][Ot]=255&S.getBuffer()[Ot+M];M+=O;let rt=ls.getErrorCorrectPolynomial(J),Lt=ra(L[G],rt.getLength()-1).mod(rt);D[G]=new Array(rt.getLength()-1);for(let Ot=0;Ot<D[G].length;Ot+=1){let Y=Ot+Lt.getLength()-D[G].length;D[G][Ot]=Y>=0?Lt.getAt(Y):0}}let F=0;for(let G=0;G<w.length;G+=1)F+=w[G].totalCount;let V=new Array(F),z=0;for(let G=0;G<b;G+=1)for(let O=0;O<w.length;O+=1)G<L[O].length&&(V[z]=L[O][G],z+=1);for(let G=0;G<C;G+=1)for(let O=0;O<w.length;O+=1)G<D[O].length&&(V[z]=D[O][G],z+=1);return V},_=function(S,w,M){let b=Zp.getRSBlocks(S,w),C=Jp();for(let D=0;D<M.length;D+=1){let F=M[D];C.put(F.getMode(),4),C.put(F.getLength(),ls.getLengthInBits(F.getMode(),S)),F.write(C)}let L=0;for(let D=0;D<b.length;D+=1)L+=b[D].dataCount;if(C.getLengthInBits()>L*8)throw"code length overflow. ("+C.getLengthInBits()+">"+L*8+")";for(C.getLengthInBits()+4<=L*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=L*8||(C.put(236,8),C.getLengthInBits()>=L*8));)C.put(17,8);return v(C,b)};u.addData=function(S,w){w=w||"Byte";let M=null;switch(w){case"Numeric":M=Q_(S);break;case"Alphanumeric":M=tM(S);break;case"Byte":M=eM(S);break;case"Kanji":M=nM(S);break;default:throw"mode:"+w}l.push(M),c=null},u.isDark=function(S,w){if(S<0||a<=S||w<0||a<=w)throw S+","+w;return o[S][w]},u.getModuleCount=function(){return a},u.make=function(){if(s<1){let S=1;for(;S<40;S++){let w=Zp.getRSBlocks(S,r),M=Jp();for(let C=0;C<l.length;C++){let L=l[C];M.put(L.getMode(),4),M.put(L.getLength(),ls.getLengthInBits(L.getMode(),S)),L.write(M)}let b=0;for(let C=0;C<w.length;C++)b+=w[C].dataCount;if(M.getLengthInBits()<=b*8)break}s=S}h(!1,d())},u.createTableTag=function(S,w){S=S||2,w=typeof w>"u"?S*4:w;let M="";M+='<table style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: "+w+"px;",M+='">',M+="<tbody>";for(let b=0;b<u.getModuleCount();b+=1){M+="<tr>";for(let C=0;C<u.getModuleCount();C+=1)M+='<td style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: 0px;",M+=" width: "+S+"px;",M+=" height: "+S+"px;",M+=" background-color: ",M+=u.isDark(b,C)?"#000000":"#ffffff",M+=";",M+='"/>';M+="</tr>"}return M+="</tbody>",M+="</table>",M},u.createSvgTag=function(S,w,M,b){let C={};typeof arguments[0]=="object"&&(C=arguments[0],S=C.cellSize,w=C.margin,M=C.alt,b=C.title),S=S||2,w=typeof w>"u"?S*4:w,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let L=u.getModuleCount()*S+w*2,D,F,V,z,G="",O;for(O="l"+S+",0 0,"+S+" -"+S+",0 0,-"+S+"z ",G+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',G+=C.scalable?"":' width="'+L+'px" height="'+L+'px"',G+=' viewBox="0 0 '+L+" "+L+'" ',G+=' preserveAspectRatio="xMinYMin meet"',G+=b.text||M.text?' role="img" aria-labelledby="'+E([b.id,M.id].join(" ").trim())+'"':"",G+=">",G+=b.text?'<title id="'+E(b.id)+'">'+E(b.text)+"</title>":"",G+=M.text?'<description id="'+E(M.id)+'">'+E(M.text)+"</description>":"",G+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',G+='<path d="',V=0;V<u.getModuleCount();V+=1)for(z=V*S+w,D=0;D<u.getModuleCount();D+=1)u.isDark(V,D)&&(F=D*S+w,G+="M"+F+","+z+O);return G+='" stroke="transparent" fill="black"/>',G+="</svg>",G},u.createDataURL=function(S,w){S=S||2,w=typeof w>"u"?S*4:w;let M=u.getModuleCount()*S+w*2,b=w,C=M-w;return oM(M,M,function(L,D){if(b<=L&&L<C&&b<=D&&D<C){let F=Math.floor((L-b)/S),V=Math.floor((D-b)/S);return u.isDark(V,F)?0:1}else return 1})},u.createImgTag=function(S,w,M){S=S||2,w=typeof w>"u"?S*4:w;let b=u.getModuleCount()*S+w*2,C="";return C+="<img",C+=' src="',C+=u.createDataURL(S,w),C+='"',C+=' width="',C+=b,C+='"',C+=' height="',C+=b,C+='"',M&&(C+=' alt="',C+=E(M),C+='"'),C+="/>",C};let E=function(S){let w="";for(let M=0;M<S.length;M+=1){let b=S.charAt(M);switch(b){case"<":w+="&lt;";break;case">":w+="&gt;";break;case"&":w+="&amp;";break;case'"':w+="&quot;";break;default:w+=b;break}}return w},T=function(S){S=typeof S>"u"?2:S;let M=u.getModuleCount()*1+S*2,b=S,C=M-S,L,D,F,V,z,G={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},O={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},J="";for(L=0;L<M;L+=2){for(F=Math.floor((L-b)/1),V=Math.floor((L+1-b)/1),D=0;D<M;D+=1)z="\u2588",b<=D&&D<C&&b<=L&&L<C&&u.isDark(F,Math.floor((D-b)/1))&&(z=" "),b<=D&&D<C&&b<=L+1&&L+1<C&&u.isDark(V,Math.floor((D-b)/1))?z+=" ":z+="\u2588",J+=S<1&&L+1>=C?O[z]:G[z];J+=`
`}return M%2&&S>0?J.substring(0,J.length-M-1)+Array(M+1).join("\u2580"):J.substring(0,J.length-1)};return u.createASCII=function(S,w){if(S=S||1,S<2)return T(w);S-=1,w=typeof w>"u"?S*2:w;let M=u.getModuleCount()*S+w*2,b=w,C=M-w,L,D,F,V,z=Array(S+1).join("\u2588\u2588"),G=Array(S+1).join("  "),O="",J="";for(L=0;L<M;L+=1){for(F=Math.floor((L-b)/S),J="",D=0;D<M;D+=1)V=1,b<=D&&D<C&&b<=L&&L<C&&u.isDark(F,Math.floor((D-b)/S))&&(V=0),J+=V?z:G;for(F=0;F<S;F+=1)O+=J+`
`}return O.substring(0,O.length-1)},u.renderTo2dContext=function(S,w){w=w||2;let M=u.getModuleCount();for(let b=0;b<M;b++)for(let C=0;C<M;C++)S.fillStyle=u.isDark(b,C)?"black":"white",S.fillRect(C*w,b*w,w,w)},u};Wr.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};Wr.createStringToBytes=function(i,t){let e=function(){let s=sM(i),r=function(){let c=s.read();if(c==-1)throw"eof";return c},o=0,a={};for(;;){let c=s.read();if(c==-1)break;let l=r(),u=r(),h=r(),f=String.fromCharCode(c<<8|l),d=u<<8|h;a[f]=d,o+=1}if(o!=t)throw o+" != "+t;return a}(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let c=e[s.charAt(o)];typeof c=="number"?(c&255)==c?r.push(c):(r.push(c>>>8),r.push(c&255)):r.push(n)}}return r}};var on={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},sa={L:1,M:0,Q:3,H:2},cs={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ls=function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case cs.PATTERN000:return function(a,c){return(a+c)%2==0};case cs.PATTERN001:return function(a,c){return a%2==0};case cs.PATTERN010:return function(a,c){return c%3==0};case cs.PATTERN011:return function(a,c){return(a+c)%3==0};case cs.PATTERN100:return function(a,c){return(Math.floor(a/2)+Math.floor(c/3))%2==0};case cs.PATTERN101:return function(a,c){return a*c%2+a*c%3==0};case cs.PATTERN110:return function(a,c){return(a*c%2+a*c%3)%2==0};case cs.PATTERN111:return function(a,c){return(a*c%3+(a+c)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=ra([1],0);for(let c=0;c<o;c+=1)a=a.multiply(ra([1,hs.gexp(c)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case on.MODE_NUMBER:return 10;case on.MODE_ALPHA_NUM:return 9;case on.MODE_8BIT_BYTE:return 8;case on.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case on.MODE_NUMBER:return 12;case on.MODE_ALPHA_NUM:return 11;case on.MODE_8BIT_BYTE:return 16;case on.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case on.MODE_NUMBER:return 14;case on.MODE_ALPHA_NUM:return 13;case on.MODE_8BIT_BYTE:return 16;case on.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),c=0;for(let h=0;h<a;h+=1)for(let f=0;f<a;f+=1){let d=0,m=o.isDark(h,f);for(let x=-1;x<=1;x+=1)if(!(h+x<0||a<=h+x))for(let g=-1;g<=1;g+=1)f+g<0||a<=f+g||x==0&&g==0||m==o.isDark(h+x,f+g)&&(d+=1);d>5&&(c+=3+d-5)}for(let h=0;h<a-1;h+=1)for(let f=0;f<a-1;f+=1){let d=0;o.isDark(h,f)&&(d+=1),o.isDark(h+1,f)&&(d+=1),o.isDark(h,f+1)&&(d+=1),o.isDark(h+1,f+1)&&(d+=1),(d==0||d==4)&&(c+=3)}for(let h=0;h<a;h+=1)for(let f=0;f<a-6;f+=1)o.isDark(h,f)&&!o.isDark(h,f+1)&&o.isDark(h,f+2)&&o.isDark(h,f+3)&&o.isDark(h,f+4)&&!o.isDark(h,f+5)&&o.isDark(h,f+6)&&(c+=40);for(let h=0;h<a;h+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,h)&&!o.isDark(f+1,h)&&o.isDark(f+2,h)&&o.isDark(f+3,h)&&o.isDark(f+4,h)&&!o.isDark(f+5,h)&&o.isDark(f+6,h)&&(c+=40);let l=0;for(let h=0;h<a;h+=1)for(let f=0;f<a;f+=1)o.isDark(f,h)&&(l+=1);let u=Math.abs(100*l/a/a-50)/5;return c+=u*10,c},s}(),hs=function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e}(),ra=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r}(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=hs.gexp(hs.glog(n.getAt(o))+hs.glog(s.getAt(a)));return ra(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=hs.glog(n.getAt(0))-hs.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=hs.gexp(hs.glog(s.getAt(a))+r);return ra(o,0).mod(s)},n},Zp=function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},n=function(s,r){switch(r){case sa.L:return i[(s-1)*4+0];case sa.M:return i[(s-1)*4+1];case sa.Q:return i[(s-1)*4+2];case sa.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,c=[];for(let l=0;l<a;l+=1){let u=o[l*3+0],h=o[l*3+1],f=o[l*3+2];for(let d=0;d<u;d+=1)c.push(t(h,f))}return c},e}(),Jp=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},Q_=function(i){let t=on.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,c=0;for(;c+2<a.length;)o.put(s(a.substring(c,c+3)),10),c+=3;c<a.length&&(a.length-c==1?o.put(s(a.substring(c,c+1)),4):a.length-c==2&&o.put(s(a.substring(c,c+2)),7))};let s=function(o){let a=0;for(let c=0;c<o.length;c+=1)a=a*10+r(o.charAt(c));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},tM=function(i){let t=on.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},eM=function(i){let t=on.MODE_8BIT_BYTE,e=i,n=Wr.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},nM=function(i){let t=on.MODE_KANJI,e=i,n=Wr.stringToBytes;(function(o,a){let c=n(o);if(c.length!=2||(c[0]<<8|c[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,c=0;for(;c+1<a.length;){let l=(255&a[c])<<8|255&a[c+1];if(33088<=l&&l<=40956)l-=33088;else if(57408<=l&&l<=60351)l-=49472;else throw"illegal char at "+(c+1)+"/"+l;l=(l>>>8&255)*192+(l&255),o.put(l,13),c+=2}if(c<a.length)throw"illegal char at "+(c+1)},r},jp=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},iM=function(){let i=0,t=0,e=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let a=3-e%3;for(let c=0;c<a;c+=1)n+="="}},s.toString=function(){return n},s},sM=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let c=t.charAt(e);if(e+=1,c=="=")return s=0,-1;if(c.match(/^\s$/))continue;n=n<<6|o(c.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},rM=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(l,u,h){s[u*e+l]=h},r.write=function(l){l.writeString("GIF87a"),l.writeShort(e),l.writeShort(n),l.writeByte(128),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(255),l.writeByte(255),l.writeByte(255),l.writeString(","),l.writeShort(0),l.writeShort(0),l.writeShort(e),l.writeShort(n),l.writeByte(0);let u=2,h=a(u);l.writeByte(u);let f=0;for(;h.length-f>255;)l.writeByte(255),l.writeBytes(h,f,255),f+=255;l.writeByte(h.length-f),l.writeBytes(h,f,h.length-f),l.writeByte(0),l.writeString(";")};let o=function(l){let u=l,h=0,f=0,d={};return d.write=function(m,x){if(m>>>x)throw"length over";for(;h+x>=8;)u.writeByte(255&(m<<h|f)),x-=8-h,m>>>=8-h,f=0,h=0;f=m<<h|f,h=h+x},d.flush=function(){h>0&&u.writeByte(f)},d},a=function(l){let u=1<<l,h=(1<<l)+1,f=l+1,d=c();for(let y=0;y<u;y+=1)d.add(String.fromCharCode(y));d.add(String.fromCharCode(u)),d.add(String.fromCharCode(h));let m=jp(),x=o(m);x.write(u,f);let g=0,p=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let y=String.fromCharCode(s[g]);g+=1,d.contains(p+y)?p=p+y:(x.write(d.indexOf(p),f),d.size()<4095&&(d.size()==1<<f&&(f+=1),d.add(p+y)),p=y)}return x.write(d.indexOf(p),f),x.write(h,f),x.flush(),m.toByteArray()},c=function(){let l={},u=0,h={};return h.add=function(f){if(h.contains(f))throw"dup key:"+f;l[f]=u,u+=1},h.size=function(){return u},h.indexOf=function(f){return l[f]},h.contains=function(f){return typeof l[f]<"u"},h};return r},oM=function(i,t,e){let n=rM(i,t);for(let a=0;a<t;a+=1)for(let c=0;c<i;c+=1)n.setPixel(c,a,e(c,a));let s=jp();n.write(s);let r=iM(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},Kp=Wr,Pw=Wr.stringToBytes;var{min:aM,max:Tl,round:cM,hypot:lM,exp:hM}=Math,Qp=[-1.17,1.17,-3.51,3.51],Al=(i,t,e)=>aM(e,Tl(t,i)),uM=i=>cM(i*1e3)/1e3;function tm(i){let t=[...i].sort((n,s)=>(n.finish??1/0)-(s.finish??1/0)||n.seat-s.seat),e=0;return t.map((n,s)=>(n.finish!=null&&n.finish!==t[s-1]?.finish&&(e=s+1),{...n,rank:n.finish!=null?e:null}))}function em(i){let t=i.players[0];return[i.time,t.x,t.s,t.y,t.vx,t.vs,t.vy,t.aimX,t.aimS,+t.grounded,t.dash,t.rescue,t.boost,t.stun,t.invuln,t.coins].map(uM)}function fM(i,t){if(!Array.isArray(i)||i.length!==16||!i.every(Number.isFinite))return null;let e=(n,s,r)=>Al(i[n],s,r);return{t:e(0,0,120),x:e(1,-21,21),s:e(2,-10,t+3),y:e(3,-5,19),vx:e(4,-26,26),vs:e(5,-26,26),vy:e(6,-28,20),aimX:e(7,-1,1),aimS:e(8,-1,1),grounded:i[9]>.5,dash:e(10,0,.32),rescue:e(11,0,3),boost:e(12,0,3),stun:e(13,0,1),invuln:e(14,0,3),coins:e(15,0,500)|0}}var El=class{constructor(t,e){this.local=t;let n=t.players[0];n.x=Qp[e.seat],n.safe.dx=n.x,n.seat=e.seat,this.actors=e.members.filter(s=>s.seat!==e.seat).map((s,r)=>({...n,x:Qp[s.seat],seat:s.seat,id:r+1,human:!1,skin:s.skin,history:[],lag:.45,first:!0,known:0,lastS:0})),this.view=Object.create(t),this.view.mode="room",this.view.players=[n,...this.actors],this.update(e)}update(t){for(let e of this.actors){let n=t.members.find(r=>r.seat===e.seat);if(!n||n.dnf){e.out=!0;continue}if(n.finish!=null){e.finished=!0,e.time=n.finish,e.s=this.local.map.length;continue}let s=fM(n.pose,this.local.map.length);s&&s.t>e.known&&(e.lag=Al((this.local.time-s.t)*.34+.34,.28,.89),e.history.push(s),e.known=s.t,e.lastS=s.s,e.history.length>5&&e.history.shift())}}render(t){let{time:e,players:n}=this.local,s=n[0];for(let r of this.actors){if(r.out||r.finished||!r.history.length)continue;let o=Tl(0,e-r.lag),a=r.history[0],c=a;for(let x of r.history){if(c=x,x.t>o)break;a=x}let l=a===c?0:Al((o-a.t)/(c.t-a.t),0,1),u=Al(o-c.t,0,.35),h=x=>a[x]+(c[x]-a[x])*l,f=dM(a,c)||lM(r.x-a.x,r.s-a.s)>9,d=l>.45?c:a,m=(x,g)=>r[x]+(g-r[x])*(f||r.first?1:1-hM(-t*23));for(let x of["x","s","y"]){let g="v"+x,p=h(x)+u*c[g];x==="y"&&!c.grounded&&(p-=12.75*u*u),f&&(p=d[x]),r[x]=m(x,p),r[g]=e-r.known>1.5?0:h(g)}r.aimS=d.aimS,r.aimX=d.aimX,r.grounded=d.grounded,r.coins=d.coins,r.first=!1;for(let x of["dash","rescue","stun","boost","invuln"])r[x]=Tl(0,d[x]-Tl(0,o-d.t))}s.rank=1+this.actors.filter(r=>!r.out&&(r.finished?!s.finished||r.time<s.time:r.lastS>s.s+.05)).length}},dM=(i,t)=>Math.abs(i.s-t.s)>12||i.rescue>0||t.rescue>0;var pi=(i,t,e=!1)=>`<button class="gold okay" data-do="room:${i}"${e?" disabled":""}><b>${t}</b></button>`,us=(i,t,e="primary")=>`<button class="${e}" data-do="room:${i}">${t}</button>`,Ou=/^[A-Z0-9]{7}$/,nm=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join(""),Cl=i=>"P"+(i+1),zu=i=>"bb-room."+i,sm=i=>location.origin+location.pathname+"#room-"+i,oa=i=>i.members.every(t=>t.dnf||t.finish!=null),im=(i,t)=>`<div class="routes">${[0,1].map(e=>us(t+e,`<img alt="" src="${An("map"+e)}"><span>${xn[e]}</span>`,"route "+(i===e?"chosen":""))).join("")}</div>`;function ku(i){try{return sessionStorage.getItem(zu(i))}catch{}}function Bu(i,t){try{t?sessionStorage.setItem(zu(i),t):sessionStorage.removeItem(zu(i))}catch{}}function pM(i){let t=It("roomQR");if(!t)return;let e=Kp(0,"M");e.addData(sm(i)),e.make();let n=e.getModuleCount(),s=n+8;t.width=t.height=s*7;let r=t.getContext("2d");r.fillStyle="white",r.fillRect(0,0,s*7,s*7),r.fillStyle="#0c2c62";for(let o=0;o<n;o++)for(let a=0;a<n;a++)e.isDark(o,a)&&r.fillRect((a+4)*7,(o+4)*7,7,7)}async function Rl(i,t=!1){let e=new AbortController,n=setTimeout(()=>e.abort(),7500);try{let s=await fetch("/api/party",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify(i),signal:e.signal,keepalive:t});if(!(s.headers.get("content-type")||"").includes("application/json"))throw Error("unavailable");let r=await s.json();if(!r.ok){let o=new Error(String(r.error||"\u672A\u8FDE\u63A5\u5230\u623F\u95F4").slice(0,45));throw o.status=s.status,o}if(!Ou.test(r.code)||!Array.isArray(r.members)||r.members.length>4)throw Error("bad response");return r}finally{clearTimeout(n)}}var Il=class{constructor(t){this.game=t,this.panels=t.panels,this.available=document.documentElement.dataset.rooms==="yes",this.generation=0,this.live=!1,this.pending=!1,this.rtt=1/0,this.error="",It("friendBtn").hidden=!this.available}deepLink(){let t=location.hash.toUpperCase().match(/^#ROOM-([A-Z0-9]{7})$/);return!t||!this.available?!1:(!this.info&&!this.pending&&this.offer(t[1]),!0)}offer(t){let e=!!ku(t);this.panels.open("setup",e?"\u8FD4\u56DE\u597D\u53CB\u623F":"\u597D\u53CB\u9080\u8BF7",`
      <div class="duetFaces">${Le("face0")}${Le("face1")}</div>
      <h3>${e?"\u5728\u8FD9\u53F0\u8BBE\u5907\u7EE7\u7EED":"\u670B\u53CB\u9080\u4F60\u6765\u4E00\u573A\u6D77\u5C9B\u7ADE\u901F"}</h3>
      <div class="codeTicket">\u623F\u95F4\u7801 <strong class="codePlate">${t}</strong></div>
      <input type="hidden" id="roomCode" value="${t}">
      <div class="row">${pi("join",e?"\u8FD4\u56DE\u623F\u95F4":"\u52A0\u5165\u623F\u95F4")}</div>
      <p id="roomNotice" class="note statusRoom" role="status">\u4EC5\u5C55\u793A\u73A9\u5BB6\u7F16\u53F7\u548C\u88C5\u626E\uFF0C\u4E0D\u663E\u793A\u6635\u79F0\u3002</p>
      ${us("show","\u521B\u5EFA\u6216\u52A0\u5165\u5176\u4ED6\u623F\u95F4","textbtn")}`,"pad",!0,"invited")}setup(t=0,e=""){if(!this.available||this.info)return;this.stage=t,this.panels.open("setup","\u597D\u53CB\u623F",`
      <p class="explain">2\u20134 \u4EBA\u8DE8\u8BBE\u5907\u7ADE\u901F\uFF0C\u5404\u81EA\u8EB2\u5F00\u969C\u788D\uFF0C\u7528\u65F6\u6700\u77ED\u83B7\u80DC\u3002</p>
      ${im(t,"course")}
      <div class="row">${pi("make","\u521B\u5EFA\u623F\u95F4")}</div>
      <div class="roomLine"><span>\u6216\u8F93\u5165\u670B\u53CB\u7684\u623F\u95F4\u7801</span></div>
      <div class="joinRow"><input type="text" inputmode="text" autocapitalize="characters" spellcheck="false" aria-label="\u4E03\u4F4D\u623F\u95F4\u7801"
        placeholder="7 \u4F4D\u623F\u95F4\u7801" id="roomCode" autocomplete="off" maxlength="16">
        ${us("join","\u52A0\u5165")}</div>
      <p class="note statusRoom" id="roomNotice" role="status">\u623F\u95F4\u4F7F\u7528\u73A9\u5BB6\u7F16\u53F7\u548C\u88C5\u626E\uFF0C\u4E0D\u5C55\u793A\u6635\u79F0\u3002</p>`,"pad");let n=It("roomCode");n.value=e,n.addEventListener("keydown",s=>{s.isComposing||(s.key==="Enter"&&this.action("join"),s.key==="Escape"&&this.close())}),n.addEventListener("input",()=>{n.value=n.value.toUpperCase().replace(/[^0-9A-Z]/g,"").slice(0,7)}),e&&requestAnimationFrame(()=>{n.isConnected&&n.scrollIntoView({block:"nearest"})})}action(t){if(!this.switching){if(t==="rematch")return this.rematch(this.info.stage);if(t==="map0"||t==="map1")return this.rematch(+t.slice(-1));if(t==="scores")return this.result();if(t==="again")return this.nextRoom();if(t==="check"){this.watchUntil=performance.now()+6e4,this.updateResult(),this.request("sync");return}if(t==="show")return this.pending||this.info?void 0:(/^#room-/i.test(location.hash)&&this.reset(),this.setup());if(t==="course0"||t==="course1")return this.setup(+t.slice(-1),It("roomCode").value);if(t==="join"||t==="make"){let e=t==="make",n=It("roomCode").value.trim().toUpperCase();if(!e&&!Ou.test(n)){It("roomNotice").textContent="\u8BF7\u8F93\u5165 7 \u4F4D\u623F\u95F4\u7801",It("roomCode").focus();return}let s=e?"create."+this.stage:"join."+n;return this.pending?void 0:(this.retry?.id!==s&&(this.retry={id:s,requestId:nm()}),this.request(e?"create":"join",{...e?{stage:this.stage}:{code:n,key:ku(n)||void 0},skin:this.game.data.skin,requestId:this.retry.requestId}))}if(t==="leave"){this.live?this.game.home():(this.reset(),this.panels.close());return}if(t==="invite")return this.invite();if(t==="back")return this.showWait();t==="start"&&this.request("start"),t==="toggle"&&this.request("sync",{ready:!this.me?.ready}),t==="resume"&&this.unpause()}}async invite(){let t=sm(this.info.code);if(navigator.share&&this.game.input.touch)try{await navigator.share({title:"\u8E66\u8E66\u5C9B \xB7 \u597D\u53CB\u623F",text:"\u4E00\u8D77\u8DD1\u4E00\u573A"+xn[this.info.stage]+"\uFF01",url:t});return}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(t),this.game.toast("\u9080\u8BF7\u94FE\u63A5\u5DF2\u590D\u5236")}catch{if(this.panels.kind!=="waiting")return;let e=It("inviteUrl");e.hidden=!1,e.value=t,e.focus(),e.select(),this.game.toast("\u8BF7\u590D\u5236\u9009\u4E2D\u7684\u94FE\u63A5\uFF0C\u6216\u8BA9\u670B\u53CB\u626B\u7801\u5165\u623F")}}close(){if(this.switching)return!0;if(this.panels.kind==="runback")return this.result(),!0;if(this.pending&&this.panels.kind==="setup")return this.reset(),this.panels.close(),!0;if(this.panels.kind==="setup")return this.reset(),this.panels.close(),!0;if(this.panels.kind==="roomPause")return this.unpause(),!0;if(this.panels.kind==="roomResult")return!0;if(this.panels.kind==="leaveRoom")return this.showWait(),!0;if(this.info&&this.panels.kind==="waiting"){let t=this.info.seat===0;return this.panels.open("leaveRoom",t?"\u89E3\u6563\u623F\u95F4\uFF1F":"\u9000\u51FA\u623F\u95F4\uFF1F",`<p class="explain">${t?"\u623F\u95F4\u91CC\u7684\u670B\u53CB\u4E5F\u4F1A\u56DE\u5230\u5927\u5385\u3002":"\u53EF\u4EE5\u5728\u5F00\u8D5B\u524D\u7528\u623F\u95F4\u7801\u91CD\u65B0\u52A0\u5165\u3002"}</p>
        <div class="row">${us("back","\u53D6\u6D88")}${pi("leave",t?"\u89E3\u6563":"\u9000\u51FA")}</div>`),!0}return!1}reset(){let t=this.info;if(this.generation++,clearTimeout(this.timer),this.timer=null,this.info=null,this.track=null,this.retry=null,this.live=!1,this.pending=!1,this.queued=null,this.dropped=!1,this.paused=!1,this.watchUntil=0,this.switching=!1,this.againId=null,this.nextState="",this.lastOK=0,this.summary=null,this.offset=null,this.rtt=1/0,this.error="",t&&(Bu(t.code,null),(!this.meEnded||!t.seat&&!t.nextCode)&&Rl({op:"leave",code:t.code,key:this.key},!0).catch(()=>{})),this.key=null,this.meEnded=!1,/^#room-/i.test(location.hash))try{history.replaceState(null,"",location.href.split("#")[0])}catch{}}clock(){return performance.now()+this.offset}get me(){return this.info?.members?.find(t=>t.seat===this.info.seat)}seat(t,e){this.key=e,Bu(t.code,e);try{history.replaceState(null,"","#room-"+t.code)}catch{}}async request(t,e={}){if(this.pending){(t==="start"||e.ready!=null||e.dnf||e.finish!=null)&&(this.queued=[t,e]);return}let n=this.generation;clearTimeout(this.timer),this.pending=!0;let s=this.info;s||(It("roomNotice").textContent="\u6B63\u5728\u8FDE\u63A5\u2026",document.querySelectorAll(".dlg-setup .inside button").forEach(a=>a.disabled=!0));let r=performance.now(),o={op:t,...s?{code:s.code,key:this.key}:{},...e};if(this.live&&t==="sync"&&this.track){let a=this.game.sim;a&&!a.result&&a.time>0?o.pose=em(a):a?.result&&!this.meEnded&&Object.assign(o,a.result.won?{finish:a.result.time}:{dnf:!0})}try{let a=await Rl(o);if(n!==this.generation){!s&&a.key&&!a.startAt&&Rl({op:"leave",code:a.code,key:a.key},!0).catch(()=>{});return}let c=performance.now(),l=c-r;if((this.offset==null||!this.live&&l<this.rtt)&&(this.offset=a.now-(c+r)*.5,this.rtt=l),this.lastOK=c,this.error="",this.key||this.seat(a,a.key||e.key),this.info=a,this.retry=null,this.meEnded=!!(this.me?.dnf||this.me?.finish!=null),this.live)this.track?.update(a),this.meEnded&&a.seat&&oa(a)&&!this.watchUntil&&(this.watchUntil=c+6e4),this.updateResult();else if(a.startAt){if(this.meEnded||this.clock()-a.startAt>7e3){this.game.toast(this.meEnded?"\u8FD9\u4E00\u5C40\u5DF2\u7ECF\u7ED3\u675F":"\u9519\u8FC7\u4E86\u8D77\u8DD1\uFF0C\u8BF7\u91CD\u65B0\u521B\u5EFA\u623F\u95F4"),this.reset(),this.panels.close();return}this.live=!0,this.queued=null,this.game.begin(a.stage)}else this.panels.kind!=="leaveRoom"&&(this.panels.kind!=="waiting"?this.showWait():this.updateWait())}catch(a){if(n!==this.generation)return;let c=a.status?a.message:"\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5";if(this.info)this.live?(this.error="\u7F51\u7EDC\u5EF6\u8FDF\uFF0C\u6B63\u5728\u91CD\u8FDE",([401,403,404,410].includes(a.status)||performance.now()-this.lastOK>25500)&&(this.dropped=!0,this.error="\u5DF2\u65AD\u7EBF\uFF0C\u672C\u5C40\u4EC5\u4FDD\u7559\u672C\u5730\u6210\u7EE9",this.updateResult())):[401,403,404,410].includes(a.status)?(this.game.toast(c),this.reset(),this.panels.close()):(this.error=c,this.updateWait());else{let l=It("roomNotice");if(l&&(l.textContent=c),document.querySelectorAll(".dlg-setup .inside button").forEach(u=>u.disabled=!1),e.key&&[401,403,404,410].includes(a.status)){Bu(e.code,null);let u=this.panels.root.querySelector('[data-do="room:join"] b');u&&(u.textContent="\u91CD\u65B0\u52A0\u5165")}}}finally{if(this.generation===n){this.pending=!1;let a=this.queued;this.queued=null;let c=this.meEnded&&this.info&&oa(this.info),l=c&&this.info.seat&&!this.info.hostGone&&!this.info.nextCode&&performance.now()<this.watchUntil;if(this.info&&(!c||l)&&!this.dropped){let u=a?0:this.error?1750:l?1600:this.live?this.meEnded?1350:440:1300;this.timer=setTimeout(()=>a?this.request(...a):this.request("sync"),u)}}}}showWait(){let t=this.info,e=t.seat===0;this.panels.open("waiting",xn[t.stage]+" \xB7 \u597D\u53CB\u623F",`
      <div class="roomEntry">
        <canvas id="roomQR" aria-label="\u626B\u7801\u52A0\u5165\u597D\u53CB\u623F"></canvas>
        <div><span>\u626B\u7801\u6216\u8F93\u5165\u623F\u95F4\u7801</span><strong class="codePlate">${t.code}</strong>
        ${us("invite",Be("share")+" \u5206\u4EAB\u9080\u8BF7\u94FE\u63A5","textbtn")}</div>
      </div>
      <input id="inviteUrl" hidden aria-label="\u623F\u95F4\u9080\u8BF7\u94FE\u63A5" readonly>
      <div class="roomRoster" id="roomRoster"></div>
      <div class="row">${pi(e?"start":"toggle",e?"\u5F00\u59CB\u6BD4\u8D5B":"\u51C6\u5907",e)}</div>
      <p class="note statusRoom" id="roomNotice" role="status"></p>`,"pad"),pM(t.code),this.roster="",this.updateWait()}updateWait(){let t=this.info;if(!t||this.panels.kind!=="waiting")return;let e=t.members.map(a=>[a.seat,a.skin,+a.ready].join("-")).join("/");this.roster!==e&&(this.roster=e,It("roomRoster").innerHTML=Array.from({length:4},(a,c)=>{let l=t.members.find(u=>u.seat===c);return l?`<div class="seat ${c===t.seat?"mine":""}"><div>${Le("face"+l.skin)}</div>
          <b>${Cl(c)}${c===t.seat?" \xB7 \u6211":""}</b><small class="${l.ready?"ready":""}">${c===0?"\u623F\u4E3B":l.ready?"\u5DF2\u51C6\u5907":"\u51C6\u5907\u4E2D"}</small></div>`:'<div class="seat spare"><div>+</div><b>\u7A7A\u4F4D</b></div>'}).join(""));let n=t.seat===0,s=t.members.length<2,r=!s&&t.members.every(a=>a.ready),o=this.panels.root.querySelector(".okay");o.disabled=n&&!r,o.firstElementChild.textContent=n?"\u5F00\u59CB\u6BD4\u8D5B":this.me?.ready?"\u53D6\u6D88\u51C6\u5907":"\u51C6\u5907",It("roomNotice").textContent=this.error||(s?"\u518D\u9080\u8BF7\u4E00\u4F4D\u670B\u53CB\u5C31\u80FD\u5F00\u8D5B":n?r?"\u5168\u5458\u51C6\u5907\u597D\u4E86\uFF0C\u51FA\u53D1\u5427\uFF01":"\u7B49\u6240\u6709\u73A9\u5BB6\u51C6\u5907\u597D\u518D\u51FA\u53D1":this.me?.ready?"\u5DF2\u51C6\u5907\uFF0C\u7B49\u5F85\u623F\u4E3B\u5F00\u8D5B":"\u51C6\u5907\u597D\u540E\uFF0C\u623F\u4E3B\u5C31\u80FD\u5F00\u59CB\u6BD4\u8D5B")}prepare(t){return this.track=new El(t,this.info),this.track.view}run(){let t=this.game,e=(this.clock()-this.info.startAt)/1e3,n=Math.ceil(t.pre);t.pre=Math.max(0,-e),Math.ceil(t.pre)!==n&&t.sound.play(t.pre?"tick":"go");let s=Math.floor(60*Math.min(e,120.05)+1e-6);for(;t.sim.frame<s&&!t.sim.result;)t.step(this.paused||document.hidden||s-t.sim.frame>180?{}:t.input.read(0));let r=It("networkStatus");r&&(r.textContent=this.error||"",r.hidden=!this.error)}pause(){if(this.paused)return this.unpause();let t=this.game;this.paused=!0,t.input.enabled=!1,t.input.reset(),this.panels.open("roomPause","\u597D\u53CB\u7ADE\u901F",`<p class="explain">\u6BD4\u8D5B\u7EE7\u7EED\u8BA1\u65F6\uFF0C\u79BB\u5F00\u5C06\u7ED3\u675F\u672C\u5C40\u3002</p>
      <div class="row">${us("leave","\u9000\u51FA\u6BD4\u8D5B")}${pi("resume","\u7EE7\u7EED\u6BD4\u8D5B")}</div>`)}unpause(){this.paused=!1,this.panels.close(),this.game.input.reset(),this.game.input.enabled=!0}finished(){this.paused=!1,this.panels.close();let t=this.game.sim.result;this.dropped||this.request("sync",t.won?{finish:t.time}:{dnf:!0})}rematch(t){!this.info||this.info.seat||!oa(this.info)||this.dropped||(this.nextStage=t,this.panels.open("runback","\u518D\u6BD4\u4E00\u5C40",`
      <p class="explain">\u9009\u597D\u8D5B\u9053\uFF0C\u5728\u6210\u7EE9\u9875\u9080\u8BF7\u670B\u53CB\u4E00\u8D77\u63A5\u7740\u8DD1\u3002</p>
      ${im(t,"map")}
      <div class="row">${us("scores","\u8FD4\u56DE\u6210\u7EE9")}${pi("again","\u9080\u8BF7\u518D\u8D5B")}</div>
      <p class="note statusRoom" id="roomNotice" role="status">\u5DF2\u79BB\u5F00\u6210\u7EE9\u9875\u7684\u670B\u53CB\u53EF\u7528\u65B0\u623F\u95F4\u7801\u52A0\u5165\u3002</p>`,"flags"))}async nextRoom(){let t=this.info;if(!t||!oa(t)||this.dropped||this.switching)return;let e=t.seat===0;if(!e&&!Ou.test(t.nextCode)||e&&this.panels.kind!=="runback")return;let n=this.generation,s=this.game.data.skin;this.switching=!0,clearTimeout(this.timer),this.againId=this.againId||nm();let r=e?{op:"again",code:t.code,key:this.key,stage:this.nextStage}:{op:"join",code:t.nextCode,key:ku(t.nextCode)||void 0},o=a=>this.panels.root.querySelectorAll("button").forEach(c=>c.disabled=a);o(!0),It("roomNotice").textContent=e?"\u6B63\u5728\u9080\u8BF7\u670B\u53CB\u2026":"\u6B63\u5728\u52A0\u5165\u4E0B\u4E00\u5C40\u2026";try{let a=performance.now(),c=await Rl({...r,skin:s,requestId:this.againId}),l=performance.now();if(n!==this.generation)return;if(c.startAt)throw Error("\u4E0B\u4E00\u5C40\u5DF2\u7ECF\u5F00\u59CB\u4E86");this.info.nextCode=c.code,this.game.home(),this.seat(c,c.key||r.key),this.info=c,this.offset=c.now-(l+a)*.5,this.rtt=l-a,this.lastOK=l,this.showWait(),this.timer=setTimeout(()=>this.request("sync"),1150)}catch(a){if(n!==this.generation)return;this.switching=!1,o(!1),It("roomNotice").textContent=a.status||a.message==="\u4E0B\u4E00\u5C40\u5DF2\u7ECF\u5F00\u59CB\u4E86"?a.message:"\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"}}result(){let t=this.game,e=this.info,n=t.sim.players[0];this.summary="",this.nextState="",this.panels.open("roomResult",n.finished?"\u6210\u529F\u51B2\u7EBF\uFF01":"\u65F6\u95F4\u5230\uFF01",`
      <h3>${xn[e.stage]} \xB7 ${Cl(e.seat)} \xB7 \u6211</h3>
      <div id="roomScores"></div>
      <p class="note statusRoom" id="roomNotice" role="status"></p>
      <div class="loot">${Le("coin","tinyAsset")} +${t.report.reward} <span>EXP +${t.report.xp}</span></div>
      <div id="roomActions" aria-live="polite"></div>`,n.finished?"cup":"flags",!1,n.finished?"win":"lose"),this.updateResult()}updateResult(){if(this.panels.kind!=="roomResult"||this.switching)return;let t=this.info,e=tm(t.members),n=e.map(l=>{let u=l.seat===t.seat,h=Math.max(0,Math.min(100,Math.floor((l.pose?.[2]||0)/this.game.sim.map.length*100))),f=l.finish!=null?Ve(l.finish):l.dnf?"\u672A\u5B8C\u8D5B":u?this.dropped?"\u79BB\u7EBF":"\u540C\u6B65\u4E2D":h+"%";return`<div class="scoreRow${u?" mine":""}"><i>${l.rank??"\xB7"}</i>${Le("face"+l.skin)}
        <b>${Cl(l.seat)}${u?" \xB7 \u6211":""}</b><strong>${f}</strong></div>`}).join("");this.summary!==n&&(It("roomScores").innerHTML=n,this.summary=n);let s=oa(t),r=this.game.sim.result,o=e.filter(l=>l.rank===1).map(l=>Cl(l.seat)),a=o.length?o.length===1?o[0]+" \u83B7\u5F97\u672C\u5C40\u51A0\u519B\uFF01":o.join("\u3001")+" \u5E76\u5217\u51A0\u519B\uFF01":"\u6240\u6709\u9009\u624B\u5747\u672A\u5B8C\u8D5B";It("roomNotice").textContent=this.dropped?"\u8FDE\u63A5\u4E2D\u65AD \xB7 \u672C\u5730\u7528\u65F6 "+Ve(r.time):this.error||(s?a:this.meEnded?"\u6210\u7EE9\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u4EE5\u5148\u8FD4\u56DE\u5927\u5385":"\u6B63\u5728\u540C\u6B65\u672C\u5C40\u6210\u7EE9");let c=this.dropped||!s?"single":t.seat?t.nextCode?"guest":t.hostGone?"gone":performance.now()<this.watchUntil?"waiting":"idle":"host";if(c!==this.nextState){this.nextState=c;let l=us("leave","\u8FD4\u56DE\u5927\u5385"),u=c==="host"?l+pi("rematch","\u518D\u6BD4\u4E00\u5C40"):c==="guest"?l+pi("again","\u52A0\u5165\u4E0B\u4E00\u5C40"):c==="idle"?l+pi("check","\u67E5\u770B\u9080\u8BF7"):pi("leave","\u8FD4\u56DE\u5927\u5385"),h={guest:"\u623F\u4E3B\u9080\u4F60\u518D\u6BD4\u4E00\u5C40\uFF01",waiting:"\u7B49\u623F\u4E3B\u9080\u8BF7\u518D\u8D5B\uFF0C\u6216\u5148\u56DE\u5927\u5385",gone:"\u623F\u4E3B\u5DF2\u79BB\u5F00",idle:"\u6682\u65E0\u65B0\u9080\u8BF7"};It("roomActions").innerHTML=(h[c]?`<p class="nextTip ${c}">${h[c]}</p>`:"")+`<div class="row">${u}</div>`,c==="guest"&&this.game.sound.play("select")}}};var rm=["KeyW","KeyS","KeyA","KeyD"],om=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"],Xr=()=>({x:0,s:0,jump:!1,dash:!1}),Pl=class{constructor(t){this.prefs=t,this.touch="ontouchstart"in window||navigator.maxTouchPoints>0,this.held=new Set,this.pending=[Xr(),Xr()],this.gamepad=[{},{}],this.oncommand=()=>{},this.enabled=!1,this.duo=!1;let e=(n,s)=>{if(n.isComposing||n.metaKey||n.ctrlKey||n.altKey||n.target.closest?.("input,textarea"))return;let r=n.code||n.key;if(!s){this.held.delete(r);return}if((r==="Escape"||r==="KeyP")&&!n.repeat){this.oncommand("pause");return}if(!this.enabled){!n.repeat&&(r==="Enter"||r==="Space")&&document.activeElement===document.body&&(n.preventDefault(),this.oncommand("enter"));return}let o=0,a;if(this.duo&&(r==="Enter"||r==="ShiftRight"||r==="Slash"||r==="NumpadEnter"||r==="Period"||r==="Numpad0"))o=1,a=r==="Enter"||r==="NumpadEnter"||r==="Period"?"jump":"dash";else if(r==="Space"||r==="KeyJ")a="jump";else if(r==="ShiftLeft"||r==="KeyK"||r==="KeyE"||r==="ShiftRight")a="dash";else if(!rm.includes(r)&&!om.includes(r))return;n.preventDefault(),a&&!n.repeat&&this.pulse(o,a),this.held.add(r)};window.addEventListener("keydown",n=>e(n,!0)),window.addEventListener("keyup",n=>e(n,!1)),window.addEventListener("blur",()=>this.reset()),window.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&!this.touch&&(this.touch=!0,this.refresh())},{capture:!0}),this.restart()}get showTouch(){return this.prefs.control===2||this.prefs.control===0&&this.touch}refresh(){this.panel&&this.panel.classList.toggle("is-touch",this.showTouch&&!this.duo)}restart(){this.enabled=!1,this.duo=!1,this.panel=null,this.reset()}reset(){this.held.clear(),this.pending=[Xr(),Xr()],this.stick=null,this.thumb&&(this.thumb.style.transform=""),this.pad&&(this.pad.style.left="",this.pad.style.top="",this.pad.classList.remove("moving")),this.padVec={x:0,s:0},this.activeButtons=new Map,this.panel?.querySelectorAll(".pressing").forEach(t=>t.classList.remove("pressing"))}pulse(t,e){this.enabled&&(this.pending[t][e]=!0)}bind(t,e){this.panel=t,this.duo=e,this.enabled=!0,this.refresh();let n=t.querySelector(".movezone"),s=this.thumb=t.querySelector(".thumb"),r=this.pad=t.querySelector(".pad");if(!n)return;let o=a=>{if(!this.enabled||this.stick!==a.pointerId)return;a.preventDefault();let c=a.clientX-this.ox,l=a.clientY-this.oy,u=Math.max(1,Math.hypot(c,l)),h=this.radius,f=Math.min(1,Math.max(0,(u/h-.065)*1.17));this.padVec={x:c/u*f,s:-l/u*f},s.style.transform="translate("+c/u*f*h+"px,"+l/u*f*h+"px)"};n.onpointerdown=a=>{if(!this.enabled||this.stick!==null)return;let c=r.getBoundingClientRect();this.radius=c.width*.355;let l=c.x+c.width/2,u=c.y+c.height/2;Math.hypot(a.clientX-l,a.clientY-u)>c.width*.62&&(l=Math.max(c.width*.49,Math.min(innerWidth*.5,a.clientX)),u=Math.min(innerHeight-c.height*.45,Math.max(c.height*.5,a.clientY)),r.style.left=l-c.width*.5+"px",r.style.top=u-c.height*.5+"px"),this.ox=l,this.oy=u,this.stick=a.pointerId,r.classList.add("moving"),n.setPointerCapture(a.pointerId),o(a)},n.onpointermove=o,n.onpointercancel=n.onlostpointercapture=n.onpointerup=a=>{this.stick===a.pointerId&&(this.stick=null,this.padVec=Xr(),s.style.transform="",r.style.left="",r.style.top="",r.classList.remove("moving"))},t.querySelectorAll("[data-act]").forEach(a=>{a.onpointerdown=c=>{this.enabled&&(c.preventDefault(),a.setPointerCapture(c.pointerId),this.activeButtons.set(c.pointerId,a),a.classList.add("pressing"),this.pulse(0,a.dataset.act))},a.onpointerup=a.onpointercancel=a.onlostpointercapture=c=>{this.activeButtons.delete(c.pointerId),a.classList.remove("pressing")}})}read(t){let e=this.pending[t];this.pending[t]=Xr(),e.x=t===0?this.padVec.x:0,e.s=t===0?this.padVec.s:0;let n=r=>{e.s+=Number(this.held.has(r[0]))-Number(this.held.has(r[1])),e.x+=Number(this.held.has(r[3]))-Number(this.held.has(r[2]))};t||n(rm),(t||!this.duo)&&n(om);let s=this.pads?.[t];if(s){let r=s.axes[0]||0,o=s.axes[1]||0;Math.hypot(r,o)>.185&&(e.x+=r,e.s-=o)}return e}poll(){if(navigator.getGamepads){try{this.pads=navigator.getGamepads()}catch{return}for(let t=0;t<2;t++){let e=this.pads[t];if(!e)continue;let n=this.gamepad[t],s=(r,o)=>{let a=e.buttons[r]?.pressed||!1;a&&!n[o]&&(o==="pause"?this.oncommand("pause"):this.enabled?this.pulse(t,o):o==="jump"&&this.oncommand("enter")),n[o]=a};s(0,"jump"),s(1,"dash"),s(9,"pause")}}}};var Dl="#bb1.";var mM=Dl.length+Math.ceil(19217.333333333332),Ll=112,cm=[-16,-15,-14,-1,1,14,15,16];function am(i){return Number.isFinite(i)?Math.round(Math.max(-1,Math.min(1,i))*7):0}function lm(i){let t=i&255;return{x:(t%15-7)/7,s:(Math.floor(t/15)-7)/7,jump:!!(i&256),dash:!!(i&512)}}function gM(i){let t=-1;for(let e of i){t^=e;for(let n=0;n<8;++n)t=t>>>1^(t&1?3988292384:0)}return~t}function hm({stage:i,seed:t,skin:e},n){let s=n.length,r=[i*8+e,t>>>24,t>>>16&255,t>>>8&255,t&255,s>>>8,s&255],o=Ll;for(let c=0;c<s;){let l=n[c]&255,u=n[c]>>>8,h=c+1;for(;h<s&&n[h]===l;)++h;let f=h-c,d=cm.indexOf(l-o);if(!u&&d!==-1&&f<=16)r.push(d<<4|f-1);else if(r.push(128|(l===o?64:0)|u<<4|Math.min(f-1,15)),l!==o&&r.push(l),f>=16){let m=f-16;m<128?r.push(m):r.push(128|m&127,m>>>7)}o=l,c=h}let a=gM(r);return r.push(a>>>24,a>>>16&255,a>>>8&255,a&255),Dl+btoa(String.fromCharCode(...r)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}var Ul=class{constructor({stage:t=0,seed:e=1,skin:n=0}={}){this.stage=t,this.seed=Number.isInteger(e)&&e>=-2147483648&&e<0?e>>>0:e,this.skin=n,this.steps=0,this.frames=new Uint16Array(7201)}push({x:t,s:e,jump:n,dash:s}={}){let o=Ll+am(t)+am(e)*15|(n?256:0)|(s?512:0);return this.steps<7201&&(this.frames[this.steps]=o),++this.steps,lm(o)}finish(){return!this.steps||this.steps>7201||this.stage!==0&&this.stage!==1||!Number.isInteger(this.skin)||this.skin<0||this.skin>7||!Number.isInteger(this.seed)||this.seed<0||this.seed>4294967295?null:hm(this,this.frames.subarray(0,this.steps))}};function xM(i){if(typeof i!="string"||i.length>mM||!i.startsWith(Dl))return null;let t=i.slice(Dl.length);if(t.length<16||/[^a-zA-Z0-9_-]/.test(t))return null;let e;try{e=atob(t.replace(/-/g,"+").replace(/_/g,"/"))}catch{return null}let n=Uint8Array.from(e,m=>m.charCodeAt(0)),s=new DataView(n.buffer),r=n[0]>>>3,o=n[0]&7,a=s.getUint32(1),c=s.getUint16(5);if(r>1||!c||c>7201)return null;let l=n.length-4,u=new Uint16Array(c),h=7,f=0,d=Ll;for(;h<l;){let m=n[h++],x=(m&15)+1,g=0;if(m<128)d+=cm[m>>>4];else if(g=(m&48)<<4,m&64||(d=n[h++]),x===16){let p=n[h++];x+=(p&127)+(p>=128?n[h++]*128:0)}if(h>l||d<0||d>=225||f+x>c)return null;u.fill(d,f,f+x),u[f]|=g,f+=x}return f!==c||hm({stage:r,skin:o,seed:a},u)!==i?null:{stage:r,skin:o,seed:a,steps:c,time:c/60,options:{stage:r,seed:a,mode:"time",count:1,skins:[o],names:["\u5F71\u5B50"]},input:m=>lm(Number.isInteger(m)&&m>=0&&m<c?u[m]:Ll)}}function Nl(i,t){let e=xM(i);if(!e)return null;let n=new t(e.options);e.splits=[];for(let s=0;s<e.steps;++s){n.step(e.input(s));for(let r of n.events||[])r.type==="checkpoint"&&(e.splits[r.index-1]=(s+1)/60);if(n.result)return!n.result.won||s+1!==e.steps?null:(e.time=n.result.time,e)}return null}var um=["#bb1.AgAAAAcKWo-7X4-6AUAwQTBAMEAwj7sCMEEwTI-oBE5kSkAzQTBNh70wQI-8BzBAMUAwQDBAMEAxQDFAj7sqgbA6ZI-9BTBAj7wNhtowQI_ZAoDXR4nVj9YCR4S5QDCPugtAMEAwQDBAMEEwQDBAMEaDr2E8MEAwhNo2NzKDuY-6CZPYQDBBMEAwQTBAMI_ZDEpN2Y_aCzBAMUAwQDCPu3CJqWRAMI-5A0Ewj7oOhNhAMEAwj9kDQTFAMEAwQD5AMEAxQDBAMEAwQDBAMEAwQDCPuwc6h7wwQDFAMEAwQDFAPEAxQI-7KoKvYTswQI-8BzBAMECD2UAwQDBAMEAwQDBAMUCd2YPWTI_YB4W6QDBAMEEwQDBGgLhPQDCPuhFAMEAwQTBAMEiR2EIwj9kXj7s2n9kAj9oHMEAyQIK7QDBAMEAwQDFAN4-wFD5kj70DiNs5MEAyQDFAj9kGQDFAMEAwQDBAidVAgriPuQVAMI-6CojYj9kYP0AwQTBAMEAwj7sMgdhAMI_ZBdmH1k-P2AKJuo-pCIewN2I8j7wBMECPuxM0g70wQI-8EDBAMEAxQI-7MIa5QDCPuhBAMEAwQTBAME-Avj8wQI-8ETBAMEAxQDBANoHaMEAwQI_ZBYPXj9gVQDBBMEEwQI-7J5DYRIXWTkEwToq6QDBAMEAwQTCPuxxFMEAwQDFAMUCPuwaPvAMwQDBAMEAxQI-7NyntTNY","#bb1.CQAAAAwK4Y-7X4CpMEdhTkEwj7oKQDBAMEAwQTCPuyVAMEAwQDBAMEEwQDBAMEEwRDCPvCmBuEOA1TQ0OI-oB01kQDCPuQNAMESC10AwSEAwQjBBMEAwQYTXj9gUQDCCuzCPu2aBsI-vA1FGMECPvQaB2zIxQDnfC06PvBKA2zowQDzfCoXVSECPuQ9AME2P2AXQQITWR4LURkpOj7oQQDBAMEEwQDCPu0OQ2EIwj9kYj7tCj7oDj9kDgOCNsIW6QDBAMI-7K4HYQDBAMEQyQTBBMEAwj9kej7sVN0AwQTBAMEAwQDCPuwkwQDBKkNhCMI_ZATCG3jU4jr0wQI-8BY_aADBAMEAxQDBAMdGG24vYQDBBMEEwQDCP2QqPu2aQ2I_ZGIPchr0wQD4wQI-7CDBAMEA4idiP2R2K3TKMvY-8DTBAj9oFMECR2UAwQDFANEIxQDBAMUAwQDCD10qNu0Awj7wIMEAzgNo-MEA53wBAMEEwQTBAgddOj7oEQDBAMEAwj7sCj9kBQDBAMEDQMUAwQDFAMEAxgNZKQTCP2AyBuzBBMI-7uQGHqWCC1DUxhdY1halkQYyoTZHVSU9BME2LukAwj7sGgr46MECPvAgwQDFAMEAwQDFAj7tOCNKyMg"];var yM={click:[.06,.137,.6],select:[.317,.302,.72],start:[.739,.64,.8],tick:[1.499,.245,.9],go:[1.864,.844,.94],jump:[2.828,.265,.69],double:[3.213,.385,.73],dash:[3.718,.41,.82],bounce:[4.248,.488,.83],boost:[4.856,.635,.8],hit:[5.611,.426,.87],fall:[6.157,.752,.84],respawn:[7.029,.616,.71],coin:[7.765,.365,.67],checkpoint:[8.25,.702,.8],finish:[9.072,1.06,.9],unlock:[10.252,.79,.82],danger:[11.162,.483,.75],cheer:[11.765,1.44,.79],whoosh:[13.325,.53,.8],sparkle:[13.975,.574,.61],pop:[14.669,.165,.6],splash:[14.954,.545,.82],land:[15.619,.212,.48],out:[15.951,.44,.66]},Vu={lobby:48,race:160/3,sunset:45,final:36,win:6,lose:4},vM={hit:.14,danger:.32,coin:.049,cheer:.66,checkpoint:.32,splash:.17,bounce:.09},fm={go:.66,finish:.53,checkpoint:.74,start:.68,danger:.76,hit:.8,unlock:.71},dm=i=>i==="win"||i==="lose";function pm(i,t){let e=i.duration-t;return e>.01?Math.min(e,1105/48e3):0}function aa(i,t,e,n=.026){i.cancelScheduledValues(e),i.setTargetAtTime(t,e,n)}var Fl=class{constructor(){this.enabled={music:!0,fx:!0},this.name="off",this.userPaused=!1,this.ctx=null,this.playing=null,this.bytes=new Map,this.pending=new Map,this.buffers=new Map,this.retryAfter=new Map,this.last=new Map,this.sequence=0,this.voices=0,this._visibility=()=>this._focus(),document.addEventListener("visibilitychange",this._visibility),Promise.resolve().then(()=>{!this.disposed&&this.enabled.fx&&this._load("fx")})}get muted(){return this.userPaused||document.hidden||this.disposed}_load(t){if(this.bytes.has(t))return this.bytes.get(t);if((this.retryAfter.get(t)||0)>performance.now())return Promise.resolve(null);let e="audio/"+t+".mp3",n=fetch(window.BB_FILES?.[e]||e,{priority:"low"}).then(s=>{if(!s.ok)throw new Error("audio "+s.status);return s.arrayBuffer()}).catch(()=>(this.bytes.delete(t),this.retryAfter.set(t,performance.now()+3e3),null));return this.bytes.set(t,n),n}_decode(t){if(this.buffers.has(t))return Promise.resolve(this.buffers.get(t));if(this.pending.has(t))return this.pending.get(t);let e=this.ctx,n=this._load(t).then(s=>!s||!e||this.disposed?null:new Promise((r,o)=>e.decodeAudioData(s.slice(0),r,o))).then(s=>(s&&!this.disposed&&(t==="fx"||dm(t))&&this.buffers.set(t,s),s)).catch(()=>(this.bytes.delete(t),this.retryAfter.set(t,performance.now()+3e3),null)).finally(()=>{this.pending.delete(t)});return this.pending.set(t,n),n}unlock(){if(!this.disposed){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t;let e=this.ctx,n=e.createDynamicsCompressor();n.threshold.value=-5,n.knee.value=5,n.ratio.value=9,n.attack.value=.003,n.release.value=.12,n.connect(e.destination),this.master=e.createGain(),this.master.gain.value=this.muted?0:.9,this.master.connect(n),this.musicBus=e.createGain(),this.musicBus.connect(this.master),this.fxBus=e.createGain(),this.fxBus.gain.value=this.enabled.fx?.89:0,this.fxBus.connect(this.master);let s=e.createBufferSource();s.buffer=e.createBuffer(1,1,e.sampleRate),s.connect(this.master),s.start(0)}catch{this.ctx=null;return}}!this.muted&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.enabled.fx&&!this.buffers.has("fx")&&this._decode("fx"),this._sync()}}_focus(){let t=this.ctx;t&&(clearTimeout(this.sleepTimer),this.muted?(aa(this.master.gain,0,t.currentTime,.013),this.sleepTimer=setTimeout(()=>{this.muted&&t.state==="running"&&t.suspend().catch(()=>{})},105)):(t.resume().catch(()=>{}),aa(this.master.gain,.9,t.currentTime,.022),this._sync()))}pause(t){this.userPaused=!!t,this._focus()}settings({music:t,fx:e}={}){typeof e=="boolean"&&(this.enabled.fx=e),typeof t=="boolean"&&(this.enabled.music=t),this.ctx&&(aa(this.fxBus.gain,this.enabled.fx?.89:0,this.ctx.currentTime,.012),this.enabled.fx&&this._decode("fx")),this._sync()}music(t){this.name=typeof Vu[t]=="number"?t:"off",this._sync()}_sync(){if(this.disposed)return;let t=this.enabled.music?this.name:"off",e=this.ctx;if(!e){t!=="off"&&this._load(t);return}if(t===this.playing?.name||t===this.waitingFor)return;let n=++this.sequence,s=e.currentTime;if(this.waitingFor=null,this.playing){let{source:r,gain:o}=this.playing;aa(o.gain,0,s,.064),r.stop(s+.34),this.playing=null}t==="off"||this.muted||(this.waitingFor=t,this._decode(t).then(r=>{if(n!==this.sequence||this.disposed||(this.waitingFor=null,!r||this.muted))return;let o=e.createBufferSource();o.buffer=r;let a=pm(r,Vu[t]),c=dm(t);o.loop=!c,o.loop&&(o.loopStart=a,o.loopEnd=Math.min(r.duration,a+Vu[t]));let l=e.createGain();o.connect(l),l.connect(this.musicBus);let u=e.currentTime;l.gain.setValueAtTime(0,u),l.gain.linearRampToValueAtTime(c?.62:t==="lobby"?.51:.45,u+(c?.025:.24)),this.playing={name:t,gain:l,source:o},o.onended=()=>{l.disconnect(),this.playing?.source===o&&(this.playing=null,c&&this.name===t&&(this.name="off"))},o.start(u,a),!c&&!navigator.connection?.saveData&&(this._load(t==="lobby"?"race":"win"),t!=="lobby"&&this._load("lose"))}))}play(t,e=0){let n=this.ctx,s=yM[t];if(!n||!Array.isArray(s)||this.muted||!this.enabled.fx||this.voices>=12)return;let r=n.currentTime;if(r-(this.last.get(t)??-1)<(vM[t]||.038)||t==="out"&&r-(this.last.get("fall")??-1)<.19)return;if(t==="coin"){let f=r-(this.last.get(t)??-1)<.73;this.chain=f?Math.min(4,this.chain+1):0}this.last.set(t,r);let[o,a,c]=s,l=this.buffers.get("fx"),u=n.createGain();if(Number.isFinite(e)&&e!==0&&n.createStereoPanner){let f=n.createStereoPanner();f.pan.value=Math.max(-1,Math.min(1,e)),u.connect(f),f.connect(this.fxBus)}else u.connect(this.fxBus);let h;if(l)h=n.createBufferSource(),h.buffer=l,t==="coin"&&(h.playbackRate.value=[.74915,.8409,1,1.12246,1.25992][this.chain]),u.gain.value=c,h.connect(u),h.start(r,o+pm(l,16.451),a);else{this._decode("fx"),h=n.createOscillator();let f=t==="go"?930:t==="tick"?750:t==="hit"?160:530;h.frequency.setValueAtTime(f,r),h.frequency.exponentialRampToValueAtTime(f*1.37,r+.063),u.gain.setValueAtTime(1e-4,r),u.gain.exponentialRampToValueAtTime(.13*c,r+.004),u.gain.exponentialRampToValueAtTime(1e-4,r+.09),h.connect(u),h.start(r),h.stop(r+.095)}if(this.voices++,h.onended=()=>{u.disconnect(),this.voices--},fm[t]){let f=this.musicBus.gain;aa(f,fm[t],r,.016),f.setTargetAtTime(1,r+Math.min(.24,a*.35),.119)}}dispose(){this.disposed=!0,this.sequence++,clearTimeout(this.sleepTimer),document.removeEventListener("visibilitychange",this._visibility),this.ctx&&this.ctx.close().catch(()=>{}),this.bytes.clear(),this.buffers.clear(),this.pending.clear()}};var Ie=i=>document.getElementById(i),kl=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ca=(i,t="")=>`<img class="${t}" alt="" src="${An(i)}">`,Oi=i=>`<kbd>${i}</kbd>`,mm=(i,t)=>`<div id="pace-${t}" class="pace p${t}"><div class="runner">${ca("face"+i.skin)}<b>${t===0?"P1":"P2"}</b></div><div class="fill"><i></i></div><em>0%</em></div>`;function Bl(i,t){i.hidden=!t,t&&(i.style.transform=`translate3d(${t.x}px,${t.y}px,0) translate(-50%,-100%)`)}function tr(i,t){i.textContent!==String(t)&&(i.textContent=t)}var _M=Be("heart"),MM=ca("flags"),Ol=class{constructor(t,e,n,s,r,o){this.root=t,this.sim=e,this.input=n,this.ghost=s,this.splits=o?.splits;let{map:a,players:c,mode:l,stage:u,quota:h}=e,f=this.arena=u===2,d=this.trial=l==="time",m=this.duo=l==="duo",x=this.online=l==="room",g=x?"\u597D\u53CB\u623F":m?"\u540C\u5C4F\u53CC\u4EBA":d?"\u8BA1\u65F6\u6311\u6218":l==="arena"?"\u661F\u73AF\u5BF9\u51B3":u===2?"\u51A0\u519B\u51B3\u8D5B":"\u7B2C "+(u+1)+" \u8F6E",p=x?"\u540C\u573A\u7ADE\u901F\uFF0C\u7528\u65F6\u6700\u77ED\u83B7\u80DC":f?"\u8EB2\u8F6C\u6746\uFF0C\u8DF3\u5149\u6CE2\uFF0C\u62A2\u661F\u5E01":d?s?`\u8D85\u8D8A${r} \xB7 ${Ve(o.time)}`:"\u5237\u65B0\u4E2A\u4EBA\u7EAA\u5F55\uFF0C\u5206\u4EAB\u5F71\u5B50\u6311\u6218":m?"\u4E24\u4EBA\u540C\u573A\uFF0C\u7387\u5148\u51B2\u7EBF\u83B7\u80DC":`\u51B2\u8FDB\u524D ${h} \u540D\u5373\u53EF\u664B\u7EA7`;t.className=(f?"arena ":d?"trial ":m?"duo ":"")+"active",t.innerHTML=`<div class="zoomlines"></div>
      <div class="stats">
       <div class="stageLabel">${ca(f?"crown":"flags")}<span>${a.name}</span></div>
       <div class="placement">
        ${d?'<b id="progress">0%</b>':m?"<b>1P</b> VS <b>2P</b>":'<b id="rank">1</b><span> / '+c.length+"</span>"}
        <span class="target">${x?"\u597D\u53CB\u623F P"+(c[0].seat+1):f?"\u4E89\u593A\u51A0\u519B":d?"\u8BA1\u65F6\u6311\u6218":m?"\u7387\u5148\u51B2\u7EBF":"\u524D "+h+" \u540D\u664B\u7EA7"}</span>
       </div>
       ${f?'<div id="hearts">'+_M.repeat(3)+"</div>":""}
      </div>
      <div id="clockBar" class="clockBar">
       ${f||m?"":`<div class="scoreLine"><i id="scoreFill"></i>${c.slice(1).map((y,v)=>'<span class="dot" id="dot'+v+'"></span>').join("")}${s?'<span id="dotG" class="dot ghost"></span>':""}<span id="faceTick">${ca("face"+c[0].skin)}</span>${MM}</div>`}
       <div class="timer"><i>\u25F7</i><span id="time">00:00</span></div>
      </div>
      <div class="raceRight">
        ${m?"":`<div class="scoreCoin">${ca("coin")}<span id="coins">0</span></div>`}
        <button class="circle" data-do="pause" aria-label="\u6682\u505C\u6BD4\u8D5B">${Be("pause")}</button>
      </div>
      <div id="announce" role="status"></div>
      <div id="startSign">
        <b class="startTitle">${g}</b>
        <span id="startGoal">${p}</span>
      </div>
      <div id="countNum" class="counter">3</div>
      <span id="focusMark" class="focusMark">${x?"P"+(c[0].seat+1):m?"P1":""}</span>
      ${x?c.slice(1).map((y,v)=>`<span id="remote${v}" class="guestMark">P${y.seat+1}</span>`).join(""):""}
      ${s?`<span id="ghostMark" class="focusMark">${r}</span>`:""}
      ${m?`<span id="focusMark2" class="focusMark">P2</span>
        <div class="divider"></div>${mm(c[0],0)}${mm(c[1],1)}
        <div class="duoHint k0">${Oi("WASD")} \u79FB\u52A8 ${Oi("\u7A7A\u683C")} \u8DF3\u8DC3 ${Oi("\u5DE6 Shift")} \u51B2\u523A <span id="cd0"></span></div>
        <div class="duoHint k1">${Oi("\u2191 \u2193 \u2190 \u2192")} \u79FB\u52A8 ${Oi("\u56DE\u8F66")} \u8DF3\u8DC3 ${Oi("\u53F3 Shift")} \u51B2\u523A <span id="cd1"></span></div>`:`
        <div class="movezone"></div>
        <div class="pad"><i class="thumb"></i></div>
        <div class="keyboard">${Oi("W A S D")}<span>\u79FB\u52A8</span></div>
        <div class="actions">
          <button data-act="dash" class="dash" aria-label="\u51B2\u523A"><span class="cdMask"></span><i>${Be("dash")}</i><strong id="cooldown"></strong><span class="actionText">\u51B2\u523A</span>${Oi("Shift")}</button>
          <button data-act="jump" class="jump" aria-label="\u8DF3\u8DC3"><i>${Be("jump")}</i><span class="actionText">\u8DF3\u8DC3</span>${Oi("\u7A7A\u683C")}</button>
        </div>
      `}
      ${x?'<div id="networkStatus" class="helper" hidden></div>':""}
      <div id="helper" class="helper"></div>`,this.counter=Ie("countNum"),this.cue=Ie("announce"),this.cueUntil=-1,this.hintUntil=-1,this.lastShown="",this.zoom=t.querySelector(".zoomlines"),this.prevCoins=0,this.hints=new Set,this.progress=m?[]:c.slice(1).map((y,v)=>Ie("dot"+v)),t.hidden=!1,n.bind(t,m),!f&&!m&&this.hint(n.showTouch?"\u5DE6\u624B\u6447\u6746\u79FB\u52A8\uFF0C\u53F3\u624B\u8DF3\u8DC3\u3001\u51B2\u523A":"\u6309\u4F4F W \u6216 \u2191 \u524D\u8FDB\uFF0C\u7A7A\u4E2D\u53EF\u518D\u8DF3\u4E00\u6B21",3),f&&this.hint("\u5B88\u4F4F 3 \u9897\u5FC3\uFF0C\u62A2\u661F\u5E01\uFF01",3.5)}cueText(t,e=.78,n=!1){this.cueUntil=this.sim.time+e,this.cue.className=n?"red":"",this.cue.hidden=!1,this.cue.textContent=t}hint(t,e=1.62){this.hintUntil=this.sim.time+e,Ie("helper").textContent=t}event(t){if(!(t.id>0&&!this.duo))switch(t.type){case"coin":this.duo||Ie("coins").parentElement.animate?.([{transform:"scale(1.19)"},{transform:"scale(1)"}],{duration:230});break;case"hit":this.sim.time>1.2&&!this.duo&&this.cueText("\u649E\u6655\u5566\uFF01",.52,!0);break;case"danger":this.cueText("\u5149\u6CE2\u6765\u88AD\uFF01",.99,!0);break;case"checkpoint":{if(this.duo)break;let e="\u5B58\u6863\u70B9 "+t.index+" / "+this.sim.map.checkpoints.length,n=this.splits?.[t.index-1];if(n!=null){let s=Math.round((this.sim.time-n)*60),r=s?(s<0?"\u5FEB ":"\u6162 ")+(Math.abs(s)/60).toFixed(2)+" \u79D2":"\u6301\u5E73";this.cueText(e+" \xB7 "+r,1.45,s>0)}else this.cueText(e,.84);break}case"fall":this.duo||this.cueText(this.arena?"\u843D\u6C34 \u22121":"\u6CE1\u6CE1\u6551\u63F4",.76,!0);break;case"respawn":!this.arena&&!this.duo&&this.hint(t.assist?"\u6CE1\u6CE1\u5E26\u4F60\u4E0A\u5CB8\uFF0C\u7EE7\u7EED\u51B2\uFF01":"\u9760\u8FD1\u8FB9\u7F18\u8D77\u8DF3\uFF0C\u7A7A\u4E2D\u518D\u8DF3\u4E00\u6B21",1.87);break;case"bounce":this.duo||this.cueText("\u5F39\u529B\u8D77\u98DE\uFF01",.56);break;case"finish":this.duo&&this.sim.finished===1&&this.cueText("P"+(t.id+1)+" \u7387\u5148\u51B2\u7EBF\uFF01",1.45);break}}update(t,e){let{sim:n,root:s,arena:r,trial:o,duo:a}=this,{players:c,time:l,map:u}=n,h=c[0],f=kl(h.s/u.length),d=n.limit-l,m=t>0?Math.ceil(t):l<.78?"GO!":"";if(this.lastShown!==m&&(this.lastShown=m,this.counter.hidden=!m,this.counter.textContent=m,this.counter.classList.toggle("go",m==="GO!"),this.counter.animate?.([{transform:"scale(1.4) rotate(-7deg)",opacity:0},{transform:"scale(.89) rotate(-4deg)",opacity:1,offset:.33},{transform:"scale(1) rotate(-4deg)",opacity:1}],{duration:283,easing:"ease-out"})),Ie("startSign").hidden=t<=.04,this.cue.hidden=l>this.cueUntil||t>.03,!r&&!a){if(h.grounded&&l>3){let g=u.platforms[h.platform],p=g.to-h.s;p>1.3&&p<Math.max(5.1,Math.min(7,h.vs*.57))&&h.s<u.length-4&&!this.hints.has(g.id)&&!u.pads.some(y=>y.type==="spring"&&y.pid===g.id&&Math.abs(y.x-h.x)<y.w/2)&&(this.hint("\u9760\u8FD1\u8FB9\u7F18\uFF0C\u8FDE\u8DF3\u4E24\u6B21",.81),this.hints.add(g.id))}if(Ie("scoreFill").style.width=100*f+"%",Ie("faceTick").style.left=100*f+"%",this.progress.forEach((g,p)=>g.style.left=kl(c[p+1].s/u.length)*100+"%"),this.online){let g=e.markers[0];this.progress.forEach((p,y)=>{let v=e.markers[y+1],_=v&&v.y>72&&v.y<innerHeight*.86&&(!g||Math.hypot(v.x-g.x,v.y-g.y)>51);Bl(Ie("remote"+y),_?v:null),p.hidden=c[y+1].out})}this.ghost&&(Ie("dotG").style.left=kl(this.ghost.players[0].s/u.length)*100+"%",Bl(Ie("ghostMark"),e.ghostMarker))}Ie("helper").hidden=l>this.hintUntil||t>.04;let x=o?Ve(l):Ve(Math.ceil(Math.max(0,d)),!1);if(tr(Ie("time"),x),Ie("clockBar").classList.toggle("urgent",!o&&d<10),a){for(let g of c){let p=Ie("pace-"+g.id),y=kl(g.s/u.length);p.querySelector(".fill i").style.width=y*100+"%",tr(p.querySelector("em"),g.finished?Ve(g.time):Math.floor(100*y)+"%"),tr(Ie("cd"+g.id),g.cooldown?g.cooldown.toFixed(1):"")}Bl(Ie("focusMark2"),e.markers[1])}else{o?tr(Ie("progress"),Math.min(100,Math.floor(f*100))+"%"):tr(Ie("rank"),h.rank),tr(Ie("coins"),h.coins);let g=h.cooldown,p=s.querySelector(".dash");p.style.setProperty("--remain",360*g/Su+"deg"),p.classList.toggle("cooling",g>0),tr(Ie("cooldown"),g>0?g.toFixed(1):""),r&&Array.from(Ie("hearts").children).forEach((y,v)=>y.classList.toggle("empty",v>=h.lives)),this.zoom.style.opacity=!this.input.prefs.calm&&(h.dash||h.boost)?.75:0}Bl(Ie("focusMark"),e.markers[0])}clear(){this.root.hidden=!0,this.root.innerHTML="",this.input.restart()}};var fn=(i,t,e="primary",n="")=>`<button type="button" class="${e}" data-do="${i}" ${n}>${t}</button>`,Vn=(i,t,e="")=>fn(i,"<b>"+t+"</b>","gold okay",e),bM=fn("close",Be("close"),"circle x",'aria-label="\u5173\u95ED"'),Cn=(i,t)=>`<div class="dataLine"><span>${i}</span><strong>${t}</strong></div>`,gm=(i,t=!1)=>`<div class="badgePic" style="--hue:${hi[i].bg}">${Le((t?"toy":"face")+i)}</div>`,Hu=(i,t,e,n)=>`<div class="settingsLine"><span>${i}</span><div class="seg">${t.map((s,r)=>fn(n+":"+r,s,e===r?"active":"",'aria-pressed="'+(e===r)+'"')).join("")}</div></div>`,fs=(i,t,e)=>`<div class="settingsLine"><span>${i}</span>${fn("toggle:"+e,"<i></i>","switch"+(t?" on":""),'role="switch" aria-label="'+i+'" aria-checked="'+t+'"')}</div>`,Gu=Le("coin","tinyAsset"),zl=class{constructor(t){this.game=t,this.root=It("overlay"),this.data=t.data,this.kind="",this.lastFocus=null,this.root.addEventListener("click",e=>{e.target===this.root&&this.game.action("close")}),document.addEventListener("keydown",e=>{if(e.key!=="Tab"||!this.kind)return;let n=[...this.root.querySelectorAll("input:not(:disabled),button:not(:disabled),a[href],video")].filter(r=>r.offsetWidth);if(!n.length)return;let s=n.indexOf(document.activeElement);(s<0||(e.shiftKey?s===0:s===n.length-1))&&(e.preventDefault(),n[e.shiftKey?n.length-1:0].focus())})}open(t,e,n,s,r=!0,o=""){let a=this.root,c=!this.kind,l=a.querySelector(".inside")?.scrollTop||0,u=this.kind===t;c&&(this.lastFocus=document.activeElement),this.kind=t,a.className="layer dlg-"+t+" "+o+(u?" stable":""),a.hidden=!1,a.innerHTML=`<div class="card" role="dialog" aria-modal="true" aria-label="${e}" tabindex="-1">
      <header>${s?Le(s):""}<h2>${e}</h2>${r?bM:""}</header>
      <div class="inside">${n}</div></div>`,It("lobby").inert=!0,It("hud").inert=!0,a.querySelector(".card").focus({preventScroll:!0}),u&&(a.querySelector(".inside").scrollTop=l)}close(){if(this.kind){if(this.kind==="trailer"){let t=It("pvVideo");t&&(t.pause(),t.removeAttribute("src"),t.load()),this.game.sound.pause(!1)}this.root.hidden=!0,this.root.innerHTML="",this.kind="",It("lobby").inert=!1,It("hud").inert=!1,this.lastFocus?.isConnected&&this.lastFocus.focus({preventScroll:!0})}}choose(t=!0){let{game:e}=this;t&&(this.selected=e.mode,this.track=e.course);let n=this.selected,s=Object.entries(ia).map(([o,a])=>fn("pick:"+o,`${Le(a.icon)}<span><strong>${a.title}</strong><small>${a.desc}</small></span><i>${o===n?Be("check"):""}</i>`,"typeChoice "+(n===o?"chosen":""),'aria-pressed="'+(n===o)+'"')).join(""),r=["time","duo"].includes(n)?`<div class="routes">${[0,1].map(o=>fn("course:"+o,`<span>${xn[o]}</span>`,"route"+(this.track===o?" chosen":""),'style="background-image:url('+An("map"+o)+')" aria-pressed="'+(this.track===o)+'"')).join("")}</div>`:"";this.open("mode","\u9009\u62E9\u73A9\u6CD5",`<div class="types">${s}</div>
    <p class="explain">${ia[n].explain}</p>${r}<div class="row">${this.game.room.available?fn("room:show","\u597D\u53CB\u623F"):""}${Vn("confirmType","\u9009\u597D\u5566")}</div>`,"pad")}closet(t=this.data.skin){let{data:e}=this,n=hi.map((o,a)=>{let c=e.unlocked.includes(a);return fn("preview:"+a,`<div class="mini" style="--hue:${o.bg}">${Le("toy"+a)}${c?"":"<em>"+Be("lock")+"</em>"}${a===e.skin?'<em class="wearing">'+Be("check")+"</em>":""}</div><span>${o.name}</span>`,"outfit "+(t===a?"chosen":""),'aria-pressed="'+(t===a)+'"')}).join("");this.selectedSkin=t;let s=hi[t],r=e.unlocked.includes(t);this.open("closet","\u5C9B\u6C11\u8863\u6A71",`
      <div class="wardrobeHead">${Gu} <b>${e.coins}</b> \u661F\u5E01</div>
      <div class="wardrobe">${n}</div>
      <div class="row">${r?Vn(t===e.skin?"close":"equip",t===e.skin?"\u5DF2\u7A7F\u6234":"\u7A7F\u6234"):Vn("equip",Gu+" "+s.cost+" \u89E3\u9501\u5E76\u7A7F\u6234")}</div>
      ${!r&&s.cost>e.coins?'<p class="note">\u8FD8\u5DEE '+(s.cost-e.coins)+" \u679A\u661F\u5E01\uFF0C\u53C2\u52A0\u6BD4\u8D5B\u6765\u6536\u96C6\u5427</p>":""}`,"shirt")}profile(){let{data:t}=this;this.open("profile","\u6211\u7684\u540D\u7247",`<div class="nameedit">${gm(t.skin)}
      <label>\u5C9B\u6C11\u6635\u79F0<input id="editName" type="text" inputmode="text" autocomplete="off" aria-label="\u5C9B\u6C11\u6635\u79F0" maxlength="12" enterkeyhint="done" placeholder="1\u20138 \u4E2A\u5B57"></label></div>
      ${Cn("\u5F53\u524D\u7B49\u7EA7","Lv. "+(1+Math.floor(t.xp/100)))}${Cn("\u672C\u7EA7\u7ECF\u9A8C",t.xp%100+" / 100")}
      <p class="note">\u6635\u79F0\u4E0E\u6E38\u73A9\u8BB0\u5F55\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668</p>
      <div class="row">${Vn("rename","\u4FDD\u5B58")}</div>`);let e=It("editName");e.value=t.name,e.addEventListener("keydown",n=>{!n.isComposing&&n.key==="Enter"&&this.game.action("rename"),n.key==="Escape"&&this.game.action("close")})}records(){let t=this.data;this.open("records","\u6211\u7684\u6218\u7EE9",`<div class="shelf">
      <div>${Le("crown")}<strong>${t.crowns}</strong>\u593A\u51A0</div><div>${Le("flags")}<strong>${t.rounds}</strong>\u5B8C\u8D5B\u8F6E\u6B21</div><div>${Le("cup")}<strong>${t.qualified}</strong>\u664B\u7EA7</div>
      </div><h3>\u8BA1\u65F6\u8D5B\u6700\u4F73\u7EAA\u5F55</h3>${[0,1].map(e=>Cn(xn[e],t.records[e]?Ve(t.records[e]/100)+fn("share:"+e,Be("share"),"smallShare",'aria-label="\u5206\u4EAB'+xn[e]+'\u6311\u6218"'):"\u5F85\u6311\u6218")).join("")}
      ${Cn("\u7D2F\u8BA1\u78B0\u649E\u51FB\u9000",t.bumps+" \u6B21")}${Cn("\u7D2F\u8BA1\u8D77\u8DF3",t.jumps+" \u6B21")}
      <div class="row">${Vn("trial","\u6311\u6218\u7EAA\u5F55")}</div>`,"cup")}guide(){this.open("guide","\u73A9\u6CD5\u6307\u5357",`<div class="tips">
      <article>${Le("pad")}<div><h3>\u79FB\u52A8\u4E0E\u4E8C\u6BB5\u8DF3</h3><p>\u7535\u8111\u7528 WASD \u6216\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u7A7A\u683C\u8DF3\u8DC3\u3002\u624B\u673A\u5DE6\u624B\u62D6\u6447\u6746\uFF0C\u53F3\u624B\u70B9\u8DF3\u8DC3\u3002\u7A7A\u4E2D\u518D\u8DF3\u4E00\u6B21\uFF0C\u8DE8\u8D8A\u65AD\u6865\u3002\u5206\u6BB5\u5149\u5708\u8868\u793A\u4FDD\u6301\u5F53\u524D\u65B9\u5411\u7684\u9884\u8BA1\u843D\u70B9\uFF0C\u9760\u8FD1\u8FB9\u7F18\u65F6\u53D8\u6A59\u8272\u3002</p></div></article>
      <article>${Le("rocket")}<div><h3>\u7FFB\u6EDA\u51B2\u523A</h3><p>\u6309 Shift \u6216\u70B9\u95EA\u7535\uFF0C\u51B2\u523A\u649E\u5F00\u5BF9\u624B\uFF0C\u7A7F\u8FC7\u6A2A\u6746\u548C\u5149\u6CE2\u3002\u6BCF 3 \u79D2\u53EF\u7528\u4E00\u6B21\u3002\u8E29\u9752\u8272\u7BAD\u5934\u52A0\u901F\uFF0C\u6A59\u8272\u5F39\u677F\u8D77\u98DE\u3002</p></div></article>
      <article>${Le("flags")}<div><h3>\u7ECF\u5178\u6D3E\u5BF9</h3><p>12 \u540D\u9009\u624B\u4E2D\u6709 11 \u540D\u7535\u8111\u5BF9\u624B\u3002\u9996\u8F6E\u524D 8 \u540D\u3001\u7B2C\u4E8C\u8F6E\u524D 4 \u540D\u664B\u7EA7\u3002\u843D\u6C34\u7531\u6CE1\u6CE1\u6551\u56DE\uFF0C\u661F\u5E01\u53EF\u89E3\u9501\u65B0\u88C5\u626E\u3002</p></div></article>
      <article>${Le("crown")}<div><h3>\u6781\u5149\u661F\u73AF</h3><p>\u8EB2\u5F00\u6A2A\u6746\u548C\u6269\u6563\u5149\u6CE2\uFF0C\u5728\u7F29\u5C0F\u7684\u5706\u76D8\u4E0A\u62A2\u661F\u5E01\u3002\u843D\u6C34\u5931\u53BB\u4E00\u9897\u5FC3\u3002\u575A\u6301\u5230\u6700\u540E\uFF0C\u5148\u6BD4\u751F\u547D\uFF0C\u751F\u547D\u76F8\u540C\u518D\u6BD4\u661F\u5E01\u3002</p></div></article>
      <article>${Le("cup")}<div><h3>\u8BA1\u65F6\u4E0E\u53CC\u4EBA\u6311\u6218</h3><p>\u8BA1\u65F6\u8D5B\u9996\u8DD1\u6709\u9886\u8DD1\u5458\u5E26\u8DEF\u3002\u4E0B\u6B21\u8DDF\u7740\u81EA\u5DF1\u7684\u6700\u4F73\u5F71\u5B50\uFF0C\u5728\u5B58\u6863\u70B9\u770B\u65F6\u95F4\u5DEE\u3002\u901A\u5173\u540E\u53EF\u5206\u4EAB\u6311\u6218\u94FE\u63A5\u3002\u7535\u8111\u540C\u5C4F\u53CC\u4EBA\u5171\u7528\u4E00\u526F\u952E\u76D8\uFF0CP1 \u7528 WASD\u3001\u7A7A\u683C\u3001\u5DE6 Shift\uFF0CP2 \u7528\u65B9\u5411\u952E\u3001\u56DE\u8F66\u3001\u53F3 Shift\u3002</p></div></article>
      ${this.game.room.available?`<article>${Le("face1")}<div><h3>\u597D\u53CB\u623F</h3><p>\u5927\u5385\u53F3\u4FA7\u70B9\u51FB\u597D\u53CB\u623F\uFF0C\u5EFA\u623F\u540E\u53D1\u9080\u8BF7\u94FE\u63A5\u6216\u8BA9\u670B\u53CB\u626B\u7801\u30022\u20134 \u4EBA\u5404\u7528\u4E00\u53F0\u8BBE\u5907\uFF0C\u6240\u6709\u4EBA\u51C6\u5907\u540E\u5F00\u8DD1\u3002\u4E0E\u670B\u53CB\u4E4B\u95F4\u4E0D\u4F1A\u78B0\u649E\uFF0C\u6309\u51B2\u7EBF\u7528\u65F6\u6392\u540D\u3002</p></div></article>`:""}
    </div><div class="row">${Vn("close","\u77E5\u9053\u4E86")}</div>`,"guide")}settings(){let t=this.data.prefs,e=document.fullscreenEnabled||document.webkitFullscreenEnabled;this.open("settings","\u6E38\u620F\u8BBE\u7F6E",`
      ${fs("\u80CC\u666F\u97F3\u4E50",t.music,"music")}${fs("\u6E38\u620F\u97F3\u6548",t.fx,"fx")}
      ${Hu("\u753B\u8D28",["\u81EA\u52A8","\u6D41\u7545","\u9AD8\u6E05","\u7CBE\u81F4"],t.quality,"quality")}
      ${Hu("\u64CD\u4F5C\u63D0\u793A",["\u81EA\u52A8","\u952E\u76D8","\u89E6\u63A7"],t.control,"control")}
      ${fs("\u663E\u793A\u9884\u8BA1\u843D\u70B9",t.assist,"assist")}${fs("\u8BA1\u65F6\u8D5B\u9886\u8DD1\u5F71\u5B50",t.pace,"pace")}${fs("\u51CF\u5C11\u955C\u5934\u6643\u52A8",t.calm,"calm")}
      ${e?fn("full",Be("full")+(document.fullscreenElement||document.webkitFullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u8FDB\u5165\u5168\u5C4F"),"textbtn"):""}
      <div class="row">${Vn("close","\u5B8C\u6210")}</div>`)}pause(){let t=this.data.prefs;this.open("pause","\u6BD4\u8D5B\u6682\u505C",`<p class="note">${this.game.sim.map.name} \xB7 ${Ve(this.game.sim.time)}</p>
    ${fs("\u80CC\u666F\u97F3\u4E50",t.music,"music")}${fs("\u6E38\u620F\u97F3\u6548",t.fx,"fx")}
    ${Hu("\u64CD\u4F5C\u63D0\u793A",["\u81EA\u52A8","\u952E\u76D8","\u89E6\u63A7"],t.control,"control")}
    ${fs("\u663E\u793A\u9884\u8BA1\u843D\u70B9",t.assist,"assist")}
    <div class="row">${Vn("resume","\u7EE7\u7EED\u6BD4\u8D5B")}</div>
    <div class="row secondary">${fn("askRestart",Be("retry")+(this.game.mode==="cup"?"\u91CD\u5F00\u6D3E\u5BF9":"\u91CD\u65B0\u5F00\u59CB"),"textbtn")}${fn("askQuit",Be("home")+"\u8FD4\u56DE\u5927\u5385","textbtn")}</div>`)}ask(t){this.open("confirm",t==="quit"?"\u8FD4\u56DE\u5927\u5385\uFF1F":"\u91CD\u65B0\u5F00\u59CB\uFF1F",`<p class="explain">\u672C\u8F6E\u672A\u5B8C\u6210\u7684\u6210\u7EE9\u4E0D\u4F1A\u4FDD\u5B58\u3002${this.game.mode==="cup"?"\u4E0B\u6B21\u5C06\u4ECE\u7B2C\u4E00\u8F6E\u5F00\u59CB\u3002":""}</p><div class="row">${fn("pausePanel","\u53D6\u6D88")}${Vn(t,"\u786E\u8BA4")}</div>`)}share(t){this.open("share","\u5206\u4EAB\u6311\u6218",`<p class="explain">\u628A\u94FE\u63A5\u53D1\u7ED9\u670B\u53CB\uFF0C\u5C31\u80FD\u548C\u4F60\u7684\u5F71\u5B50\u540C\u573A\u7ADE\u901F\u3002</p>
     <input id="shareField" readonly aria-label="\u6311\u6218\u94FE\u63A5"><div class="row">${Vn("copyLink","\u590D\u5236\u94FE\u63A5")}</div>`,"rocket");let e=It("shareField");e.value=t,e.onfocus=()=>e.select()}challenge(t){this.open("challenge","\u6536\u5230\u5F71\u5B50\u6311\u6218",`<div class="nameedit">${gm(t.skin)}<div><h3>${xn[t.stage]}</h3><strong>${Ve(t.time)}</strong></div></div>
    <p class="explain">\u597D\u53CB\u7684\u5F71\u5B50\u4F1A\u548C\u4F60\u4E00\u8D77\u51FA\u53D1\u3002\u8D85\u8D8A\u8FD9\u6B21\u6210\u7EE9\uFF0C\u518D\u628A\u4F60\u7684\u8DD1\u6CD5\u5206\u4EAB\u56DE\u53BB\uFF01</p>
    <div class="row">${Vn("accept","\u63A5\u53D7\u6311\u6218")}</div>`,"flags")}trailer(){let t=innerHeight>innerWidth,e=t?"-portrait":"";this.open("trailer","\u5B9E\u673A\u9884\u544A",`<video id="pvVideo" controls autoplay playsinline preload="auto" poster="${An("poster"+e)}"></video>`,null,!0,t?"vertical":"");let n=It("pvVideo");this.game.sound.pause(!0),n.src=Ru("assets/bounce-bay"+e+".mp4"),n.play().catch(()=>{})}result(t){let{sim:e,mode:n,stage:s}=this.game,{result:r,players:o}=e,{won:a,rank:c}=r,l=o[0],u=e.order[0],h=n==="duo",f=n==="time",d=s===2,m=n==="cup"&&s<2&&a,x=h?u.finished?"P"+(u.id+1)+" \u83B7\u80DC\uFF01":"\u65F6\u95F4\u5230\uFF01":f?a?t.record?"\u65B0\u7EAA\u5F55\uFF01":"\u6311\u6218\u5B8C\u6210":"\u65F6\u95F4\u5230\uFF01":m?"\u6210\u529F\u664B\u7EA7\uFF01":a?"\u6D3E\u5BF9\u51A0\u519B\uFF01":d?"\u5BF9\u51B3\u7ED3\u675F":"\u672C\u8F6E\u6B62\u6B65",g=h?u.finished:a,p=h?o.map(T=>Cn("P"+(T.id+1),T.finished?Ve(T.time):"\u672A\u51B2\u7EBF")).join(""):f?Cn("\u672C\u6B21\u7528\u65F6",a?Ve(r.time):"\u672A\u51B2\u7EBF")+Cn("\u4E2A\u4EBA\u6700\u4F73",this.data.records[s]?Ve(this.data.records[s]/100):"\u5F85\u6311\u6218")+(this.game.replay?Cn(this.game.pacer==="\u4E2A\u4EBA\u6700\u4F73"?"\u4E0A\u6B21\u6700\u4F73":this.game.pacer,Ve(this.game.replay.time)):""):Cn("\u672C\u8F6E\u6392\u540D","\u7B2C "+c+" \u540D / "+o.length)+(d?Cn("\u5269\u4F59\u751F\u547D",l.lives+" / 3")+Cn("\u6536\u96C6\u661F\u5E01",l.coins+" \u679A"):Cn("\u7528\u65F6",Ve(r.time))),y=m?"next":"retry",v=m?s===0?"\u8FDB\u5165\u7B2C\u4E8C\u8F6E":"\u8FDB\u5165\u51B3\u8D5B":h?"\u518D\u6BD4\u4E00\u5C40":f?"\u518D\u6B21\u6311\u6218":"\u518D\u6765\u4E00\u5C40",_=`<div class="loot">${Gu} +${t.reward} <span>EXP +${t.xp}</span></div>`,E=Array.from({length:34},(T,S)=>`<i style="--x:${S*53%99}%;--n:${S*11%17};--c:${["#ffda16","#25e9ff","#ff5581","#79fc6b","#ea96ff"][S%5]}"></i>`).join("");this.open("result",x,`
      <div class="winner">${Le("toy"+(h?u.skin:l.skin))}<div class="numbers"><h3>${e.map.name}</h3>${p}${_}</div></div>
      ${f&&a?fn("shareRun",Be("share")+" \u5206\u4EAB\u5F71\u5B50\u6311\u6218","textbtn"):""}
      <div class="row">${fn("quit","\u8FD4\u56DE\u5927\u5385")}${Vn(y,v)}</div>`,g?m?"cup":f?"rocket":"crown":"flags",!1,g?"win":"lose"),g&&this.root.insertAdjacentHTML("beforeend",'<div class="confetti">'+E+"</div>")}};var SM="https://bounce-bay-party.nirvana23333.chatgpt.site/",wM=(i,t,e)=>Math.max(t,Math.min(e,i));function TM(){let i=[7,24,76,93,33,75,67,19,38,85,71,14,31,61,27,66,92,81,78,36,65,12,36,31,74,85];It("sparkles").innerHTML=i.map((t,e)=>{let n=14+e*41%81,s=e<15?.53+e*17%15*.07:.95+e*4%13*.177;return`<i class="${e<15?"twinkle":"bubble"}" style="--x:${t}%;--y:${n}%;--sz:${s}vmax;--d:${9+e%7}s;--delay:-${e*1.274}s"></i>`}).join("")}var Vl=class{constructor(){this.data=Vp(),this.prefs=this.data.prefs,this.mode="cup",this.course=0,this.stage=0,this.friend=null,this.replay=null,this.sim=null,this.sound=new Fl,this.sound.settings(this.prefs),this.input=new Pl(this.prefs),this.panels=new zl(this),this.room=new Il(this),this.state="lobby",this.renderer=null,this.automaticScale=1,this.last=0,this.frames=0,this.spent=0,this.skipFrames=0,this.initRenderer(),this.lobby=this.renderer?new hl(this.renderer,this.data.skin):new Sl(this.ctx,this.data.skin),this.bind(),Jd(),TM(),this.refresh(),this.resize(),this.sound.music("lobby"),this.challengeLink()}initRenderer(){let t=It("screen"),e={antialias:!0,alpha:!0,powerPreference:"high-performance",premultipliedAlpha:!0};try{let n=t.getContext("webgl2",e);n&&(this.renderer=new el({...e,canvas:t,context:n}),this.renderer.setClearColor(0,0),t.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.state==="race"&&this.pause(),this.toast("\u56FE\u5F62\u670D\u52A1\u5DF2\u6682\u505C\uFF0C\u6B63\u5728\u6062\u590D")}),t.addEventListener("webglcontextrestored",()=>{this.resize(),this.toast("\u753B\u9762\u5DF2\u6062\u590D")}))}catch(n){console.warn("\u5DF2\u5207\u6362\u5230\u517C\u5BB9\u753B\u9762",n)}this.renderer||(t.getContext("2d")||t.replaceWith(t.cloneNode(!1)),this.ctx=It("screen").getContext("2d"))}bind(){this.input.oncommand=s=>this.action(s);for(let s of["keydown","pointerdown","touchend"])window.addEventListener(s,()=>this.sound.unlock(),{capture:!0,passive:!0});document.addEventListener("click",s=>{let r=s.target.closest("[data-do]");!r||r.disabled||this.action(r.dataset.do)});let t=It("pet"),e=null,n=0;t.onpointerdown=s=>{e=s.clientX,n=0,t.setPointerCapture(s.pointerId)},t.onpointermove=s=>{if(e===null||!t.hasPointerCapture(s.pointerId))return;let r=s.clientX-e;e=s.clientX,n+=Math.abs(r),n>4&&this.lobby.turn(r/Math.min(innerHeight,innerWidth)*7)},t.onpointerup=t.onpointercancel=()=>e=null,t.onclick=s=>{n>6&&s.detail&&s.stopPropagation()},window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>{this.input.reset(),this.resize()}),window.addEventListener("hashchange",()=>{this.state==="lobby"&&this.challengeLink()}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="race"&&this.pause(),this.last=0,this.input.reset()}),window.addEventListener("blur",()=>{this.state==="race"&&this.pause()})}resize(){let t=window.innerWidth,e=window.innerHeight;if(!t||!e)return;let n=["race","pause","finish","result","loading"].includes(this.state),s=n?[151e4,508e3,135e4,31e5][this.prefs.quality]:249e4,r=n&&!this.prefs.quality?this.automaticScale:1,o=Math.min(devicePixelRatio||1,Math.sqrt(s/t/e),2.3)*r;this.renderer?(this.renderer.setPixelRatio(o),this.renderer.setSize(t,e,!1)):(this.ctx.canvas.width=Math.ceil(t*o),this.ctx.canvas.height=Math.ceil(e*o)),this.lobby?.resize(t,e),this.view?.resize(t,e)}persist(){!Hp(this.data)&&!this.noStore&&(this.noStore=!0,this.toast("\u5F53\u524D\u6D4F\u89C8\u5668\u4EC5\u5728\u672C\u6B21\u6253\u5F00\u65F6\u4FDD\u7559\u8FDB\u5EA6")),this.refresh()}refresh(){let{skin:t,name:e,coins:n,xp:s,crowns:r}=this.data;It("avatar").src=An("face"+t),It("avatar").parentElement.style.backgroundColor=hi[t].bg,It("name").textContent=e,It("level").textContent="Lv. "+(1+Math.floor(s/100)),It("xp").style.width=s%100+"%",It("money").textContent=n.toLocaleString("en-US"),It("crowns").textContent=r;let o=this.prefs.fx||this.prefs.music;It("audio").innerHTML='<i data-icon="sound">'+Be(o?"sound":"mute")+"</i>",It("audio").setAttribute("aria-label",o?"\u9759\u97F3":"\u5F00\u542F\u58F0\u97F3");let a=ia[this.mode];It("modeIcon").src=An(a.icon),It("modeTitle").textContent=this.friend?"\u5F71\u5B50\u6311\u6218":a.title,It("modeDesc").textContent=this.friend?Ve(this.friend.time)+" \xB7 "+xn[this.course]:["duo","time"].includes(this.mode)?xn[this.course]:a.desc,It("start").querySelector("span").textContent=this.mode==="cup"?"\u5F00\u59CB\u6D3E\u5BF9":this.mode==="time"?"\u5F00\u59CB\u6311\u6218":this.mode==="duo"?"\u53CC\u4EBA\u5F00\u8DD1":"\u5F00\u59CB\u5BF9\u51B3"}toast(t){let e=It("toast");e.textContent=t,e.classList.add("shown"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>e.classList.remove("shown"),2200)}challengeLink(){if(this.room.info||this.room.pending||this.room.deepLink()||!location.hash.startsWith("#bb"))return;let t=Nl(location.hash,os);if(!t){this.toast("\u6311\u6218\u94FE\u63A5\u65E0\u6548\uFF0C\u8BF7\u8BA9\u597D\u53CB\u91CD\u65B0\u5206\u4EAB");return}this.request=t,this.panels.challenge(t)}async share(t){if(!t){this.toast("\u5B8C\u6210\u4E00\u573A\u8BA1\u65F6\u6311\u6218\u540E\u5373\u53EF\u5206\u4EAB");return}let n=(location.protocol==="https:"?location.origin+location.pathname:SM)+t;if(navigator.share&&this.input.touch)try{await navigator.share({title:"\u8E66\u8E66\u5C9B \xB7 \u5F71\u5B50\u6311\u6218",text:"\u6765\u8FFD\u6211\u7684\u5C9B\u4E0A\u7EAA\u5F55\uFF01",url:n});return}catch(s){if(s.name==="AbortError")return}await this.copy(n)||(this.beforeShare=this.panels.kind,this.panels.share(n))}async copy(t){try{return await navigator.clipboard.writeText(t),this.toast("\u6311\u6218\u94FE\u63A5\u5DF2\u590D\u5236"),!0}catch{return!1}}async fullscreen(){let t=document;try{t.fullscreenElement||t.webkitFullscreenElement?await(t.exitFullscreen||t.webkitExitFullscreen).call(t):await(t.documentElement.requestFullscreen||t.documentElement.webkitRequestFullscreen).call(t.documentElement),this.panels.kind==="settings"&&this.panels.settings()}catch{this.toast("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F")}}closePanel(){if(this.room.close())return;let{panels:t}=this;if(!(this.state==="result"&&t.kind==="result")){if(t.kind==="share"&&this.beforeShare==="records")return t.records();if(t.kind==="share"&&this.beforeShare==="result")return t.result(this.report);if(t.kind==="confirm")return t.pause();if(t.kind==="pause")return this.resume();t.close()}}action(t){let[e,n]=t.split(":"),s=Number(n),r=this.panels,o=this.data;if(this.state!=="loading")switch(["enter","start","pause","next","retry","pet"].includes(e)||this.sound.play("click"),e){case"enter":this.state==="lobby"&&!r.kind?this.action("start"):this.state==="result"&&r.kind==="result"?this.action(this.mode==="cup"&&this.sim.result.won&&this.stage<2?"next":"retry"):this.state==="pause"&&r.kind==="pause"&&this.resume();break;case"room":this.room.action(n);break;case"pet":this.lobby.pop(),this.sound.play("cheer");break;case"profile":r.profile();break;case"rename":{let a=Iu(It("editName").value);if(!a){this.toast("\u8BF7\u8F93\u5165 1\u20138 \u4E2A\u5B57\u7684\u6635\u79F0"),It("editName").focus();return}o.name=a,this.persist(),r.close();break}case"settings":r.settings();break;case"full":this.fullscreen();break;case"guide":r.guide();break;case"records":r.records();break;case"closet":r.closet();break;case"trailer":r.trailer();break;case"preview":r.closet(s),this.sound.play("select");break;case"equip":{let a=r.selectedSkin;if(o.unlocked.includes(a))this.sound.play("select");else{let c=hi[a].cost;if(c>o.coins){this.toast("\u661F\u5E01\u4E0D\u8DB3\uFF0C\u53C2\u52A0\u6BD4\u8D5B\u53EF\u83B7\u5F97\u661F\u5E01");return}o.coins-=c,o.unlocked.push(a),this.sound.play("unlock")}o.skin=a,this.lobby.setSkin(a),this.persist(),r.close(),this.toast("\u5DF2\u7A7F\u6234\u300C"+hi[a].name+"\u300D");break}case"audio":{let a=!(this.prefs.fx||this.prefs.music);a||(this.savedAudio=[this.prefs.fx,this.prefs.music]);let[c,l]=a?this.savedAudio||[!0,!0]:[!1,!1];Object.assign(this.prefs,{fx:c,music:l}),this.sound.settings(this.prefs),a&&this.sound.play("select"),this.persist();break}case"toggle":this.prefs[n]=!this.prefs[n],this.sound.settings(this.prefs),n==="assist"&&this.view&&(this.view.assist=this.prefs.assist),n==="fx"&&this.prefs.fx&&this.sound.play("pop"),this.persist(),this.state==="pause"?r.pause():r.settings();break;case"quality":case"control":this.prefs[e]=s,this.persist(),this.input.refresh(),this.state==="pause"?r.pause():r.settings();break;case"mode":r.choose();break;case"pick":r.selected=n,r.choose(!1);break;case"trial":r.selected="time",r.track=0,r.choose(!1);break;case"course":r.track=s,r.choose(!1);break;case"confirmType":this.mode=r.selected,this.course=r.track,this.friend=null,this.refresh(),r.close(),this.mode==="duo"&&this.input.touch&&this.toast("\u540C\u5C4F\u53CC\u4EBA\u9700\u5916\u63A5\u952E\u76D8\uFF0C\u63A8\u8350\u6A2A\u5C4F");break;case"accept":this.mode="time",this.course=this.request.stage,this.friend=this.request,this.refresh(),this.action("start");break;case"share":this.share(o.ghosts[s]);break;case"shareRun":this.share(this.runHash);break;case"copyLink":{let a=It("shareField");a.focus(),a.select(),this.copy(a.value).then(c=>{c||this.toast("\u8BF7\u957F\u6309\u6216\u6309 Ctrl+C \u590D\u5236\u9009\u4E2D\u7684\u94FE\u63A5")});break}case"pause":this.state==="race"?this.room.paused?this.room.unpause():this.pause():r.kind&&this.closePanel();break;case"close":this.closePanel();break;case"resume":this.resume();break;case"pausePanel":r.pause();break;case"askRestart":r.ask("restart");break;case"askQuit":r.ask("quit");break;case"start":case"retry":case"restart":this.begin(this.mode==="cup"?0:this.mode==="arena"?2:this.course);break;case"next":this.sim.result?.won&&this.stage<2&&this.begin(this.stage+1);break;case"quit":this.home();break}}pause(){if(this.state==="race"){if(this.room.live){this.room.paused||this.room.pause();return}this.state="pause",this.input.enabled=!1,this.input.reset(),this.sound.pause(!0),this.panels.pause()}}resume(){this.state==="pause"&&(this.panels.close(),this.input.reset(),this.input.enabled=!0,this.state="race",this.sound.pause(!1),this.last=0)}leave(){this.panels.close(),this.hud?.clear(),this.hud=null,this.view?.dispose(),this.view=null,this.sim=null,this.ghost=null,this.tape=null,this.replay=null,this.pacer="",this.sound.pause(!1),document.activeElement?.blur(),this.last=0}home(){this.room.info&&this.room.reset(),this.leave(),this.state="lobby";for(let t of["bay","lobby","sparkles"])It(t).hidden=!1;this.sound.music("lobby"),this.refresh(),this.resize(),this.lobby.draw(0)}begin(t){this.state!=="loading"&&(this.leave(),this.state="loading",this.stage=t,It("curtain").hidden=!1,It("toast").classList.remove("shown"),this.sound.play("start"),this.sound.music(["race","sunset","final"][t]),requestAnimationFrame(()=>requestAnimationFrame(()=>{this.prepare(t),this.frame(0),It("curtain").hidden=!0,this.last=0})))}prepare(t,e=Math.random()*4294967295>>>0){this.stage=t;for(let a of["bay","lobby","sparkles"])It(a).hidden=!0;let n=this.room.live,s=!n&&this.mode==="time";n&&(e=this.room.info.seed),s&&(this.replay=this.friend||(this.prefs.pace?Nl(this.data.ghosts[t],os):null),this.replay&&this.replay.stage!==t&&(this.replay=null),this.pacer=this.friend?"\u597D\u53CB\u5F71\u5B50":"\u4E2A\u4EBA\u6700\u4F73",!this.replay&&this.prefs.pace&&(this.replay=Nl(um[t],os),this.pacer="\u9886\u8DD1\u5458"),this.replay&&(this.ghost=new os(this.replay.options),e=this.replay.seed),this.tape=new Ul({stage:t,seed:e,skin:this.data.skin})),this.sim=new os({stage:t,mode:n?"time":this.mode,seed:e,skins:[this.data.skin],names:[this.data.name]}),this.ghostStep=0;let r=n?this.room.prepare(this.sim):this.sim,o=this.prefs.quality?this.prefs.quality-1:this.input.touch?1:2;this.view=this.renderer?new bl(this.renderer,r,o,this.ghost):new wl(this.ctx,r,o,this.ghost),this.view.assist=this.prefs.assist,this.hud=new Ol(It("hud"),r,this.input,this.ghost,this.pacer,this.replay),this.state="race",this.acc=0,this.elapsed=0,this.pre=n?Math.max(0,(this.room.info.startAt-this.room.clock())/1e3):3,this.frames=0,this.spent=0,this.skipFrames=5,this.resize(),this.sound.play("tick")}step(t,e){let{sim:n}=this;this.ghost&&!this.ghost.result&&this.ghost.step(this.replay.input(this.ghostStep++)),n.step(this.tape?this.tape.push(t):t,e);for(let s of n.events)this.view.react(s),this.hud.event(s),(s.id<1||n.mode==="duo")&&this.sound.play(s.type,n.mode==="duo"?s.id===0?-.44:.44:0);n.result&&this.finish()}finish(){let{sim:t,data:e,stage:n}=this,s=this.room.live?"room":this.mode,r=t.players[0],o=t.result.won,a=n===2&&o,c=s==="duo",u=(c?t.players[0].coins+t.players[1].coins:r.coins)+(a?32:o?12:4),h=a?60:o?32:12;e.coins+=u,e.xp+=h,e.rounds++,e.jumps+=r.jumpsMade,e.bumps+=r.bumps,s==="cup"&&n<2&&o&&e.qualified++,a&&e.crowns++;let f=!1;if(s==="time"&&o){this.runHash=this.tape.finish();let d=Math.floor(t.result.time*100+1e-4);f=!e.records[n]||d<e.records[n],f&&(e.records[n]=d,e.ghosts[n]=this.runHash)}this.report={reward:u,xp:h,record:f},this.persist(),this.input.reset(),this.input.enabled=!1,this.state="finish",this.elapsed=0,this.sound.music(o||c&&t.order[0].finished?"win":"lose"),this.hud.cueText(a?"\u593A\u51A0\uFF01":c&&t.order[0].finished?"P"+(t.order[0].id+1)+" \u83B7\u80DC\uFF01":o?"\u51B2\u7EBF\uFF01":"\u6BD4\u8D5B\u7ED3\u675F",2),a&&this.sound.play("cheer"),this.room.live&&this.room.finished()}frame(t){if(this.input.poll(),this.state==="lobby"){(!this.panels.kind||!t)&&this.lobby.draw(t);return}if(this.state==="race")if(this.room.live)this.room.run();else if(this.pre>0){let e=Math.ceil(this.pre);this.pre=Math.max(0,this.pre-t),Math.ceil(this.pre)!==e&&this.sound.play(this.pre?"tick":"go")}else for(this.acc+=t;this.acc+1e-10>=rn&&!this.sim.result;)this.acc-=rn,this.step(this.input.read(0),this.input.duo?this.input.read(1):void 0);(this.state==="race"||this.state==="finish")&&(this.room.live&&this.room.track.render(t),this.view.render(t,this.pre,this.prefs.calm),this.hud.update(this.pre,this.view),this.state==="finish"&&(this.elapsed+=t,this.elapsed>=1.17&&(this.state="result",this.room.live?this.room.result():this.panels.result(this.report))))}autoQuality(t){if(!(this.state!=="race"||this.prefs.quality||!t||!this.renderer)){if(this.skipFrames>0){this.skipFrames--;return}if(this.spent+=t,this.frames++,this.spent>1.3&&this.frames>6){let e=this.frames/this.spent,n=this.automaticScale;this.automaticScale=wM(n*(e<23?.78:e<34?.88:e>54?1.08:1),.53,1),this.automaticScale!==n&&(this.resize(),this.skipFrames=3),this.spent=0,this.frames=0}}}run(){let t=e=>{let n=this.last?Math.max(0,(e-this.last)*.001):0;this.last=e,this.autoQuality(n),this.frame(Math.min(.15,n)),requestAnimationFrame(t)};requestAnimationFrame(t)}};var AM=new Vl;AM.run();})();
