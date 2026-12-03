(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const du="170",Pp=0,Ju=1,Ip=2,pu=1,Jf=2,Si=3,Pi=0,Yt=1,wn=2,Zi=0,rr=1,oi=2,Qu=3,eh=4,Dp=5,ds=100,Np=101,Up=102,Fp=103,Op=104,Bp=200,kp=201,zp=202,Hp=203,il=204,sl=205,Gp=206,Vp=207,Wp=208,Xp=209,qp=210,Yp=211,$p=212,jp=213,Kp=214,rl=0,ol=1,al=2,pr=3,cl=4,ll=5,ul=6,hl=7,Qf=0,Zp=1,Jp=2,Ji=0,Qp=1,em=2,tm=3,ed=4,nm=5,im=6,sm=7,th="attached",rm="detached",td=300,mr=301,gr=302,fl=303,dl=304,Wa=306,ci=1e3,ji=1001,La=1002,fn=1003,nd=1004,Kr=1005,Dt=1006,Ma=1007,Fn=1008,Ii=1009,id=1010,sd=1011,go=1012,mu=1013,Ss=1014,Kn=1015,bo=1016,gu=1017,_u=1018,_r=1020,rd=35902,od=1021,ad=1022,On=1023,cd=1024,ld=1025,or=1026,xr=1027,xu=1028,vu=1029,ud=1030,Mu=1031,yu=1033,ya=33776,Sa=33777,Ea=33778,ba=33779,pl=35840,ml=35841,gl=35842,_l=35843,xl=36196,vl=37492,Ml=37496,yl=37808,Sl=37809,El=37810,bl=37811,wl=37812,Tl=37813,Al=37814,Rl=37815,Cl=37816,Ll=37817,Pl=37818,Il=37819,Dl=37820,Nl=37821,wa=36492,Ul=36494,Fl=36495,hd=36283,Ol=36284,Bl=36285,kl=36286,_o=2300,xo=2301,ac=2302,nh=2400,ih=2401,sh=2402,om=2500,am=0,fd=1,zl=2,cm=3200,lm=3201,dd=0,um=1,$i="",Bt="srgb",dn="srgb-linear",Xa="linear",Mt="srgb",Ls=7680,rh=519,hm=512,fm=513,dm=514,pd=515,pm=516,mm=517,gm=518,_m=519,Hl=35044,oh="300 es",Ti=2e3,Pa=2001;class wr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ah=1234567;const so=Math.PI/180,vr=180/Math.PI;function Zn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function tn(i,e,t){return Math.max(e,Math.min(t,i))}function Su(i,e){return(i%e+e)%e}function xm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vm(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function Mm(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function ym(i,e=1){return e-Math.abs(Su(i,e*2)-e)}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wm(i,e){return i+Math.random()*(e-i)}function Tm(i){return i*(.5-Math.random())}function Am(i){i!==void 0&&(ah=i);let e=ah+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rm(i){return i*so}function Cm(i){return i*vr}function Lm(i){return(i&i-1)===0&&i!==0}function Pm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Im(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dm(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ht={DEG2RAD:so,RAD2DEG:vr,generateUUID:Zn,clamp:tn,euclideanModulo:Su,mapLinear:xm,inverseLerp:vm,lerp:ro,damp:Mm,pingpong:ym,smoothstep:Sm,smootherstep:Em,randInt:bm,randFloat:wm,randFloatSpread:Tm,seededRandom:Am,degToRad:Rm,radToDeg:Cm,isPowerOfTwo:Lm,ceilPowerOfTwo:Pm,floorPowerOfTwo:Im,setQuaternionFromProperEuler:Dm,normalize:_t,denormalize:jn};class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nt{constructor(e,t,n,s,r,o,a,c,l){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],v=s[1],y=s[4],x=s[7],R=s[2],E=s[5],b=s[8];return r[0]=o*_+a*v+c*R,r[3]=o*m+a*y+c*E,r[6]=o*d+a*x+c*b,r[1]=l*_+u*v+h*R,r[4]=l*m+u*y+h*E,r[7]=l*d+u*x+h*b,r[2]=f*_+p*v+g*R,r[5]=f*m+p*y+g*E,r[8]=f*d+p*x+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,p=l*r-o*c,g=t*h+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(cc.makeScale(e,t)),this}rotate(e){return this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const cc=new nt;function md(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nm(){const i=vo("canvas");return i.style.display="block",i}const ch={};function Zr(i){i in ch||(ch[i]=!0,console.warn(i))}function Um(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Fm(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Om(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ct={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Mt&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$i?Xa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const lh=[.64,.33,.3,.6,.15,.06],uh=[.2126,.7152,.0722],hh=[.3127,.329],fh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[dn]:{primaries:lh,whitePoint:hh,transfer:Xa,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:uh,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:lh,whitePoint:hh,transfer:Mt,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:uh,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}});let Ps;class Bm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ps===void 0&&(Ps=vo("canvas")),Ps.width=e.width,Ps.height=e.height;const n=Ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let km=0;class gd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lc(s[o].image)):r.push(lc(s[o]))}else r=lc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zm=0;class Ht extends wr{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=ji,s=ji,r=Dt,o=Fn,a=On,c=Ii,l=Ht.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Zn(),this.name="",this.source=new gd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=td;Ht.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,s=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,x=(p+1)/2,R=(d+1)/2,E=(u+f)/4,b=(h+_)/4,A=(g+m)/4;return y>x&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=b/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=A/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=b/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hm extends wr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ht(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new gd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Es extends Hm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class _d extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gm extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==f||l!==p||u!==g){let m=1-a;const d=c*f+l*p+u*g+h*_,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const R=Math.sqrt(y),E=Math.atan2(R,d*v);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}const x=a*v;if(c=c*m+f*x,l=l*m+p*x,u=u*m+g*x,h=h*m+_*x,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*p-l*f,e[t+1]=c*g+u*f+l*h-a*p,e[t+2]=l*g+u*p+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uc=new N,ph=new Gn;class Tn{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fr),No.subVectors(this.max,Fr),Is.subVectors(e.a,Fr),Ds.subVectors(e.b,Fr),Ns.subVectors(e.c,Fr),Bi.subVectors(Ds,Is),ki.subVectors(Ns,Ds),is.subVectors(Is,Ns);let t=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-is.z,is.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,is.z,0,-is.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-is.y,is.x,0];return!hc(t,Is,Ds,Ns,No)||(t=[1,0,0,0,1,0,0,0,1],!hc(t,Is,Ds,Ns,No))?!1:(Uo.crossVectors(Bi,ki),t=[Uo.x,Uo.y,Uo.z],hc(t,Is,Ds,Ns,No))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const gi=[new N,new N,new N,new N,new N,new N,new N,new N],Xn=new N,Do=new Tn,Is=new N,Ds=new N,Ns=new N,Bi=new N,ki=new N,is=new N,Fr=new N,No=new N,Uo=new N,ss=new N;function hc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);const a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),c=e.dot(ss),l=t.dot(ss),u=n.dot(ss);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Vm=new Tn,Or=new N,fc=new N;class fi{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Vm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);const t=Or.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(fc)),this.expandByPoint(Or.copy(e.center).sub(fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new N,dc=new N,Fo=new N,zi=new N,pc=new N,Oo=new N,mc=new N;class wo{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dc.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(dc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=zi.dot(this.direction),c=-zi.dot(Fo),l=zi.lengthSq(),u=Math.abs(1-o*o);let h,f,p,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,p=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dc).addScaledVector(Fo,f),p}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){pc.subVectors(t,e),Oo.subVectors(n,e),mc.crossVectors(pc,Oo);let o=this.direction.dot(mc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,e);const c=a*this.direction.dot(Oo.crossVectors(zi,Oo));if(c<0)return null;const l=a*this.direction.dot(pc.cross(zi));if(l<0||c+l>o)return null;const u=-a*zi.dot(mc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class De{constructor(e,t,n,s,r,o,a,c,l,u,h,f,p,g,_,m){De.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,p,g,_,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,p,g,_,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),o=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,p=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,p=c*h,g=l*u,_=l*h;t[0]=f+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,p=c*h,g=l*u,_=l*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,p=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=f-_*h}else if(e.order==="XZY"){const f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,Xm)}lookAt(e,t,n){const s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Hi.crossVectors(n,Mn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Hi.crossVectors(n,Mn)),Hi.normalize(),Bo.crossVectors(Mn,Hi),s[0]=Hi.x,s[4]=Bo.x,s[8]=Mn.x,s[1]=Hi.y,s[5]=Bo.y,s[9]=Mn.y,s[2]=Hi.z,s[6]=Bo.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],v=n[3],y=n[7],x=n[11],R=n[15],E=s[0],b=s[4],A=s[8],S=s[12],M=s[1],P=s[5],I=s[9],U=s[13],z=s[2],K=s[6],j=s[10],ne=s[14],D=s[3],O=s[7],Z=s[11],J=s[15];return r[0]=o*E+a*M+c*z+l*D,r[4]=o*b+a*P+c*K+l*O,r[8]=o*A+a*I+c*j+l*Z,r[12]=o*S+a*U+c*ne+l*J,r[1]=u*E+h*M+f*z+p*D,r[5]=u*b+h*P+f*K+p*O,r[9]=u*A+h*I+f*j+p*Z,r[13]=u*S+h*U+f*ne+p*J,r[2]=g*E+_*M+m*z+d*D,r[6]=g*b+_*P+m*K+d*O,r[10]=g*A+_*I+m*j+d*Z,r[14]=g*S+_*U+m*ne+d*J,r[3]=v*E+y*M+x*z+R*D,r[7]=v*b+y*P+x*K+R*O,r[11]=v*A+y*I+x*j+R*Z,r[15]=v*S+y*U+x*ne+R*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*p-n*c*p)+_*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+m*(+t*l*h-t*a*p-r*o*h+n*o*p+r*a*u-n*l*u)+d*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],v=h*m*l-_*f*l+_*c*p-a*m*p-h*c*d+a*f*d,y=g*f*l-u*m*l-g*c*p+o*m*p+u*c*d-o*f*d,x=u*_*l-g*h*l+g*a*p-o*_*p-u*a*d+o*h*d,R=g*h*c-u*_*c-g*a*f+o*_*f+u*a*m-o*h*m,E=t*v+n*y+s*x+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/E;return e[0]=v*b,e[1]=(_*f*r-h*m*r-_*s*p+n*m*p+h*s*d-n*f*d)*b,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*d+n*c*d)*b,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*p-n*c*p)*b,e[4]=y*b,e[5]=(u*m*r-g*f*r+g*s*p-t*m*p-u*s*d+t*f*d)*b,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*b,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*p+t*c*p)*b,e[8]=x*b,e[9]=(g*h*r-u*_*r-g*n*p+t*_*p+u*n*d-t*h*d)*b,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*d+t*a*d)*b,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*p-t*a*p)*b,e[12]=R*b,e[13]=(u*_*s-g*h*s+g*n*f-t*_*f-u*n*m+t*h*m)*b,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*b,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*b,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,p=r*u,g=r*h,_=o*u,m=o*h,d=a*h,v=c*l,y=c*u,x=c*h,R=n.x,E=n.y,b=n.z;return s[0]=(1-(_+d))*R,s[1]=(p+x)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(f+d))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+y)*b,s[9]=(m-v)*b,s[10]=(1-(f+_))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Us.set(s[0],s[1],s[2]).length();const o=Us.set(s[4],s[5],s[6]).length(),a=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);const l=1/r,u=1/o,h=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,t.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ti){const c=this.elements,l=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let p,g;if(a===Ti)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Pa)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ti){const c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(o-r),f=(t+e)*l,p=(n+s)*u;let g,_;if(a===Ti)g=(o+r)*h,_=-2*h;else if(a===Pa)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Us=new N,qn=new De,Wm=new N(0,0,0),Xm=new N(1,1,1),Hi=new N,Bo=new N,Mn=new N,mh=new De,gh=new Gn;class li{constructor(e=0,t=0,n=0,s=li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gh.setFromEuler(this),this.setFromQuaternion(gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class Eu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qm=0;const _h=new N,Fs=new Gn,xi=new De,ko=new N,Br=new N,Ym=new N,$m=new Gn,xh=new N(1,0,0),vh=new N(0,1,0),Mh=new N(0,0,1),yh={type:"added"},jm={type:"removed"},Os={type:"childadded",child:null},gc={type:"childremoved",child:null};class St extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new N,t=new li,n=new Gn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new nt}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(vh,e)}rotateZ(e){return this.rotateOnAxis(Mh,e)}translateOnAxis(e,t){return _h.copy(e).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(vh,e)}translateZ(e){return this.translateOnAxis(Mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Br,ko,this.up):xi.lookAt(ko,Br,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(xi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yh),Os.child=e,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jm),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yh),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,$m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}St.DEFAULT_UP=new N(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new N,vi=new N,_c=new N,Mi=new N,Bs=new N,ks=new N,Sh=new N,xc=new N,vc=new N,Mc=new N,yc=new pt,Sc=new pt,Ec=new pt;class Nn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),vi.subVectors(n,t),_c.subVectors(e,t);const o=Yn.dot(Yn),a=Yn.dot(vi),c=Yn.dot(_c),l=vi.dot(vi),u=vi.dot(_c),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return yc.setScalar(0),Sc.setScalar(0),Ec.setScalar(0),yc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),Ec.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(Sc,r.y),o.addScaledVector(Ec,r.z),o}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),vi.subVectors(e,t),Yn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Yn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Nn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Bs.subVectors(s,n),ks.subVectors(r,n),xc.subVectors(e,n);const c=Bs.dot(xc),l=ks.dot(xc);if(c<=0&&l<=0)return t.copy(n);vc.subVectors(e,s);const u=Bs.dot(vc),h=ks.dot(vc);if(u>=0&&h<=u)return t.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Bs,o);Mc.subVectors(e,r);const p=Bs.dot(Mc),g=ks.dot(Mc);if(g>=0&&p<=g)return t.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ks,a);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Sh.subVectors(r,s),a=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Sh,a);const d=1/(m+_+f);return o=_*d,a=f*d,t.copy(n).addScaledVector(Bs,o).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},zo={h:0,s:0,l:0};function bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Su(e,1),t=tn(t,0,1),n=tn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bc(o,r,e+1/3),this.g=bc(o,r,e),this.b=bc(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const n=xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return ct.fromWorkingColorSpace(Qt.copy(this),e),Math.round(tn(Qt.r*255,0,255))*65536+Math.round(tn(Qt.g*255,0,255))*256+Math.round(tn(Qt.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Qt.copy(this),t);const n=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Bt){ct.fromWorkingColorSpace(Qt.copy(this),e);const t=Qt.r,n=Qt.g,s=Qt.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(zo);const n=ro(Gi.h,zo.h,t),s=ro(Gi.s,zo.s,t),r=ro(Gi.l,zo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new ge;ge.NAMES=xd;let Km=0;class Jn extends wr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Zn(),this.name="",this.blending=rr,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==il&&(n.blendSrc=this.blendSrc),this.blendDst!==sl&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Nt extends Jn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Qf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ot=new N,Ho=new Ze;class kt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}}class vd extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Md extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class it extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Zm=0;const Ln=new De,wc=new St,zs=new N,yn=new Tn,kr=new Tn,Wt=new N;class bt extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(md(e)?Md:vd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(yn.min,kr.min),yn.expandByPoint(Wt),Wt.addVectors(yn.max,kr.max),yn.expandByPoint(Wt)):(yn.expandByPoint(kr.min),yn.expandByPoint(kr.max))}yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Wt.fromBufferAttribute(a,l),c&&(zs.fromBufferAttribute(e,l),Wt.add(zs)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new N,c[A]=new N;const l=new N,u=new N,h=new N,f=new Ze,p=new Ze,g=new Ze,_=new N,m=new N;function d(A,S,M){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),a[A].add(_),a[S].add(_),a[M].add(_),c[A].add(m),c[S].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,S=v.length;A<S;++A){const M=v[A],P=M.start,I=M.count;for(let U=P,z=P+I;U<z;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const y=new N,x=new N,R=new N,E=new N;function b(A){R.fromBufferAttribute(s,A),E.copy(R);const S=a[A];y.copy(S),y.sub(R.multiplyScalar(R.dot(S))).normalize(),x.crossVectors(E,S);const P=x.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,S=v.length;A<S;++A){const M=v[A],P=M.start,I=M.count;for(let U=P,z=P+I;U<z;U+=3)b(e.getX(U+0)),b(e.getX(U+1)),b(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new kt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eh=new De,rs=new wo,Go=new fi,bh=new N,Vo=new N,Wo=new N,Xo=new N,Tc=new N,qo=new N,wh=new N,Yo=new N;class re extends St{constructor(e=new bt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Tc.fromBufferAttribute(h,e),o?qo.addScaledVector(Tc,u):qo.addScaledVector(Tc.sub(t),u))}t.add(qo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(Go.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Go,bh)===null||rs.origin.distanceToSquared(bh)>(e.far-e.near)**2))&&(Eh.copy(r).invert(),rs.copy(e.ray).applyMatrix4(Eh),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,R=y;x<R;x+=3){const E=a.getX(x),b=a.getX(x+1),A=a.getX(x+2);s=$o(this,d,e,n,l,u,h,E,b,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=$o(this,o,e,n,l,u,h,v,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,R=y;x<R;x+=3){const E=x,b=x+1,A=x+2;s=$o(this,d,e,n,l,u,h,E,b,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const v=m,y=m+1,x=m+2;s=$o(this,o,e,n,l,u,h,v,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Jm(i,e,t,n,s,r,o,a){let c;if(e.side===Yt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Pi,a),c===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Yo);return l<t.near||l>t.far?null:{distance:l,point:Yo.clone(),object:i}}function $o(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Vo),i.getVertexPosition(c,Wo),i.getVertexPosition(l,Xo);const u=Jm(i,e,t,n,Vo,Wo,Xo,wh);if(u){const h=new N;Nn.getBarycoord(wh,Vo,Wo,Xo,h),s&&(u.uv=Nn.getInterpolatedAttribute(s,a,c,l,h,new Ze)),r&&(u.uv1=Nn.getInterpolatedAttribute(r,a,c,l,h,new Ze)),o&&(u.normal=Nn.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new N,materialIndex:0};Nn.getNormal(Vo,Wo,Xo,f.normal),u.face=f,u.barycoord=h}return u}class ve extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function g(_,m,d,v,y,x,R,E,b,A,S){const M=x/b,P=R/A,I=x/2,U=R/2,z=E/2,K=b+1,j=A+1;let ne=0,D=0;const O=new N;for(let Z=0;Z<j;Z++){const J=Z*P-U;for(let W=0;W<K;W++){const B=W*M-I;O[_]=B*v,O[m]=J*y,O[d]=z,l.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[d]=E>0?1:-1,u.push(O.x,O.y,O.z),h.push(W/b),h.push(1-Z/A),ne+=1}}for(let Z=0;Z<A;Z++)for(let J=0;J<b;J++){const W=f+J+K*Z,B=f+J+K*(Z+1),L=f+(J+1)+K*(Z+1),F=f+(J+1)+K*Z;c.push(W,B,F),c.push(B,L,F),D+=6}a.addGroup(p,D,S),p+=D,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ve(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Mr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ln(i){const e={};for(let t=0;t<i.length;t++){const n=Mr(i[t]);for(const s in n)e[s]=n[s]}return e}function Qm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const e0={clone:Mr,merge:ln};var t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends Jn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=Qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Sd extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vi=new N,Th=new Ze,Ah=new Ze;class nn extends Sd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Ah),t.subVectors(Ah,Th)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(so*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Hs=-90,Gs=1;class i0 extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(Hs,Gs,e,t);s.layers=this.layers,this.add(s);const r=new nn(Hs,Gs,e,t);r.layers=this.layers,this.add(r);const o=new nn(Hs,Gs,e,t);o.layers=this.layers,this.add(o);const a=new nn(Hs,Gs,e,t);a.layers=this.layers,this.add(a);const c=new nn(Hs,Gs,e,t);c.layers=this.layers,this.add(c);const l=new nn(Hs,Gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ed extends Ht{constructor(e,t,n,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:mr,super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class s0 extends Es{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ed(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ve(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Zi});r.uniforms.tEquirect.value=t;const o=new re(s,r),a=t.minFilter;return t.minFilter===Fn&&(t.minFilter=Dt),new i0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Ac=new N,r0=new N,o0=new nt;class hs{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ac.subVectors(n,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||o0.getNormalMatrix(e),s=this.coplanarPoint(Ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const os=new fi,jo=new N;class bu{constructor(e=new hs,t=new hs,n=new hs,s=new hs,r=new hs,o=new hs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],v=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-r,f-l,m-p,x-d).normalize(),n[1].setComponents(c+r,f+l,m+p,x+d).normalize(),n[2].setComponents(c+o,f+u,m+g,x+v).normalize(),n[3].setComponents(c-o,f-u,m-g,x-v).normalize(),n[4].setComponents(c-a,f-h,m-_,x-y).normalize(),t===Ti)n[5].setComponents(c+a,f+h,m+_,x+y).normalize();else if(t===Pa)n[5].setComponents(a,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(jo.x=s.normal.x>0?e.max.x:e.min.x,jo.y=s.normal.y>0?e.max.y:e.min.y,jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function a0(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Ni extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,p=[],g=[],_=[],m=[];for(let d=0;d<u;d++){const v=d*f-o;for(let y=0;y<l;y++){const x=y*h-r;g.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){const y=v+l*d,x=v+l*(d+1),R=v+1+l*(d+1),E=v+1+l*d;p.push(y,x,E),p.push(x,R,E)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.widthSegments,e.heightSegments)}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,I0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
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
#endif`,og=`struct PhysicalMaterial {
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
}`,ag=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const a_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,p_=`#if DEPTH_PACKING == 3200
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
}`,m_=`#define DISTANCE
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
}`,g_=`#define DISTANCE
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,M_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,S_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,b_=`#define LAMBERT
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
}`,w_=`#define MATCAP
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
}`,T_=`#define MATCAP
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
}`,A_=`#define NORMAL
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
}`,R_=`#define NORMAL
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
}`,C_=`#define PHONG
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
}`,L_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
}`,D_=`#define TOON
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
}`,N_=`#define TOON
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
}`,U_=`uniform float size;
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
}`,F_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,B_=`uniform vec3 color;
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
}`,k_=`uniform float rotation;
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
}`,z_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:c0,alphahash_pars_fragment:l0,alphamap_fragment:u0,alphamap_pars_fragment:h0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:_0,begin_vertex:x0,beginnormal_vertex:v0,bsdfs:M0,iridescence_fragment:y0,bumpmap_pars_fragment:S0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:T0,color_fragment:A0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:L0,common:P0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:D0,displacementmap_pars_vertex:N0,displacementmap_vertex:U0,emissivemap_fragment:F0,emissivemap_pars_fragment:O0,colorspace_fragment:B0,colorspace_pars_fragment:k0,envmap_fragment:z0,envmap_common_pars_fragment:H0,envmap_pars_fragment:G0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:eg,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:$0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:K0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:J0,lights_pars_begin:Q0,lights_toon_fragment:tg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:og,lights_fragment_begin:ag,lights_fragment_maps:cg,lights_fragment_end:lg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:_g,metalnessmap_fragment:xg,metalnessmap_pars_fragment:vg,morphinstance_vertex:Mg,morphcolor_vertex:yg,morphnormal_vertex:Sg,morphtarget_pars_vertex:Eg,morphtarget_vertex:bg,normal_fragment_begin:wg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ng,opaque_fragment:Ug,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:kg,dithering_pars_fragment:zg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:$g,skinning_vertex:jg,skinnormal_vertex:Kg,specularmap_fragment:Zg,specularmap_pars_fragment:Jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:e_,transmission_fragment:t_,transmission_pars_fragment:n_,uv_pars_fragment:i_,uv_pars_vertex:s_,uv_vertex:r_,worldpos_vertex:o_,background_vert:a_,background_frag:c_,backgroundCube_vert:l_,backgroundCube_frag:u_,cube_vert:h_,cube_frag:f_,depth_vert:d_,depth_frag:p_,distanceRGBA_vert:m_,distanceRGBA_frag:g_,equirect_vert:__,equirect_frag:x_,linedashed_vert:v_,linedashed_frag:M_,meshbasic_vert:y_,meshbasic_frag:S_,meshlambert_vert:E_,meshlambert_frag:b_,meshmatcap_vert:w_,meshmatcap_frag:T_,meshnormal_vert:A_,meshnormal_frag:R_,meshphong_vert:C_,meshphong_frag:L_,meshphysical_vert:P_,meshphysical_frag:I_,meshtoon_vert:D_,meshtoon_frag:N_,points_vert:U_,points_frag:F_,shadow_vert:O_,shadow_frag:B_,sprite_vert:k_,sprite_frag:z_},Se={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},si={basic:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ge(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:ln([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:ln([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new ge(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:ln([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:ln([Se.points,Se.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:ln([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:ln([Se.common,Se.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:ln([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:ln([Se.sprite,Se.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:ln([Se.common,Se.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:ln([Se.lights,Se.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};si.physical={uniforms:ln([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Ko={r:0,b:0,g:0},as=new li,H_=new De;function G_(i,e,t,n,s,r,o){const a=new ge(0);let c=r===!0?0:1,l,u,h=null,f=0,p=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function _(v){let y=!1;const x=g(v);x===null?d(a,c):x&&x.isColor&&(d(x,1),y=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===Wa)?(u===void 0&&(u=new re(new ve(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Mr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),as.copy(y.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(H_.makeRotationFromEuler(as)),u.material.toneMapped=ct.getTransfer(x.colorSpace)!==Mt,(h!==x||f!==x.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new re(new Ni(2,2),new Qn({name:"BackgroundMaterial",uniforms:Mr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ct.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,y){v.getRGB(Ko,yd(i)),n.buffers.color.setClear(Ko.r,Ko.g,Ko.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(a,c)},render:_,addToRenderList:m}}function V_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(M,P,I,U,z){let K=!1;const j=h(U,I,P);r!==j&&(r=j,l(r.object)),K=p(M,U,I,z),K&&g(M,U,I,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(M,P,I,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,P,I){const U=I.wireframe===!0;let z=n[M.id];z===void 0&&(z={},n[M.id]=z);let K=z[P.id];K===void 0&&(K={},z[P.id]=K);let j=K[U];return j===void 0&&(j=f(c()),K[U]=j),j}function f(M){const P=[],I=[],U=[];for(let z=0;z<t;z++)P[z]=0,I[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:U,object:M,attributes:{},index:null}}function p(M,P,I,U){const z=r.attributes,K=P.attributes;let j=0;const ne=I.getAttributes();for(const D in ne)if(ne[D].location>=0){const Z=z[D];let J=K[D];if(J===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),Z===void 0||Z.attribute!==J||J&&Z.data!==J.data)return!0;j++}return r.attributesNum!==j||r.index!==U}function g(M,P,I,U){const z={},K=P.attributes;let j=0;const ne=I.getAttributes();for(const D in ne)if(ne[D].location>=0){let Z=K[D];Z===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor));const J={};J.attribute=Z,Z&&Z.data&&(J.data=Z.data),z[D]=J,j++}r.attributes=z,r.attributesNum=j,r.index=U}function _(){const M=r.newAttributes;for(let P=0,I=M.length;P<I;P++)M[P]=0}function m(M){d(M,0)}function d(M,P){const I=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;I[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),z[M]!==P&&(i.vertexAttribDivisor(M,P),z[M]=P)}function v(){const M=r.newAttributes,P=r.enabledAttributes;for(let I=0,U=P.length;I<U;I++)P[I]!==M[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function y(M,P,I,U,z,K,j){j===!0?i.vertexAttribIPointer(M,P,I,z,K):i.vertexAttribPointer(M,P,I,U,z,K)}function x(M,P,I,U){_();const z=U.attributes,K=I.getAttributes(),j=P.defaultAttributeValues;for(const ne in K){const D=K[ne];if(D.location>=0){let O=z[ne];if(O===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(O=M.instanceColor)),O!==void 0){const Z=O.normalized,J=O.itemSize,W=e.get(O);if(W===void 0)continue;const B=W.buffer,L=W.type,F=W.bytesPerElement,Q=L===i.INT||L===i.UNSIGNED_INT||O.gpuType===mu;if(O.isInterleavedBufferAttribute){const ee=O.data,ce=ee.stride,le=O.offset;if(ee.isInstancedInterleavedBuffer){for(let Ee=0;Ee<D.locationSize;Ee++)d(D.location+Ee,ee.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ee=0;Ee<D.locationSize;Ee++)m(D.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Ee=0;Ee<D.locationSize;Ee++)y(D.location+Ee,J/D.locationSize,L,Z,ce*F,(le+J/D.locationSize*Ee)*F,Q)}else{if(O.isInstancedBufferAttribute){for(let ee=0;ee<D.locationSize;ee++)d(D.location+ee,O.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ee=0;ee<D.locationSize;ee++)m(D.location+ee);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ee=0;ee<D.locationSize;ee++)y(D.location+ee,J/D.locationSize,L,Z,J*F,J/D.locationSize*ee*F,Q)}}else if(j!==void 0){const Z=j[ne];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(D.location,Z);break;case 3:i.vertexAttrib3fv(D.location,Z);break;case 4:i.vertexAttrib4fv(D.location,Z);break;default:i.vertexAttrib1fv(D.location,Z)}}}}v()}function R(){A();for(const M in n){const P=n[M];for(const I in P){const U=P[I];for(const z in U)u(U[z].object),delete U[z];delete P[I]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const I in P){const U=P[I];for(const z in U)u(U[z].object),delete U[z];delete P[I]}delete n[M.id]}function b(M){for(const P in n){const I=n[P];if(I[M.id]===void 0)continue;const U=I[M.id];for(const z in U)u(U[z].object),delete U[z];delete I[M.id]}}function A(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function W_(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function c(l,u,h,f){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function X_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==On&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===bo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Ii&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Kn&&!A)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:R,maxSamples:E}}function q_(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new hs,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const v=r?0:n,y=v*4;let x=d.clippingState||null;c.value=x,x=u(g,f,y,p);for(let R=0;R!==y;++R)x[R]=t[R];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const d=p+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,x=p;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Y_(i){let e=new WeakMap;function t(o,a){return a===fl?o.mapping=mr:a===dl&&(o.mapping=gr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===fl||a===dl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new s0(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class wu extends Sd{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const tr=4,Rh=[.125,.215,.35,.446,.526,.582],ps=20,Rc=new wu,Ch=new ge;let Cc=null,Lc=0,Pc=0,Ic=!1;const fs=(1+Math.sqrt(5))/2,Vs=1/fs,Lh=[new N(-fs,Vs,0),new N(fs,Vs,0),new N(-Vs,0,fs),new N(Vs,0,fs),new N(0,fs,-Vs),new N(0,fs,Vs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Gl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Cc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cc,Lc,Pc),this._renderer.xr.enabled=Ic,e.scissorTest=!1,Zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:bo,format:On,colorSpace:dn,depthBuffer:!1},s=Ph(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ph(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$_(r)),this._blurMaterial=j_(r,e,t)}return s}_compileMaterial(e){const t=new re(this._lodPlanes[0],e);this._renderer.compile(t,Rc)}_sceneToCubeUV(e,t,n,s){const a=new nn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Ch),u.toneMapping=Ji,u.autoClear=!1;const p=new Nt({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new re(new ve,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Ch),_=!0);for(let d=0;d<6;d++){const v=d%3;v===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):v===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const y=this._cubeSize;Zo(s,v*y,d>2?y:0,y,y),u.setRenderTarget(s),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===mr||e.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Zo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Rc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lh[(s-r-1)%Lh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new re(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ps-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):ps;m>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ps}`);const d=[];let v=0;for(let b=0;b<ps;++b){const A=b/_,S=Math.exp(-A*A/2);d.push(S),b===0?v+=S:b<m&&(v+=2*S)}for(let b=0;b<d.length;b++)d[b]=d[b]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const x=this._sizeLods[s],R=3*x*(s>y-tr?s-y+tr:0),E=4*(this._cubeSize-x);Zo(t,R,E,3*x,2*x),c.setRenderTarget(t),c.render(h,Rc)}}function $_(i){const e=[],t=[],n=[];let s=i;const r=i-tr+1+Rh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-tr?c=Rh[o-i+tr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,d=1,v=new Float32Array(_*g*p),y=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let E=0;E<p;E++){const b=E%3*2/3-1,A=E>2?0:-1,S=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];v.set(S,_*g*E),y.set(f,m*g*E);const M=[E,E,E,E,E,E];x.set(M,d*g*E)}const R=new bt;R.setAttribute("position",new kt(v,_)),R.setAttribute("uv",new kt(y,m)),R.setAttribute("faceIndex",new kt(x,d)),e.push(R),s>tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ph(i,e,t){const n=new Es(i,e,t);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function j_(i,e,t){const n=new Float32Array(ps),s=new N(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Ih(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Dh(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Tu(){return`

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
	`}function K_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===fl||c===dl,u=c===mr||c===gr;if(l||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Gl(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Gl(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Z_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function J_(i,e,t,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)e.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const _=p[g];for(let m=0,d=_.length;m<d;m++)e.update(_[m],i.ARRAY_BUFFER)}}function l(h){const f=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let y=0,x=v.length;y<x;y+=3){const R=v[y+0],E=v[y+1],b=v[y+2];f.push(R,E,E,b,b,R)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const R=y+0,E=y+1,b=y+2;f.push(R,E,E,b,b,R)}}else return;const m=new(md(f)?Md:vd)(f,1);m.version=_;const d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){const f=r.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Q_(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function h(f,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let v=0;v<g;v++)d+=p[v]*_[v];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ex(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function tx(i,e,t){const n=new WeakMap,s=new pt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var p=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let R=a.attributes.position.count*x,E=1;R>e.maxTextureSize&&(E=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const b=new Float32Array(R*E*4*h),A=new _d(b,R,E,h);A.type=Kn,A.needsUpdate=!0;const S=x*4;for(let P=0;P<h;P++){const I=d[P],U=v[P],z=y[P],K=R*E*4*P;for(let j=0;j<I.count;j++){const ne=j*S;g===!0&&(s.fromBufferAttribute(I,j),b[K+ne+0]=s.x,b[K+ne+1]=s.y,b[K+ne+2]=s.z,b[K+ne+3]=0),_===!0&&(s.fromBufferAttribute(U,j),b[K+ne+4]=s.x,b[K+ne+5]=s.y,b[K+ne+6]=s.z,b[K+ne+7]=0),m===!0&&(s.fromBufferAttribute(z,j),b[K+ne+8]=s.x,b[K+ne+9]=s.y,b[K+ne+10]=s.z,b[K+ne+11]=z.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new Ze(R,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function nx(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class wd extends Ht{constructor(e,t,n,s,r,o,a,c,l,u=or){if(u!==or&&u!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===or&&(n=Ss),n===void 0&&u===xr&&(n=_r),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:fn,this.minFilter=c!==void 0?c:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Td=new Ht,Nh=new wd(1,1),Ad=new _d,Rd=new Gm,Cd=new Ed,Uh=[],Fh=[],Oh=new Float32Array(16),Bh=new Float32Array(9),kh=new Float32Array(4);function Tr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qa(i,e){let t=Fh[e];t===void 0&&(t=new Int32Array(e),Fh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ix(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function ox(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function ax(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;kh.set(n),i.uniformMatrix2fv(this.addr,!1,kh),Vt(t,n)}}function cx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),Vt(t,n)}}function lx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Oh.set(n),i.uniformMatrix4fv(this.addr,!1,Oh),Vt(t,n)}}function ux(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function px(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function gx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function _x(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function xx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nh.compareFunction=pd,r=Nh):r=Td,t.setTexture2D(e||r,s)}function vx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rd,s)}function Mx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cd,s)}function yx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ad,s)}function Sx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ox;case 35674:return ax;case 35675:return cx;case 35676:return lx;case 5124:case 35670:return ux;case 35667:case 35671:return hx;case 35668:case 35672:return fx;case 35669:case 35673:return dx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return yx}}function Ex(i,e){i.uniform1fv(this.addr,e)}function bx(i,e){const t=Tr(e,this.size,2);i.uniform2fv(this.addr,t)}function wx(i,e){const t=Tr(e,this.size,3);i.uniform3fv(this.addr,t)}function Tx(i,e){const t=Tr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ax(i,e){const t=Tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rx(i,e){const t=Tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cx(i,e){const t=Tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lx(i,e){i.uniform1iv(this.addr,e)}function Px(i,e){i.uniform2iv(this.addr,e)}function Ix(i,e){i.uniform3iv(this.addr,e)}function Dx(i,e){i.uniform4iv(this.addr,e)}function Nx(i,e){i.uniform1uiv(this.addr,e)}function Ux(i,e){i.uniform2uiv(this.addr,e)}function Fx(i,e){i.uniform3uiv(this.addr,e)}function Ox(i,e){i.uniform4uiv(this.addr,e)}function Bx(i,e,t){const n=this.cache,s=e.length,r=qa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Td,r[o])}function kx(i,e,t){const n=this.cache,s=e.length,r=qa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rd,r[o])}function zx(i,e,t){const n=this.cache,s=e.length,r=qa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cd,r[o])}function Hx(i,e,t){const n=this.cache,s=e.length,r=qa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ad,r[o])}function Gx(i){switch(i){case 5126:return Ex;case 35664:return bx;case 35665:return wx;case 35666:return Tx;case 35674:return Ax;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Lx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Hx}}class Vx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sx(t.type)}}class Wx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gx(t.type)}}class Xx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Dc=/(\w+)(\])?(\[|\.)?/g;function zh(i,e){i.seq.push(e),i.map[e.id]=e}function qx(i,e,t){const n=i.name,s=n.length;for(Dc.lastIndex=0;;){const r=Dc.exec(n),o=Dc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){zh(t,l===void 0?new Vx(a,i,e):new Wx(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Xx(a),zh(t,h)),t=h}}}class Ta{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);qx(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Hh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Yx=37297;let $x=0;function jx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Gh=new nt;function Kx(i){ct._getMatrix(Gh,ct.workingColorSpace,i);const e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Xa:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+jx(i.getShaderSource(e),o)}else return s}function Zx(i,e){const t=Kx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jx(i,e){let t;switch(e){case Qp:t="Linear";break;case em:t="Reinhard";break;case tm:t="Cineon";break;case ed:t="ACESFilmic";break;case im:t="AgX";break;case sm:t="Neutral";break;case nm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jo=new N;function Qx(){ct.getLuminanceCoefficients(Jo);const i=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function tv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Jr(i){return i!==""}function Wh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(iv,rv)}const sv=new Map;function rv(i,e){let t=st[e];if(t===void 0){const n=sv.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vl(t)}const ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(i){return i.replace(ov,av)}function av(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function lv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case gr:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gr:e="ENVMAP_MODE_REFRACTION";break}return e}function hv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qf:e="ENVMAP_BLENDING_MULTIPLY";break;case Zp:e="ENVMAP_BLENDING_MIX";break;case Jp:e="ENVMAP_BLENDING_ADD";break}return e}function fv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function dv(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=cv(t),l=lv(t),u=uv(t),h=hv(t),f=fv(t),p=ev(t),g=tv(r),_=s.createProgram();let m,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Jr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Jr).join(`
`),d.length>0&&(d+=`
`)):(m=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),d=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?st.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Zx("linearToOutputTexel",t.outputColorSpace),Qx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jr).join(`
`)),o=Vl(o),o=Wh(o,t),o=Xh(o,t),a=Vl(a),a=Wh(a,t),a=Xh(a,t),o=qh(o),a=qh(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=v+m+o,x=v+d+a,R=Hh(s,s.VERTEX_SHADER,y),E=Hh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,R),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(P){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(R).trim(),z=s.getShaderInfoLog(E).trim();let K=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,E);else{const ne=Vh(s,R,"vertex"),D=Vh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+ne+`
`+D)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||z==="")&&(j=!1);j&&(P.diagnostics={runnable:K,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:d}})}s.deleteShader(R),s.deleteShader(E),A=new Ta(s,_),S=nv(s,_)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Yx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$x++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}let pv=0;class mv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new gv(e),t.set(e,n)),n}}class gv{constructor(e){this.id=pv++,this.code=e,this.usedTimes=0}}function _v(i,e,t,n,s,r,o){const a=new Eu,c=new mv,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,I,U){const z=I.fog,K=U.geometry,j=S.isMeshStandardMaterial?I.environment:null,ne=(S.isMeshStandardMaterial?t:e).get(S.envMap||j),D=ne&&ne.mapping===Wa?ne.image.height:null,O=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const Z=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,J=Z!==void 0?Z.length:0;let W=0;K.morphAttributes.position!==void 0&&(W=1),K.morphAttributes.normal!==void 0&&(W=2),K.morphAttributes.color!==void 0&&(W=3);let B,L,F,Q;if(O){const pe=si[O];B=pe.vertexShader,L=pe.fragmentShader}else B=S.vertexShader,L=S.fragmentShader,c.update(S),F=c.getVertexShaderID(S),Q=c.getFragmentShaderID(S);const ee=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),le=U.isInstancedMesh===!0,Ee=U.isBatchedMesh===!0,Xe=!!S.map,Ue=!!S.matcap,Ye=!!ne,V=!!S.aoMap,_e=!!S.lightMap,xe=!!S.bumpMap,Fe=!!S.normalMap,be=!!S.displacementMap,qe=!!S.emissiveMap,Le=!!S.metalnessMap,C=!!S.roughnessMap,w=S.anisotropy>0,Y=S.clearcoat>0,k=S.dispersion>0,H=S.iridescence>0,$=S.sheen>0,ue=S.transmission>0,he=w&&!!S.anisotropyMap,fe=Y&&!!S.clearcoatMap,Oe=Y&&!!S.clearcoatNormalMap,ae=Y&&!!S.clearcoatRoughnessMap,ye=H&&!!S.iridescenceMap,Re=H&&!!S.iridescenceThicknessMap,Be=$&&!!S.sheenColorMap,Ie=$&&!!S.sheenRoughnessMap,je=!!S.specularMap,Ne=!!S.specularColorMap,vt=!!S.specularIntensityMap,G=ue&&!!S.transmissionMap,we=ue&&!!S.thicknessMap,se=!!S.gradientMap,oe=!!S.alphaMap,Te=S.alphaTest>0,Ae=!!S.alphaHash,et=!!S.extensions;let Lt=Ji;S.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Lt=i.toneMapping);const $e={shaderID:O,shaderType:S.type,shaderName:S.name,vertexShader:B,fragmentShader:L,defines:S.defines,customVertexShaderID:F,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ee,batchingColor:Ee&&U._colorsTexture!==null,instancing:le,instancingColor:le&&U.instanceColor!==null,instancingMorph:le&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:dn,alphaToCoverage:!!S.alphaToCoverage,map:Xe,matcap:Ue,envMap:Ye,envMapMode:Ye&&ne.mapping,envMapCubeUVHeight:D,aoMap:V,lightMap:_e,bumpMap:xe,normalMap:Fe,displacementMap:f&&be,emissiveMap:qe,normalMapObjectSpace:Fe&&S.normalMapType===um,normalMapTangentSpace:Fe&&S.normalMapType===dd,metalnessMap:Le,roughnessMap:C,anisotropy:w,anisotropyMap:he,clearcoat:Y,clearcoatMap:fe,clearcoatNormalMap:Oe,clearcoatRoughnessMap:ae,dispersion:k,iridescence:H,iridescenceMap:ye,iridescenceThicknessMap:Re,sheen:$,sheenColorMap:Be,sheenRoughnessMap:Ie,specularMap:je,specularColorMap:Ne,specularIntensityMap:vt,transmission:ue,transmissionMap:G,thicknessMap:we,gradientMap:se,opaque:S.transparent===!1&&S.blending===rr&&S.alphaToCoverage===!1,alphaMap:oe,alphaTest:Te,alphaHash:Ae,combine:S.combine,mapUv:Xe&&_(S.map.channel),aoMapUv:V&&_(S.aoMap.channel),lightMapUv:_e&&_(S.lightMap.channel),bumpMapUv:xe&&_(S.bumpMap.channel),normalMapUv:Fe&&_(S.normalMap.channel),displacementMapUv:be&&_(S.displacementMap.channel),emissiveMapUv:qe&&_(S.emissiveMap.channel),metalnessMapUv:Le&&_(S.metalnessMap.channel),roughnessMapUv:C&&_(S.roughnessMap.channel),anisotropyMapUv:he&&_(S.anisotropyMap.channel),clearcoatMapUv:fe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&_(S.sheenRoughnessMap.channel),specularMapUv:je&&_(S.specularMap.channel),specularColorMapUv:Ne&&_(S.specularColorMap.channel),specularIntensityMapUv:vt&&_(S.specularIntensityMap.channel),transmissionMapUv:G&&_(S.transmissionMap.channel),thicknessMapUv:we&&_(S.thicknessMap.channel),alphaMapUv:oe&&_(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Fe||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!K.attributes.uv&&(Xe||oe),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ce,skinning:U.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:W,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:Xe&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===Mt,decodeVideoTextureEmissive:qe&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===Mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===wn,flipSided:S.side===Yt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:et&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&S.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function d(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const M=g[S.type];let P;if(M){const I=si[M];P=e0.clone(I.uniforms)}else P=S.uniforms;return P}function R(S,M){let P;for(let I=0,U=u.length;I<U;I++){const z=u[I];if(z.cacheKey===M){P=z,++P.usedTimes;break}}return P===void 0&&(P=new dv(i,M,S,r),u.push(P)),P}function E(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function b(S){c.remove(S)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:R,releaseProgram:E,releaseShaderCache:b,programs:u,dispose:A}}function xv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,p,g,_,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=m),e++,d}function a(h,f,p,g,_,m){const d=o(h,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(h,f,p,g,_,m){const d=o(h,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||vv),n.length>1&&n.sort(f||$h),s.length>1&&s.sort(f||$h)}function u(){for(let h=e,f=i.length;h<f;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Mv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new jh,i.set(n,[o])):s>=r.length?(o=new jh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function yv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new ge};break;case"SpotLight":t={position:new N,direction:new N,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Sv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ev=0;function bv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wv(i){const e=new yv,t=Sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,r=new De,o=new De;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,v=0,y=0,x=0,R=0,E=0,b=0;l.sort(bv);for(let S=0,M=l.length;S<M;S++){const P=l[S],I=P.color,U=P.intensity,z=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=I.r*U,h+=I.g*U,f+=I.b*U;else if(P.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(P.sh.coefficients[j],U);b++}else if(P.isDirectionalLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ne=P.shadow,D=t.get(P);D.shadowIntensity=ne.intensity,D.shadowBias=ne.bias,D.shadowNormalBias=ne.normalBias,D.shadowRadius=ne.radius,D.shadowMapSize=ne.mapSize,n.directionalShadow[p]=D,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=P.shadow.matrix,v++}n.directional[p]=j,p++}else if(P.isSpotLight){const j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(I).multiplyScalar(U),j.distance=z,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,n.spot[_]=j;const ne=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,ne.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=ne.matrix,P.castShadow){const D=t.get(P);D.shadowIntensity=ne.intensity,D.shadowBias=ne.bias,D.shadowNormalBias=ne.normalBias,D.shadowRadius=ne.radius,D.shadowMapSize=ne.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=K,x++}_++}else if(P.isRectAreaLight){const j=e.get(P);j.color.copy(I).multiplyScalar(U),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=j,m++}else if(P.isPointLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){const ne=P.shadow,D=t.get(P);D.shadowIntensity=ne.intensity,D.shadowBias=ne.bias,D.shadowNormalBias=ne.normalBias,D.shadowRadius=ne.radius,D.shadowMapSize=ne.mapSize,D.shadowCameraNear=ne.camera.near,D.shadowCameraFar=ne.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=j,g++}else if(P.isHemisphereLight){const j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(U),j.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[d]=j,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==x||A.numSpotMaps!==R||A.numLightProbes!==b)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=x,A.numSpotMaps=R,A.numLightProbes=b,n.version=Ev++)}function c(l,u){let h=0,f=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){const y=l[d];if(y.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(y.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Kh(i){const e=new wv(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Tv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Kh(i),e.set(s,[a])):r>=o.length?(a=new Kh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Av extends Jn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rv extends Jn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
}`;function Pv(i,e,t){let n=new bu;const s=new Ze,r=new Ze,o=new pt,a=new Av({depthPacking:lm}),c=new Rv,l={},u=t.maxTextureSize,h={[Pi]:Yt,[Yt]:Pi,[wn]:wn},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Cv,fragmentShader:Lv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new bt;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pu;let d=this.type;this.render=function(E,b,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Zi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=d!==Si&&this.type===Si,z=d===Si&&this.type!==Si;for(let K=0,j=E.length;K<j;K++){const ne=E[K],D=ne.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const O=D.getFrameExtents();if(s.multiply(O),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,D.mapSize.y=r.y)),D.map===null||U===!0||z===!0){const J=this.type!==Si?{minFilter:fn,magFilter:fn}:{};D.map!==null&&D.map.dispose(),D.map=new Es(s.x,s.y,J),D.map.texture.name=ne.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();const Z=D.getViewportCount();for(let J=0;J<Z;J++){const W=D.getViewport(J);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),I.viewport(o),D.updateMatrices(ne,J),n=D.getFrustum(),x(b,A,D.camera,ne,this.type)}D.isPointLightShadow!==!0&&this.type===Si&&v(D,A),D.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,P)};function v(E,b){const A=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Es(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,A,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,A,p,_,null)}function y(E,b,A,S){let M=null;const P=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)M=P;else if(M=A.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const I=M.uuid,U=b.uuid;let z=l[I];z===void 0&&(z={},l[I]=z);let K=z[U];K===void 0&&(K=M.clone(),z[U]=K,b.addEventListener("dispose",R)),M=K}if(M.visible=b.visible,M.wireframe=b.wireframe,S===Si?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:h[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=i.properties.get(M);I.light=A}return M}function x(E,b,A,S,M){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Si)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const U=e.update(E),z=E.material;if(Array.isArray(z)){const K=U.groups;for(let j=0,ne=K.length;j<ne;j++){const D=K[j],O=z[D.materialIndex];if(O&&O.visible){const Z=y(E,O,S,M);E.onBeforeShadow(i,E,b,A,U,Z,D),i.renderBufferDirect(A,null,U,Z,E,D),E.onAfterShadow(i,E,b,A,U,Z,D)}}}else if(z.visible){const K=y(E,z,S,M);E.onBeforeShadow(i,E,b,A,U,K,null),i.renderBufferDirect(A,null,U,K,E,null),E.onAfterShadow(i,E,b,A,U,K,null)}}const I=E.children;for(let U=0,z=I.length;U<z;U++)x(I[U],b,A,S,M)}function R(E){E.target.removeEventListener("dispose",R);for(const A in l){const S=l[A],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Iv={[rl]:ol,[al]:ul,[cl]:hl,[pr]:ll,[ol]:rl,[ul]:al,[hl]:cl,[ll]:pr};function Dv(i,e){function t(){let G=!1;const we=new pt;let se=null;const oe=new pt(0,0,0,0);return{setMask:function(Te){se!==Te&&!G&&(i.colorMask(Te,Te,Te,Te),se=Te)},setLocked:function(Te){G=Te},setClear:function(Te,Ae,et,Lt,$e){$e===!0&&(Te*=Lt,Ae*=Lt,et*=Lt),we.set(Te,Ae,et,Lt),oe.equals(we)===!1&&(i.clearColor(Te,Ae,et,Lt),oe.copy(we))},reset:function(){G=!1,se=null,oe.set(-1,0,0,0)}}}function n(){let G=!1,we=!1,se=null,oe=null,Te=null;return{setReversed:function(Ae){if(we!==Ae){const et=e.get("EXT_clip_control");we?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const Lt=Te;Te=null,this.setClear(Lt)}we=Ae},getReversed:function(){return we},setTest:function(Ae){Ae?ee(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(Ae){se!==Ae&&!G&&(i.depthMask(Ae),se=Ae)},setFunc:function(Ae){if(we&&(Ae=Iv[Ae]),oe!==Ae){switch(Ae){case rl:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=Ae}},setLocked:function(Ae){G=Ae},setClear:function(Ae){Te!==Ae&&(we&&(Ae=1-Ae),i.clearDepth(Ae),Te=Ae)},reset:function(){G=!1,se=null,oe=null,Te=null,we=!1}}}function s(){let G=!1,we=null,se=null,oe=null,Te=null,Ae=null,et=null,Lt=null,$e=null;return{setTest:function(pe){G||(pe?ee(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(pe){we!==pe&&!G&&(i.stencilMask(pe),we=pe)},setFunc:function(pe,Me,lt){(se!==pe||oe!==Me||Te!==lt)&&(i.stencilFunc(pe,Me,lt),se=pe,oe=Me,Te=lt)},setOp:function(pe,Me,lt){(Ae!==pe||et!==Me||Lt!==lt)&&(i.stencilOp(pe,Me,lt),Ae=pe,et=Me,Lt=lt)},setLocked:function(pe){G=pe},setClear:function(pe){$e!==pe&&(i.clearStencil(pe),$e=pe)},reset:function(){G=!1,we=null,se=null,oe=null,Te=null,Ae=null,et=null,Lt=null,$e=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,v=null,y=null,x=null,R=null,E=null,b=new ge(0,0,0),A=0,S=!1,M=null,P=null,I=null,U=null,z=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,ne=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(D)[1]),j=ne>=1):D.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),j=ne>=2);let O=null,Z={};const J=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),B=new pt().fromArray(J),L=new pt().fromArray(W);function F(G,we,se,oe){const Te=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(G,Ae),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<se;et++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(we+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Ae}const Q={};Q[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(pr),xe(!1),Fe(Ju),ee(i.CULL_FACE),V(Zi);function ee(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function ce(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function le(G,we){return h[G]!==we?(i.bindFramebuffer(G,we),h[G]=we,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=we),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=we),!0):!1}function Ee(G,we){let se=p,oe=!1;if(G){se=f.get(we),se===void 0&&(se=[],f.set(we,se));const Te=G.textures;if(se.length!==Te.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,et=Te.length;Ae<et;Ae++)se[Ae]=i.COLOR_ATTACHMENT0+Ae;se.length=Te.length,oe=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,oe=!0);oe&&i.drawBuffers(se)}function Xe(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const Ue={[ds]:i.FUNC_ADD,[Np]:i.FUNC_SUBTRACT,[Up]:i.FUNC_REVERSE_SUBTRACT};Ue[Fp]=i.MIN,Ue[Op]=i.MAX;const Ye={[Bp]:i.ZERO,[kp]:i.ONE,[zp]:i.SRC_COLOR,[il]:i.SRC_ALPHA,[qp]:i.SRC_ALPHA_SATURATE,[Wp]:i.DST_COLOR,[Gp]:i.DST_ALPHA,[Hp]:i.ONE_MINUS_SRC_COLOR,[sl]:i.ONE_MINUS_SRC_ALPHA,[Xp]:i.ONE_MINUS_DST_COLOR,[Vp]:i.ONE_MINUS_DST_ALPHA,[Yp]:i.CONSTANT_COLOR,[$p]:i.ONE_MINUS_CONSTANT_COLOR,[jp]:i.CONSTANT_ALPHA,[Kp]:i.ONE_MINUS_CONSTANT_ALPHA};function V(G,we,se,oe,Te,Ae,et,Lt,$e,pe){if(G===Zi){_===!0&&(ce(i.BLEND),_=!1);return}if(_===!1&&(ee(i.BLEND),_=!0),G!==Dp){if(G!==m||pe!==S){if((d!==ds||x!==ds)&&(i.blendEquation(i.FUNC_ADD),d=ds,x=ds),pe)switch(G){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFunc(i.ONE,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,y=null,R=null,E=null,b.set(0,0,0),A=0,m=G,S=pe}return}Te=Te||we,Ae=Ae||se,et=et||oe,(we!==d||Te!==x)&&(i.blendEquationSeparate(Ue[we],Ue[Te]),d=we,x=Te),(se!==v||oe!==y||Ae!==R||et!==E)&&(i.blendFuncSeparate(Ye[se],Ye[oe],Ye[Ae],Ye[et]),v=se,y=oe,R=Ae,E=et),(Lt.equals(b)===!1||$e!==A)&&(i.blendColor(Lt.r,Lt.g,Lt.b,$e),b.copy(Lt),A=$e),m=G,S=!1}function _e(G,we){G.side===wn?ce(i.CULL_FACE):ee(i.CULL_FACE);let se=G.side===Yt;we&&(se=!se),xe(se),G.blending===rr&&G.transparent===!1?V(Zi):V(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const oe=G.stencilWrite;a.setTest(oe),oe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),qe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(G){M!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),M=G)}function Fe(G){G!==Pp?(ee(i.CULL_FACE),G!==P&&(G===Ju?i.cullFace(i.BACK):G===Ip?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),P=G}function be(G){G!==I&&(j&&i.lineWidth(G),I=G)}function qe(G,we,se){G?(ee(i.POLYGON_OFFSET_FILL),(U!==we||z!==se)&&(i.polygonOffset(we,se),U=we,z=se)):ce(i.POLYGON_OFFSET_FILL)}function Le(G){G?ee(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function C(G){G===void 0&&(G=i.TEXTURE0+K-1),O!==G&&(i.activeTexture(G),O=G)}function w(G,we,se){se===void 0&&(O===null?se=i.TEXTURE0+K-1:se=O);let oe=Z[se];oe===void 0&&(oe={type:void 0,texture:void 0},Z[se]=oe),(oe.type!==G||oe.texture!==we)&&(O!==se&&(i.activeTexture(se),O=se),i.bindTexture(G,we||Q[G]),oe.type=G,oe.texture=we)}function Y(){const G=Z[O];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function k(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function H(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Oe(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(G){B.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),B.copy(G))}function Ie(G){L.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),L.copy(G))}function je(G,we){let se=l.get(we);se===void 0&&(se=new WeakMap,l.set(we,se));let oe=se.get(G);oe===void 0&&(oe=i.getUniformBlockIndex(we,G.name),se.set(G,oe))}function Ne(G,we){const oe=l.get(we).get(G);c.get(we)!==oe&&(i.uniformBlockBinding(we,oe,G.__bindingPointIndex),c.set(we,oe))}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},O=null,Z={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,v=null,y=null,x=null,R=null,E=null,b=new ge(0,0,0),A=0,S=!1,M=null,P=null,I=null,U=null,z=null,B.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:ce,bindFramebuffer:le,drawBuffers:Ee,useProgram:Xe,setBlending:V,setMaterial:_e,setFlipSided:xe,setCullFace:Fe,setLineWidth:be,setPolygonOffset:qe,setScissorTest:Le,activeTexture:C,bindTexture:w,unbindTexture:Y,compressedTexImage2D:k,compressedTexImage3D:H,texImage2D:ye,texImage3D:Re,updateUBOMapping:je,uniformBlockBinding:Ne,texStorage2D:Oe,texStorage3D:ae,texSubImage2D:$,texSubImage3D:ue,compressedTexSubImage2D:he,compressedTexSubImage3D:fe,scissor:Be,viewport:Ie,reset:vt}}function Zh(i,e,t,n){const s=Nv(n);switch(t){case od:return i*e;case cd:return i*e;case ld:return i*e*2;case xu:return i*e/s.components*s.byteLength;case vu:return i*e/s.components*s.byteLength;case ud:return i*e*2/s.components*s.byteLength;case Mu:return i*e*2/s.components*s.byteLength;case ad:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case yu:return i*e*4/s.components*s.byteLength;case ya:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case _l:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case xl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wa:case Ul:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hd:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nv(i){switch(i){case Ii:case id:return{byteLength:1,components:1};case go:case sd:case bo:return{byteLength:2,components:1};case gu:case _u:return{byteLength:2,components:4};case Ss:case mu:case Kn:return{byteLength:4,components:1};case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Uv(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ze,u=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return p?new OffscreenCanvas(C,w):vo("canvas")}function _(C,w,Y){let k=1;const H=Le(C);if((H.width>Y||H.height>Y)&&(k=Y/Math.max(H.width,H.height)),k<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(k*H.width),ue=Math.floor(k*H.height);h===void 0&&(h=g($,ue));const he=w?g($,ue):h;return he.width=$,he.height=ue,he.getContext("2d").drawImage(C,0,0,$,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+$+"x"+ue+")."),he}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,w,Y,k,H=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=w;if(w===i.RED&&(Y===i.FLOAT&&($=i.R32F),Y===i.HALF_FLOAT&&($=i.R16F),Y===i.UNSIGNED_BYTE&&($=i.R8)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&($=i.R8UI),Y===i.UNSIGNED_SHORT&&($=i.R16UI),Y===i.UNSIGNED_INT&&($=i.R32UI),Y===i.BYTE&&($=i.R8I),Y===i.SHORT&&($=i.R16I),Y===i.INT&&($=i.R32I)),w===i.RG&&(Y===i.FLOAT&&($=i.RG32F),Y===i.HALF_FLOAT&&($=i.RG16F),Y===i.UNSIGNED_BYTE&&($=i.RG8)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&($=i.RG8UI),Y===i.UNSIGNED_SHORT&&($=i.RG16UI),Y===i.UNSIGNED_INT&&($=i.RG32UI),Y===i.BYTE&&($=i.RG8I),Y===i.SHORT&&($=i.RG16I),Y===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&($=i.RGB8UI),Y===i.UNSIGNED_SHORT&&($=i.RGB16UI),Y===i.UNSIGNED_INT&&($=i.RGB32UI),Y===i.BYTE&&($=i.RGB8I),Y===i.SHORT&&($=i.RGB16I),Y===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&($=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&($=i.RGBA16UI),Y===i.UNSIGNED_INT&&($=i.RGBA32UI),Y===i.BYTE&&($=i.RGBA8I),Y===i.SHORT&&($=i.RGBA16I),Y===i.INT&&($=i.RGBA32I)),w===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),w===i.RGBA){const ue=H?Xa:ct.getTransfer(k);Y===i.FLOAT&&($=i.RGBA32F),Y===i.HALF_FLOAT&&($=i.RGBA16F),Y===i.UNSIGNED_BYTE&&($=ue===Mt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(C,w){let Y;return C?w===null||w===Ss||w===_r?Y=i.DEPTH24_STENCIL8:w===Kn?Y=i.DEPTH32F_STENCIL8:w===go&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ss||w===_r?Y=i.DEPTH_COMPONENT24:w===Kn?Y=i.DEPTH_COMPONENT32F:w===go&&(Y=i.DEPTH_COMPONENT16),Y}function R(C,w){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==Dt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function E(C){const w=C.target;w.removeEventListener("dispose",E),A(w),w.isVideoTexture&&u.delete(w)}function b(C){const w=C.target;w.removeEventListener("dispose",b),M(w)}function A(C){const w=n.get(C);if(w.__webglInit===void 0)return;const Y=C.source,k=f.get(Y);if(k){const H=k[w.__cacheKey];H.usedTimes--,H.usedTimes===0&&S(C),Object.keys(k).length===0&&f.delete(Y)}n.remove(C)}function S(C){const w=n.get(C);i.deleteTexture(w.__webglTexture);const Y=C.source,k=f.get(Y);delete k[w.__cacheKey],o.memory.textures--}function M(C){const w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(w.__webglFramebuffer[k]))for(let H=0;H<w.__webglFramebuffer[k].length;H++)i.deleteFramebuffer(w.__webglFramebuffer[k][H]);else i.deleteFramebuffer(w.__webglFramebuffer[k]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[k])}else{if(Array.isArray(w.__webglFramebuffer))for(let k=0;k<w.__webglFramebuffer.length;k++)i.deleteFramebuffer(w.__webglFramebuffer[k]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let k=0;k<w.__webglColorRenderbuffer.length;k++)w.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[k]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Y=C.textures;for(let k=0,H=Y.length;k<H;k++){const $=n.get(Y[k]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(Y[k])}n.remove(C)}let P=0;function I(){P=0}function U(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function z(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function K(C,w){const Y=n.get(C);if(C.isVideoTexture&&be(C),C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){const k=C.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(Y,C,w);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function j(C,w){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){L(Y,C,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function ne(C,w){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){L(Y,C,w);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function D(C,w){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){F(Y,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}const O={[ci]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},Z={[fn]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[Ma]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},J={[hm]:i.NEVER,[_m]:i.ALWAYS,[fm]:i.LESS,[pd]:i.LEQUAL,[dm]:i.EQUAL,[gm]:i.GEQUAL,[pm]:i.GREATER,[mm]:i.NOTEQUAL};function W(C,w){if(w.type===Kn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Dt||w.magFilter===Ma||w.magFilter===Kr||w.magFilter===Fn||w.minFilter===Dt||w.minFilter===Ma||w.minFilter===Kr||w.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,O[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,O[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,O[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Z[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Z[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===fn||w.minFilter!==Kr&&w.minFilter!==Fn||w.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function B(C,w){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",E));const k=w.source;let H=f.get(k);H===void 0&&(H={},f.set(k,H));const $=z(w);if($!==C.__cacheKey){H[$]===void 0&&(H[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),H[$].usedTimes++;const ue=H[C.__cacheKey];ue!==void 0&&(H[C.__cacheKey].usedTimes--,ue.usedTimes===0&&S(w)),C.__cacheKey=$,C.__webglTexture=H[$].texture}return Y}function L(C,w,Y){let k=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(k=i.TEXTURE_3D);const H=B(C,w),$=w.source;t.bindTexture(k,C.__webglTexture,i.TEXTURE0+Y);const ue=n.get($);if($.version!==ue.__version||H===!0){t.activeTexture(i.TEXTURE0+Y);const he=ct.getPrimaries(ct.workingColorSpace),fe=w.colorSpace===$i?null:ct.getPrimaries(w.colorSpace),Oe=w.colorSpace===$i||he===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ae=_(w.image,!1,s.maxTextureSize);ae=qe(w,ae);const ye=r.convert(w.format,w.colorSpace),Re=r.convert(w.type);let Be=y(w.internalFormat,ye,Re,w.colorSpace,w.isVideoTexture);W(k,w);let Ie;const je=w.mipmaps,Ne=w.isVideoTexture!==!0,vt=ue.__version===void 0||H===!0,G=$.dataReady,we=R(w,ae);if(w.isDepthTexture)Be=x(w.format===xr,w.type),vt&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,Be,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Be,ae.width,ae.height,0,ye,Re,null));else if(w.isDataTexture)if(je.length>0){Ne&&vt&&t.texStorage2D(i.TEXTURE_2D,we,Be,je[0].width,je[0].height);for(let se=0,oe=je.length;se<oe;se++)Ie=je[se],Ne?G&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Ie.width,Ie.height,ye,Re,Ie.data):t.texImage2D(i.TEXTURE_2D,se,Be,Ie.width,Ie.height,0,ye,Re,Ie.data);w.generateMipmaps=!1}else Ne?(vt&&t.texStorage2D(i.TEXTURE_2D,we,Be,ae.width,ae.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,ye,Re,ae.data)):t.texImage2D(i.TEXTURE_2D,0,Be,ae.width,ae.height,0,ye,Re,ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ne&&vt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Be,je[0].width,je[0].height,ae.depth);for(let se=0,oe=je.length;se<oe;se++)if(Ie=je[se],w.format!==On)if(ye!==null)if(Ne){if(G)if(w.layerUpdates.size>0){const Te=Zh(Ie.width,Ie.height,w.format,w.type);for(const Ae of w.layerUpdates){const et=Ie.data.subarray(Ae*Te/Ie.data.BYTES_PER_ELEMENT,(Ae+1)*Te/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ae,Ie.width,Ie.height,1,ye,et)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Ie.width,Ie.height,ae.depth,ye,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Be,Ie.width,Ie.height,ae.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Ie.width,Ie.height,ae.depth,ye,Re,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Be,Ie.width,Ie.height,ae.depth,0,ye,Re,Ie.data)}else{Ne&&vt&&t.texStorage2D(i.TEXTURE_2D,we,Be,je[0].width,je[0].height);for(let se=0,oe=je.length;se<oe;se++)Ie=je[se],w.format!==On?ye!==null?Ne?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Ie.width,Ie.height,ye,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Be,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?G&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Ie.width,Ie.height,ye,Re,Ie.data):t.texImage2D(i.TEXTURE_2D,se,Be,Ie.width,Ie.height,0,ye,Re,Ie.data)}else if(w.isDataArrayTexture)if(Ne){if(vt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Be,ae.width,ae.height,ae.depth),G)if(w.layerUpdates.size>0){const se=Zh(ae.width,ae.height,w.format,w.type);for(const oe of w.layerUpdates){const Te=ae.data.subarray(oe*se/ae.data.BYTES_PER_ELEMENT,(oe+1)*se/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,ae.width,ae.height,1,ye,Re,Te)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,Re,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,ae.width,ae.height,ae.depth,0,ye,Re,ae.data);else if(w.isData3DTexture)Ne?(vt&&t.texStorage3D(i.TEXTURE_3D,we,Be,ae.width,ae.height,ae.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,Re,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Be,ae.width,ae.height,ae.depth,0,ye,Re,ae.data);else if(w.isFramebufferTexture){if(vt)if(Ne)t.texStorage2D(i.TEXTURE_2D,we,Be,ae.width,ae.height);else{let se=ae.width,oe=ae.height;for(let Te=0;Te<we;Te++)t.texImage2D(i.TEXTURE_2D,Te,Be,se,oe,0,ye,Re,null),se>>=1,oe>>=1}}else if(je.length>0){if(Ne&&vt){const se=Le(je[0]);t.texStorage2D(i.TEXTURE_2D,we,Be,se.width,se.height)}for(let se=0,oe=je.length;se<oe;se++)Ie=je[se],Ne?G&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ye,Re,Ie):t.texImage2D(i.TEXTURE_2D,se,Be,ye,Re,Ie);w.generateMipmaps=!1}else if(Ne){if(vt){const se=Le(ae);t.texStorage2D(i.TEXTURE_2D,we,Be,se.width,se.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Re,ae)}else t.texImage2D(i.TEXTURE_2D,0,Be,ye,Re,ae);m(w)&&d(k),ue.__version=$.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function F(C,w,Y){if(w.image.length!==6)return;const k=B(C,w),H=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);const $=n.get(H);if(H.version!==$.__version||k===!0){t.activeTexture(i.TEXTURE0+Y);const ue=ct.getPrimaries(ct.workingColorSpace),he=w.colorSpace===$i?null:ct.getPrimaries(w.colorSpace),fe=w.colorSpace===$i||ue===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Oe=w.isCompressedTexture||w.image[0].isCompressedTexture,ae=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let oe=0;oe<6;oe++)!Oe&&!ae?ye[oe]=_(w.image[oe],!0,s.maxCubemapSize):ye[oe]=ae?w.image[oe].image:w.image[oe],ye[oe]=qe(w,ye[oe]);const Re=ye[0],Be=r.convert(w.format,w.colorSpace),Ie=r.convert(w.type),je=y(w.internalFormat,Be,Ie,w.colorSpace),Ne=w.isVideoTexture!==!0,vt=$.__version===void 0||k===!0,G=H.dataReady;let we=R(w,Re);W(i.TEXTURE_CUBE_MAP,w);let se;if(Oe){Ne&&vt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,je,Re.width,Re.height);for(let oe=0;oe<6;oe++){se=ye[oe].mipmaps;for(let Te=0;Te<se.length;Te++){const Ae=se[Te];w.format!==On?Be!==null?Ne?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te,0,0,Ae.width,Ae.height,Be,Ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te,je,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te,0,0,Ae.width,Ae.height,Be,Ie,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te,je,Ae.width,Ae.height,0,Be,Ie,Ae.data)}}}else{if(se=w.mipmaps,Ne&&vt){se.length>0&&we++;const oe=Le(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,je,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ae){Ne?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ye[oe].width,ye[oe].height,Be,Ie,ye[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,je,ye[oe].width,ye[oe].height,0,Be,Ie,ye[oe].data);for(let Te=0;Te<se.length;Te++){const et=se[Te].image[oe].image;Ne?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te+1,0,0,et.width,et.height,Be,Ie,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te+1,je,et.width,et.height,0,Be,Ie,et.data)}}else{Ne?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Be,Ie,ye[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,je,Be,Ie,ye[oe]);for(let Te=0;Te<se.length;Te++){const Ae=se[Te];Ne?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te+1,0,0,Be,Ie,Ae.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te+1,je,Be,Ie,Ae.image[oe])}}}m(w)&&d(i.TEXTURE_CUBE_MAP),$.__version=H.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Q(C,w,Y,k,H,$){const ue=r.convert(Y.format,Y.colorSpace),he=r.convert(Y.type),fe=y(Y.internalFormat,ue,he,Y.colorSpace),Oe=n.get(w),ae=n.get(Y);if(ae.__renderTarget=w,!Oe.__hasExternalTextures){const ye=Math.max(1,w.width>>$),Re=Math.max(1,w.height>>$);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,$,fe,ye,Re,w.depth,0,ue,he,null):t.texImage2D(H,$,fe,ye,Re,0,ue,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,H,ae.__webglTexture,0,xe(w)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,H,ae.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(C,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){const k=w.depthTexture,H=k&&k.isDepthTexture?k.type:null,$=x(w.stencilBuffer,H),ue=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=xe(w);Fe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,$,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,C)}else{const k=w.textures;for(let H=0;H<k.length;H++){const $=k[H],ue=r.convert($.format,$.colorSpace),he=r.convert($.type),fe=y($.internalFormat,ue,he,$.colorSpace),Oe=xe(w);Y&&Fe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,fe,w.width,w.height):Fe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,fe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,fe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const k=n.get(w.depthTexture);k.__renderTarget=w,(!k.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),K(w.depthTexture,0);const H=k.__webglTexture,$=xe(w);if(w.depthTexture.format===or)Fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,H,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,H,0);else if(w.depthTexture.format===xr)Fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,H,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,H,0);else throw new Error("Unknown depthTexture format")}function le(C){const w=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const k=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),k){const H=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,k.removeEventListener("dispose",H)};k.addEventListener("dispose",H),w.__depthDisposeCallback=H}w.__boundDepthTexture=k}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ce(w.__webglFramebuffer,C)}else if(Y){w.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[k]),w.__webglDepthbuffer[k]===void 0)w.__webglDepthbuffer[k]=i.createRenderbuffer(),ee(w.__webglDepthbuffer[k],C,!1);else{const H=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ee(w.__webglDepthbuffer,C,!1);else{const k=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,H)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(C,w,Y){const k=n.get(C);w!==void 0&&Q(k.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&le(C)}function Xe(C){const w=C.texture,Y=n.get(C),k=n.get(w);C.addEventListener("dispose",b);const H=C.textures,$=C.isWebGLCubeRenderTarget===!0,ue=H.length>1;if(ue||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=w.version,o.memory.textures++),$){Y.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[he]=[];for(let fe=0;fe<w.mipmaps.length;fe++)Y.__webglFramebuffer[he][fe]=i.createFramebuffer()}else Y.__webglFramebuffer[he]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)Y.__webglFramebuffer[he]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ue)for(let he=0,fe=H.length;he<fe;he++){const Oe=n.get(H[he]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Fe(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let he=0;he<H.length;he++){const fe=H[he];Y.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[he]);const Oe=r.convert(fe.format,fe.colorSpace),ae=r.convert(fe.type),ye=y(fe.internalFormat,Oe,ae,fe.colorSpace,C.isXRRenderTarget===!0),Re=xe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,ye,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,Y.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(Y.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),W(i.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)Q(Y.__webglFramebuffer[he][fe],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,fe);else Q(Y.__webglFramebuffer[he],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(w)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let he=0,fe=H.length;he<fe;he++){const Oe=H[he],ae=n.get(Oe);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),W(i.TEXTURE_2D,Oe),Q(Y.__webglFramebuffer,C,Oe,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),m(Oe)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(he=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,k.__webglTexture),W(he,w),w.mipmaps&&w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)Q(Y.__webglFramebuffer[fe],C,w,i.COLOR_ATTACHMENT0,he,fe);else Q(Y.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,he,0);m(w)&&d(he),t.unbindTexture()}C.depthBuffer&&le(C)}function Ue(C){const w=C.textures;for(let Y=0,k=w.length;Y<k;Y++){const H=w[Y];if(m(H)){const $=v(C),ue=n.get(H).__webglTexture;t.bindTexture($,ue),d($),t.unbindTexture()}}}const Ye=[],V=[];function _e(C){if(C.samples>0){if(Fe(C)===!1){const w=C.textures,Y=C.width,k=C.height;let H=i.COLOR_BUFFER_BIT;const $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(C),he=w.length>1;if(he)for(let fe=0;fe<w.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let fe=0;fe<w.length;fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[fe]);const Oe=n.get(w[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,Y,k,0,0,Y,k,H,i.NEAREST),c===!0&&(Ye.length=0,V.length=0,Ye.push(i.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ye.push($),V.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let fe=0;fe<w.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[fe]);const Oe=n.get(w[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function xe(C){return Math.min(s.maxSamples,C.samples)}function Fe(C){const w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function be(C){const w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function qe(C,w){const Y=C.colorSpace,k=C.format,H=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==dn&&Y!==$i&&(ct.getTransfer(Y)===Mt?(k!==On||H!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function Le(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=K,this.setTexture2DArray=j,this.setTexture3D=ne,this.setTextureCube=D,this.rebindTextures=Ee,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Fe}function Fv(i,e){function t(n,s=$i){let r;const o=ct.getTransfer(s);if(n===Ii)return i.UNSIGNED_BYTE;if(n===gu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_u)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===id)return i.BYTE;if(n===sd)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===mu)return i.INT;if(n===Ss)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===bo)return i.HALF_FLOAT;if(n===od)return i.ALPHA;if(n===ad)return i.RGB;if(n===On)return i.RGBA;if(n===cd)return i.LUMINANCE;if(n===ld)return i.LUMINANCE_ALPHA;if(n===or)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===xu)return i.RED;if(n===vu)return i.RED_INTEGER;if(n===ud)return i.RG;if(n===Mu)return i.RG_INTEGER;if(n===yu)return i.RGBA_INTEGER;if(n===ya||n===Sa||n===Ea||n===ba)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===_l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===vl||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===vl)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yl||n===Sl||n===El||n===bl||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Ll||n===Pl||n===Il||n===Dl||n===Nl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Ul||n===Fl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hd||n===Ol||n===Bl||n===kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Ov extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ke extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bv={type:"move"};class Nc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`;class Hv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Ht,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Qn({vertexShader:kv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gv extends wr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null;const _=new Hv,m=t.getContextAttributes();let d=null,v=null;const y=[],x=[],R=new Ze;let E=null;const b=new nn;b.viewport=new pt;const A=new nn;A.viewport=new pt;const S=[b,A],M=new Ov;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let F=y[L];return F===void 0&&(F=new Nc,y[L]=F),F.getTargetRaySpace()},this.getControllerGrip=function(L){let F=y[L];return F===void 0&&(F=new Nc,y[L]=F),F.getGripSpace()},this.getHand=function(L){let F=y[L];return F===void 0&&(F=new Nc,y[L]=F),F.getHandSpace()};function U(L){const F=x.indexOf(L.inputSource);if(F===-1)return;const Q=y[F];Q!==void 0&&(Q.update(L.inputSource,L.frame,l||o),Q.dispatchEvent({type:L.type,data:L.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let L=0;L<y.length;L++){const F=x[L];F!==null&&(x[L]=null,y[L].disconnect(F))}P=null,I=null,_.reset(),e.setRenderTarget(d),p=null,f=null,h=null,s=null,v=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){const F={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,F),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Es(p.framebufferWidth,p.framebufferHeight,{format:On,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let F=null,Q=null,ee=null;m.depth&&(ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=m.stencil?xr:or,Q=m.stencil?_r:Ss);const ce={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Es(f.textureWidth,f.textureHeight,{format:On,type:Ii,depthTexture:new wd(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),B.setContext(s),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(L){for(let F=0;F<L.removed.length;F++){const Q=L.removed[F],ee=x.indexOf(Q);ee>=0&&(x[ee]=null,y[ee].disconnect(Q))}for(let F=0;F<L.added.length;F++){const Q=L.added[F];let ee=x.indexOf(Q);if(ee===-1){for(let le=0;le<y.length;le++)if(le>=x.length){x.push(Q),ee=le;break}else if(x[le]===null){x[le]=Q,ee=le;break}if(ee===-1)break}const ce=y[ee];ce&&ce.connect(Q)}}const j=new N,ne=new N;function D(L,F,Q){j.setFromMatrixPosition(F.matrixWorld),ne.setFromMatrixPosition(Q.matrixWorld);const ee=j.distanceTo(ne),ce=F.projectionMatrix.elements,le=Q.projectionMatrix.elements,Ee=ce[14]/(ce[10]-1),Xe=ce[14]/(ce[10]+1),Ue=(ce[9]+1)/ce[5],Ye=(ce[9]-1)/ce[5],V=(ce[8]-1)/ce[0],_e=(le[8]+1)/le[0],xe=Ee*V,Fe=Ee*_e,be=ee/(-V+_e),qe=be*-V;if(F.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(qe),L.translateZ(be),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),ce[10]===-1)L.projectionMatrix.copy(F.projectionMatrix),L.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{const Le=Ee+be,C=Xe+be,w=xe-qe,Y=Fe+(ee-qe),k=Ue*Xe/C*Le,H=Ye*Xe/C*Le;L.projectionMatrix.makePerspective(w,Y,k,H,Le,C),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function O(L,F){F===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(F.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let F=L.near,Q=L.far;_.texture!==null&&(_.depthNear>0&&(F=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),M.near=A.near=b.near=F,M.far=A.far=b.far=Q,(P!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,I=M.far),b.layers.mask=L.layers.mask|2,A.layers.mask=L.layers.mask|4,M.layers.mask=b.layers.mask|A.layers.mask;const ee=L.parent,ce=M.cameras;O(M,ee);for(let le=0;le<ce.length;le++)O(ce[le],ee);ce.length===2?D(M,b,A):M.projectionMatrix.copy(b.projectionMatrix),Z(L,M,ee)};function Z(L,F,Q){Q===null?L.matrix.copy(F.matrixWorld):(L.matrix.copy(Q.matrixWorld),L.matrix.invert(),L.matrix.multiply(F.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(F.projectionMatrix),L.projectionMatrixInverse.copy(F.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=vr*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(L){c=L,f!==null&&(f.fixedFoveation=L),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=L)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let J=null;function W(L,F){if(u=F.getViewerPose(l||o),g=F,u!==null){const Q=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ee=!1;Q.length!==M.cameras.length&&(M.cameras.length=0,ee=!0);for(let le=0;le<Q.length;le++){const Ee=Q[le];let Xe=null;if(p!==null)Xe=p.getViewport(Ee);else{const Ye=h.getViewSubImage(f,Ee);Xe=Ye.viewport,le===0&&(e.setRenderTargetTextures(v,Ye.colorTexture,f.ignoreDepthValues?void 0:Ye.depthStencilTexture),e.setRenderTarget(v))}let Ue=S[le];Ue===void 0&&(Ue=new nn,Ue.layers.enable(le),Ue.viewport=new pt,S[le]=Ue),Ue.matrix.fromArray(Ee.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Ee.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),le===0&&(M.matrix.copy(Ue.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ee===!0&&M.cameras.push(Ue)}const ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")){const le=h.getDepthInformation(Q[0]);le&&le.isValid&&le.texture&&_.init(e,le,s.renderState)}}for(let Q=0;Q<y.length;Q++){const ee=x[Q],ce=y[Q];ee!==null&&ce!==void 0&&ce.update(ee,F,l||o)}J&&J(L,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}const B=new bd;B.setAnimationLoop(W),this.setAnimationLoop=function(L){J=L},this.dispose=function(){}}}const cs=new li,Vv=new De;function Wv(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,yd(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,v,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Yt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Yt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const v=e.get(d),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,cs.copy(x),cs.x*=-1,cs.y*=-1,cs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(cs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Yt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xv(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function l(v,y){let x=s[v.id];x===void 0&&(g(v),x=u(v),s[v.id]=x,v.addEventListener("dispose",m));const R=y.program;n.updateUBOMapping(v,R);const E=e.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function u(v){const y=h();v.__bindingPointIndex=y;const x=i.createBuffer(),R=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const y=s[v.id],x=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,b=x.length;E<b;E++){const A=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,M=A.length;S<M;S++){const P=A[S];if(p(P,E,S,R)===!0){const I=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let z=0;for(let K=0;K<U.length;K++){const j=U[K],ne=_(j);typeof j=="number"||typeof j=="boolean"?(P.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,I+z,P.__data)):j.isMatrix3?(P.__data[0]=j.elements[0],P.__data[1]=j.elements[1],P.__data[2]=j.elements[2],P.__data[3]=0,P.__data[4]=j.elements[3],P.__data[5]=j.elements[4],P.__data[6]=j.elements[5],P.__data[7]=0,P.__data[8]=j.elements[6],P.__data[9]=j.elements[7],P.__data[10]=j.elements[8],P.__data[11]=0):(j.toArray(P.__data,z),z+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,y,x,R){const E=v.value,b=y+"_"+x;if(R[b]===void 0)return typeof E=="number"||typeof E=="boolean"?R[b]=E:R[b]=E.clone(),!0;{const A=R[b];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return R[b]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(v){const y=v.uniforms;let x=0;const R=16;for(let b=0,A=y.length;b<A;b++){const S=Array.isArray(y[b])?y[b]:[y[b]];for(let M=0,P=S.length;M<P;M++){const I=S[M],U=Array.isArray(I.value)?I.value:[I.value];for(let z=0,K=U.length;z<K;z++){const j=U[z],ne=_(j),D=x%R,O=D%ne.boundary,Z=D+O;x+=O,Z!==0&&R-Z<ne.storage&&(x+=R-Z),I.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=ne.storage}}}const E=x%R;return E>0&&(x+=R-E),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}class qv{constructor(e={}){const{canvas:t=Nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=Ji,this.toneMappingExposure=1;const x=this;let R=!1,E=0,b=0,A=null,S=-1,M=null;const P=new pt,I=new pt;let U=null;const z=new ge(0);let K=0,j=t.width,ne=t.height,D=1,O=null,Z=null;const J=new pt(0,0,j,ne),W=new pt(0,0,j,ne);let B=!1;const L=new bu;let F=!1,Q=!1;const ee=new De,ce=new De,le=new N,Ee=new pt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function Ye(){return A===null?D:1}let V=n;function _e(T,X){return t.getContext(T,X)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${du}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),V===null){const X="webgl2";if(V=_e(X,T),V===null)throw _e(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let xe,Fe,be,qe,Le,C,w,Y,k,H,$,ue,he,fe,Oe,ae,ye,Re,Be,Ie,je,Ne,vt,G;function we(){xe=new Z_(V),xe.init(),Ne=new Fv(V,xe),Fe=new X_(V,xe,e,Ne),be=new Dv(V,xe),Fe.reverseDepthBuffer&&f&&be.buffers.depth.setReversed(!0),qe=new ex(V),Le=new xv,C=new Uv(V,xe,be,Le,Fe,Ne,qe),w=new Y_(x),Y=new K_(x),k=new a0(V),vt=new V_(V,k),H=new J_(V,k,qe,vt),$=new nx(V,H,k,qe),Be=new tx(V,Fe,C),ae=new q_(Le),ue=new _v(x,w,Y,xe,Fe,vt,ae),he=new Wv(x,Le),fe=new Mv,Oe=new Tv(xe),Re=new G_(x,w,Y,be,$,p,c),ye=new Pv(x,$,Fe),G=new Xv(V,qe,Fe,be),Ie=new W_(V,xe,qe),je=new Q_(V,xe,qe),qe.programs=ue.programs,x.capabilities=Fe,x.extensions=xe,x.properties=Le,x.renderLists=fe,x.shadowMap=ye,x.state=be,x.info=qe}we();const se=new Gv(x,V);this.xr=se,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const T=xe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=xe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(T){T!==void 0&&(D=T,this.setSize(j,ne,!1))},this.getSize=function(T){return T.set(j,ne)},this.setSize=function(T,X,te=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=T,ne=X,t.width=Math.floor(T*D),t.height=Math.floor(X*D),te===!0&&(t.style.width=T+"px",t.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(j*D,ne*D).floor()},this.setDrawingBufferSize=function(T,X,te){j=T,ne=X,D=te,t.width=Math.floor(T*te),t.height=Math.floor(X*te),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(J)},this.setViewport=function(T,X,te,ie){T.isVector4?J.set(T.x,T.y,T.z,T.w):J.set(T,X,te,ie),be.viewport(P.copy(J).multiplyScalar(D).round())},this.getScissor=function(T){return T.copy(W)},this.setScissor=function(T,X,te,ie){T.isVector4?W.set(T.x,T.y,T.z,T.w):W.set(T,X,te,ie),be.scissor(I.copy(W).multiplyScalar(D).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(T){be.setScissorTest(B=T)},this.setOpaqueSort=function(T){O=T},this.setTransparentSort=function(T){Z=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(T=!0,X=!0,te=!0){let ie=0;if(T){let q=!1;if(A!==null){const me=A.texture.format;q=me===yu||me===Mu||me===vu}if(q){const me=A.texture.type,Pe=me===Ii||me===Ss||me===go||me===_r||me===gu||me===_u,ke=Re.getClearColor(),ze=Re.getClearAlpha(),Qe=ke.r,tt=ke.g,He=ke.b;Pe?(g[0]=Qe,g[1]=tt,g[2]=He,g[3]=ze,V.clearBufferuiv(V.COLOR,0,g)):(_[0]=Qe,_[1]=tt,_[2]=He,_[3]=ze,V.clearBufferiv(V.COLOR,0,_))}else ie|=V.COLOR_BUFFER_BIT}X&&(ie|=V.DEPTH_BUFFER_BIT),te&&(ie|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),fe.dispose(),Oe.dispose(),Le.dispose(),w.dispose(),Y.dispose(),$.dispose(),vt.dispose(),G.dispose(),ue.dispose(),se.dispose(),se.removeEventListener("sessionstart",Ut),se.removeEventListener("sessionend",mn),An.stop()};function oe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=qe.autoReset,X=ye.enabled,te=ye.autoUpdate,ie=ye.needsUpdate,q=ye.type;we(),qe.autoReset=T,ye.enabled=X,ye.autoUpdate=te,ye.needsUpdate=ie,ye.type=q}function Ae(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function et(T){const X=T.target;X.removeEventListener("dispose",et),Lt(X)}function Lt(T){$e(T),Le.remove(T)}function $e(T){const X=Le.get(T).programs;X!==void 0&&(X.forEach(function(te){ue.releaseProgram(te)}),T.isShaderMaterial&&ue.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,te,ie,q,me){X===null&&(X=Xe);const Pe=q.isMesh&&q.matrixWorld.determinant()<0,ke=Rp(T,X,te,ie,q);be.setMaterial(ie,Pe);let ze=te.index,Qe=1;if(ie.wireframe===!0){if(ze=H.getWireframeAttribute(te),ze===void 0)return;Qe=2}const tt=te.drawRange,He=te.attributes.position;let ft=tt.start*Qe,wt=(tt.start+tt.count)*Qe;me!==null&&(ft=Math.max(ft,me.start*Qe),wt=Math.min(wt,(me.start+me.count)*Qe)),ze!==null?(ft=Math.max(ft,0),wt=Math.min(wt,ze.count)):He!=null&&(ft=Math.max(ft,0),wt=Math.min(wt,He.count));const Rt=wt-ft;if(Rt<0||Rt===1/0)return;vt.setup(q,ie,ke,te,ze);let gn,mt=Ie;if(ze!==null&&(gn=k.get(ze),mt=je,mt.setIndex(gn)),q.isMesh)ie.wireframe===!0?(be.setLineWidth(ie.wireframeLinewidth*Ye()),mt.setMode(V.LINES)):mt.setMode(V.TRIANGLES);else if(q.isLine){let Ge=ie.linewidth;Ge===void 0&&(Ge=1),be.setLineWidth(Ge*Ye()),q.isLineSegments?mt.setMode(V.LINES):q.isLineLoop?mt.setMode(V.LINE_LOOP):mt.setMode(V.LINE_STRIP)}else q.isPoints?mt.setMode(V.POINTS):q.isSprite&&mt.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)mt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))mt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ge=q._multiDrawStarts,mi=q._multiDrawCounts,gt=q._multiDrawCount,Wn=ze?k.get(ze).bytesPerElement:1,Cs=Le.get(ie).currentProgram.getUniforms();for(let vn=0;vn<gt;vn++)Cs.setValue(V,"_gl_DrawID",vn),mt.render(Ge[vn]/Wn,mi[vn])}else if(q.isInstancedMesh)mt.renderInstances(ft,Rt,q.count);else if(te.isInstancedBufferGeometry){const Ge=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,mi=Math.min(te.instanceCount,Ge);mt.renderInstances(ft,Rt,mi)}else mt.render(ft,Rt)};function pe(T,X,te){T.transparent===!0&&T.side===wn&&T.forceSinglePass===!1?(T.side=Yt,T.needsUpdate=!0,Rn(T,X,te),T.side=Pi,T.needsUpdate=!0,Rn(T,X,te),T.side=wn):Rn(T,X,te)}this.compile=function(T,X,te=null){te===null&&(te=T),d=Oe.get(te),d.init(X),y.push(d),te.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),T!==te&&T.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();const ie=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const me=q.material;if(me)if(Array.isArray(me))for(let Pe=0;Pe<me.length;Pe++){const ke=me[Pe];pe(ke,te,q),ie.add(ke)}else pe(me,te,q),ie.add(me)}),y.pop(),d=null,ie},this.compileAsync=function(T,X,te=null){const ie=this.compile(T,X,te);return new Promise(q=>{function me(){if(ie.forEach(function(Pe){Le.get(Pe).currentProgram.isReady()&&ie.delete(Pe)}),ie.size===0){q(T);return}setTimeout(me,10)}xe.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Me=null;function lt(T){Me&&Me(T)}function Ut(){An.stop()}function mn(){An.start()}const An=new bd;An.setAnimationLoop(lt),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(T){Me=T,se.setAnimationLoop(T),T===null?An.stop():An.start()},se.addEventListener("sessionstart",Ut),se.addEventListener("sessionend",mn),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(X),X=se.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,X,A),d=Oe.get(T,y.length),d.init(X),y.push(d),ce.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),L.setFromProjectionMatrix(ce),Q=this.localClippingEnabled,F=ae.init(this.clippingPlanes,Q),m=fe.get(T,v.length),m.init(),v.push(m),se.enabled===!0&&se.isPresenting===!0){const me=x.xr.getDepthSensingMesh();me!==null&&As(me,X,-1/0,x.sortObjects)}As(T,X,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(O,Z),Ue=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ue&&Re.addToRenderList(m,T),this.info.render.frame++,F===!0&&ae.beginShadows();const te=d.state.shadowsArray;ye.render(te,T,X),F===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=m.opaque,q=m.transmissive;if(d.setupLights(),X.isArrayCamera){const me=X.cameras;if(q.length>0)for(let Pe=0,ke=me.length;Pe<ke;Pe++){const ze=me[Pe];Dr(ie,q,T,ze)}Ue&&Re.render(T);for(let Pe=0,ke=me.length;Pe<ke;Pe++){const ze=me[Pe];Ir(m,T,ze,ze.viewport)}}else q.length>0&&Dr(ie,q,T,X),Ue&&Re.render(T),Ir(m,T,X);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(x,T,X),vt.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],F===!0&&ae.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function As(T,X,te,ie){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)te=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||L.intersectsSprite(T)){ie&&Ee.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ce);const Pe=$.update(T),ke=T.material;ke.visible&&m.push(T,Pe,ke,te,Ee.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||L.intersectsObject(T))){const Pe=$.update(T),ke=T.material;if(ie&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ee.copy(T.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ee.copy(Pe.boundingSphere.center)),Ee.applyMatrix4(T.matrixWorld).applyMatrix4(ce)),Array.isArray(ke)){const ze=Pe.groups;for(let Qe=0,tt=ze.length;Qe<tt;Qe++){const He=ze[Qe],ft=ke[He.materialIndex];ft&&ft.visible&&m.push(T,Pe,ft,te,Ee.z,He)}}else ke.visible&&m.push(T,Pe,ke,te,Ee.z,null)}}const me=T.children;for(let Pe=0,ke=me.length;Pe<ke;Pe++)As(me[Pe],X,te,ie)}function Ir(T,X,te,ie){const q=T.opaque,me=T.transmissive,Pe=T.transparent;d.setupLightsView(te),F===!0&&ae.setGlobalState(x.clippingPlanes,te),ie&&be.viewport(P.copy(ie)),q.length>0&&Zt(q,X,te),me.length>0&&Zt(me,X,te),Pe.length>0&&Zt(Pe,X,te),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Dr(T,X,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ie.id]===void 0&&(d.state.transmissionRenderTarget[ie.id]=new Es(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?bo:Ii,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const me=d.state.transmissionRenderTarget[ie.id],Pe=ie.viewport||P;me.setSize(Pe.z,Pe.w);const ke=x.getRenderTarget();x.setRenderTarget(me),x.getClearColor(z),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),Ue&&Re.render(te);const ze=x.toneMapping;x.toneMapping=Ji;const Qe=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),d.setupLightsView(ie),F===!0&&ae.setGlobalState(x.clippingPlanes,ie),Zt(T,te,ie),C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me),xe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let He=0,ft=X.length;He<ft;He++){const wt=X[He],Rt=wt.object,gn=wt.geometry,mt=wt.material,Ge=wt.group;if(mt.side===wn&&Rt.layers.test(ie.layers)){const mi=mt.side;mt.side=Yt,mt.needsUpdate=!0,Vn(Rt,te,ie,gn,mt,Ge),mt.side=mi,mt.needsUpdate=!0,tt=!0}}tt===!0&&(C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me))}x.setRenderTarget(ke),x.setClearColor(z,K),Qe!==void 0&&(ie.viewport=Qe),x.toneMapping=ze}function Zt(T,X,te){const ie=X.isScene===!0?X.overrideMaterial:null;for(let q=0,me=T.length;q<me;q++){const Pe=T[q],ke=Pe.object,ze=Pe.geometry,Qe=ie===null?Pe.material:ie,tt=Pe.group;ke.layers.test(te.layers)&&Vn(ke,X,te,ze,Qe,tt)}}function Vn(T,X,te,ie,q,me){T.onBeforeRender(x,X,te,ie,q,me),T.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(x,X,te,ie,T,me),q.transparent===!0&&q.side===wn&&q.forceSinglePass===!1?(q.side=Yt,q.needsUpdate=!0,x.renderBufferDirect(te,X,ie,q,T,me),q.side=Pi,q.needsUpdate=!0,x.renderBufferDirect(te,X,ie,q,T,me),q.side=wn):x.renderBufferDirect(te,X,ie,q,T,me),T.onAfterRender(x,X,te,ie,q,me)}function Rn(T,X,te){X.isScene!==!0&&(X=Xe);const ie=Le.get(T),q=d.state.lights,me=d.state.shadowsArray,Pe=q.state.version,ke=ue.getParameters(T,q.state,me,X,te),ze=ue.getProgramCacheKey(ke);let Qe=ie.programs;ie.environment=T.isMeshStandardMaterial?X.environment:null,ie.fog=X.fog,ie.envMap=(T.isMeshStandardMaterial?Y:w).get(T.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,Qe===void 0&&(T.addEventListener("dispose",et),Qe=new Map,ie.programs=Qe);let tt=Qe.get(ze);if(tt!==void 0){if(ie.currentProgram===tt&&ie.lightsStateVersion===Pe)return Ku(T,ke),tt}else ke.uniforms=ue.getUniforms(T),T.onBeforeCompile(ke,x),tt=ue.acquireProgram(ke,ze),Qe.set(ze,tt),ie.uniforms=ke.uniforms;const He=ie.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(He.clippingPlanes=ae.uniform),Ku(T,ke),ie.needsLights=Lp(T),ie.lightsStateVersion=Pe,ie.needsLights&&(He.ambientLightColor.value=q.state.ambient,He.lightProbe.value=q.state.probe,He.directionalLights.value=q.state.directional,He.directionalLightShadows.value=q.state.directionalShadow,He.spotLights.value=q.state.spot,He.spotLightShadows.value=q.state.spotShadow,He.rectAreaLights.value=q.state.rectArea,He.ltc_1.value=q.state.rectAreaLTC1,He.ltc_2.value=q.state.rectAreaLTC2,He.pointLights.value=q.state.point,He.pointLightShadows.value=q.state.pointShadow,He.hemisphereLights.value=q.state.hemi,He.directionalShadowMap.value=q.state.directionalShadowMap,He.directionalShadowMatrix.value=q.state.directionalShadowMatrix,He.spotShadowMap.value=q.state.spotShadowMap,He.spotLightMatrix.value=q.state.spotLightMatrix,He.spotLightMap.value=q.state.spotLightMap,He.pointShadowMap.value=q.state.pointShadowMap,He.pointShadowMatrix.value=q.state.pointShadowMatrix),ie.currentProgram=tt,ie.uniformsList=null,tt}function Rs(T){if(T.uniformsList===null){const X=T.currentProgram.getUniforms();T.uniformsList=Ta.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function Ku(T,X){const te=Le.get(T);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function Rp(T,X,te,ie,q){X.isScene!==!0&&(X=Xe),C.resetTextureUnits();const me=X.fog,Pe=ie.isMeshStandardMaterial?X.environment:null,ke=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:dn,ze=(ie.isMeshStandardMaterial?Y:w).get(ie.envMap||Pe),Qe=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,tt=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),He=!!te.morphAttributes.position,ft=!!te.morphAttributes.normal,wt=!!te.morphAttributes.color;let Rt=Ji;ie.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Rt=x.toneMapping);const gn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,mt=gn!==void 0?gn.length:0,Ge=Le.get(ie),mi=d.state.lights;if(F===!0&&(Q===!0||T!==M)){const Cn=T===M&&ie.id===S;ae.setState(ie,T,Cn)}let gt=!1;ie.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==mi.state.version||Ge.outputColorSpace!==ke||q.isBatchedMesh&&Ge.batching===!1||!q.isBatchedMesh&&Ge.batching===!0||q.isBatchedMesh&&Ge.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ge.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ge.instancing===!1||!q.isInstancedMesh&&Ge.instancing===!0||q.isSkinnedMesh&&Ge.skinning===!1||!q.isSkinnedMesh&&Ge.skinning===!0||q.isInstancedMesh&&Ge.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ge.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ge.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ge.instancingMorph===!1&&q.morphTexture!==null||Ge.envMap!==ze||ie.fog===!0&&Ge.fog!==me||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ae.numPlanes||Ge.numIntersection!==ae.numIntersection)||Ge.vertexAlphas!==Qe||Ge.vertexTangents!==tt||Ge.morphTargets!==He||Ge.morphNormals!==ft||Ge.morphColors!==wt||Ge.toneMapping!==Rt||Ge.morphTargetsCount!==mt)&&(gt=!0):(gt=!0,Ge.__version=ie.version);let Wn=Ge.currentProgram;gt===!0&&(Wn=Rn(ie,X,q));let Cs=!1,vn=!1,Nr=!1;const Ct=Wn.getUniforms(),ei=Ge.uniforms;if(be.useProgram(Wn.program)&&(Cs=!0,vn=!0,Nr=!0),ie.id!==S&&(S=ie.id,vn=!0),Cs||M!==T){be.buffers.depth.getReversed()?(ee.copy(T.projectionMatrix),Fm(ee),Om(ee),Ct.setValue(V,"projectionMatrix",ee)):Ct.setValue(V,"projectionMatrix",T.projectionMatrix),Ct.setValue(V,"viewMatrix",T.matrixWorldInverse);const Fi=Ct.map.cameraPosition;Fi!==void 0&&Fi.setValue(V,le.setFromMatrixPosition(T.matrixWorld)),Fe.logarithmicDepthBuffer&&Ct.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Ct.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,vn=!0,Nr=!0)}if(q.isSkinnedMesh){Ct.setOptional(V,q,"bindMatrix"),Ct.setOptional(V,q,"bindMatrixInverse");const Cn=q.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Ct.setValue(V,"boneTexture",Cn.boneTexture,C))}q.isBatchedMesh&&(Ct.setOptional(V,q,"batchingTexture"),Ct.setValue(V,"batchingTexture",q._matricesTexture,C),Ct.setOptional(V,q,"batchingIdTexture"),Ct.setValue(V,"batchingIdTexture",q._indirectTexture,C),Ct.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&Ct.setValue(V,"batchingColorTexture",q._colorsTexture,C));const Ur=te.morphAttributes;if((Ur.position!==void 0||Ur.normal!==void 0||Ur.color!==void 0)&&Be.update(q,te,Wn),(vn||Ge.receiveShadow!==q.receiveShadow)&&(Ge.receiveShadow=q.receiveShadow,Ct.setValue(V,"receiveShadow",q.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(ei.envMap.value=ze,ei.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&X.environment!==null&&(ei.envMapIntensity.value=X.environmentIntensity),vn&&(Ct.setValue(V,"toneMappingExposure",x.toneMappingExposure),Ge.needsLights&&Cp(ei,Nr),me&&ie.fog===!0&&he.refreshFogUniforms(ei,me),he.refreshMaterialUniforms(ei,ie,D,ne,d.state.transmissionRenderTarget[T.id]),Ta.upload(V,Rs(Ge),ei,C)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Ta.upload(V,Rs(Ge),ei,C),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Ct.setValue(V,"center",q.center),Ct.setValue(V,"modelViewMatrix",q.modelViewMatrix),Ct.setValue(V,"normalMatrix",q.normalMatrix),Ct.setValue(V,"modelMatrix",q.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Cn=ie.uniformsGroups;for(let Fi=0,Oi=Cn.length;Fi<Oi;Fi++){const Zu=Cn[Fi];G.update(Zu,Wn),G.bind(Zu,Wn)}}return Wn}function Cp(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Lp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,X,te){Le.get(T.texture).__webglTexture=X,Le.get(T.depthTexture).__webglTexture=te;const ie=Le.get(T);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=te===void 0,ie.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,X){const te=Le.get(T);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,te=0){A=T,E=X,b=te;let ie=!0,q=null,me=!1,Pe=!1;if(T){const ze=Le.get(T);if(ze.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(V.FRAMEBUFFER,null),ie=!1;else if(ze.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(ze.__hasExternalTextures)C.rebindTextures(T,Le.get(T.texture).__webglTexture,Le.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const He=T.depthTexture;if(ze.__boundDepthTexture!==He){if(He!==null&&Le.has(He)&&(T.width!==He.image.width||T.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const Qe=T.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Pe=!0);const tt=Le.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(tt[X])?q=tt[X][te]:q=tt[X],me=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?q=Le.get(T).__webglMultisampledFramebuffer:Array.isArray(tt)?q=tt[te]:q=tt,P.copy(T.viewport),I.copy(T.scissor),U=T.scissorTest}else P.copy(J).multiplyScalar(D).floor(),I.copy(W).multiplyScalar(D).floor(),U=B;if(be.bindFramebuffer(V.FRAMEBUFFER,q)&&ie&&be.drawBuffers(T,q),be.viewport(P),be.scissor(I),be.setScissorTest(U),me){const ze=Le.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+X,ze.__webglTexture,te)}else if(Pe){const ze=Le.get(T.texture),Qe=X||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,ze.__webglTexture,te||0,Qe)}S=-1},this.readRenderTargetPixels=function(T,X,te,ie,q,me,Pe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(ke=ke[Pe]),ke){be.bindFramebuffer(V.FRAMEBUFFER,ke);try{const ze=T.texture,Qe=ze.format,tt=ze.type;if(!Fe.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-ie&&te>=0&&te<=T.height-q&&V.readPixels(X,te,ie,q,Ne.convert(Qe),Ne.convert(tt),me)}finally{const ze=A!==null?Le.get(A).__webglFramebuffer:null;be.bindFramebuffer(V.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(T,X,te,ie,q,me,Pe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(ke=ke[Pe]),ke){const ze=T.texture,Qe=ze.format,tt=ze.type;if(!Fe.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=T.width-ie&&te>=0&&te<=T.height-q){be.bindFramebuffer(V.FRAMEBUFFER,ke);const He=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,He),V.bufferData(V.PIXEL_PACK_BUFFER,me.byteLength,V.STREAM_READ),V.readPixels(X,te,ie,q,Ne.convert(Qe),Ne.convert(tt),0);const ft=A!==null?Le.get(A).__webglFramebuffer:null;be.bindFramebuffer(V.FRAMEBUFFER,ft);const wt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Um(V,wt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,He),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,me),V.deleteBuffer(He),V.deleteSync(wt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,X=null,te=0){T.isTexture!==!0&&(Zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1]);const ie=Math.pow(2,-te),q=Math.floor(T.image.width*ie),me=Math.floor(T.image.height*ie),Pe=X!==null?X.x:0,ke=X!==null?X.y:0;C.setTexture2D(T,0),V.copyTexSubImage2D(V.TEXTURE_2D,te,0,0,Pe,ke,q,me),be.unbindTexture()},this.copyTextureToTexture=function(T,X,te=null,ie=null,q=0){T.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,T=arguments[1],X=arguments[2],q=arguments[3]||0,te=null);let me,Pe,ke,ze,Qe,tt,He,ft,wt;const Rt=T.isCompressedTexture?T.mipmaps[q]:T.image;te!==null?(me=te.max.x-te.min.x,Pe=te.max.y-te.min.y,ke=te.isBox3?te.max.z-te.min.z:1,ze=te.min.x,Qe=te.min.y,tt=te.isBox3?te.min.z:0):(me=Rt.width,Pe=Rt.height,ke=Rt.depth||1,ze=0,Qe=0,tt=0),ie!==null?(He=ie.x,ft=ie.y,wt=ie.z):(He=0,ft=0,wt=0);const gn=Ne.convert(X.format),mt=Ne.convert(X.type);let Ge;X.isData3DTexture?(C.setTexture3D(X,0),Ge=V.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(C.setTexture2DArray(X,0),Ge=V.TEXTURE_2D_ARRAY):(C.setTexture2D(X,0),Ge=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,X.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,X.unpackAlignment);const mi=V.getParameter(V.UNPACK_ROW_LENGTH),gt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Wn=V.getParameter(V.UNPACK_SKIP_PIXELS),Cs=V.getParameter(V.UNPACK_SKIP_ROWS),vn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Rt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Rt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ze),V.pixelStorei(V.UNPACK_SKIP_ROWS,Qe),V.pixelStorei(V.UNPACK_SKIP_IMAGES,tt);const Nr=T.isDataArrayTexture||T.isData3DTexture,Ct=X.isDataArrayTexture||X.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const ei=Le.get(T),Ur=Le.get(X),Cn=Le.get(ei.__renderTarget),Fi=Le.get(Ur.__renderTarget);be.bindFramebuffer(V.READ_FRAMEBUFFER,Cn.__webglFramebuffer),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Oi=0;Oi<ke;Oi++)Nr&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.get(T).__webglTexture,q,tt+Oi),T.isDepthTexture?(Ct&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.get(X).__webglTexture,q,wt+Oi),V.blitFramebuffer(ze,Qe,me,Pe,He,ft,me,Pe,V.DEPTH_BUFFER_BIT,V.NEAREST)):Ct?V.copyTexSubImage3D(Ge,q,He,ft,wt+Oi,ze,Qe,me,Pe):V.copyTexSubImage2D(Ge,q,He,ft,wt+Oi,ze,Qe,me,Pe);be.bindFramebuffer(V.READ_FRAMEBUFFER,null),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ct?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Ge,q,He,ft,wt,me,Pe,ke,gn,mt,Rt.data):X.isCompressedArrayTexture?V.compressedTexSubImage3D(Ge,q,He,ft,wt,me,Pe,ke,gn,Rt.data):V.texSubImage3D(Ge,q,He,ft,wt,me,Pe,ke,gn,mt,Rt):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,q,He,ft,me,Pe,gn,mt,Rt.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,q,He,ft,Rt.width,Rt.height,gn,Rt.data):V.texSubImage2D(V.TEXTURE_2D,q,He,ft,me,Pe,gn,mt,Rt);V.pixelStorei(V.UNPACK_ROW_LENGTH,mi),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,gt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Wn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Cs),V.pixelStorei(V.UNPACK_SKIP_IMAGES,vn),q===0&&X.generateMipmaps&&V.generateMipmap(Ge),be.unbindTexture()},this.copyTextureToTexture3D=function(T,X,te=null,ie=null,q=0){return T.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ie=arguments[1]||null,T=arguments[2],X=arguments[3],q=arguments[4]||0),Zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,X,te,ie,q)},this.initRenderTarget=function(T){Le.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),be.unbindTexture()},this.resetState=function(){E=0,b=0,A=null,be.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}class To{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(e),this.near=t,this.far=n}clone(){return new To(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Au extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ld{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const cn=new N;class Mo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Mo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class oo extends Jn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ws;const zr=new N,Xs=new N,qs=new N,Ys=new Ze,Hr=new Ze,Pd=new De,Qo=new N,Gr=new N,ea=new N,Jh=new Ze,Uc=new Ze,Qh=new Ze;class Aa extends St{constructor(e=new oo){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ld(t,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new Mo(n,3,0,!1)),Ws.setAttribute("uv",new Mo(n,2,3,!1))}this.geometry=Ws,this.material=e,this.center=new Ze(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),Pd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-qs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;ta(Qo.set(-.5,-.5,0),qs,o,Xs,s,r),ta(Gr.set(.5,-.5,0),qs,o,Xs,s,r),ta(ea.set(.5,.5,0),qs,o,Xs,s,r),Jh.set(0,0),Uc.set(1,0),Qh.set(1,1);let a=e.ray.intersectTriangle(Qo,Gr,ea,!1,zr);if(a===null&&(ta(Gr.set(-.5,.5,0),qs,o,Xs,s,r),Uc.set(0,1),a=e.ray.intersectTriangle(Qo,ea,Gr,!1,zr),a===null))return;const c=e.ray.origin.distanceTo(zr);c<e.near||c>e.far||t.push({distance:c,point:zr.clone(),uv:Nn.getInterpolation(zr,Qo,Gr,ea,Jh,Uc,Qh,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ta(i,e,t,n,s,r){Ys.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Hr.x=r*Ys.x-s*Ys.y,Hr.y=s*Ys.x+r*Ys.y):Hr.copy(Ys),i.copy(e),i.x+=Hr.x,i.y+=Hr.y,i.applyMatrix4(Pd)}const ef=new N,tf=new pt,nf=new pt,Yv=new N,sf=new De,na=new N,Fc=new fi,rf=new De,Oc=new wo;class $v extends re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=th,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,na),this.boundingBox.expandByPoint(na)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,na),this.boundingSphere.expandByPoint(na)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fc.copy(this.boundingSphere),Fc.applyMatrix4(s),e.ray.intersectsSphere(Fc)!==!1&&(rf.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(rf),!(this.boundingBox!==null&&Oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;tf.fromBufferAttribute(s.attributes.skinIndex,e),nf.fromBufferAttribute(s.attributes.skinWeight,e),ef.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=nf.getComponent(r);if(o!==0){const a=tf.getComponent(r);sf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Yv.copy(ef).applyMatrix4(sf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Id extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ui extends Ht{constructor(e=null,t=1,n=1,s,r,o,a,c,l=fn,u=fn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const of=new De,jv=new De;class Ru{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:jv;of.multiplyMatrices(a,t[r]),of.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ru(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ui(t,e,e,On,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Id),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Wl extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $s=new De,af=new De,ia=[],cf=new Tn,Kv=new De,Vr=new re,Wr=new fi;class Di extends re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),cf.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(cf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),Wr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),af.multiplyMatrices(n,$s),Vr.matrixWorld=af,Vr.raycast(e,ia);for(let o=0,a=ia.length;o<a;o++){const c=ia[o];c.instanceId=r,c.object=this,t.push(c)}ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(s*this.count),s,this.count,xu,Kn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ao extends Jn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ia=new N,Da=new N,lf=new De,Xr=new wo,sa=new fi,Bc=new N,uf=new N;class Cu extends St{constructor(e=new bt,t=new Ao){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ia.fromBufferAttribute(t,s-1),Da.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ia.distanceTo(Da);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,e.ray.intersectsSphere(sa)===!1)return;lf.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(lf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const d=u.getX(_),v=u.getX(_+1),y=ra(this,e,Xr,c,d,v);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),d=ra(this,e,Xr,c,_,m);d&&t.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const d=ra(this,e,Xr,c,_,_+1);d&&t.push(d)}if(this.isLineLoop){const _=ra(this,e,Xr,c,g-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ra(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(Ia.fromBufferAttribute(o,s),Da.fromBufferAttribute(o,r),t.distanceSqToSegment(Ia,Da,Bc,uf)>n)return;Bc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Bc);if(!(c<e.near||c>e.far))return{distance:c,point:uf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const hf=new N,ff=new N;class Ya extends Cu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hf.fromBufferAttribute(t,s),ff.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hf.distanceTo(ff);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zv extends Cu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Lu extends Jn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const df=new De,Xl=new wo,oa=new fi,aa=new N;class Dd extends St{constructor(e=new bt,t=new Lu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,e.ray.intersectsSphere(oa)===!1)return;df.copy(s).invert(),Xl.copy(e.ray).applyMatrix4(df);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,_=p;g<_;g++){const m=l.getX(g);aa.fromBufferAttribute(h,m),pf(aa,m,c,s,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,_=p;g<_;g++)aa.fromBufferAttribute(h,g),pf(aa,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function pf(i,e,t,n,s,r,o){const a=Xl.distanceSqToPoint(i);if(a<t){const c=new N;Xl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Jv extends Ht{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $a extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new N,u=new Ze;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=n+h/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class yt extends bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],p=[];let g=0;const _=[],m=n/2;let d=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(p,2));function v(){const x=new N,R=new N;let E=0;const b=(t-e)/n;for(let A=0;A<=r;A++){const S=[],M=A/r,P=M*(t-e)+e;for(let I=0;I<=s;I++){const U=I/s,z=U*c+a,K=Math.sin(z),j=Math.cos(z);R.x=P*K,R.y=-M*n+m,R.z=P*j,h.push(R.x,R.y,R.z),x.set(K,b,j).normalize(),f.push(x.x,x.y,x.z),p.push(U,1-M),S.push(g++)}_.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){const M=_[S][A],P=_[S+1][A],I=_[S+1][A+1],U=_[S][A+1];(e>0||S!==0)&&(u.push(M,P,U),E+=3),(t>0||S!==r-1)&&(u.push(P,I,U),E+=3)}l.addGroup(d,E,0),d+=E}function y(x){const R=g,E=new Ze,b=new N;let A=0;const S=x===!0?e:t,M=x===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;const P=g;for(let I=0;I<=s;I++){const z=I/s*c+a,K=Math.cos(z),j=Math.sin(z);b.x=S*j,b.y=m*M,b.z=S*K,h.push(b.x,b.y,b.z),f.push(0,M,0),E.x=K*.5+.5,E.y=j*.5*M+.5,p.push(E.x,E.y),g++}for(let I=0;I<s;I++){const U=R+I,z=P+I;x===!0?u.push(z,z+1,U):u.push(z+1,z,U),A+=3}l.addGroup(d,A,x===!0?1:2),d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class an extends yt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new an(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ja extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new N,x=new N,R=new N;for(let E=0;E<t.length;E+=3)p(t[E+0],y),p(t[E+1],x),p(t[E+2],R),c(y,x,R,v)}function c(v,y,x,R){const E=R+1,b=[];for(let A=0;A<=E;A++){b[A]=[];const S=v.clone().lerp(x,A/E),M=y.clone().lerp(x,A/E),P=E-A;for(let I=0;I<=P;I++)I===0&&A===E?b[A][I]=S:b[A][I]=S.clone().lerp(M,I/P)}for(let A=0;A<E;A++)for(let S=0;S<2*(E-A)-1;S++){const M=Math.floor(S/2);S%2===0?(f(b[A][M+1]),f(b[A+1][M]),f(b[A][M])):(f(b[A][M+1]),f(b[A+1][M+1]),f(b[A+1][M]))}}function l(v){const y=new N;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){const v=new N;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const x=m(v)/2/Math.PI+.5,R=d(v)/Math.PI+.5;o.push(x,1-R)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],R=o[v+4],E=Math.max(y,x,R),b=Math.min(y,x,R);E>.9&&b<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,y){const x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const v=new N,y=new N,x=new N,R=new N,E=new Ze,b=new Ze,A=new Ze;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),E.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),R.copy(v).add(y).add(x).divideScalar(3);const P=m(R);_(E,M+0,v,P),_(b,M+2,y,P),_(A,M+4,x,P)}}function _(v,y,x,R){R<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ja(e.vertices,e.indices,e.radius,e.details)}}class Ts extends ja{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ts(e.radius,e.detail)}}class Ci extends ja{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ci(e.radius,e.detail)}}class es extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new N,f=new N,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){const v=[],y=d/n;let x=0;d===0&&o===0?x=.5/t:d===n&&c===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){const E=R/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(E+x,1-y),v.push(l++)}u.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){const y=u[d][v+1],x=u[d][v],R=u[d+1][v],E=u[d+1][v+1];(d!==0||o>0)&&p.push(y,x,E),(d!==n-1||c<Math.PI)&&p.push(x,R,E)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ts extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,v=(s+1)*p+g;o.push(_,m,v),o.push(m,d,v)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ve extends Jn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dd,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class di extends Ve{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function ca(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eM(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function mf(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Nd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class Ro{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class tM extends Ro{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=e,a=2*t-n;break;case sh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ih:o=e,c=2*n-t;break;case sh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let R=0;R!==a;++R)r[R]=d*o[u+R]+v*o[l+R]+y*o[c+R]+x*o[h+R];return r}}class nM extends Ro{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}}class iM extends Ro{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class pi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new iM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tM(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case xo:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Qv(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ac,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{const h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){const _=t[h+g];if(_!==t[f+g]||_!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=xo;class Ar extends pi{constructor(e,t,n){super(e,t,n)}}Ar.prototype.ValueTypeName="bool";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=_o;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;class Ud extends pi{}Ud.prototype.ValueTypeName="color";class yr extends pi{}yr.prototype.ValueTypeName="number";class sM extends Ro{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Gn.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Sr extends pi{InterpolantFactoryMethodLinear(e){return new sM(this.times,this.values,this.getValueSize(),e)}}Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class Rr extends pi{constructor(e,t,n){super(e,t,n)}}Rr.prototype.ValueTypeName="string";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=_o;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;class Er extends pi{}Er.prototype.ValueTypeName="vector";class rM{constructor(e="",t=-1,n=[],s=om){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(aM(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(pi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=eM(c);c=mf(c,1,u),l=mf(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new yr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,p,g,_){if(p.length!==0){const m=[],d=[];Nd(p,m,d,g),m.length!==0&&_.push(new h(f,m,d))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const p={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)p[f[g].morphTargets[_]]=-1;for(const _ in p){const m=[],d=[];for(let v=0;v!==f[g].morphTargets.length;++v){const y=f[g];m.push(y.time),d.push(y.morphTarget===_?1:0)}s.push(new yr(".morphTargetInfluence["+_+"]",m,d))}c=p.length*o}else{const p=".bones["+t[h].name+"]";n(Er,p+".position",f,"pos",s),n(Sr,p+".quaternion",f,"rot",s),n(Er,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function oM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yr;case"vector":case"vector2":case"vector3":case"vector4":return Er;case"color":return Ud;case"quaternion":return Sr;case"bool":case"boolean":return Ar;case"string":return Rr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function aM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=oM(i.type);if(i.times===void 0){const t=[],n=[];Nd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class cM{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}}const lM=new cM;class Cr{constructor(e){this.manager=e!==void 0?e:lM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Cr.DEFAULT_MATERIAL_NAME="__DEFAULT";const yi={};class uM extends Error{constructor(e,t){super(e),this.response=t}}class Fd extends Cr{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ki.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:s});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=yi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0;let _=0;const m=new ReadableStream({start(d){v();function v(){h.read().then(({done:y,value:x})=>{if(y)d.close();else{_+=x.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let E=0,b=u.length;E<b;E++){const A=u[E];A.onProgress&&A.onProgress(R)}d.enqueue(x),v()}},y=>{d.error(y)})}}});return new Response(m)}else throw new uM(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Ki.add(e,l);const u=yi[e];delete yi[e];for(let h=0,f=u.length;h<f;h++){const p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=yi[e];if(u===void 0)throw this.manager.itemError(e),l;delete yi[e];for(let h=0,f=u.length;h<f;h++){const p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class hM extends Cr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ki.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=vo("img");function c(){u(),Ki.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class fM extends Cr{constructor(e){super(e)}load(e,t,n,s){const r=new Ht,o=new hM(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ka extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Od extends Ka{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const kc=new De,gf=new N,_f=new N;class Pu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bu,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(gf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class dM extends Pu{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class cr extends Ka{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const xf=new De,qr=new N,zc=new N;class pM extends Pu{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(qr),zc.copy(n.position),zc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zc),n.updateMatrixWorld(),s.makeTranslation(-qr.x,-qr.y,-qr.z),xf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xf)}}class Iu extends Ka{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class mM extends Pu{constructor(){super(new wu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bd extends Ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new mM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ao{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class gM extends Cr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ki.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ki.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ki.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ki.add(e,c),r.manager.itemStart(e)}}const Du="\\[\\]\\.:\\/",_M=new RegExp("["+Du+"]","g"),Nu="[^"+Du+"]",xM="[^"+Du.replace("\\.","")+"]",vM=/((?:WC+[\/:])*)/.source.replace("WC",Nu),MM=/(WCOD+)?/.source.replace("WCOD",xM),yM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),SM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),EM=new RegExp("^"+vM+MM+yM+SM+"$"),bM=["material","materials","bones","map"];class wM{constructor(e,t,n){const s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class xt{constructor(e,t,n){this.path=t,this.parsedPath=n||xt.parseTrackName(t),this.node=xt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new xt.Composite(e,t,n):new xt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_M,"")}static parseTrackName(e){const t=EM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);bM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=xt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}xt.Composite=wM;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const vf=new De;class TM{constructor(e,t,n=0,s=1/0){this.ray=new wo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Eu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vf),this}intersectObject(e,t=!0,n=[]){return ql(e,this,n,t),n.sort(Mf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ql(e[s],this,n,t);return n.sort(Mf),n}}function Mf(i,e){return i.distance-e.distance}function ql(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)ql(r[o],e,t,!0)}}class AM extends Ya{constructor(e=10,t=10,n=4473924,s=8947848){n=new ge(n),s=new ge(s);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,p=0,g=-a;f<=t;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const _=f===r?n:s;_.toArray(l,p),p+=3,_.toArray(l,p),p+=3,_.toArray(l,p),p+=3,_.toArray(l,p),p+=3}const u=new bt;u.setAttribute("position",new it(c,3)),u.setAttribute("color",new it(l,3));const h=new Ao({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:du}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=du);function Ai(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new bt;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=yf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const p=[];for(let _=0;_<o[u].length;++_)p.push(o[u][_][f]);const g=yf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function yf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new kt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){const _=u.getComponent(f,g);a.setComponent(f+h,g,_)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Sf(i,e){if(e===am)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zl||e===fd){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===zl)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class kd extends Cr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new IM(t)}),this.register(function(t){return new DM(t)}),this.register(function(t){return new GM(t)}),this.register(function(t){return new VM(t)}),this.register(function(t){return new WM(t)}),this.register(function(t){return new UM(t)}),this.register(function(t){return new FM(t)}),this.register(function(t){return new OM(t)}),this.register(function(t){return new BM(t)}),this.register(function(t){return new PM(t)}),this.register(function(t){return new kM(t)}),this.register(function(t){return new NM(t)}),this.register(function(t){return new HM(t)}),this.register(function(t){return new zM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new XM(t)}),this.register(function(t){return new qM(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=ao.extractUrlBase(e);o=ao.resolveURL(l,this.path)}else o=ao.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Fd(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===zd){try{o[rt.KHR_BINARY_GLTF]=new YM(e)}catch(h){s&&s(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new o1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new LM;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new $M(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new jM;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new KM;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function RM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class CM{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new ge(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],dn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bd(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Iu(u),l.distance=h;break;case"spot":l=new cr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ei(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class LM{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){const s=[];e.color=new ge(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(s)}}class PM{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class IM{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ze(a,a)}return Promise.all(r)}}class DM{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class NM{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class UM{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],dn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Bt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class FM{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class OM{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(a[0],a[1],a[2],dn),Promise.all(r)}}class BM{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class kM{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(a[0],a[1],a[2],dn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Bt)),Promise.all(r)}}class zM{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class HM{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:di}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class GM{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class VM{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class WM{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class XM{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,s.mode,s.filter),p})})}else return null}}class qM{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Pn.TRIANGLES&&l.mode!==Pn.TRIANGLE_STRIP&&l.mode!==Pn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,p=[];for(const g of h){const _=new De,m=new N,d=new Gn,v=new N(1,1,1),y=new Di(g.geometry,g.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,x),c.SCALE&&v.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,_.compose(m,d,v));for(const x in c)if(x==="_COLOR_0"){const R=c[x];y.instanceColor=new Wl(R.array,R.itemSize,R.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);St.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const zd="glTF",Yr=12,Ef={JSON:1313821514,BIN:5130562};class YM{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Yr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Yr,r=new DataView(e,Yr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Ef.JSON){const l=new Uint8Array(e,Yr+o,a);this.content=n.decode(l)}else if(c===Ef.BIN){const l=Yr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class $M{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=Yl[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=Yl[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],p=lr[f.componentType];l[h]=p.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(p){for(const g in p.attributes){const _=p.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}h(p)},a,l,dn,f)})})}}class jM{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class KM{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}}class Hd extends Ro{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,p=f*h,g=e*l,_=g-l,m=-2*p+3*f,d=p-f,v=1-m,y=d-f+h;for(let x=0;x!==a;x++){const R=o[_+x+a],E=o[_+x+c]*u,b=o[g+x+a],A=o[g+x]*u;r[x]=v*R+y*E+m*b+d*A}return r}}const ZM=new Gn;class JM extends Hd{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return ZM.fromArray(r).normalize().toArray(r),r}}const Pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bf={9728:fn,9729:Dt,9984:nd,9985:Ma,9986:Kr,9987:Fn},wf={33071:ji,33648:La,10497:ci},Hc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},QM={CUBICSPLINE:void 0,LINEAR:xo,STEP:_o},Gc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function e1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ve({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),i.DefaultMaterial}function ls(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ei(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function t1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function n1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function i1(i){let e;const t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vc(t.attributes):e=i.indices+":"+Vc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Vc(i.targets[n]);return e}function Vc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $l(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function s1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const r1=new De;class o1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new RM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new fM(this.options.manager):this.textureLoader=new gM(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ls(r,a,s),Ei(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(ao.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Hc[s.type],a=lr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new kt(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Hc[s.type],l=lr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let _,m;if(p&&p!==h){const d=Math.floor(f/p),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count;let y=t.cache.get(v);y||(_=new l(a,d*p,s.count*p/u),y=new Ld(_,p/u),t.cache.add(v,y)),m=new Mo(y,c,f%p/u,g)}else a===null?_=new l(s.count*c):_=new l(a,f,s.count*c),m=new kt(_,c,g);if(s.sparse!==void 0){const d=Hc.SCALAR,v=lr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,R=new v(o[1],y,s.sparse.count*d),E=new l(o[2],x,s.sparse.count*c);a!==null&&(m=new kt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,A=R.length;b<A;b++){const S=R[b];if(m.setX(S,E[b*c]),c>=2&&m.setY(S,E[b*c+1]),c>=3&&m.setZ(S,E[b*c+2]),c>=4&&m.setW(S,E[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=bf[f.magFilter]||Dt,u.minFilter=bf[f.minFilter]||Fn,u.wrapS=wf[f.wrapS]||ci,u.wrapT=wf[f.wrapT]||ci,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==fn&&u.minFilter!==Dt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Ht(_);m.needsUpdate=!0,f(m)}),t.load(ao.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Ei(h,o),h.userData.mimeType=o.mimeType||s1(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Lu,Jn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Ao,Jn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ve}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){const h=s[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],dn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Bt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=wn);const u=r.alphaMode||Gc.OPAQUE;if(u===Gc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Gc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ze(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Nt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nt){const h=r.emissiveFactor;a.emissive=new ge().setRGB(h[0],h[1],h[2],dn)}return r.emissiveTexture!==void 0&&o!==Nt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Ei(h,r),t.associations.set(h,{materials:e}),r.extensions&&ls(s,h,r),h})}createUniqueName(e){const t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Tf(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=i1(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Tf(new bt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?e1(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,g=u.length;p<g;p++){const _=u[p],m=o[p];let d;const v=l[p];if(m.mode===Pn.TRIANGLES||m.mode===Pn.TRIANGLE_STRIP||m.mode===Pn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new $v(_,v):new re(_,v),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Pn.TRIANGLE_STRIP?d.geometry=Sf(d.geometry,fd):m.mode===Pn.TRIANGLE_FAN&&(d.geometry=Sf(d.geometry,zl));else if(m.mode===Pn.LINES)d=new Ya(_,v);else if(m.mode===Pn.LINE_STRIP)d=new Cu(_,v);else if(m.mode===Pn.LINE_LOOP)d=new Zv(_,v);else if(m.mode===Pn.POINTS)d=new Dd(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&n1(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Ei(d,r),m.extensions&&ls(s,d,m),t.assignFinalMaterial(d),h.push(d)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&ls(s,h[0],r),h[0];const f=new Ke;r.extensions&&ls(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=h.length;p<g;p++)f.add(h[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(ht.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new wu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ei(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const f=new De;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ru(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const p=s.channels[h],g=s.samplers[p.sampler],_=p.target,m=_.node,d=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],p=h[1],g=h[2],_=h[3],m=h[4],d=[];for(let v=0,y=f.length;v<y;v++){const x=f[v],R=p[v],E=g[v],b=_[v],A=m[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const S=n._createAnimationTracks(x,R,E,b,A);if(S)for(let M=0;M<S.length;M++)d.push(S[M])}return new rM(r,void 0,d)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,r1)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Id:l.length>1?u=new Ke:l.length===1?u=l[0]:u=new St,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ei(u,r),r.extensions&&ls(n,u,r),r.matrix!==void 0){const h=new De;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Ke;n.name&&(r.name=s.createUniqueName(n.name)),Ei(r,n),n.extensions&&ls(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[f,p]of s.associations)(f instanceof Jn||f instanceof Ht)&&h.set(f,p);return u.traverse(f=>{const p=s.associations.get(f);p!=null&&h.set(f,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];Wi[r.path]===Wi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Wi[r.path]){case Wi.weights:l=yr;break;case Wi.rotation:l=Sr;break;case Wi.position:case Wi.scale:l=Er;break;default:switch(n.itemSize){case 1:l=yr;break;case 2:case 3:default:l=Er;break}break}const u=s.interpolation!==void 0?QM[s.interpolation]:xo,h=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){const g=new l(c[f]+"."+Wi[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=$l(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Sr?JM:Hd;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function a1(i,e,t){const n=e.attributes,s=new Tn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){const u=$l(lr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new N,c=new N;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){const _=$l(lr[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new fi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Tf(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=Yl[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ct.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Ei(i,e),a1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?t1(i,e.targets,t):i})}const Gd=-.0359113,c1=214.155,Vd=-930,Xt=450,br=30,jl=150,co=11,Na=-.3,Ua=12,Kl=12.7,Qr=2.6,Zl=20,l1=75,Jl=15,u1=40,h1=45,Af=6,Za=-br+.6,f1=15914683,d1="1770112330",Fa=Xt*2,Wd=Math.atan(Gd),Oa=Math.cos(Wd),Ba=Math.sin(Wd),Ql=-Ba,eu=Oa,tu=Vd,nu=Gd*Vd+c1;function Uu(i,e){return{x:tu+i*Oa+e*Ql,z:nu+i*Ba+e*eu}}const p1=new De().set(Ql,0,eu,-(tu*Ql+nu*eu),0,1,0,-br,-Oa,0,-Ba,tu*Oa+nu*Ba,0,0,0,1);function Rf(i,e,t){const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)}function Xd(i,e){const t=br+Na;if(i<0){const n=-i;if(n<=Ua)return t;const s=br+Qr-.1;return n<=Zl?s:ht.lerp(s,e,Rf(Zl,l1,n))}return i<=Jl?t:ht.lerp(t,e,Rf(Jl,u1,i))}function Fu(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function m1(i){const e=i.geometry,t=e.attributes.position,n=e.attributes.uv,s=t.count,r=new Float64Array(s*3),o=new N;let a=1/0,c=1/0,l=-1/0,u=-1/0;for(let d=0;d<s;d++)o.fromBufferAttribute(t,d).applyMatrix4(i.matrixWorld),r[d*3]=o.x,r[d*3+1]=o.y,r[d*3+2]=o.z,a=Math.min(a,o.x),l=Math.max(l,o.x),c=Math.min(c,o.z),u=Math.max(u,o.z);const h=e.index?e.index.array:Array.from({length:s},(d,v)=>v),f=48,p=(l-a)/f,g=(u-c)/f,_=Array.from({length:f*f},()=>[]),m=(d,v)=>[Math.min(f-1,Math.max(0,Math.floor((d-a)/p))),Math.min(f-1,Math.max(0,Math.floor((v-c)/g)))];for(let d=0;d<h.length;d+=3){const v=h[d],y=h[d+1],x=h[d+2],R=[r[v*3],r[y*3],r[x*3]],E=[r[v*3+2],r[y*3+2],r[x*3+2]],[b,A]=m(Math.min(...R),Math.min(...E)),[S,M]=m(Math.max(...R),Math.max(...E));for(let P=A;P<=M;P++)for(let I=b;I<=S;I++)_[P*f+I].push(d)}return function(v,y){const[x,R]=m(v,y);for(const E of _[R*f+x]){const b=h[E],A=h[E+1],S=h[E+2],M=r[b*3],P=r[b*3+2],I=r[A*3],U=r[A*3+2],z=r[S*3],K=r[S*3+2],j=(U-K)*(M-z)+(z-I)*(P-K);if(Math.abs(j)<1e-9)continue;const ne=((U-K)*(v-z)+(z-I)*(y-K))/j,D=((K-P)*(v-z)+(M-z)*(y-K))/j,O=1-ne-D;if(ne<-1e-6||D<-1e-6||O<-1e-6)continue;const Z=ne*r[b*3+1]+D*r[A*3+1]+O*r[S*3+1],J=n?ne*n.getX(b)+D*n.getX(A)+O*n.getX(S):0,W=n?ne*n.getY(b)+D*n.getY(A)+O*n.getY(S):0;return{h:Z,u:J,v:W}}return null}}function g1(i){return(e,t)=>{const{x:n,z:s}=Uu(e,t),r=i(n,s);return Xd(t,r?r.h:0)-br}}function _1(i=256,e=7){const t=Fu(e);let n=new Float32Array(i*i).map(()=>t());for(let c=0;c<2;c++){const l=new Float32Array(i*i);for(let u=0;u<i;u++)for(let h=0;h<i;h++){let f=0;for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++)f+=n[(u+p+i)%i*i+(h+g+i)%i];l[u*i+h]=f/9}n=l}let s=1/0,r=-1/0;for(const c of n)s=Math.min(s,c),r=Math.max(r,c);const o=new Uint8Array(i*i*4);for(let c=0;c<i*i;c++){const l=Math.round(255*(n[c]-s)/(r-s));o.set([l,l,l,255],c*4)}const a=new Ui(o,i,i);return a.wrapS=a.wrapT=ci,a.magFilter=Dt,a.minFilter=Fn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function x1(){const t=Fu(21),n=new Uint8Array(8192*4),s=16;for(let o=0;o<64/s;o++){let a=Math.floor(t()*20);const c=[];for(;a<168;)c.push(a),a+=18+Math.floor(t()*22);for(let l=0;l<c.length;l++){const u=.72+t()*.36,h=t()*14,f=[204+h,188+h*.6,160].map(p=>p*u);for(let p=c[l];p<(c[l+1]??168);p++)for(let g=o*s;g<(o+1)*s;g++){const _=(p%128+128)%128,m=g%s<2||p-c[l]<2,d=.93+t()*.12,v=m?[92,86,76]:f.map(y=>y*d);n.set([Math.min(255,v[0]),Math.min(255,v[1]),Math.min(255,v[2]),255],(g*128+_)*4)}}}const r=new Ui(n,128,64);return r.colorSpace=Bt,r.wrapS=r.wrapT=ci,r.magFilter=Dt,r.minFilter=Fn,r.generateMipmaps=!0,r.needsUpdate=!0,r}function v1(){const i=new Set([-co,co,-Ua,-Kl,-Zl,Jl]);for(let n=-40;n<=40;n+=1.5)i.add(+n.toFixed(2));let e=40,t=2;for(;e<jl;)e=Math.min(jl,e+t),i.add(e),t=Math.min(12,t*1.15);for(e=-40,t=2;e>-600;)e=Math.max(-600,e-t),i.add(e),t=Math.min(20,t*1.1);return[...i].sort((n,s)=>n-s)}function M1(i,e){const t=new Ve({map:i,roughness:1,metalness:0});return t.onBeforeCompile=n=>{n.uniforms.uDetail={value:e},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLocalPos;
varying vec3 vLocalNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLocalPos = transformed;
vLocalNormal = objectNormal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLocalPos;
varying vec3 vLocalNormal;
uniform sampler2D uDetail;`).replace("#include <map_fragment>",`#include <map_fragment>
        float slope = 1.0 - clamp(abs(normalize(vLocalNormal).y), 0.0, 1.0);
        float n1 = texture2D(uDetail, vLocalPos.xz * 0.13).r;
        float n2 = texture2D(uDetail, vLocalPos.xz * 0.021 + 0.37).r;
        float n3 = texture2D(uDetail, vLocalPos.xz * 0.0047 + 0.71).r;
        float strata = texture2D(uDetail, vec2((vLocalPos.x + vLocalPos.z) * 0.012, vLocalPos.y * 0.09)).r;
        float crack = texture2D(uDetail, vec2((vLocalPos.x - vLocalPos.z) * 0.05, vLocalPos.y * 0.31)).r;
        vec3 rockLight = vec3(0.74, 0.63, 0.47);
        vec3 rockDark = vec3(0.40, 0.33, 0.25);
        vec3 rock = mix(rockDark, rockLight, smoothstep(0.25, 0.75, strata)) * (0.8 + 0.38 * n1);
        rock *= 0.78 + 0.22 * smoothstep(0.2, 0.45, crack);
        // Macchia: grüne Buschflecken, die sich auch an steilen Hängen festkrallen
        vec3 green = mix(vec3(0.075, 0.15, 0.045), vec3(0.19, 0.27, 0.09), n1);
        float macchia = smoothstep(0.46, 0.62, n2 * 0.6 + n3 * 0.62 - slope * 0.32);
        rock = mix(rock, green, macchia * 0.9);
        float rockMix = smoothstep(0.32, 0.56, slope + (n2 - 0.5) * 0.3);
        vec3 ground = diffuseColor.rgb * vec3(0.98, 1.12, 0.84) * (0.72 + 0.5 * n1);
        ground = mix(ground, green * 1.35, 0.4 * smoothstep(0.35, 0.7, n3));
        vec3 col = mix(ground, rock, rockMix);
        // Brandung: heller Saum direkt über dem Meeresspiegel
        float foam = 1.0 - smoothstep(0.0, 1.3, vLocalPos.y - (${Za.toFixed(2)}));
        col = mix(col, vec3(0.86, 0.9, 0.88), foam * (0.55 + 0.4 * n1));
        diffuseColor.rgb = col;`)},t}function y1(i,e){const t=v1(),n=Math.round(Xt/3),s=[],r=[],o=[];for(let u=0;u<=n;u++){const h=u/n*Xt;for(const f of t){const{x:p,z:g}=Uu(h,f),_=i(p,g)||{h:0,u:0,v:0};s.push(f,Xd(f,_.h)-br,-h),r.push(_.u,_.v)}}const a=t.length;for(let u=0;u<n;u++)for(let h=0;h<a-1;h++){const f=u*a+h,p=f+a;o.push(f,f+1,p,p,f+1,p+1)}const c=new bt;if(c.setAttribute("position",new it(s,3)),c.setAttribute("uv",new it(r,2)),c.setIndex(o),c.computeVertexNormals(),c.attributes.normal.getY(Math.floor(a/2))<0){for(let u=0;u<o.length;u+=3)[o[u+1],o[u+2]]=[o[u+2],o[u+1]];c.setIndex(o),c.computeVertexNormals()}const l=new re(c,e);return l.name="amalfi-terrain",l.receiveShadow=!0,l}function S1(){const i=x1();i.repeat.set(Xt/2.6,Qr/1.3);const e=Xt,t=new re(new ve(Kl-Ua,Qr-Na,e),new Ve({map:i,roughness:.95}));t.position.set(-24.7/2,(Qr+Na)/2,-e/2),t.name="amalfi-wall",t.receiveShadow=!0,t.castShadow=!0;const n=new re(new ve(Kl-Ua+.2,.16,e),new Ve({color:15130059,roughness:.8}));return n.position.set(-24.7/2,Qr+.08,-e/2),n.name="amalfi-wall-cap",n.receiveShadow=!0,[t,n]}const ka=[15254138,15920352,15316130,15783048,14260844,16117990];function ti(i,e,t,n,s){const r=new ve(i,e,t);r.applyMatrix4(s);const o=new ge(n),a=[];for(let c=0;c<r.attributes.position.count;c++)a.push(o.r,o.g,o.b);return r.setAttribute("color",new it(a,3)),r.deleteAttribute("uv"),r}function E1(i,e,t,n,s){const r=new an(Math.SQRT1_2,1,4,1);r.rotateY(Math.PI/4),r.scale(e,t,i),r.translate(0,t/2,0),r.applyMatrix4(s);const o=(r.index,r),a=new ge(n),c=[];for(let l=0;l<o.attributes.position.count;l++)c.push(a.r,a.g,a.b);return o.setAttribute("color",new it(c,3)),o.deleteAttribute("uv"),o.index,o}function Wc(i,e,t,n,s,r){const o=9+e()*5,a=7+e()*2.5,c=2+(e()<.45?1:0),l=3.1,u=[[-1,-1],[1,-1],[-1,1],[1,1],[0,0]].map(([d,v])=>t(n+d*o/2,s+v*a/2)),h=Math.min(...u)-.8,f=Math.max(...u),p=f+c*l,g=ka[Math.floor(e()*ka.length)],_=(d,v,y)=>new De().makeTranslation(s+d*r,v,-n+y);i.push(ti(a+.3,f-h+.4,o+.3,12167564,_(0,(h+f+.4)/2,0))),i.push(ti(a,p-f,o,g,_(0,(p+f)/2,0))),e()<.62?(i.push(ti(a+.25,.5,o+.25,15986662,_(0,p+.25,0))),i.push(ti(a-.6,.52,o-.6,g,_(0,p+.27,0))),e()<.5&&i.push(ti(2.4,2.2,2.6,g,_(-a*.2,p+1.1,o*.2)))):i.push(E1(o+.8,a+.8,2.2+e(),11818298,_(0,p,0)));const m=Math.max(2,Math.floor(o/2.6));for(let d=0;d<c;d++){const v=f+d*l+1.7;for(let y=0;y<m;y++){const x=(y-(m-1)/2)*(o/m);i.push(ti(.12,1.45,.95,2832964,_(a/2+.02,v,x))),i.push(ti(.1,1.5,.42,4025163,_(a/2+.05,v,x-.72))),i.push(ti(.1,1.5,.42,4025163,_(a/2+.05,v,x+.72)))}}if(c>1){const d=f+l;i.push(ti(1.1,.18,o*.8,15525592,_(a/2+.55,d,0))),i.push(ti(.08,.9,o*.8,16052714,_(a/2+1.06,d+.5,0)))}return{s:n,d:s,r:Math.max(o,a)/2+2}}function b1(i,e){const t=[],n=[];for(let o=18+i()*15;o<Xt-18;o+=48+i()*40)n.push(Wc(t,i,e,o,-(26+i()*14),1));for(let o=40+i()*30;o<Xt-20;o+=90+i()*60)n.push(Wc(t,i,e,o,-(52+i()*16),1));for(let o=70+i()*40;o<Xt-30;o+=150+i()*80)n.push(Wc(t,i,e,o,24+i()*6,-1));const s=Ai(t,!1);t.forEach(o=>o.dispose());const r=new re(s,new Ve({vertexColors:!0,roughness:.86}));return r.name="amalfi-villas",r.castShadow=!0,r.receiveShadow=!0,{mesh:r,spots:n}}const Cf=[12855420,14702238,13777514,15986406,15306672];function w1(i,e,t){const n=[],s=[],r=(_,m,d=0)=>t.every(v=>Math.hypot(v.s-_,v.d-m)>v.r+d),o=_=>_>4&&_<Xt-4,a=(_,m,d)=>{if(!o(m))return;const v=Math.min(e(m,d),e(m+.8,d),e(m-.8,d),e(m,d+.8),e(m,d-.8))-.3;if(v<Za+2)return;const y=d,x=-m;if(_==="cypress"){const R=7+i()*5,E=.85+i()*.5;n.push([y,v,x,.18,1.6,.18]),s.push([y,v+1.2+R/2,x,E,R/2,E,2837039])}else if(_==="pine"){const R=6+i()*4,E=2.8+i()*1.6;n.push([y,v,x,.26,R,.26]),s.push([y,v+R+.4,x,E,1.1+i()*.5,E*(.85+i()*.3),3956275])}else if(_==="lemon"){const R=.9+i()*.4;n.push([y,v,x,.1,.8,.1]),s.push([y,v+.8+R*.7,x,R,R*.8,R,i()<.5?3103274:3828270])}else if(_==="flower"){const R=.55+i()*.4;n.push([y,v,x,.04,.3,.04]),s.push([y,v+.35+R*.6,x,R,R*.75,R,Cf[Math.floor(i()*Cf.length)]])}else{const R=1.6+i()*.9;n.push([y,v,x,.2,1.6,.2]),s.push([y,v+1.6+R*.55,x,R,R*.65,R,7767130])}};for(let _=6;_<Xt-6;_+=3.6)if(!(Math.sin(_*.021)<-.25))for(const m of[-15.4,-18.3])r(_,m,1.5)&&i()<.85&&a("lemon",_+i()*.6,m+i()*.4);for(const _ of t)if(_.d<0)for(const m of[-1,1])i()<.8&&a("cypress",_.s+m*(_.r+1.5),_.d+(i()-.5)*4);for(let _=0;_<70;_++){const m=i()*Xt,d=-(22+i()*55);r(m,d,2)&&a(i()<.55?"olive":"cypress",m,d)}for(let _=0;_<26;_++){const m=i()*Xt,d=-(28+i()*48);r(m,d,4)&&a("pine",m,d)}for(let _=8;_<Xt-8;_+=5+i()*9)Math.sin(_*.037+1.3)>-.2&&a("flower",_,12.7+i()*1.4);for(let _=8;_<Xt-8;_+=4+i()*7)Math.sin(_*.029)>.1&&r(_,-13.6,1)&&a("flower",_,-13.5-i()*.3);for(const _ of t)for(let m=0;m<4;m++)a("flower",_.s+(i()-.5)*_.r*1.6,_.d+Math.sign(-_.d)*(_.r*.55+i()));for(let _=0;_<16;_++){const m=i()*Xt,d=19+i()*14;r(m,d,4)&&a(i()<.5?"pine":"olive",m,d)}const c=new yt(.7,1,1,7);c.translate(0,.5,0);const l=new Ci(1,2),u=new Di(c,new Ve({color:5916214,roughness:.95}),n.length),h=new Di(l,new Ve({color:16777215,roughness:.9}),s.length),f=new De,p=new Gn,g=new ge;return n.forEach(([_,m,d,v,y,x],R)=>u.setMatrixAt(R,f.compose(new N(_,m,d),p,new N(v,y,x)))),s.forEach(([_,m,d,v,y,x,R],E)=>{p.setFromAxisAngle(new N(0,1,0),i()*Math.PI*2),h.setMatrixAt(E,f.compose(new N(_,m,d),p,new N(v,y,x))),h.setColorAt(E,g.setHex(R).multiplyScalar(.85+i()*.3))}),[u,h].forEach(_=>{_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),_.castShadow=!0,_.receiveShadow=!0}),h.instanceColor&&(h.instanceColor.needsUpdate=!0),u.name="amalfi-trunks",h.name="amalfi-crowns",[u,h]}function T1(i,e,t){const n=[],s=[],r=(_,m)=>t.every(d=>Math.hypot(d.s-_,d.d-m)>d.r+3);let o=0;for(;s.length<760&&o++<8e3;){const _=5+i()*(Xt-10),d=i()<.1?42+i()*45:-(72+Math.pow(i(),1.3)*300);if(!r(_,d)||Math.sin(_*.031+d*.045)+Math.sin(_*.011-d*.023)<-.4)continue;const v=e(_,d);if(v<Za+3||Math.abs(e(_,d+2)-e(_,d-2))/4>1.4)continue;const x=Math.min(v,e(_,d+1.5),e(_,d-1.5))-.4,R=i();if(R<.35){const E=7+i()*5,b=3+i()*2;n.push([d,x,-_,.3,E,.3]),s.push([d,x+E+.4,-_,b,1.3+i()*.5,b,3824176])}else if(R<.55){const E=8+i()*6,b=1+i()*.5;n.push([d,x,-_,.2,1.5,.2]),s.push([d,x+1.2+E/2,-_,b,E/2,b,2639401])}else{const E=2.2+i()*2.4;s.push([d,x+E*.45,-_,E,E*.6,E,i()<.5?3428394:5662783])}}const a=new yt(.7,1,1,5);a.translate(0,.5,0);const c=new Ci(1,1),l=new Di(a,new Ve({color:5916214,roughness:.95}),n.length),u=new Di(c,new Ve({color:16777215,roughness:.9,flatShading:!0}),s.length),h=new De,f=new Gn,p=new ge,g=new N(0,1,0);return n.forEach(([_,m,d,v,y,x],R)=>l.setMatrixAt(R,h.compose(new N(_,m,d),f.identity(),new N(v,y,x)))),s.forEach(([_,m,d,v,y,x,R],E)=>{f.setFromAxisAngle(g,i()*Math.PI*2),u.setMatrixAt(E,h.compose(new N(_,m,d),f,new N(v,y,x))),u.setColorAt(E,p.setHex(R).multiplyScalar(.8+i()*.35))}),[l,u].forEach(_=>{_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),_.castShadow=!1,_.receiveShadow=!0}),u.instanceColor&&(u.instanceColor.needsUpdate=!0),l.name="amalfi-far-trunks",u.name="amalfi-far-crowns",[l,u]}function A1(){const i=new Qn({side:Yt,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new ge(4161480)},uMid:{value:new ge(10273760)},uHorizon:{value:new ge(f1)},uSunDir:{value:new N(.55,.1,-1).normalize()},uSun:{value:new ge(16773590)},uGlow:{value:new ge(16758904)}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSun; uniform vec3 uGlow; varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.16, h));
        col = mix(col, uTop, smoothstep(0.14, 0.6, h));
        float sd = max(dot(d, uSunDir), 0.0);
        col += uGlow * (pow(sd, 6.0) * 0.45 + pow(sd, 40.0) * 0.6);
        col += uSun * smoothstep(0.9993, 0.9997, sd) * 4.0;
        col = mix(col, uHorizon, 1.0 - smoothstep(-0.05, 0.0, h));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),e=new re(new es(560,32,16),i);return e.name="amalfi-sky",e.renderOrder=-1,e.frustumCulled=!1,e}function R1(i,e){const t=i.geometry.clone();t.applyMatrix4(new De().multiplyMatrices(p1,i.matrixWorld));const n=t.attributes.position,s=t.attributes._featureindex,r=n.count,o=g=>s?s.getX(g):"v"+g,a=new Set;for(let g=0;g<r;g++){const _=n.getX(g),m=-n.getZ(g);(m<Af||m>Xt-Af||_<-600||_>jl||_<0&&_>-80||_>=0&&_<h1)&&a.add(o(g))}const c=t.index?t.index.array:Array.from({length:r},(g,_)=>_),l=[],u=new Set;for(let g=0;g<c.length;g+=3){const _=c[g],m=c[g+1],d=c[g+2];a.has(o(_))||a.has(o(m))||a.has(o(d))||(l.push(_,m,d),u.add(s?o(_):0))}if(!l.length)return{mesh:null,count:0};t.setIndex(l),t.clearGroups();const h=new ge,f=new Float32Array(r*3);for(let g=0;g<r;g++){const _=s?s.getX(g):0;h.setHex(e?11818298:ka[Math.abs(Math.round(_*7919))%ka.length]),f.set([h.r,h.g,h.b],g*3)}t.setAttribute("color",new kt(f,3)),t.computeBoundingSphere();const p=new re(t,new Ve({vertexColors:!0,roughness:.85}));return p.name=i.name,p.castShadow=!0,p.receiveShadow=!0,{mesh:p,count:u.size}}function C1(){const i={uTime:{value:0},uOffset:{value:0}},e=new Ve({color:1415085,roughness:.14,metalness:.05});e.onBeforeCompile=n=>{n.uniforms.uTime=i.uTime,n.uniforms.uOffset=i.uOffset,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSeaPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSeaPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSeaPos;
uniform float uTime;
uniform float uOffset;`).replace("#include <color_fragment>",`#include <color_fragment>
        float far = smoothstep(60.0, 650.0, vSeaPos.x);
        diffuseColor.rgb = mix(vec3(0.015, 0.40, 0.42), vec3(0.004, 0.075, 0.19), far);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec2 wp = vec2(vSeaPos.x, vSeaPos.z - uOffset);
        float w1 = sin(wp.x * 0.21 + wp.y * 0.13 + uTime * 1.3);
        float w2 = sin(-wp.x * 0.17 + wp.y * 0.29 + uTime * 1.7);
        float w3 = sin(wp.x * 0.61 - wp.y * 0.53 + uTime * 2.4);
        normal = normalize(normal + (viewMatrix * vec4(0.05 * (w1 + 0.5 * w3), 0.0, 0.05 * (w2 + 0.5 * w3), 0.0)).xyz);`)};const t=new re(new Ni(4e3,4e3,1,1),e);return t.rotation.x=-Math.PI/2,t.position.set(0,Za,-400),t.receiveShadow=!0,t.name="amalfi-sea",{sea:t,uniforms:i}}function L1(i){let e=-1/0,t=0,n=0;const s=new De,r=new N;return i.traverse(o=>{if(o.name==="amalfi-terrain"){const a=o.geometry.attributes.position;for(let c=0;c<a.count;c++)Math.abs(a.getX(c))<=co&&(e=Math.max(e,a.getY(c)))}else if(o.isInstancedMesh)for(let a=0;a<o.count;a++){o.getMatrixAt(a,s),r.setFromMatrixPosition(s);const c=Math.max(s.elements[0],s.elements[2],s.elements[8],s.elements[10])||0;Math.abs(r.x)-Math.abs(c)<co&&n++}else if(o.isMesh){o.updateMatrix();const a=o.geometry.attributes.position,c=o.geometry.index?o.geometry.index.array:Array.from({length:a.count},(l,u)=>u);for(const l of c)r.fromBufferAttribute(a,l).applyMatrix4(o.matrix),Math.abs(r.x)<co&&t++}}),{maxTerrainY:e,meshVerts:t,instancesNear:n}}function P1(i){const e=i.scene;e.updateMatrixWorld(!0);let t=null;const n=[];if(e.traverse(E=>{if(!E.isMesh)return;const b=E.name||"",A=b.replace(/\D/g,"").endsWith(d1);if(E.isInstancedMesh)return;if(/buildings/.test(b)){A&&n.push(E);return}if(/water|terrain_base|terrain base/.test(b)||!E.geometry.attributes.uv)return;E.geometry.computeBoundingBox();const S=E.geometry.boundingBox.clone().applyMatrix4(E.matrixWorld),M=Uu(Xt/2,0);M.x>S.min.x&&M.x<S.max.x&&M.z>S.min.z&&M.z<S.max.z&&S.max.y-S.min.y>200&&(t=E)}),!t)throw new Error("Amalfi: Geländekachel 15/17701/12330 nicht gefunden");const s=m1(t),r=g1(s),o=Fu(1906),a=new Ke;a.name="amalfi-half",a.add(y1(s,M1(t.material.map,_1()))),a.add(...S1());const c=b1(o,r);a.add(c.mesh);const l=w1(o,r,c.spots);a.add(...l);const u=T1(o,r,c.spots);a.add(...u);let h=0,f=0;for(const E of n){const b=R1(E,/roofs/.test(E.name));b.mesh&&(a.add(b.mesh),/walls/.test(E.name)&&(h+=b.count))}const p=L1(a),g=()=>{const E=new Ke,b=a.clone(),A=a.clone();return A.scale.z=-1,A.position.z=-Fa,E.add(b,A),E},_=new Ke;_.name="amalfi-coast";const m=[g(),g()];m[0].position.z=100,m[1].position.z=100-Fa,m.forEach(E=>_.add(E)),_.userData.tiles=m;const{sea:d,uniforms:v}=C1();_.add(d),_.add(A1()),_.userData.seaUniforms=v;const y=p.maxTerrainY<=Na+.001&&p.meshVerts===0&&p.instancesNear===0,x={villas:c.spots.length,ownTrees:l[1].count,farTrees:u[1].count,glbHouses:h,glbTrees:f},R=`Amalfiküste geladen (v3): ${x.villas} Villen, ${x.ownTrees} Bäume/Blüten nah, ${x.farTrees} Fernbäume, ${h} GLB-Häuser pro Halbkachel. Korridor ${y?"frei":"NICHT frei"}: max. Geländehöhe ${p.maxTerrainY.toFixed(2)}, Mesh-Vertices ${p.meshVerts}, Instanzen ${p.instancesNear}`;return(y?console.log:console.warn)(R),_.userData.check={...p,...x,ok:y},_}function I1(i,e){const t=i.userData.tiles;if(!t)return;for(const s of t)s.position.z+=e,s.position.z-Fa>60&&(s.position.z-=Fa*t.length);const n=i.userData.seaUniforms;n&&(n.uOffset.value+=e,n.uTime.value=performance.now()/1e3)}const At=11,Qi=-.3;function Lr(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function dt(i,e,t){const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)}const Un=ht.lerp;function Ou(i,e=1){const t=(r,o,a)=>{let c=Math.imul(r*374761393+o*668265263+a*1442695041+e*2246822519,1274126177);return c=Math.imul(c^c>>>13,1274126177),((c^c>>>16)>>>0)/4294967296},n=r=>r*r*(3-2*r);function s(r,o,a,c){const l=Math.max(1,Math.round(i/a)),u=i/l,h=r/u,f=o/u,p=Math.floor(h),g=Math.floor(f),_=n(h-p),m=n(f-g),d=E=>(E%l+l)%l,v=t(d(p),g,c),y=t(d(p+1),g,c),x=t(d(p),g+1,c),R=t(d(p+1),g+1,c);return Un(Un(v,y,_),Un(x,R,_),m)*2-1}return function(o,a,c=150,l=3){let u=0,h=1,f=0,p=c;for(let g=0;g<l;g++)u+=s(o,a,p,g)*h,f+=h,h*=.5,p/=2;return u/f}}function D1(i=256,e=7){const t=Lr(e);let n=new Float32Array(i*i).map(()=>t());for(let c=0;c<2;c++){const l=new Float32Array(i*i);for(let u=0;u<i;u++)for(let h=0;h<i;h++){let f=0;for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++)f+=n[(u+p+i)%i*i+(h+g+i)%i];l[u*i+h]=f/9}n=l}let s=1/0,r=-1/0;for(const c of n)s=Math.min(s,c),r=Math.max(r,c);const o=new Uint8Array(i*i*4);for(let c=0;c<i*i;c++){const l=Math.round(255*(n[c]-s)/(r-s));o.set([l,l,l,255],c*4)}const a=new Ui(o,i,i);return a.wrapS=a.wrapT=ci,a.magFilter=Dt,a.minFilter=Fn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function N1(i,e,t=[]){const n=new Set([-At,At,...t]);for(let o=-40;o<=40;o+=1.5)n.add(+o.toFixed(2));let s=40,r=2;for(;s<e;)s=Math.min(e,s+r),n.add(+s.toFixed(2)),r=Math.min(20,r*1.1);for(s=-40,r=2;s>-600;)s=Math.max(-600,s-r),n.add(+s.toFixed(2)),r=Math.min(20,r*1.1);return[...n].filter(o=>o>=-600&&o<=e).sort((o,a)=>o-a)}function Ja({period:i,left:e,right:t,rowStep:n=3,heightFn:s,attrFn:r,material:o,extraOffsets:a=[]}){const c=N1(e,t,a),l=Math.round(i/n),u=[],h=[],f=[];for(let v=0;v<=l;v++){const y=v/l*i;for(const x of c){const R=Math.abs(x)<=At?Qi:s(y,x);u.push(x,R,-y),h.push(r?r(y,x,R):0)}}const p=c.length;for(let v=0;v<l;v++)for(let y=0;y<p-1;y++){const x=v*p+y,R=x+p;f.push(x,x+1,R,R,x+1,R+1)}const g=new bt;if(g.setAttribute("position",new it(u,3)),g.setAttribute("aExtra",new it(h,1)),g.setIndex(f),g.computeVertexNormals(),g.attributes.normal.getY(Math.floor(p/2))<0){for(let v=0;v<f.length;v+=3)[f[v+1],f[v+2]]=[f[v+2],f[v+1]];g.setIndex(f),g.computeVertexNormals()}const _=new re(g,o);_.name="world-terrain",_.receiveShadow=!0;const m=g.attributes.position.array,d=i/l;return _.userData.sampleY=(v,y)=>{v=(v%i+i)%i;const x=Math.min(l-1,Math.floor(v/d)),R=v/d-x;let E=0,b=p-1;if(y<=c[0])E=0,b=1;else if(y>=c[p-1])E=p-2,b=p-1;else for(;b-E>1;){const z=E+b>>1;c[z]<=y?E=z:b=z}const A=Math.min(1,Math.max(0,(y-c[E])/(c[E+1]-c[E]))),S=(z,K)=>m[(z*p+K)*3+1],M=S(x,E),P=S(x,E+1),I=S(x+1,E),U=S(x+1,E+1);return A+R<=1?M+A*(P-M)+R*(I-M):U+(1-A)*(I-U)+(1-R)*(P-U)},_}function U1(i,e=900){return Math.max(1,Math.round(i*e))/e}function Qa(i,{roughness:e=1,period:t=900}={}){const n=o=>U1(o,t).toFixed(7),s=D1(),r=new Ve({color:16777215,roughness:e,metalness:0});return r.onBeforeCompile=o=>{o.uniforms.uDetail={value:s},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aExtra;
varying vec3 vLocalPos;
varying vec3 vLocalNormal;
varying float vExtra;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLocalPos = transformed;
vLocalNormal = objectNormal;
vExtra = aExtra;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLocalPos;
varying vec3 vLocalNormal;
varying float vExtra;
uniform sampler2D uDetail;`).replace("#include <color_fragment>",`#include <color_fragment>
        float slope = 1.0 - clamp(abs(normalize(vLocalNormal).y), 0.0, 1.0);
        float n1 = texture2D(uDetail, vLocalPos.xz * ${n(.13)}).r;
        float n2 = texture2D(uDetail, vLocalPos.xz * ${n(.021)} + 0.37).r;
        float n3 = texture2D(uDetail, vLocalPos.xz * ${n(.0047)} + 0.71).r;
        float strata = texture2D(uDetail, vec2((vLocalPos.x + vLocalPos.z) * ${n(.012)}, vLocalPos.y * 0.09)).r;
        float extra = vExtra;
        vec3 col = vec3(0.5);
        ${i}
        diffuseColor.rgb = col;`)},r}function ec({top:i,mid:e,horizon:t,sunDir:n,sun:s=16773590,glow:r=16766624,glowStrength:o=.45,sunSize:a=.9995,stars:c=0}){const l=new Qn({side:Yt,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new ge(i)},uMid:{value:new ge(e)},uHorizon:{value:new ge(t)},uSunDir:{value:new N(...n).normalize()},uSun:{value:new ge(s)},uGlow:{value:new ge(r)},uGlowStrength:{value:o},uSunSize:{value:a},uStars:{value:c}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSun; uniform vec3 uGlow;
      uniform float uGlowStrength; uniform float uSunSize; uniform float uStars; varying vec3 vDir;
      float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.16, h));
        col = mix(col, uTop, smoothstep(0.14, 0.6, h));
        float sd = max(dot(d, uSunDir), 0.0);
        col += uGlow * (pow(sd, 6.0) * uGlowStrength + pow(sd, 40.0) * uGlowStrength * 1.3);
        col += uSun * smoothstep(uSunSize - 0.0004, uSunSize, sd) * 4.0;
        if (uStars > 0.0) { vec3 cell = floor(d * 260.0); float st = step(0.9965, hash(cell)); col += vec3(st) * uStars * smoothstep(0.05, 0.3, h); }
        col = mix(col, uHorizon, 1.0 - smoothstep(-0.05, 0.0, h));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new re(new es(560,32,16),l);return u.name="world-sky",u.renderOrder=-1,u.frustumCulled=!1,u}function F1({width:i,length:e,x:t,y:n,z:s=-400,shallow:r,deep:o,farDist:a=600,roughness:c=.12}){const l={uTime:{value:0},uOffset:{value:0}},u=new Ve({color:16777215,roughness:c,metalness:.05}),h=new ge(r),f=new ge(o);u.onBeforeCompile=g=>{g.uniforms.uTime=l.uTime,g.uniforms.uOffset=l.uOffset,g.uniforms.uShallow={value:h},g.uniforms.uDeep={value:f},g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;
uniform float uTime;
uniform float uOffset;
uniform vec3 uShallow;
uniform vec3 uDeep;`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(uShallow, uDeep, smoothstep(40.0, ${a.toFixed(1)}, abs(vWPos.x)));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec2 wp = vec2(vWPos.x, vWPos.z - uOffset);
        float w1 = sin(wp.x * 0.21 + wp.y * 0.13 + uTime * 1.3);
        float w2 = sin(-wp.x * 0.17 + wp.y * 0.29 + uTime * 1.7);
        float w3 = sin(wp.x * 0.61 - wp.y * 0.53 + uTime * 2.4);
        normal = normalize(normal + (viewMatrix * vec4(0.045 * (w1 + 0.5 * w3), 0.0, 0.045 * (w2 + 0.5 * w3), 0.0)).xyz);`)};const p=new re(new Ni(i,e,1,1),u);return p.rotation.x=-Math.PI/2,p.position.set(t,n,s),p.receiveShadow=!0,p.name="world-water",{water:p,uniforms:l}}function jt(i,e,t,{name:n,castShadow:s=!0}={}){const r=new Di(i,e,Math.max(1,t.length));r.count=t.length;const o=new De,a=new Gn,c=new N(0,1,0),l=new ge;return t.forEach((u,h)=>{a.setFromAxisAngle(c,u.rotY||0),r.setMatrixAt(h,o.compose(new N(u.x,u.y,u.z),a,new N(u.sx,u.sy,u.sz))),u.color!==void 0&&r.setColorAt(h,l.setHex(u.color).multiplyScalar(u.shade??1))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),r.castShadow=s,r.receiveShadow=!0,r.name=n||"world-instances",r}function at(i,e,t){t&&i.applyMatrix4(t);const n=new ge(e),s=[];for(let r=0;r<i.attributes.position.count;r++)s.push(n.r,n.g,n.b);return i.setAttribute("color",new it(s,3)),i.attributes.uv&&i.deleteAttribute("uv"),i}function Bu(i,e,t=.85){const n=i.map(o=>o.index?o:(()=>{const a=o.attributes.position.count;return o.setIndex([...Array(a).keys()]),o})()),s=Ai(n,!1);n.forEach(o=>o.dispose());const r=new re(s,new Ve({vertexColors:!0,roughness:t}));return r.name=e,r.castShadow=!0,r.receiveShadow=!0,r}function tc(i){let e=-1/0,t=0,n=0;const s=new De,r=new N,o=new N,a=new Gn;return i.traverse(l=>{if(l.name==="world-terrain"){const u=l.geometry.attributes.position;for(let h=0;h<u.count;h++)Math.abs(u.getX(h))<=At&&(e=Math.max(e,u.getY(h)))}else if(l.isInstancedMesh){l.geometry.computeBoundingSphere(),l.geometry.computeBoundingBox();const u=l.geometry.boundingSphere,h=l.geometry.boundingBox,f=[];for(const _ of[h.min.x,h.max.x])for(const m of[h.min.y,h.max.y])for(const d of[h.min.z,h.max.z])f.push(new N(_,m,d));const p=new N,g=new N;for(let _=0;_<l.count;_++){l.getMatrixAt(_,s),s.decompose(r,a,o),p.copy(u.center).applyMatrix4(s);const m=Math.abs(p.x)-u.radius*Math.max(o.x,o.y,o.z);let d=1/0,v=-1/0;for(const x of f)g.copy(x).applyMatrix4(s),d=Math.min(d,g.x),v=Math.max(v,g.x);const y=d<0&&v>0?0:Math.min(Math.abs(d),Math.abs(v));Math.max(m,y)<At&&n++}}else if(l.isMesh){l.updateMatrix();const u=l.geometry.attributes.position;for(let h=0;h<u.count;h++)r.fromBufferAttribute(u,h).applyMatrix4(l.matrix),Math.abs(r.x)<At&&t++}}),{ok:e<=Qi+.001&&t===0&&n===0,maxTerrainY:e,meshVerts:t,instancesNear:n}}function nc(i,e,t=[],n=[],s=[]){const r=new Ke;r.name="world-root";const o=[i,i.clone()];return o[0].position.z=100,o[1].position.z=100-e,o.forEach(a=>r.add(a)),t.forEach(a=>r.add(a)),r.userData={tiles:o,period:e,uniforms:n,updaters:s,lastTime:0},r}function O1(i,e){const{tiles:t,period:n,uniforms:s}=i.userData;if(!t)return;for(const a of t)a.position.z+=e,a.position.z-n>60&&(a.position.z-=n*t.length);const r=performance.now()/1e3,o=i.userData.lastTime?Math.min(.05,r-i.userData.lastTime):0;i.userData.lastTime=r;for(const a of s)a.uOffset.value+=e,a.uTime.value=r;for(const a of i.userData.updaters||[])a(e,o,r)}function B1(i){const e=new Set;i.traverse(t=>{t.geometry&&!e.has(t.geometry)&&(e.add(t.geometry),t.geometry.dispose());const n=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(const s of n)e.has(s)||(e.add(s),s.map?.dispose?.(),s.dispose())})}function ku({count:i=1800,box:e=[-60,60,0,40,-130,25],size:t=.16,color:n=16777215,fall:s=2.2,sway:r=.6,opacity:o=.9}){const[a,c,l,u,h,f]=e,p=Lr(99),g=new Float32Array(i*3),_=new Float32Array(i);for(let b=0;b<i;b++)g[b*3]=a+p()*(c-a),g[b*3+1]=l+p()*(u-l),g[b*3+2]=h+p()*(f-h),_[b]=p()*6.28;const m=new bt;m.setAttribute("position",new kt(g,3));const d=32,v=new Uint8Array(d*d*4);for(let b=0;b<d;b++)for(let A=0;A<d;A++){const S=Math.hypot(A-d/2+.5,b-d/2+.5)/(d/2);v.set([255,255,255,Math.round(255*Math.max(0,1-S)**1.5)],(b*d+A)*4)}const y=new Ui(v,d,d);y.needsUpdate=!0,y.magFilter=Dt,y.minFilter=Dt;const x=new Lu({color:n,size:t,map:y,transparent:!0,opacity:o,depthWrite:!1,sizeAttenuation:!0}),R=new Dd(m,x);return R.name="world-particles",R.frustumCulled=!1,{points:R,update:(b,A,S)=>{for(let M=0;M<i;M++){let P=g[M*3+1]-s*A*(.7+.6*(M*7919%100)/100),I=g[M*3+2]+b;P<l&&(P+=u-l),I>f&&(I-=f-h),g[M*3]+=Math.sin(S*1.3+_[M])*r*A,g[M*3+1]=P,g[M*3+2]=I}m.attributes.position.needsUpdate=!0}}}const iu=13886442,Xi=900,k1=600,z1=600,H1=-1.6,Lf=18;function G1(){const i=Ou(Xi,22),e=Lr(2202);function t(B){const L=B-At;return-.25-.6*Math.exp(-((L-6)**2)/6)}function n(B,L){if(L<=0)return 0;const F=L-At;return dt(-.02,.2,i(B+431,L*.6,300,2))*dt(45,95,F)*(1-dt(300,420,F))}function s(B,L){const F=Math.abs(L),Q=F-At,ee=i(B,L,150,3),ce=i(B+300,L*1.3,75,2);let le;return L<0?(le=(.22*Q+9*Math.pow(Q/100,2.2))*(.72+.42*(ee*.5+.5)),le+=ce*6*dt(0,40,Q),le=Math.min(le,380+ee*40)):(le=.05*Q+22*(ee*.5+.5)*dt(10,90,Q)+45*Math.pow(Q/400,2)+ce*3*dt(0,40,Q),le=Un(le,-6,n(B,L))),le}function r(B,L){const F=Math.abs(L);return F<=At?Qi:Un(t(F),s(B,L),dt(14,26,F))}function o(B,L){if(Math.abs(L)<Lf)return 0;const Q=i(B+77,L,120,2),ee=L<0?.55:.05;return Math.min(1,Math.max(0,dt(-.25,.35,Q)*.9+ee-.25))*(1-n(B,L))}const a=(B,L)=>Math.max(Math.abs(r(B,L+2)-r(B,L-2)),Math.abs(r(B+2,L)-r(B-2,L)))/4,c=Qa(`
    vec3 meadow = mix(vec3(0.15, 0.29, 0.055), vec3(0.27, 0.40, 0.10), n2) * (0.8 + 0.35 * n1);
    vec3 forestFloor = mix(vec3(0.045, 0.09, 0.03), vec3(0.085, 0.14, 0.05), n1);
    vec3 rock = mix(vec3(0.25, 0.25, 0.24), vec3(0.46, 0.45, 0.42), smoothstep(0.25, 0.75, strata)) * (0.8 + 0.35 * n1);
    vec3 shore = vec3(0.32, 0.28, 0.19) * (0.8 + 0.3 * n1);
    col = mix(meadow, forestFloor, smoothstep(0.25, 0.7, extra));
    float fl = step(0.8, texture2D(uDetail, vLocalPos.xz * 0.9).r) * (1.0 - smoothstep(0.2, 0.5, extra));
    col = mix(col, vec3(0.92, 0.86, 0.4), fl * 0.3);
    col = mix(col, rock, smoothstep(0.42, 0.62, slope + (n2 - 0.5) * 0.25));
    col = mix(col, rock * 1.1, smoothstep(170.0, 260.0, vLocalPos.y + n3 * 40.0));
    float ad = abs(vLocalPos.x);
    col = mix(col, shore, (1.0 - smoothstep(-1.3, -0.4, vLocalPos.y)) * smoothstep(30.0, 45.0, ad));
    col = mix(vec3(0.34, 0.32, 0.28) * (0.85 + 0.3 * n1), col, smoothstep(11.5, 13.2, ad));
  `),l=Ja({period:Xi,left:k1,right:z1,heightFn:r,attrFn:o,material:c}),u=[],h=[],f=(B,L,F)=>new De().makeTranslation(B,L,F);function p(B,L,F,Q,ee,ce,le){const Ee=new yt(1,1,B,3,1);return Ee.rotateX(-Math.PI/2),Ee.scale((L+1.2)/Math.sqrt(3),F/1.5,1),Ee.translate(0,F/3,0),at(Ee,Q,f(ee,ce,le))}function g(B,L){const F=11+e()*5,Q=8+e()*2.5,ee=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([xe,Fe])=>r(B+xe*F/2,L+Fe*Q/2)),ce=Math.min(...ee)-.6,le=Math.max(...ee),Ee=L,Xe=-B,Ue=-Math.sign(L)*(Q/2+.03);u.push(at(new ve(Q,le-ce+3.2,F),15657696,f(Ee,(ce+le+3.2)/2,Xe))),u.push(at(new ve(Q,2.8,F),7227948,f(Ee,le+3.2+1.4,Xe))),u.push(p(F+1.2,Q,3.6,4864562,Ee,le+6,Xe));for(let xe=-1;xe<=1;xe++)u.push(at(new ve(.12,1.2,1.1),2830904,f(Ee+Ue,le+1.8,Xe+xe*F*.28))),u.push(at(new ve(.5,.35,1.6),13119788,f(Ee+Ue*1.06,le+4,Xe+xe*F*.28)));u.push(at(new ve(.9,.15,F*.9),5913636,f(Ee+Ue*1.12,le+3.6,Xe)));const Ye=B+(F/2+9)*(e()<.5?1:-1),V=L+(e()-.5)*6,_e=r(Ye,V);u.push(at(new ve(9,5.5,12),9318180,f(V,_e+2.5,-Ye))),u.push(p(12.8,9,3.4,3947582,V,_e+5.25,-Ye)),h.push({s:B,d:L,r:F/2+3},{s:Ye,d:V,r:8})}let _=0;for(;h.length<10&&_++<400;){const B=30+e()*(Xi-60),L=45+e()*110;n(B,L)>.05||r(B,L)<1||a(B,L)>.18||o(B,L)>.4||h.some(F=>Math.abs(F.s-B)<90)||g(B,L)}for(let B=0;B<Xi;B+=30)if(!(i(B+900,5,150,1)<-.1))for(let L=0;L<10;L++){const F=B+L*3,Q=23,ee=r(F,Q);if(n(F,Q)>0)continue;u.push(at(new ve(.14,1.3,.14),7033143,f(Q,ee+.55,-F)));const ce=r(F+3,Q);for(const le of[.45,.95]){const Ee=new ve(.06,.1,3.05);Ee.rotateX(Math.atan2(ce-ee,3)),u.push(at(Ee,8019264,f(Q,(ee+ce)/2+le,-F-1.5)))}}const m=Bu(u,"world-buildings"),d=[[.5,.5,.38],[.38,.42,.62],[.25,.34,.84]].map(([F,Q,ee])=>{const ce=new an(F,Q,8);return ce.translate(0,ee,0),ce}).reduce((F,Q)=>F?v(F,Q):Q,null);function v(B,L){const F=new bt,Q=B.index?B.toNonIndexed():B,ee=L.index?L.toNonIndexed():L,ce=new Float32Array([...Q.attributes.position.array,...ee.attributes.position.array]);return F.setAttribute("position",new kt(ce,3)),F.computeVertexNormals(),F}const y=new yt(.7,1,1,6);y.translate(0,.5,0);const x=new Ci(1,2),R=new Ci(1,1),E=[],b=[],A=[],S=[],M=[],P=[],I=(B,L,F)=>h.every(Q=>Math.hypot(Q.s-B,Q.d-L)>Q.r+F);let U=0;for(_=0;U<3200&&_++<4e4;){const B=e()*Xi,L=e()<.62?-1:1,F=L*(Lf+Math.pow(e(),1.15)*(L<0?480:420)),Q=o(B,F);if(e()>Q*.95+.03)continue;const ee=r(B,F);if(ee<0&&F>30||a(B,F)>1.3||!I(B,F,3))continue;const ce=l.userData.sampleY,le=Math.min(ce(B,F),ce(B,F+1.5),ce(B,F-1.5),ce(B+1.5,F),ce(B-1.5,F))-.45,Ee=Math.abs(F)<140;if(e()<(F<0?.72:.45)+(ee>120?.25:0)){const Ue=11+e()*11,Ye=Ue*(.36+e()*.1);if(Math.abs(F)-Ye*.7<At+1)continue;b.push({x:F,y:le,z:-B,sx:.25,sy:2.2,sz:.25}),E.push({x:F,y:le+1.2,z:-B,sx:Ye,sy:Ue,sz:Ye,rotY:e()*6.28,color:e()<.5?1915428:2509354,shade:.8+e()*.35})}else{const Ue=2.4+e()*2.2,Ye=3+e()*3;if(Math.abs(F)-Ue<At+2)continue;b.push({x:F,y:le,z:-B,sx:.3,sy:Ye+Ue*.5,sz:.3}),(Ee?A:S).push({x:F,y:le+Ye+Ue*.55,z:-B,sx:Ue,sy:Ue*.85,sz:Ue*(.85+e()*.3),rotY:e()*6.28,color:[3959592,5012782,6195764,7311162][Math.floor(e()*4)],shade:.85+e()*.3})}U++}for(let B=0;B<160;B++){const L=e()*Xi,F=-(24+e()*200);if(a(L,F)<.25&&e()<.6)continue;const Q=1+e()*3.5;M.push({x:F,y:l.userData.sampleY(L,F)+Q*.2,z:-L,sx:Q*1.3,sy:Q*.8,sz:Q,rotY:e()*6.28,color:9079428,shade:.75+e()*.35})}for(let B=0;B<260;B++){const L=e()*Xi,F=e()<.5?-1:1,Q=F*(17+e()*40);if(n(L,Q)>0||!I(L,Q,2))continue;const ee=.8+e()*1.1;Math.abs(Q)-ee*1.2<At+1||P.push({x:Q,y:l.userData.sampleY(L,Q)+ee*.35,z:-L,sx:ee*1.2,sy:ee*.8,sz:ee,rotY:e()*6.28,color:e()<.2?14275256:4024874,shade:.8+e()*.35})}const z=new Ke;z.name="green-tile",z.add(l,m);const K=()=>new Ve({color:16777215,roughness:.9});z.add(jt(y,new Ve({color:5126954,roughness:.95}),b,{name:"green-trunks"})),z.add(jt(d,new Ve({color:16777215,roughness:.9,flatShading:!0}),E,{name:"green-spruces"})),z.add(jt(x,K(),A,{name:"green-leafy-near"})),z.add(jt(R,K(),S,{name:"green-leafy-far",castShadow:!1})),z.add(jt(new Ts(1,0),new Ve({color:16777215,roughness:.95,flatShading:!0}),M,{name:"green-rocks"})),z.add(jt(new Ci(1,1),K(),P,{name:"green-bushes"}));const j=tc(z),ne=ec({top:2911679,mid:8829150,horizon:iu,sunDir:[-.5,.55,.3],glow:16773328,glowStrength:.25}),{water:D,uniforms:O}=F1({width:800,length:4e3,x:430,y:H1,shallow:1927786,deep:1195861,farDist:500,roughness:.08}),Z=nc(z,Xi,[ne,D],[O]),J={farms:h.length/2,trees:E.length+A.length+S.length,rocks:M.length,bushes:P.length},W=`Green Highway geladen: ${J.farms} Höfe, ${J.trees} Bäume, ${J.rocks} Felsen, ${J.bushes} Büsche pro Kachel. Korridor ${j.ok?"frei":"NICHT frei"}: max. Geländehöhe ${j.maxTerrainY.toFixed(2)}, Mesh-Vertices ${j.meshVerts}, Instanzen ${j.instancesNear}`;return(j.ok?console.log:console.warn)(W),Z.userData.check={...j,...J},Z}const su=14871538,qi=900,V1=600,W1=600,X1=-1.4,Pf=19;function q1(){const i=Ou(qi,44),e=Lr(4404),t=W=>{const B=W-At;return-.3+1.2*Math.exp(-((B-2.5)**2)/1.5)};function n(W,B){if(B<=0)return 0;const L=B-At;return dt(-.02,.2,i(W+431,B*.6,300,2))*dt(50,100,L)*(1-dt(200,260,L))}function s(W,B){const L=Math.abs(B),F=L-At,Q=i(W,B,150,3),ee=i(W+300,B*1.3,75,2),ce=1-Math.abs(i(W+600,B*.8,225,3));if(B<0){let Xe=(.4*F+16*Math.pow(F/100,2.3))*(.7+.5*(Q*.5+.5));return Xe+=ce*60*dt(60,300,F)+ee*5*dt(0,40,F),Math.min(Xe,560+Q*60)}const le=.12*F+20*(Q*.5+.5)*dt(10,90,F),Ee=420*dt(220,560,F)*(.55+.5*ce);return Un(le+Ee+ee*3*dt(0,40,F),-5,n(W,B))}function r(W,B){const L=Math.abs(B);return L<=At?Qi:Un(t(L),s(W,B),dt(15,28,L))}function o(W,B,L){if(Math.abs(B)<Pf)return 0;const F=i(W+77,B,120,2);return Math.max(0,Math.min(1,dt(-.3,.3,F)*.85+.25))*(1-dt(180,300,L))*(1-n(W,B))}const a=(W,B)=>Math.max(Math.abs(r(W,B+2)-r(W,B-2)),Math.abs(r(W+2,B)-r(W-2,B)))/4,c=Qa(`
    vec3 snow = vec3(0.76, 0.81, 0.88) * (0.93 + 0.1 * n1);
    snow = mix(snow, vec3(0.6, 0.68, 0.82), n2 * 0.3);
    vec3 rockC = mix(vec3(0.13, 0.13, 0.14), vec3(0.32, 0.31, 0.3), smoothstep(0.25, 0.75, strata)) * (0.8 + 0.35 * n1);
    float snowAmt = 1.0 - smoothstep(0.5, 0.68, slope + (n2 - 0.5) * 0.3 - smoothstep(150.0, 350.0, vLocalPos.y) * 0.12);
    col = mix(rockC, snow, snowAmt);
    col = mix(col, col * vec3(0.84, 0.87, 0.9), extra * 0.5);
    float ad = abs(vLocalPos.x);
    col = mix(vec3(0.36, 0.36, 0.38) * (0.85 + 0.3 * n1), col, smoothstep(11.2, 12.6, ad));
  `),l=Ja({period:qi,left:V1,right:W1,heightFn:r,attrFn:(W,B,L)=>o(W,B,L),material:c}),u=[],h=[],f=(W,B,L)=>new De().makeTranslation(W,B,L);function p(W,B,L,F,Q,ee,ce){const le=new yt(1,1,W,3,1);return le.rotateX(-Math.PI/2),le.scale((B+1.6)/Math.sqrt(3),L/1.5,1),le.translate(0,L/3,0),at(le,F,f(Q,ee,ce))}function g(W,B){const L=10+e()*4,F=8+e()*2,Q=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([Ue,Ye])=>r(W+Ue*L/2,B+Ye*F/2)),ee=Math.min(...Q)-.6,ce=Math.max(...Q),le=B,Ee=-W,Xe=-Math.sign(B)*(F/2+.03);u.push(at(new ve(F,ce-ee+2.8,L),9078141,f(le,(ee+ce+2.8)/2,Ee))),u.push(at(new ve(F,3.2,L),4862498,f(le,ce+2.8+1.6,Ee))),u.push(p(L+1.6,F,4.2,3023904,le,ce+5.9,Ee)),u.push(p(L+1.4,F-.2,4.25,15660024,le,ce+6.05,Ee));for(let Ue=-1;Ue<=1;Ue++)for(const Ye of[1.6,4.4])u.push(at(new ve(.12,1.2,1.2),16760675,f(le+Xe,ce+Ye,Ee+Ue*L*.28))),u.push(at(new ve(.14,1.3,.2),2825492,f(le+Xe*1.01,ce+Ye,Ee+Ue*L*.28-.7))),u.push(at(new ve(.14,1.3,.2),2825492,f(le+Xe*1.01,ce+Ye,Ee+Ue*L*.28+.7)));u.push(at(new ve(1,.15,L*.9),4074012,f(le+Xe*1.13,ce+3.4,Ee))),u.push(at(new ve(.08,.8,L*.9),4074012,f(le+Xe*1.24,ce+3.85,Ee))),u.push(at(new ve(1,3,1),8156782,f(le-Xe*.4,ce+8.5,Ee+L*.25))),h.push({s:W,d:B,r:L/2+3})}let _=0;for(;h.length<5&&_++<500;){const W=30+e()*(qi-60),B=e()<.6?40+e()*80:-(35+e()*35);n(W,B)>.05||r(W,B)<1||a(W,B)>.22||h.some(L=>Math.abs(L.s-W)<120)||g(W,B)}const m=h.length?Bu(u,"world-buildings"):null,d=[];for(const[W,B,L]of[[.5,.42,.3],[.41,.38,.5],[.31,.32,.68],[.2,.26,.85]]){const F=new an(W,B,8);F.translate(0,L,0),d.push(at(F,1848870));const Q=B*.55,ee=W*.6,ce=new an(ee,Q,8);ce.translate(0,L+B/2+.015-Q/2,0),d.push(at(ce,15922938))}const v=Ai(d,!1),y=new yt(.7,1,1,6);y.translate(0,.5,0);const x=new Ts(1,0);{const W=x.attributes.normal,B=[];for(let L=0;L<W.count;L++){const F=W.getY(L)>.45;B.push(...F?[.85,.89,.94]:[.22,.22,.23])}x.setAttribute("color",new it(B,3))}const R=Ai([at((()=>{const W=new yt(.045,.045,1.5,6);return W.translate(0,.75,0),W})(),14837278),at((()=>{const W=new yt(.045,.045,.5,6);return W.translate(0,1.75,0),W})(),1447446)],!1),E=[],b=[],A=[],S=[],M=[],P=(W,B,L)=>h.every(F=>Math.hypot(F.s-W,F.d-B)>F.r+L);let I=0;for(_=0;I<2800&&_++<4e4;){const W=e()*qi,L=(e()<.55?-1:1)*(Pf+Math.pow(e(),1.2)*460),F=r(W,L);if(e()>o(W,L,F)*.95+.02||F<0&&L>30||a(W,L)>1.2||!P(W,L,3))continue;const Q=9+e()*10,ee=Q*(.38+e()*.1);if(Math.abs(L)-ee*.7<At+1)continue;const ce=l.userData.sampleY,le=Math.min(ce(W,L),ce(W,L+1.5),ce(W,L-1.5),ce(W+1.5,L),ce(W-1.5,L))-.45;b.push({x:L,y:le,z:-W,sx:.22,sy:1.8,sz:.22}),E.push({x:L,y:le+1,z:-W,sx:ee,sy:Q,sz:ee,rotY:e()*6.28,color:16777215,shade:.82+e()*.25}),I++}for(let W=0;W<220;W++){const B=e()*qi,L=(e()<.7?-1:1)*(20+e()*230);if(a(B,L)<.3&&e()<.55)continue;const F=1.2+e()*4;A.push({x:L,y:l.userData.sampleY(B,L)+F*.15,z:-B,sx:F*1.3,sy:F*.85,sz:F,rotY:e()*6.28,color:16777215,shade:.85+e()*.2})}for(let W=0;W<220;W++){const B=e()*qi,L=(e()<.5?-1:1)*(17+e()*45),F=1+e()*1.6;Math.abs(L)-F*1.5<At+1||n(B,L)>0||S.push({x:L,y:l.userData.sampleY(B,L)-F*.25,z:-B,sx:F*1.5,sy:F*.6,sz:F,rotY:e()*6.28,color:15660024})}for(let W=0;W<qi;W+=30)for(const B of[-12.4,12.4])M.push({x:B,y:l.userData.sampleY(W,B)-.2,z:-W,sx:1,sy:1,sz:1,color:16777215});const U=new Ke;U.name="snow-tile",U.add(l),m&&U.add(m);const z=(W={})=>new Ve({color:16777215,vertexColors:!0,roughness:.9,...W});U.add(jt(y,new Ve({color:4075042,roughness:.95}),b,{name:"snow-trunks"})),U.add(jt(v,z({flatShading:!0}),E,{name:"snow-spruces"})),U.add(jt(x,z({flatShading:!0}),A,{name:"snow-rocks"})),U.add(jt(new Ci(1,1),new Ve({color:16777215,roughness:.85}),S,{name:"snow-mounds",castShadow:!1})),U.add(jt(R,z({roughness:.6}),M,{name:"snow-poles",castShadow:!1}));const K=tc(U),j=new re(new Ni(600,4e3),new Ve({color:12179174,roughness:.12,metalness:.1}));j.rotation.x=-Math.PI/2,j.position.set(320,X1,-400),j.name="snow-ice",j.receiveShadow=!0;const ne=ec({top:3104670,mid:11060960,horizon:su,sunDir:[-.5,.35,.4],glow:16774112,glowStrength:.3}),D=ku({count:1600,size:.17,fall:2.4,sway:.8,opacity:.85}),O=nc(U,qi,[ne,j,D.points],[],[D.update]),Z={chalets:h.length,trees:E.length,rocks:A.length,mounds:S.length},J=`Snow Mountains geladen: ${Z.chalets} Chalets, ${Z.trees} Fichten, ${Z.rocks} Felsen pro Kachel. Korridor ${K.ok?"frei":"NICHT frei"}: max. Geländehöhe ${K.maxTerrainY.toFixed(2)}, Mesh-Vertices ${K.meshVerts}, Instanzen ${K.instancesNear}`;return(K.ok?console.log:console.warn)(J),O.userData.check={...K,...Z},O}const ru=15975566,Sn=900,Y1=600,$1=600,js=21;function j1(){const i=Ou(Sn,33),e=Lr(3303),t=D=>-.25+.25*dt(11,20,D),n=(D,O)=>{const Z=D/O,J=Z-Math.floor(Z);return O*(Math.floor(Z)+dt(.7,1,J))};function s(D,O){const Z=Math.abs(O),J=Z-At,W=i(D,O,150,3),B=i(D+300,O*1.3,75,2),L=2.2*Math.pow(.5+.5*Math.sin(D*(2*Math.PI*6/Sn)+O*.02+B*3),2);if(O<0){const ce=dt(-.02,.1,i(D+120,O*.7,225,2)+dt(40,140,J)*.4-.18),le=55+75*(W*.5+.5)+60*dt(150,450,J),Ee=n(le*ce,16);return Math.max(Ee,L*dt(5,30,J)+W*2.5*dt(0,40,J))}const F=7*Math.pow(.5+.5*Math.sin(D*(2*Math.PI*4/Sn)+O*.011+B*3),2)*dt(18,70,J)+W*3.5*dt(0,50,J),Q=dt(.36,.46,i(D+700,O,150,2))*dt(110,190,J),ee=n((95+70*(W*.5+.5))*Q,22);return Math.max(F+L*.6*dt(5,30,J),ee)}function r(D,O){const Z=Math.abs(O);return Z<=At?Qi:Un(t(Z),s(D,O),dt(13,24,Z))}const o=(D,O)=>Math.max(Math.abs(r(D,O+2)-r(D,O-2)),Math.abs(r(D+2,O)-r(D-2,O)))/4,a=Qa(`
    float rip = 0.5 + 0.5 * sin(vLocalPos.x * 0.9 + vLocalPos.z * ${(2*Math.PI*50/Sn).toFixed(7)} + n1 * 5.0);
    vec3 sand = mix(vec3(0.66, 0.36, 0.15), vec3(0.80, 0.50, 0.24), n2) * (0.86 + 0.2 * n1) * (0.94 + 0.08 * rip);
    vec3 rockC = mix(vec3(0.40, 0.12, 0.05), vec3(0.62, 0.27, 0.10), smoothstep(0.25, 0.75, strata)) * (0.8 + 0.35 * n1);
    float band = smoothstep(0.42, 0.5, fract(vLocalPos.y * 0.045 + n2 * 0.25)) * (1.0 - smoothstep(0.55, 0.63, fract(vLocalPos.y * 0.045 + n2 * 0.25)));
    rockC = mix(rockC, vec3(0.74, 0.52, 0.32) * (0.85 + 0.25 * n1), band * 0.8);
    float rockMix = smoothstep(0.36, 0.58, slope + (n2 - 0.5) * 0.25);
    col = mix(sand, rockC, rockMix);
    col = mix(col, rockC * 1.15, smoothstep(35.0, 60.0, vLocalPos.y) * (1.0 - rockMix) * 0.55);
    float ad = abs(vLocalPos.x);
    col = mix(vec3(0.45, 0.33, 0.24) * (0.85 + 0.3 * n1), col, smoothstep(11.3, 13.0, ad));
  `),c=Ja({period:Sn,left:Y1,right:$1,heightFn:r,material:a}),l=c.userData.sampleY,u=[],h=[],f=(D,O,Z)=>new De().makeTranslation(D,O,Z);function p(D,O){const Z=12+e()*6,J=2.6+e()*1.2,W=new ts(Z,J,8,22,Math.PI);W.scale(1,.9+e()*.3,1),W.rotateY(Math.PI/2);const B=Math.min(l(D-Z,O),l(D+Z,O))-J*.8;u.push(at(W,10241316,f(O,B,-D))),h.push({s:D,d:O,r:Z+J+3})}function g(D,O){const Z=Math.min(l(D-10,O),l(D+10,O),l(D,O-6),l(D,O+6)),J=Math.max(l(D-10,O),l(D+10,O),l(D,O-6),l(D,O+6)),W=O-6;u.push(at(new ve(10,J-Z+4.2,18),15327176,f(O,(Z+J+4.2)/2-.3,-D))),u.push(at(new ve(10.6,.5,18.6),2794400,f(O,J+4.1,-D))),u.push(at(new ve(.15,1.6,14),3813162,f(W-.05,J+1.9,-D))),u.push(at(new ve(.2,.7,16),13774891,f(W-.1,J+3.4,-D))),u.push(at(new ve(8,.35,9),15327176,f(O-9,J+4.6,-D-14)));for(const[B,L]of[[-1,-1],[1,-1],[-1,1],[1,1]])u.push(at(new ve(.35,4.6,.35),12432288,f(O-9+B*3,J+2.3,-D-14+L*3.5)));for(const B of[-1.4,1.4])u.push(at(new ve(.9,1.7,.7),13774891,f(O-9,J+.85,-D-14+B)));u.push(at(new ve(.4,11,.4),7039851,f(O-4,J+5.5,-D+12))),u.push(at(new ve(.6,3.2,7),15905076,f(O-4,J+11.5,-D+12))),u.push(at(new ve(.7,1.1,6),13774891,f(O-4.05,J+11.5,-D+12))),h.push({s:D,d:O,r:22},{s:D+14,d:O-9,r:8})}let _=0,m=0;for(;m<2&&_++<300;){const D=e()<.5?-1:1,O=60+e()*(Sn-120),Z=D*(55+e()*70);o(O,Z)>.35||h.some(J=>Math.abs(J.s-O)<150)||(p(O,Z),m++)}for(_=0;_++<300;){const D=60+e()*(Sn-120),O=40+e()*8;if(!(o(D,O)>.25||h.some(Z=>Math.abs(Z.s-D)<60))){g(D,O);break}}const d=[];for(let D=0;D<Sn;D+=45){const O=l(D,js)-.3;u.push(at(new ve(.28,9,.28),6112307,f(js,O+4.5,-D))),u.push(at(new ve(2.6,.22,.22),6112307,f(js,O+8.3,-D))),d.push({s:D,y:O})}const v=Bu(u,"world-buildings"),y=[];for(let D=0;D<d.length;D++){const O=d[D],Z=d[(D+1)%d.length],J=D+1===d.length?Sn:Z.s;for(const W of[-1.1,0,1.1])for(let B=0;B<8;B++){const L=B/8,F=(B+1)/8,Q=ee=>-1.2*4*ee*(1-ee);y.push(js+W,Un(O.y,Z.y,L)+8.45+Q(L),-Un(O.s,J,L),js+W,Un(O.y,Z.y,F)+8.45+Q(F),-Un(O.s,J,F))}}const x=new bt;x.setAttribute("position",new it(y,3));const R=new Ya(x,new Ao({color:2760730}));R.name="desert-wires";const E=(()=>{const D=[],O=(J,W,B,L,F,Q=0)=>{const ee=new yt(J,J,W,8);return Q&&ee.rotateZ(Q),ee.translate(B,L,F),ee},Z=(J,W,B,L)=>{const F=new es(J,8,6);return F.translate(W,B,L),F};return D.push(O(.32,5,0,2.5,0),Z(.32,0,5,0)),D.push(O(.22,.9,.55,2.2,0,Math.PI/2),O(.22,1.8,1,3.05,0),Z(.22,1,3.95,0)),D.push(O(.2,.7,-.45,2.9,0,Math.PI/2),O(.2,1.3,-.8,3.5,0),Z(.2,-.8,4.15,0)),Ai(D.map(J=>(J.deleteAttribute("uv"),J)),!1)})(),b=[],A=[],S=[],M=(D,O,Z)=>h.every(J=>Math.hypot(J.s-D,J.d-O)>J.r+Z)&&Math.abs(O-js)>2;for(let D=0,O=0;O<380&&D<6e3;D++){const Z=e()*Sn,J=e()<.5?-1:1,W=J*(16+Math.pow(e(),1.4)*260);if(!M(Z,W,2)||o(Z,W)>.45||Math.abs(W)-1.6<At+1)continue;const B=.6+e()*.8;b.push({x:W,y:l(Z,W)-.3,z:-Z,sx:B,sy:B*(.85+e()*.3),sz:B,rotY:e()*6.28,color:4156218,shade:.8+e()*.3}),O++}for(let D=0;D<900;D++){const O=e()*Sn,Z=e()<.5?-1:1,J=Z*(15+Math.pow(e(),1.3)*300),W=.5+e()*.9;!M(O,J,1)||Math.abs(J)-W*1.3<At+1||A.push({x:J,y:l(O,J)+W*.2,z:-O,sx:W*1.3,sy:W*.7,sz:W,rotY:e()*6.28,color:e()<.5?9079386:10717788,shade:.8+e()*.3})}for(let D=0;D<260;D++){const O=e()*Sn,Z=e()<.55?-1:1,J=Z*(18+e()*260),W=.8+e()*(o(O,J)>.4?6:2.5);!M(O,J,W)||Math.abs(J)-W*1.4<At+1||S.push({x:J,y:l(O,J)+W*.1,z:-O,sx:W*1.4,sy:W*.8,sz:W,rotY:e()*6.28,color:10111530,shade:.75+e()*.35})}const P=new Ke;P.name="desert-tile",P.add(c,v,R),P.add(jt(E,new Ve({color:16777215,roughness:.8}),b,{name:"desert-cacti"})),P.add(jt(new Ci(1,1),new Ve({color:16777215,roughness:.95,flatShading:!0}),A,{name:"desert-bushes",castShadow:!1})),P.add(jt(new Ts(1,0),new Ve({color:16777215,roughness:.95,flatShading:!0}),S,{name:"desert-rocks"}));const I=tc(P),U=ec({top:3495311,mid:14853230,horizon:ru,sunDir:[-.45,.07,-1],sun:16773320,glow:16751178,glowStrength:.7,sunSize:.9994}),z=ku({count:450,size:.09,color:15254682,fall:.25,sway:2.5,opacity:.45,box:[-50,50,0,12,-120,25]}),K=nc(P,Sn,[U,z.points],[],[z.update]),j={arches:m,cacti:b.length,bushes:A.length,rocks:S.length},ne=`Desert Run geladen: ${m} Felsbögen, ${b.length} Kakteen, ${A.length} Büsche, ${S.length} Felsen pro Kachel. Korridor ${I.ok?"frei":"NICHT frei"}: max. Geländehöhe ${I.maxTerrainY.toFixed(2)}, Mesh-Vertices ${I.meshVerts}, Instanzen ${I.instancesNear}`;return(I.ok?console.log:console.warn)(ne),K.userData.check={...I,...j},K}const ou=1905715,Ks=900,la=18,If=19.5,ua=18,ha=[16722902,2287359,9067775,16751164,3800968,16726876],Df=[1777968,2304056,2762291,1911347,3159100,2499120];function K1(){const i=Lr(1101),e=(I,U)=>{const z=Math.abs(U);return z<=At?Qi:z<11.5?Qi+(z-At)/.5*(.12-Qi):z<=la?.12:.05},t=Qa(`
    float ad = abs(vLocalPos.x);
    vec2 tileUV = vec2(vLocalPos.x, vLocalPos.z) / 1.5;
    vec2 g = abs(fract(tileUV) - 0.5);
    float joint = 1.0 - smoothstep(0.46, 0.49, max(g.x, g.y));
    vec3 sidewalk = vec3(0.12, 0.12, 0.14) * (0.8 + 0.3 * n1) * (0.75 + 0.25 * joint);
    vec3 asphaltC = vec3(0.035, 0.035, 0.05) * (0.8 + 0.4 * n1);
    col = mix(sidewalk, asphaltC, step(${la.toFixed(1)}, ad));
    col = mix(vec3(0.25, 0.25, 0.27), col, smoothstep(11.4, 11.9, ad));
  `,{roughness:.45}),n=Ja({period:Ks,left:600,right:600,heightFn:e,material:t,extraOffsets:[-11.5,11.5,-la,la,-18.3,18.3]}),s=[],r=[],o=[];function a(I,U,z,K,j,ne,D,O,Z=0){const J=new ve(U,z,K);J.translate(j,ne,D),J.deleteAttribute("uv");const W=new ge(O),B=[],L=[];for(let F=0;F<J.attributes.position.count;F++)B.push(W.r,W.g,W.b),L.push(Z);J.setAttribute("color",new it(B,3)),I===s&&J.setAttribute("aSeed",new it(L,1)),I.push(J)}function c(I,U,z,K,j,ne,D){const O=i()*100,Z=I*(K+j/2),J=-(U+z)/2,W=z-U;if(a(s,j,ne,W,Z,ne/2,J,Df[Math.floor(i()*Df.length)],O),a(s,j+.4,.6,W+.4,Z,ne+.3,J,1316380,O),i()<.6&&a(s,j*.35,3,W*.3,Z+(i()-.5)*j*.3,ne+1.8,J+(i()-.5)*W*.3,2895928,O),ne>85&&(a(s,.3,14,.3,Z,ne+7,J,3817030,O),a(o,.7,.7,.7,Z,ne+14.4,J,16718362)),!D)return;const B=I*(K-.15),L=ha[Math.floor(i()*ha.length)],F=ha[Math.floor(i()*ha.length)];if(a(r,.25,ne*.9,.25,B,ne*.45,-U-.4,L),a(r,.25,ne*.9,.25,B,ne*.45,-z+.4,L),a(r,.25,.3,W-.8,B,ne-1.2,J,F),a(r,.25,.25,W-.8,B,4.2,J,16770736),i()<.75){const Q=4+i()*6,ee=Math.min(W*.7,6+i()*8),ce=9+i()*Math.max(1,ne-Q-14);a(r,.35,Q,ee,B-I*.3,ce,J+(i()-.5)*(W-ee)*.5,F),a(r,.4,Q*.25,ee*.8,B-I*.4,ce+Q*.1,J,L)}if(i()<.5){const Q=8+i()*10;a(r,1.6,Q,.35,B-I*.9,10+Q/2,-U-2,L)}}for(const I of[-1,1]){let U=ua/2+(I>0?25:0);for(;U<Ks-ua/2-30;){const z=Math.min(Ks-ua/2,U+70+i()*60);let K=U;for(;K<z-8;){const j=Math.min(z-K,14+i()*18);c(I,K,K+j,If,18+i()*10,18+Math.pow(i(),1.6)*60,!0),c(I,K+i()*3,K+j-i()*3,If+34,22+i()*10,45+Math.pow(i(),1.3)*90,!1),K+=j}U=z+ua}}for(let I=0;I<90;I++){const U=i()<.5?-1:1,z=130+Math.pow(i(),.8)*380,K=20+i()*(Ks-40),j=20+i()*30;c(U,K-j/2,K+j/2,z,20+i()*25,80+Math.pow(i(),1.5)*190,!1)}const l=new Ve({vertexColors:!0,roughness:.55,metalness:.35});l.onBeforeCompile=I=>{I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
attribute float aSeed;
varying float vSeed;
varying vec3 vObjPos;
varying vec3 vObjNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSeed = aSeed;
vObjPos = transformed;
vObjNormal = objectNormal;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying float vSeed;
varying vec3 vObjPos;
varying vec3 vObjNormal;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 nrm = normalize(vObjNormal);
        if (abs(nrm.y) < 0.5) {
          float u = abs(nrm.x) > 0.5 ? vObjPos.z : vObjPos.x;
          vec2 cell = vec2(u / 3.0, (vObjPos.y - 0.6) / 3.6);
          vec2 id = floor(cell); vec2 fw = fract(cell);
          float inWin = step(0.16, fw.x) * step(fw.x, 0.84) * step(0.22, fw.y) * step(fw.y, 0.82) * step(5.5, vObjPos.y);
          float h = fract(sin(dot(id + vSeed * 17.13, vec2(12.9898, 78.233))) * 43758.5453);
          float lit = step(0.42, h);
          vec3 wc = mix(vec3(1.0, 0.7, 0.36), vec3(0.45, 0.75, 1.0), step(0.72, fract(h * 7.31)));
          totalEmissiveRadiance += wc * inWin * lit * (0.45 + 0.9 * fract(h * 3.7));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.015, 0.02, 0.035), inWin * (1.0 - lit));
        }`)};const u=new re(Ai(s,!1),l);u.name="world-buildings",u.castShadow=!1,u.receiveShadow=!0,s.forEach(I=>I.dispose());const h=new re(Ai(r,!1),new Nt({vertexColors:!0}));h.name="neon-signs",r.forEach(I=>I.dispose());const f=new Nt({vertexColors:!0}),p=o.length?new re(Ai(o,!1),f):null;p&&(p.name="neon-warnlights");const g=(()=>{const I=new yt(.07,.1,7,6);I.translate(0,3.5,0);const U=new ve(1.4,.09,.09);return U.translate(-.7,6.9,0),Ai([I,U].map(z=>(z.deleteAttribute("uv"),z)),!1)})(),_=new ve(.6,.14,.32);_.translate(-1.3,6.82,0);const m=new $a(3.3,20);m.rotateX(-Math.PI/2);const d=[],v=[],y=[];for(let I=10;I<Ks;I+=30)for(const U of[-1,1]){const z=U*13.2,K=U<0?Math.PI:0;d.push({x:z,y:.12,z:-I,sx:1,sy:1,sz:1,rotY:K}),v.push({x:z,y:.12,z:-I,sx:1,sy:1,sz:1,rotY:K}),y.push({x:U*15.1,y:.14,z:-I,sx:1,sy:1,sz:1})}const x=new Ke;x.name="neon-tile",x.add(n,u,h),p&&x.add(p),x.add(jt(g,new Ve({color:3817290,roughness:.5,metalness:.7}),d,{name:"neon-lamp-poles",castShadow:!1})),x.add(jt(_,new Nt({color:12577279}),v,{name:"neon-lamp-heads",castShadow:!1})),x.add(jt(m,new Nt({color:3828378,transparent:!0,opacity:.35,blending:oi,depthWrite:!1}),y,{name:"neon-light-pools",castShadow:!1}));const R=tc(x),E=ec({top:131850,mid:724778,horizon:ou,sunDir:[.3,.35,-1],sun:14673663,glow:6966527,glowStrength:.15,sunSize:.9997,stars:.9}),b=ku({count:2200,size:.06,color:11189230,fall:28,sway:.2,opacity:.55,box:[-45,45,0,30,-110,25]}),A=(I,U,z)=>{f.color.setScalar(Math.sin(z*3)>0?1:.15)},S=nc(x,Ks,[E,b.points],[],[b.update,A]),M={buildings:s.length,neonParts:r.length,lamps:d.length},P=`Neon City geladen: ${M.buildings} Gebäudeteile, ${M.neonParts} Neon-Elemente, ${M.lamps} Laternen pro Kachel. Korridor ${R.ok?"frei":"NICHT frei"}: max. Bodenhöhe ${R.maxTerrainY.toFixed(2)}, Mesh-Vertices ${R.meshVerts}, Instanzen ${R.instancesNear}`;return(R.ok?console.log:console.warn)(P),S.userData.check={...R,...M},S}const Z1={core:12572927,mid:16747038,tip:13770762,glow:16742938},J1={core:16777215,mid:3725567,tip:3816703,glow:4176127};function Nf(i,e){return new Qn({transparent:!0,depthWrite:!1,blending:oi,side:wn,fog:!1,uniforms:{uTime:{value:0},uIntensity:{value:0},uSeed:{value:Math.random()*10},uCore:{value:new ge(i.core)},uMid:{value:new ge(i.mid)},uTip:{value:new ge(i.tip)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; uniform float uIntensity; uniform float uSeed; uniform vec3 uCore; uniform vec3 uMid; uniform vec3 uTip; varying vec2 vUv;
      void main(){
        float t = vUv.y;                                   // 0 = Auspuff, 1 = Flammenspitze
        float flick = 0.7 + 0.3 * sin(uTime * 47.0 + vUv.x * 31.0 + uSeed) * sin(uTime * 23.0 + t * 9.0);
        vec3 c = mix(uCore, uMid, smoothstep(0.0, ${e?"0.55":"0.3"}, t));
        c = mix(c, uTip, smoothstep(${e?"0.5":"0.3"}, 0.95, t));
        float a = (1.0 - smoothstep(${e?"0.35":"0.45"}, 1.0, t)) * uIntensity * flick;
        gl_FragColor = vec4(c * a * ${e?"2.2":"1.6"}, a);
      }`})}function Q1(){const e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){const r=Math.hypot(s-32+.5,n-32+.5)/32,o=Math.max(0,1-r)**2;e.set([255,255,255,Math.round(255*o)],(n*64+s)*4)}const t=new Ui(e,64,64);return t.magFilter=Dt,t.minFilter=Dt,t.needsUpdate=!0,t}let Xc=null;function ey(i){i.updateMatrixWorld(!0);const e=new De().copy(i.matrixWorld).invert(),t=[],n=new N;if(i.traverse(c=>{if(!c.isMesh||!c.geometry?.attributes?.position||!(Array.isArray(c.material)?c.material:[c.material]).some(h=>h&&/exhaust/i.test(h.name||"")))return;const u=c.geometry.attributes.position;for(let h=0;h<u.count;h++)t.push(n.fromBufferAttribute(u,h).applyMatrix4(c.matrixWorld).applyMatrix4(e).clone())}),t.length<3)return null;const s=Math.max(...t.map(c=>c.z)),r=t.filter(c=>c.z>=s-.06).sort((c,l)=>c.x-l.x),o=[];for(const c of r){const l=o[o.length-1];l&&c.x-l.maxX<.035?(l.pts.push(c),l.maxX=c.x):o.push({pts:[c],maxX:c.x})}const a=o.map(c=>{const l=c.pts.length,u=c.pts.map(p=>p.x),h=c.pts.map(p=>p.y),f=Math.max(...u)-Math.min(...u);return{n:l,w:f,pos:new N((Math.max(...u)+Math.min(...u))/2,(Math.max(...h)+Math.min(...h))/2,s+.02),radius:ht.clamp(f/2,.045,.14)}}).filter(c=>c.n>=6&&c.w>=.04).sort((c,l)=>l.n-c.n).slice(0,4).sort((c,l)=>c.pos.x-l.pos.x);return a.length?a:null}function ty(i){i.updateMatrixWorld(!0);const e=new De().copy(i.matrixWorld).invert(),t=new Tn;i.traverse(r=>{r.isMesh&&(r.geometry.computeBoundingBox(),t.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld).applyMatrix4(e)))}),t.isEmpty()&&t.set(new N(-1,0,-2),new N(1,1.3,2));const n=t.max.x-t.min.x,s=t.min.y+(t.max.y-t.min.y)*.3;return[-1,1].map(r=>({pos:new N(r*n*.28,s,t.max.z+.02),radius:.11}))}function qd(i){i.userData.nitroFlames&&i.remove(i.userData.nitroFlames);const e=ey(i),t=e||ty(i),n=e?Z1:J1;Xc||(Xc=Q1()),i.updateMatrixWorld(!0);const s=new De().copy(i.matrixWorld).invert();let r=-1/0;i.traverse(l=>{l.isMesh&&(l.geometry.computeBoundingBox(),r=Math.max(r,l.geometry.boundingBox.clone().applyMatrix4(l.matrixWorld).applyMatrix4(s).max.z))});const o=new Ke;o.name="nitro-flames";const a=[];for(const l of t){const u=l.radius,h=new an(u*1.6,1,14,1,!0);h.translate(0,.5,0),h.rotateX(Math.PI/2);const f=new an(u*.9,1,12,1,!0);f.translate(0,.5,0),f.rotateX(Math.PI/2);const p=Nf(n,!1),g=Nf(n,!0),_=new re(h,p),m=new re(f,g),d=new Aa(new oo({map:Xc,color:n.glow,transparent:!0,opacity:0,blending:oi,depthWrite:!1,fog:!1}));d.scale.setScalar(u*9);const v=new Ke;v.position.copy(l.pos),v.add(_,m,d);const y=Number.isFinite(r)?r-l.pos.z+.9:0;v.userData={outer:_,inner:m,glow:d,baseLen:Math.max(e?1.25:1,y)},[_,m,d].forEach(x=>{x.renderOrder=10,x.frustumCulled=!1}),o.add(v),a.push(p,g)}const c=new Iu(n.glow,0,9,2);return c.position.set(0,t[0].pos.y+.2,t[0].pos.z+.8),o.add(c),o.userData={materials:a,light:c,level:0,pipes:o.children.filter(l=>l.isGroup)},o.visible=!1,i.add(o),i.userData.nitroFlames=o,console.log(`Nitro-Flammen: ${t.length} ${e?"Auspuff":"Plasma-Düsen (kein Auspuff im Modell)"}`),o}function ny(i,e,t,n){const s=i?.userData?.nitroFlames;if(!s)return;const r=s.userData;if(r.level=ht.clamp(r.level+(e?t*9:-t*6),0,1),s.visible=r.level>.001,!s.visible){r.light.intensity=0;return}for(const o of r.materials)o.uniforms.uTime.value=n,o.uniforms.uIntensity.value=r.level;for(const o of r.pipes){const{outer:a,inner:c,glow:l,baseLen:u}=o.userData,h=.8+Math.random()*.45,f=u*r.level*h;a.scale.set(1+Math.random()*.15,1+Math.random()*.15,f),c.scale.set(1,1,f*.6),l.material.opacity=.85*r.level*(.75+Math.random()*.25)}r.light.intensity=6*r.level*(.8+Math.random()*.3)}let Ce=null,Bn=null,lo=null,bs=null,au=!1;const Yd=.85;function ns(){if(Ce||typeof window>"u")return Ce;const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;Ce=new i,Bn=Ce.createGain(),Bn.gain.value=au?0:Yd;const e=Ce.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=10,e.ratio.value=4,e.attack.value=.004,e.release.value=.2,Bn.connect(e),e.connect(Ce.destination),lo=Ce.createGain(),lo.gain.value=1,lo.connect(Bn),bs=Ce.createBuffer(1,Ce.sampleRate*2,Ce.sampleRate);const t=bs.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;return Ce}function zu(){ns(),Ce&&Ce.state==="suspended"&&Ce.resume()}function iy(){return ns(),Ce?{ctx:Ce,destination:Bn}:null}function $d(i){au=!!i,Bn&&Bn.gain.setTargetAtTime(au?0:Yd,Ce.currentTime,.03)}function sy(i){Ce&&(i?Ce.suspend():Ce.resume())}const Pr=()=>Ce.currentTime;function jd(i,e,t,n,s){i.gain.cancelScheduledValues(e),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(t,e+n),i.gain.exponentialRampToValueAtTime(1e-4,e+n+s)}function Pt(i,e,t,n,s,{attack:r=.005,delay:o=0,pan:a=0,dest:c=lo}={}){if(!ns())return;const l=Pr()+o,u=Ce.createOscillator(),h=Ce.createGain();u.type=i,u.frequency.setValueAtTime(e,l),t!==e&&u.frequency.exponentialRampToValueAtTime(t,l+n),jd(h,l,s,r,n);let f=h;if(a&&Ce.createStereoPanner){const p=Ce.createStereoPanner();p.pan.value=a,h.connect(p),f=p}u.connect(h),f.connect(c),u.start(l),u.stop(l+r+n+.05)}function _n(i,e,{type:t="bandpass",f0:n=1e3,f1:s=n,q:r=1,attack:o=.005,delay:a=0,pan:c=0,dest:l=lo}={}){if(!ns())return;const u=Pr()+a,h=Ce.createBufferSource(),f=Ce.createBiquadFilter(),p=Ce.createGain();h.buffer=bs,h.loop=!0,f.type=t,f.Q.value=r,f.frequency.setValueAtTime(n,u),s!==n&&f.frequency.exponentialRampToValueAtTime(s,u+i),jd(p,u,e,o,i);let g=p;if(c&&Ce.createStereoPanner){const _=Ce.createStereoPanner();_.pan.value=c,p.connect(_),g=_}h.connect(f),f.connect(p),g.connect(l),h.start(u,Math.random()*1.5),h.stop(u+o+i+.05)}const $r=[0,.16,.3,.44,.58,.73,.88,1.08];let ms=null;function ry(){if(ms||!ns())return ms;const i=Ce.createGain();i.gain.value=0,i.connect(Bn);const e=Ce.createBiquadFilter();e.type="lowpass",e.Q.value=3.5;const t=Ce.createWaveShaper(),n=new Float32Array(1024);for(let A=0;A<1024;A++){const S=A/511.5-1;n[A]=Math.tanh(S*2.4)}t.curve=n;const s=Ce.createGain();s.gain.value=.5;const r=Ce.createOscillator();r.type="sawtooth";const o=Ce.createOscillator();o.type="square";const a=Ce.createOscillator();a.type="sawtooth";const c=Ce.createGain();c.gain.value=.5;const l=Ce.createGain();l.gain.value=.35;const u=Ce.createGain();u.gain.value=.25,r.connect(c),o.connect(l),a.connect(u),c.connect(s),l.connect(s),u.connect(s),s.connect(t),t.connect(e);const h=Ce.createGain();h.gain.value=1,e.connect(h),h.connect(i);const f=Ce.createOscillator();f.type="sine";const p=Ce.createGain();p.gain.value=0,f.connect(p),p.connect(i);const g=Ce.createOscillator();g.type="sine";const _=Ce.createOscillator();_.type="triangle";const m=Ce.createGain();m.gain.value=0;const d=Ce.createGain();d.gain.value=.25,g.connect(m),_.connect(d),d.connect(m),m.connect(i);const v=Ce.createBufferSource();v.buffer=bs,v.loop=!0;const y=Ce.createBiquadFilter();y.type="bandpass",y.Q.value=.6,y.frequency.value=600;const x=Ce.createGain();x.gain.value=0,v.connect(y),y.connect(x),x.connect(Bn);const R=Ce.createBufferSource();R.buffer=bs,R.loop=!0;const E=Ce.createBiquadFilter();E.type="bandpass",E.Q.value=1.4,E.frequency.value=900;const b=Ce.createGain();return b.gain.value=0,R.connect(E),E.connect(b),b.connect(Bn),[r,o,a,g,_,v,R,f].forEach(A=>A.start()),ms={shaper:t,g1:c,g2:l,g3:u,tb:f,tbg:p,profileKey:"",out:i,lp:e,o1:r,o2:o,o3:a,iceGain:h,e1:g,e2:_,eg:m,wg:x,wf:y,ng:b,nf:E,gear:1,rpm:900,electric:!1,lastBoost:!1},ms}const oy=[{pitch:1,sub:.35,bright:1.15,grit:2.4,turbo:.5,pops:1,smooth:0},{pitch:1.32,sub:.2,bright:1.2,grit:2,turbo:0,pops:.7,smooth:0},{pitch:1.12,sub:.28,bright:1.25,grit:2.2,turbo:0,pops:.8,smooth:.2},{pitch:.95,sub:.3,bright:1,grit:2.6,turbo:.9,pops:1.2,smooth:0},{pitch:.68,sub:.6,bright:.75,grit:3.4,turbo:0,pops:1.4,smooth:0},{pitch:1,sub:0,bright:1,grit:1,turbo:0,pops:0,smooth:1},{pitch:1.52,sub:.18,bright:1.35,grit:1.6,turbo:0,pops:.5,smooth:.6},{pitch:1.16,sub:.26,bright:1.25,grit:2.1,turbo:0,pops:.8,smooth:.3},{pitch:1.22,sub:.25,bright:1.05,grit:3,turbo:1,pops:1.8,smooth:0},{pitch:.84,sub:.45,bright:.95,grit:2.8,turbo:.4,pops:1,smooth:0},{pitch:.62,sub:.7,bright:.85,grit:3.8,turbo:.7,pops:2,smooth:0},{pitch:1.38,sub:.15,bright:1.1,grit:2.3,turbo:.6,pops:.9,smooth:0}];let eo=1;function ay(i,e,t){if(i.profileKey===t)return;i.profileKey=t;const n=new Float32Array(1024);for(let s=0;s<1024;s++){const r=s/511.5-1;n[s]=Math.tanh(r*e.grit)}i.shaper.curve=n,i.g2.gain.value=e.sub,i.g3.gain.value=.25*(1-e.smooth*.7),i.g1.gain.value=.5,eo=e.pops}function cy({speed:i,topSpeed:e,boost:t,running:n,electric:s,character:r=1,profile:o=null,profileKey:a=""}){if(!Ce)return;const c=ry();if(!c)return;const l=Pr(),u=o||{pitch:r,sub:.35,bright:1,grit:2.4,turbo:0,pops:1,smooth:0};ay(c,u,a||JSON.stringify(u)),c.electric=s;const h=Math.max(0,Math.min(1.05,i/Math.max(1,e)));for(;c.gear<$r.length-2&&h>$r[c.gear+1];)c.gear++,n&&!s&&ly(t);for(;c.gear>1&&h<$r[c.gear]-.03;)c.gear--;const f=$r[c.gear],p=$r[c.gear+1],g=Math.max(0,Math.min(1,(h-f)/(p-f))),_=n?(c.gear===1?1100+g*5600:3300+g*3900)*(t?1.06:1):900;c.rpm+=(_-c.rpm)*.22;const m=n?t?1:.75:.35;if(s){const d=120+h*1500;c.e1.frequency.setTargetAtTime(d,l,.05),c.e2.frequency.setTargetAtTime(d*2.02+900,l,.05),c.iceGain.gain.setTargetAtTime(0,l,.1),c.eg.gain.setTargetAtTime(.5,l,.1),c.tbg.gain.setTargetAtTime(0,l,.1)}else{const d=c.rpm/60*4*.5*u.pitch;c.o1.frequency.setTargetAtTime(d,l,.03),c.o2.frequency.setTargetAtTime(d*.5,l,.03),c.o3.frequency.setTargetAtTime(d*1.505,l,.03),c.lp.frequency.setTargetAtTime((300+c.rpm*.32*(t?1.4:1))*u.bright,l,.05),c.tb.frequency.setTargetAtTime(1800+c.rpm*.45,l,.05),c.tbg.gain.setTargetAtTime(n?u.turbo*.05*(t?1:.45)*Math.min(1,c.rpm/5e3):0,l,.12),c.iceGain.gain.setTargetAtTime(1,l,.1),c.eg.gain.setTargetAtTime(0,l,.1)}c.out.gain.setTargetAtTime(n?.11*m+.02:0,l,n?.08:.35),c.wg.gain.setTargetAtTime(n?Math.min(.16,h*h*.2):0,l,.2),c.wf.frequency.setTargetAtTime(400+h*1400,l,.2),c.ng.gain.setTargetAtTime(n&&t?s?.06:.1:0,l,t?.05:.15),c.nf.frequency.setTargetAtTime(s?2600:700+h*500,l,.1),n&&t&&!c.lastBoost&&uy(s),c.lastBoost=n&&t}function ly(i){if(!ms)return;const e=Pr();ms.out.gain.setValueAtTime(ms.out.gain.value*.35,e),!(eo<=0)&&(_n(.07,Math.min(.8,(i?.5:.22)*eo),{type:"lowpass",f0:1800,f1:300,q:.8,delay:.02}),(i||eo>1.5)&&_n(.06,Math.min(.6,.35*eo),{type:"lowpass",f0:1500,f1:250,delay:.11}))}function uy(i){if(i){Pt("sine",300,2400,.45,.18),_n(.5,.18,{f0:1200,f1:5e3,q:2});return}_n(.55,.35,{type:"bandpass",f0:400,f1:2600,q:.9,attack:.02}),Pt("sawtooth",90,55,.4,.2)}const qt={click(){Pt("triangle",1800,1200,.05,.12)},start(){Pt("sawtooth",70,140,.5,.22,{attack:.05}),_n(.6,.15,{type:"lowpass",f0:300,f1:1400,attack:.1})},nearMiss(i=0){_n(.38,.55,{f0:2600,f1:380,q:1.6,attack:.02,pan:Math.max(-1,Math.min(1,i))*.85})},passBy(i=0){_n(.3,.2,{f0:1500,f1:300,q:1.2,attack:.03,pan:i*.7})},coin(){Pt("sine",1318,1318,.09,.22),Pt("sine",1760,1760,.22,.22,{delay:.07})},reward(i=1){const e=520*Math.pow(1.1225,Math.min(8,i-1)*2);Pt("triangle",e,e,.08,.14),Pt("triangle",e*1.5,e*1.5,.14,.14,{delay:.06})},jump(){_n(.35,.3,{f0:400,f1:2200,q:1.1,attack:.03}),Pt("sine",180,420,.25,.12)},land(){Pt("sine",95,45,.25,.45),_n(.15,.25,{type:"lowpass",f0:900,f1:200})},airPass(){Pt("triangle",660,660,.1,.16),Pt("triangle",990,990,.1,.16,{delay:.08}),Pt("triangle",1320,1320,.22,.16,{delay:.16})},crash(){_n(1.2,.9,{type:"lowpass",f0:4e3,f1:200,q:.7,attack:.003}),Pt("sine",110,30,.6,.8,{attack:.003}),_n(.25,.5,{type:"highpass",f0:3e3,f1:3e3,q:.5,delay:.02});for(let i=0;i<7;i++)Pt("sine",2500+Math.random()*4e3,2e3+Math.random()*3e3,.12+Math.random()*.2,.05,{delay:.05+Math.random()*.5,pan:Math.random()*2-1})},busted(){_n(.5,.5,{type:"lowpass",f0:2500,f1:200,attack:.003}),Pt("square",147,147,.35,.18,{delay:.25}),Pt("square",139,139,.7,.18,{delay:.65}),Pt("square",73,73,.7,.14,{delay:.65})},escaped(){[523,659,784,1047].forEach((i,e)=>Pt("triangle",i,i,e===3?.4:.12,.17,{delay:e*.09}))},warning(){for(let i=0;i<3;i++)Pt("square",880,880,.1,.09,{delay:i*.24}),Pt("square",660,660,.1,.09,{delay:i*.24+.12})},starUp(){Pt("sawtooth",440,880,.25,.1)}},hy=112,to=60/hy/4,fy=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],fa=i=>440*Math.pow(2,(i-69)/12);let $t=null,Kd=!0,gs=0,Uf=null;function dy(){if($t||!ns())return $t;const i=Ce.createGain();i.gain.value=0,i.connect(Bn);const e=Ce.createBiquadFilter();return e.type="lowpass",e.frequency.value=1400,e.Q.value=.7,e.connect(i),$t={bus:i,lp:e,step:0,next:0},$t}function da(i,e,t,n,s,r,{attack:o=.01,detune:a=0}={}){const c=Ce.createOscillator(),l=Ce.createGain();c.type=i,c.frequency.value=e,c.detune.value=a,l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(s,t+o),l.gain.exponentialRampToValueAtTime(1e-4,t+o+n),c.connect(l),l.connect(r),c.start(t),c.stop(t+o+n+.05)}function Ff(i,e,t,n,s,r){const o=Ce.createBufferSource(),a=Ce.createBiquadFilter(),c=Ce.createGain();o.buffer=bs,a.type=n,a.frequency.value=s,c.gain.setValueAtTime(t,i),c.gain.exponentialRampToValueAtTime(1e-4,i+e),o.connect(a),a.connect(c),c.connect(r),o.start(i,Math.random()),o.stop(i+e+.02)}function py(i,e){const t=$t,n=Math.floor(i/16)%4,s=i%16,r=fy[n];if(s===0)for(const c of r)da("sawtooth",fa(c),e,to*15,.035,t.lp,{attack:.25,detune:-8}),da("sawtooth",fa(c),e,to*15,.035,t.lp,{attack:.25,detune:8});const o=[0,1,2,1,0,2,1,2][s%8],a=s>=8?12:0;if(da("square",fa(r[o]+12+a),e,to*.8,gs?.03:.02,t.lp),gs>=1){if(s%2===0&&da("sawtooth",fa(r[0]-24),e,to*1.6,.11,t.lp,{attack:.005}),s%4===0){const c=Ce.createOscillator(),l=Ce.createGain();c.frequency.setValueAtTime(150,e),c.frequency.exponentialRampToValueAtTime(42,e+.14),l.gain.setValueAtTime(.45,e),l.gain.exponentialRampToValueAtTime(1e-4,e+.3),c.connect(l),l.connect(t.bus),c.start(e),c.stop(e+.32)}(s===4||s===12)&&Ff(e,.18,.22,"bandpass",1800,t.bus),(s%2===1||gs>=2)&&Ff(e,.04,gs>=2?.07:.05,"highpass",7e3,t.bus)}}function my(){if(!(!$t||!Ce))for(;$t.next<Ce.currentTime+.12;)$t.next<Ce.currentTime-.05&&($t.next=Ce.currentTime+.02),py($t.step++,$t.next),$t.next+=to}function Zd(){dy()&&(Uf||($t.next=Ce.currentTime+.05,Uf=setInterval(my,25)),Hu(gs))}function Hu(i){if(gs=i,!$t)return;const e=Pr();$t.bus.gain.setTargetAtTime(Kd?[.32,.42,.48][i]:0,e,.4),$t.lp.frequency.setTargetAtTime([1100,2200,4200][i],e,.6)}function Jd(i){Kd=!!i,$t&&Hu(gs)}let qc=null;function gy(i){if(ns()){if(!qc){const e=Ce.createBufferSource();e.buffer=bs,e.loop=!0;const t=Ce.createBiquadFilter();t.type="highpass",t.frequency.value=900;const n=Ce.createBiquadFilter();n.type="lowpass",n.frequency.value=7e3;const s=Ce.createGain();s.gain.value=0,e.connect(t),t.connect(n),n.connect(s),s.connect(Bn),e.start(),qc=s}qc.gain.setTargetAtTime(i*.09,Pr(),.8)}}function _y(){ns()&&(_n(2.8,.7,{type:"lowpass",f0:420,f1:60,q:.6,attack:.05}),_n(.5,.35,{type:"lowpass",f0:1600,f1:200,q:.5}),Pt("sine",55,32,2.2,.35,{attack:.08}))}const En=[-4.8,0,4.8],xy=[10,30,55,80,100],Yc=3.2,$c=1.8,vy=9;function My(){const e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){const r=Math.hypot(s-32+.5,n-32+.5)/32;e.set([255,255,255,Math.round(255*Math.max(0,1-r)**2)],(n*64+s)*4)}const t=new Ui(e,64,64);return t.magFilter=t.minFilter=Dt,t.needsUpdate=!0,t}function yy(i){let e=null,t=null,n=null,s=null,r=null;function o(){if(e)return;const a=iy();if(!a)return;e=a.ctx,s=e.createGain(),s.gain.value=0,r=e.createBiquadFilter(),r.type="lowpass",r.frequency.value=2600,t=e.createOscillator(),t.type="sawtooth",t.frequency.value=700,n=e.createOscillator(),n.type="square",n.frequency.value=702;const c=e.createGain();c.gain.value=.35,t.connect(r),n.connect(c),c.connect(r),r.connect(s),s.connect(a.destination),t.start(),n.start()}return{unlock(){o(),e&&e.state==="suspended"&&e.resume()},update(a,c,l){if(!e)return;const u=i()?0:Math.min(.16,a*.16);s.gain.setTargetAtTime(u,e.currentTime,.08);const h=c>=4?4.2:.38,p=620+(Math.sin(l*Math.PI*2*h)+1)/2*(c>=4?600:760);t.frequency.setTargetAtTime(p,e.currentTime,.02),n.frequency.setTargetAtTime(p*1.004,e.currentTime,.02)},silence(){e&&s.gain.setTargetAtTime(0,e.currentTime,.05)},suspend(){}}}function Sy(){if(typeof document>"u")return null;const i=e=>document.getElementById(e);return{radar:i("copRadar"),wanted:i("wanted"),stars:i("wantedStars"),bust:i("bustbar"),escape:i("escapebar"),flash:i("policeFlash"),toast:i("toast")}}function Ey({scene:i,loadCarModel:e,message:t,onReward:n,isMuted:s,spinWheels:r,onEvent:o}){const a=My(),c=yy(s),l=Sy();let u=null;function h(k){return u||(u=new Ve({color:16777215,roughness:.32,metalness:.45}),u.onBeforeCompile=H=>{H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying float vWY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWY = (modelMatrix * vec4(transformed, 1.0)).y;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying float vWY;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(vec3(0.92), vec3(0.012), step(0.66, vWY));`)},u)}const f=new Ke;{const k=new Ve({color:1777447,roughness:.5,metalness:.4}),H=new re(new es(1.6,16,12),k);H.scale.set(1,.85,1.9),f.add(H);const $=new re(new yt(.18,.32,6,8),k);$.rotation.x=Math.PI/2,$.position.set(0,.3,4.2),f.add($);const ue=new re(new ve(.12,1.4,.9),k);ue.position.set(0,.9,7),f.add(ue);const he=new re(new es(1.2,12,10),new Ve({color:726562,roughness:.1,metalness:.6}));he.scale.set(1,.7,1.1),he.position.set(0,.25,-1.6),f.add(he);for(const Oe of[-.9,.9]){const ae=new re(new ve(.1,.1,3.4),k);ae.position.set(Oe,-1.55,0),f.add(ae)}const fe=new Ke;fe.position.y=1.55;for(let Oe=0;Oe<2;Oe++){const ae=new re(new ve(11,.05,.35),k);ae.rotation.y=Oe*Math.PI/2,fe.add(ae)}f.add(fe),f.userData.rotor=fe;for(const[Oe,ae]of[[16719904,-1],[2117887,1]]){const ye=new Aa(new oo({map:a,color:Oe,transparent:!0,blending:oi,depthWrite:!1}));ye.scale.setScalar(2.2),ye.position.set(ae*1.3,-.6,0),f.add(ye)}}f.visible=!1,i.add(f);const p=new an(.16,1,24,1,!0);p.translate(0,-.5,0);const g=new re(p,new Nt({color:14674175,transparent:!0,opacity:.07,blending:oi,depthWrite:!1,side:wn}));g.visible=!1,g.frustumCulled=!1,i.add(g);const _=new cr(15134463,0,80,.22,.5,1.2),m=new St;i.add(m),_.target=m,i.add(_);let d=[],v=[],y=0,x=0,R=0,E=!1,b=0,A=0,S=0,M=0,P=0,I=0,U=0,z=0,K=0;const j=()=>xy.filter(k=>b>=k).length,ne=()=>Math.max(j(),A);function D(k,H,$){const ue=new Ke;ue.position.set(0,H+.07,$*.02);const he=new re(new ve(1.15,.12,.28),new Ve({color:1118481,roughness:.4}));ue.add(he);const fe=new Nt({color:16718362}),Oe=new Nt({color:1723903}),ae=new re(new ve(.5,.14,.26),fe);ae.position.x=-.3,ue.add(ae);const ye=new re(new ve(.5,.14,.26),Oe);ye.position.x=.3,ue.add(ye);const Re=new Aa(new oo({map:a,color:16719904,transparent:!0,blending:oi,depthWrite:!1,fog:!1})),Be=new Aa(new oo({map:a,color:2776319,transparent:!0,blending:oi,depthWrite:!1,fog:!1}));Re.position.set(-.35,.1,0),Be.position.set(.35,.1,0),Re.scale.setScalar(3),Be.scale.setScalar(3),ue.add(Re,Be),k.add(ue),k.userData.lights={red:fe,blue:Oe,rg:Re,bg:Be,phase:Math.random()*6}}let O=null;const Z=()=>O||(O=new Ve({color:460812,roughness:.22,metalness:.75}));async function J(k="police"){const H=await e(vy),$=new Ke;$.add(H),$.userData.rollingWheels=H.userData.rollingWheels||[],H.traverse(he=>{if(!he.isMesh)return;const fe=Array.isArray(he.material)?he.material:[he.material],Oe=ae=>k==="interceptor"?Z():h();fe.some(ae=>/^paint/i.test(ae?.name||""))&&(he.material=Array.isArray(he.material)?he.material.map(ae=>/^paint/i.test(ae.name)?Oe():ae):Oe(he.material))});const ue=new Tn().setFromObject($);return D($,ue.max.y,ue.max.z-ue.min.z),$}async function W(k){y++;const H=x;try{const $=await J();if(!le||H!==x)return;const ue=En.filter(fe=>!d.some(Oe=>Math.abs(Oe.userData.lane-fe)<.5&&Oe.position.z>20)),he=(ue.length?ue:En)[Math.floor(Math.random()*(ue.length||3))];$.position.set(he,0,34+Math.random()*20),$.userData={...$.userData,kind:"chaser",lane:he,targetLane:he,v:0,mode:"chase",tailTime:0,aiTimer:1,passed:!1},i.add($),d.push($)}catch($){console.error("Streifenwagen konnte nicht geladen werden",$)}finally{y--}}let B=6;async function L(){y++;const k=x;try{const H=await J("interceptor");if(!le||k!==x)return;H.position.set(En[Math.floor(Math.random()*3)],0,60),H.userData={...H.userData,kind:"interceptor",lane:H.position.x,targetLane:H.position.x,v:0,mode:"stalk",timer:0,rams:0},i.add(H),d.push(H),t?.("⚠ INTERCEPTOR IM ANMARSCH!"),o?.("interceptor")}catch(H){console.error("Interceptor konnte nicht geladen werden",H)}finally{y--}}function F(k,H,$,ue,he,fe){if(H.timer+=$,H.mode==="stalk"){H.targetLane=ue;const ae=k.position.z-14;H.v=ht.clamp(he+ht.clamp(ae*4,-70,110),0,fe*1.35),Math.abs(ae)<2.5&&H.timer>1.5&&Math.abs(H.lane-ue)<.4&&(H.mode="warn",H.timer=0,H.ramLane=ue,t?.("⚠ RAMMANGRIFF – WECHSLE DIE SPUR!"),o?.("ram"))}else H.mode==="warn"?(H.targetLane=H.ramLane,H.v=he-6,H.timer>1.1&&(H.mode="ram",H.timer=0)):H.mode==="ram"?(H.targetLane=H.ramLane,H.v=he+80,k.position.z<-2&&(H.hit||n?.(400,"INTERCEPTOR AUSGEWICHEN +400"),H.mode="recover",H.timer=0,H.hit=!1,H.rams++)):H.mode==="recover"&&(H.v=Math.max(0,he-70),k.position.z>19&&(H.rams>=3?H.mode="fallback":(H.mode="stalk",H.timer=0)))}async function Q(){const k=Math.floor(Math.random()*3),H=-240,$=Math.random()<.5,ue={z:H,gap:k,cars:[],strip:null,passed:!1};v.push(ue),y++;const he=x;try{for(let Re=0;Re<3;Re++){if(Re===k)continue;const Be=await J();if(!le||he!==x||!v.includes(ue))return;Be.rotation.y=(Re<k?1:-1)*1.15,Be.position.set(En[Re],0,ue.z),Be.userData={...Be.userData,kind:"block",lane:En[Re]},i.add(Be),ue.cars.push(Be)}if(!$)return;const fe=new Ke,Oe=new re(new ve(4.2,.06,.5),new Ve({color:1710618,roughness:.7}));Oe.position.y=.04,fe.add(Oe);const ae=new Di(new an(.05,.22,5),new Ve({color:13225686,metalness:.9,roughness:.3}),28),ye=new De;for(let Re=0;Re<28;Re++)ae.setMatrixAt(Re,ye.makeTranslation(-2+Re%14*.3,.17,Re<14?-.12:.12));fe.add(ae),fe.position.set(En[k],0,ue.z+6),i.add(fe),ue.strip=fe}catch(fe){console.error("Straßensperre konnte nicht geladen werden",fe)}finally{y--}o?.("roadblock"),t?.($?"⚠ STRASSENSPERRE + NAGELBAND – SPRING!":"⚠ STRASSENSPERRE VORAUS – NIMM DIE LÜCKE!")}function ee(k){i.remove(k)}function ce(){d.forEach(ee),d=[],v.forEach(k=>{k.cars.forEach(ee),k.strip&&i.remove(k.strip)}),v=[]}let le=!1;function Ee(){ce(),x++,B=6,E=!1,b=0,A=0,S=0,M=0,P=2,I=18,U=0,z=0,K=0,le=!0,c.unlock(),R=0,f.visible=!1,_.intensity=0,g.visible=!1,_e(0)}function Xe(k){le&&(k.startsWith("NEAR MISS")?b+=5:k.startsWith("AIR PASS")?b+=6:k.startsWith("OVERTAKE")&&(b+=1.2))}const Ue=[];if(l?.radar)for(let k=0;k<3;k++){const H=document.createElement("i");l.radar.appendChild(H),Ue.push(H)}const Ye=new N;function V(k){if(Ue.length)for(let H=0;H<3;H++){let $=1/0;for(const he of d)if(he.userData.mode!=="fallback"&&Math.abs(he.userData.lane-En[H])<2.4){const fe=he.position.z-5;fe>9&&fe<$&&($=fe)}const ue=Ue[H];$<140?(ue.style.opacity=String(ht.clamp(1.25-$/120,.35,1)),ue.textContent="🚨 "+Math.round($)+" m",k?(Ye.set(En[H],0,10).project(k),ue.style.left=((Ye.x*.5+.5)*100).toFixed(1)+"%"):ue.style.left=30+H*20+"%",ue.classList.toggle("near",$<30)):ue.style.opacity="0"}}function _e(k){if(!l?.wanted)return;l.wanted.classList.toggle("hidden",k===0&&S<.01),l.stars&&(l.stars.innerHTML=[1,2,3,4,5].map($=>`<i class="${$<=k?"on":""}">★</i>`).join("")),l.bust&&(l.bust.style.width=Math.min(100,S/Yc*100)+"%");const H=4+k*1.2;l.escape&&(l.escape.style.width=Math.min(100,M/H*100)+"%")}function xe(k){const H=ne();H>0&&n?.(400*H,`ESCAPED ${"★".repeat(H)} +${400*H}`),A=0,b=0,S=0,M=0,E=!1,I=22,d.forEach($=>{$.userData.mode="fallback"})}function Fe(k,H){const{playing:$,velocity:ue,boostOn:he,playerLaneX:fe,jumpHeight:Oe,traffic:ae,cruise:ye,time:Re}=H,Be=d.concat(...v.map($e=>$e.cars));for(const $e of Be){const pe=$e.userData.lights;if(!pe)continue;const Me=Math.floor((Re*7+pe.phase)%4),lt=Me===0||Me===2?1:.08,Ut=Me===1||Me===3?1:.08;pe.red.color.setRGB(lt,.1*lt,.1*lt),pe.blue.color.setRGB(.1*Ut,.3*Ut,Ut),pe.rg.material.opacity=lt*.95,pe.bg.material.opacity=Ut*.95}if(!$)return R=Math.max(0,R-k*1.6),Ue.forEach($e=>$e.style.opacity="0"),c.silence(),le&&(le=!1),l?.flash&&l.flash.classList.remove("on"),null;le=!0;const Ie=ue/3.6*k,je=5;he&&(b+=3.2*k),b+=.12*k;let Ne=ne();Ne>0&&(A=Math.max(A,Ne)),Ne=ne(),Ne>z&&(t?.(`🚨 FAHNDUNGSSTUFE ${"★".repeat(Ne)}`),o?.("star"),l?.wanted&&(l.wanted.classList.remove("pulse"),l.wanted.offsetWidth,l.wanted.classList.add("pulse"))),z=Ne;const vt=Ne===0?0:Math.min(4,Ne>=5?4:Math.ceil(Ne*.75)+(Ne>=2?1:0));P-=k;const G=d.filter($e=>$e.userData.mode!=="fallback"&&$e.userData.kind!=="interceptor").length;B-=k,Ne>=5&&B<=0&&!d.some($e=>$e.userData.kind==="interceptor"&&$e.userData.mode!=="fallback")&&(B=25,L()),Ne>0&&!(E&&M>0)&&G+y<vt&&P<=0&&(P=3.5+Math.random()*2,W()),I-=k,Ne>=3&&I<=0&&v.length===0&&(I=22+Math.random()*10,Q());const we=ye*(.97+.06*Ne),se=En.reduce(($e,pe)=>Math.abs(pe-fe)<Math.abs($e-fe)?pe:$e,0);let oe=1/0,Te=0;for(let $e=d.length-1;$e>=0;$e--){const pe=d[$e],Me=pe.userData,lt=pe.position.z-je;if(Me.kind==="interceptor"&&Me.mode!=="fallback")F(pe,Me,k,se,ue,ye);else if(Me.mode==="fallback")Me.v=Math.max(0,ue-90);else{let As=je+5.5;Me.mode==="pin"&&Math.abs(Me.lane-fe)>4&&(As=je+.3);const Ir=pe.position.z-As;if(Me.v=ht.clamp(ue+ht.clamp(Ir*4,-70,95),0,we),Math.abs(Ir)<3?Me.tailTime+=k:Me.tailTime=Math.max(0,Me.tailTime-k*.5),Me.aiTimer-=k,Me.aiTimer<=0)if(Me.aiTimer=.8+Math.random()*.8,Me.mode==="chase"&&Me.tailTime>1.2){const Vn=En.filter(Rn=>Math.abs(Rn-se)>4&&Math.abs(Rn-se)<5.5).filter(Rn=>!d.some(Rs=>Rs!==pe&&Math.abs(Rs.userData.lane-Rn)<.5&&Math.abs(Rs.position.z-pe.position.z)<9));Vn.length&&(Me.targetLane=Vn[Math.floor(Math.random()*Vn.length)],Me.mode="pin")}else Me.mode==="chase"?lt>6.5&&!d.some(Zt=>Zt!==pe&&Math.abs(Zt.userData.lane-se)<.5&&Math.abs(Zt.position.z-pe.position.z)<9)&&(Me.targetLane=se):Me.mode==="pin"&&(Math.abs(Me.targetLane-se)<.5||Math.abs(Me.targetLane-se)>6)&&(Me.mode="chase",Me.tailTime=0);Math.abs(Me.targetLane-fe)<2.4&&Math.abs(pe.position.z-je)<6.5&&(Me.targetLane=Me.lane);const Dr=ae.find(Zt=>Math.abs(Zt.userData.lane-Me.lane)<1.6&&Zt.position.z<pe.position.z&&Zt.position.z>pe.position.z-16);if(Dr){const Zt=En.filter(Vn=>Math.abs(Vn-Me.lane)>4&&Math.abs(Vn-Me.lane)<5.5&&!ae.some(Rn=>Math.abs(Rn.userData.lane-Vn)<1.6&&Math.abs(Rn.position.z-pe.position.z)<18)&&!(Math.abs(Vn-fe)<2.4&&Math.abs(pe.position.z-je)<6.5));Zt.length?Me.targetLane=Zt[0]:Me.v=Math.min(Me.v,Math.max(0,Dr.userData.v))}}r?.(pe,Me.v/3.6*k*$c),pe.position.z+=(ue/3.6-Me.v/3.6)*k*$c;const Ut=Me.lane;Me.lane=ht.lerp(Me.lane,Me.targetLane,Math.min(1,k*2.2)),pe.position.x=Me.lane,pe.rotation.y=ht.lerp(pe.rotation.y,-(Me.lane-Ut)/Math.max(k,.001)*.025,Math.min(1,k*8));const mn=Math.abs(Me.lane-fe),An=Math.abs(pe.position.z-je);if(Me.mode!=="fallback"&&(oe=Math.min(oe,Math.hypot(mn,pe.position.z-je))),Me.kind==="interceptor")mn<2.1&&An<3.4&&Oe<1.65&&!Me.hit&&Me.mode!=="fallback"&&(Me.hit=!0,S+=Yc*.55,b+=5,t?.("💥 GERAMMT!"),o?.("rammed"));else if(mn<2.1&&An<3.4)if(Oe>1.65)Me.jumped||(Me.jumped=!0,b+=6,n?.(350,"COP AIR PASS +350"));else return{title:"WRECKED<br><em>BY POLICE.</em>",text:"Zusammenstoß mit der Polizei"};else mn>=2.1&&mn<5.3&&An<6.8&&Me.mode!=="fallback"&&Me.kind!=="interceptor"?Te++:mn>=2.1&&mn<3.4&&An<3&&!Me.nearMiss&&(Me.nearMiss=!0,b+=7,n?.(250,"COP NEAR MISS +250"));(pe.position.z>160||pe.position.z<-320)&&(ee(pe),d.splice($e,1))}for(let $e=v.length-1;$e>=0;$e--){const pe=v[$e];pe.z+=Ie,pe.cars.forEach(lt=>{lt.position.z=pe.z}),pe.strip&&(pe.strip.position.z=pe.z+6);const Me=ue*(1-1/$c);for(const lt of ae){const Ut=En.findIndex(mn=>Math.abs(mn-lt.userData.lane)<1.6);Ut>=0&&Ut!==pe.gap&&lt.position.z>pe.z-25&&lt.position.z<pe.z+12&&(lt.userData.v=Me,lt.userData.targetLane=lt.userData.lane=En[Ut],lt.userData.queued=!0)}for(const lt of pe.cars){const Ut=Math.abs(lt.position.x-fe),mn=Math.abs(lt.position.z-je);if(Ut<2.6&&mn<2.7&&Oe<1.65)return{title:"WRECKED<br><em>ROADBLOCK.</em>",text:"In die Straßensperre gekracht"}}if(pe.strip){const lt=Math.abs(pe.strip.position.x-fe),Ut=Math.abs(pe.strip.position.z-je);if(lt<2.6&&Ut<1.1&&Oe<.5)return{title:"BUSTED<br><em>SPIKES.</em>",text:"Reifen auf dem Nagelband zerstört"}}!pe.passed&&pe.z>je+4&&(pe.passed=!0,b+=8,n?.(500,"ROADBLOCK EVADED +500")),pe.z>60&&(pe.cars.forEach(ee),pe.strip&&i.remove(pe.strip),v.splice($e,1))}if(Ne=ne(),Te>0?S+=k*(.55+.15*Ne)*(1+.4*(Te-1))*(ue<170?1.8:1):S=Math.max(0,S-k*.7),S>=Yc)return S=0,{title:"BUSTED<br><em>ARRESTED.</em>",text:"Von der Polizei gestellt"};const Ae=v.some($e=>!$e.passed);if(oe<60&&(E=!0),Ne>0&&E&&oe>60&&!Ae&&y===0?(M+=k,M>=4+Ne*1.2&&xe()):M=Math.max(0,M-k*1.5),U=ht.clamp(U+(ne()>=4?k*.5:-k*.5),0,1),f.visible=U>.01,f.visible){const $e=ne()>=5?Math.sin(Re*1.3)*2.5:0;f.position.set(ht.lerp(f.position.x||0,fe*.5-7,k*.8),20+(1-U)*25+Math.sin(Re*.9)*.8,-55),f.rotation.set(-.08,Math.PI+.35,Math.sin(Re*.7)*.05),f.userData.rotor.rotation.y+=k*38;const pe=fe+$e,Me=je;m.position.set(pe,0,Me),_.position.copy(f.position).add(new N(0,-1.5,0)),_.intensity=900*U;const lt=new N(pe,0,Me).sub(_.position),Ut=lt.length();g.position.copy(_.position),g.quaternion.setFromUnitVectors(new N(0,-1,0),lt.normalize()),g.scale.set(Ut,Ut,Ut),g.material.opacity=.07*U,g.visible=!0}else _.intensity=0,g.visible=!1;const et=Number.isFinite(oe)&&oe<70||v.some($e=>!$e.passed&&$e.z>-120)?1:0;R=ht.clamp(R+(et-R)*Math.min(1,k*1.6),0,1),V(H.camera);const Lt=Number.isFinite(oe)?ht.clamp(1-(oe-8)/90,0,1):0;return K=ht.lerp(K,Ne>0?Math.max(Lt,Ae?.35:0,f.visible?.25:0):0,Math.min(1,k*3)),c.update(K,Ne,Re),l?.flash&&l.flash.classList.toggle("on",Ne>0&&K>.15),_e(Ne),null}function be(k){b=Math.max(b,k)}let qe=!0;function Le(k){qe=!!k,_.visible=qe}function C(){return!v.some(k=>!k.passed&&k.z>-235)}function w(){le=!1,c.silence()}function Y(k){k||c.unlock()}return{setStartHeat:be,setSpotlight:Le,reset:Ee,notify:Xe,update:Fe,allowTrafficSpawn:C,stop:w,onVisibility:Y,get stars(){return ne()},get cameraFocus(){return R},get heat(){return b},_debug:{spawnRoadblock:()=>Q(),get cops(){return d},get blocks(){return v},get bust(){return S},get escape(){return M},heli:f,spot:_}}}const by={classic:"",time:"",pursuit:"",oncoming:""},wy={};function Qd(){return typeof window<"u"&&window.Capacitor?.Plugins?.PlayGames||null}function Ty(i,e){const t=Qd(),n=by[i];if(!(!t||!n))try{t.submitScore?.({leaderboardId:n,score:e})}catch(s){console.warn("Play Games Score",s)}}function Ay(i){const e=Qd(),t=wy[i];if(!(!e||!t))try{e.unlockAchievement?.({achievementId:t})}catch(n){console.warn("Play Games Erfolg",n)}}const Zs={classic:{name:"KLASSIK",short:"Endlos fahren, Rekord jagen",scoreMult:1},time:{name:"ZEITRENNEN",short:"Checkpoints alle 1,5 km bringen Zeit",scoreMult:1.2},pursuit:{name:"POLIZEI-FLUCHT",short:"Start mit ★★★ – überlebe so lange du kannst",scoreMult:1.5},oncoming:{name:"GEGENVERKEHR",short:"Viel Gegenverkehr, doppelte Punkte",scoreMult:2}},Ry=45,Of=1500,Cy=18,Ly=[["burst",i=>`${i} Near Misses in 10 s`,[3,4,5],[350,500,700]],["overtake",i=>`Überhole ${i} Autos`,[15,25,35],[250,400,550]],["coins",i=>`Sammle ${i} Coins`,[3,5,7],[250,400,600]],["air",i=>`${i}× über ein Auto springen`,[1,2,3],[300,500,750]],["speed",i=>`${i} s mit Nitro-Tempo fahren`,[5,10,15],[300,450,650]],["nobrake",i=>`${i} km ohne Bremsen`,[1,2,3],[300,500,700]],["escape",i=>`Entkomme der Polizei mit ${"★".repeat(i)}`,[1,2,3],[400,650,900]],["roadblock",i=>`Weiche ${i} Straßensperre${i>1?"n":""} aus`,[1,2],[500,800]],["survive",i=>`Überlebe ${i} s`,[60,90,120],[300,450,650]]],jc=[["first_run","Erste Fahrt","Beende dein erstes Rennen"],["escape1","Abgehängt","Entkomme zum ersten Mal der Polizei"],["stars5","Meistgesucht","Erreiche Fahndungsstufe ★★★★★"],["interceptor","Torero","Weiche einem Interceptor-Rammangriff aus"],["nm100","Near-Miss-König","100 Near Misses insgesamt"],["coins100","Sammler","100 Coins insgesamt"],["km50","Langstrecke","50 km insgesamt"],["v400","Schallmauer","Fahre 400 km/h"],["air5","Flieger","5 Air Passes in einem Rennen"],["cp10","Zeitjäger","10 Checkpoints in einem Zeitrennen"],["pursuit90","Unaufhaltsam","Überlebe 90 s in Polizei-Flucht"],["ghost","Geisterfahrer","20.000 Punkte im Gegenverkehr"],["challenge3","Challenge-Profi","Alle 3 Challenges in einem Rennen"],["score50k","Rekordjäger","50.000 Punkte in einem Rennen"]],Py=i=>i[Math.floor(Math.random()*i.length)];function Iy({db:i,award:e,message:t,sfx:n}){let s=Zs[i.get("mode","classic")]?i.get("mode","classic"):"classic",r=Object.assign({runs:0,nearMisses:0,coins:0,distance:0},i.get("lifetime",{})),o=i.get("achievements",{}),a=null;function c(){const E=Ly.filter(A=>!(s==="pursuit"&&A[0]==="escape"&&!1)),b=[];for(;b.length<3;){const A=Py(E);if(!b.some(S=>S.id===A[0])){const S=Math.floor(Math.random()*A[2].length);b.push({id:A[0],text:A[1](A[2][S]),target:A[2][S],reward:A[3][S],value:0,done:!1})}}return b}function l(){a={mode:s,time:0,distance:0,topSpeed:0,nearMisses:0,overtakes:0,coins:0,air:0,maxStars:0,escapes:0,roadblocks:0,interceptorDodges:0,credits:0,checkpoints:0,timeLeft:s==="time"?Ry:null,nextCheckpoint:Of,challenges:c(),burst:[],speedRun:0,noBrake:0,newAchievements:[],over:!1},m()}function u(E){if(o[E])return;o[E]=Date.now(),i.set("achievements",o);const b=jc.find(A=>A[0]===E);a&&a.newAchievements.push(b),t?.(`🏆 ERFOLG: ${b[1]}`),n?.escaped(),Ay(E)}function h(E,b,A=!1){if(a){for(const S of a.challenges)S.id!==E||S.done||(S.value=A?Math.max(S.value,b):S.value+b,S.value>=S.target&&(S.done=!0,S.value=S.target,e(S.reward,`CHALLENGE ✓ ${S.text} +${S.reward}`),a.challenges.every(M=>M.done)&&u("challenge3")));m()}}function f(E,b=0){if(!(!a||a.over)){if(E.startsWith("CHALLENGE")||(a.credits+=b),E.startsWith("NEAR MISS"))a.nearMisses++,r.nearMisses++,a.burst.push(a.time),a.burst=a.burst.filter(A=>a.time-A<=10),h("burst",a.burst.length,!0);else if(E.startsWith("OVERTAKE"))a.overtakes++,h("overtake",1);else if(E.startsWith("COIN"))a.coins++,r.coins++,h("coins",1);else if(E.includes("AIR PASS"))a.air++,h("air",1),a.air>=5&&u("air5");else if(E.startsWith("ESCAPED")){const A=(E.match(/★/g)||[]).length;a.escapes++,u("escape1"),h("escape",A,!0)}else E.startsWith("ROADBLOCK EVADED")?(a.roadblocks++,h("roadblock",1)):E.startsWith("INTERCEPTOR")&&(a.interceptorDodges++,u("interceptor"));r.nearMisses>=100&&u("nm100"),r.coins>=100&&u("coins100")}}function p(E,{velocity:b,topSpeed:A,braking:S,stars:M}){if(!a||a.over)return null;a.time+=E;const P=b/3.6*E;if(a.distance+=P,r.distance+=P,a.topSpeed=Math.max(a.topSpeed,b),a.maxStars=Math.max(a.maxStars,M||0),b>=400&&u("v400"),M>=5&&u("stars5"),r.distance>=5e4&&u("km50"),b>=A*1.15&&(a.speedRun+=E),h("speed",Math.floor(a.speedRun),!0),a.noBrake=S?0:a.noBrake+P,h("nobrake",Math.floor(a.noBrake/1e3),!0),h("survive",Math.floor(a.time),!0),a.mode==="pursuit"&&a.time>=90&&u("pursuit90"),a.mode==="time"){if(a.timeLeft-=E,a.distance>=a.nextCheckpoint){a.checkpoints++;const I=Math.max(8,Cy-a.checkpoints);a.nextCheckpoint+=Of+a.checkpoints*250,a.timeLeft+=I,t?.(`⏱ CHECKPOINT ${a.checkpoints}  +${I} s`),n?.reward(3),a.checkpoints>=10&&u("cp10")}if(a.timeLeft<=0)return a.timeLeft=0,m(),{end:{title:"TIME<br><em>UP.</em>",text:`Zeit abgelaufen · ${a.checkpoints} Checkpoints`}}}return d(),null}function g(E,b){if(!a||a.over)return"";a.over=!0,r.runs++,i.set("lifetime",r),u("first_run"),E>=5e4&&u("score50k"),a.mode==="oncoming"&&E>=2e4&&u("ghost");const A=i.get("leaderboard",{}),S=(A[a.mode]||[]).concat({score:Math.floor(E),date:new Date().toISOString().slice(0,10),km:+(a.distance/1e3).toFixed(1)}).sort((U,z)=>z.score-U.score).slice(0,10);A[a.mode]=S,i.set("leaderboard",A);const M=S.findIndex(U=>U.score===Math.floor(E))+1;Ty(a.mode,Math.floor(E)),v();const P=U=>Math.round(U).toLocaleString("de-DE"),I=(U,z)=>`<div><small>${U}</small><b>${z}</b></div>`;return`<div class="res-mode">${Zs[a.mode].name}${M&&M<=10?` · PLATZ ${M} DER BESTENLISTE`:""}</div>
      <div class="res-grid">${I("DISTANZ",(a.distance/1e3).toFixed(2)+" km")}${I("TOP SPEED",P(a.topSpeed)+" km/h")}${I("ZEIT",P(a.time)+" s")}
      ${I("NEAR MISSES",a.nearMisses)}${I("ÜBERHOLT",a.overtakes)}${I("AIR PASSES",a.air)}
      ${I("COINS",a.coins)}${I("FAHNDUNG",a.maxStars?"★".repeat(a.maxStars):"–")}${I("CREDITS","+"+P(a.credits))}
      ${a.mode==="time"?I("CHECKPOINTS",a.checkpoints):""}${a.escapes?I("ENTKOMMEN",a.escapes+"×"):""}</div>
      <div class="res-ch">${a.challenges.map(U=>`<span class="${U.done?"ok":""}">${U.done?"✓":"✗"} ${U.text}</span>`).join("")}</div>
      ${a.newAchievements.length?`<div class="res-ach">${a.newAchievements.map(U=>`<span>🏆 ${U[1]}</span>`).join("")}</div>`:""}`}const _=E=>typeof document<"u"?document.getElementById(E):null;function m(){const E=_("runChallenges");!E||!a||(E.classList.remove("hidden"),E.querySelector(".list").innerHTML=a.challenges.map(b=>`<div class="${b.done?"done":""}"><span>${b.done?"✓ ":""}${b.text}</span><i style="width:${Math.min(100,b.value/b.target*100)}%"></i></div>`).join(""))}function d(){const E=_("runTimer");if(E){if(!a||a.mode!=="time"){E.classList.add("hidden");return}E.classList.remove("hidden"),E.textContent=a.timeLeft.toFixed(1),E.classList.toggle("low",a.timeLeft<10)}}function v(){_("runChallenges")?.classList.add("hidden"),_("runTimer")?.classList.add("hidden")}function y(){if(typeof document>"u")return;document.querySelectorAll("[data-mode]").forEach(b=>b.classList.toggle("active",b.dataset.mode===s));const E=_("modeHint");E&&(E.textContent=Zs[s].short)}function x(E){Zs[E]&&(s=E,i.set("mode",E),y())}function R(){const E=_("trophyList");if(!E)return;const b=i.get("leaderboard",{});E.innerHTML=`<h3>BESTENLISTE</h3><div class="lb">${Object.entries(Zs).map(([A,S])=>`<div><b>${S.name}</b>${(b[A]||[]).slice(0,5).map((M,P)=>`<span>${P+1}. ${M.score.toLocaleString("de-DE")} <small>${M.km} km · ${M.date}</small></span>`).join("")||"<span><small>noch keine Fahrt</small></span>"}</div>`).join("")}</div>
      <h3>ERFOLGE ${Object.keys(o).length}/${jc.length}</h3><div class="ach">${jc.map(([A,S,M])=>`<div class="${o[A]?"on":""}"><b>${o[A]?"🏆":"🔒"} ${S}</b><small>${M}</small></div>`).join("")}</div>
      <p class="hint-small">Gesamt: ${(r.distance/1e3).toFixed(1)} km · ${r.runs} Rennen · ${r.nearMisses} Near Misses · ${r.coins} Coins</p>`}return{start:l,event:f,tick:p,finish:g,setMode:x,renderModes:y,renderTrophies:R,get mode(){return s},get scoreMult(){return Zs[s].scoreMult},get active(){return!!a&&!a.over},_debug:{get run(){return a},get unlocked(){return o}}}}const cu=[{name:"ORIGINAL",price:0},{name:"RACING ROT",color:12849693,rough:.28,metal:.45,price:1200},{name:"MIDNIGHT BLAU",color:859466,rough:.25,metal:.6,price:1200},{name:"GIFTGRÜN",color:9166848,rough:.3,metal:.35,price:1200},{name:"SUNSET ORANGE",color:16738816,rough:.3,metal:.4,price:1200},{name:"MATT SCHWARZ",color:1118740,rough:.78,metal:.2,price:1500},{name:"PERLWEISS",color:15921386,rough:.22,metal:.35,price:1500},{name:"VIOLETT",color:5905054,rough:.25,metal:.65,price:1500},{name:"PETROL",color:749172,rough:.28,metal:.6,price:1500},{name:"PINK",color:16723338,rough:.3,metal:.45,price:1800},{name:"GOLD",color:13212206,rough:.2,metal:.95,price:3500},{name:"CHROM",color:14673388,rough:.06,metal:1,price:5e3}],lu=[{name:"ORIGINAL",price:0},{name:"SCHWARZ MATT",color:1447706,rough:.7,metal:.4,price:900},{name:"GUNMETAL",color:3817286,rough:.35,metal:.9,price:900},{name:"BRONZE",color:9067051,rough:.3,metal:.9,price:1200},{name:"GOLD",color:13935927,rough:.18,metal:1,price:2500},{name:"CHROM",color:15791095,rough:.05,metal:1,price:3e3},{name:"NEON",color:3800968,rough:.3,metal:.3,price:4e3,glow:!0}],Dy={spoiler:{label:"SPOILER",items:[["SERIE",0],["LIPPE",800],["GT-FLÜGEL",2500],["DRAG-FLÜGEL",3500]]},lower:{label:"TIEFERLEGUNG",items:[["SERIE",0],["-4 CM",600],["-7 CM",1200]]},neon:{label:"UNTERBODEN-NEON",items:[["AUS",0],["CYAN",1500],["MAGENTA",1500],["GIFTGRÜN",1500],["ROT",1500],["WEISS",1500]]},tint:{label:"SCHEIBENTÖNUNG",items:[["AUS",0],["LEICHT",500],["DUNKEL",900],["LIMO",1200]]},stripe:{label:"RENNSTREIFEN",items:[["KEINE",0],["WEISS",1e3],["SCHWARZ",1e3],["ROT",1e3],["GOLD",1600]]},caliper:{label:"BREMSSÄTTEL",items:[["SERIE",0],["ROT",500],["GELB",500],["BLAU",500],["GRÜN",500]]}},Ny=[0,1697535,16722902,9174810,16719904,16777215],Uy=[0,16053488,789518,12849693,13935927],Fy=[0,13637142,16763904,1924095,3133770],Oy=[null,{c:.55,o:.72},{c:.3,o:.84},{c:.12,o:.94}],uu=i=>/^paint/i.test(i?.name||""),By=i=>/^glass$/i.test(i?.name||""),ky=i=>/^caliper/i.test(i?.name||""),zy=i=>/^alloy/i.test(i?.name||"");function pa(i,e,t,n){const s=Array.isArray(i.material)?i.material:[i.material];if(!s.some(e))return;i.userData[n]=i.userData[n]||s.slice();const o=i.userData[n].map(a=>{if(!e(a)||!t.color&&!t.stripe&&!t.tint&&!t.solid)return a;const c=a.clone();return t.tint?(c.color=a.color.clone().multiplyScalar(t.tint.c),c.transparent=!0,c.opacity=Math.max(a.opacity??1,t.tint.o),c.needsUpdate=!0,c):t.solid?(c.color=new ge(t.solid),c.map=null,c.needsUpdate=!0,c):t.color?(c.color=new ge(t.color),c.roughness=t.rough,c.metalness=t.metal,c.map&&t.color&&(c.map=null),t.glow&&(c.emissive=new ge(t.color),c.emissiveIntensity=.9),t.stripe&&Bf(c,i,t.stripe),c.needsUpdate=!0,c):(t.stripe&&Bf(c,i,t.stripe),c)});i.material=Array.isArray(i.material)?o:o[0]}function Bf(i,e,t){const n=e.geometry;n.computeBoundingBox();const s=n.boundingBox,r=Hy(e),o=new De().copy(r.matrixWorld).invert(),a=new De().multiplyMatrices(o,e.matrixWorld);let c=0,l=-1;["x","y","z"].forEach((_,m)=>{const d=new N(m===0,m===1,m===2).transformDirection(a);Math.abs(d.x)>l&&(l=Math.abs(d.x),c=m)});const u=s.min.getComponent(c),h=s.max.getComponent(c),f=(u+h)/2,p=h-u,g=new ge(t);i.onBeforeCompile=_=>{_.uniforms.uStripeC={value:g},_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying float vStripe;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStripe = abs(position.${"xyz"[c]} - (${f.toFixed(5)})) / ${p.toFixed(5)};`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying float vStripe; uniform vec3 uStripeC;`).replace("#include <color_fragment>",`#include <color_fragment>
        float sA = smoothstep(0.018, 0.022, vStripe) * (1.0 - smoothstep(0.098, 0.102, vStripe));
        diffuseColor.rgb = mix(diffuseColor.rgb, uStripeC, sA);`)},i.customProgramCacheKey=()=>"stripe"+c+f.toFixed(3)+p.toFixed(3)+t,i.map=null}function Gu(i){for(let e=i;e;e=e.parent){if(/^Wheel_/i.test(e.name))return!0;if(e.userData?.styleRoot)return!1}return!1}function Hy(i){let e=i;for(;e.parent&&!e.userData.styleRoot;)e=e.parent;return e}const Gy=()=>new Ve({color:658189,roughness:.55,metalness:.15,envMapIntensity:.35});let us=null;function Vy(){if(us)return us;const i=64,e=new Uint8Array(i*i*4);for(let t=0;t<i;t++)for(let n=0;n<i;n++){const s=Math.hypot((n-i/2+.5)/(i/2),(t-i/2+.5)/(i/2));e.set([255,255,255,Math.round(255*Math.max(0,1-s)**1.6)],(t*i+n)*4)}return us=new Ui(e,i,i),us.magFilter=us.minFilter=Dt,us.needsUpdate=!0,us}function ep(i){i.updateMatrixWorld(!0);const e=new De().copy(i.matrixWorld).invert(),t=new N,n=[],s=[];if(i.traverse(p=>{if(!p.isMesh||p.userData.styleAddon||!p.geometry?.attributes?.position||Gu(p))return;const g=p.userData.origPaint||(Array.isArray(p.material)?p.material:[p.material]);if(g.every(d=>/^(glass|lens|lens_smoke)$/i.test(d?.name||""))||s.push(p),!g.some(uu))return;const _=p.geometry.attributes.position,m=Math.max(1,Math.floor(_.count/6e3));for(let d=0;d<_.count;d+=m)n.push(t.fromBufferAttribute(_,d).applyMatrix4(p.matrixWorld).applyMatrix4(e).clone())}),!n.length)return null;const r=new Tn().setFromPoints(n),o=s.filter(p=>(p.userData.origPaint||(Array.isArray(p.material)?p.material:[p.material])).some(uu)),a=new TM,c=new N(0,-1,0).transformDirection(i.matrixWorld),l=p=>(g,_)=>{const m=new N(g,r.max.y+2,_).applyMatrix4(i.matrixWorld);a.set(m,c),a.far=10;const d=a.intersectObjects(p,!1).find(v=>v.face);return d?d.point.clone().applyMatrix4(e).y:null},u=l(s),h=l(o);return{box:r,pts:n,surface:u,paintSurface:h,widthAt:p=>{const g=n.filter(_=>Math.abs(_.z-p)<.2).map(_=>Math.abs(_.x));return g.length?2*Math.max(...g):r.max.x-r.min.x},rearZ:r.max.z,width:r.max.x-r.min.x,length:r.max.z-r.min.z}}function Wy(i,e,t){const n=new Ke;n.userData.styleAddon=!0;const s=Gy(),r=(u,h,f,p,g,_,m=0)=>{const d=new re(new ve(u,h,f),s);return d.position.set(p,g,_),d.rotation.x=m,d.castShadow=!0,d.userData.styleAddon=!0,n.add(d),d};let o=e.rearZ-.12,a=null;const c=e.box.min.y+(e.box.max.y-e.box.min.y)*.62;for(let u=e.rearZ-.08;u>e.rearZ-1.4;u-=.04){const h=e.surface(0,u);if(h!==null&&h>c){o=u,a=h;break}}if(a===null)return;const l=e.widthAt(o);if(t===1){const u=o-.05,h=e.surface(0,u),f=h!==null&&h>a-.1?h:a;r(l*.72,.035,.16,0,f+.03,u-.02,-.32)}else{const u=t===2?.2:.36,h=t===2?.3:.42;let f=null,p=0,g=null,_=null;e:for(let y=h*.5;y<.7;y+=.04)for(const x of[.26,.22,.18,.14]){const R=o-y,E=l*x,b=e.surface(-E,R+.03),A=e.surface(E,R+.03);if(b!==null&&A!==null&&b>a-.12&&A>a-.12){f=R,p=E,g=b,_=A;break e}}if(f===null)return;const m=Math.max(g,_),d=m+u,v=Math.min(l*.96,e.widthAt(f)*.98);r(v,.035,h,0,d,f+.02,-.1);for(const y of[-1,1]){r(.02,.13,h+.04,y*v/2,d+.02,f+.02);const x=y<0?g:_,R=d-x;r(.04,R+.02,.07,y*p,x+R/2,f+.03)}}i.add(n)}function Xy(i,e,t){const n=new Ke;n.userData.styleAddon=!0;const s=new Nt({color:t,map:Vy(),transparent:!0,blending:oi,depthWrite:!1,opacity:.95}),r=new re(new Ni(e.width*1.5,e.length*1.15),s);r.rotation.x=-Math.PI/2,r.position.set(0,.035,(e.box.min.z+e.box.max.z)/2),r.userData.styleAddon=!0,r.renderOrder=2,n.add(r);const o=new Nt({color:t});for(const a of[-1,1]){const c=new re(new ve(.035,.035,e.length*.62),o);c.position.set(a*e.width*.36,.13,(e.box.min.z+e.box.max.z)/2),c.userData.styleAddon=!0,n.add(c)}i.add(n)}function qy(i,e){const t=[];if(i.traverse(o=>{o.isMesh&&!o.userData.styleAddon&&!Gu(o)&&(Array.isArray(o.material)?o.material:[o.material]).some(a=>/^carbon$/i.test(a?.name||""))&&t.push(o)}),t.forEach(o=>{o.userData.origGeo&&(o.geometry=o.userData.origGeo,delete o.userData.origGeo)}),!e||!t.length)return;const n=ep(i);if(!n)return;let s=-1/0;for(let o=n.rearZ-.05;o>n.rearZ-.8;o-=.05){const a=n.paintSurface(0,o);a!==null&&(s=Math.max(s,a))}if(!Number.isFinite(s))return;const r=new De().copy(i.matrixWorld).invert();for(const o of t){const a=o.geometry,c=a.attributes.position,l=a.index,u=new De().multiplyMatrices(r,o.matrixWorld),h=new N,f=new N,p=new N,g=l?l.count/3:c.count/3,_=[];let m=0;for(let v=0;v<g;v++){const y=l?l.getX(v*3):v*3,x=l?l.getX(v*3+1):v*3+1,R=l?l.getX(v*3+2):v*3+2;h.fromBufferAttribute(c,y).applyMatrix4(u),f.fromBufferAttribute(c,x).applyMatrix4(u),p.fromBufferAttribute(c,R).applyMatrix4(u);const E=(h.z+f.z+p.z)/3,b=(h.y+f.y+p.y)/3;if(E>n.rearZ-.8&&b>s+.03){m++;continue}_.push(y,x,R)}if(!m)continue;const d=a.clone();d.setIndex(_),d.computeBoundingSphere(),d.computeBoundingBox(),o.userData.origGeo=a,o.geometry=d}}function yo(i,e={}){const t=cu[e.paint||0]||cu[0],n=lu[e.rim||0]||lu[0];i.userData.styleRoot=!0,i.updateMatrixWorld(!0);const s=Uy[e.stripe||0]||0,r=Oy[e.tint||0],o=Fy[e.caliper||0]||0;i.traverse(f=>{!f.isMesh||!f.material||f.userData.styleAddon||(pa(f,uu,Object.assign({},t,{stripe:s}),"origPaint"),Gu(f)&&pa(f,zy,n,"origRim"),pa(f,By,r?{tint:r}:{},"origGlass"),pa(f,ky,o?{solid:o}:{},"origCaliper"))});const a=[0,.04,.07][e.lower||0]||0,c=new N;i.getWorldScale(c);const l=(f,p)=>{if(f.userData.basePos||(f.userData.basePos=f.position.clone()),f.position.copy(f.userData.basePos),!p)return;f.parent.updateMatrixWorld(!0);const g=new De().copy(f.parent.matrixWorld).invert(),_=new N(0,0,0).applyMatrix4(f.parent.matrixWorld),m=_.clone().add(new N(0,p*c.y,0));f.position.add(m.applyMatrix4(g).sub(_.applyMatrix4(g)))},u=i.getObjectByName("Body");if(u){const f=[];u.traverse(p=>{/^Wheel_/i.test(p.name)&&f.push(p)}),f.forEach(p=>l(p,0)),l(u,-a),u.updateMatrixWorld(!0),f.forEach(p=>l(p,a))}i.children.filter(f=>f.userData.styleAddon).forEach(f=>i.remove(f)),qy(i,!!e.spoiler);const h=ep(i);h&&(e.spoiler&&Wy(i,h,e.spoiler),e.neon&&Xy(i,h,Ny[e.neon]))}function Yy(i){const e=new Ke,t=new re(new yt(3.6,3.75,.1,64),new Ve({color:790808,roughness:.35,metalness:.7}));t.position.y=-.04,t.receiveShadow=!0,e.add(t);const n=new re(new ts(3.68,.045,8,96),new Nt({color:14286655}));n.rotation.x=Math.PI/2,n.position.y=.02,e.add(n);const s=new re(new ts(2.6,.02,6,96),new Nt({color:4576767,transparent:!0,opacity:.6}));s.rotation.x=Math.PI/2,s.position.y=.02,e.add(s),e.visible=!1,i.add(e);let r=!1,o=.6,a=0;return{get open(){return r},setOpen(c){r=!!c},update(c,l,u){if(!r)return a=0,e.visible=!1,!1;if(a=Math.min(1,a+c*2.2),e.visible=a>.01,!e.visible)return!1;e.position.set(u.position.x,0,u.position.z),n.material.color.setHSL(.2,1,.45+Math.sin(performance.now()*.003)*.08),o+=c*.32;const h=a*a*(3-2*a),f=new N(u.position.x+Math.sin(o)*8.2,2.6,u.position.z+Math.cos(o)*8.2);return l.position.lerp(f,h),l.fov=ht.lerp(l.fov,46,h),l.updateProjectionMatrix(),l.lookAt(u.position.x,.85,u.position.z),h>.02}}}const no={day:{name:"☀ TAG",night:!1,rain:!1,storm:!1},night:{name:"🌙 NACHT",night:!0,rain:!1,storm:!1},rain:{name:"🌧 REGEN",night:!1,rain:!0,storm:!1},storm:{name:"⛈ STURM",night:!0,rain:!0,storm:!0}},$y=/^(LED|Lens|Projector|Lamp_Amber)$/i,jy=/^(LED_Red|Lamp_RedDark)$/i,Kc=1;function Ky({scene:i,renderer:e,sun:t,hemi:n,asphalt:s,camera:r,sound:o}){let a="day",c=0,l=null;const u=new Map,h=new cr(16773848,0,70,.42,.55,1.3),f=new St;h.target=f,i.add(h,f);const p=2600,g=new Float32Array(p*6),_=new Float32Array(p*3);for(let M=0;M<p;M++)_[M*3]=(Math.random()-.5)*60,_[M*3+1]=Math.random()*26,_[M*3+2]=-90+Math.random()*110;const m=new bt;m.setAttribute("position",new kt(g,3));const d=new Ya(m,new Ao({color:12110042,transparent:!0,opacity:.38,depthWrite:!1,fog:!0}));d.frustumCulled=!1,d.visible=!1,i.add(d);let v=0,y=8,x=-1;const R=()=>{const M=no[a];return M.night||M.rain||c===Kc};function E(){l={bg:i.background?.isColor?i.background.clone():null,fogColor:i.fog.color.clone(),near:i.fog.near,far:i.fog.far,exposure:e.toneMappingExposure,sunI:t.intensity,sunC:t.color.clone(),hemiI:n.intensity,road:s.color.clone(),roadR:s.roughness,roadM:s.metalness}}function b(){if(!l)return;const M=no[a],P=M.night&&c!==Kc,I=M.rain,U=l.fogColor.clone(),z=l.bg?l.bg.clone():null;let K=l.exposure,j=l.sunI,ne=l.hemiI,D=l.near,O=l.far;if(P?(U.multiplyScalar(.08).lerp(new ge(395796),.7),z?.copy(U),K*=.55,j*=.12,ne*=.22,t.color.setHex(10467071)):t.color.copy(l.sunC),I){const Z=new ge(P?790550:8226706);U.lerp(Z,.65),z?.lerp(Z,.65),D=Math.min(D,60),O=Math.min(O,400),j*=.45,ne*=.8,s.color.copy(l.road).multiplyScalar(.6),s.roughness=.32,s.metalness=.25}else s.color.copy(l.road),s.roughness=l.roadR,s.metalness=l.roadM;i.fog.color.copy(U),i.fog.near=D,i.fog.far=O,z&&(i.background=z),e.toneMappingExposure=K,t.intensity=j,n.intensity=ne,l.cur={hemiI:ne,bg:z?.clone()},d.visible=I,h.intensity=P||c===Kc?160:I?45:0,o?.setRain?.(I?M.storm?1:.7:0),R()||S()}function A(M){if(R())for(const P of M)!P||P.userData.__litWeather===a||(P.userData.__litWeather=a,P.traverse(I=>{if(!(!I.isMesh||!I.material))for(const U of Array.isArray(I.material)?I.material:[I.material])!U?.emissive||u.has(U)||($y.test(U.name)?(u.set(U,{c:U.emissive.clone(),i:U.emissiveIntensity}),U.emissive.setHex(16774364),U.emissiveIntensity=3.2):jy.test(U.name)&&(u.set(U,{c:U.emissive.clone(),i:U.emissiveIntensity}),U.emissive.setHex(16718352),U.emissiveIntensity=2.6))}))}return{get weather(){return a},setWeather(M){no[M]&&(a=M,S(),b())},reapply(M){c=M,S(),E(),b()},update(M,{move:P,player:I,cars:U,time:z}){const K=no[a];if(A(U),h.position.set(I.position.x,1.1,I.position.z-1.6),f.position.set(I.position.x,0,I.position.z-30),d.visible){const j=r.position.x,ne=30*M,D=P*.9;for(let O=0;O<p;O++){let Z=_[O*3+1]-ne,J=_[O*3+2]+D;Z<0&&(Z+=26),J>20&&(J-=110),_[O*3+1]=Z,_[O*3+2]=J;const W=j+_[O*3],B=O*6;g[B]=W,g[B+1]=Z,g[B+2]=J,g[B+3]=W,g[B+4]=Z+.9,g[B+5]=J-.35-P*2}m.attributes.position.needsUpdate=!0}if(K.storm&&l?.cur&&(y-=M,y<=0&&(y=6+Math.random()*9,v=1,x=z+.4+Math.random()*1.6),x>0&&z>=x&&(x=-1,o?.thunder?.()),v>0)){v=Math.max(0,v-M*4.5);const j=v>.6||v>.25&&v<.4?1:0;n.intensity=l.cur.hemiI+j*2.2,l.cur.bg&&(i.background=j?new ge(5660794):l.cur.bg)}}};function S(){for(const[M,P]of u)M.emissive.copy(P.c),M.emissiveIntensity=P.i;u.clear(),i.traverse(M=>{M.userData&&delete M.userData.__litWeather})}}class Zy extends Au{constructor(){super();const e=new ve;e.deleteAttribute("uv");const t=new Ve({side:Yt}),n=new Ve,s=new Iu(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new re(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new re(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new re(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new re(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new re(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const u=new re(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new re(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const f=new re(e,Js(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const p=new re(e,Js(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new re(e,Js(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new re(e,Js(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new re(e,Js(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const d=new re(e,Js(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Js(i){const e=new Nt;return e.color.setScalar(i),e}function Jy(i){const{renderer:e,cars:t}=i,n=new Au;n.background=new ge(395276),n.fog=new To(395276,16,42);const s=new nn(38,innerWidth/innerHeight,.1,120);let r=!1;function o(){if(!r){r=!0;try{const _e=new Gl(e);n.environment=_e.fromScene(new Zy,.04).texture,n.environmentIntensity=.55,_e.dispose()}catch(_e){console.warn("Showroom ohne Spiegelungen (Umgebung nicht verfügbar):",_e.message)}}}const a=new re(new $a(30,72),new Ve({color:856085,roughness:.3,metalness:.5}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,n.add(a);const c=new AM(60,40,2042424,1251875);c.position.y=.003,n.add(c);const l=new re(new yt(22,22,13,64,1,!0),new Ve({color:658706,roughness:.9,side:Yt}));l.position.y=6.5,n.add(l);const u=new Nt({color:14286655}),h=new Nt({color:3262719});for(let _e=0;_e<24;_e++){const xe=_e/24*Math.PI*2,Fe=new re(new ve(.12,7,.12),_e%2?u:h);Fe.position.set(Math.sin(xe)*21.7,4.2,Math.cos(xe)*21.7),n.add(Fe)}const f=new re(new ts(21.6,.06,6,160),h);f.rotation.x=Math.PI/2,f.position.y=.6,n.add(f);for(const _e of[-4.5,0,4.5]){const xe=new re(new ve(2.4,.08,11),new Nt({color:15922943}));xe.position.set(_e,9.5,0),n.add(xe)}const p=new Ke;n.add(p);const g=new re(new yt(3.4,3.55,.14,72),new Ve({color:1316895,roughness:.25,metalness:.85}));g.position.y=.07,g.receiveShadow=!0,g.castShadow=!0,p.add(g);const _=new re(new ts(3.47,.035,8,120),u);_.rotation.x=Math.PI/2,_.position.y=.15,p.add(_);const m=new Ke;m.position.y=.14,p.add(m),n.add(new Od(10466248,657930,.5));const d=new cr(16777215,520,40,.55,.6,1.5);d.position.set(6,10,7),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),d.shadow.bias=-4e-4,n.add(d);const v=new cr(8376319,380,40,.6,.7,1.5);v.position.set(-8,6,-7),n.add(v);const y=new cr(16771528,260,30,.6,.8,1.5);y.position.set(-3,4,9),n.add(y),[d,v,y].forEach(_e=>{_e.target.position.set(0,.6,0),n.add(_e.target)});let x=.7,R=.2,E=9,b=0,A=!1,S=0,M=0,P=0,I=0;const U=_e=>{!D||_e.target.closest?.(".sr-panel, .sr-top, .sr-bottom")||(A=!0,S=_e.clientX,M=_e.clientY,P=0)},z=_e=>{A&&(b+=(_e.clientX-S)*.008,R=ht.clamp(R+(_e.clientY-M)*.004,.05,.55),S=_e.clientX,M=_e.clientY)},K=()=>{A=!1},j=_e=>{!D||_e.target.closest?.(".sr-panel")||(E=ht.clamp(E+_e.deltaY*.006,5.5,13))},ne=_e=>{if(!D||_e.touches.length!==2){I=0;return}const xe=Math.hypot(_e.touches[0].clientX-_e.touches[1].clientX,_e.touches[0].clientY-_e.touches[1].clientY);I&&(E=ht.clamp(E-(xe-I)*.02,5.5,13)),I=xe};typeof window<"u"&&(window.addEventListener("pointerdown",U),window.addEventListener("pointermove",z),window.addEventListener("pointerup",K),window.addEventListener("wheel",j,{passive:!0}),window.addEventListener("touchmove",ne,{passive:!0}));let D=!1,O=0,Z=null,J=0,W="paint";const B=()=>i.db.get("carStyle",{})||{},L=()=>i.db.get("customsOwned",{})||{};async function F(_e){const xe=++J,Fe=await i.loadCarModel(_e);if(xe!==J)return;const be=new Ke;be.add(Fe),be.traverse(qe=>{qe.isMesh&&(qe.castShadow=!0,qe.receiveShadow=!0)}),yo(be,B()[_e]||{}),Z&&m.remove(Z),Z=be,m.add(Z),Z.scale.setScalar(.001),Z.userData.pop=0}const Q=document.createElement("div");Q.id="showroom",Q.className="showroom hidden",Q.innerHTML=`
    <div class="sr-top"><button class="sr-back">← ZURÜCK</button><div class="sr-title"><small>YOUR COLLECTION</small><b>GARAGE</b></div><div class="sr-credits"><small>CREDITS</small><b></b></div></div>
    <div class="sr-bottom">
      <button class="sr-prev">◀</button>
      <div class="sr-info"><small class="sr-idx"></small><h2 class="sr-name"></h2><div class="sr-stats"></div><button class="sr-action"></button></div>
      <button class="sr-next">▶</button>
    </div>
    <div class="sr-panel">
      <div class="sr-tabs"><button data-tab="paint">LACK</button><button data-tab="rim">FELGEN</button><button data-tab="optic">OPTIK</button><button data-tab="perf">LEISTUNG</button></div>
      <div class="sr-content"></div>
      <div class="sr-perf"></div>
    </div>
    <div class="sr-hint">ZIEHEN ZUM DREHEN · MAUSRAD / ZWEI FINGER ZUM ZOOMEN</div>`,document.getElementById("hud").appendChild(Q);const ee=_e=>Q.querySelector(_e);ee(".sr-perf").appendChild(i.tuningEl),ee(".sr-back").onclick=()=>i.onClose?.(),ee(".sr-prev").onclick=()=>{O=(O+t.length-1)%t.length,Xe(!0)},ee(".sr-next").onclick=()=>{O=(O+1)%t.length,Xe(!0)},Q.querySelectorAll("[data-tab]").forEach(_e=>_e.onclick=()=>{W=_e.dataset.tab,Xe(!1)}),ee(".sr-action").onclick=()=>{i.isOwned(O)?(i.choose(O),i.message(t[O][0]+" AUSGEWÄHLT")):i.buyCar(O)?(i.message(t[O][0]+" GEKAUFT"),i.sfx?.escaped()):i.message("Nicht genug Credits"),Xe(!1)};const ce=(_e,xe)=>`<div class="sr-stat"><small>${_e}</small><i><b style="width:${Math.round(Math.min(1,xe)*100)}%"></b></i></div>`;function le(_e,xe,Fe,be,qe){const Le=L();return xe.map((C,w)=>{const Y=be+w,k=w===0||Le[Y],H=(Fe||0)===w;return`<button class="sw${H?" sel":""}" data-k="${_e}" data-i="${w}" data-id="${Y}" data-price="${C.price??C[1]}">${qe?qe(C,w):""}<span>${C.name??C[0]}</span><small>${H?"AKTIV":k?"BESITZ":(C.price??C[1])+" CR"}</small></button>`}).join("")}const Ee=_e=>`<i style="background:${_e.color!==void 0?"#"+_e.color.toString(16).padStart(6,"0"):"linear-gradient(135deg,#777,#1a1a1a)"}"></i>`;function Xe(_e){const xe=t[O],Fe=i.isOwned(O),be=i.chosen()===O,qe=B()[O]||{};ee(".sr-credits b").textContent=i.credits().toLocaleString("de-DE"),ee(".sr-idx").textContent=`${O+1} / ${t.length}`+(be?" · DEIN AUTO":Fe?" · IN DEINER GARAGE":" · GESPERRT"),ee(".sr-name").textContent=xe[0];const Le=i.getUpgrade(O,"engine");i.getUpgrade(O,"nitro");const C=i.getUpgrade(O,"handling"),w=i.getUpgrade(O,"brakes");ee(".sr-stats").innerHTML=ce(`TEMPO ${Math.round(xe[3]*(190+Le*3))} KM/H`,xe[3]*(190+Le*3)/340)+ce(`NITRO ${Math.round(xe[3]*(280+Le*5))} KM/H`,xe[3]*(280+Le*5)/500)+ce("HANDLING",(9+C*.45)/11.25)+ce("BREMSEN",(105+w*13)/170);const Y=ee(".sr-action");Y.textContent=be?"✓ AUSGEWÄHLT":Fe?"AUSWÄHLEN":`KAUFEN · ${xe[2].toLocaleString("de-DE")} CR`,Y.disabled=be,Y.classList.toggle("buy",!Fe),Q.querySelectorAll("[data-tab]").forEach($=>$.classList.toggle("active",$.dataset.tab===W));const k=ee(".sr-content"),H=ee(".sr-perf");H.classList.toggle("hidden",W!=="perf"),Fe?W==="paint"?k.innerHTML=`<h3>LACKIERUNG</h3><div class="swatches">${le("paint",cu,qe.paint,"p",Ee)}</div>`:W==="rim"?k.innerHTML=`<h3>FELGEN</h3><div class="swatches">${le("rim",lu,qe.rim,"r",Ee)}</div>`:W==="optic"?k.innerHTML=Object.entries(Dy).map(([$,ue])=>`<h3>${ue.label}</h3><div class="swatches opt">${le($,ue.items,qe[$],$)}</div>`).join(""):k.innerHTML=be?"<h3>LEISTUNGS-TUNING</h3>":'<p class="sr-lock">Wähle dieses Auto aus, um Motor, Nitro, Handling und Bremsen zu verbessern.</p>':k.innerHTML='<p class="sr-lock">🔒 Kaufe dieses Auto, um es zu tunen.</p>',W==="perf"&&(H.classList.toggle("hidden",!be||!Fe),be&&i.renderTuning()),k.querySelectorAll(".sw").forEach($=>$.onclick=()=>Ue($.dataset.k,+$.dataset.i,$.dataset.id,+$.dataset.price)),_e&&F(O)}function Ue(_e,xe,Fe,be){const qe=L();if(xe>0&&!qe[Fe]){if(!i.spend(be)){i.message("Nicht genug Credits");return}qe[Fe]=!0,i.db.set("customsOwned",qe),i.sfx?.coin()}const Le=B();Le[O]=Object.assign({},Le[O],{[_e]:xe}),i.db.set("carStyle",Le),Z&&yo(Z,Le[O]),i.onStyleChanged?.(O,Le[O]),Xe(!1)}let Ye={cx:.5,cy:.5,w:1,h:1};function V(){if(!D)return;const _e=innerWidth,xe=innerHeight,Fe=ee(".sr-top").getBoundingClientRect(),be=ee(".sr-panel").getBoundingClientRect(),qe=ee(".sr-info").getBoundingClientRect();let Le=0,C=_e,w=Fe.bottom,Y=xe;be.top>xe*.45?Y=Math.min(be.top,qe.top):(C=be.left,Y=qe.top>xe*.4?qe.top:xe);const k=Math.max(80,C-Le),H=Math.max(80,Y-w);Ye={cx:(Le+C)/2/_e,cy:(w+Y)/2/xe,w:k/_e,h:H/xe}}return{get open(){return D},setOpen(_e){D=!!_e,Q.classList.toggle("hidden",!D),D&&(o(),O=i.chosen(),W="paint",Xe(!0),requestAnimationFrame(V),setTimeout(V,300)),typeof document<"u"&&document.body.classList.toggle("in-showroom",D)},refresh:()=>D&&Xe(!1),resize(){s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),requestAnimationFrame(V)},render(_e){if(P+=_e,!A&&P>2.5&&(b+=_e*.22),p.rotation.y=b,Z&&Z.userData.pop<1){Z.userData.pop=Math.min(1,Z.userData.pop+_e*3.5);const Y=1-Math.pow(1-Z.userData.pop,3);Z.scale.setScalar(.001+Y*.999)}_.material.color.setHSL(.2,1,.5+Math.sin(performance.now()*.002)*.06);const xe=innerWidth,Fe=innerHeight,be=Math.tan(ht.degToRad(s.fov/2)),qe=2.7/(be*s.aspect*Ye.w),Le=1.25/(be*Ye.h),C=Math.max(qe,Le)*(E/9);s.position.set(Math.sin(x)*C,.75+Math.sin(R)*C,Math.cos(x)*C),s.lookAt(0,.7,0),s.setViewOffset(xe,Fe,(.5-Ye.cx)*xe,(.5-Ye.cy)*Fe,xe,Fe);const w=e.toneMappingExposure;e.toneMappingExposure=1.05,e.render(n,s),e.toneMappingExposure=w}}}const de=i=>document.getElementById(i),We={get(i,e){try{return JSON.parse(localStorage.getItem("trv_"+i))??e}catch{return e}},set(i,e){localStorage.setItem("trv_"+i,JSON.stringify(e))}},Kt=[["HYPERCAR",15265268,0,1.55,"hypercar.glb"],["TRACK DAY",14101813,500,1.45,"track-day-coupe.glb"],["MID ENGINE",2329560,950,1.5,"mid-engine-sports-coupe.glb"],["WIDEBODY",3423050,1600,1.4,"widebody-drift-coupe.glb"],["CLASSIC V8",13105717,2600,1.25,"classic-v8-fastback.glb"],["ELECTRIC",16753963,4200,1.35,"electric-sports-saloon.glb"],["V12 GRAND",12105928,5500,1.5,"v12-grand-coupe.glb"],["TARGA",3582107,6500,1.4,"targa-sports-car.glb"],["RALLY",15261893,7500,1.3,"rally-hatchback.glb"],["SUPER SALOON",6057617,9e3,1.45,"super-saloon.glb"],["DRAG COUPE",13191984,11e3,1.6,"drag-coupe.glb"],["POCKET ROCKET",9162338,14e3,1.25,"pocket-rocket-hatch.glb"]];let Tt=We.get("credits",0),Zc=We.get("owned",[0]),ut=We.get("chosen",0),io=We.get("best",0),ys=0,$n=0,bn=100,er=100,So=0,wi=!1,ni=0,_s=0,Eo=0,uo=0,zt=!1,Jc=performance.now(),Ra=0,Qc=0,ho=null,xs=We.get("controlMode","touch"),kf=!1,fo=!1,nr=1,po=0,za=0,el=0,jr=0;addEventListener("pagehide",()=>We.set("missionState",hn));document.addEventListener("visibilitychange",()=>{document.hidden&&We.set("missionState",hn)});let hn=We.get("missionState",{date:"",overtakes:0,jumps:0,nearMisses:0,coins:0,distance:0}),mo=We.get("upgrades",{});const Vu=()=>{const i=new Date;return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`};function tp(){const i=Vu();hn.date!==i&&(hn={date:i,overtakes:0,jumps:0,nearMisses:0,coins:0,distance:0},We.set("missionState",hn))}tp();function In(i=ut,e){return(mo[i]||{})[e]||0}function Qy(){We.set("upgrades",mo)}de("coins").textContent=Tt;de("wallet").textContent=Tt;de("best").textContent=io;const ot=new Au;ot.background=new ge(9218491);ot.fog=new To(9218491,85,320);const en=new nn(58,innerWidth/innerHeight,.1,600);en.position.set(0,8.4,18);const pn={low:{name:"NIEDRIG",pr:.85,shadow:0,aa:!1,spot:!1},mid:{name:"MITTEL",pr:1.2,shadow:1024,aa:!0,spot:!0},high:{name:"HOCH",pr:1.6,shadow:1536,aa:!0,spot:!0}},Wu=typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches;Wu&&(pn.low.pr=1);let kn=We.get("gfx","auto");["auto","low","mid","high"].includes(kn)||(kn="auto");let rn=kn==="auto"?pn[We.get("gfxAuto","high")]?We.get("gfxAuto","high"):"high":kn;Wu&&kn==="auto"&&rn==="high"&&(rn="mid");const Xu=()=>Math.min(devicePixelRatio||1,pn[rn].pr),Ft=new qv({antialias:pn[rn].aa,powerPreference:"high-performance"});Ft.setSize(innerWidth,innerHeight);Ft.setPixelRatio(Xu());Ft.shadowMap.enabled=pn[rn].shadow>0;Ft.shadowMap.type=Wu?pu:Jf;Ft.outputColorSpace=Bt;Ft.toneMapping=ed;Ft.toneMappingExposure=1.2;Ft.domElement.style.width="100vw";Ft.domElement.style.height="100vh";Ft.domElement.style.display="block";de("game").appendChild(Ft.domElement);const np=new Od(14150133,3423026,1.5);ot.add(np);let sn=new Bd(16771015,2.4);sn.position.set(-15,25,10);sn.castShadow=pn[rn].shadow>0;sn.shadow.mapSize.set(pn[rn].shadow||1024,pn[rn].shadow||1024);sn.shadow.camera.left=-25;sn.shadow.camera.right=25;sn.shadow.camera.top=35;sn.shadow.camera.bottom=-35;ot.add(sn);const Je=(i,e=.65,t=0)=>new Ve({color:i,roughness:e,metalness:t}),Co=Je(2370096,.98),ip=Je(15067110),sp=Je(4610372),Ha=Je(10266285,.35,.7),eS=Je(724240),zf=Je(1255224,.16,.55),Lo=Ky({scene:ot,renderer:Ft,sun:sn,hemi:np,asphalt:Co,camera:en,sound:{setRain:gy,thunder:_y}});function tS(){let i=document.createElement("canvas");i.width=512,i.height=512;let e=i.getContext("2d");e.fillStyle="#343a40",e.fillRect(0,0,512,512);for(let n=0;n<18e3;n++){let s=35+Math.random()*45;e.fillStyle=`rgba(${s},${s},${s},${Math.random()*.22})`,e.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2,1+Math.random()*2)}let t=new Jv(i);return t.wrapS=t.wrapT=ci,t.repeat.set(2,40),t.colorSpace=Bt,t}Co.map=tS();Co.needsUpdate=!0;let ic=new re(new Ni(800,800),sp);ic.rotation.x=-Math.PI/2;ic.position.set(0,-.16,-300);ot.add(ic);function un(i){return 0}const sc=new bt,rp=[],op=[];for(let i=-640;i<=20;i+=2){const e=un();rp.push(e-8.5,.015,i,e+8.5,.015,i)}for(let i=0;i<330;i++){const e=i*2;op.push(e,e+2,e+1,e+1,e+2,e+3)}sc.setAttribute("position",new it(rp,3));sc.setIndex(op);sc.computeVertexNormals();let ap=new re(sc,Co);ap.receiveShadow=!0;ot.add(ap);for(let i=-638;i<20;i+=4){const e=new Ke;for(let t of[-1,1]){const n=new re(new ve(.5,.12,4),ip);n.position.set(t*8.6,.02,0),e.add(n);const s=new re(new ve(.16,.34,4),Ha);s.position.set(t*8.85,.68,0),e.add(s);for(let r of[-1.5,1.5]){const o=new re(new ve(.13,.8,.15),Ha);o.position.set(t*8.85,.35,r),e.add(o)}}e.position.set(un(),0,i),ot.add(e)}let cp=[];for(let i=-640;i<25;i+=13)for(let e of[-2.83,2.83]){let t=new re(new ve(.14,.025,5.5),ip);t.position.set(un()+e,.03,i),t.userData.offset=e,ot.add(t),cp.push(t)}function nS(i=15265268,e="car"){let t=new Ke,n=e==="truck",s=e==="van",r=n?2.25:1.9,o=n?6:s?4.2:3.8,a=new re(new ve(r,n?1.35:s?1.3:.48,o),Je(i,.27,.48));if(a.position.y=n?1.12:s?1:.68,t.add(a),n){let f=new re(new ve(r*.95,1.45,1.5),zf);f.position.set(0,1.55,-2.1),t.add(f)}else{let f=new re(new ve(r*.94,.17,o*.3),Je(i,.24,.5));f.position.set(0,n?1.8:1.02,-o*.32),t.add(f);let p=new re(new ve(r*.76,n?1.2:.68,o*.43),zf);p.position.set(0,n?1.95:1.16,.08),t.add(p);let g=new re(new ve(r*.7,.11,o*.3),Je(i,.23,.45));g.position.set(0,n?2.57:1.53,.08),t.add(g);for(let _ of[-1,1]){let m=new re(new ve(.22,.13,.3),Je(i));m.position.set(_*r*.55,1.18,-.35),t.add(m)}}let c=new re(new ve(r*1.03,.18,.16),Je(2106666,.45,.3));c.position.set(0,.46,-o/2-.04),t.add(c);let l=new yt(.39,.39,.24,20);l.rotateZ(Math.PI/2),t.userData.wheelPivots=[];for(let f of[-1,1])for(let p of n?[-2.2,0,2.2]:[-1.15,1.15]){let g=new Ke;g.position.set(f*(r/2+.02),.42,p);let _=new re(l,eS);_.castShadow=!0,g.add(_);let m=new re(new yt(.19,.19,.25,16),Je(9279133,.25,.8));m.rotation.z=Math.PI/2,g.add(m),t.add(g),t.userData.wheelPivots.push(g)}let u=Je(16773842,.15),h=Je(16719390,.18);for(let f of[-1,1]){let p=new re(new ve(.38,.13,.06),u);p.position.set(f*r*.31,.76,-o/2-.05),t.add(p);let g=new re(new ve(.35,.13,.06),h);g.position.set(f*r*.31,.76,o/2+.05),t.add(g)}return t.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),t}function hu(i,e){if(!i||!e)return;const t=e/.39,n=i.userData.wheelPivots||[];for(const r of n)r.rotation.x+=t;const s=i.userData.rollingWheels||[];for(const r of s)r.rotation.x+=t}let ii=0,Et=nS(Kt[ut][1]);Et.position.set(un()+ii,0,5);ot.add(Et);qd(Et);yo(Et,(We.get("carStyle",{})||{})[ut]||{});const iS=new kd;let ur=null,fu=0,ma=null;async function sS(i){try{const e="/traffic-racer-V2-Beta/models/environment/amalfi-coast.glb";ma||(console.log("Lade Amalfiküste:",e),ma=iS.loadAsync(e).catch(s=>{throw ma=null,s}));const t=await ma;if(i!==fu||vs!==0)return;const n=P1(t);ot.add(n),ur=n}catch(e){console.error("Fehler beim Laden der Amalfiküste:",e)}}const rS=new kd,ga=new Map;let tl=0;const oS=/^(Seat.*|Skin|Carpet|Speaker|Pedal|Belt.*|Headliner.*|Screen.*|Screens|Wood|Handle_Cup|Damper|Spring|Under|Chassis|Bolt|Steel|Steel_Dark|Mirror|Wiper|Plate_Back|Rubber|Seal)$/i,aS=/^(Paint_.*|Glass.*|Tyre|Sidewall|Tread.*|Carbon|Trim|Dark|Arch)$/i;function cS(i){return i.traverse(e=>{if(!e.isMesh)return;const t=(Array.isArray(e.material)?e.material[0]:e.material)?.name||"";if(oS.test(t)){e.visible=!1;return}e.castShadow=aS.test(t),e.receiveShadow=!1}),i}async function lp(i){return cS(await qu(i))}async function qu(i){if(!ga.has(i)){const n="/traffic-racer-V2-Beta/models/cars/"+Kt[i][4];ga.set(i,rS.loadAsync(n).then(s=>{const r=s.scene;r.rotation.y=Math.PI,r.updateMatrixWorld(!0);let o=new Tn().setFromObject(r);const a=o.getSize(new N),c=Math.max(a.x,a.z);if(!c||!Number.isFinite(c))throw new Error("Ungültige Modellgröße");r.scale.setScalar(4.4/c),r.updateMatrixWorld(!0),o.setFromObject(r);const l=o.getCenter(new N);return r.position.x-=l.x,r.position.y-=o.min.y,r.position.z-=l.z,r.updateMatrixWorld(!0),r.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0,u.material&&(Array.isArray(u.material)?u.material:[u.material]).forEach(f=>{f&&(f.needsUpdate=!0)}))}),r}).catch(s=>{throw ga.delete(i),s}))}const t=(await ga.get(i)).clone(!0);return t.userData.rollingWheels=[],t.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0),/^Wheel_(FL|FR|RL|RR)$/i.test(n.name)&&t.userData.rollingWheels.push(n)}),t}async function up(i){const e=++tl;try{const t=await qu(i);if(e!==tl)return;const n=new Ke;n.add(t),n.userData.rollingWheels=t.userData.rollingWheels||[],n.position.set(un(5)+ii,0,5),n.rotation.copy(Et.rotation);const s=Et;ot.add(n),Et=n,qd(Et),yo(Et,(We.get("carStyle",{})||{})[ut]||{}),ot.remove(s),console.log("Fahrzeug geladen:",Kt[i][0])}catch(t){console.error("Fehler beim Laden des Fahrzeugs:",Kt[i][4],t),e===tl&&on("Auto konnte nicht geladen werden")}}up(ut);let Li=[];const hp=Je(13970226,.72),fp=Je(15856105,.72);for(let i=-640;i<20;i+=5){const e=new Ke;for(let t of[-1,1]){const n=new re(new ve(.42,.055,2.5),Math.floor((i+640)/5)%2===0?hp:fp);n.position.set(t*8.05,.055,0),n.receiveShadow=!0,e.add(n)}e.position.z=i,ot.add(e),Li.push(e)}function Hf(i,e){let t=new Ke,n=new re(new yt(.12,.19,1.7,8),Je(6308910));n.position.y=.85,t.add(n);for(let s=0;s<3;s++){let r=new re(new an(1.05-s*.15,2.4,9),Je([2312758,3038272,3631689][s]));r.position.y=2.1+s*.45,t.add(r)}t.position.set(i,0,e),ot.add(t),Li.push(t)}function Gf(i,e){let t=new Ke,n=new re(new yt(.07,.1,5,8),Ha);n.position.y=2.5,t.add(n);let s=new re(new ve(1.5,.08,.08),Ha);s.position.set(i<0?.7:-.7,4.8,0),t.add(s);let r=new re(new ve(.55,.13,.3),Je(16772545,.25));r.position.set(i<0?1.35:-1.35,4.75,0),t.add(r),t.position.set(i,0,e),ot.add(t),Li.push(t)}for(let i=-620;i<15;i+=25)Hf(-12-Math.random()*4,i),Hf(12+Math.random()*4,i-12),i%50===0&&(Gf(-9,i),Gf(9,i-24));const Vf=[Je(13089189,.88),Je(12036506,.9),Je(13682872,.9),Je(7831431,.72),Je(5859443,.55,.18),Je(10856871,.75),Je(11898736,.85)],Wf=[new Ve({color:2505547,roughness:.28,metalness:.25}),new Ve({color:4217194,roughness:.3,metalness:.2}),new Ve({color:16767386,emissive:7029272,emissiveIntensity:.22,roughness:.4})];function Ga(i,e){const t=new Ke,n=10+Math.random()*5,s=14+Math.random()*9,r=10+Math.random()*12,o=Math.random()>.48,a=Vf[Math.floor(Math.random()*Vf.length)],c=i<0?1:-1,l=c*(n/2+.055),u=new re(new ve(n,r,s),a);u.position.y=r/2,u.castShadow=!0,u.receiveShadow=!0,t.add(u);const h=new re(new ve(n+.35,.35,s+.35),Je(o?4345173:7759963,.85));h.position.y=r+.16,h.castShadow=!0,t.add(h);const f=Math.max(2,Math.floor((r-2.5)/2.5)),p=3,g=new ve(.09,1.05,1.35),_=new Di(g,Wf[Math.floor(Math.random()*Wf.length)],f*p),m=new St;let d=0;for(let x=0;x<f;x++)for(let R=0;R<p;R++)m.position.set(l,1.9+x*2.5,(R-1)*(s*.27)),m.rotation.set(0,0,0),m.updateMatrix(),_.setMatrixAt(d++,m.matrix);_.instanceMatrix.needsUpdate=!0,t.add(_);const v=new re(new ve(.1,2.1,s*.68),new Ve({color:2506315,metalness:.35,roughness:.2,emissive:1516845,emissiveIntensity:.18}));v.position.set(l,1.25,0),t.add(v);const y=new re(new ve(.14,2.05,1.05),Je(3423040,.35,.35));if(y.position.set(l+c*.07,1.2,s*.31),t.add(y),!o){const x=new ve(.85,.13,1.9),R=Je(7830396,.65,.25),E=Math.min(f,5),b=new Di(x,R,E*2);d=0;for(let A=1;A<=E;A+=2)for(let S of[-1,1])m.position.set(l+c*.42,1.35+A*2.5,S*s*.2),m.rotation.set(0,0,0),m.updateMatrix(),b.setMatrixAt(d++,m.matrix);b.count=d,b.instanceMatrix.needsUpdate=!0,t.add(b)}if(o){const x=new re(new ve(.13,r,s+.12),Je(9016989,.5,.4));x.position.set(l+c*.09,r/2,0),t.add(x)}t.position.set(i*(19+Math.random()*4),0,e),t.traverse(x=>{x.isMesh&&!x.isInstancedMesh&&(x.castShadow=!0,x.receiveShadow=!0)}),ot.add(t),Li.push(t)}for(let i=-625;i<5;i+=34)Ga(-1,i),Ga(1,i-16);const lS=["ITALIAN COAST","NEON CITY","GREEN HIGHWAY","DESERT RUN","SNOW MOUNTAINS"];let vs=We.get("map",0);(!Number.isInteger(vs)||vs<0||vs>4)&&(vs=0);let Xf=[];const Ca={1:K1,2:G1,3:j1,4:q1};let Yi=null;function uS(i){Yi&&(ot.remove(Yi),B1(Yi),Yi=null);const e=Ca[i];if(e)try{Yi=e(),ot.add(Yi)}catch(t){console.error("Fehler beim Aufbau der Welt",i,t)}}function zn(i,e,t,n){return i.position.set(e,t,n),i.traverse?.(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0)}),ot.add(i),Li.push(i),i}function hS(i,e){const t=new Ke,n=new re(new yt(.18,.32,6,8),Je(8413252));n.position.y=3,n.rotation.z=-.12,t.add(n);for(let s=0;s<7;s++){const r=new re(new an(.38,4.2,6),Je(s%2?2650954:3769933)),o=s*Math.PI*2/7;r.position.set(Math.cos(o)*1.35,5.7,Math.sin(o)*1.35),r.rotation.z=-Math.cos(o)*.85,r.rotation.x=Math.sin(o)*.85,t.add(r)}zn(t,i,0,e)}function qf(i,e){const t=new Ke,n=Je(3568444,.9),s=new re(new yt(.32,.4,3.8,8),n);s.position.y=1.9,t.add(s);for(const r of[-1,1]){const o=new re(new yt(.16,.2,1.5,7),n);o.position.set(r*.55,2.1,0),o.rotation.z=r*-.65,t.add(o)}zn(t,i,0,e)}function bi(i,e,t,n,s,r,o,a,c=.08){const l=new re(new ve(e,t,n),Je(s,.72,c));return l.position.set(r,o,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function Yf(i,e,t,n,s,r,o,a,c=2){const l=new re(new ve(e,t,n),new Ve({color:s,emissive:s,emissiveIntensity:c,roughness:.3}));return l.position.set(r,o,a),i.add(l),l}function Qs(i,e,t,n="ridge",s=52,r=105,o=34){const a=new Ke,c=18,l=26,u=[],h=[];for(let g=0;g<=l;g++)for(let _=0;_<=c;_++){const m=_/c,d=g/l,v=(m-.5)*s,y=Math.sin(d*Math.PI*3.2+i*.7)*.16+Math.sin(d*13.5+v*.09)*.07;let x;n==="dune"?x=Math.max(0,Math.sin(m*Math.PI))*Math.max(0,Math.sin(d*Math.PI))*o*(.45+.35*Math.sin(d*5+v*.045)):n==="coast"?x=Math.max(0,Math.sin(m*Math.PI))*o*(.45+.3*Math.sin(d*4+v*.06))+Math.max(0,Math.sin(d*8+v*.12))*2.2:x=Math.max(0,Math.sin(m*Math.PI))*(.58+.42*Math.sin(d*5+v*.055))*o*(.78+y),u.push(v,x,(d-.5)*r)}for(let g=0;g<l;g++)for(let _=0;_<c;_++){const m=g*(c+1)+_,d=m+c+1;h.push(m,d,m+1,d,d+1,m+1)}const f=new bt;f.setAttribute("position",new it(u,3)),f.setIndex(h),f.computeVertexNormals();const p=new re(f,new Ve({color:t,roughness:.98,flatShading:!1}));return p.receiveShadow=!0,p.castShadow=!0,a.add(p),a.position.set(i*s*.72,n==="coast"?-1:0,e),zn(a,a.position.x,0,e),a}function _a(i,e,t=1,n=!1){const s=new Ke,r=new re(new yt(.12*t,.24*t,2.8*t,7),Je(5849907,.98));r.position.y=1.4*t,s.add(r);const o=n?2112309:2378549;for(let a=0;a<5;a++){const c=(2.1-a*.17)*t,l=(1.35-a*.14)*t,u=new re(new an(l,c,9,2),Je(a%2?o:n?2705469:3234622,.96));if(u.position.set((Math.random()-.5)*.22*t,(2.3+a*.72)*t,(Math.random()-.5)*.22*t),u.rotation.z=(Math.random()-.5)*.08,u.rotation.x=(Math.random()-.5)*.08,s.add(u),n&&a<3){const h=new re(new an(l*.78,c*.48,9),Je(15266035,.9));h.position.copy(u.position),h.position.y+=c*.18,s.add(h)}}return s.position.set(i,0,e),zn(s,i,0,e),s}function xa(i,e,t=!1){const n=new Ke,s=Je(t?3160137:6647928,.45,.72),r=new re(new yt(.055,.09,6.5,8),s);r.position.y=3.25,n.add(r);const o=new re(new yt(.045,.06,1.8,7),s);o.rotation.z=Math.PI/2,o.position.set(i<0?.75:-.75,6.35,0),n.add(o);const a=new re(new ve(.55,.14,.28),new Ve({color:t?10414847:16772549,emissive:t?2330111:9269317,emissiveIntensity:t?1.4:.35}));a.position.set(i<0?1.55:-1.55,6.25,0),n.add(a),zn(n,i,0,e)}function $f(i,e=!1){const s=[],r=[],o=[],a=new ge;for(let u=0;u<=100;u++){const h=u/100,f=-650+h*680;for(let p=0;p<=48;p++){const g=p/48,_=9+g*(e?48:58),m=Math.sin(h*8.5+g*3.2),d=Math.sin(h*29+g*17)*.65+Math.sin(h*61-g*23)*.24+Math.sin(h*113+g*41)*.1;let v;e?(g<.48?v=2+g*5+m*1.1+d:g<.64?v=4.4+(g-.48)/.16*6.2+m*1.4+d:g<.75?v=10.6-(g-.64)/.11*15+m*.8+d*.65:v=-4.4-(g-.75)*2+m*.35+d*.25,v+=Math.sin(h*13+g*9)*.55,a.setRGB(.43+Math.max(0,v)*.012,.4+Math.max(0,v)*.01,.33+Math.max(0,v)*.009)):(v=1.1+Math.pow(g,.82)*(14+4.5*Math.sin(h*9+g*4)),v+=m*1.8+d*1.35,v+=Math.max(0,Math.sin(h*8+g*2))*1.8,v+=Math.sin(g*19+h*37)*.35,a.setRGB(.3+g*.035+Math.max(0,v)*.002,.36+g*.045+Math.max(0,v)*.002,.22+g*.018)),s.push(i*_,v,f),o.push(a.r,a.g,a.b)}}for(let u=0;u<100;u++)for(let h=0;h<48;h++){const f=u*49+h,p=f+48+1;i>0?r.push(f,f+1,p,p,f+1,p+1):r.push(f,p,f+1,p,p+1,f+1)}const c=new bt;c.setAttribute("position",new it(s,3)),c.setAttribute("color",new it(o,3)),c.setIndex(r),c.computeVertexNormals();const l=new re(c,new Ve({vertexColors:!0,roughness:.97,side:wn}));l.receiveShadow=!0,l.castShadow=!0,zn(l,0,0,0)}function jf(i,e,t=1){const n=new Ke,s=new re(new yt(.13*t,.22*t,5.5*t,7),Je(6705467,.98));s.position.y=2.75*t,n.add(s);const r=new re(new an(1.05*t,7.8*t,9),Je(2378555,.96));r.position.y=6.3*t,n.add(r);const o=new re(new an(.72*t,5.1*t,9),Je(3234629,.96));o.position.y=8.1*t,n.add(o),zn(n,i,0,e)}function fS(i,e,t=1){const n=new Ke,s=[15326664,14140325,15787991,13350812][Math.floor(Math.random()*4)];bi(n,8*t,5.2*t,7*t,s,0,2.6*t,0),bi(n,8.8*t,.34*t,7.8*t,10178880,0,5.35*t,0);for(let r=0;r<2;r++)for(let o=-1;o<=1;o++)bi(n,1.05*t,1.35*t,.12,4351095,o*2.25*t,(1.7+r*2.05)*t,-3.56*t),bi(n,1.25*t,.12,.2,15984856,o*2.25*t,(1.02+r*2.05)*t,-3.64*t);bi(n,1.3*t,2.3*t,.14,6310456,0,1.15*t,-3.62*t),bi(n,8.5*t,.18*t,1.05*t,14207152,0,2.9*t,-4*t);for(let r=-3.4;r<=3.5;r+=.55)bi(n,.055,.75*t,.055,14537405,r*t,3.35*t,-4.42*t,.2);n.scale.setScalar(1),n.position.set(i*(26+Math.random()*12),.4,e),n.rotation.y=.08,zn(n,n.position.x,0,e)}function dS(i,e){const t=new Ke;for(let n=0;n<3;n++){const s=new re(new Ts(1.1+Math.random()*.8,1),Je(n%2?10195583:8550760,.98));s.scale.set(1.25,.7,1.5),s.position.set((Math.random()-.5)*5,.5+Math.random()*.35,(Math.random()-.5)*7),t.add(s)}zn(t,i*(34+Math.random()*8),0,e)}function pS(i){if(i===0){$f(-1,!1),$f(1,!0);for(let e=-620;e<0;e+=210)fS(-1,e,.9+Math.random()*.22),jf(-17-Math.random()*8,e-42,.8+Math.random()*.45),jf(-36-Math.random()*8,e-105,.9+Math.random()*.5);for(let e=-610;e<0;e+=118)dS(1,e-25),e%236===0&&hS(-19-Math.random()*5,e-45)}if(i===1)for(let e=-620;e<0;e+=90){const t=new Ke;for(const n of[-1,1]){const s=30+Math.random()*42,r=11+Math.random()*10,o=12+Math.random()*9,a=n*(23+Math.random()*7);bi(t,r,s,o,n<0?2108220:2700100,a,s/2,0,.22),bi(t,r+.5,.35,o+.5,1121067,a,s+.17,0,.35);const c=Math.floor(s/4);for(let l=0;l<c;l++)for(let u=0;u<4;u++){const h=a+(u-1.5)*(r*.19),f=3+l*3.8;Yf(t,.12,1.45,.13,Math.random()>.58?2341333:12668561,h,f,-o/2-.08,.45)}Yf(t,r*.65,.28,.25,5782430,a,s*.76,-o/2-.18,1.15)}zn(t,0,0,e),e%180===0&&(xa(-10,e-35,!0),xa(10,e-80,!0))}if(i===2){for(let e=-620;e<0;e+=105)Qs(-1,e,3561020,"ridge",62,130,32),Qs(1,e-50,4548423,"ridge",62,130,28);for(let e=-620;e<0;e+=17)_a(-13-Math.random()*12,e,.72+Math.random()*.62),_a(13+Math.random()*12,e-8,.72+Math.random()*.62);for(let e=-590;e<0;e+=135)xa(-9,e,!1),xa(9,e-65,!1)}if(i===3){for(let e=-620;e<0;e+=95)Qs(-1,e,12819041,"dune",68,125,17),Qs(1,e-45,13674862,"dune",68,125,21);for(let e=-610;e<0;e+=37)qf(-14-Math.random()*18,e),qf(14+Math.random()*18,e-19);for(let e=-570;e<0;e+=165){const t=new re(new Ts(5+Math.random()*4,1),Je(10252357,.99));t.scale.set(1.3,.8,1.8),zn(t,(Math.random()>.5?1:-1)*(30+Math.random()*18),2,e)}}if(i===4){for(let e=-620;e<0;e+=100)Qs(-1,e,7439508,"ridge",64,130,38),Qs(1,e-50,8689317,"ridge",64,130,34);for(let e=-620;e<0;e+=18)_a(-13-Math.random()*13,e,.75+Math.random()*.6,!0),_a(13+Math.random()*13,e-9,.75+Math.random()*.6,!0);for(let e=-600;e<0;e+=125){const t=new re(new es(1,12,8),Je(15134450,.96));t.scale.set(15,2.4,24),zn(t,-28,0,e)}}}function dp(i){i=Math.max(0,Math.min(4,i)),vs=i,We.set("map",i),ic.visible=i!==0&&!Ca[i],fu++,ur&&(ot.remove(ur),ur=null),Li.forEach(s=>ot.remove(s)),Li.length=0,Xf.forEach(s=>ot.remove(s)),Xf.length=0;const t=[{sky:15914683,soil:9214818,road:2370096,sun:16765856,power:2.7,near:140,far:560,fog:15914683},{sky:ou,soil:1513511,road:1513763,sun:9080063,power:.65,near:90,far:540,fog:ou},{sky:iu,soil:4350779,road:2698800,sun:16773333,power:2.5,near:140,far:560,fog:iu},{sky:ru,soil:13015901,road:5325882,sun:16761219,power:2.6,near:140,far:560,fog:ru},{sky:su,soil:14016743,road:4279124,sun:15857151,power:2.1,near:120,far:560,fog:su}][i];ot.background=new ge(t.sky),ot.fog=new To(t.fog,t.near,t.far),Ft.toneMappingExposure=i===1?1.55:i===3?1.28:1.2,sp.color.setHex(t.soil),Co.color.setHex(t.road),sn.color.setHex(t.sun),sn.intensity=t.power,Lo.reapply(i);for(let s=-640;s<20;s+=5){const r=new Ke;for(const o of[-1,1]){const a=new re(new ve(.42,.055,2.5),Math.floor((s+640)/5)%2===0?hp:fp);a.position.set(o*8.05,.055,0),r.add(a)}r.position.z=s,ot.add(r),Li.push(r)}if(i===0&&sS(fu),i===1&&!Ca[1])for(let s=-620;s<0;s+=155)Ga(-1,s),Ga(1,s-75);uS(i),i!==0&&!Ca[i]&&pS(i),ui.querySelectorAll("[data-map]").forEach(s=>{s.classList.toggle("selected",Number(s.dataset.map)===i)}),on("MAP: "+lS[i])}const rc=document.createElement("button");rc.className="alt";rc.textContent="MAP SELECT / WELTEN";de("menu").querySelector("section").insertBefore(rc,de("settings"));const ui=document.createElement("div");ui.id="mapScreen";ui.className="screen hidden";ui.innerHTML=`
  <section class="map-panel reborn-map-panel">
    <button class="x" id="closeMaps">×</button>
    <label>SELECT YOUR DESTINATION / WORLD TOUR</label>
    <h2>CHOOSE YOUR <em>WORLD.</em></h2>
    <p class="map-intro">Fünf deutlich unterschiedliche Welten mit eigener Atmosphäre und Landmarken.</p>
    <div class="map-grid reborn-map-grid">
      <button data-map="0" class="map-coast"><b>01 / SUNSET DRIVE</b><strong>ITALIAN COAST</strong><small>Amalfiküste · Villen · Klippen · Meer</small><i>EXPLORE WORLD ↗</i></button>
      <button data-map="1" class="map-neon"><b>02 / AFTER DARK</b><strong>NEON TOKYO</strong><small>Megacity · Neon · Skyline · Tunnel</small><i>EXPLORE WORLD ↗</i></button>
      <button data-map="2" class="map-green"><b>03 / WILD COUNTRY</b><strong>ALPINE RUN</strong><small>Wälder · Felswände · Bergtunnel</small><i>EXPLORE WORLD ↗</i></button>
      <button data-map="3" class="map-desert"><b>04 / DUST DEVIL</b><strong>DESERT STORM</strong><small>Canyons · Felsbögen · Sandwüste</small><i>EXPLORE WORLD ↗</i></button>
      <button data-map="4" class="map-snow"><b>05 / FROZEN PEAK</b><strong>SNOW MOUNTAINS</strong><small>Schneewälder · Felsmassive · Tunnel</small><i>EXPLORE WORLD ↗</i></button>
    </div>
  </section>`;de("hud").appendChild(ui);const Po=document.createElement("button");Po.className="alt";Po.textContent="KARRIERE / MISSIONEN";de("menu").querySelector("section").insertBefore(Po,de("settings"));const oc=document.createElement("button");oc.className="alt";oc.textContent="DAILY REWARD";de("menu").querySelector("section").insertBefore(oc,de("settings"));const xn=document.createElement("div");xn.className="screen hidden";xn.id="careerScreen";xn.innerHTML='<section class="feature-panel"><button class="x" id="closeCareer">×</button><label>CAREER / CHALLENGES</label><h2>TAGESMISSIONEN</h2><div id="missionList"></div><p class="muted">Missionen erneuern sich täglich. Fortschritt wird lokal gespeichert.</p></section>';de("hud").appendChild(xn);const Hn=document.createElement("div");Hn.className="screen hidden";Hn.id="dailyScreen";Hn.innerHTML='<section class="feature-panel"><button class="x" id="closeDaily">×</button><label>LOGIN BONUS</label><h2>DAILY REWARD</h2><p id="dailyText"></p><button class="go" id="claimDaily">BELOHNUNG ABHOLEN</button></section>';de("hud").appendChild(Hn);Po.onclick=()=>{gp(),xn.classList.remove("hidden")};const Va=()=>{xn.classList.add("hidden"),xn.style.setProperty("display","none","important"),xn.setAttribute("aria-hidden","true")},mS=()=>{gp(),xn.style.removeProperty("display"),xn.classList.remove("hidden"),xn.setAttribute("aria-hidden","false")};Po.onclick=mS;xn.querySelector("#closeCareer").addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),Va()});document.addEventListener("click",i=>{i.target.closest?.("#closeCareer")?(i.preventDefault(),i.stopImmediatePropagation(),Va()):i.target===xn&&Va()},{capture:!0});document.addEventListener("keydown",i=>{i.key==="Escape"&&!xn.classList.contains("hidden")&&(i.preventDefault(),Va())},!0);const pp=()=>{Hn.classList.add("hidden"),Hn.style.setProperty("display","none","important"),Hn.setAttribute("aria-hidden","true")},gS=()=>{_p(),Hn.style.removeProperty("display"),Hn.classList.remove("hidden"),Hn.setAttribute("aria-hidden","false")};oc.addEventListener("click",gS);document.addEventListener("click",i=>{const e=i.target.closest?.("#closeDaily"),t=i.target===Hn;(e||t)&&(i.preventDefault(),i.stopImmediatePropagation(),pp())},{capture:!0});document.addEventListener("keydown",i=>{i.key==="Escape"&&!Hn.classList.contains("hidden")&&(i.preventDefault(),pp())},!0);rc.onclick=()=>ui.classList.remove("hidden");ui.querySelector("#closeMaps").onclick=()=>ui.classList.add("hidden");ui.querySelectorAll("[data-map]").forEach(i=>{i.onclick=()=>{dp(Number(i.dataset.map)),ui.classList.add("hidden")}});dp(vs);let ri=[],hr=[],va=0,fr=0,Ms=!!We.get("soundMuted",We.get("sirenMuted",!1));$d(Ms);const Dn=Ey({scene:ot,loadCarModel:lp,message:on,isMuted:()=>!1,onEvent:i=>{i==="star"?qt.starUp():i==="roadblock"||i==="interceptor"||i==="ram"?qt.warning():i==="rammed"&&qt.land()},onReward:(i,e)=>sr(i,e),spinWheels:(i,e)=>hu(i,e)}),mp=Yy(ot),hi=Iy({db:We,award:(i,e)=>sr(i,e),message:on,sfx:qt});function nl(i,e){/BUSTED/.test(i)?qt.busted():/TIME/.test(i)?qt.escaped():qt.crash();const t=hi.finish(ys);t&&(de("results").innerHTML=t,de("results").classList.remove("hidden")),zt=!1,io=Math.max(io,Math.floor(ys)),We.set("best",io),de("best").textContent=io,de("menu").classList.remove("hidden"),de("menu").querySelector("h1").innerHTML=i,de("menu").querySelector("p").textContent=e+" · Score: "+Math.floor(ys),de("start").textContent="NOCHMAL FAHREN"}async function _S(){const i=Math.min(16,5+Math.floor(fr/25));if(!(ri.length+va>=i||va>=2)){va++;try{const e=[-4.8,0,4.8][Math.floor(Math.random()*3)],t=Math.floor(Math.random()*Kt.length),n=await lp(t);if(!zt)return;n.scale.multiplyScalar(.88+Math.random()*.1),n.rotation.y+=Math.PI;const s=Math.random(),r=s<(hi.mode==="oncoming"?.55:fr>35?.16:0)?"oncoming":s<.42?"lane-changer":s<.67?"blocker":"cruiser";n.userData.lane=e,n.userData.targetLane=e,n.userData.behavior=r,n.userData.aiTimer=2+Math.random()*3,n.userData.v=r==="oncoming"?-(55+Math.random()*35):r==="blocker"?12+Math.random()*10:24+Math.random()*38,n.userData.overtaken=!1,r==="blocker"&&n.scale.multiplyScalar(1.12),r==="oncoming"&&(n.rotation.y+=Math.PI),n.position.set(un(-225)+e,0,-225),ot.add(n),ri.push(n)}catch(e){console.error("Verkehrsauto konnte nicht geladen werden:",e)}finally{va--}}}function xS(){let i=new re(new ts(.43,.12,12,24),Je(16763203,.22,.75));i.rotation.y=Math.PI/2,i.userData.lane=[-4.8,0,4.8][Math.floor(Math.random()*3)],i.position.set(un()+i.userData.lane,1.3,-220),ot.add(i),hr.push(i)}function on(i){de("toast").textContent=i,de("toast").classList.add("show"),setTimeout(()=>de("toast").classList.remove("show"),1300)}const vS=[["overtakes","Überhole 10 Fahrzeuge",10,180],["jumps","Springe über 3 Fahrzeuge",3,220],["nearMisses","Schaffe 5 Near Misses",5,200],["coins","Sammle 5 Coins",5,250],["distance","Fahre 5 km",5e3,300]];function gp(){tp(),de("missionList").innerHTML=vS.map(([i,e,t,n])=>{const s=Math.min(t,hn[i]||0),r=s>=t;return`<div class="mission"><div><b>${e}</b><small>${s}/${t} · ${n} CR</small></div><div class="mission-track"><i style="width:${s/t*100}%"></i></div><strong>${r?"✓":"IN ARBEIT"}</strong></div>`}).join("")}function _p(){const i=Vu(),e=We.get("dailyClaimed",""),t=Number(We.get("dailyStreak",0))||0,n=de("claimDaily"),s=e===i;de("dailyText").textContent=s?"Deine Tagesbelohnung wurde bereits abgeholt. Komm morgen wieder!":`Tag ${t+1} · Deine nächste Belohnung: ${250+Math.min(t,6)*100} Credits.`,n.disabled=s,n.textContent=s?"BEREITS ABGEHOLT":"BELOHNUNG ABHOLEN",n.setAttribute("aria-disabled",String(s))}de("claimDaily").addEventListener("click",()=>{const i=de("claimDaily");if(i.disabled)return;const e=Vu();if(We.get("dailyClaimed","")===e){_p();return}const t=We.get("dailyLastDay","");let n=Number(We.get("dailyStreak",0))||0;const s=new Date;s.setDate(s.getDate()-1);const r=`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;n=t===r?n%7+1:1;const o=250+(n-1)*100;Tt+=o,de("coins").textContent=Tt,de("wallet").textContent=Tt,de("dailyText").textContent=`GESCHAFFT! Du hast ${o} Credits erhalten. Komm morgen wieder!`,i.disabled=!0,i.textContent="BELOHNUNG ABGEHOLT ✓";try{We.set("credits",Tt),We.set("dailyStreak",n),We.set("dailyLastDay",e),We.set("dailyClaimed",e)}catch(a){console.warn("Daily Reward konnte nicht dauerhaft gespeichert werden:",a),on("Belohnung gutgeschrieben – Speicherung im Browser blockiert")}on("DAILY REWARD  +"+o+" CREDITS")});function xp(){const i=[["engine","MOTOR",350],["nitro","NITRO",300],["handling","HANDLING",275],["brakes","BREMSEN",250]];de("tuningList").innerHTML=i.map(([e,t,n])=>{const s=In(ut,e),r=n*(s+1);return`<div class="upgrade"><span><b>${t}</b><small>LEVEL ${s}/5</small></span><button data-upgrade="${e}" ${s>=5?"disabled":""}>${s>=5?"MAX":r+" CR"}</button></div>`}).join(""),de("tuningList").querySelectorAll("[data-upgrade]").forEach(e=>e.onclick=()=>{const t=e.dataset.upgrade,n=In(ut,t),s={engine:350,nitro:300,handling:275,brakes:250}[t],r=s*(n+1);if(!(n>=5)){if(Tt<r){on("Nicht genug Credits");return}Tt-=r,mo[ut]=mo[ut]||{},mo[ut][t]=n+1,Qy(),We.set("credits",Tt),de("coins").textContent=Tt,de("wallet").textContent=Tt,xp(),on(MS(t)+" VERBESSERT"),typeof ws<"u"&&ws.refresh()}})}function MS(i){return{engine:"MOTOR",nitro:"NITRO",handling:"HANDLING",brakes:"BREMSEN"}[i]||i}const ws=Jy({renderer:Ft,cars:Kt,loadCarModel:qu,db:We,getUpgrade:In,message:on,sfx:qt,tuningEl:de("tuningList"),renderTuning:xp,credits:()=>Tt,spend:i=>Tt<i?!1:(Tt-=i,We.set("credits",Tt),de("coins").textContent=Tt,de("wallet").textContent=Tt,!0),isOwned:i=>Zc.includes(i),buyCar:i=>Tt<Kt[i][2]?!1:(Tt-=Kt[i][2],Zc.push(i),We.set("credits",Tt),We.set("owned",Zc),de("coins").textContent=Tt,de("wallet").textContent=Tt,!0),chosen:()=>ut,choose:i=>{ut=i,We.set("chosen",i),up(i),de("carname").textContent=Kt[i][0]},onStyleChanged:(i,e)=>{i===ut&&yo(Et,e)},onClose:()=>Yu(!1)});function Yu(i){ws.setOpen(i),de("garageScreen").classList.add("hidden"),de("menu").classList.toggle("hidden",i),de("carname").textContent=Kt[ut][0]}de("garage").onclick=()=>Yu(!0);de("closeGarage").onclick=()=>Yu(!1);function vp(){!zt||Eo>0||ni>0||_s>0||(_s=17.5,Eo=1.2,uo=0,qt.jump(),on("JUMP!"))}function Mp(){zu(),qt.start(),ys=0,$n=0,bn=100,er=100,fr=0,Ra=0,nr=1,za=0,po=0,hn.distance=hn.distance||0,ni=0,_s=0,Eo=0,uo=0,Et.position.y=0,ri.forEach(i=>ot.remove(i)),ri=[],Dn.reset(),hi.start(),de("results").classList.add("hidden"),hi.mode==="pursuit"&&Dn.setStartHeat(56),hr.forEach(i=>ot.remove(i)),hr=[],zt=!0,de("menu").classList.add("hidden"),de("garageScreen").classList.add("hidden"),document.body.classList.remove("garage-3d"),mp.setOpen(!1)}de("start").onclick=Mp;function yp(){de("mute").textContent=Ms?"🔇":"🔊",de("mute").title=Ms?"Sound aus":"Sound an"}de("mute").onclick=()=>{Ms=!Ms,We.set("soundMuted",Ms),$d(Ms),zu(),yp()};yp();document.addEventListener("visibilitychange",()=>sy(document.hidden));let ir=We.get("music",!0)!==!1;Jd(ir);document.addEventListener("pointerdown",i=>{zu(),Zd();const e=i.target.closest&&i.target.closest("button");e&&!e.closest(".controls")&&qt.click()},!0);de("pause").onclick=()=>{zt?(zt=!1,de("menu").classList.remove("hidden")):Mp()};function ai(i){So=i}for(let[i,e]of[["left",-1],["right",1]])de(i).onpointerdown=t=>{t.preventDefault(),ai(e)},de(i).onpointerup=()=>ai(0),de(i).onpointercancel=()=>ai(0);function $u(i,e,t){const n=de(i);n.onpointerdown=r=>{r.preventDefault();try{n.setPointerCapture(r.pointerId)}catch{}e()};const s=()=>t();n.onpointerup=s,n.onpointercancel=s,n.onlostpointercapture=s,n.oncontextmenu=r=>r.preventDefault()}$u("boost",()=>{wi=!0},()=>{wi=!1});$u("left",()=>ai(-1),()=>ai(0));$u("right",()=>ai(1),()=>ai(0));addEventListener("keydown",i=>{(i.key==="ArrowDown"||i.key==="s"||i.key==="S")&&(fo=!0),["ArrowLeft","a","A"].includes(i.key)&&ai(-1),["ArrowRight","d","D"].includes(i.key)&&ai(1),i.key==="Shift"&&(wi=!0),i.code==="Space"&&(i.preventDefault(),vp())});de("jump").onpointerdown=i=>{i.preventDefault(),vp()};de("jump").oncontextmenu=i=>i.preventDefault();document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("selectstart",i=>i.preventDefault());addEventListener("keyup",i=>{(i.key==="ArrowDown"||i.key==="s"||i.key==="S")&&(fo=!1),["ArrowLeft","ArrowRight","a","A","d","D"].includes(i.key)&&ai(0),i.key==="Shift"&&(wi=!1)});de("settings").onclick=()=>{de("settingsScreen").classList.remove("hidden"),de("menu").classList.add("hidden")};de("closeSettings").onclick=()=>{de("settingsScreen").classList.add("hidden"),de("menu").classList.remove("hidden")};function Sp(){de("tiltMode").classList.toggle("active",xs==="tilt"),de("touchMode").classList.toggle("active",xs==="touch"),document.body.classList.toggle("ctl-tilt",xs==="tilt"),de("controlHint").textContent=xs==="tilt"?"Neige dein Handy nach links oder rechts.":"Benutze die Links- und Rechtstasten zum Lenken."}function Ep(i){xs=i,We.set("controlMode",i),ho=null,So=0,Sp(),i==="tilt"&&zt&&Tp()}function bp(i){const e=pn[rn],t=pn[i];rn=i,Ft.setPixelRatio(Xu()),ju(),(e.shadow>0!=t.shadow>0||e.shadow!==t.shadow)&&(Ft.shadowMap.enabled=t.shadow>0,sn.castShadow=t.shadow>0,t.shadow>0&&(sn.shadow.mapSize.set(t.shadow,t.shadow),sn.shadow.map&&(sn.shadow.map.dispose(),sn.shadow.map=null)),ot.traverse(s=>{const r=s.material;r&&(Array.isArray(r)?r:[r]).forEach(o=>o.needsUpdate=!0)})),Dn.setSpotlight(t.spot)}function Io(){document.querySelectorAll("[data-gfx]").forEach(i=>i.classList.toggle("active",i.dataset.gfx===kn)),de("gfxHint").textContent=(kn==="auto"?"Automatisch – aktuell ":"Feste Stufe: ")+pn[rn].name+(pn[rn].aa?"":" · ohne Kantenglättung")+". Kantenglättung ändert sich erst nach Neustart.",de("fpsToggle").textContent="FPS-ANZEIGE: "+(dr?"AN":"AUS"),de("musicToggle").textContent="MUSIK: "+(ir?"AN":"AUS"),de("fps").classList.toggle("hidden",!dr)}let dr=!!We.get("showFps",!1);document.querySelectorAll("[data-gfx]").forEach(i=>i.onclick=()=>{kn=i.dataset.gfx,We.set("gfx",kn),bp(kn==="auto"?We.get("gfxAuto","high")||"high":kn),Io()});de("fpsToggle").onclick=()=>{dr=!dr,We.set("showFps",dr),Io()};de("musicToggle").onclick=()=>{ir=!ir,We.set("music",ir),Jd(ir),Zd(),Io()};Io();Dn.setSpotlight(pn[rn].spot);document.querySelectorAll("[data-mode]").forEach(i=>i.onclick=()=>hi.setMode(i.dataset.mode));hi.renderModes();function wp(){document.querySelectorAll("[data-weather]").forEach(i=>i.classList.toggle("active",i.dataset.weather===Lo.weather))}document.querySelectorAll("[data-weather]").forEach(i=>i.onclick=()=>{Lo.setWeather(i.dataset.weather),We.set("weather",i.dataset.weather),wp()});Lo.setWeather(no[We.get("weather","day")]?We.get("weather","day"):"day");wp();de("trophies").onclick=()=>{hi.renderTrophies(),de("trophyScreen").classList.remove("hidden")};de("closeTrophies").onclick=()=>de("trophyScreen").classList.add("hidden");const It={frames:0,time:0,value:60,raceTime:0,checked:!1};function yS(i){if(It.frames++,It.time+=i,It.time>=.5&&(It.value=It.frames/It.time,It.frames=0,It.time=0,dr&&(de("fps").textContent=Math.round(It.value)+" FPS · "+pn[rn].name),zt&&kn==="auto"&&(It.raceTime+=.5,It.raceTime>=4&&It.raceTime<=12&&(It.samples=(It.samples||[]).concat(It.value)),It.raceTime>12&&!It.checked))){It.checked=!0;const e=(It.samples||[]).sort((n,s)=>n-s),t=e[Math.floor(e.length/2)]||60;if(t<42&&rn!=="low"){const n=rn==="high"?"mid":"low";We.set("gfxAuto",n),bp(n),Io(),on("Grafik automatisch auf "+pn[n].name+" gesenkt ("+Math.round(t)+" FPS)")}It.samples=[],It.raceTime=0,It.checked=!1}}de("tiltMode").onclick=()=>Ep("tilt");de("touchMode").onclick=()=>Ep("touch");de("calibrate").onclick=()=>{ho=null,on("Neigung wird neu kalibriert")};Sp();function Kf(){kf||(kf=!0,addEventListener("deviceorientation",i=>{if(xs==="tilt"&&i.gamma!==null&&i.gamma!==void 0){ho===null&&(ho=i.gamma);let e=(i.gamma-ho)/22;So=Math.abs(e)>.1?ht.clamp(e,-1,1):0}}))}function Tp(){if(xs==="tilt")try{typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"?DeviceOrientationEvent.requestPermission().then(i=>{i==="granted"?Kf():on("Neigungszugriff nicht erlaubt")}).catch(()=>on("Neigungssteuerung nicht verfügbar")):Kf()}catch{on("Neigungssteuerung nicht verfügbar")}}de("start").addEventListener("click",Tp);function Zf(i){bn=Math.min(100,bn+i+In(ut,"nitro")*.8)}function sr(i,e){Dn.notify(e),za++,po=3.2,nr=Math.min(5,1+Math.floor(za/3));const t=Math.round(i*nr);hi.event(e,t),e.startsWith("COIN")?qt.coin():e.includes("AIR PASS")?qt.airPass():e.startsWith("ESCAPED")?qt.escaped():e.startsWith("OVERTAKE")||qt.reward(nr),Tt+=t,We.set("credits",Tt),de("coins").textContent=Tt,de("wallet").textContent=Tt,on(e+" · "+nr+"X  +"+t),e.startsWith("OVERTAKE")&&hn.overtakes++,e.startsWith("AIR PASS")&&hn.jumps++,e.startsWith("NEAR MISS")&&hn.nearMisses++,e.startsWith("COIN")&&hn.coins++,We.set("missionState",hn)}function Ap(i){requestAnimationFrame(Ap),yS(Math.min((i-Jc)/1e3,.25));let e=Math.min((i-Jc)/1e3,.04);if(Jc=i,zt){let t=wi&&bn>0;jr=ht.smoothstep(fr,0,40),$n=ht.lerp($n,fo?Math.max(45,Kt[ut][3]*(105+In(ut,"brakes")*13)):t?Kt[ut][3]*(280+In(ut,"engine")*5)*(.7+.3*jr):Kt[ut][3]*(190+In(ut,"engine")*3)*(.55+.45*jr),e*(fo?3.8:1.3)),t&&(bn=Math.max(0,bn-(27-In(ut,"nitro")*2)*e)),ii=ht.clamp(ii+So*e*(9+In(ut,"handling")*.45),-5.6,5.6),Et.position.x=un(Et.position.z)+ii,Eo=Math.max(0,Eo-e),(ni>0||_s>0)&&(_s-=48*e,ni+=_s*e,ni<=0&&(ni=0,_s=0,uo=0,qt.land())),Et.position.y=ni,Et.rotation.z=ht.lerp(Et.rotation.z,-So*.09,e*5);let n=$n/3.6*e;hu(Et,n),fr+=e,Ra+=e,Qc+=e,ys+=n*.6*hi.scoreMult,hn.distance+=n,el+=e,el>2&&(el=0,We.set("missionState",hn)),po>0&&(po-=e,po<=0&&(za=0,nr=1)),cp.forEach(r=>{r.position.z+=n,r.position.z>18&&(r.position.z-=665),r.position.x=un(r.position.z)+r.userData.offset}),Li.forEach(r=>{r.position.z+=n,r.position.z>28&&(r.position.z-=665)}),ur&&I1(ur,n),Yi&&O1(Yi,n),ri.forEach((r,o)=>{if(hu(r,Math.abs(r.userData.v/3.6)*e*1.8),r.userData.aiTimer-=e,r.userData.aiTimer<=0&&(r.userData.aiTimer=2.2+Math.random()*3.2,r.userData.behavior==="lane-changer"||r.userData.behavior==="oncoming")){const a=[-4.8,0,4.8].filter(u=>u!==r.userData.lane),c=a[Math.floor(Math.random()*a.length)];ri.some(u=>u!==r&&Math.abs(u.position.z-r.position.z)<17&&Math.abs(u.userData.lane-c)<.5)||(r.userData.targetLane=c)}r.userData.lane=ht.lerp(r.userData.lane,r.userData.targetLane,e*(r.userData.behavior==="oncoming"?1:.48)),r.position.z+=($n/3.6-r.userData.v/3.6)*e*1.8,r.position.x=un(r.position.z)+r.userData.lane,r.position.z>Et.position.z+3&&!r.userData.overtaken&&$n>r.userData.v&&(r.userData.overtaken=!0,qt.passBy(Math.sign(r.position.x-Et.position.x)),sr(100,"OVERTAKE +100")),r.position.z>18&&(ot.remove(r),ri.splice(o,1),ys+=30)});const s=Math.max(.38,1.15-fr*.0025)*(1+.45*(1-jr));Ra>s&&Dn.allowTrafficSpawn()&&(Ra=0,_S()),Qc>2.6&&(Qc=0,xS()),hr.forEach((r,o)=>{r.position.z+=n,r.position.x=un(r.position.z)+r.userData.lane,r.rotation.z+=e*2,Math.abs(r.position.x-un(r.position.z)-ii)<1.35&&Math.abs(r.position.z-Et.position.z)<2?(sr(200,"COIN +200"),ot.remove(r),hr.splice(o,1)):r.position.z>18&&(ot.remove(r),hr.splice(o,1))});for(let r of ri){let o=Math.abs(r.position.x-un(r.position.z)-ii),a=Math.abs(r.position.z-Et.position.z);if(o>=2.3&&o<3.8&&a<3&&!r.userData.nearMiss&&(r.userData.nearMiss=!0,qt.nearMiss(Math.sign(r.position.x-Et.position.x)),Zf(12),sr(150,"NEAR MISS +150")),o<2.3&&a<3){if(ni>1.65&&!r.userData.jumped&&uo<1){r.userData.jumped=!0,uo++,Zf(22),sr(300,"AIR PASS +300");continue}if(ni>1.65&&r.userData.jumped)continue;nl("RACE<br><em>OVER.</em>","Unfall");break}}de("score").textContent=Math.floor(ys),de("speed").textContent=Math.floor($n),er=ht.lerp(er,bn,1-Math.exp(-4.5*e)),Math.abs(er-bn)<.08&&(er=bn),de("nitrobar").style.width=er+"%"}if(zt||(Et.rotation.y=Math.sin(i*42e-5)*.075),!mp.update(e,en,Et)){const t=ht.clamp((1.05-en.aspect)/.6,0,1),n=Dn.cameraFocus,s=n*n*(3-2*n)*(1-t);en.fov=ht.lerp(en.fov,(zt&&wi&&bn>0?67:58)+s*6+t*15,e*2.8),en.updateProjectionMatrix(),en.position.x=ht.lerp(en.position.x,un()+ii*.25*(1-t*.6),e*2.5),en.position.y=8.4+t*4.4+s*4.1,en.position.z=18+t*10.5+s*5,en.lookAt(un()+ii*.16*(1-t*.6),1.15-s*1.15,-17+s*11)}ny(Et,zt&&wi&&bn>0,e,i/1e3),Hu(zt?Dn.stars>=3?2:1:0),Lo.update(e,{move:zt?$n/3.6*e:0,player:Et,cars:[Et,...ri,...Dn._debug.cops,...Dn._debug.blocks.flatMap(t=>t.cars)],time:i/1e3}),cy({speed:$n,topSpeed:Kt[ut][3]*(280+In(ut,"engine")*5),boost:zt&&wi&&bn>0,running:zt,electric:ut===5,profile:oy[ut],profileKey:"car"+ut});{if(zt){const n=hi.tick(e,{velocity:$n,topSpeed:Kt[ut][3]*(190+In(ut,"engine")*3),braking:fo,stars:Dn.stars});n&&nl(n.end.title,n.end.text)}const t=Dn.update(e,{camera:en,playing:zt,velocity:$n,boostOn:zt&&wi&&bn>0,playerLaneX:ii,jumpHeight:ni,traffic:ri,cruise:Kt[ut][3]*(190+In(ut,"engine")*3)*(.55+.45*jr),time:i/1e3});t&&nl(t.title,t.text)}ws.open?ws.render(e):Ft.render(ot,en)}requestAnimationFrame(Ap);function ju(){const i=window.innerWidth,e=window.innerHeight;en.aspect=i/e,en.updateProjectionMatrix(),Ft.setSize(i,e,!1),Ft.setPixelRatio(Xu()),Ft.domElement.style.width="100vw",Ft.domElement.style.height="100vh",typeof ws<"u"&&ws.resize()}addEventListener("resize",ju);ju();de("carname").textContent=Kt[ut][0];
