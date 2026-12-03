(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dh="170",e0=0,Jh=1,t0=2,ph=1,hp=2,Oi=3,$i=0,hn=1,sn=2,hs=0,Sr=1,fi=2,Qh=3,ef=4,n0=5,Cs=100,i0=101,s0=102,r0=103,o0=104,a0=200,c0=201,l0=202,u0=203,Jl=204,Ql=205,h0=206,f0=207,d0=208,p0=209,m0=210,g0=211,x0=212,_0=213,v0=214,eu=0,tu=1,nu=2,Pr=3,iu=4,su=5,ru=6,ou=7,fp=0,M0=1,y0=2,fs=0,S0=1,w0=2,b0=3,dp=4,E0=5,T0=6,A0=7,tf="attached",R0="detached",pp=300,Ir=301,Dr=302,au=303,cu=304,Tc=306,wi=1e3,ls=1001,lc=1002,Cn=1003,mp=1004,fo=1005,$t=1006,Ja=1007,Zn=1008,qi=1009,gp=1010,xp=1011,Uo=1012,mh=1013,Bs=1014,di=1015,Yo=1016,gh=1017,xh=1018,Nr=1020,_p=35902,vp=1021,Mp=1022,Jn=1023,yp=1024,Sp=1025,wr=1026,Ur=1027,_h=1028,vh=1029,wp=1030,Mh=1031,yh=1033,Qa=33776,ec=33777,tc=33778,nc=33779,lu=35840,uu=35841,hu=35842,fu=35843,du=36196,pu=37492,mu=37496,gu=37808,xu=37809,_u=37810,vu=37811,Mu=37812,yu=37813,Su=37814,wu=37815,bu=37816,Eu=37817,Tu=37818,Au=37819,Ru=37820,Cu=37821,ic=36492,Lu=36494,Pu=36495,bp=36283,Iu=36284,Du=36285,Nu=36286,Oo=2300,Fo=2301,qc=2302,nf=2400,sf=2401,rf=2402,C0=2500,L0=0,Ep=1,Uu=2,P0=3200,I0=3201,Tp=0,D0=1,cs="",Jt="srgb",Pn="srgb-linear",Ac="linear",It="srgb",Ws=7680,of=519,N0=512,U0=513,O0=514,Ap=515,F0=516,B0=517,k0=518,z0=519,Ou=35044,af="300 es",zi=2e3,uc=2001;class Vr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cf=1234567;const So=Math.PI/180,Or=180/Math.PI;function ti(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function Sh(i,e){return(i%e+e)%e}function H0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function G0(i,e,t){return i!==e?(t-i)/(e-i):0}function wo(i,e,t){return(1-t)*i+t*e}function V0(i,e,t,n){return wo(i,e,1-Math.exp(-t*n))}function W0(i,e=1){return e-Math.abs(Sh(i,e*2)-e)}function X0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function q0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Y0(i,e){return i+Math.random()*(e-i)}function K0(i){return i*(.5-Math.random())}function j0(i){i!==void 0&&(cf=i);let e=cf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Z0(i){return i*So}function J0(i){return i*Or}function Q0(i){return(i&i-1)===0&&i!==0}function eg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ng(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const dt={DEG2RAD:So,RAD2DEG:Or,generateUUID:ti,clamp:nn,euclideanModulo:Sh,mapLinear:H0,inverseLerp:G0,lerp:wo,damp:V0,pingpong:W0,smoothstep:X0,smootherstep:$0,randInt:q0,randFloat:Y0,randFloatSpread:K0,seededRandom:j0,degToRad:Z0,radToDeg:J0,isPowerOfTwo:Q0,ceilPowerOfTwo:eg,floorPowerOfTwo:tg,setQuaternionFromProperEuler:ng,normalize:Rt,denormalize:ui};class Me{constructor(e=0,t=0){Me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ht{constructor(e,t,n,s,r,o,a,c,l){ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],M=s[4],_=s[7],T=s[2],w=s[5],b=s[8];return r[0]=o*x+a*v+c*T,r[3]=o*m+a*M+c*w,r[6]=o*p+a*_+c*b,r[1]=l*x+h*v+u*T,r[4]=l*m+h*M+u*w,r[7]=l*p+h*_+u*b,r[2]=f*x+d*v+g*T,r[5]=f*m+d*M+g*w,r[8]=f*p+d*_+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yc=new ht;function Rp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ig(){const i=Bo("canvas");return i.style.display="block",i}const lf={};function po(i){i in lf||(lf[i]=!0,console.warn(i))}function sg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function rg(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function og(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const _t={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===It&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===It&&(i.r=br(i.r),i.g=br(i.g),i.b=br(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===cs?Ac:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const uf=[.64,.33,.3,.6,.15,.06],hf=[.2126,.7152,.0722],ff=[.3127,.329],df=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_t.define({[Pn]:{primaries:uf,whitePoint:ff,transfer:Ac,toXYZ:df,fromXYZ:pf,luminanceCoefficients:hf,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:uf,whitePoint:ff,transfer:It,toXYZ:df,fromXYZ:pf,luminanceCoefficients:hf,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}});let Xs;class ag{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xs===void 0&&(Xs=Bo("canvas")),Xs.width=e.width,Xs.height=e.height;const n=Xs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Bo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cg=0;class Cp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kc(s[o].image)):r.push(Kc(s[o]))}else r=Kc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ag.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lg=0;class rn extends Vr{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,n=ls,s=ls,r=$t,o=Zn,a=Jn,c=qi,l=rn.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=ti(),this.name="",this.source=new Cp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case ls:e.x=e.x<0?0:1;break;case lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case ls:e.y=e.y<0?0:1;break;case lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=pp;rn.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,n=0,s=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,_=(d+1)/2,T=(p+1)/2,w=(h+f)/4,b=(u+x)/4,A=(g+m)/4;return M>_&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=b/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=b/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ug extends Vr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Cp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ks extends ug{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Lp extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hg extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ii{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),w=Math.atan2(T,p*v);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}const _=a*v;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jc=new D,mf=new ii;class Dn{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),oa.subVectors(this.max,Zr),$s.subVectors(e.a,Zr),qs.subVectors(e.b,Zr),Ys.subVectors(e.c,Zr),Zi.subVectors(qs,$s),Ji.subVectors(Ys,qs),_s.subVectors($s,Ys);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-_s.z,_s.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,_s.z,0,-_s.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-_s.y,_s.x,0];return!Zc(t,$s,qs,Ys,oa)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,$s,qs,Ys,oa))?!1:(aa.crossVectors(Zi,Ji),t=[aa.x,aa.y,aa.z],Zc(t,$s,qs,Ys,oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Li=[new D,new D,new D,new D,new D,new D,new D,new D],oi=new D,ra=new Dn,$s=new D,qs=new D,Ys=new D,Zi=new D,Ji=new D,_s=new D,Zr=new D,oa=new D,aa=new D,vs=new D;function Zc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);const a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),c=e.dot(vs),l=t.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const fg=new Dn,Jr=new D,Jc=new D;class Ei{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);const t=Jr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(Jc)),this.expandByPoint(Jr.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pi=new D,Qc=new D,ca=new D,Qi=new D,el=new D,la=new D,tl=new D;class Ko{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qc.copy(e).add(t).multiplyScalar(.5),ca.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(Qc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ca),a=Qi.dot(this.direction),c=-Qi.dot(ca),l=Qi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qc).addScaledVector(ca,f),d}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);const n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){el.subVectors(t,e),la.subVectors(n,e),tl.crossVectors(el,la);let o=this.direction.dot(tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,e);const c=a*this.direction.dot(la.crossVectors(Qi,la));if(c<0)return null;const l=a*this.direction.dot(el.cross(Qi));if(l<0||c+l>o)return null;const h=-a*Qi.dot(tl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dg,e,pg)}lookAt(e,t,n){const s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),es.crossVectors(n,Bn),es.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),es.crossVectors(n,Bn)),es.normalize(),ua.crossVectors(Bn,es),s[0]=es.x,s[4]=ua.x,s[8]=Bn.x,s[1]=es.y,s[5]=ua.y,s[9]=Bn.y,s[2]=es.z,s[6]=ua.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],M=n[7],_=n[11],T=n[15],w=s[0],b=s[4],A=s[8],S=s[12],y=s[1],R=s[5],B=s[9],F=s[13],U=s[2],N=s[6],H=s[10],G=s[14],P=s[3],O=s[7],Q=s[11],K=s[15];return r[0]=o*w+a*y+c*U+l*P,r[4]=o*b+a*R+c*N+l*O,r[8]=o*A+a*B+c*H+l*Q,r[12]=o*S+a*F+c*G+l*K,r[1]=h*w+u*y+f*U+d*P,r[5]=h*b+u*R+f*N+d*O,r[9]=h*A+u*B+f*H+d*Q,r[13]=h*S+u*F+f*G+d*K,r[2]=g*w+x*y+m*U+p*P,r[6]=g*b+x*R+m*N+p*O,r[10]=g*A+x*B+m*H+p*Q,r[14]=g*S+x*F+m*G+p*K,r[3]=v*w+M*y+_*U+T*P,r[7]=v*b+M*R+_*N+T*O,r[11]=v*A+M*B+_*H+T*Q,r[15]=v*S+M*F+_*G+T*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,T=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,w=t*v+n*M+s*_+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=v*b,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*b,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*b,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*b,e[4]=M*b,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*b,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*b,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*b,e[8]=_*b,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*b,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*b,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*b,e[12]=T*b,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*b,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*b,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*b,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=c*l,M=c*h,_=c*u,T=n.x,w=n.y,b=n.z;return s[0]=(1-(x+p))*T,s[1]=(d+_)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+M)*b,s[9]=(m-v)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ks.set(s[0],s[1],s[2]).length();const o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ai.copy(this);const l=1/r,h=1/o,u=1/a;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=zi){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let d,g;if(a===zi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===uc)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zi){const c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h;let g,x;if(a===zi)g=(o+r)*u,x=-2*u;else if(a===uc)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ks=new D,ai=new He,dg=new D(0,0,0),pg=new D(1,1,1),es=new D,ua=new D,Bn=new D,gf=new He,xf=new ii;class bi{constructor(e=0,t=0,n=0,s=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xf.setFromEuler(this),this.setFromQuaternion(xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class wh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mg=0;const _f=new D,js=new ii,Ii=new He,ha=new D,Qr=new D,gg=new D,xg=new ii,vf=new D(1,0,0),Mf=new D(0,1,0),yf=new D(0,0,1),Sf={type:"added"},_g={type:"removed"},Zs={type:"childadded",child:null},nl={type:"childremoved",child:null};class Nt extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new D,t=new bi,n=new ii,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new ht}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(vf,e)}rotateY(e){return this.rotateOnAxis(Mf,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return _f.copy(e).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vf,e)}translateY(e){return this.translateOnAxis(Mf,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Qr,ha,this.up):Ii.lookAt(ha,Qr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Ii),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sf),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_g),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sf),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,xg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Nt.DEFAULT_UP=new D(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ci=new D,Di=new D,il=new D,Ni=new D,Js=new D,Qs=new D,wf=new D,sl=new D,rl=new D,ol=new D,al=new bt,cl=new bt,ll=new bt;class Kn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),Di.subVectors(n,t),il.subVectors(e,t);const o=ci.dot(ci),a=ci.dot(Di),c=ci.dot(il),l=Di.dot(Di),h=Di.dot(il),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return al.setScalar(0),cl.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),Di.subVectors(e,t),ci.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ci.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Kn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Js.subVectors(s,n),Qs.subVectors(r,n),sl.subVectors(e,n);const c=Js.dot(sl),l=Qs.dot(sl);if(c<=0&&l<=0)return t.copy(n);rl.subVectors(e,s);const h=Js.dot(rl),u=Qs.dot(rl);if(h>=0&&u<=h)return t.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Js,o);ol.subVectors(e,r);const d=Js.dot(ol),g=Qs.dot(ol);if(g>=0&&d<=g)return t.copy(r);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Qs,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return wf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(wf,a);const p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},fa={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Sh(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ul(o,r,e+1/3),this.g=ul(o,r,e),this.b=ul(o,r,e-1/3)}return _t.toWorkingColorSpace(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){const n=Pp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return _t.fromWorkingColorSpace(vn.copy(this),e),Math.round(nn(vn.r*255,0,255))*65536+Math.round(nn(vn.g*255,0,255))*256+Math.round(nn(vn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(vn.copy(this),t);const n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Jt){_t.fromWorkingColorSpace(vn.copy(this),e);const t=vn.r,n=vn.g,s=vn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(fa);const n=wo(ts.h,fa.h,t),s=wo(ts.s,fa.s,t),r=wo(ts.l,fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new Le;Le.NAMES=Pp;let vg=0;class pi extends Vr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=ti(),this.name="",this.blending=Sr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=Ql,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(n.blending=this.blending),this.side!==$i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ql&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==of&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bt extends pi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jt=new D,da=new Me;class en{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ou,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ou&&(e.usage=this.usage),e}}class Ip extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Dp extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class nt extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Mg=0;const Wn=new He,hl=new Nt,er=new D,kn=new Dn,eo=new Dn,ln=new D;class St extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rp(e)?Dp:Ip)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(kn.min,eo.min),kn.expandByPoint(ln),ln.addVectors(kn.max,eo.max),kn.expandByPoint(ln)):(kn.expandByPoint(eo.min),kn.expandByPoint(eo.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ln.fromBufferAttribute(a,l),c&&(er.fromBufferAttribute(e,l),ln.add(er)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new D,c[A]=new D;const l=new D,h=new D,u=new D,f=new Me,d=new Me,g=new Me,x=new D,m=new D;function p(A,S,y){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[A].add(x),a[S].add(x),a[y].add(x),c[A].add(m),c[S].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,S=v.length;A<S;++A){const y=v[A],R=y.start,B=y.count;for(let F=R,U=R+B;F<U;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const M=new D,_=new D,T=new D,w=new D;function b(A){T.fromBufferAttribute(s,A),w.copy(T);const S=a[A];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(w,S);const R=_.dot(c[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,R)}for(let A=0,S=v.length;A<S;++A){const y=v[A],R=y.start,B=y.count;for(let F=R,U=R+B;F<U;F+=3)b(e.getX(F+0)),b(e.getX(F+1)),b(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new en(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new St,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new He,Ms=new Ko,pa=new Ei,Ef=new D,ma=new D,ga=new D,xa=new D,fl=new D,_a=new D,Tf=new D,va=new D;class fe extends Nt{constructor(e=new St,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(fl.fromBufferAttribute(u,e),o?_a.addScaledVector(fl,h):_a.addScaledVector(fl.sub(t),h))}t.add(_a)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(pa.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(pa,Ef)===null||Ms.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(bf.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(bf),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=M;_<T;_+=3){const w=a.getX(_),b=a.getX(_+1),A=a.getX(_+2);s=Ma(this,p,e,n,l,h,u,w,b,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=Ma(this,o,e,n,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=M;_<T;_+=3){const w=_,b=_+1,A=_+2;s=Ma(this,p,e,n,l,h,u,w,b,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=m,M=m+1,_=m+2;s=Ma(this,o,e,n,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function yg(i,e,t,n,s,r,o,a){let c;if(e.side===hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===$i,a),c===null)return null;va.copy(a),va.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:i}}function Ma(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ma),i.getVertexPosition(c,ga),i.getVertexPosition(l,xa);const h=yg(i,e,t,n,ma,ga,xa,Tf);if(h){const u=new D;Kn.getBarycoord(Tf,ma,ga,xa,u),s&&(h.uv=Kn.getInterpolatedAttribute(s,a,c,l,u,new Me)),r&&(h.uv1=Kn.getInterpolatedAttribute(r,a,c,l,u,new Me)),o&&(h.normal=Kn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new D,materialIndex:0};Kn.getNormal(ma,ga,xa,f.normal),h.face=f,h.barycoord=u}return h}class Ce extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function g(x,m,p,v,M,_,T,w,b,A,S){const y=_/b,R=T/A,B=_/2,F=T/2,U=w/2,N=b+1,H=A+1;let G=0,P=0;const O=new D;for(let Q=0;Q<H;Q++){const K=Q*R-F;for(let X=0;X<N;X++){const W=X*y-B;O[x]=W*v,O[m]=K*M,O[p]=U,l.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=w>0?1:-1,h.push(O.x,O.y,O.z),u.push(X/b),u.push(1-Q/A),G+=1}}for(let Q=0;Q<A;Q++)for(let K=0;K<b;K++){const X=f+K+N*Q,W=f+K+N*(Q+1),I=f+(K+1)+N*(Q+1),z=f+(K+1)+N*Q;c.push(X,W,z),c.push(W,I,z),P+=6}a.addGroup(d,P,S),d+=P,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ce(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Fr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Tn(i){const e={};for(let t=0;t<i.length;t++){const n=Fr(i[t]);for(const s in n)e[s]=n[s]}return e}function Sg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Np(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const wg={clone:Fr,merge:Tn};var bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends pi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Up extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ns=new D,Af=new Me,Rf=new Me;class yn extends Up{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Af,Rf),t.subVectors(Rf,Af)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const tr=-90,nr=1;class Tg extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(tr,nr,e,t);s.layers=this.layers,this.add(s);const r=new yn(tr,nr,e,t);r.layers=this.layers,this.add(r);const o=new yn(tr,nr,e,t);o.layers=this.layers,this.add(o);const a=new yn(tr,nr,e,t);a.layers=this.layers,this.add(a);const c=new yn(tr,nr,e,t);c.layers=this.layers,this.add(c);const l=new yn(tr,nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===uc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Op extends rn{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ir,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ag extends ks{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Op(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ce(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:hs});r.uniforms.tEquirect.value=t;const o=new fe(s,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=$t),new Tg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const dl=new D,Rg=new D,Cg=new ht;class Ts{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=dl.subVectors(n,t).cross(Rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(dl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Cg.getNormalMatrix(e),s=this.coplanarPoint(dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ys=new Ei,ya=new D;class bh{constructor(e=new Ts,t=new Ts,n=new Ts,s=new Ts,r=new Ts,o=new Ts){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zi){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-d,_-p).normalize(),n[1].setComponents(c+r,f+l,m+d,_+p).normalize(),n[2].setComponents(c+o,f+h,m+g,_+v).normalize(),n[3].setComponents(c-o,f-h,m-g,_-v).normalize(),n[4].setComponents(c-a,f-u,m-x,_-M).normalize(),t===zi)n[5].setComponents(c+a,f+u,m+x,_+M).normalize();else if(t===uc)n[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lg(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Ti extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const v=p*f-o;for(let M=0;M<l;M++){const _=M*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const M=v+l*p,_=v+l*(p+1),T=v+1+l*(p+1),w=v+1+l*p;d.push(M,_,w),d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.width,e.height,e.widthSegments,e.heightSegments)}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fg=`#ifdef USE_AOMAP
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
#endif`,Bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kg=`#ifdef USE_BATCHING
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
#endif`,zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Xg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ex=`#define PI 3.141592653589793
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
} // validated`,tx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nx=`vec3 transformedNormal = objectNormal;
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
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_x=`#ifdef USE_GRADIENTMAP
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
}`,vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sx=`uniform bool receiveShadow;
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
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rx=`PhysicalMaterial material;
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
#endif`,Cx=`struct PhysicalMaterial {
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
}`,Lx=`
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zx=`#if defined( USE_POINTS_UV )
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
#endif`,Hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qx=`#ifdef USE_NORMALMAP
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
#endif`,e_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m_=`float getShadowMask() {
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
}`,g_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,__=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,M_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`#include <common>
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
}`,F_=`#if DEPTH_PACKING == 3200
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
}`,B_=`#define DISTANCE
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
}`,k_=`#define DISTANCE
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`uniform float scale;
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
}`,V_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,X_=`uniform vec3 diffuse;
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
}`,$_=`#define LAMBERT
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
}`,q_=`#define LAMBERT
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
}`,Y_=`#define MATCAP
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
}`,K_=`#define MATCAP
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
}`,j_=`#define NORMAL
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
}`,Z_=`#define NORMAL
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
}`,J_=`#define PHONG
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
}`,Q_=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,tv=`#define STANDARD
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
}`,nv=`#define TOON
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
}`,iv=`#define TOON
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
}`,sv=`uniform float size;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 color;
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
}`,cv=`uniform float rotation;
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
}`,lv=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Pg,alphahash_pars_fragment:Ig,alphamap_fragment:Dg,alphamap_pars_fragment:Ng,alphatest_fragment:Ug,alphatest_pars_fragment:Og,aomap_fragment:Fg,aomap_pars_fragment:Bg,batching_pars_vertex:kg,batching_vertex:zg,begin_vertex:Hg,beginnormal_vertex:Gg,bsdfs:Vg,iridescence_fragment:Wg,bumpmap_pars_fragment:Xg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:qg,clipping_planes_pars_vertex:Yg,clipping_planes_vertex:Kg,color_fragment:jg,color_pars_fragment:Zg,color_pars_vertex:Jg,color_vertex:Qg,common:ex,cube_uv_reflection_fragment:tx,defaultnormal_vertex:nx,displacementmap_pars_vertex:ix,displacementmap_vertex:sx,emissivemap_fragment:rx,emissivemap_pars_fragment:ox,colorspace_fragment:ax,colorspace_pars_fragment:cx,envmap_fragment:lx,envmap_common_pars_fragment:ux,envmap_pars_fragment:hx,envmap_pars_vertex:fx,envmap_physical_pars_fragment:wx,envmap_vertex:dx,fog_vertex:px,fog_pars_vertex:mx,fog_fragment:gx,fog_pars_fragment:xx,gradientmap_pars_fragment:_x,lightmap_pars_fragment:vx,lights_lambert_fragment:Mx,lights_lambert_pars_fragment:yx,lights_pars_begin:Sx,lights_toon_fragment:bx,lights_toon_pars_fragment:Ex,lights_phong_fragment:Tx,lights_phong_pars_fragment:Ax,lights_physical_fragment:Rx,lights_physical_pars_fragment:Cx,lights_fragment_begin:Lx,lights_fragment_maps:Px,lights_fragment_end:Ix,logdepthbuf_fragment:Dx,logdepthbuf_pars_fragment:Nx,logdepthbuf_pars_vertex:Ux,logdepthbuf_vertex:Ox,map_fragment:Fx,map_pars_fragment:Bx,map_particle_fragment:kx,map_particle_pars_fragment:zx,metalnessmap_fragment:Hx,metalnessmap_pars_fragment:Gx,morphinstance_vertex:Vx,morphcolor_vertex:Wx,morphnormal_vertex:Xx,morphtarget_pars_vertex:$x,morphtarget_vertex:qx,normal_fragment_begin:Yx,normal_fragment_maps:Kx,normal_pars_fragment:jx,normal_pars_vertex:Zx,normal_vertex:Jx,normalmap_pars_fragment:Qx,clearcoat_normal_fragment_begin:e_,clearcoat_normal_fragment_maps:t_,clearcoat_pars_fragment:n_,iridescence_pars_fragment:i_,opaque_fragment:s_,packing:r_,premultiplied_alpha_fragment:o_,project_vertex:a_,dithering_fragment:c_,dithering_pars_fragment:l_,roughnessmap_fragment:u_,roughnessmap_pars_fragment:h_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:d_,shadowmap_vertex:p_,shadowmask_pars_fragment:m_,skinbase_vertex:g_,skinning_pars_vertex:x_,skinning_vertex:__,skinnormal_vertex:v_,specularmap_fragment:M_,specularmap_pars_fragment:y_,tonemapping_fragment:S_,tonemapping_pars_fragment:w_,transmission_fragment:b_,transmission_pars_fragment:E_,uv_pars_fragment:T_,uv_pars_vertex:A_,uv_vertex:R_,worldpos_vertex:C_,background_vert:L_,background_frag:P_,backgroundCube_vert:I_,backgroundCube_frag:D_,cube_vert:N_,cube_frag:U_,depth_vert:O_,depth_frag:F_,distanceRGBA_vert:B_,distanceRGBA_frag:k_,equirect_vert:z_,equirect_frag:H_,linedashed_vert:G_,linedashed_frag:V_,meshbasic_vert:W_,meshbasic_frag:X_,meshlambert_vert:$_,meshlambert_frag:q_,meshmatcap_vert:Y_,meshmatcap_frag:K_,meshnormal_vert:j_,meshnormal_frag:Z_,meshphong_vert:J_,meshphong_frag:Q_,meshphysical_vert:ev,meshphysical_frag:tv,meshtoon_vert:nv,meshtoon_frag:iv,points_vert:sv,points_frag:rv,shadow_vert:ov,shadow_frag:av,sprite_vert:cv,sprite_frag:lv},Be={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},yi={basic:{uniforms:Tn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Tn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Le(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Tn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Tn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Tn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Le(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Tn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Tn([Be.points,Be.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Tn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Tn([Be.common,Be.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Tn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Tn([Be.sprite,Be.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:Tn([Be.common,Be.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:Tn([Be.lights,Be.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};yi.physical={uniforms:Tn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Sa={r:0,b:0,g:0},Ss=new bi,uv=new He;function hv(i,e,t,n,s,r,o){const a=new Le(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?t:e).get(M)),M}function x(v){let M=!1;const _=g(v);_===null?p(a,c):_&&_.isColor&&(p(_,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===Tc)?(h===void 0&&(h=new fe(new Ce(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Fr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ss.copy(M.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(Ss)),h.material.toneMapped=_t.getTransfer(_.colorSpace)!==It,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new fe(new Ti(2,2),new mi({name:"BackgroundMaterial",uniforms:Fr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==It,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,M){v.getRGB(Sa,Np(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m}}function fv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,R,B,F,U){let N=!1;const H=u(F,B,R);r!==H&&(r=H,l(r.object)),N=d(y,F,B,U),N&&g(y,F,B,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(y,R,B,F),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,R,B){const F=B.wireframe===!0;let U=n[y.id];U===void 0&&(U={},n[y.id]=U);let N=U[R.id];N===void 0&&(N={},U[R.id]=N);let H=N[F];return H===void 0&&(H=f(c()),N[F]=H),H}function f(y){const R=[],B=[],F=[];for(let U=0;U<t;U++)R[U]=0,B[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:F,object:y,attributes:{},index:null}}function d(y,R,B,F){const U=r.attributes,N=R.attributes;let H=0;const G=B.getAttributes();for(const P in G)if(G[P].location>=0){const Q=U[P];let K=N[P];if(K===void 0&&(P==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),P==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),Q===void 0||Q.attribute!==K||K&&Q.data!==K.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function g(y,R,B,F){const U={},N=R.attributes;let H=0;const G=B.getAttributes();for(const P in G)if(G[P].location>=0){let Q=N[P];Q===void 0&&(P==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),P==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));const K={};K.attribute=Q,Q&&Q.data&&(K.data=Q.data),U[P]=K,H++}r.attributes=U,r.attributesNum=H,r.index=F}function x(){const y=r.newAttributes;for(let R=0,B=y.length;R<B;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){const B=r.newAttributes,F=r.enabledAttributes,U=r.attributeDivisors;B[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),U[y]!==R&&(i.vertexAttribDivisor(y,R),U[y]=R)}function v(){const y=r.newAttributes,R=r.enabledAttributes;for(let B=0,F=R.length;B<F;B++)R[B]!==y[B]&&(i.disableVertexAttribArray(B),R[B]=0)}function M(y,R,B,F,U,N,H){H===!0?i.vertexAttribIPointer(y,R,B,U,N):i.vertexAttribPointer(y,R,B,F,U,N)}function _(y,R,B,F){x();const U=F.attributes,N=B.getAttributes(),H=R.defaultAttributeValues;for(const G in N){const P=N[G];if(P.location>=0){let O=U[G];if(O===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(O=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(O=y.instanceColor)),O!==void 0){const Q=O.normalized,K=O.itemSize,X=e.get(O);if(X===void 0)continue;const W=X.buffer,I=X.type,z=X.bytesPerElement,$=I===i.INT||I===i.UNSIGNED_INT||O.gpuType===mh;if(O.isInterleavedBufferAttribute){const j=O.data,oe=j.stride,le=O.offset;if(j.isInstancedInterleavedBuffer){for(let ye=0;ye<P.locationSize;ye++)p(P.location+ye,j.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ye=0;ye<P.locationSize;ye++)m(P.location+ye);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ye=0;ye<P.locationSize;ye++)M(P.location+ye,K/P.locationSize,I,Q,oe*z,(le+K/P.locationSize*ye)*z,$)}else{if(O.isInstancedBufferAttribute){for(let j=0;j<P.locationSize;j++)p(P.location+j,O.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let j=0;j<P.locationSize;j++)m(P.location+j);i.bindBuffer(i.ARRAY_BUFFER,W);for(let j=0;j<P.locationSize;j++)M(P.location+j,K/P.locationSize,I,Q,K*z,K/P.locationSize*j*z,$)}}else if(H!==void 0){const Q=H[G];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(P.location,Q);break;case 3:i.vertexAttrib3fv(P.location,Q);break;case 4:i.vertexAttrib4fv(P.location,Q);break;default:i.vertexAttrib1fv(P.location,Q)}}}}v()}function T(){A();for(const y in n){const R=n[y];for(const B in R){const F=R[B];for(const U in F)h(F[U].object),delete F[U];delete R[B]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const B in R){const F=R[B];for(const U in F)h(F[U].object),delete F[U];delete R[B]}delete n[y.id]}function b(y){for(const R in n){const B=n[R];if(B[y.id]===void 0)continue;const F=B[y.id];for(const U in F)h(F[U].object),delete F[U];delete B[y.id]}}function A(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function dv(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function pv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Jn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===Yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==qi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==di&&!A)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:w}}function mv(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Ts,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,M=v*4;let _=p.clippingState||null;c.value=_,_=h(g,f,M,d);for(let T=0;T!==M;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function gv(i){let e=new WeakMap;function t(o,a){return a===au?o.mapping=Ir:a===cu&&(o.mapping=Dr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===au||a===cu)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Ag(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Eh extends Up{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const gr=4,Cf=[.125,.215,.35,.446,.526,.582],Ls=20,pl=new Eh,Lf=new Le;let ml=null,gl=0,xl=0,_l=!1;const As=(1+Math.sqrt(5))/2,ir=1/As,Pf=[new D(-As,ir,0),new D(As,ir,0),new D(-ir,0,As),new D(ir,0,As),new D(0,As,-ir),new D(0,As,ir),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Fu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ml,gl,xl),this._renderer.xr.enabled=_l,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ir||e.mapping===Dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Yo,format:Jn,colorSpace:Pn,depthBuffer:!1},s=If(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xv(r)),this._blurMaterial=_v(r,e,t)}return s}_compileMaterial(e){const t=new fe(this._lodPlanes[0],e);this._renderer.compile(t,pl)}_sceneToCubeUV(e,t,n,s){const a=new yn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Lf),h.toneMapping=fs,h.autoClear=!1;const d=new Bt({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new fe(new Ce,d);let x=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(Lf),x=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const M=this._cubeSize;wa(s,v*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ir||e.mapping===Dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;wa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,pl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pf[(s-r-1)%Pf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new fe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ls-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ls;m>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ls}`);const p=[];let v=0;for(let b=0;b<Ls;++b){const A=b/x,S=Math.exp(-A*A/2);p.push(S),b===0?v+=S:b<m&&(v+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const _=this._sizeLods[s],T=3*_*(s>M-gr?s-M+gr:0),w=4*(this._cubeSize-_);wa(t,T,w,3*_,2*_),c.setRenderTarget(t),c.render(u,pl)}}function xv(i){const e=[],t=[],n=[];let s=i;const r=i-gr+1+Cf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-gr?c=Cf[o-i+gr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),M=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){const b=w%3*2/3-1,A=w>2?0:-1,S=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];v.set(S,x*g*w),M.set(f,m*g*w);const y=[w,w,w,w,w,w];_.set(y,p*g*w)}const T=new St;T.setAttribute("position",new en(v,x)),T.setAttribute("uv",new en(M,m)),T.setAttribute("faceIndex",new en(_,p)),e.push(T),s>gr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function If(i,e,t){const n=new ks(i,e,t);return n.texture.mapping=Tc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _v(i,e,t){const n=new Float32Array(Ls),s=new D(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Th(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Df(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Nf(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function vv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===au||c===cu,h=c===Ir||c===Dr;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Fu(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Fu(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Mv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yv(i,e,t,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const v=d.array;x=d.version;for(let M=0,_=v.length;M<_;M+=3){const T=v[M+0],w=v[M+1],b=v[M+2];f.push(T,w,w,b,b,T)}}else if(g!==void 0){const v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const T=M+0,w=M+1,b=M+2;f.push(T,w,w,b,b,T)}}else return;const m=new(Rp(f)?Dp:Ip)(f,1);m.version=x;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Sv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bv(i,e,t){const n=new WeakMap,s=new bt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let T=a.attributes.position.count*_,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const b=new Float32Array(T*w*4*u),A=new Lp(b,T,w,u);A.type=di,A.needsUpdate=!0;const S=_*4;for(let R=0;R<u;R++){const B=p[R],F=v[R],U=M[R],N=T*w*4*R;for(let H=0;H<B.count;H++){const G=H*S;g===!0&&(s.fromBufferAttribute(B,H),b[N+G+0]=s.x,b[N+G+1]=s.y,b[N+G+2]=s.z,b[N+G+3]=0),x===!0&&(s.fromBufferAttribute(F,H),b[N+G+4]=s.x,b[N+G+5]=s.y,b[N+G+6]=s.z,b[N+G+7]=0),m===!0&&(s.fromBufferAttribute(U,H),b[N+G+8]=s.x,b[N+G+9]=s.y,b[N+G+10]=s.z,b[N+G+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Me(T,w)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ev(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class Bp extends rn{constructor(e,t,n,s,r,o,a,c,l,h=wr){if(h!==wr&&h!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wr&&(n=Bs),n===void 0&&h===Ur&&(n=Nr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Cn,this.minFilter=c!==void 0?c:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const kp=new rn,Uf=new Bp(1,1),zp=new Lp,Hp=new hg,Gp=new Op,Of=[],Ff=[],Bf=new Float32Array(16),kf=new Float32Array(9),zf=new Float32Array(4);function Wr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Of[s];if(r===void 0&&(r=new Float32Array(s),Of[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rc(i,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Av(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Rv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function Cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Lv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),cn(t,n)}}function Pv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),cn(t,n)}}function Iv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),cn(t,n)}}function Dv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Nv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function Uv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function Ov(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function Fv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function kv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function zv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function Hv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uf.compareFunction=Ap,r=Uf):r=kp,t.setTexture2D(e||r,s)}function Gv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hp,s)}function Vv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Gp,s)}function Wv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zp,s)}function Xv(i){switch(i){case 5126:return Tv;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Lv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Dv;case 35667:case 35671:return Nv;case 35668:case 35672:return Uv;case 35669:case 35673:return Ov;case 5125:return Fv;case 36294:return Bv;case 36295:return kv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Wv}}function $v(i,e){i.uniform1fv(this.addr,e)}function qv(i,e){const t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function Yv(i,e){const t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function Kv(i,e){const t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function jv(i,e){const t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zv(i,e){const t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jv(i,e){const t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qv(i,e){i.uniform1iv(this.addr,e)}function eM(i,e){i.uniform2iv(this.addr,e)}function tM(i,e){i.uniform3iv(this.addr,e)}function nM(i,e){i.uniform4iv(this.addr,e)}function iM(i,e){i.uniform1uiv(this.addr,e)}function sM(i,e){i.uniform2uiv(this.addr,e)}function rM(i,e){i.uniform3uiv(this.addr,e)}function oM(i,e){i.uniform4uiv(this.addr,e)}function aM(i,e,t){const n=this.cache,s=e.length,r=Rc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||kp,r[o])}function cM(i,e,t){const n=this.cache,s=e.length,r=Rc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hp,r[o])}function lM(i,e,t){const n=this.cache,s=e.length,r=Rc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Gp,r[o])}function uM(i,e,t){const n=this.cache,s=e.length,r=Rc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zp,r[o])}function hM(i){switch(i){case 5126:return $v;case 35664:return qv;case 35665:return Yv;case 35666:return Kv;case 35674:return jv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return Qv;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return uM}}class fM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xv(t.type)}}class dM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hM(t.type)}}class pM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const vl=/(\w+)(\])?(\[|\.)?/g;function Hf(i,e){i.seq.push(e),i.map[e.id]=e}function mM(i,e,t){const n=i.name,s=n.length;for(vl.lastIndex=0;;){const r=vl.exec(n),o=vl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hf(t,l===void 0?new fM(a,i,e):new dM(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new pM(a),Hf(t,u)),t=u}}}class sc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);mM(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Gf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const gM=37297;let xM=0;function _M(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Vf=new ht;function vM(i){_t._getMatrix(Vf,_t.workingColorSpace,i);const e=`mat3( ${Vf.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Ac:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+_M(i.getShaderSource(e),o)}else return s}function MM(i,e){const t=vM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yM(i,e){let t;switch(e){case S0:t="Linear";break;case w0:t="Reinhard";break;case b0:t="Cineon";break;case dp:t="ACESFilmic";break;case T0:t="AgX";break;case A0:t="Neutral";break;case E0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ba=new D;function SM(){_t.getLuminanceCoefficients(ba);const i=ba.x.toFixed(4),e=ba.y.toFixed(4),t=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function bM(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function EM(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function mo(i){return i!==""}function Xf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $f(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const TM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(i){return i.replace(TM,RM)}const AM=new Map;function RM(i,e){let t=ft[e];if(t===void 0){const n=AM.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bu(t)}const CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(CM,LM)}function LM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function PM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function IM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ir:case Dr:e="ENVMAP_TYPE_CUBE";break;case Tc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function DM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Dr:e="ENVMAP_MODE_REFRACTION";break}return e}function NM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fp:e="ENVMAP_BLENDING_MULTIPLY";break;case M0:e="ENVMAP_BLENDING_MIX";break;case y0:e="ENVMAP_BLENDING_ADD";break}return e}function UM(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function OM(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=PM(t),l=IM(t),h=DM(t),u=NM(t),f=UM(t),d=wM(t),g=bM(r),x=s.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(m=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fs?"#define TONE_MAPPING":"",t.toneMapping!==fs?ft.tonemapping_pars_fragment:"",t.toneMapping!==fs?yM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,MM("linearToOutputTexel",t.outputColorSpace),SM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),o=Bu(o),o=Xf(o,t),o=$f(o,t),a=Bu(a),a=Xf(a,t),a=$f(a,t),o=qf(o),a=qf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=v+m+o,_=v+p+a,T=Gf(s,s.VERTEX_SHADER,M),w=Gf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(R){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(T).trim(),U=s.getShaderInfoLog(w).trim();let N=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,w);else{const G=Wf(s,T,"vertex"),P=Wf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+G+`
`+P)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(F===""||U==="")&&(H=!1);H&&(R.diagnostics={runnable:N,programLog:B,vertexShader:{log:F,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(T),s.deleteShader(w),A=new sc(s,x),S=EM(s,x)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,gM)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}let FM=0;class BM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new kM(e),t.set(e,n)),n}}class kM{constructor(e){this.id=FM++,this.code=e,this.usedTimes=0}}function zM(i,e,t,n,s,r,o){const a=new wh,c=new BM,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,R,B,F){const U=B.fog,N=F.geometry,H=S.isMeshStandardMaterial?B.environment:null,G=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),P=G&&G.mapping===Tc?G.image.height:null,O=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,K=Q!==void 0?Q.length:0;let X=0;N.morphAttributes.position!==void 0&&(X=1),N.morphAttributes.normal!==void 0&&(X=2),N.morphAttributes.color!==void 0&&(X=3);let W,I,z,$;if(O){const Mt=yi[O];W=Mt.vertexShader,I=Mt.fragmentShader}else W=S.vertexShader,I=S.fragmentShader,c.update(S),z=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);const j=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),le=F.isInstancedMesh===!0,ye=F.isBatchedMesh===!0,Ne=!!S.map,ce=!!S.matcap,ge=!!G,k=!!S.aoMap,We=!!S.lightMap,_e=!!S.bumpMap,Fe=!!S.normalMap,Re=!!S.displacementMap,Xe=!!S.emissiveMap,be=!!S.metalnessMap,C=!!S.roughnessMap,E=S.anisotropy>0,ee=S.clearcoat>0,de=S.dispersion>0,me=S.iridescence>0,q=S.sheen>0,ne=S.transmission>0,pe=E&&!!S.anisotropyMap,ue=ee&&!!S.clearcoatMap,we=ee&&!!S.clearcoatNormalMap,ae=ee&&!!S.clearcoatRoughnessMap,ve=me&&!!S.iridescenceMap,Ue=me&&!!S.iridescenceThicknessMap,qe=q&&!!S.sheenColorMap,Ee=q&&!!S.sheenRoughnessMap,Qe=!!S.specularMap,it=!!S.specularColorMap,lt=!!S.specularIntensityMap,Y=ne&&!!S.transmissionMap,Pe=ne&&!!S.thicknessMap,he=!!S.gradientMap,xe=!!S.alphaMap,Oe=S.alphaTest>0,De=!!S.alphaHash,et=!!S.extensions;let Ut=fs;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ut=i.toneMapping);const qt={shaderID:O,shaderType:S.type,shaderName:S.name,vertexShader:W,fragmentShader:I,defines:S.defines,customVertexShaderID:z,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ye,batchingColor:ye&&F._colorsTexture!==null,instancing:le,instancingColor:le&&F.instanceColor!==null,instancingMorph:le&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Pn,alphaToCoverage:!!S.alphaToCoverage,map:Ne,matcap:ce,envMap:ge,envMapMode:ge&&G.mapping,envMapCubeUVHeight:P,aoMap:k,lightMap:We,bumpMap:_e,normalMap:Fe,displacementMap:f&&Re,emissiveMap:Xe,normalMapObjectSpace:Fe&&S.normalMapType===D0,normalMapTangentSpace:Fe&&S.normalMapType===Tp,metalnessMap:be,roughnessMap:C,anisotropy:E,anisotropyMap:pe,clearcoat:ee,clearcoatMap:ue,clearcoatNormalMap:we,clearcoatRoughnessMap:ae,dispersion:de,iridescence:me,iridescenceMap:ve,iridescenceThicknessMap:Ue,sheen:q,sheenColorMap:qe,sheenRoughnessMap:Ee,specularMap:Qe,specularColorMap:it,specularIntensityMap:lt,transmission:ne,transmissionMap:Y,thicknessMap:Pe,gradientMap:he,opaque:S.transparent===!1&&S.blending===Sr&&S.alphaToCoverage===!1,alphaMap:xe,alphaTest:Oe,alphaHash:De,combine:S.combine,mapUv:Ne&&x(S.map.channel),aoMapUv:k&&x(S.aoMap.channel),lightMapUv:We&&x(S.lightMap.channel),bumpMapUv:_e&&x(S.bumpMap.channel),normalMapUv:Fe&&x(S.normalMap.channel),displacementMapUv:Re&&x(S.displacementMap.channel),emissiveMapUv:Xe&&x(S.emissiveMap.channel),metalnessMapUv:be&&x(S.metalnessMap.channel),roughnessMapUv:C&&x(S.roughnessMap.channel),anisotropyMapUv:pe&&x(S.anisotropyMap.channel),clearcoatMapUv:ue&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:we&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&x(S.sheenRoughnessMap.channel),specularMapUv:Qe&&x(S.specularMap.channel),specularColorMapUv:it&&x(S.specularColorMap.channel),specularIntensityMapUv:lt&&x(S.specularIntensityMap.channel),transmissionMapUv:Y&&x(S.transmissionMap.channel),thicknessMapUv:Pe&&x(S.thicknessMap.channel),alphaMapUv:xe&&x(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Fe||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Ne||xe),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:oe,skinning:F.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:X,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:Ne&&S.map.isVideoTexture===!0&&_t.getTransfer(S.map.colorSpace)===It,decodeVideoTextureEmissive:Xe&&S.emissiveMap.isVideoTexture===!0&&_t.getTransfer(S.emissiveMap.colorSpace)===It,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===sn,flipSided:S.side===hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:et&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&S.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)y.push(R),y.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(v(y,S),M(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function v(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const y=g[S.type];let R;if(y){const B=yi[y];R=wg.clone(B.uniforms)}else R=S.uniforms;return R}function T(S,y){let R;for(let B=0,F=h.length;B<F;B++){const U=h[B];if(U.cacheKey===y){R=U,++R.usedTimes;break}}return R===void 0&&(R=new OM(i,y,S,r),h.push(R)),R}function w(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function b(S){c.remove(S)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:b,programs:h,dispose:A}}function HM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function GM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||GM),n.length>1&&n.sort(f||Kf),s.length>1&&s.sort(f||Kf)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function VM(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new jf,i.set(n,[o])):s>=r.length?(o=new jf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function WM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Le};break;case"SpotLight":t={position:new D,direction:new D,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function XM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let $M=0;function qM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function YM(i){const e=new WM,t=XM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new He,o=new He;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,M=0,_=0,T=0,w=0,b=0;l.sort(qM);for(let S=0,y=l.length;S<y;S++){const R=l[S],B=R.color,F=R.intensity,U=R.distance,N=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=B.r*F,u+=B.g*F,f+=B.b*F;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],F);b++}else if(R.isDirectionalLight){const H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const G=R.shadow,P=t.get(R);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize=G.mapSize,n.directionalShadow[d]=P,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=H,d++}else if(R.isSpotLight){const H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(B).multiplyScalar(F),H.distance=U,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[x]=H;const G=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,G.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[x]=G.matrix,R.castShadow){const P=t.get(R);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize=G.mapSize,n.spotShadow[x]=P,n.spotShadowMap[x]=N,_++}x++}else if(R.isRectAreaLight){const H=e.get(R);H.color.copy(B).multiplyScalar(F),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=H,m++}else if(R.isPointLight){const H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){const G=R.shadow,P=t.get(R);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize=G.mapSize,P.shadowCameraNear=G.camera.near,P.shadowCameraFar=G.camera.far,n.pointShadow[g]=P,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=H,g++}else if(R.isHemisphereLight){const H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(F),H.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==v||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==T||A.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=v,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=T,A.numLightProbes=b,n.version=$M++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const M=l[p];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Zf(i){const e=new YM(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function KM(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Zf(i),e.set(s,[a])):r>=o.length?(a=new Zf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class jM extends pi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ZM extends pi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const JM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QM=`uniform sampler2D shadow_pass;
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
}`;function e1(i,e,t){let n=new bh;const s=new Me,r=new Me,o=new bt,a=new jM({depthPacking:I0}),c=new ZM,l={},h=t.maxTextureSize,u={[$i]:hn,[hn]:$i,[sn]:sn},f=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:JM,fragmentShader:QM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new St;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new fe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ph;let p=this.type;this.render=function(w,b,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),B=i.state;B.setBlending(hs),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const F=p!==Oi&&this.type===Oi,U=p===Oi&&this.type!==Oi;for(let N=0,H=w.length;N<H;N++){const G=w[N],P=G.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);const O=P.getFrameExtents();if(s.multiply(O),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,P.mapSize.y=r.y)),P.map===null||F===!0||U===!0){const K=this.type!==Oi?{minFilter:Cn,magFilter:Cn}:{};P.map!==null&&P.map.dispose(),P.map=new ks(s.x,s.y,K),P.map.texture.name=G.name+".shadowMap",P.camera.updateProjectionMatrix()}i.setRenderTarget(P.map),i.clear();const Q=P.getViewportCount();for(let K=0;K<Q;K++){const X=P.getViewport(K);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),B.viewport(o),P.updateMatrices(G,K),n=P.getFrustum(),_(b,A,P.camera,G,this.type)}P.isPointLightShadow!==!0&&this.type===Oi&&v(P,A),P.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,R)};function v(w,b){const A=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ks(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,A,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,A,d,x,null)}function M(w,b,A,S){let y=null;const R=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)y=R;else if(y=A.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const B=y.uuid,F=b.uuid;let U=l[B];U===void 0&&(U={},l[B]=U);let N=U[F];N===void 0&&(N=y.clone(),U[F]=N,b.addEventListener("dispose",T)),y=N}if(y.visible=b.visible,y.wireframe=b.wireframe,S===Oi?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:u[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=i.properties.get(y);B.light=A}return y}function _(w,b,A,S,y){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Oi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);const F=e.update(w),U=w.material;if(Array.isArray(U)){const N=F.groups;for(let H=0,G=N.length;H<G;H++){const P=N[H],O=U[P.materialIndex];if(O&&O.visible){const Q=M(w,O,S,y);w.onBeforeShadow(i,w,b,A,F,Q,P),i.renderBufferDirect(A,null,F,Q,w,P),w.onAfterShadow(i,w,b,A,F,Q,P)}}}else if(U.visible){const N=M(w,U,S,y);w.onBeforeShadow(i,w,b,A,F,N,null),i.renderBufferDirect(A,null,F,N,w,null),w.onAfterShadow(i,w,b,A,F,N,null)}}const B=w.children;for(let F=0,U=B.length;F<U;F++)_(B[F],b,A,S,y)}function T(w){w.target.removeEventListener("dispose",T);for(const A in l){const S=l[A],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const t1={[eu]:tu,[nu]:ru,[iu]:ou,[Pr]:su,[tu]:eu,[ru]:nu,[ou]:iu,[su]:Pr};function n1(i,e){function t(){let Y=!1;const Pe=new bt;let he=null;const xe=new bt(0,0,0,0);return{setMask:function(Oe){he!==Oe&&!Y&&(i.colorMask(Oe,Oe,Oe,Oe),he=Oe)},setLocked:function(Oe){Y=Oe},setClear:function(Oe,De,et,Ut,qt){qt===!0&&(Oe*=Ut,De*=Ut,et*=Ut),Pe.set(Oe,De,et,Ut),xe.equals(Pe)===!1&&(i.clearColor(Oe,De,et,Ut),xe.copy(Pe))},reset:function(){Y=!1,he=null,xe.set(-1,0,0,0)}}}function n(){let Y=!1,Pe=!1,he=null,xe=null,Oe=null;return{setReversed:function(De){if(Pe!==De){const et=e.get("EXT_clip_control");Pe?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const Ut=Oe;Oe=null,this.setClear(Ut)}Pe=De},getReversed:function(){return Pe},setTest:function(De){De?j(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(De){he!==De&&!Y&&(i.depthMask(De),he=De)},setFunc:function(De){if(Pe&&(De=t1[De]),xe!==De){switch(De){case eu:i.depthFunc(i.NEVER);break;case tu:i.depthFunc(i.ALWAYS);break;case nu:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case iu:i.depthFunc(i.EQUAL);break;case su:i.depthFunc(i.GEQUAL);break;case ru:i.depthFunc(i.GREATER);break;case ou:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=De}},setLocked:function(De){Y=De},setClear:function(De){Oe!==De&&(Pe&&(De=1-De),i.clearDepth(De),Oe=De)},reset:function(){Y=!1,he=null,xe=null,Oe=null,Pe=!1}}}function s(){let Y=!1,Pe=null,he=null,xe=null,Oe=null,De=null,et=null,Ut=null,qt=null;return{setTest:function(Mt){Y||(Mt?j(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Mt){Pe!==Mt&&!Y&&(i.stencilMask(Mt),Pe=Mt)},setFunc:function(Mt,rt,Ge){(he!==Mt||xe!==rt||Oe!==Ge)&&(i.stencilFunc(Mt,rt,Ge),he=Mt,xe=rt,Oe=Ge)},setOp:function(Mt,rt,Ge){(De!==Mt||et!==rt||Ut!==Ge)&&(i.stencilOp(Mt,rt,Ge),De=Mt,et=rt,Ut=Ge)},setLocked:function(Mt){Y=Mt},setClear:function(Mt){qt!==Mt&&(i.clearStencil(Mt),qt=Mt)},reset:function(){Y=!1,Pe=null,he=null,xe=null,Oe=null,De=null,et=null,Ut=null,qt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,T=null,w=null,b=new Le(0,0,0),A=0,S=!1,y=null,R=null,B=null,F=null,U=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,G=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(P)[1]),H=G>=1):P.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),H=G>=2);let O=null,Q={};const K=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),W=new bt().fromArray(K),I=new bt().fromArray(X);function z(Y,Pe,he,xe){const Oe=new Uint8Array(4),De=i.createTexture();i.bindTexture(Y,De),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<he;et++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Pe,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(Pe+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return De}const $={};$[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Pr),_e(!1),Fe(Jh),j(i.CULL_FACE),k(hs);function j(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function oe(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function le(Y,Pe){return u[Y]!==Pe?(i.bindFramebuffer(Y,Pe),u[Y]=Pe,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Pe),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Pe),!0):!1}function ye(Y,Pe){let he=d,xe=!1;if(Y){he=f.get(Pe),he===void 0&&(he=[],f.set(Pe,he));const Oe=Y.textures;if(he.length!==Oe.length||he[0]!==i.COLOR_ATTACHMENT0){for(let De=0,et=Oe.length;De<et;De++)he[De]=i.COLOR_ATTACHMENT0+De;he.length=Oe.length,xe=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,xe=!0);xe&&i.drawBuffers(he)}function Ne(Y){return g!==Y?(i.useProgram(Y),g=Y,!0):!1}const ce={[Cs]:i.FUNC_ADD,[i0]:i.FUNC_SUBTRACT,[s0]:i.FUNC_REVERSE_SUBTRACT};ce[r0]=i.MIN,ce[o0]=i.MAX;const ge={[a0]:i.ZERO,[c0]:i.ONE,[l0]:i.SRC_COLOR,[Jl]:i.SRC_ALPHA,[m0]:i.SRC_ALPHA_SATURATE,[d0]:i.DST_COLOR,[h0]:i.DST_ALPHA,[u0]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[p0]:i.ONE_MINUS_DST_COLOR,[f0]:i.ONE_MINUS_DST_ALPHA,[g0]:i.CONSTANT_COLOR,[x0]:i.ONE_MINUS_CONSTANT_COLOR,[_0]:i.CONSTANT_ALPHA,[v0]:i.ONE_MINUS_CONSTANT_ALPHA};function k(Y,Pe,he,xe,Oe,De,et,Ut,qt,Mt){if(Y===hs){x===!0&&(oe(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),Y!==n0){if(Y!==m||Mt!==S){if((p!==Cs||_!==Cs)&&(i.blendEquation(i.FUNC_ADD),p=Cs,_=Cs),Mt)switch(Y){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ef:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ef:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,M=null,T=null,w=null,b.set(0,0,0),A=0,m=Y,S=Mt}return}Oe=Oe||Pe,De=De||he,et=et||xe,(Pe!==p||Oe!==_)&&(i.blendEquationSeparate(ce[Pe],ce[Oe]),p=Pe,_=Oe),(he!==v||xe!==M||De!==T||et!==w)&&(i.blendFuncSeparate(ge[he],ge[xe],ge[De],ge[et]),v=he,M=xe,T=De,w=et),(Ut.equals(b)===!1||qt!==A)&&(i.blendColor(Ut.r,Ut.g,Ut.b,qt),b.copy(Ut),A=qt),m=Y,S=!1}function We(Y,Pe){Y.side===sn?oe(i.CULL_FACE):j(i.CULL_FACE);let he=Y.side===hn;Pe&&(he=!he),_e(he),Y.blending===Sr&&Y.transparent===!1?k(hs):k(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const xe=Y.stencilWrite;a.setTest(xe),xe&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Xe(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(Y){y!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),y=Y)}function Fe(Y){Y!==e0?(j(i.CULL_FACE),Y!==R&&(Y===Jh?i.cullFace(i.BACK):Y===t0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),R=Y}function Re(Y){Y!==B&&(H&&i.lineWidth(Y),B=Y)}function Xe(Y,Pe,he){Y?(j(i.POLYGON_OFFSET_FILL),(F!==Pe||U!==he)&&(i.polygonOffset(Pe,he),F=Pe,U=he)):oe(i.POLYGON_OFFSET_FILL)}function be(Y){Y?j(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function C(Y){Y===void 0&&(Y=i.TEXTURE0+N-1),O!==Y&&(i.activeTexture(Y),O=Y)}function E(Y,Pe,he){he===void 0&&(O===null?he=i.TEXTURE0+N-1:he=O);let xe=Q[he];xe===void 0&&(xe={type:void 0,texture:void 0},Q[he]=xe),(xe.type!==Y||xe.texture!==Pe)&&(O!==he&&(i.activeTexture(he),O=he),i.bindTexture(Y,Pe||$[Y]),xe.type=Y,xe.texture=Pe)}function ee(){const Y=Q[O];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function de(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ne(){try{i.texSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ue(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{i.texStorage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ae(){try{i.texStorage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qe(Y){W.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),W.copy(Y))}function Ee(Y){I.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),I.copy(Y))}function Qe(Y,Pe){let he=l.get(Pe);he===void 0&&(he=new WeakMap,l.set(Pe,he));let xe=he.get(Y);xe===void 0&&(xe=i.getUniformBlockIndex(Pe,Y.name),he.set(Y,xe))}function it(Y,Pe){const xe=l.get(Pe).get(Y);c.get(Pe)!==xe&&(i.uniformBlockBinding(Pe,xe,Y.__bindingPointIndex),c.set(Pe,xe))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,Q={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,T=null,w=null,b=new Le(0,0,0),A=0,S=!1,y=null,R=null,B=null,F=null,U=null,W.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:oe,bindFramebuffer:le,drawBuffers:ye,useProgram:Ne,setBlending:k,setMaterial:We,setFlipSided:_e,setCullFace:Fe,setLineWidth:Re,setPolygonOffset:Xe,setScissorTest:be,activeTexture:C,bindTexture:E,unbindTexture:ee,compressedTexImage2D:de,compressedTexImage3D:me,texImage2D:ve,texImage3D:Ue,updateUBOMapping:Qe,uniformBlockBinding:it,texStorage2D:we,texStorage3D:ae,texSubImage2D:q,texSubImage3D:ne,compressedTexSubImage2D:pe,compressedTexSubImage3D:ue,scissor:qe,viewport:Ee,reset:lt}}function Jf(i,e,t,n){const s=i1(n);switch(t){case vp:return i*e;case yp:return i*e;case Sp:return i*e*2;case _h:return i*e/s.components*s.byteLength;case vh:return i*e/s.components*s.byteLength;case wp:return i*e*2/s.components*s.byteLength;case Mh:return i*e*2/s.components*s.byteLength;case Mp:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case yh:return i*e*4/s.components*s.byteLength;case Qa:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uu:case fu:return Math.max(i,16)*Math.max(e,8)/4;case lu:case hu:return Math.max(i,8)*Math.max(e,8)/2;case du:case pu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _u:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Su:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Au:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ru:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ic:case Lu:case Pu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bp:case Iu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Du:case Nu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i1(i){switch(i){case qi:case gp:return{byteLength:1,components:1};case Uo:case xp:case Yo:return{byteLength:2,components:1};case gh:case xh:return{byteLength:2,components:4};case Bs:case mh:case di:return{byteLength:4,components:1};case _p:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function s1(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return d?new OffscreenCanvas(C,E):Bo("canvas")}function x(C,E,ee){let de=1;const me=be(C);if((me.width>ee||me.height>ee)&&(de=ee/Math.max(me.width,me.height)),de<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor(de*me.width),ne=Math.floor(de*me.height);u===void 0&&(u=g(q,ne));const pe=E?g(q,ne):u;return pe.width=q,pe.height=ne,pe.getContext("2d").drawImage(C,0,0,q,ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+q+"x"+ne+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,E,ee,de,me=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=E;if(E===i.RED&&(ee===i.FLOAT&&(q=i.R32F),ee===i.HALF_FLOAT&&(q=i.R16F),ee===i.UNSIGNED_BYTE&&(q=i.R8)),E===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(q=i.R8UI),ee===i.UNSIGNED_SHORT&&(q=i.R16UI),ee===i.UNSIGNED_INT&&(q=i.R32UI),ee===i.BYTE&&(q=i.R8I),ee===i.SHORT&&(q=i.R16I),ee===i.INT&&(q=i.R32I)),E===i.RG&&(ee===i.FLOAT&&(q=i.RG32F),ee===i.HALF_FLOAT&&(q=i.RG16F),ee===i.UNSIGNED_BYTE&&(q=i.RG8)),E===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(q=i.RG8UI),ee===i.UNSIGNED_SHORT&&(q=i.RG16UI),ee===i.UNSIGNED_INT&&(q=i.RG32UI),ee===i.BYTE&&(q=i.RG8I),ee===i.SHORT&&(q=i.RG16I),ee===i.INT&&(q=i.RG32I)),E===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(q=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(q=i.RGB16UI),ee===i.UNSIGNED_INT&&(q=i.RGB32UI),ee===i.BYTE&&(q=i.RGB8I),ee===i.SHORT&&(q=i.RGB16I),ee===i.INT&&(q=i.RGB32I)),E===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),ee===i.UNSIGNED_INT&&(q=i.RGBA32UI),ee===i.BYTE&&(q=i.RGBA8I),ee===i.SHORT&&(q=i.RGBA16I),ee===i.INT&&(q=i.RGBA32I)),E===i.RGB&&ee===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),E===i.RGBA){const ne=me?Ac:_t.getTransfer(de);ee===i.FLOAT&&(q=i.RGBA32F),ee===i.HALF_FLOAT&&(q=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(q=ne===It?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(C,E){let ee;return C?E===null||E===Bs||E===Nr?ee=i.DEPTH24_STENCIL8:E===di?ee=i.DEPTH32F_STENCIL8:E===Uo&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Bs||E===Nr?ee=i.DEPTH_COMPONENT24:E===di?ee=i.DEPTH_COMPONENT32F:E===Uo&&(ee=i.DEPTH_COMPONENT16),ee}function T(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Cn&&C.minFilter!==$t?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function w(C){const E=C.target;E.removeEventListener("dispose",w),A(E),E.isVideoTexture&&h.delete(E)}function b(C){const E=C.target;E.removeEventListener("dispose",b),y(E)}function A(C){const E=n.get(C);if(E.__webglInit===void 0)return;const ee=C.source,de=f.get(ee);if(de){const me=de[E.__cacheKey];me.usedTimes--,me.usedTimes===0&&S(C),Object.keys(de).length===0&&f.delete(ee)}n.remove(C)}function S(C){const E=n.get(C);i.deleteTexture(E.__webglTexture);const ee=C.source,de=f.get(ee);delete de[E.__cacheKey],o.memory.textures--}function y(C){const E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(E.__webglFramebuffer[de]))for(let me=0;me<E.__webglFramebuffer[de].length;me++)i.deleteFramebuffer(E.__webglFramebuffer[de][me]);else i.deleteFramebuffer(E.__webglFramebuffer[de]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[de])}else{if(Array.isArray(E.__webglFramebuffer))for(let de=0;de<E.__webglFramebuffer.length;de++)i.deleteFramebuffer(E.__webglFramebuffer[de]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let de=0;de<E.__webglColorRenderbuffer.length;de++)E.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[de]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ee=C.textures;for(let de=0,me=ee.length;de<me;de++){const q=n.get(ee[de]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(ee[de])}n.remove(C)}let R=0;function B(){R=0}function F(){const C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function U(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function N(C,E){const ee=n.get(C);if(C.isVideoTexture&&Re(C),C.isRenderTargetTexture===!1&&C.version>0&&ee.__version!==C.version){const de=C.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(ee,C,E);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+E)}function H(C,E){const ee=n.get(C);if(C.version>0&&ee.__version!==C.version){I(ee,C,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+E)}function G(C,E){const ee=n.get(C);if(C.version>0&&ee.__version!==C.version){I(ee,C,E);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+E)}function P(C,E){const ee=n.get(C);if(C.version>0&&ee.__version!==C.version){z(ee,C,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+E)}const O={[wi]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[lc]:i.MIRRORED_REPEAT},Q={[Cn]:i.NEAREST,[mp]:i.NEAREST_MIPMAP_NEAREST,[fo]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},K={[N0]:i.NEVER,[z0]:i.ALWAYS,[U0]:i.LESS,[Ap]:i.LEQUAL,[O0]:i.EQUAL,[k0]:i.GEQUAL,[F0]:i.GREATER,[B0]:i.NOTEQUAL};function X(C,E){if(E.type===di&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===$t||E.magFilter===Ja||E.magFilter===fo||E.magFilter===Zn||E.minFilter===$t||E.minFilter===Ja||E.minFilter===fo||E.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,O[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,O[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,O[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Q[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Q[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,K[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Cn||E.minFilter!==fo&&E.minFilter!==Zn||E.type===di&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function W(C,E){let ee=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",w));const de=E.source;let me=f.get(de);me===void 0&&(me={},f.set(de,me));const q=U(E);if(q!==C.__cacheKey){me[q]===void 0&&(me[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),me[q].usedTimes++;const ne=me[C.__cacheKey];ne!==void 0&&(me[C.__cacheKey].usedTimes--,ne.usedTimes===0&&S(E)),C.__cacheKey=q,C.__webglTexture=me[q].texture}return ee}function I(C,E,ee){let de=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=i.TEXTURE_3D);const me=W(C,E),q=E.source;t.bindTexture(de,C.__webglTexture,i.TEXTURE0+ee);const ne=n.get(q);if(q.version!==ne.__version||me===!0){t.activeTexture(i.TEXTURE0+ee);const pe=_t.getPrimaries(_t.workingColorSpace),ue=E.colorSpace===cs?null:_t.getPrimaries(E.colorSpace),we=E.colorSpace===cs||pe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ae=x(E.image,!1,s.maxTextureSize);ae=Xe(E,ae);const ve=r.convert(E.format,E.colorSpace),Ue=r.convert(E.type);let qe=M(E.internalFormat,ve,Ue,E.colorSpace,E.isVideoTexture);X(de,E);let Ee;const Qe=E.mipmaps,it=E.isVideoTexture!==!0,lt=ne.__version===void 0||me===!0,Y=q.dataReady,Pe=T(E,ae);if(E.isDepthTexture)qe=_(E.format===Ur,E.type),lt&&(it?t.texStorage2D(i.TEXTURE_2D,1,qe,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,qe,ae.width,ae.height,0,ve,Ue,null));else if(E.isDataTexture)if(Qe.length>0){it&&lt&&t.texStorage2D(i.TEXTURE_2D,Pe,qe,Qe[0].width,Qe[0].height);for(let he=0,xe=Qe.length;he<xe;he++)Ee=Qe[he],it?Y&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Ee.width,Ee.height,ve,Ue,Ee.data):t.texImage2D(i.TEXTURE_2D,he,qe,Ee.width,Ee.height,0,ve,Ue,Ee.data);E.generateMipmaps=!1}else it?(lt&&t.texStorage2D(i.TEXTURE_2D,Pe,qe,ae.width,ae.height),Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,ve,Ue,ae.data)):t.texImage2D(i.TEXTURE_2D,0,qe,ae.width,ae.height,0,ve,Ue,ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){it&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,qe,Qe[0].width,Qe[0].height,ae.depth);for(let he=0,xe=Qe.length;he<xe;he++)if(Ee=Qe[he],E.format!==Jn)if(ve!==null)if(it){if(Y)if(E.layerUpdates.size>0){const Oe=Jf(Ee.width,Ee.height,E.format,E.type);for(const De of E.layerUpdates){const et=Ee.data.subarray(De*Oe/Ee.data.BYTES_PER_ELEMENT,(De+1)*Oe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,De,Ee.width,Ee.height,1,ve,et)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,ae.depth,ve,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,qe,Ee.width,Ee.height,ae.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,ae.depth,ve,Ue,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,qe,Ee.width,Ee.height,ae.depth,0,ve,Ue,Ee.data)}else{it&&lt&&t.texStorage2D(i.TEXTURE_2D,Pe,qe,Qe[0].width,Qe[0].height);for(let he=0,xe=Qe.length;he<xe;he++)Ee=Qe[he],E.format!==Jn?ve!==null?it?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Ee.width,Ee.height,ve,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,he,qe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?Y&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Ee.width,Ee.height,ve,Ue,Ee.data):t.texImage2D(i.TEXTURE_2D,he,qe,Ee.width,Ee.height,0,ve,Ue,Ee.data)}else if(E.isDataArrayTexture)if(it){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,qe,ae.width,ae.height,ae.depth),Y)if(E.layerUpdates.size>0){const he=Jf(ae.width,ae.height,E.format,E.type);for(const xe of E.layerUpdates){const Oe=ae.data.subarray(xe*he/ae.data.BYTES_PER_ELEMENT,(xe+1)*he/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,ae.width,ae.height,1,ve,Ue,Oe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ve,Ue,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,ae.width,ae.height,ae.depth,0,ve,Ue,ae.data);else if(E.isData3DTexture)it?(lt&&t.texStorage3D(i.TEXTURE_3D,Pe,qe,ae.width,ae.height,ae.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ve,Ue,ae.data)):t.texImage3D(i.TEXTURE_3D,0,qe,ae.width,ae.height,ae.depth,0,ve,Ue,ae.data);else if(E.isFramebufferTexture){if(lt)if(it)t.texStorage2D(i.TEXTURE_2D,Pe,qe,ae.width,ae.height);else{let he=ae.width,xe=ae.height;for(let Oe=0;Oe<Pe;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,qe,he,xe,0,ve,Ue,null),he>>=1,xe>>=1}}else if(Qe.length>0){if(it&&lt){const he=be(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Pe,qe,he.width,he.height)}for(let he=0,xe=Qe.length;he<xe;he++)Ee=Qe[he],it?Y&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ve,Ue,Ee):t.texImage2D(i.TEXTURE_2D,he,qe,ve,Ue,Ee);E.generateMipmaps=!1}else if(it){if(lt){const he=be(ae);t.texStorage2D(i.TEXTURE_2D,Pe,qe,he.width,he.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ue,ae)}else t.texImage2D(i.TEXTURE_2D,0,qe,ve,Ue,ae);m(E)&&p(de),ne.__version=q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function z(C,E,ee){if(E.image.length!==6)return;const de=W(C,E),me=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+ee);const q=n.get(me);if(me.version!==q.__version||de===!0){t.activeTexture(i.TEXTURE0+ee);const ne=_t.getPrimaries(_t.workingColorSpace),pe=E.colorSpace===cs?null:_t.getPrimaries(E.colorSpace),ue=E.colorSpace===cs||ne===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const we=E.isCompressedTexture||E.image[0].isCompressedTexture,ae=E.image[0]&&E.image[0].isDataTexture,ve=[];for(let xe=0;xe<6;xe++)!we&&!ae?ve[xe]=x(E.image[xe],!0,s.maxCubemapSize):ve[xe]=ae?E.image[xe].image:E.image[xe],ve[xe]=Xe(E,ve[xe]);const Ue=ve[0],qe=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),Qe=M(E.internalFormat,qe,Ee,E.colorSpace),it=E.isVideoTexture!==!0,lt=q.__version===void 0||de===!0,Y=me.dataReady;let Pe=T(E,Ue);X(i.TEXTURE_CUBE_MAP,E);let he;if(we){it&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Qe,Ue.width,Ue.height);for(let xe=0;xe<6;xe++){he=ve[xe].mipmaps;for(let Oe=0;Oe<he.length;Oe++){const De=he[Oe];E.format!==Jn?qe!==null?it?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,0,0,De.width,De.height,qe,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,Qe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,0,0,De.width,De.height,qe,Ee,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,Qe,De.width,De.height,0,qe,Ee,De.data)}}}else{if(he=E.mipmaps,it&&lt){he.length>0&&Pe++;const xe=be(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Qe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(ae){it?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ve[xe].width,ve[xe].height,qe,Ee,ve[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Qe,ve[xe].width,ve[xe].height,0,qe,Ee,ve[xe].data);for(let Oe=0;Oe<he.length;Oe++){const et=he[Oe].image[xe].image;it?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,0,0,et.width,et.height,qe,Ee,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,Qe,et.width,et.height,0,qe,Ee,et.data)}}else{it?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,qe,Ee,ve[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Qe,qe,Ee,ve[xe]);for(let Oe=0;Oe<he.length;Oe++){const De=he[Oe];it?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,0,0,qe,Ee,De.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,Qe,qe,Ee,De.image[xe])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),q.__version=me.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function $(C,E,ee,de,me,q){const ne=r.convert(ee.format,ee.colorSpace),pe=r.convert(ee.type),ue=M(ee.internalFormat,ne,pe,ee.colorSpace),we=n.get(E),ae=n.get(ee);if(ae.__renderTarget=E,!we.__hasExternalTextures){const ve=Math.max(1,E.width>>q),Ue=Math.max(1,E.height>>q);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,q,ue,ve,Ue,E.depth,0,ne,pe,null):t.texImage2D(me,q,ue,ve,Ue,0,ne,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Fe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,me,ae.__webglTexture,0,_e(E)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,me,ae.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(C,E,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){const de=E.depthTexture,me=de&&de.isDepthTexture?de.type:null,q=_(E.stencilBuffer,me),ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=_e(E);Fe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,q,E.width,E.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,C)}else{const de=E.textures;for(let me=0;me<de.length;me++){const q=de[me],ne=r.convert(q.format,q.colorSpace),pe=r.convert(q.type),ue=M(q.internalFormat,ne,pe,q.colorSpace),we=_e(E);ee&&Fe(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,ue,E.width,E.height):Fe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,ue,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ue,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=n.get(E.depthTexture);de.__renderTarget=E,(!de.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),N(E.depthTexture,0);const me=de.__webglTexture,q=_e(E);if(E.depthTexture.format===wr)Fe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(E.depthTexture.format===Ur)Fe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function le(C){const E=n.get(C),ee=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const de=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){const me=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",me)};de.addEventListener("dispose",me),E.__depthDisposeCallback=me}E.__boundDepthTexture=de}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");oe(E.__webglFramebuffer,C)}else if(ee){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=i.createRenderbuffer(),j(E.__webglDepthbuffer[de],C,!1);else{const me=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),j(E.__webglDepthbuffer,C,!1);else{const de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(C,E,ee){const de=n.get(C);E!==void 0&&$(de.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&le(C)}function Ne(C){const E=C.texture,ee=n.get(C),de=n.get(E);C.addEventListener("dispose",b);const me=C.textures,q=C.isWebGLCubeRenderTarget===!0,ne=me.length>1;if(ne||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=E.version,o.memory.textures++),q){ee.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer[pe]=[];for(let ue=0;ue<E.mipmaps.length;ue++)ee.__webglFramebuffer[pe][ue]=i.createFramebuffer()}else ee.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let pe=0;pe<E.mipmaps.length;pe++)ee.__webglFramebuffer[pe]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(ne)for(let pe=0,ue=me.length;pe<ue;pe++){const we=n.get(me[pe]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Fe(C)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let pe=0;pe<me.length;pe++){const ue=me[pe];ee.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[pe]);const we=r.convert(ue.format,ue.colorSpace),ae=r.convert(ue.type),ve=M(ue.internalFormat,we,ae,ue.colorSpace,C.isXRRenderTarget===!0),Ue=_e(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,ve,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ee.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),j(ee.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),X(i.TEXTURE_CUBE_MAP,E);for(let pe=0;pe<6;pe++)if(E.mipmaps&&E.mipmaps.length>0)for(let ue=0;ue<E.mipmaps.length;ue++)$(ee.__webglFramebuffer[pe][ue],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ue);else $(ee.__webglFramebuffer[pe],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){for(let pe=0,ue=me.length;pe<ue;pe++){const we=me[pe],ae=n.get(we);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),X(i.TEXTURE_2D,we),$(ee.__webglFramebuffer,C,we,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),m(we)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,de.__webglTexture),X(pe,E),E.mipmaps&&E.mipmaps.length>0)for(let ue=0;ue<E.mipmaps.length;ue++)$(ee.__webglFramebuffer[ue],C,E,i.COLOR_ATTACHMENT0,pe,ue);else $(ee.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,pe,0);m(E)&&p(pe),t.unbindTexture()}C.depthBuffer&&le(C)}function ce(C){const E=C.textures;for(let ee=0,de=E.length;ee<de;ee++){const me=E[ee];if(m(me)){const q=v(C),ne=n.get(me).__webglTexture;t.bindTexture(q,ne),p(q),t.unbindTexture()}}}const ge=[],k=[];function We(C){if(C.samples>0){if(Fe(C)===!1){const E=C.textures,ee=C.width,de=C.height;let me=i.COLOR_BUFFER_BIT;const q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(C),pe=E.length>1;if(pe)for(let ue=0;ue<E.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let ue=0;ue<E.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ue]);const we=n.get(E[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,ee,de,0,0,ee,de,me,i.NEAREST),c===!0&&(ge.length=0,k.length=0,ge.push(i.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ge.push(q),k.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let ue=0;ue<E.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ue]);const we=n.get(E[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function _e(C){return Math.min(s.maxSamples,C.samples)}function Fe(C){const E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Re(C){const E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Xe(C,E){const ee=C.colorSpace,de=C.format,me=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||ee!==Pn&&ee!==cs&&(_t.getTransfer(ee)===It?(de!==Jn||me!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),E}function be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=B,this.setTexture2D=N,this.setTexture2DArray=H,this.setTexture3D=G,this.setTextureCube=P,this.rebindTextures=ye,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Fe}function r1(i,e){function t(n,s=cs){let r;const o=_t.getTransfer(s);if(n===qi)return i.UNSIGNED_BYTE;if(n===gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_p)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gp)return i.BYTE;if(n===xp)return i.SHORT;if(n===Uo)return i.UNSIGNED_SHORT;if(n===mh)return i.INT;if(n===Bs)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===Yo)return i.HALF_FLOAT;if(n===vp)return i.ALPHA;if(n===Mp)return i.RGB;if(n===Jn)return i.RGBA;if(n===yp)return i.LUMINANCE;if(n===Sp)return i.LUMINANCE_ALPHA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===_h)return i.RED;if(n===vh)return i.RED_INTEGER;if(n===wp)return i.RG;if(n===Mh)return i.RG_INTEGER;if(n===yh)return i.RGBA_INTEGER;if(n===Qa||n===ec||n===tc||n===nc)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lu||n===uu||n===hu||n===fu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===du||n===pu||n===mu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===du||n===pu)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gu||n===xu||n===_u||n===vu||n===Mu||n===yu||n===Su||n===wu||n===bu||n===Eu||n===Tu||n===Au||n===Ru||n===Cu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_u)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Su)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Au)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ru)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cu)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===Lu||n===Pu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bp||n===Iu||n===Du||n===Nu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Du)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class o1 extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class tt extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const a1={type:"move"};class Ml{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l1=`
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

}`;class u1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new mi({vertexShader:c1,fragmentShader:l1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h1 extends Vr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=new u1,m=t.getContextAttributes();let p=null,v=null;const M=[],_=[],T=new Me;let w=null;const b=new yn;b.viewport=new bt;const A=new yn;A.viewport=new bt;const S=[b,A],y=new o1;let R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let z=M[I];return z===void 0&&(z=new Ml,M[I]=z),z.getTargetRaySpace()},this.getControllerGrip=function(I){let z=M[I];return z===void 0&&(z=new Ml,M[I]=z),z.getGripSpace()},this.getHand=function(I){let z=M[I];return z===void 0&&(z=new Ml,M[I]=z),z.getHandSpace()};function F(I){const z=_.indexOf(I.inputSource);if(z===-1)return;const $=M[z];$!==void 0&&($.update(I.inputSource,I.frame,l||o),$.dispatchEvent({type:I.type,data:I.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",N);for(let I=0;I<M.length;I++){const z=_[I];z!==null&&(_[I]=null,M[I].disconnect(z))}R=null,B=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){const z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ks(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let z=null,$=null,j=null;m.depth&&(j=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=m.stencil?Ur:wr,$=m.stencil?Nr:Bs);const oe={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ks(f.textureWidth,f.textureHeight,{format:Jn,type:qi,depthTexture:new Bp(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(I){for(let z=0;z<I.removed.length;z++){const $=I.removed[z],j=_.indexOf($);j>=0&&(_[j]=null,M[j].disconnect($))}for(let z=0;z<I.added.length;z++){const $=I.added[z];let j=_.indexOf($);if(j===-1){for(let le=0;le<M.length;le++)if(le>=_.length){_.push($),j=le;break}else if(_[le]===null){_[le]=$,j=le;break}if(j===-1)break}const oe=M[j];oe&&oe.connect($)}}const H=new D,G=new D;function P(I,z,$){H.setFromMatrixPosition(z.matrixWorld),G.setFromMatrixPosition($.matrixWorld);const j=H.distanceTo(G),oe=z.projectionMatrix.elements,le=$.projectionMatrix.elements,ye=oe[14]/(oe[10]-1),Ne=oe[14]/(oe[10]+1),ce=(oe[9]+1)/oe[5],ge=(oe[9]-1)/oe[5],k=(oe[8]-1)/oe[0],We=(le[8]+1)/le[0],_e=ye*k,Fe=ye*We,Re=j/(-k+We),Xe=Re*-k;if(z.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Xe),I.translateZ(Re),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),oe[10]===-1)I.projectionMatrix.copy(z.projectionMatrix),I.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const be=ye+Re,C=Ne+Re,E=_e-Xe,ee=Fe+(j-Xe),de=ce*Ne/C*be,me=ge*Ne/C*be;I.projectionMatrix.makePerspective(E,ee,de,me,be,C),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function O(I,z){z===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(z.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let z=I.near,$=I.far;x.texture!==null&&(x.depthNear>0&&(z=x.depthNear),x.depthFar>0&&($=x.depthFar)),y.near=A.near=b.near=z,y.far=A.far=b.far=$,(R!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,B=y.far),b.layers.mask=I.layers.mask|2,A.layers.mask=I.layers.mask|4,y.layers.mask=b.layers.mask|A.layers.mask;const j=I.parent,oe=y.cameras;O(y,j);for(let le=0;le<oe.length;le++)O(oe[le],j);oe.length===2?P(y,b,A):y.projectionMatrix.copy(b.projectionMatrix),Q(I,y,j)};function Q(I,z,$){$===null?I.matrix.copy(z.matrixWorld):(I.matrix.copy($.matrixWorld),I.matrix.invert(),I.matrix.multiply(z.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(z.projectionMatrix),I.projectionMatrixInverse.copy(z.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Or*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(I){c=I,f!==null&&(f.fixedFoveation=I),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=I)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let K=null;function X(I,z){if(h=z.getViewerPose(l||o),g=z,h!==null){const $=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let j=!1;$.length!==y.cameras.length&&(y.cameras.length=0,j=!0);for(let le=0;le<$.length;le++){const ye=$[le];let Ne=null;if(d!==null)Ne=d.getViewport(ye);else{const ge=u.getViewSubImage(f,ye);Ne=ge.viewport,le===0&&(e.setRenderTargetTextures(v,ge.colorTexture,f.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(v))}let ce=S[le];ce===void 0&&(ce=new yn,ce.layers.enable(le),ce.viewport=new bt,S[le]=ce),ce.matrix.fromArray(ye.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(ye.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),le===0&&(y.matrix.copy(ce.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),j===!0&&y.cameras.push(ce)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")){const le=u.getDepthInformation($[0]);le&&le.isValid&&le.texture&&x.init(e,le,s.renderState)}}for(let $=0;$<M.length;$++){const j=_[$],oe=M[$];j!==null&&oe!==void 0&&oe.update(j,z,l||o)}K&&K(I,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}const W=new Fp;W.setAnimationLoop(X),this.setAnimationLoop=function(I){K=I},this.dispose=function(){}}}const ws=new bi,f1=new He;function d1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Np(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,ws.copy(_),ws.x*=-1,ws.y*=-1,ws.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(ws)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p1(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const _=M.program;n.uniformBlockBinding(v,_)}function l(v,M){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(v,T);const w=e.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){const M=u();v.__bindingPointIndex=M;const _=i.createBuffer(),T=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const M=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,b=_.length;w<b;w++){const A=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,y=A.length;S<y;S++){const R=A[S];if(d(R,w,S,T)===!0){const B=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let N=0;N<F.length;N++){const H=F[N],G=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,B+U,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,U),U+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,M,_,T){const w=v.value,b=M+"_"+_;if(T[b]===void 0)return typeof w=="number"||typeof w=="boolean"?T[b]=w:T[b]=w.clone(),!0;{const A=T[b];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return T[b]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(v){const M=v.uniforms;let _=0;const T=16;for(let b=0,A=M.length;b<A;b++){const S=Array.isArray(M[b])?M[b]:[M[b]];for(let y=0,R=S.length;y<R;y++){const B=S[y],F=Array.isArray(B.value)?B.value:[B.value];for(let U=0,N=F.length;U<N;U++){const H=F[U],G=x(H),P=_%T,O=P%G.boundary,Q=P+O;_+=O,Q!==0&&T-Q<G.storage&&(_+=T-Q),B.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=G.storage}}}const w=_%T;return w>0&&(_+=T-w),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class m1{constructor(e={}){const{canvas:t=ig(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=fs,this.toneMappingExposure=1;const _=this;let T=!1,w=0,b=0,A=null,S=-1,y=null;const R=new bt,B=new bt;let F=null;const U=new Le(0);let N=0,H=t.width,G=t.height,P=1,O=null,Q=null;const K=new bt(0,0,H,G),X=new bt(0,0,H,G);let W=!1;const I=new bh;let z=!1,$=!1;const j=new He,oe=new He,le=new D,ye=new bt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function ge(){return A===null?P:1}let k=n;function We(L,Z){return t.getContext(L,Z)}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dh}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",De,!1),k===null){const Z="webgl2";if(k=We(Z,L),k===null)throw We(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let _e,Fe,Re,Xe,be,C,E,ee,de,me,q,ne,pe,ue,we,ae,ve,Ue,qe,Ee,Qe,it,lt,Y;function Pe(){_e=new Mv(k),_e.init(),it=new r1(k,_e),Fe=new pv(k,_e,e,it),Re=new n1(k,_e),Fe.reverseDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),Xe=new wv(k),be=new HM,C=new s1(k,_e,Re,be,Fe,it,Xe),E=new gv(_),ee=new vv(_),de=new Lg(k),lt=new fv(k,de),me=new yv(k,de,Xe,lt),q=new Ev(k,me,de,Xe),qe=new bv(k,Fe,C),ae=new mv(be),ne=new zM(_,E,ee,_e,Fe,lt,ae),pe=new d1(_,be),ue=new VM,we=new KM(_e),Ue=new hv(_,E,ee,Re,q,d,c),ve=new e1(_,q,Fe),Y=new p1(k,Xe,Fe,Re),Ee=new dv(k,_e,Xe),Qe=new Sv(k,_e,Xe),Xe.programs=ne.programs,_.capabilities=Fe,_.extensions=_e,_.properties=be,_.renderLists=ue,_.shadowMap=ve,_.state=Re,_.info=Xe}Pe();const he=new h1(_,k);this.xr=he,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const L=_e.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=_e.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(L){L!==void 0&&(P=L,this.setSize(H,G,!1))},this.getSize=function(L){return L.set(H,G)},this.setSize=function(L,Z,se=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=L,G=Z,t.width=Math.floor(L*P),t.height=Math.floor(Z*P),se===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(H*P,G*P).floor()},this.setDrawingBufferSize=function(L,Z,se){H=L,G=Z,P=se,t.width=Math.floor(L*se),t.height=Math.floor(Z*se),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(K)},this.setViewport=function(L,Z,se,te){L.isVector4?K.set(L.x,L.y,L.z,L.w):K.set(L,Z,se,te),Re.viewport(R.copy(K).multiplyScalar(P).round())},this.getScissor=function(L){return L.copy(X)},this.setScissor=function(L,Z,se,te){L.isVector4?X.set(L.x,L.y,L.z,L.w):X.set(L,Z,se,te),Re.scissor(B.copy(X).multiplyScalar(P).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(L){Re.setScissorTest(W=L)},this.setOpaqueSort=function(L){O=L},this.setTransparentSort=function(L){Q=L},this.getClearColor=function(L){return L.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(L=!0,Z=!0,se=!0){let te=0;if(L){let J=!1;if(A!==null){const Ae=A.texture.format;J=Ae===yh||Ae===Mh||Ae===vh}if(J){const Ae=A.texture.type,ke=Ae===qi||Ae===Bs||Ae===Uo||Ae===Nr||Ae===gh||Ae===xh,Ye=Ue.getClearColor(),Ke=Ue.getClearAlpha(),st=Ye.r,ct=Ye.g,je=Ye.b;ke?(g[0]=st,g[1]=ct,g[2]=je,g[3]=Ke,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=st,x[1]=ct,x[2]=je,x[3]=Ke,k.clearBufferiv(k.COLOR,0,x))}else te|=k.COLOR_BUFFER_BIT}Z&&(te|=k.DEPTH_BUFFER_BIT),se&&(te|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ue.dispose(),we.dispose(),be.dispose(),E.dispose(),ee.dispose(),q.dispose(),lt.dispose(),Y.dispose(),ne.dispose(),he.dispose(),he.removeEventListener("sessionstart",Ve),he.removeEventListener("sessionend",At),Lt.stop()};function xe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const L=Xe.autoReset,Z=ve.enabled,se=ve.autoUpdate,te=ve.needsUpdate,J=ve.type;Pe(),Xe.autoReset=L,ve.enabled=Z,ve.autoUpdate=se,ve.needsUpdate=te,ve.type=J}function De(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function et(L){const Z=L.target;Z.removeEventListener("dispose",et),Ut(Z)}function Ut(L){qt(L),be.remove(L)}function qt(L){const Z=be.get(L).programs;Z!==void 0&&(Z.forEach(function(se){ne.releaseProgram(se)}),L.isShaderMaterial&&ne.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,se,te,J,Ae){Z===null&&(Z=Ne);const ke=J.isMesh&&J.matrixWorld.determinant()<0,Ye=ji(L,Z,se,te,J);Re.setMaterial(te,ke);let Ke=se.index,st=1;if(te.wireframe===!0){if(Ke=me.getWireframeAttribute(se),Ke===void 0)return;st=2}const ct=se.drawRange,je=se.attributes.position;let vt=ct.start*st,Pt=(ct.start+ct.count)*st;Ae!==null&&(vt=Math.max(vt,Ae.start*st),Pt=Math.min(Pt,(Ae.start+Ae.count)*st)),Ke!==null?(vt=Math.max(vt,0),Pt=Math.min(Pt,Ke.count)):je!=null&&(vt=Math.max(vt,0),Pt=Math.min(Pt,je.count));const Ot=Pt-vt;if(Ot<0||Ot===1/0)return;lt.setup(J,te,Ye,se,Ke);let gn,yt=Ee;if(Ke!==null&&(gn=de.get(Ke),yt=Qe,yt.setIndex(gn)),J.isMesh)te.wireframe===!0?(Re.setLineWidth(te.wireframeLinewidth*ge()),yt.setMode(k.LINES)):yt.setMode(k.TRIANGLES);else if(J.isLine){let Ze=te.linewidth;Ze===void 0&&(Ze=1),Re.setLineWidth(Ze*ge()),J.isLineSegments?yt.setMode(k.LINES):J.isLineLoop?yt.setMode(k.LINE_LOOP):yt.setMode(k.LINE_STRIP)}else J.isPoints?yt.setMode(k.POINTS):J.isSprite&&yt.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)yt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))yt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Ze=J._multiDrawStarts,Ft=J._multiDrawCounts,gt=J._multiDrawCount,xn=Ke?de.get(Ke).bytesPerElement:1,Ci=be.get(te).currentProgram.getUniforms();for(let V=0;V<gt;V++)Ci.setValue(k,"_gl_DrawID",V),yt.render(Ze[V]/xn,Ft[V])}else if(J.isInstancedMesh)yt.renderInstances(vt,Ot,J.count);else if(se.isInstancedBufferGeometry){const Ze=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ft=Math.min(se.instanceCount,Ze);yt.renderInstances(vt,Ot,Ft)}else yt.render(vt,Ot)};function Mt(L,Z,se){L.transparent===!0&&L.side===sn&&L.forceSinglePass===!1?(L.side=hn,L.needsUpdate=!0,Kt(L,Z,se),L.side=$i,L.needsUpdate=!0,Kt(L,Z,se),L.side=sn):Kt(L,Z,se)}this.compile=function(L,Z,se=null){se===null&&(se=L),p=we.get(se),p.init(Z),M.push(p),se.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),L!==se&&L.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();const te=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let ke=0;ke<Ae.length;ke++){const Ye=Ae[ke];Mt(Ye,se,J),te.add(Ye)}else Mt(Ae,se,J),te.add(Ae)}),M.pop(),p=null,te},this.compileAsync=function(L,Z,se=null){const te=this.compile(L,Z,se);return new Promise(J=>{function Ae(){if(te.forEach(function(ke){be.get(ke).currentProgram.isReady()&&te.delete(ke)}),te.size===0){J(L);return}setTimeout(Ae,10)}_e.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let rt=null;function Ge(L){rt&&rt(L)}function Ve(){Lt.stop()}function At(){Lt.start()}const Lt=new Fp;Lt.setAnimationLoop(Ge),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(L){rt=L,he.setAnimationLoop(L),L===null?Lt.stop():Lt.start()},he.addEventListener("sessionstart",Ve),he.addEventListener("sessionend",At),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(Z),Z=he.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,Z,A),p=we.get(L,M.length),p.init(Z),M.push(p),oe.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),I.setFromProjectionMatrix(oe),$=this.localClippingEnabled,z=ae.init(this.clippingPlanes,$),m=ue.get(L,v.length),m.init(),v.push(m),he.enabled===!0&&he.isPresenting===!0){const Ae=_.xr.getDepthSensingMesh();Ae!==null&&fn(Ae,Z,-1/0,_.sortObjects)}fn(L,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(O,Q),ce=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ce&&Ue.addToRenderList(m,L),this.info.render.frame++,z===!0&&ae.beginShadows();const se=p.state.shadowsArray;ve.render(se,L,Z),z===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const te=m.opaque,J=m.transmissive;if(p.setupLights(),Z.isArrayCamera){const Ae=Z.cameras;if(J.length>0)for(let ke=0,Ye=Ae.length;ke<Ye;ke++){const Ke=Ae[ke];ri(te,J,L,Ke)}ce&&Ue.render(L);for(let ke=0,Ye=Ae.length;ke<Ye;ke++){const Ke=Ae[ke];si(m,L,Ke,Ke.viewport)}}else J.length>0&&ri(te,J,L,Z),ce&&Ue.render(L),si(m,L,Z);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(_,L,Z),lt.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],z===!0&&ae.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function fn(L,Z,se,te){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)se=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||I.intersectsSprite(L)){te&&ye.setFromMatrixPosition(L.matrixWorld).applyMatrix4(oe);const ke=q.update(L),Ye=L.material;Ye.visible&&m.push(L,ke,Ye,se,ye.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||I.intersectsObject(L))){const ke=q.update(L),Ye=L.material;if(te&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ye.copy(L.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ye.copy(ke.boundingSphere.center)),ye.applyMatrix4(L.matrixWorld).applyMatrix4(oe)),Array.isArray(Ye)){const Ke=ke.groups;for(let st=0,ct=Ke.length;st<ct;st++){const je=Ke[st],vt=Ye[je.materialIndex];vt&&vt.visible&&m.push(L,ke,vt,se,ye.z,je)}}else Ye.visible&&m.push(L,ke,Ye,se,ye.z,null)}}const Ae=L.children;for(let ke=0,Ye=Ae.length;ke<Ye;ke++)fn(Ae[ke],Z,se,te)}function si(L,Z,se,te){const J=L.opaque,Ae=L.transmissive,ke=L.transparent;p.setupLightsView(se),z===!0&&ae.setGlobalState(_.clippingPlanes,se),te&&Re.viewport(R.copy(te)),J.length>0&&Ht(J,Z,se),Ae.length>0&&Ht(Ae,Z,se),ke.length>0&&Ht(ke,Z,se),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ri(L,Z,se,te){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new ks(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?Yo:qi,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));const Ae=p.state.transmissionRenderTarget[te.id],ke=te.viewport||R;Ae.setSize(ke.z,ke.w);const Ye=_.getRenderTarget();_.setRenderTarget(Ae),_.getClearColor(U),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),ce&&Ue.render(se);const Ke=_.toneMapping;_.toneMapping=fs;const st=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),z===!0&&ae.setGlobalState(_.clippingPlanes,te),Ht(L,se,te),C.updateMultisampleRenderTarget(Ae),C.updateRenderTargetMipmap(Ae),_e.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let je=0,vt=Z.length;je<vt;je++){const Pt=Z[je],Ot=Pt.object,gn=Pt.geometry,yt=Pt.material,Ze=Pt.group;if(yt.side===sn&&Ot.layers.test(te.layers)){const Ft=yt.side;yt.side=hn,yt.needsUpdate=!0,Tt(Ot,se,te,gn,yt,Ze),yt.side=Ft,yt.needsUpdate=!0,ct=!0}}ct===!0&&(C.updateMultisampleRenderTarget(Ae),C.updateRenderTargetMipmap(Ae))}_.setRenderTarget(Ye),_.setClearColor(U,N),st!==void 0&&(te.viewport=st),_.toneMapping=Ke}function Ht(L,Z,se){const te=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,Ae=L.length;J<Ae;J++){const ke=L[J],Ye=ke.object,Ke=ke.geometry,st=te===null?ke.material:te,ct=ke.group;Ye.layers.test(se.layers)&&Tt(Ye,Z,se,Ke,st,ct)}}function Tt(L,Z,se,te,J,Ae){L.onBeforeRender(_,Z,se,te,J,Ae),L.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(_,Z,se,te,L,Ae),J.transparent===!0&&J.side===sn&&J.forceSinglePass===!1?(J.side=hn,J.needsUpdate=!0,_.renderBufferDirect(se,Z,te,J,L,Ae),J.side=$i,J.needsUpdate=!0,_.renderBufferDirect(se,Z,te,J,L,Ae),J.side=sn):_.renderBufferDirect(se,Z,te,J,L,Ae),L.onAfterRender(_,Z,se,te,J,Ae)}function Kt(L,Z,se){Z.isScene!==!0&&(Z=Ne);const te=be.get(L),J=p.state.lights,Ae=p.state.shadowsArray,ke=J.state.version,Ye=ne.getParameters(L,J.state,Ae,Z,se),Ke=ne.getProgramCacheKey(Ye);let st=te.programs;te.environment=L.isMeshStandardMaterial?Z.environment:null,te.fog=Z.fog,te.envMap=(L.isMeshStandardMaterial?ee:E).get(L.envMap||te.environment),te.envMapRotation=te.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,st===void 0&&(L.addEventListener("dispose",et),st=new Map,te.programs=st);let ct=st.get(Ke);if(ct!==void 0){if(te.currentProgram===ct&&te.lightsStateVersion===ke)return Fn(L,Ye),ct}else Ye.uniforms=ne.getUniforms(L),L.onBeforeCompile(Ye,_),ct=ne.acquireProgram(Ye,Ke),st.set(Ke,ct),te.uniforms=Ye.uniforms;const je=te.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(je.clippingPlanes=ae.uniform),Fn(L,Ye),te.needsLights=sa(L),te.lightsStateVersion=ke,te.needsLights&&(je.ambientLightColor.value=J.state.ambient,je.lightProbe.value=J.state.probe,je.directionalLights.value=J.state.directional,je.directionalLightShadows.value=J.state.directionalShadow,je.spotLights.value=J.state.spot,je.spotLightShadows.value=J.state.spotShadow,je.rectAreaLights.value=J.state.rectArea,je.ltc_1.value=J.state.rectAreaLTC1,je.ltc_2.value=J.state.rectAreaLTC2,je.pointLights.value=J.state.point,je.pointLightShadows.value=J.state.pointShadow,je.hemisphereLights.value=J.state.hemi,je.directionalShadowMap.value=J.state.directionalShadowMap,je.directionalShadowMatrix.value=J.state.directionalShadowMatrix,je.spotShadowMap.value=J.state.spotShadowMap,je.spotLightMatrix.value=J.state.spotLightMatrix,je.spotLightMap.value=J.state.spotLightMap,je.pointShadowMap.value=J.state.pointShadowMap,je.pointShadowMatrix.value=J.state.pointShadowMatrix),te.currentProgram=ct,te.uniformsList=null,ct}function dn(L){if(L.uniformsList===null){const Z=L.currentProgram.getUniforms();L.uniformsList=sc.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Fn(L,Z){const se=be.get(L);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function ji(L,Z,se,te,J){Z.isScene!==!0&&(Z=Ne),C.resetTextureUnits();const Ae=Z.fog,ke=te.isMeshStandardMaterial?Z.environment:null,Ye=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Pn,Ke=(te.isMeshStandardMaterial?ee:E).get(te.envMap||ke),st=te.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ct=!!se.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),je=!!se.morphAttributes.position,vt=!!se.morphAttributes.normal,Pt=!!se.morphAttributes.color;let Ot=fs;te.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ot=_.toneMapping);const gn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,yt=gn!==void 0?gn.length:0,Ze=be.get(te),Ft=p.state.lights;if(z===!0&&($===!0||L!==y)){const ot=L===y&&te.id===S;ae.setState(te,L,ot)}let gt=!1;te.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Ft.state.version||Ze.outputColorSpace!==Ye||J.isBatchedMesh&&Ze.batching===!1||!J.isBatchedMesh&&Ze.batching===!0||J.isBatchedMesh&&Ze.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ze.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ze.instancing===!1||!J.isInstancedMesh&&Ze.instancing===!0||J.isSkinnedMesh&&Ze.skinning===!1||!J.isSkinnedMesh&&Ze.skinning===!0||J.isInstancedMesh&&Ze.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ze.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ze.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ze.instancingMorph===!1&&J.morphTexture!==null||Ze.envMap!==Ke||te.fog===!0&&Ze.fog!==Ae||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ae.numPlanes||Ze.numIntersection!==ae.numIntersection)||Ze.vertexAlphas!==st||Ze.vertexTangents!==ct||Ze.morphTargets!==je||Ze.morphNormals!==vt||Ze.morphColors!==Pt||Ze.toneMapping!==Ot||Ze.morphTargetsCount!==yt)&&(gt=!0):(gt=!0,Ze.__version=te.version);let xn=Ze.currentProgram;gt===!0&&(xn=Kt(te,Z,J));let Ci=!1,V=!1,ie=!1;const re=xn.getUniforms(),Te=Ze.uniforms;if(Re.useProgram(xn.program)&&(Ci=!0,V=!0,ie=!0),te.id!==S&&(S=te.id,V=!0),Ci||y!==L){Re.buffers.depth.getReversed()?(j.copy(L.projectionMatrix),rg(j),og(j),re.setValue(k,"projectionMatrix",j)):re.setValue(k,"projectionMatrix",L.projectionMatrix),re.setValue(k,"viewMatrix",L.matrixWorldInverse);const ut=re.map.cameraPosition;ut!==void 0&&ut.setValue(k,le.setFromMatrixPosition(L.matrixWorld)),Fe.logarithmicDepthBuffer&&re.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&re.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),y!==L&&(y=L,V=!0,ie=!0)}if(J.isSkinnedMesh){re.setOptional(k,J,"bindMatrix"),re.setOptional(k,J,"bindMatrixInverse");const ot=J.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),re.setValue(k,"boneTexture",ot.boneTexture,C))}J.isBatchedMesh&&(re.setOptional(k,J,"batchingTexture"),re.setValue(k,"batchingTexture",J._matricesTexture,C),re.setOptional(k,J,"batchingIdTexture"),re.setValue(k,"batchingIdTexture",J._indirectTexture,C),re.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&re.setValue(k,"batchingColorTexture",J._colorsTexture,C));const Ie=se.morphAttributes;if((Ie.position!==void 0||Ie.normal!==void 0||Ie.color!==void 0)&&qe.update(J,se,xn),(V||Ze.receiveShadow!==J.receiveShadow)&&(Ze.receiveShadow=J.receiveShadow,re.setValue(k,"receiveShadow",J.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Te.envMap.value=Ke,Te.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Z.environment!==null&&(Te.envMapIntensity.value=Z.environmentIntensity),V&&(re.setValue(k,"toneMappingExposure",_.toneMappingExposure),Ze.needsLights&&ia(Te,ie),Ae&&te.fog===!0&&pe.refreshFogUniforms(Te,Ae),pe.refreshMaterialUniforms(Te,te,P,G,p.state.transmissionRenderTarget[L.id]),sc.upload(k,dn(Ze),Te,C)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(sc.upload(k,dn(Ze),Te,C),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&re.setValue(k,"center",J.center),re.setValue(k,"modelViewMatrix",J.modelViewMatrix),re.setValue(k,"normalMatrix",J.normalMatrix),re.setValue(k,"modelMatrix",J.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const ot=te.uniformsGroups;for(let ut=0,Gt=ot.length;ut<Gt;ut++){const Nn=ot[ut];Y.update(Nn,xn),Y.bind(Nn,xn)}}return xn}function ia(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function sa(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,Z,se){be.get(L.texture).__webglTexture=Z,be.get(L.depthTexture).__webglTexture=se;const te=be.get(L);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=se===void 0,te.__autoAllocateDepthBuffer||_e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Z){const se=be.get(L);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,se=0){A=L,w=Z,b=se;let te=!0,J=null,Ae=!1,ke=!1;if(L){const Ke=be.get(L);if(Ke.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(k.FRAMEBUFFER,null),te=!1;else if(Ke.__webglFramebuffer===void 0)C.setupRenderTarget(L);else if(Ke.__hasExternalTextures)C.rebindTextures(L,be.get(L.texture).__webglTexture,be.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const je=L.depthTexture;if(Ke.__boundDepthTexture!==je){if(je!==null&&be.has(je)&&(L.width!==je.image.width||L.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(L)}}const st=L.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(ke=!0);const ct=be.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ct[Z])?J=ct[Z][se]:J=ct[Z],Ae=!0):L.samples>0&&C.useMultisampledRTT(L)===!1?J=be.get(L).__webglMultisampledFramebuffer:Array.isArray(ct)?J=ct[se]:J=ct,R.copy(L.viewport),B.copy(L.scissor),F=L.scissorTest}else R.copy(K).multiplyScalar(P).floor(),B.copy(X).multiplyScalar(P).floor(),F=W;if(Re.bindFramebuffer(k.FRAMEBUFFER,J)&&te&&Re.drawBuffers(L,J),Re.viewport(R),Re.scissor(B),Re.setScissorTest(F),Ae){const Ke=be.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ke.__webglTexture,se)}else if(ke){const Ke=be.get(L.texture),st=Z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.__webglTexture,se||0,st)}S=-1},this.readRenderTargetPixels=function(L,Z,se,te,J,Ae,ke){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=be.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&(Ye=Ye[ke]),Ye){Re.bindFramebuffer(k.FRAMEBUFFER,Ye);try{const Ke=L.texture,st=Ke.format,ct=Ke.type;if(!Fe.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-te&&se>=0&&se<=L.height-J&&k.readPixels(Z,se,te,J,it.convert(st),it.convert(ct),Ae)}finally{const Ke=A!==null?be.get(A).__webglFramebuffer:null;Re.bindFramebuffer(k.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(L,Z,se,te,J,Ae,ke){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=be.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&(Ye=Ye[ke]),Ye){const Ke=L.texture,st=Ke.format,ct=Ke.type;if(!Fe.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=L.width-te&&se>=0&&se<=L.height-J){Re.bindFramebuffer(k.FRAMEBUFFER,Ye);const je=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,je),k.bufferData(k.PIXEL_PACK_BUFFER,Ae.byteLength,k.STREAM_READ),k.readPixels(Z,se,te,J,it.convert(st),it.convert(ct),0);const vt=A!==null?be.get(A).__webglFramebuffer:null;Re.bindFramebuffer(k.FRAMEBUFFER,vt);const Pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await sg(k,Pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,je),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ae),k.deleteBuffer(je),k.deleteSync(Pt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Z=null,se=0){L.isTexture!==!0&&(po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1]);const te=Math.pow(2,-se),J=Math.floor(L.image.width*te),Ae=Math.floor(L.image.height*te),ke=Z!==null?Z.x:0,Ye=Z!==null?Z.y:0;C.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,se,0,0,ke,Ye,J,Ae),Re.unbindTexture()},this.copyTextureToTexture=function(L,Z,se=null,te=null,J=0){L.isTexture!==!0&&(po("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,L=arguments[1],Z=arguments[2],J=arguments[3]||0,se=null);let Ae,ke,Ye,Ke,st,ct,je,vt,Pt;const Ot=L.isCompressedTexture?L.mipmaps[J]:L.image;se!==null?(Ae=se.max.x-se.min.x,ke=se.max.y-se.min.y,Ye=se.isBox3?se.max.z-se.min.z:1,Ke=se.min.x,st=se.min.y,ct=se.isBox3?se.min.z:0):(Ae=Ot.width,ke=Ot.height,Ye=Ot.depth||1,Ke=0,st=0,ct=0),te!==null?(je=te.x,vt=te.y,Pt=te.z):(je=0,vt=0,Pt=0);const gn=it.convert(Z.format),yt=it.convert(Z.type);let Ze;Z.isData3DTexture?(C.setTexture3D(Z,0),Ze=k.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(C.setTexture2DArray(Z,0),Ze=k.TEXTURE_2D_ARRAY):(C.setTexture2D(Z,0),Ze=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);const Ft=k.getParameter(k.UNPACK_ROW_LENGTH),gt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),xn=k.getParameter(k.UNPACK_SKIP_PIXELS),Ci=k.getParameter(k.UNPACK_SKIP_ROWS),V=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ot.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ot.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ke),k.pixelStorei(k.UNPACK_SKIP_ROWS,st),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ct);const ie=L.isDataArrayTexture||L.isData3DTexture,re=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const Te=be.get(L),Ie=be.get(Z),ot=be.get(Te.__renderTarget),ut=be.get(Ie.__renderTarget);Re.bindFramebuffer(k.READ_FRAMEBUFFER,ot.__webglFramebuffer),Re.bindFramebuffer(k.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Gt=0;Gt<Ye;Gt++)ie&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,be.get(L).__webglTexture,J,ct+Gt),L.isDepthTexture?(re&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,be.get(Z).__webglTexture,J,Pt+Gt),k.blitFramebuffer(Ke,st,Ae,ke,je,vt,Ae,ke,k.DEPTH_BUFFER_BIT,k.NEAREST)):re?k.copyTexSubImage3D(Ze,J,je,vt,Pt+Gt,Ke,st,Ae,ke):k.copyTexSubImage2D(Ze,J,je,vt,Pt+Gt,Ke,st,Ae,ke);Re.bindFramebuffer(k.READ_FRAMEBUFFER,null),Re.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else re?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(Ze,J,je,vt,Pt,Ae,ke,Ye,gn,yt,Ot.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(Ze,J,je,vt,Pt,Ae,ke,Ye,gn,Ot.data):k.texSubImage3D(Ze,J,je,vt,Pt,Ae,ke,Ye,gn,yt,Ot):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,J,je,vt,Ae,ke,gn,yt,Ot.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,J,je,vt,Ot.width,Ot.height,gn,Ot.data):k.texSubImage2D(k.TEXTURE_2D,J,je,vt,Ae,ke,gn,yt,Ot);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ft),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,gt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,xn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ci),k.pixelStorei(k.UNPACK_SKIP_IMAGES,V),J===0&&Z.generateMipmaps&&k.generateMipmap(Ze),Re.unbindTexture()},this.copyTextureToTexture3D=function(L,Z,se=null,te=null,J=0){return L.isTexture!==!0&&(po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,te=arguments[1]||null,L=arguments[2],Z=arguments[3],J=arguments[4]||0),po('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Z,se,te,J)},this.initRenderTarget=function(L){be.get(L).__webglFramebuffer===void 0&&C.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?C.setTextureCube(L,0):L.isData3DTexture?C.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?C.setTexture2DArray(L,0):C.setTexture2D(L,0),Re.unbindTexture()},this.resetState=function(){w=0,b=0,A=null,Re.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}class jo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new jo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ah extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Vp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ou,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const En=new D;class ko{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ko(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class bo extends pi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let sr;const to=new D,rr=new D,or=new D,ar=new Me,no=new Me,Wp=new He,Ea=new D,io=new D,Ta=new D,Qf=new Me,yl=new Me,ed=new Me;class rc extends Nt{constructor(e=new bo){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new St;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vp(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new ko(n,3,0,!1)),sr.setAttribute("uv",new ko(n,2,3,!1))}this.geometry=sr,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),Wp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Aa(Ea.set(-.5,-.5,0),or,o,rr,s,r),Aa(io.set(.5,-.5,0),or,o,rr,s,r),Aa(Ta.set(.5,.5,0),or,o,rr,s,r),Qf.set(0,0),yl.set(1,0),ed.set(1,1);let a=e.ray.intersectTriangle(Ea,io,Ta,!1,to);if(a===null&&(Aa(io.set(-.5,.5,0),or,o,rr,s,r),yl.set(0,1),a=e.ray.intersectTriangle(Ea,Ta,io,!1,to),a===null))return;const c=e.ray.origin.distanceTo(to);c<e.near||c>e.far||t.push({distance:c,point:to.clone(),uv:Kn.getInterpolation(to,Ea,io,Ta,Qf,yl,ed,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Aa(i,e,t,n,s,r){ar.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(no.x=r*ar.x-s*ar.y,no.y=s*ar.x+r*ar.y):no.copy(ar),i.copy(e),i.x+=no.x,i.y+=no.y,i.applyMatrix4(Wp)}const td=new D,nd=new bt,id=new bt,g1=new D,sd=new He,Ra=new D,Sl=new Ei,rd=new He,wl=new Ko;class x1 extends fe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tf,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sl.copy(this.boundingSphere),Sl.applyMatrix4(s),e.ray.intersectsSphere(Sl)!==!1&&(rd.copy(s).invert(),wl.copy(e.ray).applyMatrix4(rd),!(this.boundingBox!==null&&wl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===tf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===R0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;nd.fromBufferAttribute(s.attributes.skinIndex,e),id.fromBufferAttribute(s.attributes.skinWeight,e),td.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=id.getComponent(r);if(o!==0){const a=nd.getComponent(r);sd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(g1.copy(td).applyMatrix4(sd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Xp extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ki extends rn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Cn,h=Cn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const od=new He,_1=new He;class Rh{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:_1;od.multiplyMatrices(a,t[r]),od.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Rh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ki(t,e,e,Jn,di);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Xp),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class ku extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cr=new He,ad=new He,Ca=[],cd=new Dn,v1=new He,so=new fe,ro=new Ei;class Yi extends fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ku(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),cd.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(cd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),ro.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(n),e.ray.intersectsSphere(ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),ad.multiplyMatrices(n,cr),so.matrixWorld=ad,so.raycast(e,Ca);for(let o=0,a=Ca.length;o<a;o++){const c=Ca[o];c.instanceId=r,c.object=this,t.push(c)}Ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ku(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,_h,di));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Zo extends pi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const hc=new D,fc=new D,ld=new He,oo=new Ko,La=new Ei,bl=new D,ud=new D;class Ch extends Nt{constructor(e=new St,t=new Zo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)hc.fromBufferAttribute(t,s-1),fc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=hc.distanceTo(fc);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;ld.copy(s).invert(),oo.copy(e.ray).applyMatrix4(ld);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){const p=h.getX(x),v=h.getX(x+1),M=Pa(this,e,oo,c,p,v);M&&t.push(M)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(d),p=Pa(this,e,oo,c,x,m);p&&t.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){const p=Pa(this,e,oo,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){const x=Pa(this,e,oo,c,g-1,d);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Pa(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(hc.fromBufferAttribute(o,s),fc.fromBufferAttribute(o,r),t.distanceSqToSegment(hc,fc,bl,ud)>n)return;bl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(bl);if(!(c<e.near||c>e.far))return{distance:c,point:ud.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const hd=new D,fd=new D;class Cc extends Ch{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hd.fromBufferAttribute(t,s),fd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hd.distanceTo(fd);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class M1 extends Ch{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Lh extends pi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dd=new He,zu=new Ko,Ia=new Ei,Da=new D;class $p extends Nt{constructor(e=new St,t=new Lh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;dd.copy(s).invert(),zu.copy(e.ray).applyMatrix4(dd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){const m=l.getX(g);Da.fromBufferAttribute(u,m),pd(Da,m,c,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Da.fromBufferAttribute(u,g),pd(Da,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function pd(i,e,t,n,s,r,o){const a=zu.distanceSqToPoint(i);if(a<t){const c=new D;zu.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class y1 extends rn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ai{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Me:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,s=[],r=[],o=[],a=new D,c=new He;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ph extends Ai{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class S1 extends Ph{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ih(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Na=new D,El=new Ih,Tl=new Ih,Al=new Ih;class w1 extends Ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Na.subVectors(s[0],s[1]).add(s[0]),l=Na);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Na),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),El.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Tl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Al.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(El.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Tl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Al.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(El.calc(c),Tl.calc(c),Al.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function md(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function b1(i,e){const t=1-i;return t*t*e}function E1(i,e){return 2*(1-i)*i*e}function T1(i,e){return i*i*e}function Eo(i,e,t,n){return b1(i,e)+E1(i,t)+T1(i,n)}function A1(i,e){const t=1-i;return t*t*t*e}function R1(i,e){const t=1-i;return 3*t*t*i*e}function C1(i,e){return 3*(1-i)*i*i*e}function L1(i,e){return i*i*i*e}function To(i,e,t,n,s){return A1(i,e)+R1(i,t)+C1(i,n)+L1(i,s)}class qp extends Ai{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(e,s.x,r.x,o.x,a.x),To(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class P1 extends Ai{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(e,s.x,r.x,o.x,a.x),To(e,s.y,r.y,o.y,a.y),To(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yp extends Ai{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class I1 extends Ai{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kp extends Ai{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,s.x,r.x,o.x),Eo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class D1 extends Ai{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,s.x,r.x,o.x),Eo(e,s.y,r.y,o.y),Eo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jp extends Ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(md(a,c.x,l.x,h.x,u.x),md(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Me().fromArray(s))}return this}}var Hu=Object.freeze({__proto__:null,ArcCurve:S1,CatmullRomCurve3:w1,CubicBezierCurve:qp,CubicBezierCurve3:P1,EllipseCurve:Ph,LineCurve:Yp,LineCurve3:I1,QuadraticBezierCurve:Kp,QuadraticBezierCurve3:D1,SplineCurve:jp});class N1 extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Hu[s.type]().fromJSON(s))}return this}}class gd extends N1{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yp(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Kp(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new qp(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new jp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new Ph(e,t,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ao extends St{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nn(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new D,f=new Me,d=new D,g=new D,x=new D;let m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=t;v++){const M=n+v*h*s,_=Math.sin(M),T=Math.cos(M);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*T,o.push(u.x,u.y,u.z),f.x=v/t,f.y=w/(e.length-1),a.push(f.x,f.y);const b=c[3*w+0]*_,A=c[3*w+1],S=c[3*w+0]*T;l.push(b,A,S)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){const _=M+v*e.length,T=_,w=_+e.length,b=_+e.length+1,A=_+1;r.push(T,w,A),r.push(b,A,w)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.points,e.segments,e.phiStart,e.phiLength)}}class Jo extends St{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new D,h=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Et extends St{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=n/2;let p=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function v(){const _=new D,T=new D;let w=0;const b=(t-e)/n;for(let A=0;A<=r;A++){const S=[],y=A/r,R=y*(t-e)+e;for(let B=0;B<=s;B++){const F=B/s,U=F*c+a,N=Math.sin(U),H=Math.cos(U);T.x=R*N,T.y=-y*n+m,T.z=R*H,u.push(T.x,T.y,T.z),_.set(N,b,H).normalize(),f.push(_.x,_.y,_.z),d.push(F,1-y),S.push(g++)}x.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){const y=x[S][A],R=x[S+1][A],B=x[S+1][A+1],F=x[S][A+1];(e>0||S!==0)&&(h.push(y,R,F),w+=3),(t>0||S!==r-1)&&(h.push(R,B,F),w+=3)}l.addGroup(p,w,0),p+=w}function M(_){const T=g,w=new Me,b=new D;let A=0;const S=_===!0?e:t,y=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const R=g;for(let B=0;B<=s;B++){const U=B/s*c+a,N=Math.cos(U),H=Math.sin(U);b.x=S*H,b.y=m*y,b.z=S*N,u.push(b.x,b.y,b.z),f.push(0,y,0),w.x=N*.5+.5,w.y=H*.5*y+.5,d.push(w.x,w.y),g++}for(let B=0;B<s;B++){const F=T+B,U=R+B;_===!0?h.push(U,U+1,F):h.push(U+1,U,F),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bn extends Et{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new bn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Lc extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new D,_=new D,T=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],_),d(t[w+2],T),c(M,_,T,v)}function c(v,M,_,T){const w=T+1,b=[];for(let A=0;A<=w;A++){b[A]=[];const S=v.clone().lerp(_,A/w),y=M.clone().lerp(_,A/w),R=w-A;for(let B=0;B<=R;B++)B===0&&A===w?b[A][B]=S:b[A][B]=S.clone().lerp(y,B/R)}for(let A=0;A<w;A++)for(let S=0;S<2*(w-A)-1;S++){const y=Math.floor(S/2);S%2===0?(f(b[A][y+1]),f(b[A+1][y]),f(b[A][y])):(f(b[A][y+1]),f(b[A+1][y+1]),f(b[A+1][y]))}}function l(v){const M=new D;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const v=new D;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const _=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(_,1-T)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){const M=o[v+0],_=o[v+2],T=o[v+4],w=Math.max(M,_,T),b=Math.min(M,_,T);w>.9&&b<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){const _=v*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){const v=new D,M=new D,_=new D,T=new D,w=new Me,b=new Me,A=new Me;for(let S=0,y=0;S<r.length;S+=9,y+=6){v.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),w.set(o[y+0],o[y+1]),b.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),T.copy(v).add(M).add(_).divideScalar(3);const R=m(T);x(w,y+0,v,R),x(b,y+2,M,R),x(A,y+4,_,R)}}function x(v,M,_,T){T<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lc(e.vertices,e.indices,e.radius,e.details)}}class Gs extends Lc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gs(e.radius,e.detail)}}class zo extends gd{constructor(e){super(e),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new gd().fromJSON(s))}return this}}const U1={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Zp(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=z1(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Ho(r,o,t,a,c,d,0),o}};function Zp(i,e,t,n,s){let r,o;if(s===Z1(i,e,t,n)>0)for(r=e;r<t;r+=n)o=xd(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=xd(r,i[r],i[r+1],o);return o&&Pc(o,o.next)&&(Vo(o),o=o.next),o}function zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Pc(t,t.next)||Wt(t.prev,t,t.next)===0)){if(Vo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ho(i,e,t,n,s,r,o){if(!i)return;!o&&r&&X1(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?F1(i,n,s,r):O1(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Vo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=B1(zs(i),e,t),Ho(i,e,t,n,s,r,2)):o===2&&k1(i,e,t,n,s,r):Ho(zs(i),e,t,n,s,r,1);break}}}function O1(i){const e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&xr(s,a,r,c,o,l,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function F1(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Wt(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=Gu(d,g,e,t,n),v=Gu(x,m,e,t,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&xr(a,h,c,u,l,f,M.x,M.y)&&Wt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&xr(a,h,c,u,l,f,_.x,_.y)&&Wt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&xr(a,h,c,u,l,f,M.x,M.y)&&Wt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&xr(a,h,c,u,l,f,_.x,_.y)&&Wt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function B1(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!Pc(s,r)&&Jp(s,n,n.next,r)&&Go(s,r)&&Go(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Vo(n),Vo(n.next),n=i=r),n=n.next}while(n!==i);return zs(n)}function k1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Y1(o,a)){let c=Qp(o,a);o=zs(o,o.next),c=zs(c,c.next),Ho(o,e,t,n,s,r,0),Ho(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function z1(i,e,t,n){const s=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Zp(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(q1(l));for(s.sort(H1),r=0;r<s.length;r++)t=G1(s[r],t);return t}function H1(i,e){return i.x-e.x}function G1(i,e){const t=V1(i,e);if(!t)return e;const n=Qp(t,i);return zs(n,n.next),zs(t,t.next)}function V1(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&xr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Go(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&W1(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function W1(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function X1(i,e,t,n){let s=i;do s.z===0&&(s.z=Gu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$1(s)}function $1(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Gu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function q1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Y1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!K1(i,e)&&(Go(i,e)&&Go(e,i)&&j1(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||Pc(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Pc(i,e){return i.x===e.x&&i.y===e.y}function Jp(i,e,t,n){const s=Oa(Wt(i,e,t)),r=Oa(Wt(i,e,n)),o=Oa(Wt(t,n,i)),a=Oa(Wt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ua(i,t,e)||r===0&&Ua(i,n,e)||o===0&&Ua(t,i,n)||a===0&&Ua(t,e,n))}function Ua(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oa(i){return i>0?1:i<0?-1:0}function K1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Jp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Go(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function j1(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qp(i,e){const t=new Vu(i.i,i.x,i.y),n=new Vu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xd(i,e,t,n){const s=new Vu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Z1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Ro{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ro.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];_d(e),vd(n,e);let o=e.length;t.forEach(_d);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,vd(n,t[c]);const a=U1.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function _d(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Br extends St{constructor(e=new zo([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:J1;let M,_=!1,T,w,b,A;p&&(M=p.getSpacedPoints(h),_=!0,f=!1,T=p.computeFrenetFrames(h,!1),w=new D,b=new D,A=new D),f||(m=0,d=0,g=0,x=0);const S=a.extractPoints(l);let y=S.shape;const R=S.holes;if(!Ro.isClockWise(y)){y=y.reverse();for(let ce=0,ge=R.length;ce<ge;ce++){const k=R[ce];Ro.isClockWise(k)&&(R[ce]=k.reverse())}}const F=Ro.triangulateShape(y,R),U=y;for(let ce=0,ge=R.length;ce<ge;ce++){const k=R[ce];y=y.concat(k)}function N(ce,ge,k){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(ge,k)}const H=y.length,G=F.length;function P(ce,ge,k){let We,_e,Fe;const Re=ce.x-ge.x,Xe=ce.y-ge.y,be=k.x-ce.x,C=k.y-ce.y,E=Re*Re+Xe*Xe,ee=Re*C-Xe*be;if(Math.abs(ee)>Number.EPSILON){const de=Math.sqrt(E),me=Math.sqrt(be*be+C*C),q=ge.x-Xe/de,ne=ge.y+Re/de,pe=k.x-C/me,ue=k.y+be/me,we=((pe-q)*C-(ue-ne)*be)/(Re*C-Xe*be);We=q+Re*we-ce.x,_e=ne+Xe*we-ce.y;const ae=We*We+_e*_e;if(ae<=2)return new Me(We,_e);Fe=Math.sqrt(ae/2)}else{let de=!1;Re>Number.EPSILON?be>Number.EPSILON&&(de=!0):Re<-Number.EPSILON?be<-Number.EPSILON&&(de=!0):Math.sign(Xe)===Math.sign(C)&&(de=!0),de?(We=-Xe,_e=Re,Fe=Math.sqrt(E)):(We=Re,_e=Xe,Fe=Math.sqrt(E/2))}return new Me(We/Fe,_e/Fe)}const O=[];for(let ce=0,ge=U.length,k=ge-1,We=ce+1;ce<ge;ce++,k++,We++)k===ge&&(k=0),We===ge&&(We=0),O[ce]=P(U[ce],U[k],U[We]);const Q=[];let K,X=O.concat();for(let ce=0,ge=R.length;ce<ge;ce++){const k=R[ce];K=[];for(let We=0,_e=k.length,Fe=_e-1,Re=We+1;We<_e;We++,Fe++,Re++)Fe===_e&&(Fe=0),Re===_e&&(Re=0),K[We]=P(k[We],k[Fe],k[Re]);Q.push(K),X=X.concat(K)}for(let ce=0;ce<m;ce++){const ge=ce/m,k=d*Math.cos(ge*Math.PI/2),We=g*Math.sin(ge*Math.PI/2)+x;for(let _e=0,Fe=U.length;_e<Fe;_e++){const Re=N(U[_e],O[_e],We);j(Re.x,Re.y,-k)}for(let _e=0,Fe=R.length;_e<Fe;_e++){const Re=R[_e];K=Q[_e];for(let Xe=0,be=Re.length;Xe<be;Xe++){const C=N(Re[Xe],K[Xe],We);j(C.x,C.y,-k)}}}const W=g+x;for(let ce=0;ce<H;ce++){const ge=f?N(y[ce],X[ce],W):y[ce];_?(b.copy(T.normals[0]).multiplyScalar(ge.x),w.copy(T.binormals[0]).multiplyScalar(ge.y),A.copy(M[0]).add(b).add(w),j(A.x,A.y,A.z)):j(ge.x,ge.y,0)}for(let ce=1;ce<=h;ce++)for(let ge=0;ge<H;ge++){const k=f?N(y[ge],X[ge],W):y[ge];_?(b.copy(T.normals[ce]).multiplyScalar(k.x),w.copy(T.binormals[ce]).multiplyScalar(k.y),A.copy(M[ce]).add(b).add(w),j(A.x,A.y,A.z)):j(k.x,k.y,u/h*ce)}for(let ce=m-1;ce>=0;ce--){const ge=ce/m,k=d*Math.cos(ge*Math.PI/2),We=g*Math.sin(ge*Math.PI/2)+x;for(let _e=0,Fe=U.length;_e<Fe;_e++){const Re=N(U[_e],O[_e],We);j(Re.x,Re.y,u+k)}for(let _e=0,Fe=R.length;_e<Fe;_e++){const Re=R[_e];K=Q[_e];for(let Xe=0,be=Re.length;Xe<be;Xe++){const C=N(Re[Xe],K[Xe],We);_?j(C.x,C.y+M[h-1].y,M[h-1].x+k):j(C.x,C.y,u+k)}}}I(),z();function I(){const ce=s.length/3;if(f){let ge=0,k=H*ge;for(let We=0;We<G;We++){const _e=F[We];oe(_e[2]+k,_e[1]+k,_e[0]+k)}ge=h+m*2,k=H*ge;for(let We=0;We<G;We++){const _e=F[We];oe(_e[0]+k,_e[1]+k,_e[2]+k)}}else{for(let ge=0;ge<G;ge++){const k=F[ge];oe(k[2],k[1],k[0])}for(let ge=0;ge<G;ge++){const k=F[ge];oe(k[0]+H*h,k[1]+H*h,k[2]+H*h)}}n.addGroup(ce,s.length/3-ce,0)}function z(){const ce=s.length/3;let ge=0;$(U,ge),ge+=U.length;for(let k=0,We=R.length;k<We;k++){const _e=R[k];$(_e,ge),ge+=_e.length}n.addGroup(ce,s.length/3-ce,1)}function $(ce,ge){let k=ce.length;for(;--k>=0;){const We=k;let _e=k-1;_e<0&&(_e=ce.length-1);for(let Fe=0,Re=h+m*2;Fe<Re;Fe++){const Xe=H*Fe,be=H*(Fe+1),C=ge+We+Xe,E=ge+_e+Xe,ee=ge+_e+be,de=ge+We+be;le(C,E,ee,de)}}}function j(ce,ge,k){c.push(ce),c.push(ge),c.push(k)}function oe(ce,ge,k){ye(ce),ye(ge),ye(k);const We=s.length/3,_e=v.generateTopUV(n,s,We-3,We-2,We-1);Ne(_e[0]),Ne(_e[1]),Ne(_e[2])}function le(ce,ge,k,We){ye(ce),ye(ge),ye(We),ye(ge),ye(k),ye(We);const _e=s.length/3,Fe=v.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);Ne(Fe[0]),Ne(Fe[1]),Ne(Fe[3]),Ne(Fe[1]),Ne(Fe[2]),Ne(Fe[3])}function ye(ce){s.push(c[ce*3+0]),s.push(c[ce*3+1]),s.push(c[ce*3+2])}function Ne(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Q1(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hu[s.type]().fromJSON(s)),new Br(n,e.options)}}const J1={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,c),new Me(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-u),new Me(f,1-g),new Me(x,1-p)]:[new Me(a,1-c),new Me(h,1-u),new Me(d,1-g),new Me(m,1-p)]}};function Q1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Vi extends Lc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vi(e.radius,e.detail)}}class Dh extends St{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/s,d=new D,g=new Me;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const v=p+m,M=v,_=v+n+1,T=v+n+2,w=v+1;a.push(M,_,w),a.push(_,T,w)}}this.setIndex(a),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ps extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,f=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const v=[],M=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){const w=T/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-M),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const M=h[p][v+1],_=h[p][v],T=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&d.push(M,_,w),(p!==n-1||c<Math.PI)&&d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ms extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class $e extends pi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tp,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xi extends $e{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Fa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ey(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ty(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Md(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function em(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class Qo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class ny extends Qo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nf,endingEnd:nf}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sf:r=e,a=2*t-n;break;case rf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sf:o=e,c=2*n-t;break;case rf:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+v*o[l+T]+M*o[c+T]+_*o[u+T];return r}}class iy extends Qo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}}class sy extends Qo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ri{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fa(t,this.TimeBufferType),this.values=Fa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fa(e.times,Array),values:Fa(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new iy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ny(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Oo:t=this.InterpolantFactoryMethodDiscrete;break;case Fo:t=this.InterpolantFactoryMethodLinear;break;case qc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ey(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=Fo;class Xr extends Ri{constructor(e,t,n){super(e,t,n)}}Xr.prototype.ValueTypeName="bool";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=Oo;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;class tm extends Ri{}tm.prototype.ValueTypeName="color";class kr extends Ri{}kr.prototype.ValueTypeName="number";class ry extends Qo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let h=l+a;l!==h;l+=4)ii.slerpFlat(r,0,o,l-a,o,l,c);return r}}class zr extends Ri{InterpolantFactoryMethodLinear(e){return new ry(this.times,this.values,this.getValueSize(),e)}}zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;class $r extends Ri{constructor(e,t,n){super(e,t,n)}}$r.prototype.ValueTypeName="string";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Oo;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;class Hr extends Ri{}Hr.prototype.ValueTypeName="vector";class oy{constructor(e="",t=-1,n=[],s=C0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ti(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(cy(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Ri.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=ty(c);c=Md(c,1,h),l=Md(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new kr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,x){if(d.length!==0){const m=[],p=[];em(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(const x in d){const m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){const M=f[g];m.push(M.time),p.push(M.morphTarget===x?1:0)}s.push(new kr(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(Hr,d+".position",f,"pos",s),n(zr,d+".quaternion",f,"rot",s),n(Hr,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function ay(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return kr;case"vector":case"vector2":case"vector3":case"vector4":return Hr;case"color":return tm;case"quaternion":return zr;case"bool":case"boolean":return Xr;case"string":return $r}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function cy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=ay(i.type);if(i.times===void 0){const t=[],n=[];em(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const us={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class ly{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const uy=new ly;class qr{constructor(e){this.manager=e!==void 0?e:uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}qr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ui={};class hy extends Error{constructor(e,t){super(e),this.response=t}}class nm extends qr{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=us.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Ui[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let x=0;const m=new ReadableStream({start(p){v();function v(){u.read().then(({done:M,value:_})=>{if(M)p.close();else{x+=_.byteLength;const T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,b=h.length;w<b;w++){const A=h[w];A.onProgress&&A.onProgress(T)}p.enqueue(_),v()}},M=>{p.error(M)})}}});return new Response(m)}else throw new hy(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{us.add(e,l);const h=Ui[e];delete Ui[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=Ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ui[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class fy extends qr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=us.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Bo("img");function c(){h(),us.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class dy extends qr{constructor(e){super(e)}load(e,t,n,s){const r=new rn,o=new fy(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ic extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class im extends Ic{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Rl=new He,yd=new D,Sd=new D;class Nh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bh,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),Sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sd),t.updateMatrixWorld(),Rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class py extends Nh{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Or*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Ps extends Ic{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new py}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const wd=new He,ao=new D,Cl=new D;class my extends Nh{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ao.setFromMatrixPosition(e.matrixWorld),n.position.copy(ao),Cl.copy(n.position),Cl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cl),n.updateMatrixWorld(),s.makeTranslation(-ao.x,-ao.y,-ao.z),wd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wd)}}class Uh extends Ic{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new my}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class gy extends Nh{constructor(){super(new Eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sm extends Ic{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new gy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Co{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class xy extends qr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=us.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return us.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),us.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});us.add(e,c),r.manager.itemStart(e)}}const Oh="\\[\\]\\.:\\/",_y=new RegExp("["+Oh+"]","g"),Fh="[^"+Oh+"]",vy="[^"+Oh.replace("\\.","")+"]",My=/((?:WC+[\/:])*)/.source.replace("WC",Fh),yy=/(WCOD+)?/.source.replace("WCOD",vy),Sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),by=new RegExp("^"+My+yy+Sy+wy+"$"),Ey=["material","materials","bones","map"];class Ty{constructor(e,t,n){const s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ct{constructor(e,t,n){this.path=t,this.parsedPath=n||Ct.parseTrackName(t),this.node=Ct.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ct.Composite(e,t,n):new Ct(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_y,"")}static parseTrackName(e){const t=by.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Ey.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Ct.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ct.Composite=Ty;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const bd=new He;class Ay{constructor(e,t,n=0,s=1/0){this.ray=new Ko(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new wh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bd),this}intersectObject(e,t=!0,n=[]){return Wu(e,this,n,t),n.sort(Ed),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Wu(e[s],this,n,t);return n.sort(Ed),n}}function Ed(i,e){return i.distance-e.distance}function Wu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Wu(r[o],e,t,!0)}}class Ry extends Cc{constructor(e=10,t=10,n=4473924,s=8947848){n=new Le(n),s=new Le(s);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,g=-a;f<=t;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const x=f===r?n:s;x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3}const h=new St;h.setAttribute("position",new nt(c,3)),h.setAttribute("color",new nt(l,3));const u=new Zo({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dh);function Hi(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new St;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Td(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const g=Td(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Td(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new en(o,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){const x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Ad(i,e){if(e===L0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Uu||e===Ep){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Uu)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class rm extends qr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dy(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new Vy(t)}),this.register(function(t){return new Wy(t)}),this.register(function(t){return new Xy(t)}),this.register(function(t){return new Oy(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new By(t)}),this.register(function(t){return new ky(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new zy(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Gy(t)}),this.register(function(t){return new Hy(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new $y(t)}),this.register(function(t){return new qy(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Co.extractUrlBase(e);o=Co.resolveURL(l,this.path)}else o=Co.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new nm(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===om){try{o[mt.KHR_BINARY_GLTF]=new Yy(e)}catch(u){s&&s(u);return}r=JSON.parse(o[mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new aS(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case mt.KHR_MATERIALS_UNLIT:o[u]=new Py;break;case mt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ky(r,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:o[u]=new jy;break;case mt.KHR_MESH_QUANTIZATION:o[u]=new Zy;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Cy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ly{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new Le(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Pn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new sm(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Uh(h),l.distance=u;break;case"spot":l=new Ps(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Fi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Py{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){const s=[];e.color=new Le(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Pn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Jt))}return Promise.all(s)}}class Iy{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Dy{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(r)}}class Ny{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Uy{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Oy{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Pn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Jt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Fy{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class By{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(a[0],a[1],a[2],Pn),Promise.all(r)}}class ky{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class zy{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(a[0],a[1],a[2],Pn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Jt)),Promise.all(r)}}class Hy{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Gy{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Vy{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Wy{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Xy{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class $y{constructor(e){this.name=mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class qy{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Xn.TRIANGLES&&l.mode!==Xn.TRIANGLE_STRIP&&l.mode!==Xn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const g of u){const x=new He,m=new D,p=new ii,v=new D(1,1,1),M=new Yi(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),M.setMatrixAt(_,x.compose(m,p,v));for(const _ in c)if(_==="_COLOR_0"){const T=c[_];M.instanceColor=new ku(T.array,T.itemSize,T.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Nt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const om="glTF",co=12,Rd={JSON:1313821514,BIN:5130562};class Yy{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==om)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-co,r=new DataView(e,co);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Rd.JSON){const l=new Uint8Array(e,co+o,a);this.content=n.decode(l)}else if(c===Rd.BIN){const l=co+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ky{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=Xu[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=Xu[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Er[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const g in d.attributes){const x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,Pn,f)})})}}class jy{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Zy{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}}class am extends Qo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,v=1-m,M=p-f+u;for(let _=0;_!==a;_++){const T=o[x+_+a],w=o[x+_+c]*h,b=o[g+_+a],A=o[g+_]*h;r[_]=v*T+M*w+m*b+p*A}return r}}const Jy=new ii;class Qy extends am{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Jy.fromArray(r).normalize().toArray(r),r}}const Xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cd={9728:Cn,9729:$t,9984:mp,9985:Ja,9986:fo,9987:Zn},Ld={33071:ls,33648:lc,10497:wi},Ll={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},eS={CUBICSPLINE:void 0,LINEAR:Fo,STEP:Oo},Pl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function tS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new $e({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$i})),i.DefaultMaterial}function bs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function nS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function iS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sS(i){let e;const t=i.extensions&&i.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Il(t.attributes):e=i.indices+":"+Il(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Il(i.targets[n]);return e}function Il(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $u(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const oS=new He;class aS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Cy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new dy(this.options.manager):this.textureLoader=new xy(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return bs(r,a,s),Fi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Co.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Ll[s.type],a=Er[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new en(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Ll[s.type],l=Er[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let x,m;if(d&&d!==u){const p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let M=t.cache.get(v);M||(x=new l(a,p*d,s.count*d/h),M=new Vp(x,d/h),t.cache.add(v,M)),m=new ko(M,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new en(x,c,g);if(s.sparse!==void 0){const p=Ll.SCALAR,v=Er[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new v(o[1],M,s.sparse.count*p),w=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new en(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,A=T.length;b<A;b++){const S=T[b];if(m.setX(S,w[b*c]),c>=2&&m.setY(S,w[b*c+1]),c>=3&&m.setZ(S,w[b*c+2]),c>=4&&m.setW(S,w[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Cd[f.magFilter]||$t,h.minFilter=Cd[f.minFilter]||Zn,h.wrapS=Ld[f.wrapS]||wi,h.wrapT=Ld[f.wrapT]||wi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Cn&&h.minFilter!==$t,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){const m=new rn(x);m.needsUpdate=!0,f(m)}),t.load(Co.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Fi(u,o),u.userData.mimeType=o.mimeType||rS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[mt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Lh,pi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Zo,pi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return $e}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[mt.KHR_MATERIALS_UNLIT]){const u=s[mt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Le(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Pn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Jt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=sn);const h=r.alphaMode||Pl.OPAQUE;if(h===Pl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Pl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Bt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Bt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Bt){const u=r.emissiveFactor;a.emissive=new Le().setRGB(u[0],u[1],u[2],Pn)}return r.emissiveTexture!==void 0&&o!==Bt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Jt)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Fi(u,r),t.associations.set(u,{materials:e}),r.extensions&&bs(s,u,r),u})}createUniqueName(e){const t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Pd(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=sS(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Pd(new St,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?tS(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const x=h[d],m=o[d];let p;const v=l[d];if(m.mode===Xn.TRIANGLES||m.mode===Xn.TRIANGLE_STRIP||m.mode===Xn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new x1(x,v):new fe(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Xn.TRIANGLE_STRIP?p.geometry=Ad(p.geometry,Ep):m.mode===Xn.TRIANGLE_FAN&&(p.geometry=Ad(p.geometry,Uu));else if(m.mode===Xn.LINES)p=new Cc(x,v);else if(m.mode===Xn.LINE_STRIP)p=new Ch(x,v);else if(m.mode===Xn.LINE_LOOP)p=new M1(x,v);else if(m.mode===Xn.POINTS)p=new $p(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&iS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Fi(p,r),m.extensions&&bs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&bs(s,u[0],r),u[0];const f=new tt;r.extensions&&bs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yn(dt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Eh(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new He;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Rh(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let v=0,M=f.length;v<M;v++){const _=f[v],T=d[v],w=g[v],b=x[v],A=m[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const S=n._createAnimationTracks(_,T,w,b,A);if(S)for(let y=0;y<S.length;y++)p.push(S[y])}return new oy(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,oS)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Xp:l.length>1?h=new tt:l.length===1?h=l[0]:h=new Nt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Fi(h,r),r.extensions&&bs(n,h,r),r.matrix!==void 0){const u=new He;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new tt;n.name&&(r.name=s.createUniqueName(n.name)),Fi(r,n),n.extensions&&bs(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof pi||f instanceof rn)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];is[r.path]===is.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(is[r.path]){case is.weights:l=kr;break;case is.rotation:l=zr;break;case is.position:case is.scale:l=Hr;break;default:switch(n.itemSize){case 1:l=kr;break;case 2:case 3:default:l=Hr;break}break}const h=s.interpolation!==void 0?eS[s.interpolation]:Fo,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const g=new l(c[f]+"."+is[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=$u(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof zr?Qy:am;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function cS(i,e,t){const n=e.attributes,s=new Dn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){const h=$u(Er[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new D,c=new D;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const x=$u(Er[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Ei;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Pd(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=Xu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return _t.workingColorSpace!==Pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),Fi(i,e),cS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?nS(i,e.targets,t):i})}const cm=-.0359113,lS=214.155,lm=-930,un=450,Gr=30,qu=150,Lo=11,dc=-.3,pc=12,Yu=12.7,go=2.6,Ku=20,uS=75,ju=15,hS=40,fS=45,Id=6,Dc=-Gr+.6,dS=15914683,pS="1770112330",mc=un*2,um=Math.atan(cm),gc=Math.cos(um),xc=Math.sin(um),Zu=-xc,Ju=gc,Qu=lm,eh=cm*lm+lS;function Bh(i,e){return{x:Qu+i*gc+e*Zu,z:eh+i*xc+e*Ju}}const mS=new He().set(Zu,0,Ju,-(Qu*Zu+eh*Ju),0,1,0,-Gr,-gc,0,-xc,Qu*gc+eh*xc,0,0,0,1);function Dd(i,e,t){const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)}function hm(i,e){const t=Gr+dc;if(i<0){const n=-i;if(n<=pc)return t;const s=Gr+go-.1;return n<=Ku?s:dt.lerp(s,e,Dd(Ku,uS,n))}return i<=ju?t:dt.lerp(t,e,Dd(ju,hS,i))}function kh(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gS(i){const e=i.geometry,t=e.attributes.position,n=e.attributes.uv,s=t.count,r=new Float64Array(s*3),o=new D;let a=1/0,c=1/0,l=-1/0,h=-1/0;for(let p=0;p<s;p++)o.fromBufferAttribute(t,p).applyMatrix4(i.matrixWorld),r[p*3]=o.x,r[p*3+1]=o.y,r[p*3+2]=o.z,a=Math.min(a,o.x),l=Math.max(l,o.x),c=Math.min(c,o.z),h=Math.max(h,o.z);const u=e.index?e.index.array:Array.from({length:s},(p,v)=>v),f=48,d=(l-a)/f,g=(h-c)/f,x=Array.from({length:f*f},()=>[]),m=(p,v)=>[Math.min(f-1,Math.max(0,Math.floor((p-a)/d))),Math.min(f-1,Math.max(0,Math.floor((v-c)/g)))];for(let p=0;p<u.length;p+=3){const v=u[p],M=u[p+1],_=u[p+2],T=[r[v*3],r[M*3],r[_*3]],w=[r[v*3+2],r[M*3+2],r[_*3+2]],[b,A]=m(Math.min(...T),Math.min(...w)),[S,y]=m(Math.max(...T),Math.max(...w));for(let R=A;R<=y;R++)for(let B=b;B<=S;B++)x[R*f+B].push(p)}return function(v,M){const[_,T]=m(v,M);for(const w of x[T*f+_]){const b=u[w],A=u[w+1],S=u[w+2],y=r[b*3],R=r[b*3+2],B=r[A*3],F=r[A*3+2],U=r[S*3],N=r[S*3+2],H=(F-N)*(y-U)+(U-B)*(R-N);if(Math.abs(H)<1e-9)continue;const G=((F-N)*(v-U)+(U-B)*(M-N))/H,P=((N-R)*(v-U)+(y-U)*(M-N))/H,O=1-G-P;if(G<-1e-6||P<-1e-6||O<-1e-6)continue;const Q=G*r[b*3+1]+P*r[A*3+1]+O*r[S*3+1],K=n?G*n.getX(b)+P*n.getX(A)+O*n.getX(S):0,X=n?G*n.getY(b)+P*n.getY(A)+O*n.getY(S):0;return{h:Q,u:K,v:X}}return null}}function xS(i){return(e,t)=>{const{x:n,z:s}=Bh(e,t),r=i(n,s);return hm(t,r?r.h:0)-Gr}}function _S(i=256,e=7){const t=kh(e);let n=new Float32Array(i*i).map(()=>t());for(let c=0;c<2;c++){const l=new Float32Array(i*i);for(let h=0;h<i;h++)for(let u=0;u<i;u++){let f=0;for(let d=-1;d<=1;d++)for(let g=-1;g<=1;g++)f+=n[(h+d+i)%i*i+(u+g+i)%i];l[h*i+u]=f/9}n=l}let s=1/0,r=-1/0;for(const c of n)s=Math.min(s,c),r=Math.max(r,c);const o=new Uint8Array(i*i*4);for(let c=0;c<i*i;c++){const l=Math.round(255*(n[c]-s)/(r-s));o.set([l,l,l,255],c*4)}const a=new Ki(o,i,i);return a.wrapS=a.wrapT=wi,a.magFilter=$t,a.minFilter=Zn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function vS(){const t=kh(21),n=new Uint8Array(8192*4),s=16;for(let o=0;o<64/s;o++){let a=Math.floor(t()*20);const c=[];for(;a<168;)c.push(a),a+=18+Math.floor(t()*22);for(let l=0;l<c.length;l++){const h=.72+t()*.36,u=t()*14,f=[204+u,188+u*.6,160].map(d=>d*h);for(let d=c[l];d<(c[l+1]??168);d++)for(let g=o*s;g<(o+1)*s;g++){const x=(d%128+128)%128,m=g%s<2||d-c[l]<2,p=.93+t()*.12,v=m?[92,86,76]:f.map(M=>M*p);n.set([Math.min(255,v[0]),Math.min(255,v[1]),Math.min(255,v[2]),255],(g*128+x)*4)}}}const r=new Ki(n,128,64);return r.colorSpace=Jt,r.wrapS=r.wrapT=wi,r.magFilter=$t,r.minFilter=Zn,r.generateMipmaps=!0,r.needsUpdate=!0,r}function MS(){const i=new Set([-Lo,Lo,-pc,-Yu,-Ku,ju]);for(let n=-40;n<=40;n+=1.5)i.add(+n.toFixed(2));let e=40,t=2;for(;e<qu;)e=Math.min(qu,e+t),i.add(e),t=Math.min(12,t*1.15);for(e=-40,t=2;e>-600;)e=Math.max(-600,e-t),i.add(e),t=Math.min(20,t*1.1);return[...i].sort((n,s)=>n-s)}function yS(i,e){const t=new $e({map:i,roughness:1,metalness:0});return t.onBeforeCompile=n=>{n.uniforms.uDetail={value:e},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        float foam = 1.0 - smoothstep(0.0, 1.3, vLocalPos.y - (${Dc.toFixed(2)}));
        col = mix(col, vec3(0.86, 0.9, 0.88), foam * (0.55 + 0.4 * n1));
        diffuseColor.rgb = col;`)},t}function SS(i,e){const t=MS(),n=Math.round(un/3),s=[],r=[],o=[];for(let h=0;h<=n;h++){const u=h/n*un;for(const f of t){const{x:d,z:g}=Bh(u,f),x=i(d,g)||{h:0,u:0,v:0};s.push(f,hm(f,x.h)-Gr,-u),r.push(x.u,x.v)}}const a=t.length;for(let h=0;h<n;h++)for(let u=0;u<a-1;u++){const f=h*a+u,d=f+a;o.push(f,f+1,d,d,f+1,d+1)}const c=new St;if(c.setAttribute("position",new nt(s,3)),c.setAttribute("uv",new nt(r,2)),c.setIndex(o),c.computeVertexNormals(),c.attributes.normal.getY(Math.floor(a/2))<0){for(let h=0;h<o.length;h+=3)[o[h+1],o[h+2]]=[o[h+2],o[h+1]];c.setIndex(o),c.computeVertexNormals()}const l=new fe(c,e);return l.name="amalfi-terrain",l.receiveShadow=!0,l}function wS(){const i=vS();i.repeat.set(un/2.6,go/1.3);const e=un,t=new fe(new Ce(Yu-pc,go-dc,e),new $e({map:i,roughness:.95}));t.position.set(-24.7/2,(go+dc)/2,-e/2),t.name="amalfi-wall",t.receiveShadow=!0,t.castShadow=!0;const n=new fe(new Ce(Yu-pc+.2,.16,e),new $e({color:15130059,roughness:.8}));return n.position.set(-24.7/2,go+.08,-e/2),n.name="amalfi-wall-cap",n.receiveShadow=!0,[t,n]}const _c=[15254138,15920352,15316130,15783048,14260844,16117990];function _i(i,e,t,n,s){const r=new Ce(i,e,t);r.applyMatrix4(s);const o=new Le(n),a=[];for(let c=0;c<r.attributes.position.count;c++)a.push(o.r,o.g,o.b);return r.setAttribute("color",new nt(a,3)),r.deleteAttribute("uv"),r}function bS(i,e,t,n,s){const r=new bn(Math.SQRT1_2,1,4,1);r.rotateY(Math.PI/4),r.scale(e,t,i),r.translate(0,t/2,0),r.applyMatrix4(s);const o=(r.index,r),a=new Le(n),c=[];for(let l=0;l<o.attributes.position.count;l++)c.push(a.r,a.g,a.b);return o.setAttribute("color",new nt(c,3)),o.deleteAttribute("uv"),o.index,o}function Dl(i,e,t,n,s,r){const o=9+e()*5,a=7+e()*2.5,c=2+(e()<.45?1:0),l=3.1,h=[[-1,-1],[1,-1],[-1,1],[1,1],[0,0]].map(([p,v])=>t(n+p*o/2,s+v*a/2)),u=Math.min(...h)-.8,f=Math.max(...h),d=f+c*l,g=_c[Math.floor(e()*_c.length)],x=(p,v,M)=>new He().makeTranslation(s+p*r,v,-n+M);i.push(_i(a+.3,f-u+.4,o+.3,12167564,x(0,(u+f+.4)/2,0))),i.push(_i(a,d-f,o,g,x(0,(d+f)/2,0))),e()<.62?(i.push(_i(a+.25,.5,o+.25,15986662,x(0,d+.25,0))),i.push(_i(a-.6,.52,o-.6,g,x(0,d+.27,0))),e()<.5&&i.push(_i(2.4,2.2,2.6,g,x(-a*.2,d+1.1,o*.2)))):i.push(bS(o+.8,a+.8,2.2+e(),11818298,x(0,d,0)));const m=Math.max(2,Math.floor(o/2.6));for(let p=0;p<c;p++){const v=f+p*l+1.7;for(let M=0;M<m;M++){const _=(M-(m-1)/2)*(o/m);i.push(_i(.12,1.45,.95,2832964,x(a/2+.02,v,_))),i.push(_i(.1,1.5,.42,4025163,x(a/2+.05,v,_-.72))),i.push(_i(.1,1.5,.42,4025163,x(a/2+.05,v,_+.72)))}}if(c>1){const p=f+l;i.push(_i(1.1,.18,o*.8,15525592,x(a/2+.55,p,0))),i.push(_i(.08,.9,o*.8,16052714,x(a/2+1.06,p+.5,0)))}return{s:n,d:s,r:Math.max(o,a)/2+2}}function ES(i,e){const t=[],n=[];for(let o=18+i()*15;o<un-18;o+=48+i()*40)n.push(Dl(t,i,e,o,-(26+i()*14),1));for(let o=40+i()*30;o<un-20;o+=90+i()*60)n.push(Dl(t,i,e,o,-(52+i()*16),1));for(let o=70+i()*40;o<un-30;o+=150+i()*80)n.push(Dl(t,i,e,o,24+i()*6,-1));const s=Hi(t,!1);t.forEach(o=>o.dispose());const r=new fe(s,new $e({vertexColors:!0,roughness:.86}));return r.name="amalfi-villas",r.castShadow=!0,r.receiveShadow=!0,{mesh:r,spots:n}}const Nd=[12855420,14702238,13777514,15986406,15306672];function TS(i,e,t){const n=[],s=[],r=(x,m,p=0)=>t.every(v=>Math.hypot(v.s-x,v.d-m)>v.r+p),o=x=>x>4&&x<un-4,a=(x,m,p)=>{if(!o(m))return;const v=Math.min(e(m,p),e(m+.8,p),e(m-.8,p),e(m,p+.8),e(m,p-.8))-.3;if(v<Dc+2)return;const M=p,_=-m;if(x==="cypress"){const T=7+i()*5,w=.85+i()*.5;n.push([M,v,_,.18,1.6,.18]),s.push([M,v+1.2+T/2,_,w,T/2,w,2837039])}else if(x==="pine"){const T=6+i()*4,w=2.8+i()*1.6;n.push([M,v,_,.26,T,.26]),s.push([M,v+T+.4,_,w,1.1+i()*.5,w*(.85+i()*.3),3956275])}else if(x==="lemon"){const T=.9+i()*.4;n.push([M,v,_,.1,.8,.1]),s.push([M,v+.8+T*.7,_,T,T*.8,T,i()<.5?3103274:3828270])}else if(x==="flower"){const T=.55+i()*.4;n.push([M,v,_,.04,.3,.04]),s.push([M,v+.35+T*.6,_,T,T*.75,T,Nd[Math.floor(i()*Nd.length)]])}else{const T=1.6+i()*.9;n.push([M,v,_,.2,1.6,.2]),s.push([M,v+1.6+T*.55,_,T,T*.65,T,7767130])}};for(let x=6;x<un-6;x+=3.6)if(!(Math.sin(x*.021)<-.25))for(const m of[-15.4,-18.3])r(x,m,1.5)&&i()<.85&&a("lemon",x+i()*.6,m+i()*.4);for(const x of t)if(x.d<0)for(const m of[-1,1])i()<.8&&a("cypress",x.s+m*(x.r+1.5),x.d+(i()-.5)*4);for(let x=0;x<70;x++){const m=i()*un,p=-(22+i()*55);r(m,p,2)&&a(i()<.55?"olive":"cypress",m,p)}for(let x=0;x<26;x++){const m=i()*un,p=-(28+i()*48);r(m,p,4)&&a("pine",m,p)}for(let x=8;x<un-8;x+=5+i()*9)Math.sin(x*.037+1.3)>-.2&&a("flower",x,12.7+i()*1.4);for(let x=8;x<un-8;x+=4+i()*7)Math.sin(x*.029)>.1&&r(x,-13.6,1)&&a("flower",x,-13.5-i()*.3);for(const x of t)for(let m=0;m<4;m++)a("flower",x.s+(i()-.5)*x.r*1.6,x.d+Math.sign(-x.d)*(x.r*.55+i()));for(let x=0;x<16;x++){const m=i()*un,p=19+i()*14;r(m,p,4)&&a(i()<.5?"pine":"olive",m,p)}const c=new Et(.7,1,1,7);c.translate(0,.5,0);const l=new Vi(1,2),h=new Yi(c,new $e({color:5916214,roughness:.95}),n.length),u=new Yi(l,new $e({color:16777215,roughness:.9}),s.length),f=new He,d=new ii,g=new Le;return n.forEach(([x,m,p,v,M,_],T)=>h.setMatrixAt(T,f.compose(new D(x,m,p),d,new D(v,M,_)))),s.forEach(([x,m,p,v,M,_,T],w)=>{d.setFromAxisAngle(new D(0,1,0),i()*Math.PI*2),u.setMatrixAt(w,f.compose(new D(x,m,p),d,new D(v,M,_))),u.setColorAt(w,g.setHex(T).multiplyScalar(.85+i()*.3))}),[h,u].forEach(x=>{x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),x.castShadow=!0,x.receiveShadow=!0}),u.instanceColor&&(u.instanceColor.needsUpdate=!0),h.name="amalfi-trunks",u.name="amalfi-crowns",[h,u]}function AS(i,e,t){const n=[],s=[],r=(x,m)=>t.every(p=>Math.hypot(p.s-x,p.d-m)>p.r+3);let o=0;for(;s.length<760&&o++<8e3;){const x=5+i()*(un-10),p=i()<.1?42+i()*45:-(72+Math.pow(i(),1.3)*300);if(!r(x,p)||Math.sin(x*.031+p*.045)+Math.sin(x*.011-p*.023)<-.4)continue;const v=e(x,p);if(v<Dc+3||Math.abs(e(x,p+2)-e(x,p-2))/4>1.4)continue;const _=Math.min(v,e(x,p+1.5),e(x,p-1.5))-.4,T=i();if(T<.35){const w=7+i()*5,b=3+i()*2;n.push([p,_,-x,.3,w,.3]),s.push([p,_+w+.4,-x,b,1.3+i()*.5,b,3824176])}else if(T<.55){const w=8+i()*6,b=1+i()*.5;n.push([p,_,-x,.2,1.5,.2]),s.push([p,_+1.2+w/2,-x,b,w/2,b,2639401])}else{const w=2.2+i()*2.4;s.push([p,_+w*.45,-x,w,w*.6,w,i()<.5?3428394:5662783])}}const a=new Et(.7,1,1,5);a.translate(0,.5,0);const c=new Vi(1,1),l=new Yi(a,new $e({color:5916214,roughness:.95}),n.length),h=new Yi(c,new $e({color:16777215,roughness:.9,flatShading:!0}),s.length),u=new He,f=new ii,d=new Le,g=new D(0,1,0);return n.forEach(([x,m,p,v,M,_],T)=>l.setMatrixAt(T,u.compose(new D(x,m,p),f.identity(),new D(v,M,_)))),s.forEach(([x,m,p,v,M,_,T],w)=>{f.setFromAxisAngle(g,i()*Math.PI*2),h.setMatrixAt(w,u.compose(new D(x,m,p),f,new D(v,M,_))),h.setColorAt(w,d.setHex(T).multiplyScalar(.8+i()*.35))}),[l,h].forEach(x=>{x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),x.castShadow=!1,x.receiveShadow=!0}),h.instanceColor&&(h.instanceColor.needsUpdate=!0),l.name="amalfi-far-trunks",h.name="amalfi-far-crowns",[l,h]}function RS(){const i=new mi({side:hn,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Le(4161480)},uMid:{value:new Le(10273760)},uHorizon:{value:new Le(dS)},uSunDir:{value:new D(.55,.1,-1).normalize()},uSun:{value:new Le(16773590)},uGlow:{value:new Le(16758904)}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSun; uniform vec3 uGlow; varying vec3 vDir;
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
      }`}),e=new fe(new ps(560,32,16),i);return e.name="amalfi-sky",e.renderOrder=-1,e.frustumCulled=!1,e}function CS(i,e){const t=i.geometry.clone();t.applyMatrix4(new He().multiplyMatrices(mS,i.matrixWorld));const n=t.attributes.position,s=t.attributes._featureindex,r=n.count,o=g=>s?s.getX(g):"v"+g,a=new Set;for(let g=0;g<r;g++){const x=n.getX(g),m=-n.getZ(g);(m<Id||m>un-Id||x<-600||x>qu||x<0&&x>-80||x>=0&&x<fS)&&a.add(o(g))}const c=t.index?t.index.array:Array.from({length:r},(g,x)=>x),l=[],h=new Set;for(let g=0;g<c.length;g+=3){const x=c[g],m=c[g+1],p=c[g+2];a.has(o(x))||a.has(o(m))||a.has(o(p))||(l.push(x,m,p),h.add(s?o(x):0))}if(!l.length)return{mesh:null,count:0};t.setIndex(l),t.clearGroups();const u=new Le,f=new Float32Array(r*3);for(let g=0;g<r;g++){const x=s?s.getX(g):0;u.setHex(e?11818298:_c[Math.abs(Math.round(x*7919))%_c.length]),f.set([u.r,u.g,u.b],g*3)}t.setAttribute("color",new en(f,3)),t.computeBoundingSphere();const d=new fe(t,new $e({vertexColors:!0,roughness:.85}));return d.name=i.name,d.castShadow=!0,d.receiveShadow=!0,{mesh:d,count:h.size}}function LS(){const i={uTime:{value:0},uOffset:{value:0}},e=new $e({color:1415085,roughness:.14,metalness:.05});e.onBeforeCompile=n=>{n.uniforms.uTime=i.uTime,n.uniforms.uOffset=i.uOffset,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        normal = normalize(normal + (viewMatrix * vec4(0.05 * (w1 + 0.5 * w3), 0.0, 0.05 * (w2 + 0.5 * w3), 0.0)).xyz);`)};const t=new fe(new Ti(4e3,4e3,1,1),e);return t.rotation.x=-Math.PI/2,t.position.set(0,Dc,-400),t.receiveShadow=!0,t.name="amalfi-sea",{sea:t,uniforms:i}}function PS(i){let e=-1/0,t=0,n=0;const s=new He,r=new D;return i.traverse(o=>{if(o.name==="amalfi-terrain"){const a=o.geometry.attributes.position;for(let c=0;c<a.count;c++)Math.abs(a.getX(c))<=Lo&&(e=Math.max(e,a.getY(c)))}else if(o.isInstancedMesh)for(let a=0;a<o.count;a++){o.getMatrixAt(a,s),r.setFromMatrixPosition(s);const c=Math.max(s.elements[0],s.elements[2],s.elements[8],s.elements[10])||0;Math.abs(r.x)-Math.abs(c)<Lo&&n++}else if(o.isMesh){o.updateMatrix();const a=o.geometry.attributes.position,c=o.geometry.index?o.geometry.index.array:Array.from({length:a.count},(l,h)=>h);for(const l of c)r.fromBufferAttribute(a,l).applyMatrix4(o.matrix),Math.abs(r.x)<Lo&&t++}}),{maxTerrainY:e,meshVerts:t,instancesNear:n}}function IS(i){const e=i.scene;e.updateMatrixWorld(!0);let t=null;const n=[];if(e.traverse(w=>{if(!w.isMesh)return;const b=w.name||"",A=b.replace(/\D/g,"").endsWith(pS);if(w.isInstancedMesh)return;if(/buildings/.test(b)){A&&n.push(w);return}if(/water|terrain_base|terrain base/.test(b)||!w.geometry.attributes.uv)return;w.geometry.computeBoundingBox();const S=w.geometry.boundingBox.clone().applyMatrix4(w.matrixWorld),y=Bh(un/2,0);y.x>S.min.x&&y.x<S.max.x&&y.z>S.min.z&&y.z<S.max.z&&S.max.y-S.min.y>200&&(t=w)}),!t)throw new Error("Amalfi: Geländekachel 15/17701/12330 nicht gefunden");const s=gS(t),r=xS(s),o=kh(1906),a=new tt;a.name="amalfi-half",a.add(SS(s,yS(t.material.map,_S()))),a.add(...wS());const c=ES(o,r);a.add(c.mesh);const l=TS(o,r,c.spots);a.add(...l);const h=AS(o,r,c.spots);a.add(...h);let u=0,f=0;for(const w of n){const b=CS(w,/roofs/.test(w.name));b.mesh&&(a.add(b.mesh),/walls/.test(w.name)&&(u+=b.count))}const d=PS(a),g=()=>{const w=new tt,b=a.clone(),A=a.clone();return A.scale.z=-1,A.position.z=-mc,w.add(b,A),w},x=new tt;x.name="amalfi-coast";const m=[g(),g()];m[0].position.z=100,m[1].position.z=100-mc,m.forEach(w=>x.add(w)),x.userData.tiles=m;const{sea:p,uniforms:v}=LS();x.add(p),x.add(RS()),x.userData.seaUniforms=v;const M=d.maxTerrainY<=dc+.001&&d.meshVerts===0&&d.instancesNear===0,_={villas:c.spots.length,ownTrees:l[1].count,farTrees:h[1].count,glbHouses:u,glbTrees:f},T=`Amalfiküste geladen (v3): ${_.villas} Villen, ${_.ownTrees} Bäume/Blüten nah, ${_.farTrees} Fernbäume, ${u} GLB-Häuser pro Halbkachel. Korridor ${M?"frei":"NICHT frei"}: max. Geländehöhe ${d.maxTerrainY.toFixed(2)}, Mesh-Vertices ${d.meshVerts}, Instanzen ${d.instancesNear}`;return(M?console.log:console.warn)(T),x.userData.check={...d,..._,ok:M},x}function DS(i,e){const t=i.userData.tiles;if(!t)return;for(const s of t)s.position.z+=e,s.position.z-mc>60&&(s.position.z-=mc*t.length);const n=i.userData.seaUniforms;n&&(n.uOffset.value+=e,n.uTime.value=performance.now()/1e3)}const kt=11,ds=-.3;function Yr(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function wt(i,e,t){const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)}const jn=dt.lerp;function zh(i,e=1){const t=(r,o,a)=>{let c=Math.imul(r*374761393+o*668265263+a*1442695041+e*2246822519,1274126177);return c=Math.imul(c^c>>>13,1274126177),((c^c>>>16)>>>0)/4294967296},n=r=>r*r*(3-2*r);function s(r,o,a,c){const l=Math.max(1,Math.round(i/a)),h=i/l,u=r/h,f=o/h,d=Math.floor(u),g=Math.floor(f),x=n(u-d),m=n(f-g),p=w=>(w%l+l)%l,v=t(p(d),g,c),M=t(p(d+1),g,c),_=t(p(d),g+1,c),T=t(p(d+1),g+1,c);return jn(jn(v,M,x),jn(_,T,x),m)*2-1}return function(o,a,c=150,l=3){let h=0,u=1,f=0,d=c;for(let g=0;g<l;g++)h+=s(o,a,d,g)*u,f+=u,u*=.5,d/=2;return h/f}}function NS(i=256,e=7){const t=Yr(e);let n=new Float32Array(i*i).map(()=>t());for(let c=0;c<2;c++){const l=new Float32Array(i*i);for(let h=0;h<i;h++)for(let u=0;u<i;u++){let f=0;for(let d=-1;d<=1;d++)for(let g=-1;g<=1;g++)f+=n[(h+d+i)%i*i+(u+g+i)%i];l[h*i+u]=f/9}n=l}let s=1/0,r=-1/0;for(const c of n)s=Math.min(s,c),r=Math.max(r,c);const o=new Uint8Array(i*i*4);for(let c=0;c<i*i;c++){const l=Math.round(255*(n[c]-s)/(r-s));o.set([l,l,l,255],c*4)}const a=new Ki(o,i,i);return a.wrapS=a.wrapT=wi,a.magFilter=$t,a.minFilter=Zn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function US(i,e,t=[]){const n=new Set([-kt,kt,...t]);for(let o=-40;o<=40;o+=1.5)n.add(+o.toFixed(2));let s=40,r=2;for(;s<e;)s=Math.min(e,s+r),n.add(+s.toFixed(2)),r=Math.min(20,r*1.1);for(s=-40,r=2;s>-600;)s=Math.max(-600,s-r),n.add(+s.toFixed(2)),r=Math.min(20,r*1.1);return[...n].filter(o=>o>=-600&&o<=e).sort((o,a)=>o-a)}function Nc({period:i,left:e,right:t,rowStep:n=3,heightFn:s,attrFn:r,material:o,extraOffsets:a=[]}){const c=US(e,t,a),l=Math.round(i/n),h=[],u=[],f=[];for(let v=0;v<=l;v++){const M=v/l*i;for(const _ of c){const T=Math.abs(_)<=kt?ds:s(M,_);h.push(_,T,-M),u.push(r?r(M,_,T):0)}}const d=c.length;for(let v=0;v<l;v++)for(let M=0;M<d-1;M++){const _=v*d+M,T=_+d;f.push(_,_+1,T,T,_+1,T+1)}const g=new St;if(g.setAttribute("position",new nt(h,3)),g.setAttribute("aExtra",new nt(u,1)),g.setIndex(f),g.computeVertexNormals(),g.attributes.normal.getY(Math.floor(d/2))<0){for(let v=0;v<f.length;v+=3)[f[v+1],f[v+2]]=[f[v+2],f[v+1]];g.setIndex(f),g.computeVertexNormals()}const x=new fe(g,o);x.name="world-terrain",x.receiveShadow=!0;const m=g.attributes.position.array,p=i/l;return x.userData.sampleY=(v,M)=>{v=(v%i+i)%i;const _=Math.min(l-1,Math.floor(v/p)),T=v/p-_;let w=0,b=d-1;if(M<=c[0])w=0,b=1;else if(M>=c[d-1])w=d-2,b=d-1;else for(;b-w>1;){const U=w+b>>1;c[U]<=M?w=U:b=U}const A=Math.min(1,Math.max(0,(M-c[w])/(c[w+1]-c[w]))),S=(U,N)=>m[(U*d+N)*3+1],y=S(_,w),R=S(_,w+1),B=S(_+1,w),F=S(_+1,w+1);return A+T<=1?y+A*(R-y)+T*(B-y):F+(1-A)*(B-F)+(1-T)*(R-F)},x}function OS(i,e=900){return Math.max(1,Math.round(i*e))/e}function Uc(i,{roughness:e=1,period:t=900}={}){const n=o=>OS(o,t).toFixed(7),s=NS(),r=new $e({color:16777215,roughness:e,metalness:0});return r.onBeforeCompile=o=>{o.uniforms.uDetail={value:s},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb = col;`)},r}function Oc({top:i,mid:e,horizon:t,sunDir:n,sun:s=16773590,glow:r=16766624,glowStrength:o=.45,sunSize:a=.9995,stars:c=0}){const l=new mi({side:hn,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Le(i)},uMid:{value:new Le(e)},uHorizon:{value:new Le(t)},uSunDir:{value:new D(...n).normalize()},uSun:{value:new Le(s)},uGlow:{value:new Le(r)},uGlowStrength:{value:o},uSunSize:{value:a},uStars:{value:c}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSun; uniform vec3 uGlow;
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
      }`}),h=new fe(new ps(560,32,16),l);return h.name="world-sky",h.renderOrder=-1,h.frustumCulled=!1,h}function FS({width:i,length:e,x:t,y:n,z:s=-400,shallow:r,deep:o,farDist:a=600,roughness:c=.12}){const l={uTime:{value:0},uOffset:{value:0}},h=new $e({color:16777215,roughness:c,metalness:.05}),u=new Le(r),f=new Le(o);h.onBeforeCompile=g=>{g.uniforms.uTime=l.uTime,g.uniforms.uOffset=l.uOffset,g.uniforms.uShallow={value:u},g.uniforms.uDeep={value:f},g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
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
        normal = normalize(normal + (viewMatrix * vec4(0.045 * (w1 + 0.5 * w3), 0.0, 0.045 * (w2 + 0.5 * w3), 0.0)).xyz);`)};const d=new fe(new Ti(i,e,1,1),h);return d.rotation.x=-Math.PI/2,d.position.set(t,n,s),d.receiveShadow=!0,d.name="world-water",{water:d,uniforms:l}}function mn(i,e,t,{name:n,castShadow:s=!0}={}){const r=new Yi(i,e,Math.max(1,t.length));r.count=t.length;const o=new He,a=new ii,c=new D(0,1,0),l=new Le;return t.forEach((h,u)=>{a.setFromAxisAngle(c,h.rotY||0),r.setMatrixAt(u,o.compose(new D(h.x,h.y,h.z),a,new D(h.sx,h.sy,h.sz))),h.color!==void 0&&r.setColorAt(u,l.setHex(h.color).multiplyScalar(h.shade??1))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),r.castShadow=s,r.receiveShadow=!0,r.name=n||"world-instances",r}function xt(i,e,t){t&&i.applyMatrix4(t);const n=new Le(e),s=[];for(let r=0;r<i.attributes.position.count;r++)s.push(n.r,n.g,n.b);return i.setAttribute("color",new nt(s,3)),i.attributes.uv&&i.deleteAttribute("uv"),i}function Hh(i,e,t=.85){const n=i.map(o=>o.index?o:(()=>{const a=o.attributes.position.count;return o.setIndex([...Array(a).keys()]),o})()),s=Hi(n,!1);n.forEach(o=>o.dispose());const r=new fe(s,new $e({vertexColors:!0,roughness:t}));return r.name=e,r.castShadow=!0,r.receiveShadow=!0,r}function Fc(i){let e=-1/0,t=0,n=0;const s=new He,r=new D,o=new D,a=new ii;return i.traverse(l=>{if(l.name==="world-terrain"){const h=l.geometry.attributes.position;for(let u=0;u<h.count;u++)Math.abs(h.getX(u))<=kt&&(e=Math.max(e,h.getY(u)))}else if(l.isInstancedMesh){l.geometry.computeBoundingSphere(),l.geometry.computeBoundingBox();const h=l.geometry.boundingSphere,u=l.geometry.boundingBox,f=[];for(const x of[u.min.x,u.max.x])for(const m of[u.min.y,u.max.y])for(const p of[u.min.z,u.max.z])f.push(new D(x,m,p));const d=new D,g=new D;for(let x=0;x<l.count;x++){l.getMatrixAt(x,s),s.decompose(r,a,o),d.copy(h.center).applyMatrix4(s);const m=Math.abs(d.x)-h.radius*Math.max(o.x,o.y,o.z);let p=1/0,v=-1/0;for(const _ of f)g.copy(_).applyMatrix4(s),p=Math.min(p,g.x),v=Math.max(v,g.x);const M=p<0&&v>0?0:Math.min(Math.abs(p),Math.abs(v));Math.max(m,M)<kt&&n++}}else if(l.isMesh){l.updateMatrix();const h=l.geometry.attributes.position;for(let u=0;u<h.count;u++)r.fromBufferAttribute(h,u).applyMatrix4(l.matrix),Math.abs(r.x)<kt&&t++}}),{ok:e<=ds+.001&&t===0&&n===0,maxTerrainY:e,meshVerts:t,instancesNear:n}}function Bc(i,e,t=[],n=[],s=[]){const r=new tt;r.name="world-root";const o=[i,i.clone()];return o[0].position.z=100,o[1].position.z=100-e,o.forEach(a=>r.add(a)),t.forEach(a=>r.add(a)),r.userData={tiles:o,period:e,uniforms:n,updaters:s,lastTime:0},r}function BS(i,e){const{tiles:t,period:n,uniforms:s}=i.userData;if(!t)return;for(const a of t)a.position.z+=e,a.position.z-n>60&&(a.position.z-=n*t.length);const r=performance.now()/1e3,o=i.userData.lastTime?Math.min(.05,r-i.userData.lastTime):0;i.userData.lastTime=r;for(const a of s)a.uOffset.value+=e,a.uTime.value=r;for(const a of i.userData.updaters||[])a(e,o,r)}function kS(i){const e=new Set;i.traverse(t=>{t.geometry&&!e.has(t.geometry)&&(e.add(t.geometry),t.geometry.dispose());const n=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(const s of n)e.has(s)||(e.add(s),s.map?.dispose?.(),s.dispose())})}function Gh({count:i=1800,box:e=[-60,60,0,40,-130,25],size:t=.16,color:n=16777215,fall:s=2.2,sway:r=.6,opacity:o=.9}){const[a,c,l,h,u,f]=e,d=Yr(99),g=new Float32Array(i*3),x=new Float32Array(i);for(let b=0;b<i;b++)g[b*3]=a+d()*(c-a),g[b*3+1]=l+d()*(h-l),g[b*3+2]=u+d()*(f-u),x[b]=d()*6.28;const m=new St;m.setAttribute("position",new en(g,3));const p=32,v=new Uint8Array(p*p*4);for(let b=0;b<p;b++)for(let A=0;A<p;A++){const S=Math.hypot(A-p/2+.5,b-p/2+.5)/(p/2);v.set([255,255,255,Math.round(255*Math.max(0,1-S)**1.5)],(b*p+A)*4)}const M=new Ki(v,p,p);M.needsUpdate=!0,M.magFilter=$t,M.minFilter=$t;const _=new Lh({color:n,size:t,map:M,transparent:!0,opacity:o,depthWrite:!1,sizeAttenuation:!0}),T=new $p(m,_);return T.name="world-particles",T.frustumCulled=!1,{points:T,update:(b,A,S)=>{for(let y=0;y<i;y++){let R=g[y*3+1]-s*A*(.7+.6*(y*7919%100)/100),B=g[y*3+2]+b;R<l&&(R+=h-l),B>f&&(B-=f-u),g[y*3]+=Math.sin(S*1.3+x[y])*r*A,g[y*3+1]=R,g[y*3+2]=B}m.attributes.position.needsUpdate=!0}}}const th=13886442,ss=900,zS=600,HS=600,GS=-1.6,Ud=18;function VS(){const i=zh(ss,22),e=Yr(2202);function t(W){const I=W-kt;return-.25-.6*Math.exp(-((I-6)**2)/6)}function n(W,I){if(I<=0)return 0;const z=I-kt;return wt(-.02,.2,i(W+431,I*.6,300,2))*wt(45,95,z)*(1-wt(300,420,z))}function s(W,I){const z=Math.abs(I),$=z-kt,j=i(W,I,150,3),oe=i(W+300,I*1.3,75,2);let le;return I<0?(le=(.22*$+9*Math.pow($/100,2.2))*(.72+.42*(j*.5+.5)),le+=oe*6*wt(0,40,$),le=Math.min(le,380+j*40)):(le=.05*$+22*(j*.5+.5)*wt(10,90,$)+45*Math.pow($/400,2)+oe*3*wt(0,40,$),le=jn(le,-6,n(W,I))),le}function r(W,I){const z=Math.abs(I);return z<=kt?ds:jn(t(z),s(W,I),wt(14,26,z))}function o(W,I){if(Math.abs(I)<Ud)return 0;const $=i(W+77,I,120,2),j=I<0?.55:.05;return Math.min(1,Math.max(0,wt(-.25,.35,$)*.9+j-.25))*(1-n(W,I))}const a=(W,I)=>Math.max(Math.abs(r(W,I+2)-r(W,I-2)),Math.abs(r(W+2,I)-r(W-2,I)))/4,c=Uc(`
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
  `),l=Nc({period:ss,left:zS,right:HS,heightFn:r,attrFn:o,material:c}),h=[],u=[],f=(W,I,z)=>new He().makeTranslation(W,I,z);function d(W,I,z,$,j,oe,le){const ye=new Et(1,1,W,3,1);return ye.rotateX(-Math.PI/2),ye.scale((I+1.2)/Math.sqrt(3),z/1.5,1),ye.translate(0,z/3,0),xt(ye,$,f(j,oe,le))}function g(W,I){const z=11+e()*5,$=8+e()*2.5,j=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([_e,Fe])=>r(W+_e*z/2,I+Fe*$/2)),oe=Math.min(...j)-.6,le=Math.max(...j),ye=I,Ne=-W,ce=-Math.sign(I)*($/2+.03);h.push(xt(new Ce($,le-oe+3.2,z),15657696,f(ye,(oe+le+3.2)/2,Ne))),h.push(xt(new Ce($,2.8,z),7227948,f(ye,le+3.2+1.4,Ne))),h.push(d(z+1.2,$,3.6,4864562,ye,le+6,Ne));for(let _e=-1;_e<=1;_e++)h.push(xt(new Ce(.12,1.2,1.1),2830904,f(ye+ce,le+1.8,Ne+_e*z*.28))),h.push(xt(new Ce(.5,.35,1.6),13119788,f(ye+ce*1.06,le+4,Ne+_e*z*.28)));h.push(xt(new Ce(.9,.15,z*.9),5913636,f(ye+ce*1.12,le+3.6,Ne)));const ge=W+(z/2+9)*(e()<.5?1:-1),k=I+(e()-.5)*6,We=r(ge,k);h.push(xt(new Ce(9,5.5,12),9318180,f(k,We+2.5,-ge))),h.push(d(12.8,9,3.4,3947582,k,We+5.25,-ge)),u.push({s:W,d:I,r:z/2+3},{s:ge,d:k,r:8})}let x=0;for(;u.length<10&&x++<400;){const W=30+e()*(ss-60),I=45+e()*110;n(W,I)>.05||r(W,I)<1||a(W,I)>.18||o(W,I)>.4||u.some(z=>Math.abs(z.s-W)<90)||g(W,I)}for(let W=0;W<ss;W+=30)if(!(i(W+900,5,150,1)<-.1))for(let I=0;I<10;I++){const z=W+I*3,$=23,j=r(z,$);if(n(z,$)>0)continue;h.push(xt(new Ce(.14,1.3,.14),7033143,f($,j+.55,-z)));const oe=r(z+3,$);for(const le of[.45,.95]){const ye=new Ce(.06,.1,3.05);ye.rotateX(Math.atan2(oe-j,3)),h.push(xt(ye,8019264,f($,(j+oe)/2+le,-z-1.5)))}}const m=Hh(h,"world-buildings"),p=[[.5,.5,.38],[.38,.42,.62],[.25,.34,.84]].map(([z,$,j])=>{const oe=new bn(z,$,8);return oe.translate(0,j,0),oe}).reduce((z,$)=>z?v(z,$):$,null);function v(W,I){const z=new St,$=W.index?W.toNonIndexed():W,j=I.index?I.toNonIndexed():I,oe=new Float32Array([...$.attributes.position.array,...j.attributes.position.array]);return z.setAttribute("position",new en(oe,3)),z.computeVertexNormals(),z}const M=new Et(.7,1,1,6);M.translate(0,.5,0);const _=new Vi(1,2),T=new Vi(1,1),w=[],b=[],A=[],S=[],y=[],R=[],B=(W,I,z)=>u.every($=>Math.hypot($.s-W,$.d-I)>$.r+z);let F=0;for(x=0;F<3200&&x++<4e4;){const W=e()*ss,I=e()<.62?-1:1,z=I*(Ud+Math.pow(e(),1.15)*(I<0?480:420)),$=o(W,z);if(e()>$*.95+.03)continue;const j=r(W,z);if(j<0&&z>30||a(W,z)>1.3||!B(W,z,3))continue;const oe=l.userData.sampleY,le=Math.min(oe(W,z),oe(W,z+1.5),oe(W,z-1.5),oe(W+1.5,z),oe(W-1.5,z))-.45,ye=Math.abs(z)<140;if(e()<(z<0?.72:.45)+(j>120?.25:0)){const ce=11+e()*11,ge=ce*(.36+e()*.1);if(Math.abs(z)-ge*.7<kt+1)continue;b.push({x:z,y:le,z:-W,sx:.25,sy:2.2,sz:.25}),w.push({x:z,y:le+1.2,z:-W,sx:ge,sy:ce,sz:ge,rotY:e()*6.28,color:e()<.5?1915428:2509354,shade:.8+e()*.35})}else{const ce=2.4+e()*2.2,ge=3+e()*3;if(Math.abs(z)-ce<kt+2)continue;b.push({x:z,y:le,z:-W,sx:.3,sy:ge+ce*.5,sz:.3}),(ye?A:S).push({x:z,y:le+ge+ce*.55,z:-W,sx:ce,sy:ce*.85,sz:ce*(.85+e()*.3),rotY:e()*6.28,color:[3959592,5012782,6195764,7311162][Math.floor(e()*4)],shade:.85+e()*.3})}F++}for(let W=0;W<160;W++){const I=e()*ss,z=-(24+e()*200);if(a(I,z)<.25&&e()<.6)continue;const $=1+e()*3.5;y.push({x:z,y:l.userData.sampleY(I,z)+$*.2,z:-I,sx:$*1.3,sy:$*.8,sz:$,rotY:e()*6.28,color:9079428,shade:.75+e()*.35})}for(let W=0;W<260;W++){const I=e()*ss,z=e()<.5?-1:1,$=z*(17+e()*40);if(n(I,$)>0||!B(I,$,2))continue;const j=.8+e()*1.1;Math.abs($)-j*1.2<kt+1||R.push({x:$,y:l.userData.sampleY(I,$)+j*.35,z:-I,sx:j*1.2,sy:j*.8,sz:j,rotY:e()*6.28,color:e()<.2?14275256:4024874,shade:.8+e()*.35})}const U=new tt;U.name="green-tile",U.add(l,m);const N=()=>new $e({color:16777215,roughness:.9});U.add(mn(M,new $e({color:5126954,roughness:.95}),b,{name:"green-trunks"})),U.add(mn(p,new $e({color:16777215,roughness:.9,flatShading:!0}),w,{name:"green-spruces"})),U.add(mn(_,N(),A,{name:"green-leafy-near"})),U.add(mn(T,N(),S,{name:"green-leafy-far",castShadow:!1})),U.add(mn(new Gs(1,0),new $e({color:16777215,roughness:.95,flatShading:!0}),y,{name:"green-rocks"})),U.add(mn(new Vi(1,1),N(),R,{name:"green-bushes"}));const H=Fc(U),G=Oc({top:2911679,mid:8829150,horizon:th,sunDir:[-.5,.55,.3],glow:16773328,glowStrength:.25}),{water:P,uniforms:O}=FS({width:800,length:4e3,x:430,y:GS,shallow:1927786,deep:1195861,farDist:500,roughness:.08}),Q=Bc(U,ss,[G,P],[O]),K={farms:u.length/2,trees:w.length+A.length+S.length,rocks:y.length,bushes:R.length},X=`Green Highway geladen: ${K.farms} Höfe, ${K.trees} Bäume, ${K.rocks} Felsen, ${K.bushes} Büsche pro Kachel. Korridor ${H.ok?"frei":"NICHT frei"}: max. Geländehöhe ${H.maxTerrainY.toFixed(2)}, Mesh-Vertices ${H.meshVerts}, Instanzen ${H.instancesNear}`;return(H.ok?console.log:console.warn)(X),Q.userData.check={...H,...K},Q}const nh=14871538,rs=900,WS=600,XS=600,$S=-1.4,Od=19;function qS(){const i=zh(rs,44),e=Yr(4404),t=X=>{const W=X-kt;return-.3+1.2*Math.exp(-((W-2.5)**2)/1.5)};function n(X,W){if(W<=0)return 0;const I=W-kt;return wt(-.02,.2,i(X+431,W*.6,300,2))*wt(50,100,I)*(1-wt(200,260,I))}function s(X,W){const I=Math.abs(W),z=I-kt,$=i(X,W,150,3),j=i(X+300,W*1.3,75,2),oe=1-Math.abs(i(X+600,W*.8,225,3));if(W<0){let Ne=(.4*z+16*Math.pow(z/100,2.3))*(.7+.5*($*.5+.5));return Ne+=oe*60*wt(60,300,z)+j*5*wt(0,40,z),Math.min(Ne,560+$*60)}const le=.12*z+20*($*.5+.5)*wt(10,90,z),ye=420*wt(220,560,z)*(.55+.5*oe);return jn(le+ye+j*3*wt(0,40,z),-5,n(X,W))}function r(X,W){const I=Math.abs(W);return I<=kt?ds:jn(t(I),s(X,W),wt(15,28,I))}function o(X,W,I){if(Math.abs(W)<Od)return 0;const z=i(X+77,W,120,2);return Math.max(0,Math.min(1,wt(-.3,.3,z)*.85+.25))*(1-wt(180,300,I))*(1-n(X,W))}const a=(X,W)=>Math.max(Math.abs(r(X,W+2)-r(X,W-2)),Math.abs(r(X+2,W)-r(X-2,W)))/4,c=Uc(`
    vec3 snow = vec3(0.76, 0.81, 0.88) * (0.93 + 0.1 * n1);
    snow = mix(snow, vec3(0.6, 0.68, 0.82), n2 * 0.3);
    vec3 rockC = mix(vec3(0.13, 0.13, 0.14), vec3(0.32, 0.31, 0.3), smoothstep(0.25, 0.75, strata)) * (0.8 + 0.35 * n1);
    float snowAmt = 1.0 - smoothstep(0.5, 0.68, slope + (n2 - 0.5) * 0.3 - smoothstep(150.0, 350.0, vLocalPos.y) * 0.12);
    col = mix(rockC, snow, snowAmt);
    col = mix(col, col * vec3(0.84, 0.87, 0.9), extra * 0.5);
    float ad = abs(vLocalPos.x);
    col = mix(vec3(0.36, 0.36, 0.38) * (0.85 + 0.3 * n1), col, smoothstep(11.2, 12.6, ad));
  `),l=Nc({period:rs,left:WS,right:XS,heightFn:r,attrFn:(X,W,I)=>o(X,W,I),material:c}),h=[],u=[],f=(X,W,I)=>new He().makeTranslation(X,W,I);function d(X,W,I,z,$,j,oe){const le=new Et(1,1,X,3,1);return le.rotateX(-Math.PI/2),le.scale((W+1.6)/Math.sqrt(3),I/1.5,1),le.translate(0,I/3,0),xt(le,z,f($,j,oe))}function g(X,W){const I=10+e()*4,z=8+e()*2,$=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([ce,ge])=>r(X+ce*I/2,W+ge*z/2)),j=Math.min(...$)-.6,oe=Math.max(...$),le=W,ye=-X,Ne=-Math.sign(W)*(z/2+.03);h.push(xt(new Ce(z,oe-j+2.8,I),9078141,f(le,(j+oe+2.8)/2,ye))),h.push(xt(new Ce(z,3.2,I),4862498,f(le,oe+2.8+1.6,ye))),h.push(d(I+1.6,z,4.2,3023904,le,oe+5.9,ye)),h.push(d(I+1.4,z-.2,4.25,15660024,le,oe+6.05,ye));for(let ce=-1;ce<=1;ce++)for(const ge of[1.6,4.4])h.push(xt(new Ce(.12,1.2,1.2),16760675,f(le+Ne,oe+ge,ye+ce*I*.28))),h.push(xt(new Ce(.14,1.3,.2),2825492,f(le+Ne*1.01,oe+ge,ye+ce*I*.28-.7))),h.push(xt(new Ce(.14,1.3,.2),2825492,f(le+Ne*1.01,oe+ge,ye+ce*I*.28+.7)));h.push(xt(new Ce(1,.15,I*.9),4074012,f(le+Ne*1.13,oe+3.4,ye))),h.push(xt(new Ce(.08,.8,I*.9),4074012,f(le+Ne*1.24,oe+3.85,ye))),h.push(xt(new Ce(1,3,1),8156782,f(le-Ne*.4,oe+8.5,ye+I*.25))),u.push({s:X,d:W,r:I/2+3})}let x=0;for(;u.length<5&&x++<500;){const X=30+e()*(rs-60),W=e()<.6?40+e()*80:-(35+e()*35);n(X,W)>.05||r(X,W)<1||a(X,W)>.22||u.some(I=>Math.abs(I.s-X)<120)||g(X,W)}const m=u.length?Hh(h,"world-buildings"):null,p=[];for(const[X,W,I]of[[.5,.42,.3],[.41,.38,.5],[.31,.32,.68],[.2,.26,.85]]){const z=new bn(X,W,8);z.translate(0,I,0),p.push(xt(z,1848870));const $=W*.55,j=X*.6,oe=new bn(j,$,8);oe.translate(0,I+W/2+.015-$/2,0),p.push(xt(oe,15922938))}const v=Hi(p,!1),M=new Et(.7,1,1,6);M.translate(0,.5,0);const _=new Gs(1,0);{const X=_.attributes.normal,W=[];for(let I=0;I<X.count;I++){const z=X.getY(I)>.45;W.push(...z?[.85,.89,.94]:[.22,.22,.23])}_.setAttribute("color",new nt(W,3))}const T=Hi([xt((()=>{const X=new Et(.045,.045,1.5,6);return X.translate(0,.75,0),X})(),14837278),xt((()=>{const X=new Et(.045,.045,.5,6);return X.translate(0,1.75,0),X})(),1447446)],!1),w=[],b=[],A=[],S=[],y=[],R=(X,W,I)=>u.every(z=>Math.hypot(z.s-X,z.d-W)>z.r+I);let B=0;for(x=0;B<2800&&x++<4e4;){const X=e()*rs,I=(e()<.55?-1:1)*(Od+Math.pow(e(),1.2)*460),z=r(X,I);if(e()>o(X,I,z)*.95+.02||z<0&&I>30||a(X,I)>1.2||!R(X,I,3))continue;const $=9+e()*10,j=$*(.38+e()*.1);if(Math.abs(I)-j*.7<kt+1)continue;const oe=l.userData.sampleY,le=Math.min(oe(X,I),oe(X,I+1.5),oe(X,I-1.5),oe(X+1.5,I),oe(X-1.5,I))-.45;b.push({x:I,y:le,z:-X,sx:.22,sy:1.8,sz:.22}),w.push({x:I,y:le+1,z:-X,sx:j,sy:$,sz:j,rotY:e()*6.28,color:16777215,shade:.82+e()*.25}),B++}for(let X=0;X<220;X++){const W=e()*rs,I=(e()<.7?-1:1)*(20+e()*230);if(a(W,I)<.3&&e()<.55)continue;const z=1.2+e()*4;A.push({x:I,y:l.userData.sampleY(W,I)+z*.15,z:-W,sx:z*1.3,sy:z*.85,sz:z,rotY:e()*6.28,color:16777215,shade:.85+e()*.2})}for(let X=0;X<220;X++){const W=e()*rs,I=(e()<.5?-1:1)*(17+e()*45),z=1+e()*1.6;Math.abs(I)-z*1.5<kt+1||n(W,I)>0||S.push({x:I,y:l.userData.sampleY(W,I)-z*.25,z:-W,sx:z*1.5,sy:z*.6,sz:z,rotY:e()*6.28,color:15660024})}for(let X=0;X<rs;X+=30)for(const W of[-12.4,12.4])y.push({x:W,y:l.userData.sampleY(X,W)-.2,z:-X,sx:1,sy:1,sz:1,color:16777215});const F=new tt;F.name="snow-tile",F.add(l),m&&F.add(m);const U=(X={})=>new $e({color:16777215,vertexColors:!0,roughness:.9,...X});F.add(mn(M,new $e({color:4075042,roughness:.95}),b,{name:"snow-trunks"})),F.add(mn(v,U({flatShading:!0}),w,{name:"snow-spruces"})),F.add(mn(_,U({flatShading:!0}),A,{name:"snow-rocks"})),F.add(mn(new Vi(1,1),new $e({color:16777215,roughness:.85}),S,{name:"snow-mounds",castShadow:!1})),F.add(mn(T,U({roughness:.6}),y,{name:"snow-poles",castShadow:!1}));const N=Fc(F),H=new fe(new Ti(600,4e3),new $e({color:12179174,roughness:.12,metalness:.1}));H.rotation.x=-Math.PI/2,H.position.set(320,$S,-400),H.name="snow-ice",H.receiveShadow=!0;const G=Oc({top:3104670,mid:11060960,horizon:nh,sunDir:[-.5,.35,.4],glow:16774112,glowStrength:.3}),P=Gh({count:1600,size:.17,fall:2.4,sway:.8,opacity:.85}),O=Bc(F,rs,[G,H,P.points],[],[P.update]),Q={chalets:u.length,trees:w.length,rocks:A.length,mounds:S.length},K=`Snow Mountains geladen: ${Q.chalets} Chalets, ${Q.trees} Fichten, ${Q.rocks} Felsen pro Kachel. Korridor ${N.ok?"frei":"NICHT frei"}: max. Geländehöhe ${N.maxTerrainY.toFixed(2)}, Mesh-Vertices ${N.meshVerts}, Instanzen ${N.instancesNear}`;return(N.ok?console.log:console.warn)(K),O.userData.check={...N,...Q},O}const ih=15975566,zn=900,YS=600,KS=600,lr=21;function jS(){const i=zh(zn,33),e=Yr(3303),t=P=>-.25+.25*wt(11,20,P),n=(P,O)=>{const Q=P/O,K=Q-Math.floor(Q);return O*(Math.floor(Q)+wt(.7,1,K))};function s(P,O){const Q=Math.abs(O),K=Q-kt,X=i(P,O,150,3),W=i(P+300,O*1.3,75,2),I=2.2*Math.pow(.5+.5*Math.sin(P*(2*Math.PI*6/zn)+O*.02+W*3),2);if(O<0){const oe=wt(-.02,.1,i(P+120,O*.7,225,2)+wt(40,140,K)*.4-.18),le=55+75*(X*.5+.5)+60*wt(150,450,K),ye=n(le*oe,16);return Math.max(ye,I*wt(5,30,K)+X*2.5*wt(0,40,K))}const z=7*Math.pow(.5+.5*Math.sin(P*(2*Math.PI*4/zn)+O*.011+W*3),2)*wt(18,70,K)+X*3.5*wt(0,50,K),$=wt(.36,.46,i(P+700,O,150,2))*wt(110,190,K),j=n((95+70*(X*.5+.5))*$,22);return Math.max(z+I*.6*wt(5,30,K),j)}function r(P,O){const Q=Math.abs(O);return Q<=kt?ds:jn(t(Q),s(P,O),wt(13,24,Q))}const o=(P,O)=>Math.max(Math.abs(r(P,O+2)-r(P,O-2)),Math.abs(r(P+2,O)-r(P-2,O)))/4,a=Uc(`
    float rip = 0.5 + 0.5 * sin(vLocalPos.x * 0.9 + vLocalPos.z * ${(2*Math.PI*50/zn).toFixed(7)} + n1 * 5.0);
    vec3 sand = mix(vec3(0.66, 0.36, 0.15), vec3(0.80, 0.50, 0.24), n2) * (0.86 + 0.2 * n1) * (0.94 + 0.08 * rip);
    vec3 rockC = mix(vec3(0.40, 0.12, 0.05), vec3(0.62, 0.27, 0.10), smoothstep(0.25, 0.75, strata)) * (0.8 + 0.35 * n1);
    float band = smoothstep(0.42, 0.5, fract(vLocalPos.y * 0.045 + n2 * 0.25)) * (1.0 - smoothstep(0.55, 0.63, fract(vLocalPos.y * 0.045 + n2 * 0.25)));
    rockC = mix(rockC, vec3(0.74, 0.52, 0.32) * (0.85 + 0.25 * n1), band * 0.8);
    float rockMix = smoothstep(0.36, 0.58, slope + (n2 - 0.5) * 0.25);
    col = mix(sand, rockC, rockMix);
    col = mix(col, rockC * 1.15, smoothstep(35.0, 60.0, vLocalPos.y) * (1.0 - rockMix) * 0.55);
    float ad = abs(vLocalPos.x);
    col = mix(vec3(0.45, 0.33, 0.24) * (0.85 + 0.3 * n1), col, smoothstep(11.3, 13.0, ad));
  `),c=Nc({period:zn,left:YS,right:KS,heightFn:r,material:a}),l=c.userData.sampleY,h=[],u=[],f=(P,O,Q)=>new He().makeTranslation(P,O,Q);function d(P,O){const Q=12+e()*6,K=2.6+e()*1.2,X=new ms(Q,K,8,22,Math.PI);X.scale(1,.9+e()*.3,1),X.rotateY(Math.PI/2);const W=Math.min(l(P-Q,O),l(P+Q,O))-K*.8;h.push(xt(X,10241316,f(O,W,-P))),u.push({s:P,d:O,r:Q+K+3})}function g(P,O){const Q=Math.min(l(P-10,O),l(P+10,O),l(P,O-6),l(P,O+6)),K=Math.max(l(P-10,O),l(P+10,O),l(P,O-6),l(P,O+6)),X=O-6;h.push(xt(new Ce(10,K-Q+4.2,18),15327176,f(O,(Q+K+4.2)/2-.3,-P))),h.push(xt(new Ce(10.6,.5,18.6),2794400,f(O,K+4.1,-P))),h.push(xt(new Ce(.15,1.6,14),3813162,f(X-.05,K+1.9,-P))),h.push(xt(new Ce(.2,.7,16),13774891,f(X-.1,K+3.4,-P))),h.push(xt(new Ce(8,.35,9),15327176,f(O-9,K+4.6,-P-14)));for(const[W,I]of[[-1,-1],[1,-1],[-1,1],[1,1]])h.push(xt(new Ce(.35,4.6,.35),12432288,f(O-9+W*3,K+2.3,-P-14+I*3.5)));for(const W of[-1.4,1.4])h.push(xt(new Ce(.9,1.7,.7),13774891,f(O-9,K+.85,-P-14+W)));h.push(xt(new Ce(.4,11,.4),7039851,f(O-4,K+5.5,-P+12))),h.push(xt(new Ce(.6,3.2,7),15905076,f(O-4,K+11.5,-P+12))),h.push(xt(new Ce(.7,1.1,6),13774891,f(O-4.05,K+11.5,-P+12))),u.push({s:P,d:O,r:22},{s:P+14,d:O-9,r:8})}let x=0,m=0;for(;m<2&&x++<300;){const P=e()<.5?-1:1,O=60+e()*(zn-120),Q=P*(55+e()*70);o(O,Q)>.35||u.some(K=>Math.abs(K.s-O)<150)||(d(O,Q),m++)}for(x=0;x++<300;){const P=60+e()*(zn-120),O=40+e()*8;if(!(o(P,O)>.25||u.some(Q=>Math.abs(Q.s-P)<60))){g(P,O);break}}const p=[];for(let P=0;P<zn;P+=45){const O=l(P,lr)-.3;h.push(xt(new Ce(.28,9,.28),6112307,f(lr,O+4.5,-P))),h.push(xt(new Ce(2.6,.22,.22),6112307,f(lr,O+8.3,-P))),p.push({s:P,y:O})}const v=Hh(h,"world-buildings"),M=[];for(let P=0;P<p.length;P++){const O=p[P],Q=p[(P+1)%p.length],K=P+1===p.length?zn:Q.s;for(const X of[-1.1,0,1.1])for(let W=0;W<8;W++){const I=W/8,z=(W+1)/8,$=j=>-1.2*4*j*(1-j);M.push(lr+X,jn(O.y,Q.y,I)+8.45+$(I),-jn(O.s,K,I),lr+X,jn(O.y,Q.y,z)+8.45+$(z),-jn(O.s,K,z))}}const _=new St;_.setAttribute("position",new nt(M,3));const T=new Cc(_,new Zo({color:2760730}));T.name="desert-wires";const w=(()=>{const P=[],O=(K,X,W,I,z,$=0)=>{const j=new Et(K,K,X,8);return $&&j.rotateZ($),j.translate(W,I,z),j},Q=(K,X,W,I)=>{const z=new ps(K,8,6);return z.translate(X,W,I),z};return P.push(O(.32,5,0,2.5,0),Q(.32,0,5,0)),P.push(O(.22,.9,.55,2.2,0,Math.PI/2),O(.22,1.8,1,3.05,0),Q(.22,1,3.95,0)),P.push(O(.2,.7,-.45,2.9,0,Math.PI/2),O(.2,1.3,-.8,3.5,0),Q(.2,-.8,4.15,0)),Hi(P.map(K=>(K.deleteAttribute("uv"),K)),!1)})(),b=[],A=[],S=[],y=(P,O,Q)=>u.every(K=>Math.hypot(K.s-P,K.d-O)>K.r+Q)&&Math.abs(O-lr)>2;for(let P=0,O=0;O<380&&P<6e3;P++){const Q=e()*zn,K=e()<.5?-1:1,X=K*(16+Math.pow(e(),1.4)*260);if(!y(Q,X,2)||o(Q,X)>.45||Math.abs(X)-1.6<kt+1)continue;const W=.6+e()*.8;b.push({x:X,y:l(Q,X)-.3,z:-Q,sx:W,sy:W*(.85+e()*.3),sz:W,rotY:e()*6.28,color:4156218,shade:.8+e()*.3}),O++}for(let P=0;P<900;P++){const O=e()*zn,Q=e()<.5?-1:1,K=Q*(15+Math.pow(e(),1.3)*300),X=.5+e()*.9;!y(O,K,1)||Math.abs(K)-X*1.3<kt+1||A.push({x:K,y:l(O,K)+X*.2,z:-O,sx:X*1.3,sy:X*.7,sz:X,rotY:e()*6.28,color:e()<.5?9079386:10717788,shade:.8+e()*.3})}for(let P=0;P<260;P++){const O=e()*zn,Q=e()<.55?-1:1,K=Q*(18+e()*260),X=.8+e()*(o(O,K)>.4?6:2.5);!y(O,K,X)||Math.abs(K)-X*1.4<kt+1||S.push({x:K,y:l(O,K)+X*.1,z:-O,sx:X*1.4,sy:X*.8,sz:X,rotY:e()*6.28,color:10111530,shade:.75+e()*.35})}const R=new tt;R.name="desert-tile",R.add(c,v,T),R.add(mn(w,new $e({color:16777215,roughness:.8}),b,{name:"desert-cacti"})),R.add(mn(new Vi(1,1),new $e({color:16777215,roughness:.95,flatShading:!0}),A,{name:"desert-bushes",castShadow:!1})),R.add(mn(new Gs(1,0),new $e({color:16777215,roughness:.95,flatShading:!0}),S,{name:"desert-rocks"}));const B=Fc(R),F=Oc({top:3495311,mid:14853230,horizon:ih,sunDir:[-.45,.07,-1],sun:16773320,glow:16751178,glowStrength:.7,sunSize:.9994}),U=Gh({count:450,size:.09,color:15254682,fall:.25,sway:2.5,opacity:.45,box:[-50,50,0,12,-120,25]}),N=Bc(R,zn,[F,U.points],[],[U.update]),H={arches:m,cacti:b.length,bushes:A.length,rocks:S.length},G=`Desert Run geladen: ${m} Felsbögen, ${b.length} Kakteen, ${A.length} Büsche, ${S.length} Felsen pro Kachel. Korridor ${B.ok?"frei":"NICHT frei"}: max. Geländehöhe ${B.maxTerrainY.toFixed(2)}, Mesh-Vertices ${B.meshVerts}, Instanzen ${B.instancesNear}`;return(B.ok?console.log:console.warn)(G),N.userData.check={...B,...H},N}const sh=1905715,ur=900,Ba=18,Fd=19.5,ka=18,za=[16722902,2287359,9067775,16751164,3800968,16726876],Bd=[1777968,2304056,2762291,1911347,3159100,2499120];function ZS(){const i=Yr(1101),e=(B,F)=>{const U=Math.abs(F);return U<=kt?ds:U<11.5?ds+(U-kt)/.5*(.12-ds):U<=Ba?.12:.05},t=Uc(`
    float ad = abs(vLocalPos.x);
    vec2 tileUV = vec2(vLocalPos.x, vLocalPos.z) / 1.5;
    vec2 g = abs(fract(tileUV) - 0.5);
    float joint = 1.0 - smoothstep(0.46, 0.49, max(g.x, g.y));
    vec3 sidewalk = vec3(0.12, 0.12, 0.14) * (0.8 + 0.3 * n1) * (0.75 + 0.25 * joint);
    vec3 asphaltC = vec3(0.035, 0.035, 0.05) * (0.8 + 0.4 * n1);
    col = mix(sidewalk, asphaltC, step(${Ba.toFixed(1)}, ad));
    col = mix(vec3(0.25, 0.25, 0.27), col, smoothstep(11.4, 11.9, ad));
  `,{roughness:.45}),n=Nc({period:ur,left:600,right:600,heightFn:e,material:t,extraOffsets:[-11.5,11.5,-Ba,Ba,-18.3,18.3]}),s=[],r=[],o=[];function a(B,F,U,N,H,G,P,O,Q=0){const K=new Ce(F,U,N);K.translate(H,G,P),K.deleteAttribute("uv");const X=new Le(O),W=[],I=[];for(let z=0;z<K.attributes.position.count;z++)W.push(X.r,X.g,X.b),I.push(Q);K.setAttribute("color",new nt(W,3)),B===s&&K.setAttribute("aSeed",new nt(I,1)),B.push(K)}function c(B,F,U,N,H,G,P){const O=i()*100,Q=B*(N+H/2),K=-(F+U)/2,X=U-F;if(a(s,H,G,X,Q,G/2,K,Bd[Math.floor(i()*Bd.length)],O),a(s,H+.4,.6,X+.4,Q,G+.3,K,1316380,O),i()<.6&&a(s,H*.35,3,X*.3,Q+(i()-.5)*H*.3,G+1.8,K+(i()-.5)*X*.3,2895928,O),G>85&&(a(s,.3,14,.3,Q,G+7,K,3817030,O),a(o,.7,.7,.7,Q,G+14.4,K,16718362)),!P)return;const W=B*(N-.15),I=za[Math.floor(i()*za.length)],z=za[Math.floor(i()*za.length)];if(a(r,.25,G*.9,.25,W,G*.45,-F-.4,I),a(r,.25,G*.9,.25,W,G*.45,-U+.4,I),a(r,.25,.3,X-.8,W,G-1.2,K,z),a(r,.25,.25,X-.8,W,4.2,K,16770736),i()<.75){const $=4+i()*6,j=Math.min(X*.7,6+i()*8),oe=9+i()*Math.max(1,G-$-14);a(r,.35,$,j,W-B*.3,oe,K+(i()-.5)*(X-j)*.5,z),a(r,.4,$*.25,j*.8,W-B*.4,oe+$*.1,K,I)}if(i()<.5){const $=8+i()*10;a(r,1.6,$,.35,W-B*.9,10+$/2,-F-2,I)}}for(const B of[-1,1]){let F=ka/2+(B>0?25:0);for(;F<ur-ka/2-30;){const U=Math.min(ur-ka/2,F+70+i()*60);let N=F;for(;N<U-8;){const H=Math.min(U-N,14+i()*18);c(B,N,N+H,Fd,18+i()*10,18+Math.pow(i(),1.6)*60,!0),c(B,N+i()*3,N+H-i()*3,Fd+34,22+i()*10,45+Math.pow(i(),1.3)*90,!1),N+=H}F=U+ka}}for(let B=0;B<90;B++){const F=i()<.5?-1:1,U=130+Math.pow(i(),.8)*380,N=20+i()*(ur-40),H=20+i()*30;c(F,N-H/2,N+H/2,U,20+i()*25,80+Math.pow(i(),1.5)*190,!1)}const l=new $e({vertexColors:!0,roughness:.55,metalness:.35});l.onBeforeCompile=B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
attribute float aSeed;
varying float vSeed;
varying vec3 vObjPos;
varying vec3 vObjNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSeed = aSeed;
vObjPos = transformed;
vObjNormal = objectNormal;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)};const h=new fe(Hi(s,!1),l);h.name="world-buildings",h.castShadow=!1,h.receiveShadow=!0,s.forEach(B=>B.dispose());const u=new fe(Hi(r,!1),new Bt({vertexColors:!0}));u.name="neon-signs",r.forEach(B=>B.dispose());const f=new Bt({vertexColors:!0}),d=o.length?new fe(Hi(o,!1),f):null;d&&(d.name="neon-warnlights");const g=(()=>{const B=new Et(.07,.1,7,6);B.translate(0,3.5,0);const F=new Ce(1.4,.09,.09);return F.translate(-.7,6.9,0),Hi([B,F].map(U=>(U.deleteAttribute("uv"),U)),!1)})(),x=new Ce(.6,.14,.32);x.translate(-1.3,6.82,0);const m=new Jo(3.3,20);m.rotateX(-Math.PI/2);const p=[],v=[],M=[];for(let B=10;B<ur;B+=30)for(const F of[-1,1]){const U=F*13.2,N=F<0?Math.PI:0;p.push({x:U,y:.12,z:-B,sx:1,sy:1,sz:1,rotY:N}),v.push({x:U,y:.12,z:-B,sx:1,sy:1,sz:1,rotY:N}),M.push({x:F*15.1,y:.14,z:-B,sx:1,sy:1,sz:1})}const _=new tt;_.name="neon-tile",_.add(n,h,u),d&&_.add(d),_.add(mn(g,new $e({color:3817290,roughness:.5,metalness:.7}),p,{name:"neon-lamp-poles",castShadow:!1})),_.add(mn(x,new Bt({color:12577279}),v,{name:"neon-lamp-heads",castShadow:!1})),_.add(mn(m,new Bt({color:3828378,transparent:!0,opacity:.35,blending:fi,depthWrite:!1}),M,{name:"neon-light-pools",castShadow:!1}));const T=Fc(_),w=Oc({top:131850,mid:724778,horizon:sh,sunDir:[.3,.35,-1],sun:14673663,glow:6966527,glowStrength:.15,sunSize:.9997,stars:.9}),b=Gh({count:2200,size:.06,color:11189230,fall:28,sway:.2,opacity:.55,box:[-45,45,0,30,-110,25]}),A=(B,F,U)=>{f.color.setScalar(Math.sin(U*3)>0?1:.15)},S=Bc(_,ur,[w,b.points],[],[b.update,A]),y={buildings:s.length,neonParts:r.length,lamps:p.length},R=`Neon City geladen: ${y.buildings} Gebäudeteile, ${y.neonParts} Neon-Elemente, ${y.lamps} Laternen pro Kachel. Korridor ${T.ok?"frei":"NICHT frei"}: max. Bodenhöhe ${T.maxTerrainY.toFixed(2)}, Mesh-Vertices ${T.meshVerts}, Instanzen ${T.instancesNear}`;return(T.ok?console.log:console.warn)(R),S.userData.check={...T,...y},S}const JS={core:12572927,mid:16747038,tip:13770762,glow:16742938},QS={core:16777215,mid:3725567,tip:3816703,glow:4176127};function kd(i,e){return new mi({transparent:!0,depthWrite:!1,blending:fi,side:sn,fog:!1,uniforms:{uTime:{value:0},uIntensity:{value:0},uSeed:{value:Math.random()*10},uCore:{value:new Le(i.core)},uMid:{value:new Le(i.mid)},uTip:{value:new Le(i.tip)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; uniform float uIntensity; uniform float uSeed; uniform vec3 uCore; uniform vec3 uMid; uniform vec3 uTip; varying vec2 vUv;
      void main(){
        float t = vUv.y;                                   // 0 = Auspuff, 1 = Flammenspitze
        float flick = 0.7 + 0.3 * sin(uTime * 47.0 + vUv.x * 31.0 + uSeed) * sin(uTime * 23.0 + t * 9.0);
        vec3 c = mix(uCore, uMid, smoothstep(0.0, ${e?"0.55":"0.3"}, t));
        c = mix(c, uTip, smoothstep(${e?"0.5":"0.3"}, 0.95, t));
        float a = (1.0 - smoothstep(${e?"0.35":"0.45"}, 1.0, t)) * uIntensity * flick;
        gl_FragColor = vec4(c * a * ${e?"2.2":"1.6"}, a);
      }`})}function ew(){const e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){const r=Math.hypot(s-32+.5,n-32+.5)/32,o=Math.max(0,1-r)**2;e.set([255,255,255,Math.round(255*o)],(n*64+s)*4)}const t=new Ki(e,64,64);return t.magFilter=$t,t.minFilter=$t,t.needsUpdate=!0,t}let Nl=null;function tw(i){i.updateMatrixWorld(!0);const e=new He().copy(i.matrixWorld).invert(),t=[],n=new D;if(i.traverse(c=>{if(!c.isMesh||!c.geometry?.attributes?.position||!(Array.isArray(c.material)?c.material:[c.material]).some(u=>u&&/exhaust/i.test(u.name||"")))return;const h=c.geometry.attributes.position;for(let u=0;u<h.count;u++)t.push(n.fromBufferAttribute(h,u).applyMatrix4(c.matrixWorld).applyMatrix4(e).clone())}),t.length<3)return null;const s=Math.max(...t.map(c=>c.z)),r=t.filter(c=>c.z>=s-.06).sort((c,l)=>c.x-l.x),o=[];for(const c of r){const l=o[o.length-1];l&&c.x-l.maxX<.035?(l.pts.push(c),l.maxX=c.x):o.push({pts:[c],maxX:c.x})}const a=o.map(c=>{const l=c.pts.length,h=c.pts.map(d=>d.x),u=c.pts.map(d=>d.y),f=Math.max(...h)-Math.min(...h);return{n:l,w:f,pos:new D((Math.max(...h)+Math.min(...h))/2,(Math.max(...u)+Math.min(...u))/2,s+.02),radius:dt.clamp(f/2,.045,.14)}}).filter(c=>c.n>=6&&c.w>=.04).sort((c,l)=>l.n-c.n).slice(0,4).sort((c,l)=>c.pos.x-l.pos.x);return a.length?a:null}function nw(i){i.updateMatrixWorld(!0);const e=new He().copy(i.matrixWorld).invert(),t=new Dn;i.traverse(r=>{r.isMesh&&(r.geometry.computeBoundingBox(),t.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld).applyMatrix4(e)))}),t.isEmpty()&&t.set(new D(-1,0,-2),new D(1,1.3,2));const n=t.max.x-t.min.x,s=t.min.y+(t.max.y-t.min.y)*.3;return[-1,1].map(r=>({pos:new D(r*n*.28,s,t.max.z+.02),radius:.11}))}function fm(i){i.userData.nitroFlames&&i.remove(i.userData.nitroFlames);const e=tw(i),t=e||nw(i),n=e?JS:QS;Nl||(Nl=ew()),i.updateMatrixWorld(!0);const s=new He().copy(i.matrixWorld).invert();let r=-1/0;i.traverse(l=>{l.isMesh&&(l.geometry.computeBoundingBox(),r=Math.max(r,l.geometry.boundingBox.clone().applyMatrix4(l.matrixWorld).applyMatrix4(s).max.z))});const o=new tt;o.name="nitro-flames";const a=[];for(const l of t){const h=l.radius,u=new bn(h*1.6,1,14,1,!0);u.translate(0,.5,0),u.rotateX(Math.PI/2);const f=new bn(h*.9,1,12,1,!0);f.translate(0,.5,0),f.rotateX(Math.PI/2);const d=kd(n,!1),g=kd(n,!0),x=new fe(u,d),m=new fe(f,g),p=new rc(new bo({map:Nl,color:n.glow,transparent:!0,opacity:0,blending:fi,depthWrite:!1,fog:!1}));p.scale.setScalar(h*9);const v=new tt;v.position.copy(l.pos),v.add(x,m,p);const M=Number.isFinite(r)?r-l.pos.z+.9:0;v.userData={outer:x,inner:m,glow:p,baseLen:Math.max(e?1.25:1,M)},[x,m,p].forEach(_=>{_.renderOrder=10,_.frustumCulled=!1}),o.add(v),a.push(d,g)}const c=new Uh(n.glow,0,9,2);return c.position.set(0,t[0].pos.y+.2,t[0].pos.z+.8),o.add(c),o.userData={materials:a,light:c,level:0,pipes:o.children.filter(l=>l.isGroup)},o.visible=!1,i.add(o),i.userData.nitroFlames=o,console.log(`Nitro-Flammen: ${t.length} ${e?"Auspuff":"Plasma-Düsen (kein Auspuff im Modell)"}`),o}function iw(i,e,t,n){const s=i?.userData?.nitroFlames;if(!s)return;const r=s.userData;if(r.level=dt.clamp(r.level+(e?t*9:-t*6),0,1),s.visible=r.level>.001,!s.visible){r.light.intensity=0;return}for(const o of r.materials)o.uniforms.uTime.value=n,o.uniforms.uIntensity.value=r.level;for(const o of r.pipes){const{outer:a,inner:c,glow:l,baseLen:h}=o.userData,u=.8+Math.random()*.45,f=h*r.level*u;a.scale.set(1+Math.random()*.15,1+Math.random()*.15,f),c.scale.set(1,1,f*.6),l.material.opacity=.85*r.level*(.75+Math.random()*.25)}r.light.intensity=6*r.level*(.8+Math.random()*.3)}let ze=null,Qn=null,Po=null,Hs=null,rh=!1;const dm=.85;function xs(){if(ze||typeof window>"u")return ze;const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;ze=new i,Qn=ze.createGain(),Qn.gain.value=rh?0:dm;const e=ze.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=10,e.ratio.value=4,e.attack.value=.004,e.release.value=.2,Qn.connect(e),e.connect(ze.destination),Po=ze.createGain(),Po.gain.value=1,Po.connect(Qn),Hs=ze.createBuffer(1,ze.sampleRate*2,ze.sampleRate);const t=Hs.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;return ze}function Vh(){xs(),ze&&ze.state==="suspended"&&ze.resume()}function sw(){return xs(),ze?{ctx:ze,destination:Qn}:null}function pm(i){rh=!!i,Qn&&Qn.gain.setTargetAtTime(rh?0:dm,ze.currentTime,.03)}function rw(i){ze&&(i?ze.suspend():ze.resume())}const Kr=()=>ze.currentTime;function mm(i,e,t,n,s){i.gain.cancelScheduledValues(e),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(t,e+n),i.gain.exponentialRampToValueAtTime(1e-4,e+n+s)}function Vt(i,e,t,n,s,{attack:r=.005,delay:o=0,pan:a=0,dest:c=Po}={}){if(!xs())return;const l=Kr()+o,h=ze.createOscillator(),u=ze.createGain();h.type=i,h.frequency.setValueAtTime(e,l),t!==e&&h.frequency.exponentialRampToValueAtTime(t,l+n),mm(u,l,s,r,n);let f=u;if(a&&ze.createStereoPanner){const d=ze.createStereoPanner();d.pan.value=a,u.connect(d),f=d}h.connect(u),f.connect(c),h.start(l),h.stop(l+r+n+.05)}function Un(i,e,{type:t="bandpass",f0:n=1e3,f1:s=n,q:r=1,attack:o=.005,delay:a=0,pan:c=0,dest:l=Po}={}){if(!xs())return;const h=Kr()+a,u=ze.createBufferSource(),f=ze.createBiquadFilter(),d=ze.createGain();u.buffer=Hs,u.loop=!0,f.type=t,f.Q.value=r,f.frequency.setValueAtTime(n,h),s!==n&&f.frequency.exponentialRampToValueAtTime(s,h+i),mm(d,h,e,o,i);let g=d;if(c&&ze.createStereoPanner){const x=ze.createStereoPanner();x.pan.value=c,d.connect(x),g=x}u.connect(f),f.connect(d),g.connect(l),u.start(h,Math.random()*1.5),u.stop(h+o+i+.05)}const lo=[0,.16,.3,.44,.58,.73,.88,1.08];let Is=null;function ow(){if(Is||!xs())return Is;const i=ze.createGain();i.gain.value=0,i.connect(Qn);const e=ze.createBiquadFilter();e.type="lowpass",e.Q.value=3.5;const t=ze.createWaveShaper(),n=new Float32Array(1024);for(let A=0;A<1024;A++){const S=A/511.5-1;n[A]=Math.tanh(S*2.4)}t.curve=n;const s=ze.createGain();s.gain.value=.5;const r=ze.createOscillator();r.type="sawtooth";const o=ze.createOscillator();o.type="square";const a=ze.createOscillator();a.type="sawtooth";const c=ze.createGain();c.gain.value=.5;const l=ze.createGain();l.gain.value=.35;const h=ze.createGain();h.gain.value=.25,r.connect(c),o.connect(l),a.connect(h),c.connect(s),l.connect(s),h.connect(s),s.connect(t),t.connect(e);const u=ze.createGain();u.gain.value=1,e.connect(u),u.connect(i);const f=ze.createOscillator();f.type="sine";const d=ze.createGain();d.gain.value=0,f.connect(d),d.connect(i);const g=ze.createOscillator();g.type="sine";const x=ze.createOscillator();x.type="triangle";const m=ze.createGain();m.gain.value=0;const p=ze.createGain();p.gain.value=.25,g.connect(m),x.connect(p),p.connect(m),m.connect(i);const v=ze.createBufferSource();v.buffer=Hs,v.loop=!0;const M=ze.createBiquadFilter();M.type="bandpass",M.Q.value=.6,M.frequency.value=600;const _=ze.createGain();_.gain.value=0,v.connect(M),M.connect(_),_.connect(Qn);const T=ze.createBufferSource();T.buffer=Hs,T.loop=!0;const w=ze.createBiquadFilter();w.type="bandpass",w.Q.value=1.4,w.frequency.value=900;const b=ze.createGain();return b.gain.value=0,T.connect(w),w.connect(b),b.connect(Qn),[r,o,a,g,x,v,T,f].forEach(A=>A.start()),Is={shaper:t,g1:c,g2:l,g3:h,tb:f,tbg:d,profileKey:"",out:i,lp:e,o1:r,o2:o,o3:a,iceGain:u,e1:g,e2:x,eg:m,wg:_,wf:M,ng:b,nf:w,gear:1,rpm:900,electric:!1,lastBoost:!1},Is}const aw=[{pitch:1,sub:.35,bright:1.15,grit:2.4,turbo:.5,pops:1,smooth:0},{pitch:1.32,sub:.2,bright:1.2,grit:2,turbo:0,pops:.7,smooth:0},{pitch:1.12,sub:.28,bright:1.25,grit:2.2,turbo:0,pops:.8,smooth:.2},{pitch:.95,sub:.3,bright:1,grit:2.6,turbo:.9,pops:1.2,smooth:0},{pitch:.68,sub:.6,bright:.75,grit:3.4,turbo:0,pops:1.4,smooth:0},{pitch:1,sub:0,bright:1,grit:1,turbo:0,pops:0,smooth:1},{pitch:1.52,sub:.18,bright:1.35,grit:1.6,turbo:0,pops:.5,smooth:.6},{pitch:1.16,sub:.26,bright:1.25,grit:2.1,turbo:0,pops:.8,smooth:.3},{pitch:1.22,sub:.25,bright:1.05,grit:3,turbo:1,pops:1.8,smooth:0},{pitch:.84,sub:.45,bright:.95,grit:2.8,turbo:.4,pops:1,smooth:0},{pitch:.62,sub:.7,bright:.85,grit:3.8,turbo:.7,pops:2,smooth:0},{pitch:1.38,sub:.15,bright:1.1,grit:2.3,turbo:.6,pops:.9,smooth:0}];let xo=1;function cw(i,e,t){if(i.profileKey===t)return;i.profileKey=t;const n=new Float32Array(1024);for(let s=0;s<1024;s++){const r=s/511.5-1;n[s]=Math.tanh(r*e.grit)}i.shaper.curve=n,i.g2.gain.value=e.sub,i.g3.gain.value=.25*(1-e.smooth*.7),i.g1.gain.value=.5,xo=e.pops}function lw({speed:i,topSpeed:e,boost:t,running:n,electric:s,character:r=1,profile:o=null,profileKey:a=""}){if(!ze)return;const c=ow();if(!c)return;const l=Kr(),h=o||{pitch:r,sub:.35,bright:1,grit:2.4,turbo:0,pops:1,smooth:0};cw(c,h,a||JSON.stringify(h)),c.electric=s;const u=Math.max(0,Math.min(1.05,i/Math.max(1,e)));for(;c.gear<lo.length-2&&u>lo[c.gear+1];)c.gear++,n&&!s&&uw(t);for(;c.gear>1&&u<lo[c.gear]-.03;)c.gear--;const f=lo[c.gear],d=lo[c.gear+1],g=Math.max(0,Math.min(1,(u-f)/(d-f))),x=n?(c.gear===1?1100+g*5600:3300+g*3900)*(t?1.06:1):900;c.rpm+=(x-c.rpm)*.22;const m=n?t?1:.75:.35;if(s){const p=120+u*1500;c.e1.frequency.setTargetAtTime(p,l,.05),c.e2.frequency.setTargetAtTime(p*2.02+900,l,.05),c.iceGain.gain.setTargetAtTime(0,l,.1),c.eg.gain.setTargetAtTime(.5,l,.1),c.tbg.gain.setTargetAtTime(0,l,.1)}else{const p=c.rpm/60*4*.5*h.pitch;c.o1.frequency.setTargetAtTime(p,l,.03),c.o2.frequency.setTargetAtTime(p*.5,l,.03),c.o3.frequency.setTargetAtTime(p*1.505,l,.03),c.lp.frequency.setTargetAtTime((300+c.rpm*.32*(t?1.4:1))*h.bright,l,.05),c.tb.frequency.setTargetAtTime(1800+c.rpm*.45,l,.05),c.tbg.gain.setTargetAtTime(n?h.turbo*.05*(t?1:.45)*Math.min(1,c.rpm/5e3):0,l,.12),c.iceGain.gain.setTargetAtTime(1,l,.1),c.eg.gain.setTargetAtTime(0,l,.1)}c.out.gain.setTargetAtTime(n?.11*m+.02:0,l,n?.08:.35),c.wg.gain.setTargetAtTime(n?Math.min(.16,u*u*.2):0,l,.2),c.wf.frequency.setTargetAtTime(400+u*1400,l,.2),c.ng.gain.setTargetAtTime(n&&t?s?.06:.1:0,l,t?.05:.15),c.nf.frequency.setTargetAtTime(s?2600:700+u*500,l,.1),n&&t&&!c.lastBoost&&hw(s),c.lastBoost=n&&t}function uw(i){if(!Is)return;const e=Kr();Is.out.gain.setValueAtTime(Is.out.gain.value*.35,e),!(xo<=0)&&(Un(.07,Math.min(.8,(i?.5:.22)*xo),{type:"lowpass",f0:1800,f1:300,q:.8,delay:.02}),(i||xo>1.5)&&Un(.06,Math.min(.6,.35*xo),{type:"lowpass",f0:1500,f1:250,delay:.11}))}function hw(i){if(i){Vt("sine",300,2400,.45,.18),Un(.5,.18,{f0:1200,f1:5e3,q:2});return}Un(.55,.35,{type:"bandpass",f0:400,f1:2600,q:.9,attack:.02}),Vt("sawtooth",90,55,.4,.2)}const Qt={click(){Vt("triangle",1800,1200,.05,.12)},start(){Vt("sawtooth",70,140,.5,.22,{attack:.05}),Un(.6,.15,{type:"lowpass",f0:300,f1:1400,attack:.1})},nearMiss(i=0){Un(.38,.55,{f0:2600,f1:380,q:1.6,attack:.02,pan:Math.max(-1,Math.min(1,i))*.85})},passBy(i=0){Un(.3,.2,{f0:1500,f1:300,q:1.2,attack:.03,pan:i*.7})},coin(){Vt("sine",1318,1318,.09,.22),Vt("sine",1760,1760,.22,.22,{delay:.07})},reward(i=1){const e=520*Math.pow(1.1225,Math.min(8,i-1)*2);Vt("triangle",e,e,.08,.14),Vt("triangle",e*1.5,e*1.5,.14,.14,{delay:.06})},jump(){Un(.35,.3,{f0:400,f1:2200,q:1.1,attack:.03}),Vt("sine",180,420,.25,.12)},land(){Vt("sine",95,45,.25,.45),Un(.15,.25,{type:"lowpass",f0:900,f1:200})},airPass(){Vt("triangle",660,660,.1,.16),Vt("triangle",990,990,.1,.16,{delay:.08}),Vt("triangle",1320,1320,.22,.16,{delay:.16})},crash(){Un(1.2,.9,{type:"lowpass",f0:4e3,f1:200,q:.7,attack:.003}),Vt("sine",110,30,.6,.8,{attack:.003}),Un(.25,.5,{type:"highpass",f0:3e3,f1:3e3,q:.5,delay:.02});for(let i=0;i<7;i++)Vt("sine",2500+Math.random()*4e3,2e3+Math.random()*3e3,.12+Math.random()*.2,.05,{delay:.05+Math.random()*.5,pan:Math.random()*2-1})},busted(){Un(.5,.5,{type:"lowpass",f0:2500,f1:200,attack:.003}),Vt("square",147,147,.35,.18,{delay:.25}),Vt("square",139,139,.7,.18,{delay:.65}),Vt("square",73,73,.7,.14,{delay:.65})},escaped(){[523,659,784,1047].forEach((i,e)=>Vt("triangle",i,i,e===3?.4:.12,.17,{delay:e*.09}))},warning(){for(let i=0;i<3;i++)Vt("square",880,880,.1,.09,{delay:i*.24}),Vt("square",660,660,.1,.09,{delay:i*.24+.12})},starUp(){Vt("sawtooth",440,880,.25,.1)}},fw=112,_o=60/fw/4,dw=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],Ha=i=>440*Math.pow(2,(i-69)/12);let pn=null,gm=!0,Ds=0,zd=null;function pw(){if(pn||!xs())return pn;const i=ze.createGain();i.gain.value=0,i.connect(Qn);const e=ze.createBiquadFilter();return e.type="lowpass",e.frequency.value=1400,e.Q.value=.7,e.connect(i),pn={bus:i,lp:e,step:0,next:0},pn}function Ga(i,e,t,n,s,r,{attack:o=.01,detune:a=0}={}){const c=ze.createOscillator(),l=ze.createGain();c.type=i,c.frequency.value=e,c.detune.value=a,l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(s,t+o),l.gain.exponentialRampToValueAtTime(1e-4,t+o+n),c.connect(l),l.connect(r),c.start(t),c.stop(t+o+n+.05)}function Hd(i,e,t,n,s,r){const o=ze.createBufferSource(),a=ze.createBiquadFilter(),c=ze.createGain();o.buffer=Hs,a.type=n,a.frequency.value=s,c.gain.setValueAtTime(t,i),c.gain.exponentialRampToValueAtTime(1e-4,i+e),o.connect(a),a.connect(c),c.connect(r),o.start(i,Math.random()),o.stop(i+e+.02)}function mw(i,e){const t=pn,n=Math.floor(i/16)%4,s=i%16,r=dw[n];if(s===0)for(const c of r)Ga("sawtooth",Ha(c),e,_o*15,.035,t.lp,{attack:.25,detune:-8}),Ga("sawtooth",Ha(c),e,_o*15,.035,t.lp,{attack:.25,detune:8});const o=[0,1,2,1,0,2,1,2][s%8],a=s>=8?12:0;if(Ga("square",Ha(r[o]+12+a),e,_o*.8,Ds?.03:.02,t.lp),Ds>=1){if(s%2===0&&Ga("sawtooth",Ha(r[0]-24),e,_o*1.6,.11,t.lp,{attack:.005}),s%4===0){const c=ze.createOscillator(),l=ze.createGain();c.frequency.setValueAtTime(150,e),c.frequency.exponentialRampToValueAtTime(42,e+.14),l.gain.setValueAtTime(.45,e),l.gain.exponentialRampToValueAtTime(1e-4,e+.3),c.connect(l),l.connect(t.bus),c.start(e),c.stop(e+.32)}(s===4||s===12)&&Hd(e,.18,.22,"bandpass",1800,t.bus),(s%2===1||Ds>=2)&&Hd(e,.04,Ds>=2?.07:.05,"highpass",7e3,t.bus)}}function gw(){if(!(!pn||!ze))for(;pn.next<ze.currentTime+.12;)pn.next<ze.currentTime-.05&&(pn.next=ze.currentTime+.02),mw(pn.step++,pn.next),pn.next+=_o}function xm(){pw()&&(zd||(pn.next=ze.currentTime+.05,zd=setInterval(gw,25)),Wh(Ds))}function Wh(i){if(Ds=i,!pn)return;const e=Kr();pn.bus.gain.setTargetAtTime(gm?[.32,.42,.48][i]:0,e,.4),pn.lp.frequency.setTargetAtTime([1100,2200,4200][i],e,.6)}function _m(i){gm=!!i,pn&&Wh(Ds)}let Ul=null;function xw(i){if(xs()){if(!Ul){const e=ze.createBufferSource();e.buffer=Hs,e.loop=!0;const t=ze.createBiquadFilter();t.type="highpass",t.frequency.value=900;const n=ze.createBiquadFilter();n.type="lowpass",n.frequency.value=7e3;const s=ze.createGain();s.gain.value=0,e.connect(t),t.connect(n),n.connect(s),s.connect(Qn),e.start(),Ul=s}Ul.gain.setTargetAtTime(i*.09,Kr(),.8)}}function _w(){xs()&&(Un(2.8,.7,{type:"lowpass",f0:420,f1:60,q:.6,attack:.05}),Un(.5,.35,{type:"lowpass",f0:1600,f1:200,q:.5}),Vt("sine",55,32,2.2,.35,{attack:.08}))}const Hn=[-4.8,0,4.8],vw=[10,30,55,80,100],Ol=3.2,Va=1.8,Mw=9;function yw(){const e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){const r=Math.hypot(s-32+.5,n-32+.5)/32;e.set([255,255,255,Math.round(255*Math.max(0,1-r)**2)],(n*64+s)*4)}const t=new Ki(e,64,64);return t.magFilter=t.minFilter=$t,t.needsUpdate=!0,t}function Sw(i){let e=null,t=null,n=null,s=null,r=null;function o(){if(e)return;const a=sw();if(!a)return;e=a.ctx,s=e.createGain(),s.gain.value=0,r=e.createBiquadFilter(),r.type="lowpass",r.frequency.value=2600,t=e.createOscillator(),t.type="sawtooth",t.frequency.value=700,n=e.createOscillator(),n.type="square",n.frequency.value=702;const c=e.createGain();c.gain.value=.35,t.connect(r),n.connect(c),c.connect(r),r.connect(s),s.connect(a.destination),t.start(),n.start()}return{unlock(){o(),e&&e.state==="suspended"&&e.resume()},update(a,c,l){if(!e)return;const h=i()?0:Math.min(.16,a*.16);s.gain.setTargetAtTime(h,e.currentTime,.08);const u=c>=4?4.2:.38,d=620+(Math.sin(l*Math.PI*2*u)+1)/2*(c>=4?600:760);t.frequency.setTargetAtTime(d,e.currentTime,.02),n.frequency.setTargetAtTime(d*1.004,e.currentTime,.02)},silence(){e&&s.gain.setTargetAtTime(0,e.currentTime,.05)},suspend(){}}}function ww(){if(typeof document>"u")return null;const i=e=>document.getElementById(e);return{radar:i("copRadar"),wanted:i("wanted"),stars:i("wantedStars"),bust:i("bustbar"),escape:i("escapebar"),flash:i("policeFlash"),toast:i("toast")}}function bw({scene:i,loadCarModel:e,message:t,onReward:n,isMuted:s,spinWheels:r,onEvent:o,trafficK:a=Va}){const c=(q,ne)=>ne-a*(ne-q)/Va,l=yw(),h=Sw(s),u=ww();let f=null;function d(q){return f||(f=new $e({color:16777215,roughness:.32,metalness:.45}),f.onBeforeCompile=ne=>{ne.vertexShader=ne.vertexShader.replace("#include <common>",`#include <common>
varying float vWY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWY = (modelMatrix * vec4(transformed, 1.0)).y;`),ne.fragmentShader=ne.fragmentShader.replace("#include <common>",`#include <common>
varying float vWY;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(vec3(0.92), vec3(0.012), step(0.66, vWY));`)},f)}const g=new tt;{const q=new $e({color:1777447,roughness:.5,metalness:.4}),ne=new fe(new ps(1.6,16,12),q);ne.scale.set(1,.85,1.9),g.add(ne);const pe=new fe(new Et(.18,.32,6,8),q);pe.rotation.x=Math.PI/2,pe.position.set(0,.3,4.2),g.add(pe);const ue=new fe(new Ce(.12,1.4,.9),q);ue.position.set(0,.9,7),g.add(ue);const we=new fe(new ps(1.2,12,10),new $e({color:726562,roughness:.1,metalness:.6}));we.scale.set(1,.7,1.1),we.position.set(0,.25,-1.6),g.add(we);for(const ve of[-.9,.9]){const Ue=new fe(new Ce(.1,.1,3.4),q);Ue.position.set(ve,-1.55,0),g.add(Ue)}const ae=new tt;ae.position.y=1.55;for(let ve=0;ve<2;ve++){const Ue=new fe(new Ce(11,.05,.35),q);Ue.rotation.y=ve*Math.PI/2,ae.add(Ue)}g.add(ae),g.userData.rotor=ae;for(const[ve,Ue]of[[16719904,-1],[2117887,1]]){const qe=new rc(new bo({map:l,color:ve,transparent:!0,blending:fi,depthWrite:!1}));qe.scale.setScalar(2.2),qe.position.set(Ue*1.3,-.6,0),g.add(qe)}}g.visible=!1,i.add(g);const x=new bn(.16,1,24,1,!0);x.translate(0,-.5,0);const m=new fe(x,new Bt({color:14674175,transparent:!0,opacity:.07,blending:fi,depthWrite:!1,side:sn}));m.visible=!1,m.frustumCulled=!1,i.add(m);const p=new Ps(15134463,0,80,.22,.5,1.2),v=new Nt;i.add(v),p.target=v,i.add(p);let M=[],_=[],T=0,w=0,b=0,A=!1,S=0,y=0,R=0,B=0,F=0,U=0,N=0,H=0,G=0;const P=()=>vw.filter(q=>S>=q).length,O=()=>Math.max(P(),y);function Q(q,ne,pe){const ue=new tt;ue.position.set(0,ne+.07,pe*.02);const we=new fe(new Ce(1.15,.12,.28),new $e({color:1118481,roughness:.4}));ue.add(we);const ae=new Bt({color:16718362}),ve=new Bt({color:1723903}),Ue=new fe(new Ce(.5,.14,.26),ae);Ue.position.x=-.3,ue.add(Ue);const qe=new fe(new Ce(.5,.14,.26),ve);qe.position.x=.3,ue.add(qe);const Ee=new rc(new bo({map:l,color:16719904,transparent:!0,blending:fi,depthWrite:!1,fog:!1})),Qe=new rc(new bo({map:l,color:2776319,transparent:!0,blending:fi,depthWrite:!1,fog:!1}));Ee.position.set(-.35,.1,0),Qe.position.set(.35,.1,0),Ee.scale.setScalar(3),Qe.scale.setScalar(3),ue.add(Ee,Qe),q.add(ue),q.userData.lights={red:ae,blue:ve,rg:Ee,bg:Qe,phase:Math.random()*6}}let K=null;const X=()=>K||(K=new $e({color:460812,roughness:.22,metalness:.75}));async function W(q="police"){const ne=await e(Mw),pe=new tt;pe.add(ne),pe.userData.rollingWheels=ne.userData.rollingWheels||[],ne.traverse(we=>{if(!we.isMesh)return;const ae=Array.isArray(we.material)?we.material:[we.material],ve=Ue=>q==="interceptor"?X():d();ae.some(Ue=>/^paint/i.test(Ue?.name||""))&&(we.material=Array.isArray(we.material)?we.material.map(Ue=>/^paint/i.test(Ue.name)?ve():Ue):ve(we.material))});const ue=new Dn().setFromObject(pe);return Q(pe,ue.max.y,ue.max.z-ue.min.z),pe}async function I(q){T++;const ne=w;try{const pe=await W();if(!Ne||ne!==w)return;const ue=Hn.filter(ae=>!M.some(ve=>Math.abs(ve.userData.lane-ae)<.5&&ve.position.z>20)),we=(ue.length?ue:Hn)[Math.floor(Math.random()*(ue.length||3))];pe.position.set(we,0,34+Math.random()*20),pe.userData={...pe.userData,kind:"chaser",lane:we,targetLane:we,v:0,mode:"chase",tailTime:0,aiTimer:1,passed:!1},i.add(pe),M.push(pe)}catch(pe){console.error("Streifenwagen konnte nicht geladen werden",pe)}finally{T--}}let z=6;async function $(){T++;const q=w;try{const ne=await W("interceptor");if(!Ne||q!==w)return;ne.position.set(Hn[Math.floor(Math.random()*3)],0,60),ne.userData={...ne.userData,kind:"interceptor",lane:ne.position.x,targetLane:ne.position.x,v:0,mode:"stalk",timer:0,rams:0},i.add(ne),M.push(ne),t?.("⚠ INTERCEPTOR IM ANMARSCH!"),o?.("interceptor")}catch(ne){console.error("Interceptor konnte nicht geladen werden",ne)}finally{T--}}function j(q,ne,pe,ue,we,ae){if(ne.timer+=pe,ne.mode==="stalk"){ne.targetLane=ue;const Ue=q.position.z-14;ne.v=dt.clamp(we+dt.clamp(Ue*4,-70,110),0,ae*1.35),Math.abs(Ue)<2.5&&ne.timer>1.5&&Math.abs(ne.lane-ue)<.4&&(ne.mode="warn",ne.timer=0,ne.ramLane=ue,t?.("⚠ RAMMANGRIFF – WECHSLE DIE SPUR!"),o?.("ram"))}else ne.mode==="warn"?(ne.targetLane=ne.ramLane,ne.v=we-6,ne.timer>1.1&&(ne.mode="ram",ne.timer=0)):ne.mode==="ram"?(ne.targetLane=ne.ramLane,ne.v=we+80,q.position.z<-2&&(ne.hit||n?.(400,"INTERCEPTOR AUSGEWICHEN +400"),ne.mode="recover",ne.timer=0,ne.hit=!1,ne.rams++)):ne.mode==="recover"&&(ne.v=Math.max(0,we-70),q.position.z>19&&(ne.rams>=3?ne.mode="fallback":(ne.mode="stalk",ne.timer=0)))}async function oe(){const q=Math.floor(Math.random()*3),ne=-240,pe=Math.random()<.5,ue={z:ne,gap:q,cars:[],strip:null,passed:!1};_.push(ue),T++;const we=w;try{for(let Ee=0;Ee<3;Ee++){if(Ee===q)continue;const Qe=await W();if(!Ne||we!==w||!_.includes(ue))return;Qe.rotation.y=(Ee<q?1:-1)*1.15,Qe.position.set(Hn[Ee],0,ue.z),Qe.userData={...Qe.userData,kind:"block",lane:Hn[Ee]},i.add(Qe),ue.cars.push(Qe)}if(!pe)return;const ae=new tt,ve=new fe(new Ce(4.2,.06,.5),new $e({color:1710618,roughness:.7}));ve.position.y=.04,ae.add(ve);const Ue=new Yi(new bn(.05,.22,5),new $e({color:13225686,metalness:.9,roughness:.3}),28),qe=new He;for(let Ee=0;Ee<28;Ee++)Ue.setMatrixAt(Ee,qe.makeTranslation(-2+Ee%14*.3,.17,Ee<14?-.12:.12));ae.add(Ue),ae.position.set(Hn[q],0,ue.z+6),i.add(ae),ue.strip=ae}catch(ae){console.error("Straßensperre konnte nicht geladen werden",ae)}finally{T--}o?.("roadblock"),t?.(pe?"⚠ STRASSENSPERRE + NAGELBAND – SPRING!":"⚠ STRASSENSPERRE VORAUS – NIMM DIE LÜCKE!")}function le(q){i.remove(q)}function ye(){M.forEach(le),M=[],_.forEach(q=>{q.cars.forEach(le),q.strip&&i.remove(q.strip)}),_=[]}let Ne=!1;function ce(){ye(),w++,z=6,A=!1,S=0,y=0,R=0,B=0,F=2,U=18,N=0,H=0,G=0,Ne=!0,h.unlock(),b=0,g.visible=!1,p.intensity=0,m.visible=!1,Fe(0)}function ge(q){Ne&&(q.startsWith("NEAR MISS")?S+=5:q.startsWith("AIR PASS")?S+=6:q.startsWith("OVERTAKE")&&(S+=1.2))}const k=[];if(u?.radar)for(let q=0;q<3;q++){const ne=document.createElement("i");u.radar.appendChild(ne),k.push(ne)}const We=new D;function _e(q){if(k.length)for(let ne=0;ne<3;ne++){let pe=1/0;for(const we of M)if(we.userData.mode!=="fallback"&&Math.abs(we.userData.lane-Hn[ne])<2.4){const ae=we.position.z-5;ae>9&&ae<pe&&(pe=ae)}const ue=k[ne];pe<140?(ue.style.opacity=String(dt.clamp(1.25-pe/120,.35,1)),ue.textContent="🚨 "+Math.round(pe)+" m",q?(We.set(Hn[ne],0,10).project(q),ue.style.left=((We.x*.5+.5)*100).toFixed(1)+"%"):ue.style.left=30+ne*20+"%",ue.classList.toggle("near",pe<30)):ue.style.opacity="0"}}function Fe(q){if(!u?.wanted)return;u.wanted.classList.toggle("hidden",q===0&&R<.01),u.stars&&(u.stars.innerHTML=[1,2,3,4,5].map(pe=>`<i class="${pe<=q?"on":""}">★</i>`).join("")),u.bust&&(u.bust.style.width=Math.min(100,R/Ol*100)+"%");const ne=4+q*1.2;u.escape&&(u.escape.style.width=Math.min(100,B/ne*100)+"%")}function Re(q){const ne=O();ne>0&&n?.(400*ne,`ESCAPED ${"★".repeat(ne)} +${400*ne}`),y=0,S=0,R=0,B=0,A=!1,U=22,M.forEach(pe=>{pe.userData.mode="fallback"})}function Xe(q,ne){const{playing:pe,velocity:ue,boostOn:we,playerLaneX:ae,jumpHeight:ve,traffic:Ue,cruise:qe,time:Ee}=ne,Qe=M.concat(..._.map(rt=>rt.cars));for(const rt of Qe){const Ge=rt.userData.lights;if(!Ge)continue;const Ve=Math.floor((Ee*7+Ge.phase)%4),At=Ve===0||Ve===2?1:.08,Lt=Ve===1||Ve===3?1:.08;Ge.red.color.setRGB(At,.1*At,.1*At),Ge.blue.color.setRGB(.1*Lt,.3*Lt,Lt),Ge.rg.material.opacity=At*.95,Ge.bg.material.opacity=Lt*.95}if(!pe)return b=Math.max(0,b-q*1.6),k.forEach(rt=>rt.style.opacity="0"),h.silence(),Ne&&(Ne=!1),u?.flash&&u.flash.classList.remove("on"),null;Ne=!0;const it=ue/3.6*q,lt=5;we&&(S+=3.2*q),S+=.12*q;let Y=O();Y>0&&(y=Math.max(y,Y)),Y=O(),Y>H&&(t?.(`🚨 FAHNDUNGSSTUFE ${"★".repeat(Y)}`),o?.("star"),u?.wanted&&(u.wanted.classList.remove("pulse"),u.wanted.offsetWidth,u.wanted.classList.add("pulse"))),H=Y;const Pe=Y===0?0:Math.min(4,Y>=5?4:Math.ceil(Y*.75)+(Y>=2?1:0));F-=q;const he=M.filter(rt=>rt.userData.mode!=="fallback"&&rt.userData.kind!=="interceptor").length;z-=q,Y>=5&&z<=0&&!M.some(rt=>rt.userData.kind==="interceptor"&&rt.userData.mode!=="fallback")&&(z=25,$()),Y>0&&!(A&&B>0)&&he+T<Pe&&F<=0&&(F=3.5+Math.random()*2,I()),U-=q,Y>=3&&U<=0&&_.length===0&&(U=22+Math.random()*10,oe());const xe=qe*(.97+.06*Y),Oe=Hn.reduce((rt,Ge)=>Math.abs(Ge-ae)<Math.abs(rt-ae)?Ge:rt,0);let De=1/0,et=0;for(let rt=M.length-1;rt>=0;rt--){const Ge=M[rt],Ve=Ge.userData,At=Ge.position.z-lt;if(Ve.kind==="interceptor"&&Ve.mode!=="fallback")j(Ge,Ve,q,Oe,ue,qe);else if(Ve.mode==="fallback")Ve.v=Math.max(0,ue-90);else{let ri=lt+5.5;Ve.mode==="pin"&&Math.abs(Ve.lane-ae)>4&&(ri=lt+.3);const Ht=Ge.position.z-ri;if(Ve.v=dt.clamp(ue+dt.clamp(Ht*4,-70,95),0,xe),Math.abs(Ht)<3?Ve.tailTime+=q:Ve.tailTime=Math.max(0,Ve.tailTime-q*.5),Ve.aiTimer-=q,Ve.aiTimer<=0)if(Ve.aiTimer=.8+Math.random()*.8,Ve.mode==="chase"&&Ve.tailTime>1.2){const dn=Hn.filter(Fn=>Math.abs(Fn-Oe)>4&&Math.abs(Fn-Oe)<5.5).filter(Fn=>!M.some(ji=>ji!==Ge&&Math.abs(ji.userData.lane-Fn)<.5&&Math.abs(ji.position.z-Ge.position.z)<9));dn.length&&(Ve.targetLane=dn[Math.floor(Math.random()*dn.length)],Ve.mode="pin")}else Ve.mode==="chase"?At>6.5&&!M.some(Kt=>Kt!==Ge&&Math.abs(Kt.userData.lane-Oe)<.5&&Math.abs(Kt.position.z-Ge.position.z)<9)&&(Ve.targetLane=Oe):Ve.mode==="pin"&&(Math.abs(Ve.targetLane-Oe)<.5||Math.abs(Ve.targetLane-Oe)>6)&&(Ve.mode="chase",Ve.tailTime=0);Math.abs(Ve.targetLane-ae)<2.4&&Math.abs(Ge.position.z-lt)<6.5&&(Ve.targetLane=Ve.lane);const Tt=Ue.find(Kt=>Math.abs(Kt.userData.lane-Ve.lane)<1.6&&Kt.position.z<Ge.position.z&&Kt.position.z>Ge.position.z-16);if(Tt){const Kt=Hn.filter(dn=>Math.abs(dn-Ve.lane)>4&&Math.abs(dn-Ve.lane)<5.5&&!Ue.some(Fn=>Math.abs(Fn.userData.lane-dn)<1.6&&Math.abs(Fn.position.z-Ge.position.z)<18)&&!(Math.abs(dn-ae)<2.4&&Math.abs(Ge.position.z-lt)<6.5));Kt.length?Ve.targetLane=Kt[0]:Ve.v=Math.min(Ve.v,Math.max(0,c(Tt.userData.v,ue)))}}r?.(Ge,Ve.v/3.6*q*Va),Ge.position.z+=(ue/3.6-Ve.v/3.6)*q*Va;const Lt=Ve.lane;Ve.lane=dt.lerp(Ve.lane,Ve.targetLane,Math.min(1,q*2.2)),Ge.position.x=Ve.lane,Ge.rotation.y=dt.lerp(Ge.rotation.y,-(Ve.lane-Lt)/Math.max(q,.001)*.025,Math.min(1,q*8));const fn=Math.abs(Ve.lane-ae),si=Math.abs(Ge.position.z-lt);if(Ve.mode!=="fallback"&&(De=Math.min(De,Math.hypot(fn,Ge.position.z-lt))),Ve.kind==="interceptor")fn<2.1&&si<3.4&&ve<1.65&&!Ve.hit&&Ve.mode!=="fallback"&&(Ve.hit=!0,R+=Ol*.55,S+=5,t?.("💥 GERAMMT!"),o?.("rammed"));else if(fn<2.1&&si<3.4)if(ve>1.65)Ve.jumped||(Ve.jumped=!0,S+=6,n?.(350,"COP AIR PASS +350"));else return{title:"WRECKED<br><em>BY POLICE.</em>",text:"Zusammenstoß mit der Polizei"};else fn>=2.1&&fn<5.3&&si<6.8&&Ve.mode!=="fallback"&&Ve.kind!=="interceptor"?et++:fn>=2.1&&fn<3.4&&si<3&&!Ve.nearMiss&&(Ve.nearMiss=!0,S+=7,n?.(250,"COP NEAR MISS +250"));(Ge.position.z>160||Ge.position.z<-320)&&(le(Ge),M.splice(rt,1))}for(let rt=_.length-1;rt>=0;rt--){const Ge=_[rt];Ge.z+=it,Ge.cars.forEach(At=>{At.position.z=Ge.z}),Ge.strip&&(Ge.strip.position.z=Ge.z+6);const Ve=ue*(1-1/a);for(const At of Ue){const Lt=Hn.findIndex(fn=>Math.abs(fn-At.userData.lane)<1.6);Lt>=0&&Lt!==Ge.gap&&At.position.z>Ge.z-25&&At.position.z<Ge.z+12&&(At.userData.v=Ve,At.userData.targetLane=At.userData.lane=Hn[Lt],At.userData.queued=!0)}for(const At of Ge.cars){const Lt=Math.abs(At.position.x-ae),fn=Math.abs(At.position.z-lt);if(Lt<2.6&&fn<2.7&&ve<1.65)return{title:"WRECKED<br><em>ROADBLOCK.</em>",text:"In die Straßensperre gekracht"}}if(Ge.strip){const At=Math.abs(Ge.strip.position.x-ae),Lt=Math.abs(Ge.strip.position.z-lt);if(At<2.6&&Lt<1.1&&ve<.5)return{title:"BUSTED<br><em>SPIKES.</em>",text:"Reifen auf dem Nagelband zerstört"}}!Ge.passed&&Ge.z>lt+4&&(Ge.passed=!0,S+=8,n?.(500,"ROADBLOCK EVADED +500")),Ge.z>60&&(Ge.cars.forEach(le),Ge.strip&&i.remove(Ge.strip),_.splice(rt,1))}if(Y=O(),et>0?R+=q*(.55+.15*Y)*(1+.4*(et-1))*(ue<170?1.8:1):R=Math.max(0,R-q*.7),R>=Ol)return R=0,{title:"BUSTED<br><em>ARRESTED.</em>",text:"Von der Polizei gestellt"};const Ut=_.some(rt=>!rt.passed);if(De<60&&(A=!0),Y>0&&A&&De>60&&!Ut&&T===0?(B+=q,B>=4+Y*1.2&&Re()):B=Math.max(0,B-q*1.5),N=dt.clamp(N+(O()>=4?q*.5:-q*.5),0,1),g.visible=N>.01,g.visible){const rt=O()>=5?Math.sin(Ee*1.3)*2.5:0;g.position.set(dt.lerp(g.position.x||0,ae*.5-7,q*.8),20+(1-N)*25+Math.sin(Ee*.9)*.8,-55),g.rotation.set(-.08,Math.PI+.35,Math.sin(Ee*.7)*.05),g.userData.rotor.rotation.y+=q*38;const Ge=ae+rt,Ve=lt;v.position.set(Ge,0,Ve),p.position.copy(g.position).add(new D(0,-1.5,0)),p.intensity=900*N;const At=new D(Ge,0,Ve).sub(p.position),Lt=At.length();m.position.copy(p.position),m.quaternion.setFromUnitVectors(new D(0,-1,0),At.normalize()),m.scale.set(Lt,Lt,Lt),m.material.opacity=.07*N,m.visible=!0}else p.intensity=0,m.visible=!1;const qt=Number.isFinite(De)&&De<70||_.some(rt=>!rt.passed&&rt.z>-120)?1:0;b=dt.clamp(b+(qt-b)*Math.min(1,q*1.6),0,1),_e(ne.camera);const Mt=Number.isFinite(De)?dt.clamp(1-(De-8)/90,0,1):0;return G=dt.lerp(G,Y>0?Math.max(Mt,Ut?.35:0,g.visible?.25:0):0,Math.min(1,q*3)),h.update(G,Y,Ee),u?.flash&&u.flash.classList.toggle("on",Y>0&&G>.15),Fe(Y),null}function be(q){S=Math.max(S,q)}let C=!0;function E(q){C=!!q,p.visible=C}function ee(){return!_.some(q=>!q.passed&&q.z>-235)}function de(){Ne=!1,h.silence()}function me(q){q||h.unlock()}return{setStartHeat:be,setSpotlight:E,reset:ce,notify:ge,update:Xe,allowTrafficSpawn:ee,stop:de,onVisibility:me,get stars(){return O()},get cameraFocus(){return b},get heat(){return S},_debug:{spawnRoadblock:()=>oe(),get cops(){return M},get blocks(){return _},get bust(){return R},get escape(){return B},heli:g,spot:p}}}const Ew={classic:"",time:"",pursuit:"",oncoming:""},Tw={};function vm(){return typeof window<"u"&&window.Capacitor?.Plugins?.PlayGames||null}function Aw(i,e){const t=vm(),n=Ew[i];if(!(!t||!n))try{t.submitScore?.({leaderboardId:n,score:e})}catch(s){console.warn("Play Games Score",s)}}function Rw(i){const e=vm(),t=Tw[i];if(!(!e||!t))try{e.unlockAchievement?.({achievementId:t})}catch(n){console.warn("Play Games Erfolg",n)}}const os={classic:{name:"KLASSIK",btn:"KLASSIK",short:"Endlos fahren, Rekord jagen",scoreMult:1},time:{name:"ZEITRENNEN",btn:"ZEIT",short:"Checkpoints alle 1,5 km bringen Zeit",scoreMult:1.2},pursuit:{name:"POLIZEI-FLUCHT",btn:"POLIZEI",short:"Start mit ★★★ – überlebe so lange du kannst",scoreMult:1.5},oncoming:{name:"GEGENVERKEHR",btn:"GEGEN&shy;VERKEHR",short:"Viel Gegenverkehr, doppelte Punkte",scoreMult:2,hidden:!0},nearmiss:{name:"NEAR-MISS-JAGD",btn:"NEAR MISS",short:"Nur knappe Vorbeifahrten zählen – jede bringt Zeit, die Kette multipliziert",scoreMult:1,distScore:0},sprint:{name:"5-KM-SPRINT",btn:"SPRINT",short:"5 km so schnell wie möglich · Gold unter 1:20, Silber 1:35, Bronze 1:55",scoreMult:1,distScore:0},rush:{name:"RUSH",btn:"RUSH",short:"Tempo und Verkehr steigen immer weiter – keine Bremse, ein Leben",scoreMult:1.5},daily:{name:"TAGES-CHALLENGE",btn:"TÄGLICH",short:"",scoreMult:1}},Cw=45,Gd=1500,Lw=18,Pw=30,Vd=4,Wd=5e3,Iw=[["GOLD",80],["SILBER",95],["BRONZE",115]],Fl=3e3,Dw={day:"☀ TAG",night:"🌙 NACHT",rain:"🌧 REGEN",storm:"⛈ STURM"},Wa=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`,dr=()=>{const i=new Date;return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`};function Bl(i=dr(),e=12){let t=2166136261;for(const l of i)t^=l.charCodeAt(0),t=Math.imul(t,16777619);const n=()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)%1e4/1e4),s=Math.floor(n()*e),r=["day","night","rain","storm"][Math.floor(n()*4)],o=["score","nearmiss","distance"][Math.floor(n()*3)],a=o==="score"?12e3+Math.floor(n()*7)*2e3:o==="nearmiss"?12+Math.floor(n()*7)*2:3+Math.floor(n()*4),c=o==="score"?`${a.toLocaleString("de-DE")} Punkte`:o==="nearmiss"?`${a} Near Misses`:`${a} km ohne Unfall`;return{key:i,car:s,weather:r,kind:o,n:a,text:c}}const Nw=[["burst",i=>`${i} Near Misses in 10 s`,[3,4,5],[350,500,700]],["overtake",i=>`Überhole ${i} Autos`,[15,25,35],[250,400,550]],["coins",i=>`Sammle ${i} Coins`,[3,5,7],[250,400,600]],["air",i=>`${i}× über ein Auto springen`,[1,2,3],[300,500,750]],["speed",i=>`${i} s mit Nitro-Tempo fahren`,[5,10,15],[300,450,650]],["nobrake",i=>`${i} km ohne Bremsen`,[1,2,3],[300,500,700]],["escape",i=>`Entkomme der Polizei mit ${"★".repeat(i)}`,[1,2,3],[400,650,900]],["roadblock",i=>`Weiche ${i} Straßensperre${i>1?"n":""} aus`,[1,2],[500,800]],["survive",i=>`Überlebe ${i} s`,[60,90,120],[300,450,650]]],kl=[["first_run","Erste Fahrt","Beende dein erstes Rennen"],["escape1","Abgehängt","Entkomme zum ersten Mal der Polizei"],["stars5","Meistgesucht","Erreiche Fahndungsstufe ★★★★★"],["interceptor","Torero","Weiche einem Interceptor-Rammangriff aus"],["nm100","Near-Miss-König","100 Near Misses insgesamt"],["coins100","Sammler","100 Coins insgesamt"],["km50","Langstrecke","50 km insgesamt"],["v400","Schallmauer","Fahre 400 km/h"],["air5","Flieger","5 Air Passes in einem Rennen"],["cp10","Zeitjäger","10 Checkpoints in einem Zeitrennen"],["pursuit90","Unaufhaltsam","Überlebe 90 s in Polizei-Flucht"],["ghost","Geisterfahrer","20.000 Punkte mit Gegenverkehr"],["challenge3","Challenge-Profi","Alle 3 Challenges in einem Rennen"],["score50k","Rekordjäger","50.000 Punkte in einem Rennen"],["chain10","Kettenreaktion","Near-Miss-Kette ×10 in der Near-Miss-Jagd"],["sprint_gold","Sprint-Gold","Gold im 5-km-Sprint"],["rush120","Adrenalin","Überlebe 120 s im Rush"],["daily1","Tagessieger","Schaffe eine Tages-Challenge"]],Uw=i=>i[Math.floor(Math.random()*i.length)];function Ow({db:i,award:e,message:t,sfx:n,addScore:s,carNames:r=[]}){let o=os[i.get("mode","classic")]?i.get("mode","classic"):"classic",a=i.get("trafficDir","same")==="oncoming"?"oncoming":"same";o==="oncoming"&&(o="classic",a="oncoming",i.set("mode",o),i.set("trafficDir",a));const c=N=>N==="daily"?"same":a;let l=Object.assign({runs:0,nearMisses:0,coins:0,distance:0},i.get("lifetime",{})),h=i.get("achievements",{}),u=null;function f(){const N=Nw.filter(G=>!(o==="pursuit"&&G[0]==="escape"&&!1)),H=[];for(;H.length<3;){const G=Uw(N);if(!H.some(P=>P.id===G[0])){const P=Math.floor(Math.random()*G[2].length);H.push({id:G[0],text:G[1](G[2][P]),target:G[2][P],reward:G[3][P],value:0,done:!1})}}return H}function d(){u={mode:o,traffic:c(o),time:0,distance:0,topSpeed:0,nearMisses:0,overtakes:0,coins:0,air:0,maxStars:0,escapes:0,roadblocks:0,interceptorDodges:0,credits:0,checkpoints:0,timeLeft:o==="time"?Cw:null,nextCheckpoint:Gd,challenges:f(),burst:[],speedRun:0,noBrake:0,newAchievements:[],over:!1,chain:0,chainT:99,bestChain:0,sprintTime:null,daily:o==="daily"?Bl(dr(),r.length||12):null,dailyDone:!1},o==="nearmiss"&&(u.timeLeft=Pw),T()}function g(N){if(h[N])return;h[N]=Date.now(),i.set("achievements",h);const H=kl.find(G=>G[0]===N);u&&u.newAchievements.push(H),t?.(`🏆 ERFOLG: ${H[1]}`),n?.escaped(),Rw(N)}function x(N,H,G=!1){if(!u)return;let P=!1;for(const O of u.challenges){if(O.id!==N||O.done)continue;const Q=G?Math.max(O.value,H):O.value+H;Q!==O.value&&(O.value=Q,P=!0,O.value>=O.target&&(O.done=!0,O.value=O.target,e(O.reward,`CHALLENGE ✓ ${O.text} +${O.reward}`),u.challenges.every(K=>K.done)&&g("challenge3")))}P&&T()}function m(N,H=0){if(!(!u||u.over)){if(N.startsWith("CHALLENGE")||(u.credits+=H),N.startsWith("NEAR MISS")){if(u.nearMisses++,l.nearMisses++,u.burst.push(u.time),u.burst=u.burst.filter(G=>u.time-G<=10),x("burst",u.burst.length,!0),u.mode==="nearmiss"){u.chain=u.chainT<=Vd?Math.min(10,u.chain+1):1,u.chainT=0,u.bestChain=Math.max(u.bestChain,u.chain);const G=Math.max(1.2,2.5-u.nearMisses*.03);u.timeLeft+=G,s?.(250*u.chain),u.chain>=10&&g("chain10")}u.daily?.kind==="nearmiss"&&p(u.nearMisses)}else if(N.startsWith("OVERTAKE"))u.overtakes++,x("overtake",1);else if(N.startsWith("COIN"))u.coins++,l.coins++,x("coins",1);else if(N.includes("AIR PASS"))u.air++,x("air",1),u.air>=5&&g("air5");else if(N.startsWith("ESCAPED")){const G=(N.match(/★/g)||[]).length;u.escapes++,g("escape1"),x("escape",G,!0)}else N.startsWith("ROADBLOCK EVADED")?(u.roadblocks++,x("roadblock",1)):N.startsWith("INTERCEPTOR")&&(u.interceptorDodges++,g("interceptor"));l.nearMisses>=100&&g("nm100"),l.coins>=100&&g("coins100")}}function p(N){const H=u.daily;!H||u.dailyDone||N<H.n||(u.dailyDone=!0,g("daily1"),i.get("dailyDone","")!==H.key?(i.set("dailyDone",H.key),e(Fl,`CHALLENGE ✓ TAGESZIEL: ${H.text} +${Fl}`)):t?.("✓ TAGESZIEL ERREICHT (Belohnung heute schon abgeholt)"),T())}function v(N,{velocity:H,topSpeed:G,braking:P,stars:O,score:Q=0}){if(!u||u.over)return null;u.time+=N,u.chainT+=N,u.mode==="nearmiss"&&u.chain&&u.chainT>Vd&&(u.chain=0);const K=H/3.6*N;if(u.distance+=K,l.distance+=K,u.topSpeed=Math.max(u.topSpeed,H),u.maxStars=Math.max(u.maxStars,O||0),H>=400&&g("v400"),O>=5&&g("stars5"),l.distance>=5e4&&g("km50"),H>=G*1.15&&(u.speedRun+=N),x("speed",Math.floor(u.speedRun),!0),u.noBrake=P?0:u.noBrake+K,x("nobrake",Math.floor(u.noBrake/1e3),!0),x("survive",Math.floor(u.time),!0),u.mode==="pursuit"&&u.time>=90&&g("pursuit90"),u.mode==="time"){if(u.timeLeft-=N,u.distance>=u.nextCheckpoint){u.checkpoints++;const X=Math.max(8,Lw-u.checkpoints);u.nextCheckpoint+=Gd+u.checkpoints*250,u.timeLeft+=X,t?.(`⏱ CHECKPOINT ${u.checkpoints}  +${X} s`),n?.reward(3),u.checkpoints>=10&&g("cp10")}if(u.timeLeft<=0)return u.timeLeft=0,T(),{end:{title:"TIME<br><em>UP.</em>",text:`Zeit abgelaufen · ${u.checkpoints} Checkpoints`}}}if(u.mode==="nearmiss"&&(u.timeLeft-=N,u.timeLeft<=0))return u.timeLeft=0,{end:{title:"TIME<br><em>UP.</em>",text:`${u.nearMisses} Near Misses · beste Kette ×${u.bestChain}`}};if(u.mode==="sprint"&&u.distance>=Wd){u.sprintTime=u.time;const X=Iw.find(W=>u.time<=W[1]);return X?.[0]==="GOLD"&&g("sprint_gold"),{end:{title:"ZIEL<br><em>ERREICHT.</em>",text:`5 km in ${Wa(u.time)}${X?" · "+X[0]:""}`}}}return u.mode==="rush"&&u.time>=120&&g("rush120"),u.lastScore=Q,u.daily&&!u.dailyDone&&(u.hudT=(u.hudT||0)+N)>.25&&(u.hudT=0,T()),u.daily?.kind==="score"&&p(Q),u.daily?.kind==="distance"&&p(Math.floor(u.distance/1e3)),w(),null}function M(N,H){if(!u||u.over)return"";u.over=!0,l.runs++,i.set("lifetime",l),g("first_run"),N>=5e4&&g("score50k"),(u.mode==="oncoming"||u.traffic==="oncoming")&&N>=2e4&&g("ghost"),N=B(N);const G=i.get("leaderboard",{});let P=G[u.mode]||[],O=0;if(u.mode!=="sprint"||u.sprintTime){const X={score:Math.floor(N),date:dr(),km:+(u.distance/1e3).toFixed(1)};u.sprintTime&&(X.time=+u.sprintTime.toFixed(1)),P=P.concat(X).sort((W,I)=>I.score-W.score).slice(0,10),G[u.mode]=P,i.set("leaderboard",G),O=P.indexOf(X)+1,Aw(u.mode,Math.floor(N))}b();const Q=X=>Math.round(X).toLocaleString("de-DE"),K=(X,W)=>`<div><small>${X}</small><b>${W}</b></div>`;return`<div class="res-mode">${os[u.mode].name}${u.traffic==="oncoming"?" · GEGENVERKEHR":""}${O&&O<=10?` · PLATZ ${O} DER BESTENLISTE`:""}</div>
      <div class="res-grid">${K("DISTANZ",(u.distance/1e3).toFixed(2)+" km")}${K("TOP SPEED",Q(u.topSpeed)+" km/h")}${K("ZEIT",Q(u.time)+" s")}
      ${K("NEAR MISSES",u.nearMisses)}${K("ÜBERHOLT",u.overtakes)}${K("AIR PASSES",u.air)}
      ${K("COINS",u.coins)}${K("FAHNDUNG",u.maxStars?"★".repeat(u.maxStars):"–")}${K("CREDITS","+"+Q(u.credits))}
      ${u.mode==="time"?K("CHECKPOINTS",u.checkpoints):""}${u.escapes?K("ENTKOMMEN",u.escapes+"×"):""}
      ${u.mode==="nearmiss"?K("BESTE KETTE","×"+u.bestChain):""}${u.mode==="sprint"?K("SPRINT",u.sprintTime?Wa(u.sprintTime):"NICHT IM ZIEL"):""}
      ${u.daily?K("TAGESZIEL",u.dailyDone?"✓ "+u.daily.text:"✗ "+u.daily.text):""}</div>
      <div class="res-ch">${u.challenges.map(X=>`<span class="${X.done?"ok":""}">${X.done?"✓":"✗"} ${X.text}</span>`).join("")}</div>
      ${u.newAchievements.length?`<div class="res-ach">${u.newAchievements.map(X=>`<span>🏆 ${X[1]}</span>`).join("")}</div>`:""}`}const _=N=>typeof document<"u"?document.getElementById(N):null;function T(){const N=_("runChallenges");if(!N||!u)return;N.classList.remove("hidden");const H=u.daily,G=H?H.kind==="nearmiss"?u.nearMisses:H.kind==="distance"?u.distance/1e3:u.lastScore||0:0;N.querySelector(".list").innerHTML=(H?`<div class="daily ${u.dailyDone?"done":""}"><span>${u.dailyDone?"✓ ":"📅 "}TAGESZIEL: ${H.text}</span><i style="width:${Math.min(100,G/H.n*100)}%"></i></div>`:"")+u.challenges.map(P=>`<div class="${P.done?"done":""}"><span>${P.done?"✓ ":""}${P.text}</span><i style="width:${Math.min(100,P.value/P.target*100)}%"></i></div>`).join("")}function w(){const N=_("runTimer");if(N){if(!u||!["time","nearmiss","sprint"].includes(u.mode)){N.classList.add("hidden");return}if(N.classList.remove("hidden"),u.mode==="sprint"){N.innerHTML=`${Wa(u.time)}<small>${Math.max(0,(Wd-u.distance)/1e3).toFixed(2)} KM BIS ZIEL</small>`,N.classList.remove("low");return}N.innerHTML=u.timeLeft.toFixed(1)+(u.mode==="nearmiss"?`<small>${u.chain>1?"KETTE ×"+u.chain:"NEAR MISS = +ZEIT"}</small>`:""),N.classList.toggle("low",u.timeLeft<10)}}function b(){_("runChallenges")?.classList.add("hidden"),_("runTimer")?.classList.add("hidden")}function A(){if(typeof document>"u")return;const N=document.querySelector("[data-mode]")?.parentElement,H=Object.entries(os).filter(([,P])=>!P.hidden);N&&N.children.length!==H.length&&(N.innerHTML=H.map(([P,O])=>`<button data-mode="${P}">${O.btn}</button>`).join(""),N.classList.add("modes-8")),document.querySelectorAll("[data-mode]").forEach(P=>{P.onclick=()=>F(P.dataset.mode),P.classList.toggle("active",P.dataset.mode===o)});const G=_("modeHint");G&&(G.textContent=o==="daily"?R():os[o].short),S()}function S(){if(typeof document>"u")return;const N=c(o);document.querySelectorAll("[data-traffic]").forEach(G=>{G.onclick=()=>y(G.dataset.traffic),G.classList.toggle("active",G.dataset.traffic===N),G.disabled=o==="daily"});const H=_("trafficHint");H&&(H.textContent=o==="daily"?"Tages-Challenge: Verkehr fährt immer in deine Richtung":N==="oncoming"?"Alle Autos kommen dir entgegen · Punkte ×1,5":"Der Verkehr fährt in deine Richtung – überholen!")}function y(N){N!=="same"&&N!=="oncoming"||(a=N,i.set("trafficDir",N),S())}function R(){const N=Bl(dr(),r.length||12),H=i.get("dailyDone","")===N.key;return`Heute: ${r[N.car]||"Auto "+(N.car+1)} (Serie) · ${Dw[N.weather]} · Ziel: ${N.text} · ${H?"✓ heute geschafft":"+"+Fl.toLocaleString("de-DE")+" CR"}`}function B(N){return u?.mode==="sprint"?u.sprintTime?Math.round(1e6/u.sprintTime):0:N}function F(N){os[N]&&(o=N,i.set("mode",N),A())}function U(){const N=_("trophyList");if(!N)return;const H=i.get("leaderboard",{}),G=P=>(H[P]||[]).filter(O=>P!=="daily"||O.date===dr()).slice(0,5);N.innerHTML=`<h3>BESTENLISTE</h3><div class="lb">${Object.entries(os).filter(([P,O])=>!O.hidden||G(P).length).map(([P,O])=>`<div><b>${O.name}${P==="daily"?" (HEUTE)":""}</b>${G(P).map((Q,K)=>`<span>${K+1}. ${Q.time?Wa(Q.time):Q.score.toLocaleString("de-DE")} <small>${Q.km} km · ${Q.date}</small></span>`).join("")||"<span><small>noch keine Fahrt</small></span>"}</div>`).join("")}</div>
      <h3>ERFOLGE ${Object.keys(h).length}/${kl.length}</h3><div class="ach">${kl.map(([P,O,Q])=>`<div class="${h[P]?"on":""}"><b>${h[P]?"🏆":"🔒"} ${O}</b><small>${Q}</small></div>`).join("")}</div>
      <p class="hint-small">Gesamt: ${(l.distance/1e3).toFixed(1)} km · ${l.runs} Rennen · ${l.nearMisses} Near Misses · ${l.coins} Coins</p>`}return{start:d,event:m,tick:v,finish:M,setMode:F,setTraffic:y,renderModes:A,renderTrophies:U,finalScore:B,get mode(){return o},get trafficDir(){return u&&!u.over?u.traffic:c(o)},get scoreMult(){return os[o].scoreMult*((u&&!u.over?u.traffic:c(o))==="oncoming"?1.5:1)},get active(){return!!u&&!u.over},get distScore(){return os[o].distScore??1},get speedFactor(){return u&&!u.over&&u.mode==="rush"?.85+u.time*.0055:null},get trafficFactor(){return u&&!u.over&&u.mode==="rush"?Math.max(.45,1-u.time*.005):1},get allowBrake(){return o!=="rush"},get daily(){return Bl(dr(),r.length||12)},_debug:{get run(){return u},get unlocked(){return h}}}}const gs={stock:{name:"SERIE"},gloss:{name:"GLANZ",rough:.32,metal:.35,coat:.6},metallic:{name:"METALLIC",rough:.22,metal:.78,coat:.8},pearl:{name:"PERLMUTT",rough:.16,metal:.55,coat:1,sheen:!0},matte:{name:"MATT",rough:.82,metal:.12,coat:0},chrome:{name:"CHROM",rough:.04,metal:1,coat:.3}},zl=["#c4121d","#ff2d8a","#ff6a00","#ffcc00","#8be000","#14b86a","#0b6e74","#19c8ff","#1d5bff","#0d1d4a","#5a1a9e","#f2f0ea","#9aa3ad","#3a3f46","#111214","#c99a2e"],oh=["SERIE","AERO-SCHEIBE","5-SPEICHEN","10-SPEICHEN"],Mm=["KEINE","DOPPELT","BREIT MITTIG"],ym=["AUS","LEICHT","DUNKEL","LIMO"],ah=["SERIE","LIPPE","GT-FLÜGEL","DRAG-FLÜGEL"],ch=[["splitter","FRONTSPLITTER"],["skirts","SEITENSCHWELLER"],["diffuser","HECKDIFFUSOR"],["scoop","LUFTHUTZE"]],lh=[["ride","TIEFERLEGUNG","cm",7],["track","SPURBREITE","cm",5],["camber","STURZ","°",6],["wheel","FELGENGRÖSSE","%",6]];function uh(){return{paint:{c:null,f:"stock"},rim:{c:null,f:"stock"},rimDesign:0,caliper:null,neon:null,stripe:{t:0,c:"#f4f4f0"},tint:0,spoiler:0,splitter:0,skirts:0,diffuser:0,scoop:0,ride:0,track:0,camber:0,wheel:0}}const Fw=[null,["#c4121d","metallic"],["#0d1d4a","metallic"],["#8be000","gloss"],["#ff6a00","gloss"],["#111214","matte"],["#f2f0ea","pearl"],["#5a1a9e","metallic"],["#0b6e74","metallic"],["#ff2d8a","gloss"],["#c99a2e","metallic"],["#dfe5ec","chrome"]],Bw=[null,["#16171a","matte"],["#3a3f46","metallic"],["#8a5a2b","metallic"],["#d4a537","metallic"],["#f0f3f7","chrome"],["#39ff88","gloss"]],kw=[null,"#19e6ff","#ff2bd6","#8bff1a","#ff2020","#ffffff"],Xd=[null,"#f4f4f0","#0c0c0e","#c4121d","#d4a537"],zw=[null,"#d01616","#ffcc00","#1d5bff","#2fd14a"],uo=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i),pr=(i,e,t)=>Math.max(e,Math.min(t,Math.round(+i||0)));function Yn(i){const e=uh();if(!i||typeof i!="object")return e;if(typeof i.paint=="number"){const t=Fw[i.paint];t&&(e.paint={c:t[0],f:t[1]})}else i.paint&&(e.paint={c:uo(i.paint.c)?i.paint.c.toLowerCase():null,f:gs[i.paint.f]?i.paint.f:"stock"});if(typeof i.rim=="number"){const t=Bw[i.rim];t&&(e.rim={c:t[0],f:t[1]})}else i.rim&&(e.rim={c:uo(i.rim.c)?i.rim.c.toLowerCase():null,f:gs[i.rim.f]?i.rim.f:"stock"});typeof i.neon=="number"?e.neon=kw[i.neon]||null:e.neon=uo(i.neon)?i.neon.toLowerCase():null,typeof i.caliper=="number"?e.caliper=zw[i.caliper]||null:e.caliper=uo(i.caliper)?i.caliper.toLowerCase():null,typeof i.stripe=="number"?Xd[i.stripe]&&(e.stripe={t:1,c:Xd[i.stripe]}):i.stripe&&(e.stripe={t:pr(i.stripe.t,0,Mm.length-1),c:uo(i.stripe.c)?i.stripe.c.toLowerCase():"#f4f4f0"}),typeof i.lower=="number"&&i.ride===void 0&&(e.ride=[0,4,7][i.lower]||0),e.tint=pr(i.tint,0,ym.length-1),e.spoiler=pr(i.spoiler,0,ah.length-1),e.rimDesign=pr(i.rimDesign,0,oh.length-1);for(const[t]of ch)e[t]=i[t]?1:0;for(const[t,,,n]of lh)i[t]!==void 0&&(e[t]=pr(i[t],0,n));return e}const vc={paint:i=>!i.paint.c&&i.paint.f==="stock"?0:i.paint.f==="chrome"?5e3:i.paint.f==="pearl"?2200:1200,rim:i=>!i.rim.c&&i.rim.f==="stock"?0:i.rim.f==="chrome"?3e3:900,rimDesign:i=>[0,1500,1800,2200][i.rimDesign],caliper:i=>i.caliper?500:0,neon:i=>i.neon?1500:0,stripe:i=>i.stripe.t?1e3:0,tint:i=>[0,500,900,1200][i.tint],spoiler:i=>[0,800,2500,3500][i.spoiler],splitter:i=>i.splitter?1200:0,skirts:i=>i.skirts?1400:0,diffuser:i=>i.diffuser?1300:0,scoop:i=>i.scoop?1100:0,ride:i=>i.ride?600:0,track:i=>i.track?700:0,camber:i=>i.camber?500:0,wheel:i=>i.wheel?900:0},Hw={paint:"LACK",rim:"FELGENFARBE",rimDesign:"FELGEN-DESIGN",caliper:"BREMSSÄTTEL",neon:"NEON",stripe:"STREIFEN",tint:"TÖNUNG",spoiler:"SPOILER",splitter:"FRONTSPLITTER",skirts:"SCHWELLER",diffuser:"DIFFUSOR",scoop:"LUFTHUTZE",ride:"TIEFERLEGUNG",track:"SPURBREITE",camber:"STURZ",wheel:"FELGENGRÖSSE"};function Gw(i,e){const t=Yn(i),n=Yn(e),s=[];for(const r of Object.keys(vc))JSON.stringify(t[r])!==JSON.stringify(n[r])&&s.push({key:r,label:Hw[r],price:vc[r](n)});return s}const Rs=10,Xh=[["engine","MOTOR","Höchstgeschwindigkeit",350],["turbo","TURBO","Tempo mit Nitro",320],["gearbox","GETRIEBE","Beschleunigung",300],["nitro","NITRO-TANK","Hält länger, lädt schneller",300],["weight","LEICHTBAU","Beschleunigung + Lenkung",280],["handling","LENKUNG","Schnellere Spurwechsel",275],["brakes","BREMSEN","Stärkere Bremse",250]],Sm=(i,e)=>(Xh.find(t=>t[0]===i)?.[3]||300)*(e+1);function $d(i={},e={}){const t=[];for(const[n,s]of Xh)for(let r=i[n]||0;r<(e[n]||0);r++)t.push({key:n,label:`${s} ${r+1}`,price:Sm(n,r)});return t}function wm(i,e={}){const t=h=>Math.max(0,Math.min(Rs,e[h]||0)),n=t("engine"),s=t("turbo"),r=t("gearbox"),o=t("nitro"),a=t("weight"),c=t("handling"),l=t("brakes");return{cruise:i*(190+n*3),boost:i*(280+n*5+s*6),brake:i*(105+l*13),accel:1.3*(1+r*.05+a*.025),steer:9+c*.45+a*.12,nitroDrain:27-Math.min(o,5)*2-Math.max(0,o-5),nitroCharge:o*.8}}function Hl(i,e){const t=wm(i,e);return[["TEMPO",`${Math.round(t.cruise)} KM/H`,t.cruise/360],["NITRO",`${Math.round(t.boost)} KM/H`,t.boost/560],["BESCHLEUNIGUNG",`${Math.round(t.accel/1.3*100)} %`,(t.accel-1)/1.2],["LENKUNG",`${Math.round(t.steer/9*100)} %`,t.steer/15],["BREMSEN",`${Math.round(t.brake)}`,t.brake/400]]}function Gl(i,e,t){const n=i?.[e];return n&&Array.isArray(n.slots)&&n.slots.length===3?{active:pr(n.active,0,2),slots:n.slots.map(Yn)}:{active:0,slots:[Yn(t),uh(),uh()]}}const qd=(i,e)=>vc[i]?vc[i](Yn(e)):0,vo=i=>/^paint/i.test(i?.name||""),Vw=i=>/^glass$/i.test(i?.name||""),Ww=i=>/^caliper/i.test(i?.name||""),bm=i=>/^alloy/i.test(i?.name||"");function Xa(i,e,t,n){const s=Array.isArray(i.material)?i.material:[i.material];if(!s.some(e))return;i.userData[n]=i.userData[n]||s.slice();const o=i.userData[n].map(a=>{if(!e(a)||!t.color&&!t.stripe&&!t.tint&&!t.solid&&!t.finish)return a;const c=a.clone();return t.tint?(c.color=a.color.clone().multiplyScalar(t.tint.c),c.transparent=!0,c.opacity=Math.max(a.opacity??1,t.tint.o),c.needsUpdate=!0,c):t.solid?(c.color=new Le(t.solid),c.map=null,c.needsUpdate=!0,c):(t.color&&(c.color=new Le(t.color),c.map&&(c.map=null)),t.finish?(c.roughness=t.finish.rough,c.metalness=t.finish.metal,c.clearcoat!==void 0&&(c.clearcoat=t.finish.coat,c.clearcoatRoughness=t.finish===gs.matte?.8:.08),t.finish.sheen&&c.sheen!==void 0&&(c.sheen=.6,c.sheenColor=new Le(16777215)),t.finish===gs.matte&&(c.envMapIntensity=.35)):t.rough!==void 0&&(c.roughness=t.rough,c.metalness=t.metal),t.glow&&(c.emissive=new Le(t.color),c.emissiveIntensity=.9),t.stripe&&Xw(c,i,t.stripe),c.needsUpdate=!0,c)});i.material=Array.isArray(i.material)?o:o[0]}function Xw(i,e,t){const n=t.c,s=t.t,r=e.geometry;r.computeBoundingBox();const o=r.boundingBox,a=$w(e),c=new He().copy(a.matrixWorld).invert(),l=new He().multiplyMatrices(c,e.matrixWorld);let h=0,u=-1;["x","y","z"].forEach((p,v)=>{const M=new D(v===0,v===1,v===2).transformDirection(l);Math.abs(M.x)>u&&(u=Math.abs(M.x),h=v)});const f=o.min.getComponent(h),d=o.max.getComponent(h),g=(f+d)/2,x=d-f,m=new Le(n);i.onBeforeCompile=p=>{p.uniforms.uStripeC={value:m},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying float vStripe;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStripe = abs(position.${"xyz"[h]} - (${g.toFixed(5)})) / ${x.toFixed(5)};`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vStripe; uniform vec3 uStripeC;`).replace("#include <color_fragment>",`#include <color_fragment>
        float sA = ${s===2?"1.0 - smoothstep(0.082, 0.086, vStripe)":"smoothstep(0.018, 0.022, vStripe) * (1.0 - smoothstep(0.098, 0.102, vStripe))"};
        diffuseColor.rgb = mix(diffuseColor.rgb, uStripeC, sA);`)},i.customProgramCacheKey=()=>"stripe"+s+h+g.toFixed(3)+x.toFixed(3)+n,i.map=null}function kc(i){for(let e=i;e;e=e.parent){if(/^Wheel_/i.test(e.name))return!0;if(e.userData?.styleRoot)return!1}return!1}function $w(i){let e=i;for(;e.parent&&!e.userData.styleRoot;)e=e.parent;return e}const qw=()=>new $e({color:658189,roughness:.55,metalness:.15,envMapIntensity:.35});let Es=null;function Yw(){if(Es)return Es;const i=64,e=new Uint8Array(i*i*4);for(let t=0;t<i;t++)for(let n=0;n<i;n++){const s=Math.hypot((n-i/2+.5)/(i/2),(t-i/2+.5)/(i/2));e.set([255,255,255,Math.round(255*Math.max(0,1-s)**1.6)],(t*i+n)*4)}return Es=new Ki(e,i,i),Es.magFilter=Es.minFilter=$t,Es.needsUpdate=!0,Es}function Em(i){i.updateMatrixWorld(!0);const e=new He().copy(i.matrixWorld).invert(),t=new D,n=[],s=[];if(i.traverse(M=>{if(!M.isMesh||M.userData.styleAddon||!M.geometry?.attributes?.position||kc(M))return;const _=M.userData.origPaint||(Array.isArray(M.material)?M.material:[M.material]);if(_.every(b=>/^(glass|lens|lens_smoke)$/i.test(b?.name||""))||s.push(M),!_.some(vo))return;const T=M.geometry.attributes.position,w=Math.max(1,Math.floor(T.count/6e3));for(let b=0;b<T.count;b+=w)n.push(t.fromBufferAttribute(T,b).applyMatrix4(M.matrixWorld).applyMatrix4(e).clone())}),!n.length)return null;const r=new Dn().setFromPoints(n),o=s.filter(M=>(M.userData.origPaint||(Array.isArray(M.material)?M.material:[M.material])).some(vo)),a=new Ay,c=new D(0,-1,0).transformDirection(i.matrixWorld),l=M=>(_,T)=>{const w=new D(_,r.max.y+2,T).applyMatrix4(i.matrixWorld);a.set(w,c),a.far=10;const b=a.intersectObjects(M,!1).find(A=>A.face);return b?b.point.clone().applyMatrix4(e).y:null},h=l(s),u=l(o),f=(M,_,T=s)=>{a.set(M.clone().applyMatrix4(i.matrixWorld),_.clone().transformDirection(i.matrixWorld)),a.far=20;const w=a.intersectObjects(T,!1).find(S=>S.face);if(!w)return null;const b=w.object.material,A=Array.isArray(b)?b[w.face.materialIndex]||b[0]:b;return{p:w.point.clone().applyMatrix4(e),mat:A}};let d=null,g=null;const x=()=>{if(d)return;let M=0;s.forEach(b=>{const A=b.geometry;M+=(A.index?A.index.count:A.attributes.position.count)/3}),d=new Float32Array(M*9),g=new Uint8Array(M);let _=0;const T=new D,w=new He;for(const b of s){const A=b.geometry,S=A.attributes.position,y=A.index,R=y?y.count:S.count,B=(b.userData.origPaint||[].concat(b.material)).some(vo)?1:0;w.multiplyMatrices(e,b.matrixWorld);for(let F=0;F<R;F+=3,_++){for(let U=0;U<3;U++)T.fromBufferAttribute(S,y?y.getX(F+U):F+U).applyMatrix4(w),d[_*9+U*3]=T.x,d[_*9+U*3+1]=T.y,d[_*9+U*3+2]=T.z;g[_]=B}}};return{box:r,pts:n,surface:h,paintSurface:u,probe:f,field:(M,_,T,w,b,A,S,y,R,B,F=!1)=>{x();const U=new Float32Array((A+1)*(R+1)).fill(NaN),N=(b-w)/A||1,H=(y-S)/R||1;for(let G=0,P=g.length;G<P;G++){if(F&&!g[G])continue;const O=G*9,Q=d[O+M],K=d[O+_],X=d[O+3+M],W=d[O+3+_],I=d[O+6+M],z=d[O+6+_],$=Math.max(0,Math.ceil((Math.min(Q,X,I)-w)/N-1e-6)),j=Math.min(A,Math.floor((Math.max(Q,X,I)-w)/N+1e-6));if($>j)continue;const oe=Math.max(0,Math.ceil((Math.min(K,W,z)-S)/H-1e-6)),le=Math.min(R,Math.floor((Math.max(K,W,z)-S)/H+1e-6));if(oe>le)continue;const ye=(W-z)*(Q-I)+(I-X)*(K-z);if(Math.abs(ye)<1e-12)continue;const Ne=d[O+T],ce=d[O+3+T],ge=d[O+6+T];for(let k=$;k<=j;k++){const We=w+k*N;for(let _e=oe;_e<=le;_e++){const Fe=S+_e*H,Re=((W-z)*(We-I)+(I-X)*(Fe-z))/ye,Xe=((z-K)*(We-I)+(Q-I)*(Fe-z))/ye,be=1-Re-Xe;if(Re<-1e-6||Xe<-1e-6||be<-1e-6)continue;const C=Re*Ne+Xe*ce+be*ge,E=k*(R+1)+_e,ee=U[E];(ee!==ee||(B?C>ee:C<ee))&&(U[E]=C)}}}return(G,P)=>{const O=U[G*(R+1)+P];return O===O?O:null}},paintMat:()=>o.map(M=>[].concat(M.material).find(vo)).find(Boolean),widthAt:M=>{const _=n.filter(T=>Math.abs(T.z-M)<.2).map(T=>Math.abs(T.x));return _.length?2*Math.max(..._):r.max.x-r.min.x},rearZ:r.max.z,width:r.max.x-r.min.x,length:r.max.z-r.min.z}}function Kw(i,e,t){const n=new tt;n.userData.styleAddon=!0;const s=qw(),r=(h,u,f,d,g,x,m=0)=>{const p=new fe(new Ce(h,u,f),s);return p.position.set(d,g,x),p.rotation.x=m,p.castShadow=!0,p.userData.styleAddon=!0,n.add(p),p};let o=e.rearZ-.12,a=null;const c=e.box.min.y+(e.box.max.y-e.box.min.y)*.62;for(let h=e.rearZ-.08;h>e.rearZ-1.4;h-=.04){const u=e.surface(0,h);if(u!==null&&u>c){o=h,a=u;break}}if(a===null)return;const l=e.widthAt(o);if(t===1){const h=o-.05,u=e.surface(0,h),f=u!==null&&u>a-.1?u:a;r(l*.72,.035,.16,0,f+.03,h-.02,-.32)}else{const h=t===2?.2:.36,u=t===2?.3:.42;let f=null,d=0,g=null,x=null;e:for(let M=u*.5;M<.7;M+=.04)for(const _ of[.26,.22,.18,.14]){const T=o-M,w=l*_,b=e.surface(-w,T+.03),A=e.surface(w,T+.03);if(b!==null&&A!==null&&b>a-.12&&A>a-.12){f=T,d=w,g=b,x=A;break e}}if(f===null)return;const m=Math.max(g,x),p=m+h,v=Math.min(l*.96,e.widthAt(f)*.98);r(v,.035,u,0,p,f+.02,-.1);for(const M of[-1,1]){r(.02,.13,u+.04,M*v/2,p+.02,f+.02);const _=M<0?g:x,T=p-_;r(.04,T+.02,.07,M*d,_+T/2,f+.03)}}i.add(n)}function jw(i,e,t){const n=new tt;n.userData.styleAddon=!0,t=new Le(t);const s=new Bt({color:t,map:Yw(),transparent:!0,blending:fi,depthWrite:!1,opacity:.95}),r=new fe(new Ti(e.width*1.5,e.length*1.15),s);r.rotation.x=-Math.PI/2,r.position.set(0,.035,(e.box.min.z+e.box.max.z)/2),r.userData.styleAddon=!0,r.renderOrder=2,n.add(r);const o=new Bt({color:t});for(const a of[-1,1]){const c=new fe(new Ce(.035,.035,e.length*.62),o);c.position.set(a*e.width*.36,.13,(e.box.min.z+e.box.max.z)/2),c.userData.styleAddon=!0,n.add(c)}i.add(n)}function Zw(i,e){const t=[];if(i.traverse(o=>{o.isMesh&&!o.userData.styleAddon&&!kc(o)&&(Array.isArray(o.material)?o.material:[o.material]).some(a=>/^carbon$/i.test(a?.name||""))&&t.push(o)}),t.forEach(o=>{o.userData.origGeo&&(o.geometry=o.userData.origGeo,delete o.userData.origGeo)}),!e||!t.length)return;const n=Em(i);if(!n)return;let s=-1/0;for(let o=n.rearZ-.05;o>n.rearZ-.8;o-=.05){const a=n.paintSurface(0,o);a!==null&&(s=Math.max(s,a))}if(!Number.isFinite(s))return;const r=new He().copy(i.matrixWorld).invert();for(const o of t){const a=o.geometry,c=a.attributes.position,l=a.index,h=new He().multiplyMatrices(r,o.matrixWorld),u=new D,f=new D,d=new D,g=l?l.count/3:c.count/3,x=[];let m=0;for(let v=0;v<g;v++){const M=l?l.getX(v*3):v*3,_=l?l.getX(v*3+1):v*3+1,T=l?l.getX(v*3+2):v*3+2;u.fromBufferAttribute(c,M).applyMatrix4(h),f.fromBufferAttribute(c,_).applyMatrix4(h),d.fromBufferAttribute(c,T).applyMatrix4(h);const w=(u.z+f.z+d.z)/3,b=(u.y+f.y+d.y)/3;if(w>n.rearZ-.8&&b>s+.03){m++;continue}x.push(M,_,T)}if(!m)continue;const p=a.clone();p.setIndex(x),p.computeBoundingSphere(),p.computeBoundingBox(),o.userData.origGeo=a,o.geometry=p}}const Jw=/^Wheel_(FL|FR|RL|RR)$/i,$a=i=>typeof i=="string"?parseInt(i.slice(1),16):i;function oc(i,e,t){const n=e.localToWorld(new D),s=e.localToWorld(t.clone());return i.worldToLocal(s).sub(i.worldToLocal(n))}function Qw(i){if(i.userData.pivot)return i.userData.pivot;const e=new tt;return e.name="Pivot_"+i.name,e.userData.wheelPivot=!0,i.parent.add(e),e.position.copy(i.position),e.userData.base=e.position.clone(),i.position.set(0,0,0),e.add(i),i.userData.pivot=e,e}function eb(i,e){if(i.userData.wheelRest)return i.userData.wheelRest;i.updateMatrixWorld(!0);const t=new He().copy(i.matrixWorld).invert(),n=e.map(o=>{const a=new Dn,c=new D;o.traverse(h=>{if(!h.isMesh||h.userData.styleAddon)return;const u=h.geometry.attributes.position,f=new He().multiplyMatrices(t,h.matrixWorld),d=Math.max(1,Math.floor(u.count/1500));for(let g=0;g<u.count;g+=d)a.expandByPoint(c.fromBufferAttribute(u,g).applyMatrix4(f))});const l=a.getCenter(new D);return{w:o,center:l,radius:(a.max.y-a.min.y)/2,side:Math.sign(l.x)||1,bottom:a.min.y}});let s=1/0;const r=new D;return i.traverse(o=>{if(!o.isMesh||!o.visible||o.userData.styleAddon||kc(o))return;const a=o.geometry.attributes.position,c=new He().multiplyMatrices(t,o.matrixWorld),l=Math.max(1,Math.floor(a.count/3e3));for(let h=0;h<a.count;h+=l)s=Math.min(s,r.fromBufferAttribute(a,h).applyMatrix4(c).y)}),n.bodyBottom=Number.isFinite(s)?s:0,i.userData.wheelRest=n,n}const tb=/^(alloy|bolt|cap|chrome)/i,nb=(i,e,t)=>new D(i,e,t),Vl=(i,e)=>e.map(([t,n])=>new Me(t*i,n*i));function Wl(i,e,t,n,s,r,o){const a=new zo;a.moveTo(-t/2,i),a.lineTo(t/2,i),a.lineTo(n/2,e),a.lineTo(-n/2,e),a.closePath();const c=new Br(a,{depth:s,steps:1,bevelEnabled:!0,bevelThickness:s*.3,bevelSize:Math.min(t,n)*.14,bevelSegments:2,curveSegments:1});c.rotateX(Math.PI/2),c.translate(0,s,0);const l=c.attributes.position;for(let h=0;h<l.count;h++){const u=dt.clamp((l.getZ(h)-i)/(e-i),0,1);l.setY(h,l.getY(h)+r+(o-r)*Math.sqrt(u))}return c.computeVertexNormals(),c}function ib(i,e,t,n){const s=e.w;s.updateMatrixWorld(!0);const r=new He().copy(s.matrixWorld).invert(),o=new D,a=new Dn,c=[];s.traverse(U=>{if(!U.isMesh||U.userData.styleAddon)return;const N=U.geometry.attributes.position,H=new He().multiplyMatrices(r,U.matrixWorld),G=Math.max(1,Math.floor(N.count/1500)),P=(U.userData.origRim||(Array.isArray(U.material)?U.material:[U.material])).some(bm);for(let O=0;O<N.count;O+=G)o.fromBufferAttribute(N,O).applyMatrix4(H),a.expandByPoint(o),P&&c.push(o.clone())});const l=a.getSize(new D),h=a.getCenter(new D),u=l.x<=l.y&&l.x<=l.z?0:l.y<=l.z?1:2,f=oc(s,i,new D(e.side,0,0)).normalize(),d=Math.sign(f.getComponent(u))||1,g=U=>{const N=U.clone().sub(h);return N.setComponent(u,0),N.length()},x=Math.max(...[0,1,2].filter(U=>U!==u).map(U=>l.getComponent(U)))/2;let m=x*.66,p=h.getComponent(u)+d*l.getComponent(u)*.4;c.length&&(m=Math.max(...c.map(g)),p=d>0?Math.max(...c.map(U=>U.getComponent(u))):Math.min(...c.map(U=>U.getComponent(u)))),m=Math.min(m,x*.82);const v=l.getComponent(u);s.traverse(U=>{U.isMesh&&!U.userData.styleAddon&&[].concat(U.material).every(N=>tb.test(N?.name||""))&&(U.visible=!1,U.userData.rimHidden=!0)});const M=new tt;M.userData.styleAddon=!0,M.userData.rimDesign=!0;const _=new D;_.setComponent(u,d),M.quaternion.setFromUnitVectors(new D(0,1,0),_),M.position.copy(h),M.position.setComponent(u,p);const T=n.finish||gs.metallic,w=new Le(n.color??13225686),b=new $e({color:w,roughness:T.rough??.25,metalness:T.metal??.85}),A=new $e({color:w.clone().multiplyScalar(.42),roughness:.5,metalness:.7,side:sn}),S=new $e({color:723983,roughness:.75,metalness:.2,side:sn}),y=new $e({color:14212579,roughness:.2,metalness:1}),R=(U,N,H=0,G=0)=>{const P=new fe(U,N);return P.position.y=H,P.rotation.y=G,P.castShadow=!0,P.userData.styleAddon=!0,M.add(P),P};R(new Ao(Vl(m,[[.84,-.07],[.88,-.02],[.93,.005],[.985,.012],[1,-.01],[.995,-.06],[.95,-.08]]),56),b);const B=v*.72;R(new Et(m*.9,m*.84,B,48,1,!0),A,-m*.07-B/2),R(new Jo(m*.86,40).rotateX(-Math.PI/2),S,-m*.07-B);const F=-m*.24;R(new Ao(Vl(m,[[0,.07],[.13,.068],[.21,.05],[.27,.015],[.29,-.04],[.27,-.07]]),40),b,F);for(let U=0;U<5;U++){const N=U/5*Math.PI*2,H=R(new Et(m*.028,m*.032,m*.05,6),y,F+m*.085);H.position.x=Math.sin(N)*m*.17,H.position.z=Math.cos(N)*m*.17}if(R(new Et(m*.075,m*.075,m*.03,24),S,F+m*.08),t===1){R(new Ao(Vl(m,[[.27,-.18],[.4,-.15],[.6,-.09],[.78,-.045],[.87,-.03]]),64),b);for(let U=0;U<12;U++){const N=R(Wl(m*.42,m*.8,m*.04,m*.085,m*.012,F+m*.085-m*.01,-m*.045),S,0,U/12*Math.PI*2+.12);N.renderOrder=1}}else if(t===2)for(let U=0;U<5;U++)R(Wl(m*.22,m*.9,m*.19,m*.25,m*.07,F+m*0,-m*.06),b,0,U/5*Math.PI*2);else for(let U=0;U<5;U++)for(const N of[-.17,.17])R(Wl(m*.23,m*.9,m*.075,m*.1,m*.06,F+m*0,-m*.06),b,0,U/5*Math.PI*2+N);s.add(M)}const Yd=(i,e=2)=>i.map((t,n)=>{let s=0,r=0;for(let o=-e;o<=e;o++)i[n+o]!==void 0&&i[n+o]!==null&&(s+=i[n+o],r++);return r?s/r:i[n]});function Kd(i){const e=i[0].length,t=[],n=[];let s=0;for(let o=0;o<e;o++){const a=(o+1)%e;for(const c of i)t.push(c[o].x,c[o].y,c[o].z,c[a].x,c[a].y,c[a].z);for(let c=0;c<i.length-1;c++){const l=s+c*2;n.push(l,l+2,l+1,l+1,l+2,l+3)}s+=i.length*2}for(const o of[i[0],i[i.length-1]]){const a=s;o.forEach(c=>t.push(c.x,c.y,c.z)),s+=e;for(let c=1;c<e-1;c++)n.push(a,a+c,a+c+1)}const r=new St;return r.setAttribute("position",new nt(t,3)),r.setIndex(n),r.computeVertexNormals(),r}function jd(i,e){const t=new zo(i.map(s=>new Me(s.x,s.z))),n=new Br(t,{depth:e,steps:1,bevelEnabled:!0,bevelThickness:e*.25,bevelSize:.006,bevelSegments:2,curveSegments:1});return n.rotateX(Math.PI/2),n.computeVertexNormals(),n}function sb(i,e){const t=i.paintMat()||new $e({color:8947848}),n=new xi({color:t.color.clone(),roughness:t.roughness??.3,metalness:t.metalness??.5,clearcoat:t.clearcoat??.6,clearcoatRoughness:t.clearcoatRoughness??.1,envMapIntensity:t.envMapIntensity??1,side:sn,map:t.map||null});if(e.stripe?.t){const s=new Le(e.stripe.c),r=i.width,o=e.stripe.t;n.onBeforeCompile=a=>{a.uniforms.uStripeC={value:s},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying float vStripe;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStripe = abs(position.x) / ${r.toFixed(5)};`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vStripe; uniform vec3 uStripeC;`).replace("#include <color_fragment>",`#include <color_fragment>
        float sA = ${o===2?"1.0 - smoothstep(0.082, 0.086, vStripe)":"smoothstep(0.018, 0.022, vStripe) * (1.0 - smoothstep(0.098, 0.102, vStripe))"};
        diffuseColor.rgb = mix(diffuseColor.rgb, uStripeC, sA);`)},n.customProgramCacheKey=()=>"kitstripe"+o+r.toFixed(3)+e.stripe.c}return n}function rb(i,e,t,n){const s=new tt;s.userData.styleAddon=!0,s.userData.bodyKit=!0;const r=new $e({color:723982,roughness:.38,metalness:.35,envMapIntensity:.6,side:sn}),o=sb(e,t),a=new $e({color:197380,roughness:.9,metalness:0,side:sn}),c=(v,M)=>{const _=new fe(v,M);return _.castShadow=!0,_.receiveShadow=!0,_.userData.styleAddon=!0,s.add(_),_},l=e.box.max.y-e.box.min.y,h=e.width/2,u=e.box.min.z,f=e.box.max.z,d=0,g=1,x=2,m=(v,M,_,T)=>{const w=e.field(d,x,g,v,M,4,_,T,2,!1);let b=1/0;for(let A=0;A<=4;A++)for(let S=0;S<=2;S++){const y=w(A,S);y!==null&&y<e.box.min.y+l*.5&&(b=Math.min(b,y))}return isFinite(b)?b:null},p=(v,M,_)=>{const T=e.field(d,g,x,-h,h,40,v,v+.01,1,M<0),w=[],b=[];for(let A=0;A<=40;A++){const S=T(A,0);S!==null&&(M>0?S<_:S>_)&&(w.push(-h+e.width*A/40),b.push(S))}return{xs:w,zs:Yd(b,2)}};if(t.splitter){const v=m(-.4,.4,u+.08,u+.3)??e.box.min.y,M=Math.max(.07,v-.004),_=p(Math.max(v+.03,M+.03),1,u+.5);if(_.xs.length>=6){const T=Math.max(..._.xs.map(Math.abs))*.97,w=_.xs.map((R,B)=>({x:dt.clamp(R,-T,T),z:_.zs[B]})).filter((R,B,F)=>B===0||R.x!==F[B-1].x),b=R=>.05*(1-Math.pow(Math.abs(R.x)/T,4))+.012,A=w.map(R=>({x:R.x,z:R.z-b(R)})),S=w.slice().reverse().map(R=>({x:R.x*.96,z:R.z+.24})),y=c(jd(A.concat(S),.02),r);y.position.y=M;for(const R of[w[0],w[w.length-1]]){const B=new zo([new Me(0,0),new Me(.2,0),new Me(.2,.05),new Me(.06,.075)]),F=new Br(B,{depth:.01,bevelEnabled:!1});F.rotateY(-Math.PI/2),c(F,r).position.set(R.x+(R.x>0?-.012:.002),M,R.z-b(R))}}}if(t.skirts&&n.length>=4){const v=n.map(w=>w.center.z),M=Math.max(...n.map(w=>w.radius)),_=Math.min(...v)+M*1.12,T=Math.max(...v)-M*1.12;if(T-_>.4)for(const w of[-1,1]){const A=[],S=[],y=[],R=Math.max(.03,e.box.min.y),B=Math.ceil(l*.35/.01),F=e.field(x,g,d,_,T,30,R,R+B*.01,B,w>0);for(let $=0;$<=30;$++){let j=null;for(let oe=0;oe<=B&&!j;oe++){const le=F($,oe);le!==null&&Math.abs(le)>h*.6&&(j={x:le,y:R+oe*.01})}A.push(_+(T-_)*$/30),S.push(j?j.y:null),y.push(j?Math.abs(j.x):null)}const U=S.map(($,j)=>$!==null?j:-1).filter($=>$>=0);if(U.length<6)continue;const N=$=>{const j=$.slice().sort((oe,le)=>oe-le);return j[Math.floor(j.length/2)]},H=N(U.map($=>S[$])),G=U.filter($=>Math.abs(S[$]-H)<.05),P=G.reduce(($,j)=>$+A[j],0)/G.length,O=G.reduce(($,j)=>$+S[j],0)/G.length,Q=G.reduce(($,j)=>$+(A[j]-P)*(S[j]-O),0)/(G.reduce(($,j)=>$+(A[j]-P)**2,0)||1),K=A.map($=>O+Q*($-P)),X=N(U.map($=>y[$]));let W=y.map($=>$===null||Math.abs($-X)>.06?X:$);for(let $=0;$<3;$++)W=Yd(W,4);const I=[],z=[];K.forEach(($,j)=>{const oe=j/30,le=dt.smoothstep(oe,0,.16)*dt.smoothstep(1-oe,0,.16),ye=Math.min(.035*le+.006,Math.max(0,$-.045)),Ne=(ce,ge)=>nb(w*(W[j]+ce),$+ge,A[j]);I.push([Ne(-.11,.05),Ne(-.012,.095),Ne(.004+.012*le,.075),Ne(.008+.026*le,.025),Ne(.006+.028*le,-ye),Ne(-.11,-ye)]),z.push([Ne(-.09,-ye),Ne(.012+.04*le,-ye),Ne(.012+.04*le,-ye-.012),Ne(-.09,-ye-.012)])}),c(Kd(I),o),c(Kd(z),r)}}if(t.diffuser){const v=m(-.4,.4,f-.35,f-.08)??e.box.min.y,M=Math.max(.1,v-.004),_=p(Math.max(v+.03,M+.03),-1,f-.5);if(_.xs.length>=6){const T=Math.max(..._.xs.map(Math.abs))*.8,w=_.xs.map((b,A)=>({x:b,z:_.zs[A]})).filter(b=>Math.abs(b.x)<=T);if(w.length>=4){const b=w.map(F=>({x:F.x,z:F.z+.03})),A=w.slice().reverse().map(F=>({x:F.x*.9,z:F.z-.5})),S=c(jd(b.concat(A),.018),r);S.position.y=M;const y=F=>{let U=w[0];for(const N of w)Math.abs(N.x-F)<Math.abs(U.x-F)&&(U=N);return U.z},R=Math.max(.012,Math.min(.045,M-.06));for(let F=0;F<6;F++){const U=(F-2.5)/2.5*T*.82,N=y(U)+.03,H=new zo([new Me(-N,0),new Me(-N,-R),new Me(-N+.06,-R),new Me(-(N-.36),0)]),G=new Br(H,{depth:.012,bevelEnabled:!1});G.rotateY(Math.PI/2),c(G,r).position.set(U-.006,M-.018,0)}c(new Ce(.11,.035,.012),new $e({color:3342336,emissive:16718362,emissiveIntensity:1.2})).position.set(0,M-.045,y(0)+.02)}}}if(t.scoop){let v=null;const M=Math.ceil((e.length*.38-.45)/.03),_=e.field(d,x,g,-.005,.005,1,u+.45,u+.45+M*.03,M,!0,!0),T=e.field(d,x,g,-.005,.005,1,u+.45,u+.45+M*.03,M,!0);for(let w=0;w<=M;w++){const b=u+.45+w*.03,A=_(0,w),S=T(0,w);if(A!==null&&S!==null&&Math.abs(A-S)<.01&&A>e.box.min.y+l*.45)v?v.z1=b:v={z0:b,z1:b};else if(v)break}if(v&&v.z1-v.z0>.35){const w=Math.min(.7,(v.z1-v.z0)*.75),b=Math.min(.6,e.width*.3),A=.07,S=(v.z0+v.z1)/2-w*.42,y=22,R=26,B=e.field(d,x,g,-b/2,b/2,y,S,S+w,R,!0,!0),F=[];let U=B(y/2,0)??e.box.max.y;for(let $=0;$<=R;$++){const j=[];for(let oe=0;oe<=y;oe++){const le=B(oe,$);j.push(le??U),le!==null&&(U=le)}F.push(j)}const N=$=>Math.pow(Math.max(0,1-Math.pow(Math.abs(2*$/b),2.6)),.6),H=$=>Math.pow(1-$,1.25)*(.86+.14*Math.min(1,$*12)),G=[],P=[];for(let $=0;$<=R;$++)for(let j=0;j<=y;j++){const oe=$/R,le=-b/2+b*j/y;G.push(le,F[$][j]+.003+A*H(oe)*N(le),S+w*oe)}for(let $=0;$<R;$++)for(let j=0;j<y;j++){const oe=$*(y+1)+j,le=oe+1,ye=oe+y+1,Ne=ye+1;P.push(oe,ye,le,le,ye,Ne)}const O=new St;O.setAttribute("position",new nt(G,3)),O.setIndex(P),O.computeVertexNormals(),c(O,o);const Q=S+.035,K=.035/w,X=[],W=[],I=e.field(d,x,g,-b/2*.96,b/2*.96,y,Q,Q+.001,1,!0,!0);for(let $=0;$<=y;$++){const j=(-b/2+b*$/y)*.96,oe=I($,0)??F[1][$];if(X.push(j,oe+.002,Q,j,oe+Math.max(.002,A*H(K)*N(j/.96)-.008),Q),$<y){const le=$*2;W.push(le,le+2,le+1,le+1,le+2,le+3)}}const z=new St;z.setAttribute("position",new nt(X,3)),z.setIndex(W),z.computeVertexNormals(),c(z,a);for(const $ of[.38,.68])c(new Ce(b*.8,.006,.012),r).position.set(0,(I(y/2,0)??F[1][y/2])+A*H(K)*$,Q-.004)}}i.add(s)}function Tr(i,e={}){const t=Yn(e);i.userData.styleRoot=!0,i.updateMatrixWorld(!0);const n=t.paint.f!=="stock"?gs[t.paint.f]:null,s=t.rim.f!=="stock"?gs[t.rim.f]:null,r={color:t.paint.c?$a(t.paint.c):null,finish:n,stripe:t.stripe.t?{t:t.stripe.t,c:$a(t.stripe.c)}:0},o={color:t.rim.c?$a(t.rim.c):null,finish:s},a=[null,{c:.55,o:.72},{c:.3,o:.84},{c:.12,o:.94}][t.tint];i.traverse(p=>{!p.isMesh||!p.material||p.userData.styleAddon||(Xa(p,vo,r,"origPaint"),kc(p)&&Xa(p,bm,o,"origRim"),Xa(p,Vw,a?{tint:a}:{},"origGlass"),Xa(p,Ww,t.caliper?{solid:$a(t.caliper)}:{},"origCaliper"))});const c=[];i.traverse(p=>{p.userData.styleAddon&&(p.parent===i||p.userData.rimDesign)&&c.push(p)}),c.forEach(p=>p.parent.remove(p)),i.traverse(p=>{p.userData.rimHidden&&(p.visible=!0,delete p.userData.rimHidden)});let l=0;const h=i.getObjectByName("Body"),u=[];i.traverse(p=>{Jw.test(p.name)&&u.push(p)}),u.forEach(p=>{const v=p.userData.pivot;v&&(v.position.copy(v.userData.base),v.quaternion.identity(),v.scale.setScalar(1))});const f=(p,v)=>{p.userData.basePos||(p.userData.basePos=p.position.clone()),p.position.copy(p.userData.basePos),v&&(p.parent.updateMatrixWorld(!0),p.position.add(oc(p.parent,i,new D(0,v,0))))};h&&f(h,0),i.updateMatrixWorld(!0);const d=eb(i,u);i.userData.maxRide=Math.max(0,Math.floor((d.bodyBottom-.015)*100)),l=Math.min(t.ride,i.userData.maxRide)/100,h&&f(h,-l),i.updateMatrixWorld(!0);const g=1+t.wheel/100,x=dt.degToRad(t.camber);for(const p of d){const v=Qw(p.w),M=v.parent;M.updateMatrixWorld(!0),v.position.copy(v.userData.base).add(oc(M,i,new D(p.side*t.track/100,l+p.radius*(g-1),0)));const _=oc(M,i,new D(0,0,1)).normalize();if(v.scale.setScalar(g),x){v.quaternion.setFromAxisAngle(_,p.side*x),v.updateMatrixWorld(!0);const T=new He().copy(i.matrixWorld).invert(),w=new D(1,0,0).transformDirection(new He().multiplyMatrices(T,p.w.matrixWorld));w.x*p.side<0&&w.negate(),w.y>0&&v.quaternion.setFromAxisAngle(_,-p.side*x)}}if(i.updateMatrixWorld(!0),t.rimDesign)for(const p of d)ib(i,p,t.rimDesign,o);Zw(i,!!t.spoiler);const m=Em(i);m&&(t.spoiler&&Kw(i,m,t.spoiler),t.neon&&jw(i,m,t.neon),(t.splitter||t.skirts||t.diffuser||t.scoop)&&rb(i,m,t,d))}function ob(i){const e=new tt,t=new fe(new Et(3.6,3.75,.1,64),new $e({color:790808,roughness:.35,metalness:.7}));t.position.y=-.04,t.receiveShadow=!0,e.add(t);const n=new fe(new ms(3.68,.045,8,96),new Bt({color:14286655}));n.rotation.x=Math.PI/2,n.position.y=.02,e.add(n);const s=new fe(new ms(2.6,.02,6,96),new Bt({color:4576767,transparent:!0,opacity:.6}));s.rotation.x=Math.PI/2,s.position.y=.02,e.add(s),e.visible=!1,i.add(e);let r=!1,o=.6,a=0;return{get open(){return r},setOpen(c){r=!!c},update(c,l,h){if(!r)return a=0,e.visible=!1,!1;if(a=Math.min(1,a+c*2.2),e.visible=a>.01,!e.visible)return!1;e.position.set(h.position.x,0,h.position.z),n.material.color.setHSL(.2,1,.45+Math.sin(performance.now()*.003)*.08),o+=c*.32;const u=a*a*(3-2*a),f=new D(h.position.x+Math.sin(o)*8.2,2.6,h.position.z+Math.cos(o)*8.2);return l.position.lerp(f,u),l.fov=dt.lerp(l.fov,46,u),l.updateProjectionMatrix(),l.lookAt(h.position.x,.85,h.position.z),u>.02}}}const _r={day:{name:"☀ TAG",night:!1,rain:!1,storm:!1},night:{name:"🌙 NACHT",night:!0,rain:!1,storm:!1},rain:{name:"🌧 REGEN",night:!1,rain:!0,storm:!1},storm:{name:"⛈ STURM",night:!0,rain:!0,storm:!0}},ab=/^(LED|Lens|Projector|Lamp_Amber)$/i,cb=/^(LED_Red|Lamp_RedDark)$/i,Xl=1;function lb({scene:i,renderer:e,sun:t,hemi:n,asphalt:s,camera:r,sound:o}){let a="day",c=0,l=null;const h=new Map,u=new Ps(16773848,0,70,.42,.55,1.3),f=new Nt;u.target=f,i.add(u,f);const d=2600,g=new Float32Array(d*6),x=new Float32Array(d*3);for(let y=0;y<d;y++)x[y*3]=(Math.random()-.5)*60,x[y*3+1]=Math.random()*26,x[y*3+2]=-90+Math.random()*110;const m=new St;m.setAttribute("position",new en(g,3));const p=new Cc(m,new Zo({color:12110042,transparent:!0,opacity:.38,depthWrite:!1,fog:!0}));p.frustumCulled=!1,p.visible=!1,i.add(p);let v=0,M=8,_=-1;const T=()=>{const y=_r[a];return y.night||y.rain||c===Xl};function w(){l={bg:i.background?.isColor?i.background.clone():null,fogColor:i.fog.color.clone(),near:i.fog.near,far:i.fog.far,exposure:e.toneMappingExposure,sunI:t.intensity,sunC:t.color.clone(),hemiI:n.intensity,road:s.color.clone(),roadR:s.roughness,roadM:s.metalness}}function b(){if(!l)return;const y=_r[a],R=y.night&&c!==Xl,B=y.rain,F=l.fogColor.clone(),U=l.bg?l.bg.clone():null;let N=l.exposure,H=l.sunI,G=l.hemiI,P=l.near,O=l.far;if(R?(F.multiplyScalar(.08).lerp(new Le(395796),.7),U?.copy(F),N*=.55,H*=.12,G*=.22,t.color.setHex(10467071)):t.color.copy(l.sunC),B){const Q=new Le(R?790550:8226706);F.lerp(Q,.65),U?.lerp(Q,.65),P=Math.min(P,60),O=Math.min(O,400),H*=.45,G*=.8,s.color.copy(l.road).multiplyScalar(.6),s.roughness=.32,s.metalness=.25}else s.color.copy(l.road),s.roughness=l.roadR,s.metalness=l.roadM;i.fog.color.copy(F),i.fog.near=P,i.fog.far=O,U&&(i.background=U),e.toneMappingExposure=N,t.intensity=H,n.intensity=G,l.cur={hemiI:G,bg:U?.clone()},p.visible=B,u.intensity=R||c===Xl?160:B?45:0,o?.setRain?.(B?y.storm?1:.7:0),T()||S()}function A(y){if(T())for(const R of y)!R||R.userData.__litWeather===a||(R.userData.__litWeather=a,R.traverse(B=>{if(!(!B.isMesh||!B.material))for(const F of Array.isArray(B.material)?B.material:[B.material])!F?.emissive||h.has(F)||(ab.test(F.name)?(h.set(F,{c:F.emissive.clone(),i:F.emissiveIntensity}),F.emissive.setHex(16774364),F.emissiveIntensity=3.2):cb.test(F.name)&&(h.set(F,{c:F.emissive.clone(),i:F.emissiveIntensity}),F.emissive.setHex(16718352),F.emissiveIntensity=2.6))}))}return{get weather(){return a},setWeather(y){_r[y]&&(a=y,S(),b())},reapply(y){c=y,S(),w(),b()},update(y,{move:R,player:B,cars:F,time:U}){const N=_r[a];if(A(F),u.position.set(B.position.x,1.1,B.position.z-1.6),f.position.set(B.position.x,0,B.position.z-30),p.visible){const H=r.position.x,G=30*y,P=R*.9;for(let O=0;O<d;O++){let Q=x[O*3+1]-G,K=x[O*3+2]+P;Q<0&&(Q+=26),K>20&&(K-=110),x[O*3+1]=Q,x[O*3+2]=K;const X=H+x[O*3],W=O*6;g[W]=X,g[W+1]=Q,g[W+2]=K,g[W+3]=X,g[W+4]=Q+.9,g[W+5]=K-.35-R*2}m.attributes.position.needsUpdate=!0}if(N.storm&&l?.cur&&(M-=y,M<=0&&(M=6+Math.random()*9,v=1,_=U+.4+Math.random()*1.6),_>0&&U>=_&&(_=-1,o?.thunder?.()),v>0)){v=Math.max(0,v-y*4.5);const H=v>.6||v>.25&&v<.4?1:0;n.intensity=l.cur.hemiI+H*2.2,l.cur.bg&&(i.background=H?new Le(5660794):l.cur.bg)}}};function S(){for(const[y,R]of h)y.emissive.copy(R.c),y.emissiveIntensity=R.i;h.clear(),i.traverse(y=>{y.userData&&delete y.userData.__litWeather})}}class ub extends Ah{constructor(){super();const e=new Ce;e.deleteAttribute("uv");const t=new $e({side:hn}),n=new $e,s=new Uh(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new fe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new fe(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new fe(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new fe(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new fe(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new fe(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new fe(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new fe(e,hr(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new fe(e,hr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new fe(e,hr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const x=new fe(e,hr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const m=new fe(e,hr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new fe(e,hr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function hr(i){const e=new Bt;return e.color.setScalar(i),e}function hb(i){const{renderer:e,cars:t}=i,n=new Ah;n.background=new Le(395276),n.fog=new jo(395276,36,110);const s=new yn(38,innerWidth/innerHeight,.1,120);let r=!1;function o(){if(!r){r=!0;try{const V=new Fu(e);n.environment=V.fromScene(new ub,.04).texture,n.environmentIntensity=.55,V.dispose()}catch(V){console.warn("Showroom ohne Spiegelungen (Umgebung nicht verfügbar):",V.message)}}}const a=new fe(new Jo(70,120),new $e({color:856085,roughness:.3,metalness:.5}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,n.add(a);const c=new Ry(140,90,2042424,1251875);c.position.y=.003,n.add(c);const l=new fe(new Et(52,52,16,120,1,!0),new $e({color:658706,roughness:.9,side:hn}));l.position.y=8,n.add(l);const h=new Bt({color:14286655}),u=new Bt({color:3262719});for(let V=0;V<56;V++){const ie=V/56*Math.PI*2,re=new fe(new Ce(.16,9,.16),V%2?h:u);re.position.set(Math.sin(ie)*51.6,5,Math.cos(ie)*51.6),n.add(re)}const f=new fe(new ms(51.5,.08,6,240),u);f.rotation.x=Math.PI/2,f.position.y=.6,n.add(f);for(const V of[-4.5,0,4.5]){const ie=new fe(new Ce(2.4,.08,11),new Bt({color:15922943}));ie.position.set(V,9.5,0),n.add(ie)}const d=new tt;n.add(d);const g=new fe(new Et(1,1.03,.14,96),new $e({color:1316895,roughness:.25,metalness:.85}));g.position.y=.07,g.receiveShadow=!0,d.add(g);const x=new fe(new ms(1,.035/4,8,160),h);x.rotation.x=Math.PI/2,x.position.y=.15,d.add(x);const m=new fe(new Dh(2.7,2.78,64),u);m.rotation.x=-Math.PI/2,m.position.y=.145,n.add(m);const p=new tt;p.position.y=.14,d.add(p),n.add(new im(10466248,657930,.5));const v=new Ps(16777215,520,40,.55,.6,1.5);v.position.set(6,10,7),v.castShadow=!0,v.shadow.mapSize.set(1024,1024),v.shadow.bias=-4e-4,n.add(v);const M=new Ps(8376319,380,40,.6,.7,1.5);M.position.set(-8,6,-7),n.add(M);const _=new Ps(16771528,260,30,.6,.8,1.5);_.position.set(-3,4,9),n.add(_),[v,M,_].forEach(V=>n.add(V.target));const T=(V,ie=V)=>{v.position.set(6,10,ie+7),M.position.set(-8,6,ie-7),_.position.set(-3,4,ie+9),[v,M,_].forEach(re=>re.target.position.set(0,.6,ie)),m.position.z=V},w=13,b=new tt;n.add(b);const A=new fe(new Ce(7.2,.14,9.6),new $e({color:1053980,roughness:.35,metalness:.8}));A.position.y=.07,A.receiveShadow=!0,b.add(A);const S=new Bt({color:4576767});for(const[V,ie,re,Te]of[[7.2,.08,0,4.8],[7.2,.08,0,-4.8],[.08,9.6,3.6,0],[.08,9.6,-3.6,0]]){const Ie=new fe(new Ce(V,.05,ie),S);Ie.position.set(re,.15,Te),b.add(Ie)}const y=new $e({color:1778220,roughness:.4,metalness:.85}),R=new Bt({color:0});for(const V of[-4.3,4.3]){for(const Te of[-3.5,3.5]){const Ie=new fe(new Ce(.26,4.4,.26),y);Ie.position.set(Te,2.2,V),b.add(Ie)}const ie=new fe(new Ce(7.26,.28,.3),y);ie.position.set(0,4.4,V),b.add(ie);const re=new fe(new Ce(6.4,.06,.14),R);re.position.set(0,4.24,V),b.add(re)}const B=new Ps(16777215,0,34,.62,.55,1.4);B.position.set(0,11,2),b.add(B),b.add(B.target);const F=new Bt({color:10354495,transparent:!0,opacity:.22,blending:fi,depthWrite:!1,side:sn}),U=new fe(new Ti(7,2.2),F);U.position.y=1.1,U.visible=!1,b.add(U);const N=new fe(new Ce(7,.03,.03),new Bt({color:14286655}));U.add(N),N.position.y=1.1;let H=0,G="select",P=0,O=0,Q=1,K=null,X=-1;const W=V=>V<.5?4*V*V*V:1-Math.pow(-2*V+2,3)/2;let I=.7,z=.2,$=9,j=!1,oe=0,le=0,ye=0,Ne=0,ce=0;const ge=V=>V.target.closest?.(".sr-panel, .sr-top, .sr-bottom"),k=V=>{!Xe||ge(V)||(j=!0,oe=V.clientX,le=V.clientY,ye=0)},We=V=>{j&&(G==="tune"?Q=dt.clamp(Q-(V.clientX-oe)*.006,-1.9,1.9):I=dt.clamp(I-(V.clientX-oe)*.006,-.9,.9),z=dt.clamp(z+(V.clientY-le)*.004,.05,.55),oe=V.clientX,le=V.clientY)},_e=()=>{j=!1},Fe=V=>{!Xe||V.target.closest?.(".sr-panel")||($=dt.clamp($+V.deltaY*.006,5.5,13))},Re=V=>{if(!Xe||V.touches.length!==2){Ne=0;return}const ie=Math.hypot(V.touches[0].clientX-V.touches[1].clientX,V.touches[0].clientY-V.touches[1].clientY);Ne&&($=dt.clamp($-(ie-Ne)*.02,5.5,13)),Ne=ie};typeof window<"u"&&(window.addEventListener("pointerdown",k),window.addEventListener("pointermove",We),window.addEventListener("pointerup",_e),window.addEventListener("wheel",Fe,{passive:!0}),window.addEventListener("touchmove",Re,{passive:!0}));let Xe=!1,be="garage",C=0,E=null,ee=0,de="paint",me=[],q=0,ne=0,pe=0,ue=Yn({}),we=Yn({}),ae={},ve={};const Ue=()=>i.db.get("carStyle",{})||{},qe=()=>i.db.get("carSetups",{})||{},Ee=()=>be==="garage"?t.map((V,ie)=>ie).filter(V=>i.isOwned(V)):t.map((V,ie)=>ie),Qe=V=>JSON.parse(JSON.stringify(V)),it=()=>be==="garage"&&i.isOwned(C)?[...Gw(ue,we),...$d(ae,ve)]:[],lt=()=>it().reduce((V,ie)=>V+ie.price,0),Y=()=>it().length>0,Pe=V=>V.toLocaleString("de-DE");function he(){ue=Yn(Ue()[C]),we=Qe(ue),ae=Object.assign({},i.getLevels(C)),ve=Object.assign({},ae)}const xe=/^(Seat.*|Skin|Carpet|Speaker|Pedal|Belt.*|Headliner.*|Screen.*|Screens|Wood|Handle_Cup|Damper|Spring|Under|Chassis|Bolt|Steel|Steel_Dark|Wiper|Plate_Back|Rubber|Seal)$/i,Oe=/^(Paint_.*|Glass.*|Tyre|Sidewall|Carbon)$/i,De=V=>me.length?V/me.length*Math.PI*2:0,et=V=>me.find(ie=>ie.i===V);function Ut(){me.forEach(Te=>{Te.token=-1}),p.clear(),E=null;const V=Ee();q=V.length<=1?0:Math.max(7.5,V.length*6/(Math.PI*2)),b.position.z=q+w;const ie=q+3.4;g.scale.set(ie,1,ie),x.scale.set(ie+.05,ie+.05,1),T(q),me=V.map((Te,Ie)=>{const ot=new tt,ut=Ie/V.length*Math.PI*2;return ot.position.set(Math.sin(ut)*q,0,Math.cos(ut)*q),ot.rotation.y=ut+Math.PI,p.add(ot),{i:Te,holder:ot,lite:null,full:null,token:0}}),ne=pe=-De(Math.max(0,V.indexOf(C))),d.rotation.y=ne,me.slice().sort((Te,Ie)=>(Te.i===C?-1:0)-(Ie.i===C?-1:0)).reduce((Te,Ie)=>Te.then(()=>qt(Ie)),Promise.resolve())}async function qt(V){const ie=++V.token,re=await i.loadCarModel(V.i).catch(()=>null);if(!re||ie!==V.token||!me.includes(V))return;const Te=new tt;Te.add(re),Tr(Te,be==="garage"?Yn(Ue()[V.i]):{}),Te.traverse(Ie=>{if(!Ie.isMesh)return;const ot=(Array.isArray(Ie.material)?Ie.material[0]:Ie.material)?.name||"";if(xe.test(ot)){Ie.visible=!1;return}Ie.castShadow=Oe.test(ot),Ie.receiveShadow=!1}),V.lite&&V.holder.remove(V.lite),V.lite=Te,Te.visible=!V.full,V.holder.add(Te)}function Mt(V){V&&(V.full&&(V.holder.remove(V.full),V.full=null),V.dirty||!V.lite?(V.dirty=!1,qt(V)):V.lite.visible=!0)}async function rt(V){const ie=++ee,re=et(V);if(!re)return;const Te=await i.loadCarModel(V);if(ie!==ee||!me.includes(re))return;const Ie=new tt;Ie.add(Te),Ie.traverse(ot=>{ot.isMesh&&(ot.castShadow=!0,ot.receiveShadow=!0)}),Tr(Ie,be==="garage"?we:{}),re.full&&re.holder.remove(re.full),re.full=Ie,re.holder.add(Ie),re.lite&&(re.lite.visible=!1),E=Ie,de==="susp"&&Ft(!1)}const Ge=V=>(V.userData.wheels||(V.userData.wheels=[],V.traverse(ie=>{/^Wheel_(FL|FR|RL|RR)$/i.test(ie.name)&&V.userData.wheels.push(ie)})),V.userData.wheels);function Ve(){const V=et(C);if(!E||!V||V.full!==E){i.message("Auto lädt noch …");return}if(Math.abs(pe-ne)>.02)return;G="in",P=0,X=-1,n.attach(E);const ie=new D(0,0,1).applyQuaternion(E.quaternion);E.rotation.set(0,Math.atan2(ie.x,ie.z),0),K={car:E,from:E.position.clone(),to:new D(0,E.position.y,b.position.z),rotY:E.rotation.y,last:E.position.z},i.sfx?.start?.(),Ft(!1)}function At(){if(G!=="tune")return;if(Y()){if(!dn())return;we=Qe(ue),ve=Object.assign({},ae),ri()}const V=et(C);V.holder.updateMatrixWorld(!0),K={car:E,from:E.position.clone(),to:V.holder.getWorldPosition(new D).setY(E.position.y),back:!0,last:E.position.z},G="out",P=0,U.visible=!1,i.sfx?.start?.(),Ft(!1)}function Lt(V){if(G!=="in"&&G!=="out")return;const ie=2.5;P+=V;const re=Math.min(1,P/ie),Te=W(re),Ie=K.car;Ie.position.lerpVectors(K.from,K.to,Te);const ot=Ie.position.z-K.last;K.last=Ie.position.z,Ge(Ie).forEach(ut=>{ut.rotation.x+=ot/.39}),Ie.rotation.x=Math.sin(re*Math.PI*2)*(K.back?.018:-.028),O=K.back?1-Te:Te,re>=1&&(Ie.rotation.x=0,K.back?(et(C).holder.add(Ie),Ie.position.set(0,0,0),Ie.rotation.set(0,0,0),G="select",O=0):(G="tune",X=0,O=1,i.sfx?.reward?.(2)),K=null,Ft(!1))}function fn(V){const ie=me.findIndex(Te=>Te.i===V);if(ie<0)return;let re=-De(ie);for(;re-ne>Math.PI;)re-=Math.PI*2;for(;re-ne<-Math.PI;)re+=Math.PI*2;pe=re}let si=!1;function ri(){if(si)return;si=!0;const V=()=>{si=!1,E&&be==="garage"&&Tr(E,we)};typeof requestAnimationFrame=="function"?requestAnimationFrame(V):V()}const Ht=document.createElement("div");Ht.id="showroom",Ht.className="showroom hidden",Ht.innerHTML=`
    <div class="sr-top"><button class="sr-back">← ZURÜCK</button><div class="sr-title"><small></small><b></b></div><div class="sr-credits"><small>CREDITS</small><b></b></div></div>
    <div class="sr-bottom">
      <button class="sr-prev">◀</button>
      <div class="sr-info"><small class="sr-idx"></small><h2 class="sr-name"></h2><div class="sr-stats"></div><button class="sr-action"></button></div>
      <button class="sr-next">▶</button>
    </div>
    <div class="sr-panel">
      <div class="sr-tabs"></div>
      <div class="sr-content"></div>
      <div class="sr-save hidden"><div class="sr-save-info"><b></b><small></small></div><button class="sr-discard">VERWERFEN</button><button class="sr-commit">SPEICHERN</button></div>
    </div>
    <div class="sr-hint">ZIEHEN ZUM DREHEN · MAUSRAD / ZWEI FINGER ZUM ZOOMEN</div>`,document.getElementById("hud").appendChild(Ht);const Tt=V=>Ht.querySelector(V),Kt=Tt(".sr-content"),dn=()=>!Y()||typeof confirm!="function"||confirm("Ungespeicherte Tuning-Änderungen verwerfen?");function Fn(V){V===C&&E||(Mt(et(C)),E=null,C=V,he(),fn(V),ye=0,Ft(!0))}function ji(V){if(G!=="select"||!dn())return;const ie=Ee(),re=Math.max(0,ie.indexOf(C));Fn(ie[(re+V+ie.length)%ie.length])}Tt(".sr-back").onclick=()=>{if(G==="tune"){At();return}G==="select"&&dn()&&i.onClose?.()},Tt(".sr-prev").onclick=()=>ji(-1),Tt(".sr-next").onclick=()=>ji(1),Tt(".sr-action").onclick=()=>{if(be==="shop"){if(i.isOwned(C)){Ci("garage",C);return}i.buyCar(C)?(i.message(t[C][0]+" GEKAUFT – JETZT IN DEINER GARAGE"),i.sfx?.escaped?.()):i.message("Nicht genug Credits")}else if(i.isOwned(C)&&G==="select"){i.chosen()!==C&&(i.choose(C),i.message(t[C][0]+" AUSGEWÄHLT")),Ve();return}Ft(!1)},Tt(".sr-discard").onclick=()=>{we=Qe(ue),ve=Object.assign({},ae),ri(),Ft(!1),i.message("Änderungen verworfen")},Tt(".sr-commit").onclick=()=>ia();function ia(){const V=lt();if(!Y())return;if(V>0&&!i.spend(V)){i.message(`Nicht genug Credits (${Pe(V)} CR nötig)`);return}ue=Yn(we),we=Qe(ue);const ie=Ue();ie[C]=ue,i.db.set("carStyle",ie);const re=qe(),Te=Gl(re,C,ue);Te.slots[Te.active]=ue,re[C]=Te,i.db.set("carSetups",re),$d(ae,ve).length&&(i.setLevels(C,Object.assign({},ve)),ae=Object.assign({},ve)),i.onStyleChanged?.(C,ue);const Ie=et(C);Ie&&(Ie.dirty=!0),i.sfx?.coin?.(),i.message(V?`TUNING GESPEICHERT · −${Pe(V)} CR`:"TUNING GESPEICHERT"),Ft(!1)}function sa(V){if(!dn())return;const ie=qe(),re=Gl(ie,C,ue);re.slots[re.active]=ue,re.active=V,ie[C]=re,i.db.set("carSetups",ie),ue=Yn(re.slots[V]),we=Qe(ue),ve=Object.assign({},ae);const Te=Ue();Te[C]=ue,i.db.set("carStyle",Te),i.onStyleChanged?.(C,ue);const Ie=et(C);Ie&&(Ie.dirty=!0),ri(),i.message(`SETUP ${V+1} GELADEN`),Ft(!1)}const L=V=>V.split(".").reduce((ie,re)=>ie?.[re],we),Z=(V,ie)=>{const re=V.split("."),Te=re.pop();re.reduce((Ie,ot)=>Ie[ot],we)[Te]=ie},se=V=>{const ie=qd(V,we);return ie?`<em>${Pe(ie)} CR</em>`:""},te=(V,ie)=>`<h3>${V}${ie?se(ie):""}</h3>`;function J(V,ie=!0){const re=L(V);return`<div class="cl-row">${ie?`<button class="cl stock${re?"":" sel"}" data-act="color" data-k="${V}" data-v="">SERIE</button>`:""}`+zl.map(Te=>`<button class="cl${re===Te?" sel":""}" data-act="color" data-k="${V}" data-v="${Te}" style="background:${Te}"></button>`).join("")+`<label class="cl pick${re&&!zl.includes(re)?" sel":""}" style="${re&&!zl.includes(re)?"background:"+re:""}">🎨<input type="color" data-k="${V}" value="${re||"#c4121d"}"></label></div>`}const Ae=(V,ie)=>`<div class="op-row">${ie.map((re,Te)=>`<button class="op${L(V)===Te?" sel":""}" data-act="set" data-k="${V}" data-v="${Te}">${re}</button>`).join("")}</div>`,ke=V=>`<div class="op-row">${Object.entries(gs).map(([ie,re])=>`<button class="op${L(V)===ie?" sel":""}" data-act="finish" data-k="${V}" data-v="${ie}">${re.name}</button>`).join("")}</div>`;function Ye(){return te("LACKFARBE","paint")+J("paint.c")+te("LACKART")+ke("paint.f")+te("RENNSTREIFEN","stripe")+Ae("stripe.t",Mm)+(we.stripe.t?J("stripe.c",!1):"")+te("SCHEIBENTÖNUNG","tint")+Ae("tint",ym)}function Ke(){return te("FELGEN-DESIGN","rimDesign")+Ae("rimDesign",oh)+te("FELGENFARBE","rim")+J("rim.c")+te("OBERFLÄCHE")+ke("rim.f")+te("BREMSSÄTTEL","caliper")+J("caliper")+(we.rimDesign?'<p class="sr-note">Hinweis: Design-Felgen sind geschlossen, Bremssättel sieht man dann kaum.</p>':"")}function st(){return te("SPOILER","spoiler")+Ae("spoiler",ah)+te("BODYKIT")+`<div class="op-row">${ch.map(([V,ie])=>`<button class="op${we[V]?" sel":""}" data-act="toggle" data-k="${V}">${we[V]?"✓ ":""}${ie}<small>${Pe(qd(V,{...we,[V]:1}))} CR</small></button>`).join("")}</div>`+te("UNTERBODEN-NEON","neon")+J("neon")}function ct(){const V=E?.userData.maxRide;return lh.map(([ie,re,Te,Ie])=>`${te(re,ie)}<div class="sl-row"><input type="range" min="0" max="${Ie}" step="1" value="${we[ie]}" data-k="${ie}"><b data-out="${ie}">${we[ie]} ${Te}</b></div>`+(ie==="ride"&&V!==void 0&&V<Ie?`<p class="sr-note">Dieses Auto kann höchstens ${V} cm tiefer (sonst schleift die Karosserie).</p>`:"")).join("")}function je(){return`<h3>LEISTUNGSTEILE <em>${Rs} STUFEN</em></h3>`+Xh.map(([V,ie,re])=>{const Te=ae[V]||0,Ie=ve[V]||0,ot=Array.from({length:Rs},(ut,Gt)=>`<i class="${Gt<Te?"on":Gt<Ie?"new":""}"></i>`).join("");return`<div class="pf"><div class="pf-t"><b>${ie}</b><small>${re} · STUFE ${Ie}/${Rs}</small><div class="pf-seg">${ot}</div></div><button class="pf-minus" data-act="lvdown" data-k="${V}" ${Ie<=Te?"disabled":""}>−</button><button class="pf-plus" data-act="lvup" data-k="${V}" ${Ie>=Rs?"disabled":""}>${Ie>=Rs?"MAX":"+ "+Pe(Sm(V,Ie))+" CR"}</button></div>`}).join("")}function vt(){const V=Gl(qe(),C,ue);return'<h3>SETUPS <em>3 PLÄTZE</em></h3><p class="sr-note">Jedes Setup merkt sich die komplette Optik. Gespeicherte Setups wechseln ist kostenlos; Änderungen speicherst du immer ins aktive Setup.</p>'+V.slots.map((ie,re)=>{const Te=re===V.active,Ie=Te?ue:ie,ot=Ie.paint.c||"#6b7480",ut=[Ie.spoiler?ah[Ie.spoiler]:"",Ie.rimDesign?oh[Ie.rimDesign]:"",...ch.filter(([Gt])=>Ie[Gt]).map(([,Gt])=>Gt),Ie.ride?`-${Ie.ride} CM`:""].filter(Boolean);return`<div class="su${Te?" act":""}"><i style="background:${ot}"></i><div><b>SETUP ${re+1}${Te?" · AKTIV":""}</b><small>${ut.join(" · ")||"Serie"}</small></div>${Te?"":`<button data-act="slot" data-v="${re}">LADEN</button>`}</div>`}).join("")}function Pt(){const V=t[C];return`<h3>DATENBLATT</h3><div class="spec">${Hl(V[3],{}).map(([ie,re])=>`<div><small>${ie}</small><b>${re}</b></div>`).join("")}<div><small>PREIS</small><b>${V[2]?Pe(V[2])+" CR":"GRATIS"}</b></div></div><h3>ALLE AUTOS</h3><div class="shop-list">${t.map((ie,re)=>`<button class="${re===C?"sel":""}" data-act="goto" data-v="${re}"><b>${ie[0]}</b><small>${i.isOwned(re)?"✓ IN DEINER GARAGE":Pe(ie[2])+" CR"}</small></button>`).join("")}</div>`}const Ot=[["paint","LACK"],["rim","FELGEN"],["body","KAROSSERIE"],["susp","FAHRWERK"],["perf","LEISTUNG"],["setups","SETUPS"]],gn=(V,ie,re)=>`<div class="sr-stat${re?" up":""}"><small>${V}</small><i><b style="width:${Math.round(Math.max(0,Math.min(1,ie))*100)}%"></b></i></div>`;function yt(){const V=it(),ie=V.reduce((re,Te)=>re+Te.price,0);Tt(".sr-save").classList.toggle("hidden",!V.length),V.length&&(Tt(".sr-save-info b").textContent=ie?`${Pe(ie)} CR`:"KOSTENLOS",Tt(".sr-save-info small").textContent=`${V.length} ÄNDERUNG${V.length>1?"EN":""}: ${V.map(re=>re.label).join(", ")}`,Tt(".sr-commit").classList.toggle("poor",ie>i.credits()))}function Ze(){const V=t[C],ie=Hl(V[3],be==="garage"?ve:ae),re=Hl(V[3],ae);Tt(".sr-stats").innerHTML=ie.map(([Te,Ie,ot],ut)=>gn(`${Te} ${Ie}`,ot,ot>re[ut][2]+1e-6)).join("")}function Ft(V){const ie=t[C],re=i.isOwned(C),Te=i.chosen()===C,Ie=be==="garage"&&G!=="select";Tt(".sr-title small").textContent=be==="shop"?"NEUE AUTOS":Ie?"TUNING-BOX":"DEINE AUTOS",Tt(".sr-title b").textContent=be==="shop"?"AUTOHAUS":Ie?"TUNING":"GARAGE",Tt(".sr-back").textContent=Ie?"← KARUSSELL":"← ZURÜCK",Ht.classList.toggle("garage-select",be==="garage"&&G==="select"),Ht.classList.toggle("in-tune",be==="garage"&&G==="tune"),Ht.classList.toggle("driving",G==="in"||G==="out"),typeof requestAnimationFrame=="function"&&requestAnimationFrame(xn),Tt(".sr-credits b").textContent=Pe(i.credits());const ot=Ee();Tt(".sr-idx").textContent=`${ot.indexOf(C)+1} / ${ot.length}`+(be==="shop"?re?" · IN DEINER GARAGE":" · ZU VERKAUFEN":Te?" · DEIN AUTO":""),Tt(".sr-name").textContent=ie[0],Ze();const ut=Tt(".sr-action");be==="shop"?(ut.textContent=re?"IN DER GARAGE ANSEHEN →":`KAUFEN · ${Pe(ie[2])} CR`,ut.disabled=!1,ut.classList.toggle("buy",!re)):G==="select"?(ut.textContent=Te?"🔧 ZUM TUNING":"AUSWÄHLEN & TUNEN",ut.disabled=!1,ut.classList.remove("buy")):(ut.textContent="✓ DEIN RENNAUTO",ut.disabled=!0,ut.classList.remove("buy")),Tt(".sr-tabs").innerHTML=be==="shop"?"":Ot.map(([Nn,jr])=>`<button data-tab="${Nn}" class="${de===Nn?"active":""}">${jr}</button>`).join(""),Tt(".sr-tabs").classList.toggle("hidden",be==="shop");const Gt=Kt.scrollTop;Kt.innerHTML=be==="shop"?Pt():{paint:Ye,rim:Ke,body:st,susp:ct,perf:je,setups:vt}[de](),Kt.scrollTop=V?0:Gt,yt(),V&&rt(C)}Ht.addEventListener("click",V=>{const ie=V.target.closest("[data-tab],[data-act]");if(!ie||!Ht.contains(ie))return;if(ie.dataset.tab){de=ie.dataset.tab,Ft(!1);return}const re=ie.dataset.k,Te=ie.dataset.v;switch(ie.dataset.act){case"color":Z(re,Te||null);break;case"finish":Z(re,Te),re==="paint.f"&&Te!=="stock"&&we.paint.c;break;case"set":Z(re,+Te);break;case"toggle":we[re]=we[re]?0:1;break;case"lvup":ve[re]=Math.min(Rs,(ve[re]||0)+1),Ft(!1);return;case"lvdown":ve[re]=Math.max(ae[re]||0,(ve[re]||0)-1),Ft(!1);return;case"slot":sa(+Te);return;case"goto":dn()&&Fn(+Te);return;default:return}ri(),Ft(!1)}),Ht.addEventListener("input",V=>{const ie=V.target,re=ie.dataset?.k;if(re){if(ie.type==="color"){Z(re,ie.value.toLowerCase());const Te=ie.closest(".pick");Te&&(Te.style.background=ie.value)}else if(ie.type==="range"){we[re]=+ie.value;const Te=Ht.querySelector(`[data-out="${re}"]`),Ie=lh.find(ot=>ot[0]===re);Te&&(Te.textContent=`${ie.value} ${Ie[2]}`)}ri(),yt()}}),Ht.addEventListener("change",V=>{V.target.type==="color"&&Ft(!1)});let gt={cx:.5,cy:.5,w:1,h:1};function xn(){if(!Xe)return;const V=innerWidth,ie=innerHeight,re=Tt(".sr-top").getBoundingClientRect(),Te=Tt(".sr-panel").getBoundingClientRect(),Ie=Tt(".sr-info").getBoundingClientRect();let ot=0,ut=V,Gt=re.bottom,Nn=ie;Te.height?Te.top>ie*.45?Nn=Math.min(Te.top,Ie.top):(ut=Te.left,Nn=Ie.top>ie*.4?Ie.top:ie):Nn=Ie.top>ie*.3?Ie.top:ie;const jr=Math.max(80,ut-ot),Xc=Math.max(80,Nn-Gt);gt={cx:(ot+ut)/2/V,cy:(Gt+Nn)/2/ie,w:jr/V,h:Xc/ie}}function Ci(V,ie){(K?.car?.parent===n||E&&E.parent===n)&&n.remove(E),G="select",K=null,O=0,U.visible=!1,be=V,de="paint";const re=Ee();C=ie!==void 0&&re.includes(ie)?ie:re.includes(i.chosen())?i.chosen():re[0],he(),Ut(),Ft(!0),Ht.classList.toggle("shop",be==="shop")}return{get open(){return Xe},get mode(){return be},setOpen(V,ie="garage"){Xe=!!V,Ht.classList.toggle("hidden",!Xe),Xe&&(o(),Ci(ie),requestAnimationFrame(xn),setTimeout(xn,300)),typeof document<"u"&&document.body.classList.toggle("in-showroom",Xe)},refresh:()=>Xe&&Ft(!1),resize(){s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),requestAnimationFrame(xn)},render(V){if(ye+=V,ce+=V,ne+=(pe-ne)*(1-Math.exp(-V*3.2)),d.rotation.y=ne,!j&&ye>3&&(G==="tune"?Q+=(1+Math.sin(ce*.22)*.4-Q)*(1-Math.exp(-V*.8)):I+=(.55+Math.sin(ce*.25)*.3-I)*(1-Math.exp(-V*.8))),Lt(V),H+=((G==="select"?0:1)-H)*(1-Math.exp(-V*2.5)),B.intensity=900*H,R.color.setScalar(H),S.color.setHSL(.53,1,.2+.4*H),X>=0){X+=V;const $c=Math.min(1,X/1.6);U.visible=$c<1,U.position.z=-4.6+9.2*$c,$c>=1&&(X=-1)}T(q,q+(b.position.z-q)*O),m.material.color.setHSL(.53,1,.55+Math.sin(ce*3)*.08),x.material.color.setHSL(.2,1,.5+Math.sin(performance.now()*.002)*.06);const ie=innerWidth,re=innerHeight,Te=Math.tan(dt.degToRad(s.fov/2)),Ie=2.7/(Te*s.aspect*gt.w),ot=1.25/(Te*gt.h),ut=Math.max(Ie,ot)*($/9),Gt=W(O),Nn=b.position.z,jr=new D(Math.sin(I)*ut,.75+Math.sin(z)*ut,q+Math.cos(I)*ut),Xc=new D(Math.sin(Q)*ut,.75+Math.sin(z)*ut,Nn+Math.cos(Q)*ut);s.position.lerpVectors(jr,Xc,Gt),s.lookAt(0,.7,q+(Nn-q)*Gt),s.setViewOffset(ie,re,(.5-gt.cx)*ie,(.5-gt.cy)*re,ie,re);const Qm=e.toneMappingExposure;e.toneMappingExposure=1.05,e.render(n,s),e.toneMappingExposure=Qm},_debug:{get stage(){return G},get carObj(){return E},get bayZ(){return b.position.z},get draft(){return we},get saved(){return ue},get lvDraft(){return ve},get view(){return C},pendingList:it,pendingCost:lt,commit:ia,loadSlot:sa}}}const Se=i=>document.getElementById(i),Je={get(i,e){try{return JSON.parse(localStorage.getItem("trv_"+i))??e}catch{return e}},set(i,e){localStorage.setItem("trv_"+i,JSON.stringify(e))}},Vn=[["HYPERCAR",15265268,0,1.55,"hypercar.glb"],["TRACK DAY",14101813,500,1.45,"track-day-coupe.glb"],["MID ENGINE",2329560,950,1.5,"mid-engine-sports-coupe.glb"],["WIDEBODY",3423050,1600,1.4,"widebody-drift-coupe.glb"],["CLASSIC V8",13105717,2600,1.25,"classic-v8-fastback.glb"],["ELECTRIC",16753963,4200,1.35,"electric-sports-saloon.glb"],["V12 GRAND",12105928,5500,1.5,"v12-grand-coupe.glb"],["TARGA",3582107,6500,1.4,"targa-sports-car.glb"],["RALLY",15261893,7500,1.3,"rally-hatchback.glb"],["SUPER SALOON",6057617,9e3,1.45,"super-saloon.glb"],["DRAG COUPE",13191984,11e3,1.6,"drag-coupe.glb"],["POCKET ROCKET",9162338,14e3,1.25,"pocket-rocket-hatch.glb"]];let zt=Je.get("credits",0),$l=Je.get("owned",[0]),on=Je.get("chosen",0),Mo=Je.get("best",0),hi=0,li=0,Gn=100,mr=100,Wo=0,ki=!1,vi=0,Ns=0,Xo=0,Io=0,tn=!1,ql=performance.now(),ac=0,Yl=0,Do=null,Us=Je.get("controlMode","touch"),Zd=!1,Mc=!1,vr=1,No=0,yc=0,Kl=0,ho=0;addEventListener("pagehide",()=>Je.set("missionState",Rn));document.addEventListener("visibilitychange",()=>{document.hidden&&Je.set("missionState",Rn)});let Rn=Je.get("missionState",{date:"",overtakes:0,jumps:0,nearMisses:0,coins:0,distance:0}),$o=Je.get("upgrades",{});const $h=()=>{const i=new Date;return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`};function Tm(){const i=$h();Rn.date!==i&&(Rn={date:i,overtakes:0,jumps:0,nearMisses:0,coins:0,distance:0},Je.set("missionState",Rn))}Tm();function fb(i=on,e){return($o[i]||{})[e]||0}let Sc=!1;const yo=()=>wm(Vn[on][3],Sc?{}:$o[on]||{});function db(){const i=Zt.daily;Sc=!0,on!==i.car&&(on=i.car,Vc(i.car)),Vs.setWeather(i.weather),Wc()}function qh(){if(!Sc)return;Sc=!1;const i=Je.get("chosen",0);on!==i&&(on=i,Vc(i)),Vs.setWeather(_r[Je.get("weather","day")]?Je.get("weather","day"):"day"),Wc()}function pb(){Je.set("upgrades",$o)}Se("coins").textContent=zt;Se("wallet").textContent=zt;Se("best").textContent=Mo;const pt=new Ah;pt.background=new Le(9218491);pt.fog=new jo(9218491,85,320);const Mn=new yn(58,innerWidth/innerHeight,.1,600);Mn.position.set(0,8.4,18);const In={low:{name:"NIEDRIG",pr:.85,shadow:0,aa:!1,spot:!1},mid:{name:"MITTEL",pr:1.2,shadow:1024,aa:!0,spot:!0},high:{name:"HOCH",pr:1.6,shadow:1536,aa:!0,spot:!0}},zc=typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches;zc&&(In.low.pr=1);let ei=Je.get("gfx","auto");["auto","low","mid","high"].includes(ei)||(ei="auto");let wn=ei==="auto"?In[Je.get("gfxAuto","high")]?Je.get("gfxAuto","high"):"high":ei;zc&&ei==="auto"&&wn==="high"&&(wn="mid");const Yh=()=>Math.min(devicePixelRatio||1,In[wn].pr),Yt=new m1({antialias:In[wn].aa,powerPreference:"high-performance"});Yt.setSize(innerWidth,innerHeight);Yt.setPixelRatio(Yh());Yt.shadowMap.enabled=In[wn].shadow>0;Yt.shadowMap.type=zc?ph:hp;Yt.outputColorSpace=Jt;Yt.toneMapping=dp;Yt.toneMappingExposure=1.2;Yt.domElement.style.width="100vw";Yt.domElement.style.height="100vh";Yt.domElement.style.display="block";Se("game").appendChild(Yt.domElement);const Am=new im(14150133,3423026,1.5);pt.add(Am);let Sn=new sm(16771015,2.4);Sn.position.set(-15,25,10);Sn.castShadow=In[wn].shadow>0;Sn.shadow.mapSize.set(In[wn].shadow||1024,In[wn].shadow||1024);Sn.shadow.camera.left=-25;Sn.shadow.camera.right=25;Sn.shadow.camera.top=35;Sn.shadow.camera.bottom=-35;pt.add(Sn);const at=(i,e=.65,t=0)=>new $e({color:i,roughness:e,metalness:t}),ea=at(2370096,.98),Rm=at(15067110),Cm=at(4610372),wc=at(10266285,.35,.7),mb=at(724240),Jd=at(1255224,.16,.55),Vs=lb({scene:pt,renderer:Yt,sun:Sn,hemi:Am,asphalt:ea,camera:Mn,sound:{setRain:xw,thunder:_w}});function gb(){let i=document.createElement("canvas");i.width=512,i.height=512;let e=i.getContext("2d");e.fillStyle="#343a40",e.fillRect(0,0,512,512);for(let n=0;n<18e3;n++){let s=35+Math.random()*45;e.fillStyle=`rgba(${s},${s},${s},${Math.random()*.22})`,e.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2,1+Math.random()*2)}let t=new y1(i);return t.wrapS=t.wrapT=wi,t.repeat.set(2,40),t.colorSpace=Jt,t}ea.map=gb();ea.needsUpdate=!0;let Hc=new fe(new Ti(800,800),Cm);Hc.rotation.x=-Math.PI/2;Hc.position.set(0,-.16,-300);pt.add(Hc);function An(i){return 0}const Gc=new St,Lm=[],Pm=[];for(let i=-640;i<=20;i+=2){const e=An();Lm.push(e-8.5,.015,i,e+8.5,.015,i)}for(let i=0;i<330;i++){const e=i*2;Pm.push(e,e+2,e+1,e+1,e+2,e+3)}Gc.setAttribute("position",new nt(Lm,3));Gc.setIndex(Pm);Gc.computeVertexNormals();let Im=new fe(Gc,ea);Im.receiveShadow=!0;pt.add(Im);for(let i=-638;i<20;i+=4){const e=new tt;for(let t of[-1,1]){const n=new fe(new Ce(.5,.12,4),Rm);n.position.set(t*8.6,.02,0),e.add(n);const s=new fe(new Ce(.16,.34,4),wc);s.position.set(t*8.85,.68,0),e.add(s);for(let r of[-1.5,1.5]){const o=new fe(new Ce(.13,.8,.15),wc);o.position.set(t*8.85,.35,r),e.add(o)}}e.position.set(An(),0,i),pt.add(e)}let Dm=[];for(let i=-640;i<25;i+=13)for(let e of[-2.83,2.83]){let t=new fe(new Ce(.14,.025,5.5),Rm);t.position.set(An()+e,.03,i),t.userData.offset=e,pt.add(t),Dm.push(t)}function xb(i=15265268,e="car"){let t=new tt,n=e==="truck",s=e==="van",r=n?2.25:1.9,o=n?6:s?4.2:3.8,a=new fe(new Ce(r,n?1.35:s?1.3:.48,o),at(i,.27,.48));if(a.position.y=n?1.12:s?1:.68,t.add(a),n){let f=new fe(new Ce(r*.95,1.45,1.5),Jd);f.position.set(0,1.55,-2.1),t.add(f)}else{let f=new fe(new Ce(r*.94,.17,o*.3),at(i,.24,.5));f.position.set(0,n?1.8:1.02,-o*.32),t.add(f);let d=new fe(new Ce(r*.76,n?1.2:.68,o*.43),Jd);d.position.set(0,n?1.95:1.16,.08),t.add(d);let g=new fe(new Ce(r*.7,.11,o*.3),at(i,.23,.45));g.position.set(0,n?2.57:1.53,.08),t.add(g);for(let x of[-1,1]){let m=new fe(new Ce(.22,.13,.3),at(i));m.position.set(x*r*.55,1.18,-.35),t.add(m)}}let c=new fe(new Ce(r*1.03,.18,.16),at(2106666,.45,.3));c.position.set(0,.46,-o/2-.04),t.add(c);let l=new Et(.39,.39,.24,20);l.rotateZ(Math.PI/2),t.userData.wheelPivots=[];for(let f of[-1,1])for(let d of n?[-2.2,0,2.2]:[-1.15,1.15]){let g=new tt;g.position.set(f*(r/2+.02),.42,d);let x=new fe(l,mb);x.castShadow=!0,g.add(x);let m=new fe(new Et(.19,.19,.25,16),at(9279133,.25,.8));m.rotation.z=Math.PI/2,g.add(m),t.add(g),t.userData.wheelPivots.push(g)}let h=at(16773842,.15),u=at(16719390,.18);for(let f of[-1,1]){let d=new fe(new Ce(.38,.13,.06),h);d.position.set(f*r*.31,.76,-o/2-.05),t.add(d);let g=new fe(new Ce(.35,.13,.06),u);g.position.set(f*r*.31,.76,o/2+.05),t.add(g)}return t.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),t}function hh(i,e){if(!i||!e)return;const t=e/.39,n=i.userData.wheelPivots||[];for(const r of n)r.rotation.x+=t;const s=i.userData.rollingWheels||[];for(const r of s)r.rotation.x+=t}let Mi=0,Dt=xb(Vn[on][1]);Dt.position.set(An()+Mi,0,5);pt.add(Dt);fm(Dt);Tr(Dt,(Je.get("carStyle",{})||{})[on]||{});const _b=new rm;let Ar=null,fh=0,qa=null;async function vb(i){try{const e="/traffic-racer-V2-Beta/models/environment/amalfi-coast.glb";qa||(console.log("Lade Amalfiküste:",e),qa=_b.loadAsync(e).catch(s=>{throw qa=null,s}));const t=await qa;if(i!==fh||Os!==0)return;const n=IS(t);pt.add(n),Ar=n}catch(e){console.error("Fehler beim Laden der Amalfiküste:",e)}}const Mb=new rm,Ya=new Map;let jl=0;const yb=/^(Seat.*|Skin|Carpet|Speaker|Pedal|Belt.*|Headliner.*|Screen.*|Screens|Wood|Handle_Cup|Damper|Spring|Under|Chassis|Bolt|Steel|Steel_Dark|Mirror|Wiper|Plate_Back|Rubber|Seal)$/i,Sb=/^(Paint_.*|Glass.*|Tyre|Sidewall|Tread.*|Carbon|Trim|Dark|Arch)$/i;function wb(i){return i.traverse(e=>{if(!e.isMesh)return;const t=(Array.isArray(e.material)?e.material[0]:e.material)?.name||"";if(yb.test(t)){e.visible=!1;return}e.castShadow=Sb.test(t),e.receiveShadow=!1}),i}async function Nm(i){return wb(await Kh(i))}async function Kh(i){if(!Ya.has(i)){const n="/traffic-racer-V2-Beta/models/cars/"+Vn[i][4];Ya.set(i,Mb.loadAsync(n).then(s=>{const r=s.scene;r.rotation.y=Math.PI,r.updateMatrixWorld(!0);let o=new Dn().setFromObject(r);const a=o.getSize(new D),c=Math.max(a.x,a.z);if(!c||!Number.isFinite(c))throw new Error("Ungültige Modellgröße");r.scale.setScalar(4.4/c),r.updateMatrixWorld(!0),o.setFromObject(r);const l=o.getCenter(new D);return r.position.x-=l.x,r.position.y-=o.min.y,r.position.z-=l.z,r.updateMatrixWorld(!0),r.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0,h.material&&(Array.isArray(h.material)?h.material:[h.material]).forEach(f=>{f&&(f.needsUpdate=!0)}))}),r}).catch(s=>{throw Ya.delete(i),s}))}const t=(await Ya.get(i)).clone(!0);return t.userData.rollingWheels=[],t.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0),/^Wheel_(FL|FR|RL|RR)$/i.test(n.name)&&t.userData.rollingWheels.push(n)}),t}async function Vc(i){const e=++jl;try{const t=await Kh(i);if(e!==jl)return;const n=new tt;n.add(t),n.userData.rollingWheels=t.userData.rollingWheels||[],n.position.set(An(5)+Mi,0,5),n.rotation.copy(Dt.rotation);const s=Dt;pt.add(n),Dt=n,fm(Dt),Tr(Dt,(Je.get("carStyle",{})||{})[on]||{}),pt.remove(s),console.log("Fahrzeug geladen:",Vn[i][0])}catch(t){console.error("Fehler beim Laden des Fahrzeugs:",Vn[i][4],t),e===jl&&Ln("Auto konnte nicht geladen werden")}}Vc(on);let Wi=[];const Um=at(13970226,.72),Om=at(15856105,.72);for(let i=-640;i<20;i+=5){const e=new tt;for(let t of[-1,1]){const n=new fe(new Ce(.42,.055,2.5),Math.floor((i+640)/5)%2===0?Um:Om);n.position.set(t*8.05,.055,0),n.receiveShadow=!0,e.add(n)}e.position.z=i,pt.add(e),Wi.push(e)}function Qd(i,e){let t=new tt,n=new fe(new Et(.12,.19,1.7,8),at(6308910));n.position.y=.85,t.add(n);for(let s=0;s<3;s++){let r=new fe(new bn(1.05-s*.15,2.4,9),at([2312758,3038272,3631689][s]));r.position.y=2.1+s*.45,t.add(r)}t.position.set(i,0,e),pt.add(t),Wi.push(t)}function ep(i,e){let t=new tt,n=new fe(new Et(.07,.1,5,8),wc);n.position.y=2.5,t.add(n);let s=new fe(new Ce(1.5,.08,.08),wc);s.position.set(i<0?.7:-.7,4.8,0),t.add(s);let r=new fe(new Ce(.55,.13,.3),at(16772545,.25));r.position.set(i<0?1.35:-1.35,4.75,0),t.add(r),t.position.set(i,0,e),pt.add(t),Wi.push(t)}for(let i=-620;i<15;i+=25)Qd(-12-Math.random()*4,i),Qd(12+Math.random()*4,i-12),i%50===0&&(ep(-9,i),ep(9,i-24));const tp=[at(13089189,.88),at(12036506,.9),at(13682872,.9),at(7831431,.72),at(5859443,.55,.18),at(10856871,.75),at(11898736,.85)],np=[new $e({color:2505547,roughness:.28,metalness:.25}),new $e({color:4217194,roughness:.3,metalness:.2}),new $e({color:16767386,emissive:7029272,emissiveIntensity:.22,roughness:.4})];function bc(i,e){const t=new tt,n=10+Math.random()*5,s=14+Math.random()*9,r=10+Math.random()*12,o=Math.random()>.48,a=tp[Math.floor(Math.random()*tp.length)],c=i<0?1:-1,l=c*(n/2+.055),h=new fe(new Ce(n,r,s),a);h.position.y=r/2,h.castShadow=!0,h.receiveShadow=!0,t.add(h);const u=new fe(new Ce(n+.35,.35,s+.35),at(o?4345173:7759963,.85));u.position.y=r+.16,u.castShadow=!0,t.add(u);const f=Math.max(2,Math.floor((r-2.5)/2.5)),d=3,g=new Ce(.09,1.05,1.35),x=new Yi(g,np[Math.floor(Math.random()*np.length)],f*d),m=new Nt;let p=0;for(let _=0;_<f;_++)for(let T=0;T<d;T++)m.position.set(l,1.9+_*2.5,(T-1)*(s*.27)),m.rotation.set(0,0,0),m.updateMatrix(),x.setMatrixAt(p++,m.matrix);x.instanceMatrix.needsUpdate=!0,t.add(x);const v=new fe(new Ce(.1,2.1,s*.68),new $e({color:2506315,metalness:.35,roughness:.2,emissive:1516845,emissiveIntensity:.18}));v.position.set(l,1.25,0),t.add(v);const M=new fe(new Ce(.14,2.05,1.05),at(3423040,.35,.35));if(M.position.set(l+c*.07,1.2,s*.31),t.add(M),!o){const _=new Ce(.85,.13,1.9),T=at(7830396,.65,.25),w=Math.min(f,5),b=new Yi(_,T,w*2);p=0;for(let A=1;A<=w;A+=2)for(let S of[-1,1])m.position.set(l+c*.42,1.35+A*2.5,S*s*.2),m.rotation.set(0,0,0),m.updateMatrix(),b.setMatrixAt(p++,m.matrix);b.count=p,b.instanceMatrix.needsUpdate=!0,t.add(b)}if(o){const _=new fe(new Ce(.13,r,s+.12),at(9016989,.5,.4));_.position.set(l+c*.09,r/2,0),t.add(_)}t.position.set(i*(19+Math.random()*4),0,e),t.traverse(_=>{_.isMesh&&!_.isInstancedMesh&&(_.castShadow=!0,_.receiveShadow=!0)}),pt.add(t),Wi.push(t)}for(let i=-625;i<5;i+=34)bc(-1,i),bc(1,i-16);const ip=["ITALIAN COAST","NEON CITY","GREEN HIGHWAY","DESERT RUN","SNOW MOUNTAINS"];let Os=Je.get("map",0);(!Number.isInteger(Os)||Os<0||Os>4)&&(Os=0);let sp=[];const cc={1:ZS,2:VS,3:jS,4:qS};let as=null;function bb(i){as&&(pt.remove(as),kS(as),as=null);const e=cc[i];if(e)try{as=e(),pt.add(as)}catch(t){console.error("Fehler beim Aufbau der Welt",i,t)}}function ni(i,e,t,n){return i.position.set(e,t,n),i.traverse?.(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0)}),pt.add(i),Wi.push(i),i}function Eb(i,e){const t=new tt,n=new fe(new Et(.18,.32,6,8),at(8413252));n.position.y=3,n.rotation.z=-.12,t.add(n);for(let s=0;s<7;s++){const r=new fe(new bn(.38,4.2,6),at(s%2?2650954:3769933)),o=s*Math.PI*2/7;r.position.set(Math.cos(o)*1.35,5.7,Math.sin(o)*1.35),r.rotation.z=-Math.cos(o)*.85,r.rotation.x=Math.sin(o)*.85,t.add(r)}ni(t,i,0,e)}function rp(i,e){const t=new tt,n=at(3568444,.9),s=new fe(new Et(.32,.4,3.8,8),n);s.position.y=1.9,t.add(s);for(const r of[-1,1]){const o=new fe(new Et(.16,.2,1.5,7),n);o.position.set(r*.55,2.1,0),o.rotation.z=r*-.65,t.add(o)}ni(t,i,0,e)}function Bi(i,e,t,n,s,r,o,a,c=.08){const l=new fe(new Ce(e,t,n),at(s,.72,c));return l.position.set(r,o,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function op(i,e,t,n,s,r,o,a,c=2){const l=new fe(new Ce(e,t,n),new $e({color:s,emissive:s,emissiveIntensity:c,roughness:.3}));return l.position.set(r,o,a),i.add(l),l}function fr(i,e,t,n="ridge",s=52,r=105,o=34){const a=new tt,c=18,l=26,h=[],u=[];for(let g=0;g<=l;g++)for(let x=0;x<=c;x++){const m=x/c,p=g/l,v=(m-.5)*s,M=Math.sin(p*Math.PI*3.2+i*.7)*.16+Math.sin(p*13.5+v*.09)*.07;let _;n==="dune"?_=Math.max(0,Math.sin(m*Math.PI))*Math.max(0,Math.sin(p*Math.PI))*o*(.45+.35*Math.sin(p*5+v*.045)):n==="coast"?_=Math.max(0,Math.sin(m*Math.PI))*o*(.45+.3*Math.sin(p*4+v*.06))+Math.max(0,Math.sin(p*8+v*.12))*2.2:_=Math.max(0,Math.sin(m*Math.PI))*(.58+.42*Math.sin(p*5+v*.055))*o*(.78+M),h.push(v,_,(p-.5)*r)}for(let g=0;g<l;g++)for(let x=0;x<c;x++){const m=g*(c+1)+x,p=m+c+1;u.push(m,p,m+1,p,p+1,m+1)}const f=new St;f.setAttribute("position",new nt(h,3)),f.setIndex(u),f.computeVertexNormals();const d=new fe(f,new $e({color:t,roughness:.98,flatShading:!1}));return d.receiveShadow=!0,d.castShadow=!0,a.add(d),a.position.set(i*s*.72,n==="coast"?-1:0,e),ni(a,a.position.x,0,e),a}function Ka(i,e,t=1,n=!1){const s=new tt,r=new fe(new Et(.12*t,.24*t,2.8*t,7),at(5849907,.98));r.position.y=1.4*t,s.add(r);const o=n?2112309:2378549;for(let a=0;a<5;a++){const c=(2.1-a*.17)*t,l=(1.35-a*.14)*t,h=new fe(new bn(l,c,9,2),at(a%2?o:n?2705469:3234622,.96));if(h.position.set((Math.random()-.5)*.22*t,(2.3+a*.72)*t,(Math.random()-.5)*.22*t),h.rotation.z=(Math.random()-.5)*.08,h.rotation.x=(Math.random()-.5)*.08,s.add(h),n&&a<3){const u=new fe(new bn(l*.78,c*.48,9),at(15266035,.9));u.position.copy(h.position),u.position.y+=c*.18,s.add(u)}}return s.position.set(i,0,e),ni(s,i,0,e),s}function ja(i,e,t=!1){const n=new tt,s=at(t?3160137:6647928,.45,.72),r=new fe(new Et(.055,.09,6.5,8),s);r.position.y=3.25,n.add(r);const o=new fe(new Et(.045,.06,1.8,7),s);o.rotation.z=Math.PI/2,o.position.set(i<0?.75:-.75,6.35,0),n.add(o);const a=new fe(new Ce(.55,.14,.28),new $e({color:t?10414847:16772549,emissive:t?2330111:9269317,emissiveIntensity:t?1.4:.35}));a.position.set(i<0?1.55:-1.55,6.25,0),n.add(a),ni(n,i,0,e)}function ap(i,e=!1){const s=[],r=[],o=[],a=new Le;for(let h=0;h<=100;h++){const u=h/100,f=-650+u*680;for(let d=0;d<=48;d++){const g=d/48,x=9+g*(e?48:58),m=Math.sin(u*8.5+g*3.2),p=Math.sin(u*29+g*17)*.65+Math.sin(u*61-g*23)*.24+Math.sin(u*113+g*41)*.1;let v;e?(g<.48?v=2+g*5+m*1.1+p:g<.64?v=4.4+(g-.48)/.16*6.2+m*1.4+p:g<.75?v=10.6-(g-.64)/.11*15+m*.8+p*.65:v=-4.4-(g-.75)*2+m*.35+p*.25,v+=Math.sin(u*13+g*9)*.55,a.setRGB(.43+Math.max(0,v)*.012,.4+Math.max(0,v)*.01,.33+Math.max(0,v)*.009)):(v=1.1+Math.pow(g,.82)*(14+4.5*Math.sin(u*9+g*4)),v+=m*1.8+p*1.35,v+=Math.max(0,Math.sin(u*8+g*2))*1.8,v+=Math.sin(g*19+u*37)*.35,a.setRGB(.3+g*.035+Math.max(0,v)*.002,.36+g*.045+Math.max(0,v)*.002,.22+g*.018)),s.push(i*x,v,f),o.push(a.r,a.g,a.b)}}for(let h=0;h<100;h++)for(let u=0;u<48;u++){const f=h*49+u,d=f+48+1;i>0?r.push(f,f+1,d,d,f+1,d+1):r.push(f,d,f+1,d,d+1,f+1)}const c=new St;c.setAttribute("position",new nt(s,3)),c.setAttribute("color",new nt(o,3)),c.setIndex(r),c.computeVertexNormals();const l=new fe(c,new $e({vertexColors:!0,roughness:.97,side:sn}));l.receiveShadow=!0,l.castShadow=!0,ni(l,0,0,0)}function cp(i,e,t=1){const n=new tt,s=new fe(new Et(.13*t,.22*t,5.5*t,7),at(6705467,.98));s.position.y=2.75*t,n.add(s);const r=new fe(new bn(1.05*t,7.8*t,9),at(2378555,.96));r.position.y=6.3*t,n.add(r);const o=new fe(new bn(.72*t,5.1*t,9),at(3234629,.96));o.position.y=8.1*t,n.add(o),ni(n,i,0,e)}function Tb(i,e,t=1){const n=new tt,s=[15326664,14140325,15787991,13350812][Math.floor(Math.random()*4)];Bi(n,8*t,5.2*t,7*t,s,0,2.6*t,0),Bi(n,8.8*t,.34*t,7.8*t,10178880,0,5.35*t,0);for(let r=0;r<2;r++)for(let o=-1;o<=1;o++)Bi(n,1.05*t,1.35*t,.12,4351095,o*2.25*t,(1.7+r*2.05)*t,-3.56*t),Bi(n,1.25*t,.12,.2,15984856,o*2.25*t,(1.02+r*2.05)*t,-3.64*t);Bi(n,1.3*t,2.3*t,.14,6310456,0,1.15*t,-3.62*t),Bi(n,8.5*t,.18*t,1.05*t,14207152,0,2.9*t,-4*t);for(let r=-3.4;r<=3.5;r+=.55)Bi(n,.055,.75*t,.055,14537405,r*t,3.35*t,-4.42*t,.2);n.scale.setScalar(1),n.position.set(i*(26+Math.random()*12),.4,e),n.rotation.y=.08,ni(n,n.position.x,0,e)}function Ab(i,e){const t=new tt;for(let n=0;n<3;n++){const s=new fe(new Gs(1.1+Math.random()*.8,1),at(n%2?10195583:8550760,.98));s.scale.set(1.25,.7,1.5),s.position.set((Math.random()-.5)*5,.5+Math.random()*.35,(Math.random()-.5)*7),t.add(s)}ni(t,i*(34+Math.random()*8),0,e)}function Rb(i){if(i===0){ap(-1,!1),ap(1,!0);for(let e=-620;e<0;e+=210)Tb(-1,e,.9+Math.random()*.22),cp(-17-Math.random()*8,e-42,.8+Math.random()*.45),cp(-36-Math.random()*8,e-105,.9+Math.random()*.5);for(let e=-610;e<0;e+=118)Ab(1,e-25),e%236===0&&Eb(-19-Math.random()*5,e-45)}if(i===1)for(let e=-620;e<0;e+=90){const t=new tt;for(const n of[-1,1]){const s=30+Math.random()*42,r=11+Math.random()*10,o=12+Math.random()*9,a=n*(23+Math.random()*7);Bi(t,r,s,o,n<0?2108220:2700100,a,s/2,0,.22),Bi(t,r+.5,.35,o+.5,1121067,a,s+.17,0,.35);const c=Math.floor(s/4);for(let l=0;l<c;l++)for(let h=0;h<4;h++){const u=a+(h-1.5)*(r*.19),f=3+l*3.8;op(t,.12,1.45,.13,Math.random()>.58?2341333:12668561,u,f,-o/2-.08,.45)}op(t,r*.65,.28,.25,5782430,a,s*.76,-o/2-.18,1.15)}ni(t,0,0,e),e%180===0&&(ja(-10,e-35,!0),ja(10,e-80,!0))}if(i===2){for(let e=-620;e<0;e+=105)fr(-1,e,3561020,"ridge",62,130,32),fr(1,e-50,4548423,"ridge",62,130,28);for(let e=-620;e<0;e+=17)Ka(-13-Math.random()*12,e,.72+Math.random()*.62),Ka(13+Math.random()*12,e-8,.72+Math.random()*.62);for(let e=-590;e<0;e+=135)ja(-9,e,!1),ja(9,e-65,!1)}if(i===3){for(let e=-620;e<0;e+=95)fr(-1,e,12819041,"dune",68,125,17),fr(1,e-45,13674862,"dune",68,125,21);for(let e=-610;e<0;e+=37)rp(-14-Math.random()*18,e),rp(14+Math.random()*18,e-19);for(let e=-570;e<0;e+=165){const t=new fe(new Gs(5+Math.random()*4,1),at(10252357,.99));t.scale.set(1.3,.8,1.8),ni(t,(Math.random()>.5?1:-1)*(30+Math.random()*18),2,e)}}if(i===4){for(let e=-620;e<0;e+=100)fr(-1,e,7439508,"ridge",64,130,38),fr(1,e-50,8689317,"ridge",64,130,34);for(let e=-620;e<0;e+=18)Ka(-13-Math.random()*13,e,.75+Math.random()*.6,!0),Ka(13+Math.random()*13,e-9,.75+Math.random()*.6,!0);for(let e=-600;e<0;e+=125){const t=new fe(new ps(1,12,8),at(15134450,.96));t.scale.set(15,2.4,24),ni(t,-28,0,e)}}}function Fm(i){i=Math.max(0,Math.min(4,i)),Os=i,Je.set("map",i),Hc.visible=i!==0&&!cc[i],fh++,Ar&&(pt.remove(Ar),Ar=null),Wi.forEach(r=>pt.remove(r)),Wi.length=0,sp.forEach(r=>pt.remove(r)),sp.length=0;const t=[{sky:15914683,soil:9214818,road:2370096,sun:16765856,power:2.7,near:140,far:560,fog:15914683},{sky:sh,soil:1513511,road:1513763,sun:9080063,power:.65,near:90,far:540,fog:sh},{sky:th,soil:4350779,road:2698800,sun:16773333,power:2.5,near:140,far:560,fog:th},{sky:ih,soil:13015901,road:5325882,sun:16761219,power:2.6,near:140,far:560,fog:ih},{sky:nh,soil:14016743,road:4279124,sun:15857151,power:2.1,near:120,far:560,fog:nh}][i];pt.background=new Le(t.sky),pt.fog=new jo(t.fog,t.near,t.far),Yt.toneMappingExposure=i===1?1.55:i===3?1.28:1.2,Cm.color.setHex(t.soil),ea.color.setHex(t.road),Sn.color.setHex(t.sun),Sn.intensity=t.power,Vs.reapply(i);for(let r=-640;r<20;r+=5){const o=new tt;for(const a of[-1,1]){const c=new fe(new Ce(.42,.055,2.5),Math.floor((r+640)/5)%2===0?Um:Om);c.position.set(a*8.05,.055,0),o.add(c)}o.position.z=r,pt.add(o),Wi.push(o)}if(i===0&&vb(fh),i===1&&!cc[1])for(let r=-620;r<0;r+=155)bc(-1,r),bc(1,r-75);bb(i),i!==0&&!cc[i]&&Rb(i),gi.querySelectorAll("[data-map]").forEach(r=>{r.classList.toggle("selected",Number(r.dataset.map)===i)}),Ln("MAP: "+ip[i]);const s=document.getElementById("mapName");s&&(s.textContent=ip[i])}const Cb=Se("maps"),gi=document.createElement("div");gi.id="mapScreen";gi.className="screen hidden";gi.innerHTML=`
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
  </section>`;Se("hud").appendChild(gi);const Bm=Se("career"),On=document.createElement("div");On.className="screen hidden";On.id="careerScreen";On.innerHTML='<section class="feature-panel"><button class="x" id="closeCareer">×</button><label>CAREER / CHALLENGES</label><h2>KARRIERE</h2><h3 class="sub">TAGESBONUS</h3><p id="dailyText"></p><button class="go" id="claimDaily">BELOHNUNG ABHOLEN</button><h3 class="sub">TAGESMISSIONEN</h3><div id="missionList"></div><p class="muted">Missionen und Bonus erneuern sich täglich. Fortschritt wird lokal gespeichert.</p></section>';Se("hud").appendChild(On);const Xi=document.createElement("div");Xi.className="screen hidden";Xi.id="dailyScreen";Xi.innerHTML='<section class="feature-panel"><button class="x" id="closeDaily">×</button></section>';Se("hud").appendChild(Xi);Bm.onclick=()=>{Gm(),On.classList.remove("hidden")};const Ec=()=>{On.classList.add("hidden"),On.style.setProperty("display","none","important"),On.setAttribute("aria-hidden","true")},Lb=()=>{Gm(),Vm(),On.style.removeProperty("display"),On.classList.remove("hidden"),On.setAttribute("aria-hidden","false")};Bm.onclick=Lb;On.querySelector("#closeCareer").addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),Ec()});document.addEventListener("click",i=>{i.target.closest?.("#closeCareer")?(i.preventDefault(),i.stopImmediatePropagation(),Ec()):i.target===On&&Ec()},{capture:!0});document.addEventListener("keydown",i=>{i.key==="Escape"&&!On.classList.contains("hidden")&&(i.preventDefault(),Ec())},!0);const km=()=>{Xi.classList.add("hidden"),Xi.style.setProperty("display","none","important"),Xi.setAttribute("aria-hidden","true")};document.addEventListener("click",i=>{const e=i.target.closest?.("#closeDaily"),t=i.target===Xi;(e||t)&&(i.preventDefault(),i.stopImmediatePropagation(),km())},{capture:!0});document.addEventListener("keydown",i=>{i.key==="Escape"&&!Xi.classList.contains("hidden")&&(i.preventDefault(),km())},!0);Cb.onclick=()=>gi.classList.remove("hidden");gi.querySelector("#closeMaps").onclick=()=>gi.classList.add("hidden");gi.querySelectorAll("[data-map]").forEach(i=>{i.onclick=()=>{Fm(Number(i.dataset.map)),gi.classList.add("hidden")}});Fm(Os);let $n=[],Rr=[],Za=0,Cr=0;const zm=1;let Fs=!!Je.get("soundMuted",Je.get("sirenMuted",!1));pm(Fs);const qn=bw({trafficK:zm,scene:pt,loadCarModel:Nm,message:Ln,isMuted:()=>!1,onEvent:i=>{i==="star"?Qt.starUp():i==="roadblock"||i==="interceptor"||i==="ram"?Qt.warning():i==="rammed"&&Qt.land()},onReward:(i,e)=>yr(i,e),spinWheels:(i,e)=>hh(i,e)}),Hm=ob(pt),Zt=Ow({db:Je,award:(i,e)=>yr(i,e),message:Ln,sfx:Qt,addScore:i=>{hi+=i},carNames:Vn.map(i=>i[0])});function Zl(i,e){/BUSTED/.test(i)?Qt.busted():/TIME/.test(i)?Qt.escaped():Qt.crash(),hi=Zt.finalScore(hi);const t=Zt.finish(hi);t&&(Se("results").innerHTML=t,Se("results").classList.remove("hidden")),tn=!1,Mo=Math.max(Mo,Math.floor(hi)),Je.set("best",Mo),Se("best").textContent=Mo,Se("menu").classList.remove("hidden"),Se("menu").querySelector("h1").innerHTML=i,Se("menu").querySelector("p").textContent=e+" · Score: "+Math.floor(hi),Se("start").textContent="NOCHMAL FAHREN",qh()}async function Pb(){const i=Zt.trafficDir==="oncoming"?Math.min(16,5+Math.floor(Cr/25)):Math.min(zc?16:22,9+Math.floor(Cr/18));if(!($n.length+Za>=i||Za>=2)){Za++;try{const e=[-4.8,0,4.8][Math.floor(Math.random()*3)],t=Math.floor(Math.random()*Vn.length),n=await Nm(t);if(!tn)return;n.scale.multiplyScalar(.88+Math.random()*.1);const s=Math.random(),r=Zt.trafficDir==="oncoming"?"oncoming":s<.42?"lane-changer":s<.67?"blocker":"cruiser";n.userData.laneChanger=r!=="oncoming"||Math.random()<.3,n.userData.lane=e,n.userData.targetLane=e,n.userData.behavior=r,n.userData.aiTimer=2+Math.random()*3,n.userData.v=r==="oncoming"?-(70+Math.random()*45):r==="blocker"?38+Math.random()*14:55+Math.random()*40,n.userData.overtaken=!1,r==="blocker"&&n.scale.multiplyScalar(1.12),r==="oncoming"&&(n.rotation.y+=Math.PI),n.position.set(An(-225)+e,0,-225),pt.add(n),$n.push(n)}catch(e){console.error("Verkehrsauto konnte nicht geladen werden:",e)}finally{Za--}}}function Ib(){let i=new fe(new ms(.43,.12,12,24),at(16763203,.22,.75));i.rotation.y=Math.PI/2,i.userData.lane=[-4.8,0,4.8][Math.floor(Math.random()*3)],i.position.set(An()+i.userData.lane,1.3,-220),pt.add(i),Rr.push(i)}function Ln(i){Se("toast").textContent=i,Se("toast").classList.add("show"),setTimeout(()=>Se("toast").classList.remove("show"),1300)}const Db=[["overtakes","Überhole 10 Fahrzeuge",10,180],["jumps","Springe über 3 Fahrzeuge",3,220],["nearMisses","Schaffe 5 Near Misses",5,200],["coins","Sammle 5 Coins",5,250],["distance","Fahre 5 km",5e3,300]];function Gm(){Tm(),Se("missionList").innerHTML=Db.map(([i,e,t,n])=>{const s=Math.min(t,Rn[i]||0),r=s>=t;return`<div class="mission"><div><b>${e}</b><small>${s}/${t} · ${n} CR</small></div><div class="mission-track"><i style="width:${s/t*100}%"></i></div><strong>${r?"✓":"IN ARBEIT"}</strong></div>`}).join("")}function Vm(){const i=$h(),e=Je.get("dailyClaimed",""),t=Number(Je.get("dailyStreak",0))||0,n=Se("claimDaily"),s=e===i;Se("dailyText").textContent=s?"Deine Tagesbelohnung wurde bereits abgeholt. Komm morgen wieder!":`Tag ${t+1} · Deine nächste Belohnung: ${250+Math.min(t,6)*100} Credits.`,n.disabled=s,n.textContent=s?"BEREITS ABGEHOLT":"BELOHNUNG ABHOLEN",n.setAttribute("aria-disabled",String(s))}Se("claimDaily").addEventListener("click",()=>{const i=Se("claimDaily");if(i.disabled)return;const e=$h();if(Je.get("dailyClaimed","")===e){Vm();return}const t=Je.get("dailyLastDay","");let n=Number(Je.get("dailyStreak",0))||0;const s=new Date;s.setDate(s.getDate()-1);const r=`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;n=t===r?n%7+1:1;const o=250+(n-1)*100;zt+=o,Se("coins").textContent=zt,Se("wallet").textContent=zt,Se("dailyText").textContent=`GESCHAFFT! Du hast ${o} Credits erhalten. Komm morgen wieder!`,i.disabled=!0,i.textContent="BELOHNUNG ABGEHOLT ✓";try{Je.set("credits",zt),Je.set("dailyStreak",n),Je.set("dailyLastDay",e),Je.set("dailyClaimed",e)}catch(a){console.warn("Daily Reward konnte nicht dauerhaft gespeichert werden:",a),Ln("Belohnung gutgeschrieben – Speicherung im Browser blockiert")}Ln("DAILY REWARD  +"+o+" CREDITS")});const qo=hb({renderer:Yt,cars:Vn,loadCarModel:Kh,db:Je,getUpgrade:fb,message:Ln,sfx:Qt,getLevels:i=>Object.assign({},$o[i]||{}),setLevels:(i,e)=>{$o[i]=Object.assign({},e),pb()},credits:()=>zt,spend:i=>zt<i?!1:(zt-=i,Je.set("credits",zt),Se("coins").textContent=zt,Se("wallet").textContent=zt,!0),isOwned:i=>$l.includes(i),buyCar:i=>zt<Vn[i][2]?!1:(zt-=Vn[i][2],$l.push(i),Je.set("credits",zt),Je.set("owned",$l),Se("coins").textContent=zt,Se("wallet").textContent=zt,!0),chosen:()=>on,choose:i=>{on=i,Je.set("chosen",i),Vc(i),Se("carname").textContent=Vn[i][0]},onStyleChanged:(i,e)=>{i===on&&Tr(Dt,e)},onClose:()=>ta(!1)});function ta(i,e="garage"){qo.setOpen(i,e),Se("garageScreen").classList.add("hidden"),Se("menu").classList.toggle("hidden",i),Se("carname").textContent=Vn[on][0]}Se("garage").onclick=()=>ta(!0,"garage");Se("shop").onclick=()=>ta(!0,"shop");Se("chipCar").onclick=()=>ta(!0,"garage");Se("chipMap").onclick=()=>gi.classList.remove("hidden");document.querySelectorAll(".screen section > .x").forEach(i=>i.textContent="← ZURÜCK");Se("closeGarage").onclick=()=>ta(!1);function Wm(){!tn||Xo>0||vi>0||Ns>0||(Ns=17.5,Xo=1.2,Io=0,Qt.jump(),Ln("JUMP!"))}function Xm(){Vh(),Qt.start(),hi=0,li=0,Gn=100,mr=100,Cr=0,ac=0,vr=1,yc=0,No=0,Rn.distance=Rn.distance||0,vi=0,Ns=0,Xo=0,Io=0,Dt.position.y=0,$n.forEach(i=>pt.remove(i)),$n=[],Zt.mode==="daily"?db():qh(),qn.reset(),Zt.start(),Se("results").classList.add("hidden"),Zt.mode==="pursuit"&&qn.setStartHeat(56),Rr.forEach(i=>pt.remove(i)),Rr=[],tn=!0,Se("menu").classList.add("hidden"),Se("garageScreen").classList.add("hidden"),document.body.classList.remove("garage-3d"),Hm.setOpen(!1)}Se("start").onclick=Xm;function $m(){Se("mute").textContent=Fs?"🔇":"🔊",Se("mute").title=Fs?"Sound aus":"Sound an"}Se("mute").onclick=()=>{Fs=!Fs,Je.set("soundMuted",Fs),pm(Fs),Vh(),$m()};$m();document.addEventListener("visibilitychange",()=>rw(document.hidden));let Mr=Je.get("music",!0)!==!1;_m(Mr);document.addEventListener("pointerdown",i=>{Vh(),xm();const e=i.target.closest&&i.target.closest("button");e&&!e.closest(".controls")&&Qt.click()},!0);Se("pause").onclick=()=>{tn?(tn=!1,qh(),Se("menu").classList.remove("hidden")):Xm()};function Si(i){Wo=i}for(let[i,e]of[["left",-1],["right",1]])Se(i).onpointerdown=t=>{t.preventDefault(),Si(e)},Se(i).onpointerup=()=>Si(0),Se(i).onpointercancel=()=>Si(0);function jh(i,e,t){const n=Se(i);n.onpointerdown=r=>{r.preventDefault();try{n.setPointerCapture(r.pointerId)}catch{}e()};const s=()=>t();n.onpointerup=s,n.onpointercancel=s,n.onlostpointercapture=s,n.oncontextmenu=r=>r.preventDefault()}jh("boost",()=>{ki=!0},()=>{ki=!1});jh("left",()=>Si(-1),()=>Si(0));jh("right",()=>Si(1),()=>Si(0));addEventListener("keydown",i=>{(i.key==="ArrowDown"||i.key==="s"||i.key==="S")&&(Mc=!0),["ArrowLeft","a","A"].includes(i.key)&&Si(-1),["ArrowRight","d","D"].includes(i.key)&&Si(1),i.key==="Shift"&&(ki=!0),i.code==="Space"&&(i.preventDefault(),Wm())});Se("jump").onpointerdown=i=>{i.preventDefault(),Wm()};Se("jump").oncontextmenu=i=>i.preventDefault();document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("selectstart",i=>i.preventDefault());addEventListener("keyup",i=>{(i.key==="ArrowDown"||i.key==="s"||i.key==="S")&&(Mc=!1),["ArrowLeft","ArrowRight","a","A","d","D"].includes(i.key)&&Si(0),i.key==="Shift"&&(ki=!1)});Se("settings").onclick=()=>{Se("settingsScreen").classList.remove("hidden"),Se("menu").classList.add("hidden")};Se("closeSettings").onclick=()=>{Se("settingsScreen").classList.add("hidden"),Se("menu").classList.remove("hidden")};function qm(){Se("tiltMode").classList.toggle("active",Us==="tilt"),Se("touchMode").classList.toggle("active",Us==="touch"),document.body.classList.toggle("ctl-tilt",Us==="tilt"),Se("controlHint").textContent=Us==="tilt"?"Neige dein Handy nach links oder rechts.":"Benutze die Links- und Rechtstasten zum Lenken."}function Ym(i){Us=i,Je.set("controlMode",i),Do=null,Wo=0,qm(),i==="tilt"&&tn&&Zm()}function Km(i){const e=In[wn],t=In[i];wn=i,Yt.setPixelRatio(Yh()),Zh(),(e.shadow>0!=t.shadow>0||e.shadow!==t.shadow)&&(Yt.shadowMap.enabled=t.shadow>0,Sn.castShadow=t.shadow>0,t.shadow>0&&(Sn.shadow.mapSize.set(t.shadow,t.shadow),Sn.shadow.map&&(Sn.shadow.map.dispose(),Sn.shadow.map=null)),pt.traverse(s=>{const r=s.material;r&&(Array.isArray(r)?r:[r]).forEach(o=>o.needsUpdate=!0)})),qn.setSpotlight(t.spot)}function na(){document.querySelectorAll("[data-gfx]").forEach(i=>i.classList.toggle("active",i.dataset.gfx===ei)),Se("gfxHint").textContent=(ei==="auto"?"Automatisch – aktuell ":"Feste Stufe: ")+In[wn].name+(In[wn].aa?"":" · ohne Kantenglättung")+". Kantenglättung ändert sich erst nach Neustart.",Se("fpsToggle").textContent="FPS-ANZEIGE: "+(Lr?"AN":"AUS"),Se("musicToggle").textContent="MUSIK: "+(Mr?"AN":"AUS"),Se("fps").classList.toggle("hidden",!Lr)}let Lr=!!Je.get("showFps",!1);document.querySelectorAll("[data-gfx]").forEach(i=>i.onclick=()=>{ei=i.dataset.gfx,Je.set("gfx",ei),Km(ei==="auto"?Je.get("gfxAuto","high")||"high":ei),na()});Se("fpsToggle").onclick=()=>{Lr=!Lr,Je.set("showFps",Lr),na()};Se("musicToggle").onclick=()=>{Mr=!Mr,Je.set("music",Mr),_m(Mr),xm(),na()};na();qn.setSpotlight(In[wn].spot);document.querySelectorAll("[data-mode]").forEach(i=>i.onclick=()=>Zt.setMode(i.dataset.mode));Zt.renderModes();function Wc(){document.querySelectorAll("[data-weather]").forEach(i=>i.classList.toggle("active",i.dataset.weather===Vs.weather))}document.querySelectorAll("[data-weather]").forEach(i=>i.onclick=()=>{Vs.setWeather(i.dataset.weather),Je.set("weather",i.dataset.weather),Wc()});Vs.setWeather(_r[Je.get("weather","day")]?Je.get("weather","day"):"day");Wc();const Nb={ed864167:{credits:1e6}},Ub=i=>{let e=2166136261;for(const t of i)e^=t.charCodeAt(0),e=Math.imul(e,16777619)>>>0;return e.toString(16)};function jm(){const i=Se("codeInput"),e=(i.value||"").trim().toLowerCase().replace(/\s+/g,"");if(!e)return;const t=Ub(e),n=Nb[t],s=Je.get("redeemedCodes",{});if(!n){Se("codeHint").textContent="❌ Ungültiger Code",Qt.warning?.();return}if(s[t]){Se("codeHint").textContent="⚠ Dieser Code wurde schon eingelöst";return}s[t]=Date.now(),Je.set("redeemedCodes",s),zt+=n.credits,Je.set("credits",zt),Se("coins").textContent=zt,Se("wallet").textContent=zt,i.value="";const r="🎁 CODE EINGELÖST: +"+n.credits.toLocaleString("de-DE")+" CREDITS";Se("codeHint").textContent="✓ "+r.slice(3),Ln(r),Qt.reward?.(3)}Se("codeRedeem").onclick=jm;Se("codeInput").addEventListener("keydown",i=>{i.stopPropagation(),i.key==="Enter"&&(i.preventDefault(),jm())});Se("codeInput").addEventListener("keyup",i=>i.stopPropagation());Se("trophies").onclick=()=>{Zt.renderTrophies(),Se("trophyScreen").classList.remove("hidden")};Se("closeTrophies").onclick=()=>Se("trophyScreen").classList.add("hidden");const Xt={frames:0,time:0,value:60,raceTime:0,checked:!1};function Ob(i){if(Xt.frames++,Xt.time+=i,Xt.time>=.5&&(Xt.value=Xt.frames/Xt.time,Xt.frames=0,Xt.time=0,Lr&&(Se("fps").textContent=Math.round(Xt.value)+" FPS · "+In[wn].name),tn&&ei==="auto"&&(Xt.raceTime+=.5,Xt.raceTime>=4&&Xt.raceTime<=12&&(Xt.samples=(Xt.samples||[]).concat(Xt.value)),Xt.raceTime>12&&!Xt.checked))){Xt.checked=!0;const e=(Xt.samples||[]).sort((n,s)=>n-s),t=e[Math.floor(e.length/2)]||60;if(t<42&&wn!=="low"){const n=wn==="high"?"mid":"low";Je.set("gfxAuto",n),Km(n),na(),Ln("Grafik automatisch auf "+In[n].name+" gesenkt ("+Math.round(t)+" FPS)")}Xt.samples=[],Xt.raceTime=0,Xt.checked=!1}}Se("tiltMode").onclick=()=>Ym("tilt");Se("touchMode").onclick=()=>Ym("touch");Se("calibrate").onclick=()=>{Do=null,Ln("Neigung wird neu kalibriert")};qm();function lp(){Zd||(Zd=!0,addEventListener("deviceorientation",i=>{if(Us==="tilt"&&i.gamma!==null&&i.gamma!==void 0){Do===null&&(Do=i.gamma);let e=(i.gamma-Do)/22;Wo=Math.abs(e)>.1?dt.clamp(e,-1,1):0}}))}function Zm(){if(Us==="tilt")try{typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"?DeviceOrientationEvent.requestPermission().then(i=>{i==="granted"?lp():Ln("Neigungszugriff nicht erlaubt")}).catch(()=>Ln("Neigungssteuerung nicht verfügbar")):lp()}catch{Ln("Neigungssteuerung nicht verfügbar")}}Se("start").addEventListener("click",Zm);function up(i){Gn=Math.min(100,Gn+i+yo().nitroCharge)}function yr(i,e){qn.notify(e),yc++,No=3.2,vr=Math.min(5,1+Math.floor(yc/3));const t=Math.round(i*vr);Zt.event(e,t),e.startsWith("COIN")?Qt.coin():e.includes("AIR PASS")?Qt.airPass():e.startsWith("ESCAPED")?Qt.escaped():e.startsWith("OVERTAKE")||Qt.reward(vr),zt+=t,Je.set("credits",zt),Se("coins").textContent=zt,Se("wallet").textContent=zt,Ln(e+" · "+vr+"X  +"+t),e.startsWith("OVERTAKE")&&Rn.overtakes++,e.startsWith("AIR PASS")&&Rn.jumps++,e.startsWith("NEAR MISS")&&Rn.nearMisses++,e.startsWith("COIN")&&Rn.coins++,Je.set("missionState",Rn)}function Jm(i){requestAnimationFrame(Jm),Ob(Math.min((i-ql)/1e3,.25));let e=Math.min((i-ql)/1e3,.04);if(ql=i,tn){let t=ki&&Gn>0;ho=dt.smoothstep(Cr,0,40);const n=yo(),s=Zt.speedFactor,r=Mc&&Zt.allowBrake;li=dt.lerp(li,r?Math.max(45,n.brake):t?n.boost*(s??.7+.3*ho):n.cruise*(s??.55+.45*ho),e*(r?3.8:n.accel)),t&&(Gn=Math.max(0,Gn-n.nitroDrain*e)),Mi=dt.clamp(Mi+Wo*e*n.steer,-5.6,5.6),Dt.position.x=An(Dt.position.z)+Mi,Xo=Math.max(0,Xo-e),(vi>0||Ns>0)&&(Ns-=48*e,vi+=Ns*e,vi<=0&&(vi=0,Ns=0,Io=0,Qt.land())),Dt.position.y=vi,Dt.rotation.z=dt.lerp(Dt.rotation.z,-Wo*.09,e*5);let o=li/3.6*e;hh(Dt,o),Cr+=e,ac+=e,Yl+=e,hi+=o*.6*Zt.scoreMult*Zt.distScore,Rn.distance+=o,Kl+=e,Kl>2&&(Kl=0,Je.set("missionState",Rn)),No>0&&(No-=e,No<=0&&(yc=0,vr=1)),Dm.forEach(c=>{c.position.z+=o,c.position.z>18&&(c.position.z-=665),c.position.x=An(c.position.z)+c.userData.offset}),Wi.forEach(c=>{c.position.z+=o,c.position.z>28&&(c.position.z-=665)}),Ar&&DS(Ar,o),as&&BS(as,o),$n.forEach((c,l)=>{if(hh(c,Math.abs(c.userData.v/3.6)*e),c.userData.aiTimer-=e,c.userData.aiTimer<=0&&(c.userData.aiTimer=2.2+Math.random()*3.2,c.userData.behavior==="lane-changer"||c.userData.behavior==="oncoming"&&c.userData.laneChanger&&c.position.z<Dt.position.z-70)){const h=[-4.8,0,4.8].filter(d=>d!==c.userData.lane),u=h[Math.floor(Math.random()*h.length)];$n.some(d=>d!==c&&Math.abs(d.position.z-c.position.z)<17&&Math.abs(d.userData.lane-u)<.5)||(c.userData.targetLane=u)}if(c.userData.lane=dt.lerp(c.userData.lane,c.userData.targetLane,e*(c.userData.behavior==="oncoming"?1:.48)),c.userData.behavior!=="oncoming"){const h=$n.find(u=>u!==c&&u.userData.behavior!=="oncoming"&&u.position.z<c.position.z&&c.position.z-u.position.z<13&&Math.abs(u.userData.lane-c.userData.lane)<1.6);h&&h.userData.v<c.userData.v&&(c.userData.v=h.userData.v)}c.position.z+=(li/3.6-c.userData.v/3.6)*e*zm,c.position.x=An(c.position.z)+c.userData.lane,c.position.z>Dt.position.z+3&&!c.userData.overtaken&&li>c.userData.v&&(c.userData.overtaken=!0,Qt.passBy(Math.sign(c.position.x-Dt.position.x)),yr(100,"OVERTAKE +100")),c.position.z>18?(pt.remove(c),$n.splice(l,1),hi+=30):c.position.z<-330&&(pt.remove(c),$n.splice(l,1))});const a=Math.max(.38,1.15-Cr*.0025)*(Zt.speedFactor?1:1+.45*(1-ho))*Zt.trafficFactor;ac>a&&qn.allowTrafficSpawn()&&(ac=0,Pb()),Yl>2.6&&(Yl=0,Ib()),Rr.forEach((c,l)=>{c.position.z+=o,c.position.x=An(c.position.z)+c.userData.lane,c.rotation.z+=e*2,Math.abs(c.position.x-An(c.position.z)-Mi)<1.35&&Math.abs(c.position.z-Dt.position.z)<2?(yr(200,"COIN +200"),pt.remove(c),Rr.splice(l,1)):c.position.z>18&&(pt.remove(c),Rr.splice(l,1))});for(let c of $n){let l=Math.abs(c.position.x-An(c.position.z)-Mi),h=Math.abs(c.position.z-Dt.position.z);if(l>=2.3&&l<3.8&&h<3&&!c.userData.nearMiss&&(c.userData.nearMiss=!0,Qt.nearMiss(Math.sign(c.position.x-Dt.position.x)),up(12),yr(150,"NEAR MISS +150")),l<2.3&&h<3){if(vi>1.65&&!c.userData.jumped&&Io<1){c.userData.jumped=!0,Io++,up(22),yr(300,"AIR PASS +300");continue}if(vi>1.65&&c.userData.jumped)continue;Zl("RACE<br><em>OVER.</em>","Unfall");break}}Se("score").textContent=Math.floor(hi),Se("speed").textContent=Math.floor(li),mr=dt.lerp(mr,Gn,1-Math.exp(-4.5*e)),Math.abs(mr-Gn)<.08&&(mr=Gn),Se("nitrobar").style.width=mr+"%"}if(tn||(Dt.rotation.y=Math.sin(i*42e-5)*.075),!Hm.update(e,Mn,Dt)){const t=dt.clamp((1.05-Mn.aspect)/.6,0,1),n=qn.cameraFocus,s=n*n*(3-2*n)*(1-t);Mn.fov=dt.lerp(Mn.fov,(tn&&ki&&Gn>0?67:58)+s*6+t*15,e*2.8),Mn.updateProjectionMatrix(),Mn.position.x=dt.lerp(Mn.position.x,An()+Mi*.25*(1-t*.6),e*2.5),Mn.position.y=8.4+t*4.4+s*4.1,Mn.position.z=18+t*10.5+s*5,Mn.lookAt(An()+Mi*.16*(1-t*.6),1.15-s*1.15,-17+s*11)}iw(Dt,tn&&ki&&Gn>0,e,i/1e3),Wh(tn?qn.stars>=3?2:1:0),Vs.update(e,{move:tn?li/3.6*e:0,player:Dt,cars:[Dt,...$n,...qn._debug.cops,...qn._debug.blocks.flatMap(t=>t.cars)],time:i/1e3}),lw({speed:li,topSpeed:yo().boost,boost:tn&&ki&&Gn>0,running:tn,electric:on===5,profile:aw[on],profileKey:"car"+on});{if(tn){const n=Zt.tick(e,{velocity:li,topSpeed:yo().cruise,braking:Mc,stars:qn.stars,score:hi});n&&Zl(n.end.title,n.end.text)}const t=qn.update(e,{camera:Mn,playing:tn,velocity:li,boostOn:tn&&ki&&Gn>0,playerLaneX:Mi,jumpHeight:vi,traffic:$n,cruise:yo().cruise*(Zt.speedFactor??.55+.45*ho),time:i/1e3});t&&Zl(t.title,t.text)}qo.open?qo.render(e):Yt.render(pt,Mn)}requestAnimationFrame(Jm);function Zh(){const i=window.innerWidth,e=window.innerHeight;Mn.aspect=i/e,Mn.updateProjectionMatrix(),Yt.setSize(i,e,!1),Yt.setPixelRatio(Yh()),Yt.domElement.style.width="100vw",Yt.domElement.style.height="100vh",typeof qo<"u"&&qo.resize()}addEventListener("resize",Zh);Zh();Se("carname").textContent=Vn[on][0];
