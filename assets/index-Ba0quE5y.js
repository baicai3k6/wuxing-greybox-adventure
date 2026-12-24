(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oa="172",Wl=0,Ua=1,Xl=2,jo=1,Ko=2,fn=3,Rn=0,Dt=1,dt=2,An=0,di=1,Na=2,Fa=3,Ba=4,Zl=5,kn=100,ql=101,Yl=102,$l=103,jl=104,Kl=200,Jl=201,Ql=202,ec=203,Mr=204,Sr=205,tc=206,nc=207,ic=208,sc=209,rc=210,ac=211,oc=212,lc=213,cc=214,Er=0,wr=1,br=2,mi=3,Tr=4,Ar=5,Cr=6,Rr=7,Jo=0,hc=1,uc=2,Cn=0,dc=1,fc=2,pc=3,mc=4,gc=5,_c=6,vc=7,Qo=300,gi=301,_i=302,Pr=303,Dr=304,Fs=306,Wi=1e3,Gn=1001,Lr=1002,zt=1003,xc=1004,Qi=1005,en=1006,ks=1007,Vn=1008,_n=1009,el=1010,tl=1011,Xi=1012,la=1013,Wn=1014,tn=1015,qi=1016,ca=1017,ha=1018,vi=1020,nl=35902,il=1021,sl=1022,jt=1023,rl=1024,al=1025,fi=1026,xi=1027,ua=1028,da=1029,ol=1030,fa=1031,pa=1033,ws=33776,bs=33777,Ts=33778,As=33779,Ir=35840,Ur=35841,Nr=35842,Fr=35843,Br=36196,zr=37492,Or=37496,kr=37808,Hr=37809,Gr=37810,Vr=37811,Wr=37812,Xr=37813,Zr=37814,qr=37815,Yr=37816,$r=37817,jr=37818,Kr=37819,Jr=37820,Qr=37821,Cs=36492,ea=36494,ta=36495,ll=36283,na=36284,ia=36285,sa=36286,yc=3200,Mc=3201,cl=0,Sc=1,Tn="",Vt="srgb",yi="srgb-linear",Ps="linear",Ke="srgb",Yn=7680,za=519,Ec=512,wc=513,bc=514,hl=515,Tc=516,Ac=517,Cc=518,Rc=519,Oa=35044,ka="300 es",pn=2e3,Ds=2001;class Ei{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ha=1234567;const ki=Math.PI/180,Zi=180/Math.PI;function wi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mt[s&255]+Mt[s>>8&255]+Mt[s>>16&255]+Mt[s>>24&255]+"-"+Mt[e&255]+Mt[e>>8&255]+"-"+Mt[e>>16&15|64]+Mt[e>>24&255]+"-"+Mt[t&63|128]+Mt[t>>8&255]+"-"+Mt[t>>16&255]+Mt[t>>24&255]+Mt[n&255]+Mt[n>>8&255]+Mt[n>>16&255]+Mt[n>>24&255]).toLowerCase()}function Ne(s,e,t){return Math.max(e,Math.min(t,s))}function ma(s,e){return(s%e+e)%e}function Pc(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Dc(s,e,t){return s!==e?(t-s)/(e-s):0}function Hi(s,e,t){return(1-t)*s+t*e}function Lc(s,e,t,n){return Hi(s,e,1-Math.exp(-t*n))}function Ic(s,e=1){return e-Math.abs(ma(s,e*2)-e)}function Uc(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Nc(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Fc(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Bc(s,e){return s+Math.random()*(e-s)}function zc(s){return s*(.5-Math.random())}function Oc(s){s!==void 0&&(Ha=s);let e=Ha+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kc(s){return s*ki}function Hc(s){return s*Zi}function Gc(s){return(s&s-1)===0&&s!==0}function Vc(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xc(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+n)/2),d=a((e+n)/2),c=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*d,l*c,l*f,o*h);break;case"YZY":s.set(l*f,o*d,l*c,o*h);break;case"ZXZ":s.set(l*c,l*f,o*d,o*h);break;case"XZX":s.set(o*d,l*g,l*u,o*h);break;case"YXY":s.set(l*u,o*d,l*g,o*h);break;case"ZYZ":s.set(l*g,l*u,o*d,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ci(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Tt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const nn={DEG2RAD:ki,RAD2DEG:Zi,generateUUID:wi,clamp:Ne,euclideanModulo:ma,mapLinear:Pc,inverseLerp:Dc,lerp:Hi,damp:Lc,pingpong:Ic,smoothstep:Uc,smootherstep:Nc,randInt:Fc,randFloat:Bc,randFloatSpread:zc,seededRandom:Oc,degToRad:kc,radToDeg:Hc,isPowerOfTwo:Gc,ceilPowerOfTwo:Vc,floorPowerOfTwo:Wc,setQuaternionFromProperEuler:Xc,normalize:Tt,denormalize:ci};class ue{constructor(e=0,t=0){ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ne(this.x,e.x,t.x),this.y=Ne(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ne(this.x,e,t),this.y=Ne(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ne(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class De{constructor(e,t,n,i,r,a,o,l,h){De.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,h)}set(e,t,n,i,r,a,o,l,h){const d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],d=n[4],c=n[7],f=n[2],u=n[5],g=n[8],v=i[0],p=i[3],m=i[6],w=i[1],S=i[4],y=i[7],A=i[2],C=i[5],T=i[8];return r[0]=a*v+o*w+l*A,r[3]=a*p+o*S+l*C,r[6]=a*m+o*y+l*T,r[1]=h*v+d*w+c*A,r[4]=h*p+d*S+c*C,r[7]=h*m+d*y+c*T,r[2]=f*v+u*w+g*A,r[5]=f*p+u*S+g*C,r[8]=f*m+u*y+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],d=e[8];return t*a*d-t*o*h-n*r*d+n*o*l+i*r*h-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],d=e[8],c=d*a-o*h,f=o*l-d*r,u=h*r-a*l,g=t*c+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=c*v,e[1]=(i*h-d*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(d*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=u*v,e[7]=(n*l-h*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-i*h,i*l,-i*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Hs.makeScale(e,t)),this}rotate(e){return this.premultiply(Hs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hs=new De;function ul(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ls(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zc(){const s=Ls("canvas");return s.style.display="block",s}const Ga={};function hi(s){s in Ga||(Ga[s]=!0,console.warn(s))}function qc(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Yc(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $c(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Va=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wa=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jc(){const s={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ke&&(i.r=gn(i.r),i.g=gn(i.g),i.b=gn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ke&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Tn?Ps:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yi]:{primaries:e,whitePoint:n,transfer:Ps,toXYZ:Va,fromXYZ:Wa,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Ke,toXYZ:Va,fromXYZ:Wa,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),s}const Ze=jc();function gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function pi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let $n;class Kc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$n===void 0&&($n=Ls("canvas")),$n.width=e.width,$n.height=e.height;const n=$n.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$n}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ls("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=gn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gn(t[n]/255)*255):t[n]=gn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jc=0;class dl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Gs(i[a].image)):r.push(Gs(i[a]))}else r=Gs(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Gs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Kc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qc=0;class Et extends Ei{constructor(e=Et.DEFAULT_IMAGE,t=Et.DEFAULT_MAPPING,n=Gn,i=Gn,r=en,a=Vn,o=jt,l=_n,h=Et.DEFAULT_ANISOTROPY,d=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=wi(),this.name="",this.source=new dl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=Qo;Et.DEFAULT_ANISOTROPY=1;class Je{constructor(e=0,t=0,n=0,i=1){Je.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,h=l[0],d=l[4],c=l[8],f=l[1],u=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(d-f)<.01&&Math.abs(c-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(c+v)<.1&&Math.abs(g+p)<.1&&Math.abs(h+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(h+1)/2,y=(u+1)/2,A=(m+1)/2,C=(d+f)/4,T=(c+v)/4,P=(g+p)/4;return S>y&&S>A?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=C/n,r=T/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=C/i,r=P/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=T/r,i=P/r),this.set(n,i,r,t),this}let w=Math.sqrt((p-g)*(p-g)+(c-v)*(c-v)+(f-d)*(f-d));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(c-v)/w,this.z=(f-d)/w,this.w=Math.acos((h+u+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ne(this.x,e.x,t.x),this.y=Ne(this.y,e.y,t.y),this.z=Ne(this.z,e.z,t.z),this.w=Ne(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ne(this.x,e,t),this.y=Ne(this.y,e,t),this.z=Ne(this.z,e,t),this.w=Ne(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class eh extends Ei{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Et(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new dl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends eh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class fl extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class th extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],h=n[i+1],d=n[i+2],c=n[i+3];const f=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=d,e[t+3]=c;return}if(o===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=v;return}if(c!==v||l!==f||h!==u||d!==g){let p=1-o;const m=l*f+h*u+d*g+c*v,w=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const A=Math.sqrt(S),C=Math.atan2(A,m*w);p=Math.sin(p*C)/A,o=Math.sin(o*C)/A}const y=o*w;if(l=l*p+f*y,h=h*p+u*y,d=d*p+g*y,c=c*p+v*y,p===1-o){const A=1/Math.sqrt(l*l+h*h+d*d+c*c);l*=A,h*=A,d*=A,c*=A}}e[t]=l,e[t+1]=h,e[t+2]=d,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],h=n[i+2],d=n[i+3],c=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+d*c+l*u-h*f,e[t+1]=l*g+d*f+h*c-o*u,e[t+2]=h*g+d*u+o*f-l*c,e[t+3]=d*g-o*c-l*f-h*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),d=o(i/2),c=o(r/2),f=l(n/2),u=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*d*c+h*u*g,this._y=h*u*c-f*d*g,this._z=h*d*g+f*u*c,this._w=h*d*c-f*u*g;break;case"YXZ":this._x=f*d*c+h*u*g,this._y=h*u*c-f*d*g,this._z=h*d*g-f*u*c,this._w=h*d*c+f*u*g;break;case"ZXY":this._x=f*d*c-h*u*g,this._y=h*u*c+f*d*g,this._z=h*d*g+f*u*c,this._w=h*d*c-f*u*g;break;case"ZYX":this._x=f*d*c-h*u*g,this._y=h*u*c+f*d*g,this._z=h*d*g-f*u*c,this._w=h*d*c+f*u*g;break;case"YZX":this._x=f*d*c+h*u*g,this._y=h*u*c+f*d*g,this._z=h*d*g-f*u*c,this._w=h*d*c-f*u*g;break;case"XZY":this._x=f*d*c-h*u*g,this._y=h*u*c-f*d*g,this._z=h*d*g+f*u*c,this._w=h*d*c+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],d=t[6],c=t[10],f=n+o+c;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-h)*u,this._z=(a-i)*u}else if(n>o&&n>c){const u=2*Math.sqrt(1+n-o-c);this._w=(d-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+h)/u}else if(o>c){const u=2*Math.sqrt(1+o-n-c);this._w=(r-h)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+d)/u}else{const u=2*Math.sqrt(1+c-n-o);this._w=(a-i)/u,this._x=(r+h)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ne(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,d=t._w;return this._x=n*d+a*o+i*h-r*l,this._y=i*d+a*l+r*o-n*h,this._z=r*d+a*h+n*l-i*o,this._w=a*d-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}const h=Math.sqrt(l),d=Math.atan2(h,o),c=Math.sin((1-t)*d)/h,f=Math.sin(t*d)/h;return this._w=a*c+this._w*f,this._x=n*c+this._x*f,this._y=i*c+this._y*f,this._z=r*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xa.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*i-o*n),d=2*(o*t-r*i),c=2*(r*n-a*t);return this.x=t+l*h+a*c-o*d,this.y=n+l*d+o*h-r*c,this.z=i+l*c+r*d-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ne(this.x,e.x,t.x),this.y=Ne(this.y,e.y,t.y),this.z=Ne(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ne(this.x,e,t),this.y=Ne(this.y,e,t),this.z=Ne(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vs.copy(this).projectOnVector(e),this.sub(Vs)}reflect(e){return this.sub(Vs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ne(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vs=new L,Xa=new Yi;class Zn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zt):Zt.fromBufferAttribute(r,a),Zt.applyMatrix4(e.matrixWorld),this.expandByPoint(Zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),es.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),es.copy(n.boundingBox)),es.applyMatrix4(e.matrixWorld),this.union(es)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zt),Zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pi),ts.subVectors(this.max,Pi),jn.subVectors(e.a,Pi),Kn.subVectors(e.b,Pi),Jn.subVectors(e.c,Pi),vn.subVectors(Kn,jn),xn.subVectors(Jn,Kn),In.subVectors(jn,Jn);let t=[0,-vn.z,vn.y,0,-xn.z,xn.y,0,-In.z,In.y,vn.z,0,-vn.x,xn.z,0,-xn.x,In.z,0,-In.x,-vn.y,vn.x,0,-xn.y,xn.x,0,-In.y,In.x,0];return!Ws(t,jn,Kn,Jn,ts)||(t=[1,0,0,0,1,0,0,0,1],!Ws(t,jn,Kn,Jn,ts))?!1:(ns.crossVectors(vn,xn),t=[ns.x,ns.y,ns.z],Ws(t,jn,Kn,Jn,ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ln=[new L,new L,new L,new L,new L,new L,new L,new L],Zt=new L,es=new Zn,jn=new L,Kn=new L,Jn=new L,vn=new L,xn=new L,In=new L,Pi=new L,ts=new L,ns=new L,Un=new L;function Ws(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Un.fromArray(s,r);const o=i.x*Math.abs(Un.x)+i.y*Math.abs(Un.y)+i.z*Math.abs(Un.z),l=e.dot(Un),h=t.dot(Un),d=n.dot(Un);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>o)return!1}return!0}const nh=new Zn,Di=new L,Xs=new L;class bi{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):nh.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Di.subVectors(e,this.center);const t=Di.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Di,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Di.copy(e.center).add(Xs)),this.expandByPoint(Di.copy(e.center).sub(Xs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const cn=new L,Zs=new L,is=new L,yn=new L,qs=new L,ss=new L,Ys=new L;class ga{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cn.copy(this.origin).addScaledVector(this.direction,t),cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zs.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),yn.copy(this.origin).sub(Zs);const r=e.distanceTo(t)*.5,a=-this.direction.dot(is),o=yn.dot(this.direction),l=-yn.dot(is),h=yn.lengthSq(),d=Math.abs(1-a*a);let c,f,u,g;if(d>0)if(c=a*l-o,f=a*o-l,g=r*d,c>=0)if(f>=-g)if(f<=g){const v=1/d;c*=v,f*=v,u=c*(c+a*f+2*o)+f*(a*c+f+2*l)+h}else f=r,c=Math.max(0,-(a*f+o)),u=-c*c+f*(f+2*l)+h;else f=-r,c=Math.max(0,-(a*f+o)),u=-c*c+f*(f+2*l)+h;else f<=-g?(c=Math.max(0,-(-a*r+o)),f=c>0?-r:Math.min(Math.max(-r,-l),r),u=-c*c+f*(f+2*l)+h):f<=g?(c=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+h):(c=Math.max(0,-(a*r+o)),f=c>0?r:Math.min(Math.max(-r,-l),r),u=-c*c+f*(f+2*l)+h);else f=a>0?-r:r,c=Math.max(0,-(a*f+o)),u=-c*c+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),i&&i.copy(Zs).addScaledVector(is,f),u}intersectSphere(e,t){cn.subVectors(e.center,this.origin);const n=cn.dot(this.direction),i=cn.dot(cn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const h=1/this.direction.x,d=1/this.direction.y,c=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,i=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,i=(e.min.x-f.x)*h),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),c>=0?(o=(e.min.z-f.z)*c,l=(e.max.z-f.z)*c):(o=(e.max.z-f.z)*c,l=(e.min.z-f.z)*c),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,cn)!==null}intersectTriangle(e,t,n,i,r){qs.subVectors(t,e),ss.subVectors(n,e),Ys.crossVectors(qs,ss);let a=this.direction.dot(Ys),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yn.subVectors(this.origin,e);const l=o*this.direction.dot(ss.crossVectors(yn,ss));if(l<0)return null;const h=o*this.direction.dot(qs.cross(yn));if(h<0||l+h>a)return null;const d=-o*yn.dot(Ys);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,n,i,r,a,o,l,h,d,c,f,u,g,v,p){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,h,d,c,f,u,g,v,p)}set(e,t,n,i,r,a,o,l,h,d,c,f,u,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=d,m[10]=c,m[14]=f,m[3]=u,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Qn.setFromMatrixColumn(e,0).length(),r=1/Qn.setFromMatrixColumn(e,1).length(),a=1/Qn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),d=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const f=a*d,u=a*c,g=o*d,v=o*c;t[0]=l*d,t[4]=-l*c,t[8]=h,t[1]=u+g*h,t[5]=f-v*h,t[9]=-o*l,t[2]=v-f*h,t[6]=g+u*h,t[10]=a*l}else if(e.order==="YXZ"){const f=l*d,u=l*c,g=h*d,v=h*c;t[0]=f+v*o,t[4]=g*o-u,t[8]=a*h,t[1]=a*c,t[5]=a*d,t[9]=-o,t[2]=u*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*d,u=l*c,g=h*d,v=h*c;t[0]=f-v*o,t[4]=-a*c,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*d,t[9]=v-f*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*d,u=a*c,g=o*d,v=o*c;t[0]=l*d,t[4]=g*h-u,t[8]=f*h+v,t[1]=l*c,t[5]=v*h+f,t[9]=u*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,u=a*h,g=o*l,v=o*h;t[0]=l*d,t[4]=v-f*c,t[8]=g*c+u,t[1]=c,t[5]=a*d,t[9]=-o*d,t[2]=-h*d,t[6]=u*c+g,t[10]=f-v*c}else if(e.order==="XZY"){const f=a*l,u=a*h,g=o*l,v=o*h;t[0]=l*d,t[4]=-c,t[8]=h*d,t[1]=f*c+v,t[5]=a*d,t[9]=u*c-g,t[2]=g*c-u,t[6]=o*d,t[10]=v*c+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ih,e,sh)}lookAt(e,t,n){const i=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Mn.crossVectors(n,Ut),Mn.lengthSq()===0&&(Math.abs(n.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Mn.crossVectors(n,Ut)),Mn.normalize(),rs.crossVectors(Ut,Mn),i[0]=Mn.x,i[4]=rs.x,i[8]=Ut.x,i[1]=Mn.y,i[5]=rs.y,i[9]=Ut.y,i[2]=Mn.z,i[6]=rs.z,i[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],d=n[1],c=n[5],f=n[9],u=n[13],g=n[2],v=n[6],p=n[10],m=n[14],w=n[3],S=n[7],y=n[11],A=n[15],C=i[0],T=i[4],P=i[8],x=i[12],_=i[1],b=i[5],N=i[9],D=i[13],G=i[2],z=i[6],V=i[10],j=i[14],W=i[3],se=i[7],de=i[11],ye=i[15];return r[0]=a*C+o*_+l*G+h*W,r[4]=a*T+o*b+l*z+h*se,r[8]=a*P+o*N+l*V+h*de,r[12]=a*x+o*D+l*j+h*ye,r[1]=d*C+c*_+f*G+u*W,r[5]=d*T+c*b+f*z+u*se,r[9]=d*P+c*N+f*V+u*de,r[13]=d*x+c*D+f*j+u*ye,r[2]=g*C+v*_+p*G+m*W,r[6]=g*T+v*b+p*z+m*se,r[10]=g*P+v*N+p*V+m*de,r[14]=g*x+v*D+p*j+m*ye,r[3]=w*C+S*_+y*G+A*W,r[7]=w*T+S*b+y*z+A*se,r[11]=w*P+S*N+y*V+A*de,r[15]=w*x+S*D+y*j+A*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],d=e[2],c=e[6],f=e[10],u=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+r*l*c-i*h*c-r*o*f+n*h*f+i*o*u-n*l*u)+v*(+t*l*u-t*h*f+r*a*f-i*a*u+i*h*d-r*l*d)+p*(+t*h*c-t*o*u-r*a*c+n*a*u+r*o*d-n*h*d)+m*(-i*o*d-t*l*c+t*o*f+i*a*c-n*a*f+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],d=e[8],c=e[9],f=e[10],u=e[11],g=e[12],v=e[13],p=e[14],m=e[15],w=c*p*h-v*f*h+v*l*u-o*p*u-c*l*m+o*f*m,S=g*f*h-d*p*h-g*l*u+a*p*u+d*l*m-a*f*m,y=d*v*h-g*c*h+g*o*u-a*v*u-d*o*m+a*c*m,A=g*c*l-d*v*l-g*o*f+a*v*f+d*o*p-a*c*p,C=t*w+n*S+i*y+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/C;return e[0]=w*T,e[1]=(v*f*r-c*p*r-v*i*u+n*p*u+c*i*m-n*f*m)*T,e[2]=(o*p*r-v*l*r+v*i*h-n*p*h-o*i*m+n*l*m)*T,e[3]=(c*l*r-o*f*r-c*i*h+n*f*h+o*i*u-n*l*u)*T,e[4]=S*T,e[5]=(d*p*r-g*f*r+g*i*u-t*p*u-d*i*m+t*f*m)*T,e[6]=(g*l*r-a*p*r-g*i*h+t*p*h+a*i*m-t*l*m)*T,e[7]=(a*f*r-d*l*r+d*i*h-t*f*h-a*i*u+t*l*u)*T,e[8]=y*T,e[9]=(g*c*r-d*v*r-g*n*u+t*v*u+d*n*m-t*c*m)*T,e[10]=(a*v*r-g*o*r+g*n*h-t*v*h-a*n*m+t*o*m)*T,e[11]=(d*o*r-a*c*r-d*n*h+t*c*h+a*n*u-t*o*u)*T,e[12]=A*T,e[13]=(d*v*i-g*c*i+g*n*f-t*v*f-d*n*p+t*c*p)*T,e[14]=(g*o*i-a*v*i-g*n*l+t*v*l+a*n*p-t*o*p)*T,e[15]=(a*c*i-d*o*i+d*n*l-t*c*l-a*n*f+t*o*f)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,d=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,d*o+n,d*l-i*a,0,h*l-i*o,d*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,d=a+a,c=o+o,f=r*h,u=r*d,g=r*c,v=a*d,p=a*c,m=o*c,w=l*h,S=l*d,y=l*c,A=n.x,C=n.y,T=n.z;return i[0]=(1-(v+m))*A,i[1]=(u+y)*A,i[2]=(g-S)*A,i[3]=0,i[4]=(u-y)*C,i[5]=(1-(f+m))*C,i[6]=(p+w)*C,i[7]=0,i[8]=(g+S)*T,i[9]=(p-w)*T,i[10]=(1-(f+v))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Qn.set(i[0],i[1],i[2]).length();const a=Qn.set(i[4],i[5],i[6]).length(),o=Qn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],qt.copy(this);const h=1/r,d=1/a,c=1/o;return qt.elements[0]*=h,qt.elements[1]*=h,qt.elements[2]*=h,qt.elements[4]*=d,qt.elements[5]*=d,qt.elements[6]*=d,qt.elements[8]*=c,qt.elements[9]*=c,qt.elements[10]*=c,t.setFromRotationMatrix(qt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=pn){const l=this.elements,h=2*r/(t-e),d=2*r/(n-i),c=(t+e)/(t-e),f=(n+i)/(n-i);let u,g;if(o===pn)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ds)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=pn){const l=this.elements,h=1/(t-e),d=1/(n-i),c=1/(a-r),f=(t+e)*h,u=(n+i)*d;let g,v;if(o===pn)g=(a+r)*c,v=-2*c;else if(o===Ds)g=r*c,v=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Qn=new L,qt=new je,ih=new L(0,0,0),sh=new L(1,1,1),Mn=new L,rs=new L,Ut=new L,Za=new je,qa=new Yi;class sn{constructor(e=0,t=0,n=0,i=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],d=i[9],c=i[2],f=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Za.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Za,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qa.setFromEuler(this),this.setFromQuaternion(qa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class _a{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rh=0;const Ya=new L,ei=new Yi,hn=new je,as=new L,Li=new L,ah=new L,oh=new Yi,$a=new L(1,0,0),ja=new L(0,1,0),Ka=new L(0,0,1),Ja={type:"added"},lh={type:"removed"},ti={type:"childadded",child:null},$s={type:"childremoved",child:null};class ft extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ft.DEFAULT_UP.clone();const e=new L,t=new sn,n=new Yi,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new je},normalMatrix:{value:new De}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.multiply(ei),this}rotateOnWorldAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.premultiply(ei),this}rotateX(e){return this.rotateOnAxis($a,e)}rotateY(e){return this.rotateOnAxis(ja,e)}rotateZ(e){return this.rotateOnAxis(Ka,e)}translateOnAxis(e,t){return Ya.copy(e).applyQuaternion(this.quaternion),this.position.add(Ya.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($a,e)}translateY(e){return this.translateOnAxis(ja,e)}translateZ(e){return this.translateOnAxis(Ka,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?as.copy(e):as.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(Li,as,this.up):hn.lookAt(as,Li,this.up),this.quaternion.setFromRotationMatrix(hn),i&&(hn.extractRotation(i.matrixWorld),ei.setFromRotationMatrix(hn),this.quaternion.premultiply(ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ja),ti.child=e,this.dispatchEvent(ti),ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lh),$s.child=e,this.dispatchEvent($s),$s.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ja),ti.child=e,this.dispatchEvent(ti),ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,e,ah),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,oh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){const c=l[h];r(e.shapes,c)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),d=a(e.images),c=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),c.length>0&&(n.shapes=c),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const h in o){const d=o[h];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ft.DEFAULT_UP=new L(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yt=new L,un=new L,js=new L,dn=new L,ni=new L,ii=new L,Qa=new L,Ks=new L,Js=new L,Qs=new L,er=new Je,tr=new Je,nr=new Je;class $t{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yt.subVectors(e,t),i.cross(Yt);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Yt.subVectors(i,t),un.subVectors(n,t),js.subVectors(e,t);const a=Yt.dot(Yt),o=Yt.dot(un),l=Yt.dot(js),h=un.dot(un),d=un.dot(js),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;const f=1/c,u=(h*l-o*d)*f,g=(a*d-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,dn.x),l.addScaledVector(a,dn.y),l.addScaledVector(o,dn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return er.setScalar(0),tr.setScalar(0),nr.setScalar(0),er.fromBufferAttribute(e,t),tr.fromBufferAttribute(e,n),nr.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(er,r.x),a.addScaledVector(tr,r.y),a.addScaledVector(nr,r.z),a}static isFrontFacing(e,t,n,i){return Yt.subVectors(n,t),un.subVectors(e,t),Yt.cross(un).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yt.subVectors(this.c,this.b),un.subVectors(this.a,this.b),Yt.cross(un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $t.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return $t.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return $t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;ni.subVectors(i,n),ii.subVectors(r,n),Ks.subVectors(e,n);const l=ni.dot(Ks),h=ii.dot(Ks);if(l<=0&&h<=0)return t.copy(n);Js.subVectors(e,i);const d=ni.dot(Js),c=ii.dot(Js);if(d>=0&&c<=d)return t.copy(i);const f=l*c-d*h;if(f<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(ni,a);Qs.subVectors(e,r);const u=ni.dot(Qs),g=ii.dot(Qs);if(g>=0&&u<=g)return t.copy(r);const v=u*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(n).addScaledVector(ii,o);const p=d*g-u*c;if(p<=0&&c-d>=0&&u-g>=0)return Qa.subVectors(r,i),o=(c-d)/(c-d+(u-g)),t.copy(i).addScaledVector(Qa,o);const m=1/(p+v+f);return a=v*m,o=f*m,t.copy(n).addScaledVector(ni,a).addScaledVector(ii,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const pl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},os={h:0,s:0,l:0};function ir(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ze.workingColorSpace){if(e=ma(e,1),t=Ne(t,0,1),n=Ne(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ir(a,r,e+1/3),this.g=ir(a,r,e),this.b=ir(a,r,e-1/3)}return Ze.toWorkingColorSpace(this,i),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=pl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}copyLinearToSRGB(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ze.fromWorkingColorSpace(St.copy(this),e),Math.round(Ne(St.r*255,0,255))*65536+Math.round(Ne(St.g*255,0,255))*256+Math.round(Ne(St.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(St.copy(this),t);const n=St.r,i=St.g,r=St.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,h;const d=(o+a)/2;if(o===a)l=0,h=0;else{const c=a-o;switch(h=d<=.5?c/(a+o):c/(2-a-o),a){case n:l=(i-r)/c+(i<r?6:0);break;case i:l=(r-n)/c+2;break;case r:l=(n-i)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=d,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=Vt){Ze.fromWorkingColorSpace(St.copy(this),e);const t=St.r,n=St.g,i=St.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(os);const n=Hi(Sn.h,os.h,t),i=Hi(Sn.s,os.s,t),r=Hi(Sn.l,os.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const St=new Ue;Ue.NAMES=pl;let ch=0;class Ti extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=di,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mr,this.blendDst=Sr,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yn,this.stencilZFail=Yn,this.stencilZPass=Yn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==di&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mr&&(n.blendSrc=this.blendSrc),this.blendDst!==Sr&&(n.blendDst=this.blendDst),this.blendEquation!==kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==za&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xt extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ut=new L,ls=new ue;class Kt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oa,this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix3(e),this.setXY(t,ls.x,ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),i=Tt(i,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oa&&(e.usage=this.usage),e}}class ml extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class gl extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let hh=0;const Gt=new je,sr=new ft,si=new L,Nt=new Zn,Ii=new Zn,gt=new L;class Lt extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ul(e)?gl:ml)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new De().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,n){return Gt.makeTranslation(e,t,n),this.applyMatrix4(Gt),this}scale(e,t,n){return Gt.makeScale(e,t,n),this.applyMatrix4(Gt),this}lookAt(e){return sr.lookAt(e),sr.updateMatrix(),this.applyMatrix4(sr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(si).negate(),this.translate(si.x,si.y,si.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Nt.setFromBufferAttribute(r),this.morphTargetsRelative?(gt.addVectors(this.boundingBox.min,Nt.min),this.boundingBox.expandByPoint(gt),gt.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(gt)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Nt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ii.setFromBufferAttribute(o),this.morphTargetsRelative?(gt.addVectors(Nt.min,Ii.min),Nt.expandByPoint(gt),gt.addVectors(Nt.max,Ii.max),Nt.expandByPoint(gt)):(Nt.expandByPoint(Ii.min),Nt.expandByPoint(Ii.max))}Nt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)gt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(gt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let h=0,d=o.count;h<d;h++)gt.fromBufferAttribute(o,h),l&&(si.fromBufferAttribute(e,h),gt.add(si)),i=Math.max(i,n.distanceToSquared(gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;const h=new L,d=new L,c=new L,f=new ue,u=new ue,g=new ue,v=new L,p=new L;function m(P,x,_){h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),f.fromBufferAttribute(r,P),u.fromBufferAttribute(r,x),g.fromBufferAttribute(r,_),d.sub(h),c.sub(h),u.sub(f),g.sub(f);const b=1/(u.x*g.y-g.x*u.y);isFinite(b)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(c,-u.y).multiplyScalar(b),p.copy(c).multiplyScalar(u.x).addScaledVector(d,-g.x).multiplyScalar(b),o[P].add(v),o[x].add(v),o[_].add(v),l[P].add(p),l[x].add(p),l[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,x=w.length;P<x;++P){const _=w[P],b=_.start,N=_.count;for(let D=b,G=b+N;D<G;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new L,y=new L,A=new L,C=new L;function T(P){A.fromBufferAttribute(i,P),C.copy(A);const x=o[P];S.copy(x),S.sub(A.multiplyScalar(A.dot(x))).normalize(),y.crossVectors(C,x);const b=y.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,b)}for(let P=0,x=w.length;P<x;++P){const _=w[P],b=_.start,N=_.count;for(let D=b,G=b+N;D<G;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new L,r=new L,a=new L,o=new L,l=new L,h=new L,d=new L,c=new L;if(e)for(let f=0,u=e.count;f<u;f+=3){const g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),d.subVectors(a,r),c.subVectors(i,r),d.cross(c),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,p),o.add(d),l.add(d),h.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),c.subVectors(i,r),d.cross(c),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gt.fromBufferAttribute(e,t),gt.normalize(),e.setXYZ(t,gt.x,gt.y,gt.z)}toNonIndexed(){function e(o,l){const h=o.array,d=o.itemSize,c=o.normalized,f=new h.constructor(l.length*d);let u=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*d;for(let m=0;m<d;m++)f[g++]=h[u++]}return new Kt(f,d,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=e(l,n);t.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let d=0,c=h.length;d<c;d++){const f=h[d],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const h=n[l];e.data.attributes[l]=h.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],d=[];for(let c=0,f=h.length;c<f;c++){const u=h[c];d.push(u.toJSON(e.data))}d.length>0&&(i[l]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const h in i){const d=i[h];this.setAttribute(h,d.clone(t))}const r=e.morphAttributes;for(const h in r){const d=[],c=r[h];for(let f=0,u=c.length;f<u;f++)d.push(c[f].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,d=a.length;h<d;h++){const c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eo=new je,Nn=new ga,cs=new bi,to=new L,hs=new L,us=new L,ds=new L,rr=new L,fs=new L,no=new L,ps=new L;class ce extends ft{constructor(e=new Lt,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){fs.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const d=o[l],c=r[l];d!==0&&(rr.fromBufferAttribute(c,e),a?fs.addScaledVector(rr,d):fs.addScaledVector(rr.sub(t),d))}t.add(fs)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(r),Nn.copy(e.ray).recast(e.near),!(cs.containsPoint(Nn.origin)===!1&&(Nn.intersectSphere(cs,to)===null||Nn.origin.distanceToSquared(to)>(e.far-e.near)**2))&&(eo.copy(r).invert(),Nn.copy(e.ray).applyMatrix4(eo),!(n.boundingBox!==null&&Nn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Nn)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,c=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=a[p.materialIndex],w=Math.max(p.start,u.start),S=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let y=w,A=S;y<A;y+=3){const C=o.getX(y),T=o.getX(y+1),P=o.getX(y+2);i=ms(this,m,e,n,h,d,c,C,T,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let p=g,m=v;p<m;p+=3){const w=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);i=ms(this,a,e,n,h,d,c,w,S,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=a[p.materialIndex],w=Math.max(p.start,u.start),S=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let y=w,A=S;y<A;y+=3){const C=y,T=y+1,P=y+2;i=ms(this,m,e,n,h,d,c,C,T,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let p=g,m=v;p<m;p+=3){const w=p,S=p+1,y=p+2;i=ms(this,a,e,n,h,d,c,w,S,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function uh(s,e,t,n,i,r,a,o){let l;if(e.side===Dt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Rn,o),l===null)return null;ps.copy(o),ps.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(ps);return h<t.near||h>t.far?null:{distance:h,point:ps.clone(),object:s}}function ms(s,e,t,n,i,r,a,o,l,h){s.getVertexPosition(o,hs),s.getVertexPosition(l,us),s.getVertexPosition(h,ds);const d=uh(s,e,t,n,hs,us,ds,no);if(d){const c=new L;$t.getBarycoord(no,hs,us,ds,c),i&&(d.uv=$t.getInterpolatedAttribute(i,o,l,h,c,new ue)),r&&(d.uv1=$t.getInterpolatedAttribute(r,o,l,h,c,new ue)),a&&(d.normal=$t.getInterpolatedAttribute(a,o,l,h,c,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c:h,normal:new L,materialIndex:0};$t.getNormal(hs,us,ds,f.normal),d.face=f,d.barycoord=c}return d}class wt extends Lt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],d=[],c=[];let f=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(c,2));function g(v,p,m,w,S,y,A,C,T,P,x){const _=y/T,b=A/P,N=y/2,D=A/2,G=C/2,z=T+1,V=P+1;let j=0,W=0;const se=new L;for(let de=0;de<V;de++){const ye=de*b-D;for(let Fe=0;Fe<z;Fe++){const Qe=Fe*_-N;se[v]=Qe*w,se[p]=ye*S,se[m]=G,h.push(se.x,se.y,se.z),se[v]=0,se[p]=0,se[m]=C>0?1:-1,d.push(se.x,se.y,se.z),c.push(Fe/T),c.push(1-de/P),j+=1}}for(let de=0;de<P;de++)for(let ye=0;ye<T;ye++){const Fe=f+ye+z*de,Qe=f+ye+z*(de+1),q=f+(ye+1)+z*(de+1),ee=f+(ye+1)+z*de;l.push(Fe,Qe,ee),l.push(Qe,q,ee),W+=6}o.addGroup(u,W,x),u+=W,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Mi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function At(s){const e={};for(let t=0;t<s.length;t++){const n=Mi(s[t]);for(const i in n)e[i]=n[i]}return e}function dh(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function _l(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const fh={clone:Mi,merge:At};var ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pn extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ph,this.fragmentShader=mh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mi(e.uniforms),this.uniformsGroups=dh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class vl extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const En=new L,io=new ue,so=new ue;class Ft extends vl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ki*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(ki*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(En.x,En.y).multiplyScalar(-e/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(En.x,En.y).multiplyScalar(-e/En.z)}getViewSize(e,t){return this.getViewBounds(e,io,so),t.subVectors(so,io)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ki*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ri=-90,ai=1;class gh extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ft(ri,ai,e,t);i.layers=this.layers,this.add(i);const r=new Ft(ri,ai,e,t);r.layers=this.layers,this.add(r);const a=new Ft(ri,ai,e,t);a.layers=this.layers,this.add(a);const o=new Ft(ri,ai,e,t);o.layers=this.layers,this.add(o);const l=new Ft(ri,ai,e,t);l.layers=this.layers,this.add(l);const h=new Ft(ri,ai,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const h of t)this.remove(h);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,d]=this.children,c=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,h),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(c,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class xl extends Et{constructor(e,t,n,i,r,a,o,l,h,d){e=e!==void 0?e:[],t=t!==void 0?t:gi,super(e,t,n,i,r,a,o,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _h extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new xl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wt(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:An});r.uniforms.tEquirect.value=t;const a=new ce(i,r),o=t.minFilter;return t.minFilter===Vn&&(t.minFilter=en),new gh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class va{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new va(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class vh extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class xh extends Et{constructor(e=null,t=1,n=1,i,r,a,o,l,h=zt,d=zt,c,f){super(null,a,o,l,h,d,i,r,c,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ro extends Kt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const oi=new je,ao=new je,gs=[],oo=new Zn,yh=new je,Ui=new ce,Ni=new bi;class yl extends ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ro(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,yh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oi),oo.copy(e.boundingBox).applyMatrix4(oi),this.boundingBox.union(oo)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oi),Ni.copy(e.boundingSphere).applyMatrix4(oi),this.boundingSphere.union(Ni)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ui.geometry=this.geometry,Ui.material=this.material,Ui.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ni.copy(this.boundingSphere),Ni.applyMatrix4(n),e.ray.intersectsSphere(Ni)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,oi),ao.multiplyMatrices(n,oi),Ui.matrixWorld=ao,Ui.raycast(e,gs);for(let a=0,o=gs.length;a<o;a++){const l=gs[a];l.instanceId=r,l.object=this,t.push(l)}gs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ro(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xh(new Float32Array(i*this.count),i,this.count,ua,tn));const r=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const ar=new L,Mh=new L,Sh=new De;class bn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ar.subVectors(n,t).cross(Mh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ar),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Sh.getNormalMatrix(e),i=this.coplanarPoint(ar).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fn=new bi,_s=new L;class xa{constructor(e=new bn,t=new bn,n=new bn,i=new bn,r=new bn,a=new bn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],h=i[4],d=i[5],c=i[6],f=i[7],u=i[8],g=i[9],v=i[10],p=i[11],m=i[12],w=i[13],S=i[14],y=i[15];if(n[0].setComponents(l-r,f-h,p-u,y-m).normalize(),n[1].setComponents(l+r,f+h,p+u,y+m).normalize(),n[2].setComponents(l+a,f+d,p+g,y+w).normalize(),n[3].setComponents(l-a,f-d,p-g,y-w).normalize(),n[4].setComponents(l-o,f-c,p-v,y-S).normalize(),t===pn)n[5].setComponents(l+o,f+c,p+v,y+S).normalize();else if(t===Ds)n[5].setComponents(o,c,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(e){return Fn.center.set(0,0,0),Fn.radius=.7071067811865476,Fn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(_s.x=i.normal.x>0?e.max.x:e.min.x,_s.y=i.normal.y>0?e.max.y:e.min.y,_s.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(_s)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ml extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Is=new L,Us=new L,lo=new je,Fi=new ga,vs=new bi,or=new L,co=new L;class Eh extends ft{constructor(e=new Lt,t=new Ml){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Is.fromBufferAttribute(t,i-1),Us.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Is.distanceTo(Us);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(i),vs.radius+=r,e.ray.intersectsSphere(vs)===!1)return;lo.copy(i).invert(),Fi.copy(e.ray).applyMatrix4(lo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const u=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=u,p=g-1;v<p;v+=h){const m=d.getX(v),w=d.getX(v+1),S=xs(this,e,Fi,l,m,w);S&&t.push(S)}if(this.isLineLoop){const v=d.getX(g-1),p=d.getX(u),m=xs(this,e,Fi,l,v,p);m&&t.push(m)}}else{const u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=u,p=g-1;v<p;v+=h){const m=xs(this,e,Fi,l,v,v+1);m&&t.push(m)}if(this.isLineLoop){const v=xs(this,e,Fi,l,g-1,u);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function xs(s,e,t,n,i,r){const a=s.geometry.attributes.position;if(Is.fromBufferAttribute(a,i),Us.fromBufferAttribute(a,r),t.distanceSqToSegment(Is,Us,or,co)>n)return;or.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(or);if(!(l<e.near||l>e.far))return{distance:l,point:co.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}class it extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}class wh extends Et{constructor(e,t,n,i,r,a,o,l,h){super(e,t,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sl extends Et{constructor(e,t,n,i,r,a,o,l,h,d=fi){if(d!==fi&&d!==xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===fi&&(n=Wn),n===void 0&&d===xi&&(n=vi),super(null,i,r,a,o,l,d,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:zt,this.minFilter=l!==void 0?l:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class an{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const d=n[i],f=n[i+1]-d,u=(a-d)/f;return(i+u)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ue:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,i=[],r=[],a=[],o=new L,l=new je;for(let u=0;u<=e;u++){const g=u/e;i[u]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let h=Number.MAX_VALUE;const d=Math.abs(i[0].x),c=Math.abs(i[0].y),f=Math.abs(i[0].z);d<=h&&(h=d,n.set(1,0,0)),c<=h&&(h=c,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ne(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(Ne(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],u*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ya extends an{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),c=Math.sin(this.aRotation),f=l-this.aX,u=h-this.aY;l=f*d-u*c+this.aX,h=f*c+u*d+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class bh extends ya{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ma(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){i(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,d,c){let f=(a-r)/h-(o-r)/(h+d)+(o-a)/d,u=(o-a)/d-(l-a)/(d+c)+(l-o)/c;f*=d,u*=d,i(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const ys=new L,lr=new Ma,cr=new Ma,hr=new Ma;class Th extends an{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,d;this.closed||o>0?h=i[(o-1)%r]:(ys.subVectors(i[0],i[1]).add(i[0]),h=ys);const c=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?d=i[(o+2)%r]:(ys.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=ys),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(c),u),v=Math.pow(c.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(d),u);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),lr.initNonuniformCatmullRom(h.x,c.x,f.x,d.x,g,v,p),cr.initNonuniformCatmullRom(h.y,c.y,f.y,d.y,g,v,p),hr.initNonuniformCatmullRom(h.z,c.z,f.z,d.z,g,v,p)}else this.curveType==="catmullrom"&&(lr.initCatmullRom(h.x,c.x,f.x,d.x,this.tension),cr.initCatmullRom(h.y,c.y,f.y,d.y,this.tension),hr.initCatmullRom(h.z,c.z,f.z,d.z,this.tension));return n.set(lr.calc(l),cr.calc(l),hr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ho(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function Ah(s,e){const t=1-s;return t*t*e}function Ch(s,e){return 2*(1-s)*s*e}function Rh(s,e){return s*s*e}function Gi(s,e,t,n){return Ah(s,e)+Ch(s,t)+Rh(s,n)}function Ph(s,e){const t=1-s;return t*t*t*e}function Dh(s,e){const t=1-s;return 3*t*t*s*e}function Lh(s,e){return 3*(1-s)*s*s*e}function Ih(s,e){return s*s*s*e}function Vi(s,e,t,n,i){return Ph(s,e)+Dh(s,t)+Lh(s,n)+Ih(s,i)}class El extends an{constructor(e=new ue,t=new ue,n=new ue,i=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ue){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vi(e,i.x,r.x,a.x,o.x),Vi(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Uh extends an{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vi(e,i.x,r.x,a.x,o.x),Vi(e,i.y,r.y,a.y,o.y),Vi(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wl extends an{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nh extends an{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bl extends an{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Gi(e,i.x,r.x,a.x),Gi(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fh extends an{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Gi(e,i.x,r.x,a.x),Gi(e,i.y,r.y,a.y),Gi(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tl extends an{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],h=i[a],d=i[a>i.length-2?i.length-1:a+1],c=i[a>i.length-3?i.length-1:a+2];return n.set(ho(o,l.x,h.x,d.x,c.x),ho(o,l.y,h.y,d.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ue().fromArray(i))}return this}}var uo=Object.freeze({__proto__:null,ArcCurve:bh,CatmullRomCurve3:Th,CubicBezierCurve:El,CubicBezierCurve3:Uh,EllipseCurve:ya,LineCurve:wl,LineCurve3:Nh,QuadraticBezierCurve:bl,QuadraticBezierCurve3:Fh,SplineCurve:Tl});class Bh extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){const d=l[h];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new uo[i.type]().fromJSON(i))}return this}}class zh extends Bh{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new wl(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new bl(this.currentPoint.clone(),new ue(e,t),new ue(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new El(this.currentPoint.clone(),new ue(e,t),new ue(n,i),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Tl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+h,t+d,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){const h=new ya(e,t,n,i,r,a,o,l);if(this.curves.length>0){const c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);const d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Sa extends Lt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ne(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],h=[],d=1/t,c=new L,f=new ue,u=new L,g=new L,v=new L;let p=0,m=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:p=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,u.x=m*1,u.y=-p,u.z=m*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let w=0;w<=t;w++){const S=n+w*d*i,y=Math.sin(S),A=Math.cos(S);for(let C=0;C<=e.length-1;C++){c.x=e[C].x*y,c.y=e[C].y,c.z=e[C].x*A,a.push(c.x,c.y,c.z),f.x=w/t,f.y=C/(e.length-1),o.push(f.x,f.y);const T=l[3*C+0]*y,P=l[3*C+1],x=l[3*C+0]*A;h.push(T,P,x)}}for(let w=0;w<t;w++)for(let S=0;S<e.length-1;S++){const y=S+w*e.length,A=y,C=y+e.length,T=y+e.length+1,P=y+1;r.push(A,C,P),r.push(T,P,C)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sa(e.points,e.segments,e.phiStart,e.phiLength)}}class Ea extends Sa{constructor(e=1,t=1,n=4,i=8){const r=new zh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Ea(e.radius,e.length,e.capSegments,e.radialSegments)}}class Rt extends Lt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),r=Math.floor(r);const d=[],c=[],f=[],u=[];let g=0;const v=[],p=n/2;let m=0;w(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(u,2));function w(){const y=new L,A=new L;let C=0;const T=(t-e)/n;for(let P=0;P<=r;P++){const x=[],_=P/r,b=_*(t-e)+e;for(let N=0;N<=i;N++){const D=N/i,G=D*l+o,z=Math.sin(G),V=Math.cos(G);A.x=b*z,A.y=-_*n+p,A.z=b*V,c.push(A.x,A.y,A.z),y.set(z,T,V).normalize(),f.push(y.x,y.y,y.z),u.push(D,1-_),x.push(g++)}v.push(x)}for(let P=0;P<i;P++)for(let x=0;x<r;x++){const _=v[x][P],b=v[x+1][P],N=v[x+1][P+1],D=v[x][P+1];(e>0||x!==0)&&(d.push(_,b,D),C+=3),(t>0||x!==r-1)&&(d.push(b,N,D),C+=3)}h.addGroup(m,C,0),m+=C}function S(y){const A=g,C=new ue,T=new L;let P=0;const x=y===!0?e:t,_=y===!0?1:-1;for(let N=1;N<=i;N++)c.push(0,p*_,0),f.push(0,_,0),u.push(.5,.5),g++;const b=g;for(let N=0;N<=i;N++){const G=N/i*l+o,z=Math.cos(G),V=Math.sin(G);T.x=x*V,T.y=p*_,T.z=x*z,c.push(T.x,T.y,T.z),f.push(0,_,0),C.x=z*.5+.5,C.y=V*.5*_+.5,u.push(C.x,C.y),g++}for(let N=0;N<i;N++){const D=A+N,G=b+N;y===!0?d.push(G,G+1,D):d.push(G+1,G,D),P+=3}h.addGroup(m,P,y===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ai extends Rt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ai(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $i extends Lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),h(n),d(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(w){const S=new L,y=new L,A=new L;for(let C=0;C<t.length;C+=3)u(t[C+0],S),u(t[C+1],y),u(t[C+2],A),l(S,y,A,w)}function l(w,S,y,A){const C=A+1,T=[];for(let P=0;P<=C;P++){T[P]=[];const x=w.clone().lerp(y,P/C),_=S.clone().lerp(y,P/C),b=C-P;for(let N=0;N<=b;N++)N===0&&P===C?T[P][N]=x:T[P][N]=x.clone().lerp(_,N/b)}for(let P=0;P<C;P++)for(let x=0;x<2*(C-P)-1;x++){const _=Math.floor(x/2);x%2===0?(f(T[P][_+1]),f(T[P+1][_]),f(T[P][_])):(f(T[P][_+1]),f(T[P+1][_+1]),f(T[P+1][_]))}}function h(w){const S=new L;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(w),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function d(){const w=new L;for(let S=0;S<r.length;S+=3){w.x=r[S+0],w.y=r[S+1],w.z=r[S+2];const y=p(w)/2/Math.PI+.5,A=m(w)/Math.PI+.5;a.push(y,1-A)}g(),c()}function c(){for(let w=0;w<a.length;w+=6){const S=a[w+0],y=a[w+2],A=a[w+4],C=Math.max(S,y,A),T=Math.min(S,y,A);C>.9&&T<.1&&(S<.2&&(a[w+0]+=1),y<.2&&(a[w+2]+=1),A<.2&&(a[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function u(w,S){const y=w*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){const w=new L,S=new L,y=new L,A=new L,C=new ue,T=new ue,P=new ue;for(let x=0,_=0;x<r.length;x+=9,_+=6){w.set(r[x+0],r[x+1],r[x+2]),S.set(r[x+3],r[x+4],r[x+5]),y.set(r[x+6],r[x+7],r[x+8]),C.set(a[_+0],a[_+1]),T.set(a[_+2],a[_+3]),P.set(a[_+4],a[_+5]),A.copy(w).add(S).add(y).divideScalar(3);const b=p(A);v(C,_+0,w,b),v(T,_+2,S,b),v(P,_+4,y,b)}}function v(w,S,y,A){A<0&&w.x===1&&(a[S]=w.x-1),y.x===0&&y.z===0&&(a[S]=A/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.vertices,e.indices,e.radius,e.details)}}class rn extends $i{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new rn(e.radius,e.detail)}}class wa extends $i{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wa(e.radius,e.detail)}}class Ct extends $i{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ct(e.radius,e.detail)}}class Si extends Lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),h=o+1,d=l+1,c=e/o,f=t/l,u=[],g=[],v=[],p=[];for(let m=0;m<d;m++){const w=m*f-a;for(let S=0;S<h;S++){const y=S*c-r;g.push(y,-w,0),v.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<o;w++){const S=w+h*m,y=w+h*(m+1),A=w+1+h*(m+1),C=w+1+h*m;u.push(S,y,C),u.push(y,A,C)}this.setIndex(u),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bt extends Lt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],h=[],d=[];let c=e;const f=(t-e)/i,u=new L,g=new ue;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const m=r+p/n*a;u.x=c*Math.cos(m),u.y=c*Math.sin(m),l.push(u.x,u.y,u.z),h.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,d.push(g.x,g.y)}c+=f}for(let v=0;v<i;v++){const p=v*(n+1);for(let m=0;m<n;m++){const w=m+p,S=w,y=w+n+1,A=w+n+2,C=w+1;o.push(S,y,C),o.push(y,A,C)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bt(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ji extends Lt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],h=[],d=new L,c=new L,f=new L;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){const v=g/i*r,p=u/n*Math.PI*2;c.x=(e+t*Math.cos(p))*Math.cos(v),c.y=(e+t*Math.cos(p))*Math.sin(v),c.z=t*Math.sin(p),o.push(c.x,c.y,c.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),f.subVectors(c,d).normalize(),l.push(f.x,f.y,f.z),h.push(g/i),h.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){const v=(i+1)*u+g-1,p=(i+1)*(u-1)+g-1,m=(i+1)*(u-1)+g,w=(i+1)*u+g;a.push(v,p,w),a.push(p,m,w)}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class rt extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Oh extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kh extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ba extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Hh extends ba{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ur=new je,fo=new L,po=new L;class Al{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;fo.setFromMatrixPosition(e.matrixWorld),t.position.copy(fo),po.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(po),t.updateMatrixWorld(),ur.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ur),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ur)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const mo=new je,Bi=new L,dr=new L;class Gh extends Al{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Bi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Bi),dr.copy(n.position),dr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(dr),n.updateMatrixWorld(),i.makeTranslation(-Bi.x,-Bi.y,-Bi.z),mo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mo)}}class mn extends ba{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Cl extends vl{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Vh extends Al{constructor(){super(new Cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wh extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Vh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Xh extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const go=new je;class Zh{constructor(e,t,n=0,i=1/0){this.ray=new ga(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new _a,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return go.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(go),this}intersectObject(e,t=!0,n=[]){return ra(e,this,n,t),n.sort(_o),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ra(e[i],this,n,t);return n.sort(_o),n}}function _o(s,e){return s.distance-e.distance}function ra(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)ra(r[a],e,t,!0)}}function vo(s,e,t,n){const i=qh(n);switch(t){case il:return s*e;case rl:return s*e;case al:return s*e*2;case ua:return s*e/i.components*i.byteLength;case da:return s*e/i.components*i.byteLength;case ol:return s*e*2/i.components*i.byteLength;case fa:return s*e*2/i.components*i.byteLength;case sl:return s*e*3/i.components*i.byteLength;case jt:return s*e*4/i.components*i.byteLength;case pa:return s*e*4/i.components*i.byteLength;case ws:case bs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ts:case As:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ur:case Fr:return Math.max(s,16)*Math.max(e,8)/4;case Ir:case Nr:return Math.max(s,8)*Math.max(e,8)/2;case Br:case zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Or:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hr:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Gr:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Vr:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Wr:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Xr:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Zr:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qr:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Yr:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case $r:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case jr:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Kr:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Jr:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Qr:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Cs:case ea:case ta:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ll:case na:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ia:case sa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qh(s){switch(s){case _n:case el:return{byteLength:1,components:1};case Xi:case tl:case qi:return{byteLength:2,components:1};case ca:case ha:return{byteLength:2,components:4};case Wn:case la:case tn:return{byteLength:4,components:1};case nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rl(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Yh(s){const e=new WeakMap;function t(o,l){const h=o.array,d=o.usage,c=h.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,h,d),o.onUploadCallback();let u;if(h instanceof Float32Array)u=s.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=s.SHORT;else if(h instanceof Uint32Array)u=s.UNSIGNED_INT;else if(h instanceof Int32Array)u=s.INT;else if(h instanceof Int8Array)u=s.BYTE;else if(h instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,l,h){const d=l.array,c=l.updateRanges;if(s.bindBuffer(h,o),c.length===0)s.bufferSubData(h,0,d);else{c.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<c.length;u++){const g=c[f],v=c[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,c[f]=v)}c.length=f+1;for(let u=0,g=c.length;u<g;u++){const v=c[u];s.bufferSubData(h,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:r,update:a}}var $h=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jh=`#ifdef USE_ALPHAHASH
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
#endif`,Kh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tu=`#ifdef USE_AOMAP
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
#endif`,nu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iu=`#ifdef USE_BATCHING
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
#endif`,su=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ru=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lu=`#ifdef USE_IRIDESCENCE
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
#endif`,cu=`#ifdef USE_BUMPMAP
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
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_u=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vu=`#define PI 3.141592653589793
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
} // validated`,xu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yu=`vec3 transformedNormal = objectNormal;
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
#endif`,Mu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Au=`#ifdef USE_ENVMAP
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
#endif`,Cu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ru=`#ifdef USE_ENVMAP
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
#endif`,Pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Du=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fu=`#ifdef USE_GRADIENTMAP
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
}`,Bu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ku=`uniform bool receiveShadow;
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
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Gu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zu=`PhysicalMaterial material;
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
#endif`,qu=`struct PhysicalMaterial {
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
}`,Yu=`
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
#endif`,$u=`#if defined( RE_IndirectDiffuse )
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
#endif`,ju=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ku=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ju=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ed=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,td=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sd=`#if defined( USE_POINTS_UV )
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
#endif`,rd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,od=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ld=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hd=`#ifdef USE_MORPHTARGETS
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
#endif`,ud=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_d=`#ifdef USE_NORMALMAP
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
#endif`,vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Md=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ed=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ad=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ld=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Id=`float getShadowMask() {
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
}`,Ud=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,Fd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bd=`#ifdef USE_SKINNING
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
#endif`,zd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Od=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gd=`#ifdef USE_TRANSMISSION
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
#endif`,Vd=`#ifdef USE_TRANSMISSION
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$d=`uniform sampler2D t2D;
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
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ef=`#include <common>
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
}`,tf=`#if DEPTH_PACKING == 3200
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
}`,nf=`#define DISTANCE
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
}`,sf=`#define DISTANCE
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
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,af=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,of=`uniform float scale;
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
}`,lf=`uniform vec3 diffuse;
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
}`,cf=`#include <common>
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
}`,hf=`uniform vec3 diffuse;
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
}`,uf=`#define LAMBERT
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
}`,df=`#define LAMBERT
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
}`,ff=`#define MATCAP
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
}`,pf=`#define MATCAP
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
}`,mf=`#define NORMAL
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
}`,gf=`#define NORMAL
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
}`,_f=`#define PHONG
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
}`,vf=`#define PHONG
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
}`,xf=`#define STANDARD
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
}`,yf=`#define STANDARD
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
}`,Mf=`#define TOON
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
}`,Sf=`#define TOON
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
}`,Ef=`uniform float size;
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
}`,wf=`uniform vec3 diffuse;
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
}`,bf=`#include <common>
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
}`,Tf=`uniform vec3 color;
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
}`,Af=`uniform float rotation;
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
}`,Cf=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:$h,alphahash_pars_fragment:jh,alphamap_fragment:Kh,alphamap_pars_fragment:Jh,alphatest_fragment:Qh,alphatest_pars_fragment:eu,aomap_fragment:tu,aomap_pars_fragment:nu,batching_pars_vertex:iu,batching_vertex:su,begin_vertex:ru,beginnormal_vertex:au,bsdfs:ou,iridescence_fragment:lu,bumpmap_pars_fragment:cu,clipping_planes_fragment:hu,clipping_planes_pars_fragment:uu,clipping_planes_pars_vertex:du,clipping_planes_vertex:fu,color_fragment:pu,color_pars_fragment:mu,color_pars_vertex:gu,color_vertex:_u,common:vu,cube_uv_reflection_fragment:xu,defaultnormal_vertex:yu,displacementmap_pars_vertex:Mu,displacementmap_vertex:Su,emissivemap_fragment:Eu,emissivemap_pars_fragment:wu,colorspace_fragment:bu,colorspace_pars_fragment:Tu,envmap_fragment:Au,envmap_common_pars_fragment:Cu,envmap_pars_fragment:Ru,envmap_pars_vertex:Pu,envmap_physical_pars_fragment:Hu,envmap_vertex:Du,fog_vertex:Lu,fog_pars_vertex:Iu,fog_fragment:Uu,fog_pars_fragment:Nu,gradientmap_pars_fragment:Fu,lightmap_pars_fragment:Bu,lights_lambert_fragment:zu,lights_lambert_pars_fragment:Ou,lights_pars_begin:ku,lights_toon_fragment:Gu,lights_toon_pars_fragment:Vu,lights_phong_fragment:Wu,lights_phong_pars_fragment:Xu,lights_physical_fragment:Zu,lights_physical_pars_fragment:qu,lights_fragment_begin:Yu,lights_fragment_maps:$u,lights_fragment_end:ju,logdepthbuf_fragment:Ku,logdepthbuf_pars_fragment:Ju,logdepthbuf_pars_vertex:Qu,logdepthbuf_vertex:ed,map_fragment:td,map_pars_fragment:nd,map_particle_fragment:id,map_particle_pars_fragment:sd,metalnessmap_fragment:rd,metalnessmap_pars_fragment:ad,morphinstance_vertex:od,morphcolor_vertex:ld,morphnormal_vertex:cd,morphtarget_pars_vertex:hd,morphtarget_vertex:ud,normal_fragment_begin:dd,normal_fragment_maps:fd,normal_pars_fragment:pd,normal_pars_vertex:md,normal_vertex:gd,normalmap_pars_fragment:_d,clearcoat_normal_fragment_begin:vd,clearcoat_normal_fragment_maps:xd,clearcoat_pars_fragment:yd,iridescence_pars_fragment:Md,opaque_fragment:Sd,packing:Ed,premultiplied_alpha_fragment:wd,project_vertex:bd,dithering_fragment:Td,dithering_pars_fragment:Ad,roughnessmap_fragment:Cd,roughnessmap_pars_fragment:Rd,shadowmap_pars_fragment:Pd,shadowmap_pars_vertex:Dd,shadowmap_vertex:Ld,shadowmask_pars_fragment:Id,skinbase_vertex:Ud,skinning_pars_vertex:Nd,skinning_vertex:Fd,skinnormal_vertex:Bd,specularmap_fragment:zd,specularmap_pars_fragment:Od,tonemapping_fragment:kd,tonemapping_pars_fragment:Hd,transmission_fragment:Gd,transmission_pars_fragment:Vd,uv_pars_fragment:Wd,uv_pars_vertex:Xd,uv_vertex:Zd,worldpos_vertex:qd,background_vert:Yd,background_frag:$d,backgroundCube_vert:jd,backgroundCube_frag:Kd,cube_vert:Jd,cube_frag:Qd,depth_vert:ef,depth_frag:tf,distanceRGBA_vert:nf,distanceRGBA_frag:sf,equirect_vert:rf,equirect_frag:af,linedashed_vert:of,linedashed_frag:lf,meshbasic_vert:cf,meshbasic_frag:hf,meshlambert_vert:uf,meshlambert_frag:df,meshmatcap_vert:ff,meshmatcap_frag:pf,meshnormal_vert:mf,meshnormal_frag:gf,meshphong_vert:_f,meshphong_frag:vf,meshphysical_vert:xf,meshphysical_frag:yf,meshtoon_vert:Mf,meshtoon_frag:Sf,points_vert:Ef,points_frag:wf,shadow_vert:bf,shadow_frag:Tf,sprite_vert:Af,sprite_frag:Cf},te={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Qt={basic:{uniforms:At([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:At([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:At([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:At([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:At([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:At([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:At([te.points,te.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:At([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:At([te.common,te.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:At([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:At([te.sprite,te.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:At([te.common,te.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:At([te.lights,te.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Qt.physical={uniforms:At([Qt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const Ms={r:0,b:0,g:0},Bn=new sn,Rf=new je;function Pf(s,e,t,n,i,r,a){const o=new Ue(0);let l=r===!0?0:1,h,d,c=null,f=0,u=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function v(S){let y=!1;const A=g(S);A===null?m(o,l):A&&A.isColor&&(m(A,1),y=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(S,y){const A=g(y);A&&(A.isCubeTexture||A.mapping===Fs)?(d===void 0&&(d=new ce(new wt(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Mi(Qt.backgroundCube.uniforms),vertexShader:Qt.backgroundCube.vertexShader,fragmentShader:Qt.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Bn.copy(y.backgroundRotation),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Rf.makeRotationFromEuler(Bn)),d.material.toneMapped=Ze.getTransfer(A.colorSpace)!==Ke,(c!==A||f!==A.version||u!==s.toneMapping)&&(d.material.needsUpdate=!0,c=A,f=A.version,u=s.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new ce(new Si(2,2),new Pn({name:"BackgroundMaterial",uniforms:Mi(Qt.background.uniforms),vertexShader:Qt.background.vertexShader,fragmentShader:Qt.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Ze.getTransfer(A.colorSpace)!==Ke,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(c!==A||f!==A.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,c=A,f=A.version,u=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function m(S,y){S.getRGB(Ms,_l(s)),n.buffers.color.setClear(Ms.r,Ms.g,Ms.b,y,a)}function w(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),l=y,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(o,l)},render:v,addToRenderList:p,dispose:w}}function Df(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(_,b,N,D,G){let z=!1;const V=c(D,N,b);r!==V&&(r=V,h(r.object)),z=u(_,D,N,G),z&&g(_,D,N,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(_,b,N,D),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function h(_){return s.bindVertexArray(_)}function d(_){return s.deleteVertexArray(_)}function c(_,b,N){const D=N.wireframe===!0;let G=n[_.id];G===void 0&&(G={},n[_.id]=G);let z=G[b.id];z===void 0&&(z={},G[b.id]=z);let V=z[D];return V===void 0&&(V=f(l()),z[D]=V),V}function f(_){const b=[],N=[],D=[];for(let G=0;G<t;G++)b[G]=0,N[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:N,attributeDivisors:D,object:_,attributes:{},index:null}}function u(_,b,N,D){const G=r.attributes,z=b.attributes;let V=0;const j=N.getAttributes();for(const W in j)if(j[W].location>=0){const de=G[W];let ye=z[W];if(ye===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(ye=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(ye=_.instanceColor)),de===void 0||de.attribute!==ye||ye&&de.data!==ye.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function g(_,b,N,D){const G={},z=b.attributes;let V=0;const j=N.getAttributes();for(const W in j)if(j[W].location>=0){let de=z[W];de===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(de=_.instanceColor));const ye={};ye.attribute=de,de&&de.data&&(ye.data=de.data),G[W]=ye,V++}r.attributes=G,r.attributesNum=V,r.index=D}function v(){const _=r.newAttributes;for(let b=0,N=_.length;b<N;b++)_[b]=0}function p(_){m(_,0)}function m(_,b){const N=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;N[_]=1,D[_]===0&&(s.enableVertexAttribArray(_),D[_]=1),G[_]!==b&&(s.vertexAttribDivisor(_,b),G[_]=b)}function w(){const _=r.newAttributes,b=r.enabledAttributes;for(let N=0,D=b.length;N<D;N++)b[N]!==_[N]&&(s.disableVertexAttribArray(N),b[N]=0)}function S(_,b,N,D,G,z,V){V===!0?s.vertexAttribIPointer(_,b,N,G,z):s.vertexAttribPointer(_,b,N,D,G,z)}function y(_,b,N,D){v();const G=D.attributes,z=N.getAttributes(),V=b.defaultAttributeValues;for(const j in z){const W=z[j];if(W.location>=0){let se=G[j];if(se===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),se!==void 0){const de=se.normalized,ye=se.itemSize,Fe=e.get(se);if(Fe===void 0)continue;const Qe=Fe.buffer,q=Fe.type,ee=Fe.bytesPerElement,_e=q===s.INT||q===s.UNSIGNED_INT||se.gpuType===la;if(se.isInterleavedBufferAttribute){const re=se.data,be=re.stride,Ce=se.offset;if(re.isInstancedInterleavedBuffer){for(let Be=0;Be<W.locationSize;Be++)m(W.location+Be,re.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Be=0;Be<W.locationSize;Be++)p(W.location+Be);s.bindBuffer(s.ARRAY_BUFFER,Qe);for(let Be=0;Be<W.locationSize;Be++)S(W.location+Be,ye/W.locationSize,q,de,be*ee,(Ce+ye/W.locationSize*Be)*ee,_e)}else{if(se.isInstancedBufferAttribute){for(let re=0;re<W.locationSize;re++)m(W.location+re,se.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let re=0;re<W.locationSize;re++)p(W.location+re);s.bindBuffer(s.ARRAY_BUFFER,Qe);for(let re=0;re<W.locationSize;re++)S(W.location+re,ye/W.locationSize,q,de,ye*ee,ye/W.locationSize*re*ee,_e)}}else if(V!==void 0){const de=V[j];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(W.location,de);break;case 3:s.vertexAttrib3fv(W.location,de);break;case 4:s.vertexAttrib4fv(W.location,de);break;default:s.vertexAttrib1fv(W.location,de)}}}}w()}function A(){P();for(const _ in n){const b=n[_];for(const N in b){const D=b[N];for(const G in D)d(D[G].object),delete D[G];delete b[N]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;const b=n[_.id];for(const N in b){const D=b[N];for(const G in D)d(D[G].object),delete D[G];delete b[N]}delete n[_.id]}function T(_){for(const b in n){const N=n[b];if(N[_.id]===void 0)continue;const D=N[_.id];for(const G in D)d(D[G].object),delete D[G];delete N[_.id]}}function P(){x(),a=!0,r!==i&&(r=i,h(r.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:x,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:p,disableUnusedAttributes:w}}function Lf(s,e,t){let n;function i(h){n=h}function r(h,d){s.drawArrays(n,h,d),t.update(d,n,1)}function a(h,d,c){c!==0&&(s.drawArraysInstanced(n,h,d,c),t.update(d,n,c))}function o(h,d,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,c);let u=0;for(let g=0;g<c;g++)u+=d[g];t.update(u,n,1)}function l(h,d,c,f){if(c===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<h.length;g++)a(h[g],d[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,h,0,d,0,f,0,c);let g=0;for(let v=0;v<c;v++)g+=d[v]*f[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function If(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==jt&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const P=T===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==_n&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==tn&&!P)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const d=l(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);const c=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:A,maxSamples:C}}function Uf(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new bn,o=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){const u=c.length!==0||f||n!==0||i;return i=f,n=c.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){t=d(c,f,0)},this.setState=function(c,f,u){const g=c.clippingPlanes,v=c.clipIntersection,p=c.clipShadows,m=s.get(c);if(!i||g===null||g.length===0||r&&!p)r?d(null):h();else{const w=r?0:n,S=w*4;let y=m.clippingState||null;l.value=y,y=d(g,f,S,u);for(let A=0;A!==S;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(c,f,u,g){const v=c!==null?c.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=u+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,y=u;S!==v;++S,y+=4)a.copy(c[S]).applyMatrix4(w,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Nf(s){let e=new WeakMap;function t(a,o){return o===Pr?a.mapping=gi:o===Dr&&(a.mapping=_i),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Pr||o===Dr)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new _h(l.height);return h.fromEquirectangularTexture(s,a),e.set(a,h),a.addEventListener("dispose",i),t(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ui=4,xo=[.125,.215,.35,.446,.526,.582],Hn=20,fr=new Cl,yo=new Ue;let pr=null,mr=0,gr=0,_r=!1;const On=(1+Math.sqrt(5))/2,li=1/On,Mo=[new L(-On,li,0),new L(On,li,0),new L(-li,0,On),new L(li,0,On),new L(0,On,-li),new L(0,On,li),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class So{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){pr=this._renderer.getRenderTarget(),mr=this._renderer.getActiveCubeFace(),gr=this._renderer.getActiveMipmapLevel(),_r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pr,mr,gr),this._renderer.xr.enabled=_r,e.scissorTest=!1,Ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gi||e.mapping===_i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pr=this._renderer.getRenderTarget(),mr=this._renderer.getActiveCubeFace(),gr=this._renderer.getActiveMipmapLevel(),_r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:qi,format:jt,colorSpace:yi,depthBuffer:!1},i=Eo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eo(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ff(r)),this._blurMaterial=Bf(r,e,t)}return i}_compileMaterial(e){const t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,fr)}_sceneToCubeUV(e,t,n,i){const o=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,c=d.autoClear,f=d.toneMapping;d.getClearColor(yo),d.toneMapping=Cn,d.autoClear=!1;const u=new xt({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),g=new ce(new wt,u);let v=!1;const p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,v=!0):(u.color.copy(yo),v=!0);for(let m=0;m<6;m++){const w=m%3;w===0?(o.up.set(0,l[m],0),o.lookAt(h[m],0,0)):w===1?(o.up.set(0,0,l[m]),o.lookAt(0,h[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,h[m]));const S=this._cubeSize;Ss(i,w*S,m>2?S:0,S,S),d.setRenderTarget(i),v&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=c,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===gi||e.mapping===_i;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wo());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Ss(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,fr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Mo[(i-r-1)%Mo.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,c=new ce(this._lodPlanes[i],h),f=h.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Hn-1),v=r/g,p=isFinite(r)?1+Math.floor(d*v):Hn;p>Hn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Hn}`);const m=[];let w=0;for(let T=0;T<Hn;++T){const P=T/v,x=Math.exp(-P*P/2);m.push(x),T===0?w+=x:T<p&&(w+=2*x)}for(let T=0;T<m.length;T++)m[T]=m[T]/w;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const y=this._sizeLods[i],A=3*y*(i>S-ui?i-S+ui:0),C=4*(this._cubeSize-y);Ss(t,A,C,3*y,2*y),l.setRenderTarget(t),l.render(c,fr)}}function Ff(s){const e=[],t=[],n=[];let i=s;const r=s-ui+1+xo.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-ui?l=xo[a-s+ui-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),d=-h,c=1+h,f=[d,d,c,d,c,c,d,d,c,c,d,c],u=6,g=6,v=3,p=2,m=1,w=new Float32Array(v*g*u),S=new Float32Array(p*g*u),y=new Float32Array(m*g*u);for(let C=0;C<u;C++){const T=C%3*2/3-1,P=C>2?0:-1,x=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];w.set(x,v*g*C),S.set(f,p*g*C);const _=[C,C,C,C,C,C];y.set(_,m*g*C)}const A=new Lt;A.setAttribute("position",new Kt(w,v)),A.setAttribute("uv",new Kt(S,p)),A.setAttribute("faceIndex",new Kt(y,m)),e.push(A),i>ui&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Eo(s,e,t){const n=new Xn(s,e,t);return n.texture.mapping=Fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ss(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Bf(s,e,t){const n=new Float32Array(Hn),i=new L(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Hn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function wo(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function bo(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Ta(){return`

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
	`}function zf(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===Pr||l===Dr,d=l===gi||l===_i;if(h||d){let c=e.get(o);const f=c!==void 0?c.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new So(s)),c=h?t.fromEquirectangular(o,c):t.fromCubemap(o,c),c.texture.pmremVersion=o.pmremVersion,e.set(o,c),c.texture;if(c!==void 0)return c.texture;{const u=o.image;return h&&u&&u.height>0||d&&u&&i(u)?(t===null&&(t=new So(s)),c=h?t.fromEquirectangular(o):t.fromCubemap(o),c.texture.pmremVersion=o.pmremVersion,e.set(o,c),o.addEventListener("dispose",r),c.texture):null}}}return o}function i(o){let l=0;const h=6;for(let d=0;d<h;d++)o[d]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Of(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&hi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function kf(s,e,t,n){const i={},r=new WeakMap;function a(c){const f=c.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(c,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(c){const f=c.attributes;for(const u in f)e.update(f[u],s.ARRAY_BUFFER)}function h(c){const f=[],u=c.index,g=c.attributes.position;let v=0;if(u!==null){const w=u.array;v=u.version;for(let S=0,y=w.length;S<y;S+=3){const A=w[S+0],C=w[S+1],T=w[S+2];f.push(A,C,C,T,T,A)}}else if(g!==void 0){const w=g.array;v=g.version;for(let S=0,y=w.length/3-1;S<y;S+=3){const A=S+0,C=S+1,T=S+2;f.push(A,C,C,T,T,A)}}else return;const p=new(ul(f)?gl:ml)(f,1);p.version=v;const m=r.get(c);m&&e.remove(m),r.set(c,p)}function d(c){const f=r.get(c);if(f){const u=c.index;u!==null&&f.version<u.version&&h(c)}else h(c);return r.get(c)}return{get:o,update:l,getWireframeAttribute:d}}function Hf(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),t.update(u,n,1)}function h(f,u,g){g!==0&&(s.drawElementsInstanced(n,u,r,f*a,g),t.update(u,n,g))}function d(f,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=u[m];t.update(p,n,1)}function c(f,u,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)h(f[m]/a,u[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,v,0,g);let m=0;for(let w=0;w<g;w++)m+=u[w]*v[w];t.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=c}function Gf(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Vf(s,e,t){const n=new WeakMap,i=new Je;function r(a,o,l){const h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=d!==void 0?d.length:0;let f=n.get(o);if(f===void 0||f.count!==c){let _=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var u=_;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),p===!0&&(y=3);let A=o.attributes.position.count*y,C=1;A>e.maxTextureSize&&(C=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const T=new Float32Array(A*C*4*c),P=new fl(T,A,C,c);P.type=tn,P.needsUpdate=!0;const x=y*4;for(let b=0;b<c;b++){const N=m[b],D=w[b],G=S[b],z=A*C*4*b;for(let V=0;V<N.count;V++){const j=V*x;g===!0&&(i.fromBufferAttribute(N,V),T[z+j+0]=i.x,T[z+j+1]=i.y,T[z+j+2]=i.z,T[z+j+3]=0),v===!0&&(i.fromBufferAttribute(D,V),T[z+j+4]=i.x,T[z+j+5]=i.y,T[z+j+6]=i.z,T[z+j+7]=0),p===!0&&(i.fromBufferAttribute(G,V),T[z+j+8]=i.x,T[z+j+9]=i.y,T[z+j+10]=i.z,T[z+j+11]=G.itemSize===4?i.w:1)}}f={count:c,texture:P,size:new ue(A,C)},n.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<h.length;p++)g+=h[p];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Wf(s,e,t,n){let i=new WeakMap;function r(l){const h=n.render.frame,d=l.geometry,c=e.get(l,d);if(i.get(c)!==h&&(e.update(c),i.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==h&&(f.update(),i.set(f,h))}return c}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}const Pl=new Et,To=new Sl(1,1),Dl=new fl,Ll=new th,Il=new xl,Ao=[],Co=[],Ro=new Float32Array(16),Po=new Float32Array(9),Do=new Float32Array(4);function Ci(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Ao[i];if(r===void 0&&(r=new Float32Array(i),Ao[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function pt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function mt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Bs(s,e){let t=Co[e];t===void 0&&(t=new Int32Array(e),Co[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Xf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Zf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;s.uniform2fv(this.addr,e),mt(t,e)}}function qf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pt(t,e))return;s.uniform3fv(this.addr,e),mt(t,e)}}function Yf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;s.uniform4fv(this.addr,e),mt(t,e)}}function $f(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;Do.set(n),s.uniformMatrix2fv(this.addr,!1,Do),mt(t,n)}}function jf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;Po.set(n),s.uniformMatrix3fv(this.addr,!1,Po),mt(t,n)}}function Kf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;Ro.set(n),s.uniformMatrix4fv(this.addr,!1,Ro),mt(t,n)}}function Jf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Qf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;s.uniform2iv(this.addr,e),mt(t,e)}}function ep(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;s.uniform3iv(this.addr,e),mt(t,e)}}function tp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;s.uniform4iv(this.addr,e),mt(t,e)}}function np(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ip(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;s.uniform2uiv(this.addr,e),mt(t,e)}}function sp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;s.uniform3uiv(this.addr,e),mt(t,e)}}function rp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;s.uniform4uiv(this.addr,e),mt(t,e)}}function ap(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(To.compareFunction=hl,r=To):r=Pl,t.setTexture2D(e||r,i)}function op(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ll,i)}function lp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Il,i)}function cp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Dl,i)}function hp(s){switch(s){case 5126:return Xf;case 35664:return Zf;case 35665:return qf;case 35666:return Yf;case 35674:return $f;case 35675:return jf;case 35676:return Kf;case 5124:case 35670:return Jf;case 35667:case 35671:return Qf;case 35668:case 35672:return ep;case 35669:case 35673:return tp;case 5125:return np;case 36294:return ip;case 36295:return sp;case 36296:return rp;case 35678:case 36198:case 36298:case 36306:case 35682:return ap;case 35679:case 36299:case 36307:return op;case 35680:case 36300:case 36308:case 36293:return lp;case 36289:case 36303:case 36311:case 36292:return cp}}function up(s,e){s.uniform1fv(this.addr,e)}function dp(s,e){const t=Ci(e,this.size,2);s.uniform2fv(this.addr,t)}function fp(s,e){const t=Ci(e,this.size,3);s.uniform3fv(this.addr,t)}function pp(s,e){const t=Ci(e,this.size,4);s.uniform4fv(this.addr,t)}function mp(s,e){const t=Ci(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function gp(s,e){const t=Ci(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function _p(s,e){const t=Ci(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function vp(s,e){s.uniform1iv(this.addr,e)}function xp(s,e){s.uniform2iv(this.addr,e)}function yp(s,e){s.uniform3iv(this.addr,e)}function Mp(s,e){s.uniform4iv(this.addr,e)}function Sp(s,e){s.uniform1uiv(this.addr,e)}function Ep(s,e){s.uniform2uiv(this.addr,e)}function wp(s,e){s.uniform3uiv(this.addr,e)}function bp(s,e){s.uniform4uiv(this.addr,e)}function Tp(s,e,t){const n=this.cache,i=e.length,r=Bs(t,i);pt(n,r)||(s.uniform1iv(this.addr,r),mt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Pl,r[a])}function Ap(s,e,t){const n=this.cache,i=e.length,r=Bs(t,i);pt(n,r)||(s.uniform1iv(this.addr,r),mt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ll,r[a])}function Cp(s,e,t){const n=this.cache,i=e.length,r=Bs(t,i);pt(n,r)||(s.uniform1iv(this.addr,r),mt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Il,r[a])}function Rp(s,e,t){const n=this.cache,i=e.length,r=Bs(t,i);pt(n,r)||(s.uniform1iv(this.addr,r),mt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Dl,r[a])}function Pp(s){switch(s){case 5126:return up;case 35664:return dp;case 35665:return fp;case 35666:return pp;case 35674:return mp;case 35675:return gp;case 35676:return _p;case 5124:case 35670:return vp;case 35667:case 35671:return xp;case 35668:case 35672:return yp;case 35669:case 35673:return Mp;case 5125:return Sp;case 36294:return Ep;case 36295:return wp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Tp;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return Rp}}class Dp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hp(t.type)}}class Lp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pp(t.type)}}class Ip{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const vr=/(\w+)(\])?(\[|\.)?/g;function Lo(s,e){s.seq.push(e),s.map[e.id]=e}function Up(s,e,t){const n=s.name,i=n.length;for(vr.lastIndex=0;;){const r=vr.exec(n),a=vr.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){Lo(t,h===void 0?new Dp(o,s,e):new Lp(o,s,e));break}else{let c=t.map[o];c===void 0&&(c=new Ip(o),Lo(t,c)),t=c}}}class Rs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Up(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Io(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Np=37297;let Fp=0;function Bp(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Uo=new De;function zp(s){Ze._getMatrix(Uo,Ze.workingColorSpace,s);const e=`mat3( ${Uo.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(s)){case Ps:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function No(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Bp(s.getShaderSource(e),a)}else return i}function Op(s,e){const t=zp(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kp(s,e){let t;switch(e){case dc:t="Linear";break;case fc:t="Reinhard";break;case pc:t="Cineon";break;case mc:t="ACESFilmic";break;case _c:t="AgX";break;case vc:t="Neutral";break;case gc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Es=new L;function Hp(){Ze.getLuminanceCoefficients(Es);const s=Es.x.toFixed(4),e=Es.y.toFixed(4),t=Es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oi).join(`
`)}function Vp(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wp(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Oi(s){return s!==""}function Fo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bo(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Xp=/^[ \t]*#include +<([\w\d./]+)>/gm;function aa(s){return s.replace(Xp,qp)}const Zp=new Map;function qp(s,e){let t=Ie[e];if(t===void 0){const n=Zp.get(e);if(n!==void 0)t=Ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return aa(t)}const Yp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zo(s){return s.replace(Yp,$p)}function $p(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Oo(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jp(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===jo?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ko?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fn&&(e="SHADOWMAP_TYPE_VSM"),e}function Kp(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case gi:case _i:e="ENVMAP_TYPE_CUBE";break;case Fs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Jp(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case _i:e="ENVMAP_MODE_REFRACTION";break}return e}function Qp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Jo:e="ENVMAP_BLENDING_MULTIPLY";break;case hc:e="ENVMAP_BLENDING_MIX";break;case uc:e="ENVMAP_BLENDING_ADD";break}return e}function em(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tm(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=jp(t),h=Kp(t),d=Jp(t),c=Qp(t),f=em(t),u=Gp(t),g=Vp(r),v=i.createProgram();let p,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oi).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oi).join(`
`),m.length>0&&(m+=`
`)):(p=[Oo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oi).join(`
`),m=[Oo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+c:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?Ie.tonemapping_pars_fragment:"",t.toneMapping!==Cn?kp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,Op("linearToOutputTexel",t.outputColorSpace),Hp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oi).join(`
`)),a=aa(a),a=Fo(a,t),a=Bo(a,t),o=aa(o),o=Fo(o,t),o=Bo(o,t),a=zo(a),o=zo(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=w+p+a,y=w+m+o,A=Io(i,i.VERTEX_SHADER,S),C=Io(i,i.FRAGMENT_SHADER,y);i.attachShader(v,A),i.attachShader(v,C),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(b){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(v).trim(),D=i.getShaderInfoLog(A).trim(),G=i.getShaderInfoLog(C).trim();let z=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,C);else{const j=No(i,A,"vertex"),W=No(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+j+`
`+W)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||G==="")&&(V=!1);V&&(b.diagnostics={runnable:z,programLog:N,vertexShader:{log:D,prefix:p},fragmentShader:{log:G,prefix:m}})}i.deleteShader(A),i.deleteShader(C),P=new Rs(i,v),x=Wp(i,v)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(v,Np)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fp++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=C,this}let nm=0;class im{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new sm(e),t.set(e,n)),n}}class sm{constructor(e){this.id=nm++,this.code=e,this.usedTimes=0}}function rm(s,e,t,n,i,r,a){const o=new _a,l=new im,h=new Set,d=[],c=i.logarithmicDepthBuffer,f=i.vertexTextures;let u=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return h.add(x),x===0?"uv":`uv${x}`}function p(x,_,b,N,D){const G=N.fog,z=D.geometry,V=x.isMeshStandardMaterial?N.environment:null,j=(x.isMeshStandardMaterial?t:e).get(x.envMap||V),W=j&&j.mapping===Fs?j.image.height:null,se=g[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const de=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ye=de!==void 0?de.length:0;let Fe=0;z.morphAttributes.position!==void 0&&(Fe=1),z.morphAttributes.normal!==void 0&&(Fe=2),z.morphAttributes.color!==void 0&&(Fe=3);let Qe,q,ee,_e;if(se){const $e=Qt[se];Qe=$e.vertexShader,q=$e.fragmentShader}else Qe=x.vertexShader,q=x.fragmentShader,l.update(x),ee=l.getVertexShaderID(x),_e=l.getFragmentShaderID(x);const re=s.getRenderTarget(),be=s.state.buffers.depth.getReversed(),Ce=D.isInstancedMesh===!0,Be=D.isBatchedMesh===!0,st=!!x.map,Ge=!!x.matcap,ct=!!j,I=!!x.aoMap,Ot=!!x.lightMap,Oe=!!x.bumpMap,ke=!!x.normalMap,Me=!!x.displacementMap,tt=!!x.emissiveMap,xe=!!x.metalnessMap,R=!!x.roughnessMap,M=x.anisotropy>0,O=x.clearcoat>0,Y=x.dispersion>0,K=x.iridescence>0,Z=x.sheen>0,ve=x.transmission>0,ae=M&&!!x.anisotropyMap,fe=O&&!!x.clearcoatMap,Ve=O&&!!x.clearcoatNormalMap,Q=O&&!!x.clearcoatRoughnessMap,pe=K&&!!x.iridescenceMap,we=K&&!!x.iridescenceThicknessMap,Te=Z&&!!x.sheenColorMap,me=Z&&!!x.sheenRoughnessMap,He=!!x.specularMap,Le=!!x.specularColorMap,et=!!x.specularIntensityMap,U=ve&&!!x.transmissionMap,ne=ve&&!!x.thicknessMap,X=!!x.gradientMap,$=!!x.alphaMap,le=x.alphaTest>0,oe=!!x.alphaHash,Pe=!!x.extensions;let ot=Cn;x.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ot=s.toneMapping);const yt={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:Qe,fragmentShader:q,defines:x.defines,customVertexShaderID:ee,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:Be,batchingColor:Be&&D._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&D.instanceColor!==null,instancingMorph:Ce&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:yi,alphaToCoverage:!!x.alphaToCoverage,map:st,matcap:Ge,envMap:ct,envMapMode:ct&&j.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:Ot,bumpMap:Oe,normalMap:ke,displacementMap:f&&Me,emissiveMap:tt,normalMapObjectSpace:ke&&x.normalMapType===Sc,normalMapTangentSpace:ke&&x.normalMapType===cl,metalnessMap:xe,roughnessMap:R,anisotropy:M,anisotropyMap:ae,clearcoat:O,clearcoatMap:fe,clearcoatNormalMap:Ve,clearcoatRoughnessMap:Q,dispersion:Y,iridescence:K,iridescenceMap:pe,iridescenceThicknessMap:we,sheen:Z,sheenColorMap:Te,sheenRoughnessMap:me,specularMap:He,specularColorMap:Le,specularIntensityMap:et,transmission:ve,transmissionMap:U,thicknessMap:ne,gradientMap:X,opaque:x.transparent===!1&&x.blending===di&&x.alphaToCoverage===!1,alphaMap:$,alphaTest:le,alphaHash:oe,combine:x.combine,mapUv:st&&v(x.map.channel),aoMapUv:I&&v(x.aoMap.channel),lightMapUv:Ot&&v(x.lightMap.channel),bumpMapUv:Oe&&v(x.bumpMap.channel),normalMapUv:ke&&v(x.normalMap.channel),displacementMapUv:Me&&v(x.displacementMap.channel),emissiveMapUv:tt&&v(x.emissiveMap.channel),metalnessMapUv:xe&&v(x.metalnessMap.channel),roughnessMapUv:R&&v(x.roughnessMap.channel),anisotropyMapUv:ae&&v(x.anisotropyMap.channel),clearcoatMapUv:fe&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(x.sheenRoughnessMap.channel),specularMapUv:He&&v(x.specularMap.channel),specularColorMapUv:Le&&v(x.specularColorMap.channel),specularIntensityMapUv:et&&v(x.specularIntensityMap.channel),transmissionMapUv:U&&v(x.transmissionMap.channel),thicknessMapUv:ne&&v(x.thicknessMap.channel),alphaMapUv:$&&v(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ke||M),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(st||$),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:be,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Fe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&b.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:st&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===Ke,decodeVideoTextureEmissive:tt&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===Ke,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===dt,flipSided:x.side===Dt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Pe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&x.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return yt.vertexUv1s=h.has(1),yt.vertexUv2s=h.has(2),yt.vertexUv3s=h.has(3),h.clear(),yt}function m(x){const _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(const b in x.defines)_.push(b),_.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(w(_,x),S(_,x),_.push(s.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function w(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function S(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function y(x){const _=g[x.type];let b;if(_){const N=Qt[_];b=fh.clone(N.uniforms)}else b=x.uniforms;return b}function A(x,_){let b;for(let N=0,D=d.length;N<D;N++){const G=d[N];if(G.cacheKey===_){b=G,++b.usedTimes;break}}return b===void 0&&(b=new tm(s,_,x,r),d.push(b)),b}function C(x){if(--x.usedTimes===0){const _=d.indexOf(x);d[_]=d[d.length-1],d.pop(),x.destroy()}}function T(x){l.remove(x)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:A,releaseProgram:C,releaseShaderCache:T,programs:d,dispose:P}}function am(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function om(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ko(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ho(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(c,f,u,g,v,p){let m=s[e];return m===void 0?(m={id:c.id,object:c,geometry:f,material:u,groupOrder:g,renderOrder:c.renderOrder,z:v,group:p},s[e]=m):(m.id=c.id,m.object=c,m.geometry=f,m.material=u,m.groupOrder=g,m.renderOrder=c.renderOrder,m.z=v,m.group=p),e++,m}function o(c,f,u,g,v,p){const m=a(c,f,u,g,v,p);u.transmission>0?n.push(m):u.transparent===!0?i.push(m):t.push(m)}function l(c,f,u,g,v,p){const m=a(c,f,u,g,v,p);u.transmission>0?n.unshift(m):u.transparent===!0?i.unshift(m):t.unshift(m)}function h(c,f){t.length>1&&t.sort(c||om),n.length>1&&n.sort(f||ko),i.length>1&&i.sort(f||ko)}function d(){for(let c=e,f=s.length;c<f;c++){const u=s[c];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:d,sort:h}}function lm(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Ho,s.set(n,[a])):i>=r.length?(a=new Ho,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function cm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ue};break;case"SpotLight":t={position:new L,direction:new L,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function hm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let um=0;function dm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function fm(s){const e=new cm,t=hm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);const i=new L,r=new je,a=new je;function o(h){let d=0,c=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let u=0,g=0,v=0,p=0,m=0,w=0,S=0,y=0,A=0,C=0,T=0;h.sort(dm);for(let x=0,_=h.length;x<_;x++){const b=h[x],N=b.color,D=b.intensity,G=b.distance,z=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=N.r*D,c+=N.g*D,f+=N.b*D;else if(b.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(b.sh.coefficients[V],D);T++}else if(b.isDirectionalLight){const V=e.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const j=b.shadow,W=t.get(b);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=z,n.directionalShadowMatrix[u]=b.shadow.matrix,w++}n.directional[u]=V,u++}else if(b.isSpotLight){const V=e.get(b);V.position.setFromMatrixPosition(b.matrixWorld),V.color.copy(N).multiplyScalar(D),V.distance=G,V.coneCos=Math.cos(b.angle),V.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),V.decay=b.decay,n.spot[v]=V;const j=b.shadow;if(b.map&&(n.spotLightMap[A]=b.map,A++,j.updateMatrices(b),b.castShadow&&C++),n.spotLightMatrix[v]=j.matrix,b.castShadow){const W=t.get(b);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=z,y++}v++}else if(b.isRectAreaLight){const V=e.get(b);V.color.copy(N).multiplyScalar(D),V.halfWidth.set(b.width*.5,0,0),V.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=V,p++}else if(b.isPointLight){const V=e.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),V.distance=b.distance,V.decay=b.decay,b.castShadow){const j=b.shadow,W=t.get(b);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=b.shadow.matrix,S++}n.point[g]=V,g++}else if(b.isHemisphereLight){const V=e.get(b);V.skyColor.copy(b.color).multiplyScalar(D),V.groundColor.copy(b.groundColor).multiplyScalar(D),n.hemi[m]=V,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=te.LTC_FLOAT_1,n.rectAreaLTC2=te.LTC_FLOAT_2):(n.rectAreaLTC1=te.LTC_HALF_1,n.rectAreaLTC2=te.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=c,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==u||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==w||P.numPointShadows!==S||P.numSpotShadows!==y||P.numSpotMaps!==A||P.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,P.directionalLength=u,P.pointLength=g,P.spotLength=v,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=w,P.numPointShadows=S,P.numSpotShadows=y,P.numSpotMaps=A,P.numLightProbes=T,n.version=um++)}function l(h,d){let c=0,f=0,u=0,g=0,v=0;const p=d.matrixWorldInverse;for(let m=0,w=h.length;m<w;m++){const S=h[m];if(S.isDirectionalLight){const y=n.directional[c];y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),c++}else if(S.isSpotLight){const y=n.spot[u];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),u++}else if(S.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function Go(s){const e=new fm(s),t=[],n=[];function i(d){h.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function pm(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Go(s),e.set(i,[o])):r>=a.length?(o=new Go(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const mm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gm=`uniform sampler2D shadow_pass;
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
}`;function _m(s,e,t){let n=new xa;const i=new ue,r=new ue,a=new Je,o=new Oh({depthPacking:Mc}),l=new kh,h={},d=t.maxTextureSize,c={[Rn]:Dt,[Dt]:Rn,[dt]:dt},f=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:mm,fragmentShader:gm}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new Lt;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ce(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let m=this.type;this.render=function(C,T,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const x=s.getRenderTarget(),_=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),N=s.state;N.setBlending(An),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=m!==fn&&this.type===fn,G=m===fn&&this.type!==fn;for(let z=0,V=C.length;z<V;z++){const j=C[z],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const se=W.getFrameExtents();if(i.multiply(se),r.copy(W.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/se.x),i.x=r.x*se.x,W.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/se.y),i.y=r.y*se.y,W.mapSize.y=r.y)),W.map===null||D===!0||G===!0){const ye=this.type!==fn?{minFilter:zt,magFilter:zt}:{};W.map!==null&&W.map.dispose(),W.map=new Xn(i.x,i.y,ye),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const de=W.getViewportCount();for(let ye=0;ye<de;ye++){const Fe=W.getViewport(ye);a.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),N.viewport(a),W.updateMatrices(j,ye),n=W.getFrustum(),y(T,P,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===fn&&w(W,P),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(x,_,b)};function w(C,T){const P=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Xn(i.x,i.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(T,null,P,f,v,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(T,null,P,u,v,null)}function S(C,T,P,x){let _=null;const b=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(b!==void 0)_=b;else if(_=P.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=_.uuid,D=T.uuid;let G=h[N];G===void 0&&(G={},h[N]=G);let z=G[D];z===void 0&&(z=_.clone(),G[D]=z,T.addEventListener("dispose",A)),_=z}if(_.visible=T.visible,_.wireframe=T.wireframe,x===fn?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:c[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=s.properties.get(_);N.light=P}return _}function y(C,T,P,x,_){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===fn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);const D=e.update(C),G=C.material;if(Array.isArray(G)){const z=D.groups;for(let V=0,j=z.length;V<j;V++){const W=z[V],se=G[W.materialIndex];if(se&&se.visible){const de=S(C,se,x,_);C.onBeforeShadow(s,C,T,P,D,de,W),s.renderBufferDirect(P,null,D,de,C,W),C.onAfterShadow(s,C,T,P,D,de,W)}}}else if(G.visible){const z=S(C,G,x,_);C.onBeforeShadow(s,C,T,P,D,z,null),s.renderBufferDirect(P,null,D,z,C,null),C.onAfterShadow(s,C,T,P,D,z,null)}}const N=C.children;for(let D=0,G=N.length;D<G;D++)y(N[D],T,P,x,_)}function A(C){C.target.removeEventListener("dispose",A);for(const P in h){const x=h[P],_=C.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}const vm={[Er]:wr,[br]:Cr,[Tr]:Rr,[mi]:Ar,[wr]:Er,[Cr]:br,[Rr]:Tr,[Ar]:mi};function xm(s,e){function t(){let U=!1;const ne=new Je;let X=null;const $=new Je(0,0,0,0);return{setMask:function(le){X!==le&&!U&&(s.colorMask(le,le,le,le),X=le)},setLocked:function(le){U=le},setClear:function(le,oe,Pe,ot,yt){yt===!0&&(le*=ot,oe*=ot,Pe*=ot),ne.set(le,oe,Pe,ot),$.equals(ne)===!1&&(s.clearColor(le,oe,Pe,ot),$.copy(ne))},reset:function(){U=!1,X=null,$.set(-1,0,0,0)}}}function n(){let U=!1,ne=!1,X=null,$=null,le=null;return{setReversed:function(oe){if(ne!==oe){const Pe=e.get("EXT_clip_control");ne?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);const ot=le;le=null,this.setClear(ot)}ne=oe},getReversed:function(){return ne},setTest:function(oe){oe?re(s.DEPTH_TEST):be(s.DEPTH_TEST)},setMask:function(oe){X!==oe&&!U&&(s.depthMask(oe),X=oe)},setFunc:function(oe){if(ne&&(oe=vm[oe]),$!==oe){switch(oe){case Er:s.depthFunc(s.NEVER);break;case wr:s.depthFunc(s.ALWAYS);break;case br:s.depthFunc(s.LESS);break;case mi:s.depthFunc(s.LEQUAL);break;case Tr:s.depthFunc(s.EQUAL);break;case Ar:s.depthFunc(s.GEQUAL);break;case Cr:s.depthFunc(s.GREATER);break;case Rr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$=oe}},setLocked:function(oe){U=oe},setClear:function(oe){le!==oe&&(ne&&(oe=1-oe),s.clearDepth(oe),le=oe)},reset:function(){U=!1,X=null,$=null,le=null,ne=!1}}}function i(){let U=!1,ne=null,X=null,$=null,le=null,oe=null,Pe=null,ot=null,yt=null;return{setTest:function($e){U||($e?re(s.STENCIL_TEST):be(s.STENCIL_TEST))},setMask:function($e){ne!==$e&&!U&&(s.stencilMask($e),ne=$e)},setFunc:function($e,Wt,on){(X!==$e||$!==Wt||le!==on)&&(s.stencilFunc($e,Wt,on),X=$e,$=Wt,le=on)},setOp:function($e,Wt,on){(oe!==$e||Pe!==Wt||ot!==on)&&(s.stencilOp($e,Wt,on),oe=$e,Pe=Wt,ot=on)},setLocked:function($e){U=$e},setClear:function($e){yt!==$e&&(s.clearStencil($e),yt=$e)},reset:function(){U=!1,ne=null,X=null,$=null,le=null,oe=null,Pe=null,ot=null,yt=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,h=new WeakMap;let d={},c={},f=new WeakMap,u=[],g=null,v=!1,p=null,m=null,w=null,S=null,y=null,A=null,C=null,T=new Ue(0,0,0),P=0,x=!1,_=null,b=null,N=null,D=null,G=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,j=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=j>=2);let se=null,de={};const ye=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),Qe=new Je().fromArray(ye),q=new Je().fromArray(Fe);function ee(U,ne,X,$){const le=new Uint8Array(4),oe=s.createTexture();s.bindTexture(U,oe),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pe=0;Pe<X;Pe++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,le):s.texImage2D(ne+Pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,le);return oe}const _e={};_e[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),_e[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_e[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(s.DEPTH_TEST),a.setFunc(mi),Oe(!1),ke(Ua),re(s.CULL_FACE),I(An);function re(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function be(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function Ce(U,ne){return c[U]!==ne?(s.bindFramebuffer(U,ne),c[U]=ne,U===s.DRAW_FRAMEBUFFER&&(c[s.FRAMEBUFFER]=ne),U===s.FRAMEBUFFER&&(c[s.DRAW_FRAMEBUFFER]=ne),!0):!1}function Be(U,ne){let X=u,$=!1;if(U){X=f.get(ne),X===void 0&&(X=[],f.set(ne,X));const le=U.textures;if(X.length!==le.length||X[0]!==s.COLOR_ATTACHMENT0){for(let oe=0,Pe=le.length;oe<Pe;oe++)X[oe]=s.COLOR_ATTACHMENT0+oe;X.length=le.length,$=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,$=!0);$&&s.drawBuffers(X)}function st(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const Ge={[kn]:s.FUNC_ADD,[ql]:s.FUNC_SUBTRACT,[Yl]:s.FUNC_REVERSE_SUBTRACT};Ge[$l]=s.MIN,Ge[jl]=s.MAX;const ct={[Kl]:s.ZERO,[Jl]:s.ONE,[Ql]:s.SRC_COLOR,[Mr]:s.SRC_ALPHA,[rc]:s.SRC_ALPHA_SATURATE,[ic]:s.DST_COLOR,[tc]:s.DST_ALPHA,[ec]:s.ONE_MINUS_SRC_COLOR,[Sr]:s.ONE_MINUS_SRC_ALPHA,[sc]:s.ONE_MINUS_DST_COLOR,[nc]:s.ONE_MINUS_DST_ALPHA,[ac]:s.CONSTANT_COLOR,[oc]:s.ONE_MINUS_CONSTANT_COLOR,[lc]:s.CONSTANT_ALPHA,[cc]:s.ONE_MINUS_CONSTANT_ALPHA};function I(U,ne,X,$,le,oe,Pe,ot,yt,$e){if(U===An){v===!0&&(be(s.BLEND),v=!1);return}if(v===!1&&(re(s.BLEND),v=!0),U!==Zl){if(U!==p||$e!==x){if((m!==kn||y!==kn)&&(s.blendEquation(s.FUNC_ADD),m=kn,y=kn),$e)switch(U){case di:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Na:s.blendFunc(s.ONE,s.ONE);break;case Fa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ba:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case di:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Na:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Fa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ba:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,S=null,A=null,C=null,T.set(0,0,0),P=0,p=U,x=$e}return}le=le||ne,oe=oe||X,Pe=Pe||$,(ne!==m||le!==y)&&(s.blendEquationSeparate(Ge[ne],Ge[le]),m=ne,y=le),(X!==w||$!==S||oe!==A||Pe!==C)&&(s.blendFuncSeparate(ct[X],ct[$],ct[oe],ct[Pe]),w=X,S=$,A=oe,C=Pe),(ot.equals(T)===!1||yt!==P)&&(s.blendColor(ot.r,ot.g,ot.b,yt),T.copy(ot),P=yt),p=U,x=!1}function Ot(U,ne){U.side===dt?be(s.CULL_FACE):re(s.CULL_FACE);let X=U.side===Dt;ne&&(X=!X),Oe(X),U.blending===di&&U.transparent===!1?I(An):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const $=U.stencilWrite;o.setTest($),$&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):be(s.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(U){_!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),_=U)}function ke(U){U!==Wl?(re(s.CULL_FACE),U!==b&&(U===Ua?s.cullFace(s.BACK):U===Xl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):be(s.CULL_FACE),b=U}function Me(U){U!==N&&(V&&s.lineWidth(U),N=U)}function tt(U,ne,X){U?(re(s.POLYGON_OFFSET_FILL),(D!==ne||G!==X)&&(s.polygonOffset(ne,X),D=ne,G=X)):be(s.POLYGON_OFFSET_FILL)}function xe(U){U?re(s.SCISSOR_TEST):be(s.SCISSOR_TEST)}function R(U){U===void 0&&(U=s.TEXTURE0+z-1),se!==U&&(s.activeTexture(U),se=U)}function M(U,ne,X){X===void 0&&(se===null?X=s.TEXTURE0+z-1:X=se);let $=de[X];$===void 0&&($={type:void 0,texture:void 0},de[X]=$),($.type!==U||$.texture!==ne)&&(se!==X&&(s.activeTexture(X),se=X),s.bindTexture(U,ne||_e[U]),$.type=U,$.texture=ne)}function O(){const U=de[se];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ve(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(U){Qe.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Qe.copy(U))}function me(U){q.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function He(U,ne){let X=h.get(ne);X===void 0&&(X=new WeakMap,h.set(ne,X));let $=X.get(U);$===void 0&&($=s.getUniformBlockIndex(ne,U.name),X.set(U,$))}function Le(U,ne){const $=h.get(ne).get(U);l.get(ne)!==$&&(s.uniformBlockBinding(ne,$,U.__bindingPointIndex),l.set(ne,$))}function et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},se=null,de={},c={},f=new WeakMap,u=[],g=null,v=!1,p=null,m=null,w=null,S=null,y=null,A=null,C=null,T=new Ue(0,0,0),P=0,x=!1,_=null,b=null,N=null,D=null,G=null,Qe.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:be,bindFramebuffer:Ce,drawBuffers:Be,useProgram:st,setBlending:I,setMaterial:Ot,setFlipSided:Oe,setCullFace:ke,setLineWidth:Me,setPolygonOffset:tt,setScissorTest:xe,activeTexture:R,bindTexture:M,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:K,texImage2D:pe,texImage3D:we,updateUBOMapping:He,uniformBlockBinding:Le,texStorage2D:Ve,texStorage3D:Q,texSubImage2D:Z,texSubImage3D:ve,compressedTexSubImage2D:ae,compressedTexSubImage3D:fe,scissor:Te,viewport:me,reset:et}}function ym(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ue,d=new WeakMap;let c;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return u?new OffscreenCanvas(R,M):Ls("canvas")}function v(R,M,O){let Y=1;const K=xe(R);if((K.width>O||K.height>O)&&(Y=O/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(Y*K.width),ve=Math.floor(Y*K.height);c===void 0&&(c=g(Z,ve));const ae=M?g(Z,ve):c;return ae.width=Z,ae.height=ve,ae.getContext("2d").drawImage(R,0,0,Z,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Z+"x"+ve+")."),ae}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function p(R){return R.generateMipmaps}function m(R){s.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(R,M,O,Y,K=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=M;if(M===s.RED&&(O===s.FLOAT&&(Z=s.R32F),O===s.HALF_FLOAT&&(Z=s.R16F),O===s.UNSIGNED_BYTE&&(Z=s.R8)),M===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(Z=s.R8UI),O===s.UNSIGNED_SHORT&&(Z=s.R16UI),O===s.UNSIGNED_INT&&(Z=s.R32UI),O===s.BYTE&&(Z=s.R8I),O===s.SHORT&&(Z=s.R16I),O===s.INT&&(Z=s.R32I)),M===s.RG&&(O===s.FLOAT&&(Z=s.RG32F),O===s.HALF_FLOAT&&(Z=s.RG16F),O===s.UNSIGNED_BYTE&&(Z=s.RG8)),M===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(Z=s.RG8UI),O===s.UNSIGNED_SHORT&&(Z=s.RG16UI),O===s.UNSIGNED_INT&&(Z=s.RG32UI),O===s.BYTE&&(Z=s.RG8I),O===s.SHORT&&(Z=s.RG16I),O===s.INT&&(Z=s.RG32I)),M===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),O===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),O===s.UNSIGNED_INT&&(Z=s.RGB32UI),O===s.BYTE&&(Z=s.RGB8I),O===s.SHORT&&(Z=s.RGB16I),O===s.INT&&(Z=s.RGB32I)),M===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),O===s.UNSIGNED_INT&&(Z=s.RGBA32UI),O===s.BYTE&&(Z=s.RGBA8I),O===s.SHORT&&(Z=s.RGBA16I),O===s.INT&&(Z=s.RGBA32I)),M===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),M===s.RGBA){const ve=K?Ps:Ze.getTransfer(Y);O===s.FLOAT&&(Z=s.RGBA32F),O===s.HALF_FLOAT&&(Z=s.RGBA16F),O===s.UNSIGNED_BYTE&&(Z=ve===Ke?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(R,M){let O;return R?M===null||M===Wn||M===vi?O=s.DEPTH24_STENCIL8:M===tn?O=s.DEPTH32F_STENCIL8:M===Xi&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Wn||M===vi?O=s.DEPTH_COMPONENT24:M===tn?O=s.DEPTH_COMPONENT32F:M===Xi&&(O=s.DEPTH_COMPONENT16),O}function A(R,M){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==zt&&R.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function C(R){const M=R.target;M.removeEventListener("dispose",C),P(M),M.isVideoTexture&&d.delete(M)}function T(R){const M=R.target;M.removeEventListener("dispose",T),_(M)}function P(R){const M=n.get(R);if(M.__webglInit===void 0)return;const O=R.source,Y=f.get(O);if(Y){const K=Y[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&x(R),Object.keys(Y).length===0&&f.delete(O)}n.remove(R)}function x(R){const M=n.get(R);s.deleteTexture(M.__webglTexture);const O=R.source,Y=f.get(O);delete Y[M.__cacheKey],a.memory.textures--}function _(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let K=0;K<M.__webglFramebuffer[Y].length;K++)s.deleteFramebuffer(M.__webglFramebuffer[Y][K]);else s.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)s.deleteFramebuffer(M.__webglFramebuffer[Y]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=R.textures;for(let Y=0,K=O.length;Y<K;Y++){const Z=n.get(O[Y]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(O[Y])}n.remove(R)}let b=0;function N(){b=0}function D(){const R=b;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),b+=1,R}function G(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function z(R,M){const O=n.get(R);if(R.isVideoTexture&&Me(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){const Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,R,M);return}}t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+M)}function V(R,M){const O=n.get(R);if(R.version>0&&O.__version!==R.version){q(O,R,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+M)}function j(R,M){const O=n.get(R);if(R.version>0&&O.__version!==R.version){q(O,R,M);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+M)}function W(R,M){const O=n.get(R);if(R.version>0&&O.__version!==R.version){ee(O,R,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+M)}const se={[Wi]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[Lr]:s.MIRRORED_REPEAT},de={[zt]:s.NEAREST,[xc]:s.NEAREST_MIPMAP_NEAREST,[Qi]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[ks]:s.LINEAR_MIPMAP_NEAREST,[Vn]:s.LINEAR_MIPMAP_LINEAR},ye={[Ec]:s.NEVER,[Rc]:s.ALWAYS,[wc]:s.LESS,[hl]:s.LEQUAL,[bc]:s.EQUAL,[Cc]:s.GEQUAL,[Tc]:s.GREATER,[Ac]:s.NOTEQUAL};function Fe(R,M){if(M.type===tn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===ks||M.magFilter===Qi||M.magFilter===Vn||M.minFilter===en||M.minFilter===ks||M.minFilter===Qi||M.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,se[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,se[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,se[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,de[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,de[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ye[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===zt||M.minFilter!==Qi&&M.minFilter!==Vn||M.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Qe(R,M){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",C));const Y=M.source;let K=f.get(Y);K===void 0&&(K={},f.set(Y,K));const Z=G(M);if(Z!==R.__cacheKey){K[Z]===void 0&&(K[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),K[Z].usedTimes++;const ve=K[R.__cacheKey];ve!==void 0&&(K[R.__cacheKey].usedTimes--,ve.usedTimes===0&&x(M)),R.__cacheKey=Z,R.__webglTexture=K[Z].texture}return O}function q(R,M,O){let Y=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=s.TEXTURE_3D);const K=Qe(R,M),Z=M.source;t.bindTexture(Y,R.__webglTexture,s.TEXTURE0+O);const ve=n.get(Z);if(Z.version!==ve.__version||K===!0){t.activeTexture(s.TEXTURE0+O);const ae=Ze.getPrimaries(Ze.workingColorSpace),fe=M.colorSpace===Tn?null:Ze.getPrimaries(M.colorSpace),Ve=M.colorSpace===Tn||ae===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Q=v(M.image,!1,i.maxTextureSize);Q=tt(M,Q);const pe=r.convert(M.format,M.colorSpace),we=r.convert(M.type);let Te=S(M.internalFormat,pe,we,M.colorSpace,M.isVideoTexture);Fe(Y,M);let me;const He=M.mipmaps,Le=M.isVideoTexture!==!0,et=ve.__version===void 0||K===!0,U=Z.dataReady,ne=A(M,Q);if(M.isDepthTexture)Te=y(M.format===xi,M.type),et&&(Le?t.texStorage2D(s.TEXTURE_2D,1,Te,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,Te,Q.width,Q.height,0,pe,we,null));else if(M.isDataTexture)if(He.length>0){Le&&et&&t.texStorage2D(s.TEXTURE_2D,ne,Te,He[0].width,He[0].height);for(let X=0,$=He.length;X<$;X++)me=He[X],Le?U&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,me.width,me.height,pe,we,me.data):t.texImage2D(s.TEXTURE_2D,X,Te,me.width,me.height,0,pe,we,me.data);M.generateMipmaps=!1}else Le?(et&&t.texStorage2D(s.TEXTURE_2D,ne,Te,Q.width,Q.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,pe,we,Q.data)):t.texImage2D(s.TEXTURE_2D,0,Te,Q.width,Q.height,0,pe,we,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Le&&et&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ne,Te,He[0].width,He[0].height,Q.depth);for(let X=0,$=He.length;X<$;X++)if(me=He[X],M.format!==jt)if(pe!==null)if(Le){if(U)if(M.layerUpdates.size>0){const le=vo(me.width,me.height,M.format,M.type);for(const oe of M.layerUpdates){const Pe=me.data.subarray(oe*le/me.data.BYTES_PER_ELEMENT,(oe+1)*le/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,oe,me.width,me.height,1,pe,Pe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,me.width,me.height,Q.depth,pe,me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Te,me.width,me.height,Q.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,me.width,me.height,Q.depth,pe,we,me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,Te,me.width,me.height,Q.depth,0,pe,we,me.data)}else{Le&&et&&t.texStorage2D(s.TEXTURE_2D,ne,Te,He[0].width,He[0].height);for(let X=0,$=He.length;X<$;X++)me=He[X],M.format!==jt?pe!==null?Le?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(s.TEXTURE_2D,X,Te,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?U&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,me.width,me.height,pe,we,me.data):t.texImage2D(s.TEXTURE_2D,X,Te,me.width,me.height,0,pe,we,me.data)}else if(M.isDataArrayTexture)if(Le){if(et&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ne,Te,Q.width,Q.height,Q.depth),U)if(M.layerUpdates.size>0){const X=vo(Q.width,Q.height,M.format,M.type);for(const $ of M.layerUpdates){const le=Q.data.subarray($*X/Q.data.BYTES_PER_ELEMENT,($+1)*X/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,Q.width,Q.height,1,pe,we,le)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pe,we,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Te,Q.width,Q.height,Q.depth,0,pe,we,Q.data);else if(M.isData3DTexture)Le?(et&&t.texStorage3D(s.TEXTURE_3D,ne,Te,Q.width,Q.height,Q.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pe,we,Q.data)):t.texImage3D(s.TEXTURE_3D,0,Te,Q.width,Q.height,Q.depth,0,pe,we,Q.data);else if(M.isFramebufferTexture){if(et)if(Le)t.texStorage2D(s.TEXTURE_2D,ne,Te,Q.width,Q.height);else{let X=Q.width,$=Q.height;for(let le=0;le<ne;le++)t.texImage2D(s.TEXTURE_2D,le,Te,X,$,0,pe,we,null),X>>=1,$>>=1}}else if(He.length>0){if(Le&&et){const X=xe(He[0]);t.texStorage2D(s.TEXTURE_2D,ne,Te,X.width,X.height)}for(let X=0,$=He.length;X<$;X++)me=He[X],Le?U&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,pe,we,me):t.texImage2D(s.TEXTURE_2D,X,Te,pe,we,me);M.generateMipmaps=!1}else if(Le){if(et){const X=xe(Q);t.texStorage2D(s.TEXTURE_2D,ne,Te,X.width,X.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,we,Q)}else t.texImage2D(s.TEXTURE_2D,0,Te,pe,we,Q);p(M)&&m(Y),ve.__version=Z.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ee(R,M,O){if(M.image.length!==6)return;const Y=Qe(R,M),K=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+O);const Z=n.get(K);if(K.version!==Z.__version||Y===!0){t.activeTexture(s.TEXTURE0+O);const ve=Ze.getPrimaries(Ze.workingColorSpace),ae=M.colorSpace===Tn?null:Ze.getPrimaries(M.colorSpace),fe=M.colorSpace===Tn||ve===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Ve=M.isCompressedTexture||M.image[0].isCompressedTexture,Q=M.image[0]&&M.image[0].isDataTexture,pe=[];for(let $=0;$<6;$++)!Ve&&!Q?pe[$]=v(M.image[$],!0,i.maxCubemapSize):pe[$]=Q?M.image[$].image:M.image[$],pe[$]=tt(M,pe[$]);const we=pe[0],Te=r.convert(M.format,M.colorSpace),me=r.convert(M.type),He=S(M.internalFormat,Te,me,M.colorSpace),Le=M.isVideoTexture!==!0,et=Z.__version===void 0||Y===!0,U=K.dataReady;let ne=A(M,we);Fe(s.TEXTURE_CUBE_MAP,M);let X;if(Ve){Le&&et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ne,He,we.width,we.height);for(let $=0;$<6;$++){X=pe[$].mipmaps;for(let le=0;le<X.length;le++){const oe=X[le];M.format!==jt?Te!==null?Le?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,le,0,0,oe.width,oe.height,Te,oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,le,He,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,le,0,0,oe.width,oe.height,Te,me,oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,le,He,oe.width,oe.height,0,Te,me,oe.data)}}}else{if(X=M.mipmaps,Le&&et){X.length>0&&ne++;const $=xe(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ne,He,$.width,$.height)}for(let $=0;$<6;$++)if(Q){Le?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,pe[$].width,pe[$].height,Te,me,pe[$].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,He,pe[$].width,pe[$].height,0,Te,me,pe[$].data);for(let le=0;le<X.length;le++){const Pe=X[le].image[$].image;Le?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,le+1,0,0,Pe.width,Pe.height,Te,me,Pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,le+1,He,Pe.width,Pe.height,0,Te,me,Pe.data)}}else{Le?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Te,me,pe[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,He,Te,me,pe[$]);for(let le=0;le<X.length;le++){const oe=X[le];Le?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,le+1,0,0,Te,me,oe.image[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,le+1,He,Te,me,oe.image[$])}}}p(M)&&m(s.TEXTURE_CUBE_MAP),Z.__version=K.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function _e(R,M,O,Y,K,Z){const ve=r.convert(O.format,O.colorSpace),ae=r.convert(O.type),fe=S(O.internalFormat,ve,ae,O.colorSpace),Ve=n.get(M),Q=n.get(O);if(Q.__renderTarget=M,!Ve.__hasExternalTextures){const pe=Math.max(1,M.width>>Z),we=Math.max(1,M.height>>Z);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,Z,fe,pe,we,M.depth,0,ve,ae,null):t.texImage2D(K,Z,fe,pe,we,0,ve,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ke(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,K,Q.__webglTexture,0,Oe(M)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,K,Q.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(R,M,O){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){const Y=M.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,Z=y(M.stencilBuffer,K),ve=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=Oe(M);ke(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,Z,M.width,M.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,Z,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Z,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,R)}else{const Y=M.textures;for(let K=0;K<Y.length;K++){const Z=Y[K],ve=r.convert(Z.format,Z.colorSpace),ae=r.convert(Z.type),fe=S(Z.internalFormat,ve,ae,Z.colorSpace),Ve=Oe(M);O&&ke(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve,fe,M.width,M.height):ke(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve,fe,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,fe,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);const K=Y.__webglTexture,Z=Oe(M);if(M.depthTexture.format===fi)ke(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(M.depthTexture.format===xi)ke(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ce(R){const M=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const Y=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){const K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=Y}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");be(M.__webglFramebuffer,R)}else if(O){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=s.createRenderbuffer(),re(M.__webglDepthbuffer[Y],R,!1);else{const K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),re(M.__webglDepthbuffer,R,!1);else{const Y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,K)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(R,M,O){const Y=n.get(R);M!==void 0&&_e(Y.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Ce(R)}function st(R){const M=R.texture,O=n.get(R),Y=n.get(M);R.addEventListener("dispose",T);const K=R.textures,Z=R.isWebGLCubeRenderTarget===!0,ve=K.length>1;if(ve||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=M.version,a.memory.textures++),Z){O.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ae]=[];for(let fe=0;fe<M.mipmaps.length;fe++)O.__webglFramebuffer[ae][fe]=s.createFramebuffer()}else O.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ae=0;ae<M.mipmaps.length;ae++)O.__webglFramebuffer[ae]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(ve)for(let ae=0,fe=K.length;ae<fe;ae++){const Ve=n.get(K[ae]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ke(R)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ae=0;ae<K.length;ae++){const fe=K[ae];O.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ae]);const Ve=r.convert(fe.format,fe.colorSpace),Q=r.convert(fe.type),pe=S(fe.internalFormat,Ve,Q,fe.colorSpace,R.isXRRenderTarget===!0),we=Oe(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,we,pe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,O.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),re(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,M);for(let ae=0;ae<6;ae++)if(M.mipmaps&&M.mipmaps.length>0)for(let fe=0;fe<M.mipmaps.length;fe++)_e(O.__webglFramebuffer[ae][fe],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,fe);else _e(O.__webglFramebuffer[ae],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);p(M)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ae=0,fe=K.length;ae<fe;ae++){const Ve=K[ae],Q=n.get(Ve);t.bindTexture(s.TEXTURE_2D,Q.__webglTexture),Fe(s.TEXTURE_2D,Ve),_e(O.__webglFramebuffer,R,Ve,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,0),p(Ve)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,Y.__webglTexture),Fe(ae,M),M.mipmaps&&M.mipmaps.length>0)for(let fe=0;fe<M.mipmaps.length;fe++)_e(O.__webglFramebuffer[fe],R,M,s.COLOR_ATTACHMENT0,ae,fe);else _e(O.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,ae,0);p(M)&&m(ae),t.unbindTexture()}R.depthBuffer&&Ce(R)}function Ge(R){const M=R.textures;for(let O=0,Y=M.length;O<Y;O++){const K=M[O];if(p(K)){const Z=w(R),ve=n.get(K).__webglTexture;t.bindTexture(Z,ve),m(Z),t.unbindTexture()}}}const ct=[],I=[];function Ot(R){if(R.samples>0){if(ke(R)===!1){const M=R.textures,O=R.width,Y=R.height;let K=s.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(R),ae=M.length>1;if(ae)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);const Ve=n.get(M[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ve,0)}s.blitFramebuffer(0,0,O,Y,0,0,O,Y,K,s.NEAREST),l===!0&&(ct.length=0,I.length=0,ct.push(s.COLOR_ATTACHMENT0+fe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ct.push(Z),I.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);const Ve=n.get(M[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,Ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Oe(R){return Math.min(i.maxSamples,R.samples)}function ke(R){const M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Me(R){const M=a.render.frame;d.get(R)!==M&&(d.set(R,M),R.update())}function tt(R,M){const O=R.colorSpace,Y=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==yi&&O!==Tn&&(Ze.getTransfer(O)===Ke?(Y!==jt||K!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function xe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=Be,this.setupRenderTarget=st,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ke}function Mm(s,e){function t(n,i=Tn){let r;const a=Ze.getTransfer(i);if(n===_n)return s.UNSIGNED_BYTE;if(n===ca)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===el)return s.BYTE;if(n===tl)return s.SHORT;if(n===Xi)return s.UNSIGNED_SHORT;if(n===la)return s.INT;if(n===Wn)return s.UNSIGNED_INT;if(n===tn)return s.FLOAT;if(n===qi)return s.HALF_FLOAT;if(n===il)return s.ALPHA;if(n===sl)return s.RGB;if(n===jt)return s.RGBA;if(n===rl)return s.LUMINANCE;if(n===al)return s.LUMINANCE_ALPHA;if(n===fi)return s.DEPTH_COMPONENT;if(n===xi)return s.DEPTH_STENCIL;if(n===ua)return s.RED;if(n===da)return s.RED_INTEGER;if(n===ol)return s.RG;if(n===fa)return s.RG_INTEGER;if(n===pa)return s.RGBA_INTEGER;if(n===ws||n===bs||n===Ts||n===As)if(a===Ke)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===As)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===As)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ir||n===Ur||n===Nr||n===Fr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ur)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Br||n===zr||n===Or)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Br||n===zr)return a===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Or)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kr||n===Hr||n===Gr||n===Vr||n===Wr||n===Xr||n===Zr||n===qr||n===Yr||n===$r||n===jr||n===Kr||n===Jr||n===Qr)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$r)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qr)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cs||n===ea||n===ta)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cs)return a===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===na||n===ia||n===sa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Sm={type:"move"};class xr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(h,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],f=d.position.distanceTo(c.position),u=.02,g=.005;h.inputState.pinching&&f>u+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=u-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Em=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wm=`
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

}`;class bm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Et,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Pn({vertexShader:Em,fragmentShader:wm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tm extends Ei{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,h=null,d=null,c=null,f=null,u=null,g=null;const v=new bm,p=t.getContextAttributes();let m=null,w=null;const S=[],y=[],A=new ue;let C=null;const T=new Ft;T.viewport=new Je;const P=new Ft;P.viewport=new Je;const x=[T,P],_=new Xh;let b=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=S[q];return ee===void 0&&(ee=new xr,S[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=S[q];return ee===void 0&&(ee=new xr,S[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=S[q];return ee===void 0&&(ee=new xr,S[q]=ee),ee.getHandSpace()};function D(q){const ee=y.indexOf(q.inputSource);if(ee===-1)return;const _e=S[ee];_e!==void 0&&(_e.update(q.inputSource,q.frame,h||a),_e.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",z);for(let q=0;q<S.length;q++){const ee=y[q];ee!==null&&(y[q]=null,S[q].disconnect(ee))}b=null,N=null,v.reset(),e.setRenderTarget(m),u=null,f=null,c=null,i=null,w=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return c},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",G),i.addEventListener("inputsourceschange",z),p.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let _e=null,re=null,be=null;p.depth&&(be=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=p.stencil?xi:fi,re=p.stencil?vi:Wn);const Ce={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};c=new XRWebGLBinding(i,t),f=c.createProjectionLayer(Ce),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Xn(f.textureWidth,f.textureHeight,{format:jt,type:_n,depthTexture:new Sl(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const _e={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new Xn(u.framebufferWidth,u.framebufferHeight,{format:jt,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}w.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),Qe.setContext(i),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(q){for(let ee=0;ee<q.removed.length;ee++){const _e=q.removed[ee],re=y.indexOf(_e);re>=0&&(y[re]=null,S[re].disconnect(_e))}for(let ee=0;ee<q.added.length;ee++){const _e=q.added[ee];let re=y.indexOf(_e);if(re===-1){for(let Ce=0;Ce<S.length;Ce++)if(Ce>=y.length){y.push(_e),re=Ce;break}else if(y[Ce]===null){y[Ce]=_e,re=Ce;break}if(re===-1)break}const be=S[re];be&&be.connect(_e)}}const V=new L,j=new L;function W(q,ee,_e){V.setFromMatrixPosition(ee.matrixWorld),j.setFromMatrixPosition(_e.matrixWorld);const re=V.distanceTo(j),be=ee.projectionMatrix.elements,Ce=_e.projectionMatrix.elements,Be=be[14]/(be[10]-1),st=be[14]/(be[10]+1),Ge=(be[9]+1)/be[5],ct=(be[9]-1)/be[5],I=(be[8]-1)/be[0],Ot=(Ce[8]+1)/Ce[0],Oe=Be*I,ke=Be*Ot,Me=re/(-I+Ot),tt=Me*-I;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(tt),q.translateZ(Me),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),be[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const xe=Be+Me,R=st+Me,M=Oe-tt,O=ke+(re-tt),Y=Ge*st/R*xe,K=ct*st/R*xe;q.projectionMatrix.makePerspective(M,O,Y,K,xe,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function se(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ee=q.near,_e=q.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(_e=v.depthFar)),_.near=P.near=T.near=ee,_.far=P.far=T.far=_e,(b!==_.near||N!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,N=_.far),T.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,_.layers.mask=T.layers.mask|P.layers.mask;const re=q.parent,be=_.cameras;se(_,re);for(let Ce=0;Ce<be.length;Ce++)se(be[Ce],re);be.length===2?W(_,T,P):_.projectionMatrix.copy(T.projectionMatrix),de(q,_,re)};function de(q,ee,_e){_e===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(_e.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Zi*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ye=null;function Fe(q,ee){if(d=ee.getViewerPose(h||a),g=ee,d!==null){const _e=d.views;u!==null&&(e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w));let re=!1;_e.length!==_.cameras.length&&(_.cameras.length=0,re=!0);for(let Ce=0;Ce<_e.length;Ce++){const Be=_e[Ce];let st=null;if(u!==null)st=u.getViewport(Be);else{const ct=c.getViewSubImage(f,Be);st=ct.viewport,Ce===0&&(e.setRenderTargetTextures(w,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),e.setRenderTarget(w))}let Ge=x[Ce];Ge===void 0&&(Ge=new Ft,Ge.layers.enable(Ce),Ge.viewport=new Je,x[Ce]=Ge),Ge.matrix.fromArray(Be.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Be.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(st.x,st.y,st.width,st.height),Ce===0&&(_.matrix.copy(Ge.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),re===!0&&_.cameras.push(Ge)}const be=i.enabledFeatures;if(be&&be.includes("depth-sensing")){const Ce=c.getDepthInformation(_e[0]);Ce&&Ce.isValid&&Ce.texture&&v.init(e,Ce,i.renderState)}}for(let _e=0;_e<S.length;_e++){const re=y[_e],be=S[_e];re!==null&&be!==void 0&&be.update(re,ee,h||a)}ye&&ye(q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const Qe=new Rl;Qe.setAnimationLoop(Fe),this.setAnimationLoop=function(q){ye=q},this.dispose=function(){}}}const zn=new sn,Am=new je;function Cm(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,_l(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,w,S,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),c(p,m)):m.isMeshPhongMaterial?(r(p,m),d(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,w,S):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Dt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Dt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const w=e.get(m),S=w.envMap,y=w.envMapRotation;S&&(p.envMap.value=S,zn.copy(y),zn.x*=-1,zn.y*=-1,zn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),p.envMapRotation.value.setFromMatrix4(Am.makeRotationFromEuler(zn)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function c(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Dt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const w=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Rm(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){const y=S.program;n.uniformBlockBinding(w,y)}function h(w,S){let y=i[w.id];y===void 0&&(g(w),y=d(w),i[w.id]=y,w.addEventListener("dispose",p));const A=S.program;n.updateUBOMapping(w,A);const C=e.render.frame;r[w.id]!==C&&(f(w),r[w.id]=C)}function d(w){const S=c();w.__bindingPointIndex=S;const y=s.createBuffer(),A=w.__size,C=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,A,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,y),y}function c(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const S=i[w.id],y=w.uniforms,A=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let C=0,T=y.length;C<T;C++){const P=Array.isArray(y[C])?y[C]:[y[C]];for(let x=0,_=P.length;x<_;x++){const b=P[x];if(u(b,C,x,A)===!0){const N=b.__offset,D=Array.isArray(b.value)?b.value:[b.value];let G=0;for(let z=0;z<D.length;z++){const V=D[z],j=v(V);typeof V=="number"||typeof V=="boolean"?(b.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,N+G,b.__data)):V.isMatrix3?(b.__data[0]=V.elements[0],b.__data[1]=V.elements[1],b.__data[2]=V.elements[2],b.__data[3]=0,b.__data[4]=V.elements[3],b.__data[5]=V.elements[4],b.__data[6]=V.elements[5],b.__data[7]=0,b.__data[8]=V.elements[6],b.__data[9]=V.elements[7],b.__data[10]=V.elements[8],b.__data[11]=0):(V.toArray(b.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(w,S,y,A){const C=w.value,T=S+"_"+y;if(A[T]===void 0)return typeof C=="number"||typeof C=="boolean"?A[T]=C:A[T]=C.clone(),!0;{const P=A[T];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return A[T]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(w){const S=w.uniforms;let y=0;const A=16;for(let T=0,P=S.length;T<P;T++){const x=Array.isArray(S[T])?S[T]:[S[T]];for(let _=0,b=x.length;_<b;_++){const N=x[_],D=Array.isArray(N.value)?N.value:[N.value];for(let G=0,z=D.length;G<z;G++){const V=D[G],j=v(V),W=y%A,se=W%j.boundary,de=W+se;y+=se,de!==0&&A-de<j.storage&&(y+=A-de),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=j.storage}}}const C=y%A;return C>0&&(y+=A-C),w.__size=y,w.__cache={},this}function v(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function p(w){const S=w.target;S.removeEventListener("dispose",p);const y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function m(){for(const w in i)s.deleteBuffer(i[w]);a=[],i={},r={}}return{bind:l,update:h,dispose:m}}class Pm{constructor(e={}){const{canvas:t=Zc(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this.toneMapping=Cn,this.toneMappingExposure=1;const y=this;let A=!1,C=0,T=0,P=null,x=-1,_=null;const b=new Je,N=new Je;let D=null;const G=new Ue(0);let z=0,V=t.width,j=t.height,W=1,se=null,de=null;const ye=new Je(0,0,V,j),Fe=new Je(0,0,V,j);let Qe=!1;const q=new xa;let ee=!1,_e=!1;this.transmissionResolutionScale=1;const re=new je,be=new je,Ce=new L,Be=new Je,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function ct(){return P===null?W:1}let I=n;function Ot(E,F){return t.getContext(E,F)}try{const E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oa}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",oe,!1),I===null){const F="webgl2";if(I=Ot(F,E),I===null)throw Ot(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Oe,ke,Me,tt,xe,R,M,O,Y,K,Z,ve,ae,fe,Ve,Q,pe,we,Te,me,He,Le,et,U;function ne(){Oe=new Of(I),Oe.init(),Le=new Mm(I,Oe),ke=new If(I,Oe,e,Le),Me=new xm(I,Oe),ke.reverseDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),tt=new Gf(I),xe=new am,R=new ym(I,Oe,Me,xe,ke,Le,tt),M=new Nf(y),O=new zf(y),Y=new Yh(I),et=new Df(I,Y),K=new kf(I,Y,tt,et),Z=new Wf(I,K,Y,tt),Te=new Vf(I,ke,R),Q=new Uf(xe),ve=new rm(y,M,O,Oe,ke,et,Q),ae=new Cm(y,xe),fe=new lm,Ve=new pm(Oe),we=new Pf(y,M,O,Me,Z,u,l),pe=new _m(y,Z,ke),U=new Rm(I,tt,ke,Me),me=new Lf(I,Oe,tt),He=new Hf(I,Oe,tt),tt.programs=ve.programs,y.capabilities=ke,y.extensions=Oe,y.properties=xe,y.renderLists=fe,y.shadowMap=pe,y.state=Me,y.info=tt}ne();const X=new Tm(y,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Oe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Oe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(V,j,!1))},this.getSize=function(E){return E.set(V,j)},this.setSize=function(E,F,k=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,j=F,t.width=Math.floor(E*W),t.height=Math.floor(F*W),k===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(V*W,j*W).floor()},this.setDrawingBufferSize=function(E,F,k){V=E,j=F,W=k,t.width=Math.floor(E*k),t.height=Math.floor(F*k),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(b)},this.getViewport=function(E){return E.copy(ye)},this.setViewport=function(E,F,k,H){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,F,k,H),Me.viewport(b.copy(ye).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Fe)},this.setScissor=function(E,F,k,H){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,F,k,H),Me.scissor(N.copy(Fe).multiplyScalar(W).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(E){Me.setScissorTest(Qe=E)},this.setOpaqueSort=function(E){se=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor.apply(we,arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha.apply(we,arguments)},this.clear=function(E=!0,F=!0,k=!0){let H=0;if(E){let B=!1;if(P!==null){const J=P.texture.format;B=J===pa||J===fa||J===da}if(B){const J=P.texture.type,ie=J===_n||J===Wn||J===Xi||J===vi||J===ca||J===ha,he=we.getClearColor(),ge=we.getClearAlpha(),Ae=he.r,Re=he.g,Se=he.b;ie?(g[0]=Ae,g[1]=Re,g[2]=Se,g[3]=ge,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ae,v[1]=Re,v[2]=Se,v[3]=ge,I.clearBufferiv(I.COLOR,0,v))}else H|=I.COLOR_BUFFER_BIT}F&&(H|=I.DEPTH_BUFFER_BIT),k&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),we.dispose(),fe.dispose(),Ve.dispose(),xe.dispose(),M.dispose(),O.dispose(),Z.dispose(),et.dispose(),U.dispose(),ve.dispose(),X.dispose(),X.removeEventListener("sessionstart",Aa),X.removeEventListener("sessionend",Ca),Dn.stop()};function $(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=tt.autoReset,F=pe.enabled,k=pe.autoUpdate,H=pe.needsUpdate,B=pe.type;ne(),tt.autoReset=E,pe.enabled=F,pe.autoUpdate=k,pe.needsUpdate=H,pe.type=B}function oe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Pe(E){const F=E.target;F.removeEventListener("dispose",Pe),ot(F)}function ot(E){yt(E),xe.remove(E)}function yt(E){const F=xe.get(E).programs;F!==void 0&&(F.forEach(function(k){ve.releaseProgram(k)}),E.isShaderMaterial&&ve.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,k,H,B,J){F===null&&(F=st);const ie=B.isMesh&&B.matrixWorld.determinant()<0,he=zl(E,F,k,H,B);Me.setMaterial(H,ie);let ge=k.index,Ae=1;if(H.wireframe===!0){if(ge=K.getWireframeAttribute(k),ge===void 0)return;Ae=2}const Re=k.drawRange,Se=k.attributes.position;let We=Re.start*Ae,qe=(Re.start+Re.count)*Ae;J!==null&&(We=Math.max(We,J.start*Ae),qe=Math.min(qe,(J.start+J.count)*Ae)),ge!==null?(We=Math.max(We,0),qe=Math.min(qe,ge.count)):Se!=null&&(We=Math.max(We,0),qe=Math.min(qe,Se.count));const ht=qe-We;if(ht<0||ht===1/0)return;et.setup(B,H,he,k,ge);let lt,Xe=me;if(ge!==null&&(lt=Y.get(ge),Xe=He,Xe.setIndex(lt)),B.isMesh)H.wireframe===!0?(Me.setLineWidth(H.wireframeLinewidth*ct()),Xe.setMode(I.LINES)):Xe.setMode(I.TRIANGLES);else if(B.isLine){let Ee=H.linewidth;Ee===void 0&&(Ee=1),Me.setLineWidth(Ee*ct()),B.isLineSegments?Xe.setMode(I.LINES):B.isLineLoop?Xe.setMode(I.LINE_LOOP):Xe.setMode(I.LINE_STRIP)}else B.isPoints?Xe.setMode(I.POINTS):B.isSprite&&Xe.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Xe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))Xe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ee=B._multiDrawStarts,_t=B._multiDrawCounts,Ye=B._multiDrawCount,Xt=ge?Y.get(ge).bytesPerElement:1,qn=xe.get(H).currentProgram.getUniforms();for(let It=0;It<Ye;It++)qn.setValue(I,"_gl_DrawID",It),Xe.render(Ee[It]/Xt,_t[It])}else if(B.isInstancedMesh)Xe.renderInstances(We,ht,B.count);else if(k.isInstancedBufferGeometry){const Ee=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,_t=Math.min(k.instanceCount,Ee);Xe.renderInstances(We,ht,_t)}else Xe.render(We,ht)};function $e(E,F,k){E.transparent===!0&&E.side===dt&&E.forceSinglePass===!1?(E.side=Dt,E.needsUpdate=!0,Ji(E,F,k),E.side=Rn,E.needsUpdate=!0,Ji(E,F,k),E.side=dt):Ji(E,F,k)}this.compile=function(E,F,k=null){k===null&&(k=E),m=Ve.get(k),m.init(F),S.push(m),k.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),E!==k&&E.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const H=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const J=B.material;if(J)if(Array.isArray(J))for(let ie=0;ie<J.length;ie++){const he=J[ie];$e(he,k,B),H.add(he)}else $e(J,k,B),H.add(J)}),S.pop(),m=null,H},this.compileAsync=function(E,F,k=null){const H=this.compile(E,F,k);return new Promise(B=>{function J(){if(H.forEach(function(ie){xe.get(ie).currentProgram.isReady()&&H.delete(ie)}),H.size===0){B(E);return}setTimeout(J,10)}Oe.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let Wt=null;function on(E){Wt&&Wt(E)}function Aa(){Dn.stop()}function Ca(){Dn.start()}const Dn=new Rl;Dn.setAnimationLoop(on),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(E){Wt=E,X.setAnimationLoop(E),E===null?Dn.stop():Dn.start()},X.addEventListener("sessionstart",Aa),X.addEventListener("sessionend",Ca),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(F),F=X.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,F,P),m=Ve.get(E,S.length),m.init(F),S.push(m),be.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(be),_e=this.localClippingEnabled,ee=Q.init(this.clippingPlanes,_e),p=fe.get(E,w.length),p.init(),w.push(p),X.enabled===!0&&X.isPresenting===!0){const J=y.xr.getDepthSensingMesh();J!==null&&zs(J,F,-1/0,y.sortObjects)}zs(E,F,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(se,de),Ge=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ge&&we.addToRenderList(p,E),this.info.render.frame++,ee===!0&&Q.beginShadows();const k=m.state.shadowsArray;pe.render(k,E,F),ee===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=p.opaque,B=p.transmissive;if(m.setupLights(),F.isArrayCamera){const J=F.cameras;if(B.length>0)for(let ie=0,he=J.length;ie<he;ie++){const ge=J[ie];Pa(H,B,E,ge)}Ge&&we.render(E);for(let ie=0,he=J.length;ie<he;ie++){const ge=J[ie];Ra(p,E,ge,ge.viewport)}}else B.length>0&&Pa(H,B,E,F),Ge&&we.render(E),Ra(p,E,F);P!==null&&T===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,F),et.resetDefaultState(),x=-1,_=null,S.pop(),S.length>0?(m=S[S.length-1],ee===!0&&Q.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function zs(E,F,k,H){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){H&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(be);const ie=Z.update(E),he=E.material;he.visible&&p.push(E,ie,he,k,Be.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const ie=Z.update(E),he=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),Be.copy(ie.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(be)),Array.isArray(he)){const ge=ie.groups;for(let Ae=0,Re=ge.length;Ae<Re;Ae++){const Se=ge[Ae],We=he[Se.materialIndex];We&&We.visible&&p.push(E,ie,We,k,Be.z,Se)}}else he.visible&&p.push(E,ie,he,k,Be.z,null)}}const J=E.children;for(let ie=0,he=J.length;ie<he;ie++)zs(J[ie],F,k,H)}function Ra(E,F,k,H){const B=E.opaque,J=E.transmissive,ie=E.transparent;m.setupLightsView(k),ee===!0&&Q.setGlobalState(y.clippingPlanes,k),H&&Me.viewport(b.copy(H)),B.length>0&&Ki(B,F,k),J.length>0&&Ki(J,F,k),ie.length>0&&Ki(ie,F,k),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Pa(E,F,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new Xn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?qi:_n,minFilter:Vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const J=m.state.transmissionRenderTarget[H.id],ie=H.viewport||b;J.setSize(ie.z*y.transmissionResolutionScale,ie.w*y.transmissionResolutionScale);const he=y.getRenderTarget();y.setRenderTarget(J),y.getClearColor(G),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),Ge&&we.render(k);const ge=y.toneMapping;y.toneMapping=Cn;const Ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),ee===!0&&Q.setGlobalState(y.clippingPlanes,H),Ki(E,k,H),R.updateMultisampleRenderTarget(J),R.updateRenderTargetMipmap(J),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Se=0,We=F.length;Se<We;Se++){const qe=F[Se],ht=qe.object,lt=qe.geometry,Xe=qe.material,Ee=qe.group;if(Xe.side===dt&&ht.layers.test(H.layers)){const _t=Xe.side;Xe.side=Dt,Xe.needsUpdate=!0,Da(ht,k,H,lt,Xe,Ee),Xe.side=_t,Xe.needsUpdate=!0,Re=!0}}Re===!0&&(R.updateMultisampleRenderTarget(J),R.updateRenderTargetMipmap(J))}y.setRenderTarget(he),y.setClearColor(G,z),Ae!==void 0&&(H.viewport=Ae),y.toneMapping=ge}function Ki(E,F,k){const H=F.isScene===!0?F.overrideMaterial:null;for(let B=0,J=E.length;B<J;B++){const ie=E[B],he=ie.object,ge=ie.geometry,Ae=H===null?ie.material:H,Re=ie.group;he.layers.test(k.layers)&&Da(he,F,k,ge,Ae,Re)}}function Da(E,F,k,H,B,J){E.onBeforeRender(y,F,k,H,B,J),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(y,F,k,H,E,J),B.transparent===!0&&B.side===dt&&B.forceSinglePass===!1?(B.side=Dt,B.needsUpdate=!0,y.renderBufferDirect(k,F,H,B,E,J),B.side=Rn,B.needsUpdate=!0,y.renderBufferDirect(k,F,H,B,E,J),B.side=dt):y.renderBufferDirect(k,F,H,B,E,J),E.onAfterRender(y,F,k,H,B,J)}function Ji(E,F,k){F.isScene!==!0&&(F=st);const H=xe.get(E),B=m.state.lights,J=m.state.shadowsArray,ie=B.state.version,he=ve.getParameters(E,B.state,J,F,k),ge=ve.getProgramCacheKey(he);let Ae=H.programs;H.environment=E.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(E.isMeshStandardMaterial?O:M).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ae===void 0&&(E.addEventListener("dispose",Pe),Ae=new Map,H.programs=Ae);let Re=Ae.get(ge);if(Re!==void 0){if(H.currentProgram===Re&&H.lightsStateVersion===ie)return Ia(E,he),Re}else he.uniforms=ve.getUniforms(E),E.onBeforeCompile(he,y),Re=ve.acquireProgram(he,ge),Ae.set(ge,Re),H.uniforms=he.uniforms;const Se=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Se.clippingPlanes=Q.uniform),Ia(E,he),H.needsLights=kl(E),H.lightsStateVersion=ie,H.needsLights&&(Se.ambientLightColor.value=B.state.ambient,Se.lightProbe.value=B.state.probe,Se.directionalLights.value=B.state.directional,Se.directionalLightShadows.value=B.state.directionalShadow,Se.spotLights.value=B.state.spot,Se.spotLightShadows.value=B.state.spotShadow,Se.rectAreaLights.value=B.state.rectArea,Se.ltc_1.value=B.state.rectAreaLTC1,Se.ltc_2.value=B.state.rectAreaLTC2,Se.pointLights.value=B.state.point,Se.pointLightShadows.value=B.state.pointShadow,Se.hemisphereLights.value=B.state.hemi,Se.directionalShadowMap.value=B.state.directionalShadowMap,Se.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Se.spotShadowMap.value=B.state.spotShadowMap,Se.spotLightMatrix.value=B.state.spotLightMatrix,Se.spotLightMap.value=B.state.spotLightMap,Se.pointShadowMap.value=B.state.pointShadowMap,Se.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Re,H.uniformsList=null,Re}function La(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Rs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Ia(E,F){const k=xe.get(E);k.outputColorSpace=F.outputColorSpace,k.batching=F.batching,k.batchingColor=F.batchingColor,k.instancing=F.instancing,k.instancingColor=F.instancingColor,k.instancingMorph=F.instancingMorph,k.skinning=F.skinning,k.morphTargets=F.morphTargets,k.morphNormals=F.morphNormals,k.morphColors=F.morphColors,k.morphTargetsCount=F.morphTargetsCount,k.numClippingPlanes=F.numClippingPlanes,k.numIntersection=F.numClipIntersection,k.vertexAlphas=F.vertexAlphas,k.vertexTangents=F.vertexTangents,k.toneMapping=F.toneMapping}function zl(E,F,k,H,B){F.isScene!==!0&&(F=st),R.resetTextureUnits();const J=F.fog,ie=H.isMeshStandardMaterial?F.environment:null,he=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:yi,ge=(H.isMeshStandardMaterial?O:M).get(H.envMap||ie),Ae=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Re=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Se=!!k.morphAttributes.position,We=!!k.morphAttributes.normal,qe=!!k.morphAttributes.color;let ht=Cn;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ht=y.toneMapping);const lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Xe=lt!==void 0?lt.length:0,Ee=xe.get(H),_t=m.state.lights;if(ee===!0&&(_e===!0||E!==_)){const bt=E===_&&H.id===x;Q.setState(H,E,bt)}let Ye=!1;H.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==_t.state.version||Ee.outputColorSpace!==he||B.isBatchedMesh&&Ee.batching===!1||!B.isBatchedMesh&&Ee.batching===!0||B.isBatchedMesh&&Ee.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ee.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ee.instancing===!1||!B.isInstancedMesh&&Ee.instancing===!0||B.isSkinnedMesh&&Ee.skinning===!1||!B.isSkinnedMesh&&Ee.skinning===!0||B.isInstancedMesh&&Ee.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ee.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ee.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ee.instancingMorph===!1&&B.morphTexture!==null||Ee.envMap!==ge||H.fog===!0&&Ee.fog!==J||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Q.numPlanes||Ee.numIntersection!==Q.numIntersection)||Ee.vertexAlphas!==Ae||Ee.vertexTangents!==Re||Ee.morphTargets!==Se||Ee.morphNormals!==We||Ee.morphColors!==qe||Ee.toneMapping!==ht||Ee.morphTargetsCount!==Xe)&&(Ye=!0):(Ye=!0,Ee.__version=H.version);let Xt=Ee.currentProgram;Ye===!0&&(Xt=Ji(H,F,B));let qn=!1,It=!1,Ri=!1;const nt=Xt.getUniforms(),kt=Ee.uniforms;if(Me.useProgram(Xt.program)&&(qn=!0,It=!0,Ri=!0),H.id!==x&&(x=H.id,It=!0),qn||_!==E){Me.buffers.depth.getReversed()?(re.copy(E.projectionMatrix),Yc(re),$c(re),nt.setValue(I,"projectionMatrix",re)):nt.setValue(I,"projectionMatrix",E.projectionMatrix),nt.setValue(I,"viewMatrix",E.matrixWorldInverse);const Pt=nt.map.cameraPosition;Pt!==void 0&&Pt.setValue(I,Ce.setFromMatrixPosition(E.matrixWorld)),ke.logarithmicDepthBuffer&&nt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&nt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,It=!0,Ri=!0)}if(B.isSkinnedMesh){nt.setOptional(I,B,"bindMatrix"),nt.setOptional(I,B,"bindMatrixInverse");const bt=B.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),nt.setValue(I,"boneTexture",bt.boneTexture,R))}B.isBatchedMesh&&(nt.setOptional(I,B,"batchingTexture"),nt.setValue(I,"batchingTexture",B._matricesTexture,R),nt.setOptional(I,B,"batchingIdTexture"),nt.setValue(I,"batchingIdTexture",B._indirectTexture,R),nt.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&nt.setValue(I,"batchingColorTexture",B._colorsTexture,R));const Ht=k.morphAttributes;if((Ht.position!==void 0||Ht.normal!==void 0||Ht.color!==void 0)&&Te.update(B,k,Xt),(It||Ee.receiveShadow!==B.receiveShadow)&&(Ee.receiveShadow=B.receiveShadow,nt.setValue(I,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(kt.envMap.value=ge,kt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(kt.envMapIntensity.value=F.environmentIntensity),It&&(nt.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ee.needsLights&&Ol(kt,Ri),J&&H.fog===!0&&ae.refreshFogUniforms(kt,J),ae.refreshMaterialUniforms(kt,H,W,j,m.state.transmissionRenderTarget[E.id]),Rs.upload(I,La(Ee),kt,R)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Rs.upload(I,La(Ee),kt,R),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&nt.setValue(I,"center",B.center),nt.setValue(I,"modelViewMatrix",B.modelViewMatrix),nt.setValue(I,"normalMatrix",B.normalMatrix),nt.setValue(I,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const bt=H.uniformsGroups;for(let Pt=0,Os=bt.length;Pt<Os;Pt++){const Ln=bt[Pt];U.update(Ln,Xt),U.bind(Ln,Xt)}}return Xt}function Ol(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function kl(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,F,k){xe.get(E.texture).__webglTexture=F,xe.get(E.depthTexture).__webglTexture=k;const H=xe.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||Oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const k=xe.get(E);k.__webglFramebuffer=F,k.__useDefaultFramebuffer=F===void 0};const Hl=I.createFramebuffer();this.setRenderTarget=function(E,F=0,k=0){P=E,C=F,T=k;let H=!0,B=null,J=!1,ie=!1;if(E){const ge=xe.get(E);if(ge.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(ge.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(ge.__hasExternalTextures)R.rebindTextures(E,xe.get(E.texture).__webglTexture,xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Se=E.depthTexture;if(ge.__boundDepthTexture!==Se){if(Se!==null&&xe.has(Se)&&(E.width!==Se.image.width||E.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const Ae=E.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ie=!0);const Re=xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Re[F])?B=Re[F][k]:B=Re[F],J=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?B=xe.get(E).__webglMultisampledFramebuffer:Array.isArray(Re)?B=Re[k]:B=Re,b.copy(E.viewport),N.copy(E.scissor),D=E.scissorTest}else b.copy(ye).multiplyScalar(W).floor(),N.copy(Fe).multiplyScalar(W).floor(),D=Qe;if(k!==0&&(B=Hl),Me.bindFramebuffer(I.FRAMEBUFFER,B)&&H&&Me.drawBuffers(E,B),Me.viewport(b),Me.scissor(N),Me.setScissorTest(D),J){const ge=xe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,ge.__webglTexture,k)}else if(ie){const ge=xe.get(E.texture),Ae=F;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ge.__webglTexture,k,Ae)}else if(E!==null&&k!==0){const ge=xe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ge.__webglTexture,k)}x=-1},this.readRenderTargetPixels=function(E,F,k,H,B,J,ie){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ie!==void 0&&(he=he[ie]),he){Me.bindFramebuffer(I.FRAMEBUFFER,he);try{const ge=E.texture,Ae=ge.format,Re=ge.type;if(!ke.textureFormatReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-H&&k>=0&&k<=E.height-B&&I.readPixels(F,k,H,B,Le.convert(Ae),Le.convert(Re),J)}finally{const ge=P!==null?xe.get(P).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(E,F,k,H,B,J,ie){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ie!==void 0&&(he=he[ie]),he){const ge=E.texture,Ae=ge.format,Re=ge.type;if(!ke.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-H&&k>=0&&k<=E.height-B){Me.bindFramebuffer(I.FRAMEBUFFER,he);const Se=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Se),I.bufferData(I.PIXEL_PACK_BUFFER,J.byteLength,I.STREAM_READ),I.readPixels(F,k,H,B,Le.convert(Ae),Le.convert(Re),0);const We=P!==null?xe.get(P).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,We);const qe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await qc(I,qe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Se),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,J),I.deleteBuffer(Se),I.deleteSync(qe),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,k=0){E.isTexture!==!0&&(hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const H=Math.pow(2,-k),B=Math.floor(E.image.width*H),J=Math.floor(E.image.height*H),ie=F!==null?F.x:0,he=F!==null?F.y:0;R.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,ie,he,B,J),Me.unbindTexture()};const Gl=I.createFramebuffer(),Vl=I.createFramebuffer();this.copyTextureToTexture=function(E,F,k=null,H=null,B=0,J=null){E.isTexture!==!0&&(hi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],F=arguments[2],J=arguments[3]||0,k=null),J===null&&(B!==0?(hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=B,B=0):J=0);let ie,he,ge,Ae,Re,Se,We,qe,ht;const lt=E.isCompressedTexture?E.mipmaps[J]:E.image;if(k!==null)ie=k.max.x-k.min.x,he=k.max.y-k.min.y,ge=k.isBox3?k.max.z-k.min.z:1,Ae=k.min.x,Re=k.min.y,Se=k.isBox3?k.min.z:0;else{const Ht=Math.pow(2,-B);ie=Math.floor(lt.width*Ht),he=Math.floor(lt.height*Ht),E.isDataArrayTexture?ge=lt.depth:E.isData3DTexture?ge=Math.floor(lt.depth*Ht):ge=1,Ae=0,Re=0,Se=0}H!==null?(We=H.x,qe=H.y,ht=H.z):(We=0,qe=0,ht=0);const Xe=Le.convert(F.format),Ee=Le.convert(F.type);let _t;F.isData3DTexture?(R.setTexture3D(F,0),_t=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),_t=I.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),_t=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const Ye=I.getParameter(I.UNPACK_ROW_LENGTH),Xt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),qn=I.getParameter(I.UNPACK_SKIP_PIXELS),It=I.getParameter(I.UNPACK_SKIP_ROWS),Ri=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,lt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,lt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ae),I.pixelStorei(I.UNPACK_SKIP_ROWS,Re),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Se);const nt=E.isDataArrayTexture||E.isData3DTexture,kt=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const Ht=xe.get(E),bt=xe.get(F),Pt=xe.get(Ht.__renderTarget),Os=xe.get(bt.__renderTarget);Me.bindFramebuffer(I.READ_FRAMEBUFFER,Pt.__webglFramebuffer),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Os.__webglFramebuffer);for(let Ln=0;Ln<ge;Ln++)nt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(E).__webglTexture,B,Se+Ln),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(F).__webglTexture,J,ht+Ln)),I.blitFramebuffer(Ae,Re,ie,he,We,qe,ie,he,I.DEPTH_BUFFER_BIT,I.NEAREST);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||xe.has(E)){const Ht=xe.get(E),bt=xe.get(F);Me.bindFramebuffer(I.READ_FRAMEBUFFER,Gl),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vl);for(let Pt=0;Pt<ge;Pt++)nt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ht.__webglTexture,B,Se+Pt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ht.__webglTexture,B),kt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.__webglTexture,J,ht+Pt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,bt.__webglTexture,J),B!==0?I.blitFramebuffer(Ae,Re,ie,he,We,qe,ie,he,I.COLOR_BUFFER_BIT,I.NEAREST):kt?I.copyTexSubImage3D(_t,J,We,qe,ht+Pt,Ae,Re,ie,he):I.copyTexSubImage2D(_t,J,We,qe,Ae,Re,ie,he);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else kt?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(_t,J,We,qe,ht,ie,he,ge,Xe,Ee,lt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(_t,J,We,qe,ht,ie,he,ge,Xe,lt.data):I.texSubImage3D(_t,J,We,qe,ht,ie,he,ge,Xe,Ee,lt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,J,We,qe,ie,he,Xe,Ee,lt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,J,We,qe,lt.width,lt.height,Xe,lt.data):I.texSubImage2D(I.TEXTURE_2D,J,We,qe,ie,he,Xe,Ee,lt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ye),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Xt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,qn),I.pixelStorei(I.UNPACK_SKIP_ROWS,It),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ri),J===0&&F.generateMipmaps&&I.generateMipmap(_t),Me.unbindTexture()},this.copyTextureToTexture3D=function(E,F,k=null,H=null,B=0){return E.isTexture!==!0&&(hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,E=arguments[2],F=arguments[3],B=arguments[4]||0),hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,k,H,B)},this.initRenderTarget=function(E){xe.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Me.unbindTexture()},this.resetState=function(){C=0,T=0,P=null,Me.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const Ul={extreme_strong:{id:"extreme_strong",nameZh:"极强 · 专旺",shortTag:"伤害/范围极限爆发 · 易过热",damageMult:1.42,fieldScale:1.32,buffMult:.7,debuffMult:.8,artifactEfficiency:.85,overheatRisk:1.6,epiphanyWeights:{damage:2.2,field:1.6,buff:.6,debuff:.7}},strong:{id:"strong",nameZh:"身强 · 偏旺",shortTag:"主力强攻 · 破韧范围俱佳",damageMult:1.22,fieldScale:1.15,buffMult:.9,debuffMult:.95,artifactEfficiency:.95,overheatRisk:1.2,epiphanyWeights:{damage:1.7,field:1.3,buff:.9,debuff:1}},balanced:{id:"balanced",nameZh:"中和 · 平衡",shortTag:"全能无反噬 · 法器借势最强",damageMult:1.05,fieldScale:1.05,buffMult:1.08,debuffMult:1.08,artifactEfficiency:1.28,overheatRisk:.65,epiphanyWeights:{damage:1.2,field:1.2,buff:1.2,debuff:1.2}},weak:{id:"weak",nameZh:"身弱 · 精微",shortTag:"光环/引信大增 · 不误烧物资",damageMult:.82,fieldScale:.88,buffMult:1.42,debuffMult:1.38,artifactEfficiency:1.05,overheatRisk:.45,epiphanyWeights:{damage:.8,field:1.2,buff:1.9,debuff:1.8}},extreme_weak:{id:"extreme_weak",nameZh:"极弱 · 从势",shortTag:"极致引信/协同倍率 · 舍己从势",damageMult:.7,fieldScale:.82,buffMult:1.58,debuffMult:1.65,artifactEfficiency:1.2,overheatRisk:.35,epiphanyWeights:{damage:.6,field:1,buff:2.1,debuff:2.3}}},Dm={fire:[{slot:1,category:"damage",baseNameZh:"火弹",evolvedNameZh:"燎原炎浪",cooldown:.85,range:16,radius:2.2,baseDamage:26,toughnessDamage:14,projectileSpeed:23,description:"抛射爆裂明火，点燃木藤、烤红金桩并烧硬泥沼。",evolvedDesc:"【顿悟升级】横扫宽幅扇形烈焰炎浪，大范围高伤并一次烤红多根金桩！"},{slot:2,category:"field",baseNameZh:"生火",evolvedNameZh:"断路火墙",cooldown:1.4,range:15,radius:2.6,baseDamage:14,toughnessDamage:8,projectileSpeed:0,description:"点燃持续火海（可点营火烤果），烤热场中实体。",evolvedDesc:"【顿悟升级】拉起横向 3D 断路火墙，封锁走位并可被风整道推进！"},{slot:3,category:"buff",baseNameZh:"暖火",evolvedNameZh:"浮游火灯",cooldown:8,range:0,radius:9,baseDamage:0,toughnessDamage:0,projectileSpeed:0,description:"全队 18 秒暖阳附火光环：防失温 + 武器附火 + 协同增伤。",evolvedDesc:"【顿悟升级】召唤脱手 3D 浮游火灯自动点射火星、回温并大幅增幅全队连招！"},{slot:4,category:"debuff",baseNameZh:"火印",evolvedNameZh:"赤炉烙印",cooldown:2.4,range:16,radius:2,baseDamage:16,toughnessDamage:10,projectileSpeed:28,description:"给目标贴上醒目【赤热引信】，让水队友直接触发单点骤冷淬爆！",evolvedDesc:"【顿悟升级】使精英/Boss 8 秒内全身化为移动赤热态，泼水削韧翻倍！"}],water:[{slot:1,category:"damage",baseNameZh:"水箭",evolvedNameZh:"奔涌怒涛",cooldown:.85,range:17,radius:2.3,baseDamage:22,toughnessDamage:14,projectileSpeed:25,description:"高压水流直伤，命中赤热金桩或火印目标立刻触发骤冷淬火爆破！",evolvedDesc:"【顿悟升级】推出宽幅奔涌水浪，沿途铺出导电水路并重创赤热目标！"},{slot:2,category:"field",baseNameZh:"引水",evolvedNameZh:"甘霖灵泉",cooldown:1.35,range:16,radius:3.1,baseDamage:8,toughnessDamage:6,projectileSpeed:0,description:"铺设 14 秒导电水洼，浇枯树结灵果、灭火降温、配木搭藤桥。",evolvedDesc:"【顿悟升级】立起 22 秒脱手 3D 甘霖灵泉，自动渗水、降温并持续治愈全队！"},{slot:3,category:"buff",baseNameZh:"水膜",evolvedNameZh:"净心甘露",cooldown:8.5,range:0,radius:9,baseDamage:0,toughnessDamage:0,projectileSpeed:0,description:"一键全队 18 秒水膜光环：抗热减伤 + 缓慢回血。",evolvedDesc:"【顿悟升级】瞬发大额群疗 + 驱散燃烧毒瘴 + 全队专注回复加速！"},{slot:4,category:"debuff",baseNameZh:"水渍",evolvedNameZh:"水蚀破甲",cooldown:2.3,range:16,radius:2.4,baseDamage:12,toughnessDamage:8,projectileSpeed:0,description:"强制挂【浸透】减速，哪怕在干地吃雷必感电、吃土必沾泥！",evolvedDesc:"【顿悟升级】大幅削弱雷抗与护甲，并把水洼敌群小幅聚拢！"}],wood:[{slot:1,category:"damage",baseNameZh:"木刺",evolvedNameZh:"盘根穿刺浪",cooldown:.85,range:16,radius:2.1,baseDamage:24,toughnessDamage:12,projectileSpeed:24,description:"青藤尖刺直伤，命中潮湿目标延伸额外生长。",evolvedDesc:"【顿悟升级】直线穿透荆棘浪，聚拢沿途敌人并铺出长条繁茂藤带！"},{slot:2,category:"field",baseNameZh:"长藤",evolvedNameZh:"青囊灵藤阵",cooldown:1.4,range:16,radius:2.6,baseDamage:10,toughnessDamage:6,projectileSpeed:0,description:"生出 14 秒灵藤毯；落水疯长成可通行藤桥与回血领域。",evolvedDesc:"【顿悟升级】大范围繁茂灵藤，大幅提升回血与野火/断木引爆规模！"},{slot:3,category:"buff",baseNameZh:"生机",evolvedNameZh:"枯木逢春诀",cooldown:8.5,range:0,radius:9,baseDamage:0,toughnessDamage:0,projectileSpeed:0,description:"全队 20 秒生机光环：持续缓回血 + 移速提升 + 减缓饥饿。",evolvedDesc:"【顿悟升级】瞬间大回血 + 驱散毒瘴 + 全队高额再生光环！"},{slot:4,category:"debuff",baseNameZh:"缠足",evolvedNameZh:"缚龙绞杀藤",cooldown:2.5,range:16,radius:2.3,baseDamage:14,toughnessDamage:10,projectileSpeed:0,description:"青藤缠绕挂【木缚】引信，吃火野火燎原、吃金断木暴击！",evolvedDesc:"【顿悟升级】强力群体藤牢缠绕，挨打时反哺我方气血与专注！"}],earth:[{slot:1,category:"damage",baseNameZh:"飞石",evolvedNameZh:"裂地重震",cooldown:.9,range:15,radius:2.2,baseDamage:26,toughnessDamage:18,projectileSpeed:21,description:"重岩钝击高削韧，对陶化石封目标造成额外脆化暴击。",evolvedDesc:"【顿悟升级】大范围震地波，高额削韧并震飞外围杂兵撞向石柱！"},{slot:2,category:"field",baseNameZh:"起土",evolvedNameZh:"地裂宽墙",cooldown:1.5,range:15,radius:2.2,baseDamage:14,toughnessDamage:12,projectileSpeed:0,description:"干地立 3D 土柱(上限2，挡弹道/绝对绝缘防雷暴)；落水化泥沼！",evolvedDesc:"【顿悟升级】立起高血量加固玄武岩柱，扩大绝缘安全区并震伤周遭！"},{slot:3,category:"buff",baseNameZh:"岩甲",evolvedNameZh:"厚土载物阵",cooldown:9,range:0,radius:9,baseDamage:0,toughnessDamage:0,projectileSpeed:0,description:"全队 20 秒岩甲护盾，大幅降低受到的直伤并提升抗打断。",evolvedDesc:"【顿悟升级】超厚玄武护盾 + 修复附近己方土柱耐久！"},{slot:4,category:"debuff",baseNameZh:"泥印",evolvedNameZh:"负岳重压印",cooldown:2.4,range:15,radius:2.5,baseDamage:12,toughnessDamage:10,projectileSpeed:0,description:"糊上沉重湿泥挂【沾泥】重减速，干地吃火也能单点陶化石封！",evolvedDesc:"【顿悟升级】巨幅减速并压制韧性恢复，陶化石封后易伤翻倍！"}],metal:[{slot:1,category:"damage",baseNameZh:"金刃",evolvedNameZh:"回旋金轮斩",cooldown:.85,range:16,radius:2.1,baseDamage:28,toughnessDamage:16,projectileSpeed:27,description:"凌厉青铜飞刃，对木缚/陶化石封/破防目标打出高倍率处决！",evolvedDesc:"【顿悟升级】大范围金轮穿透横扫，绞碎沿途藤蔓爆出漫天断木飞刺！"},{slot:2,category:"field",baseNameZh:"立桩",evolvedNameZh:"青铜剑阵",cooldown:1.35,range:16,radius:1.8,baseDamage:18,toughnessDamage:12,projectileSpeed:0,description:"钉入 3D 青铜金桩(上限4)：跨干地导电中继 + 烤红触发淬爆！",evolvedDesc:"【顿悟升级】一次钉入双联青铜桩，导电半径扩大并增强淬爆威力！"},{slot:3,category:"buff",baseNameZh:"锋刃",evolvedNameZh:"金钟锋锐诀",cooldown:8.5,range:0,radius:9,baseDamage:0,toughnessDamage:0,projectileSpeed:0,description:"全队 20 秒武器镀金光环：全队破甲与削韧大幅提升！",evolvedDesc:"【顿悟升级】全队高额破甲削韧 + 短时金钟反伤减伤！"},{slot:4,category:"debuff",baseNameZh:"金针",evolvedNameZh:"碎甲导金印",cooldown:2.3,range:16,radius:1.8,baseDamage:16,toughnessDamage:12,projectileSpeed:30,description:"细针钉入挂【导金/破甲】，让目标自身成为移动导电体！",evolvedDesc:"【顿悟升级】重创霸体护甲，使目标承受的淬爆与雷网伤害暴增！"}]},Ns={wind_fan:{id:"wind_fan",nameZh:"羽扇（借风）",element:"wind",skillNameZh:"吹风",cooldown:1.15,radius:3.6,range:16,damage:12,toughnessDamage:12,description:"借势御风：吹飞敌人撞土柱/金桩重创、推移蒸汽/毒瘴、对火海触发鼓风炉爆！"},thunder_wood:{id:"thunder_wood",nameZh:"雷击木（借雷）",element:"lightning",skillNameZh:"引雷",cooldown:1.25,radius:2.2,range:18,damage:26,toughnessDamage:22,description:"借势引雷：0.05s 瞬时贯通水洼+青铜金桩+蒸汽云立体雷网，遇土柱绝缘！"},water_jade:{id:"water_jade",nameZh:"引水玉（借水）",element:"water",skillNameZh:"借水",cooldown:1.2,radius:2.7,range:16,damage:12,toughnessDamage:10,description:"借势洒水：单人即可触发赤金淬火爆破、浇枯树结灵果、灭火降温！"},fire_talisman:{id:"fire_talisman",nameZh:"火折符（借火）",element:"fire",skillNameZh:"借火",cooldown:1.15,radius:2.2,range:16,damage:20,toughnessDamage:10,description:"借势点火：随时点营火、烤红金桩、把泥沼窑烧石化或引燃藤蔓！"},bronze_spike:{id:"bronze_spike",nameZh:"青铜钉（借金）",element:"metal",skillNameZh:"借桩",cooldown:1.35,radius:1.8,range:15,damage:20,toughnessDamage:14,description:"借势立桩：打入 3D 青铜金桩，单人铺设烤红淬爆与导电中继点！"},earth_seal:{id:"earth_seal",nameZh:"镇岳印（借土）",element:"earth",skillNameZh:"借土",cooldown:1.5,radius:2,range:15,damage:14,toughnessDamage:12,description:"借势起土：干地立 3D 绝缘土柱硬抗 Boss 雷暴，落水直接成泥沼！"},vine_charm:{id:"vine_charm",nameZh:"青藤符（借木）",element:"wood",skillNameZh:"借藤",cooldown:1.3,radius:2.4,range:15,damage:12,toughnessDamage:8,description:"借势生藤：缠绕敌人、落水搭出可通行藤桥并回血！"}},vt={wood:{id:"wood",category:"material",keyLabel:"木",nameZh:"木 · 灵藤",nameEn:"Wood",cooldown:.9,radius:2.4,range:16,projectileSpeed:22,baseDamage:14,color:4168782,cssColor:"#4ade80",shortTag:"缠绕 · 搭藤桥 · 野火燃料",description:"生出3D灵藤缠绕敌人；浇水疯长成藤桥与回血域；遇火燎原、遇金飞刺。"},fire:{id:"fire",category:"material",keyLabel:"火",nameZh:"火 · 熔焰",nameEn:"Fire",cooldown:.8,radius:2.2,range:16,projectileSpeed:23,baseDamage:24,color:16739115,cssColor:"#fb923c",shortTag:"燎原 · 烤红金桩 · 窑烧石化",description:"点燃木藤与营火；烤红金桩触发赤热态；窑烧泥沼石化定身。"},water:{id:"water",category:"material",keyLabel:"水",nameZh:"水 · 甘霖",nameEn:"Water",cooldown:.9,radius:3,range:17,projectileSpeed:0,baseDamage:12,color:3718648,cssColor:"#38bdf8",shortTag:"骤冷淬爆 · 导电 · 催熟",description:"浇向赤热金桩/熔岩/过载Boss触发骤冷淬火爆破；铺水导电与搭藤桥。"},earth:{id:"earth",category:"material",keyLabel:"土",nameZh:"土 · 岩脉",nameEn:"Earth",cooldown:1.2,radius:2.1,range:15,projectileSpeed:0,baseDamage:18,color:11569512,cssColor:"#d4a373",shortTag:"干地立柱绝缘 · 落水化泥沼",description:"干地立3D土柱(上限2，挡弹道/绝对绝缘)；落水洼化为泥沼。"},metal:{id:"metal",category:"material",keyLabel:"金",nameZh:"金 · 青铜桩",nameEn:"Metal",cooldown:.95,radius:1.9,range:16,projectileSpeed:27,baseDamage:26,color:13938487,cssColor:"#eab308",shortTag:"立桩导电(上限4) · 斩木处决",description:"钉入3D青铜金桩(上限4)充当导电中继与赤热引信；金克木断木飞刺。"},wind:{id:"wind",category:"force",keyLabel:"风",nameZh:"风 · 御风势",nameEn:"Wind",cooldown:1,radius:3.5,range:16,projectileSpeed:0,baseDamage:12,color:6220500,cssColor:"#5eead4",shortTag:"吹飞撞柱 · 鼓风热浪 · 推雾",description:"吹飞敌人撞土柱/金桩重创削韧；顺风扩火成热浪云；推移蒸汽与毒瘴。"},lightning:{id:"lightning",category:"force",keyLabel:"雷",nameZh:"雷 · 引雷势",nameEn:"Lightning",cooldown:1.1,radius:2.2,range:18,projectileSpeed:0,baseDamage:26,color:16707722,cssColor:"#fde047",shortTag:"全网导电 · 天雷引火 · 遇土绝缘",description:"沿水洼+青铜金桩+蒸汽云0.05s瞬时全网感电麻痹；遇土柱绝缘截断。"}},Jt={quench_explosion:{labelZh:"💥 骤冷淬火爆破!",color:16347926,cssColor:"#fb923c",focusRestore:22,toughnessDamage:48},wildfire:{labelZh:"🔥 木生火 · 野火燎原!",color:16734751,cssColor:"#ff7849",focusRestore:14,toughnessDamage:20},overgrowth:{labelZh:"🌿 水生木 · 灵藤繁茂!",color:2278750,cssColor:"#4ade80",focusRestore:10,toughnessDamage:8},timber_shatter:{labelZh:"⚔️ 金克木 · 断木飞刺!",color:15381256,cssColor:"#facc15",focusRestore:16,toughnessDamage:36},superheat_metal:{labelZh:"♨️ 火克金 · 赤热灼金!",color:15680580,cssColor:"#f87171",focusRestore:10,toughnessDamage:12},molten_smelt:{labelZh:"🌋 火生土 · 熔岩地裂!",color:15357964,cssColor:"#fb923c",focusRestore:10,toughnessDamage:16},quagmire:{labelZh:"🟤 土克水 · 沉重泥沼!",color:9584654,cssColor:"#d97706",focusRestore:8,toughnessDamage:10},kiln_petrify:{labelZh:"🧱 窑火烧结 · 陶化石封!",color:14251782,cssColor:"#fbbf24",focusRestore:18,toughnessDamage:32},bellows_flare:{labelZh:"🌪️ 鼓风炉爆 · 热浪狂飙!",color:16096779,cssColor:"#fbbf24",focusRestore:16,toughnessDamage:24},electro_conduction:{labelZh:"⚡ 立体金水雷网!",color:16638023,cssColor:"#fef08a",focusRestore:16,toughnessDamage:34},sky_ignition:{labelZh:"🌩️ 天雷引火!",color:16347926,cssColor:"#fdba74",focusRestore:12,toughnessDamage:18},steam_veil:{labelZh:"💨 水火相激 · 蒸汽云雾!",color:14870768,cssColor:"#e2e8f0",focusRestore:8,toughnessDamage:6},miasma_clear:{labelZh:"🍃 清风散瘴!",color:6220500,cssColor:"#5eead4",focusRestore:8,toughnessDamage:0},earth_plug:{labelZh:"🪨 筑土封瘴!",color:13935475,cssColor:"#d4a373",focusRestore:12,toughnessDamage:0},wall_slam:{labelZh:"💥 撞柱重创!",color:6220500,cssColor:"#5eead4",focusRestore:16,toughnessDamage:38}};function Vo(s,e,t,n){if(t==="wind")return e==="miasma"?{newSurface:s,surfaceDuration:s==="none"?0:10,newCloud:"none",cloudDuration:0,reaction:"miasma_clear",bonusDamage:6,toughnessDamage:0}:s==="fire"||s==="molten_lava"?{newSurface:s,surfaceDuration:8,newCloud:"heatwave",cloudDuration:5,reaction:"bellows_flare",bonusDamage:36,toughnessDamage:24,chainPropagate:"bellows_spread"}:{newSurface:s,surfaceDuration:s==="none"?0:10,newCloud:e,cloudDuration:e==="none"?0:6,bonusDamage:0,toughnessDamage:0};if(t==="lightning"){if(s==="kiln_stone")return{newSurface:s,surfaceDuration:16,newCloud:e,cloudDuration:e==="none"?0:5,bonusDamage:0,toughnessDamage:0};if(s==="water"||s==="electrified_water"||e==="steam"||e==="electrified_steam"){const i=s==="water"||s==="electrified_water"?"electrified_water":s,r=e==="steam"||e==="electrified_steam"?"electrified_steam":e;return{newSurface:i,surfaceDuration:i==="electrified_water"?4.5:10,newCloud:r,cloudDuration:r==="electrified_steam"?4.5:0,reaction:"electro_conduction",bonusDamage:36,toughnessDamage:34,chainPropagate:"conduct_lightning"}}return s==="vines"||s==="overgrown_wood"?{newSurface:n?"water":"fire",surfaceDuration:n?0:8,newCloud:e,cloudDuration:e==="none"?0:5,reaction:"sky_ignition",bonusDamage:32,toughnessDamage:18,chainPropagate:"wildfire"}:{newSurface:s,surfaceDuration:s==="none"?0:10,newCloud:e,cloudDuration:e==="none"?0:5,bonusDamage:0,toughnessDamage:0}}return t==="wood"?s==="water"||s==="electrified_water"?{newSurface:"overgrown_wood",surfaceDuration:n?36:16,newCloud:e,cloudDuration:e==="none"?0:5,reaction:"overgrowth",bonusDamage:0,toughnessDamage:8,chainPropagate:"overgrowth"}:s==="fire"||s==="molten_lava"?{newSurface:"fire",surfaceDuration:8.5,newCloud:e,cloudDuration:e==="none"?0:5,reaction:"wildfire",bonusDamage:34,toughnessDamage:20,chainPropagate:"wildfire"}:{newSurface:"vines",surfaceDuration:n?28:14,newCloud:e,cloudDuration:e==="none"?0:5,bonusDamage:0,toughnessDamage:0}:t==="fire"?s==="vines"||s==="overgrown_wood"?{newSurface:n?"water":"fire",surfaceDuration:n?0:8.5,newCloud:"none",cloudDuration:0,reaction:"wildfire",bonusDamage:s==="overgrown_wood"?48:36,toughnessDamage:22,chainPropagate:"wildfire"}:s==="mud"?{newSurface:"kiln_stone",surfaceDuration:16,newCloud:"steam",cloudDuration:6,reaction:"kiln_petrify",bonusDamage:38,toughnessDamage:32}:s==="water"||s==="electrified_water"?{newSurface:n?"water":"none",surfaceDuration:0,newCloud:"steam",cloudDuration:8.5,reaction:"steam_veil",bonusDamage:12,toughnessDamage:6}:{newSurface:n?"water":"fire",surfaceDuration:n?0:8,newCloud:e,cloudDuration:e==="none"?0:5,bonusDamage:0,toughnessDamage:0}:t==="water"?s==="molten_lava"?{newSurface:"kiln_stone",surfaceDuration:16,newCloud:"steam",cloudDuration:9,reaction:"quench_explosion",bonusDamage:60,toughnessDamage:48,chainPropagate:"quench_chain"}:s==="vines"||s==="overgrown_wood"?{newSurface:"overgrown_wood",surfaceDuration:n?36:16,newCloud:e,cloudDuration:e==="none"?0:5,reaction:"overgrowth",bonusDamage:0,toughnessDamage:8,chainPropagate:"overgrowth"}:s==="fire"?{newSurface:n?"water":"none",surfaceDuration:0,newCloud:"steam",cloudDuration:8.5,reaction:"steam_veil",bonusDamage:10,toughnessDamage:6}:{newSurface:"water",surfaceDuration:n?0:14,newCloud:e,cloudDuration:e==="none"?0:5,bonusDamage:0,toughnessDamage:0}:t==="earth"?s==="water"||s==="electrified_water"?{newSurface:n?"kiln_stone":"mud",surfaceDuration:n?22:14,newCloud:e==="miasma"?"none":e,cloudDuration:0,reaction:"quagmire",bonusDamage:12,toughnessDamage:10}:s==="fire"?{newSurface:"molten_lava",surfaceDuration:12,newCloud:e,cloudDuration:e==="none"?0:5,reaction:"molten_smelt",bonusDamage:24,toughnessDamage:16}:{newSurface:s,surfaceDuration:s==="none"?0:12,newCloud:e==="miasma"?"none":e,cloudDuration:0,bonusDamage:0,toughnessDamage:0}:s==="vines"||s==="overgrown_wood"?{newSurface:"none",surfaceDuration:0,newCloud:e,cloudDuration:e==="none"?0:5,reaction:"timber_shatter",bonusDamage:46,toughnessDamage:36}:{newSurface:s,surfaceDuration:s==="none"?0:12,newCloud:e,cloudDuration:e==="none"?0:5,bonusDamage:0,toughnessDamage:0}}function Nl(s,e){let t=1,n=0;const i=[],r=[];let a;switch(e){case"wood":i.push({type:"entangled",duration:3.4}),s.has("wet")&&(t=1.3,i.push({type:"entangled",duration:4.6}),a="overgrowth");break;case"fire":s.has("entangled")?(t=1.95,n=18,r.push("entangled"),i.push({type:"burning",duration:5.5}),a="wildfire"):s.has("mudded")?(t=1.9,n=28,r.push("mudded"),i.push({type:"petrified",duration:3.5}),a="kiln_petrify"):s.has("wet")?(t=.8,r.push("wet"),a="steam_veil"):(i.push({type:"burning",duration:4}),i.push({type:"scorched",duration:6}));break;case"water":(s.has("scorched")||s.has("burning"))&&(t=2.05,n=44,r.push("scorched","burning"),a="quench_explosion"),i.push({type:"wet",duration:6});break;case"earth":s.has("wet")?(t=1.35,n=12,r.push("wet"),i.push({type:"mudded",duration:6}),a="quagmire"):s.has("petrified")?(t=1.65,n=20):s.has("burning")&&(t=1.45,i.push({type:"scorched",duration:5.5}),a="molten_smelt");break;case"metal":s.has("entangled")?(t=2.15,n=34,r.push("entangled"),a="timber_shatter"):s.has("petrified")&&(t=1.85,n=26,r.push("petrified"),a="timber_shatter");break;case"wind":(s.has("burning")||s.has("scorched"))&&(t=1.75,n=22,i.push({type:"burning",duration:4.5}),a="bellows_flare");break;case"lightning":s.has("wet")||s.has("conductive")?(t=1.9,n=32,i.push({type:"stunned",duration:2.8}),a="electro_conduction"):s.has("entangled")&&(t=1.55,n=16,r.push("entangled"),i.push({type:"burning",duration:4.5}),a="sky_ignition");break}return{damageMultiplier:t,bonusToughnessDamage:n,appliedStatuses:i,removedStatuses:r,triggeredReaction:a}}const zi=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Wo=[[1,0],[-1,0],[0,1],[0,-1]];class Xo{width;height;cellSize;originX;originZ;cells;dirty=!0;pendingWaves=[];nextExplosionId=1;constructor(e=80,t=96,n=1){this.width=e,this.height=t,this.cellSize=n,this.originX=-(e*n)/2,this.originZ=-(t*n)/2,this.cells=new Array(e*t);for(let i=0;i<t;i++)for(let r=0;r<e;r++)this.cells[i*e+r]={gx:r,gz:i,isDeepChasm:!1,isBlocked:!1,surface:"none",surfaceTimer:0,cloud:"none",cloudTimer:0}}allocExplosionId(){return this.nextExplosionId++}inBounds(e,t){return e>=0&&e<this.width&&t>=0&&t<this.height}getCell(e,t){return this.inBounds(e,t)?this.cells[t*this.width+e]:null}worldToGrid(e,t){return{gx:Math.floor((e-this.originX)/this.cellSize),gz:Math.floor((t-this.originZ)/this.cellSize)}}gridToWorld(e,t){return{x:this.originX+(e+.5)*this.cellSize,z:this.originZ+(t+.5)*this.cellSize}}getCellAtWorld(e,t){const{gx:n,gz:i}=this.worldToGrid(e,t);return this.getCell(n,i)}setBlockedRect(e,t,n,i,r=!0){const a=this.worldToGrid(e,n),o=this.worldToGrid(t,i);for(let l=Math.max(0,a.gz);l<=Math.min(this.height-1,o.gz);l++)for(let h=Math.max(0,a.gx);h<=Math.min(this.width-1,o.gx);h++){const d=this.cells[l*this.width+h];d.isBlocked=r,r&&!d.isDeepChasm&&(d.surface="none",d.surfaceTimer=0)}this.dirty=!0}setDeepChasmRect(e,t,n,i){const r=this.worldToGrid(e,n),a=this.worldToGrid(t,i);for(let o=Math.max(0,r.gz);o<=Math.min(this.height-1,a.gz);o++)for(let l=Math.max(0,r.gx);l<=Math.min(this.width-1,a.gx);l++){const h=this.cells[o*this.width+l];h.isDeepChasm=!0,h.surface="water",h.surfaceTimer=0}this.dirty=!0}paintSurfaceCircle(e,t,n,i,r=0,a="none",o=0){const l=this.worldToGrid(e,t),h=Math.ceil(n/this.cellSize);for(let d=-h;d<=h;d++)for(let c=-h;c<=h;c++){const f=l.gx+c,u=l.gz+d,g=this.getCell(f,u);if(!g||g.isBlocked)continue;const v=this.gridToWorld(f,u);Math.hypot(v.x-e,v.z-t)<=n&&((i!=="none"||!g.isDeepChasm)&&(g.surface=i,g.surfaceTimer=r),a!=="none"&&(g.cloud=a,g.cloudTimer=o))}this.dirty=!0}paintSurfaceRect(e,t,n,i,r,a=0){const o=this.worldToGrid(e,n),l=this.worldToGrid(t,i);for(let h=Math.max(0,o.gz);h<=Math.min(this.height-1,l.gz);h++)for(let d=Math.max(0,o.gx);d<=Math.min(this.width-1,l.gx);d++){const c=this.cells[h*this.width+d];c.isBlocked||(c.surface=r,c.surfaceTimer=a)}this.dirty=!0}isWalkable(e,t,n=.35){const i=[[e,t],[e+n,t],[e-n,t],[e,t+n],[e,t-n]];for(const[r,a]of i){const o=this.getCellAtWorld(r,a);if(!o||o.isBlocked||o.isDeepChasm&&o.surface!=="overgrown_wood"&&o.surface!=="kiln_stone")return!1}return!0}hasHardObstacleNear(e,t,n=1.1){const i=this.worldToGrid(e,t),r=Math.ceil(n);for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++){const l=this.getCell(i.gx+o,i.gz+a);if(l&&(l.isBlocked||l.surface==="kiln_stone"))return!0}return!1}isInsulatedByPillar(e,t,n){for(const i of n)if(i.type==="earth_pillar"&&Math.hypot(i.x-e,i.z-t)<=1.5)return!0;return!1}pushCloudsAlongVector(e,t,n,i,r,a=3){const o=Math.max(.01,Math.hypot(i,r)),l=Math.round(i/o*a),h=Math.round(r/o*a);if(l===0&&h===0)return 0;const d=this.worldToGrid(e,t),c=Math.ceil(n/this.cellSize),f=[];for(let u=-c;u<=c;u++)for(let g=-c;g<=c;g++){const v=this.getCell(d.gx+g,d.gz+u);if(!v||v.cloud==="none")continue;const p=this.gridToWorld(v.gx,v.gz);Math.hypot(p.x-e,p.z-t)>n||(f.push({gx:v.gx,gz:v.gz,cloud:v.cloud,timer:v.cloudTimer}),v.cloud="none",v.cloudTimer=0)}for(const u of f){const g=this.getCell(u.gx+l,u.gz+h);g&&!g.isBlocked&&(g.cloud=u.cloud,g.cloudTimer=Math.max(4,u.timer))}return f.length>0&&(this.dirty=!0),f.length}applyElement(e,t,n,i,r=[],a){const o=this.allocExplosionId(),l=this.worldToGrid(e,t),h=Math.ceil(n/this.cellSize),d=[],c=[],f=[],u=[],g=[],v=[],p=[],m=new Map;let w=0;const S=[],y=[],A=[],C=[],T=[];i==="wind"&&a&&this.pushCloudsAlongVector(e,t,n,a.x,a.z,3);for(let x=-h;x<=h;x++)for(let _=-h;_<=h;_++){const b=l.gx+_,N=l.gz+x,D=this.getCell(b,N);if(!D||D.isBlocked)continue;const G=this.gridToWorld(b,N);if(Math.hypot(G.x-e,G.z-t)>n||i==="lightning"&&this.isInsulatedByPillar(G.x,G.z,r))continue;const z=Vo(D.surface,D.cloud,i,D.isDeepChasm);D.surface=z.newSurface,D.surfaceTimer=z.surfaceDuration,D.cloud=z.newCloud,D.cloudTimer=z.cloudDuration,d.push(D),(z.newSurface==="electrified_water"||z.newCloud==="electrified_steam")&&c.push(D),z.reaction==="quench_explosion"&&u.push(D),z.reaction==="kiln_petrify"&&g.push(D),z.newSurface==="overgrown_wood"&&v.push(D),z.reaction&&(m.set(z.reaction,(m.get(z.reaction)??0)+1),w=Math.max(w,z.bonusDamage)),z.chainPropagate==="wildfire"?S.push(D):z.chainPropagate==="overgrowth"?y.push(D):z.chainPropagate==="conduct_lightning"?A.push(D):z.chainPropagate==="quench_chain"?C.push(D):z.chainPropagate==="bellows_spread"&&T.push(D)}const P=new Set;if(i==="lightning"){for(const x of r)if(x.type==="metal_stake"&&Math.hypot(x.x-e,x.z-t)<=n+.9){P.add(x.id),f.push(x.id);const _=this.getCellAtWorld(x.x,x.z);_&&A.push(_)}}if(A.length>0||P.size>0){const{conductedCells:x,reachedStakeIds:_}=this.propagateLightning3D(A,P,r,240);for(const b of x)c.push(b),d.push(b);for(const b of _)f.includes(b)||f.push(b);(x.length>0||_.length>0)&&(m.set("electro_conduction",(m.get("electro_conduction")??0)+x.length+_.length*4),w=Math.max(w,36))}if(y.length>0){const x=this.propagateOvergrowth(y,26);for(const _ of x)v.push(_),d.push(_);x.length>0&&m.set("overgrowth",(m.get("overgrowth")??0)+x.length)}if(S.length>0){const x=this.scheduleWildfireWave(S,o,180);x>0&&m.set("wildfire",(m.get("wildfire")??0)+x)}if(C.length>0){const x=this.scheduleQuenchWave(C,o,80);x>0&&m.set("quench_explosion",(m.get("quench_explosion")??0)+x)}if(T.length>0){const x=this.expandBellowsFire(T,a,44);for(const _ of x)d.push(_);x.length>0&&m.set("bellows_flare",(m.get("bellows_flare")??0)+x.length)}for(const[x,_]of m.entries()){const b=Jt[x];p.push({explosionId:o,type:x,gx:l.gx,gz:l.gz,worldX:e,worldZ:t,damage:Math.max(w,x==="quench_explosion"?58:30),toughnessDamage:b.toughnessDamage,radius:Math.min(8.2,n+Math.sqrt(_)*.5),chainCount:_,labelZh:b.labelZh,color:b.color})}return this.dirty=!0,{explosionId:o,events:p,affectedCells:d,electrifiedCells:c,electrifiedConstructIds:f,quenchCells:u,kilnCells:g,woodGrownCells:v}}isCellConductor(e,t){if(e.isBlocked||e.surface==="kiln_stone")return!1;const n=this.gridToWorld(e.gx,e.gz);return this.isInsulatedByPillar(n.x,n.z,t)?!1:e.surface==="water"||e.surface==="electrified_water"||e.cloud==="steam"||e.cloud==="electrified_steam"}propagateLightning3D(e,t,n,i){const r=new Set,a=new Set(t),o=[],l=[],h=[],d=n.filter(g=>g.type==="metal_stake");for(const g of e)r.add(g.gz*this.width+g.gx),o.push(g);for(const g of d)t.has(g.id)&&l.push(g);const c=(g,v,p)=>{const m=this.worldToGrid(g,v),w=Math.ceil(p);for(let S=-w;S<=w;S++)for(let y=-w;y<=w;y++){const A=this.getCell(m.gx+y,m.gz+S);if(!A)continue;const C=A.gz*this.width+A.gx;if(r.has(C))continue;const T=this.gridToWorld(A.gx,A.gz);Math.hypot(T.x-g,T.z-v)>p||this.isCellConductor(A,n)&&(r.add(C),(A.surface==="water"||A.surface==="electrified_water")&&(A.surface="electrified_water",A.surfaceTimer=4.5),(A.cloud==="steam"||A.cloud==="electrified_steam")&&(A.cloud="electrified_steam",A.cloudTimer=4.5),h.push(A),o.push(A))}for(const S of d)a.has(S.id)||Math.hypot(S.x-g,S.z-v)<=p+.5&&(a.add(S.id),l.push(S))};let f=0,u=0;for(;(f<o.length||u<l.length)&&h.length<i;){for(;u<l.length;){const g=l[u++];c(g.x,g.z,g.effectRadius)}if(f<o.length){const g=o[f++],v=this.gridToWorld(g.gx,g.gz);for(const p of d)a.has(p.id)||Math.hypot(p.x-v.x,p.z-v.z)<=p.effectRadius&&(a.add(p.id),l.push(p));for(const[p,m]of zi){const w=g.gx+p,S=g.gz+m;if(!this.inBounds(w,S))continue;const y=S*this.width+w;if(r.has(y))continue;const A=this.cells[y];this.isCellConductor(A,n)&&(r.add(y),(A.surface==="water"||A.surface==="electrified_water")&&(A.surface="electrified_water",A.surfaceTimer=4.5),(A.cloud==="steam"||A.cloud==="electrified_steam")&&(A.cloud="electrified_steam",A.cloudTimer=4.5),h.push(A),o.push(A))}}}return{conductedCells:h,reachedStakeIds:Array.from(a)}}propagateOvergrowth(e,t){const n=new Set,i=[],r=[];for(const o of e)n.add(o.gz*this.width+o.gx),i.push({cell:o,depth:0});let a=0;for(;a<i.length&&r.length<t;){const{cell:o,depth:l}=i[a++];if(!(l>=2))for(const[h,d]of Wo){const c=o.gx+h,f=o.gz+d;if(!this.inBounds(c,f))continue;const u=f*this.width+c;if(n.has(u))continue;const g=this.cells[u];g.isBlocked||g.surface!=="vines"&&g.surface!=="water"&&g.surface!=="electrified_water"||(n.add(u),g.surface="overgrown_wood",g.surfaceTimer=g.isDeepChasm?36:16,r.push(g),i.push({cell:g,depth:l+1}))}}return r}scheduleWildfireWave(e,t,n){const i=new Set,r=[];for(const l of e)i.add(l.gz*this.width+l.gx),r.push({cell:l,dist:0});let a=0,o=0;for(;o<r.length&&a<n;){const{cell:l,dist:h}=r[o++];for(const[d,c]of zi){const f=l.gx+d,u=l.gz+c;if(!this.inBounds(f,u))continue;const g=u*this.width+f;if(i.has(g))continue;const v=this.cells[g];v.isBlocked||v.surface!=="vines"&&v.surface!=="overgrown_wood"||(i.add(g),this.pendingWaves.push({gx:f,gz:u,delay:(h+1)*.06,kind:"wildfire",explosionId:t}),r.push({cell:v,dist:h+1}),a++)}}return a}scheduleQuenchWave(e,t,n){const i=new Set,r=[];for(const l of e)i.add(l.gz*this.width+l.gx),r.push({cell:l,dist:0});let a=0,o=0;for(;o<r.length&&a<n;){const{cell:l,dist:h}=r[o++];for(const[d,c]of zi){const f=l.gx+d,u=l.gz+c;if(!this.inBounds(f,u))continue;const g=u*this.width+f;if(i.has(g))continue;const v=this.cells[g];v.isBlocked||v.surface!=="molten_lava"||(i.add(g),this.pendingWaves.push({gx:f,gz:u,delay:(h+1)*.04,kind:"quench_chain",explosionId:t}),r.push({cell:v,dist:h+1}),a++)}}return a}expandBellowsFire(e,t,n){const i=[],r=t?Math.round(t.x/Math.max(.1,Math.hypot(t.x,t.z))):0,a=t?Math.round(t.z/Math.max(.1,Math.hypot(t.x,t.z))):-1;for(const o of e){const l=[...Wo,[r*2,a*2],[r*2+a,a*2-r],[r*2-a,a*2+r]];for(const[h,d]of l){if(i.length>=n)return i;const c=this.getCell(o.gx+h,o.gz+d);!c||c.isBlocked||c.isDeepChasm||(c.surface==="none"||c.surface==="vines"||c.surface==="overgrown_wood")&&(c.surface="fire",c.surfaceTimer=8,c.cloud="heatwave",c.cloudTimer=5,i.push(c))}}return i}update(e){const t=[],n=[];if(this.pendingWaves.length>0){const i=[];let r=0,a=0,o=null,l=0;for(const h of this.pendingWaves)if(h.delay-=e,h.delay<=0){const d=this.getCell(h.gx,h.gz);if(!d||d.isBlocked)continue;h.kind==="wildfire"&&(d.surface==="vines"||d.surface==="overgrown_wood")?(d.surface=d.isDeepChasm?"water":"fire",d.surfaceTimer=d.isDeepChasm?0:8.5,n.push(d),o=d,l=h.explosionId,r++,this.dirty=!0):h.kind==="quench_chain"&&d.surface==="molten_lava"&&(d.surface="kiln_stone",d.surfaceTimer=16,d.cloud="steam",d.cloudTimer=8.5,n.push(d),o=d,l=h.explosionId,a++,this.dirty=!0)}else i.push(h);if(this.pendingWaves=i,o&&(r>0||a>0)){const h=this.gridToWorld(o.gx,o.gz),d=a>0?"quench_explosion":"wildfire",c=Jt[d];t.push({explosionId:l||this.allocExplosionId(),type:d,gx:o.gx,gz:o.gz,worldX:h.x,worldZ:h.z,damage:d==="quench_explosion"?50:32,toughnessDamage:c.toughnessDamage,radius:d==="quench_explosion"?3.6:2.6,chainCount:r+a,labelZh:c.labelZh,color:c.color})}}for(let i=0;i<this.cells.length;i++){const r=this.cells[i];r.surface!=="none"&&r.surfaceTimer>0&&(r.surfaceTimer-=e,r.surfaceTimer<=0&&(r.isDeepChasm?(r.surface="water",r.surfaceTimer=0):r.surface==="molten_lava"?(r.surface="kiln_stone",r.surfaceTimer=10):r.surface==="electrified_water"?(r.surface="water",r.surfaceTimer=8):(r.surface="none",r.surfaceTimer=0),this.dirty=!0)),r.cloud!=="none"&&r.cloudTimer>0&&(r.cloudTimer-=e,r.cloudTimer<=0&&(r.cloud="none",r.cloudTimer=0,this.dirty=!0))}return{waveEvents:t,triggeredCells:n}}flushPendingWaves(){const e=[],t=[];let n=0;for(;this.pendingWaves.length>0&&n<40;){const i=this.update(.25);e.push(...i.waveEvents),t.push(...i.triggeredCells),n++}return{waveEvents:e,triggeredCells:t}}previewElement(e,t,n,i,r=[],a=[],o=[]){const l=this.worldToGrid(e,t),h=Math.ceil(n/this.cellSize),d=new Map,c=new Set,f=[],u=[];for(const T of o)if(T.type==="metal_stake"&&Math.hypot(T.x-e,T.z-t)<=n+1){if(i==="water"&&T.redHot){c.add("quench_explosion");const P=this.worldToGrid(T.x,T.z);d.set(P.gz*this.width+P.gx,{gx:P.gx,gz:P.gz,kind:"quench"})}else if(i==="fire")c.add("superheat_metal");else if(i==="lightning"){c.add("electro_conduction");const P=this.worldToGrid(T.x,T.z),x=this.getCell(P.gx,P.gz);x&&u.push(x)}}for(let T=-h;T<=h;T++)for(let P=-h;P<=h;P++){const x=l.gx+P,_=l.gz+T,b=this.getCell(x,_);if(!b||b.isBlocked)continue;const N=this.gridToWorld(x,_);if(Math.hypot(N.x-e,N.z-t)>n)continue;const D=Vo(b.surface,b.cloud,i,b.isDeepChasm),G=_*this.width+x;let z="impact";D.reaction==="quench_explosion"?z="quench":D.newSurface==="overgrown_wood"&&b.isDeepChasm?z="bridge":D.chainPropagate==="conduct_lightning"?z="conduct":i==="wind"?z="wind":D.reaction&&(z="chain"),d.set(G,{gx:x,gz:_,kind:z}),D.reaction&&c.add(D.reaction),D.chainPropagate==="wildfire"?f.push(b):D.chainPropagate==="conduct_lightning"&&u.push(b)}const g=new Set(f.map(T=>T.gz*this.width+T.gx));let v=0;for(;v<f.length&&g.size<180;){const T=f[v++];for(const[P,x]of zi){const _=T.gx+P,b=T.gz+x;if(!this.inBounds(_,b))continue;const N=b*this.width+_;if(g.has(N))continue;const D=this.cells[N];D.isBlocked||(D.surface==="vines"||D.surface==="overgrown_wood")&&(g.add(N),d.set(N,{gx:_,gz:b,kind:"chain"}),c.add("wildfire"),f.push(D))}}const p=new Set(u.map(T=>T.gz*this.width+T.gx));for(v=0;v<u.length&&p.size<220;){const T=u[v++];for(const[P,x]of zi){const _=T.gx+P,b=T.gz+x;if(!this.inBounds(_,b))continue;const N=b*this.width+_;if(p.has(N))continue;const D=this.cells[N];this.isCellConductor(D,o)&&(p.add(N),d.set(N,{gx:_,gz:b,kind:"conduct"}),c.add("electro_conduction"),u.push(D))}}const m=Array.from(d.values()),w=(T,P=1.15)=>{const x=(T.radius??.65)+P;for(const _ of m){const b=this.gridToWorld(_.gx,_.gz);if(Math.hypot(b.x-T.x,b.z-T.z)<=x)return!0}return!1},S=r.filter(T=>w(T,.9)).length,y=i==="lightning"?a.filter(T=>w(T,2)).length:0,A=Array.from(c),C=[];return A.length>0?C.push(A.map(T=>Jt[T].labelZh.replace("!","")).join(" + ")):C.push("直接施法"),C.push(`${m.length} 格`),S>0&&C.push(`命中 ${S} 敌`),y>0&&C.push(`⚡ 接通 ${y} 雷柱`),{cells:m,reactions:A,estimatedTargets:S,conduitsReached:y,summaryText:C.join(" · ")}}}const wn=1400,Zo=340;class Lm{group=new it;meshes;fireFlames;electricSparks;steamClouds;electricClouds;miasmaClouds;heatwaveClouds;previewMesh;dummy=new ft;colorScratch=new Ue;elapsed=0;constructor(){const e=new Rt(.56,.6,.08,6),t=new wt(.98,.24,.98),n=new rn(.45,0),i=new Ai(.36,.92,5),r=new Ct(.18,0),a=new rn(.66,0),o=new Bt(.3,.49,6);o.rotateX(-Math.PI/2),this.meshes={water:this.makeInstanced(e,new rt({color:3718648,roughness:.16,metalness:.1,transparent:!0,opacity:.78,flatShading:!0})),electrified_water:this.makeInstanced(e,new rt({color:6220500,emissive:16436245,emissiveIntensity:.85,roughness:.15,transparent:!0,opacity:.9,flatShading:!0})),vines:this.makeInstanced(n,new rt({color:4165439,roughness:.88,flatShading:!0})),overgrown_wood:this.makeInstanced(t,new rt({color:2278750,emissive:1409085,emissiveIntensity:.25,roughness:.82,flatShading:!0})),fire:this.makeInstanced(e,new rt({color:14239759,emissive:16734751,emissiveIntensity:.95,roughness:.45,transparent:!0,opacity:.88,flatShading:!0})),mud:this.makeInstanced(e,new rt({color:6044964,roughness:.3,metalness:.12,transparent:!0,opacity:.92,flatShading:!0})),kiln_stone:this.makeInstanced(t,new rt({color:12741946,roughness:.78,flatShading:!0})),molten_lava:this.makeInstanced(e,new rt({color:15357964,emissive:16729344,emissiveIntensity:1.25,roughness:.35,flatShading:!0}))},this.fireFlames=this.makeInstanced(i,new rt({color:16754984,emissive:16739115,emissiveIntensity:1.35,roughness:.25,flatShading:!0})),this.electricSparks=this.makeInstanced(r,new xt({color:16707722})),this.steamClouds=this.makeInstanced(a,new rt({color:16317180,roughness:.9,transparent:!0,opacity:.58,flatShading:!0})),this.electricClouds=this.makeInstanced(a,new rt({color:14742270,emissive:16436245,emissiveIntensity:.7,roughness:.6,transparent:!0,opacity:.7,flatShading:!0})),this.miasmaClouds=this.makeInstanced(a,new rt({color:5078031,emissive:3560212,emissiveIntensity:.55,roughness:.85,transparent:!0,opacity:.62,flatShading:!0})),this.heatwaveClouds=this.makeInstanced(a,new rt({color:16486972,emissive:16734751,emissiveIntensity:.9,roughness:.5,transparent:!0,opacity:.52,flatShading:!0})),this.previewMesh=this.makeInstanced(o,new xt({color:16777215,side:dt,transparent:!0,opacity:.94}),Zo),Object.values(this.meshes).forEach(l=>this.group.add(l)),this.group.add(this.fireFlames,this.electricSparks,this.steamClouds,this.electricClouds,this.miasmaClouds,this.heatwaveClouds,this.previewMesh)}makeInstanced(e,t,n=wn){const i=new yl(e,t,n);return i.count=0,i.frustumCulled=!1,i.castShadow=!0,i.receiveShadow=!0,i}sync(e,t){this.elapsed+=t;const n={water:0,electrified_water:0,vines:0,overgrown_wood:0,fire:0,mud:0,kiln_stone:0,molten_lava:0};let i=0,r=0,a=0,o=0,l=0,h=0;for(let d=0;d<e.cells.length;d++){const c=e.cells[d];if(c.surface==="none"&&c.cloud==="none")continue;const{x:f,z:u}=e.gridToWorld(c.gx,c.gz),g=(c.gx*.73+c.gz*1.17)%6.28;if(c.surface!=="none"){if(!(c.isDeepChasm&&c.surface==="water")){const p=n[c.surface];if(p<wn){let m=.045,w=1,S=1;c.surface==="vines"?(m=.24,w=.55,S=1.15):c.surface==="overgrown_wood"||c.surface==="kiln_stone"?m=c.isDeepChasm?.03:.1:(c.surface==="water"||c.surface==="electrified_water")&&(S=1+Math.sin(this.elapsed*3.5+g)*.04),this.dummy.position.set(f,m,u),this.dummy.rotation.set(0,g,0),this.dummy.scale.set(S,w,S),this.dummy.updateMatrix(),this.meshes[c.surface].setMatrixAt(p,this.dummy.matrix),n[c.surface]=p+1}}if((c.surface==="fire"||c.surface==="molten_lava")&&i<wn){const p=.74+Math.sin(this.elapsed*14+g*3)*.34;this.dummy.position.set(f,(c.surface==="molten_lava"?.32:.44)*p,u),this.dummy.rotation.set(0,this.elapsed*2+g,0),this.dummy.scale.set(.9,p,.9),this.dummy.updateMatrix(),this.fireFlames.setMatrixAt(i++,this.dummy.matrix)}if(c.surface==="electrified_water"&&r<wn){const p=Math.abs(Math.sin(this.elapsed*15+g*4));this.dummy.position.set(f,.25+p*.5,u),this.dummy.rotation.set(this.elapsed*6,g,this.elapsed*4),this.dummy.scale.setScalar(.55+p*.6),this.dummy.updateMatrix(),this.electricSparks.setMatrixAt(r++,this.dummy.matrix)}}if(c.cloud!=="none"){const v=Math.sin(this.elapsed*2.1+g)*.18,p=.88+Math.sin(this.elapsed*1.6+g)*.14;this.dummy.position.set(f,1.38+v,u),this.dummy.rotation.set(g*.3,this.elapsed*.45+g,0),this.dummy.scale.set(p*1.18,p*.82,p*1.18),this.dummy.updateMatrix(),c.cloud==="steam"&&a<wn?this.steamClouds.setMatrixAt(a++,this.dummy.matrix):c.cloud==="electrified_steam"&&o<wn?this.electricClouds.setMatrixAt(o++,this.dummy.matrix):c.cloud==="miasma"&&l<wn?this.miasmaClouds.setMatrixAt(l++,this.dummy.matrix):c.cloud==="heatwave"&&h<wn&&this.heatwaveClouds.setMatrixAt(h++,this.dummy.matrix)}}Object.keys(n).forEach(d=>{const c=this.meshes[d];c.count=n[d],c.instanceMatrix.needsUpdate=!0}),this.fireFlames.count=i,this.fireFlames.instanceMatrix.needsUpdate=!0,this.electricSparks.count=r,this.electricSparks.instanceMatrix.needsUpdate=!0,this.steamClouds.count=a,this.steamClouds.instanceMatrix.needsUpdate=!0,this.electricClouds.count=o,this.electricClouds.instanceMatrix.needsUpdate=!0,this.miasmaClouds.count=l,this.miasmaClouds.instanceMatrix.needsUpdate=!0,this.heatwaveClouds.count=h,this.heatwaveClouds.instanceMatrix.needsUpdate=!0,e.dirty=!1}syncPreview(e,t){if(!t||t.cells.length===0){this.previewMesh.count=0;return}const n=.92+Math.sin(this.elapsed*12)*.1;let i=0;for(const r of t.cells){if(i>=Zo)break;const{x:a,z:o}=e.gridToWorld(r.gx,r.gz);this.dummy.position.set(a,.2,o),this.dummy.rotation.set(0,this.elapsed*1.5,0),this.dummy.scale.setScalar(n),this.dummy.updateMatrix(),this.previewMesh.setMatrixAt(i,this.dummy.matrix),r.kind==="quench"?this.colorScratch.setHex(16734751):r.kind==="conduct"?this.colorScratch.setHex(16707722):r.kind==="bridge"?this.colorScratch.setHex(4906624):r.kind==="wind"?this.colorScratch.setHex(6220500):r.kind==="chain"?this.colorScratch.setHex(16486972):this.colorScratch.setHex(16777215),this.previewMesh.setColorAt(i,this.colorScratch),i++}this.previewMesh.count=i,this.previewMesh.instanceMatrix.needsUpdate=!0,this.previewMesh.instanceColor&&(this.previewMesh.instanceColor.needsUpdate=!0)}}const qo={metal_stake:4,earth_pillar:2,hearth_lantern:1,spirit_spring:1};class Im{group=new it;constructs=[];nextId=1;clear(){for(const e of this.constructs)this.group.remove(e.group);this.constructs=[]}getCount(e){return this.constructs.filter(t=>t.type===e).length}getCap(e){return qo[e]}spawn(e,t,n,i=1){const r=this.constructs.filter(v=>v.type===e);r.length>=qo[e]&&this.removeById(r[0].id);const a=new it;a.position.set(t,0,n);let o,l,h,d=100,c=26,f=.55,u=3.2;if(e==="metal_stake"){d=110,c=28,f=.45,u=3.8*Math.min(1.25,i),o=new ce(new Ai(.32,1.95,5),new rt({color:13938487,roughness:.25,metalness:.78,flatShading:!0})),o.position.y=.96,o.castShadow=!0,a.add(o);const v=new ce(new ji(.34,.06,5,8),new rt({color:7421714,metalness:.6,roughness:.4}));v.rotation.x=Math.PI/2,v.position.y=1.25,a.add(v),l=new ce(new Bt(u-.08,u,28),new xt({color:15381256,side:dt,transparent:!0,opacity:.34})),l.rotation.x=-Math.PI/2,l.position.y=.06,a.add(l),h=new mn(16734751,0,7),h.position.y=1.3,a.add(h)}else e==="earth_pillar"?(d=Math.round(150*i),c=26,f=.85,u=2.9*Math.min(1.25,i),o=new ce(new Rt(.68,.86,2.1,6),new rt({color:11569512,roughness:.92,flatShading:!0})),o.position.y=1.05,o.castShadow=!0,o.receiveShadow=!0,a.add(o),l=new ce(new Bt(u-.1,u,24),new xt({color:13935475,side:dt,transparent:!0,opacity:.4})),l.rotation.x=-Math.PI/2,l.position.y=.06,a.add(l),h=new mn(13935475,0,5),h.position.y=1.5,a.add(h)):e==="hearth_lantern"?(d=80,c=25,f=.4,u=5.2,o=new ce(new Ct(.45,0),new rt({color:16758605,emissive:16739115,emissiveIntensity:1.3,roughness:.25,flatShading:!0})),o.position.y=2.05,a.add(o),l=new ce(new Bt(u-.1,u,28),new xt({color:16486972,side:dt,transparent:!0,opacity:.28})),l.rotation.x=-Math.PI/2,l.position.y=.06,a.add(l),h=new mn(16743209,2.4,11),h.position.y=2.1,a.add(h)):(d=90,c=22,f=.55,u=4.2,o=new ce(new Rt(.48,.68,.9,7),new rt({color:3718648,emissive:165063,emissiveIntensity:.7,roughness:.2,flatShading:!0})),o.position.y=.45,a.add(o),l=new ce(new Bt(u-.1,u,28),new xt({color:3718648,side:dt,transparent:!0,opacity:.34})),l.rotation.x=-Math.PI/2,l.position.y=.06,a.add(l),h=new mn(3718648,1.8,9),h.position.y=1,a.add(h));this.group.add(a);const g={id:this.nextId++,type:e,x:t,z:n,hp:d,maxHp:d,duration:c,redHotTimer:0,electrifiedTimer:0,tickAccum:0,radius:f,effectRadius:u,group:a,bodyMesh:o,ringMesh:l,light:h};return this.constructs.push(g),g}removeById(e){const t=this.constructs.findIndex(i=>i.id===e);if(t===-1)return;const[n]=this.constructs.splice(t,1);this.group.remove(n.group)}damageConstruct(e,t){return e.hp=Math.max(0,e.hp-t),e.hp<=0?(this.removeById(e.id),!0):!1}interactElement(e,t,n,i){const r=[],a=[],o=[];for(const l of this.constructs)Math.hypot(l.x-e,l.z-t)>n+l.radius+.65||l.type==="metal_stake"&&(i==="fire"?(l.redHotTimer=16,r.push(l)):i==="water"&&l.redHotTimer>0?(l.redHotTimer=0,a.push(l)):i==="lightning"&&(l.electrifiedTimer=4.5,o.push(l)));return{heatedStakes:r,quenchedStakes:a,electrifiedStakes:o}}isProtectedByEarthPillar(e,t){return this.constructs.some(n=>n.type==="earth_pillar"&&Math.hypot(n.x-e,n.z-t)<=n.effectRadius)}findBlockingPillar(e,t,n=.25){for(const i of this.constructs)if(i.type==="earth_pillar"&&Math.hypot(i.x-e,i.z-t)<=i.radius+n)return i;return null}findHardConstructNear(e,t,n=1.15){for(const i of this.constructs)if((i.type==="earth_pillar"||i.type==="metal_stake")&&Math.hypot(i.x-e,i.z-t)<=i.radius+n)return i;return null}isNearHearthLantern(e,t){return this.constructs.some(n=>n.type==="hearth_lantern"&&Math.hypot(n.x-e,n.z-t)<=n.effectRadius)}update(e,t,n){const i=performance.now()*.006;for(let r=this.constructs.length-1;r>=0;r--){const a=this.constructs[r];if(a.duration-=e,a.duration<=0){this.group.remove(a.group),this.constructs.splice(r,1);continue}if(a.redHotTimer>0&&(a.redHotTimer=Math.max(0,a.redHotTimer-e)),a.electrifiedTimer>0&&(a.electrifiedTimer=Math.max(0,a.electrifiedTimer-e)),a.type==="metal_stake"){const o=a.bodyMesh.material,l=a.ringMesh.material;a.redHotTimer>0?(o.color.setHex(16734751),o.emissive.setHex(16726784),o.emissiveIntensity=1.35+Math.sin(i*2.2)*.25,l.color.setHex(16734751),l.opacity=.6,a.light.color.setHex(16734751),a.light.intensity=2.2):a.electrifiedTimer>0?(o.color.setHex(16707722),o.emissive.setHex(16436245),o.emissiveIntensity=1.25,l.color.setHex(16707722),l.opacity=.65,a.light.color.setHex(16436245),a.light.intensity=2):(o.color.setHex(13938487),o.emissive.setHex(0),o.emissiveIntensity=0,l.color.setHex(15381256),l.opacity=.32,a.light.intensity=0)}else a.type==="hearth_lantern"?(a.bodyMesh.position.y=2.05+Math.sin(i)*.16,a.bodyMesh.rotation.y+=e*2.2,a.tickAccum+=e,a.tickAccum>=2.2&&(a.tickAccum=0,t(a))):a.type==="spirit_spring"&&(a.tickAccum+=e,a.tickAccum>=2.4&&(a.tickAccum=0,n(a)))}}}const Yo=640;class Um{group=new it;particles=[];instanced;dummy=new ft;rings=[];slashes=[];bolts=[];constructor(){const e=new Ct(.16,0),t=new xt({color:16777215});this.instanced=new yl(e,t,Yo),this.instanced.count=0,this.instanced.frustumCulled=!1,this.group.add(this.instanced)}burst(e,t,n,i,r=16,a=5.5,o=9,l=1){for(let h=0;h<r;h++){this.particles.length>=Yo&&this.particles.shift();const d=Math.random()*Math.PI*2,c=(.35+Math.random()*.85)*a,f=(.4+Math.random()*.9)*a*.8;this.particles.push({x:e+(Math.random()-.5)*.4,y:t+Math.random()*.3,z:n+(Math.random()-.5)*.4,vx:Math.cos(d)*c,vy:f,vz:Math.sin(d)*c,life:.42+Math.random()*.42,maxLife:.84,scale:l*(.65+Math.random()*.7),gravity:o,color:new Ue(i)})}}spawnSlashArc(e,t,n,i,r=2.6,a=1){const o=a===3?Math.PI*1.1:Math.PI*.75,l=new Bt(r*.52,r,16,1,-o/2,o);l.rotateX(-Math.PI/2);const h=new xt({color:i,side:dt,transparent:!0,opacity:a===3?.95:.78}),d=new ce(l,h);d.position.set(e,.95,t),d.rotation.y=n-Math.PI/2,this.group.add(d),this.slashes.push({mesh:d,life:a===3?.22:.15,maxLife:a===3?.22:.15,spinDir:a===2?-1:1})}spawnShockwave(e,t,n,i=3.2){const r=new Bt(.75,1,22);r.rotateX(-Math.PI/2);const a=new xt({color:n,side:dt,transparent:!0,opacity:.9}),o=new ce(r,a);o.position.set(e,.14,t),o.scale.setScalar(.35),this.group.add(o),this.rings.push({mesh:o,life:.36,maxLife:.36,maxScale:i})}spawnLightningBolt(e,t,n,i,r,a,o=16707722){const h=[];for(let u=0;u<=6;u++){const g=u/6,v=u===0||u===6?0:.45;h.push(new L(nn.lerp(e,i,g)+(Math.random()-.5)*v,nn.lerp(t,r,g)+(Math.random()-.5)*v*.8,nn.lerp(n,a,g)+(Math.random()-.5)*v))}const d=new Lt().setFromPoints(h),c=new Ml({color:o,transparent:!0,opacity:1}),f=new Eh(d,c);this.group.add(f),this.bolts.push({line:f,life:.24,maxLife:.24})}update(e){let t=0;for(let n=0;n<this.particles.length;n++){const i=this.particles[n];if(i.life-=e,i.life<=0)continue;i.vy-=i.gravity*e,i.x+=i.vx*e,i.y=Math.max(.05,i.y+i.vy*e),i.z+=i.vz*e;const r=i.life/i.maxLife;this.dummy.position.set(i.x,i.y,i.z),this.dummy.rotation.set(i.life*6,i.life*4,0),this.dummy.scale.setScalar(i.scale*Math.min(1,r*1.4)),this.dummy.updateMatrix(),this.instanced.setMatrixAt(t,this.dummy.matrix),this.instanced.setColorAt(t,i.color),this.particles[t]=i,t++}this.particles.length=t,this.instanced.count=t,this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0);for(let n=this.slashes.length-1;n>=0;n--){const i=this.slashes[n];if(i.life-=e,i.life<=0){this.group.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.slashes.splice(n,1);continue}i.mesh.rotation.y+=i.spinDir*e*6.5,i.mesh.material.opacity=i.life/i.maxLife*.9}for(let n=this.rings.length-1;n>=0;n--){const i=this.rings[n];if(i.life-=e,i.life<=0){this.group.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.rings.splice(n,1);continue}const r=1-i.life/i.maxLife,a=nn.lerp(.35,i.maxScale,1-Math.pow(1-r,2));i.mesh.scale.setScalar(a),i.mesh.material.opacity=(1-r)*.85}for(let n=this.bolts.length-1;n>=0;n--){const i=this.bolts[n];if(i.life-=e,i.life<=0){this.group.remove(i.line),i.line.geometry.dispose(),i.line.material.dispose(),this.bolts.splice(n,1);continue}i.line.material.opacity=i.life/i.maxLife}}}class Nm{ctx=null;masterGain=null;filterNode=null;muted=!1;unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.filterNode=this.ctx.createBiquadFilter(),this.filterNode.type="lowpass",this.filterNode.frequency.value=18e3,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.3,this.filterNode.connect(this.masterGain),this.masterGain.connect(this.ctx.destination)}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.3,this.ctx.currentTime,.04)}setBulletTime(e){!this.filterNode||!this.ctx||this.filterNode.frequency.setTargetAtTime(e?920:18e3,this.ctx.currentTime,.08)}get output(){return this.muted||!this.ctx||!this.filterNode?null:this.filterNode}createNoiseBuffer(e){if(!this.ctx)return null;const t=Math.max(1,Math.floor(this.ctx.sampleRate*e)),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let r=0;r<t;r++)i[r]=Math.random()*2-1;return n}playCast(e){if(!this.output||!this.ctx)return;const t=this.ctx.currentTime;switch(e){case"wood":this.playNoiseBurst(.2,1200,420,.22),this.playTone("triangle",320,480,.18,.16);break;case"fire":this.playNoiseBurst(.24,920,220,.34),this.playTone("sawtooth",240,105,.2,.16);break;case"water":this.playNoiseBurst(.32,2400,720,.28),this.playTone("sine",540,310,.22,.13);break;case"earth":this.playTone("sawtooth",120,48,.28,.28),this.playNoiseBurst(.22,420,120,.26);break;case"metal":this.playTone("triangle",1420,960,.16,.22),this.playTone("sine",2160,1520,.22,.14,t+.02);break;case"wind":this.playNoiseBurst(.36,2600,520,.32),this.playTone("sine",380,620,.24,.1);break;case"lightning":this.playNoiseBurst(.16,5200,1400,.36),this.playTone("sawtooth",920,180,.18,.2);break}}playReaction(e){if(!this.output||!this.ctx)return;const t=this.ctx.currentTime;switch(e){case"quench_explosion":this.playNoiseBurst(.5,2800,180,.55),this.playTone("sawtooth",165,36,.45,.36),this.playTone("triangle",1280,520,.24,.2,t+.03);break;case"wildfire":case"bellows_flare":case"sky_ignition":this.playNoiseBurst(.42,820,120,.45),this.playTone("sawtooth",150,52,.36,.26);break;case"electro_conduction":this.playNoiseBurst(.22,6200,1900,.34),this.playTone("square",980,420,.12,.14),this.playTone("square",1360,580,.14,.12,t+.06);break;case"timber_shatter":this.playTone("triangle",1560,740,.22,.26),this.playNoiseBurst(.22,2200,600,.3);break;case"kiln_petrify":case"molten_smelt":case"earth_plug":this.playTone("sawtooth",135,45,.32,.28),this.playNoiseBurst(.28,700,180,.26);break;case"overgrowth":this.playTone("sine",420,660,.22,.16),this.playTone("sine",660,880,.26,.14,t+.08);break;default:this.playNoiseBurst(.28,3e3,1e3,.2);break}}playDash(){this.playNoiseBurst(.14,1600,500,.18)}playHit(e=!1){this.playTone("triangle",e?160:240,75,e?.22:.12,e?.26:.15)}playChime(){if(!this.output||!this.ctx)return;const e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((t,n)=>{this.playTone("triangle",t,t*1.01,.28,.16,e+n*.08)})}playCook(){this.playNoiseBurst(.28,3200,1800,.18),this.playTone("sine",580,780,.2,.14)}playBossRoar(){this.playTone("sawtooth",115,44,.72,.34),this.playNoiseBurst(.6,480,110,.34)}playTone(e,t,n,i,r,a){const o=this.output;if(!o||!this.ctx)return;const l=a??this.ctx.currentTime,h=this.ctx.createOscillator(),d=this.ctx.createGain();h.type=e,h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+i),d.gain.setValueAtTime(.001,l),d.gain.linearRampToValueAtTime(r,l+.015),d.gain.exponentialRampToValueAtTime(.001,l+i),h.connect(d),d.connect(o),h.start(l),h.stop(l+i+.02)}playNoiseBurst(e,t,n,i){const r=this.output;if(!r||!this.ctx)return;const a=this.createNoiseBuffer(e);if(!a)return;const o=this.ctx.currentTime,l=this.ctx.createBufferSource();l.buffer=a;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.Q.value=1.2,h.frequency.setValueAtTime(t,o),h.frequency.exponentialRampToValueAtTime(Math.max(40,n),o+e);const d=this.ctx.createGain();d.gain.setValueAtTime(i,o),d.gain.exponentialRampToValueAtTime(.001,o+e),l.connect(h),h.connect(d),d.connect(r),l.start(o)}}function ze(s,e={}){return new rt({color:s,flatShading:!0,roughness:e.roughness??.85,metalness:e.metalness??.08,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??0,transparent:e.transparent??!1,opacity:e.opacity??1})}function Fm(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#cfccc4",t.fillRect(0,0,256,256),t.fillStyle="#c8c4bc",t.fillRect(0,0,256/2,256/2),t.fillRect(256/2,256/2,256/2,256/2),t.strokeStyle="rgba(70, 68, 62, 0.16)",t.lineWidth=2;const n=256/4;for(let r=0;r<=4;r++)t.beginPath(),t.moveTo(r*n,0),t.lineTo(r*n,256),t.stroke(),t.beginPath(),t.moveTo(0,r*n),t.lineTo(256,r*n),t.stroke();t.strokeStyle="rgba(52, 50, 46, 0.32)",t.lineWidth=4,t.strokeRect(0,0,256,256);const i=new wh(e);return i.wrapS=Wi,i.wrapT=Wi,i.repeat.set(22,26),i.anisotropy=4,i}function Fl(s,e,t,n=1){const i=new it,r=new it;r.scale.setScalar(n),i.add(r);const a=new ce(new Ea(.34,.65,4,8),ze(s,{roughness:.72}));a.position.y=.72,a.castShadow=!0,a.receiveShadow=!0,r.add(a);const o=new ce(new Rt(.36,.44,.22,6),ze(e,{roughness:.55,metalness:.25}));o.position.y=1.02,o.castShadow=!0,r.add(o);const l=new ce(new rn(.24,0),ze(15460319,{roughness:.75}));l.position.y=1.35,l.castShadow=!0,r.add(l);const h=new ce(new wt(.26,.09,.14),ze(2565930,{roughness:.3}));h.position.set(0,1.37,.2),r.add(h);const d=new ce(new Ct(.19,0),ze(e,{emissive:e,emissiveIntensity:.9,roughness:.2}));d.position.set(.55,1.18,.18),r.add(d);const c=new mn(e,1.5,6.5);c.position.set(.55,1.18,.18),r.add(c);const f=new ce(new Bt(.52*n,.64*n,18),new xt({color:t,side:dt,transparent:!0,opacity:.78}));return f.rotation.x=-Math.PI/2,f.position.y=.05,i.add(f),{root:i,body:r,orb:d,light:c,ring:f}}function Bm(s){const e=new it,t=[];let n;if(s==="bramble_stalker"){n=new ce(new wa(.6,0),ze(4153874,{roughness:.8})),n.position.y=.65,n.castShadow=!0,e.add(n);const i=new ce(new wt(.42,.14,.2),ze(16498468,{emissive:16096779,emissiveIntensity:.9}));i.position.set(0,.72,.48),e.add(i)}else if(s==="ember_slinger"){n=new ce(new Ai(.48,1.3,6),ze(10105874,{roughness:.75})),n.position.y=.68,n.castShadow=!0,e.add(n);const i=new ce(new Ct(.24,0),ze(16739115,{emissive:16734751,emissiveIntensity:1}));i.position.y=1.5,e.add(i),t.push(i)}else if(s==="bronze_golem"){n=new ce(new wt(1.15,1.25,.95),ze(7893356,{roughness:.6,metalness:.45})),n.position.y=1.1,n.castShadow=!0,e.add(n);const i=new ce(new wt(1.35,.35,.4),ze(13273604,{roughness:.35,metalness:.7}));i.position.y=1.45,e.add(i)}else if(s==="storm_wisp"){n=new ce(new Ct(.56,0),ze(1013358,{emissive:1357990,emissiveIntensity:.55,roughness:.35})),n.position.y=1.25,n.castShadow=!0,e.add(n);const i=new ce(new ji(.84,.06,5,10),ze(16638023,{emissive:16436245,emissiveIntensity:.9}));i.position.y=1.25,i.rotation.x=Math.PI/3,e.add(i),t.push(i)}else{const i=new ce(new Rt(1.1,1.45,1.2,8),ze(4472892,{roughness:.7,metalness:.35}));i.position.y=.6,i.castShadow=!0,e.add(i);const r=new ce(new rn(1.4,0),ze(5722958,{roughness:.55,metalness:.45}));r.position.y=2.15,r.castShadow=!0,e.add(r),n=new ce(new Ct(.76,0),ze(16347926,{emissive:15357964,emissiveIntensity:1.2,roughness:.2})),n.position.set(0,2.15,.92),e.add(n);const a=new mn(16347926,2.8,12);a.position.set(0,2.3,.9),e.add(a),[4906624,16486972,3718648,13935475,15381256].forEach((l,h)=>{const d=new it;d.position.y=2.4,d.rotation.y=h*Math.PI*2/5;const c=new ce(new Ct(.28,0),ze(l,{emissive:l,emissiveIntensity:.85}));c.position.x=2.25,d.add(c),e.add(d),t.push(d)})}return{root:e,core:n,orbiters:t}}function zm(){const s=new it,e=ze(7893356);for(let r=0;r<7;r++){const a=r/7*Math.PI*2,o=new ce(new rn(.24,0),e);o.position.set(Math.cos(a)*.72,.14,Math.sin(a)*.72),o.castShadow=!0,s.add(o)}const t=ze(7421714);for(let r=0;r<3;r++){const a=new ce(new Rt(.09,.1,1,5),t);a.position.y=.24,a.rotation.z=Math.PI/2.4,a.rotation.y=r*Math.PI/3,a.castShadow=!0,s.add(a)}const n=new ce(new Ai(.46,1.2,5),ze(16743209,{emissive:16734751,emissiveIntensity:1.45,roughness:.2}));n.position.y=.75,n.visible=!1,s.add(n);const i=new mn(16743209,0,12);return i.position.y=1.2,s.add(i),{group:s,flame:n,light:i}}function Om(){const s=new it,e=new ce(new Rt(.22,.34,2.2,6),ze(7033668));e.position.y=1.1,e.castShadow=!0,s.add(e);const t=new ce(new rn(1.15,0),ze(9209211,{roughness:.9}));t.position.y=2.55,t.castShadow=!0,s.add(t);const n=new it,i=ze(15680580,{emissive:14427686,emissiveIntensity:.45}),r=[[-.75,2.1,.55],[.72,2.2,.45],[0,1.95,.9],[-.45,2.4,-.75]];for(const[a,o,l]of r){const h=new ce(new Ct(.22,0),i);h.position.set(a,o,l),n.add(h)}return n.visible=!1,s.add(n),{group:s,canopy:t,fruits:n}}function km(){const s=new it,e=new ce(new Rt(.85,1.2,.42,7),ze(4144966,{roughness:.9}));e.position.y=.21,s.add(e);const t=new ce(new Rt(.58,.58,.08,7),ze(5078031,{emissive:6660877,emissiveIntensity:.9}));t.position.y=.43,s.add(t);const n=new ce(new rn(.95,0),ze(11569512,{roughness:.88}));return n.position.y=.72,n.visible=!1,n.castShadow=!0,s.add(n),{group:s,plugMesh:n}}function Hm(s){const e=new it,t=new ce(new Rt(.75,.95,.6,6),ze(10131086));t.position.y=.3,t.castShadow=!0,t.receiveShadow=!0,e.add(t);const n=new ce(new wt(.7,2.2,.7),ze(8025968));n.position.y=1.65,n.castShadow=!0,e.add(n);const i=new ce(new Ct(.5,0),ze(s,{emissive:s,emissiveIntensity:1,roughness:.2}));i.position.y=3.25,e.add(i);const r=new ce(new Bt(1.15,1.38,20),new xt({color:s,side:dt,transparent:!0,opacity:.75}));r.rotation.x=-Math.PI/2,r.position.y=.06,e.add(r);const a=new mn(s,2.2,10);return a.position.y=3.2,e.add(a),{group:e,crystal:i,ring:r,light:a}}function Gm(s=8){const e=new it,t=ze(5061415,{roughness:.92}),n=ze(4153874,{roughness:.85}),i=Math.max(6,Math.floor(s*1.4));for(let r=0;r<i;r++){const a=-s/2+(r+.5)*(s/i),o=new ce(new rn(.72+r%3*.14,0),r%2===0?t:n);o.position.set(a,.72+r%2*.25,(r%3-1)*.26),o.castShadow=!0,e.add(o)}return e}function Vm(){const s=new it,e=new ce(new Rt(.5,.72,1.7,6),ze(8552054));e.position.y=.85,e.castShadow=!0,s.add(e);const t=new ce(new ji(.56,.09,5,8),ze(13938487,{roughness:.35,metalness:.7}));t.position.y=1.7,t.rotation.x=Math.PI/2,s.add(t);const n=new ce(new Ct(.42,0),ze(5395035,{roughness:.3,emissive:0,emissiveIntensity:0}));n.position.y=2.4,s.add(n);const i=new mn(16436245,0,11);return i.position.y=2.4,s.add(i),{group:s,crystal:n,light:i}}function Wm(s=9.4){const e=new it,t=ze(10394516);for(const a of[-1,1]){const o=new ce(new wt(1.5,4.6,1.7),t);o.position.set(a*(s/2+.55),2.3,0),o.castShadow=!0,e.add(o)}const n=new ce(new wt(s+2.6,.85,1.7),t);n.position.set(0,4.6,0),n.castShadow=!0,e.add(n);const i=new it,r=ze(15381256,{emissive:16096779,emissiveIntensity:.8,transparent:!0,opacity:.76});for(let a=-3;a<=3;a++){const o=new ce(new Rt(.11,.11,4,6),r);o.position.set(a*(s/7.5),2,0),i.add(o)}return e.add(i),{group:e,barrier:i}}function Xm(s){return s>=20?{id:"camp",subtitle:"GREYBOX ZONE I",name:"营地求生区 · Survival Camp"}:s>=-3?{id:"chasm",subtitle:"GREYBOX ZONE II",name:"断河藤桥区 · Chasm & Forge"}:s>=-24?{id:"miasma_yard",subtitle:"GREYBOX ZONE III",name:"毒瘴雷脉区 · Miasma & Circuit"}:{id:"crucible",subtitle:"GREYBOX ZONE IV",name:"五行熔炉测试场 · Boss Crucible"}}function $o(s){const e=new it,t=Fm(),n=new rt({map:t,roughness:.92,metalness:.02}),i=new ce(new Si(88,104),n);i.rotation.x=-Math.PI/2,i.position.y=-.01,i.receiveShadow=!0,e.add(i);const r=new rt({color:10262672,roughness:.9,flatShading:!0}),a=new rt({color:11973290,roughness:.85,flatShading:!0}),o=(x,_,b,N,D=2.6)=>{s.setBlockedRect(x,_,b,N,!0);const G=_-x,z=N-b,V=new ce(new wt(G,D,z),r);V.position.set((x+_)/2,D/2,(b+N)/2),V.castShadow=!0,V.receiveShadow=!0,e.add(V)};o(-38,-24,-46,46,3.2),o(24,38,-46,46,3.2),o(-24,24,42,46,3.2),o(-24,24,-46,-43,3.2),o(-24,-4.2,19.2,21,2.6),o(4.2,24,19.2,21,2.6),o(-24,-5.2,-3.8,-2.2,2.6),o(5.2,24,-3.8,-2.2,2.6),o(-24,-5,-24.8,-23.2,3.2),o(5,24,-24.8,-23.2,3.2);const l=[[-12,26],[12,26],[-13,3],[13,3],[-12,-16],[12,-16],[-11,-31],[11,-31],[-11,-38],[11,-38]];for(const[x,_]of l){s.setBlockedRect(x-.9,x+.9,_-.9,_+.9,!0);const b=new ce(new wt(1.8,2.4,1.8),a);b.position.set(x,1.2,_),b.castShadow=!0,b.receiveShadow=!0,e.add(b)}s.setDeepChasmRect(-23.5,23.5,7.2,12.8);const h=new ce(new Si(48,6),new rt({color:947344,emissive:537412,emissiveIntensity:.3,roughness:.16,transparent:!0,opacity:.88}));h.rotation.x=-Math.PI/2,h.position.set(0,-.04,10),e.add(h);const d=new ce(new wt(3.4,.35,2.4),a);d.position.set(0,-.04,10),d.receiveShadow=!0,e.add(d);for(let x=39;x<=40;x++)for(let _=57;_<=58;_++){const b=s.getCell(x,_);b&&(b.isDeepChasm=!1,b.surface="none")}s.paintSurfaceCircle(-8.5,31.5,2.8,"water",0),s.paintSurfaceCircle(8,27.5,2.2,"vines",0),s.paintSurfaceCircle(-6.5,3,2.2,"water",0),s.paintSurfaceCircle(6.5,3,2.2,"mud",0),s.paintSurfaceCircle(-9,-15,3,"water",0),s.paintSurfaceCircle(9,-15,3,"water",0),s.paintSurfaceCircle(-8.5,-32,2.8,"water",0),s.paintSurfaceCircle(8.5,-32,2.8,"water",0),s.paintSurfaceCircle(-8,-37,2.2,"vines",0),s.paintSurfaceCircle(8,-37,2.2,"vines",0);const f=[["camp_z1",-2.5,34,!1],["camp_z3",-15.5,-7.5,!0]].map(([x,_,b,N])=>{const D=zm();return D.group.position.set(_,0,b),D.flame.visible=N,D.light.intensity=N?2.6:0,e.add(D.group),{id:x,x:_,z:b,lit:N,...D}}),g=[["tree_z1",5.5,34.5],["tree_z2",-14,1],["tree_z3",14.5,-7.5]].map(([x,_,b])=>{const N=Om();return N.group.position.set(_,0,b),e.add(N.group),s.setBlockedRect(_-.5,_+.5,b-.5,b+.5,!0),{id:x,x:_,z:b,bloomed:!1,fruitsAvailable:0,regrowTimer:0,...N}}),p=[["vent_west",-4.5,-9.5],["vent_east",4.5,-9.5]].map(([x,_,b])=>{const N=km();return N.group.position.set(_,0,b),e.add(N.group),s.paintSurfaceCircle(_,b,2.8,"none",0,"miasma",15),{id:x,x:_,z:b,plugged:!1,emitAccum:0,...N}}),w=[["obelisk_water","water",-7.5,34.5,"觉醒石碑 · 水(甘霖)"],["obelisk_earth","earth",-11.5,15,"觉醒石碑 · 土(岩脉)"],["obelisk_metal","metal",10.5,1.5,"觉醒石碑 · 金(青铜桩)"],["obelisk_wind","wind",-11,-9.5,"觉醒石碑 · 风(御风势)"],["obelisk_lightning","lightning",11.5,-10,"觉醒石碑 · 雷(引雷势)"]].map(([x,_,b,N,D])=>{const G=vt[_].color,z=Hm(G);return z.group.position.set(b,0,N),e.add(z.group),{id:x,element:_,x:b,z:N,unlocked:!1,labelZh:D,...z}}),S=Gm(8);S.position.set(0,0,20.1),e.add(S),s.setBlockedRect(-4.1,4.1,19.3,20.9,!0);const y=[{id:"bramble_gate",x:0,z:20.1,minX:-4.1,maxX:4.1,minZ:19.3,maxZ:20.9,intact:!0,mesh:S}],C=[["conduit_w",-9,-15],["conduit_c",0,-18.5],["conduit_e",9,-15]].map(([x,_,b])=>{const N=Vm();return N.group.position.set(_,0,b),e.add(N.group),{id:x,x:_,z:b,chargeTimer:0,locked:!1,...N}}),T=Wm(9.6);T.group.position.set(0,0,-24),e.add(T.group),s.setBlockedRect(-4.9,4.9,-24.8,-23.2,!0);const P={id:"crucible_seal_gate",x:0,z:-24,minX:-4.9,maxX:4.9,minZ:-24.8,maxZ:-23.2,open:!1,openProgress:0,...T};return{root:e,campfires:f,fruitTrees:g,miasmaVents:p,obelisks:w,brambles:y,conduits:C,crucibleGate:P,chasmWaterMesh:h}}class Zm{rig;x=0;z=36;vx=0;vz=0;facingAngle=Math.PI;hp=130;maxHp=130;focus=100;maxFocus=100;dayMaster="fire";baziStrength="strong";offhandArtifact="wind_fan";masteryProgress={damage:0,field:0,buff:0,debuff:0};evolvedCategories=new Set;epiphanyThreshold=4;slotCooldowns={1:0,2:0,3:0,4:0};offhandCooldown=0;comboAssistCooldown=0;attackStep=0;attackCooldown=0;attackComboResetTimer=0;attackSwingTimer=0;dashTimer=0;dashCooldown=0;invulnTimer=0;perfectDodgeWindow=0;perfectDodgeUsedThisRoll=!1;freeBulletTimeTimer=0;castAnimTimer=0;dashDirX=0;dashDirZ=-1;activeAura=null;rockShieldHp=0;survival={bodyTempC:36.6,ambientTempC:22,hunger:90,rawFruits:2,roastedFruits:1,timeOfDay:15.5,nearCampfire:!1};statuses=new Map;walkPhase=0;surfaceTickAccum=0;survivalTickAccum=0;constructor(){this.rig=Fl(3359061,16486972,16175973,1),this.rig.root.position.set(this.x,0,this.z),this.setBuild("fire","strong","wind_fan")}get tierSpec(){return Ul[this.baziStrength]}get skills(){return Dm[this.dayMaster]}getSkillBySlot(e){return this.skills[e-1]}isSlotEvolved(e){const t=this.getSkillBySlot(e).category;return this.evolvedCategories.has(t)}setBuild(e,t,n){const i=this.dayMaster!==e;this.dayMaster=e,this.baziStrength=t,this.offhandArtifact=n,i&&(this.masteryProgress={damage:0,field:0,buff:0,debuff:0},this.evolvedCategories.clear());const r=vt[e].color,a=this.rig.orb.material;a.color.setHex(r),a.emissive.setHex(r),this.rig.light.color.setHex(r)}resetTo(e,t,n=!0){this.x=e,this.z=t,this.vx=0,this.vz=0,n&&(this.hp=this.maxHp,this.focus=this.maxFocus,this.survival.bodyTempC=36.8,this.survival.hunger=Math.max(75,this.survival.hunger)),this.statuses.clear(),this.dashTimer=0,this.invulnTimer=.6,this.rig.root.position.set(this.x,0,this.z)}canUseSlot(e){return this.slotCooldowns[e]<=0&&!this.statuses.has("stunned")&&!this.statuses.has("petrified")}triggerSlotCooldown(e){const t=this.getSkillBySlot(e),n=t.category==="buff"||t.category==="debuff"?1/Math.max(.85,this.tierSpec.buffMult):1;this.slotCooldowns[e]=Math.max(.45,t.cooldown*n),this.castAnimTimer=.2}canUseOffhand(){return this.offhandCooldown<=0&&!this.statuses.has("stunned")&&!this.statuses.has("petrified")}triggerOffhandCooldown(){const e=Ns[this.offhandArtifact];this.offhandCooldown=e.cooldown/this.tierSpec.artifactEfficiency,this.castAnimTimer=.2}recordSkillMastery(e,t=1){if(this.evolvedCategories.has(e))return null;const n=this.tierSpec.epiphanyWeights[e];return this.masteryProgress[e]+=t*n,this.masteryProgress[e]>=this.epiphanyThreshold?(this.evolvedCategories.add(e),this.skills.find(r=>r.category===e)??null):null}tryBasicAttack(){if(this.attackCooldown>0||this.dashTimer>0||this.statuses.has("stunned")||this.statuses.has("petrified"))return null;const e=this.attackStep===3||this.attackStep===0?1:this.attackStep+1;this.attackStep=e,this.attackCooldown=e===3?.36:.24,this.attackComboResetTimer=1.05,this.attackSwingTimer=.16;const t=this.tierSpec.damageMult,n=this.activeAura?1.15:1;return e===3?{step:3,damage:Math.round(24*t*n),toughnessDamage:12,imbuedElement:this.dayMaster,range:3.3,arcHalfAngle:1.25}:{step:e,damage:Math.round((e===1?14:17)*t*n),toughnessDamage:5,imbuedElement:this.activeAura?.element==="fire"?"fire":void 0,range:2.8,arcHalfAngle:1.05}}tryDash(e,t){if(this.dashCooldown>0||this.dashTimer>0)return!1;const n=Math.hypot(e,t);return n>.05?(this.dashDirX=e/n,this.dashDirZ=t/n):(this.dashDirX=Math.sin(this.facingAngle),this.dashDirZ=Math.cos(this.facingAngle)),this.dashTimer=.22,this.dashCooldown=.95,this.invulnTimer=.34,this.perfectDodgeWindow=.28,this.perfectDodgeUsedThisRoll=!1,this.survival.hunger=Math.max(0,this.survival.hunger-.35),!0}triggerPerfectDodge(){return this.perfectDodgeWindow<=0||this.perfectDodgeUsedThisRoll?!1:(this.perfectDodgeUsedThisRoll=!0,this.restoreFocus(28),this.freeBulletTimeTimer=.55,!0)}activateAura(e,t){const n=this.tierSpec.buffMult*(t?1.35:1);this.activeAura={element:e,remaining:Math.round(18*Math.min(1.4,.8+n*.3)),strengthMult:n},e==="earth"?this.rockShieldHp=Math.round(45*n):(e==="water"||e==="wood")&&this.heal(Math.round((t?38:20)*n)),e==="fire"?(this.statuses.delete("wet"),this.survival.bodyTempC=Math.max(36.8,this.survival.bodyTempC)):e==="water"&&this.statuses.delete("burning")}eatFruit(){if(this.survival.roastedFruits>0){this.survival.roastedFruits--;const e=45,t=35;return this.heal(e),this.survival.hunger=Math.min(100,this.survival.hunger+t),this.survival.bodyTempC=Math.min(37.4,this.survival.bodyTempC+.8),this.restoreFocus(25),{ate:"roasted",hpGained:e,hungerGained:t}}if(this.survival.rawFruits>0){this.survival.rawFruits--;const e=16,t=15;return this.heal(e),this.survival.hunger=Math.min(100,this.survival.hunger+t),{ate:"raw",hpGained:e,hungerGained:t}}return{ate:null,hpGained:0,hungerGained:0}}restoreFocus(e){this.focus=Math.min(this.maxFocus,this.focus+e)}heal(e){this.hp=Math.min(this.maxHp,this.hp+e)}applyStatus(e,t){const n=e==="stunned"||e==="petrified"?Math.min(t,1.1):t,i=this.statuses.get(e);i?i.remaining=Math.max(i.remaining,n):this.statuses.set(e,{type:e,remaining:n,tickAccum:0})}takeElementalDamage(e,t){if(this.perfectDodgeWindow>0&&!this.perfectDodgeUsedThisRoll)return this.triggerPerfectDodge(),{dealt:0,died:!1,perfectDodged:!0};if(this.invulnTimer>0||this.hp<=0)return{dealt:0,died:!1,perfectDodged:!1};let n=1;if(t){const r=Nl(new Set(this.statuses.keys()),t);n=Math.min(1.45,r.damageMultiplier),r.removedStatuses.forEach(a=>this.statuses.delete(a)),r.appliedStatuses.forEach(a=>this.applyStatus(a.type,a.duration))}this.activeAura?.element==="water"&&t==="fire"&&(n*=.6);let i=Math.max(1,Math.round(e*n));if(this.rockShieldHp>0){const r=Math.min(this.rockShieldHp,i);this.rockShieldHp-=r,i-=r}return this.hp=Math.max(0,this.hp-i),this.invulnTimer=.28,{dealt:i,died:this.hp<=0,perfectDodged:!1}}update(e,t,n,i,r,a,o,l,h){const d=l?t*.55:e;if([1,2,3,4].forEach(_=>{this.slotCooldowns[_]>0&&(this.slotCooldowns[_]=Math.max(0,this.slotCooldowns[_]-d))}),this.offhandCooldown>0&&(this.offhandCooldown=Math.max(0,this.offhandCooldown-d)),this.comboAssistCooldown>0&&(this.comboAssistCooldown=Math.max(0,this.comboAssistCooldown-d)),this.attackCooldown>0&&(this.attackCooldown=Math.max(0,this.attackCooldown-t)),this.attackSwingTimer>0&&(this.attackSwingTimer=Math.max(0,this.attackSwingTimer-t)),this.attackComboResetTimer>0&&(this.attackComboResetTimer-=t,this.attackComboResetTimer<=0&&(this.attackStep=0)),this.dashCooldown>0&&(this.dashCooldown=Math.max(0,this.dashCooldown-d)),this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-e)),this.perfectDodgeWindow>0&&(this.perfectDodgeWindow=Math.max(0,this.perfectDodgeWindow-t)),this.freeBulletTimeTimer>0&&(this.freeBulletTimeTimer=Math.max(0,this.freeBulletTimeTimer-t)),this.castAnimTimer>0&&(this.castAnimTimer=Math.max(0,this.castAnimTimer-t)),this.activeAura&&(this.activeAura.remaining-=e,this.activeAura.remaining<=0&&(this.activeAura=null,this.rockShieldHp=0)),l&&this.freeBulletTimeTimer<=0)this.focus=Math.max(0,this.focus-24*t);else{const _=this.survival.hunger>30?20:12;this.focus=Math.min(this.maxFocus,this.focus+_*t)}this.survival.timeOfDay=(this.survival.timeOfDay+e*.08)%24,this.survival.nearCampfire=h;const c=Math.sin((this.survival.timeOfDay-8)/24*Math.PI*2);this.survival.ambientTempC=15+c*11,this.survival.hunger=Math.max(0,this.survival.hunger-e*.14);const f=this.activeAura?.element==="fire";let u=36.8;this.survival.ambientTempC<12&&!h&&!f&&(u-=(12-this.survival.ambientTempC)*.25),this.statuses.has("wet")&&!h&&!f&&(u-=2.2),(h||f)&&(u=37,this.statuses.delete("wet")),this.survival.bodyTempC+=(u-this.survival.bodyTempC)*Math.min(1,(h?.55:.14)*e);let g=0,v=0;this.survivalTickAccum+=e,this.survivalTickAccum>=1.5&&(this.survivalTickAccum=0,h&&this.survival.rawFruits>0&&(this.survival.rawFruits--,this.survival.roastedFruits++,g++),(h||this.activeAura?.element==="wood"||this.activeAura?.element==="water")&&this.hp<this.maxHp&&this.heal(Math.round(4*(this.activeAura?.strengthMult??1))),this.survival.bodyTempC<34.5&&(this.hp=Math.max(1,this.hp-3),v+=3));for(const[_,b]of this.statuses.entries())b.remaining-=e,b.tickAccum+=e,_==="burning"&&b.tickAccum>=.5&&(b.tickAccum=0,this.hp=Math.max(0,this.hp-4),v+=4),b.remaining<=0&&this.statuses.delete(_);const p=o.getCellAtWorld(this.x,this.z);this.surfaceTickAccum+=e,p&&this.surfaceTickAccum>=.5&&(this.surfaceTickAccum=0,p.surface==="water"?(this.statuses.delete("burning"),this.applyStatus("wet",4.5)):p.surface==="overgrown_wood"?this.heal(4):p.cloud==="miasma"&&this.invulnTimer<=0&&(this.hp=Math.max(0,this.hp-5),v+=5));const m=l?t*.52:e,w=this.statuses.has("stunned")||this.statuses.has("petrified");let S=8;if(this.activeAura?.element==="wood"&&(S*=1.14),this.statuses.has("mudded")&&(S*=.62),this.survival.bodyTempC<34.5&&(S*=.78),this.dashTimer>0)this.dashTimer=Math.max(0,this.dashTimer-m),this.vx=this.dashDirX*19.5,this.vz=this.dashDirZ*19.5;else if(w)this.vx*=.75,this.vz*=.75;else{const _=Math.hypot(n,i),b=_>.05?n/_*S:0,N=_>.05?i/_*S:0,D=Math.min(1,20*m);this.vx=nn.lerp(this.vx,b,D),this.vz=nn.lerp(this.vz,N,D)}const y=this.x+this.vx*m;o.isWalkable(y,this.z,.4)?this.x=y:this.vx=0;const A=this.z+this.vz*m;o.isWalkable(this.x,A,.4)?this.z=A:this.vz=0;const C=o.getCellAtWorld(this.x,this.z);C&&C.isDeepChasm&&C.surface!=="overgrown_wood"&&C.surface!=="kiln_stone"&&(this.z=this.z>=10?13.8:6.2,this.applyStatus("wet",6));const T=r-this.x,P=a-this.z;return Math.hypot(T,P)>.15&&(this.facingAngle=Math.atan2(T,P)),Math.hypot(this.vx,this.vz)>.4?(this.walkPhase+=m*12,this.rig.body.position.y=Math.abs(Math.sin(this.walkPhase))*.12):this.rig.body.position.y=nn.lerp(this.rig.body.position.y,0,.2),this.rig.body.rotation.x=this.dashTimer>0?.55:this.attackSwingTimer>0?.28:this.castAnimTimer>0?-.18:0,this.rig.orb.rotation.y+=t*3.4,this.rig.orb.rotation.x+=t*1.9,this.rig.root.position.set(this.x,0,this.z),this.rig.root.rotation.y=this.facingAngle,{envDamage:v,roastedCount:g}}}class qm{group=new it;companions=[];command="combo";spawnCompanions(){this.clear(),this.addCompanion({id:"npc_qinglin",nameZh:"青霖",titleZh:"水行游医 · 治疗/淬爆终结",baziTag:"癸水·身弱印旺",role:"water_healer",primaryElement:"water",x:-4.2,z:29,maxHp:155,bodyColor:805486,accentColor:3718648,accentCss:"#38bdf8"}),this.addCompanion({id:"npc_tiezheng",nameZh:"铁铮",titleZh:"金匠先锋 · 立金桩/断木处决",baziTag:"庚金·身强七杀",role:"metal_vanguard",primaryElement:"metal",x:-3.5,z:4.5,maxHp:210,bodyColor:7421714,accentColor:15381256,accentCss:"#eab308"}),this.addCompanion({id:"npc_lingfeng",nameZh:"凌风",titleZh:"风雷奇才 · 鼓风/引雷爆网",baziTag:"乙木驿马·激冲",role:"wind_lightning_scout",primaryElement:"wind",secondaryElement:"lightning",x:5.5,z:-6,maxHp:160,bodyColor:1138265,accentColor:6220500,accentCss:"#5eead4"})}clear(){for(const e of this.companions)this.group.remove(e.rig.root),this.group.remove(e.recruitBeacon);this.companions=[]}addCompanion(e){const t=Fl(e.bodyColor,e.accentColor,e.accentColor,.94);t.root.position.set(e.x,0,e.z),this.group.add(t.root);const n=new ce(new Ct(.28,0),new xt({color:e.accentColor}));n.position.set(e.x,2.35,e.z),this.group.add(n),this.companions.push({id:e.id,nameZh:e.nameZh,titleZh:e.titleZh,baziTag:e.baziTag,role:e.role,primaryElement:e.primaryElement,secondaryElement:e.secondaryElement,recruited:!1,x:e.x,z:e.z,hp:e.maxHp,maxHp:e.maxHp,downedTimer:0,castTimer:1,healTimer:0,accentCss:e.accentCss,rig:t,recruitBeacon:n})}recruit(e){return e.recruited?!1:(e.recruited=!0,e.recruitBeacon.visible=!1,!0)}recruitAll(e,t){let n=0;return this.companions.forEach((i,r)=>{i.recruited||(i.recruited=!0,i.recruitBeacon.visible=!1,n++);const a=(r-1)*1.1;i.x=e+Math.cos(a)*2.5,i.z=t+Math.sin(a)*2.5,i.hp=i.maxHp,i.downedTimer=0,i.rig.body.rotation.x=0,i.rig.root.position.set(i.x,0,i.z)}),n}getRecruited(){return this.companions.filter(e=>e.recruited)}damageCompanion(e,t){!e.recruited||e.downedTimer>0||(e.hp=Math.max(0,e.hp-t),e.hp<=0&&(e.downedTimer=9))}findAvailableComboAssist(e,t,n,i,r){const a=this.companions.filter(c=>c.recruited&&c.downedTimer<=0);if(a.length===0)return null;const o=n.filter(c=>c.alive&&Math.hypot(c.x-e,c.z-t)<18),l=a.find(c=>c.role==="water_healer");if(l){const c=i.find(u=>u.type==="metal_stake"&&u.redHotTimer>0&&Math.hypot(u.x-e,u.z-t)<18);if(c)return{companionId:l.id,companionName:l.nameZh,accentCss:l.accentCss,element:"water",finisherNameZh:"骤冷大潮 · 淬火爆破",targetX:c.x,targetZ:c.z,reasonZh:"检测到赤热金桩"};const f=o.find(u=>u.overheatActive||u.statuses.has("scorched"));if(f)return{companionId:l.id,companionName:l.nameZh,accentCss:l.accentCss,element:"water",finisherNameZh:f.overheatActive?"逆向淬爆 · 破韧重创":"骤冷大潮 · 淬爆",targetX:f.x,targetZ:f.z,reasonZh:f.overheatActive?"首领高热过载!":"目标带赤热火印"}}const h=a.find(c=>c.role==="wind_lightning_scout");if(h){const c=o.find(u=>{const g=r.getCellAtWorld(u.x,u.z);return u.statuses.has("wet")||u.statuses.has("conductive")||g?.surface==="water"||g?.cloud==="steam"||i.some(v=>v.type==="metal_stake"&&Math.hypot(v.x-u.x,v.z-u.z)<=v.effectRadius)});if(c)return{companionId:h.id,companionName:h.nameZh,accentCss:"#fde047",element:"lightning",finisherNameZh:"九霄引雷 · 全网贯通",targetX:c.x,targetZ:c.z,reasonZh:"导电网已就绪"};const f=o.find(u=>r.getCellAtWorld(u.x,u.z)?.surface==="fire"||u.statuses.has("burning"));if(f)return{companionId:h.id,companionName:h.nameZh,accentCss:h.accentCss,element:"wind",finisherNameZh:"飓风火龙 · 鼓风炉爆",targetX:f.x,targetZ:f.z,reasonZh:"火海可鼓风扩散"}}const d=a.find(c=>c.role==="metal_vanguard");if(d){const c=o.find(f=>f.statuses.has("entangled")||f.statuses.has("petrified")||f.guardBreakTimer>0);if(c)return{companionId:d.id,companionName:d.nameZh,accentCss:d.accentCss,element:"metal",finisherNameZh:c.statuses.has("entangled")?"断木旋风斩":"破岳金锤 · 处决",targetX:c.x,targetZ:c.z,reasonZh:c.guardBreakTimer>0?"目标破防易伤!":"藤蔓/石化可处决"}}return null}executeComboFinisher(e,t){const n=this.companions.find(i=>i.id===e.companionId);!n||!n.recruited||n.downedTimer>0||t({companionId:n.id,companionName:n.nameZh,x:n.x,z:n.z,targetX:e.targetX,targetZ:e.targetZ,element:e.element,radius:e.element==="wind"?4.2:3.2,damage:42,toughnessDamage:38,isFinisher:!0,callout:`协同·${e.finisherNameZh}!`})}update(e,t,n,i,r,a,o,l,h,d,c){const f=performance.now()*.003;this.companions.forEach((u,g)=>{if(u.rig.orb.rotation.y+=e*3,!u.recruited){u.recruitBeacon.position.set(u.x,2.35+Math.sin(f+g)*.22,u.z),u.recruitBeacon.rotation.y+=e*2.2;return}if(u.downedTimer>0){u.downedTimer=Math.max(0,u.downedTimer-e),u.rig.body.rotation.x=Math.PI/2.2,u.downedTimer<=0&&(u.hp=Math.round(u.maxHp*.7),u.rig.body.rotation.x=0);return}if(u.castTimer=Math.max(0,u.castTimer-e),u.healTimer=Math.max(0,u.healTimer-e),Math.hypot(t-u.x,n-u.z)>17){const x=g/3*Math.PI*2,_=t+Math.cos(x)*2.4,b=n+Math.sin(x)*2.4;h.isWalkable(_,b,.35)&&(u.x=_,u.z=b)}const p=o.filter(x=>x.alive&&Math.hypot(x.x-t,x.z-n)<19);let m=null;this.command==="focus"&&p.length>0?m=p.reduce((x,_)=>Math.hypot(_.x-r,_.z-a)<Math.hypot(x.x-r,x.z-a)?_:x):this.command!=="follow"&&p.length>0&&(m=p.reduce((x,_)=>Math.hypot(_.x-u.x,_.z-u.z)<Math.hypot(x.x-u.x,x.z-u.z)?_:x));let w=t+Math.cos((g-1)*1.35+Math.PI)*2.8,S=n+Math.sin((g-1)*1.35+Math.PI)*2.8;if(m&&this.command!=="follow"){const x=m.x-u.x,_=m.z-u.z,b=Math.hypot(x,_),N=u.role==="metal_vanguard"?2.5:7.8;b>N?(w=m.x,S=m.z):(w=u.x,S=u.z),u.rig.root.rotation.y=Math.atan2(x,_)}else{const x=w-u.x,_=S-u.z;Math.hypot(x,_)>.3&&(u.rig.root.rotation.y=Math.atan2(x,_))}const y=w-u.x,A=S-u.z,C=Math.hypot(y,A);if(C>.6){const x=y/C*6.4*e,_=A/C*6.4*e;h.isWalkable(u.x+x,u.z,.35)&&(u.x+=x),h.isWalkable(u.x,u.z+_,.35)&&(u.z+=_)}if(u.rig.root.position.set(u.x,0,u.z),u.role==="water_healer"&&i<.72&&u.healTimer<=0){u.healTimer=6.5,c(26,u);return}if(u.role==="wind_lightning_scout"&&u.castTimer<=0){const x=h.getCellAtWorld(t,n);if(x&&x.cloud==="miasma"){u.castTimer=2.8,d({companionId:u.id,companionName:u.nameZh,x:u.x,z:u.z,targetX:t,targetZ:n,element:"wind",radius:3.4,damage:6,toughnessDamage:0,isFinisher:!1,callout:"清风散瘴!"});return}}if(!m||u.castTimer>0)return;const T=Math.hypot(m.x-u.x,m.z-u.z),P=h.getCellAtWorld(m.x,m.z);if(u.role==="metal_vanguard"&&T<8.5){const x=l.some(_=>_.type==="metal_stake"&&Math.hypot(_.x-m.x,_.z-m.z)<3);u.castTimer=3.2,d({companionId:u.id,companionName:u.nameZh,x:u.x,z:u.z,targetX:m.x+(Math.random()-.5)*1.2,targetZ:m.z+(Math.random()-.5)*1.2,element:"metal",radius:1.7,damage:16,toughnessDamage:10,isFinisher:!1,spawnMetalStake:!x,callout:x?"前排牵制!":"铺底 · 立青铜金桩!"})}else u.role==="water_healer"&&T<13.5?m.overheatActive||m.statuses.has("scorched")||P?.surface==="fire"||(u.castTimer=3.4,d({companionId:u.id,companionName:u.nameZh,x:u.x,z:u.z,targetX:m.x,targetZ:m.z,element:"water",radius:2.3,damage:9,toughnessDamage:5,isFinisher:!1,callout:"铺底 · 挂水洼!"})):u.role==="wind_lightning_scout"&&T<14.5&&P?.surface!=="fire"&&(u.castTimer=3.6,d({companionId:u.id,companionName:u.nameZh,x:u.x,z:u.z,targetX:m.x,targetZ:m.z,element:"wind",radius:2.2,damage:12,toughnessDamage:8,isFinisher:!1,callout:"轻风牵制!"}))})}}class Ym{group=new it;enemies=[];boss=null;spawnWorldEnemies(){this.clear(),this.spawn("z1_swarm_1","bramble_stalker","camp",7.2,27.2),this.spawn("z1_swarm_2","bramble_stalker","camp",5.4,25.6),this.spawn("z1_swarm_3","bramble_stalker","camp",-6.8,26.2),this.spawn("z2_elite_1","bronze_golem","chasm",-5.5,3),this.spawn("z2_turret_1","ember_slinger","chasm",7.2,2.8),this.spawn("z2_swarm_1","bramble_stalker","chasm",.5,2.4),this.spawn("z3_elite_1","bronze_golem","miasma_yard",-7.8,-13),this.spawn("z3_turret_1","storm_wisp","miasma_yard",8,-13),this.spawn("z3_turret_2","ember_slinger","miasma_yard",0,-14.5),this.spawn("z3_turret_3","storm_wisp","miasma_yard",0,-19),this.boss=this.spawn("boss_furnace","boss_furnace","crucible",0,-35)}spawnCombatArenaWave(e,t){const n=Date.now();this.spawn(`wave_s1_${n}`,"bramble_stalker","crucible",e-6,t-4),this.spawn(`wave_s2_${n}`,"bramble_stalker","crucible",e+6,t-4),this.spawn(`wave_t1_${n}`,"storm_wisp","crucible",e+8,t-8),this.spawn(`wave_e1_${n}`,"bronze_golem","crucible",e-3,t-7)}clear(){for(const e of this.enemies)this.group.remove(e.rig.root);this.enemies=[],this.boss=null}spawn(e,t,n,i,r){const a=Bm(t);a.root.position.set(i,0,r);const o=this.getSpec(t),l=new ce(new Bt(o.radius*.9,o.radius*1.18,16),new xt({color:16777215,side:dt,transparent:!0,opacity:0}));l.rotation.x=-Math.PI/2,l.position.y=.06,a.root.add(l),this.group.add(a.root);const h={id:e,kind:t,nameZh:o.nameZh,zone:n,isBoss:t==="boss_furnace",isElite:t==="bronze_golem",x:i,z:r,radius:o.radius,hp:o.maxHp,maxHp:o.maxHp,toughness:o.maxToughness,maxToughness:o.maxToughness,guardBreakTimer:0,hardCcIcd:0,hitExplosionIds:new Set,overheatActive:!1,overheatTimer:0,stormChargeTimer:0,mechanicCooldown:7.5,speed:o.speed,aggroRange:o.aggroRange,attackRange:o.attackRange,attackCooldown:o.attackCooldown,attackTimer:.9+Math.random()*.5,specialTimer:4.8,phase:1,alive:!0,hitFlash:0,statuses:new Map,rig:a,statusRing:l,surfaceTickAccum:0};return this.enemies.push(h),h}getSpec(e){switch(e){case"bramble_stalker":return{nameZh:"集群快攻 · 棘妖",maxHp:68,maxToughness:0,speed:3.9,radius:.7,aggroRange:13.5,attackRange:1.7,attackCooldown:1.35};case"ember_slinger":return{nameZh:"远程炮台 · 熔傀",maxHp:84,maxToughness:0,speed:3.2,radius:.68,aggroRange:16,attackRange:12.5,attackCooldown:1.95};case"bronze_golem":return{nameZh:"重甲霸体 · 青铜卫",maxHp:195,maxToughness:100,speed:2.7,radius:.98,aggroRange:14.5,attackRange:2.2,attackCooldown:1.75};case"storm_wisp":return{nameZh:"远程炮台 · 雷灵",maxHp:94,maxToughness:0,speed:3.5,radius:.76,aggroRange:16.5,attackRange:13,attackCooldown:2.1};case"boss_furnace":return{nameZh:"五行熔炉首领 · 机制验证版",maxHp:900,maxToughness:180,speed:3.3,radius:1.65,aggroRange:22,attackRange:16,attackCooldown:1.8}}}isSuperArmored(e){return e.maxToughness>0&&e.toughness>0&&e.guardBreakTimer<=0}applyStatus(e,t,n){if(!e.alive)return!1;const i=t==="stunned"||t==="petrified";if(i&&(this.isSuperArmored(e)||e.hardCcIcd>0))return!1;const r=e.isBoss&&i?Math.min(3.5,n):n,a=e.statuses.get(t);return a?a.remaining=Math.max(a.remaining,r):e.statuses.set(t,{type:t,remaining:r,tickAccum:0}),!0}pushEnemy(e,t,n,i,r,a){if(!e.alive||e.statuses.has("petrified")||this.isSuperArmored(e))return{wallSlammed:!1,hitConstruct:null};const o=e.isBoss?.35:1,l=7,h=t*i*o/l,d=n*i*o/l;let c=!1,f=null;for(let u=0;u<l;u++){const g=e.x+h,v=e.z+d,p=a.findHardConstructNear(g,v,e.radius*.55);if(p){c=!0,f=p;break}if(!r.isWalkable(g,v,e.radius*.55)||r.hasHardObstacleNear(g,v,.7)){c=!0;break}e.x=g,e.z=v}return e.rig.root.position.set(e.x,0,e.z),{wallSlammed:c,hitConstruct:f}}damageEnemy(e,t,n,i=0,r){if(!e.alive)return{dealt:0,killed:!1,guardBroken:!1};if(r!==void 0){if(e.hitExplosionIds.has(r))return{dealt:0,killed:!1,guardBroken:!1};if(e.hitExplosionIds.add(r),e.hitExplosionIds.size>24){const f=e.hitExplosionIds.values().next().value;f!==void 0&&e.hitExplosionIds.delete(f)}}let a=1,o,l=i,h=!1;if(e.isBoss&&e.overheatActive&&n==="water")a*=2.35,l+=85,o="quench_explosion",h=!0,e.overheatActive=!1,e.overheatTimer=0;else if(n){e.kind==="bramble_stalker"&&(n==="fire"||n==="metal")&&(a*=1.45),e.kind==="bronze_golem"&&n==="fire"&&this.applyStatus(e,"scorched",6.5);const f=Nl(new Set(e.statuses.keys()),n);a*=f.damageMultiplier,l+=f.bonusToughnessDamage,o=f.triggeredReaction,f.removedStatuses.forEach(u=>e.statuses.delete(u)),f.appliedStatuses.forEach(u=>this.applyStatus(e,u.type,u.duration))}this.isSuperArmored(e)&&!o&&(a*=.72),e.guardBreakTimer>0&&(a*=1.65);let d=!1;e.maxToughness>0&&e.guardBreakTimer<=0&&l>0&&(e.toughness=Math.max(0,e.toughness-l),e.toughness<=0&&(e.guardBreakTimer=6.5,d=!0,e.stormChargeTimer=0));const c=Math.max(1,Math.round(t*a));return e.hp=Math.max(0,e.hp-c),e.hitFlash=.16,e.hp<=0?(e.alive=!1,e.rig.root.visible=!1,{dealt:c,killed:!0,guardBroken:d,reaction:o,reverseQuenchOnBoss:h}):{dealt:c,killed:!1,guardBroken:d,reaction:o,reverseQuenchOnBoss:h}}update(e,t,n,i,r,a,o,l){const h=[],d=t.find(c=>c.isPlayer);for(const c of this.enemies){if(!c.alive)continue;if(c.rig.orbiters.forEach((A,C)=>{A.rotation.y+=e*(c.isBoss?1.5+c.phase*.45:2.2+C*.4)}),c.hitFlash>0&&(c.hitFlash=Math.max(0,c.hitFlash-e)),c.hardCcIcd>0&&(c.hardCcIcd=Math.max(0,c.hardCcIcd-e)),c.guardBreakTimer>0&&(c.guardBreakTimer-=e,c.guardBreakTimer<=0&&(c.toughness=c.maxToughness)),c.isBoss){const A=c.rig.core.material;c.overheatActive?(c.overheatTimer-=e,A.color.setHex(16722432),A.emissive.setHex(16726784),A.emissiveIntensity=2+Math.sin(performance.now()*.02)*.5,c.overheatTimer<=0&&(c.overheatActive=!1)):c.stormChargeTimer>0?(A.color.setHex(16707722),A.emissive.setHex(16436245),A.emissiveIntensity=2.2,c.stormChargeTimer-=e,c.stormChargeTimer<=0&&l("storm_detonate")):(A.color.setHex(16347926),A.emissive.setHex(15357964),A.emissiveIntensity=1.1)}for(const[A,C]of c.statuses.entries()){if(C.remaining-=e,C.tickAccum+=e,A==="burning"&&C.tickAccum>=.5&&(C.tickAccum=0,c.hp=Math.max(0,c.hp-6),c.hp<=0)){c.alive=!1,c.rig.root.visible=!1,h.push(c);break}C.remaining<=0&&(c.statuses.delete(A),(A==="stunned"||A==="petrified")&&(c.hardCcIcd=5))}if(!c.alive)continue;const f=c.statusRing.material;c.overheatActive?(f.color.setHex(16722432),f.opacity=.95):c.guardBreakTimer>0?(f.color.setHex(16777215),f.opacity=.9):c.statuses.has("petrified")?(f.color.setHex(14251782),f.opacity=.92):c.statuses.has("stunned")?(f.color.setHex(16436245),f.opacity=.88):c.statuses.has("scorched")||c.statuses.has("burning")?(f.color.setHex(16734751),f.opacity=.85):c.statuses.has("entangled")?(f.color.setHex(4906624),f.opacity=.82):c.statuses.has("mudded")?(f.color.setHex(9584654),f.opacity=.82):c.statuses.has("wet")||c.statuses.has("conductive")?(f.color.setHex(3718648),f.opacity=.78):f.opacity=0;const u=n.getCellAtWorld(c.x,c.z);if(c.surfaceTickAccum+=e,u&&c.surfaceTickAccum>=.5){if(c.surfaceTickAccum=0,u.surface==="water")c.statuses.delete("burning"),this.applyStatus(c,"wet",3.5);else if(u.surface==="vines"||u.surface==="overgrown_wood")this.applyStatus(c,"entangled",2.5);else if(u.surface==="mud")this.applyStatus(c,"mudded",3.5);else if(u.surface==="fire"||u.surface==="molten_lava"||u.cloud==="heatwave"){if(this.damageEnemy(c,u.surface==="molten_lava"?11:7,"fire",3).killed){h.push(c);continue}}else if(u.surface==="electrified_water"||u.cloud==="electrified_steam"){const A=this.damageEnemy(c,11,"lightning",8);if(this.applyStatus(c,"stunned",1.4),A.killed){h.push(c);continue}}}if(c.statuses.has("stunned")||c.statuses.has("petrified")||c.guardBreakTimer>0){c.rig.root.position.set(c.x,0,c.z);continue}if(c.isBoss){const A=c.hp/c.maxHp,C=A<=.35?3:A<=.68?2:1;if(C>c.phase&&(c.phase=C,o(C)),d&&d.z>-25.5||c.stormChargeTimer>0)continue;if(c.mechanicCooldown-=e,c.mechanicCooldown<=0)if(c.mechanicCooldown=c.phase===3?9:11.5,!c.overheatActive&&Math.random()<.55)c.overheatActive=!0,c.overheatTimer=8,l("overheat_start");else{c.stormChargeTimer=3.8,l("storm_telegraph");continue}}if(t.length===0)continue;const g=t.reduce((A,C)=>Math.hypot(C.x-c.x,C.z-c.z)<Math.hypot(A.x-c.x,A.z-c.z)?C:A),v=g.x-c.x,p=g.z-c.z,m=Math.hypot(v,p),w=n.getCellAtWorld(g.x,g.z),y=w?.cloud==="steam"||w?.cloud==="electrified_steam"?c.aggroRange*.55:c.aggroRange;if(m<=y){c.rig.root.rotation.y=Math.atan2(v,p),c.attackTimer-=e,c.specialTimer-=e;let A=c.speed;c.statuses.has("mudded")&&(A*=.45),c.statuses.has("entangled")&&(A*=.28);const C=c.kind==="ember_slinger"||c.kind==="storm_wisp"?9:c.isBoss?5.2:1.5;if(m>C){const T=v/m*A*e,P=p/m*A*e;n.isWalkable(c.x+T,c.z,c.radius*.55)&&(c.x+=T),n.isWalkable(c.x,c.z+P,c.radius*.55)&&(c.z+=P)}if(c.attackTimer<=0&&m<=c.attackRange){if(c.attackTimer=c.isBoss?Math.max(1.2,c.attackCooldown-(c.phase-1)*.22):c.attackCooldown,c.kind==="bramble_stalker")a(g.id,11,"wood");else if(c.kind==="bronze_golem")a(g.id,16,"metal");else if(c.kind==="ember_slinger")i({x:c.x,z:c.z,targetX:g.x,targetZ:g.z,element:"fire",speed:14.5,damage:13,radius:1.7});else if(c.kind==="storm_wisp")i({x:c.x,z:c.z,targetX:g.x,targetZ:g.z,element:"lightning",speed:17,damage:14,radius:1.8});else if(c.isBoss){const T=Math.atan2(p,v),P=c.phase===1?1:3,x=c.phase===1?["fire"]:c.phase===2?["fire","water","fire"]:["fire","lightning","fire"];for(let _=0;_<P;_++){const b=T+(_-(P-1)/2)*.3;i({x:c.x,z:c.z,targetX:c.x+Math.cos(b)*16,targetZ:c.z+Math.sin(b)*16,element:x[_%x.length],speed:14.5+c.phase,damage:14,radius:2})}}}c.isBoss&&c.specialTimer<=0&&(c.specialTimer=c.phase===3?4.8:5.8,r({x:g.x,z:g.z,radius:2.8,element:c.phase===2?"water":"fire"}))}c.rig.root.position.set(c.x,0,c.z)}return{killedByDoT:h}}}const yr={wet:{label:"💧 潮湿",color:"#38bdf8"},burning:{label:"🔥 灼烧",color:"#fb923c"},entangled:{label:"🌿 木缚",color:"#4ade80"},mudded:{label:"🟤 沾泥",color:"#d97706"},petrified:{label:"🧱 陶化石封",color:"#f59e0b"},stunned:{label:"⚡ 感电麻痹",color:"#fde047"},scorched:{label:"♨️ 赤热引信",color:"#f87171"},conductive:{label:"⚡ 导金",color:"#facc15"}},$m={damage:"伤",field:"场",buff:"益",debuff:"印"};class jm{constructor(e){this.callbacks=e,this.staticTagsEl=document.createElement("div"),this.worldOverlayEl.appendChild(this.staticTagsEl),this.buildSkillSlots(),this.bindEvents()}hudEl=document.getElementById("hud");titleEl=document.getElementById("title-screen");codexEl=document.getElementById("codex-modal");endEl=document.getElementById("end-screen");vignetteEl=document.getElementById("bullet-time-vignette");worldOverlayEl=document.getElementById("world-overlay");epiphanyBannerEl=document.getElementById("epiphany-banner");epiphanyTitleEl=document.getElementById("epiphany-title");zoneSubtitleEl=document.getElementById("zone-subtitle");zoneNameEl=document.getElementById("zone-name");clockEl=document.getElementById("clock-display");baziLineEl=document.getElementById("bazi-identity-line");hpBarEl=document.getElementById("hp-bar");hpTextEl=document.getElementById("hp-text");focusBarEl=document.getElementById("focus-bar");focusTextEl=document.getElementById("focus-text");hungerBarEl=document.getElementById("hunger-bar");hungerTextEl=document.getElementById("hunger-text");tempBadgeEl=document.getElementById("temp-badge");rawFruitEl=document.getElementById("raw-fruit-count");roastedFruitEl=document.getElementById("roasted-fruit-count");constructStripEl=document.getElementById("construct-strip");playerStatusesEl=document.getElementById("player-statuses");squadCountEl=document.getElementById("squad-count");squadListEl=document.getElementById("squad-list");cmdBtns=Array.from(document.querySelectorAll(".cmd-btn"));bossBarContainer=document.getElementById("boss-bar-container");bossNameEl=document.getElementById("boss-name");bossPhaseEl=document.getElementById("boss-phase");bossHpFillEl=document.getElementById("boss-hp-fill");bossToughLabelEl=document.getElementById("boss-tough-label");bossToughFillEl=document.getElementById("boss-tough-fill");bossMechanicAlertEl=document.getElementById("boss-mechanic-alert");tacticalBannerEl=document.getElementById("tactical-banner");tacticalPreviewEl=document.getElementById("tactical-preview-text");objectiveListEl=document.getElementById("objective-list");reactionFeedEl=document.getElementById("reaction-feed");promptEl=document.getElementById("interaction-prompt");basicStepEl=document.getElementById("basic-step-text");skillHotbarEl=document.getElementById("skill-hotbar");offhandDotEl=document.getElementById("offhand-dot");offhandNameEl=document.getElementById("offhand-name");offhandCdEl=document.getElementById("offhand-cd");comboBtnEl=document.getElementById("slot-combo");comboNameEl=document.getElementById("combo-name");comboSubEl=document.getElementById("combo-sub");comboCdEl=document.getElementById("combo-cd");labDayMasterSel=document.getElementById("lab-daymaster");labStrengthSel=document.getElementById("lab-strength");labArtifactSel=document.getElementById("lab-artifact");minimapCtx=document.getElementById("minimap-canvas").getContext("2d");slotEls=new Map;startDayMaster="fire";startStrength="strong";startArtifact="wind_fan";callouts=[];staticTagsEl;projVec=new L;epiphanyHideTimer=0;buildSkillSlots(){this.skillHotbarEl.innerHTML="",[1,2,3,4].forEach(e=>{const t=document.createElement("button");t.className="spell-slot",t.innerHTML=`
        <span class="spell-key">${e}</span>
        <span class="spell-cat-tag"></span>
        <span class="spell-dot"></span>
        <span class="spell-name"></span>
        <div class="mastery-bar"><div class="mastery-fill"></div></div>
        <div class="spell-cd-mask hidden"></div>
      `,t.addEventListener("click",()=>this.callbacks.onUseSlot(e)),this.skillHotbarEl.appendChild(t),this.slotEls.set(e,{btn:t,cat:t.querySelector(".spell-cat-tag"),dot:t.querySelector(".spell-dot"),name:t.querySelector(".spell-name"),mastery:t.querySelector(".mastery-fill"),cd:t.querySelector(".spell-cd-mask")})})}bindEvents(){const e=(i,r)=>{const a=document.getElementById(i),o=Array.from(a.querySelectorAll(".pick-pill"));o.forEach(l=>{l.addEventListener("click",()=>{o.forEach(h=>h.classList.remove("active")),l.classList.add("active"),r(l.dataset.val)})})};e("start-daymaster-pills",i=>{this.startDayMaster=i}),e("start-strength-pills",i=>{this.startStrength=i;const r=Ul[this.startStrength];document.getElementById("start-strength-hint").textContent=`${r.nameZh}：${r.shortTag}`}),e("start-artifact-pills",i=>{this.startArtifact=i});const t=i=>{this.titleEl.classList.add("hidden"),this.hudEl.classList.remove("hidden"),this.labDayMasterSel.value=this.startDayMaster,this.labStrengthSel.value=this.startStrength,this.labArtifactSel.value=this.startArtifact,this.callbacks.onStart({mode:i,dayMaster:this.startDayMaster,strength:this.startStrength,artifact:this.startArtifact})};document.getElementById("btn-start-arena").addEventListener("click",()=>t("arena")),document.getElementById("btn-start-boss-rush").addEventListener("click",()=>t("boss_rush")),document.getElementById("btn-start-guided").addEventListener("click",()=>t("guided"));const n=()=>{this.callbacks.onChangeBuild(this.labDayMasterSel.value,this.labStrengthSel.value,this.labArtifactSel.value)};this.labDayMasterSel.addEventListener("change",n),this.labStrengthSel.addEventListener("change",n),this.labArtifactSel.addEventListener("change",n),document.getElementById("slot-basic").addEventListener("click",()=>this.callbacks.onBasicAttack()),document.getElementById("slot-offhand").addEventListener("click",()=>this.callbacks.onUseOffhand()),this.comboBtnEl.addEventListener("click",()=>this.callbacks.onTriggerComboFinisher()),document.getElementById("btn-codex").addEventListener("click",()=>this.toggleCodex()),document.getElementById("btn-close-codex").addEventListener("click",()=>this.toggleCodex(!1)),document.getElementById("btn-eat-fruit").addEventListener("click",()=>this.callbacks.onEatFruit()),document.getElementById("btn-lab-boss").addEventListener("click",()=>this.callbacks.onLabTeleportBoss()),document.getElementById("btn-lab-wave").addEventListener("click",()=>this.callbacks.onLabSpawnWave()),document.getElementById("btn-lab-squad").addEventListener("click",()=>this.callbacks.onLabRecruitAll()),document.getElementById("btn-lab-time").addEventListener("click",()=>this.callbacks.onLabToggleDayNight()),document.getElementById("btn-lab-heal").addEventListener("click",()=>this.callbacks.onLabRestoreAll()),this.cmdBtns.forEach(i=>{i.addEventListener("click",()=>{this.callbacks.onSquadCommand(i.dataset.cmd)})}),document.getElementById("btn-end-primary").addEventListener("click",()=>{this.endEl.classList.add("hidden"),this.callbacks.onRestart()}),document.getElementById("btn-end-secondary").addEventListener("click",()=>{this.endEl.classList.add("hidden"),this.callbacks.onContinueFreeRoam()})}showEpiphanyBanner(e){this.epiphanyTitleEl.textContent=e,this.epiphanyBannerEl.classList.remove("hidden"),this.epiphanyHideTimer=2.6}toggleCodex(e){const t=e??this.codexEl.classList.contains("hidden");return this.codexEl.classList.toggle("hidden",!t),t}isCodexOpen(){return!this.codexEl.classList.contains("hidden")}pushFeed(e,t="#e2a846"){const n=document.createElement("div");for(n.className="feed-entry",n.style.borderLeftColor=t,n.textContent=e,this.reactionFeedEl.appendChild(n);this.reactionFeedEl.children.length>5;)this.reactionFeedEl.removeChild(this.reactionFeedEl.firstChild);setTimeout(()=>n.remove(),5200)}spawnWorldCallout(e,t,n,i,r="#fef08a",a=1.15){const o=document.createElement("div");o.className="float-callout",o.style.color=r,o.textContent=e,this.worldOverlayEl.appendChild(o),this.callouts.push({el:o,worldX:t,worldY:n,worldZ:i,life:a,maxLife:a})}showEndScreen(e,t){document.getElementById("end-kicker").textContent=e?"V0.2 COMBAT PLAYTEST CLEARED":"COMBATANT DOWN",document.getElementById("end-title").textContent=e?"机制型熔炉首领已击破！":"挑战失败 · 倒在试炼场中",document.getElementById("end-desc").textContent=e?"手感体验如何？你可以留在场地里随时在右上角切换日主/五档强弱/借势法器继续刷怪测试！":"善用 Shift 极限闪避、按 E 召队友协同淬爆破韧，以及在 Boss 雷暴前摇时立土柱躲避！",document.getElementById("end-stats").innerHTML=`
      <div class="stat-box"><span class="stat-num">${t.reactionsTriggered}</span><span class="stat-label">元素反应总计</span></div>
      <div class="stat-box"><span class="stat-num">${t.comboFinishersUsed}</span><span class="stat-label">E键协同终结</span></div>
      <div class="stat-box"><span class="stat-num">${t.guardBreaks}</span><span class="stat-label">韧性破防次数</span></div>
      <div class="stat-box"><span class="stat-num">${t.perfectDodges}</span><span class="stat-label">极限闪避</span></div>
      <div class="stat-box"><span class="stat-num">${t.epiphaniesUnlocked}</span><span class="stat-label">临阵顿悟招式</span></div>
      <div class="stat-box"><span class="stat-num">${Math.round(t.elapsedSeconds)}s</span><span class="stat-label">实战耗时</span></div>
    `,this.endEl.classList.remove("hidden")}update(e,t,n,i,r,a,o,l,h,d,c,f,u,g,v){this.epiphanyHideTimer>0&&(this.epiphanyHideTimer-=e,this.epiphanyHideTimer<=0&&this.epiphanyBannerEl.classList.add("hidden")),this.zoneSubtitleEl.textContent=c.subtitle,this.zoneNameEl.textContent=c.name;const p=Ns[n.offhandArtifact];this.baziLineEl.textContent=`${vt[n.dayMaster].keyLabel}主 · ${n.tierSpec.nameZh} · ${p.nameZh}`;const m=Math.floor(n.survival.timeOfDay),w=Math.floor((n.survival.timeOfDay-m)*60),S=m>=6&&m<19?"☀️":"🌙";this.clockEl.textContent=`${S} ${String(m).padStart(2,"0")}:${String(w).padStart(2,"0")} · ${Math.round(n.survival.ambientTempC)}°C`,this.hpBarEl.style.width=`${n.hp/n.maxHp*100}%`,this.hpTextEl.textContent=`${Math.ceil(n.hp)}/${n.maxHp}${n.rockShieldHp>0?`+${n.rockShieldHp}`:""}`,this.focusBarEl.style.width=`${n.focus/n.maxFocus*100}%`,this.focusTextEl.textContent=`${Math.round(n.focus)}%`,this.hungerBarEl.style.width=`${n.survival.hunger}%`,this.hungerTextEl.textContent=`${Math.round(n.survival.hunger)}%`;const y=n.survival.bodyTempC;let A="舒适";this.tempBadgeEl.classList.remove("cold","hot"),y<34.5?(A="失温!",this.tempBadgeEl.classList.add("cold")):y<35.6?(A="偏冷",this.tempBadgeEl.classList.add("cold")):n.survival.nearCampfire&&(A="取暖中"),this.tempBadgeEl.textContent=`体温 ${y.toFixed(1)}°C·${A}`,this.rawFruitEl.textContent=String(n.survival.rawFruits),this.roastedFruitEl.textContent=String(n.survival.roastedFruits);const C=h.getCount("metal_stake"),T=h.getCount("earth_pillar"),P=n.activeAura?`${vt[n.activeAura.element].keyLabel}光环 ${Math.ceil(n.activeAura.remaining)}s`:"无光环";this.constructStripEl.innerHTML=`<span>金桩 ${C}/4</span><span>土柱 ${T}/2</span><span style="color:#fde68a">${P}</span>`,this.playerStatusesEl.innerHTML="",n.statuses.forEach((D,G)=>{const z=document.createElement("span");z.className="status-chip",z.style.color=yr[G].color,z.textContent=yr[G].label,this.playerStatusesEl.appendChild(z)});const x=i.filter(D=>D.recruited);this.squadCountEl.textContent=String(x.length),this.cmdBtns.forEach(D=>D.classList.toggle("active",D.dataset.cmd===r)),x.length===0?this.squadListEl.innerHTML='<div class="squad-empty">尚无队友。走近 NPC 按 <strong>F</strong> 招揽，或点右上角「招满3队友」！</div>':this.squadListEl.innerHTML=x.map(D=>{const G=Math.round(D.hp/D.maxHp*100),z=a?.companionId===D.id,V=D.downedTimer>0?`恢复 ${Math.ceil(D.downedTimer)}s`:z?"✨ [E]可协同!":`${D.hp}/${D.maxHp}`;return`
            <div class="squad-member ${z?"ready-assist":""}">
              <div class="squad-member-top">
                <span style="color:${D.accentCss}">${D.nameZh} · ${D.baziTag}</span>
                <span>${V}</span>
              </div>
              <div class="bar-track" style="height:5px">
                <div class="bar-fill" style="width:${G}%;background:${D.accentCss}"></div>
              </div>
            </div>
          `}).join(""),this.vignetteEl.classList.toggle("active",u),this.tacticalBannerEl.classList.toggle("hidden",!u),u&&(this.tacticalPreviewEl.textContent=g?.summaryText??"瞄准地表以预览三层场域连锁");const _=!!(l&&l.alive&&n.z<-24.5);this.bossBarContainer.classList.toggle("hidden",!_),_&&l&&(this.bossNameEl.textContent=l.nameZh,this.bossPhaseEl.textContent=`PHASE ${l.phase===1?"I":l.phase===2?"II":"III"}`,this.bossHpFillEl.style.width=`${l.hp/l.maxHp*100}%`,l.guardBreakTimer>0?(this.bossToughLabelEl.textContent=`破防易伤 ${l.guardBreakTimer.toFixed(1)}s`,this.bossToughFillEl.style.width=`${l.guardBreakTimer/6.5*100}%`,this.bossToughFillEl.classList.add("broken")):(this.bossToughLabelEl.textContent=`韧性霸体 ${Math.ceil(l.toughness)}/${l.maxToughness}`,this.bossToughFillEl.style.width=`${l.toughness/l.maxToughness*100}%`,this.bossToughFillEl.classList.remove("broken")),l.stormChargeTimer>0?(this.bossMechanicAlertEl.classList.remove("hidden"),this.bossMechanicAlertEl.textContent=`⚡ 全屏雷暴 ${l.stormChargeTimer.toFixed(1)}s 后降临！立「土柱」躲进土柱绝缘圈！`):l.overheatActive?(this.bossMechanicAlertEl.classList.remove("hidden"),this.bossMechanicAlertEl.textContent="🔥 首领进入【高热过载(赤热态)】！泼水或按 [E] 召青霖打逆向淬爆削韧！"):this.bossMechanicAlertEl.classList.add("hidden")),this.basicStepEl.textContent=n.attackStep===2?"三段·附魔!":`三段斩(${n.attackStep}/3)`;const b=vt[n.dayMaster].cssColor;[1,2,3,4].forEach(D=>{const G=n.getSkillBySlot(D),z=this.slotEls.get(D),V=n.isSlotEvolved(D);z.btn.classList.toggle("evolved",V),z.btn.title=`${V?G.evolvedNameZh:G.baseNameZh} — ${V?G.evolvedDesc:G.description}`,z.cat.textContent=$m[G.category],z.dot.style.background=b,z.name.textContent=V?G.evolvedNameZh:G.baseNameZh;const j=Math.min(1,n.masteryProgress[G.category]/n.epiphanyThreshold);z.mastery.style.width=`${V?100:Math.round(j*100)}%`;const W=n.slotCooldowns[D];W>.05?(z.cd.classList.remove("hidden"),z.cd.textContent=W.toFixed(1)):z.cd.classList.add("hidden")}),this.offhandDotEl.style.background=vt[p.element].cssColor,this.offhandNameEl.textContent=p.skillNameZh,n.offhandCooldown>.05?(this.offhandCdEl.classList.remove("hidden"),this.offhandCdEl.textContent=n.offhandCooldown.toFixed(1)):this.offhandCdEl.classList.add("hidden");const N=!!a&&n.comboAssistCooldown<=0;this.comboBtnEl.classList.toggle("ready",N),a?(this.comboNameEl.textContent=`${a.companionName}·引爆`,this.comboSubEl.textContent=a.finisherNameZh):(this.comboNameEl.textContent="待协同",this.comboSubEl.textContent="铺前置相态"),n.comboAssistCooldown>.05?(this.comboCdEl.classList.remove("hidden"),this.comboCdEl.textContent=n.comboAssistCooldown.toFixed(1)):this.comboCdEl.classList.add("hidden"),this.objectiveListEl.innerHTML=f.map(D=>`<li class="objective-item ${D.completed?"done":D.active?"active":""}"><span>${D.completed?"✓":D.active?"▸":"·"}</span><span>${D.text}</span></li>`).join(""),v?(this.promptEl.classList.remove("hidden"),this.promptEl.textContent=v):this.promptEl.classList.add("hidden"),this.renderWorldOverlay(e,t,n,i,o,h,d),this.renderMinimap(n,i,o,h,d)}renderWorldOverlay(e,t,n,i,r,a,o){const l=window.innerWidth,h=window.innerHeight,d=(f,u,g)=>(this.projVec.set(f,u,g).project(t),{sx:(this.projVec.x*.5+.5)*l,sy:(-this.projVec.y*.5+.5)*h,ok:this.projVec.z>=-1&&this.projVec.z<=1&&Math.abs(this.projVec.x)<=1.1&&Math.abs(this.projVec.y)<=1.1}),c=[];for(const f of i){if(Math.hypot(f.x-n.x,f.z-n.z)>26)continue;const u=d(f.x,2.2,f.z);if(u.ok)if(!f.recruited)c.push(`<div class="world-tag npc" style="left:${u.sx}px;top:${u.sy}px">🤝 ${f.nameZh} (${f.baziTag}) · [F]招揽</div>`);else{const g=Math.round(f.hp/f.maxHp*100);c.push(`<div class="world-hp-wrap" style="left:${u.sx}px;top:${u.sy}px"><span class="world-hp-name" style="color:${f.accentCss}">${f.nameZh}</span><div class="world-hp-bar"><div class="world-hp-fill ally" style="width:${g}%"></div></div></div>`)}}for(const f of a.constructs)if(!(Math.hypot(f.x-n.x,f.z-n.z)>22)){if(f.type==="metal_stake"&&f.redHotTimer>0){const u=d(f.x,2.2,f.z);u.ok&&c.push(`<div class="world-tag" style="left:${u.sx}px;top:${u.sy}px;border-color:#ff5a1f;color:#fed7aa">♨️ 赤热金桩 (泼水/[E]淬爆!)</div>`)}else if(f.type==="earth_pillar"){const u=d(f.x,2.4,f.z);u.ok&&c.push(`<div class="world-tag" style="left:${u.sx}px;top:${u.sy}px;border-color:#d4a373">🪨 土柱 ${Math.ceil(f.hp)}/${f.maxHp} (绝缘区)</div>`)}}for(const f of o.campfires){if(Math.hypot(f.x-n.x,f.z-n.z)>16)continue;const u=d(f.x,1.7,f.z);u.ok&&c.push(`<div class="world-tag" style="left:${u.sx}px;top:${u.sy}px">${f.lit?"🔥 营火（取暖/烤果）":"🪵 营火堆（用火点燃）"}</div>`)}for(const f of r){if(!f.alive||f.isBoss||Math.hypot(f.x-n.x,f.z-n.z)>25)continue;const u=d(f.x,2.1,f.z);if(!u.ok)continue;const g=Math.round(f.hp/f.maxHp*100),v=Array.from(f.statuses.keys()).map(m=>yr[m].label.slice(0,2)).join(""),p=f.maxToughness>0?`<div class="world-tough-bar"><div class="world-tough-fill ${f.guardBreakTimer>0?"broken":""}" style="width:${f.guardBreakTimer>0?Math.round(f.guardBreakTimer/6.5*100):Math.round(f.toughness/f.maxToughness*100)}%"></div></div>`:"";c.push(`<div class="world-hp-wrap" style="left:${u.sx}px;top:${u.sy}px"><span class="world-hp-name">${f.nameZh} ${v}</span><div class="world-hp-bar"><div class="world-hp-fill" style="width:${g}%"></div></div>${p}</div>`)}this.staticTagsEl.innerHTML=c.join("");for(let f=this.callouts.length-1;f>=0;f--){const u=this.callouts[f];if(u.life-=e,u.life<=0){u.el.remove(),this.callouts.splice(f,1);continue}u.worldY+=e*1.5;const g=d(u.worldX,u.worldY,u.worldZ);u.el.style.display=g.ok?"block":"none",g.ok&&(u.el.style.left=`${g.sx}px`,u.el.style.top=`${g.sy}px`,u.el.style.opacity=String(Math.min(1,u.life/u.maxLife*1.5)))}}renderMinimap(e,t,n,i,r){const a=this.minimapCtx,o=160;a.clearRect(0,0,o,o),a.fillStyle="#1d2026",a.fillRect(0,0,o,o);const l=d=>(d+26)/52*o,h=d=>(d+45)/89*o;a.fillStyle="#0e7490",a.fillRect(0,h(7.2),o,h(12.8)-h(7.2)),a.fillStyle="#52525b",a.fillRect(0,h(19.5),o,3),a.fillRect(0,h(-3.2),o,3),a.fillRect(0,h(-24.2),o,3);for(const d of r.campfires)a.fillStyle=d.lit?"#fb923c":"#78716c",a.fillRect(l(d.x)-2,h(d.z)-2,4,4);for(const d of i.constructs)a.fillStyle=d.type==="metal_stake"?"#eab308":"#d4a373",a.fillRect(l(d.x)-2,h(d.z)-2,4,4);for(const d of n)d.alive&&(a.fillStyle=d.isBoss?"#ef4444":d.isElite?"#fb923c":"#f87171",a.beginPath(),a.arc(l(d.x),h(d.z),d.isBoss?5:d.isElite?3.5:2.5,0,Math.PI*2),a.fill());for(const d of t)a.fillStyle=d.recruited?d.accentCss:"#ffffff",a.beginPath(),a.arc(l(d.x),h(d.z),3.2,0,Math.PI*2),a.fill();a.fillStyle="#fef08a",a.beginPath(),a.arc(l(e.x),h(e.z),4.2,0,Math.PI*2),a.fill()}}class Km{renderer;scene;camera;sunLight;hemiLight;aimReticle;grid;surfaceRenderer;constructs;particles;audio;world;player;companions;enemies;hud;projectiles=[];keys=new Set;mouseNdc=new ue(0,0);raycaster=new Zh;groundPlane=new bn(new L(0,1,0),0);aimPoint=new L(0,0,32);rightMouseHeld=!1;spaceHeld=!1;started=!1;paused=!1;gameOver=!1;freeRoamAfterWin=!1;hitstopTimer=0;epiphanySlowTimer=0;shakeIntensity=0;currentComboPrompt=null;stats=this.freshStats();lastFrameTime=performance.now();constructor(e){this.renderer=new Pm({canvas:e,antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ko,this.scene=new vh,this.scene.background=new Ue(13161693),this.scene.fog=new va(13161693,36,78),this.camera=new Ft(46,window.innerWidth/window.innerHeight,.5,140),this.camera.position.set(0,21,52),this.hemiLight=new Hh(16185596,7565418,.95),this.scene.add(this.hemiLight),this.sunLight=new Wh(16774368,1.45),this.sunLight.position.set(18,34,24),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=5,this.sunLight.shadow.camera.far=95;const t=34;this.sunLight.shadow.camera.left=-t,this.sunLight.shadow.camera.right=t,this.sunLight.shadow.camera.top=t,this.sunLight.shadow.camera.bottom=-t,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target);const n=new Bt(.45,.62,24);n.rotateX(-Math.PI/2),this.aimReticle=new ce(n,new xt({color:16175973,side:dt,transparent:!0,opacity:.85})),this.aimReticle.position.y=.14,this.scene.add(this.aimReticle),this.grid=new Xo(80,96,1),this.surfaceRenderer=new Lm,this.constructs=new Im,this.particles=new Um,this.audio=new Nm,this.world=$o(this.grid),this.player=new Zm,this.companions=new qm,this.enemies=new Ym,this.scene.add(this.world.root,this.surfaceRenderer.group,this.constructs.group,this.particles.group,this.player.rig.root,this.companions.group,this.enemies.group),this.companions.spawnCompanions(),this.enemies.spawnWorldEnemies(),this.seedInitialConstructs(),this.hud=new jm({onStart:i=>this.startSession(i),onChangeBuild:(i,r,a)=>{this.player.setBuild(i,r,a),this.hud.pushFeed(`切换构筑：${vt[i].keyLabel}主 · ${this.player.tierSpec.nameZh} · ${Ns[a].nameZh}`,vt[i].cssColor)},onBasicAttack:()=>this.performBasicAttack(),onUseSlot:i=>this.tryUsePlayerSlot(i),onUseOffhand:()=>this.tryUseOffhandArtifact(),onTriggerComboFinisher:()=>this.tryTriggerComboFinisher(),onSquadCommand:i=>{this.companions.command=i;const r={combo:"AI 自由铺底",focus:"集火光标目标",follow:"贴身护卫"};this.hud.pushFeed(`小队模式：${r[i]}`,"#38bdf8")},onEatFruit:()=>this.handleEatFruit(),onLabTeleportBoss:()=>this.teleportToBossArena(),onLabSpawnWave:()=>{this.enemies.spawnCombatArenaWave(this.player.x,this.player.z),this.hud.pushFeed("【测试波次】已召唤集群棘妖 + 远程雷灵 + 重甲霸体青铜卫！","#fb923c")},onLabRecruitAll:()=>{this.companions.recruitAll(this.player.x,this.player.z),this.stats.companionsRecruited=this.companions.getRecruited().length,this.audio.playChime(),this.hud.pushFeed("已招满 3 位 AI 铺底队友！造出前置相态后按 [E] 一键协同引爆！","#38bdf8")},onLabToggleDayNight:()=>{const i=this.player.survival.timeOfDay>=6&&this.player.survival.timeOfDay<19;this.player.survival.timeOfDay=i?1.5:14,this.hud.pushFeed(i?"切换至深夜 (01:30 · 4°C)，注意潮湿失温！":"切换至正午晴天 (14:00 · 26°C)","#93c5fd")},onLabRestoreAll:()=>{this.player.hp=this.player.maxHp,this.player.focus=this.player.maxFocus,this.player.survival.hunger=100,this.player.survival.bodyTempC=36.8,this.companions.companions.forEach(i=>{i.hp=i.maxHp,i.downedTimer=0,i.rig.body.rotation.x=0}),this.hud.pushFeed("小队生命/专注/体温已补满！","#4ade80")},onRestart:()=>this.resetWorld(),onContinueFreeRoam:()=>{this.freeRoamAfterWin=!0,this.gameOver=!1}}),this.bindInputs(e),this.surfaceRenderer.sync(this.grid,.016),this.animate()}seedInitialConstructs(){this.constructs.spawn("metal_stake",4.5,29),this.constructs.spawn("metal_stake",-5.5,-33)}freshStats(){return{reactionsTriggered:0,quenchExplosions:0,wildfires:0,electroChains:0,kilnPetrifies:0,bellowsFlares:0,wallSlams:0,perfectDodges:0,guardBreaks:0,epiphaniesUnlocked:0,comboFinishersUsed:0,enemiesDefeated:0,companionsRecruited:0,fruitsRoasted:0,elapsedSeconds:0}}getConstructSnapshots(){return this.constructs.constructs.map(e=>({id:e.id,type:e.type,x:e.x,z:e.z,redHot:e.redHotTimer>0,effectRadius:e.effectRadius}))}startSession(e){this.audio.unlock(),this.started=!0,this.gameOver=!1,this.freeRoamAfterWin=!1,this.player.setBuild(e.dayMaster,e.strength,e.artifact),e.mode==="arena"?(this.companions.recruitAll(0,32),this.stats.companionsRecruited=3,this.player.resetTo(0,32,!0),this.enemies.spawnCombatArenaWave(0,32),this.hud.pushFeed("战斗测试启动！左键三段斩 · 1-4 本命招式 · Q 副手法器 · E 一键召队友协同引爆！","#e2a846")):e.mode==="boss_rush"?this.teleportToBossArena():(this.player.resetTo(0,36,!0),this.hud.pushFeed(`营地起步：按 F 招揽队友，体验 ${vt[e.dayMaster].keyLabel}主(${this.player.tierSpec.nameZh}) 实战顿悟！`,"#e2a846"))}teleportToBossArena(){this.openCrucibleGate(),this.player.resetTo(0,-27.5,!0),this.companions.recruitAll(0,-27.5),this.stats.companionsRecruited=3,this.constructs.spawn("earth_pillar",-4.5,-30),this.constructs.spawn("metal_stake",3.5,-33.5),this.hud.pushFeed("已进入机制型熔炉首领擂台！注意：高热过载泼水/[E]淬爆削韧；全屏雷暴躲进土柱绝缘圈！","#fb923c")}resetWorld(){this.scene.remove(this.world.root),this.projectiles.forEach(e=>this.scene.remove(e.mesh)),this.projectiles=[],this.constructs.clear(),this.grid=new Xo(80,96,1),this.world=$o(this.grid),this.scene.add(this.world.root),this.player.masteryProgress={damage:0,field:0,buff:0,debuff:0},this.player.evolvedCategories.clear(),this.player.resetTo(0,32,!0),this.companions.spawnCompanions(),this.enemies.spawnWorldEnemies(),this.seedInitialConstructs(),this.stats=this.freshStats(),this.gameOver=!1,this.freeRoamAfterWin=!1,this.companions.recruitAll(0,32),this.stats.companionsRecruited=3}bindInputs(e){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),window.addEventListener("keydown",t=>{const n=t.code;if(n==="Tab"){t.preventDefault(),this.paused=this.hud.toggleCodex();return}if(!(!this.started||this.hud.isCodexOpen()||this.gameOver)){if(this.keys.add(n),n==="Space"&&(t.preventDefault(),this.spaceHeld=!0),n==="ShiftLeft"||n==="ShiftRight"){const{mx:i,mz:r}=this.getMoveVector();this.player.tryDash(i,r)&&(this.audio.playDash(),this.particles.burst(this.player.x,.4,this.player.z,16708551,8,4.5,6,.7))}n==="Digit1"&&this.tryUsePlayerSlot(1),n==="Digit2"&&this.tryUsePlayerSlot(2),n==="Digit3"&&this.tryUsePlayerSlot(3),n==="Digit4"&&this.tryUsePlayerSlot(4),n==="KeyQ"&&this.tryUseOffhandArtifact(),n==="KeyE"&&this.tryTriggerComboFinisher(),n==="KeyF"&&this.handleInteract(),n==="KeyR"&&this.handleEatFruit(),n==="KeyJ"&&this.performBasicAttack(),n==="KeyZ"&&(this.companions.command="combo"),n==="KeyX"&&(this.companions.command="focus"),n==="KeyC"&&(this.companions.command="follow"),n==="KeyM"&&this.audio.setMuted(!this.audio.muted)}}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),t.code==="Space"&&(this.spaceHeld=!1)}),e.addEventListener("mousemove",t=>{this.mouseNdc.x=t.clientX/window.innerWidth*2-1,this.mouseNdc.y=-(t.clientY/window.innerHeight)*2+1}),e.addEventListener("mousedown",t=>{!this.started||this.hud.isCodexOpen()||this.gameOver||(this.audio.unlock(),t.button===0?this.performBasicAttack():t.button===2&&(this.rightMouseHeld=!0))}),window.addEventListener("mouseup",t=>{t.button===2&&(this.rightMouseHeld=!1)}),e.addEventListener("contextmenu",t=>t.preventDefault())}getMoveVector(){let e=0,t=0;return(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1),{mx:e,mz:t}}updateAimPoint(){this.raycaster.setFromCamera(this.mouseNdc,this.camera);const e=new L;if(this.raycaster.ray.intersectPlane(this.groundPlane,e)){const t=e.x-this.player.x,n=e.z-this.player.z,i=Math.hypot(t,n);i>17&&(e.x=this.player.x+t/i*17,e.z=this.player.z+n/i*17),this.aimPoint.copy(e),this.aimReticle.position.set(e.x,.14,e.z),this.aimReticle.material.color.setHex(vt[this.player.dayMaster].color)}}performBasicAttack(){const e=this.player.tryBasicAttack();if(!e)return;const t=e.imbuedElement?vt[e.imbuedElement].color:15987179;if(this.particles.spawnSlashArc(this.player.x,this.player.z,this.player.facingAngle,t,e.range,e.step),this.audio.playHit(e.step===3),e.imbuedElement){const a=this.player.x+Math.sin(this.player.facingAngle)*2.1,o=this.player.z+Math.cos(this.player.facingAngle)*2.1,l=this.grid.applyElement(a,o,1.5,e.imbuedElement,this.getConstructSnapshots());this.processConstructAndReactionResults(a,o,1.5,e.imbuedElement,l,!0)}const n=Math.sin(this.player.facingAngle),i=Math.cos(this.player.facingAngle);let r=!1;for(const a of this.enemies.enemies){if(!a.alive)continue;const o=a.x-this.player.x,l=a.z-this.player.z,h=Math.hypot(o,l);if(h>e.range+a.radius||o/Math.max(.01,h)*n+l/Math.max(.01,h)*i<Math.cos(e.arcHalfAngle)&&h>1.2)continue;r=!0;const c=this.enemies.damageEnemy(a,e.damage,e.imbuedElement,e.toughnessDamage);this.handleEnemyHitOutcome(a,c)}r&&e.step===3&&(this.hitstopTimer=.04,this.shakeIntensity=Math.max(this.shakeIntensity,.22))}tryUsePlayerSlot(e){if(!this.player.canUseSlot(e))return;const t=this.player.getSkillBySlot(e),n=this.player.isSlotEvolved(e),i=this.player.tierSpec,r=this.player.dayMaster;this.player.triggerSlotCooldown(e),this.audio.playCast(r);const a=this.aimPoint.x,o=this.aimPoint.z,l=this.player.recordSkillMastery(t.category,1);if(l&&this.triggerMidCombatEpiphany(l.evolvedNameZh,r),t.category==="buff"){this.player.activateAura(r,n);const g=vt[r].color;this.particles.spawnShockwave(this.player.x,this.player.z,g,4.5),this.particles.burst(this.player.x,1,this.player.z,g,20,4.5,6,1),this.hud.spawnWorldCallout(`${n?t.evolvedNameZh:t.baseNameZh} · 全队光环!`,this.player.x,2.4,this.player.z,vt[r].cssColor,1.3),r==="fire"&&n&&(this.constructs.spawn("hearth_lantern",this.player.x+1.5,this.player.z),this.hud.pushFeed("🏮 浮游火灯已升空！持续回温、烤果并自动精准点射火星！","#fb923c"));return}if(t.category==="field"){const g=t.radius*i.fieldScale*(n?1.25:1);if(r==="earth"){const v=this.grid.getCellAtWorld(a,o);v&&(v.surface==="water"||v.surface==="electrified_water")?this.resolveElementalImpact(a,o,g,"earth",t.baseDamage,t.toughnessDamage,!0,this.player.x,this.player.z):(this.constructs.spawn("earth_pillar",a,o,i.fieldScale*(n?1.35:1)),this.particles.burst(a,.8,o,11569512,22,5.5,11,1.1),this.resolveElementalImpact(a,o,g*.85,"earth",t.baseDamage,t.toughnessDamage,!0,this.player.x,this.player.z));return}if(r==="metal"){this.constructs.spawn("metal_stake",a,o,i.fieldScale),n&&this.constructs.spawn("metal_stake",a+2.2,o,i.fieldScale),this.particles.burst(a,1,o,15381256,18,5.5,10,1),this.resolveElementalImpact(a,o,g,"metal",t.baseDamage,t.toughnessDamage,!0,this.player.x,this.player.z);return}if(r==="water"&&n&&(this.constructs.spawn("spirit_spring",a,o),this.hud.pushFeed("⛲ 甘霖灵泉已立起！持续渗水铺导电网并治愈全队！","#38bdf8")),r==="fire"&&n){const v=Math.cos(this.player.facingAngle),p=-Math.sin(this.player.facingAngle);for(const m of[-2.4,0,2.4])this.resolveElementalImpact(a+v*m,o+p*m,2.1,"fire",Math.round(t.baseDamage*i.damageMult),t.toughnessDamage,!0,this.player.x,this.player.z);return}this.resolveElementalImpact(a,o,g,r,Math.round(t.baseDamage*i.damageMult),t.toughnessDamage,!0,this.player.x,this.player.z);return}const h=t.category==="debuff",d=h?i.debuffMult:i.damageMult,c=Math.round(t.baseDamage*d*(n?1.45:1)),f=Math.round(t.toughnessDamage*(n?1.5:1)),u=t.radius*(h?1:i.fieldScale)*(n?1.3:1);if(t.projectileSpeed>0){if(this.spawnProjectile(!0,r,this.player.x,this.player.z,a,o,t.projectileSpeed,c,f,u,h,t.category),!h&&n){const g=Math.atan2(o-this.player.z,a-this.player.x);for(const v of[-.28,.28]){const p=g+v;this.spawnProjectile(!0,r,this.player.x,this.player.z,this.player.x+Math.cos(p)*14,this.player.z+Math.sin(p)*14,t.projectileSpeed,Math.round(c*.8),Math.round(f*.8),u*.9,!1,t.category)}}}else this.resolveElementalImpact(a,o,u,r,c,f,!0,this.player.x,this.player.z,h)}tryUseOffhandArtifact(){if(!this.player.canUseOffhand())return;const e=Ns[this.player.offhandArtifact];this.player.triggerOffhandCooldown(),this.audio.playCast(e.element);const t=this.aimPoint.x,n=this.aimPoint.z,i=this.player.tierSpec.artifactEfficiency,r=Math.round(e.damage*i),a=Math.round(e.toughnessDamage*i);if(e.element==="lightning")this.particles.spawnLightningBolt(t,9.5,n,t,.2,n,16707722);else if(e.element==="earth"){const o=this.grid.getCellAtWorld(t,n);(!o||o.surface!=="water"&&o.surface!=="electrified_water")&&this.constructs.spawn("earth_pillar",t,n,i)}else e.element==="metal"&&this.constructs.spawn("metal_stake",t,n,i);this.resolveElementalImpact(t,n,e.radius,e.element,r,a,!0,this.player.x,this.player.z)}tryTriggerComboFinisher(){if(this.player.comboAssistCooldown>0)return;if(!this.currentComboPrompt){this.hud.spawnWorldCallout("需先铺前置相态(赤热/水/藤/火)",this.player.x,2.3,this.player.z,"#b0aea6",1);return}this.player.comboAssistCooldown=2.8,this.stats.comboFinishersUsed++;const e=this.currentComboPrompt;this.companions.executeComboFinisher(e,t=>{this.audio.playCast(t.element),t.callout&&this.hud.spawnWorldCallout(`✨ ${t.companionName}: ${t.callout}`,t.targetX,2.6,t.targetZ,e.accentCss,1.35),t.element==="lightning"&&this.particles.spawnLightningBolt(t.x,1.5,t.z,t.targetX,.4,t.targetZ,16707722);const n=this.player.activeAura?1.25*this.player.tierSpec.buffMult:1;this.resolveElementalImpact(t.targetX,t.targetZ,t.radius,t.element,Math.round(t.damage*n),Math.round(t.toughnessDamage*n),!0,t.x,t.z),this.hitstopTimer=.055,this.shakeIntensity=Math.max(this.shakeIntensity,.45)})}triggerMidCombatEpiphany(e,t){this.stats.epiphaniesUnlocked++,this.epiphanySlowTimer=.55,this.audio.playChime(),this.particles.spawnShockwave(this.player.x,this.player.z,16498468,6),this.particles.burst(this.player.x,1.4,this.player.z,vt[t].color,34,7,7,1.2),this.hud.showEpiphanyBanner(`领悟中阶招式：【${e}】！`),this.hud.pushFeed(`✦ 临阵顿悟！领悟中阶招式【${e}】！`,"#fbbf24")}spawnProjectile(e,t,n,i,r,a,o,l,h,d,c=!1,f){const u=vt[t].color,g=new ce(new Ct(c?.24:.32,0),new xt({color:u}));g.position.set(n,1.05,i),this.scene.add(g);const v=r-n,p=a-i,m=Math.max(.1,Math.hypot(v,p)),w=Math.min(1.6,m/o);this.projectiles.push({fromPlayerTeam:e,element:t,category:f,x:n,y:1.05,z:i,vx:v/m*o,vz:p/m*o,damage:l,toughnessDamage:h,radius:d,isDebuffBrand:c,mesh:g,life:w})}resolveElementalImpact(e,t,n,i,r,a,o,l,h,d=!1){const c=vt[i].color;this.particles.burst(e,.5,t,c,16,5.4,9.5,.95),this.particles.spawnShockwave(e,t,c,n*.92);const f=i==="wind"?{x:e-l,z:t-h}:void 0,u=this.grid.applyElement(e,t,n,i,this.getConstructSnapshots(),f);if(this.processConstructAndReactionResults(e,t,n,i,u,o),this.checkEnvironmentalProps(e,t,n,i,u.electrifiedCells),o)for(const g of this.enemies.enemies){if(!g.alive)continue;const p=Math.hypot(g.x-e,g.z-t)<=n+g.radius,m=i==="lightning"&&(u.electrifiedCells.some(S=>{const y=this.grid.gridToWorld(S.gx,S.gz);return Math.hypot(y.x-g.x,y.z-g.z)<=1.35+g.radius})||u.electrifiedConstructIds.some(S=>{const y=this.constructs.constructs.find(A=>A.id===S);return y?Math.hypot(y.x-g.x,y.z-g.z)<=y.effectRadius:!1}));if(!p&&!m)continue;if(d){const S=7*this.player.tierSpec.debuffMult;i==="fire"?this.enemies.applyStatus(g,"scorched",S):i==="water"?this.enemies.applyStatus(g,"wet",S):i==="wood"?this.enemies.applyStatus(g,"entangled",4):i==="earth"?this.enemies.applyStatus(g,"mudded",S):i==="metal"&&this.enemies.applyStatus(g,"conductive",S)}const w=this.enemies.damageEnemy(g,r,i,a,m&&!p?u.explosionId:void 0);if(this.handleEnemyHitOutcome(g,w),i==="wind"&&g.alive){const S=g.x-l,y=g.z-h,A=Math.max(.1,Math.hypot(S,y)),{wallSlammed:C,hitConstruct:T}=this.enemies.pushEnemy(g,S/A,y/A,4.2,this.grid,this.constructs);if(C){this.stats.wallSlams++;const P=this.enemies.damageEnemy(g,34,"earth",38);this.hud.spawnWorldCallout(`💥 撞柱重创 -${P.dealt}!`,g.x,2.4,g.z,"#5eead4",1.2),this.hitstopTimer=.05,this.shakeIntensity=Math.max(this.shakeIntensity,.4),this.player.restoreFocus(14),T&&T.type==="earth_pillar"&&this.constructs.damageConstruct(T,22),P.guardBroken&&this.onGuardBreak(g),P.killed&&this.onEnemyKilled(g.nameZh,g.isBoss)}}}else{if(Math.hypot(this.player.x-e,this.player.z-t)<=n+.5){const g=this.player.takeElementalDamage(r,i);g.perfectDodged?this.onPerfectDodge():g.dealt>0&&(this.hud.spawnWorldCallout(`-${g.dealt}`,this.player.x,2,this.player.z,"#f87171",.9),this.shakeIntensity=Math.max(this.shakeIntensity,.25))}for(const g of this.companions.getRecruited())Math.hypot(g.x-e,g.z-t)<=n+.5&&this.companions.damageCompanion(g,Math.round(r*.75))}}processConstructAndReactionResults(e,t,n,i,r,a){const o=this.constructs.interactElement(e,t,n,i);for(const l of o.heatedStakes)this.hud.spawnWorldCallout("♨️ 赤热灼金!",l.x,2.4,l.z,"#f87171",1.15),this.particles.burst(l.x,1.4,l.z,16734751,18,5,8,1),this.player.restoreFocus(10);for(const l of o.quenchedStakes){this.grid.paintSurfaceCircle(l.x,l.z,3.4,"none",0,"steam",9);const h={explosionId:this.grid.allocExplosionId(),type:"quench_explosion",gx:0,gz:0,worldX:l.x,worldZ:l.z,damage:Math.round(68*this.player.tierSpec.damageMult),toughnessDamage:52,radius:4.5,chainCount:1,labelZh:Jt.quench_explosion.labelZh,color:Jt.quench_explosion.color};this.handleReactionEvent(h,a)}for(const l of r.electrifiedConstructIds){const h=this.constructs.constructs.find(d=>d.id===l);h&&(h.electrifiedTimer=4.5,this.particles.spawnLightningBolt(e,1.2,t,h.x,1.4,h.z,16707722))}for(const l of r.events)this.handleReactionEvent(l,a);if(i==="lightning"&&r.electrifiedCells.length>1){const l=Math.max(1,Math.floor(r.electrifiedCells.length/8));for(let h=0;h<r.electrifiedCells.length-l;h+=l){const d=this.grid.gridToWorld(r.electrifiedCells[h].gx,r.electrifiedCells[h].gz),c=this.grid.gridToWorld(r.electrifiedCells[h+l].gx,r.electrifiedCells[h+l].gz);this.particles.spawnLightningBolt(d.x,.6,d.z,c.x,.6,c.z,16707722)}}}handleEnemyHitOutcome(e,t){if(t.dealt>0&&(this.hud.spawnWorldCallout(`-${t.dealt}`,e.x,1.9,e.z,t.reaction?Jt[t.reaction].cssColor:"#ffffff",.85),this.audio.playHit(!!t.reaction)),t.reverseQuenchOnBoss&&(this.hitstopTimer=.065,this.shakeIntensity=.6,this.particles.spawnShockwave(e.x,e.z,16734751,5.5),this.grid.paintSurfaceCircle(e.x,e.z,3.6,"none",0,"steam",9),this.hud.pushFeed("💥 逆向骤冷淬爆！首领高热过载被强行浇爆，韧性条暴跌！","#fb923c")),t.reaction){this.stats.reactionsTriggered++,this.player.restoreFocus(Jt[t.reaction].focusRestore*.6),this.hud.spawnWorldCallout(Jt[t.reaction].labelZh,e.x,2.5,e.z,Jt[t.reaction].cssColor,1.15);const n=this.player.recordSkillMastery("damage",.45);n&&this.triggerMidCombatEpiphany(n.evolvedNameZh,this.player.dayMaster)}t.guardBroken&&this.onGuardBreak(e),t.killed&&this.onEnemyKilled(e.nameZh,e.isBoss)}onGuardBreak(e){this.stats.guardBreaks++,this.hitstopTimer=.065,this.shakeIntensity=Math.max(this.shakeIntensity,.5),this.audio.playChime(),this.particles.spawnShockwave(e.x,e.z,16498468,4.8),this.hud.spawnWorldCallout("💥 韧性破防 · 易伤!",e.x,2.9,e.z,"#fde047",1.5),this.hud.pushFeed(`💥 ${e.nameZh} 韧性归零破防！进入 6.5 秒易伤窗口（可按 E 协同处决）！`,"#fde047")}onPerfectDodge(){this.stats.perfectDodges++,this.audio.playChime(),this.particles.spawnShockwave(this.player.x,this.player.z,16707722,3.5),this.hud.spawnWorldCallout("⚡ 极限闪避! +28专注",this.player.x,2.35,this.player.z,"#fef08a",1.25),this.hud.pushFeed("⚡ 极限闪避触发！返还 28% 专注并进入免费微子弹时间！","#fef08a")}handleReactionEvent(e,t){this.audio.playReaction(e.type),this.particles.burst(e.worldX,.7,e.worldZ,e.color,22,6.8,9,1.15),this.particles.spawnShockwave(e.worldX,e.worldZ,e.color,e.radius);const n=Jt[e.type];if(this.hud.spawnWorldCallout(e.labelZh,e.worldX,2.35,e.worldZ,n.cssColor,1.25),this.hud.pushFeed(`${e.labelZh} (${e.chainCount} 格连锁)`,n.cssColor),t&&(this.stats.reactionsTriggered++,e.type==="quench_explosion"&&this.stats.quenchExplosions++,e.type==="wildfire"&&this.stats.wildfires++,e.type==="electro_conduction"&&this.stats.electroChains++,e.type==="kiln_petrify"&&this.stats.kilnPetrifies++,e.type==="bellows_flare"&&this.stats.bellowsFlares++,this.player.restoreFocus(n.focusRestore)),e.type==="quench_explosion"||e.type==="wildfire"||e.type==="bellows_flare"||e.type==="kiln_petrify"||e.type==="timber_shatter"){e.type==="quench_explosion"&&(this.hitstopTimer=.055),this.shakeIntensity=Math.max(this.shakeIntensity,e.type==="quench_explosion"?.55:.34);for(const i of this.enemies.enemies)if(i.alive&&Math.hypot(i.x-e.worldX,i.z-e.worldZ)<=e.radius+i.radius){e.type==="kiln_petrify"&&this.enemies.applyStatus(i,"petrified",3.5);const r=this.enemies.damageEnemy(i,e.damage,void 0,e.toughnessDamage,e.explosionId);r.dealt>0&&this.hud.spawnWorldCallout(`-${r.dealt}`,i.x,2.1,i.z,n.cssColor,.95),r.guardBroken&&this.onGuardBreak(i),r.killed&&this.onEnemyKilled(i.nameZh,i.isBoss)}}}checkEnvironmentalProps(e,t,n,i,r){if(i==="fire"||i==="lightning"){for(const a of this.world.campfires)!a.lit&&Math.hypot(a.x-e,a.z-t)<=n+1.4&&(a.lit=!0,a.flame.visible=!0,a.light.intensity=2.6,this.audio.playChime(),this.hud.pushFeed("🔥 营火已点燃！靠近可回温、烘干潮湿并烤熟灵果！","#fb923c"));for(const a of this.world.brambles)a.intact&&Math.hypot(a.x-e,a.z-t)<=n+3.2&&(a.intact=!1,a.mesh.visible=!1,this.grid.setBlockedRect(a.minX,a.maxX,a.minZ,a.maxZ,!1),this.audio.playReaction("wildfire"),this.particles.burst(a.x,1,a.z,16739115,32,7,8,1.3),this.hud.pushFeed("🔥 荆棘屏障已焚毁，北方通道开启！","#fb923c"))}for(const a of this.world.fruitTrees){const o=Math.hypot(a.x-e,a.z-t);if(i==="water"&&!a.bloomed&&o<=n+1.8)a.bloomed=!0,a.fruitsAvailable=3,a.canopy.material.color.setHex(3050327),a.fruits.visible=!0,this.audio.playChime(),this.hud.pushFeed("🌿 水生木！枯树结出 3 颗灵果（按 F 采摘或吹风震落）","#4ade80");else if(i==="wind"&&a.bloomed&&a.fruitsAvailable>0&&o<=n+2.2){this.player.survival.rawFruits+=a.fruitsAvailable;const l=a.fruitsAvailable;a.fruitsAvailable=0,a.fruits.visible=!1,a.regrowTimer=28,this.audio.playChime(),this.hud.pushFeed(`🍃 御风震落灵果 ×${l}！`,"#5eead4")}}if(i==="earth")for(const a of this.world.miasmaVents)!a.plugged&&Math.hypot(a.x-e,a.z-t)<=n+1.5&&(a.plugged=!0,a.plugMesh.visible=!0,this.audio.playReaction("earth_plug"),this.hud.pushFeed("🪨 筑土封瘴！毒瘴泉眼已永久封堵！","#d4a373"));if(i==="lightning"){let a=0;for(const o of this.world.conduits){const l=Math.hypot(o.x-e,o.z-t)<=n+1.8,h=r.some(d=>{const c=this.grid.gridToWorld(d.gx,d.gz);return Math.hypot(c.x-o.x,c.z-o.z)<=2.4});(l||h)&&(o.chargeTimer<=0&&a++,o.chargeTimer=16,this.particles.spawnLightningBolt(o.x,.5,o.z,o.x,2.8,o.z,16707722))}if(a>0&&!this.world.crucibleGate.open){const o=this.world.conduits.filter(l=>l.chargeTimer>0).length;o===this.world.conduits.length?this.openCrucibleGate():this.hud.pushFeed(`⚡ 已激活 ${o}/3 座雷脉石柱！`,"#fde047")}}}openCrucibleGate(){const e=this.world.crucibleGate;e.open||(e.open=!0,this.world.conduits.forEach(t=>{t.locked=!0,t.chargeTimer=999}),this.grid.setBlockedRect(e.minX,e.maxX,e.minZ,e.maxZ,!1),this.audio.playChime(),this.hud.pushFeed("⚡ 熔炉首领封印大门已开启！","#fde047"))}handleInteract(){for(const e of this.companions.companions)if(!e.recruited&&Math.hypot(e.x-this.player.x,e.z-this.player.z)<=3.5){this.companions.recruit(e),this.stats.companionsRecruited=this.companions.getRecruited().length,this.audio.playChime(),this.hud.spawnWorldCallout(`🤝 ${e.nameZh} 入队!`,e.x,2.5,e.z,e.accentCss,1.5),this.hud.pushFeed(`🤝 招揽队友：${e.nameZh} (${e.baziTag})！`,e.accentCss);return}for(const e of this.world.fruitTrees)if(e.bloomed&&e.fruitsAvailable>0&&Math.hypot(e.x-this.player.x,e.z-this.player.z)<=3.6){this.player.survival.rawFruits+=e.fruitsAvailable;const t=e.fruitsAvailable;e.fruitsAvailable=0,e.fruits.visible=!1,e.regrowTimer=28,this.audio.playChime(),this.hud.pushFeed(`🍎 采摘生灵果 ×${t}！`,"#4ade80");return}}handleEatFruit(){const e=this.player.eatFruit();if(!e.ate){this.hud.pushFeed("背包暂无灵果！","#b0aea6");return}this.audio.playCook(),this.hud.pushFeed(e.ate==="roasted"?`🍖 食用烤灵果：+${e.hpGained}生命 +${e.hungerGained}%饱腹！`:`🍎 食用生灵果：+${e.hpGained}生命`,"#fb923c")}getNearbyInteractionPrompt(){for(const e of this.companions.companions)if(!e.recruited&&Math.hypot(e.x-this.player.x,e.z-this.player.z)<=3.5)return`按 [F] 招揽队友：${e.nameZh}（${e.titleZh}）`;for(const e of this.world.fruitTrees)if(e.bloomed&&e.fruitsAvailable>0&&Math.hypot(e.x-this.player.x,e.z-this.player.z)<=3.6)return`按 [F] 采摘灵果 ×${e.fruitsAvailable}`;return null}onEnemyKilled(e,t){this.stats.enemiesDefeated++,this.hud.pushFeed(`击破敌人：${e}`,"#f87171"),t&&!this.freeRoamAfterWin&&(this.audio.playChime(),this.gameOver=!0,this.hud.showEndScreen(!0,this.stats))}getObjectives(){const e=[{id:"combo",text:"打出一套三段普攻 + 本命技能(1-4) + [E]一键协同引爆",completed:this.stats.comboFinishersUsed>=1},{id:"epiphany",text:"高频施法触发 1 次「临阵顿悟」升级中阶招式",completed:this.stats.epiphaniesUnlocked>=1},{id:"dodge",text:"用 Shift 触发极限闪避，或用反应击破精英/Boss 韧性条",completed:this.stats.perfectDodges>=1||this.stats.guardBreaks>=1},{id:"boss",text:"前往熔炉擂台击败机制型首领（测试过载淬爆与土柱防雷暴）",completed:!!(this.enemies.boss&&!this.enemies.boss.alive)}];let t=!1;return e.map(n=>{const i=!n.completed&&!t;return i&&(t=!0),{...n,active:i}})}updateDayNightLighting(){const e=this.player.survival.timeOfDay,t=Math.max(0,Math.sin((e-6)/24*Math.PI*2)),n=(e-6)/12*Math.PI;this.sunLight.position.set(this.player.x+Math.cos(n)*24,14+t*24,this.player.z+18),this.sunLight.target.position.set(this.player.x,0,this.player.z),this.sunLight.intensity=.45+t*1.15,this.hemiLight.intensity=.48+t*.55;const i=new Ue().lerpColors(new Ue(2042428),new Ue(13161693),Math.pow(t,.65));this.scene.background=i,this.scene.fog.color.copy(i)}animate=()=>{requestAnimationFrame(this.animate);const e=performance.now(),t=Math.min(.05,(e-this.lastFrameTime)/1e3);if(this.lastFrameTime=e,this.hitstopTimer>0){this.hitstopTimer=Math.max(0,this.hitstopTimer-t),this.renderer.render(this.scene,this.camera);return}this.epiphanySlowTimer>0&&(this.epiphanySlowTimer=Math.max(0,this.epiphanySlowTimer-t));const n=this.started&&!this.paused&&!this.gameOver&&(this.player.freeBulletTimeTimer>0||(this.rightMouseHeld||this.spaceHeld)&&this.player.focus>3);this.audio.setBulletTime(n);const i=this.epiphanySlowTimer>0?.15:n?.2:1,r=this.started&&!this.paused&&!this.gameOver?t*i:0;if(this.started&&!this.paused&&!this.gameOver){this.stats.elapsedSeconds+=t,this.updateAimPoint();const h=this.constructs.isNearHearthLantern(this.player.x,this.player.z)||this.world.campfires.some(p=>p.lit&&Math.hypot(p.x-this.player.x,p.z-this.player.z)<=4.5),{mx:d,mz:c}=this.getMoveVector(),f=this.player.update(r,t,d,c,this.aimPoint.x,this.aimPoint.z,this.grid,n,h);f.roastedCount>0&&(this.stats.fruitsRoasted+=f.roastedCount,this.audio.playCook(),this.hud.spawnWorldCallout("🍖 灵果烤熟!",this.player.x,2.3,this.player.z,"#fb923c",1.2)),this.player.hp<=0&&(this.gameOver=!0,this.hud.showEndScreen(!1,this.stats));const{waveEvents:u}=this.grid.update(r);for(const p of u)this.handleReactionEvent(p,!0);this.constructs.update(r,p=>{const m=this.enemies.enemies.find(w=>w.alive&&Math.hypot(w.x-p.x,w.z-p.z)<=8.5);m&&this.spawnProjectile(!0,"fire",p.x,p.z,m.x,m.z,22,16,6,1.5)},p=>{this.grid.paintSurfaceCircle(p.x,p.z,3,"water",10),Math.hypot(this.player.x-p.x,this.player.z-p.z)<=p.effectRadius&&this.player.heal(10)});for(const p of this.world.miasmaVents)p.plugged||(p.emitAccum+=r,p.emitAccum>=5.5&&(p.emitAccum=0,this.grid.paintSurfaceCircle(p.x,p.z,2.7,"none",0,"miasma",12)));for(const p of this.world.campfires)p.lit&&(p.flame.scale.y=.85+Math.sin(e*.018)*.22);for(const p of this.world.conduits){!p.locked&&p.chargeTimer>0&&(p.chargeTimer=Math.max(0,p.chargeTimer-r));const m=p.locked||p.chargeTimer>0,w=p.crystal.material;w.emissive.setHex(m?16436245:0),w.emissiveIntensity=m?1.2:0,p.light.intensity=m?2.4:0,p.crystal.rotation.y+=t*(m?4.5:.8)}this.world.crucibleGate.open&&this.world.crucibleGate.openProgress<1&&(this.world.crucibleGate.openProgress=Math.min(1,this.world.crucibleGate.openProgress+r*1.2),this.world.crucibleGate.barrier.position.y=-this.world.crucibleGate.openProgress*4.5),this.companions.update(r,this.player.x,this.player.z,this.player.hp/this.player.maxHp,this.aimPoint.x,this.aimPoint.z,this.enemies.enemies,this.constructs.constructs,this.grid,p=>{p.spawnMetalStake&&this.constructs.spawn("metal_stake",p.targetX,p.targetZ),p.callout&&this.hud.spawnWorldCallout(`${p.companionName}: ${p.callout}`,p.x,2.35,p.z,vt[p.element].cssColor,1.1),this.resolveElementalImpact(p.targetX,p.targetZ,p.radius,p.element,p.damage,p.toughnessDamage,!0,p.x,p.z)},(p,m)=>{this.player.heal(p),this.particles.burst(this.player.x,1,this.player.z,3718648,16,4,5,.9),this.hud.spawnWorldCallout(`${m.nameZh}: 甘霖 +${p}`,this.player.x,2.4,this.player.z,"#38bdf8",1.2)}),this.currentComboPrompt=this.companions.findAvailableComboAssist(this.player.x,this.player.z,this.enemies.enemies,this.constructs.constructs,this.grid);const g=[{id:"player",x:this.player.x,z:this.player.z,isPlayer:!0},...this.companions.getRecruited().filter(p=>p.downedTimer<=0).map(p=>({id:p.id,x:p.x,z:p.z,isPlayer:!1}))],{killedByDoT:v}=this.enemies.update(r,g,this.grid,p=>{this.spawnProjectile(!1,p.element,p.x,p.z,p.targetX,p.targetZ,p.speed,p.damage,0,p.radius)},p=>{this.grid.applyElement(p.x,p.z,p.radius,p.element,this.getConstructSnapshots())},(p,m,w)=>{if(p==="player"){const S=this.player.takeElementalDamage(m,w);S.perfectDodged?this.onPerfectDodge():S.dealt>0&&(this.hud.spawnWorldCallout(`-${S.dealt}`,this.player.x,2,this.player.z,"#f87171",.9),this.shakeIntensity=Math.max(this.shakeIntensity,.22))}else{const S=this.companions.companions.find(y=>y.id===p);S&&this.companions.damageCompanion(S,m)}},p=>{this.audio.playBossRoar(),this.shakeIntensity=.6,this.hud.pushFeed(`⚠️ 首领进入 PHASE ${p}！`,"#fb923c")},p=>{if(p==="overheat_start")this.audio.playBossRoar(),this.hud.pushFeed("🔥 首领高热过载（移动赤热态）！泼水或按 [E] 召青霖打逆向淬爆！","#ff5a1f");else if(p==="storm_telegraph")this.audio.playBossRoar(),this.hud.pushFeed("⚡ 警报：全屏雷暴 3.8s 后降临！快立「土柱」躲进土柱绝缘安全区！","#fde047");else if(p==="storm_detonate"){this.audio.playReaction("electro_conduction"),this.shakeIntensity=.7;for(let m=0;m<10;m++){const w=(Math.random()-.5)*24,S=-35+(Math.random()-.5)*16;this.particles.spawnLightningBolt(w,11,S,w,.2,S,16707722)}if(this.constructs.isProtectedByEarthPillar(this.player.x,this.player.z))this.hud.spawnWorldCallout("🛡️ 土柱绝缘免疫雷暴!",this.player.x,2.5,this.player.z,"#d4a373",1.6),this.hud.pushFeed("🛡️ 成功依托土柱绝缘安全区免疫全屏雷暴！","#d4a373");else{const m=this.player.takeElementalDamage(34,"lightning");m.perfectDodged?this.onPerfectDodge():m.dealt>0&&this.hud.spawnWorldCallout(`⚡ 雷暴重创 -${m.dealt}!`,this.player.x,2.3,this.player.z,"#f87171",1.3)}}});for(const p of v)this.onEnemyKilled(p.nameZh,p.isBoss);this.updateProjectiles(r),this.updateDayNightLighting()}this.shakeIntensity>0&&(this.shakeIntensity=Math.max(0,this.shakeIntensity-t*2.4));const a=(Math.random()-.5)*this.shakeIntensity,o=(Math.random()-.5)*this.shakeIntensity;this.camera.position.x=nn.lerp(this.camera.position.x,this.player.x+a,Math.min(1,t*8)),this.camera.position.y=nn.lerp(this.camera.position.y,n?18.6:20.5,Math.min(1,t*6)),this.camera.position.z=nn.lerp(this.camera.position.z,this.player.z+15.5+o,Math.min(1,t*8)),this.camera.lookAt(this.player.x,.4,this.player.z-1.5),this.surfaceRenderer.sync(this.grid,r||t*.25);let l=null;if(n){const h=this.player.dayMaster;l=this.grid.previewElement(this.aimPoint.x,this.aimPoint.z,2.5*this.player.tierSpec.fieldScale,h,this.enemies.enemies.filter(d=>d.alive),this.world.conduits,this.getConstructSnapshots())}this.surfaceRenderer.syncPreview(this.grid,l),this.particles.update(r||t*.2),this.started&&this.hud.update(t,this.camera,this.player,this.companions.companions,this.companions.command,this.currentComboPrompt,this.enemies.enemies,this.enemies.boss,this.constructs,this.world,Xm(this.player.z),this.getObjectives(),n,l,this.getNearbyInteractionPrompt()),this.renderer.render(this.scene,this.camera)};updateProjectiles(e){for(let t=this.projectiles.length-1;t>=0;t--){const n=this.projectiles[t];n.life-=e,n.x+=n.vx*e,n.z+=n.vz*e,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.y+=e*8;let i=n.life<=0;const r=this.grid.getCellAtWorld(n.x,n.z);if(r&&r.isBlocked&&(i=!0),!i&&!n.fromPlayerTeam){const a=this.constructs.findBlockingPillar(n.x,n.z,.35);a&&(i=!0,this.constructs.damageConstruct(a,18),this.hud.spawnWorldCallout("🛡️ 土柱挡弹!",a.x,2.3,a.z,"#d4a373",.9))}if(!i&&n.fromPlayerTeam){for(const a of this.enemies.enemies)if(a.alive&&Math.hypot(a.x-n.x,a.z-n.z)<=a.radius+.45){i=!0;break}}else if(!i&&!n.fromPlayerTeam){const a=Math.hypot(this.player.x-n.x,this.player.z-n.z);a<=1.35&&this.player.perfectDodgeWindow>0&&!this.player.perfectDodgeUsedThisRoll?this.player.triggerPerfectDodge()&&this.onPerfectDodge():a<=.75&&(i=!0)}i&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.projectiles.splice(t,1),this.resolveElementalImpact(n.x,n.z,n.radius,n.element,n.damage,n.toughnessDamage,n.fromPlayerTeam,n.x-n.vx*.2,n.z-n.vz*.2,n.isDebuffBrand))}}}const Bl=document.getElementById("game-canvas");if(!Bl)throw new Error("Missing #game-canvas element");new Km(Bl);
