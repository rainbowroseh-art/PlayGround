(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const xc="188",Rd=0,ff=1,Cd=2,Dr=1,Pd=2,Rr=3,ms=0,bn=1,ei=2,Qs=0,Nr=1,Wr=2,uf=3,hf=4,Ld=5,$s=100,Id=101,Dd=102,Nd=103,Ud=104,Fd=200,Od=201,zd=202,Bd=203,Gu=204,Hu=205,kd=206,Gd=207,Hd=208,Vd=209,Wd=210,Xd=211,$d=212,qd=213,Yd=214,Ml=0,Sl=1,yl=2,Xr=3,bl=4,El=5,wl=6,Tl=7,vc=0,Jd=1,Zd=2,zi=0,Vu=1,Wu=2,Xu=3,Mc=4,$u=5,qu=6,Yu=7,Ju=300,ts=301,gs=302,Wa=303,Xa=304,Al=1e3,Fi=1001,Rl=1002,Wt=1003,Oo=1004,df=1005,Tn=1006,Kd=1007,er=1008,Dn=1009,Zu=1010,Ku=1011,$r=1012,Sc=1013,mi=1014,Nn=1015,gi=1016,yc=1017,bc=1018,tr=1020,Qu=35902,ju=35899,eh=1021,th=1022,hi=1023,Hi=1026,Di=1027,Ec=1028,wc=1029,_s=1030,Tc=1031,Ac=1033,$a=33776,qa=33777,Ya=33778,Ja=33779,Cl=35840,Pl=35841,Ll=35842,Il=35843,Dl=36196,Nl=37492,Ul=37496,Fl=37488,Ol=37489,io=37490,zl=37491,Bl=37808,kl=37809,Gl=37810,Hl=37811,Vl=37812,Wl=37813,Xl=37814,$l=37815,ql=37816,Yl=37817,Jl=37818,Zl=37819,Kl=37820,Ql=37821,jl=36492,ec=36494,tc=36495,nc=36283,ic=36284,so=36285,sc=36286,Qd=3200,ro=0,jd=1,ji="",yn="srgb",ao="srgb-linear",oo="linear",Rt="srgb",zo=7680,e0=519,t0=512,n0=513,i0=514,nh=515,s0=516,r0=517,ih=518,sh=519,rh=35044,pf="300 es",ti=2e3,qr=2001;function a0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function o0(){const i=lo("canvas");return i.style.display="block",i}const mf={};function co(...i){const e="THREE."+i.shift();console.log(e,...i)}function ah(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=ah(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function yt(...i){i=ah(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Oi(...i){const e=i.join(" ");e in mf||(mf[e]=!0,et(...i))}function l0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const c0={[Ml]:Ml,[yl]:wl,[bl]:bl,[Xr]:El,[Sl]:Sl,[wl]:yl,[Tl]:Tl,[El]:Xr};class ys{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bo=Math.PI/180,rc=180/Math.PI;function rs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function f0(i,e){return(i%e+e)%e}function ko(i,e,t){return(1-t)*i+t*e}function ac(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=yo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function lh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=yo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Yc=class Yc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yc.prototype.isVector2=!0;let he=Yc;class bs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],h=r[a+0],d=r[a+1],_=r[a+2],x=r[a+3];if(u!==x||l!==h||c!==d||f!==_){let m=l*h+c*d+f*_+u*x;m<0&&(h=-h,d=-d,_=-_,x=-x,m=-m);let g=1-o;if(m<.9995){const y=Math.acos(m),R=Math.sin(y);g=Math.sin(g*y)/R,o=Math.sin(o*y)/R,l=l*g+h*o,c=c*g+d*o,f=f*g+_*o,u=u*g+x*o}else{l=l*g+h*o,c=c*g+d*o,f=f*g+_*o,u=u*g+x*o;const y=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=y,c*=y,f*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[a],h=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+f*u+l*d-c*h,e[t+1]=l*_+f*h+c*u-o*d,e[t+2]=c*_+f*d+o*h-l*u,e[t+3]=f*_-o*u-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),u=o(r/2),h=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*f*u+c*d*_,this._y=c*d*u-h*f*_,this._z=c*f*_+h*d*u,this._w=c*f*u-h*d*_;break;case"YXZ":this._x=h*f*u+c*d*_,this._y=c*d*u-h*f*_,this._z=c*f*_-h*d*u,this._w=c*f*u+h*d*_;break;case"ZXY":this._x=h*f*u-c*d*_,this._y=c*d*u+h*f*_,this._z=c*f*_+h*d*u,this._w=c*f*u-h*d*_;break;case"ZYX":this._x=h*f*u-c*d*_,this._y=c*d*u+h*f*_,this._z=c*f*_-h*d*u,this._w=c*f*u+h*d*_;break;case"YZX":this._x=h*f*u+c*d*_,this._y=c*d*u+h*f*_,this._z=c*f*_-h*d*u,this._w=c*f*u-h*d*_;break;case"XZY":this._x=h*f*u-c*d*_,this._y=c*d*u-h*f*_,this._z=c*f*_+h*d*u,this._w=c*f*u+h*d*_;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Jc=class Jc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),f=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*f,this.y=n+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Go.copy(this).projectOnVector(e),this.sub(Go)}reflect(e){return this.sub(Go.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jc.prototype.isVector3=!0;let U=Jc;const Go=new U,gf=new bs,Zc=class Zc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],_=n[8],x=s[0],m=s[3],g=s[6],y=s[1],R=s[4],M=s[7],E=s[2],S=s[5],p=s[8];return r[0]=a*x+o*y+l*E,r[3]=a*m+o*R+l*S,r[6]=a*g+o*M+l*p,r[1]=c*x+f*y+u*E,r[4]=c*m+f*R+u*S,r[7]=c*g+f*M+u*p,r[2]=h*x+d*y+_*E,r[5]=h*m+d*R+_*S,r[8]=h*g+d*M+_*p,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,h=o*l-f*r,d=c*r-a*l,_=t*u+n*h+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=u*x,e[1]=(s*c-f*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ho.makeScale(e,t)),this}rotate(e){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ho.makeRotation(-e)),this}translate(e,t){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ho.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zc.prototype.isMatrix3=!0;let tt=Zc;const Ho=new tt,_f=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u0(){const i={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ao]:{primaries:e,whitePoint:n,transfer:oo,toXYZ:_f,fromXYZ:xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:_f,fromXYZ:xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}const Mt=u0();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Rs;class h0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=lo("canvas")),Rs.width=e.width,Rs.height=e.height;const s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let d0=0;class Rc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vo(s[a].image)):r.push(Vo(s[a]))}else r=Vo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?h0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let p0=0;const Wo=new U;class gn extends ys{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,n=Fi,s=Fi,r=Tn,a=er,o=hi,l=Dn,c=gn.DEFAULT_ANISOTROPY,f=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=rs(),this.name="",this.source=new Rc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Al:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Al:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Ju;gn.DEFAULT_ANISOTROPY=1;const Kc=class Kc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=pt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],_=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(c+1)/2,M=(d+1)/2,E=(g+1)/2,S=(f+h)/4,p=(u+x)/4,b=(_+m)/4;return R>M&&R>E?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=S/n,r=p/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-_)*(m-_)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(u-x)/y,this.z=(h-f)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kc.prototype.isVector4=!0;let Ft=Kc;class m0 extends ys{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends m0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ch extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class g0 extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const So=class So{constructor(e,t,n,s,r,a,o,l,c,f,u,h,d,_,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,f,u,h,d,_,x,m)}set(e,t,n,s,r,a,o,l,c,f,u,h,d,_,x,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=_,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new So().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*f,d=a*u,_=o*f,x=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=d+_*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*f,d=l*u,_=c*f,x=c*u;t[0]=h+x*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=d*o-_,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*f,d=l*u,_=c*f,x=c*u;t[0]=h-x*o,t[4]=-a*u,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*f,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*f,d=a*u,_=o*f,x=o*u;t[0]=l*f,t[4]=_*c-d,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,d=a*c,_=o*l,x=o*c;t[0]=l*f,t[4]=x-h*u,t[8]=_*u+d,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=d*u+_,t[10]=h-x*u}else if(e.order==="XZY"){const h=a*l,d=a*c,_=o*l,x=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+x,t[5]=a*f,t[9]=d*u-_,t[2]=_*u-d,t[6]=o*f,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,x0)}lookAt(e,t,n){const s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ji.crossVectors(n,Cn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ji.crossVectors(n,Cn)),Ji.normalize(),aa.crossVectors(Cn,Ji),s[0]=Ji.x,s[4]=aa.x,s[8]=Cn.x,s[1]=Ji.y,s[5]=aa.y,s[9]=Cn.y,s[2]=Ji.z,s[6]=aa.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],_=n[2],x=n[6],m=n[10],g=n[14],y=n[3],R=n[7],M=n[11],E=n[15],S=s[0],p=s[4],b=s[8],P=s[12],T=s[1],L=s[5],I=s[9],D=s[13],O=s[2],k=s[6],j=s[10],G=s[14],se=s[3],$=s[7],re=s[11],me=s[15];return r[0]=a*S+o*T+l*O+c*se,r[4]=a*p+o*L+l*k+c*$,r[8]=a*b+o*I+l*j+c*re,r[12]=a*P+o*D+l*G+c*me,r[1]=f*S+u*T+h*O+d*se,r[5]=f*p+u*L+h*k+d*$,r[9]=f*b+u*I+h*j+d*re,r[13]=f*P+u*D+h*G+d*me,r[2]=_*S+x*T+m*O+g*se,r[6]=_*p+x*L+m*k+g*$,r[10]=_*b+x*I+m*j+g*re,r[14]=_*P+x*D+m*G+g*me,r[3]=y*S+R*T+M*O+E*se,r[7]=y*p+R*L+M*k+E*$,r[11]=y*b+R*I+M*j+E*re,r[15]=y*P+R*D+M*G+E*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],d=e[14],_=e[3],x=e[7],m=e[11],g=e[15],y=l*d-c*h,R=o*d-c*u,M=o*h-l*u,E=a*d-c*f,S=a*h-l*f,p=a*u-o*f;return t*(x*y-m*R+g*M)-n*(_*y-m*E+g*S)+s*(_*R-x*E+g*p)-r*(_*M-x*S+m*p)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],d=e[11],_=e[12],x=e[13],m=e[14],g=e[15],y=t*o-n*a,R=t*l-s*a,M=t*c-r*a,E=n*l-s*o,S=n*c-r*o,p=s*c-r*l,b=f*x-u*_,P=f*m-h*_,T=f*g-d*_,L=u*m-h*x,I=u*g-d*x,D=h*g-d*m,O=y*D-R*I+M*L+E*T-S*P+p*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/O;return e[0]=(o*D-l*I+c*L)*k,e[1]=(s*I-n*D-r*L)*k,e[2]=(x*p-m*S+g*E)*k,e[3]=(h*S-u*p-d*E)*k,e[4]=(l*T-a*D-c*P)*k,e[5]=(t*D-s*T+r*P)*k,e[6]=(m*M-_*p-g*R)*k,e[7]=(f*p-h*M+d*R)*k,e[8]=(a*I-o*T+c*b)*k,e[9]=(n*T-t*I-r*b)*k,e[10]=(_*S-x*M+g*y)*k,e[11]=(u*M-f*S-d*y)*k,e[12]=(o*P-a*L-l*b)*k,e[13]=(t*L-n*P+s*b)*k,e[14]=(x*R-_*E-m*y)*k,e[15]=(f*E-u*R+h*y)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,u=o+o,h=r*c,d=r*f,_=r*u,x=a*f,m=a*u,g=o*u,y=l*c,R=l*f,M=l*u,E=n.x,S=n.y,p=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+M)*E,s[2]=(_-R)*E,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(h+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(_+R)*p,s[9]=(m-y)*p,s[10]=(1-(h+x))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Cs.set(s[0],s[1],s[2]).length();const o=Cs.set(s[4],s[5],s[6]).length(),l=Cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);const c=1/a,f=1/o,u=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=f,Yn.elements[5]*=f,Yn.elements[6]*=f,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ti,l=!1){const c=this.elements,f=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let _,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===ti)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===qr)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,l=!1){const c=this.elements,f=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s);let _,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===ti)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===qr)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};So.prototype.isMatrix4=!0;let At=So;const Cs=new U,Yn=new At,_0=new U(0,0,0),x0=new U(1,1,1),Ji=new U,aa=new U,Cn=new U,vf=new At,Mf=new bs;class _i{constructor(e=0,t=0,n=0,s=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class Cc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let v0=0;const Sf=new U,Ps=new bs,Mi=new At,oa=new U,_r=new U,M0=new U,S0=new bs,yf=new U(1,0,0),bf=new U(0,1,0),Ef=new U(0,0,1),wf={type:"added"},y0={type:"removed"},Ls={type:"childadded",child:null},Xo={type:"childremoved",child:null};let $o=!0,qo=!0;class En extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=En.DEFAULT_UP.clone();const e=new U,t=new _i,n=new bs,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new tt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=$o,this.matrixWorldAutoUpdate=qo,this.matrixWorldNeedsUpdate=!1,this.layers=new Cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(yf,e)}rotateY(e){return this.rotateOnAxis(bf,e)}rotateZ(e){return this.rotateOnAxis(Ef,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yf,e)}translateY(e){return this.translateOnAxis(bf,e)}translateZ(e){return this.translateOnAxis(Ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(_r,oa,this.up):Mi.lookAt(oa,_r,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(Mi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wf),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y0),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wf),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,M0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,S0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$o}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$o=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qo=e}}En.DEFAULT_UP=new U(0,1,0);class De extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}}const b0={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&h>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new De;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Jo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=f0(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jo(a,r,e+1/3),this.g=Jo(a,r,e),this.b=Jo(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=yn){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){const n=fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return Mt.workingToColorSpace(pn.copy(this),e),Math.round(pt(pn.r*255,0,255))*65536+Math.round(pt(pn.g*255,0,255))*256+Math.round(pt(pn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(pn.copy(this),t);const n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=yn){Mt.workingToColorSpace(pn.copy(this),e);const t=pn.r,n=pn.g,s=pn.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(cs),Jn.s===0&&(Jn.h=cs.h),cs.s===0&&(cs.h=Jn.h);const n=ko(Jn.h,cs.h,t),s=ko(Jn.s,cs.s,t),r=ko(Jn.l,cs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Ye;Ye.NAMES=fh;class Pc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new Pc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class E0 extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Zn=new U,Si=new U,Zo=new U,yi=new U,Is=new U,Ds=new U,Tf=new U,Ko=new U,Qo=new U,jo=new U,el=new Ft,tl=new Ft,nl=new Ft;class Ni{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Si.subVectors(n,t),Zo.subVectors(e,t);const a=Zn.dot(Zn),o=Zn.dot(Si),l=Zn.dot(Zo),c=Si.dot(Si),f=Si.dot(Zo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,d=(c*l-o*f)*h,_=(a*f-o*l)*h;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return el.setScalar(0),tl.setScalar(0),nl.setScalar(0),el.fromBufferAttribute(e,t),tl.fromBufferAttribute(e,n),nl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(el,r.x),a.addScaledVector(tl,r.y),a.addScaledVector(nl,r.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Si.subVectors(e,t),Zn.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Zn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Ni.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Is.subVectors(s,n),Ds.subVectors(r,n),Ko.subVectors(e,n);const l=Is.dot(Ko),c=Ds.dot(Ko);if(l<=0&&c<=0)return t.copy(n);Qo.subVectors(e,s);const f=Is.dot(Qo),u=Ds.dot(Qo);if(f>=0&&u<=f)return t.copy(s);const h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(n).addScaledVector(Is,a);jo.subVectors(e,r);const d=Is.dot(jo),_=Ds.dot(jo);if(_>=0&&d<=_)return t.copy(r);const x=d*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ds,o);const m=f*_-d*u;if(m<=0&&u-f>=0&&d-_>=0)return Tf.subVectors(r,s),o=(u-f)/(u-f+(d-_)),t.copy(s).addScaledVector(Tf,o);const g=1/(m+x+h);return a=x*g,o=h*g,t.copy(n).addScaledVector(Is,a).addScaledVector(Ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Es{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xr),ca.subVectors(this.max,xr),Ns.subVectors(e.a,xr),Us.subVectors(e.b,xr),Fs.subVectors(e.c,xr),!il(w0,Ns,Us,Fs,ca)))return!1;Zi.subVectors(Us,Ns),Ki.subVectors(Fs,Us),fs.subVectors(Ns,Fs);let t=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-fs.z,fs.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,fs.z,0,-fs.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-fs.y,fs.x,0];return il(t,Ns,Us,Fs,ca)?(fa.crossVectors(Zi,Ki),t=[fa.x,fa.y,fa.z],il(t,Ns,Us,Fs,ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const bi=[new U,new U,new U,new U,new U,new U,new U,new U],Kn=new U,la=new Es,Ns=new U,Us=new U,Fs=new U,Zi=new U,Ki=new U,fs=new U,xr=new U,ca=new U,fa=new U,us=new U,w0=[1,0,0,0,1,0,0,0,1];function il(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);const o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),f=n.dot(us);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const Zt=new U,ua=new he;let T0=0;class ni extends ys{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?yo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):oh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):lh(e,this.array)}}class uh extends ni{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class hh extends ni{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class St extends ni{constructor(e,t,n){super(new Float32Array(e),t,n)}}const A0=new Es,vr=new U,sl=new U;class ta{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):A0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);const t=vr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(sl)),this.expandByPoint(vr.copy(e.center).sub(sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let R0=0;const Bn=new At,rl=new En,Os=new U,Pn=new Es,Mr=new Es,li=new U,ha=new U,da=new U;class on extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a0(e)?hh:uh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return rl.lookAt(e),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ha.addVectors(this.boundingBox.min,Pn.min),da.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(ha),this.boundingBox.expandByPoint(da)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ta);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(ha.addVectors(Pn.min,Mr.min),da.addVectors(Pn.max,Mr.max),Pn.expandByPoint(ha),Pn.expandByPoint(da)):(Pn.expandByPoint(Mr.min),Pn.expandByPoint(Mr.max))}Pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(li));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)li.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(e,c),li.add(Os)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;const f=new U,u=new U,h=new U,d=new he,_=new he,x=new he,m=new U,g=new U;function y(P,T,L){c[P]=c[T]=c[L]=1,f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,L),d.fromBufferAttribute(r,P),_.fromBufferAttribute(r,T),x.fromBufferAttribute(r,L),u.sub(f),h.sub(f),_.sub(d),x.sub(d);const I=1/(_.x*x.y-x.x*_.y);isFinite(I)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(h,-_.y).multiplyScalar(I),g.copy(h).multiplyScalar(_.x).addScaledVector(u,-x.x).multiplyScalar(I),o[P].add(m),o[T].add(m),o[L].add(m),l[P].add(g),l[T].add(g),l[L].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let P=0,T=R.length;P<T;++P){const L=R[P],I=L.start,D=L.count;for(let O=I,k=Math.min(e.count,I+D);O<k;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const M=new U,E=new U,S=new U,p=new U;function b(P){S.fromBufferAttribute(s,P),p.copy(S);const T=o[P];M.copy(T),M.sub(S.multiplyScalar(S.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),E.crossVectors(p,T);const I=E.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,I)}for(let P=0,T=n.count;P<T;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ni(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,f=new U,u=new U;if(e)for(let h=0,d=e.count;h<d;h+=3){const _=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f);let d=0,_=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let g=0;g<f;g++)h[_++]=c[d++]}return new ni(h,f,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){const h=c[f],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){const d=c[u];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class C0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Af(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Af(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Af(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const vn=new U;class fo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?yo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ni(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):oh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):lh(e,this.data.array)}}const al=new U,P0=new U,L0=new tt;class Pi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=al.subVectors(n,t).cross(P0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(al),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||L0.getNormalMatrix(e),s=this.coplanarPoint(al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let I0=0;class ws extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Nr,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gu,this.blendDst=Hu,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class fr extends ws{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let zs;const Sr=new U,Bs=new U,ks=new U,Gs=new he,yr=new he,dh=new At,pa=new U,br=new U,ma=new U,Rf=new he,ol=new he,Cf=new he;class ur extends En{constructor(e=new fr){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new on;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new C0(t,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new fo(n,3,0,!1)),zs.setAttribute("uv",new fo(n,2,3,!1))}this.geometry=zs,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),dh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-ks.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ga(pa.set(-.5,-.5,0),ks,a,Bs,s,r),ga(br.set(.5,-.5,0),ks,a,Bs,s,r),ga(ma.set(.5,.5,0),ks,a,Bs,s,r),Rf.set(0,0),ol.set(1,0),Cf.set(1,1);let o=e.ray.intersectTriangle(pa,br,ma,!1,Sr);if(o===null&&(ga(br.set(-.5,.5,0),ks,a,Bs,s,r),ol.set(0,1),o=e.ray.intersectTriangle(pa,ma,br,!1,Sr),o===null))return;const l=e.ray.origin.distanceTo(Sr);l<e.near||l>e.far||t.push({distance:l,point:Sr.clone(),uv:Ni.getInterpolation(Sr,pa,br,ma,Rf,ol,Cf,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function ga(i,e,t,n,s,r){Gs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(yr.x=r*Gs.x-s*Gs.y,yr.y=s*Gs.x+r*Gs.y):yr.copy(Gs),i.copy(e),i.x+=yr.x,i.y+=yr.y,i.applyMatrix4(dh)}const Ei=new U,ll=new U,_a=new U,xa=new U;class ph{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ll.copy(e).add(t).multiplyScalar(.5),_a.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(ll);const r=e.distanceTo(t)*.5,a=-this.direction.dot(_a),o=xa.dot(this.direction),l=-xa.dot(_a),c=xa.lengthSq(),f=Math.abs(1-a*a);let u,h,d,_;if(f>0)if(u=a*l-o,h=a*o-l,_=r*f,u>=0)if(h>=-_)if(h<=_){const x=1/f;u*=x,h*=x,d=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h<=-_?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=_?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ll).addScaledVector(_a,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);const n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=e.x-a.x,h=e.y-a.y,d=e.z-a.z,_=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,y=n.y-a.y,R=n.z-a.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(f);let p,b,P,T,L,I,D,O,k,j,G,se;if(M>=E&&M>=S?(P=l,I=u,k=_,se=g,l>=0?(p=c,b=f,T=h,L=d,D=x,O=m,j=y,G=R):(p=f,b=c,T=d,L=h,D=m,O=x,j=R,G=y)):E>=S?(P=c,I=h,k=x,se=y,c>=0?(p=f,b=l,T=d,L=u,D=m,O=_,j=R,G=g):(p=l,b=f,T=u,L=d,D=_,O=m,j=g,G=R)):(P=f,I=d,k=m,se=R,f>=0?(p=l,b=c,T=u,L=h,D=_,O=x,j=g,G=y):(p=c,b=l,T=h,L=u,D=x,O=_,j=y,G=g)),P===0)return null;const $=p/P,re=b/P,me=1/P,Ce=T-$*I,Qe=L-re*I,te=D-$*k,ve=O-re*k,Le=j-$*se,He=G-re*se,be=Le*ve-He*te,Ve=Ce*He-Qe*Le,Pt=te*Qe-ve*Ce;if(s){if(be<0||Ve<0||Pt<0)return null}else if((be<0||Ve<0||Pt<0)&&(be>0||Ve>0||Pt>0))return null;const $e=be+Ve+Pt;if($e===0)return null;const it=me*(be*I+Ve*k+Pt*se);return($e>0?it<0:it>0)?null:this.at(it/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ri extends ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pf=new At,hs=new ph,va=new ta,Lf=new U,Ma=new U,Sa=new U,ya=new U,If=new U,Df=new U,Nf=new U,ba=new he,Ea=new he,wa=new he,cl=new Ft,Ta=new Ft,Uf=new U,Aa=new U;class Et extends En{constructor(e=new on,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){Ta.setScalar(0);for(let c=0,f=a.length;c<f;c++){const u=l[c];u!==0&&(cl.fromBufferAttribute(a[c],t),o?Ta.addScaledVector(cl,u):Ta.addScaledVector(cl.sub(n),u))}n.add(Ta)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(va.containsPoint(hs.origin)===!1&&(hs.intersectSphere(va,Lf)===null||hs.origin.distanceToSquared(Lf)>(e.far-e.near)**2))&&(Pf.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const m=h[_],g=a[m.materialIndex],y=Math.max(m.start,d.start),R=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,E=R;M<E;M+=3){const S=o.getX(M),p=o.getX(M+1),b=o.getX(M+2);s=Ra(this,g,e,n,c,f,u,S,p,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=_,g=x;m<g;m+=3){const y=o.getX(m),R=o.getX(m+1),M=o.getX(m+2);s=Ra(this,a,e,n,c,f,u,y,R,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const m=h[_],g=a[m.materialIndex],y=Math.max(m.start,d.start),R=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,E=R;M<E;M+=3){const S=M,p=M+1,b=M+2;s=Ra(this,g,e,n,c,f,u,S,p,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=_,g=x;m<g;m+=3){const y=m,R=m+1,M=m+2;s=Ra(this,a,e,n,c,f,u,y,R,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function D0(i,e,t,n,s,r,a,o){let l;if(e.side===bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ms,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:i}}function Ra(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ma),i.getVertexAttribute("position",l,Sa),i.getVertexAttribute("position",c,ya);const f=D0(i,e,t,n,Ma,Sa,ya,Uf);if(f){const u=new U;Ni.getBarycoord(Uf,Ma,Sa,ya,u),s&&(i.getVertexAttribute("uv",o,ba),i.getVertexAttribute("uv",l,Ea),i.getVertexAttribute("uv",c,wa),f.uv=new he().addScaledVector(ba,u.x).addScaledVector(Ea,u.y).addScaledVector(wa,u.z)),r&&(i.getVertexAttribute("uv1",o,ba),i.getVertexAttribute("uv1",l,Ea),i.getVertexAttribute("uv1",c,wa),f.uv1=new he().addScaledVector(ba,u.x).addScaledVector(Ea,u.y).addScaledVector(wa,u.z)),a&&(i.getVertexAttribute("normal",o,If),i.getVertexAttribute("normal",l,Df),i.getVertexAttribute("normal",c,Nf),f.normal=new U().addScaledVector(If,u.x).addScaledVector(Df,u.y).addScaledVector(Nf,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new U,materialIndex:0};Ni.getNormal(Ma,Sa,ya,h.normal),f.face=h,f.barycoord=u}return f}class mh extends gn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Wt,f=Wt,u,h){super(null,a,o,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ff extends ni{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hs=new At,Of=new At,Ca=[],zf=new Es,N0=new At,Er=new Et,wr=new ta;class U0 extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ff(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),zf.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(zf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ta),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),wr.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),e.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),Of.multiplyMatrices(n,Hs),Er.matrixWorld=Of,Er.raycast(e,Ca);for(let a=0,o=Ca.length;a<o;a++){const l=Ca[a];l.instanceId=r,l.object=this,t.push(l)}Ca.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ff(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mh(new Float32Array(s*this.count),s,this.count,Ec,Nn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const ds=new ta,F0=new he(.5,.5),Pa=new U;class Yr{constructor(e=new Pi,t=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],d=r[7],_=r[8],x=r[9],m=r[10],g=r[11],y=r[12],R=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,d-f,g-_,E-y).normalize(),s[1].setComponents(c+a,d+f,g+_,E+y).normalize(),s[2].setComponents(c+o,d+u,g+x,E+R).normalize(),s[3].setComponents(c-o,d-u,g-x,E-R).normalize(),n)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,d-h,g-m,E-M).normalize();else if(s[4].setComponents(c-l,d-h,g-m,E-M).normalize(),t===ti)s[5].setComponents(c+l,d+h,g+m,E+M).normalize();else if(t===qr)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);const t=F0.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Pa.x=s.normal.x>0?e.max.x:e.min.x,Pa.y=s.normal.y>0?e.max.y:e.min.y,Pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bf=new At;class Lc{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Bf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yr),n[s].setFromProjectionMatrix(Bf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Yr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Lc().copy(this)}}class gh extends gn{constructor(e=[],t=ts,n,s,r,a,o,l,c,f){super(e,t,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _h extends gn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nr extends gn{constructor(e,t,n=mi,s,r,a,o=Wt,l=Wt,c,f=Hi,u=1){if(f!==Hi&&f!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class xh extends nr{constructor(e,t=mi,n=ts,s,r,a=Wt,o=Wt,l,c=Hi){const f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vh extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ts extends on{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],f=[],u=[];let h=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(u,2));function _(x,m,g,y,R,M,E,S,p,b,P){const T=M/p,L=E/b,I=M/2,D=E/2,O=S/2,k=p+1,j=b+1;let G=0,se=0;const $=new U;for(let re=0;re<j;re++){const me=re*L-D;for(let Ce=0;Ce<k;Ce++){const Qe=Ce*T-I;$[x]=Qe*y,$[m]=me*R,$[g]=O,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[g]=S>0?1:-1,f.push($.x,$.y,$.z),u.push(Ce/p),u.push(1-re/b),G+=1}}for(let re=0;re<b;re++)for(let me=0;me<p;me++){const Ce=h+me+k*re,Qe=h+me+k*(re+1),te=h+(me+1)+k*(re+1),ve=h+(me+1)+k*re;l.push(Ce,Qe,ve),l.push(Qe,te,ve),se+=6}o.addGroup(d,se,P),d+=se,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ts(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Jr extends on{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],f=t/2,u=Math.PI/2*e,h=t,d=2*u+h,_=n*2+r,x=s+1,m=new U,g=new U;for(let y=0;y<=_;y++){let R=0,M=0,E=0,S=0;if(y<=n){const P=y/n,T=P*Math.PI/2;M=-f-e*Math.cos(T),E=e*Math.sin(T),S=-e*Math.cos(T),R=P*u}else if(y<=n+r){const P=(y-n)/r;M=-f+P*t,E=e,S=0,R=u+P*h}else{const P=(y-n-r)/n,T=P*Math.PI/2;M=f+e*Math.sin(T),E=e*Math.cos(T),S=e*Math.sin(T),R=u+h+P*u}const p=Math.max(0,Math.min(1,R/d));let b=0;y===0?b=-.5/s:y===_&&(b=.5/s);for(let P=0;P<=s;P++){const T=P/s,L=T*Math.PI*2,I=Math.sin(L),D=Math.cos(L);g.x=-E*D,g.y=M,g.z=E*I,o.push(g.x,g.y,g.z),m.set(-E*D,S,E*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+b,p)}if(y>0){const P=(y-1)*x;for(let T=0;T<s;T++){const L=P+T,I=P+T+1,D=y*x+T,O=y*x+T+1;a.push(L,I,D),a.push(I,O,D)}}}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ps extends on{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new U,f=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[h]/e+1)/2,f.y=(a[h+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Fn extends on{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],h=[],d=[];let _=0;const x=[],m=n/2;let g=0;y(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(d,2));function y(){const M=new U,E=new U;let S=0;const p=(t-e)/n;for(let b=0;b<=r;b++){const P=[],T=b/r,L=T*(t-e)+e;for(let I=0;I<=s;I++){const D=I/s,O=D*l+o,k=Math.sin(O),j=Math.cos(O);E.x=L*k,E.y=-T*n+m,E.z=L*j,u.push(E.x,E.y,E.z),M.set(k,p,j).normalize(),h.push(M.x,M.y,M.z),d.push(D,1-T),P.push(_++)}x.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){const T=x[P][b],L=x[P+1][b],I=x[P+1][b+1],D=x[P][b+1];(e>0||P!==0)&&(f.push(T,L,D),S+=3),(t>0||P!==r-1)&&(f.push(L,I,D),S+=3)}c.addGroup(g,S,0),g+=S}function R(M){const E=_,S=new he,p=new U;let b=0;const P=M===!0?e:t,T=M===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*T,0),h.push(0,T,0),d.push(.5,.5),_++;const L=_;for(let I=0;I<=s;I++){const O=I/s*l+o,k=Math.cos(O),j=Math.sin(O);p.x=P*j,p.y=m*T,p.z=P*k,u.push(p.x,p.y,p.z),h.push(0,T,0),S.x=k*.5+.5,S.y=j*.5*T+.5,d.push(S.x,S.y),_++}for(let I=0;I<s;I++){const D=E+I,O=L+I;M===!0?f.push(O,O+1,D):f.push(O+1,O,D),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ii extends Fn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ii(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bo extends on{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const R=new U,M=new U,E=new U;for(let S=0;S<t.length;S+=3)d(t[S+0],R),d(t[S+1],M),d(t[S+2],E),l(R,M,E,y)}function l(y,R,M,E){const S=E+1,p=[];for(let b=0;b<=S;b++){p[b]=[];const P=y.clone().lerp(M,b/S),T=R.clone().lerp(M,b/S),L=S-b;for(let I=0;I<=L;I++)I===0&&b===S?p[b][I]=P:p[b][I]=P.clone().lerp(T,I/L)}for(let b=0;b<S;b++)for(let P=0;P<2*(S-b)-1;P++){const T=Math.floor(P/2);P%2===0?(h(p[b][T+1]),h(p[b+1][T]),h(p[b][T])):(h(p[b][T+1]),h(p[b+1][T+1]),h(p[b+1][T]))}}function c(y){const R=new U;for(let M=0;M<r.length;M+=3)R.x=r[M+0],R.y=r[M+1],R.z=r[M+2],R.normalize().multiplyScalar(y),r[M+0]=R.x,r[M+1]=R.y,r[M+2]=R.z}function f(){const y=new U;for(let R=0;R<r.length;R+=3){y.x=r[R+0],y.y=r[R+1],y.z=r[R+2];const M=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(M,1-E)}_(),u()}function u(){for(let y=0;y<a.length;y+=6){const R=a[y+0],M=a[y+2],E=a[y+4],S=Math.max(R,M,E),p=Math.min(R,M,E);S>.9&&p<.1&&(R<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,R){const M=y*3;R.x=e[M+0],R.y=e[M+1],R.z=e[M+2]}function _(){const y=new U,R=new U,M=new U,E=new U,S=new he,p=new he,b=new he;for(let P=0,T=0;P<r.length;P+=9,T+=6){y.set(r[P+0],r[P+1],r[P+2]),R.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),S.set(a[T+0],a[T+1]),p.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),E.copy(y).add(R).add(M).divideScalar(3);const L=m(E);x(S,T+0,y,L),x(p,T+2,R,L),x(b,T+4,M,L)}}function x(y,R,M,E){E<0&&y.x===1&&(a[R]=y.x-1),M.x===0&&M.z===0&&(a[R]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.vertices,e.indices,e.radius,e.detail)}}class Ic extends bo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ic(e.radius,e.detail)}}class xi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const f=n[s],h=n[s+1]-f,d=(a-f)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new he:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,s=[],r=[],a=[],o=new U,l=new At;for(let d=0;d<=e;d++){const _=d/e;s[d]=this.getTangentAt(_,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Dc extends xi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class O0 extends Dc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Nc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,u){let h=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+u)+(l-o)/u;h*=f,d*=f,s(a,o,h,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const kf=new U,Gf=new U,fl=new Nc,ul=new Nc,hl=new Nc;class uo extends xi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Gf.subVectors(s[0],s[1]).add(s[0]),c=Gf);const u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(kf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=kf),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);x<1e-4&&(x=1),_<1e-4&&(_=x),m<1e-4&&(m=x),fl.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,_,x,m),ul.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,_,x,m),hl.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,_,x,m)}else this.curveType==="catmullrom"&&(fl.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),ul.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),hl.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return n.set(fl.calc(l),ul.calc(l),hl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Hf(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function z0(i,e){const t=1-i;return t*t*e}function B0(i,e){return 2*(1-i)*i*e}function k0(i,e){return i*i*e}function Ur(i,e,t,n){return z0(i,e)+B0(i,t)+k0(i,n)}function G0(i,e){const t=1-i;return t*t*t*e}function H0(i,e){const t=1-i;return 3*t*t*i*e}function V0(i,e){return 3*(1-i)*i*i*e}function W0(i,e){return i*i*i*e}function Fr(i,e,t,n,s){return G0(i,e)+H0(i,t)+V0(i,n)+W0(i,s)}class Mh extends xi{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class X0 extends xi{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y),Fr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sh extends xi{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $0 extends xi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yh extends xi{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bh extends xi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y),Ur(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eh extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Hf(o,l.x,c.x,f.x,u.x),Hf(o,l.y,c.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var ho=Object.freeze({__proto__:null,ArcCurve:O0,CatmullRomCurve3:uo,CubicBezierCurve:Mh,CubicBezierCurve3:X0,EllipseCurve:Dc,LineCurve:Sh,LineCurve3:$0,QuadraticBezierCurve:yh,QuadraticBezierCurve3:bh,SplineCurve:Eh});class q0 extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ho[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ho[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Vf extends q0{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Sh(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new yh(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Mh(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Eh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Dc(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class wh extends Vf{constructor(e){super(e),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Vf().fromJSON(s))}return this}}function Y0(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Th(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=j0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let f=o,u=l;for(let h=t;h<s;h+=t){const d=i[h],_=i[h+1];d<o&&(o=d),_<l&&(l=_),d>f&&(f=d),_>u&&(u=_)}c=Math.max(f-o,u-l),c=c!==0?32767/c:0}return Zr(r,a,t,o,l,c,0),a}function Th(i,e,t,n,s){let r;if(s===fp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Wf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Wf(a/n|0,i[a],i[a+1],r);return r&&ir(r,r.next)&&(Qr(r),r=r.next),r}function xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ir(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&sp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Z0(i,n,s,r):J0(i)){e.push(l.i,i.i,c.i),Qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=K0(xs(i),e),Zr(i,e,t,n,s,r,2)):a===2&&Q0(i,e,t,n,s,r):Zr(xs(i),e,t,n,s,r,1);break}}}function J0(i){const e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,f=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c);let _=n.next;for(;_!==e;){if(_.x>=f&&_.x<=h&&_.y>=u&&_.y<=d&&Cr(s,o,r,l,a,c,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Z0(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Bt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,f=s.y,u=r.y,h=a.y,d=Math.min(o,l,c),_=Math.min(f,u,h),x=Math.max(o,l,c),m=Math.max(f,u,h),g=oc(d,_,e,t,n),y=oc(x,m,e,t,n);let R=i.prevZ,M=i.nextZ;for(;R&&R.z>=g&&M&&M.z<=y;){if(R.x>=d&&R.x<=x&&R.y>=_&&R.y<=m&&R!==s&&R!==a&&Cr(o,f,l,u,c,h,R.x,R.y)&&Bt(R.prev,R,R.next)>=0||(R=R.prevZ,M.x>=d&&M.x<=x&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&Cr(o,f,l,u,c,h,M.x,M.y)&&Bt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;R&&R.z>=g;){if(R.x>=d&&R.x<=x&&R.y>=_&&R.y<=m&&R!==s&&R!==a&&Cr(o,f,l,u,c,h,R.x,R.y)&&Bt(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&Cr(o,f,l,u,c,h,M.x,M.y)&&Bt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function K0(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ir(n,s)&&Rh(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),Qr(t),Qr(t.next),t=i=s),t=t.next}while(t!==i);return xs(t)}function Q0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&op(a,o)){let l=Ch(a,o);a=xs(a,a.next),l=xs(l,l.next),Zr(a,e,t,n,s,r,0),Zr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function j0(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Th(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ap(c))}s.sort(ep);for(let r=0;r<s.length;r++)t=tp(s[r],t);return t}function ep(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function tp(i,e){const t=np(i,e);if(!t)return e;const n=Ch(t,i);return xs(n,n.next),xs(t,t.next)}function np(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(ir(i,t))return t;do{if(ir(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let f=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ah(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(u<f||u===f&&(t.x>a.x||t.x===a.x&&ip(a,t)))&&(a=t,f=u)}t=t.next}while(t!==o);return a}function ip(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function sp(i,e,t,n){let s=i;do s.z===0&&(s.z=oc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rp(s)}function rp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function oc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ap(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ah(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Cr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ah(i,e,t,n,s,r,a,o)}function op(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lp(i,e)&&(Kr(i,e)&&Kr(e,i)&&cp(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||ir(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ir(i,e){return i.x===e.x&&i.y===e.y}function Rh(i,e,t,n){const s=Ia(Bt(i,e,t)),r=Ia(Bt(i,e,n)),a=Ia(Bt(t,n,i)),o=Ia(Bt(t,n,e));return!!(s!==r&&a!==o||s===0&&La(i,t,e)||r===0&&La(i,n,e)||a===0&&La(t,i,n)||o===0&&La(t,e,n))}function La(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ia(i){return i>0?1:i<0?-1:0}function lp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Rh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function cp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ch(i,e){const t=lc(i.i,i.x,i.y),n=lc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wf(i,e,t,n){const s=lc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class up{static triangulate(e,t,n=2){return Y0(e,t,n)}}class Ys{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ys.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Xf(e),$f(n,e);let a=e.length;t.forEach(Xf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,$f(n,t[l]);const o=up.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Xf(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $f(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Uc extends on{constructor(e=new wh([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:hp;let R,M=!1,E,S,p,b;if(g){R=g.getSpacedPoints(f),M=!0,h=!1;const ie=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(f,ie),S=new U,p=new U,b=new U}h||(m=0,d=0,_=0,x=0);const P=o.extractPoints(c);let T=P.shape;const L=P.holes;!Ys.isClockWise(T)&&(T=T.reverse());for(let ie=0,ge=L.length;ie<ge;ie++){const de=L[ie];Ys.isClockWise(de)&&(L[ie]=de.reverse())}function D(ie){const de=10000000000000001e-36;let Ie=ie[0];for(let xe=1;xe<=ie.length;xe++){const Ze=xe%ie.length,Oe=ie[Ze],st=Oe.x-Ie.x,gt=Oe.y-Ie.y,rt=st*st+gt*gt,z=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Ie.x),Math.abs(Ie.y)),Xt=de*z*z;if(rt<=Xt){ie.splice(Ze,1),xe--;continue}Ie=Oe}}D(T),L.forEach(D);const O=L.length,k=T;for(let ie=0;ie<O;ie++){const ge=L[ie];T=T.concat(ge)}function j(ie,ge,de){return ge||yt("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ge,de)}const G=T.length;function se(ie,ge,de){let Ie,xe,Ze;const Oe=ie.x-ge.x,st=ie.y-ge.y,gt=de.x-ie.x,rt=de.y-ie.y,z=Oe*Oe+st*st,Xt=Oe*rt-st*gt;if(Math.abs(Xt)>Number.EPSILON){const ct=Math.sqrt(z),Tt=Math.sqrt(gt*gt+rt*rt),_e=ge.x-st/ct,Nt=ge.y+Oe/ct,qe=de.x-rt/Tt,Z=de.y+gt/Tt,w=((qe-_e)*rt-(Z-Nt)*gt)/(Oe*rt-st*gt);Ie=_e+Oe*w-ie.x,xe=Nt+st*w-ie.y;const v=Ie*Ie+xe*xe;if(v<=2)return new he(Ie,xe);Ze=Math.sqrt(v/2)}else{let ct=!1;Oe>Number.EPSILON?gt>Number.EPSILON&&(ct=!0):Oe<-Number.EPSILON?gt<-Number.EPSILON&&(ct=!0):Math.sign(st)===Math.sign(rt)&&(ct=!0),ct?(Ie=-st,xe=Oe,Ze=Math.sqrt(z)):(Ie=Oe,xe=st,Ze=Math.sqrt(z/2))}return new he(Ie/Ze,xe/Ze)}const $=[];for(let ie=0,ge=k.length,de=ge-1,Ie=ie+1;ie<ge;ie++,de++,Ie++)de===ge&&(de=0),Ie===ge&&(Ie=0),$[ie]=se(k[ie],k[de],k[Ie]);const re=[];let me,Ce=$.concat();for(let ie=0,ge=O;ie<ge;ie++){const de=L[ie];me=[];for(let Ie=0,xe=de.length,Ze=xe-1,Oe=Ie+1;Ie<xe;Ie++,Ze++,Oe++)Ze===xe&&(Ze=0),Oe===xe&&(Oe=0),me[Ie]=se(de[Ie],de[Ze],de[Oe]);re.push(me),Ce=Ce.concat(me)}let Qe;if(m===0)Qe=Ys.triangulateShape(k,L);else{const ie=[],ge=[];for(let de=0;de<m;de++){const Ie=de/m,xe=d*Math.cos(Ie*Math.PI/2),Ze=_*Math.sin(Ie*Math.PI/2)+x;for(let Oe=0,st=k.length;Oe<st;Oe++){const gt=j(k[Oe],$[Oe],Ze);Ve(gt.x,gt.y,-xe),Ie===0&&ie.push(gt)}for(let Oe=0,st=O;Oe<st;Oe++){const gt=L[Oe];me=re[Oe];const rt=[];for(let z=0,Xt=gt.length;z<Xt;z++){const ct=j(gt[z],me[z],Ze);Ve(ct.x,ct.y,-xe),Ie===0&&rt.push(ct)}Ie===0&&ge.push(rt)}}Qe=Ys.triangulateShape(ie,ge)}const te=Qe.length,ve=_+x;for(let ie=0;ie<G;ie++){const ge=h?j(T[ie],Ce[ie],ve):T[ie];M?(p.copy(E.normals[0]).multiplyScalar(ge.x),S.copy(E.binormals[0]).multiplyScalar(ge.y),b.copy(R[0]).add(p).add(S),Ve(b.x,b.y,b.z)):Ve(ge.x,ge.y,0)}for(let ie=1;ie<=f;ie++)for(let ge=0;ge<G;ge++){const de=h?j(T[ge],Ce[ge],ve):T[ge];M?(p.copy(E.normals[ie]).multiplyScalar(de.x),S.copy(E.binormals[ie]).multiplyScalar(de.y),b.copy(R[ie]).add(p).add(S),Ve(b.x,b.y,b.z)):Ve(de.x,de.y,u/f*ie)}for(let ie=m-1;ie>=0;ie--){const ge=ie/m,de=d*Math.cos(ge*Math.PI/2),Ie=_*Math.sin(ge*Math.PI/2)+x;for(let xe=0,Ze=k.length;xe<Ze;xe++){const Oe=j(k[xe],$[xe],Ie);Ve(Oe.x,Oe.y,u+de)}for(let xe=0,Ze=L.length;xe<Ze;xe++){const Oe=L[xe];me=re[xe];for(let st=0,gt=Oe.length;st<gt;st++){const rt=j(Oe[st],me[st],Ie);M?Ve(rt.x,rt.y+R[f-1].y,R[f-1].x+de):Ve(rt.x,rt.y,u+de)}}}Le(),He();function Le(){const ie=s.length/3;if(h){let ge=0,de=G*ge;for(let Ie=0;Ie<te;Ie++){const xe=Qe[Ie];Pt(xe[2]+de,xe[1]+de,xe[0]+de)}ge=f+m*2,de=G*ge;for(let Ie=0;Ie<te;Ie++){const xe=Qe[Ie];Pt(xe[0]+de,xe[1]+de,xe[2]+de)}}else{for(let ge=0;ge<te;ge++){const de=Qe[ge];Pt(de[2],de[1],de[0])}for(let ge=0;ge<te;ge++){const de=Qe[ge];Pt(de[0]+G*f,de[1]+G*f,de[2]+G*f)}}n.addGroup(ie,s.length/3-ie,0)}function He(){const ie=s.length/3;let ge=0;be(k,ge),ge+=k.length;for(let de=0,Ie=L.length;de<Ie;de++){const xe=L[de];be(xe,ge),ge+=xe.length}n.addGroup(ie,s.length/3-ie,1)}function be(ie,ge){let de=ie.length;for(;--de>=0;){const Ie=de;let xe=de-1;xe<0&&(xe=ie.length-1);for(let Ze=0,Oe=f+m*2;Ze<Oe;Ze++){const st=G*Ze,gt=G*(Ze+1),rt=ge+Ie+st,z=ge+xe+st,Xt=ge+xe+gt,ct=ge+Ie+gt;$e(rt,z,Xt,ct)}}}function Ve(ie,ge,de){l.push(ie),l.push(ge),l.push(de)}function Pt(ie,ge,de){it(ie),it(ge),it(de);const Ie=s.length/3,xe=y.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);_t(xe[0]),_t(xe[1]),_t(xe[2])}function $e(ie,ge,de,Ie){it(ie),it(ge),it(Ie),it(ge),it(de),it(Ie);const xe=s.length/3,Ze=y.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);_t(Ze[0]),_t(Ze[1]),_t(Ze[3]),_t(Ze[1]),_t(Ze[2]),_t(Ze[3])}function it(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function _t(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ho[s.type]().fromJSON(s)),new Uc(n,e.options)}}const hp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],f=e[s*3+1];return[new he(r,a),new he(o,l),new he(c,f)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],u=e[n*3+2],h=e[s*3],d=e[s*3+1],_=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-u),new he(h,1-_),new he(x,1-g)]:[new he(o,1-l),new he(f,1-u),new he(d,1-_),new he(m,1-g)]}};function dp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Fc extends bo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fc(e.radius,e.detail)}}class hr extends on{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,u=e/o,h=t/l,d=[],_=[],x=[],m=[];for(let g=0;g<f;g++){const y=g*h-a;for(let R=0;R<c;R++){const M=R*u-r;_.push(M,-y,0),x.push(0,0,1),m.push(R/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){const R=y+c*g,M=y+c*(g+1),E=y+1+c*(g+1),S=y+1+c*g;d.push(R,M,S),d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new St(_,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Eo extends on{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],f=[];let u=e;const h=(t-e)/s,d=new U,_=new he;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/t+1)/2,_.y=(d.y/t+1)/2,f.push(_.x,_.y)}u+=h}for(let x=0;x<s;x++){const m=x*(n+1);for(let g=0;g<n;g++){const y=g+m,R=y,M=y+n+1,E=y+n+2,S=y+1;o.push(R,M,S),o.push(M,E,S)}}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class an extends on{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const f=[],u=new U,h=new U,d=[],_=[],x=[],m=[];for(let g=0;g<=n;g++){const y=[],R=g/n,M=a+R*o,E=e*Math.cos(M),S=Math.sqrt(e*e-E*E);let p=0;g===0&&a===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let b=0;b<=t;b++){const P=b/t,T=s+P*r;u.x=-S*Math.cos(T),u.y=E,u.z=S*Math.sin(T),_.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(P+p,1-R),y.push(c++)}f.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){const R=f[g][y+1],M=f[g][y],E=f[g+1][y],S=f[g+1][y+1];(g!==0||a>0)&&d.push(R,M,S),(g!==n-1||l<Math.PI)&&d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new St(_,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ns extends on{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],f=[],u=[],h=new U,d=new U,_=new U;for(let x=0;x<=n;x++){const m=a+x/n*o;for(let g=0;g<=s;g++){const y=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),_.subVectors(d,h).normalize(),f.push(_.x,_.y,_.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){const g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,R=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(g,y,M),l.push(y,R,M)}this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Oc extends on{constructor(e=new bh(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new he;let f=new U;const u=[],h=[],d=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(d,2));function x(){for(let R=0;R<t;R++)m(R);m(r===!1?t:0),y(),g()}function m(R){f=e.getPointAt(R/t,f);const M=a.normals[R],E=a.binormals[R];for(let S=0;S<=s;S++){const p=S/s*Math.PI*2,b=Math.sin(p),P=-Math.cos(p);l.x=P*M.x+b*E.x,l.y=P*M.y+b*E.y,l.z=P*M.z+b*E.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let R=1;R<=t;R++)for(let M=1;M<=s;M++){const E=(s+1)*(R-1)+(M-1),S=(s+1)*R+(M-1),p=(s+1)*R+M,b=(s+1)*(R-1)+M;_.push(E,S,b),_.push(S,p,b)}}function y(){for(let R=0;R<=t;R++)for(let M=0;M<=s;M++)c.x=R/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Oc(new ho[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function sr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(qf(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(qf(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){const e={};for(let t=0;t<i.length;t++){const n=sr(i[t]);for(const s in n)e[s]=n[s]}return e}function qf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ph(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const mp={clone:sr,merge:Mn};var gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class is extends ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new At().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class xp extends is{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ui extends ws{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vp extends ws{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ye(16777215),this.specular=new Ye(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=vc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mp extends ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sp extends ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Lh extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class yp extends Lh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const dl=new At,Yf=new U,Jf=new U;class bp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yf),Jf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===qr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Da=new U,Na=new bs,ci=new U;class Ih extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Da,Na,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Da,Na,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Qi=new U,Zf=new he,Kf=new he;class jn extends Ih{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rc*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Zf,Kf),t.subVectors(Kf,Zf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Dh extends Ih{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ep extends bp{constructor(){super(new Dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qf extends Lh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Ep}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Vs=-90,Ws=1;class zc extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jn(Vs,Ws,e,t);s.layers=this.layers,this.add(s);const r=new jn(Vs,Ws,e,t);r.layers=this.layers,this.add(r);const a=new jn(Vs,Ws,e,t);a.layers=this.layers,this.add(a);const o=new jn(Vs,Ws,e,t);o.layers=this.layers,this.add(o);const l=new jn(Vs,Ws,e,t);l.layers=this.layers,this.add(l);const c=new jn(Vs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class wp extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const jf=new At;class Tp{constructor(e,t,n=0,s=1/0){this.ray=new ph(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Cc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):yt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jf),this}intersectObject(e,t=!0,n=[]){return cc(e,this,n,t),n.sort(eu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)cc(e[s],this,n,t);return n.sort(eu),n}}function eu(i,e){return i.distance-e.distance}function cc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)cc(r[a],e,t,!0)}}function tu(i,e,t,n){const s=Ap(n);switch(t){case eh:return i*e;case Ec:return i*e/s.components*s.byteLength;case wc:return i*e/s.components*s.byteLength;case _s:return i*e*2/s.components*s.byteLength;case Tc:return i*e*2/s.components*s.byteLength;case th:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case Ac:return i*e*4/s.components*s.byteLength;case $a:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ya:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Il:return Math.max(i,16)*Math.max(e,8)/4;case Cl:case Ll:return Math.max(i,8)*Math.max(e,8)/2;case Dl:case Nl:case Fl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ul:case io:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jl:case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case so:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ap(i){switch(i){case Dn:case Zu:return{byteLength:1,components:1};case $r:case Ku:case gi:return{byteLength:2,components:1};case yc:case bc:return{byteLength:2,components:4};case mi:case Sc:case Nn:return{byteLength:4,components:1};case Qu:case ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xc}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xc);function Nh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rp(i){const e=new WeakMap;function t(l,c){const f=l.array,u=l.usage,h=f.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,f,u),l.onUploadCallback();let _;if(f instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)_=i.HALF_FLOAT;else if(f instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=i.SHORT;else if(f instanceof Uint32Array)_=i.UNSIGNED_INT;else if(f instanceof Int32Array)_=i.INT;else if(f instanceof Int8Array)_=i.BYTE;else if(f instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){const u=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,u);else{h.sort(s);let d=0;for(let _=1;_<h.length;_++){const x=h[d],m=h[_];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let _=0,x=h.length;_<x;_++){const m=h[_];i.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Op=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#ifdef USE_BUMPMAP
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qp=`#define PI 3.141592653589793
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
} // validated`,jp=`vec3 transformedNormal = objectNormal;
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
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Mm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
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
#endif`,Tm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Am=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,Bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Km=`#ifdef USE_NORMALMAP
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
#endif`,Qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dg=`float getShadowMask() {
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Ug=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,$g=`#define MATCAP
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,Kg=`#define PHONG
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
}`,Qg=`#define STANDARD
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
}`,jg=`#define STANDARD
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
}`,e_=`#define TOON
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
}`,t_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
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
}`,a_=`uniform float rotation;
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
}`,o_=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Cp,alphahash_pars_fragment:Pp,alphamap_fragment:Lp,alphamap_pars_fragment:Ip,alphatest_fragment:Dp,alphatest_pars_fragment:Np,aomap_fragment:Up,aomap_pars_fragment:Fp,batching_pars_vertex:Op,batching_vertex:zp,begin_vertex:Bp,beginnormal_vertex:kp,bsdfs:Gp,iridescence_fragment:Hp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Wp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:qp,color_fragment:Yp,color_pars_fragment:Jp,color_pars_vertex:Zp,color_vertex:Kp,common:Qp,defaultnormal_vertex:jp,displacementmap_pars_vertex:em,displacementmap_vertex:tm,emissivemap_fragment:nm,emissivemap_pars_fragment:im,colorspace_fragment:sm,colorspace_pars_fragment:rm,envmap_fragment:am,envmap_common_pars_fragment:om,envmap_pars_fragment:lm,envmap_pars_vertex:cm,envmap_physical_pars_fragment:Mm,envmap_vertex:fm,fog_vertex:um,fog_pars_vertex:hm,fog_fragment:dm,fog_pars_fragment:pm,gradientmap_pars_fragment:mm,lightmap_pars_fragment:gm,lights_lambert_fragment:_m,lights_lambert_pars_fragment:xm,lights_pars_begin:vm,lights_toon_fragment:Sm,lights_toon_pars_fragment:ym,lights_phong_fragment:bm,lights_phong_pars_fragment:Em,lights_physical_fragment:wm,lights_physical_pars_fragment:Tm,lights_fragment_begin:Am,lights_fragment_maps:Rm,lights_fragment_end:Cm,lightprobes_pars_fragment:Pm,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Im,logdepthbuf_pars_vertex:Dm,logdepthbuf_vertex:Nm,map_fragment:Um,map_pars_fragment:Fm,map_particle_fragment:Om,map_particle_pars_fragment:zm,metalnessmap_fragment:Bm,metalnessmap_pars_fragment:km,morphinstance_vertex:Gm,morphcolor_vertex:Hm,morphnormal_vertex:Vm,morphtarget_pars_vertex:Wm,morphtarget_vertex:Xm,normal_fragment_begin:$m,normal_fragment_maps:qm,normal_pars_fragment:Ym,normal_pars_vertex:Jm,normal_vertex:Zm,normalmap_pars_fragment:Km,clearcoat_normal_fragment_begin:Qm,clearcoat_normal_fragment_maps:jm,clearcoat_pars_fragment:eg,iridescence_pars_fragment:tg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:sg,project_vertex:rg,dithering_fragment:ag,dithering_pars_fragment:og,roughnessmap_fragment:lg,roughnessmap_pars_fragment:cg,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:ug,shadowmap_vertex:hg,shadowmask_pars_fragment:dg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:_g,specularmap_fragment:xg,specularmap_pars_fragment:vg,tonemapping_fragment:Mg,tonemapping_pars_fragment:Sg,transmission_fragment:yg,transmission_pars_fragment:bg,uv_pars_fragment:Eg,uv_pars_vertex:wg,uv_vertex:Tg,worldpos_vertex:Ag,background_vert:Rg,background_frag:Cg,backgroundCube_vert:Pg,backgroundCube_frag:Lg,cube_vert:Ig,cube_frag:Dg,depth_vert:Ng,depth_frag:Ug,distance_vert:Fg,distance_frag:Og,equirect_vert:zg,equirect_frag:Bg,linedashed_vert:kg,linedashed_frag:Gg,meshbasic_vert:Hg,meshbasic_frag:Vg,meshlambert_vert:Wg,meshlambert_frag:Xg,meshmatcap_vert:$g,meshmatcap_frag:qg,meshnormal_vert:Yg,meshnormal_frag:Jg,meshphong_vert:Zg,meshphong_frag:Kg,meshphysical_vert:Qg,meshphysical_frag:jg,meshtoon_vert:e_,meshtoon_frag:t_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:a_,sprite_frag:o_};class Bc extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ts(5,5,5),r=new is({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Qs});r.uniforms.tEquirect.value=t;const a=new Et(s,r),o=t.minFilter;return t.minFilter===er&&(t.minFilter=Tn),new zc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Uh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zc(1,10,null),this._boxMesh=new Et(new Ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ts||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function po(i,e,t){return new Bc(i,{minFilter:er,generateMipmaps:e,type:gi,colorSpace:ao,depthBuffer:t})}function dr(i,e,t){return new is({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:bn,blending:Qs,depthTest:!1,depthWrite:!1})}function nu(i){return dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function iu(i){return dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const l_=256,su=256,c_=512;class f_{constructor(e){this._cubeMapGenerator=new Uh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ac(6/r),16),l_),o=Math.min(2*a,su),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=po(a,!1,!1),n.texture.minFilter=Tn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=u_());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===ts||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ac(s),su),c_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=po(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function u_(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Re={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ui={basic:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Mn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Mn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Mn([Re.points,Re.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Mn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Mn([Re.common,Re.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Mn([Re.sprite,Re.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Mn([Re.common,Re.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Mn([Re.lights,Re.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};ui.physical={uniforms:Mn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Ua={r:0,b:0,g:0},h_=new At,Fh=new tt;Fh.set(-1,0,0,0,1,0,0,0,1);function d_(i,e,t,n,s,r){const a=new Ye(0);let o=s===!0?0:1,l,c,f=null,u=0,h=null,d=new WeakMap,_=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){const p=S.mapping;(p===ts||p===gs||p===Wa||p===Xa)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=e.get(S)}return S}function m(E){const S=E.background;let p=d.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(E,p));const b=E.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==b){const P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;_===null&&(_=new f_(i)),p.renderTarget=_.fromTexture(S,b,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function g(E){let S=!1;const p=x(E);p===null?R(a,o):p&&p.isColor&&(R(p,1),S=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,S){const p=x(S);p&&p.isCubeTexture?(c===void 0&&(c=new Et(new Ts(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:sr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fh),c.material.toneMapped=Mt.getTransfer(p.colorSpace)!==Rt,(f!==p||u!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=p,u=p.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Et(new hr(2,2),new is({name:"BackgroundMaterial",uniforms:sr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(p.colorSpace)!==Rt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||u!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=p,u=p.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function R(E,S){E.getRGB(Ua,Ph(i)),t.buffers.color.setClear(Ua.r,Ua.g,Ua.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,R(a,o)},render:g,addToRenderList:y,dispose:M}}function p_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(L,I,D,O,k){let j=!1;const G=u(L,O,D,I);r!==G&&(r=G,c(r.object)),j=d(L,O,D,k),j&&_(L,O,D,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,M(L,I,D,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function u(L,I,D,O){const k=O.wireframe===!0;let j=n[I.id];j===void 0&&(j={},n[I.id]=j);const G=L.isInstancedMesh===!0?L.id:0;let se=j[G];se===void 0&&(se={},j[G]=se);let $=se[D.id];$===void 0&&($={},se[D.id]=$);let re=$[k];return re===void 0&&(re=h(l()),$[k]=re),re}function h(L){const I=[],D=[],O=[];for(let k=0;k<t;k++)I[k]=0,D[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:O,object:L,attributes:{},index:null}}function d(L,I,D,O){const k=r.attributes,j=I.attributes;let G=0;const se=D.getAttributes();for(const $ in se)if(se[$].location>=0){const me=k[$];let Ce=j[$];if(Ce===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Ce=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Ce=L.instanceColor)),me===void 0||me.attribute!==Ce||Ce&&me.data!==Ce.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function _(L,I,D,O){const k={},j=I.attributes;let G=0;const se=D.getAttributes();for(const $ in se)if(se[$].location>=0){let me=j[$];me===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(me=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(me=L.instanceColor));const Ce={};Ce.attribute=me,me&&me.data&&(Ce.data=me.data),k[$]=Ce,G++}r.attributes=k,r.attributesNum=G,r.index=O}function x(){const L=r.newAttributes;for(let I=0,D=L.length;I<D;I++)L[I]=0}function m(L){g(L,0)}function g(L,I){const D=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;D[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),k[L]!==I&&(i.vertexAttribDivisor(L,I),k[L]=I)}function y(){const L=r.newAttributes,I=r.enabledAttributes;for(let D=0,O=I.length;D<O;D++)I[D]!==L[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function R(L,I,D,O,k,j,G){G===!0?i.vertexAttribIPointer(L,I,D,k,j):i.vertexAttribPointer(L,I,D,O,k,j)}function M(L,I,D,O){x();const k=O.attributes,j=D.getAttributes(),G=I.defaultAttributeValues;for(const se in j){const $=j[se];if($.location>=0){let re=k[se];if(re===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&(re=L.instanceColor)),re!==void 0){const me=re.normalized,Ce=re.itemSize,Qe=e.get(re);if(Qe===void 0)continue;const te=Qe.buffer,ve=Qe.type,Le=Qe.bytesPerElement,He=ve===i.INT||ve===i.UNSIGNED_INT||re.gpuType===Sc;if(re.isInterleavedBufferAttribute){const be=re.data,Ve=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Pt=re.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let $e=0;$e<$.locationSize;$e++)g($.location+$e,be.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let $e=0;$e<$.locationSize;$e++)m($.location+$e);i.bindBuffer(i.ARRAY_BUFFER,te);for(let $e=0;$e<$.locationSize;$e++)R($.location+$e,Ce/$.locationSize,ve,me,Ve*Le,(Pt+Ce/$.locationSize*$e)*Le,He)}else{if(re.isInstancedBufferAttribute){for(let be=0;be<$.locationSize;be++)g($.location+be,re.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let be=0;be<$.locationSize;be++)m($.location+be);i.bindBuffer(i.ARRAY_BUFFER,te);for(let be=0;be<$.locationSize;be++)R($.location+be,Ce/$.locationSize,ve,me,Ce*Le,Ce/$.locationSize*be*Le,He)}}else if(G!==void 0){const me=G[se];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv($.location,me);break;case 3:i.vertexAttrib3fv($.location,me);break;case 4:i.vertexAttrib4fv($.location,me);break;default:i.vertexAttrib1fv($.location,me)}}}}y()}function E(){P();for(const L in n){const I=n[L];for(const D in I){const O=I[D];for(const k in O){const j=O[k];for(const G in j)f(j[G].object),delete j[G];delete O[k]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;const I=n[L.id];for(const D in I){const O=I[D];for(const k in O){const j=O[k];for(const G in j)f(j[G].object),delete j[G];delete O[k]}}delete n[L.id]}function p(L){for(const I in n){const D=n[I];for(const O in D){const k=D[O];if(k[L.id]===void 0)continue;const j=k[L.id];for(const G in j)f(j[G].object),delete j[G];delete k[L.id]}}}function b(L){for(const I in n){const D=n[I],O=L.isInstancedMesh===!0?L.id:0,k=D[O];if(k!==void 0){for(const j in k){const G=k[j];for(const se in G)f(G[se].object),delete G[se];delete k[j]}delete D[O],Object.keys(D).length===0&&delete n[I]}}}function P(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function m_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==hi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){const b=p===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Dn&&p!==Nn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(et("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:M,maxSamples:E,samples:S}}function __(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Pi,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){const _=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?f(null):c();else{const y=r?0:n,R=y*4;let M=g.clippingState||null;l.value=M,M=f(_,h,R,d);for(let E=0;E!==R;++E)M[E]=t[E];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,d,_){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,_!==!0||m===null){const g=d+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let R=0,M=d;R!==x;++R,M+=4)a.copy(u[R]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const ru=256,x_=3,v_=20,Oh=256,zh=16,M_=3,S_=new U,y_=new Ye;class mo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=S_}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(y_));const m=new zc(n,s,f);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=_,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ru,ac(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===gs?this._setSize(e.image.length===0?ru:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=po(e,!1,!1),n=Math.log2(e)-x_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=po(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b_(),this._integrationMaterial=E_());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zh);for(let a=0;a<=n;a++){const o=mo.lodToRoughness(a,n);if(a>n-M_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Oh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=w_());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function b_(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Oh}u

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
	`)}function E_(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zh}},`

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
	`)}function w_(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v_}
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
	`)}function T_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Wa||d===Xa)if(e.has(h)){const _=e.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const x=new Bc(_.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,_=d===Wa||d===Xa,x=d===ts||d===gs;if(_||x){let m=t.get(h);const g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new mo(i)),m=_?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const y=h.image;return _&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new mo(i)),m=_?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,d){return d===Wa?h.mapping=ts:d===Xa&&(h.mapping=gs),h}function l(h){let d=0;const _=6;for(let x=0;x<_;x++)h[x]!==void 0&&d++;return d===_}function c(h){const d=h.target;d.removeEventListener("dispose",c);const _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function f(h){const d=h.target;d.removeEventListener("dispose",f);const _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function A_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Oi("WebGLRenderer: "+n+" extension not supported."),s}}}function R_(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const x=r.get(_);x&&(e.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function f(_){const x=_.attributes;for(const m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(_){const x=_.index,m=_.attributes.position;let g=0;if(m===void 0)return;const y=x!==null?x.count:m.count-1,R=m.count>=65535?hh:uh,M=new R(Math.ceil(y/3)*6,1),E=M.array;if(x!==null){const p=x.array;g=x.version;for(let b=0,P=0;b<y;b+=3){const T=p[b+0],L=p[b+1],I=p[b+2];E[P++]=T,E[P++]=L,E[P++]=L,E[P++]=I,E[P++]=I,E[P++]=T}}else{g=m.version;for(let p=0,b=0;p<y;p+=3){const P=p+0,T=p+1,L=p+2;E[b++]=P,E[b++]=T,E[b++]=T,E[b++]=L,E[b++]=L,E[b++]=P}}M.version=g;const S=r.get(_);S&&e.remove(S),r.set(_,M)}function h(_){const x=r.get(_);if(x){const m=_.index;m!==null&&x.version<m.version&&u(_)}else u(_);return r.get(_)}function d(){for(const _ in s){const x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function C_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function c(u,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,u*a,d),t.update(h,n,d))}function f(u,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function P_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function L_(i,e,t){const n=new WeakMap,s=new Ft;function r(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let T=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",T)};var d=T;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],R=o.morphAttributes.color||[];let M=0;_===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let E=o.attributes.position.count*M,S=1;E>e.maxTextureSize&&(S=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const p=new Float32Array(E*S*4*u),b=new ch(p,E,S,u);b.type=Nn,b.needsUpdate=!0;const P=M*4;for(let L=0;L<u;L++){const I=g[L],D=y[L],O=R[L],k=E*S*4*L;for(let j=0;j<I.count;j++){const G=j*P;_===!0&&(s.fromBufferAttribute(I,j),p[k+G+0]=s.x,p[k+G+1]=s.y,p[k+G+2]=s.z,p[k+G+3]=0),x===!0&&(s.fromBufferAttribute(D,j),p[k+G+4]=s.x,p[k+G+5]=s.y,p[k+G+6]=s.z,p[k+G+7]=0),m===!0&&(s.fromBufferAttribute(O,j),p[k+G+8]=s.x,p[k+G+9]=s.y,p[k+G+10]=s.z,p[k+G+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:b,size:new he(E,S)},n.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function I_(i,e,t,n,s){let r=new WeakMap;function a(c){const f=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}const D_={[Vu]:"LINEAR_TONE_MAPPING",[Wu]:"REINHARD_TONE_MAPPING",[Xu]:"CINEON_TONE_MAPPING",[Mc]:"ACES_FILMIC_TONE_MAPPING",[qu]:"AGX_TONE_MAPPING",[Yu]:"NEUTRAL_TONE_MAPPING",[$u]:"CUSTOM_TONE_MAPPING"};function N_(i,e,t,n,s,r){const a=new di(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const f=new on;f.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new St([0,2,0,0,2,0],2));const u=new xp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Et(f,u),d=new Dh(-1,1,1,-1,0,1);let _=null,x=null,m=!1,g,y=null,R=[],M=!1,E=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let b=0;b<R.length;b++){const P=R[b];P.setSize&&P.setSize(S,p)}},this.setEffects=function(S){R=S,M=R.length>0&&R[0].isRenderPass===!0;const p=a.width,b=a.height;R.length>0&&o===null&&(o=new di(p,b,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new di(p,b,{type:gi,depthBuffer:!1,stencilBuffer:!1}));const P=s===!0&&R.some(T=>T.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new nr(p,b),r===!0&&(c.format=Di,c.type=tr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let T=0;T<R.length;T++){const L=R[T];L.setSize&&L.setSize(p,b),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,p){if(m||S.toneMapping===zi&&R.length===0)return!1;if(y=p,p!==null){const b=p.width,P=p.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=zi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;const p=performance.now(),b=(p-E)/1e3;E=p;let P=a,T=o;for(let L=0;L<R.length;L++){const I=R[L];I.enabled!==!1&&(I.render(S,T,P,b),I.needsSwap!==!1&&(P=T,T=T===o?l:o))}if(_!==S.outputColorSpace||x!==S.toneMapping){_=S.outputColorSpace,x=S.toneMapping,u.defines={},Mt.getTransfer(_)===Rt&&(u.defines.SRGB_TRANSFER="");const L=D_[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(y),S.render(h,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}const Bh=new gn,kh=new nr(1,1),Gh=new xh(1),Hh=new ch,Vh=new g0,Wh=new gh,au=[],ou=[],lu=new Float32Array(16),cu=new Float32Array(9),fu=new Float32Array(4);function pr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=au[s];if(r===void 0&&(r=new Float32Array(s),au[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wo(i,e){let t=ou[e];t===void 0&&(t=new Int32Array(e),ou[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function U_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function F_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function O_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function z_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function B_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;fu.set(n),i.uniformMatrix2fv(this.addr,!1,fu),sn(t,n)}}function k_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;cu.set(n),i.uniformMatrix3fv(this.addr,!1,cu),sn(t,n)}}function G_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;lu.set(n),i.uniformMatrix4fv(this.addr,!1,lu),sn(t,n)}}function H_(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function W_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function X_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function $_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function q_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Y_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function J_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function To(i){return i.version===0&&(i.compareFunction=sh,i.needsUpdate=!0),i}function Z_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=To(kh):r=Bh,t.setTexture2D(e||r,s)}function K_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vh,s)}function Q_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=To(Gh):r=Wh,t.setTextureCube(e||r,s)}function j_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hh,s)}function ex(i){switch(i){case 5126:return U_;case 35664:return F_;case 35665:return O_;case 35666:return z_;case 35674:return B_;case 35675:return k_;case 35676:return G_;case 5124:case 35670:return H_;case 35667:case 35671:return V_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return $_;case 36294:return q_;case 36295:return Y_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return j_}}function tx(i,e){i.uniform1fv(this.addr,e)}function nx(i,e){const t=pr(e,this.size,2);i.uniform2fv(this.addr,t)}function ix(i,e){const t=pr(e,this.size,3);i.uniform3fv(this.addr,t)}function sx(i,e){const t=pr(e,this.size,4);i.uniform4fv(this.addr,t)}function rx(i,e){const t=pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ax(i,e){const t=pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ox(i,e){const t=pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lx(i,e){i.uniform1iv(this.addr,e)}function cx(i,e){i.uniform2iv(this.addr,e)}function fx(i,e){i.uniform3iv(this.addr,e)}function ux(i,e){i.uniform4iv(this.addr,e)}function hx(i,e){i.uniform1uiv(this.addr,e)}function dx(i,e){i.uniform2uiv(this.addr,e)}function px(i,e){i.uniform3uiv(this.addr,e)}function mx(i,e){i.uniform4uiv(this.addr,e)}function gx(i,e,t){const n=this.cache,s=e.length,r=wo(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=To(kh):a=Bh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _x(i,e,t){const n=this.cache,s=e.length,r=wo(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vh,r[a])}function xx(i,e,t){const n=this.cache,s=e.length,r=wo(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=To(Gh):a=Wh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function vx(i,e,t){const n=this.cache,s=e.length,r=wo(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hh,r[a])}function Mx(i){switch(i){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return fx;case 35669:case 35673:return ux;case 5125:return hx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return vx}}class Sx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ex(t.type)}}class yx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mx(t.type)}}class bx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const pl=/(\w+)(\])?(\[|\.)?/g;function uu(i,e){i.seq.push(e),i.map[e.id]=e}function Ex(i,e,t){const n=i.name,s=n.length;for(pl.lastIndex=0;;){const r=pl.exec(n),a=pl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){uu(t,c===void 0?new Sx(o,i,e):new yx(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new bx(o),uu(t,u)),t=u}}}class Za{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ex(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function hu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const wx=37297;let Tx=0;function Ax(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const du=new tt;function Rx(i){Mt._getMatrix(du,Mt.workingColorSpace,i);const e=`mat3( ${du.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case oo:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ax(i.getShaderSource(e),o)}else return r}function Cx(i,e){const t=Rx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Px={[Vu]:"Linear",[Wu]:"Reinhard",[Xu]:"Cineon",[Mc]:"ACESFilmic",[qu]:"AgX",[Yu]:"Neutral",[$u]:"Custom"};function Lx(i,e){const t=Px[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fa=new U;function Ix(){Mt.getLuminanceCoefficients(Fa);const i=Fa.x.toFixed(4),e=Fa.y.toFixed(4),t=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function Nx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ux(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pr(i){return i!==""}function mu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(Fx,Ox)}function Ox(i,e){const t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fc(t)}const zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(i){return i.replace(zx,Bx)}function Bx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const kx={[Dr]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function Gx(i){return kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hx={[gs]:"ENVMAP_MODE_REFRACTION"};function Vx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Wx={[vc]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[Zd]:"ENVMAP_BLENDING_ADD"};function Xx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wx[i.combine]||"ENVMAP_BLENDING_NONE"}function $x(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Gx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Vx(t),u=Xx(t),h=Dx(t),d=Nx(r),_=s.createProgram();let x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pr).join(`
`),m.length>0&&(m+=`
`)):(x=[xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),m=[xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?ut.tonemapping_pars_fragment:"",t.toneMapping!==zi?Lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Cx("linearToOutputTexel",t.outputColorSpace),Ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=fc(a),a=mu(a,t),a=gu(a,t),o=fc(o),o=mu(o,t),o=gu(o,t),a=_u(a),o=_u(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+x+a,R=g+m+o,M=hu(s,s.VERTEX_SHADER,y),E=hu(s,s.FRAGMENT_SHADER,R);s.attachShader(_,M),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(T){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(E)||"",O=L.trim(),k=I.trim(),j=D.trim();let G=!0,se=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,E);else{const $=pu(s,M,"vertex"),re=pu(s,E,"fragment");yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+$+`
`+re)}else O!==""?et("WebGLProgram: Program Info Log:",O):(k===""||j==="")&&(se=!1);se&&(T.diagnostics={runnable:G,programLog:O,vertexShader:{log:k,prefix:x},fragmentShader:{log:j,prefix:m}})}s.deleteShader(M),s.deleteShader(E),p=new Za(s,_),b=Ux(s,_)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,wx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=E,this}let qx=0;class Yx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Jx(e),t.set(e,n)),n}}class Jx{constructor(e){this.id=qx++,this.code=e,this.usedTimes=0}}function Zx(i){return i===_s||i===io||i===so}function Kx(i,e,t,n,s,r){const a=new Cc,o=new Yx,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,b,P,T,L,I){const D=T.fog,O=L.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?T.environment:null,j=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,G=e.get(p.envMap||k,j),se=h[p.type];let $=n.precision;p.precision!==null&&($=n.getMaxPrecision(p.precision),$!==p.precision&&et("WebGLProgram.getParameters:",p.precision,"not supported, using",$,"instead."));const re=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,me=re!==void 0?re.length:0;let Ce=0;O.morphAttributes.position!==void 0&&(Ce=1),O.morphAttributes.normal!==void 0&&(Ce=2),O.morphAttributes.color!==void 0&&(Ce=3);let Qe,te,ve,Le;if(se){const Ae=ui[se];Qe=Ae.vertexShader,te=Ae.fragmentShader}else{Qe=p.vertexShader,te=p.fragmentShader;const Ae=o.getVertexShaderStage(p),ft=o.getFragmentShaderStage(p);o.update(p,Ae,ft),ve=Ae.id,Le=ft.id}const He=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ve=L.isInstancedMesh===!0,Pt=L.isBatchedMesh===!0,$e=!!p.map,it=!!p.matcap,_t=!!G,ie=_t&&G.isPMREMTexture===!0,ge=!!p.aoMap,de=!!p.lightMap,Ie=!!p.bumpMap&&p.wireframe===!1,xe=!!p.normalMap,Ze=!!p.displacementMap,Oe=!!p.emissiveMap,st=!!p.metalnessMap,gt=!!p.roughnessMap,rt=p.anisotropy>0,z=p.clearcoat>0,Xt=p.diffuseRoughness>0,ct=p.dispersion>0,Tt=p.retroreflectivity>0,_e=p.iridescence>0,Nt=p.sheen>0,qe=p.transmission>0,Z=rt&&!!p.anisotropyMap,w=z&&!!p.clearcoatMap,v=z&&!!p.clearcoatNormalMap,F=z&&!!p.clearcoatRoughnessMap,V=Xt&&!!p.diffuseRoughnessMap,H=_e&&!!p.iridescenceMap,ae=_e&&!!p.iridescenceThicknessMap,oe=Nt&&!!p.sheenColorMap,J=Nt&&!!p.sheenRoughnessMap,K=!!p.specularMap,ue=!!p.specularColorMap,we=!!p.specularIntensityMap,N=qe&&!!p.transmissionMap,ee=qe&&!!p.thicknessMap,ce=!!p.gradientMap,pe=!!p.alphaMap,Ee=p.alphaTest>0,Te=!!p.alphaHash,Je=!!p.extensions;let fe=zi;p.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(fe=i.toneMapping);const ot=ie?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ke={shaderID:se,shaderType:p.type,shaderName:p.name,vertexShader:Qe,fragmentShader:te,defines:p.defines,customVertexShaderID:ve,customFragmentShaderID:Le,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:$,batching:Pt,batchingColor:Pt&&L._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&L.instanceColor!==null,instancingMorph:Ve&&L.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:$e,matcap:it,envMap:_t,envMapMode:_t&&G.mapping,envMapPMREM:ie,envMapMaxLod:ie?ot.length-1:null,envMapSize:ie?ot[0].width:null,aoMap:ge,lightMap:de,bumpMap:Ie,normalMap:xe,displacementMap:Ze,emissiveMap:Oe,normalMapObjectSpace:xe&&p.normalMapType===jd,normalMapTangentSpace:xe&&p.normalMapType===ro,packedNormalMap:xe&&p.normalMapType===ro&&Zx(p.normalMap.format),metalnessMap:st,roughnessMap:gt,anisotropy:rt,anisotropyMap:Z,clearcoat:z,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:Xt,diffuseRoughnessMap:V,dispersion:ct,retroreflection:Tt,iridescence:_e,iridescenceMap:H,iridescenceThicknessMap:ae,sheen:Nt,sheenColorMap:oe,sheenRoughnessMap:J,specularMap:K,specularColorMap:ue,specularIntensityMap:we,transmission:qe,transmissionMap:N,thicknessMap:ee,gradientMap:ce,opaque:p.transparent===!1&&p.blending===Nr&&p.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ee,alphaHash:Te,combine:p.combine,mapUv:$e&&d(p.map.channel),aoMapUv:ge&&d(p.aoMap.channel),lightMapUv:de&&d(p.lightMap.channel),bumpMapUv:Ie&&d(p.bumpMap.channel),normalMapUv:xe&&d(p.normalMap.channel),displacementMapUv:Ze&&d(p.displacementMap.channel),emissiveMapUv:Oe&&d(p.emissiveMap.channel),metalnessMapUv:st&&d(p.metalnessMap.channel),roughnessMapUv:gt&&d(p.roughnessMap.channel),anisotropyMapUv:Z&&d(p.anisotropyMap.channel),clearcoatMapUv:w&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:H&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(p.sheenRoughnessMap.channel),specularMapUv:K&&d(p.specularMap.channel),specularColorMapUv:ue&&d(p.specularColorMap.channel),specularIntensityMapUv:we&&d(p.specularIntensityMap.channel),transmissionMapUv:N&&d(p.transmissionMap.channel),thicknessMapUv:ee&&d(p.thicknessMap.channel),alphaMapUv:pe&&d(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(xe||rt),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&($e||pe),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&xe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:$e&&p.map.isVideoTexture===!0&&Mt.getTransfer(p.map.colorSpace)===Rt,decodeVideoTextureEmissive:Oe&&p.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(p.emissiveMap.colorSpace)===Rt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ei,flipSided:p.side===bn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Je&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&p.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function x(p){const b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(const P in p.defines)b.push(P),b.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(m(b,p),g(b,p)),b.push(p.customProgramCacheKey),b.join()}function m(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){const b=h[p.type];let P;if(b){const T=ui[b];P=mp.clone(T.uniforms)}else P=p.uniforms;return P}function R(p,b){let P=f.get(b);return P!==void 0?++P.usedTimes:(P=new $x(i,b,p,s),c.push(P),f.set(b,P)),P}function M(p){if(--p.usedTimes===0){const b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:y,acquireProgram:R,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function Qx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,_,x,m,g){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:d,material:_,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},i[e]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=_,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=g),e++,y}function l(h,d,_,x,m,g,y){y.reversedDepth===!0&&(m=-m);const R=o(h,d,_,x,m,g);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):t.push(R)}function c(h,d,_,x,m,g){const y=o(h,d,_,x,m,g);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function f(h,d){t.length>1&&t.sort(h||jx),n.length>1&&n.sort(d||vu),s.length>1&&s.sort(d||vu)}function u(){for(let h=e,d=i.length;h<d;h++){const _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function ev(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Mu,i.set(n,[a])):s>=r.length?(a=new Mu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ye};break;case"SpotLight":t={position:new U,direction:new U,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function nv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let iv=0;function sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rv(i){const e=new tv,t=nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new At,a=new At;function o(c){let f=0,u=0,h=0,d=0,_=0,x=0,m=0,g=0,y=0,R=0,M=0,E=0,S=0,p=0,b=0,P=0;c.sort(sv);for(let L=0,I=c.length;L<I;L++){const D=c[L],O=D.color,k=D.intensity,j=D.distance;let G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===_s?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=O.r*k,u+=O.g*k,h+=O.b*k;else if(D.isSunLight){const se=e.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const $=D.shadow,re=t.get(D);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[_]=re,n.sunShadowMap[_]=G;const me=$.getViewportCount();for(let Ce=0;Ce<me;Ce++)n.sunShadowMatrix[x+Ce]=$.getMatrix(Ce),n.sunShadowCascade[x+Ce]=$._cascadeData[Ce];x+=me,_++}n.sun[d]=se,d++}else if(D.isDirectionalLight){const se=e.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const $=D.shadow,re=t.get(D);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,n.directionalShadow[m]=re,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=D.shadow.matrix,E++}n.directional[m]=se,m++}else if(D.isSpotLight){const se=e.get(D);se.position.setFromMatrixPosition(D.matrixWorld),se.color.copy(O).multiplyScalar(k),se.distance=j,se.coneCos=Math.cos(D.angle),se.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),se.decay=D.decay,n.spot[y]=se;const $=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,$.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[y]=$.matrix,D.castShadow){const re=t.get(D);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,n.spotShadow[y]=re,n.spotShadowMap[y]=G,p++}y++}else if(D.isRectAreaLight){const se=e.get(D);se.color.copy(O).multiplyScalar(k),se.halfWidth.set(D.width*.5,0,0),se.halfHeight.set(0,D.height*.5,0),n.rectArea[R]=se,R++}else if(D.isPointLight){const se=e.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),se.distance=D.distance,se.decay=D.decay,D.castShadow){const $=D.shadow,re=t.get(D);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,re.shadowCameraNear=$.camera.near,re.shadowCameraFar=$.camera.far,n.pointShadow[g]=re,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=se,g++}else if(D.isHemisphereLight){const se=e.get(D);se.skyColor.copy(D.color).multiplyScalar(k),se.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[M]=se,M++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;const T=n.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==R||T.hemiLength!==M||T.numSunShadows!==_||T.numDirectionalShadows!==E||T.numPointShadows!==S||T.numSpotShadows!==p||T.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=R,n.point.length=g,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,T.sunLength=d,T.directionalLength=m,T.pointLength=g,T.spotLength=y,T.rectAreaLength=R,T.hemiLength=M,T.numSunShadows=_,T.numDirectionalShadows=E,T.numPointShadows=S,T.numSpotShadows=p,T.numSpotMaps=b,n.version=iv++)}function l(c,f){let u=0,h=0,d=0,_=0,x=0,m=0;const g=f.matrixWorldInverse;for(let y=0,R=c.length;y<R;y++){const M=c[y];if(M.isSunLight){const E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),u++}else if(M.isDirectionalLight){const E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(M.isSpotLight){const E=n.spot[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),_++}else if(M.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Su(i){const e=new rv(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function av(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Su(i),e.set(s,[o])):r>=a.length?(o=new Su(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],fv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],yu=new At,Tr=new U,ml=new U;function uv(i,e,t){let n=new Yr;const s=new he,r=new he,a=new Ft,o=new Mp,l=new Sp,c={},f=t.maxTextureSize,u={[ms]:bn,[bn]:ms,[ei]:ei},h=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const _=new on;_.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Et(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let g=this.type;this.render=function(S,p,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Pd&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);const P=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Qs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=g!==this.type;D&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=S.length;O<k;O++){const j=S[O],G=j.shadow;if(G===void 0){et("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const se=G.getFrameExtents();s.multiply(se),r.copy(G.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/se.x),s.x=r.x*se.x,G.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/se.y),s.y=r.y*se.y,G.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Rr){if(j.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new di(s.x,s.y,{format:_s,type:gi,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new nr(s.x,s.y,Nn),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=Hi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Wt,G.map.depthTexture.magFilter=Wt}else j.isPointLight?(G.map=new Bc(s.x),G.map.depthTexture=new xh(s.x,mi)):(G.map=new di(s.x,s.y),G.map.depthTexture=new nr(s.x,s.y,mi)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=Hi,this.type===Dr?(G.map.depthTexture.compareFunction=$?ih:nh,G.map.depthTexture.minFilter=Tn,G.map.depthTexture.magFilter=Tn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Wt,G.map.depthTexture.magFilter=Wt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const re=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,b);const me=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Ce=0;Ce<re;Ce++){const Qe=G.getCamera(Ce);if(j.isPointLight){const te=G.camera,ve=G.matrix,Le=j.distance||te.far;Le!==te.far&&(te.far=Le,te.updateProjectionMatrix()),Tr.setFromMatrixPosition(j.matrixWorld),te.position.copy(Tr),ml.copy(te.position),ml.add(cv[Ce]),te.up.copy(fv[Ce]),te.lookAt(ml),te.updateMatrixWorld(),ve.makeTranslation(-Tr.x,-Tr.y,-Tr.z),yu.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),G._frustum.setFromProjectionMatrix(yu,te.coordinateSystem,te.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(G.map),i.clear());const te=G.getViewport(Ce);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),I.viewport(a)}n=G.getFrustum(Ce),M(p,b,Qe,j,me,this.type)}G.isPointLightShadow!==!0&&this.type===Rr&&y(G,b),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,T,L)};function y(S,p){const b=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new di(s.x,s.y,{format:_s,type:gi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,b,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,b,d,x,null)}function R(S,p,b,P){let T=null;const L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)T=L;else if(T=b.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const I=T.uuid,D=p.uuid;let O=c[I];O===void 0&&(O={},c[I]=O);let k=O[D];k===void 0&&(k=T.clone(),O[D]=k,p.addEventListener("dispose",E)),T=k}if(T.visible=p.visible,T.wireframe=p.wireframe,P===Rr?T.side=p.shadowSide!==null?p.shadowSide:p.side:T.side=p.shadowSide!==null?p.shadowSide:u[p.side],T.alphaMap=p.alphaMap,T.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,T.map=p.map,T.clipShadows=p.clipShadows,T.clippingPlanes=p.clippingPlanes,T.clipIntersection=p.clipIntersection,T.displacementMap=p.displacementMap,T.displacementScale=p.displacementScale,T.displacementBias=p.displacementBias,T.wireframeLinewidth=p.wireframeLinewidth,T.linewidth=p.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const I=i.properties.get(T);I.light=b}return T}function M(S,p,b,P,T,L){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Rr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);const O=e.update(S),k=S.material;if(Array.isArray(k)){const j=O.groups;for(let G=0,se=j.length;G<se;G++){const $=j[G],re=k[$.materialIndex];if(re&&re.visible){const me=R(S,re,P,L);S.onBeforeShadow(i,S,p,b,O,me,$),i.renderBufferDirect(b,null,O,me,S,$),S.onAfterShadow(i,S,p,b,O,me,$)}}}else if(k.visible){const j=R(S,k,P,L);S.onBeforeShadow(i,S,p,b,O,j,null),i.renderBufferDirect(b,null,O,j,S,null),S.onAfterShadow(i,S,p,b,O,j,null)}}const D=S.children;for(let O=0,k=D.length;O<k;O++)M(D[O],p,b,P,T,L)}function E(S){S.target.removeEventListener("dispose",E);for(const b in c){const P=c[b],T=S.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function hv(i,e){function t(){let N=!1;const ee=new Ft;let ce=null;const pe=new Ft(0,0,0,0);return{setMask:function(Ee){ce!==Ee&&!N&&(i.colorMask(Ee,Ee,Ee,Ee),ce=Ee)},setLocked:function(Ee){N=Ee},setClear:function(Ee,Te,Je,fe,ot){ot===!0&&(Ee*=fe,Te*=fe,Je*=fe),ee.set(Ee,Te,Je,fe),pe.equals(ee)===!1&&(i.clearColor(Ee,Te,Je,fe),pe.copy(ee))},reset:function(){N=!1,ce=null,pe.set(-1,0,0,0)}}}function n(){let N=!1,ee=!1,ce=null,pe=null,Ee=null;return{setReversed:function(Te){if(ee!==Te){const Je=e.get("EXT_clip_control");Te?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ee=Te;const fe=Ee;Ee=null,this.setClear(fe)}},getReversed:function(){return ee},setTest:function(Te){Te?be(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(Te){ce!==Te&&!N&&(i.depthMask(Te),ce=Te)},setFunc:function(Te){if(ee&&(Te=c0[Te]),pe!==Te){switch(Te){case Ml:i.depthFunc(i.NEVER);break;case Sl:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Te}},setLocked:function(Te){N=Te},setClear:function(Te){Ee!==Te&&(Ee=Te,ee&&(Te=1-Te),i.clearDepth(Te))},reset:function(){N=!1,ce=null,pe=null,Ee=null,ee=!1}}}function s(){let N=!1,ee=null,ce=null,pe=null,Ee=null,Te=null,Je=null,fe=null,ot=null;return{setTest:function(ke){N||(ke?be(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(ke){ee!==ke&&!N&&(i.stencilMask(ke),ee=ke)},setFunc:function(ke,Ae,ft){(ce!==ke||pe!==Ae||Ee!==ft)&&(i.stencilFunc(ke,Ae,ft),ce=ke,pe=Ae,Ee=ft)},setOp:function(ke,Ae,ft){(Te!==ke||Je!==Ae||fe!==ft)&&(i.stencilOp(ke,Ae,ft),Te=ke,Je=Ae,fe=ft)},setLocked:function(ke){N=ke},setClear:function(ke){ot!==ke&&(i.clearStencil(ke),ot=ke)},reset:function(){N=!1,ee=null,ce=null,pe=null,Ee=null,Te=null,Je=null,fe=null,ot=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let f={},u={},h={},d=new WeakMap,_=[],x=null,m=!1,g=null,y=null,R=null,M=null,E=null,S=null,p=null,b=new Ye(0,0,0),P=0,T=!1,L=null,I=null,D=null,O=null,k=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,se=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec($)[1]),G=se>=1):$.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=se>=2);let re=null,me={};const Ce=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),te=new Ft().fromArray(Ce),ve=new Ft().fromArray(Qe);function Le(N,ee,ce,pe){const Ee=new Uint8Array(4),Te=i.createTexture();i.bindTexture(N,Te),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<ce;Je++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(ee+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Te}const He={};He[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(i.DEPTH_TEST),a.setFunc(Xr),xe(!1),Ze(ff),be(i.CULL_FACE),de(Qs);function be(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function Ve(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function Pt(N,ee){return N===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ee&&h[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),h[i.DRAW_FRAMEBUFFER]=ee,h[i.READ_FRAMEBUFFER]=ee,!0):h[N]===ee?!1:(i.bindFramebuffer(N,ee),h[N]=ee,!0)}function $e(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),h[N]||null}function it(N,ee){let ce=_,pe=!1;if(N){ce=d.get(ee),ce===void 0&&(ce=[],d.set(ee,ce));const Ee=N.textures;if(ce.length!==Ee.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Je=Ee.length;Te<Je;Te++)ce[Te]=i.COLOR_ATTACHMENT0+Te;ce.length=Ee.length,pe=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,pe=!0);pe&&i.drawBuffers(ce)}function _t(N){return x!==N?(i.useProgram(N),x=N,!0):!1}const ie={[$s]:i.FUNC_ADD,[Id]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};ie[Nd]=i.MIN,ie[Ud]=i.MAX;const ge={[Fd]:i.ZERO,[Od]:i.ONE,[zd]:i.SRC_COLOR,[Gu]:i.SRC_ALPHA,[Wd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[kd]:i.DST_ALPHA,[Bd]:i.ONE_MINUS_SRC_COLOR,[Hu]:i.ONE_MINUS_SRC_ALPHA,[Vd]:i.ONE_MINUS_DST_COLOR,[Gd]:i.ONE_MINUS_DST_ALPHA,[Xd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function de(N,ee,ce,pe,Ee,Te,Je,fe,ot,ke){if(N===Qs){m===!0&&(Ve(i.BLEND),m=!1);return}if(m===!1&&(be(i.BLEND),m=!0),N!==Ld){if(N!==g||ke!==T){if((y!==$s||E!==$s)&&(i.blendEquation(i.FUNC_ADD),y=$s,E=$s),ke)switch(N){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFunc(i.ONE,i.ONE);break;case uf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:yt("WebGLState: Invalid blending: ",N);break}else switch(N){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uf:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hf:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",N);break}R=null,M=null,S=null,p=null,b.set(0,0,0),P=0,g=N,T=ke}return}Ee=Ee||ee,Te=Te||ce,Je=Je||pe,(ee!==y||Ee!==E)&&(i.blendEquationSeparate(ie[ee],ie[Ee]),y=ee,E=Ee),(ce!==R||pe!==M||Te!==S||Je!==p)&&(i.blendFuncSeparate(ge[ce],ge[pe],ge[Te],ge[Je]),R=ce,M=pe,S=Te,p=Je),(fe.equals(b)===!1||ot!==P)&&(i.blendColor(fe.r,fe.g,fe.b,ot),b.copy(fe),P=ot),g=N,T=!1}function Ie(N,ee){N.side===ei?Ve(i.CULL_FACE):be(i.CULL_FACE);let ce=N.side===bn;ee&&(ce=!ce),xe(ce),N.blending===Nr&&N.transparent===!1?de(Qs):de(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const pe=N.stencilWrite;o.setTest(pe),pe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),st(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function Ze(N){N!==Rd?(be(i.CULL_FACE),N!==I&&(N===ff?i.cullFace(i.BACK):N===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),I=N}function Oe(N){N!==D&&(G&&i.lineWidth(N),D=N)}function st(N,ee,ce){N?(be(i.POLYGON_OFFSET_FILL),(O!==ee||k!==ce)&&(O=ee,k=ce,a.getReversed()&&(ee=-ee,ce=-ce),i.polygonOffset(ee,ce))):Ve(i.POLYGON_OFFSET_FILL)}function gt(N){N?be(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function rt(N){N===void 0&&(N=i.TEXTURE0+j-1),re!==N&&(i.activeTexture(N),re=N)}function z(N,ee,ce){ce===void 0&&(re===null?ce=i.TEXTURE0+j-1:ce=re);let pe=me[ce];pe===void 0&&(pe={type:void 0,texture:void 0},me[ce]=pe),(pe.type!==N||pe.texture!==ee)&&(re!==ce&&(i.activeTexture(ce),re=ce),i.bindTexture(N,ee||He[N]),pe.type=N,pe.texture=ee)}function Xt(){const N=me[re];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function _e(){try{i.texSubImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function Nt(){try{i.texSubImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function Z(){try{i.compressedTexSubImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function w(){try{i.texStorage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function v(){try{i.texStorage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function F(){try{i.texImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function V(){try{i.texImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function H(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function ae(N,ee){u[N]!==ee&&(i.pixelStorei(N,ee),u[N]=ee)}function oe(N){te.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),te.copy(N))}function J(N){ve.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ve.copy(N))}function K(N,ee){let ce=c.get(ee);ce===void 0&&(ce=new WeakMap,c.set(ee,ce));let pe=ce.get(N);pe===void 0&&(pe=i.getUniformBlockIndex(ee,N.name),i.uniformBlockBinding(ee,pe,pe),ce.set(N,pe))}function ue(N,ee,ce){const Ee=c.get(ee).get(N);l[Ee]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,ce),l[Ee]=ce)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},re=null,me={},h={},l={},d=new WeakMap,_=[],x=null,m=!1,g=null,y=null,R=null,M=null,E=null,S=null,p=null,b=new Ye(0,0,0),P=0,T=!1,L=null,I=null,D=null,O=null,k=null,te.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:Ve,bindFramebuffer:Pt,getBoundFramebuffer:$e,drawBuffers:it,useProgram:_t,setBlending:de,setMaterial:Ie,setFlipSided:xe,setCullFace:Ze,setLineWidth:Oe,setPolygonOffset:st,setScissorTest:gt,activeTexture:rt,bindTexture:z,unbindTexture:Xt,compressedTexImage2D:ct,compressedTexImage3D:Tt,texImage2D:F,texImage3D:V,pixelStorei:ae,getParameter:H,updateUBOMapping:K,uniformBlockBinding:ue,texStorage2D:w,texStorage3D:v,texSubImage2D:_e,texSubImage3D:Nt,compressedTexSubImage2D:qe,compressedTexSubImage3D:Z,scissor:oe,viewport:J,reset:we}}function dv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,f=new WeakMap,u=new Set;let h;const d=new WeakMap,_=new Set,x=new FinalizationRegistry(w=>_.delete(w));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return m?new OffscreenCanvas(w,v):lo("canvas")}function y(w,v,F){let V=1;const H=Z(w);if((H.width>F||H.height>F)&&(V=F/Math.max(H.width,H.height)),V<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ae=Math.floor(V*H.width),oe=Math.floor(V*H.height);h===void 0&&(h=g(ae,oe));const J=v?g(ae,oe):h;return J.width=ae,J.height=oe,J.getContext("2d").drawImage(w,0,0,ae,oe),et("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+ae+"x"+oe+")."),J}else return"data"in w&&et("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),w;return w}function R(w){return w.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,v,F,V,H,ae=!1){if(w!==null){if(i[w]!==void 0)return i[w];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let oe;V&&(oe=e.get("EXT_texture_norm16"),oe||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===i.RED&&(F===i.FLOAT&&(J=i.R32F),F===i.HALF_FLOAT&&(J=i.R16F),F===i.UNSIGNED_BYTE&&(J=i.R8),F===i.UNSIGNED_SHORT&&oe&&(J=oe.R16_EXT),F===i.SHORT&&oe&&(J=oe.R16_SNORM_EXT)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.R8UI),F===i.UNSIGNED_SHORT&&(J=i.R16UI),F===i.UNSIGNED_INT&&(J=i.R32UI),F===i.BYTE&&(J=i.R8I),F===i.SHORT&&(J=i.R16I),F===i.INT&&(J=i.R32I)),v===i.RG&&(F===i.FLOAT&&(J=i.RG32F),F===i.HALF_FLOAT&&(J=i.RG16F),F===i.UNSIGNED_BYTE&&(J=i.RG8),F===i.UNSIGNED_SHORT&&oe&&(J=oe.RG16_EXT),F===i.SHORT&&oe&&(J=oe.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RG8UI),F===i.UNSIGNED_SHORT&&(J=i.RG16UI),F===i.UNSIGNED_INT&&(J=i.RG32UI),F===i.BYTE&&(J=i.RG8I),F===i.SHORT&&(J=i.RG16I),F===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGB8UI),F===i.UNSIGNED_SHORT&&(J=i.RGB16UI),F===i.UNSIGNED_INT&&(J=i.RGB32UI),F===i.BYTE&&(J=i.RGB8I),F===i.SHORT&&(J=i.RGB16I),F===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),F===i.UNSIGNED_INT&&(J=i.RGBA32UI),F===i.BYTE&&(J=i.RGBA8I),F===i.SHORT&&(J=i.RGBA16I),F===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_SHORT&&oe&&(J=oe.RGB16_EXT),F===i.SHORT&&oe&&(J=oe.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){const K=ae?oo:Mt.getTransfer(H);F===i.FLOAT&&(J=i.RGBA32F),F===i.HALF_FLOAT&&(J=i.RGBA16F),F===i.UNSIGNED_BYTE&&(J=K===Rt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&oe&&(J=oe.RGBA16_EXT),F===i.SHORT&&oe&&(J=oe.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function p(w,v){let F;return w?v===null||v===mi||v===tr?F=i.DEPTH24_STENCIL8:v===Nn?F=i.DEPTH32F_STENCIL8:v===$r&&(F=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===mi||v===tr?F=i.DEPTH_COMPONENT24:v===Nn?F=i.DEPTH_COMPONENT32F:v===$r&&(F=i.DEPTH_COMPONENT16),F}function b(w,v){return R(w)===!0||w.isFramebufferTexture&&w.minFilter!==Wt&&w.minFilter!==Tn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function P(w){const v=new WeakRef(w);n.get(w).__ref=v,_.add(v),x.register(w,v,v)}function T(w){const v=n.get(w).__ref;v!==void 0&&(_.delete(v),x.unregister(v))}function L(w){D(w.target)}function I(w){O(w.target)}function D(w){w.removeEventListener("dispose",L),T(w),j(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&u.delete(w)}function O(w){w.removeEventListener("dispose",I),T(w),se(w)}function k(){for(const w of _){const v=w.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):D(v))}_.clear(),u.clear()}function j(w){const v=n.get(w);if(v.__webglInit===void 0)return;const F=w.source,V=d.get(F);if(V){const H=V[v.__cacheKey];H.usedTimes--,H.usedTimes===0&&G(w),Object.keys(V).length===0&&d.delete(F)}n.remove(w)}function G(w){const v=n.get(w);i.deleteTexture(v.__webglTexture);const F=w.source,V=d.get(F);delete V[v.__cacheKey],a.memory.textures--}function se(w){const v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();const F=w.depthTexture;if(F&&F.renderTarget===w&&D(F),w.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(v.__webglFramebuffer[H]))for(let ae=0;ae<v.__webglFramebuffer[H].length;ae++)i.deleteFramebuffer(v.__webglFramebuffer[H][ae]);else i.deleteFramebuffer(v.__webglFramebuffer[H]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[H])}else{if(Array.isArray(v.__webglFramebuffer))for(let H=0;H<v.__webglFramebuffer.length;H++)i.deleteFramebuffer(v.__webglFramebuffer[H]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let H=0;H<v.__webglColorRenderbuffer.length;H++)v.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[H]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const V=w.textures;for(let H=0,ae=V.length;H<ae;H++){const oe=n.get(V[H]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(V[H])}n.remove(w)}let $=0;function re(){$=0}function me(){return $}function Ce(w){$=w}function Qe(){const w=$;return w>=s.maxTextures&&et("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,w}function te(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ve(w,v){const F=n.get(w);if(w.isVideoTexture&&Nt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){const V=w.image;if(V===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{de(F,w,v);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function Le(w,v){const F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){de(F,w,v);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function He(w,v){const F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){de(F,w,v);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function be(w,v){const F=n.get(w);if(w.version>0&&F.__version!==w.version){Ie(F,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}const Ve={[Al]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},Pt={[Wt]:i.NEAREST,[Oo]:i.NEAREST_MIPMAP_NEAREST,[df]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Kd]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},$e={[t0]:i.NEVER,[sh]:i.ALWAYS,[n0]:i.LESS,[nh]:i.LEQUAL,[i0]:i.EQUAL,[ih]:i.GEQUAL,[s0]:i.GREATER,[r0]:i.NOTEQUAL};function it(w,v){let F=v.magFilter,V=v.minFilter;if(v.type===Nn&&v.format!==Hi&&v.format!==Di&&e.has("OES_texture_float_linear")===!1&&((F!==Wt||V!==Wt&&V!==Oo)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=Wt,V=V!==Wt&&V!==Tn&&v.mipmaps.length>0?Oo:Wt),i.texParameteri(w,i.TEXTURE_WRAP_S,Ve[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ve[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ve[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Pt[F]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Pt[V]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,$e[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Wt||v.minFilter!==df&&v.minFilter!==er||v.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function _t(w,v){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",L),P(v));const V=v.source;let H=d.get(V);H===void 0&&(H={},d.set(V,H));const ae=te(v);if(ae!==w.__cacheKey){H[ae]===void 0&&(H[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),H[ae].usedTimes++;const oe=H[w.__cacheKey];oe!==void 0&&(H[w.__cacheKey].usedTimes--,oe.usedTimes===0&&G(v)),w.__cacheKey=ae,w.__webglTexture=H[ae].texture}return F}function ie(w,v,F){return Math.floor(Math.floor(w/F)/v)}function ge(w,v,F,V){const ae=w.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,V,v.data);else{ae.sort((we,N)=>we.start-N.start);let oe=0;for(let we=1;we<ae.length;we++){const N=ae[oe],ee=ae[we],ce=N.start+N.count,pe=ie(ee.start,v.width,4),Ee=ie(N.start,v.width,4);ee.start<=ce+1&&pe===Ee&&ie(ee.start+ee.count-1,v.width,4)===pe?N.count=Math.max(N.count,ee.start+ee.count-N.start):(++oe,ae[oe]=ee)}ae.length=oe+1;const J=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let we=0,N=ae.length;we<N;we++){const ee=ae[we],ce=Math.floor(ee.start/4),pe=Math.ceil(ee.count/4),Ee=ce%v.width,Te=Math.floor(ce/v.width),Je=pe,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Te,Je,fe,F,V,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function de(w,v,F){let V=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(V=i.TEXTURE_3D);const H=_t(w,v),ae=v.source;t.bindTexture(V,w.__webglTexture,i.TEXTURE0+F);const oe=n.get(ae);if(ae.version!==oe.__version||H===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const fe=Mt.getPrimaries(Mt.workingColorSpace),ot=v.colorSpace===ji?null:Mt.getPrimaries(v.colorSpace),ke=v.colorSpace===ji||fe===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let K=y(v.image,!1,s.maxTextureSize);K=qe(v,K);const ue=r.convert(v.format,v.colorSpace),we=r.convert(v.type);let N=S(v.internalFormat,ue,we,v.normalized,v.colorSpace,v.isVideoTexture);it(V,v);let ee;const ce=v.mipmaps,pe=v.isVideoTexture!==!0,Ee=oe.__version===void 0||H===!0,Te=ae.dataReady,Je=b(v,K);if(v.isDepthTexture)N=p(v.format===Di,v.type),Ee&&(pe?t.texStorage2D(i.TEXTURE_2D,1,N,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,N,K.width,K.height,0,ue,we,null));else if(v.isDataTexture)if(ce.length>0){pe&&Ee&&t.texStorage2D(i.TEXTURE_2D,Je,N,ce[0].width,ce[0].height);for(let fe=0,ot=ce.length;fe<ot;fe++)ee=ce[fe],pe?Te&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,ue,we,ee.data):t.texImage2D(i.TEXTURE_2D,fe,N,ee.width,ee.height,0,ue,we,ee.data);v.generateMipmaps=!1}else pe?(Ee&&t.texStorage2D(i.TEXTURE_2D,Je,N,K.width,K.height),Te&&ge(v,K,ue,we)):t.texImage2D(i.TEXTURE_2D,0,N,K.width,K.height,0,ue,we,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pe&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,N,ce[0].width,ce[0].height,K.depth);for(let fe=0,ot=ce.length;fe<ot;fe++)if(ee=ce[fe],v.format!==hi)if(ue!==null)if(pe){if(Te)if(v.layerUpdates.size>0){const ke=tu(ee.width,ee.height,v.format,v.type);for(const Ae of v.layerUpdates){const ft=ee.data.subarray(Ae*ke/ee.data.BYTES_PER_ELEMENT,(Ae+1)*ke/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Ae,ee.width,ee.height,1,ue,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,K.depth,ue,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,N,ee.width,ee.height,K.depth,0,ee.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,K.depth,ue,we,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,N,ee.width,ee.height,K.depth,0,ue,we,ee.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pe&&Ee&&t.texStorage2D(i.TEXTURE_2D,Je,N,ce[0].width,ce[0].height);for(let fe=0,ot=ce.length;fe<ot;fe++)ee=ce[fe],v.format!==hi?ue!==null?pe?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,ue,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,N,ee.width,ee.height,0,ee.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Te&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,ue,we,ee.data):t.texImage2D(i.TEXTURE_2D,fe,N,ee.width,ee.height,0,ue,we,ee.data)}else if(v.isDataArrayTexture)if(pe){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,N,K.width,K.height,K.depth),Te)if(v.layerUpdates.size>0){const fe=tu(K.width,K.height,v.format,v.type);for(const ot of v.layerUpdates){const ke=K.data.subarray(ot*fe/K.data.BYTES_PER_ELEMENT,(ot+1)*fe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,K.width,K.height,1,ue,we,ke)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ue,we,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,ue,we,K.data);else if(v.isData3DTexture)pe?(Ee&&t.texStorage3D(i.TEXTURE_3D,Je,N,K.width,K.height,K.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ue,we,K.data)):t.texImage3D(i.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,ue,we,K.data);else if(v.isFramebufferTexture){if(Ee)if(pe)t.texStorage2D(i.TEXTURE_2D,Je,N,K.width,K.height);else{let fe=K.width,ot=K.height;for(let ke=0;ke<Je;ke++)t.texImage2D(i.TEXTURE_2D,ke,N,fe,ot,0,ue,we,null),fe>>=1,ot>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const fe=i.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==fe){fe.appendChild(K),u.add(v),fe.onpaint=ft=>{const Jt=ft.changedElements;for(const $n of u)Jt.includes($n.image)&&($n.needsUpdate=!0)},fe.requestPaint();return}let ot;try{ot=fe.getElementImageDefaultSize(K)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;fe.requestPaint();return}const ke=Math.ceil(ot.width),Ae=Math.ceil(ot.height);if(ke===0||Ae===0)return;(Ee||w.__width!==ke||w.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=ke,w.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:ke,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(pe&&Ee){const fe=Z(ce[0]);t.texStorage2D(i.TEXTURE_2D,Je,N,fe.width,fe.height)}for(let fe=0,ot=ce.length;fe<ot;fe++)ee=ce[fe],pe?Te&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ue,we,ee):t.texImage2D(i.TEXTURE_2D,fe,N,ue,we,ee);v.generateMipmaps=!1}else if(pe){if(Ee){const fe=Z(K);t.texStorage2D(i.TEXTURE_2D,Je,N,fe.width,fe.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,we,K)}else t.texImage2D(i.TEXTURE_2D,0,N,ue,we,K);R(v)&&v.mipmapsAutoUpdate===!0&&M(V),oe.__version=ae.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Ie(w,v,F){if(v.image.length!==6)return;const V=_t(w,v),H=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);const ae=n.get(H);if(H.version!==ae.__version||V===!0){t.activeTexture(i.TEXTURE0+F);const oe=Mt.getPrimaries(Mt.workingColorSpace),J=v.colorSpace===ji?null:Mt.getPrimaries(v.colorSpace),K=v.colorSpace===ji||oe===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ue=v.isCompressedTexture||v.image[0].isCompressedTexture,we=v.image[0]&&v.image[0].isDataTexture,N=[];for(let Ae=0;Ae<6;Ae++)!ue&&!we?N[Ae]=y(v.image[Ae],!0,s.maxCubemapSize):N[Ae]=we?v.image[Ae].image:v.image[Ae],N[Ae]=qe(v,N[Ae]);const ee=N[0],ce=r.convert(v.format,v.colorSpace),pe=r.convert(v.type);let Ee=S(v.internalFormat,ce,pe,v.normalized,v.colorSpace);const Te=v.isVideoTexture!==!0,Je=ae.__version===void 0||V===!0,fe=H.dataReady;let ot=b(v,ee);it(i.TEXTURE_CUBE_MAP,v);let ke;if(v.isDepthTexture){if(Ee=p(v.format===Di,v.type),Je)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,ee.width,ee.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ee,ee.width,ee.height,0,ce,pe,null)}else if(ue){Te&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ee,ee.width,ee.height);for(let Ae=0;Ae<6;Ae++){ke=N[Ae].mipmaps;for(let ft=0;ft<ke.length;ft++){const Jt=ke[ft];v.format!==hi?ce!==null?Te?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,0,0,Jt.width,Jt.height,ce,Jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,Ee,Jt.width,Jt.height,0,Jt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,0,0,Jt.width,Jt.height,ce,pe,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,Ee,Jt.width,Jt.height,0,ce,pe,Jt.data)}}}else{if(ke=v.mipmaps,Te&&Je){ke.length>0&&ot++;const Ae=Z(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ee,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(we){Te?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,N[Ae].width,N[Ae].height,ce,pe,N[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ee,N[Ae].width,N[Ae].height,0,ce,pe,N[Ae].data);for(let ft=0;ft<ke.length;ft++){const $n=ke[ft].image[Ae].image;Te?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,0,0,$n.width,$n.height,ce,pe,$n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,Ee,$n.width,$n.height,0,ce,pe,$n.data)}}else{Te?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ce,pe,N[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ee,ce,pe,N[Ae]);for(let ft=0;ft<ke.length;ft++){const Jt=ke[ft];Te?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,0,0,ce,pe,Jt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,Ee,ce,pe,Jt.image[Ae])}}}R(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ae.__version=H.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function xe(w,v,F,V,H,ae){const oe=r.convert(F.format,F.colorSpace),J=r.convert(F.type),K=S(F.internalFormat,oe,J,F.normalized,F.colorSpace),ue=n.get(v),we=n.get(F);if(we.__renderTarget=v,!ue.__hasExternalTextures){const N=Math.max(1,v.width>>ae),ee=Math.max(1,v.height>>ae);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,ae,K,N,ee,v.depth,0,oe,J,null):t.texImage2D(H,ae,K,N,ee,0,oe,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),_e(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,H,we.__webglTexture,0,Tt(v)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,H,we.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(w,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){const V=v.depthTexture,H=V&&V.isDepthTexture?V.type:null,ae=p(v.stencilBuffer,H),oe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(v),ae,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(v),ae,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ae,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,w)}else{const V=v.textures;for(let H=0;H<V.length;H++){const ae=V[H],oe=r.convert(ae.format,ae.colorSpace),J=r.convert(ae.type),K=S(ae.internalFormat,oe,J,ae.normalized,ae.colorSpace);_e(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(v),K,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(v),K,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(w,v,F){const V=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const H=n.get(v.depthTexture);H.__renderTarget=v;const ae=V?v.depthTexture.image[0]:v.depthTexture.image;(!H.__webglTexture||ae.width!==v.width||ae.height!==v.height)&&(ae.width=v.width,ae.height=v.height,v.depthTexture.needsUpdate=!0),V?be(v.depthTexture,0):ve(v.depthTexture,0);const oe=H.__webglTexture,J=Tt(v),K=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ue=v.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Hi)_e(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,K,oe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ue,K,oe,0);else if(v.depthTexture.format===Di)_e(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,K,oe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ue,K,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(w){const v=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const V=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),V){const H=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,V.removeEventListener("dispose",H)};V.addEventListener("dispose",H),v.__depthDisposeCallback=H}v.__boundDepthTexture=V}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let V=0;V<6;V++)Oe(v.__webglFramebuffer[V],w,V);else w.texture.mipmaps.length>0?Oe(v.__webglFramebuffer[0],w,0):Oe(v.__webglFramebuffer,w,0);else if(F){v.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[V]),v.__webglDepthbuffer[V]===void 0)v.__webglDepthbuffer[V]=i.createRenderbuffer(),Ze(v.__webglDepthbuffer[V],w,!1);else{const H=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,ae)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ze(v.__webglDepthbuffer,w,!1);else{const H=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(w,v,F){const V=n.get(w);v!==void 0&&xe(V.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&st(w)}function rt(w){const v=w.texture,F=n.get(w),V=n.get(v);w.addEventListener("dispose",I),P(w);const H=w.textures,ae=w.isWebGLCubeRenderTarget===!0,oe=H.length>1;if(oe||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=v.version,a.memory.textures++),ae){F.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){F.__webglFramebuffer[J]=[];for(let K=0;K<v.mipmaps.length;K++)F.__webglFramebuffer[J][K]=i.createFramebuffer()}else F.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)F.__webglFramebuffer[J]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(oe)for(let J=0,K=H.length;J<K;J++){const ue=n.get(H[J]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&_e(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let J=0;J<H.length;J++){const K=H[J];F.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[J]);const ue=r.convert(K.format,K.colorSpace),we=r.convert(K.type),N=S(K.internalFormat,ue,we,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),ee=Tt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,N,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,F.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),it(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)xe(F.__webglFramebuffer[J][K],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else xe(F.__webglFramebuffer[J],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);R(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let J=0,K=H.length;J<K;J++){const ue=H[J],we=n.get(ue);let N=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(N=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,we.__webglTexture),it(N,ue),xe(F.__webglFramebuffer,w,ue,i.COLOR_ATTACHMENT0+J,N,0),R(ue)&&M(N)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,V.__webglTexture),it(J,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)xe(F.__webglFramebuffer[K],w,v,i.COLOR_ATTACHMENT0,J,K);else xe(F.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,J,0);R(v)?M(J):v.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&st(w)}function z(w){const v=w.textures;for(let F=0,V=v.length;F<V;F++){const H=v[F];if(R(H)&&H.mipmapsAutoUpdate===!0){const ae=E(w),oe=n.get(H).__webglTexture;t.bindTexture(ae,oe),M(ae),t.unbindTexture()}}}const Xt=[];function ct(w){if(w.samples>0){if(_e(w)===!1){const v=w.textures,F=w.width,V=w.height;let H=i.COLOR_BUFFER_BIT;const ae=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(w),J=v.length>1;if(J)for(let ue=0;ue<v.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ue=0;ue<v.length;ue++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ue]);const we=n.get(v[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,F,V,0,0,F,V,H,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+ue),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Xt.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ue=0;ue<v.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ue]);const we=n.get(v[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Tt(w){return Math.min(s.maxSamples,w.samples)}function _e(w){const v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Nt(w){const v=a.render.frame;f.get(w)!==v&&(f.set(w,v),w.update())}function qe(w,v){const F=w.colorSpace,V=w.format,H=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==ao&&F!==ji&&(Mt.getTransfer(F)===Rt?(V!==hi||H!==Dn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",F)),v}function Z(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=re,this.getTextureUnits=me,this.setTextureUnits=Ce,this.setTexture2D=ve,this.setTexture2DArray=Le,this.setTexture3D=He,this.setTextureCube=be,this.rebindTextures=gt,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=_e,this.dispose=k}function pv(i,e){function t(n,s=ji){let r;const a=Mt.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zu)return i.BYTE;if(n===Ku)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===eh)return i.ALPHA;if(n===th)return i.RGB;if(n===hi)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===wc)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===Tc)return i.RG_INTEGER;if(n===Ac)return i.RGBA_INTEGER;if(n===$a||n===qa||n===Ya||n===Ja)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Pl||n===Ll||n===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===io||n===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Nl)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return r.COMPRESSED_R11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===io)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===kl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===$l||n===ql||n===Yl||n===Jl||n===Zl||n===Kl||n===Ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===ec||n===tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===so||n===sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`;class _v{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new vh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new is({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new hr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xv extends ys{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,_=null;const x=typeof XRWebGLBinding<"u",m=new _v,g={},y=t.getContextAttributes();let R=null,M=null;const E=[],S=[],p=new he;let b=null,P=null;const T=new jn;T.viewport=new Ft;const L=new jn;L.viewport=new Ft;const I=[T,L],D=new wp;let O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ve=E[te];return ve===void 0&&(ve=new Yo,E[te]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(te){let ve=E[te];return ve===void 0&&(ve=new Yo,E[te]=ve),ve.getGripSpace()},this.getHand=function(te){let ve=E[te];return ve===void 0&&(ve=new Yo,E[te]=ve),ve.getHandSpace()};function j(te){const ve=S.indexOf(te.inputSource);if(ve===-1)return;const Le=E[ve];Le!==void 0&&(Le.update(te.inputSource,te.frame,c||a),Le.dispatchEvent({type:te.type,data:te.inputSource}))}function G(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",se);for(let te=0;te<E.length;te++){const ve=S[te];ve!==null&&(S[te]=null,E[te].disconnect(ve))}O=null,k=null,m.reset();for(const te in g)delete g[te];if(e.setRenderTarget(R),d=null,h=null,u=null,s=null,M=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),P!==null){const te=P.camera;te.fov=P.fov,te.zoom=P.zoom,te.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",G),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,He=null,be=null;y.depth&&(be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=y.stencil?Di:Hi,He=y.stencil?tr:mi);const Ve={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ve),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new di(h.textureWidth,h.textureHeight,{format:hi,type:Dn,depthTexture:new nr(h.textureWidth,h.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new di(d.framebufferWidth,d.framebufferHeight,{format:hi,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(te){for(let ve=0;ve<te.removed.length;ve++){const Le=te.removed[ve],He=S.indexOf(Le);He>=0&&(S[He]=null,E[He].disconnect(Le))}for(let ve=0;ve<te.added.length;ve++){const Le=te.added[ve];let He=S.indexOf(Le);if(He===-1){for(let Ve=0;Ve<E.length;Ve++)if(Ve>=S.length){S.push(Le),He=Ve;break}else if(S[Ve]===null){S[Ve]=Le,He=Ve;break}if(He===-1)break}const be=E[He];be&&be.connect(Le)}}function $(te,ve){ve===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ve.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ve=te.near,Le=te.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(Le=m.depthFar)),D.near=L.near=T.near=ve,D.far=L.far=T.far=Le,(O!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=te.layers.mask|6,T.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;const He=te.parent,be=D.cameras;$(D,He);for(let Ve=0;Ve<be.length;Ve++)$(be[Ve],He);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&te.isPerspectiveCamera&&(P={camera:te,fov:te.fov,zoom:te.zoom}),re(te,D,He)};function re(te,ve,Le){Le===null?te.matrix.copy(ve.matrixWorld):(te.matrix.copy(Le.matrixWorld),te.matrix.invert(),te.matrix.multiply(ve.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ve.projectionMatrix),te.projectionMatrixInverse.copy(ve.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=rc*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(te){return g[te]};let me=null;function Ce(te,ve){if(f=ve.getViewerPose(c||a),_=ve,f!==null){const Le=f.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let He=!1;Le.length!==D.cameras.length&&(D.cameras.length=0,He=!0);for(let $e=0;$e<Le.length;$e++){const it=Le[$e];let _t=null;if(d!==null)_t=d.getViewport(it);else{const ge=u.getViewSubImage(h,it);_t=ge.viewport,$e===0&&(e.setRenderTargetTextures(M,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(M))}let ie=I[$e];ie===void 0&&(ie=new jn,ie.layers.enable($e),ie.viewport=new Ft,I[$e]=ie),ie.matrix.fromArray(it.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(it.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(_t.x,_t.y,_t.width,_t.height),$e===0&&(D.matrix.copy(ie.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),He===!0&&D.cameras.push(ie)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const $e=u.getDepthInformation(Le[0]);$e&&$e.isValid&&$e.texture&&m.init($e,s.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let $e=0;$e<Le.length;$e++){const it=Le[$e].camera;if(it){let _t=g[it];_t||(_t=new vh,g[it]=_t);const ie=u.getCameraImage(it);_t.sourceTexture=ie}}}}for(let Le=0;Le<E.length;Le++){const He=S[Le],be=E[Le];He!==null&&be!==void 0&&be.update(He,ve,c||a)}me&&me(te,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),_=null}const Qe=new Nh;Qe.setAnimationLoop(Ce),this.setAnimationLoop=function(te){me=te},this.dispose=function(){}}}const vv=new At,Xh=new tt;Xh.set(-1,0,0,0,1,0,0,0,1);function Mv(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ph(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,R,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,R):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),R=y.envMap,M=y.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,R){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=R*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,e,t,n){let s={},r={};function a(y,R){const M=R.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,R){let M=s[y.id];M===void 0&&(_(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));const E=R.program;n.updateUBOMapping(y,E);const S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){const R=i.createBuffer(),M=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(y){const R=s[y.id],M=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let S=0,p=M.length;S<p;S++){const b=M[S];if(Array.isArray(b))for(let P=0,T=b.length;P<T;P++)f(b[P],S,P,E);else f(b,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,R,M,E){if(h(y,R,M,E)===!0){const S=y.__offset,p=y.value;if(Array.isArray(p)){let b=0;for(let P=0;P<p.length;P++){const T=p[P],L=x(T,!0);u(T,y.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,R,M){typeof y=="number"||typeof y=="boolean"?R[M]=y:y.isMatrix3?(R[M]=y.elements[0],R[M+1]=y.elements[1],R[M+2]=y.elements[2],R[M+3]=0,R[M+4]=y.elements[3],R[M+5]=y.elements[4],R[M+6]=y.elements[5],R[M+7]=0,R[M+8]=y.elements[6],R[M+9]=y.elements[7],R[M+10]=y.elements[8],R[M+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-M),M):y.toArray(R,M)}function h(y,R,M,E){const S=y.value,p=R+"_"+M;if(Array.isArray(S)){E[p]===void 0&&(E[p]=[]);const b=E[p];let P=!1;for(let T=0;T<S.length;T++)d(S[T],b,T)===!0&&(P=!0);return P}return d(S,E,p)}function d(y,R,M){if(R[M]===void 0)return typeof y=="number"||typeof y=="boolean"?R[M]=y:ArrayBuffer.isView(y)?R[M]=y.slice():R[M]=y.clone(),!0;{const E=R[M];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return R[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function _(y){const R=y.uniforms;let M=0;const E=16;for(let p=0,b=R.length;p<b;p++){const P=Array.isArray(R[p])?R[p]:[R[p]];for(let T=0,L=P.length;T<L;T++){const I=P[T],D=Array.isArray(I.value)?I.value:[I.value],O=Array.isArray(R[p])||Array.isArray(I.value);let k=M;for(let G=0,se=D.length;G<se;G++){const $=D[G],re=x($,O),me=M%E,Ce=me%re.boundary,Qe=me+Ce;M+=Ce,Qe!==0&&E-Qe<re.storage&&(M+=E-Qe),G===0&&(k=M),M+=re.storage}const j=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new j((M-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}const S=M%E;return S>0&&(M+=E-S),y.__size=M,y.__cache={},this}function x(y,R){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):et("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){const R=y.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}const yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let fi=null;function bv(){return fi===null&&(fi=new mh(yv,16,16,_s,gi),fi.name="DFG_LUT",fi.minFilter=Tn,fi.magFilter=Tn,fi.wrapS=Fi,fi.wrapT=Fi,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}class Ev{constructor(e={}){const{canvas:t=o0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Dn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const x=d,m=new Set([Ac,Tc,wc]),g=new Set([Dn,mi,$r,tr,yc,bc]),y=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,S=null;const p=[],b=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let L=!1,I=null,D=null,O=null,k=null;this._outputColorSpace=yn;let j=0,G=0,se=null,$=-1,re=null;const me=new Ft,Ce=new Ft;let Qe=null;const te=new Ye(0);let ve=0,Le=t.width,He=t.height,be=1,Ve=null,Pt=null;const $e=new Ft(0,0,Le,He),it=new Ft(0,0,Le,He);let _t=!1;const ie=new Yr,ge=new Lc;let de=!1,Ie=!1;const xe=new At,Ze=new U,Oe=new Ft,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function rt(){return se===null?be:1}let z=n;function Xt(A,B){return t.getContext(A,B)}let ct,Tt,_e,Nt,qe,Z,w,v,F,V,H,ae,oe,J,K,ue,we,N,ee,ce,pe,Ee,Te;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xc}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),z===null){const B="webgl2";if(z=Xt(B,A),z===null)throw Xt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(A){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),yt("WebGLRenderer: "+A.message),A}function Je(){ct=new A_(z),ct.init(),pe=new pv(z,ct),Tt=new g_(z,ct,e,pe),_e=new hv(z,ct),Tt.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),D=z.createFramebuffer(),O=z.createFramebuffer(),k=z.createFramebuffer(),Nt=new P_(z),qe=new Qx,Z=new dv(z,ct,_e,qe,Tt,pe,Nt),w=new T_(T),v=new Rp(z),Ee=new p_(z,v),F=new R_(z,v,Nt,Ee),V=new I_(z,F,v,Ee,Nt),N=new L_(z,Tt,Z),K=new __(qe),H=new Kx(T,w,ct,Tt,Ee,K),ae=new Mv(T,qe),oe=new ev,J=new av(ct),we=new d_(T,w,_e,V,_,l),ue=new uv(T,V,Tt),Te=new Sv(z,Nt,Tt,_e),ee=new m_(z,ct,Nt),ce=new C_(z,ct,Nt),Nt.programs=H.programs,T.capabilities=Tt,T.extensions=ct,T.properties=qe,T.renderLists=oe,T.shadowMap=ue,T.state=_e,T.info=Nt}x!==Dn&&(P=new N_(x,t.width,t.height,o,s,r));const fe=new xv(T,z);this.xr=fe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(A){A===void 0||A===be||(be=A,this.setSize(Le,He,!1))},this.getSize=function(A){return A.set(Le,He)},this.setSize=function(A,B,Q=!0){if(fe.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=A,He=B,t.width=Math.floor(A*be),t.height=Math.floor(B*be),Q===!0&&(t.style.width=A+"px",t.style.height=B+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Le*be,He*be).floor()},this.setDrawingBufferSize=function(A,B,Q){Le=A,He=B,be=Q,t.width=Math.floor(A*Q),t.height=Math.floor(B*Q),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(x===Dn){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(me)},this.getViewport=function(A){return A.copy($e)},this.setViewport=function(A,B,Q,X){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,B,Q,X),_e.viewport(me.copy($e).multiplyScalar(rt()).round())},this.getScissor=function(A){return A.copy(it)},this.setScissor=function(A,B,Q,X){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,B,Q,X),_e.scissor(Ce.copy(it).multiplyScalar(rt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(A){_e.setScissorTest(_t=A)},this.setOpaqueSort=function(A){Ve=A},this.setTransparentSort=function(A){Pt=A},this.getClearColor=function(A){return A.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Q=!0){let X=0;if(A){let Y=!1;if(se!==null){const Me=se.texture.format;Y=m.has(Me)}if(Y){const Me=se.texture.type,Ue=g.has(Me),Se=we.getClearColor(),Pe=we.getClearAlpha(),We=Se.r,Ke=Se.g,xt=Se.b;Ue?(y[0]=We,y[1]=Ke,y[2]=xt,y[3]=Pe,z.clearBufferuiv(z.COLOR,0,y)):(R[0]=We,R[1]=Ke,R[2]=xt,R[3]=Pe,z.clearBufferiv(z.COLOR,0,R))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),P!==null&&P.dispose(),we.dispose(),oe.dispose(),J.dispose(),Z.dispose(),qe.dispose(),w.dispose(),V.dispose(),F.dispose(),Ee.dispose(),Te.dispose(),H.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",jc),fe.removeEventListener("sessionend",ef),as.stop()};function ot(A){A.preventDefault(),co("WebGLRenderer: Context Lost."),L=!0}function ke(){co("WebGLRenderer: Context Restored."),L=!1;const A=Nt.autoReset,B=ue.enabled,Q=ue.autoUpdate,X=ue.needsUpdate,Y=ue.type;Je(),Nt.autoReset=A,ue.enabled=B,ue.autoUpdate=Q,ue.needsUpdate=X,ue.type=Y}function Ae(A){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){const B=A.target;B.removeEventListener("dispose",ft),Jt(B)}function Jt(A){$n(A),qe.remove(A)}function $n(A){const B=qe.get(A).programs;B!==void 0&&(B.forEach(function(Q){H.releaseProgram(Q)}),(A.isShaderMaterial||A.isNodeMaterial)&&H.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Q,X,Y,Me){B===null&&(B=st);const Ue=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Se=wd(A,B,Q,X,Y);_e.setMaterial(X,Ue);let Pe=Q.index,We=1;if(X.wireframe===!0){if(Pe=F.getWireframeAttribute(Q),Pe===void 0)return;We=2}const Ke=Q.drawRange,xt=Q.attributes.position;let ze=Ke.start*We,dt=(Ke.start+Ke.count)*We;Me!==null&&(ze=Math.max(ze,Me.start*We),dt=Math.min(dt,(Me.start+Me.count)*We)),Pe!==null?(ze=Math.max(ze,0),dt=Math.min(dt,Pe.count)):xt!=null&&(ze=Math.max(ze,0),dt=Math.min(dt,xt.count));const Gt=dt-ze;if(Gt<0||Gt===1/0)return;Ee.setup(Y,X,Se,Q,Pe);let Dt,Lt=ee;if(Pe!==null&&(Dt=v.get(Pe),Lt=ce,Lt.setIndex(Dt)),Y.isMesh)X.wireframe===!0?(_e.setLineWidth(X.wireframeLinewidth*rt()),Lt.setMode(z.LINES)):Lt.setMode(z.TRIANGLES);else if(Y.isLine){let un=X.linewidth;un===void 0&&(un=1),_e.setLineWidth(un*rt()),Y.isLineSegments?Lt.setMode(z.LINES):Y.isLineLoop?Lt.setMode(z.LINE_LOOP):Lt.setMode(z.LINE_STRIP)}else Y.isPoints?Lt.setMode(z.POINTS):Y.isSprite&&Lt.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const un=Y._multiDrawStarts,Fe=Y._multiDrawCounts,xn=Y._multiDrawCount,wt=Pe?v.get(Pe).bytesPerElement:1,os=qe.get(X).currentProgram.getUniforms();for(let hn=0;hn<xn;hn++)os.setValue(z,"_gl_DrawID",hn),Lt.render(un[hn]/wt,Fe[hn])}else if(Y.isInstancedMesh)Lt.renderInstances(ze,Gt,Y.count);else if(Q.isInstancedBufferGeometry){const un=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Fe=Math.min(Q.instanceCount,un);Lt.renderInstances(ze,Gt,Fe)}else Lt.render(ze,Gt)};function Qc(A,B,Q,X){I!==null&&A.isNodeMaterial&&I.setObject(X,A),de===!0&&K.setState(A,Q,!1),A.transparent===!0&&A.side===ei&&A.forceSinglePass===!1?(A.side=bn,A.needsUpdate=!0,gr(A,B,X),A.side=ms,A.needsUpdate=!0,gr(A,B,X),A.side=ei):gr(A,B,X)}this.compile=function(A,B,Q=null){Q===null&&(Q=A),I!==null&&I.renderStart(A,B,Q),S=J.get(Q),S.init(B),b.push(S),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),A!==Q&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Ie=this.localClippingEnabled,de=K.init(this.clippingPlanes,Ie),de===!0&&K.setGlobalState(this.clippingPlanes,B),I!==null&&ue.render(S.state.shadowsArray,Q,B);const X=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Me=Y.material;if(Me)if(Array.isArray(Me))for(let Ue=0;Ue<Me.length;Ue++){const Se=Me[Ue];Qc(Se,Q,B,Y),X.add(Se)}else Qc(Me,Q,B,Y),X.add(Me)}),S=b.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(A,B,Q=null){const X=this.compile(A,B,Q);return new Promise(Y=>{function Me(){if(X.forEach(function(Ue){const Pe=qe.get(Ue).currentProgram;(Pe===void 0||Pe.isReady())&&X.delete(Ue)}),X.size===0){Y(A);return}setTimeout(Me,10)}ct.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Uo=null;function bd(A){Uo&&Uo(A)}function jc(){as.stop()}function ef(){as.start()}const as=new Nh;as.setAnimationLoop(bd),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(A){Uo=A,fe.setAnimationLoop(A),A===null?as.stop():as.start()},fe.addEventListener("sessionstart",jc),fe.addEventListener("sessionend",ef),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(A,B);const Q=fe.enabled===!0&&fe.isPresenting===!0,X=P!==null&&(se===null||Q)&&P.begin(T,se);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(B),B=fe.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,B,se),S=J.get(A,b.length),S.init(B),S.state.textureUnits=Z.getTextureUnits(),b.push(S),xe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ge.setFromArrayCamera(B):ie.setFromProjectionMatrix(xe,ti,B.reversedDepth),Ie=this.localClippingEnabled,de=K.init(this.clippingPlanes,Ie),E=oe.get(A,p.length),E.init(),p.push(E),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){const Ue=T.xr.getDepthSensingMesh();Ue!==null&&Fo(Ue,B,-1/0,T.sortObjects)}Fo(A,B,0,T.sortObjects),E.finish(),I!==null&&I.updateLights(S.state.lightsArray),T.sortObjects===!0&&E.sort(Ve,Pt),gt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,gt&&we.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),de===!0&&K.beginShadows();const Y=S.state.shadowsArray;if(ue.render(Y,A,B),de===!0&&K.endShadows(),(X&&P.hasRenderPass())===!1){const Ue=E.opaque,Se=E.transmissive;if(S.setupLights(),B.isArrayCamera){const Pe=B.cameras;if(Se.length>0)for(let We=0,Ke=Pe.length;We<Ke;We++){const xt=Pe[We];nf(Ue,Se,A,xt)}gt&&we.render(A);for(let We=0,Ke=Pe.length;We<Ke;We++){const xt=Pe[We];tf(E,A,xt,xt.viewport)}}else Se.length>0&&nf(Ue,Se,A,B),gt&&we.render(A),tf(E,A,B)}se!==null&&G===0&&(Z.updateMultisampleRenderTarget(se),Z.updateRenderTargetMipmap(se)),X&&P.end(T),A.isScene===!0&&A.onAfterRender(T,A,B),Ee.resetDefaultState(),$=-1,re=null,b.pop(),b.length>0?(S=b[b.length-1],Z.setTextureUnits(S.state.textureUnits),de===!0&&K.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,I!==null&&I.renderEnd()};function Fo(A,B,Q,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){const Ue=B.isArrayCamera?ge:ie;if(!A.frustumCulled||A.intersectsFrustum(Ue)){X&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xe);const Se=V.update(A),Pe=A.material;Pe.visible&&E.push(A,Se,Pe,Q,Oe.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const Ue=B.isArrayCamera?ge:ie;if(!A.frustumCulled||A.intersectsFrustum(Ue)){const Se=V.update(A),Pe=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Oe.copy(Se.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(xe)),Array.isArray(Pe)){const We=Se.groups;for(let Ke=0,xt=We.length;Ke<xt;Ke++){const ze=We[Ke],dt=Pe[ze.materialIndex];dt&&dt.visible&&E.push(A,Se,dt,Q,Oe.z,ze,B)}}else Pe.visible&&E.push(A,Se,Pe,Q,Oe.z,null,B)}}}const Me=A.children;for(let Ue=0,Se=Me.length;Ue<Se;Ue++)Fo(Me[Ue],B,Q,X)}function tf(A,B,Q,X){const{opaque:Y,transmissive:Me,transparent:Ue}=A;S.setupLightsView(Q),de===!0&&K.setGlobalState(T.clippingPlanes,Q),X&&_e.viewport(me.copy(X)),Y.length>0&&sa(Y,B,Q),Me.length>0&&sa(Me,B,Q),Ue.length>0&&sa(Ue,B,Q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function nf(A,B,Q,X){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){const ze=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new di(1,1,{generateMipmaps:!0,type:ze?gi:Dn,minFilter:er,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}const Me=S.state.transmissionRenderTarget[X.id],Ue=X.viewport||me;Me.setSize(Ue.z*T.transmissionResolutionScale,Ue.w*T.transmissionResolutionScale);const Se=T.getRenderTarget(),Pe=T.getActiveCubeFace(),We=T.getActiveMipmapLevel();T.setRenderTarget(Me),T.getClearColor(te),ve=T.getClearAlpha(),ve<1&&T.setClearColor(16777215,.5),T.clear(),gt&&we.render(Q);const Ke=T.toneMapping;T.toneMapping=zi;const xt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),de===!0&&K.setGlobalState(T.clippingPlanes,X),sa(A,Q,X),Z.updateMultisampleRenderTarget(Me),Z.updateRenderTargetMipmap(Me),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let dt=0,Gt=B.length;dt<Gt;dt++){const Dt=B[dt],{object:Lt,geometry:un,material:Fe,group:xn}=Dt;if(Fe.side===ei&&Lt.layers.test(X.layers)){const wt=Fe.side;Fe.side=bn,Fe.needsUpdate=!0,sf(Lt,Q,X,un,Fe,xn),Fe.side=wt,Fe.needsUpdate=!0,ze=!0}}ze===!0&&(Z.updateMultisampleRenderTarget(Me),Z.updateRenderTargetMipmap(Me))}T.setRenderTarget(Se,Pe,We),T.setClearColor(te,ve),xt!==void 0&&(X.viewport=xt),T.toneMapping=Ke}function sa(A,B,Q){const X=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Me=A.length;Y<Me;Y++){const Ue=A[Y],{object:Se,geometry:Pe,group:We}=Ue;let Ke=Ue.material;Ke.allowOverride===!0&&X!==null&&(Ke=X),Se.layers.test(Q.layers)&&sf(Se,B,Q,Pe,Ke,We)}}function sf(A,B,Q,X,Y,Me){I!==null&&Y.isNodeMaterial&&I.setObject(A,Y),A.onBeforeRender(T,B,Q,X,Y,Me),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(T,B,Q,X,A,Me),Y.transparent===!0&&Y.side===ei&&Y.forceSinglePass===!1?(Y.side=bn,Y.needsUpdate=!0,T.renderBufferDirect(Q,B,X,Y,A,Me),Y.side=ms,Y.needsUpdate=!0,T.renderBufferDirect(Q,B,X,Y,A,Me),Y.side=ei):T.renderBufferDirect(Q,B,X,Y,A,Me),A.onAfterRender(T,B,Q,X,Y,Me)}function rf(A){let B=0;for(const Q of A)Q.texture!==null&&B++;return B}function gr(A,B,Q){B.isScene!==!0&&(B=st);const X=qe.get(A),Y=S.state.lights,Me=S.state.shadowsArray,Ue=Y.state.version,Se=H.getParameters(A,Y.state,Me,B,Q,S.state.lightProbeGridArray),Pe=H.getProgramCacheKey(Se);let We=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;const Ke=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=w.get(A.envMap||X.environment,Ke),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",ft),We=new Map,X.programs=We,X.programVariants=new Map);let xt=We.get(Pe);if(xt!==void 0){if(X.currentProgram===xt&&X.lightsStateVersion===Ue)return of(A,Se),xt}else Se.uniforms=H.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,Q,Se),A.onBeforeCompile(Se,T),xt=H.acquireProgram(Se,Pe),We.set(Pe,xt),X.uniforms=Se.uniforms;const ze=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=K.uniform),of(A,Se),X.needsLights=Ad(A),X.lightsStateVersion=Ue,X.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.sunLights.value=Y.state.sun,ze.sunLightShadows.value=Y.state.sunShadow,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.sunShadowMatrix.value=Y.state.sunShadowMatrix,ze.sunShadowCascade.value=Y.state.sunShadowCascade,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=rf(S.state.lightProbeGridArray),X.currentProgram=xt,X.uniformsList=null,xt}function Ed(A,B,Q,X,Y){const Me=qe.get(A),Ue=Me.currentProgram.id+","+X+","+Y;let Se=Me.programVariants.get(Ue);return Se===void 0?(Se=gr(A,B,Q),Me.programVariants.set(Ue,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=X,Me.toneMapping=Y),Se}function af(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Za.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function of(A,B){const Q=qe.get(A);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function wd(A,B,Q,X,Y){B.isScene!==!0&&(B=st),Z.resetTextureUnits();const Me=B.fog,Ue=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,Se=se===null?T.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Mt.workingColorSpace,Pe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,We=w.get(X.envMap||Ue,Pe),Ke=X.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,xt=!!Q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ze=!!Q.morphAttributes.position,dt=!!Q.morphAttributes.normal,Gt=!!Q.morphAttributes.color;let Dt=zi;X.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Dt=T.toneMapping);const Lt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,un=Lt!==void 0?Lt.length:0,Fe=qe.get(X),xn=S.state.lights;if(de===!0&&(Ie===!0||A!==re)){const Ut=A===re&&X.id===$;K.setState(X,A,Ut)}let wt=!1,os=!1;X.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==xn.state.version||Y.isBatchedMesh&&Fe.batching===!1||!Y.isBatchedMesh&&Fe.batching===!0||Y.isBatchedMesh&&Fe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Fe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Fe.instancing===!1||!Y.isInstancedMesh&&Fe.instancing===!0||Y.isSkinnedMesh&&Fe.skinning===!1||!Y.isSkinnedMesh&&Fe.skinning===!0||Y.isInstancedMesh&&Fe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Fe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Fe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Fe.instancingMorph===!1&&Y.morphTexture!==null||Fe.envMap!==We||X.fog===!0&&Fe.fog!==Me||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==K.numPlanes||Fe.numIntersection!==K.numIntersection)||Fe.vertexAlphas!==Ke||Fe.vertexTangents!==xt||Fe.morphTargets!==ze||Fe.morphNormals!==dt||Fe.morphColors!==Gt||Fe.morphTargetsCount!==un||Fe.numLightProbeGrids!==rf(S.state.lightProbeGridArray)?wt=!0:(Fe.outputColorSpace!==Se||Fe.toneMapping!==Dt)&&(os=!0):(wt=!0,Fe.__version=X.version);let hn=Fe.currentProgram;(wt===!0||os===!0)&&(hn=os===!0?Ed(X,B,Y,Se,Dt):gr(X,B,Y),I&&X.isNodeMaterial&&I.onUpdateProgram(X,hn,Fe));let ra=!1,Yi=!1,ls=!1;const bt=hn.getUniforms(),rn=Fe.uniforms;if(_e.useProgram(hn.program)&&(ra=!0,Yi=!0,ls=!0),X.id!==$&&($=X.id,Yi=!0),ra||re!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),bt.setValue(z,"projectionMatrix",A.projectionMatrix),bt.setValue(z,"viewMatrix",A.matrixWorldInverse);const en=bt.map.cameraPosition;en!==void 0&&en.setValue(z,Ze.setFromMatrixPosition(A.matrixWorld)),Tt.logarithmicDepthBuffer&&bt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&bt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),re!==A&&(re=A,Yi=!0,ls=!0)}if(Fe.needsLights&&(xn.state.sunShadowMap.length>0&&bt.setValue(z,"sunShadowMap",xn.state.sunShadowMap,Z),xn.state.directionalShadowMap.length>0&&bt.setValue(z,"directionalShadowMap",xn.state.directionalShadowMap,Z),xn.state.spotShadowMap.length>0&&bt.setValue(z,"spotShadowMap",xn.state.spotShadowMap,Z),xn.state.pointShadowMap.length>0&&bt.setValue(z,"pointShadowMap",xn.state.pointShadowMap,Z)),Y.isSkinnedMesh){bt.setOptional(z,Y,"bindMatrix"),bt.setOptional(z,Y,"bindMatrixInverse");const Ut=Y.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),bt.setValue(z,"boneTexture",Ut.boneTexture,Z))}Y.isBatchedMesh&&(bt.setOptional(z,Y,"batchingTexture"),bt.setValue(z,"batchingTexture",Y._matricesTexture,Z),bt.setOptional(z,Y,"batchingIdTexture"),bt.setValue(z,"batchingIdTexture",Y._indirectTexture,Z),bt.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&bt.setValue(z,"batchingColorTexture",Y._colorsTexture,Z));const qn=Q.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&N.update(Y,Q,hn),(Yi||Fe.receiveShadow!==Y.receiveShadow)&&(Fe.receiveShadow=Y.receiveShadow,bt.setValue(z,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=bv()),Yi){if(bt.setValue(z,"toneMappingExposure",T.toneMappingExposure),Fe.needsLights&&Td(rn,ls),Me&&X.fog===!0&&ae.refreshFogUniforms(rn,Me),ae.refreshMaterialUniforms(rn,X,be,He,S.state.transmissionRenderTarget[A.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const Ut=M;let en=0;for(const oi of S.state.lightProbeGridArray)oi.texture!==null&&(Ut.textures[en]=oi.texture,Ut.min[en]=oi.boundingBox.min,Ut.max[en]=oi.boundingBox.max,Ut.resolution[en]=oi.resolution,Ut.intensity[en]=oi.intensity,en++);for(const oi in Ut)Ut[oi].length=en;rn.probesSH.value=Ut.textures,rn.probesMin.value=Ut.min,rn.probesMax.value=Ut.max,rn.probesResolution.value=Ut.resolution,rn.probesIntensity.value=Ut.intensity}Za.upload(z,af(Fe),rn,Z)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Za.upload(z,af(Fe),rn,Z),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&bt.setValue(z,"center",Y.center),bt.setValue(z,"modelViewMatrix",Y.modelViewMatrix),bt.setValue(z,"normalMatrix",Y.normalMatrix),bt.setValue(z,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const Ut=X.uniformsGroups;for(let en=0,oi=Ut.length;en<oi;en++){const cf=Ut[en];Te.update(cf,hn),Te.bind(cf,hn)}}return hn}function Td(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Ad(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(A,B,Q){const X=qe.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),qe.get(A.texture).__webglTexture=B,qe.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const Q=qe.get(A);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Q=0){se=A,j=B,G=Q;let X=null,Y=!1,Me=!1;if(A){const Se=qe.get(A);if(Se.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(z.FRAMEBUFFER,Se.__webglFramebuffer),me.copy(A.viewport),Ce.copy(A.scissor),Qe=A.scissorTest,_e.viewport(me),_e.scissor(Ce),_e.setScissorTest(Qe),$=-1;return}else if(Se.__webglFramebuffer===void 0)Z.setupRenderTarget(A);else if(Se.__hasExternalTextures)Z.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ke=A.depthTexture;if(Se.__boundDepthTexture!==Ke){if(Ke!==null&&qe.has(Ke)&&(A.width!==Ke.image.width||A.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(A)}}const Pe=A.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);const We=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[B])?X=We[B][Q]:X=We[B],Y=!0):A.samples>0&&Z.useMultisampledRTT(A)===!1?X=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?X=We[Q]:X=We,me.copy(A.viewport),Ce.copy(A.scissor),Qe=A.scissorTest}else me.copy($e).multiplyScalar(be).round(),Ce.copy(it).multiplyScalar(be).round(),Qe=_t;if(Q!==0&&(X=D),_e.bindFramebuffer(z.FRAMEBUFFER,X)&&_e.drawBuffers(A,X),_e.viewport(me),_e.scissor(Ce),_e.setScissorTest(Qe),Y){const Se=qe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se.__webglTexture,Q)}else if(Me){const Se=B;for(let Pe=0;Pe<A.textures.length;Pe++){const We=qe.get(A.textures[Pe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pe,We.__webglTexture,Q,Se)}}else if(A!==null&&Q!==0){const Se=qe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Se.__webglTexture,Q)}$=-1};function lf(A){const B=qe.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Tt.textureFormatReadable(A.format),B.__typeReadable=Tt.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Q,X,Y,Me,Ue,Se=0){if(!(A&&A.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){const We=_e.getBoundFramebuffer(z.READ_FRAMEBUFFER);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Pe);try{const Ke=A.textures[Se],xt=Ke.format,ze=Ke.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Se);const dt=lf(Ke);if(dt.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&Q>=0&&Q<=A.height-Y&&z.readPixels(B,Q,X,Y,pe.convert(xt),pe.convert(ze),Me)}finally{_e.bindFramebuffer(z.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,B,Q,X,Y,Me,Ue,Se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(B>=0&&B<=A.width-X&&Q>=0&&Q<=A.height-Y){const We=_e.getBoundFramebuffer(z.READ_FRAMEBUFFER);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Pe);const Ke=A.textures[Se],xt=Ke.format,ze=Ke.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Se);const dt=lf(Ke);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Gt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Gt),z.bufferData(z.PIXEL_PACK_BUFFER,Me.byteLength,z.STREAM_READ),z.readPixels(B,Q,X,Y,pe.convert(xt),pe.convert(ze),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(z.READ_FRAMEBUFFER,We);const Dt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await l0(z,Dt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Gt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Me),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Gt),z.deleteSync(Dt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Q=0){const X=Math.pow(2,-Q),Y=Math.floor(A.image.width*X),Me=Math.floor(A.image.height*X),Ue=B!==null?B.x:0,Se=B!==null?B.y:0;Z.setTexture2D(A,0),_e.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Ue,Se,Y,Me),_e.unbindTexture()},this.copyTextureToTexture=function(A,B,Q=null,X=null,Y=0,Me=0){let Ue,Se,Pe,We,Ke,xt,ze,dt,Gt;const Dt=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(Q!==null)Ue=Q.max.x-Q.min.x,Se=Q.max.y-Q.min.y,Pe=Q.isBox3?Q.max.z-Q.min.z:1,We=Q.min.x,Ke=Q.min.y,xt=Q.isBox3?Q.min.z:0;else{const bt=Math.pow(2,-Y);Ue=Math.floor(A.width*bt),Se=Math.floor(A.height*bt),A.isDataArrayTexture?Pe=Dt.depth:A.isData3DTexture?Pe=Math.floor(Dt.depth*bt):Pe=1,We=0,Ke=0,xt=0}X!==null?(ze=X.x,dt=X.y,Gt=X.z):(ze=0,dt=0,Gt=0);const Lt=pe.convert(B.format),un=pe.convert(B.type);let Fe;B.isData3DTexture?(Z.setTexture3D(B,0),Fe=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Z.setTexture2DArray(B,0),Fe=z.TEXTURE_2D_ARRAY):(Z.setTexture2D(B,0),Fe=z.TEXTURE_2D),_e.activeTexture(z.TEXTURE0),_e.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),_e.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),_e.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const xn=_e.getParameter(z.UNPACK_ROW_LENGTH),wt=_e.getParameter(z.UNPACK_IMAGE_HEIGHT),os=_e.getParameter(z.UNPACK_SKIP_PIXELS),hn=_e.getParameter(z.UNPACK_SKIP_ROWS),ra=_e.getParameter(z.UNPACK_SKIP_IMAGES);_e.pixelStorei(z.UNPACK_ROW_LENGTH,Dt.width),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Dt.height),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,We),_e.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,xt);const Yi=A.isDataArrayTexture||A.isData3DTexture,ls=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const bt=qe.get(A),rn=qe.get(B),qn=qe.get(bt.__renderTarget),Ut=qe.get(rn.__renderTarget);_e.bindFramebuffer(z.READ_FRAMEBUFFER,qn.__webglFramebuffer),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let en=0;en<Pe;en++)Yi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,Y,xt+en),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qe.get(B).__webglTexture,Me,Gt+en)),z.blitFramebuffer(We,Ke,We+Ue,Ke+Se,ze,dt,ze+Ue,dt+Se,z.DEPTH_BUFFER_BIT,z.NEAREST);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||qe.has(A)){const bt=qe.get(A),rn=qe.get(B);_e.bindFramebuffer(z.READ_FRAMEBUFFER,O),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let qn=0;qn<Pe;qn++)Yi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.__webglTexture,Y,xt+qn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bt.__webglTexture,Y),ls?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rn.__webglTexture,Me,Gt+qn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,rn.__webglTexture,Me),Y!==0?z.blitFramebuffer(We,Ke,We+Ue,Ke+Se,ze,dt,ze+Ue,dt+Se,z.COLOR_BUFFER_BIT,z.NEAREST):ls?z.copyTexSubImage3D(Fe,Me,ze,dt,Gt+qn,We,Ke,Ue,Se):z.copyTexSubImage2D(Fe,Me,ze,dt,We,Ke,Ue,Se);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ls?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Fe,Me,ze,dt,Gt,Ue,Se,Pe,Lt,un,Dt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Fe,Me,ze,dt,Gt,Dt.width,Dt.height,Pe,Lt,Dt.data):z.texSubImage3D(Fe,Me,ze,dt,Gt,Ue,Se,Pe,Lt,un,Dt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Me,ze,dt,Ue,Se,Lt,un,Dt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Me,ze,dt,Dt.width,Dt.height,Lt,Dt.data):z.texSubImage2D(z.TEXTURE_2D,Me,ze,dt,Ue,Se,Lt,un,Dt);_e.pixelStorei(z.UNPACK_ROW_LENGTH,xn),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,os),_e.pixelStorei(z.UNPACK_SKIP_ROWS,hn),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,ra),Me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Fe),_e.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&Z.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Z.setTextureCube(A,0):A.isData3DTexture?Z.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Z.setTexture2DArray(A,0):Z.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){j=0,G=0,se=null,_e.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}const $h="clover-and-kin-save-v1",qh=1,An=["carrot","strawberry","sunflower","pumpkin"],On={carrot:{id:"carrot",name:"Carrot",seedPrice:4,sellPrice:11,yieldMin:1,yieldMax:2,growTime:6,height:.72,color:"#ff9848"},strawberry:{id:"strawberry",name:"Strawberry",seedPrice:8,sellPrice:22,yieldMin:1,yieldMax:2,growTime:6,height:.55,color:"#f25d62"},sunflower:{id:"sunflower",name:"Sunflower",seedPrice:12,sellPrice:36,yieldMin:1,yieldMax:1,growTime:6,height:1.9,color:"#ffd44f"},pumpkin:{id:"pumpkin",name:"Pumpkin",seedPrice:20,sellPrice:64,yieldMin:1,yieldMax:1,growTime:6,height:.6,color:"#ff9f46"}},pi=6,Or=6,rr=30,_n=4,Ao=25,wv=20,Tv=25,Av=750,Ro=2,Oa=4.9,Yh=[{id:"hoe",label:"Hoe",icon:"i-hoe",key:"1"},{id:"seeds",label:"Seeds",icon:"i-seed",key:"2"},{id:"water",label:"Water",icon:"i-water",key:"3"},{id:"harvest",label:"Harvest",icon:"i-basket",key:"4"}],Hn={cat:{id:"cat",label:"Cat",avatar:"av-cat",palette:{main:"#f3b18a",accent:"#dd9169",belly:"#fff2e3",inner:"#ffb6c1",nose:"#e88695"},trait:"Sweet & dreamy",quips:["Purrr... that is the spot!","You are my favorite human.","I dreamed of a sunny windowsill.","More cuddles, please!"],loveQuips:["My heart does a little flip for you!","You make every day feel cozy."]},dog:{id:"dog",label:"Puppy",avatar:"av-dog",palette:{main:"#e7ab5f",accent:"#c48743",belly:"#fff1dc",inner:"#ffb6c1",nose:"#5b3a2a"},trait:"Goofy & loyal",quips:["Woof! Best farmer ever!","I fetched you a smile!","Can we play fetch later?","Tail wags for you!"],loveQuips:["I saved you the biggest stick!","You are my happy place."]},bunny:{id:"bunny",label:"Bunny",avatar:"av-bunny",palette:{main:"#fff1de",accent:"#e8d2ba",belly:"#ffffff",inner:"#ffb6c8",nose:"#ff93a8"},trait:"Gentle & bookish",quips:["*nose wiggle* I like you!","I found a four-leaf clover!","Shall we read under the tree?","Your hugs are so warm."],loveQuips:["Every story is better with you in it.","My whiskers twitch when you smile."]},pig:{id:"pig",label:"Piglet",avatar:"av-pig",palette:{main:"#f7aabd",accent:"#e78ca3",belly:"#ffdbe4",inner:"#ff8faa",nose:"#ff89a1"},trait:"Chatty & cheerful",quips:["Oink! Got any snacks?","I rolled in the best mud puddle!","Let us have a picnic!","You are bacon me blush!"],loveQuips:["You are my little truffle in a haystack.","Snuggle oink!"]},duck:{id:"duck",label:"Duckling",avatar:"av-duck",palette:{main:"#ffdf6e",accent:"#f0b63e",belly:"#fff3c2",inner:"#ffb6c1",nose:"#ff9d3f",beak:"#ff9d3f"},trait:"Bright & brave",quips:["Quack! You are my favorite!","The pond is perfect today!","Let us waddle together!","I quacked a little joke!"],loveQuips:["You make my feathers fluff up!","Together we can weather any pond."]},fox:{id:"fox",label:"Fox",avatar:"av-fox",palette:{main:"#ef8a4e",accent:"#c96432",belly:"#fff3e0",inner:"#ffb6c1",nose:"#4a3028"},trait:"Clever & shy",quips:["Hehe... do not tell anyone I like cuddles.","I collected a shiny pebble for you.","The sunset looks like marmalade.","Stay close, okay?"],loveQuips:["You found the way into my shy heart.","I would share my last berry with you."]}},Wn=[{id:"mochi",name:"Mochi",species:"cat",friendship:45,home:{x:-4.2,z:2.5,r:2.3},color:"#ff9db5"},{id:"biscuit",name:"Biscuit",species:"dog",friendship:60,home:{x:1.2,z:-2.3,r:2.4},color:"#ffcf70"},{id:"clover",name:"Clover",species:"bunny",friendship:30,home:{x:-12.2,z:-2.6,r:2.6},color:"#9fdc9d"},{id:"truffle",name:"Truffle",species:"pig",friendship:50,home:{x:10.4,z:2,r:2.5},color:"#ffa7c2"},{id:"pippin",name:"Pippin",species:"duck",friendship:35,home:{x:-2,z:6.8,r:2},color:"#ffe27a"},{id:"juniper",name:"Juniper",species:"fox",friendship:25,home:{x:8.7,z:-8.2,r:2.2},color:"#ffb07f"}],Jh=["Poppy","Peanut","Pebble","Honey","Sprout","Dumpling","Waffle","Pip","Doodle","Sugar","Bean","Biscuit","Mochi","Clover","Pumpkin","Petal","Custard","Noodle"],Ai={cols:6,rows:4,x0:2.1,z0:.05,gap:1.35},ki=[{id:"tilled",group:"FARM",label:"Till a plot with the hoe"},{id:"planted",group:"FARM",label:"Plant a seed"},{id:"watered",group:"FARM",label:"Water a growing crop"},{id:"harvested",group:"FARM",label:"Harvest a ripe crop"},{id:"petted",group:"LOVE",label:"Pet one of your pals"},{id:"fullHeart",group:"LOVE",label:"Fill a pal's heart meter"},{id:"coupled",group:"LOVE",label:"Match two sweethearts"},{id:"wedding",group:"LOVE",label:"Hold a wedding under the arch"},{id:"baby",group:"LOVE",label:"Welcome a baby into the family"}],bu={farm:["Pick the Hoe, then interact with a wild plot to till it.","Plant seeds, water them, and watch three growth stages.","Harvest ripe crops, then sell them at the Market for coins."],love:["Pet pals and give them treats to fill their 4 hearts.","Open Love, pick two full-heart singles, and match them.","Plan a wedding for 30 coins, then welcome up to two babies."]},Ar=new U;function kn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ar.copy(e),Ar[n]=0,Ar.normalize();const c=.5*a/(a+o),f=1-Ar.angleTo(i)/l;return Math.sign(Ar[t])===1?f*c:o/(a+o)+c+c*(1-f)}class kc extends Ts{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new U,c=new U,f=new U(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,_=u.length/6,x=new U,m=.5/a;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=f.x*Math.sign(l.x)+c.x*r,u[g+1]=f.y*Math.sign(l.y)+c.y*r,u[g+2]=f.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/_)){case 0:x.set(1,0,0),d[y+0]=kn(x,c,"z","y",r,n),d[y+1]=1-kn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-kn(x,c,"z","y",r,n),d[y+1]=1-kn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-kn(x,c,"x","z",r,e),d[y+1]=kn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-kn(x,c,"x","z",r,e),d[y+1]=1-kn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-kn(x,c,"x","y",r,e),d[y+1]=1-kn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=kn(x,c,"x","y",r,e),d[y+1]=1-kn(x,c,"y","x",r,t);break}}static fromJSON(e){return new kc(e.width,e.height,e.depth,e.segments,e.radius)}}function Co(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=n.getContext("2d");t(s,i,e);const r=new _h(n);return r.colorSpace=yn,r.anisotropy=4,r.needsUpdate=!0,r}let za,Ba,ka,Ga;function Zh(){return za||(za=Co(128,128,i=>{i.clearRect(0,0,128,128),i.save(),i.translate(64,60),i.scale(2.45,2.45),i.shadowColor="rgba(0,0,0,.22)",i.shadowBlur=4,i.shadowOffsetY=2,i.beginPath(),i.moveTo(0,17),i.bezierCurveTo(-23,1,-24,-19,-10,-22),i.bezierCurveTo(-4,-23.5,0,-18,0,-13.5),i.bezierCurveTo(0,-18,4,-23.5,10,-22),i.bezierCurveTo(24,-19,23,1,0,17),i.closePath(),i.fillStyle="#ffffff",i.fill(),i.restore()}),za)}function Gc(){return Ba||(Ba=Co(128,128,i=>{i.clearRect(0,0,128,128);const e=i.createRadialGradient(64,64,2,64,64,60);e.addColorStop(0,"rgba(255,255,255,.85)"),e.addColorStop(.35,"rgba(255,255,255,.28)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128),i.translate(64,64),i.fillStyle="#ffffff",i.beginPath();for(let t=0;t<8;t++){const n=t/8*Math.PI*2-Math.PI/2,s=t%2===0?54:12,r=Math.cos(n)*s,a=Math.sin(n)*s;t===0?i.moveTo(r,a):i.lineTo(r,a)}i.closePath(),i.fill()}),Ba)}function Rv(){return ka||(ka=Co(64,64,i=>{i.clearRect(0,0,64,64);const e=i.createRadialGradient(32,32,2,32,32,31);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.72,"rgba(255,255,255,.95)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.beginPath(),i.ellipse(32,32,28,20,.5,0,Math.PI*2),i.fill()}),ka)}function Vi(){return Ga||(Ga=Co(128,128,i=>{i.clearRect(0,0,128,128);const e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.22,"rgba(255,255,255,.62)"),e.addColorStop(.55,"rgba(255,255,255,.18)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}),Ga)}const Eu=new Map;function C(i,e={}){const t=String(i)+"|"+JSON.stringify(e);let n=Eu.get(t);return n||(n=new Ui({color:i,roughness:.86,metalness:0,...e}),Eu.set(t,n)),n}function wu(i,e={}){return new Ui({color:i,roughness:.86,metalness:0,...e})}function Ka(i,e,t,n=.08,s=2){const r=Math.max(.005,Math.min(n,Math.min(i,e,t)*.48));return new kc(i,e,t,s,r)}function nt(i,e,t,n=0,s=0,r=0,a={}){const o=new Et(e,t);return o.position.set(n,s,r),a.rot&&o.rotation.set(a.rot[0],a.rot[1],a.rot[2]),a.scale&&(Array.isArray(a.scale)?o.scale.set(a.scale[0],a.scale[1],a.scale[2]):o.scale.setScalar(a.scale)),o.castShadow=a.cast!==!1,o.receiveShadow=a.receive!==!1,a.name&&(o.name=a.name),i.add(o),o}function ne(i,e,t,n,s,r,a,o,l,c={}){return nt(i,Ka(e,t,n,s),r,a,o,l,c)}function W(i,e,t,n,s,r,a=[1,1,1],o={}){return nt(i,new an(e,o.seg||16,o.rings||12),t,n,s,r,{...o,scale:a})}function gl(i,e,t,n,s,r,a=[1,1,1],o={}){return nt(i,new Fc(e,o.detail??1),t,n,s,r,{...o,scale:a})}function ye(i,e,t,n,s,r,a,o,l={}){return nt(i,new Fn(e,t,n,l.seg||14,1,!!l.open),s,r,a,o,l)}function mn(i,e,t,n,s,r,a,o={}){return nt(i,new ii(e,t,o.seg||12),n,s,r,a,o)}function Qt(i,e,t,n,s,r,a,o={}){return nt(i,new ns(e,t,o.radialSeg||8,o.tubularSeg||24,o.arc??Math.PI*2),n,s,r,a,o)}function Qa(i,e,t,n,s,r,a,o={}){return nt(i,new Jr(e,t,5,10),n,s,r,a,o)}function Kh(i,e={}){const t=e.width||512,n=e.height||160,s=document.createElement("canvas");s.width=t,s.height=n;const r=s.getContext("2d");if(e.background!=="transparent"){r.fillStyle=e.background||"#8b5a3c";const l=e.radius??26;r.beginPath(),r.roundRect(4,4,t-8,n-8,l),r.fill(),r.lineWidth=10,r.strokeStyle=e.border||"#6f442c",r.stroke()}else r.clearRect(0,0,t,n);r.textAlign="center",r.textBaseline="middle";const a=Array.isArray(i)?i:[i];a.forEach((l,c)=>{const f=c===0?e.size||66:e.subSize||28;r.font=`${c===0?600:700} ${f}px ${c===0?"Fredoka":"Nunito"}, "Trebuchet MS", sans-serif`,r.fillStyle=c===0?e.color||"#fff4dc":e.subColor||"#ffe0b5";const u=a.length===1?n/2+2:c===0?n*.42:n*.78;r.fillText(l,t/2,u)});const o=new _h(s);return o.colorSpace=yn,o.anisotropy=4,o.needsUpdate=!0,o}function Cv(){const i=new De;i.name="player";const e=new De;i.add(e);const t=C("#ffd8bc"),n=C("#704a32"),s=C("#5f8fd2"),r=C("#4f7dbb"),a=C("#fff4df"),o=C("#76503a"),l=C("#513529"),c=C("#3a2a28"),f={root:i,rig:e,tools:{}},u=M=>{const E=new De;return E.position.set(M*.17,.64,0),ne(E,.25,.36,.28,.1,s,0,-.2,0),ne(E,.29,.21,.4,.09,o,0,-.45,.06),ne(E,.31,.065,.43,.03,l,0,-.535,.06),e.add(E),E};f.legL=u(-1),f.legR=u(1),ne(e,.68,.48,.46,.19,s,0,.87,0),ne(e,.66,.35,.44,.15,a,0,1.17,0),ne(e,.39,.37,.07,.05,s,0,1.06,.225),ne(e,.075,.33,.075,.03,s,-.185,1.24,.2,{rot:[.18,0,.02]}),ne(e,.075,.33,.075,.03,s,.185,1.24,.2,{rot:[.18,0,-.02]}),W(e,.045,C("#ffd15c"),-.155,1.13,.268,[1,1,.6],{cast:!1}),W(e,.045,C("#ffd15c"),.155,1.13,.268,[1,1,.6],{cast:!1}),ne(e,.22,.13,.035,.04,r,0,.9,.24,{cast:!1}),W(e,.045,C("#ff9aa9"),0,.91,.265,[1.1,.95,.35],{cast:!1});const h=M=>{const E=new De;return E.position.set(M*.43,1.22,0),W(E,.145,a,0,-.04,0,[1,.95,1]),Qa(E,.105,.2,a,0,-.22,0),W(E,.125,t,0,-.41,.01,[1,.95,.95]),e.add(E),E};f.armL=h(-1),f.armR=h(1);const d=new De;d.position.set(0,1.68,0),e.add(d),f.head=d,W(d,.38,t,0,0,0,[1,.98,.96]),W(d,.4,n,0,.05,-.07,[1.02,1,.95]),W(d,.115,n,-.34,0,.03,[1,1.1,.9]),W(d,.115,n,.34,0,.03,[1,1.1,.9]),W(d,.15,n,-.2,.21,.26,[1.05,.62,.55],{cast:!1}),W(d,.17,n,0,.24,.28,[1.05,.58,.55],{cast:!1}),W(d,.14,n,.21,.21,.26,[1,.6,.55],{cast:!1});const _=new an(.062,14,12);f.eyeL=nt(d,_,c,-.135,.025,.345,{scale:[1,1.16,.55],cast:!1}),f.eyeR=nt(d,_,c,.135,.025,.345,{scale:[1,1.16,.55],cast:!1}),W(d,.021,C("#ffffff",{emissive:"#ffffff",emissiveIntensity:.15}),-.117,.052,.378,[1,1,.7],{cast:!1}),W(d,.021,C("#ffffff",{emissive:"#ffffff",emissiveIntensity:.15}),.153,.052,.378,[1,1,.7],{cast:!1});const x=C("#ff94a8",{transparent:!0,opacity:.62,roughness:1});W(d,.078,x,-.255,-.075,.285,[1,.58,.28],{cast:!1}),W(d,.078,x,.255,-.075,.285,[1,.58,.28],{cast:!1}),nt(d,new ns(.058,.014,6,14,Math.PI),C("#9b5b46"),0,-.052,.36,{rot:[.12,0,Math.PI],cast:!1}),W(d,.027,C("#f3b596"),0,-.015,.382,[1,.8,.5],{cast:!1});const m=new De;m.position.set(0,.265,0),m.rotation.set(.05,0,-.075),d.add(m),f.hat=m,ye(m,.61,.63,.055,C("#f1cd7c"),0,0,0,{seg:24}),ye(m,.34,.39,.31,C("#f7d98e"),0,.17,0,{seg:20}),ye(m,.393,.393,.09,C("#ff7d6d"),0,.075,0,{seg:20});const g=new De;g.position.set(.27,.095,.27),g.rotation.y=.7;for(let M=0;M<5;M++){const E=M/5*Math.PI*2;W(g,.055,C("#fff7e8"),Math.cos(E)*.075,Math.sin(E)*.075,.02,[1,1,.35],{cast:!1})}W(g,.05,C("#ffd452"),0,0,.045,[1,1,.6],{cast:!1}),m.add(g);const y=new De;y.position.set(.57,.99,.22),y.rotation.set(.12,0,-.3),e.add(y),f.toolMount=y;for(const M of["hoe","seeds","water","harvest"]){const E=Lv(M);E.visible=!1,y.add(E),f.tools[M]=E}const R=new Et(new ps(.55,24),new ri({color:2569503,transparent:!0,opacity:.18,depthWrite:!1}));return R.rotation.x=-Math.PI/2,R.position.y=.025,i.add(R),f.blob=R,f}function mr(i,e){for(const t of Object.keys(i.tools))i.tools[t].visible=t===e}function Pv(i,e,t,n=0){const{rig:s,legL:r,legR:a,armL:o,armR:l,head:c,toolMount:f,tools:u}=i,h=n>0?Math.sin(Math.min(1,n)*Math.PI):0;if(t){const d=Math.sin(e*10.5);s.position.y=Math.abs(Math.sin(e*10.5))*.065,s.rotation.z=d*.025,s.rotation.x=.045,r.rotation.x=d*.72,a.rotation.x=-d*.72,o.rotation.x=-d*.55,l.rotation.x=d*.42,o.rotation.z=-.16,l.rotation.z=.16,c.rotation.z=-d*.025,c.rotation.x=-.03,f.rotation.x=.12+d*.12,f.rotation.z=-.3}else s.position.y=Math.sin(e*2.1)*.014,s.rotation.z=Math.sin(e*1.1)*.012,s.rotation.x=0,r.rotation.x=0,a.rotation.x=0,o.rotation.x=Math.sin(e*2.1)*.045,l.rotation.x=Math.sin(e*2.1+.8)*.035,o.rotation.z=-.17,l.rotation.z=.17,c.rotation.z=Math.sin(e*.9)*.025,c.rotation.x=Math.sin(e*1.3)*.015,f.rotation.x=.12,f.rotation.z=-.3;h>0&&(l.rotation.x=-1.35*h,l.rotation.z=.1,o.rotation.x=-.35*h,s.rotation.x=-.12*h,s.position.y+=.03*h,f.rotation.x=.12-1.65*h,f.rotation.z=-.3-.25*h,c.rotation.x=.12*h)}function Lv(i){const e=new De,t=C("#b77a4c"),n=C("#956039"),s=C("#aeb8c2",{metalness:.35,roughness:.45}),r=C("#7f8c98",{metalness:.3,roughness:.5});if(i==="hoe")ye(e,.034,.04,1.05,t,0,.3,0,{seg:8}),ye(e,.048,.048,.11,n,0,-.2,0,{seg:8}),ne(e,.34,.085,.11,.03,s,.13,.8,0),ne(e,.13,.19,.055,.025,r,.27,.73,0,{rot:[0,0,.2]});else if(i==="seeds")W(e,.18,C("#d3a16a"),0,.3,0,[1,1.15,.82]),Qt(e,.105,.032,C("#a56b41"),0,.48,0,{rot:[Math.PI/2,0,0],cast:!1}),W(e,.065,C("#5fb35c"),-.07,.62,0,[.6,1.25,.45],{rot:[0,0,.5],cast:!1}),W(e,.065,C("#7acb68"),.07,.64,0,[.6,1.25,.45],{rot:[0,0,-.5],cast:!1}),W(e,.045,C("#ff9aa7"),0,.31,.15,[1,.95,.25],{cast:!1}),W(e,.035,C("#8d5a38"),.14,.15,.06,[1,.8,1],{cast:!1}),W(e,.03,C("#8d5a38"),-.12,.11,.1,[1,.8,1],{cast:!1});else if(i==="water"){const a=new De;a.position.y=.3,a.rotation.z=-.12,e.add(a),ye(a,.155,.185,.32,C("#79c4d6"),0,.02,0,{seg:16}),ye(a,.17,.17,.055,C("#5ba6bb"),0,.18,0,{seg:16}),ye(a,.04,.075,.42,C("#6ab6c9"),-.27,.12,0,{rot:[0,0,1],seg:10}),W(a,.095,C("#5ba6bb"),-.46,.25,0,[1,.45,1],{rot:[0,0,-.3]}),Qt(a,.17,.035,C("#5ba6bb"),.2,.06,0,{arc:Math.PI*1.15,rot:[0,0,-1.4],cast:!1});for(let o=0;o<3;o++)W(a,.03,C("#bfe9f5",{emissive:"#8fd5ec",emissiveIntensity:.2}),-.53-o*.055,.5+o*.02,.02*(o-1),[1,1.2,1],{cast:!1})}else i==="harvest"&&(ye(e,.25,.17,.3,C("#c9915a"),0,.25,0,{seg:14}),Qt(e,.25,.035,C("#b17b48"),0,.4,0,{rot:[Math.PI/2,0,0],cast:!1}),Qt(e,.25,.035,C("#b17b48"),0,.42,0,{arc:Math.PI,cast:!1}),Qt(e,.235,.016,C("#a97241"),0,.25,0,{rot:[Math.PI/2,0,0],cast:!1}),W(e,.12,C("#ff9a45"),-.07,.45,.02,[1,1,1]),W(e,.095,C("#ef575e"),.1,.44,.05,[1,1,1]),W(e,.085,C("#ffd45a"),.02,.48,-.09,[1,1,1]),W(e,.06,C("#69b65c"),.06,.52,.02,[.65,1.2,.5],{rot:[0,0,-.6],cast:!1}));return e}function Qh(i,e={}){const n={...Hn[i.species].palette,...i.palette||{}},s=new De;s.name=`pet-${i.id}`;const r=new De;s.add(r);const a={rig:r,legs:[],eyes:[],wings:[],tail:null,earL:null,earR:null,headG:null},o=C(n.main),l=C(n.accent||n.main),c=C(n.belly),f=C(n.inner||"#ffb6c1"),u=C("#3c2a27"),h=C("#ffffff",{emissive:"#ffffff",emissiveIntensity:.15}),d=C("#ff8fa5",{transparent:!0,opacity:.55,roughness:1}),_=i.species==="fox"?n.accent:n.main,x=i.species==="fox"?C("#55362d"):l;if(i.species!=="duck")for(const[T,L]of[[-1,1],[1,1],[-1,-1],[1,-1]]){const I=new De;I.position.set(T*.24,.5,L*.24),ye(I,.12,.135,.34,C(_),0,-.17,0,{seg:10}),W(I,.15,x,0,-.34,.035,[1.02,.72,1.18]),r.add(I),a.legs.push(I)}else{const T=C(n.beak||"#ff9d3f");for(const L of[-1,1]){const I=new De;I.position.set(L*.2,.3,0),ye(I,.055,.065,.24,T,0,-.11,0,{seg:9}),W(I,.15,T,0,-.24,.07,[1.15,.38,1.45]),r.add(I),a.legs.push(I)}}W(r,.5,o,0,.82,0,[1.02,.9,1.08]),W(r,.37,c,0,.77,.27,[.86,.78,.58],{cast:!1});const m=new De;m.position.set(0,1.35,.21),r.add(m),a.headG=m;const g=(i.species==="dog"||i.species==="cat"||i.species==="bunny",o);W(m,.46,g,0,0,0,[1.04,.95,.98]);const y=new an(.068,14,12),R=nt(m,y,u,-.16,.035,.405,{scale:[1,1.16,.55],cast:!1}),M=nt(m,y,u,.16,.035,.405,{scale:[1,1.16,.55],cast:!1});a.eyes.push(R,M),W(m,.025,h,-.14,.068,.442,[1,1,.7],{cast:!1}),W(m,.025,h,.18,.068,.442,[1,1,.7],{cast:!1}),W(m,.09,d,-.295,-.075,.335,[1,.6,.28],{cast:!1}),W(m,.09,d,.295,-.075,.335,[1,.6,.28],{cast:!1});const E=(T,L=1)=>{W(m,.21*L,T,0,-.1,.405,[1.25,.78,.75],{cast:!1})},S=(T,L=.078)=>{W(m,L,T,0,-.025,.57,[1.15,.82,.75],{cast:!1})},p=(T=-.1,L=.56,I="#8b5a48")=>{const D=new De;D.position.set(0,T,L),nt(D,new ns(.06,.013,5,12,Math.PI),C(I),-.06,0,0,{rot:[0,0,Math.PI],cast:!1}),nt(D,new ns(.06,.013,5,12,Math.PI),C(I),.06,0,0,{rot:[0,0,Math.PI],cast:!1}),m.add(D)};if(i.species==="cat"){for(const D of[-1,1]){const O=new De;O.position.set(D*.255,.36,.06),O.rotation.z=-D*.18,mn(O,.19,.34,o,0,.12,0,{seg:5,rot:[0,Math.PI/5,0]}),mn(O,.105,.2,f,0,.1,.055,{seg:5,rot:[0,Math.PI/5,0],cast:!1}),m.add(O),D<0?a.earL=O:a.earR=O}E(c,.8),S(C(n.nose||"#e88695"),.072),p(-.11,.555,"#9a6a52"),W(m,.07,l,0,.33,.295,[.55,1.15,.3],{cast:!1}),W(m,.06,l,-.1,.31,.305,[.5,1.05,.3],{rot:[0,0,.35],cast:!1}),W(m,.06,l,.1,.31,.305,[.5,1.05,.3],{rot:[0,0,-.35],cast:!1});const T=C("#fff7ec",{roughness:.9});for(const D of[-1,1])for(let O=-1;O<=1;O++){const k=ye(m,.011,.008,.28,T,D*.42,-.08+O*.055,.42,{rot:[0,0,Math.PI/2+D*O*.16],seg:5,cast:!1});k.castShadow=!1}const L=new De;L.position.set(0,.84,-.42);const I=new uo([new U(0,0,0),new U(-.12,.05,-.28),new U(-.1,.38,-.38),new U(.1,.56,-.33)]);nt(L,new Oc(I,16,.085,8,!1),l,0,0,0),W(L,.095,c,.1,.56,-.33,[1,1,1],{cast:!1}),r.add(L),a.tail=L}else if(i.species==="dog"){E(c,1.05),S(C(n.nose||"#5b3a2a"),.085),p(-.14,.585,"#8b5a48"),W(m,.075,C("#ff94a4"),.02,-.245,.54,[.62,.9,.35],{cast:!1}),W(m,.105,l,.17,.06,.37,[1,1.05,.225],{cast:!1});for(const L of[-1,1]){const I=new De;I.position.set(L*.39,.25,.02),I.rotation.z=L*.3,W(I,.21,l,0,-.14,0,[.56,1.2,.62]),m.add(I),L<0?a.earL=I:a.earR=I}W(m,.05,c,-.15,.2,.375,[1.1,.55,.3],{cast:!1}),W(m,.05,c,.16,.2,.375,[1.1,.55,.3],{cast:!1});const T=new De;T.position.set(0,.88,-.42),T.rotation.x=-.7,Qa(T,.075,.26,l,0,.15,0),W(T,.08,c,0,.33,0,[1,1,1],{cast:!1}),r.add(T),a.tail=T}else if(i.species==="bunny"){for(const T of[-1,1]){const L=new De;L.position.set(T*.175,.36,.02),L.rotation.z=-T*.11,Qa(L,.105,.38,o,0,.25,0),Qa(L,.06,.28,f,0,.25,.055,{cast:!1}),m.add(L),T<0?a.earL=L:a.earR=L}E(c,.7),S(C(n.nose||"#ff93a8"),.058),p(-.11,.55,"#ad8773"),W(m,.04,f,0,.12,.46,[.85,1.3,.3],{cast:!1}),W(r,.2,C("#ffffff",{roughness:1}),0,.82,-.5,[1,1,1]),Qt(r,.29,.055,C("#72b86d"),0,1,.05,{rot:[Math.PI/2-.15,0,0]}),W(r,.11,C("#72b86d"),0,.92,.31,[1,1.1,.55],{cast:!1})}else if(i.species==="pig"){for(const I of[-1,1]){const D=new De;D.position.set(I*.3,.36,.07),D.rotation.z=-I*.55,mn(D,.17,.28,l,0,.11,0,{seg:4,rot:[0,Math.PI/4,0]}),m.add(D),I<0?a.earL=D:a.earR=D}W(m,.2,C(n.nose||"#ff89a1"),0,-.085,.43,[1.22,.95,.72]);const T=C("#d56582");W(m,.04,T,-.075,-.085,.565,[.8,1.25,.4],{cast:!1}),W(m,.04,T,.075,-.085,.565,[.8,1.25,.4],{cast:!1}),W(r,.17,l,.35,.95,.12,[.75,.85,.35],{rot:[0,.9,0],cast:!1}),W(r,.12,l,-.37,.72,.14,[.6,.8,.3],{rot:[0,-1.1,0],cast:!1});const L=new De;L.position.set(0,.88,-.48),Qt(L,.11,.037,l,0,.04,-.03,{arc:Math.PI*1.55,rot:[.2,.5,.2]}),r.add(L),a.tail=L}else if(i.species==="duck"){const T=C(n.beak||"#ff9d3f");W(m,.17,T,0,-.085,.46,[1.75,.52,1.05]),W(m,.13,C("#f08a2f"),0,-.15,.43,[1.5,.36,.95],{cast:!1});for(let L=-1;L<=1;L++){const I=mn(m,.065,.2,l,L*.085,.49,0,{seg:7,rot:[.1,0,L*-.35]});I.castShadow=!1}for(const L of[-1,1]){const I=new De;I.position.set(L*.46,.87,0),I.rotation.z=L*.2,W(I,.27,l,0,-.05,0,[.26,.72,1.05]),r.add(I),a.wings.push(I)}mn(r,.13,.26,l,0,.93,-.48,{rot:[-1,0,0],seg:8,cast:!1})}else if(i.species==="fox"){E(c,.9),S(C(n.nose||"#4a3028"),.078),p(-.11,.55,"#8b5a48"),W(m,.2,c,-.26,-.1,.27,[1,.78,.5],{cast:!1}),W(m,.2,c,.26,-.1,.27,[1,.78,.5],{cast:!1});for(const L of[-1,1]){const I=new De;I.position.set(L*.27,.37,.04),I.rotation.z=-L*.13,mn(I,.2,.4,o,0,.13,0,{seg:5,rot:[0,Math.PI/5,0]}),mn(I,.1,.2,C("#6d4335"),0,.28,.01,{seg:5,rot:[0,Math.PI/5,0]}),mn(I,.105,.22,f,0,.12,.07,{seg:5,rot:[0,Math.PI/5,0],cast:!1}),m.add(I),L<0?a.earL=I:a.earR=I}const T=new De;T.position.set(0,.8,-.38),T.rotation.x=.45,W(T,.28,o,0,.15,-.44,[.92,.88,1.65]),W(T,.17,c,0,.29,-.86,[.95,.95,1.05]),r.add(T),a.tail=T}const b=new De;b.position.set(.27,.3,.17),m.add(b),a.accessory=b;const P=new Et(new ps(.56,20),new ri({color:2569503,transparent:!0,opacity:.17,depthWrite:!1}));return P.rotation.x=-Math.PI/2,P.position.y=.02,s.add(P),{group:s,parts:a}}function go(i,e={}){const t=i.parts.accessory;if(t.children.length)return;const n=C("#fff8ec"),s=C("#ffd24f");for(let r=0;r<6;r++){const a=r/6*Math.PI*2;W(t,.07,n,Math.cos(a)*.095,Math.sin(a)*.095,0,[1,1,.35],{cast:!1})}W(t,.07,s,0,0,.035,[1,1,.6],{cast:!1}),W(t,.06,C("#6fb964"),.13,-.08,0,[1.2,.5,.35],{rot:[0,0,.6],cast:!1}),t.scale.setScalar(.75)}const Iv=new an(.5,8,6),Ot="#67b85a",ln="#83d06f",Ht="#4d9e55";function ht(i,e,t,n,s,r,a,o,l=0,c=0,f=0){return nt(i,Iv,C(e),t,n,s,{scale:[r,a,o],rot:[c,f,l]})}function Xs(i,e,t,n,s="#fffaf0",r=.055){const a=new De;a.position.set(e,t,n);for(let o=0;o<5;o++){const l=o/5*Math.PI*2;W(a,r,C(s),Math.cos(l)*r*1.2,Math.sin(l)*r*1.2,0,[1,1,.45],{cast:!1})}return W(a,r*.8,C("#ffd24f"),0,0,.03,[1,1,.6],{cast:!1}),i.add(a),a}function Ha(i,e=1,t=Ot){ye(i,.022*e,.028*e,.14*e,C(Ht),0,.07*e,0,{seg:6,cast:!1}),ht(i,t,-.075*e,.18*e,0,.15*e,.28*e,.075*e,.55),ht(i,ln,.075*e,.18*e,0,.15*e,.28*e,.075*e,-.55)}function Dv(i){const e=new De,t=[],n=()=>{const r=new De;return r.visible=!1,e.add(r),t.push(r),r};if(i==="carrot"){{const r=n();Ha(r,.85)}{const r=n();ye(r,.035,.045,.2,C(Ht),0,.1,0,{cast:!1}),ht(r,Ot,-.14,.3,0,.18,.5,.085,.6),ht(r,ln,.14,.31,0,.18,.52,.085,-.6),ht(r,Ht,0,.36,-.04,.17,.55,.08,.05,-.15),ht(r,Ot,.02,.33,.07,.15,.45,.08,.2,.25)}{const r=n(),a=C("#ff9848");nt(r,new ii(.18,.38,12),a,0,.2,0,{rot:[Math.PI,0,0]}),W(r,.18,a,0,.36,0,[1,.4,1]),ye(r,.04,.055,.2,C(Ht),0,.42,0,{cast:!1}),[[-.16,.62,.02,.62],[.16,.62,.02,-.62],[-.06,.68,-.07,.25],[.07,.68,.07,-.2],[0,.72,0,.02]].forEach(([l,c,f,u],h)=>ht(r,h%2?ln:Ot,l,c,f,.2,.68,.09,u,-.1*h))}{const r=n(),a=C("#ff9642"),o=C("#ea7d2f");nt(r,new ii(.24,.55,14),a,0,.275,0,{rot:[Math.PI,0,0]}),W(r,.235,a,0,.52,0,[1,.42,1]);for(let c=0;c<3;c++)Qt(r,.13-c*.03,.012,o,0,.34-c*.11,0,{rot:[Math.PI/2,0,0],cast:!1,tubularSeg:14});ye(r,.045,.065,.22,C(Ht),0,.62,0,{cast:!1}),[[-.2,.86,.02,.7,.2],[.2,.86,.02,-.7,.2],[-.11,.96,-.05,.42,.1],[.11,.96,-.05,-.42,.1],[.03,1,.07,-.12,-.2],[-.02,1.02,.03,.08,0],[.13,.9,.09,-.55,.3]].forEach(([c,f,u,h,d],_)=>ht(r,_%3===0?ln:_%3===1?Ot:Ht,c,f,u,.23,.82,.1,h,d))}}else if(i==="strawberry"){{const r=n();Ha(r,.8)}{const r=n();W(r,.22,C(Ot),0,.17,0,[1.15,.62,1.05]),W(r,.19,C(ln),.16,.16,.06,[1.1,.6,1]),W(r,.19,C(Ht),-.15,.15,.04,[1.1,.6,1]),ht(r,ln,.02,.28,.03,.18,.38,.08,.35),ht(r,Ot,-.06,.27,0,.17,.34,.08,-.4)}{const r=n();W(r,.25,C(Ot),0,.2,0,[1.3,.66,1.15]),W(r,.22,C(ln),.22,.19,.06,[1.15,.62,1.05]),W(r,.22,C(Ht),-.22,.18,.04,[1.15,.62,1.05]),W(r,.2,C(Ot),.02,.2,.2,[1.2,.62,.95]),ht(r,ln,-.06,.38,.02,.22,.42,.085,-.3),ht(r,Ot,.08,.4,-.02,.22,.42,.085,.42),Xs(r,-.22,.36,.2),Xs(r,.23,.34,.16),W(r,.1,C("#dbe6a8"),.07,.2,.36,[1,1.05,.9]),W(r,.09,C("#eef0c1"),-.16,.14,.33,[1,1.05,.9])}{const r=n();W(r,.26,C(Ot),0,.21,-.02,[1.34,.68,1.15]),W(r,.23,C(ln),.24,.2,.02,[1.15,.62,1.05]),W(r,.23,C(Ht),-.24,.19,.02,[1.15,.62,1.05]),W(r,.2,C(Ot),.02,.22,.2,[1.2,.62,.95]),ht(r,ln,-.08,.42,.02,.24,.45,.09,-.35),ht(r,Ot,.1,.43,-.02,.24,.45,.09,.45),ht(r,Ht,0,.46,-.08,.22,.42,.09,.05,-.2),Xs(r,-.3,.34,.18),Xs(r,.3,.31,.12);const a=["#f0525b","#ff6570","#e94551","#ff5c67"];[[-.23,.19,.34,.135],[.04,.16,.4,.145],[.26,.17,.3,.125],[-.03,.26,.24,.12],[.33,.26,.08,.105]].forEach(([l,c,f,u],h)=>{W(r,u,C(a[h%a.length]),l,c,f,[1,1.1,.92]);for(let d=0;d<4;d++){const _=d/4*Math.PI*2+.3;ht(r,Ht,l+Math.cos(_)*u*.5,c+u*.95,f+.02,.09,.08,.045,_,.8)}for(let d=0;d<4;d++)W(r,.015,C("#ffe6a6"),l+(d-1.5)*u*.36,c+(d%2?.02:-.03),f+u*.83,[1,1,.5],{cast:!1})})}}else if(i==="sunflower"){{const r=n();Ha(r,.9)}{const r=n();ye(r,.032,.045,.62,C(Ht),0,.31,0,{seg:8}),ht(r,Ot,-.15,.27,0,.17,.36,.075,.72),ht(r,ln,.15,.43,0,.17,.36,.075,-.72),ht(r,Ht,.02,.56,-.03,.14,.25,.07,.15,-.15)}{const r=n(),a=1.08;ye(r,.04,.055,a,C(Ht),0,a/2,0,{seg:8}),ht(r,Ot,-.17,.3,.02,.2,.45,.08,.72),ht(r,ln,.17,.52,.02,.2,.45,.08,-.72),ht(r,Ht,-.14,.78,0,.17,.36,.075,.62);const o=new De;o.position.set(0,a+.12,.03),o.rotation.set(-.15,.55,0),W(o,.17,C(Ot),0,0,0,[1,1.08,.8]);for(let l=0;l<8;l++){const c=l/8*Math.PI*2;W(o,.095,C("#ffd44f"),Math.cos(c)*.17,Math.sin(c)*.17,.03,[1,1.3,.55],{rot:[0,0,c-Math.PI/2],cast:!1})}for(let l=0;l<5;l++){const c=l/5*Math.PI*2+.4;W(o,.08,C(Ht),Math.cos(c)*.09,Math.sin(c)*.09,.125,[.7,1.3,.3],{rot:[0,0,c],cast:!1})}r.add(o)}{const r=n(),a=1.62;ye(r,.045,.065,a,C(Ht),0,a/2,0,{seg:8}),ht(r,Ot,-.2,.34,.03,.23,.52,.09,.72),ht(r,ln,.2,.57,.03,.23,.52,.09,-.72),ht(r,Ht,-.17,.93,0,.2,.45,.085,.62),ht(r,Ot,.16,1.16,0,.18,.4,.08,-.62);const o=new De;o.position.set(0,a+.06,.06),o.rotation.set(-.14,.58,.04);const l=[C("#ffd44f"),C("#ffc83b")];for(let c=0;c<2;c++){const f=c===0?12:10,u=c===0?.3:.24;for(let h=0;h<f;h++){const d=h/f*Math.PI*2+c*.22,_=Math.cos(d)*u,x=Math.sin(d)*u;W(o,.5,l[(h+c)%2],_,x,c*.02,[.22,.42,.09],{rot:[0,0,d-Math.PI/2]})}}nt(o,new Fn(.22,.24,.13,20),C("#9a5a33"),0,0,.07,{rot:[Math.PI/2,0,0]}),W(o,.19,C("#7d4528"),0,0,.14,[1,1,.22],{cast:!1});for(let c=0;c<12;c++){const f=c/12*Math.PI*2*1.7,u=.03+c/12*.13;W(o,.021,C("#b77740"),Math.cos(f)*u,Math.sin(f)*u,.172,[1,1,.4],{cast:!1})}r.add(o)}}else if(i==="pumpkin"){{const r=n();Ha(r,.9),ht(r,Ot,.12,.12,.05,.26,.15,.16,-.25)}{const r=n();ht(r,Ot,-.22,.15,.04,.46,.24,.24,.35,.1),ht(r,ln,.22,.16,.02,.48,.25,.25,-.35,.1,.3),ht(r,Ht,0,.22,-.16,.42,.24,.22,.05,-.35),ye(r,.025,.035,.2,C(Ht),.05,.1,.12,{rot:[.4,0,.9],cast:!1})}{const r=n();ht(r,Ot,-.28,.17,.06,.52,.26,.27,.4,.05),ht(r,ln,.28,.18,.04,.54,.27,.27,-.4,.05,.2),ht(r,Ht,.02,.25,-.22,.5,.26,.25,.05,-.45),ht(r,Ot,-.06,.25,.26,.36,.2,.22,-.1,.4),W(r,.21,C("#82b65c"),0,.2,.06,[1.12,.82,1.12]),W(r,.14,C("#94c76a"),0,.21,-.3,[.95,.8,.95],{cast:!1}),W(r,.13,C("#77a953"),-.3,.22,0,[.95,.8,.95],{cast:!1}),W(r,.12,C("#77a953"),.31,.21,0,[.95,.8,.95],{cast:!1}),Xs(r,.12,.42,-.33,"#ffd44f",.06),Qt(r,.09,.022,C("#6aab54"),-.3,.33,.18,{arc:Math.PI*1.5,rot:[.7,.3,.4],cast:!1})}{const r=n();ht(r,Ot,-.32,.15,.1,.56,.26,.3,.42,.05),ht(r,ln,.33,.16,.06,.58,.27,.3,-.42,.05,.2),ht(r,Ht,.04,.24,-.3,.56,.28,.27,.05,-.5),ht(r,Ot,-.08,.22,.33,.4,.22,.24,-.1,.5),ht(r,ln,.34,.2,.28,.38,.2,.22,-.45,.4);const a=6,o=C("#ff9a3c"),l=C("#f5862e");for(let c=0;c<a;c++){const f=c/a*Math.PI*2+.3;W(r,.5,c%2?o:l,Math.cos(f)*.16,.3,Math.sin(f)*.16,[.36,.3,.38])}W(r,.5,o,0,.34,0,[.4,.34,.4]);for(let c=0;c<a;c++){const f=c/a*Math.PI*2+.3+Math.PI/a;Qt(r,.035,.05,C("#dd7228"),Math.cos(f)*.31,.33,Math.sin(f)*.31,{rot:[Math.PI/2,0,0],cast:!1,tubularSeg:10})}ye(r,.058,.075,.24,C("#6c9f50"),.02,.67,0,{seg:8,rot:[.05,0,-.25]}),Qt(r,.1,.025,C("#6aab54"),-.27,.58,-.1,{arc:Math.PI*1.45,rot:[.8,.4,.2],cast:!1}),Xs(r,-.37,.37,-.24,"#ffd44f",.06)}}const s=new ur(new fr({map:Gc(),color:"#ffe27a",transparent:!0,opacity:.95,depthWrite:!1,blending:Wr}));return s.position.set(0,(On[i].height||.8)+.6,0),s.scale.setScalar(.62),s.visible=!1,t[3].add(s),e.userData.cropStages=t,e.userData.cropSparkle=s,{group:e,stages:t,sparkle:s}}const le={G2:98,C3:130.81,D3:146.83,E3:164.81,G3:196,B3:246.94,C4:261.63,D4:293.66,E4:329.63,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880,B5:987.77,D6:1174.66,E6:1318.51,G6:1567.98},Nv=[[le.G4,null,le.B4,le.D5,le.E5,null,le.D5,le.B4],[le.A4,null,le.C5,le.E5,le.D5,null,le.B4,null],[le.G4,null,le.B4,le.D5,le.G5,null,le.E5,le.D5],[le.E5,null,le.D5,le.B4,le.A4,null,le.G4,null]],Uv=[le.G2,le.E3,le.C3,le.D3],Fv=[[le.G3,le.B3,le.D4],[le.E3,le.G3,le.B3],[le.C3,le.E3,le.G3],[le.D3,le.G3,le.B3]];class Ov{constructor(){this.enabled=!0,this.ctx=null,this.master=null,this.musicGain=null,this.sfxGain=null,this.timer=null,this.step=0,this.nextTime=0,this.musicStarted=!1}ensure(){if(this.ctx)return!0;const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;try{return this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.7,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.085,this.musicGain.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.34,this.sfxGain.connect(this.master),!0}catch{return!1}}unlock(){this.enabled&&this.ensure()&&(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.startMusic())}setEnabled(e){this.enabled=e,e?(this.unlock(),this.master&&this.master.gain.setTargetAtTime(.7,this.ctx.currentTime,.05)):(this.stopMusic(),this.master&&this.master.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.05))}startMusic(){!this.ctx||!this.enabled||this.musicStarted||(this.musicStarted=!0,this.step=0,this.nextTime=this.ctx.currentTime+.12,this.timer=setInterval(()=>this.schedule(),110))}stopMusic(){this.musicStarted=!1,this.timer&&clearInterval(this.timer),this.timer=null}schedule(){if(!this.ctx||!this.enabled)return;const e=.34;for(;this.nextTime<this.ctx.currentTime+.5;)this.playStep(this.step,this.nextTime,e),this.step++,this.nextTime+=e}playStep(e,t,n){const s=Math.floor(e/8)%4,r=e%8,a=Nv[s][r];a&&this.tone(a,n*1.7,"triangle",.42,t,this.musicGain),r===0&&(this.tone(Uv[s],n*5.2,"sine",.34,t,this.musicGain),Fv[s].forEach((o,l)=>this.tone(o,n*7.5,"sine",.11,t+l*.05,this.musicGain))),(r===2||r===6)&&this.tone(a?a*2:le.E5,n*.9,"sine",.09,t,this.musicGain),r%2===1&&this.noise(.035,.018,t,this.musicGain,5200)}tone(e,t,n="sine",s=.3,r=0,a=null,o=null){if(!this.ctx||!this.enabled)return;const l=Math.max(this.ctx.currentTime+.005,r||0),c=this.ctx.createOscillator(),f=this.ctx.createGain();c.type=n,c.frequency.setValueAtTime(e,l),o&&c.frequency.exponentialRampToValueAtTime(Math.max(20,o),l+t),f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(s,l+.018),f.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(f),f.connect(a||this.sfxGain),c.start(l),c.stop(l+t+.04),c.onended=()=>{try{c.disconnect(),f.disconnect()}catch{}}}noise(e,t=.2,n=0,s=null,r=1800){if(!this.ctx||!this.enabled)return;const a=Math.max(this.ctx.currentTime+.005,n||0),o=Math.max(1,Math.floor(this.ctx.sampleRate*e)),l=this.ctx.createBuffer(1,o,this.ctx.sampleRate),c=l.getChannelData(0);for(let d=0;d<o;d++)c[d]=(Math.random()*2-1)*(1-d/o);const f=this.ctx.createBufferSource();f.buffer=l;const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=r;const h=this.ctx.createGain();h.gain.value=t,f.connect(u),u.connect(h),h.connect(s||this.sfxGain),f.start(a),f.onended=()=>{try{f.disconnect(),u.disconnect(),h.disconnect()}catch{}}}play(e){if(!this.enabled||!this.ctx)return;const t=this.ctx.currentTime,n=(s,r="sine",a=.26,o=.08,l=.24)=>{s.forEach((c,f)=>this.tone(c,l,r,a,t+f*o,null))};switch(e){case"click":this.tone(660,.07,"sine",.16,t);break;case"open":this.tone(le.E5,.12,"sine",.16,t),this.tone(le.A5,.16,"sine",.14,t+.06);break;case"close":this.tone(le.A5,.1,"sine",.12,t),this.tone(le.E5,.14,"sine",.1,t+.05);break;case"till":this.noise(.16,.28,t,null,700),this.tone(140,.12,"triangle",.26,t,null,95);break;case"plant":this.tone(le.E5,.12,"sine",.2,t),this.tone(le.G5,.16,"sine",.18,t+.07);break;case"water":this.noise(.28,.15,t,null,3200),[le.G5,le.A5,le.B5,le.D6].forEach((s,r)=>this.tone(s,.1,"sine",.11,t+r*.05));break;case"harvest":n([le.C5,le.E5,le.G5,le.C5*2],"triangle",.22,.06,.26),this.noise(.07,.12,t,null,2800);break;case"ready":n([le.G5,le.B5,le.D6],"sine",.12,.08,.3);break;case"buy":this.tone(le.E5,.08,"triangle",.2,t),this.tone(le.A5,.14,"triangle",.2,t+.07);break;case"sell":n([le.G5,le.D6,le.B5,le.E6],"triangle",.2,.055,.22);break;case"coin":this.tone(le.B5,.07,"triangle",.18,t),this.tone(le.E6,.16,"triangle",.18,t+.06);break;case"pet":this.tone(le.A4,.16,"sine",.2,t,null,le.E5),this.tone(le.E5,.2,"sine",.16,t+.08);break;case"treat":n([le.E5,le.G5,le.A5],"sine",.2,.07,.22);break;case"levelup":n([le.G4,le.B4,le.D5,le.G5,le.B5,le.D6],"triangle",.24,.085,.38);break;case"heart":n([le.C5,le.E5,le.G5],"sine",.18,.07,.3);break;case"baby":n([le.G5,le.A5,le.B5,le.D6,le.G6],"sine",.17,.1,.4),this.tone(le.C5,.5,"sine",.08,t+.1);break;case"wedding":n([le.C4,le.E4,le.G4,le.C5,le.E5,le.G5,le.C5*2],"sine",.2,.13,.9),this.tone(le.C3,1.8,"sine",.22,t+.02),this.tone(le.G3,1.8,"sine",.16,t+.02);break;case"weddingBell":this.tone(le.G5,1.4,"sine",.2,t),this.tone(le.C5*2,1.8,"sine",.14,t+.08),this.tone(le.E5,1.2,"triangle",.12,t+.16);break;case"fanfare":n([le.G4,le.B4,le.D5,le.G5,le.B5,le.D6,le.E6],"triangle",.22,.1,.45);break;case"sleep":n([le.E5,le.D5,le.C5,le.G4],"sine",.16,.16,.55);break;case"error":this.tone(220,.11,"triangle",.16,t,null,175);break;default:this.tone(le.E5,.08,"sine",.13,t)}}}function Hc(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new on;l.morphTargetsRelative=o;let c=0;for(let f=0;f<i.length;++f){const u=i[f];let h=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in u.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(u.attributes[_]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in u.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(u.morphAttributes[_]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=u.index.count;else if(u.attributes.position!==void 0)_=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,f),c+=_}}if(t){let f=0;const u=[];for(let h=0;h<i.length;++h){const d=i[h].index;for(let _=0;_<d.count;++_)u.push(d.getX(_)+f);f+=i[h].attributes.position.count}l.setIndex(u)}for(const f in r){const u=Tu(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let x=0;x<a[f].length;++x)d.push(a[f][x][h]);const _=Tu(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(_)}}}return l}function Tu(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=f.isInterleavedBufferAttribute?Nn:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const a=new e(r),o=new ni(a,t,n);let l=0;for(let c=0;c<i.length;++c){const f=i[c];if(f.isInterleavedBufferAttribute){const u=l/t;for(let h=0,d=f.count;h<d;h++)for(let _=0;_<t;_++){const x=f.getComponent(h,_);o.setComponent(h+u,_,x)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}const zv=new Float64Array(1);new Int32Array(zv.buffer);const It=Math.PI*2;function Po(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Vc(i,e,t,n){return i.updateMatrixWorld(!0),i.localToWorld(new U(e,t,n))}function Lr(i,e){const t=new Ye(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return i.setAttribute("color",new ni(s,3)),i}function zr(i,e,t,n=1,s=1,r=1,a=0,o=0,l=0){const c=new At,f=new bs().setFromEuler(new _i(a,o,l));return c.compose(new U(i,e,t),f,new U(n,s,r)),c}function Br(i,e){const t=i.clone();return t.applyMatrix4(e),t}function Gi(i,e,t,n=1){const s=new ur(new fr({map:i,color:e,transparent:!0,opacity:n,depthWrite:!1,blending:Wr}));return s.scale.setScalar(t),s}function Bv(i,e="#ffd24f",t="#5aa457"){const n=[];let s=new Fn(.02,.028,.28,5);s.translate(0,.14,0),n.push(Lr(s,t));for(const r of[-1,1])s=new an(.5,5,3),n.push(Lr(Br(s,zr(r*.07,.13,0,.18,.045,.1,0,0,r*.5)),t));for(let r=0;r<5;r++){const a=r/5*It;s=new an(.5,6,4),n.push(Lr(Br(s,zr(Math.cos(a)*.115,.3,Math.sin(a)*.115,.21,.055,.13,0,-a,0)),i))}return s=new an(.5,6,4),n.push(Lr(Br(s,zr(0,.325,0,.1,.08,.1)),e)),Hc(n,!1)}function kv(){const i=[],e=[[0,0,.3,.3,.05,0],[.06,.02,.24,.25,-.28,.35],[-.06,-.01,.22,.24,.32,-.5]];for(const[t,n,s,r,a,o]of e){const l=new ii(r*.55,s,4);l.translate(0,s/2,0),i.push(Br(l,zr(t,0,n,1,1,.75,0,o,a)))}return Hc(i,!1)}function ja(i,e,t,n={}){const s=new U0(i,e,t.length),r=new En,a=new Ye;return t.forEach((o,l)=>{r.position.set(o.x||0,o.y||0,o.z||0),r.rotation.set(o.rx||0,o.ry||0,o.rz||0);const c=o.s??1;r.scale.set(o.sx??c,o.sy??c,o.sz??c),r.updateMatrix(),s.setMatrixAt(l,r.matrix),o.color&&s.setColorAt(l,a.set(o.color))}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=n.cast??!1,s.receiveShadow=n.receive??!0,s.frustumCulled=!1,s.matrixAutoUpdate=!1,s}function Gv(i,e,t,n,s,r){const a=s-t,o=r-n,l=a*a+o*o||1;let c=((i-t)*a+(e-n)*o)/l;return c=Math.max(0,Math.min(1,c)),Math.hypot(i-(t+a*c),e-(n+o*c))}function Hv(i){const e=Po(771),t=new U(.52,.42,.34).normalize(),n=new is({side:bn,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new Ye("#4aa9e6")},midColor:{value:new Ye("#93d5f4")},horizonColor:{value:new Ye("#ffedd0")},sunColor:{value:new Ye("#fff2c8")},sunDir:{value:t}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 horizonColor;
      uniform vec3 sunColor;
      uniform vec3 sunDir;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(horizonColor, midColor, smoothstep(-0.02, 0.28, h));
        col = mix(col, topColor, smoothstep(0.18, 0.8, h));
        float sd = max(dot(d, normalize(sunDir)), 0.0);
        col += sunColor * pow(sd, 520.0) * 1.7;
        col += sunColor * pow(sd, 26.0) * 0.2;
        col += vec3(1.0, 0.8, 0.58) * (1.0 - smoothstep(0.0, 0.15, abs(h))) * 0.07;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),s=new Et(new an(180,40,24),n);s.renderOrder=-10,s.frustumCulled=!1,i.add(s);const r=new ur(new fr({map:Vi(),color:"#fff0c2",transparent:!0,opacity:.85,depthWrite:!1,blending:Wr,fog:!1}));r.position.copy(t).multiplyScalar(110),r.scale.setScalar(34),i.add(r);const a=new yp(16774882,6718296,1.45);i.add(a);const o=new Qf(16773588,2.65);o.position.set(17,26,14),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.left=-25,o.shadow.camera.right=25,o.shadow.camera.top=25,o.shadow.camera.bottom=-25,o.shadow.camera.near=2,o.shadow.camera.far=72,o.shadow.bias=-45e-5,o.shadow.normalBias=.035,o.target.position.set(-1,0,-1),i.add(o),i.add(o.target);const l=new Qf(10999039,.55);l.position.set(-15,10,-13),i.add(l),i.fog=new Pc("#d6edf4",58,130);const c=[],f=new Ui({color:"#ffffff",roughness:1,emissive:"#fff4e6",emissiveIntensity:.32,fog:!1}),u=new an(1,10,7);[[-34,21,-32,2.5],[15,25,-40,3.1],[42,17,-12,2.1],[-46,14,4,2.2],[34,20,22,2.5],[-16,27,24,1.9],[4,15,-50,2.6],[-28,12,-14,1.4],[52,24,8,1.8]].forEach(([R,M,E,S],p)=>{const b=new De,P=5+Math.floor(e()*3);for(let T=0;T<P;T++){const L=new Et(u,f),I=(T-(P-1)/2)*1.25+(e()-.5)*.5,D=(T===Math.floor(P/2)?.5:e()*.52)+.1,O=(e()-.5)*1.3,k=T===Math.floor(P/2)?1.35:.8+e()*.45;L.position.set(I,D,O),L.scale.set(k*1.25,k*.78,k),b.add(L)}b.position.set(R,M,E),b.scale.setScalar(S),b.rotation.y=e()*.8,b.userData={baseX:R,baseY:M,speed:.35+e()*.45,phase:e()*6},i.add(b),c.push(b)});const d=[],_=[[-38,13,-28,2.2,"blossom"],[33,18,-36,2.5,"green"],[43,8,14,1.6,"green"],[-40,17,21,1.9,"blossom"],[7,16,-46,1.4,"green"]],x=C("#a98164",{flatShading:!0,roughness:1}),m=C("#8acb68",{roughness:1}),g=C("#8d6041"),y=[C("#5cab63",{flatShading:!0}),C("#75bf6f",{flatShading:!0}),C("#ffb5cf",{flatShading:!0}),C("#ffd0e0",{flatShading:!0})];return _.forEach(([R,M,E,S,p],b)=>{const P=new De,T=new Et(new Fn(1.55,1.35,.34,9),m);T.position.y=0,P.add(T);const L=new Et(new ii(1.45,2.9,8),x);L.rotation.x=Math.PI,L.position.y=-1.6,P.add(L);const I=new Et(new Fn(.11,.2,1.5,7),g);I.position.set(.15,.85,.05),P.add(I);const D=p==="blossom"?[y[2],y[3]]:[y[0],y[1]];for(let O=0;O<4;O++){const k=new Et(new an(.78,9,7),D[O%2]);k.position.set(.15+Math.cos(O*1.8)*.6,1.75+O%2*.42,Math.sin(O*1.8)*.55),k.scale.set(1,.82,1),P.add(k)}if(b%2===0){const O=new Et(new Fn(.1,.18,3.2,6,1,!0),new ri({color:"#d7f2ff",transparent:!0,opacity:.65,depthWrite:!1}));O.position.set(-1,-1.6,.6),P.add(O)}P.position.set(R,M,E),P.scale.setScalar(S),P.userData={baseY:M,phase:e()*6},i.add(P),d.push(P)}),{sunDir:t,hemi:a,sun:o,fill:l,clouds:c,islands:d,update(R,M){for(const E of c)E.position.x+=E.userData.speed*M,E.position.x>62&&(E.position.x=-62),E.position.y=E.userData.baseY+Math.sin(R*.25+E.userData.phase)*.45;for(const E of d)E.position.y=E.userData.baseY+Math.sin(R*.45+E.userData.phase)*.7,E.rotation.y+=M*.035}}}const at={x:-8.6,z:6.8,rx:4.8,rz:3.7},Va={x:-15.2,z:.8},Au=[[-8,-4.5],[-6.2,-3.1],[-4.5,-1],[-2.7,1.4],[-.7,4.2],[.45,6.9],[2.6,9],[5.8,9.25],[8.5,7.5],[10.05,4.2],[10.65,.6],[10.25,-2.05]],Ru=[[-1.65,2.7],[-1.32,.3],[-1.2,-2.1],[-1.2,-4.72]];function Vv(i){const e=Po(20260412),t=(Z=0,w=1)=>Z+(w-Z)*e(),n=[],s={x1:1.45,z1:-.68,x2:9.6,z2:4.85},r={x1:-3.05,z1:-11.2,x2:.65,z2:-4.7},a=[{x:-9.7,z:-7.3,r:4.5},{x:11.6,z:-4,r:3.3},{x:14.6,z:-11.3,r:3.1}],o=(Z,w)=>((Z-at.x)/at.rx)**2+((w-at.z)/at.rz)**2,l=(Z,w,v=0)=>Z>s.x1-v&&Z<s.x2+v&&w>s.z1-v&&w<s.z2+v,c=(Z,w,v=0)=>Z>r.x1-v&&Z<r.x2+v&&w>r.z1-v&&w<r.z2+v,f=(Z,w)=>{let v=1/0;for(const F of[Au,Ru])for(let V=0;V<F.length-1;V++)v=Math.min(v,Gv(Z,w,F[V][0],F[V][1],F[V+1][0],F[V+1][1]));return v},u=(Z,w,v=0)=>a.some(F=>Math.hypot(Z-F.x,w-F.z)<F.r+v),h=(Z,w,{pad:v=0,pathPad:F=.25}={})=>!(Math.hypot(Z,w)>22.5||l(Z,w,v)||c(Z,w,v)||o(Z,w)<.92||u(Z,w,v)||f(Z,w)<F),d=new De;i.add(d);const _=nt(d,new Fn(25.2,25.8,.85,72),C("#84c861",{roughness:1}),0,-.425,0,{cast:!1});_.material=C("#84c861",{roughness:1}),nt(d,new Fn(25.85,23.4,1.5,56,1,!0),C("#a97853",{roughness:1}),0,-1.6,0,{cast:!1}),nt(d,new Fn(25.85,25.5,.28,56,1,!0),C("#6eb253",{roughness:1}),0,-1,0,{cast:!1});const x=nt(d,new ii(23.3,10.5,13,4),C("#a17d68",{flatShading:!0,roughness:1}),0,-7.55,0,{rot:[Math.PI,.45,0],cast:!1});x.receiveShadow=!1;const m=nt(d,new ii(16.5,7.2,10,3),C("#8b6a5a",{flatShading:!0,roughness:1}),4,-7.1,2,{rot:[Math.PI,.2,0],cast:!1});m.receiveShadow=!1;const g=C("#b58d6f",{flatShading:!0,roughness:1}),y=C("#977869",{flatShading:!0,roughness:1});for(let Z=0;Z<14;Z++){const w=t(0,It),v=t(16,23.5),F=gl(d,t(1.2,2.3),Z%3?g:y,Math.cos(w)*v,t(-4.2,-1.9),Math.sin(w)*v,[1.2,t(.55,.9),1.1],{detail:0,rot:[t(0,3),t(0,3),t(0,3)],cast:!1});F.receiveShadow=!1}for(let Z=0;Z<9;Z++){const w=Z/9*It+.3,v=24.1,F=t(1.2,3);ye(d,.045,.075,F,C(Z%2?"#5e9e55":"#73b465"),Math.cos(w)*v,-1.2-F/2+.5,Math.sin(w)*v,{rot:[t(-.12,.12),0,t(-.12,.12)],seg:5,cast:!1,receive:!1})}const R=[],M=["#7fc15d","#8dcb69","#77bc58","#96d273","#82c45f"];for(let Z=0;Z<44;Z++){const w=t(0,It),v=Math.sqrt(e())*22.5,F=Math.cos(w)*v,V=Math.sin(w)*v;if(l(F,V,.4)||c(F,V,.2)||o(F,V)<1.05)continue;const H=t(1.1,3.2),ae=Lr(new ps(1,11),M[Z%M.length]);R.push(Br(ae,zr(F,.011+Z%4*.002,V,H*t(.85,1.35),H,1,-Math.PI/2,0,t(0,It))))}const E=new Et(Wv(R),new Ui({vertexColors:!0,roughness:1}));E.receiveShadow=!0,E.castShadow=!1,i.add(E);const S=[];let p=0;for(;S.length<320&&p++<2e3;){const Z=t(0,It),w=Math.sqrt(e())*22.2,v=Math.cos(Z)*w,F=Math.sin(Z)*w;if(!h(v,F,{pad:.1,pathPad:.42}))continue;const V=t(.65,1.35),H=["#6db456","#7ec464","#63a94f","#90d177","#75ba5d"];S.push({x:v,y:.01,z:F,sx:V,sy:V*t(.8,1.25),sz:V,ry:t(0,It),color:H[Math.floor(e()*H.length)]})}const b=ja(kv(),new Ui({color:"#ffffff",roughness:.95}),S,{receive:!0});i.add(b);const P=[{petal:"#fffdf4",center:"#ffd24f"},{petal:"#ffb2c8",center:"#ffe27a"},{petal:"#ffd75e",center:"#f0a63b"},{petal:"#c4b1f4",center:"#fff0a8"},{petal:"#ff9d8e",center:"#ffe27a"}],T=P.map(()=>[]),L=[[-6.2,-4,1.5,9],[-13.6,2,2.4,10],[-3.4,8.7,1.2,7],[-5.5,-12.2,2.2,10],[-3.7,-7.6,.85,6],[1.35,-7.6,.9,6],[8.7,1.2,1.3,7],[15.6,5.2,2.3,10],[-4.2,13.2,2.4,10],[10.3,6.2,1.2,6],[-16.7,10.6,1.5,7],[2.2,-5.6,1,5],[17,-5.5,1.4,7],[-1,12.2,1.7,6]];for(const[Z,w,v,F]of L)for(let V=0;V<F;V++){const H=t(0,It),ae=Math.sqrt(e())*v,oe=Z+Math.cos(H)*ae,J=w+Math.sin(H)*ae;if(!h(oe,J,{pad:.1,pathPad:.36})||o(oe,J)<.98)continue;const K=Math.floor(e()*P.length),ue=t(.72,1.25);T[K].push({x:oe,y:.015,z:J,sx:ue,sy:ue*t(.9,1.15),sz:ue,ry:t(0,It)})}const I=new Ui({vertexColors:!0,roughness:.85});P.forEach((Z,w)=>{if(!T[w].length)return;const v=ja(Bv(Z.petal,Z.center),I,T[w],{receive:!1});i.add(v)});const D=new uo(Au.map(([Z,w])=>new U(Z,0,w)),!1,"catmullrom",.45),O=new uo(Ru.map(([Z,w])=>new U(Z,0,w)),!1,"catmullrom",.45),k=[],j=["#ead8b3","#e2cca3","#f0e1c2","#d8c29b","#e8deb9"],G=(Z,w,v)=>{const F=Z.getLength(),V=Math.floor(F/w),H=Z.getSpacedPoints(V);for(let ae=0;ae<H.length;ae++){const oe=H[ae],J=Z.getTangentAt(Math.min(1,ae/V)),K=-J.z,ue=J.x,we=(ae%2?1:-1)*v*t(.45,.85),N=oe.x+K*we+t(-.08,.08),ee=oe.z+ue*we+t(-.08,.08),ce=t(.25,.35);k.push({x:N,y:.028,z:ee,sx:ce*t(.9,1.25),sy:t(.055,.075),sz:ce,rx:0,ry:t(0,It),rz:0,color:j[Math.floor(e()*j.length)]})}};G(D,.55,.62),G(O,.56,.48);const se=ja(new Fn(1,.96,1,8),new Ui({color:"#ffffff",roughness:.96}),k,{receive:!0});i.add(se);const $=new De;i.add($);const re=new ps(1,56).rotateX(-Math.PI/2),me=new Et(re,C("#ead7aa",{roughness:1}));me.scale.set(at.rx+.72,1,at.rz+.72),me.position.set(at.x,.02,at.z),me.receiveShadow=!0,$.add(me);const Ce=new Et(re,C("#d9c18f",{roughness:1}));Ce.scale.set(at.rx+.3,1,at.rz+.3),Ce.position.set(at.x,.028,at.z),Ce.receiveShadow=!0,$.add(Ce);const Qe=new vp({color:"#5fc6e7",specular:"#e9fbff",shininess:120,transparent:!0,opacity:.92}),te=new Et(re,Qe);te.scale.set(at.rx,1,at.rz),te.position.set(at.x,.052,at.z),te.receiveShadow=!0,$.add(te);const ve=new Et(re,new ri({color:"#3ea9d4",transparent:!0,opacity:.34,depthWrite:!1}));ve.scale.set(at.rx*.68,1,at.rz*.66),ve.position.set(at.x-.4,.056,at.z+.2),$.add(ve);const Le=Gi(Gc(),"#f2fdff",3.4,.32);Le.position.set(at.x+1.4,.09,at.z-.5),Le.material.rotation=-.6,Le.scale.set(4.8,1.8,1),$.add(Le);const He=[];for(let Z=0;Z<3;Z++){const w=new Eo(.84,.875,56).rotateX(-Math.PI/2),v=new ri({color:"#f0fcff",transparent:!0,opacity:.25,depthWrite:!1}),F=new Et(w,v);F.position.set(at.x+(Z-1)*.6,.062+Z*.002,at.z+(Z%2?.4:-.3)),F.scale.set(at.rx*.8,1,at.rz*.8),$.add(F),He.push({mesh:F,phase:Z*2.1,rx:at.rx*.8,rz:at.rz*.8})}const be=new ps(.43,14,.4,5.3).rotateX(-Math.PI/2);[[-1.5,1.25],[-.95,1.75],[1.45,-.65],[2.2,.25],[-2.65,-.75],[.2,1.9],[-3.15,.95],[2.8,-1.2]].forEach(([Z,w],v)=>{const F=new Et(be,C(v%2?"#6fbd6e":"#5eab62",{roughness:.9}));F.position.set(at.x+Z,.074+v%3*.002,at.z+w),F.rotation.y=t(0,It);const V=t(.75,1.15);F.scale.set(V,1,V),F.receiveShadow=!0,$.add(F)});const Pt=(Z,w,v=1)=>{const F=new De;F.position.set(at.x+Z,.085,at.z+w),F.scale.setScalar(v);for(let V=0;V<2;V++){const H=V===0?7:5;for(let ae=0;ae<H;ae++){const oe=new De;oe.rotation.y=ae/H*It+V*.35;const J=new De;J.rotation.x=V===0?.72:.38,W(J,.5,C(V===0?"#ffb3cf":"#ffd5e4"),0,.17+V*.03,V===0?.05:0,[.2,.38,.085],{cast:!1}),oe.add(J),F.add(oe)}}W(F,.09,C("#ffd24f"),0,.23,0,[1,.8,1],{cast:!1}),$.add(F)};Pt(-.95,1.75,1),Pt(1.45,-.65,.88);const $e=[-3.82,-4.26,-4.7,-5.14,-5.58,-6.02],it=6.55,_t=C("#c18a5b",{roughness:.9}),ie=C("#94643f",{roughness:.9});$e.forEach((Z,w)=>{ne($,.4,.07,.95,.025,w%2?_t:C("#b57f51",{roughness:.9}),Z,.32,it)}),ne($,2.9,.09,.1,.03,ie,-4.95,.25,it-.36),ne($,2.9,.09,.1,.03,ie,-4.95,.25,it+.36);for(const[Z,w]of[[-3.66,6.08],[-3.66,7.02],[-6.2,6.08],[-6.2,7.02]])ye($,.07,.08,.95,ie,Z,.24,w,{seg:8}),ye($,.095,.095,.05,C("#e8c48d"),Z,.735,w,{seg:8});ye($,.04,.05,1.35,ie,-6.28,.33+.675,6.12,{seg:7}),ne($,.24,.28,.24,.06,C("#44525c"),-6.28,1.68,6.16),ne($,.16,.2,.16,.04,C("#ffd27a",{emissive:"#ffc24f",emissiveIntensity:1.6}),-6.28,1.68,6.16,{cast:!1}),nt($,new ii(.21,.14,4),C("#3d4a53"),-6.28,1.89,6.16,{rot:[0,Math.PI/4,0],cast:!1});const ge=Gi(Vi(),"#ffd07a",1.4,.6);ge.position.set(-6.28,1.7,6.2),$.add(ge);const de=[C("#c5bba9",{flatShading:!0}),C("#b1a898",{flatShading:!0}),C("#d3c7b3",{flatShading:!0}),C("#a69f92",{flatShading:!0})];for(let Z=0;Z<24;Z++){const w=Z/24*It+t(-.08,.08),v=t(1.01,1.1),F=at.x+Math.cos(w)*(at.rx+.2)*v,V=at.z+Math.sin(w)*(at.rz+.2)*v;if(F>-5&&F<-3.2&&V>5.7&&V<7.4)continue;const H=t(.6,1.15);gl($,.55,de[Z%de.length],F,.12+H*.06,V,[H,H*.62,H*.86],{detail:0,rot:[t(0,3),t(0,3),t(0,3)]})}[[-4.85,1.75],[-2.8,3.2],[2.35,3.15],[4.55,1.3],[3.85,-2.05],[-4.2,-2.35],[-.2,3.75]].forEach(([Z,w])=>{const v=at.x+Z,F=at.z+w,V=4+Math.floor(e()*3);for(let H=0;H<V;H++){const ae=v+t(-.3,.3),oe=F+t(-.24,.24),J=t(.75,1.35),K=t(-.12,.12);ye($,.022,.035,J,C(H%2?"#6ba65c":"#7bb768"),ae,.05+J/2,oe,{rot:[K,0,t(-.12,.12)],seg:5,cast:!1}),H%3===0&&nt($,new Jr(.055,.22,4,7),C("#7d5639"),ae+K*.2,.05+J+.05,oe,{cast:!1})}});const xe=new an(1,10,8),Ze=C("#8f6242",{roughness:.95}),Oe=C("#76503a",{roughness:.95});function st(Z,w,v,F="green",V={}){const H=new De;H.position.set(Z,0,w),H.scale.setScalar(v),H.rotation.y=V.rot??t(0,It),ye(H,.27,.44,3.1,Ze,0,1.55,0,{seg:9}),ye(H,.36,.62,.7,Oe,0,.35,0,{seg:9}),F==="blossom"&&(ye(H,.13,.22,2.1,Ze,.68,3.3,.05,{seg:8,rot:[0,0,-.72]}),ye(H,.12,.2,1.8,Ze,-.55,3.15,-.1,{seg:8,rot:[.1,0,.66]}));const oe={green:["#4b9957","#5aaa61","#70bd6c","#86ce78","#5ea763"],blossom:["#ffacc9","#ffbfd6","#ffd3e2","#ff9fc1","#ffdce9"],lime:["#5ca759","#6fb863","#89cb72","#a3d984","#7cc069"]}[F==="blossom"?"blossom":V.lime?"lime":"green"];if([[0,4.1,0,1.58],[1.12,3.72,.3,1.18],[-1.1,3.82,.12,1.24],[.25,5.02,.02,1.22],[-.4,3.85,1.1,1.14],[.15,3.86,-1.02,1.2],[-.55,4.7,-.55,1.05],[.65,4.62,.68,1]].forEach(([K,ue,we,N],ee)=>{nt(H,xe,C(oe[ee%oe.length],{roughness:1}),K,ue,we,{scale:[N,N*.86,N],rot:[0,t(0,It),0]})}),nt(H,xe,C(oe[3],{roughness:1,emissive:oe[3],emissiveIntensity:.08}),.3,5.32,.35,{scale:[.62,.5,.62]}),V.lanterns)for(const[K,ue,we]of V.lanterns){ye(H,.012,.012,.7,Oe,K,ue+.35,we,{seg:4,cast:!1}),W(H,.16,C("#ffd478",{emissive:"#ffbb45",emissiveIntensity:2}),K,ue,we,[1,1.15,1],{cast:!1});const N=Gi(Vi(),"#ffd27a",1.25,.55);N.position.set(K,ue,we),H.add(N)}return i.add(H),n.push({x:Z,z:w,r:.55*v+.25}),H}st(Va.x,Va.z,1.3,"blossom",{rot:.4,lanterns:[[-1.15,3,.6],[1.25,3.15,-.35]]}),st(5.3,-11.1,.9,"blossom",{rot:2}),st(-17.6,11.4,.86,"blossom",{rot:1.1}),[[-17.2,-8,1.12],[-12.3,-14.6,1.02],[-5.6,-16.6,.98],[4.9,-16,1],[12.5,-16.4,.95],[18.6,-7.6,1.05],[19.2,2.1,1],[18.1,10.2,1.02],[12.6,14.8,.95],[5,18,.92],[-2.2,18.9,.98],[-9.6,17,1],[-15.9,13.7,1.02],[-19.4,6.4,.95],[-19.3,-2.2,1]].forEach(([Z,w,v],F)=>st(Z,w,v,F%4===0?"lime":"green"));function rt(Z,w,v=1,F=[]){const V=new De;V.position.set(Z,0,w),V.scale.setScalar(v);const H=["#5ca55d","#6eb565","#7dc46f","#529a59"];return[[0,.45,0,.78,.62,.74],[.55,.36,.1,.58,.5,.56],[-.55,.37,.08,.6,.52,.58],[.1,.42,.42,.55,.48,.48]].forEach(([oe,J,K,ue,we,N],ee)=>{nt(V,xe,C(H[ee%H.length],{roughness:1}),oe,J,K,{scale:[ue,we,N],rot:[0,t(0,It),0]})}),F.forEach(([oe,J,K,ue],we)=>{W(V,.085,C(ue),oe,J,K,[1,1,1],{cast:!1}),W(V,.045,C("#ffd24f"),oe,J+.01,K+.065,[1,1,.5],{cast:!1}),we%2===0&&W(V,.06,C(ue),oe*.5+.2,J-.08+we%3*.05,K-.22,[1,1,1],{cast:!1})}),i.add(V),n.push({x:Z,z:w,r:.62*v}),V}rt(-6.35,-5.55,.92,[[-.2,.86,.35,"#ffb2c8"],[.3,.78,.42,"#fff5e3"]]),rt(-12.6,-4.4,.95,[[.1,.82,.4,"#ffd75e"],[-.35,.78,.15,"#ffb2c8"]]),rt(-4.75,1.55,.8,[[.15,.76,.3,"#fff5e3"],[-.2,.72,.24,"#ffb2c8"]]),rt(10.9,5.7,.85,[[.1,.78,.3,"#ffd75e"],[.4,.65,.1,"#fff5e3"]]),rt(-3.15,-10.75,.88,[[-.2,.8,.2,"#ffb2c8"],[.25,.7,.35,"#fff5e3"]]),rt(1.1,-10.95,.9,[[.1,.8,.36,"#ffd75e"],[-.3,.72,.2,"#ffb2c8"]]),rt(13.3,-.2,.8,[[.2,.75,.25,"#ffb2c8"],[-.15,.7,.35,"#fff5e3"]]),rt(-13.7,3.75,.88,[[.1,.82,.3,"#fff5e3"],[-.3,.72,.2,"#ffd75e"]]),rt(16.6,7.8,.9,[[.1,.78,.3,"#c4b1f4"],[.35,.65,.1,"#fff5e3"]]),rt(-5.6,12.4,.86,[[-.15,.78,.3,"#ffb2c8"],[.2,.7,.32,"#ffd75e"]]);const z=[C("#bbb4a6",{flatShading:!0}),C("#a7a195",{flatShading:!0}),C("#cfc7b8",{flatShading:!0})];[[-6.8,1.8,.55],[-5.2,.4,.38],[2,11.4,.6],[6.9,11.9,.42],[16.4,-1.2,.55],[-16.8,8.2,.5],[-13.2,14.7,.55],[9.7,-8.4,.45],[3.2,-13,.5],[-8.4,-12.5,.55]].forEach(([Z,w,v],F)=>{gl(i,.55,z[F%3],Z,v*.3,w,[v,v*.62,v*.9],{detail:0,rot:[t(0,3),t(0,3),t(0,3)]})});function ct(Z,w,v=1,F="#f0645c"){const V=new De;V.position.set(Z,0,w),V.scale.setScalar(v),V.rotation.y=t(0,It),ye(V,.08,.11,.3,C("#fff1dc",{roughness:1}),0,.15,0,{seg:8}),nt(V,new an(.27,14,8,0,It,0,Math.PI/2),C(F,{roughness:.75}),0,.28,0,{scale:[1,.72,1]});for(let H=0;H<5;H++){const ae=H/5*It+.2;W(V,.045,C("#fff8ec"),Math.cos(ae)*.16,.39+H%2*.05,Math.sin(ae)*.16,[1,.5,1],{cast:!1})}W(V,.04,C("#fff8ec"),0,.46,0,[1,.5,1],{cast:!1}),i.add(V)}for(const[Z,w]of[[-16.4,-5.4],[-16,-4.6],[11.6,11.6],[12.2,11.2],[-11,-12.3],[-10.6,-11.9],[16,-3.2]])ct(Z+t(-.2,.2),w+t(-.2,.2),t(.65,1.05),e()>.3?"#f0645c":"#e78a52");const Tt=[],_e=[{cx:-2.2,cz:4.3,rx:1.9,rz:1.5,speed:.42,color:"#ffd45e"},{cx:-11.4,cz:3,rx:1.8,rz:1.3,speed:-.36,color:"#ff9fb8"},{cx:7.3,cz:8.1,rx:2.2,rz:1.6,speed:.38,color:"#c7b4ff"},{cx:2.8,cz:-6.2,rx:2,rz:1.7,speed:-.33,color:"#ffb36e"},{cx:-15.2,cz:10.2,rx:1.6,rz:1.4,speed:.4,color:"#a9e3ff"}],Nt=new an(.5,7,4);_e.forEach((Z,w)=>{const v=new De,F=new Ui({color:Z.color,roughness:.8,emissive:Z.color,emissiveIntensity:.25,side:ei}),V=new De,H=new De,ae=new Et(Nt,F);ae.scale.set(.3,.045,.24),ae.position.x=.14,V.add(ae);const oe=new Et(Nt,F);oe.scale.set(.3,.045,.24),oe.position.x=-.14,H.add(oe);const J=new Et(new Jr(.035,.14,3,6),C("#5d4435"));J.rotation.x=Math.PI/2,v.add(V,H,J),v.position.set(Z.cx,.9,Z.cz),v.scale.setScalar(1.25),i.add(v),Tt.push({group:v,wingL:V,wingR:H,...Z,phase:w*1.7})});function qe(Z){for(const w of He){const v=.72+.28*(.5+.5*Math.sin(Z*.8+w.phase));w.mesh.scale.set(w.rx*v,1,w.rz*v),w.mesh.material.opacity=.08+.2*(1-Math.abs(Math.sin(Z*.8+w.phase)))}te.material.opacity=.9+Math.sin(Z*.7)*.025,Le.material.opacity=.24+Math.sin(Z*1.3)*.07;for(const w of Tt){const v=Z*w.speed+w.phase;w.group.position.set(w.cx+Math.cos(v)*w.rx,.85+Math.sin(Z*1.9+w.phase)*.28,w.cz+Math.sin(v*.9+w.phase)*w.rz),w.group.rotation.y=-v+Math.PI/2;const F=Math.sin(Z*16+w.phase)*.65;w.wingL.rotation.z=-.15-F,w.wingR.rotation.z=.15+F}}return{colliders:n,pond:at,petalEmitter:new U(Va.x+.6,4.5,Va.z+.4),update:qe}}function Wv(i){return Hc(i)}function Xv(i){const e=new De;e.position.set(-9.7,0,-7.3),e.rotation.y=.5,i.add(e);const t=C("#fff1d8",{roughness:.9}),n=C("#b57a4d",{roughness:.88}),s=C("#8f5b3a",{roughness:.9}),r=C("#e7715d",{roughness:.82}),a=C("#cf5f4d",{roughness:.82}),o=C("#fff7e8",{roughness:.85}),l=C("#c9bba9",{roughness:1}),c=C("#9edcf2",{roughness:.16,metalness:.1,emissive:"#7dbfdc",emissiveIntensity:.22}),f=C("#ffd27a",{emissive:"#ffbe4a",emissiveIntensity:2,roughness:.5}),u=C("#f4c75e",{roughness:.4,metalness:.35});ne(e,5.95,.38,4.95,.14,l,0,.19,0);for(const[P,T]of[[-2.6,2.2],[2.6,2.2],[-2.6,-2.2],[2.6,-2.2]])ne(e,.55,.5,.55,.1,C("#b8aa98",{roughness:1}),P,.25,T);ne(e,5.5,3.02,4.5,.26,t,0,1.86,0);for(const P of[-2.68,2.68])for(const T of[-2.2,2.2])ne(e,.2,3.08,.2,.05,n,P,1.86,T);ne(e,5.3,.16,.14,.05,n,0,3.2,2.27),ne(e,5.3,.16,.14,.05,n,0,3.2,-2.27);const h=new wh;h.moveTo(-2.9,0),h.lineTo(2.9,0),h.lineTo(0,2.16),h.closePath();const d=new Uc(h,{depth:4.44,bevelEnabled:!1});d.translate(0,0,-2.22),nt(e,d,t,0,3.28,0);const _=3.2,x=2.08,m=Math.atan2(x,_),g=Math.hypot(_,x)+.4;ne(e,g,.24,5.22,.1,r,1.6,3.34+x/2,0,{rot:[0,0,-m]}),ne(e,g,.24,5.22,.1,r,-1.6,3.34+x/2,0,{rot:[0,0,m]});for(let P=0;P<4;P++){const T=.2+P*.18,L=_*(1-T),I=3.34+x*T+.15;for(const D of[-1,1])ne(e,g*.94,.045,.14,.02,a,D*L,I,2.34-P*.05,{rot:[0,0,-D*m],cast:!1}),ne(e,g*.94,.045,.14,.02,a,D*L,I,-2.34+P*.05,{rot:[0,0,-D*m],cast:!1})}ne(e,g,.15,.17,.06,o,1.6,3.34+x/2,2.54,{rot:[0,0,-m]}),ne(e,g,.15,.17,.06,o,-1.6,3.34+x/2,2.54,{rot:[0,0,m]}),ne(e,g,.15,.17,.06,o,1.6,3.34+x/2,-2.54,{rot:[0,0,-m]}),ne(e,g,.15,.17,.06,o,-1.6,3.34+x/2,-2.54,{rot:[0,0,m]}),ye(e,.155,.155,5.32,a,0,3.34+x+.06,0,{rot:[Math.PI/2,0,0],seg:10}),ne(e,.68,1.6,.68,.08,C("#c28b6f",{roughness:.95}),1.7,5.55,-1.05);for(const P of[5.1,5.6,6.05])ne(e,.73,.07,.73,.03,C("#a87359"),1.7,P,-1.05,{cast:!1});ne(e,.88,.19,.88,.07,C("#d6ab92"),1.7,6.42,-1.05),ne(e,.56,.2,.56,.06,C("#8e6652"),1.7,6.58,-1.05);const y=[];for(let P=0;P<7;P++){const T=new ri({color:"#fffaf1",transparent:!0,opacity:0,depthWrite:!1}),L=new Et(new an(.34,10,8),T);L.castShadow=!1,L.receiveShadow=!1,e.add(L),y.push({mesh:L,phase:P/7})}ne(e,1.16,1.98,.16,.07,n,0,1.44,2.26),ne(e,.86,1.56,.06,.045,C("#a86945",{roughness:.9}),0,1.28,2.365),ne(e,.62,.46,.035,.035,C("#9a5d3b"),0,.84,2.4,{cast:!1}),ne(e,.62,.5,.035,.035,C("#9a5d3b"),0,1.45,2.4,{cast:!1}),ye(e,.2,.2,.05,c,0,1.96,2.39,{rot:[Math.PI/2,0,0],seg:20,cast:!1}),Qt(e,.2,.045,o,0,1.96,2.41,{tubularSeg:20,cast:!1}),W(e,.07,u,.4,1.38,2.45,[1,1,.8]),W(e,.055,C("#ff8f9d"),-.22,1.52,2.42,[1,.95,.3],{cast:!1}),ne(e,1.72,.13,.82,.06,r,0,2.76,2.58,{rot:[.24,0,0]}),ne(e,1.76,.1,.12,.04,o,0,2.67,2.95,{rot:[.24,0,0]});for(const P of[-.74,.74])ne(e,.09,.55,.09,.03,s,P,2.55,2.34,{rot:[.55,0,0]});ne(e,1.8,.2,1.08,.08,C("#d8c8b5",{roughness:1}),0,.1,2.74),ne(e,2.08,.1,.55,.05,C("#c8b8a5",{roughness:1}),0,.05,3.45),ne(e,1.05,.055,.52,.025,C("#ef9389",{roughness:1}),0,.25,2.72,{cast:!1}),ne(e,.72,.02,.3,.01,C("#ffd9c9",{roughness:1}),0,.282,2.72,{cast:!1});const R=(P,T=1.98)=>{ne(e,.98+.24,.98+.24,.14,.12,o,P,T,2.27),ne(e,.98,.98,.06,.1,c,P,T,2.355,{cast:!1}),ne(e,.075,.98+.06,.075,.025,o,P,T,2.4,{cast:!1}),ne(e,.98+.06,.075,.075,.025,o,P,T,2.4,{cast:!1}),ne(e,.98+.38,.14,.27,.06,o,P,T-.66,2.34),ne(e,.98+.22,.22,.28,.06,s,P,T-.8,2.41);const I=["#ff9fb8","#ffd45e","#fff8ed","#ffb36e","#ff9fb8"];for(let O=0;O<5;O++){const k=P+(O-2)*.21;W(e,.1,C(O%2?"#6cb562":"#5ca557"),k,T-.63,2.42,[1,.75,.9],{cast:!1}),W(e,.062,C(I[O]),k+(O%2?.04:-.03),T-.54,2.5,[1,1,.9],{cast:!1}),W(e,.03,C("#ffd45e"),k+(O%2?.04:-.03),T-.54,2.56,[1,1,.5],{cast:!1})}const D=Gi(Vi(),"#ffe7aa",.75,.25);D.position.set(P-.18,T+.16,2.43),e.add(D)};R(-1.78),R(1.78);{ne(e,.14,.98+.24,.98+.24,.12,o,2.8,1.98,.42),ne(e,.06,.98,.98,.1,c,2.885,1.98,.42,{cast:!1}),ne(e,.075,.98+.06,.075,.025,o,2.93,1.98,.42,{cast:!1}),ne(e,.075,.075,.98+.06,.025,o,2.93,1.98,.42,{cast:!1}),ne(e,.27,.14,.98+.38,.06,o,2.87,1.98-.66,.42),ne(e,.28,.22,.98+.22,.06,s,2.94,1.98-.8,.42);const I=["#ffd45e","#ff9fb8","#fff8ed","#ff9fb8","#ffb36e"];for(let D=0;D<5;D++){const O=.42+(D-2)*.21;W(e,.1,C(D%2?"#5ca557":"#6cb562"),2.95,1.98-.63,O,[.9,.75,1],{cast:!1}),W(e,.062,C(I[D]),3.03,1.98-.54,O,[.9,1,1],{cast:!1})}}ye(e,.28,.28,.06,c,0,4.2,2.24,{rot:[Math.PI/2,0,0],seg:24,cast:!1}),Qt(e,.3,.078,o,0,4.2,2.29,{tubularSeg:24}),ne(e,.07,.56,.07,.02,o,0,4.2,2.33,{cast:!1}),ne(e,.56,.07,.07,.02,o,0,4.2,2.33,{cast:!1}),ne(e,.5,.065,.065,.03,s,1,2.64,2.4),ye(e,.018,.018,.2,C("#4a5862"),1.2,2.54,2.56,{seg:5,cast:!1}),ne(e,.2,.26,.2,.05,C("#4a5862"),1.2,2.32,2.56),ne(e,.13,.18,.13,.04,f,1.2,2.32,2.56,{cast:!1}),mn(e,.16,.12,C("#3f4b54"),1.2,2.5,2.56,{seg:4,rot:[0,Math.PI/4,0],cast:!1});const M=Gi(Vi(),"#ffd17a",1.5,.58);M.position.set(1.2,2.3,2.62),e.add(M);for(const P of[-1,1]){const T=P*1.08,L=2.86;ye(e,.2,.145,.3,C("#cf7a5a",{roughness:.9}),T,.16,L,{seg:12}),ye(e,.23,.23,.075,C("#df8d69",{roughness:.9}),T,.33,L,{seg:12}),W(e,.24,C("#66b160"),T,.5,L,[1,.85,1]),W(e,.17,C("#7cc66f"),T+P*.08,.62,L-.02,[1,.85,1]);const I=P<0?["#ff9fb8","#ffd45e","#fff8ed"]:["#c4b1f4","#ffd45e","#ff9fb8"];for(let D=0;D<5;D++){const O=D/5*It+P;W(e,.065,C(I[D%3]),T+Math.cos(O)*.15,.66+D%2*.06,L+Math.sin(O)*.13,[1,1,1],{cast:!1})}}for(let P=0;P<8;P++){const T=.8+P*.27,L=-2.64+Math.sin(P*1.3)*.16;W(e,.17,C(P%2?"#5ca557":"#6cb562"),L,T,2.33+P%2*.04,[.9,.85,.65],{cast:!1}),P%2===0&&W(e,.075,C(P%4===0?"#ff9fb8":"#fff8ed"),L+.07,T+.07,2.44,[1,1,.8],{cast:!1})}const E=new De;E.position.set(.95,0,6.25),E.rotation.y=.3,ye(E,.055,.07,1.15,s,0,.575,0,{seg:7}),ne(E,.62,.38,.4,.14,C("#ef8b7c",{roughness:.8}),0,1.28,0),ne(E,.1,.3,.05,.02,C("#ffd45e"),.3,1.48,0,{cast:!1}),W(E,.05,C("#ffd45e"),.3,1.6,0,[1,1,.6],{cast:!1}),ne(E,.4,.06,.03,.015,C("#fff6e6"),0,1.22,.2,{cast:!1}),i.add(E),e.updateMatrixWorld(!0);const S=Vc(e,0,0,3.55),p=E.position.clone();function b(P){for(const T of y){const L=(P*.13+T.phase)%1,I=T.mesh;I.position.set(1.7+Math.sin(P*.6+T.phase*9)*.2+L*.65,6.78+L*2.6,-1.05+L*.3);const D=.55+L*1.15;I.scale.setScalar(D),I.material.opacity=.38*Math.sin(Math.PI*Math.min(1,L*1.25))*(1-L*.55)}}return{group:e,homePoint:S,colliders:[{x:-9.7,z:-7.3,r:3.62},{x:p.x,z:p.z,r:.38}],update:b}}function $v(i){const e=new De;e.position.set(11.6,0,-4),e.rotation.y=-.55,i.add(e);const t=C("#b67c4e",{roughness:.9}),n=C("#8c5c3b",{roughness:.9}),s=C("#e2bd8d",{roughness:.9}),r=C("#fff4dc",{roughness:.88}),a=C("#ff8873",{roughness:.86}),o=C("#ffd27a",{emissive:"#ffc04f",emissiveIntensity:2.1,roughness:.5}),l=C("#69b45f",{roughness:.9});ne(e,4.95,.22,2.75,.08,n,0,.11,0),ne(e,2.4,.045,.9,.03,C("#f6c4ba",{roughness:1}),0,.25,1.92,{cast:!1}),ne(e,2,.048,.62,.03,C("#fff0df",{roughness:1}),0,.255,1.92,{cast:!1});for(const x of[-2.1,2.1])for(const m of[-1.02,1])ye(e,.075,.09,3,t,x,1.7,m,{seg:10}),W(e,.1,s,x,3.23,m,[1,.85,1],{cast:!1});for(const x of[-2.1,2.1])ne(e,.08,.1,2.02,.035,s,x,2.72,0);ne(e,4.3,.95,.55,.08,C("#bb8153",{roughness:.9}),0,.7,-1.05),ne(e,4.48,.1,.52,.045,s,0,1.72,-1.05),ne(e,4.4,.1,.4,.04,t,0,2.35,-1.1);const c=["#ff9db5","#ffd45e","#c4b1f4","#ffb36e"];[-1.75,-1.25,-.75,-.25].forEach((x,m)=>{ye(e,.14,.14,.32,C("#d9f0f2",{roughness:.2,transparent:!0,opacity:.65}),x,1.94,-1.02,{seg:12,cast:!1}),ye(e,.12,.12,.25,C(c[m],{roughness:.8}),x,1.91,-1.02,{seg:12,cast:!1}),ye(e,.1,.1,.05,s,x,2.12,-1.02,{seg:10,cast:!1})}),ne(e,.7,.28,.42,.1,C("#f6d7aa"),.85,2.5,-1.08),ne(e,.62,.25,.4,.09,C("#f3b5ad"),.86,2.75,-1.1),ne(e,.66,.26,.42,.09,C("#b8dec2"),1.58,2.5,-1.08);for(const[x,m,g]of[[.6,"#ff9a45","#ffb347"],[1.45,"#ef5c63","#ff7c6e"]]){ye(e,.25,.2,.22,C("#c9955d"),x,1.88,-1.02,{seg:12});for(let y=0;y<4;y++)W(e,.105,C(y%2?m:g),x+Math.cos(y*1.7)*.11,2.02+y%2*.03,-1.02+Math.sin(y*1.7)*.08,[1,1,1],{cast:!1})}ne(e,4.35,.92,.62,.08,C("#c98f5d",{roughness:.9}),0,.92,.95);for(let x=0;x<5;x++)ne(e,.78,.78,.06,.04,C(x%2?"#c58a59":"#c18756"),-1.68+x*.84,.92,1.26,{cast:!1});W(e,.075,C("#ff9db0"),0,1,1.31,[1,.92,.32],{cast:!1}),ne(e,4.62,.14,.94,.065,s,0,1.46,.95),ne(e,.95,.28,.62,.055,C("#b27b4c"),-1.55,1.67,.95),ne(e,.82,.05,.5,.025,C("#8f5f3c"),-1.55,1.79,.95,{cast:!1});const f=["#ff8f3f","#f05a5f","#ffb13d","#ef514f","#ff983f","#ffc13d"];for(let x=0;x<6;x++)W(e,.11,C(f[x]),-1.55+(x%3-1)*.25+(x>2?.06:-.05),1.9+(x>2?.05:0),.95+(x%2?.1:-.08),[1,.95,1],{cast:!1});ne(e,.95,.28,.62,.055,C("#b27b4c"),-.42,1.67,.95),ne(e,.82,.05,.5,.025,C("#8f5f3c"),-.42,1.79,.95,{cast:!1});for(let x=0;x<3;x++)W(e,.15,C(x%2?"#8bcb73":"#a5d987"),-.68+x*.26,1.93,.93,[1,.88,1],{cast:!1}),W(e,.11,C("#6fb762"),-.68+x*.26,2,.9,[1,.7,1],{cast:!1});for(let x=0;x<3;x++)nt(e,new ii(.06,.42,8),C("#ff9848"),-.22+x*.09,1.86,1.29,{rot:[.2,0,-.35-x*.12],cast:!1}),W(e,.07,C("#6cb562"),-.31+x*.09,2.06,1.24,[.6,1.2,.45],{rot:[0,0,.45],cast:!1});[[.62,"#ef5c63"],[1,"#ffb23d"]].forEach(([x,m])=>{ye(e,.115,.125,.29,C("#d9f0f2",{roughness:.2,transparent:!0,opacity:.62}),x,1.68,.92,{seg:12,cast:!1}),ye(e,.1,.108,.22,C(m),x,1.65,.92,{seg:12,cast:!1}),ye(e,.1,.1,.05,s,x,1.85,.92,{seg:10,cast:!1})}),ye(e,.16,.22,.06,C("#d7a94b",{metalness:.4,roughness:.45}),1.65,1.56,.95,{seg:12}),ye(e,.035,.045,.62,C("#d7a94b",{metalness:.4,roughness:.45}),1.65,1.9,.95,{seg:8}),ne(e,.86,.055,.06,.025,C("#d7a94b",{metalness:.4,roughness:.45}),1.65,2.2,.95);for(const x of[-1,1])ye(e,.015,.015,.3,C("#b98b38"),1.65+x*.37,2.07,.95,{seg:5,cast:!1}),ye(e,.17,.13,.055,C("#e6bd61",{metalness:.4,roughness:.45}),1.65+x*.37,1.92,.95,{seg:14}),W(e,.09,C(x<0?"#ff9a45":"#8bcb73"),1.65+x*.37,1.99,.95,[1,.9,1],{cast:!1});const h=[a,r,a,r,a];for(let x=0;x<5;x++)ne(e,.94,.1,2.88,.06,h[x],-1.88+x*.94,3.24,.04,{rot:[.1,0,0]});ne(e,4.85,.13,.16,.06,t,0,3.04,1,{cast:!1});for(let x=0;x<10;x++)W(e,.235,h[x%2],-2.115+x*.47,3.01-x*.012,1.58,[1,.9,.36],{cast:!1});const d=new ri({map:Kh(["PETALBROOK MARKET"],{width:768,height:208,size:70,background:"#8a5739",border:"#6d4229",color:"#fff4dc",radius:34}),transparent:!0});ne(e,3.1,.9,.13,.14,C("#8a5739"),0,2.52,1.62),nt(e,new hr(2.95,.8),d,0,2.52,1.695,{cast:!1,receive:!1});for(const x of[-1.12,1.12])ye(e,.022,.022,.23,C("#e7c58f"),x,2.96,1.55,{seg:5,cast:!1});for(const x of[-2.1,2.1]){ne(e,.22,.28,.22,.055,C("#46545d"),x,2.32,1),ne(e,.14,.19,.14,.04,o,x,2.32,1,{cast:!1}),mn(e,.17,.12,C("#3c4951"),x,2.51,1,{seg:4,rot:[0,Math.PI/4,0],cast:!1});const m=Gi(Vi(),"#ffd17a",1.35,.5);m.position.set(x,2.3,1.05),e.add(m)}for(const[x,m,g]of[[-2.55,1.55,.95],[-2.92,1.2,.72]])W(e,.42*g,C("#d9b078",{roughness:1}),x,.44*g+.15,m,[1,1.15,.95]),ye(e,.12*g,.16*g,.16*g,C("#c79b64"),x,.86*g+.15,m,{seg:8,cast:!1}),W(e,.07,C("#ff9a45"),x+.25*g,.92*g+.15,m+.05,[1,1.1,1],{cast:!1}),W(e,.07,C("#6cb562"),x+.28*g,1.04*g+.15,m+.04,[.6,1.2,.5],{cast:!1});ye(e,.24,.2,.42,C("#7ab2c4",{roughness:.5}),2.5,.39,1.5,{seg:12}),Qt(e,.24,.03,C("#628f9f"),2.5,.6,1.5,{rot:[Math.PI/2,0,0],cast:!1});for(let x=0;x<3;x++){const m=2.35+x*.16,g=1.5+(x%2?.08:-.05),y=1.05+x*.18;ye(e,.03,.035,y,l,m,.6+y/2,g,{seg:6,cast:!1});const R=new De;R.position.set(m,.6+y+.04,g+.09),R.rotation.set(-.25,.55,.08);for(let M=0;M<9;M++){const E=M/9*It;W(R,.5,C("#ffd44f"),Math.cos(E)*.17,Math.sin(E)*.17,0,[.15,.3,.07],{rot:[0,0,E-Math.PI/2],cast:!1})}ye(R,.15,.16,.09,C("#8f5330"),0,0,.03,{rot:[Math.PI/2,0,0],seg:14,cast:!1}),e.add(R)}e.updateMatrixWorld(!0);const _=Vc(e,0,0,2.45);return{group:e,marketPoint:_,colliders:[{x:11.6,z:-4,r:2.3}]}}function qv(i){const e=new U(-1.2,0,-9.8),t=new De;t.position.copy(e),i.add(t);const n=Po(9031),s=(M=0,E=1)=>M+(E-M)*n(),r=C("#f6e4c8",{roughness:.85}),a=C("#efc15a",{roughness:.42,metalness:.4}),o=C("#8e5f3f",{roughness:.9}),l=C("#ffd27a",{emissive:"#ffc04f",emissiveIntensity:2,roughness:.5}),c=[];ne(t,1.78,.035,4.4,.018,C("#ffe4dd",{roughness:1}),0,.036,2.95,{cast:!1}),ne(t,.1,.042,4.4,.018,C("#f6b6c5",{roughness:1}),-.8,.04,2.95,{cast:!1}),ne(t,.1,.042,4.4,.018,C("#f6b6c5",{roughness:1}),.8,.04,2.95,{cast:!1});const f=[],u=["#ffb3cb","#ffd2df","#fff3e9","#ffc7d8","#ffdf9d","#f99cb8"];for(let M=0;M<52;M++)f.push({x:s(-.86,.86),y:.062+s(0,.006),z:s(.85,5.05),sx:s(.11,.2),sy:.018,sz:s(.075,.13),ry:s(0,It),rx:0,color:u[Math.floor(s(0,u.length))]});for(let M=0;M<34;M++){const E=M%2?1:-1;f.push({x:E*s(.95,2.7),y:.04+s(0,.01),z:s(-.5,2),sx:s(.11,.21),sy:.018,sz:s(.08,.14),ry:s(0,It),rx:0,color:u[Math.floor(s(0,u.length))]})}t.add(ja(new an(.5,6,4),new Ui({roughness:.9}),f,{receive:!0}));for(const M of[-1,1]){const E=M*1.45;ye(t,.24,.29,.22,r,E,.11,0,{seg:14}),ye(t,.11,.125,3.05,r,E,1.52,0,{seg:12}),Qt(t,.135,.036,a,E,.62,0,{rot:[Math.PI/2,0,0],cast:!1}),Qt(t,.13,.036,a,E,2.55,0,{rot:[Math.PI/2,0,0],cast:!1})}nt(t,new ns(1.45,.13,9,40,Math.PI),r,0,3.05,0),nt(t,new ns(1.45,.045,6,40,Math.PI),a,0,3.05,.105,{cast:!1});const h=["#ffb1c8","#fff8ed","#ffd45e","#ffa4c2","#d8c8ff","#ffdce8"],d=["#67b261","#7ac36c","#5aa257"];function _(M,E,S,p=1){W(t,.17*p,C(d[Math.floor(s(0,3))]),M+s(-.1,.1)*p,E-.05*p,S+s(-.08,.08)*p,[1.1,.8,.8],{cast:!1}),W(t,.14*p,C(h[Math.floor(s(0,h.length))]),M+s(-.1,.1)*p,E+.05*p,S+.08*p,[1,.92,.85],{cast:!1}),W(t,.09*p,C(h[Math.floor(s(0,h.length))]),M+s(-.16,.16)*p,E-.08*p,S+.12*p,[1,.95,.9],{cast:!1}),W(t,.05*p,C("#ffd45e"),M+s(-.08,.08)*p,E+.09*p,S+.2*p,[1,1,.6],{cast:!1})}for(const M of[-1,1])for(let E=0;E<8;E++)_(M*1.45+M*.08,.6+E*.32,.1,1-E*.02);for(let M=0;M<12;M++){const E=.14+M/11*(Math.PI-.28);_(Math.cos(E)*1.45,3.05+Math.sin(E)*1.45,.1,.92)}for(const M of[-.72,.72]){const E=3.05+Math.sqrt(2.1025-M*M);ye(t,.018,.018,.32,a,M,E-.2,.03,{seg:5,cast:!1}),ne(t,.2,.26,.2,.05,C("#4b5861"),M,E-.48,.03),ne(t,.13,.18,.13,.04,l,M,E-.48,.03,{cast:!1}),mn(t,.15,.11,C("#3e4a52"),M,E-.31,.03,{seg:4,rot:[0,Math.PI/4,0],cast:!1});const S=Gi(Vi(),"#ffd17a",1.25,.52);S.position.set(M,E-.48,.09),t.add(S),c.push(S)}for(const M of[-1,1]){const E=M*2.22,S=.45;ye(t,.25,.22,.08,r,E,.04,S,{seg:16}),ye(t,.16,.23,.72,r,E,.44,S,{seg:14}),ye(t,.26,.2,.1,r,E,.85,S,{seg:14}),Qt(t,.25,.035,a,E,.59,S,{rot:[Math.PI/2,0,0],cast:!1}),W(t,.42,C("#65ae5f"),E,1.04,S,[1.05,.78,1.05]),W(t,.3,C("#79c16c"),E+.14,1.14,S+.08,[1,.82,1],{cast:!1});for(let p=0;p<11;p++){const b=p/11*It+M,P=.22+p%3*.08,T=["#ffb1c8","#fff8ed","#ffd45e","#ffa4c2","#d8c8ff"];W(t,.105+p%2*.02,C(T[p%T.length]),E+Math.cos(b)*P,1.1+p%3*.11,S+Math.sin(b)*P,[1,.95,.95],{cast:!1}),p%4===0&&W(t,.045,C("#ffd45e"),E+Math.cos(b)*P,1.14+p%3*.11,S+Math.sin(b)*P+.07,[1,1,.5],{cast:!1})}}for(const M of[-1,1]){const E=M*1.22,S=4.92;ye(t,.055,.075,1.5,o,E,.75,S,{seg:8}),ne(t,.34,.06,.06,.025,o,E-M*.13,1.48,S),ye(t,.015,.015,.14,a,E-M*.28,1.38,S,{seg:5,cast:!1}),ne(t,.21,.26,.21,.055,C("#4b5861"),E-M*.28,1.16,S),ne(t,.14,.18,.14,.04,l,E-M*.28,1.16,S,{cast:!1});const p=Gi(Vi(),"#ffd17a",1.2,.5);p.position.set(E-M*.28,1.15,S+.07),t.add(p),c.push(p),W(t,.2,C("#6cb462"),E+M*.12,.14,S+.05,[1,.65,.9],{cast:!1}),W(t,.075,C("#ffb1c8"),E+M*.2,.25,S+.14,[1,1,1],{cast:!1}),W(t,.07,C("#fff8ed"),E+M*.02,.24,S+.17,[1,1,1],{cast:!1})}const x=new De;x.visible=!1;for(let M=0;M<14;M++){const E=s(.1,Math.PI-.1),S=1.45+s(-.12,.12),p=["#ffb1c8","#fff8ed","#ffd45e","#ffe6ef","#d8c8ff"];W(x,s(.1,.16),C(p[M%p.length]),Math.cos(E)*S,3.05+Math.sin(E)*S+s(-.08,.08),s(.12,.24),[1,.9,.8],{cast:!1})}t.add(x);const m=new ur(new fr({map:Zh(),color:"#ff86a9",transparent:!0,opacity:.95,depthWrite:!1}));m.position.set(0,5.12,.25),m.scale.setScalar(1.05),m.visible=!1,t.add(m),t.updateMatrixWorld(!0);const g=Vc(t,0,0,3.2),y={a:new U(e.x-.92,0,e.z+.68),b:new U(e.x+.92,0,e.z+.68),closeA:new U(e.x-.48,0,e.z+.62),closeB:new U(e.x+.48,0,e.z+.62),watch:[new U(e.x-2.55,0,e.z+1.85),new U(e.x+2.55,0,e.z+1.85),new U(e.x-3.15,0,e.z+2.65),new U(e.x+3.15,0,e.z+2.65)],front:new U(e.x,0,e.z+2.6)},R=[{x:e.x-1.45,z:e.z,r:.36},{x:e.x+1.45,z:e.z,r:.36},{x:e.x-2.22,z:e.z+.45,r:.42},{x:e.x+2.22,z:e.z+.45,r:.42},{x:e.x-1.22,z:e.z+4.92,r:.28},{x:e.x+1.22,z:e.z+4.92,r:.28}];return{group:t,center:e,archPoint:g,ceremonySpots:y,weddingHeart:m,bloomExtras:x,colliders:R,update(M){if(c.forEach((E,S)=>{E.material.opacity=.46+Math.sin(M*2.2+S*1.3)*.07}),m.visible){m.position.y=5.12+Math.sin(M*1.6)*.08;const E=1.05+Math.sin(M*2.1)*.05;m.scale.setScalar(E)}}}}function Yv(i){const e=[],t=[],n=Ka(1.1,.12,1.1,.055),s=Ka(1.1,.14,1.1,.07),r=Ka(.94,.065,.17,.06),a=new an(.5,7,5),o=new Ic(1,0),l=new Ts(1.12,1.35,1.12),c=new ri({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),f=new Eo(.63,.77,44);for(let u=0;u<Ai.rows;u++)for(let h=0;h<Ai.cols;h++){const d=u*Ai.cols+h,_=Ai.x0+h*Ai.gap,x=Ai.z0+u*Ai.gap,m=Po(1e3+d*37),g=(I,D)=>I+(D-I)*m(),y=new De;y.position.set(_,0,x);const R=new De;y.add(R),nt(R,n,C("#7ec260",{roughness:1}),0,.07,0);const M=["#62ad58","#78bf63","#58a351","#8cce72"],E=4;for(let I=0;I<E;I++){const D=I/E*It+g(0,.7),O=g(.16,.34),k=Math.cos(D)*O,j=Math.sin(D)*O,G=g(.24,.38);nt(R,a,C(M[I%M.length]),k-.07,.1+G*.45,j,{scale:[.13,G,.085],rot:[.1,0,.45]}),nt(R,a,C(M[(I+1)%M.length]),k+.07,.1+G*.45,j,{scale:[.13,G,.085],rot:[-.1,0,-.48]}),nt(R,a,C(M[(I+2)%M.length]),k,.1+G*.55,j+.03,{scale:[.14,G*1.15,.085],rot:[.1,.8,.05]})}if(d%3!==1){const I=g(-.32,.32),D=g(-.32,.32),O=["#fff8ec","#ffd45e","#ffb1c8","#d7c6ff"][d%4];for(let k=0;k<5;k++){const j=k/5*It;W(R,.062,C(O),I+Math.cos(j)*.07,.22,D+Math.sin(j)*.07,[1,.55,1],{cast:!1})}W(R,.05,C("#ffd24f"),I,.24,D,[1,.7,1],{cast:!1}),nt(R,a,C("#66b15b"),I,.17,D,{scale:[.05,.22,.05],cast:!1})}for(let I=0;I<2;I++)nt(R,o,C(I?"#cfc6b5":"#b9b1a2",{flatShading:!0}),g(-.35,.35),.15,g(-.35,.35),{scale:[.09,.06,.08],rot:[g(0,2),g(0,2),0],cast:!1});const S=new De;S.visible=!1,y.add(S);const p=wu("#9d6b49",{roughness:1}),b=wu("#8e5e3f",{roughness:1});nt(S,s,p,0,.075,0);for(const I of[-.31,0,.31])nt(S,r,b,0,.15,I);for(let I=0;I<3;I++)nt(S,o,C("#c1aa8f",{flatShading:!0}),[-.48,.46,.42][I],.15,[.45,-.46,-.34][I],{scale:[.05,.035,.05],cast:!1});const P=new Et(f,new ri({color:"#fff7d9",transparent:!0,opacity:.95,depthWrite:!1,side:ei}));P.rotation.x=-Math.PI/2,P.position.y=.205,P.visible=!1,P.renderOrder=3,y.add(P);const T=new De;T.position.y=.175,y.add(T);const L=new Et(l,c);L.position.y=.65,L.castShadow=!1,L.receiveShadow=!1,L.userData.plotIndex=d,y.add(L),t.push(L),i.add(y),e.push({index:d,row:u,col:h,x:_,z:x,group:y,wild:R,soil:S,soilMat:p,ridgeMat:b,highlight:P,cropSlot:T,hit:L,cropModel:null,targetPulse:0})}return{plots:e,hitMeshes:t}}function Jv(i){const e=[],t=C("#ffd27a",{emissive:"#ffc04f",emissiveIntensity:2,roughness:.5}),n=[],s=new De;s.position.set(14.6,0,-11.3),s.rotation.y=.32,i.add(s);const r=C("#fff0d6",{roughness:.9}),a=C("#e46f5b",{roughness:.82}),o=C("#b37a4f",{roughness:.9}),l=C("#8c5c3b",{roughness:.9}),c=C("#fff7e8",{roughness:.85}),f=C("#9edcf2",{roughness:.16,metalness:.1,emissive:"#7dbfdc",emissiveIntensity:.22});ye(s,1.98,2.1,.78,C("#c7b7a4",{roughness:1}),0,.39,0,{seg:16}),ye(s,1.15,1.82,5.2,r,0,2.65,0,{seg:16}),ye(s,1.63,1.67,.15,o,0,1.45,0,{seg:16}),ye(s,1.3,1.34,.15,o,0,3.95,0,{seg:16});for(let S=0;S<7;S++){const p=.4+S/7*Math.PI*1.3;ne(s,.42,.26,.18,.07,C("#b3a594",{roughness:1}),Math.sin(p)*1.96,.36+S%2*.24,Math.cos(p)*1.96,{rot:[0,p,0],cast:!1})}ne(s,.95,1.62,.2,.08,o,0,1.45,1.62),ne(s,.7,1.25,.06,.04,C("#a86a44"),0,1.38,1.72),W(s,.065,C("#f4c75e",{metalness:.3,roughness:.4}),.25,1.42,1.78,[1,1,.8]),ye(s,.28,.28,.1,f,0,3.45,1.33,{rot:[Math.PI/2,0,0],seg:20,cast:!1}),Qt(s,.3,.065,c,0,3.45,1.36,{tubularSeg:20}),ne(s,.06,.56,.06,.02,c,0,3.45,1.4,{cast:!1}),ne(s,.56,.06,.06,.02,c,0,3.45,1.4,{cast:!1});const u=new De;u.position.set(1.12,2.45,1.05),u.rotation.y=.82,W(u,.2,f,0,0,0,[1,1,.3],{cast:!1}),Qt(u,.21,.055,c,0,0,.04,{tubularSeg:18}),s.add(u),ye(s,1.62,1.66,.16,c,0,5.3,0,{seg:14}),mn(s,1.6,1.85,a,0,6.3,0,{seg:14}),ye(s,.75,.95,.24,C("#d55f4e",{roughness:.85}),0,5.82,0,{seg:14,cast:!1}),W(s,.16,C("#f4c75e",{metalness:.35,roughness:.4}),0,7.3,0,[1,1,1]);const h=new De;h.position.set(0,5.62,1.45),s.add(h),ye(h,.25,.28,.34,C("#f4c75e",{metalness:.35,roughness:.45}),0,0,.1,{rot:[Math.PI/2,0,0],seg:14}),W(h,.15,l,0,0,.3,[1,1,.7]);const d=[C("#fff5e2",{roughness:.9}),C("#ff8a75",{roughness:.86})];for(let S=0;S<4;S++){const p=new De;p.rotation.z=S/4*It,ne(p,.11,2.85,.08,.035,o,0,1.42,.02),ne(p,.62,1.9,.055,.03,d[0],.37,1.82,.055),ne(p,.64,.28,.065,.03,d[1],.37,2.62,.06),ne(p,.68,.07,.075,.025,o,.3,.9,.04),h.add(p)}e.push({x:14.6,z:-11.3,r:2.35});const _=new De;_.position.set(.55,0,-.95),_.rotation.y=.55,i.add(_);const x=C("#f3cf72",{roughness:.95});ye(_,.075,.095,2.05,l,0,1.02,0,{seg:8}),ne(_,1.62,.11,.11,.045,l,0,1.62,0),ne(_,.68,.92,.38,.15,C("#f5e8cb",{roughness:.95}),0,1.42,0),ne(_,.38,.23,.24,.09,C("#f5e8cb",{roughness:.95}),-.52,1.64,0,{rot:[0,0,.12]}),ne(_,.38,.23,.24,.09,C("#f5e8cb",{roughness:.95}),.52,1.64,0,{rot:[0,0,-.12]}),ne(_,.29,.3,.05,.035,C("#7fb1d8",{roughness:.95}),.16,1.33,.19,{cast:!1}),ne(_,.3,.06,.06,.025,C("#ef8d82"),.16,1.3,.21,{cast:!1}),ne(_,.3,.06,.06,.025,C("#ef8d82"),.16,1.39,.21,{cast:!1});for(const S of[-1,1])for(let p=0;p<3;p++)mn(_,.06,.3,x,S*(.77+p*.01),1.63+(p-1)*.09,0,{rot:[0,0,S*-(Math.PI/2+(p-1)*.3)],seg:6,cast:!1});W(_,.29,C("#f2d1a0",{roughness:1}),0,2.13,0,[1,.98,.95]),W(_,.055,l,-.1,2.19,.255,[1,1,.55],{cast:!1}),W(_,.055,l,.1,2.19,.255,[1,1,.55],{cast:!1});for(let S=-1;S<=1;S++)W(_,.032,l,S*.085,2.04-Math.abs(S)*.025,.26,[1,1,.5],{cast:!1});W(_,.06,C("#ff9a9a",{roughness:1}),0,2.11,.27,[1,.8,.5],{cast:!1}),ye(_,.42,.44,.05,x,0,2.4,0,{seg:18,rot:[.05,0,.12]}),ye(_,.25,.3,.28,x,0,2.56,0,{seg:16,rot:[.05,0,.12]}),ye(_,.305,.305,.075,C("#6f94c9"),0,2.48,0,{seg:16,rot:[.05,0,.12],cast:!1}),Qt(_,.23,.06,C("#e77767"),0,1.92,0,{rot:[Math.PI/2,0,0]}),ne(_,.14,.42,.07,.035,C("#e77767"),.2,1.72,.21,{rot:[.05,0,.12]});for(const S of[-1,1])for(let p=0;p<3;p++)mn(_,.045,.2,x,S*.68,1.58+(p-1)*.07,.02,{rot:[.4,0,S*1.3+p*.15],seg:5,cast:!1});e.push({x:.55,z:-.95,r:.42});const m=new De;m.position.set(-.15,0,8.15),m.rotation.y=.36,i.add(m),ye(m,.075,.095,2,l,0,1,0,{seg:8}),ne(m,2.45,.88,.13,.15,C("#8b5a3c"),0,1.86,.06);const g=new ri({map:Kh(["CLOVER & KIN","A LITTLE LOVE GROWS HERE"],{width:768,height:256,size:74,subSize:28,background:"#8b5a3c",border:"#6e432b",color:"#fff4dc",subColor:"#ffdba8",radius:36}),transparent:!0});nt(m,new hr(2.35,.8),g,0,1.86,.13,{cast:!1,receive:!1});for(const[S,p]of[[-1.14,2.28],[1.14,2.28]])W(m,.12,C("#6cb562"),S,p,.1,[.6,1.3,.45],{rot:[0,0,S<0?.6:-.6],cast:!1});ne(m,1,.24,.48,.08,C("#cf7a5a"),0,.12,.28);for(let S=0;S<4;S++)W(m,.16,C(S%2?"#6cb562":"#7cc66f"),-.34+S*.22,.3,.3,[1,.8,1],{cast:!1}),W(m,.07,C(["#ffb1c8","#fff8ed","#ffd45e","#ffb1c8"][S]),-.34+S*.22,.43,.34,[1,1,1],{cast:!1});e.push({x:-.15,z:8.15,r:.42});const y=C("#fff4df",{roughness:.9}),R=C("#f1e2c8",{roughness:.9});function M(S,p,b,P,T=!0){const L=b-S,I=P-p,D=Math.hypot(L,I),O=new De;O.position.set((S+b)/2,0,(p+P)/2),O.rotation.y=Math.atan2(-I,L),i.add(O),ne(O,D,.075,.065,.03,R,0,.3,0),ne(O,D,.075,.065,.03,R,0,.62,0);const k=Math.max(2,Math.round(D/.48));for(let j=0;j<k;j++){const G=-D/2+(j+.5)/k*D;ne(O,.135,.68,.07,.035,j%2?y:R,G,.41,0),mn(O,.1,.15,j%2?y:R,G,.82,0,{seg:4,rot:[0,Math.PI/4,0],cast:!1})}for(const j of[-D/2,D/2])ye(O,.085,.095,.95,R,j,.475,0,{seg:8}),W(O,.12,y,j,1,0,[1,1,1],{cast:!1});if(T){const j=Math.ceil(D/.62);for(let G=1;G<j;G++){const se=G/j;e.push({x:S+L*se,z:p+I*se,r:.26})}}}M(1.38,-.72,9.74,-.72),M(1.38,-.72,1.38,.95),M(1.38,2.45,1.38,4.94),M(9.72,-.72,9.72,1);for(let S=0;S<6;S++)W(i,.17,C(S%2?"#69b25f":"#7cc36d"),1.15+S%3*.3,.15,-.98-(S>2?.28:0),[1,.75,1],{cast:!1}),W(i,.075,C(["#ffb1c8","#fff8ed","#ffd45e"][S%3]),1.15+S%3*.3,.28,-.95-(S>2?.28:0),[1,1,1],{cast:!1});return[[-2.55,.35,0],[-2.5,-2.7,0],[11.28,2,Math.PI],[1,9.95,.15]].forEach(([S,p,b])=>{const P=new De;P.position.set(S,0,p),P.rotation.y=b,i.add(P),ye(P,.11,.15,.2,l,0,.1,0,{seg:8}),ye(P,.055,.07,1.95,l,0,1.05,0,{seg:8}),ne(P,.66,.075,.075,.03,l,.24,1.94,0),ne(P,.36,.055,.055,.025,l,.13,1.72,0,{rot:[0,0,.72]}),ye(P,.015,.015,.15,l,.5,1.82,0,{seg:5,cast:!1}),ne(P,.23,.29,.23,.06,C("#46545d"),.5,1.59,0),ne(P,.15,.2,.15,.04,t,.5,1.59,0,{cast:!1}),mn(P,.17,.13,C("#3c4951"),.5,1.79,0,{seg:4,rot:[0,Math.PI/4,0],cast:!1});const T=Gi(Vi(),"#ffd17a",1.35,.5);T.position.set(.5,1.57,.06),P.add(T),n.push(T),e.push({x:S,z:p,r:.25})}),{colliders:e,windmill:{group:s,rotor:h,position:new U(14.6,0,-11.3)},update(S,p){h.rotation.z-=p*.52,n.forEach((b,P)=>{b.material.opacity=.48+Math.sin(S*2.4+P*1.7)*.06})}}}const Ne=i=>document.getElementById(i),Un=(i,e,t)=>Math.max(e,Math.min(t,i)),Gn=(i,e,t)=>i+(e-i)*t,Be=(i=0,e=1)=>i+Math.random()*(e-i),Xn=i=>i[Math.floor(Math.random()*i.length)],si=Math.PI*2,Yt=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),mt=(i,e="")=>`<svg class="icon ${e}" aria-hidden="true"><use href="#${i}"></use></svg>`,kr=(i,e="avatar-svg")=>`<svg class="${e}" viewBox="0 0 64 64" aria-hidden="true"><use href="#${Hn[i].avatar}"></use></svg>`;function _o(i,e,t){let n=(e-i)%si;return n>Math.PI&&(n-=si),n<-Math.PI&&(n+=si),i+n*t}function Cu(i,e,t){const n=new Ye(i||"#ffffff"),s=new Ye(e||"#ffffff");return n.lerp(s,t),"#"+n.getHexString()}const jh=Ai.cols*Ai.rows,eo=ki.length,ed=["Giggle!","Ba-ba!","Up, up!","Hehe!","So sleepy...","Hiii!"];function td(){return{state:"wild",crop:null,stage:0,growth:0,watered:!1}}function nd(){return{version:qh,day:1,coins:60,selectedTool:"hoe",selectedSeed:"carrot",seeds:{carrot:4,strawberry:0,sunflower:0,pumpkin:0},basket:{carrot:0,strawberry:0,sunflower:0,pumpkin:0},plots:Array.from({length:jh},td),quests:{},pets:Object.fromEntries(Wn.map(i=>[i.id,{friendship:i.friendship}])),couples:[],stats:{tilled:0,planted:0,watered:0,harvested:0,petted:0,treats:0,weddings:0,babies:0,earned:0,days:1},sound:!0,hintHidden:!1}}const wi=(i,e=0)=>{const t=Number(i);return Number.isFinite(t)?Math.floor(t):e};function Zv(){const i=nd();let e=null;try{e=localStorage.getItem($h)}catch{return i}if(!e)return i;let t;try{t=JSON.parse(e)}catch{return i}if(!t||typeof t!="object"||t.version!==qh)return i;i.day=Math.max(1,wi(t.day,1)),i.coins=Math.max(0,wi(t.coins,60)),Yh.some(a=>a.id===t.selectedTool)&&(i.selectedTool=t.selectedTool),An.includes(t.selectedSeed)&&(i.selectedSeed=t.selectedSeed);for(const a of An)i.seeds[a]=Un(wi(t.seeds?.[a],i.seeds[a]),0,999),i.basket[a]=Un(wi(t.basket?.[a],0),0,9999);if(Array.isArray(t.plots))for(let a=0;a<jh;a++){const o=t.plots[a];if(!o||typeof o!="object")continue;const l=td();o.state==="tilled"?l.state="tilled":o.state==="planted"&&On[o.crop]&&(l.state="planted",l.crop=o.crop,l.stage=Un(wi(o.stage,0),0,3),l.growth=l.stage>=3?0:Un(Number(o.growth)||0,0,pi),l.watered=!!o.watered&&l.stage<3),i.plots[a]=l}if(t.quests&&typeof t.quests=="object")for(const a of ki)t.quests[a.id]&&(i.quests[a.id]=!0);const n=Object.keys(Hn);for(const a of Wn){const o=Number(t.pets?.[a.id]?.friendship);Number.isFinite(o)&&(i.pets[a.id].friendship=Un(Math.round(o),0,_n*Ao))}const s=new Set,r=new Set;if(Array.isArray(t.couples))for(const a of t.couples){if(!a||typeof a!="object")continue;const o=Wn.some(f=>f.id===a.a)?a.a:null,l=Wn.some(f=>f.id===a.b)?a.b:null;if(!o||!l||o===l||s.has(o)||s.has(l))continue;const c=[];if(Array.isArray(a.children))for(const f of a.children){if(c.length>=Ro)break;if(!f||!n.includes(f.species))continue;const u=typeof f.id=="string"&&!r.has(f.id)?f.id:`baby-${o}-${l}-${c.length}`;r.has(u)||(r.add(u),c.push({id:u,name:typeof f.name=="string"&&f.name.trim()?f.name.slice(0,16):Xn(Jh),species:f.species,bornDay:Math.max(1,wi(f.bornDay,i.day))}))}s.add(o),s.add(l),i.couples.push({a:o,b:l,since:Math.max(1,wi(a.since,i.day)),married:!!a.married,weddingDay:a.married?Math.max(1,wi(a.weddingDay,i.day)):null,children:c})}if(t.stats&&typeof t.stats=="object")for(const a of Object.keys(i.stats))i.stats[a]=Math.max(0,wi(t.stats[a],i.stats[a]));return i.stats.days=i.day,i.sound=t.sound!==!1,i.hintHidden=!!t.hintHidden,i}let q=Zv();const Ge={modal:null,loveSelection:[],confirmReset:!1,resetTimer:null,lastHintToast:0};let xo=null;function Kv(){return JSON.stringify(q,(i,e)=>i.startsWith("_")?void 0:e)}function es(){clearTimeout(xo),xo=null;try{localStorage.setItem($h,Kv())}catch(i){console.warn("[Clover & Kin] Could not save:",i)}}function fn(){clearTimeout(xo),xo=setTimeout(es,420)}const lt=new Ov;let uc=!1;function In(){uc||(uc=!0,q.sound&&lt.unlock())}function Wc(){q.sound?lt.enabled=!0:lt.setEnabled(!1);const i=Ne("btn-sound"),e=Ne("sound-label"),t=Ne("sound-use");i&&i.classList.toggle("is-muted",!q.sound),i&&i.setAttribute("aria-pressed",String(q.sound)),e&&(e.textContent=q.sound?"Sound":"Muted"),t&&t.setAttribute("href",q.sound?"#i-sound":"#i-mute")}function Qv(){q.sound=!q.sound,uc=!0,Wc(),q.sound&&(lt.setEnabled(!0),lt.play("click")),fn()}let Kt,Vt,zt,tn,Ri,hc,jr,vo,qt,dc,_l,ai=[],Xc=[],id=[],zn;const Ct={pets:new Map,babies:[]},pc={x:.6,z:1.6,lookX:5.4,lookZ:2};function $c(){const{x:i,z:e,lookX:t,lookZ:n}=pc;je.pos.set(i,0,e),je.target=null,je.chase=null,je.action=null,je.moving=!1;const s=t-i,r=n-e,a=Math.hypot(s,r)||1;Xe.yaw=Math.atan2(-s/a,-r/a),Xe.pitch=.6,Xe.dist=Xe.distTarget=11.8,Xe.target.set(i,1.45,e),Xe.lookActual.copy(Xe.target),je.facing=Math.atan2(s/a,r/a),zn.root.position.set(i,0,e),zn.root.rotation.y=je.facing,vd()}const je={pos:new U(pc.x,0,pc.z),facing:.6,target:null,chase:null,action:null,moving:!1},Xe={yaw:2.1,pitch:.62,dist:11.8,distTarget:11.8,target:new U,lookActual:new U,cine:!1,cinePos:new U,cineLook:new U,minPitch:.28,maxPitch:1.06,minDist:6.4,maxDist:16.5};let vt=null,jt=!1,Li=null,qs=null,Vn=null;const Gr=[],sd=[],xl=new Map;let Sn=0,Js="__init__",Pu="",Lu="";const Wi=i=>Un(Math.floor(i/Ao),0,_n),rd=i=>{let e="";for(let t=0;t<_n;t++)e+=`<span class="heart ${t<i?"filled":""}">${mt("i-heart")}</span>`;return e};function kt(i,e="info",t=null){const n=Ne("toast-stack");if(!n)return;const s=t||(e==="success"?"i-check":e==="warn"?"i-help":e==="quest"?"i-sparkle":"i-leaf"),r=document.createElement("div");for(r.className=`toast ${e}`,r.innerHTML=`<span class="toast-ico">${mt(s)}</span><span>${Yt(i)}</span>`,n.appendChild(r);n.children.length>3;)n.firstElementChild.remove();setTimeout(()=>r.remove(),3800)}function na(i=26,e={}){const t=Ne("heart-shower");if(!t)return;const n=e.colors||["#ff8fa9","#ff6f92","#ffb3c7","#ffe08a","#ffd0dc","#f58ab0"];for(let s=0;s<i;s++){const r=document.createElement("span");r.className="heart-pop";const a=14+Math.random()*(e.maxSize||26),o=e.x!=null?Un(e.x+Be(-.5,.5)*(e.spread||45),2,98):Be(2,98),l=Be(2.6,4.8).toFixed(2),c=Be(0,e.delayMax??1.1).toFixed(2);r.style.left=o+"%",r.style.setProperty("--dur",l+"s"),r.style.setProperty("--delay",c+"s"),r.style.setProperty("--drift",Be(-90,90).toFixed(0)+"px"),r.style.setProperty("--spin",Be(-60,60).toFixed(0)+"deg"),r.innerHTML=`<svg viewBox="0 0 24 24" width="${a.toFixed(0)}" height="${a.toFixed(0)}" style="color:${n[s%n.length]}"><use href="#i-heart"></use></svg>`,t.appendChild(r),setTimeout(()=>r.remove(),6400)}}function jv(){const i=Ne("seed-chips");i&&(i.innerHTML=An.map(e=>{const t=On[e];return`<button class="seed-chip" type="button" data-seed="${e}" style="--c:${t.color}" aria-label="Select ${t.name} seeds">
      <span class="seed-chip-ico">${mt("crop-"+e)}</span>
      <span class="seed-chip-text"><strong>${t.name}</strong><small data-count="${e}">0</small></span>
    </button>`}).join(""))}function As(){document.querySelectorAll("#tool-dock .tool-btn").forEach(s=>{s.classList.toggle("active",s.dataset.tool===q.selectedTool),s.setAttribute("aria-pressed",String(s.dataset.tool===q.selectedTool))});let i=0;for(const s of An)i+=q.basket[s]||0;const e=Ne("seed-tool-count"),t=Ne("crop-tool-count");e&&(e.textContent=String(q.seeds[q.selectedSeed]||0)),t&&(t.textContent=String(i));const n=An.map(s=>`${q.seeds[s]}|${s===q.selectedSeed?1:0}`).join(",");if(n!==Lu){Lu=n;for(const s of An){const r=document.querySelector(`.seed-chip[data-seed="${s}"]`);if(!r)continue;const a=q.seeds[s]||0;r.classList.toggle("selected",s===q.selectedSeed),r.classList.toggle("empty",a<=0),r.setAttribute("aria-pressed",String(s===q.selectedSeed));const o=r.querySelector("small");o&&(o.textContent=String(a))}}}function ad(i,e){return`<div class="quest-item ${e?"done":""}">
    <span class="q-check">${mt("i-check")}</span>
    <span class="q-group ${i.group==="FARM"?"farm":"love"}">${i.group}</span>
    <span class="q-label">${Yt(i.label)}</span>
  </div>`}function od(){const i=ki.filter(o=>q.quests[o.id]).length,e=ki.map(o=>q.quests[o.id]?"1":"0").join(""),t=Ne("quest-count"),n=Ne("quest-bar"),s=Ne("quest-day"),r=Ne("quest-foot");if(t&&(t.textContent=`${i}/${eo}`),n&&(n.style.width=`${i/eo*100}%`),s&&(s.textContent=String(q.day)),r&&(r.hidden=i<eo),e===Pu)return;Pu=e;const a=Ne("quest-body");a&&(a.innerHTML=ki.map(o=>ad(o,!!q.quests[o.id])).join(""))}function e1(){let i=0;for(const t of Wn)Wi(q.pets[t.id].friendship)>=_n&&!q.couples.some(n=>n.a===t.id||n.b===t.id)&&i++;for(const t of q.couples)t.married||i++;const e=Ne("love-badge");e&&(e.hidden=i<=0,e.textContent=String(i))}function t1(){const i=Ne("day-num"),e=Ne("coin-num");i&&(i.textContent=String(q.day)),e&&(e.textContent=String(q.coins))}function Rn(){t1(),od(),As(),e1(),Js="__dirty__"}function $i(i){if(q.quests[i])return;const e=ki.find(n=>n.id===i);if(!e)return;q.quests[i]=!0,od(),As(),lt.play("heart"),kt(`Journal goal complete: ${e.label}`,"quest","i-sparkle"),ki.every(n=>q.quests[n.id])&&setTimeout(()=>{kt("Petalbrook is blooming with love — every goal complete!","success","i-sparkle"),lt.play("fanfare"),na(28)},700),fn()}function ld(i,e){const t=`${i}|${e}`;if(xl.has(t))return xl.get(t);const n=i==="heart"?Zh():i==="sparkle"?Gc():Rv(),s=new fr({map:n,color:e,transparent:!0,depthWrite:!1,opacity:1});return xl.set(t,s),s}function vs(i,e,t,n,s,r={}){if(!Vt||Gr.length>90)return;const a=ld(n,s).clone();a.opacity=r.opacity??1,r.overlay&&(a.depthTest=!1);const o=new ur(a),l=r.spread??.45;o.position.set(i+Be(-.5,.5)*l,e+Be(-.5,.5)*(r.spreadY??l*.6),t+Be(-.5,.5)*l);const c=(r.size??.38)*Be(.8,1.2);o.scale.setScalar(c),o.renderOrder=r.overlay?20:0,Vt.add(o),Gr.push({sprite:o,vx:Be(-.5,.5)*(r.drift??.55),vy:r.rise??.95,vz:Be(-.5,.5)*(r.drift??.55),life:0,maxLife:(r.life??1.25)*Be(.85,1.15),spin:Be(-2,2),base:c,grav:r.gravity??.35,wobble:r.wobble??0,phase:Be(0,si)})}function Ms(i,e,t=4,n=1.9){const s=["#ff7a9c","#ff9db5","#ff5d86","#ffb1c6"];for(let r=0;r<t;r++)vs(i,n,e,"heart",Xn(s),{size:.3,rise:1.25,life:1.15,spread:.7,drift:.75,overlay:!0})}function Xi(i,e,t=8,n="#ffe27a",s=.9){for(let r=0;r<t;r++)vs(i,s,e,"sparkle",n,{size:.3,rise:1.1,life:.85,spread:.9,drift:1})}function n1(i,e){for(let t=0;t<7;t++)vs(i,.3,e,"petal",t%2?"#9d6b49":"#7f5539",{size:.16,rise:1,life:.6,spread:.8,drift:1.4,gravity:3.2})}function i1(i,e){for(let t=0;t<9;t++)vs(i,.7,e,"petal",t%3?"#9fe3ff":"#d6f3ff",{size:.15,rise:.9,life:.7,spread:.7,drift:1,gravity:2.4})}function s1(i){for(let e=Gr.length-1;e>=0;e--){const t=Gr[e];t.life+=i;const n=t.life/t.maxLife;if(n>=1){Vt.remove(t.sprite),t.sprite.material.dispose(),Gr.splice(e,1);continue}t.vy-=i*t.grav,t.sprite.position.x+=(t.vx+Math.sin(t.life*3+t.phase)*t.wobble)*i,t.sprite.position.y+=t.vy*i,t.sprite.position.z+=t.vz*i;const s=n<.16?n/.16:1;t.sprite.scale.setScalar(t.base*(.45+.55*s)*(1+n*.18)),t.sprite.material.opacity=Math.min(1,(1-n)*1.9),t.sprite.material.rotation=t.spin*t.life}}function r1(){const i=["#ffd3e2","#ffc0d6","#fff3f7","#ffdce8","#ffb9d0"];for(let e=0;e<24;e++){const t=Xn(i),n=new ur(ld("petal",t)),s=Be(.1,.2);n.scale.setScalar(s);const r={sprite:n,x:Be(-18,18),y:Be(.5,9),z:Be(-16,14),vy:Be(.35,.75),drift:Be(-.5,.8),phase:Be(0,si),spin:Be(-1.2,1.2)};n.position.set(r.x,r.y,r.z),n.material.rotation=Be(0,si),Vt.add(n),sd.push(r)}}function a1(i,e){const t=je.pos.x,n=je.pos.z;for(const s of sd){s.y-=s.vy*i,s.x+=(s.drift+Math.sin(e*.8+s.phase)*.45)*i,s.z+=Math.cos(e*.6+s.phase)*.25*i;const r=Math.abs(s.x-t)>21||Math.abs(s.z-n)>21;(s.y<.08||r)&&(s.x=t+Be(-17,17),s.z=n+Be(-17,17),s.y=Be(6,10)),s.sprite.position.set(s.x,s.y,s.z),s.sprite.material.rotation=e*s.spin+s.phase}}function Mo(i,e,t=2.9){const n=Ne("bubble");!n||!i||(n.textContent=e,n.classList.add("show"),Li={actor:i,until:Sn+t})}function ia(){const i=Ne("bubble");i&&i.classList.remove("show"),Li=null}const Iu=new U,Ti=new U;function Du(i,e,t){return Ti.set(i,e,t),Iu.copy(Ti).applyMatrix4(zt.matrixWorldInverse),Iu.z>-.25||(Ti.project(zt),Ti.x<-1.25||Ti.x>1.25||Ti.y<-1.3||Ti.y>1.35)?null:{x:(Ti.x*.5+.5)*window.innerWidth,y:(-Ti.y*.5+.5)*window.innerHeight}}const o1=new Ye("#9d6b49"),l1=new Ye("#8e5e3f"),c1=new Ye("#6b4732"),f1=new Ye("#593b29");function u1(){tn=Ne("scene"),Kt=new Ev({canvas:tn,antialias:!0,powerPreference:"high-performance"}),Kt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Kt.setSize(window.innerWidth,window.innerHeight),Kt.shadowMap.enabled=!0,Kt.shadowMap.type=Dr,Kt.outputColorSpace=yn,Kt.toneMapping=Mc,Kt.toneMappingExposure=1.04,Vt=new E0,zt=new jn(46,window.innerWidth/Math.max(1,window.innerHeight),.1,320),Ri=Hv(Vt),hc=Vv(Vt),jr=Xv(Vt),vo=$v(Vt),qt=qv(Vt),_l=Yv(Vt),dc=Jv(Vt),ai=_l.plots,Xc=_l.hitMeshes,id=[...hc.colliders,...jr.colliders,...vo.colliders,...qt.colliders,...dc.colliders],zn=Cv(),Vt.add(zn.root),mr(zn,q.selectedTool),$c();for(const i of ai)qi(i);r1(),vd()}function Nu(){if(!Kt||!zt)return;const i=window.innerWidth,e=Math.max(1,window.innerHeight),t=cn.level>=2?1:cn.level===1?1.25:2;Kt.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),Kt.setSize(i,e),zt.aspect=i/e,zt.updateProjectionMatrix()}function qi(i){const e=q.plots[i.index];if(i.wild.visible=e.state==="wild",i.soil.visible=e.state!=="wild",e.watered?(i.soilMat.color.copy(c1),i.ridgeMat.color.copy(f1)):(i.soilMat.color.copy(o1),i.ridgeMat.color.copy(l1)),e.state==="planted"&&e.crop){if(!i.cropModel||i.cropModel.type!==e.crop){i.cropModel&&i.cropSlot.remove(i.cropModel.group);const t=Dv(e.crop);t.type=e.crop,i.cropSlot.add(t.group),i.cropModel=t}i.cropModel.stages.forEach((t,n)=>{t.visible=n===e.stage}),i.cropModel.sparkle&&(i.cropModel.sparkle.visible=e.stage>=3)}else i.cropModel&&(i.cropSlot.remove(i.cropModel.group),i.cropModel=null)}function vi(){Js="__dirty__"}function h1(i){const e=q.plots[i.index];!e||e.state!=="wild"||(e.state="tilled",e.crop=null,e.stage=0,e.growth=0,e.watered=!1,qi(i),n1(i.x,i.z),Xi(i.x,i.z,4,"#fff2c2",.6),lt.play("till"),q.stats.tilled+=1,q.selectedTool==="hoe"&&(q.selectedTool="seeds",mr(zn,"seeds")),As(),$i("tilled"),vi(),fn())}function d1(i){const e=q.plots[i.index],t=q.selectedSeed,n=On[t];if(!(!e||e.state!=="tilled"||!n)){if((q.seeds[t]||0)<=0){cd(`No ${n.name} seeds left — pick another seed or visit the Market.`);return}if(q.seeds[t]-=1,e.state="planted",e.crop=t,e.stage=0,e.growth=0,e.watered=!1,qi(i),Xi(i.x,i.z,5,"#c9f29b",.55),lt.play("plant"),q.stats.planted+=1,q.selectedTool==="seeds"&&(q.selectedTool="water",mr(zn,"water")),q.seeds[t]<=0){const s=An.find(r=>q.seeds[r]>0);s&&(q.selectedSeed=s)}As(),$i("planted"),vi(),fn()}}function p1(i){const e=q.plots[i.index];!e||e.state!=="planted"||e.watered||e.stage>=3||(e.watered=!0,qi(i),i1(i.x,i.z),lt.play("water"),q.stats.watered+=1,$i("watered"),vi(),fn())}function m1(i){const e=q.plots[i.index];if(!e||e.state!=="planted"||e.stage<3||!On[e.crop])return;const t=On[e.crop],n=Math.floor(Be(t.yieldMin,t.yieldMax+1)),s=e.crop;q.basket[s]=(q.basket[s]||0)+n,q.stats.harvested+=n,e.state="tilled",e.crop=null,e.stage=0,e.growth=0,e.watered=!1,qi(i),Xi(i.x,i.z,10,t.color,.9),lt.play("harvest"),kt(`Harvested ${n} ${t.name}${n>1?"s":""}!`,"success","crop-"+s),As(),$i("harvested"),vi(),fn()}function g1(i,e){i==="till"?h1(e):i==="plant"?d1(e):i==="water"?p1(e):i==="harvest"&&m1(e)}function _1(i){if(!(i<=0))for(const e of ai){const t=q.plots[e.index];t.state!=="planted"||!t.watered||t.stage>=3||(t.growth+=i,!(t.growth<pi)&&(t.growth-=pi,t.stage+=1,e.cropModel&&e.cropModel.stages.forEach((n,s)=>n.visible=s===t.stage),t.stage>=3?(t.stage=3,t.growth=0,t.watered=!1,qi(e),e.cropModel&&e.cropModel.sparkle&&(e.cropModel.sparkle.visible=!0),Xi(e.x,e.z,8,"#ffe27a",1),je.pos.distanceTo(new U(e.x,0,e.z))<13&&lt.play("ready")):Xi(e.x,e.z,3,"#d8f5b4",.7),vi(),fn()))}}function x1(i){for(const e of ai){const t=q.plots[e.index],n=e.cropModel;if(!(!n||!n.sparkle))if(t.stage>=3){n.sparkle.visible=!0;const s=.62*(.86+.22*Math.sin(i*3.2+e.index*.7));n.sparkle.scale.setScalar(s),n.sparkle.material.rotation=i*.35+e.index}else n.sparkle.visible=!1}}function cd(i){const e=performance.now();e-Ge.lastHintToast<1300||(Ge.lastHintToast=e,kt(i,"warn","i-help"))}const Zs=[{x:-.5,z:.12},{x:.5,z:.12}],ar=[{x:-.22,z:.68},{x:.26,z:.55}];function Lo(){return{x:qt.center.x,z:qt.center.z+2.95,r:1.3}}function v1(i){const e=Lo();i._anchor={x:e.x,z:e.z,tx:e.x,tz:e.z,timer:Be(1.5,3.5),r:e.r}}function or(){return[...Ct.pets.values(),...Ct.babies]}function Io(i){return q.couples.find(e=>e.a===i||e.b===i)||null}function fd(i){const e=document.createElement("div");e.className="pet-tag",e.style.display="none";const t=Ne("tags");t&&t.appendChild(e),i.tagEl=e,i._tagKey="",i._tagShown=!1}function M1(i){const e=Qh({id:i.id,species:i.species}),t={kind:"pet",id:i.id,name:i.name,species:i.species,color:i.color,home:{...i.home},entity:e,pairId:null,couple:null,slot:0,pos:new U(i.home.x,0,i.home.z),facing:Be(0,si),moving:!1,phase:Be(0,si),target:null,wait:Be(.4,2.4),speed:1.08,tagY:2.26,baseScale:1,hop:0,lastPetTime:-999,chatter:Be(7,17)};return e.group.position.set(t.pos.x,0,t.pos.z),e.group.rotation.y=t.facing,e.group.userData.actor=t,Vt.add(e.group),fd(t),Ct.pets.set(i.id,t),t}function ud(i,e,t){const n=Ct.pets.get(i.a),s=Ct.pets.get(i.b),r=Hn[e.species]||Hn.cat,a=Hn[n?n.species:e.species].palette,o=Hn[s?s.species:e.species].palette,l={};for(const x of["main","accent","belly","inner","nose"])l[x]=Cu(a[x]||r.palette[x],o[x]||r.palette[x],.5);(a.beak||o.beak)&&(l.beak=Cu(a.beak||a.accent,o.beak||o.accent,.5));const c=Qh({id:e.id,species:e.species,palette:l}),f=Math.max(0,q.day-e.bornDay),u=.5+Math.min(.16,f*.025);c.group.scale.setScalar(u);const h=i._anchor||Lo(),d=ar[t%ar.length],_={kind:"baby",id:e.id,name:e.name,species:e.species,color:"#9fd3ef",home:null,entity:c,couple:i,pairId:null,slot:t,pos:new U(h.x+d.x,0,h.z+d.z),facing:Be(-.6,.6),moving:!1,phase:Be(0,si),target:null,wait:Be(.5,2.2),speed:1.25,tagY:2.2*u+.14,baseScale:u,hop:0,lastPetTime:-999,chatter:Be(10,22)};return c.group.position.set(_.pos.x,0,_.pos.z),c.group.rotation.y=_.facing,c.group.userData.actor=_,Vt.add(c.group),fd(_),_}function mc(i,e,t){i.pos.set(e,0,t),i.target=null,i.wait=Be(.6,2),i.moving=!1,i.entity.group.position.set(e,0,t)}function hd(i){const e=Ct.pets.get(i.a),t=Ct.pets.get(i.b);i._anchor||v1(i),e&&(e.pairId=t?t.id:null,e.couple=i,e.slot=0,e.home=null),t&&(t.pairId=e?e.id:null,t.couple=i,t.slot=1,t.home=null),i.married&&(e&&go(e.entity),t&&go(t.entity));const n=i._anchor;e&&mc(e,n.x+Zs[0].x,n.z+Zs[0].z),t&&mc(t,n.x+Zs[1].x,n.z+Zs[1].z)}function gc(){for(const e of or())Vt&&Vt.remove(e.entity.group),e.tagEl&&e.tagEl.remove();Ct.pets.clear(),Ct.babies=[];for(const e of Wn)M1(e);for(const e of q.couples)hd(e),e.children.forEach((t,n)=>{Ct.babies.push(ud(e,t,n))});const i=q.couples.some(e=>e.married);qt&&(qt.weddingHeart.visible=i,qt.bloomExtras.visible=i)}function S1(i){if(i.couple&&i.couple._anchor){const n=i.couple._anchor;if(i.kind==="baby"){const r=ar[i.slot%ar.length];return{x:n.x+r.x+Be(-.28,.28),z:n.z+r.z+Be(-.22,.22)}}const s=Zs[i.slot]||Zs[0];return{x:n.x+s.x+Be(-.32,.32),z:n.z+s.z+Be(-.28,.28)}}const e=Be(0,si),t=Math.sqrt(Math.random())*i.home.r;return{x:i.home.x+Math.cos(e)*t,z:i.home.z+Math.sin(e)*t}}function Uu(i,e){if(i.hop=0,i.target){const t=i.target.x-i.pos.x,n=i.target.z-i.pos.z,s=Math.hypot(t,n);if(s<=.14)i.target=null,i.wait=Be(1,3.4),i.moving=!1;else{const r=Math.min(s,i.speed*e);i.pos.x+=t/s*r,i.pos.z+=n/s*r,i.facing=_o(i.facing,Math.atan2(t,n),1-Math.exp(-e*7.5)),i.moving=!0}}else i.moving=!1,i.wait-=e,i.wait<=0&&(i.target=S1(i));if(i.chatter-=e,i.chatter<=0&&(i.chatter=Be(16,32),!Ge.modal&&!jt&&!vt&&!Li&&Math.hypot(je.pos.x-i.pos.x,je.pos.z-i.pos.z)<6.5))if(i.kind==="baby")Mo(i,Xn(ed));else{const n=Hn[i.species],s=i.couple&&i.couple.married&&Math.random()<.45?Xn(n.loveQuips):Xn(n.quips);Mo(i,s)}}function y1(i,e){const{parts:t}=i.entity,n=i.moving,s=n?11:2.2,r=i.phase,a=Math.sin(e*s+r);t.rig.position.y=n?Math.abs(a)*.07:Math.sin(e*2.2+r)*.018,t.rig.rotation.z=n?a*.035:Math.sin(e*1.1+r)*.012,t.rig.rotation.x=n?.035:0,t.legs.forEach((c,f)=>{c.rotation.x=n?a*(f===0||f===3?.55:-.55):0}),t.headG&&(t.headG.rotation.z=Math.sin(e*1.4+r)*.04,t.headG.rotation.x=Math.sin(e*1.9+r)*.02-(n?.03:0)),t.tail&&(t.tail.rotation.y=Math.sin(e*(n?9:4)+r)*.28),t.wings&&t.wings.forEach((c,f)=>{const u=f===0?-1:1,h=n?Math.abs(Math.sin(e*13+r))*.4:Math.sin(e*2.2+r)*.05;c.rotation.z=u*(.2+h)});const l=(e+r*1.7)%4.4<.12?.15:1;for(const c of t.eyes)c.scale.y=1.16*l}function b1(i,e){if(!(!!Ge.modal||jt)&&!vt){for(const n of q.couples){const s=n._anchor;if(!s)continue;if(s.timer-=i,s.timer<=0){s.timer=Be(4,8);const l=Lo(),c=Be(0,si),f=Math.sqrt(Math.random())*l.r;s.tx=l.x+Math.cos(c)*f,s.tz=l.z+Math.sin(c)*f}const r=s.tx-s.x,a=s.tz-s.z,o=Math.hypot(r,a);if(o>.04){const l=Math.min(o,.32*i);s.x+=r/o*l,s.z+=a/o*l}}for(const n of Ct.pets.values())vt&&(vt.a===n||vt.b===n)||Uu(n,i);for(const n of Ct.babies)Uu(n,i)}else for(const n of or())vt&&(vt.a===n||vt.b===n)||(n.moving=!1,n.hop=0);for(const n of or())n.entity.group.position.set(n.pos.x,n.hop||0,n.pos.z),n.entity.group.rotation.y=n.facing,y1(n,e)}function dd(i,e){const t=q.pets[i];if(!t)return{before:0,after:0,gained:0};const n=Wi(t.friendship);t.friendship=Un(t.friendship+e,0,_n*Ao);const s=Wi(t.friendship),r=s-n;if(n<_n&&s>=_n){const a=Ct.pets.get(i),o=a?a.name:i;$i("fullHeart"),kt(`${o}'s heart is full! Open Love to match them.`,"success","i-heart"),lt.play("levelup"),na(14,{maxSize:22}),a&&Ms(a.pos.x,a.pos.z,8)}return{before:n,after:s,gained:r}}function E1(i){if(!i)return;if(i.kind==="baby"){lt.play("pet"),Ms(i.pos.x,i.pos.z,3,1.2),Xi(i.pos.x,i.pos.z,4,"#bfe8ff",1.1),Mo(i,Xn(ed)),i.chatter=Be(10,20);return}q.stats.petted+=1,i.lastPetTime=Sn;const e=dd(i.id,wv);lt.play("pet"),Ms(i.pos.x,i.pos.z,e.gained>0?6:3);const t=Hn[i.species],n=q.pets[i.id].friendship>=_n*Ao;Mo(i,n||i.couple&&i.couple.married?Xn(t.loveQuips):Xn(t.quips)),i.chatter=Be(16,28),$i("petted"),Rn(),fn()}function w1(i){const e=Ct.pets.get(i);if(!e)return;if(Wi(q.pets[i].friendship)>=_n){lt.play("error"),kt(`${e.name}'s heart is already full!`,"warn","i-heart");return}if(q.coins<Or){lt.play("error"),kt(`A treat costs ${Or} coins — sell some crops first.`,"warn","i-coin");return}q.coins-=Or,q.stats.treats+=1,dd(i,Tv),lt.play("treat"),Ms(e.pos.x,e.pos.z,5),Xi(e.pos.x,e.pos.z,5,"#ffe1a8",1),kt(`${e.name} adored the treat!`,"success","item-treat"),Rn(),fn(),ss()}function qc(i){return!Ct.pets.has(i)||Io(i)?!1:Wi(q.pets[i].friendship)>=_n}function Do(){return Ge.loveSelection=[...new Set(Ge.loveSelection)].filter(qc).slice(0,2),Ge.loveSelection}function T1(i){const e=Ct.pets.get(i);if(!e)return;if(Io(i)){lt.play("click"),kt(`${e.name} is already smitten with their partner.`,"info","i-heart");return}if(!qc(i)){lt.play("error"),kt(`Fill ${e.name}'s heart to ${_n} first — pet them or give a treat!`,"warn","i-heart");return}Do();const t=Ge.loveSelection.indexOf(i);t>=0?Ge.loveSelection.splice(t,1):(Ge.loveSelection.length>=2&&Ge.loveSelection.shift(),Ge.loveSelection.push(i)),lt.play("click"),ss()}function A1(){const i=Do();if(i.length!==2){lt.play("error"),kt("Pick two full-heart pals to match.","warn","i-heart");return}const e=Ct.pets.get(i[0]),t=Ct.pets.get(i[1]),n={a:i[0],b:i[1],since:q.day,married:!1,weddingDay:null,children:[]};q.couples.push(n),hd(n),Ge.loveSelection=[],$i("coupled"),lt.play("heart"),Ms(e.pos.x,e.pos.z,7,2.1),Ms(t.pos.x,t.pos.z,7,2.1),na(14,{maxSize:22}),kt(`${e.name} & ${t.name} are sweethearts!`,"success","i-hearts"),Rn(),fn(),ss()}function R1(i){const e=q.couples[i];if(!e||!e.married)return;if(e.children.length>=Ro){lt.play("error"),kt("This family already has all the little ones it can handle!","warn","i-baby");return}const t=Ct.pets.get(e.a),n=Ct.pets.get(e.b);if(!t||!n)return;const s=Math.random()<.5?t.species:n.species,r=new Set([...Wn.map(h=>h.name),...e.children.map(h=>h.name)]);for(const h of q.couples)for(const d of h.children)r.add(d.name);const a=Jh.filter(h=>!r.has(h)),o=a.length?Xn(a):`Little ${e.children.length+1}`,l={id:`baby-${Date.now().toString(36)}-${Math.floor(Math.random()*1e4).toString(36)}`,name:o,species:s,bornDay:q.day};e.children.push(l);const c=ud(e,l,e.children.length-1);Ct.babies.push(c),q.stats.babies+=1;const f=e._anchor||Lo(),u=ar[c.slot%ar.length];mc(c,f.x+u.x,f.z+u.z+.35),c.chatter=Be(4,8),lt.play("baby"),na(16,{maxSize:22}),Ms(c.pos.x,c.pos.z,6,1.1),Xi(c.pos.x,c.pos.z,10,"#bfe8ff",1.2),kt(`Welcome baby ${o}, a little ${Hn[s].label.toLowerCase()}!`,"success","i-baby"),$i("baby"),Rn(),fn(),ss()}function C1(i){if(!i.tagEl)return;const e=i.kind==="pet"&&i.couple&&i.couple.married,t=i.kind==="pet"?Wi(q.pets[i.id].friendship):0,n=i.kind==="pet"?`${t}|${e?1:0}`:"baby";n!==i._tagKey&&(i._tagKey=n,i.kind==="pet"?i.tagEl.innerHTML=`<span>${Yt(i.name)}</span><span class="tag-love ${t>=_n?"is-full":""}">${mt("i-heart")}${t}/${_n}</span>${e?`<span class="tag-ring">${mt("i-ring")}</span>`:""}`:i.tagEl.innerHTML=`<span class="tag-baby">${mt("i-baby")}</span><span>${Yt(i.name)}</span>`),i.tagEl.classList.toggle("is-married",!!e),i.tagEl.classList.toggle("is-baby",i.kind==="baby")}function P1(){const i=!!vt||!!Ge.modal||jt;for(const t of or()){C1(t);const n=i?null:Du(t.pos.x,t.tagY,t.pos.z),s=window.innerWidth<=760?320:190,r=n&&(n.y<74||n.y>window.innerHeight-s||n.x<26||n.x>window.innerWidth-26);if(!n||r){t._tagShown!==!1&&(t.tagEl.style.display="none",t._tagShown=!1);continue}t._tagShown||(t.tagEl.style.display="",t._tagShown=!0),t.tagEl.style.transform=`translate3d(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px, 0) translate(-50%, -100%)`;const a=Math.hypot(je.pos.x-t.pos.x,je.pos.z-t.pos.z)<2.45;t.tagEl.classList.toggle("is-near",a)}const e=Ne("bubble");if(e&&(Li&&(Sn>Li.until||i)&&ia(),Li)){const t=Du(Li.actor.pos.x,Li.actor.tagY+.55,Li.actor.pos.z);t?(e.style.left=t.x.toFixed(1)+"px",e.style.top=t.y.toFixed(1)+"px",e.classList.add("show")):e.classList.remove("show")}}const L1=6.4,to=[{at:0,text:"Two hearts, one promise..."},{at:1.1,text:"Under the blossom arch, they promise forever."},{at:2.4,text:"Do you take each other, in sunshine and in rain?"},{at:3.5,text:'"I do!" ... "I do!"'},{at:4.5,text:"Happily married — sealed with a daisy!"}];function I1(i){if(vt)return;const e=Ct.pets.get(i.a),t=Ct.pets.get(i.b);if(!e||!t)return;if(q.coins<rr){lt.play("error"),kt(`A wedding costs ${rr} coins — sell a few more crops!`,"warn","i-coin");return}Ss(!0),lr(),je.target=null,je.chase=null,ia(),vt={couple:i,a:e,b:t,t:0,caption:-1,applied:!1,finished:!1,bellPlayed:!1,fromA:{x:e.pos.x,z:e.pos.z},fromB:{x:t.pos.x,z:t.pos.z}},Xe.cine=!0;const n=Ne("ceremony");Ne("ceremony-title").innerHTML=`${Yt(e.name)} <em>&amp;</em> ${Yt(t.name)}`,Ne("ceremony-sub").textContent="Under the blossom arch, two hearts become one.";const s=Ne("ceremony-caption");s.textContent=to[0].text,s.classList.remove("swap"),Ne("ceremony-flash").classList.remove("go"),n.hidden=!1,document.body.classList.add("in-ceremony"),lt.play("wedding"),Rn(),fn()}function pd(i){if(!i||i.applied)return;i.applied=!0;const e=i.couple;e.married=!0,e.weddingDay=q.day,q.stats.weddings+=1,q.coins=Math.max(0,q.coins-rr),go(i.a.entity),go(i.b.entity),qt.weddingHeart.visible=!0,qt.bloomExtras.visible=!0,Ne("ceremony-sub").textContent="Just married — forever begins today!";const t=Ne("ceremony-flash");t.classList.remove("go"),t.offsetWidth,t.classList.add("go"),lt.play("weddingBell"),setTimeout(()=>lt.play("fanfare"),520),na(34);const n=qt.center.x,s=qt.center.z+1,r=["#ffc4d8","#ffe2ec","#fff4f8","#ffd98c","#f7a8c4"];for(let a=0;a<26;a++)vs(n+Be(-2.6,2.6),Be(2.4,4.8),s+Be(-.5,2.6),"petal",Xn(r),{size:.22,rise:Be(-.2,.5),life:Be(2.2,3.4),spread:.3,drift:.8,gravity:.6,wobble:.5});for(let a=0;a<10;a++)vs(n+Be(-1.8,1.8),Be(2.4,4.6),s+Be(0,1.8),"heart",Xn(["#ff7a9c","#ff9db5","#ffd0dd"]),{size:.34,rise:.7,life:1.9,spread:.3,drift:.5,overlay:!0});$i("wedding"),kt(`${i.a.name} & ${i.b.name} are married!`,"success","i-ring"),Rn(),fn()}function md(){if(!vt)return;const i=vt;pd(i),i.finished=!0;const e=Ne("ceremony");e.hidden=!0,Ne("ceremony-flash").classList.remove("go"),document.body.classList.remove("in-ceremony");const t=i.couple._anchor;t&&(t.tx=qt.center.x,t.tz=qt.center.z+2.95),i.a.target=null,i.a.wait=Be(.6,1.6),i.a.hop=0,i.a.moving=!1,i.b.target=null,i.b.wait=Be(.9,2),i.b.hop=0,i.b.moving=!1,vt=null,Xe.cine=!1,Rn(),es()}function gd(){vt&&md()}function D1(i){if(!vt)return;const e=vt;e.t+=i;const t=e.t,n=qt.ceremonySpots,s=b=>{const P=Un(b,0,1);return P*P*(3-2*P)},r=s(t/1.05),a=s((t-1.2)/1.15),o=Gn(Gn(e.fromA.x,n.a.x,r),n.closeA.x,a),l=Gn(Gn(e.fromA.z,n.a.z,r),n.closeA.z,a),c=Gn(Gn(e.fromB.x,n.b.x,r),n.closeB.x,a),f=Gn(Gn(e.fromB.z,n.b.z,r),n.closeB.z,a),u=qt.center.x+2.35+Math.sin(t*.5)*.28,h=3.35+Math.sin(t*.7)*.08,d=qt.center.z+7.7,_=qt.center.x,x=1.95,m=qt.center.z+.55;Xe.cinePos.set(u,h,d),Xe.cineLook.set(_,x,m);let g=Math.atan2(c-o,f-l),y=Math.atan2(o-c,l-f);const R=t<1.15,M=t>=1.2&&t<2.4;R?(Math.hypot(n.a.x-o,n.a.z-l)>.1&&(g=Math.atan2(n.a.x-o,n.a.z-l)),Math.hypot(n.b.x-c,n.b.z-f)>.1&&(y=Math.atan2(n.b.x-c,n.b.z-f))):M&&(Math.hypot(n.closeA.x-o,n.closeA.z-l)>.08&&(g=Math.atan2(n.closeA.x-o,n.closeA.z-l)),Math.hypot(n.closeB.x-c,n.closeB.z-f)>.08&&(y=Math.atan2(n.closeB.x-c,n.closeB.z-f))),t>=3.15&&t<4.35?(g=Math.atan2(u-o,d-l),y=Math.atan2(u-c,d-f)):t>=4.35&&(g=Math.atan2(u-o-.9,d-l),y=Math.atan2(u-c+.9,d-f));const E=t>4.35?Math.abs(Math.sin((t-4.35)*5.2))*.24*Math.max(0,1-(t-4.35)/1.5):0,S=1-Math.exp(-i*7);e.a.facing=_o(e.a.facing,g,S),e.b.facing=_o(e.b.facing,y,S),e.a.pos.set(o,0,l),e.b.pos.set(c,0,f),e.a.moving=R||M,e.b.moving=R||M,e.a.hop=E,e.b.hop=E,!e.bellPlayed&&t>=.85&&(e.bellPlayed=!0,lt.play("weddingBell"));let p=0;for(let b=0;b<to.length;b++)t>=to[b].at&&(p=b);if(p!==e.caption){e.caption=p;const b=Ne("ceremony-caption");b.textContent=to[p].text,b.classList.remove("swap"),b.offsetWidth,b.classList.add("swap")}t>=4.5&&pd(e),t>=L1&&md()}function _c(i,e){const t=q.plots[i.index],n=q.selectedTool,s=e>1.55,r=(o,l,c,f,u={})=>({type:"plot",plot:i,action:o,label:l,icon:c,enabled:f,far:s,hint:u.hint||"",short:u.short||"Do"});if(t.state==="wild")return n==="hoe"?r("till","Till soil","i-hoe",!0,{short:"Till"}):r("till","Till soil with Hoe","i-hoe",!1,{hint:"Select the Hoe (1) to till this wild plot."});if(t.state==="tilled"){if(n==="seeds"){const o=On[q.selectedSeed];return(q.seeds[q.selectedSeed]||0)>0?r("plant",`Plant ${o.name} seed`,"i-seed",!0,{short:"Plant"}):r("plant",`No ${o.name} seeds`,"i-seed",!1,{hint:`You are out of ${o.name} seeds. Pick another seed or buy more at the Market.`})}return n==="hoe"?r("till","Soil is ready","i-hoe",!1,{hint:"This plot is already tilled. Switch to Seeds (2) to plant."}):n==="water"?r("water","Nothing planted yet","i-water",!1,{hint:"Plant a seed here first, then water it."}):r("harvest","Nothing to harvest","i-basket",!1,{hint:"Plant a seed here first."})}const a=On[t.crop];if(!a)return null;if(t.stage>=3)return n==="harvest"?r("harvest",`Harvest ${a.name}`,"i-basket",!0,{short:"Harvest"}):r("harvest",`${a.name} is ripe!`,"i-basket",!1,{hint:`Your ${a.name} is ripe! Switch to Harvest (4) to pick it.`});if(n==="water"){if(t.watered){const o=Math.max(1,Math.ceil((3-t.stage-t.growth/pi)*pi));return r("water",`${a.name} is growing...`,"i-water",!1,{hint:`Already watered — it will be ripe in about ${o}s.`})}return r("water",`Water ${a.name}`,"i-water",!0,{short:"Water"})}return n==="harvest"?r("harvest",`${a.name} is still growing`,"i-basket",!1,{hint:`Ripe crops sparkle. Watered crops grow one stage every ${pi}s.`}):n==="seeds"?r("plant","Already planted","i-seed",!1,{hint:"This plot already has a growing crop."}):r("till","Crop is growing here","i-hoe",!1,{hint:t.watered?"This crop is watered and growing nicely.":"Switch to the Watering Can (3) to water this crop."})}function _d(){if(Ge.modal||jt||vt)return null;const i=je.pos.x,e=je.pos.z;let t=null,n=2.15;for(const c of or()){const f=Math.hypot(c.pos.x-i,c.pos.z-e);f<n&&(n=f,t=c)}if(t){const c=t;return c.kind==="baby"?{type:"pet",rt:c,label:`Cuddle ${c.name}`,icon:"i-baby",enabled:!0,short:"Cuddle"}:Sn-c.lastPetTime<Av/1e3?{type:"pet",rt:c,label:`${c.name} is purring...`,icon:"i-heart",enabled:!1,hint:"Give them a moment to enjoy the cuddles!",short:"Pet"}:{type:"pet",rt:c,label:`Pet ${c.name}`,icon:"i-heart",enabled:!0,short:"Pet"}}if(Vn){const c=Math.hypot(Vn.x-i,Vn.z-e);if(c<3.6)return _c(Vn,c)}if(Math.hypot(vo.marketPoint.x-i,vo.marketPoint.z-e)<2.7)return{type:"market",label:"Visit the Market",icon:"i-shop",enabled:!0,short:"Shop"};if(Math.hypot(jr.homePoint.x-i,jr.homePoint.z-e)<2.8)return{type:"sleep",label:"Sleep until morning",icon:"i-moon",enabled:!0,short:"Sleep"};if(Math.hypot(qt.archPoint.x-i,qt.archPoint.z-e)<3.1)return{type:"arch",label:q.couples.some(f=>!f.married)?"Plan a wedding at the arch":"Visit the Love Arch",icon:"i-heart",enabled:!0,short:"Love"};let o=null,l=1.74;for(const c of ai){const f=Math.hypot(c.x-i,c.z-e);f<l&&(l=f,o=c)}return o?_c(o,l):null}function N1(i){const e=Ne("prompt"),t=Ne("prompt-label"),n=Ne("prompt-use"),s=Ne("action-btn"),r=Ne("action-use"),a=Ne("action-label");if(!e)return;if(!i){Js!=="none"&&(Js="none",e.hidden=!0,e.classList.add("disabled"),s&&s.classList.add("is-idle"),r&&r.setAttribute("href","#i-paw"),a&&(a.textContent="Interact"));return}const o=`${i.label}|${i.icon}|${i.enabled?1:0}|${i.short||""}`;o!==Js&&(Js=o,e.hidden=!1,e.classList.toggle("disabled",!i.enabled),t&&(t.textContent=i.label),n&&n.setAttribute("href","#"+i.icon),s&&s.classList.toggle("is-idle",!i.enabled),r&&r.setAttribute("href","#"+(i.enabled?i.icon:"i-paw")),a&&(a.textContent=i.enabled?i.short||"Do":"Interact"))}function U1(){const i=Ne("pet-panel");if(!i)return;if(Ge.modal||jt||vt){i.hidden||(i.hidden=!0);return}let e=null,t=3.2;for(const u of Ct.pets.values()){const h=Math.hypot(u.pos.x-je.pos.x,u.pos.z-je.pos.z);h<t&&(t=h,e=u)}if(!e){i.hidden||(i.hidden=!0);return}const n=Wn.find(u=>u.id===e.id),s=Hn[e.species],r=Wi(q.pets[e.id].friendship),a=Io(e.id),o=a?Ct.pets.get(a.a===e.id?a.b:a.a):null;let l="Pet or treat to grow those hearts",c=!1;a?(c=!0,l=a.married?`Married to ${o?o.name:"their love"}`:`Sweethearts with ${o?o.name:"their love"}`):r>=_n&&(c=!0,l="Heart full — ready for love!");const f=`${e.id}|${r}|${l}`;i.dataset.sig!==f&&(i.dataset.sig=f,i.innerHTML=`<span class="pet-panel-avatar" style="--tint:${n?n.color:"#ffe0ea"}55">${kr(e.species)}</span>
      <div class="pet-panel-info">
        <div class="pet-panel-name"><strong>${Yt(e.name)}</strong><small>${s.label} · ${Yt(s.trait)}</small></div>
        <div class="hearts-row">${rd(r)}</div>
        <div class="pet-panel-status ${c?"is-love":""}">${Yt(l)}</div>
      </div>`),i.hidden&&(i.hidden=!1)}function F1(){qs=_d(),U1();const i=qs&&qs.type==="plot"?qs.plot:null,e=!Ge.modal&&!jt&&!vt?Vn:null;for(const t of ai){const n=t===i||t===e;if(t.highlight.visible!==n&&(t.highlight.visible=n),n){t.highlight.material.color.set(t===i?"#fff2bd":"#ffffff");const s=1+Math.sin(Sn*5.5+t.index)*.045;t.highlight.scale.setScalar(s)}}N1(qs)}function Fu(i,e){je.facing=Math.atan2(i-je.pos.x,e-je.pos.z)}function Ou(i,e=.44){je.target=null,je.chase=null,je.action={t:0,dur:e,fired:!1,onHit:i}}function ea(i=!1,e=null){if(Ge.modal||jt||vt||je.action)return;const t=e||qs||_d();if(t){if(!t.enabled){lt.play("error"),cd(t.hint||"Not quite ready yet!");return}if(t.type==="plot"){if(t.far&&!i){je.target=null,je.chase={type:"plot",plot:t.plot,auto:!0};return}const n=t.plot;Fu(n.x,n.z),Ou(()=>g1(t.action,n));return}if(t.type==="pet"){const n=t.rt;Fu(n.pos.x,n.pos.z),Ou(()=>E1(n),n.kind==="baby"?.34:.38);return}if(t.type==="market"){Ii("market");return}if(t.type==="sleep"){O1();return}if(t.type==="arch"){Ii("love");return}}}function O1(){if(jt||vt)return;jt=!0,lr(),cr(),je.target=null,je.chase=null,ia(),Vn=null,Ss(!0);const i=Ne("sleep-overlay"),e=Ne("sleep-title"),t=Ne("sleep-sub");e.textContent="Sweet dreams...",t.textContent=`Day ${q.day} is tucked in for the night`,i.classList.add("active"),i.setAttribute("aria-hidden","false"),lt.play("sleep"),setTimeout(()=>{if(jt){q.day+=1,q.stats.days=q.day;for(const n of ai){const s=q.plots[n.index];if(!(s.state!=="planted"||!s.watered||s.stage>=3)){for(s.growth+=pi;s.growth>=pi&&s.stage<3;)s.growth-=pi,s.stage+=1;s.stage>=3&&(s.stage=3,s.growth=0,Xi(n.x,n.z,5,"#ffe27a",.9)),s.watered=!1,qi(n)}}for(const n of Ct.babies)n.baseScale=Math.min(.66,n.baseScale+.015),n.entity.group.scale.setScalar(n.baseScale),n.tagY=2.2*n.baseScale+.14;Rn(),es(),e.textContent="Good morning!",t.textContent=`Day ${q.day} — the farm is fresh and sunny`,setTimeout(()=>{i.classList.remove("active"),i.setAttribute("aria-hidden","true"),setTimeout(()=>{jt=!1,kt(`Good morning! It's Day ${q.day}.`,"success","i-sun")},480)},1150)}},1550)}const Qn=new Set,wn={active:!1,pointerId:null,x:0,y:0};function lr(){Qn.clear()}function zu(i,e){if(i*i+e*e>23.2*23.2)return!1;const t=at.rx+.32,n=at.rz+.32;if(((i-at.x)/t)**2+((e-at.z)/n)**2<1)return!1;for(const r of id){const a=i-r.x,o=e-r.z,l=r.r+.36;if(a*a+o*o<l*l)return!1}return!0}function z1(i,e){const t=je;if(t.action){if(t.action.t+=i,!t.action.fired&&t.action.t>=t.action.dur*.42){t.action.fired=!0;const u=t.action.onHit;t.action.onHit=null,u&&u()}t.action&&t.action.t>=t.action.dur&&(t.action=null)}const n=!Ge.modal&&!jt&&!vt;let s=0,r=0;if(n){(Qn.has("KeyW")||Qn.has("ArrowUp"))&&(r+=1),(Qn.has("KeyS")||Qn.has("ArrowDown"))&&(r-=1),(Qn.has("KeyD")||Qn.has("ArrowRight"))&&(s+=1),(Qn.has("KeyA")||Qn.has("ArrowLeft"))&&(s-=1),s+=wn.x,r+=wn.y;const u=Math.hypot(s,r);u>1&&(s/=u,r/=u)}Math.abs(s)<.12&&(s=0),Math.abs(r)<.12&&(r=0);const a=n&&(s!==0||r!==0);let o=0,l=0,c=!1;if(!t.action&&n){if(a){t.target=null,t.chase=null;const u=-Math.sin(Xe.yaw),h=-Math.cos(Xe.yaw),d=Math.cos(Xe.yaw),_=-Math.sin(Xe.yaw);o=(u*r+d*s)*Oa,l=(h*r+_*s)*Oa,c=!0}else if(t.chase){const u=t.chase;let h,d,_;u.type==="pet"?(h=u.rt.pos.x,d=u.rt.pos.z,_=1.55):(h=u.plot.x,d=u.plot.z,_=1.08);const x=h-t.pos.x,m=d-t.pos.z,g=Math.hypot(x,m);if(g<=_)t.chase=null,u.type==="plot"?u.auto&&ea(!0,_c(u.plot,g)):ea(!0,{type:"pet",rt:u.rt,enabled:!0});else{const y=Math.min(Oa,g*6+.6);o=x/g*y,l=m/g*y,c=!0}}else if(t.target){const u=t.target.x-t.pos.x,h=t.target.z-t.pos.z,d=Math.hypot(u,h);if(d<.14)t.target=null;else{const _=Math.min(Oa,d*7+.5);o=u/d*_,l=h/d*_,c=!0}}}if(c){const u=t.pos.x+o*i,h=t.pos.z+l*i;let d=!1,_=!1;if(zu(u,t.pos.z)&&(t.pos.x=u,d=!0),zu(t.pos.x,h)&&(t.pos.z=h,_=!0),!d&&!_)t.target=null,t.chase=null,c=!1;else{const x=d?o:0,m=_?l:0;t.facing=_o(t.facing,Math.atan2(x,m),1-Math.exp(-i*13))}}t.moving=c,zn.root.position.set(t.pos.x,0,t.pos.z),zn.root.rotation.y=t.facing,Pv(zn,e,c,t.action?Math.min(1,t.action.t/t.action.dur):0)}const Bu=new U,Ks=new U;function xd(i){const e=zt.aspect||1,t=e<.72?1.34:e<.95?1.16:1,n=Xe.dist*t,s=Math.cos(Xe.pitch),r=Math.sin(Xe.pitch);return i.set(Xe.target.x+Math.sin(Xe.yaw)*s*n,Math.max(1.1,Xe.target.y+r*n),Xe.target.z+Math.cos(Xe.yaw)*s*n),i}function vd(){Xe.target.set(je.pos.x,1.45,je.pos.z),Xe.lookActual.copy(Xe.target),xd(Ks),zt.position.copy(Ks),zt.lookAt(Xe.lookActual),zt.updateMatrixWorld()}function B1(i){if(Xe.cine&&vt){const e=1-Math.exp(-i*1.9);zt.position.lerp(Xe.cinePos,e),Xe.lookActual.lerp(Xe.cineLook,e),zt.lookAt(Xe.lookActual)}else{Xe.dist=Gn(Xe.dist,Xe.distTarget,1-Math.exp(-i*8)),Bu.set(je.pos.x,1.45,je.pos.z),Xe.target.lerp(Bu,1-Math.exp(-i*9)),xd(Ks);const e=1-Math.exp(-i*9);zt.position.x=Gn(zt.position.x,Ks.x,e),zt.position.y=Gn(zt.position.y,Ks.y,e),zt.position.z=Gn(zt.position.z,Ks.z,e),Xe.lookActual.lerp(Xe.target,1-Math.exp(-i*11)),zt.lookAt(Xe.lookActual)}zt.updateMatrixWorld()}function Ir(i){Yh.some(e=>e.id===i)&&(q.selectedTool=i,mr(zn,i),As(),vi(),lt.play("click"),fn())}function k1(i){An.includes(i)&&(q.selectedSeed=i,q.selectedTool="seeds",mr(zn,"seeds"),As(),vi(),lt.play("click"),fn())}const Hr=new Tp,vl=new he,G1=new Pi(new U(0,1,0),0),Ln=new Map;let $t=null,Ci=null,Vr=null;function Md(i,e){const t=tn.getBoundingClientRect();vl.x=(i-t.left)/t.width*2-1,vl.y=-((e-t.top)/t.height)*2+1,Hr.setFromCamera(vl,zt)}function H1(i,e){if(Ge.modal||jt||vt)return;Md(i,e);const t=or().map(l=>l.entity.group),n=Hr.intersectObjects(t,!0),s=Hr.intersectObjects(Xc,!1);let r=null;if(n.length){let l=n[0].object;for(;l&&!l.userData.actor;)l=l.parent;l&&l.userData.actor&&(r={rt:l.userData.actor,dist:n[0].distance})}const a=s.length?s[0]:null;if(r&&(!a||r.dist<=a.distance+.25)){je.target=null,je.chase={type:"pet",rt:r.rt};return}if(a&&a.object.userData.plotIndex!=null){const l=ai[a.object.userData.plotIndex];if(l){je.target=null,je.chase={type:"plot",plot:l,auto:!0};return}}const o=new U;if(Hr.ray.intersectPlane(G1,o)){const l=Math.hypot(o.x,o.z);if(l>24.5||(l>22.8&&(o.x*=22.8/l,o.z*=22.8/l),o.x*o.x+o.z*o.z>23.2*23.2))return;je.chase=null,je.target={x:o.x,z:o.z},vs(o.x,.28,o.z,"sparkle","#fff4c9",{size:.28,rise:.45,life:.5,spread:.05,drift:.15,gravity:0})}}function V1(i,e){if(!zt)return;Md(i,e);const t=Hr.intersectObjects(Xc,!1);if(t.length&&t[0].object.userData.plotIndex!=null){const n=ai[t[0].object.userData.plotIndex];if(n&&Math.hypot(n.x-je.pos.x,n.z-je.pos.z)<3.8){Vn=n;return}}Vn=null}function W1(){tn.addEventListener("pointerdown",e=>{if(!(Ge.modal||jt||vt)&&(In(),!(e.pointerType==="mouse"&&e.button!==0&&e.button!==2))){try{tn.setPointerCapture(e.pointerId)}catch{}if(Ln.set(e.pointerId,{x:e.clientX,y:e.clientY}),Ln.size===1)$t={id:e.pointerId,sx:e.clientX,sy:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:!1,t0:performance.now(),button:e.button},Ci=null;else if(Ln.size===2){const t=[...Ln.values()];Ci={d:Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)||1,dist:Xe.distTarget},$t&&($t.moved=!0),tn.classList.remove("is-dragging")}}}),tn.addEventListener("pointermove",e=>{if(Ln.has(e.pointerId)&&Ln.set(e.pointerId,{x:e.clientX,y:e.clientY}),Ci&&Ln.size>=2){const t=[...Ln.values()],n=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)||1;Xe.distTarget=Un(Ci.dist*Ci.d/n,Xe.minDist,Xe.maxDist);return}if($t&&e.pointerId===$t.id){const t=e.clientX-$t.lastX,n=e.clientY-$t.lastY;$t.lastX=e.clientX,$t.lastY=e.clientY;const s=Math.hypot(e.clientX-$t.sx,e.clientY-$t.sy);!$t.moved&&s>7&&($t.moved=!0,tn.classList.add("is-dragging"),Vn=null),$t.moved&&(Xe.yaw-=t*.0062,Xe.pitch=Un(Xe.pitch+n*.004,Xe.minPitch,Xe.maxPitch));return}e.pointerType==="mouse"&&!Ge.modal&&!jt&&!vt&&!vt&&(Vr={x:e.clientX,y:e.clientY})});const i=e=>{const t=Ln.has(e.pointerId);if(Ln.delete(e.pointerId),Ci&&Ln.size<2&&(Ci=null),$t&&e.pointerId===$t.id){const n=$t;$t=null,tn.classList.remove("is-dragging");const s=performance.now()-n.t0;if(t&&!n.moved&&s<550&&n.button===0&&e.type==="pointerup"){const r=Number.isFinite(e.clientX)&&e.clientX!==0?e.clientX:n.sx,a=Number.isFinite(e.clientY)&&e.clientY!==0?e.clientY:n.sy;H1(r,a)}}};tn.addEventListener("pointerup",i),tn.addEventListener("pointercancel",i),tn.addEventListener("pointerleave",()=>{Vn=null}),tn.addEventListener("pointerenter",e=>{e.pointerType==="mouse"&&(Vr={x:e.clientX,y:e.clientY})}),tn.addEventListener("wheel",e=>{Ge.modal||jt||vt||(e.preventDefault(),Xe.distTarget=Un(Xe.distTarget+e.deltaY*.0055,Xe.minDist,Xe.maxDist))},{passive:!1}),tn.addEventListener("contextmenu",e=>e.preventDefault())}function cr(){wn.active=!1,wn.pointerId=null,wn.x=0,wn.y=0;const i=Ne("joystick"),e=Ne("joy-knob");i&&i.classList.remove("active"),e&&(e.style.transform="translate(0px, 0px)")}function X1(){const i=Ne("joystick"),e=Ne("joy-knob");if(!i||!e)return;const t=s=>{const r=i.getBoundingClientRect(),a=r.left+r.width/2,o=r.top+r.height/2;let l=s.clientX-a,c=s.clientY-o;const f=r.width*.34,u=Math.hypot(l,c);u>f&&(l=l/u*f,c=c/u*f),wn.x=l/f,wn.y=-c/f,e.style.transform=`translate(${l.toFixed(1)}px, ${c.toFixed(1)}px)`};i.addEventListener("pointerdown",s=>{if(!(Ge.modal||jt||vt)){s.preventDefault(),In(),wn.active=!0,wn.pointerId=s.pointerId,i.classList.add("active");try{i.setPointerCapture(s.pointerId)}catch{}t(s)}}),i.addEventListener("pointermove",s=>{!wn.active||s.pointerId!==wn.pointerId||(s.preventDefault(),t(s))});const n=s=>{!wn.active||s.pointerId!==wn.pointerId||cr()};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("lostpointercapture",n)}function $1(i){In();const e=i.code;if(e==="Escape"){if(vt){gd(),i.preventDefault();return}if(Ge.modal){Ss(),i.preventDefault();return}}if(!(Ge.modal||vt||jt)){if(e==="KeyW"||e==="KeyA"||e==="KeyS"||e==="KeyD"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"){Qn.add(e),i.preventDefault();return}if(e==="KeyE"||e==="Space"||e==="Enter"){const t=i.target;if((e==="Space"||e==="Enter")&&t&&t.closest&&t.closest("button")||(i.preventDefault(),i.repeat))return;ea();return}i.repeat||(e==="Digit1"||e==="Numpad1"?Ir("hoe"):e==="Digit2"||e==="Numpad2"?Ir("seeds"):e==="Digit3"||e==="Numpad3"?Ir("water"):(e==="Digit4"||e==="Numpad4")&&Ir("harvest"))}}function q1(i){Qn.delete(i.code)}function No({kicker:i,kickerIcon:e,title:t,sub:n,coins:s=!1}){return`<header class="modal-head">
    <div class="modal-head-main">
      <span class="modal-kicker">${mt(e)} ${Yt(i)}</span>
      <h2 class="modal-title">${Yt(t)}</h2>
      <p class="modal-sub">${Yt(n)}</p>
    </div>
    <div class="modal-head-side">
      ${s?`<span class="modal-coins">${mt("i-coin")} ${q.coins}</span>`:""}
      <button class="modal-close" type="button" data-action="close" aria-label="Close">${mt("i-close")}</button>
    </div>
  </header>`}function Ii(i){vt||jt||["market","love","journal","help"].includes(i)&&Ge.modal!==i&&(i==="love"&&(Ge.loveSelection=[],Do()),Ge.confirmReset=!1,clearTimeout(Ge.resetTimer),Ge.modal=i,lr(),cr(),ia(),je.target=null,je.chase=null,Vn=null,Sd(!1),lt.play("open"),vi())}function Ss(i=!1){if(!Ge.modal)return;Ge.modal=null,Ge.confirmReset=!1,Ge.loveSelection=[],clearTimeout(Ge.resetTimer);const e=Ne("modal-root");e&&(e.hidden=!0,e.innerHTML=""),i||lt.play("close"),vi(),Rn()}function ss(i=!0){Ge.modal&&Sd(i)}function Sd(i=!0){const e=Ne("modal-root");if(!e)return;if(!Ge.modal){e.hidden=!0,e.innerHTML="";return}let t=0;if(i){const r=e.querySelector(".modal-body");r&&(t=r.scrollTop)}let n="";Ge.modal==="market"?n=Y1():Ge.modal==="love"?n=j1():Ge.modal==="journal"?n=eM():Ge.modal==="help"&&(n=nM()),e.innerHTML=n,e.hidden=!1;const s=e.querySelector(".modal-body");s&&(s.scrollTop=t)}function Y1(){const i=An.map(s=>{const r=On[s],a=r.seedPrice*4;return`<div class="item-row">
      <span class="item-ico" style="--c:${r.color}">${mt("crop-"+s)}</span>
      <div class="item-info"><strong>${r.name} seeds</strong><small>Ripe in ${pi*3}s · sells for <b>${r.sellPrice}c</b> · have ${q.seeds[s]}</small></div>
      <div class="item-actions">
        <button class="btn green tiny" type="button" data-action="buy-seed" data-crop="${s}" data-qty="1" ${q.coins<r.seedPrice?"disabled":""}>Buy 1 · ${r.seedPrice}c</button>
        <button class="btn tiny" type="button" data-action="buy-seed" data-crop="${s}" data-qty="5" ${q.coins<a?"disabled":""}>Buy 5 · ${a}c</button>
      </div>
    </div>`}).join(""),e=An.reduce((s,r)=>s+(q.basket[r]||0)*On[r].sellPrice,0),t=An.map(s=>{const r=On[s],a=q.basket[s]||0,o=r.yieldMax>r.yieldMin?`${r.yieldMin}-${r.yieldMax}`:String(r.yieldMin);return`<div class="item-row">
      <span class="item-ico" style="--c:${r.color}">${mt("crop-"+s)}</span>
      <div class="item-info"><strong>${r.name}</strong><small>In basket: <b>${a}</b> · ${r.sellPrice}c each · yields ${o} per crop</small></div>
      <div class="item-actions">
        <button class="btn gold tiny" type="button" data-action="sell-crop" data-crop="${s}" data-all="0" ${a<=0?"disabled":""}>Sell 1 · ${r.sellPrice}c</button>
        <button class="btn tiny" type="button" data-action="sell-crop" data-crop="${s}" data-all="1" ${a<=0?"disabled":""}>Sell all · ${a*r.sellPrice}c</button>
      </div>
    </div>`}).join(""),n=An.reduce((s,r)=>s+(q.seeds[r]||0),0);return`<div class="modal-backdrop" data-action="backdrop"><section class="modal" role="dialog" aria-modal="true" aria-label="Farmers Market">
    ${No({kicker:"Petalbrook Market",kickerIcon:"i-shop",title:"Farmers' Market",sub:"Fresh seeds, fair prices, and a cheerful shopkeeper.",coins:!0})}
    <div class="modal-body">
      <div class="market-grid">
        <div class="panel-box">
          <h3>${mt("i-seed")} Seeds</h3>
          <p class="panel-note">Plant seeds in tilled soil, then water them. Each crop ripens in three growth stages.</p>
          <div class="item-list">${i}</div>
        </div>
        <div class="panel-box">
          <h3>${mt("i-basket")} Harvest Basket</h3>
          <p class="panel-note">Sell what you have harvested. Ripe crops glimmer in the field — pick them with the Harvest basket.</p>
          <div class="item-list">${t}</div>
        </div>
      </div>
      <div class="market-foot">
        <span>${mt("i-leaf")} Five-seed bundles are buy four, get one free!</span>
        <span>${mt("i-coin")} Basket value: ${e}c · Seed pouch: ${n} seeds</span>
      </div>
    </div>
  </section></div>`}function J1(i,e){const t=On[i];if(!t||e!==1&&e!==5)return;const n=t.seedPrice*(e===5?4:e);if(q.coins<n){lt.play("error"),kt("Not enough coins — sell some crops first!","warn","i-coin");return}q.coins-=n,q.seeds[i]=(q.seeds[i]||0)+e,(q.seeds[q.selectedSeed]||0)<=0&&(q.selectedSeed=i),lt.play("buy"),kt(`Bought ${e} ${t.name} seed${e>1?"s":""} · -${n}c`,"success","crop-"+i),Rn(),ss(!0),fn()}function Z1(i,e){const t=On[i];if(!t)return;const n=q.basket[i]||0,s=e?n:Math.min(1,n);if(s<=0)return;const r=s*t.sellPrice;q.basket[i]-=s,q.coins+=r,q.stats.earned+=r,lt.play("sell"),kt(`Sold ${s} ${t.name}${s>1?"s":""} · +${r}c`,"success","i-coin"),Rn(),ss(!0),fn()}function K1(i){const e=Hn[i.species],t=q.pets[i.id].friendship,n=Wi(t),s=n>=_n,r=Io(i.id),a=!r&&Ge.loveSelection.includes(i.id),o=s&&!r,l=r?`<span class="ready-tag" style="background:#fff0c9;color:#a46912">${r.married?"Married":"Sweethearts"}</span>`:s?'<span class="ready-tag">Ready</span>':"",c=s?`${mt("item-treat")} Hearts are full`:`${mt("item-treat")} Give treat · ${Or}c`;return`<div class="pal-card ${s?"is-full":""} ${a?"selected":""}">
    <button class="pal-main" type="button" data-action="select-pal" data-pet="${i.id}" aria-pressed="${a}">
      <span class="pal-avatar" style="--tint:${i.color}55">${kr(i.species)}</span>
      <span class="pal-info">
        <span class="pal-name">${Yt(i.name)} ${l}</span>
        <span class="pal-species">${e.label} · ${e.trait}</span>
        <span class="hearts-row">${rd(n)}<small>${t}/100</small></span>
      </span>
      ${o?`<span class="select-dot">${mt("i-check")}</span>`:'<span class="select-dot" style="visibility:hidden"></span>'}
    </button>
    <div class="pal-actions">
      <button class="btn tiny rose" type="button" data-action="treat-pet" data-pet="${i.id}" ${s||q.coins<Or?"disabled":""}>${c}</button>
    </div>
  </div>`}function Q1(i,e){const t=Ct.pets.get(i.a),n=Ct.pets.get(i.b);if(!t||!n)return"";const s=!i.married,r=i.married&&i.children.length<Ro;let a="";s?a=`<button class="btn gold small" type="button" data-action="wed" data-couple="${e}" ${q.coins<rr?"disabled":""}>${mt("i-ring")} Plan wedding · ${rr}c</button>`:r?a=`<button class="btn rose small" type="button" data-action="baby" data-couple="${e}">${mt("i-baby")} Welcome a baby</button>`:a=`<span class="couple-note">Family complete — ${i.children.length} little ${i.children.length===1?"one":"ones"}!</span>`;const o=i.married?`<div class="children-row">
        <span class="children-label">Children</span>
        ${i.children.length?i.children.map(l=>`<span class="child-chip">${kr(l.species,"child-avatar")}${Yt(l.name)}</span>`).join(""):'<span class="couple-note">No little ones yet</span>'}
      </div>`:"";return`<div class="couple-card ${i.married?"married":""}">
    <div class="couple-head">
      <span class="couple-avatar" style="--tint:${t.color}55">${kr(t.species)}</span>
      <span class="couple-link">${mt(i.married?"i-ring":"i-heart")}</span>
      <span class="couple-avatar" style="--tint:${n.color}55">${kr(n.species)}</span>
      <div class="couple-names">
        <strong>${Yt(t.name)} &amp; ${Yt(n.name)}</strong>
        <span class="couple-status">${i.married?`Married on Day ${i.weddingDay}`:`Sweethearts since Day ${i.since}`}</span>
      </div>
    </div>
    <div class="couple-actions">${a}</div>
    ${o}
  </div>`}function j1(){Do();const i=q.couples.filter(o=>o.married).length,e=q.couples.reduce((o,l)=>o+l.children.length,0),t=Wn.map(o=>K1(o)).join(""),n=Ge.loveSelection.map(o=>Ct.pets.get(o)?.name).filter(Boolean);let s="Pick two full-heart pals to <strong>match</strong>.";n.length===1?s=`<strong>${Yt(n[0])}</strong> is ready — choose one more full-heart pal.`:n.length===2&&(s=`<strong>${Yt(n[0])}</strong> &amp; <strong>${Yt(n[1])}</strong> look smitten!`);const r=Wn.filter(o=>qc(o.id)).length,a=q.couples.length?q.couples.map((o,l)=>Q1(o,l)).join(""):`<div class="empty-state">${mt("i-hearts")}<strong>No sweethearts yet</strong><span>Fill two pals to four hearts, then select both here to match them. Sweethearts can plan a wedding under the blossom arch.</span></div>`;return`<div class="modal-backdrop" data-action="backdrop"><section class="modal" role="dialog" aria-modal="true" aria-label="Love and Family">
    ${No({kicker:"Love & Family",kickerIcon:"i-hearts",title:"Hearts & Homes",sub:"Raise hearts, match sweethearts, and grow your family.",coins:!0})}
    <div class="modal-body">
      <div class="love-layout">
        <div class="love-col">
          <div class="section-head">
            <h3>${mt("i-heart")} Pals</h3>
            <span class="section-note">${r} ready to match · pet pals with E or treat them here</span>
          </div>
          <div class="match-bar">
            <div class="match-info">${s}</div>
            <button class="btn rose small" type="button" data-action="match" ${Ge.loveSelection.length===2?"":"disabled"}>${mt("i-hearts")} Match them</button>
          </div>
          <div class="pal-grid">${t}</div>
        </div>
        <div class="love-col">
          <div class="section-head">
            <h3>${mt("i-ring")} Couples &amp; Families</h3>
            <span class="section-note">${i} married · ${e} ${e===1?"baby":"babies"}</span>
          </div>
          <div class="family-list">${a}</div>
          ${q.couples.length?`<p class="section-note" style="margin:0">Weddings cost ${rr} coins under the blossom arch. Married couples can welcome up to ${Ro} babies.</p>`:""}
        </div>
      </div>
    </div>
  </section></div>`}function eM(){const i=ki.filter(s=>q.quests[s.id]).length,e=Wn.filter(s=>Wi(q.pets[s.id].friendship)>=_n).length,t=An.reduce((s,r)=>s+(q.basket[r]||0),0),n=q.couples.filter(s=>s.married).length;return`<div class="modal-backdrop" data-action="backdrop"><section class="modal is-narrow" role="dialog" aria-modal="true" aria-label="Farm Journal">
    ${No({kicker:"Farm Journal",kickerIcon:"i-book",title:"Petalbrook Diary",sub:"Everything you've grown and everyone you love."})}
    <div class="modal-body">
      <div class="stat-grid">
        <div class="stat-tile">${mt("i-sun")}<b>${q.day}</b><span>Days</span></div>
        <div class="stat-tile">${mt("i-basket")}<b>${q.stats.harvested}</b><span>Crops picked</span></div>
        <div class="stat-tile">${mt("i-heart")}<b>${e}/${Wn.length}</b><span>Full hearts</span></div>
        <div class="stat-tile">${mt("i-ring")}<b>${n}</b><span>Weddings</span></div>
      </div>
      <div class="stat-grid">
        <div class="stat-tile">${mt("i-coin")}<b>${q.stats.earned}</b><span>Coins earned</span></div>
        <div class="stat-tile">${mt("item-treat")}<b>${q.stats.treats}</b><span>Treats shared</span></div>
        <div class="stat-tile">${mt("i-baby")}<b>${q.stats.babies}</b><span>Babies</span></div>
        <div class="stat-tile">${mt("i-leaf")}<b>${t}</b><span>In basket</span></div>
      </div>
      <div class="journal-section">
        <h3>${mt("i-leaf")} Journal Goals <span class="quest-count" style="margin-left:auto">${i}/${eo}</span></h3>
        <div class="journal-quests">${ki.map(s=>ad(s,!!q.quests[s.id])).join("")}</div>
      </div>
      <div class="journal-foot">
        <small>Progress saves automatically on this device.</small>
        <button class="btn danger small ${Ge.confirmReset?"confirming":""}" type="button" data-action="reset-save">${Ge.confirmReset?"Tap again to erase everything":"Start a new farm"}</button>
      </div>
    </div>
  </section></div>`}function tM(){if(!Ge.confirmReset){Ge.confirmReset=!0,lt.play("click"),clearTimeout(Ge.resetTimer),Ge.resetTimer=setTimeout(()=>{Ge.confirmReset=!1,Ge.modal==="journal"&&ss(!0)},3500),ss(!0);return}Ge.confirmReset=!1,clearTimeout(Ge.resetTimer),sM()}function nM(){return`<div class="modal-backdrop" data-action="backdrop"><section class="modal is-narrow" role="dialog" aria-modal="true" aria-label="How to play">
    ${No({kicker:"How to Play",kickerIcon:"i-help",title:"A Cozy Little Guide",sub:"Five minutes to learn, a forever farm to love."})}
    <div class="modal-body">
      <div class="help-grid">
        <div class="help-card">
          <h3>${mt("i-leaf")} Farming</h3>
          <ul>${bu.farm.map(i=>`<li>${Yt(i)}</li>`).join("")}</ul>
        </div>
        <div class="help-card love">
          <h3>${mt("i-heart")} Love &amp; Family</h3>
          <ul>${bu.love.map(i=>`<li>${Yt(i)}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="panel-box">
        <h3>${mt("i-help")} Controls</h3>
        <dl class="help-keys">
          <dt><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></dt><dd>Walk around the farm (or use the joystick on touch screens)</dd>
          <dt>Click / Tap</dt><dd>Click the ground to walk, or click a plot or pal to walk over and interact</dd>
          <dt>Drag</dt><dd>Drag to orbit the camera · scroll or pinch to zoom</dd>
          <dt><kbd>E</kbd> / <kbd>Space</kbd></dt><dd>Interact with whatever the prompt shows</dd>
          <dt><kbd>1</kbd>–<kbd>4</kbd></dt><dd>Pick the Hoe, Seeds, Watering Can, or Harvest basket</dd>
          <dt><kbd>Esc</kbd></dt><dd>Close a window or skip the wedding celebration</dd>
        </dl>
      </div>
      <p class="help-links" style="margin:0"><b>Daily rhythm:</b> water crops so they grow, sell harvests at the Market, pet pals and share treats until their hearts fill, then match sweethearts, plan a wedding, and welcome babies. Sleep at the cottage door to start a new day — watered crops grow overnight too.</p>
    </div>
  </section></div>`}function iM(i){if(!Ge.modal)return;const e=i.target&&i.target.closest?i.target.closest("[data-action]"):null;if(!e)return;const t=e.dataset.action;if(t==="backdrop"){i.target===e&&Ss();return}switch(t){case"close":Ss();break;case"buy-seed":J1(e.dataset.crop,Number(e.dataset.qty));break;case"sell-crop":Z1(e.dataset.crop,e.dataset.all==="1");break;case"select-pal":T1(e.dataset.pet);break;case"treat-pet":w1(e.dataset.pet);break;case"match":A1();break;case"wed":{const n=q.couples[Number(e.dataset.couple)];n&&I1(n);break}case"baby":R1(Number(e.dataset.couple));break;case"reset-save":tM();break}}function sM(){if(Ss(!0),vt){const e=Ne("ceremony");e&&(e.hidden=!0);const t=Ne("ceremony-flash");t&&t.classList.remove("go"),document.body.classList.remove("in-ceremony"),vt=null,Xe.cine=!1}ia(),Vn=null,lr(),cr();const i=nd();q.day=i.day,q.coins=i.coins,q.selectedTool=i.selectedTool,q.selectedSeed=i.selectedSeed,q.seeds=i.seeds,q.basket=i.basket,q.plots=i.plots,q.quests=i.quests,q.pets=i.pets,q.couples=i.couples,q.stats=i.stats,q.sound=!0,q.hintHidden=!1;for(const e of ai)e.cropModel&&(e.cropSlot.remove(e.cropModel.group),e.cropModel=null),qi(e);gc(),mr(zn,q.selectedTool),$c(),lt.setEnabled(!0),Wc(),Rn(),es(),kt("A fresh start at Petalbrook Farm!","success","i-leaf")}function rM(){Ne("btn-journal").addEventListener("click",()=>{In(),Ii("journal")}),Ne("btn-love").addEventListener("click",()=>{In(),Ii("love")}),Ne("btn-market").addEventListener("click",()=>{In(),Ii("market")}),Ne("btn-help").addEventListener("click",()=>{In(),Ii("help")}),Ne("btn-sound").addEventListener("click",()=>{Qv()}),Ne("tool-dock").addEventListener("click",t=>{const n=t.target.closest?t.target.closest("[data-tool]"):null;n&&(In(),Ir(n.dataset.tool))}),Ne("seed-chips").addEventListener("click",t=>{const n=t.target.closest?t.target.closest("[data-seed]"):null;n&&(In(),k1(n.dataset.seed))}),Ne("prompt").addEventListener("click",()=>{In(),ea()}),Ne("action-btn").addEventListener("click",()=>{In(),ea()}),Ne("ceremony-skip").addEventListener("click",()=>gd()),Ne("modal-root").addEventListener("click",iM);const e=Ne("quest-card");e&&(e.style.cursor="pointer",e.setAttribute("role","button"),e.setAttribute("tabindex","0"),e.setAttribute("aria-label","Farm journal — click to open"),e.addEventListener("click",()=>{In(),Ii("journal")}),e.addEventListener("keydown",t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),Ii("journal"))}))}function aM(){window.addEventListener("keydown",$1),window.addEventListener("keyup",q1),window.addEventListener("blur",()=>{lr(),cr(),Ln.clear(),$t=null,Ci=null,tn&&tn.classList.remove("is-dragging")}),window.addEventListener("resize",Nu),window.addEventListener("orientationchange",()=>setTimeout(Nu,120)),window.addEventListener("pointerdown",In,{capture:!0,passive:!0}),window.addEventListener("pagehide",es),window.addEventListener("beforeunload",es),document.addEventListener("visibilitychange",()=>{document.hidden&&(es(),lr(),cr(),Ln.clear(),$t=null,Ci=null,tn&&tn.classList.remove("is-dragging"))})}let no=0;const cn={level:0,acc:0,frames:0,grace:3.5},oM=new URLSearchParams(location.search).get("quality")==="high";function ku(i){i<=cn.level||(cn.level=i,cn.acc=0,cn.frames=0,i===1?(Ri&&Ri.sun&&Ri.sun.shadow&&(Ri.sun.shadow.mapSize.set(1024,1024),Ri.sun.shadow.map&&(Ri.sun.shadow.map.dispose(),Ri.sun.shadow.map=null)),Kt.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),Kt.setSize(window.innerWidth,window.innerHeight)):i>=2&&(Kt.shadowMap.enabled=!1,Vt&&Vt.traverse(e=>{if(!e.material)return;const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n.needsUpdate=!0}),Kt.setPixelRatio(1),Kt.setSize(window.innerWidth,window.innerHeight)))}function lM(i){if(oM||!Kt||document.hidden)return;if(cn.grace>0){cn.grace-=i;return}if(i>.5||(cn.acc+=i,cn.frames+=1,cn.acc<2.5))return;const e=cn.frames/cn.acc;cn.acc=0,cn.frames=0,cn.level===0&&e<24?ku(1):cn.level===1&&e<18&&ku(2)}function yd(i){if(requestAnimationFrame(yd),!Kt||!Vt||!zt)return;const e=no?(i-no)/1e3:.016;no=i;const t=Un(e,.001,.1);Sn+=t;const n=!!Ge.modal||jt||!!vt,s=n?0:t;if(Vr){const r=Vr;Vr=null,!$t&&!n&&V1(r.x,r.y)}D1(t),z1(t,Sn),_1(s),b1(t,Sn),B1(t),F1(),P1(),s1(t),a1(t,Sn),x1(Sn),Ri.update(Sn,t),hc.update(Sn),dc.update(Sn,t),jr.update(Sn),qt.update(Sn),Kt.render(Vt,zt),lM(e)}function cM(){try{if(u1(),(q.seeds[q.selectedSeed]||0)<=0){const e=An.find(t=>(q.seeds[t]||0)>0);e&&(q.selectedSeed=e)}jv(),gc(),rM(),W1(),X1(),aM(),Wc(),Rn(),window.__ck={get state(){return q},playerState:je,cam:Xe,saveNow:es,placePlayerAtStart:$c,refreshAll(){for(const e of ai)qi(e);gc(),Rn(),vi()},openModal:Ii,closeModal:Ss,get renderer(){return Kt},get scene(){return Vt}};const i=Ne("hint-chip");i&&(q.hintHidden?i.classList.add("is-faded"):setTimeout(()=>i.classList.add("is-faded"),15e3)),q.hintHidden=!0,requestAnimationFrame(()=>{requestAnimationFrame(()=>{const e=Ne("loading");e&&(e.classList.add("done"),setTimeout(()=>{e.hidden=!0},900))})}),q.day===1&&q.stats.tilled===0&&!q.quests.tilled&&(setTimeout(()=>kt("Welcome to Petalbrook Farm! Stand by a plot and press E to till it.","info","i-leaf"),1300),setTimeout(()=>kt("Your pals are nearby — pet them to fill their hearts!","info","i-heart"),4600)),requestAnimationFrame(e=>{no=e,requestAnimationFrame(yd)})}catch(i){console.error("[Clover & Kin] Boot failed:",i);const e=Ne("loading");if(e){e.classList.add("is-error");const t=e.querySelector("span");t&&(t.textContent="The farm could not wake up: "+(i&&i.message?i.message:String(i)))}}}cM();
