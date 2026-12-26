var ch=0,Il=1,hh=2;var Cr=1,uh=2,ks=3,Hi=0,gn=1,zn=2,wi=0,Gs=1,Wi=2,Ll=3,Dl=4,fh=5;var as=100,dh=101,ph=102,mh=103,gh=104,_h=200,xh=201,vh=202,yh=203,Nl=204,Ul=205,bh=206,Mh=207,Sh=208,Th=209,wh=210,Eh=211,Ah=212,Rh=213,Ch=214,Ma=0,Sa=1,Ta=2,Is=3,wa=4,Ea=5,Aa=6,Ra=7,Fl=0,Ph=1,Ih=2,kn=0,Ol=1,Bl=2,zl=3,kl=4,Gl=5,Vl=6,Hl=7;var Wl=300,Ei=301,Xi=302,Pr=303,Ir=304,ns=1e3,ai=1001,Ca=1002,Bt=1003,Ka=1004;var Xl=1005;var sn=1006,Lh=1007;var Jn=1008;var Ln=1009,ql=1010,Yl=1011,Vs=1012,ja=1013,Kn=1014,Gn=1015,Xt=1016,Qa=1017,eo=1018,os=1020,Zl=35902,$l=35899,Jl=1021,Kl=1022,jn=1023,li=1026,ui=1027,jl=1028,to=1029,qi=1030,no=1031;var io=1033,Lr=33776,Dr=33777,Nr=33778,Ur=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37488,fo=37489,Fr=37490,po=37491,Hs=37808,mo=37809,go=37810,_o=37811,xo=37812,vo=37813,yo=37814,bo=37815,Mo=37816,So=37817,To=37818,wo=37819,Eo=37820,Ao=37821,Ro=36492,Co=36494,Po=36495,Io=36283,Lo=36284,Or=36285,Do=36286;var cr=2300,Pa=2301,ya=2302,Sl=2303,Tl=2400,wl=2401,El=2402;var Dh=3200;var Ql=0,Nh=1,Ai="",fn="srgb",is="srgb-linear",hr="linear",wt="srgb";var ba=7680;var Uh=519,Fh=512,Oh=513,Bh=514,ec=515,zh=516,kh=517,tc=518,nc=519,Gh=35044;var ic="300 es",Bn=2e3,ur=2001;function tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var nf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nf.Float16Array=Float16Array);function sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vh(){let i=fr("canvas");return i.style.display="block",i}var Uc={},Ls=null;function sc(...i){let e="THREE."+i.shift();Ls?Ls("log",e,...i):console.log(e,...i)}function Hh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=Hh(i);let e="THREE."+i.shift();if(Ls)Ls("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=Hh(i);let e="THREE."+i.shift();if(Ls)Ls("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function oi(...i){let e=i.join(" ");e in Uc||(Uc[e]=!0,Je(...i))}function Wh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xh={[Ma]:Ma,[Ta]:Aa,[wa]:wa,[Is]:Ea,[Sa]:Sa,[Aa]:Ta,[Ra]:Ra,[Ea]:Is},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var el=Math.PI/180,Ia=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function rf(i,e){return(i%e+e)%e}function tl(i,e,t){return(1-t)*i+t*e}function No(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function of(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],g=r[a+1],_=r[a+2],b=r[a+3];if(p!==b||l!==u||c!==g||h!==_){let m=l*u+c*g+h*_+p*b;m<0&&(u=-u,g=-g,_=-_,b=-b,m=-m);let f=1-o;if(m<.9995){let w=Math.acos(m),C=Math.sin(w);f=Math.sin(f*w)/C,o=Math.sin(o*w)/C,l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,p=p*f+b*o}else{l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,p=p*f+b*o;let w=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=w,c*=w,h*=w,p*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],u=r[a+1],g=r[a+2],_=r[a+3];return e[t]=o*_+h*p+l*g-c*u,e[t+1]=l*_+h*u+c*p-o*g,e[t+2]=c*_+h*g+o*u-l*p,e[t+3]=h*_-o*p-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),u=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*g*_,this._y=c*g*p-u*h*_,this._z=c*h*_+u*g*p,this._w=c*h*p-u*g*_;break;case"YXZ":this._x=u*h*p+c*g*_,this._y=c*g*p-u*h*_,this._z=c*h*_-u*g*p,this._w=c*h*p+u*g*_;break;case"ZXY":this._x=u*h*p-c*g*_,this._y=c*g*p+u*h*_,this._z=c*h*_+u*g*p,this._w=c*h*p-u*g*_;break;case"ZYX":this._x=u*h*p-c*g*_,this._y=c*g*p+u*h*_,this._z=c*h*_-u*g*p,this._w=c*h*p+u*g*_;break;case"YZX":this._x=u*h*p+c*g*_,this._y=c*g*p+u*h*_,this._z=c*h*_-u*g*p,this._w=c*h*p-u*g*_;break;case"XZY":this._x=u*h*p-c*g*_,this._y=c*g*p-u*h*_,this._z=c*h*_+u*g*p,this._w=c*h*p+u*g*_;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>p){let g=2*Math.sqrt(1+n-o-p);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>p){let g=2*Math.sqrt(1+o-n-p);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+p-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nl.copy(this).projectOnVector(e),this.sub(nl)}reflect(e){return this.sub(nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new V,Fc=new hi,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],g=n[5],_=n[8],b=s[0],m=s[3],f=s[6],w=s[1],C=s[4],A=s[7],P=s[2],E=s[5],d=s[8];return r[0]=a*b+o*w+l*P,r[3]=a*m+o*C+l*E,r[6]=a*f+o*A+l*d,r[1]=c*b+h*w+p*P,r[4]=c*m+h*C+p*E,r[7]=c*f+h*A+p*d,r[2]=u*b+g*w+_*P,r[5]=u*m+g*C+_*E,r[8]=u*f+g*A+_*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,u=o*l-h*r,g=c*r-a*l,_=t*p+n*u+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=p*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=g*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(il.makeScale(e,t)),this}rotate(e){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(il.makeRotation(-e)),this}translate(e,t){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},il=new je,Oc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){let i={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[is]:{primaries:e,whitePoint:n,transfer:hr,toXYZ:Oc,fromXYZ:Bc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Oc,fromXYZ:Bc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var ft=lf();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,La=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=fr("canvas")),_s.width=e.width,_s.height=e.height;let s=_s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cf=0,Ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sl(s[a].image)):r.push(sl(s[a]))}else r=sl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?La.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var hf=0,rl=new V,mn=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=sn,a=Jn,o=jn,l=Ln,c=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Br(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Wl;mn.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],g=l[5],_=l[9],b=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-b)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+b)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,A=(g+1)/2,P=(f+1)/2,E=(h+u)/4,d=(p+b)/4,M=(_+m)/4;return C>A&&C>P?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=E/n,r=d/n):A>P?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=E/s,r=M/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=d/r,s=M/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-_)*(m-_)+(p-b)*(p-b)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-_)/w,this.y=(p-b)/w,this.z=(u-h)/w,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends Da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},dr=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ct=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,p,u,g,_,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,p,u,g,_,b,m)}set(e,t,n,s,r,a,o,l,c,h,p,u,g,_,b,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=g,f[7]=_,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*h,g=a*p,_=o*h,b=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=g+_*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=_+g*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,g=l*p,_=c*h,b=c*p;t[0]=u+b*o,t[4]=_*o-g,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=g*o-_,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,g=l*p,_=c*h,b=c*p;t[0]=u-b*o,t[4]=-a*p,t[8]=_+g*o,t[1]=g+_*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,g=a*p,_=o*h,b=o*p;t[0]=l*h,t[4]=_*c-g,t[8]=u*c+b,t[1]=l*p,t[5]=b*c+u,t[9]=g*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,g=a*c,_=o*l,b=o*c;t[0]=l*h,t[4]=b-u*p,t[8]=_*p+g,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*p+_,t[10]=u-b*p}else if(e.order==="XZY"){let u=a*l,g=a*c,_=o*l,b=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+b,t[5]=a*h,t[9]=g*p-_,t[2]=_*p-g,t[6]=o*h,t[10]=b*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uf,e,ff)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ii.crossVectors(n,Cn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ii.crossVectors(n,Cn)),Ii.normalize(),Yr.crossVectors(Cn,Ii),s[0]=Ii.x,s[4]=Yr.x,s[8]=Cn.x,s[1]=Ii.y,s[5]=Yr.y,s[9]=Cn.y,s[2]=Ii.z,s[6]=Yr.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],g=n[13],_=n[2],b=n[6],m=n[10],f=n[14],w=n[3],C=n[7],A=n[11],P=n[15],E=s[0],d=s[4],M=s[8],U=s[12],L=s[1],B=s[5],q=s[9],O=s[13],X=s[2],$=s[6],ie=s[10],H=s[14],re=s[3],j=s[7],ae=s[11],Ae=s[15];return r[0]=a*E+o*L+l*X+c*re,r[4]=a*d+o*B+l*$+c*j,r[8]=a*M+o*q+l*ie+c*ae,r[12]=a*U+o*O+l*H+c*Ae,r[1]=h*E+p*L+u*X+g*re,r[5]=h*d+p*B+u*$+g*j,r[9]=h*M+p*q+u*ie+g*ae,r[13]=h*U+p*O+u*H+g*Ae,r[2]=_*E+b*L+m*X+f*re,r[6]=_*d+b*B+m*$+f*j,r[10]=_*M+b*q+m*ie+f*ae,r[14]=_*U+b*O+m*H+f*Ae,r[3]=w*E+C*L+A*X+P*re,r[7]=w*d+C*B+A*$+P*j,r[11]=w*M+C*q+A*ie+P*ae,r[15]=w*U+C*O+A*H+P*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],g=e[14],_=e[3],b=e[7],m=e[11],f=e[15],w=l*g-c*u,C=o*g-c*p,A=o*u-l*p,P=a*g-c*h,E=a*u-l*h,d=a*p-o*h;return t*(b*w-m*C+f*A)-n*(_*w-m*P+f*E)+s*(_*C-b*P+f*d)-r*(_*A-b*E+m*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],g=e[11],_=e[12],b=e[13],m=e[14],f=e[15],w=t*o-n*a,C=t*l-s*a,A=t*c-r*a,P=n*l-s*o,E=n*c-r*o,d=s*c-r*l,M=h*b-p*_,U=h*m-u*_,L=h*f-g*_,B=p*m-u*b,q=p*f-g*b,O=u*f-g*m,X=w*O-C*q+A*B+P*L-E*U+d*M;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/X;return e[0]=(o*O-l*q+c*B)*$,e[1]=(s*q-n*O-r*B)*$,e[2]=(b*d-m*E+f*P)*$,e[3]=(u*E-p*d-g*P)*$,e[4]=(l*L-a*O-c*U)*$,e[5]=(t*O-s*L+r*U)*$,e[6]=(m*A-_*d-f*C)*$,e[7]=(h*d-u*A+g*C)*$,e[8]=(a*q-o*L+c*M)*$,e[9]=(n*L-t*q-r*M)*$,e[10]=(_*E-b*A+f*w)*$,e[11]=(p*A-h*E-g*w)*$,e[12]=(o*U-a*B-l*M)*$,e[13]=(t*B-n*U+s*M)*$,e[14]=(b*C-_*P-m*w)*$,e[15]=(h*P-p*C+u*w)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,u=r*c,g=r*h,_=r*p,b=a*h,m=a*p,f=o*p,w=l*c,C=l*h,A=l*p,P=n.x,E=n.y,d=n.z;return s[0]=(1-(b+f))*P,s[1]=(g+A)*P,s[2]=(_-C)*P,s[3]=0,s[4]=(g-A)*E,s[5]=(1-(u+f))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(_+C)*d,s[9]=(m-w)*d,s[10]=(1-(u+b))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),l=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let c=1/a,h=1/o,p=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=p,Wn.elements[9]*=p,Wn.elements[10]*=p,t.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),g=(n+s)/(n-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===Bn)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ur)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),g=-(n+s)/(n-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===Bn)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===ur)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new V,Wn=new Ct,uf=new V(0,0,0),ff=new V(1,1,1),Ii=new V,Yr=new V,Cn=new V,zc=new Ct,kc=new hi,Ui=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kc.setFromEuler(this),this.setFromQuaternion(kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},df=0,Gc=new V,vs=new hi,_i=new Ct,Zr=new V,rr=new V,pf=new V,mf=new hi,Vc=new V(1,0,0),Hc=new V(0,1,0),Wc=new V(0,0,1),Xc={type:"added"},gf={type:"removed"},ys={type:"childadded",child:null},al={type:"childremoved",child:null},ol=!0,ll=!0,$n=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Ui,n=new hi,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new je}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=ol,this.matrixWorldAutoUpdate=ll,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Vc,e)}rotateY(e){return this.rotateOnAxis(Hc,e)}rotateZ(e){return this.rotateOnAxis(Wc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vc,e)}translateY(e){return this.translateOnAxis(Hc,e)}translateZ(e){return this.translateOnAxis(Wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zr.copy(e):Zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(rr,Zr,this.up):_i.lookAt(Zr,rr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(_i),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xc),ys.child=e,this.dispatchEvent(ys),ys.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gf),al.child=e,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xc),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,pf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,mf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ol}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ol=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ll}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ll=e}};$n.DEFAULT_UP=new V(0,1,0);var Mi=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},_f={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),f=this._getHandJoint(c,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_f)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function cl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=rf(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=cl(a,r,e+1/3),this.g=cl(a,r,e),this.b=cl(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return ft.workingToColorSpace(un.copy(this),e),Math.round(dt(un.r*255,0,255))*65536+Math.round(dt(un.g*255,0,255))*256+Math.round(dt(un.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=fn){ft.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Ki),Xn.s===0&&(Xn.h=Ki.h),Ki.s===0&&(Ki.h=Xn.h);let n=tl(Xn.h,Ki.h,t),s=tl(Xn.s,Ki.s,t),r=tl(Xn.l,Ki.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new et;et.NAMES=qh;var pr=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new V,xi=new V,hl=new V,vi=new V,bs=new V,Ms=new V,qc=new V,ul=new V,fl=new V,dl=new V,pl=new Dt,ml=new Dt,gl=new Dt,mr=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),xi.subVectors(n,t),hl.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(xi),l=qn.dot(hl),c=xi.dot(xi),h=xi.dot(hl),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,g=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-g-_,_,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(e,t),ml.fromBufferAttribute(e,n),gl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pl,r.x),a.addScaledVector(ml,r.y),a.addScaledVector(gl,r.z),a}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),xi.subVectors(e,t),qn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),qn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),Ms.subVectors(r,n),ul.subVectors(e,n);let l=bs.dot(ul),c=Ms.dot(ul);if(l<=0&&c<=0)return t.copy(n);fl.subVectors(e,s);let h=bs.dot(fl),p=Ms.dot(fl);if(h>=0&&p<=h)return t.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(bs,a);dl.subVectors(e,r);let g=bs.dot(dl),_=Ms.dot(dl);if(_>=0&&g<=_)return t.copy(r);let b=g*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ms,o);let m=h*_-g*p;if(m<=0&&p-h>=0&&g-_>=0)return qc.subVectors(r,s),o=(p-h)/(p-h+(g-_)),t.copy(s).addScaledVector(qc,o);let f=1/(m+b+u);return a=b*f,o=u*f,t.copy(n).addScaledVector(bs,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ar),Jr.subVectors(this.max,ar),Ss.subVectors(e.a,ar),Ts.subVectors(e.b,ar),ws.subVectors(e.c,ar),!_l(xf,Ss,Ts,ws,Jr)))return!1;Li.subVectors(Ts,Ss),Di.subVectors(ws,Ts),ji.subVectors(Ss,ws);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ji.z,ji.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ji.z,0,-ji.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ji.y,ji.x,0];return _l(t,Ss,Ts,ws,Jr)?(Kr.crossVectors(Li,Di),t=[Kr.x,Kr.y,Kr.z],_l(t,Ss,Ts,ws,Jr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new V,new V,new V,new V,new V,new V,new V,new V],Yn=new V,$r=new Fi,Ss=new V,Ts=new V,ws=new V,Li=new V,Di=new V,ji=new V,ar=new V,Jr=new V,Kr=new V,Qi=new V,xf=[1,0,0,0,1,0,0,0,1];function _l(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=e.dot(Qi),c=t.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $t=new V,jr=new We,vf=0,Tn=class extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):af(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}};var gr=class extends Tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _r=class extends Tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wt=class extends Tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},yf=new Fi,or=new V,xl=new V,ss=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(xl)),this.expandByPoint(or.copy(e.center).sub(xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bf=0,On=new Ct,vl=new $n,Es=new V,Pn=new Fi,lr=new Fi,si=new V,Qr=new V,ea=new V,an=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?_r:gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return vl.lookAt(e),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qr.addVectors(this.boundingBox.min,Pn.min),ea.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Qr),this.boundingBox.expandByPoint(ea)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qr.addVectors(Pn.min,lr.min),ea.addVectors(Pn.max,lr.max),Pn.expandByPoint(Qr),Pn.expandByPoint(ea)):(Pn.expandByPoint(lr.min),Pn.expandByPoint(lr.max))}Pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)si.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(si));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)si.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(e,c),si.add(Es)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new V,l[U]=new V;let h=new V,p=new V,u=new V,g=new We,_=new We,b=new We,m=new V,f=new V;function w(U,L,B){c[U]=c[L]=c[B]=1,h.fromBufferAttribute(n,U),p.fromBufferAttribute(n,L),u.fromBufferAttribute(n,B),g.fromBufferAttribute(r,U),_.fromBufferAttribute(r,L),b.fromBufferAttribute(r,B),p.sub(h),u.sub(h),_.sub(g),b.sub(g);let q=1/(_.x*b.y-b.x*_.y);isFinite(q)&&(m.copy(p).multiplyScalar(b.y).addScaledVector(u,-_.y).multiplyScalar(q),f.copy(u).multiplyScalar(_.x).addScaledVector(p,-b.x).multiplyScalar(q),o[U].add(m),o[L].add(m),o[B].add(m),l[U].add(f),l[L].add(f),l[B].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let U=0,L=C.length;U<L;++U){let B=C[U],q=B.start,O=B.count;for(let X=q,$=Math.min(e.count,q+O);X<$;X+=3)w(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let A=new V,P=new V,E=new V,d=new V;function M(U){E.fromBufferAttribute(s,U),d.copy(E);let L=o[U];A.copy(L),A.sub(E.multiplyScalar(E.dot(L))).normalize(),A.lengthSq()===0&&(Math.abs(d.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(d,A).normalize()),P.crossVectors(d,L);let q=P.dot(l[U])<0?-1:1;a.setXYZW(U,A.x,A.y,A.z,q)}for(let U=0,L=n.count;U<L;++U)c[U]&&M(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,p=new V;if(e)for(let u=0,g=e.count;u<g;u+=3){let _=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),g=0,_=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?g=l[b]*o.data.stride+o.offset:g=l[b]*h;for(let f=0;f<h;f++)u[_++]=c[g++]}return new Tn(u,h,p)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],g=e(u,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let g=c[p];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,g=p.length;u<g;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yl=new V,Mf=new V,Sf=new je,Zn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yl.subVectors(n,t).cross(Mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sf.getNormalMatrix(e),s=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tf=0,Oi=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Gs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Ul,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bi=new V,bl=new V,ta=new V,na=new V,Fs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bl.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),na.copy(this.origin).sub(bl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ta),o=na.dot(this.direction),l=-na.dot(ta),c=na.lengthSq(),h=Math.abs(1-a*a),p,u,g,_;if(h>0)if(p=a*l-o,u=a*o-l,_=r*h,p>=0)if(u>=-_)if(u<=_){let b=1/h;p*=b,u*=b,g=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*l)+c;else u<=-_?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+u*(u+2*l)+c):u<=_?(p=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(bl).addScaledVector(ta,u),g}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,g=e.z-a.z,_=t.x-a.x,b=t.y-a.y,m=t.z-a.z,f=n.x-a.x,w=n.y-a.y,C=n.z-a.z,A=Math.abs(l),P=Math.abs(c),E=Math.abs(h),d,M,U,L,B,q,O,X,$,ie,H,re;if(A>=P&&A>=E?(U=l,q=p,$=_,re=f,l>=0?(d=c,M=h,L=u,B=g,O=b,X=m,ie=w,H=C):(d=h,M=c,L=g,B=u,O=m,X=b,ie=C,H=w)):P>=E?(U=c,q=u,$=b,re=w,c>=0?(d=h,M=l,L=g,B=p,O=m,X=_,ie=C,H=f):(d=l,M=h,L=p,B=g,O=_,X=m,ie=f,H=C)):(U=h,q=g,$=m,re=C,h>=0?(d=l,M=c,L=p,B=u,O=_,X=b,ie=f,H=w):(d=c,M=l,L=u,B=p,O=b,X=_,ie=w,H=f)),U===0)return null;let j=d/U,ae=M/U,Ae=1/U,Ce=L-j*q,it=B-ae*q,J=O-j*$,we=X-ae*$,k=ie-j*re,_e=H-ae*re,me=k*we-_e*J,Oe=Ce*_e-it*k,pt=J*it-we*Ce;if(s){if(me<0||Oe<0||pt<0)return null}else if((me<0||Oe<0||pt<0)&&(me>0||Oe>0||pt>0))return null;let De=me+Oe+pt;if(De===0)return null;let Ke=Ae*(me*q+Oe*$+pt*re);return(De>0?Ke<0:Ke>0)?null:this.at(Ke/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Os=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yc=new Ct,es=new Fs,ia=new ss,Zc=new V,sa=new V,ra=new V,aa=new V,$c=new V,Jc=new V,Kc=new V,oa=new We,la=new We,ca=new We,Ml=new Dt,ha=new Dt,jc=new V,ua=new V,on=class extends $n{constructor(e=new an,t=new Os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ha.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(Ml.fromBufferAttribute(a[c],t),o?ha.addScaledVector(Ml,p):ha.addScaledVector(Ml.sub(n),p))}n.add(ha)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(ia.containsPoint(es.origin)===!1&&(es.intersectSphere(ia,Zc)===null||es.origin.distanceToSquared(Zc)>(e.far-e.near)**2))&&(Yc.copy(r).invert(),es.copy(e.ray).applyMatrix4(Yc),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let m=u[_],f=a[m.materialIndex],w=Math.max(m.start,g.start),C=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let A=w,P=C;A<P;A+=3){let E=o.getX(A),d=o.getX(A+1),M=o.getX(A+2);s=fa(this,f,e,n,c,h,p,E,d,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(o.count,g.start+g.count);for(let m=_,f=b;m<f;m+=3){let w=o.getX(m),C=o.getX(m+1),A=o.getX(m+2);s=fa(this,a,e,n,c,h,p,w,C,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let m=u[_],f=a[m.materialIndex],w=Math.max(m.start,g.start),C=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let A=w,P=C;A<P;A+=3){let E=A,d=A+1,M=A+2;s=fa(this,f,e,n,c,h,p,E,d,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let m=_,f=b;m<f;m+=3){let w=m,C=m+1,A=m+2;s=fa(this,a,e,n,c,h,p,w,C,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function wf(i,e,t,n,s,r,a,o){let l;if(e.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Hi,o),l===null)return null;ua.copy(o),ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ua);return c<t.near||c>t.far?null:{distance:c,point:ua.clone(),object:i}}function fa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,sa),i.getVertexAttribute("position",l,ra),i.getVertexAttribute("position",c,aa);let h=wf(i,e,t,n,sa,ra,aa,jc);if(h){let p=new V;mr.getBarycoord(jc,sa,ra,aa,p),s&&(i.getVertexAttribute("uv",o,oa),i.getVertexAttribute("uv",l,la),i.getVertexAttribute("uv",c,ca),h.uv=new We().addScaledVector(oa,p.x).addScaledVector(la,p.y).addScaledVector(ca,p.z)),r&&(i.getVertexAttribute("uv1",o,oa),i.getVertexAttribute("uv1",l,la),i.getVertexAttribute("uv1",c,ca),h.uv1=new We().addScaledVector(oa,p.x).addScaledVector(la,p.y).addScaledVector(ca,p.z)),a&&(i.getVertexAttribute("normal",o,$c),i.getVertexAttribute("normal",l,Jc),i.getVertexAttribute("normal",c,Kc),h.normal=new V().addScaledVector($c,p.x).addScaledVector(Jc,p.y).addScaledVector(Kc,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};mr.getNormal(sa,ra,aa,u.normal),h.face=u,h.barycoord=p}return h}var Bi=class extends mn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Bt,h=Bt,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=new ss,Ef=new We(.5,.5),da=new V,rs=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],g=r[7],_=r[8],b=r[9],m=r[10],f=r[11],w=r[12],C=r[13],A=r[14],P=r[15];if(s[0].setComponents(c-a,g-h,f-_,P-w).normalize(),s[1].setComponents(c+a,g+h,f+_,P+w).normalize(),s[2].setComponents(c+o,g+p,f+b,P+C).normalize(),s[3].setComponents(c-o,g-p,f-b,P-C).normalize(),n)s[4].setComponents(l,u,m,A).normalize(),s[5].setComponents(c-l,g-u,f-m,P-A).normalize();else if(s[4].setComponents(c-l,g-u,f-m,P-A).normalize(),t===Bn)s[5].setComponents(c+l,g+u,f+m,P+A).normalize();else if(t===ur)s[5].setComponents(l,u,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=Ef.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(da.x=s.normal.x>0?e.max.x:e.min.x,da.y=s.normal.y>0?e.max.y:e.min.y,da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qc=new Ct,Ua=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(Qc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fa=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eh=new Ct,Al=new Fs,pa=new ss,ma=new V,xr=class extends $n{constructor(e=new an,t=new Fa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;eh.copy(s).invert(),Al.copy(e.ray).applyMatrix4(eh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=u,b=g;_<b;_++){let m=c.getX(_);ma.fromBufferAttribute(p,m),th(ma,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=u,b=g;_<b;_++)ma.fromBufferAttribute(p,_),th(ma,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function th(i,e,t,n,s,r,a){let o=Al.distanceSqToPoint(i);if(o<t){let l=new V;Al.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var vr=class extends mn{constructor(e=[],t,n,s,r,a,o,l,c,h,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var yr=class extends mn{constructor(e=[],t=Ei,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ti=class extends mn{constructor(e,t,n=Kn,s,r,a,o=Bt,l=Bt,c,h=li,p=1){if(h!==li&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},br=class extends Ti{constructor(e,t=Kn,n=Ei,s,r,a=Bt,o=Bt,l,c=li){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mr=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bs=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,g=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(p,2));function _(b,m,f,w,C,A,P,E,d,M,U){let L=A/d,B=P/M,q=A/2,O=P/2,X=E/2,$=d+1,ie=M+1,H=0,re=0,j=new V;for(let ae=0;ae<ie;ae++){let Ae=ae*B-O;for(let Ce=0;Ce<$;Ce++){let it=Ce*L-q;j[b]=it*w,j[m]=Ae*C,j[f]=X,c.push(j.x,j.y,j.z),j[b]=0,j[m]=0,j[f]=E>0?1:-1,h.push(j.x,j.y,j.z),p.push(Ce/d),p.push(1-ae/M),H+=1}}for(let ae=0;ae<M;ae++)for(let Ae=0;Ae<d;Ae++){let Ce=u+Ae+$*ae,it=u+Ae+$*(ae+1),J=u+(Ae+1)+$*(ae+1),we=u+(Ae+1)+$*ae;l.push(Ce,it,we),l.push(it,J,we),re+=6}o.addGroup(g,re,U),g+=re,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Sr=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=e/o,u=t/l,g=[],_=[],b=[],m=[];for(let f=0;f<h;f++){let w=f*u-a;for(let C=0;C<c;C++){let A=C*p-r;_.push(A,-w,0),b.push(0,0,1),m.push(C/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){let C=w+c*f,A=w+c*(f+1),P=w+1+c*(f+1),E=w+1+c*f;g.push(C,A,E),g.push(A,P,E)}this.setIndex(g),this.setAttribute("position",new Wt(_,3)),this.setAttribute("normal",new Wt(b,3)),this.setAttribute("uv",new Wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Tr=class i extends an{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,u=(t-e)/s,g=new V,_=new We;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let f=r+m/n*a;g.x=p*Math.cos(f),g.y=p*Math.sin(f),l.push(g.x,g.y,g.z),c.push(0,0,1),_.x=(g.x/t+1)/2,_.y=(g.y/t+1)/2,h.push(_.x,_.y)}p+=u}for(let b=0;b<s;b++){let m=b*(n+1);for(let f=0;f<n;f++){let w=f+m,C=w,A=w+n+1,P=w+n+2,E=w+1;o.push(C,A,E),o.push(A,P,E)}}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nh(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=ls(i[t]);for(let s in n)e[s]=n[s]}return e}function nh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Af(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ac(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var cs={clone:ls,merge:pn},Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oa=class extends zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ba=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},za=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function As(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wl:r=e,o=2*t-n;break;case El:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wl:a=e,l=2*n-t;break;case El:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,g=this._weightNext,_=(n-t)/(s-t),b=_*_,m=b*_,f=-u*m+2*u*b-u*_,w=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*_+1,C=(-1-g)*m+(1.5+g)*b+.5*_,A=g*m-g*b;for(let P=0;P!==o;++P)r[P]=f*a[h+P]+w*a[c+P]+C*a[l+P]+A*a[p+P];return r}},Ga=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},Va=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ha=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let _=(n-t)/(s-t),b=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*_;return r}let u=o*2,g=e-1;for(let _=0;_!==o;++_){let b=a[c+_],m=a[l+_],f=g*u+_*2,w=p[f],C=p[f+1],A=e*u+_*2,P=h[A],E=h[A+1],d=If(n,t,w,P,s);r[_]=Yh(d,b,C,E,m)}return r}};function Yh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Pf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function If(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Yh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Pf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ga(e.settings)&&(n.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ha(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case Pa:t=this.InterpolantFactoryMethodLinear;break;case ya:t=this.InterpolantFactoryMethodSmooth;break;case Sl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return Pa;case this.InterpolantFactoryMethodSmooth:return ya;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ga(this.settings)&&(ih(this.settings.inTangents,e),ih(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ga(this.settings)&&(sh(this.settings.inTangents,e),sh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&sf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ya,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,u=p-n,g=p+n;for(let _=0;_!==n;++_){let b=t[p+_];if(b!==t[u+_]||b!==t[g+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,u=a*n;for(let g=0;g!==n;++g)t[u+g]=t[p+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ih(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function sh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Pa;var ki=class extends In{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=cr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Wa.prototype.ValueTypeName="color";var Xa=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="number";var qa=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)hi.slerpFlat(r,0,a,c-o,a,c,l);return r}},wr=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends In{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=cr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="vector";var Za=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let g=c[p],_=c[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zh=new Za,$a=class{constructor(e){this.manager=e!==void 0?e:Zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=new V,xa=new hi,ri=new V,Er=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_a,xa,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,xa,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_a,xa,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,xa,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new V,rh=new We,ah=new We,dn=class extends Er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,rh,ah),t.subVectors(ah,rh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(el*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zs=class extends Er{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Rs=-90,Cs=1,Vi=class extends $n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Rs,Cs,e,t);s.layers=this.layers,this.add(s);let r=new dn(Rs,Cs,e,t);r.layers=this.layers,this.add(r);let a=new dn(Rs,Cs,e,t);a.layers=this.layers,this.add(a);let o=new dn(Rs,Cs,e,t);o.layers=this.layers,this.add(o);let l=new dn(Rs,Cs,e,t);l.layers=this.layers,this.add(l);let c=new dn(Rs,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ja=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ar=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Lf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Lf(){this._document.hidden===!1&&this.reset()}var oc="\\[\\]\\.:\\/",Df=new RegExp("["+oc+"]","g"),lc="[^"+oc+"]",Nf="[^"+oc.replace("\\.","")+"]",Uf=/((?:WC+[\/:])*)/.source.replace("WC",lc),Ff=/(WCOD+)?/.source.replace("WCOD",Nf),Of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),Bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),zf=new RegExp("^"+Uf+Ff+Of+Bf+"$"),kf=["material","materials","bones","map"],va=["__proto__","constructor","prototype"],Rl=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Df,"")}static parseTrackName(e){let t=zf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(va.includes(n)||va.includes(t.objectIndex)||va.includes(s)||va.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Rl;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t1=new Float32Array(1);var oh=new Ct,Rr=class{constructor(e,t,n=0,s=1/0){this.ray=new Fs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return oh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oh),this}intersectObject(e,t=!0,n=[]){return Cl(e,this,n,t),n.sort(lh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Cl(e[s],this,n,t);return n.sort(lh),n}};function lh(i,e){return i.distance-e.distance}function Cl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Cl(r[a],e,t,!0)}}var Pl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function cc(i,e,t,n){let s=Gf(n);switch(t){case Jl:return i*e;case jl:return i*e/s.components*s.byteLength;case to:return i*e/s.components*s.byteLength;case qi:return i*e*2/s.components*s.byteLength;case no:return i*e*2/s.components*s.byteLength;case Kl:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case io:return i*e*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:case oo:return Math.max(i,16)*Math.max(e,8)/4;case so:case ao:return Math.max(i,8)*Math.max(e,8)/2;case lo:case co:case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:case Fr:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ro:case Co:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Io:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Or:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gf(i){switch(i){case Ln:case ql:return{byteLength:1,components:1};case Vs:case Yl:case Xt:return{byteLength:2,components:1};case Qa:case eo:return{byteLength:2,components:4};case Kn:case ja:case Gn:return{byteLength:4,components:1};case Zl:case $l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Hf(i){let e=new WeakMap;function t(l,c){let h=l.array,p=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,p),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let p=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let b=u[g],m=u[_];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++g,u[g]=m)}u.length=g+1;for(let _=0,b=u.length;_<b;_++){let m=u[_];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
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
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dd=`#define PI 3.141592653589793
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
} // validated`,pd=`vec3 transformedNormal = objectNormal;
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
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pd=`#ifdef USE_GRADIENTMAP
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
}`,Id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ud=`#ifdef USE_ANISOTROPY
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
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kd=`PhysicalMaterial material;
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
#endif`,Gd=`uniform sampler2D dfgLUT;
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
}`,Vd=`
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
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qd=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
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
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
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
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rp=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform float backgroundBlurriness;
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,Jp=`#if DEPTH_PACKING == 3200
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
}`,Kp=`#define DISTANCE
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
}`,jp=`#define DISTANCE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#define LAMBERT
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
}`,am=`#define LAMBERT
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
}`,om=`#define MATCAP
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
}`,lm=`#define MATCAP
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
}`,cm=`#define NORMAL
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
}`,hm=`#define NORMAL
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
}`,um=`#define PHONG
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
}`,fm=`#define PHONG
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
}`,dm=`#define STANDARD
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
}`,pm=`#define STANDARD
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
}`,mm=`#define TOON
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
}`,gm=`#define TOON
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
}`,_m=`uniform float size;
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
}`,xm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,ym=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Wf,alphahash_pars_fragment:Xf,alphamap_fragment:qf,alphamap_pars_fragment:Yf,alphatest_fragment:Zf,alphatest_pars_fragment:$f,aomap_fragment:Jf,aomap_pars_fragment:Kf,batching_pars_vertex:jf,batching_vertex:Qf,begin_vertex:ed,beginnormal_vertex:td,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:rd,clipping_planes_pars_fragment:ad,clipping_planes_pars_vertex:od,clipping_planes_vertex:ld,color_fragment:cd,color_pars_fragment:hd,color_pars_vertex:ud,color_vertex:fd,common:dd,defaultnormal_vertex:pd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:_d,emissivemap_pars_fragment:xd,colorspace_fragment:vd,colorspace_pars_fragment:yd,envmap_fragment:bd,envmap_common_pars_fragment:Md,envmap_pars_fragment:Sd,envmap_pars_vertex:Td,envmap_physical_pars_fragment:Ud,envmap_vertex:wd,fog_vertex:Ed,fog_pars_vertex:Ad,fog_fragment:Rd,fog_pars_fragment:Cd,gradientmap_pars_fragment:Pd,lightmap_pars_fragment:Id,lights_lambert_fragment:Ld,lights_lambert_pars_fragment:Dd,lights_pars_begin:Nd,lights_toon_fragment:Fd,lights_toon_pars_fragment:Od,lights_phong_fragment:Bd,lights_phong_pars_fragment:zd,lights_physical_fragment:kd,lights_physical_pars_fragment:Gd,lights_fragment_begin:Vd,lights_fragment_maps:Hd,lights_fragment_end:Wd,lightprobes_pars_fragment:Xd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Zd,logdepthbuf_vertex:$d,map_fragment:Jd,map_pars_fragment:Kd,map_particle_fragment:jd,map_particle_pars_fragment:Qd,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:rp,morphtarget_vertex:ap,normal_fragment_begin:op,normal_fragment_maps:lp,normal_pars_fragment:cp,normal_pars_vertex:hp,normal_vertex:up,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:_p,packing:xp,premultiplied_alpha_fragment:vp,project_vertex:yp,dithering_fragment:bp,dithering_pars_fragment:Mp,roughnessmap_fragment:Sp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Ep,shadowmap_vertex:Ap,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:Pp,skinning_vertex:Ip,skinnormal_vertex:Lp,specularmap_fragment:Dp,specularmap_pars_fragment:Np,tonemapping_fragment:Up,tonemapping_pars_fragment:Fp,transmission_fragment:Op,transmission_pars_fragment:Bp,uv_pars_fragment:zp,uv_pars_vertex:kp,uv_vertex:Gp,worldpos_vertex:Vp,background_vert:Hp,background_frag:Wp,backgroundCube_vert:Xp,backgroundCube_frag:qp,cube_vert:Yp,cube_frag:Zp,depth_vert:$p,depth_frag:Jp,distance_vert:Kp,distance_frag:jp,equirect_vert:Qp,equirect_frag:em,linedashed_vert:tm,linedashed_frag:nm,meshbasic_vert:im,meshbasic_frag:sm,meshlambert_vert:rm,meshlambert_frag:am,meshmatcap_vert:om,meshmatcap_frag:lm,meshnormal_vert:cm,meshnormal_frag:hm,meshphong_vert:um,meshphong_frag:fm,meshphysical_vert:dm,meshphysical_frag:pm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:_m,points_frag:xm,shadow_vert:vm,shadow_frag:ym,sprite_vert:bm,sprite_frag:Mm},hs=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bs(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:wi});r.uniforms.tEquirect.value=t;let a=new on(s,r),o=t.minFilter;return t.minFilter===Jn&&(t.minFilter=sn),new Vi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Oo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vi(1,10,null),this._boxMesh=new on(new Bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ei||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$h(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bo(i,e,t){return new hs(i,{minFilter:Jn,generateMipmaps:e,type:Xt,colorSpace:is,depthBuffer:t})}function Xs(i,e,t){return new zt({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:gn,blending:wi,depthTest:!1,depthWrite:!1})}function $h(i){return Xs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jh(i){return Xs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sm=256,Kh=256,Tm=512,fc=class{constructor(e){this._cubeMapGenerator=new Oo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(No(6/r),16),Sm),o=Math.min(2*a,Kh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bo(a,!1,!1),n.texture.minFilter=sn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wm());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ei||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(No(s),Kh),Tm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function wm(){return Xs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},di={basic:{uniforms:pn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:pn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:pn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:pn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:pn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new et(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:pn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:pn([Re.points,Re.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:pn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:pn([Re.common,Re.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:pn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:pn([Re.sprite,Re.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:pn([Re.common,Re.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:pn([Re.lights,Re.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};di.physical={uniforms:pn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Uo={r:0,b:0,g:0},Em=new Ct,_u=new je;_u.set(-1,0,0,0,1,0,0,0,1);function Am(i,e,t,n,s,r){let a=new et(0),o=s===!0?0:1,l,c,h=null,p=0,u=null,g=new WeakMap,_=null;function b(P){let E=P.isScene===!0?P.background:null;if(E&&E.isTexture){let d=E.mapping;(d===Ei||d===Xi||d===Pr||d===Ir)&&P.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(P):E=e.get(E)}return E}function m(P){let E=P.background,d=g.get(P);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(P,d));let M=P.backgroundBlurriness;if(d.texture!==E||d.version!==E.pmremVersion||d.blurriness!==M){let U=E.image;if(!(U&&(E.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;_===null&&(_=new fc(i)),d.renderTarget=_.fromTexture(E,M,d.renderTarget),d.texture!==E&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),E.addEventListener("dispose",d.onTextureDispose),d.texture=E),d.version=E.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function f(P){let E=!1,d=b(P);d===null?C(a,o):d&&d.isColor&&(C(d,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(P,E){let d=b(E);d&&d.isCubeTexture?(c===void 0&&(c=new on(new Bs(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:ls(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,U,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(E.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_u),c.material.toneMapped=ft.getTransfer(d.colorSpace)!==wt,(h!==d||p!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new on(new Sr(2,2),new zt({name:"BackgroundMaterial",uniforms:ls(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ft.getTransfer(d.colorSpace)!==wt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||p!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function C(P,E){P.getRGB(Uo,ac(i)),t.buffers.color.setClear(Uo.r,Uo.g,Uo.b,E,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(P,E=1){a.set(P),o=E,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,C(a,o)},render:f,addToRenderList:w,dispose:A}}function Rm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(B,q,O,X,$){let ie=!1,H=p(B,X,O,q);r!==H&&(r=H,c(r.object)),ie=g(B,X,O,$),ie&&_(B,X,O,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,A(B,q,O,X),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function p(B,q,O,X){let $=X.wireframe===!0,ie=n[q.id];ie===void 0&&(ie={},n[q.id]=ie);let H=B.isInstancedMesh===!0?B.id:0,re=ie[H];re===void 0&&(re={},ie[H]=re);let j=re[O.id];j===void 0&&(j={},re[O.id]=j);let ae=j[$];return ae===void 0&&(ae=u(l()),j[$]=ae),ae}function u(B){let q=[],O=[],X=[];for(let $=0;$<t;$++)q[$]=0,O[$]=0,X[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:O,attributeDivisors:X,object:B,attributes:{},index:null}}function g(B,q,O,X){let $=r.attributes,ie=q.attributes,H=0,re=O.getAttributes();for(let j in re)if(re[j].location>=0){let Ae=$[j],Ce=ie[j];if(Ce===void 0&&(j==="instanceMatrix"&&B.instanceMatrix&&(Ce=B.instanceMatrix),j==="instanceColor"&&B.instanceColor&&(Ce=B.instanceColor)),Ae===void 0||Ae.attribute!==Ce||Ce&&Ae.data!==Ce.data)return!0;H++}return r.attributesNum!==H||r.index!==X}function _(B,q,O,X){let $={},ie=q.attributes,H=0,re=O.getAttributes();for(let j in re)if(re[j].location>=0){let Ae=ie[j];Ae===void 0&&(j==="instanceMatrix"&&B.instanceMatrix&&(Ae=B.instanceMatrix),j==="instanceColor"&&B.instanceColor&&(Ae=B.instanceColor));let Ce={};Ce.attribute=Ae,Ae&&Ae.data&&(Ce.data=Ae.data),$[j]=Ce,H++}r.attributes=$,r.attributesNum=H,r.index=X}function b(){let B=r.newAttributes;for(let q=0,O=B.length;q<O;q++)B[q]=0}function m(B){f(B,0)}function f(B,q){let O=r.newAttributes,X=r.enabledAttributes,$=r.attributeDivisors;O[B]=1,X[B]===0&&(i.enableVertexAttribArray(B),X[B]=1),$[B]!==q&&(i.vertexAttribDivisor(B,q),$[B]=q)}function w(){let B=r.newAttributes,q=r.enabledAttributes;for(let O=0,X=q.length;O<X;O++)q[O]!==B[O]&&(i.disableVertexAttribArray(O),q[O]=0)}function C(B,q,O,X,$,ie,H){H===!0?i.vertexAttribIPointer(B,q,O,$,ie):i.vertexAttribPointer(B,q,O,X,$,ie)}function A(B,q,O,X){b();let $=X.attributes,ie=O.getAttributes(),H=q.defaultAttributeValues;for(let re in ie){let j=ie[re];if(j.location>=0){let ae=$[re];if(ae===void 0&&(re==="instanceMatrix"&&B.instanceMatrix&&(ae=B.instanceMatrix),re==="instanceColor"&&B.instanceColor&&(ae=B.instanceColor)),ae!==void 0){let Ae=ae.normalized,Ce=ae.itemSize,it=e.get(ae);if(it===void 0)continue;let J=it.buffer,we=it.type,k=it.bytesPerElement,_e=we===i.INT||we===i.UNSIGNED_INT||ae.gpuType===ja;if(ae.isInterleavedBufferAttribute){let me=ae.data,Oe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,pt=ae.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let De=0;De<j.locationSize;De++)f(j.location+De,me.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let De=0;De<j.locationSize;De++)m(j.location+De);i.bindBuffer(i.ARRAY_BUFFER,J);for(let De=0;De<j.locationSize;De++)C(j.location+De,Ce/j.locationSize,we,Ae,Oe*k,(pt+Ce/j.locationSize*De)*k,_e)}else{if(ae.isInstancedBufferAttribute){for(let me=0;me<j.locationSize;me++)f(j.location+me,ae.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let me=0;me<j.locationSize;me++)m(j.location+me);i.bindBuffer(i.ARRAY_BUFFER,J);for(let me=0;me<j.locationSize;me++)C(j.location+me,Ce/j.locationSize,we,Ae,Ce*k,Ce/j.locationSize*me*k,_e)}}else if(H!==void 0){let Ae=H[re];if(Ae!==void 0)switch(Ae.length){case 2:i.vertexAttrib2fv(j.location,Ae);break;case 3:i.vertexAttrib3fv(j.location,Ae);break;case 4:i.vertexAttrib4fv(j.location,Ae);break;default:i.vertexAttrib1fv(j.location,Ae)}}}}w()}function P(){U();for(let B in n){let q=n[B];for(let O in q){let X=q[O];for(let $ in X){let ie=X[$];for(let H in ie)h(ie[H].object),delete ie[H];delete X[$]}}delete n[B]}}function E(B){if(n[B.id]===void 0)return;let q=n[B.id];for(let O in q){let X=q[O];for(let $ in X){let ie=X[$];for(let H in ie)h(ie[H].object),delete ie[H];delete X[$]}}delete n[B.id]}function d(B){for(let q in n){let O=n[q];for(let X in O){let $=O[X];if($[B.id]===void 0)continue;let ie=$[B.id];for(let H in ie)h(ie[H].object),delete ie[H];delete $[B.id]}}}function M(B){for(let q in n){let O=n[q],X=B.isInstancedMesh===!0?B.id:0,$=O[X];if($!==void 0){for(let ie in $){let H=$[ie];for(let re in H)h(H[re].object),delete H[re];delete $[ie]}delete O[X],Object.keys(O).length===0&&delete n[q]}}}function U(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:m,disableUnusedAttributes:w}}function Cm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==jn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let M=d===Xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Ln&&d!==Gn&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:C,maxFragmentUniforms:A,maxSamples:P,samples:E}}function Im(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Zn,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let g=p.length!==0||u||n!==0||s;return s=u,n=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,g){let _=p.clippingPlanes,b=p.clipIntersection,m=p.clipShadows,f=i.get(p);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,C=w*4,A=f.clippingState||null;l.value=A,A=h(_,u,C,g);for(let P=0;P!==C;++P)A[P]=t[P];f.clippingState=A,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,g,_){let b=p!==null?p.length:0,m=null;if(b!==0){if(m=l.value,_!==!0||m===null){let f=g+b*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let C=0,A=g;C!==b;++C,A+=4)a.copy(p[C]).applyMatrix4(w,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var jh=256,Lm=3,Dm=20,xu=256,vu=16,Nm=3,Um=new V,Fm=new et,zo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Um}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Fm));let m=new Vi(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jh,No(e))}_fromTexture(e,t){e.mapping===Ei||e.mapping===Xi?this._setSize(e.image.length===0?jh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bo(e,!1,!1),n=Math.log2(e)-Lm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Om(),this._integrationMaterial=Bm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Nm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(xu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Om(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xu}u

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
	`)}function Bm(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vu}},`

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
	`)}function zm(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dm}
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
	`)}function km(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Pr||g===Ir)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new hs(_.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===Pr||g===Ir,b=g===Ei||g===Xi;if(_||b){let m=t.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new zo(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return _&&w&&w.height>0||b&&w&&l(w)?(n===null&&(n=new zo(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,g){return g===Pr?u.mapping=Ei:g===Ir&&(u.mapping=Xi),u}function l(u){let g=0,_=6;for(let b=0;b<_;b++)u[b]!==void 0&&g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Gm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function Vm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(e.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(_){let b=_.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function p(_){let b=_.index,m=_.attributes.position,f=0;if(m===void 0)return;let w=b!==null?b.count:m.count-1,C=m.count>=65535?_r:gr,A=new C(Math.ceil(w/3)*6,1),P=A.array;if(b!==null){let d=b.array;f=b.version;for(let M=0,U=0;M<w;M+=3){let L=d[M+0],B=d[M+1],q=d[M+2];P[U++]=L,P[U++]=B,P[U++]=B,P[U++]=q,P[U++]=q,P[U++]=L}}else{f=m.version;for(let d=0,M=0;d<w;d+=3){let U=d+0,L=d+1,B=d+2;P[M++]=U,P[M++]=L,P[M++]=L,P[M++]=B,P[M++]=B,P[M++]=U}}A.version=f;let E=r.get(_);E&&e.remove(E),r.set(_,A)}function u(_){let b=r.get(_);if(b){let m=_.index;m!==null&&b.version<m.version&&p(_)}else p(_);return r.get(_)}function g(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function Hm(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),t.update(u,n,1)}function c(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,p*a,g),t.update(u,n,g))}function h(p,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,g);let b=0;for(let m=0;m<g;m++)b+=u[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xm(i,e,t){let n=new WeakMap,s=new Dt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let U=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],C=0;g===!0&&(C=1),_===!0&&(C=2),b===!0&&(C=3);let A=o.attributes.position.count*C,P=1;A>e.maxTextureSize&&(P=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let E=new Float32Array(A*P*4*p),d=new dr(E,A,P,p);d.type=Gn,d.needsUpdate=!0;let M=C*4;for(let L=0;L<p;L++){let B=m[L],q=f[L],O=w[L],X=A*P*4*L;for(let $=0;$<B.count;$++){let ie=$*M;g===!0&&(s.fromBufferAttribute(B,$),E[X+ie+0]=s.x,E[X+ie+1]=s.y,E[X+ie+2]=s.z,E[X+ie+3]=0),_===!0&&(s.fromBufferAttribute(q,$),E[X+ie+4]=s.x,E[X+ie+5]=s.y,E[X+ie+6]=s.z,E[X+ie+7]=0),b===!0&&(s.fromBufferAttribute(O,$),E[X+ie+8]=s.x,E[X+ie+9]=s.y,E[X+ie+10]=s.z,E[X+ie+11]=O.itemSize===4?s.w:1)}}u={count:p,texture:d,size:new We(A,P)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function qm(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=e.get(c,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ym={[Ol]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[Vl]:"AGX_TONE_MAPPING",[Hl]:"NEUTRAL_TONE_MAPPING",[Gl]:"CUSTOM_TONE_MAPPING"};function Zm(i,e,t,n,s,r){let a=new Vt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new an;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let p=new Oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new on(h,p),g=new zs(-1,1,1,-1,0,1),_=null,b=null,m=!1,f,w=null,C=[],A=!1,P=performance.now();this.setSize=function(E,d){a.setSize(E,d),o!==null&&o.setSize(E,d),l!==null&&l.setSize(E,d);for(let M=0;M<C.length;M++){let U=C[M];U.setSize&&U.setSize(E,d)}},this.setEffects=function(E){C=E,A=C.length>0&&C[0].isRenderPass===!0;let d=a.width,M=a.height;C.length>0&&o===null&&(o=new Vt(d,M,{type:Xt,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(d,M,{type:Xt,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&C.some(L=>L.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Ti(d,M),r===!0&&(c.format=ui,c.type=os)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let L=0;L<C.length;L++){let B=C[L];B.setSize&&B.setSize(d,M),U&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(E,d){if(m||E.toneMapping===kn&&C.length===0)return!1;if(w=d,d!==null){let M=d.width,U=d.height;(a.width!==M||a.height!==U)&&this.setSize(M,U)}return A===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=kn,!0},this.hasRenderPass=function(){return A},this.end=function(E){E.toneMapping=f,m=!0;let d=performance.now(),M=(d-P)/1e3;P=d;let U=a,L=o;for(let B=0;B<C.length;B++){let q=C[B];q.enabled!==!1&&(q.render(E,L,U,M),q.needsSwap!==!1&&(U=L,L=L===o?l:o))}if(_!==E.outputColorSpace||b!==E.toneMapping){_=E.outputColorSpace,b=E.toneMapping,p.defines={},ft.getTransfer(_)===wt&&(p.defines.SRGB_TRANSFER="");let B=Ym[b];B&&(p.defines[B]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=U.texture,E.setRenderTarget(w),E.render(u,g),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var yu=new mn,bu=new Ti(1,1),Mu=new br(1),Su=new dr,Tu=new Na,wu=new yr,Qh=[],eu=[],tu=new Float32Array(16),nu=new Float32Array(9),iu=new Float32Array(4);function qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qh[s];if(r===void 0&&(r=new Float32Array(s),Qh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Go(i,e){let t=eu[e];t===void 0&&(t=new Int32Array(e),eu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $m(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function Qm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;iu.set(n),i.uniformMatrix2fv(this.addr,!1,iu),en(t,n)}}function e0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;nu.set(n),i.uniformMatrix3fv(this.addr,!1,nu),en(t,n)}}function t0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;tu.set(n),i.uniformMatrix4fv(this.addr,!1,tu),en(t,n)}}function n0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function a0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Vo(i){return i.version===0&&(i.compareFunction=nc,i.needsUpdate=!0),i}function h0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vo(bu):r=yu,t.setTexture2D(e||r,s)}function u0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tu,s)}function f0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vo(Mu):r=wu,t.setTextureCube(e||r,s)}function d0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Su,s)}function p0(i){switch(i){case 5126:return $m;case 35664:return Jm;case 35665:return Km;case 35666:return jm;case 35674:return Qm;case 35675:return e0;case 35676:return t0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return d0}}function m0(i,e){i.uniform1fv(this.addr,e)}function g0(i,e){let t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function _0(i,e){let t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function x0(i,e){let t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function v0(i,e){let t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function y0(i,e){let t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b0(i,e){let t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function M0(i,e){i.uniform1iv(this.addr,e)}function S0(i,e){i.uniform2iv(this.addr,e)}function T0(i,e){i.uniform3iv(this.addr,e)}function w0(i,e){i.uniform4iv(this.addr,e)}function E0(i,e){i.uniform1uiv(this.addr,e)}function A0(i,e){i.uniform2uiv(this.addr,e)}function R0(i,e){i.uniform3uiv(this.addr,e)}function C0(i,e){i.uniform4uiv(this.addr,e)}function P0(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vo(bu):a=yu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function I0(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Tu,r[a])}function L0(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vo(Mu):a=wu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function D0(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Su,r[a])}function N0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return _0;case 35666:return x0;case 35674:return v0;case 35675:return y0;case 35676:return b0;case 5124:case 35670:return M0;case 35667:case 35671:return S0;case 35668:case 35672:return T0;case 35669:case 35673:return w0;case 5125:return E0;case 36294:return A0;case 36295:return R0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}var dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p0(t.type)}},pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N0(t.type)}},mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},hc=/(\w+)(\])?(\[|\.)?/g;function su(i,e){i.seq.push(e),i.map[e.id]=e}function U0(i,e,t){let n=i.name,s=n.length;for(hc.lastIndex=0;;){let r=hc.exec(n),a=hc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){su(t,c===void 0?new dc(o,i,e):new pc(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new mc(o),su(t,p)),t=p}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);U0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ru(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var F0=37297,O0=0;function B0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var au=new je;function z0(i){ft._getMatrix(au,ft.workingColorSpace,i);let e=`mat3( ${au.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case hr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ou(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+B0(i.getShaderSource(e),o)}else return r}function k0(i,e){let t=z0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G0={[Ol]:"Linear",[Bl]:"Reinhard",[zl]:"Cineon",[kl]:"ACESFilmic",[Vl]:"AgX",[Hl]:"Neutral",[Gl]:"Custom"};function V0(i,e){let t=G0[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fo=new V;function H0(){ft.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function X0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function kr(i){return i!==""}function lu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(Y0,Z0)}function Z0(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gc(t)}var $0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hu(i){return i.replace($0,J0)}function J0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var K0={[Cr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function j0(i){return K0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q0={[Xi]:"ENVMAP_MODE_REFRACTION"};function eg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tg={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[Ph]:"ENVMAP_BLENDING_MIX",[Ih]:"ENVMAP_BLENDING_ADD"};function ng(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tg[i.combine]||"ENVMAP_BLENDING_NONE"}function ig(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=j0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=eg(t),p=ng(t),u=W0(t),g=X0(r),_=s.createProgram(),b,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(kr).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(kr).join(`
`),m.length>0&&(m+=`
`)):(b=[uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),m=[uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?at.tonemapping_pars_fragment:"",t.toneMapping!==kn?V0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,k0("linearToOutputTexel",t.outputColorSpace),H0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),a=gc(a),a=lu(a,t),a=cu(a,t),o=gc(o),o=lu(o,t),o=cu(o,t),a=hu(a),o=hu(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=f+b+a,C=f+m+o,A=ru(s,s.VERTEX_SHADER,w),P=ru(s,s.FRAGMENT_SHADER,C);s.attachShader(_,A),s.attachShader(_,P),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(L){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",q=s.getShaderInfoLog(A)||"",O=s.getShaderInfoLog(P)||"",X=B.trim(),$=q.trim(),ie=O.trim(),H=!0,re=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,P);else{let j=ou(s,A,"vertex"),ae=ou(s,P,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+X+`
`+j+`
`+ae)}else X!==""?Je("WebGLProgram: Program Info Log:",X):($===""||ie==="")&&(re=!1);re&&(L.diagnostics={runnable:H,programLog:X,vertexShader:{log:$,prefix:b},fragmentShader:{log:ie,prefix:m}})}s.deleteShader(A),s.deleteShader(P),d=new Ws(s,_),M=q0(s,_)}let d;this.getUniforms=function(){return d===void 0&&E(this),d};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,F0)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=P,this}var sg=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xc(e),t.set(e,n)),n}},xc=class{constructor(e){this.id=sg++,this.code=e,this.usedTimes=0}};function rg(i){return i===qi||i===Fr||i===Or}function ag(i,e,t,n,s,r){let a=new Ns,o=new _c,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,M,U,L,B,q){let O=L.fog,X=B.geometry,$=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?L.environment:null,ie=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,H=e.get(d.envMap||$,ie),re=u[d.type],j=n.precision;d.precision!==null&&(j=n.getMaxPrecision(d.precision),j!==d.precision&&Je("WebGLProgram.getParameters:",d.precision,"not supported, using",j,"instead."));let ae=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ae=ae!==void 0?ae.length:0,Ce=0;X.morphAttributes.position!==void 0&&(Ce=1),X.morphAttributes.normal!==void 0&&(Ce=2),X.morphAttributes.color!==void 0&&(Ce=3);let it,J,we,k;if(re){let be=di[re];it=be.vertexShader,J=be.fragmentShader}else{it=d.vertexShader,J=d.fragmentShader;let be=o.getVertexShaderStage(d),tt=o.getFragmentShaderStage(d);o.update(d,be,tt),we=be.id,k=tt.id}let _e=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Oe=B.isInstancedMesh===!0,pt=B.isBatchedMesh===!0,De=!!d.map,Ke=!!d.matcap,lt=!!H,Ve=lt&&H.isPMREMTexture===!0,Pt=!!d.aoMap,St=!!d.lightMap,Nt=!!d.bumpMap&&d.wireframe===!1,mt=!!d.normalMap,tn=!!d.displacementMap,Ut=!!d.emissiveMap,Jt=!!d.metalnessMap,Kt=!!d.roughnessMap,cn=d.anisotropy>0,N=d.clearcoat>0,xn=d.diffuseRoughness>0,vt=d.dispersion>0,Rt=d.retroreflectivity>0,Me=d.iridescence>0,Ft=d.sheen>0,ke=d.transmission>0,$e=cn&&!!d.anisotropyMap,S=N&&!!d.clearcoatMap,x=N&&!!d.clearcoatNormalMap,T=N&&!!d.clearcoatRoughnessMap,he=xn&&!!d.diffuseRoughnessMap,ne=Me&&!!d.iridescenceMap,xe=Me&&!!d.iridescenceThicknessMap,ye=Ft&&!!d.sheenColorMap,ee=Ft&&!!d.sheenRoughnessMap,Q=!!d.specularMap,ve=!!d.specularColorMap,Ie=!!d.specularIntensityMap,R=ke&&!!d.transmissionMap,K=ke&&!!d.thicknessMap,te=!!d.gradientMap,ge=!!d.alphaMap,pe=d.alphaTest>0,Ee=!!d.alphaHash,Xe=!!d.extensions,oe=kn;d.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Qe=Ve?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Be={shaderID:re,shaderType:d.type,shaderName:d.name,vertexShader:it,fragmentShader:J,defines:d.defines,customVertexShaderID:we,customFragmentShaderID:k,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:j,batching:pt,batchingColor:pt&&B._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&B.instanceColor!==null,instancingMorph:Oe&&B.morphTexture!==null,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:De,matcap:Ke,envMap:lt,envMapMode:lt&&H.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?Qe.length-1:null,envMapSize:Ve?Qe[0].width:null,aoMap:Pt,lightMap:St,bumpMap:Nt,normalMap:mt,displacementMap:tn,emissiveMap:Ut,normalMapObjectSpace:mt&&d.normalMapType===Nh,normalMapTangentSpace:mt&&d.normalMapType===Ql,packedNormalMap:mt&&d.normalMapType===Ql&&rg(d.normalMap.format),metalnessMap:Jt,roughnessMap:Kt,anisotropy:cn,anisotropyMap:$e,clearcoat:N,clearcoatMap:S,clearcoatNormalMap:x,clearcoatRoughnessMap:T,diffuseRoughness:xn,diffuseRoughnessMap:he,dispersion:vt,retroreflection:Rt,iridescence:Me,iridescenceMap:ne,iridescenceThicknessMap:xe,sheen:Ft,sheenColorMap:ye,sheenRoughnessMap:ee,specularMap:Q,specularColorMap:ve,specularIntensityMap:Ie,transmission:ke,transmissionMap:R,thicknessMap:K,gradientMap:te,opaque:d.transparent===!1&&d.blending===Gs&&d.alphaToCoverage===!1,alphaMap:ge,alphaTest:pe,alphaHash:Ee,combine:d.combine,mapUv:De&&g(d.map.channel),aoMapUv:Pt&&g(d.aoMap.channel),lightMapUv:St&&g(d.lightMap.channel),bumpMapUv:Nt&&g(d.bumpMap.channel),normalMapUv:mt&&g(d.normalMap.channel),displacementMapUv:tn&&g(d.displacementMap.channel),emissiveMapUv:Ut&&g(d.emissiveMap.channel),metalnessMapUv:Jt&&g(d.metalnessMap.channel),roughnessMapUv:Kt&&g(d.roughnessMap.channel),anisotropyMapUv:$e&&g(d.anisotropyMap.channel),clearcoatMapUv:S&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:T&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:ee&&g(d.sheenRoughnessMap.channel),specularMapUv:Q&&g(d.specularMap.channel),specularColorMapUv:ve&&g(d.specularColorMap.channel),specularIntensityMapUv:Ie&&g(d.specularIntensityMap.channel),transmissionMapUv:R&&g(d.transmissionMap.channel),thicknessMapUv:K&&g(d.thicknessMap.channel),alphaMapUv:ge&&g(d.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(mt||cn),vertexNormals:!!X.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(De||ge),fog:!!O,useFog:d.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||X.attributes.normal===void 0&&mt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:me,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:De&&d.map.isVideoTexture===!0&&ft.getTransfer(d.map.colorSpace)===wt,decodeVideoTextureEmissive:Ut&&d.emissiveMap.isVideoTexture===!0&&ft.getTransfer(d.emissiveMap.colorSpace)===wt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===zn,flipSided:d.side===gn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Xe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&d.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function b(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let U in d.defines)M.push(U),M.push(d.defines[U]);return d.isRawShaderMaterial===!1&&(m(M,d),f(M,d)),M.push(d.customProgramCacheKey),M.join()}function m(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function f(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function w(d){let M=u[d.type],U;if(M){let L=di[M];U=cs.clone(L.uniforms)}else U=d.uniforms;return U}function C(d,M){let U=h.get(M);return U!==void 0?++U.usedTimes:(U=new ig(i,M,d,s),c.push(U),h.set(M,U)),U}function A(d){if(--d.usedTimes===0){let M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function P(d){o.remove(d)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:w,acquireProgram:C,releaseProgram:A,releaseShaderCache:P,programs:c,dispose:E}}function og(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function du(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,b,m,f){let w=i[e];return w===void 0?(w={id:u.id,object:u,geometry:g,material:_,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:f},i[e]=w):(w.id=u.id,w.object=u,w.geometry=g,w.material=_,w.materialVariant=a(u),w.groupOrder=b,w.renderOrder=u.renderOrder,w.z=m,w.group=f),e++,w}function l(u,g,_,b,m,f,w){w.reversedDepth===!0&&(m=-m);let C=o(u,g,_,b,m,f);_.transmission>0?n.push(C):_.transparent===!0?s.push(C):t.push(C)}function c(u,g,_,b,m,f){let w=o(u,g,_,b,m,f);_.transmission>0?n.unshift(w):_.transparent===!0?s.unshift(w):t.unshift(w)}function h(u,g){t.length>1&&t.sort(u||lg),n.length>1&&n.sort(g||fu),s.length>1&&s.sort(g||fu)}function p(){for(let u=e,g=i.length;u<g;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function cg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new du,i.set(n,[a])):s>=r.length?(a=new du,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function hg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new et};break;case"SpotLight":t={position:new V,direction:new V,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function ug(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fg=0;function dg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function pg(i){let e=new hg,t=ug(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Ct,a=new Ct;function o(c){let h=0,p=0,u=0,g=0,_=0,b=0,m=0,f=0,w=0,C=0,A=0,P=0,E=0,d=0,M=0,U=0;c.sort(dg);for(let B=0,q=c.length;B<q;B++){let O=c[B],X=O.color,$=O.intensity,ie=O.distance,H=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===qi?H=O.shadow.map.texture:H=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=X.r*$,p+=X.g*$,u+=X.b*$;else if(O.isSunLight){let re=e.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let j=O.shadow,ae=t.get(O);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[_]=ae,n.sunShadowMap[_]=H;let Ae=j.getViewportCount();for(let Ce=0;Ce<Ae;Ce++)n.sunShadowMatrix[b+Ce]=j.getMatrix(Ce),n.sunShadowCascade[b+Ce]=j._cascadeData[Ce];b+=Ae,_++}n.sun[g]=re,g++}else if(O.isDirectionalLight){let re=e.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let j=O.shadow,ae=t.get(O);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,n.directionalShadow[m]=ae,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=O.shadow.matrix,P++}n.directional[m]=re,m++}else if(O.isSpotLight){let re=e.get(O);re.position.setFromMatrixPosition(O.matrixWorld),re.color.copy(X).multiplyScalar($),re.distance=ie,re.coneCos=Math.cos(O.angle),re.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),re.decay=O.decay,n.spot[w]=re;let j=O.shadow;if(O.map&&(n.spotLightMap[M]=O.map,M++,j.updateMatrices(O),O.castShadow&&U++),n.spotLightMatrix[w]=j.matrix,O.castShadow){let ae=t.get(O);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,n.spotShadow[w]=ae,n.spotShadowMap[w]=H,d++}w++}else if(O.isRectAreaLight){let re=e.get(O);re.color.copy(X).multiplyScalar($),re.halfWidth.set(O.width*.5,0,0),re.halfHeight.set(0,O.height*.5,0),n.rectArea[C]=re,C++}else if(O.isPointLight){let re=e.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity),re.distance=O.distance,re.decay=O.decay,O.castShadow){let j=O.shadow,ae=t.get(O);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,ae.shadowCameraNear=j.camera.near,ae.shadowCameraFar=j.camera.far,n.pointShadow[f]=ae,n.pointShadowMap[f]=H,n.pointShadowMatrix[f]=O.shadow.matrix,E++}n.point[f]=re,f++}else if(O.isHemisphereLight){let re=e.get(O);re.skyColor.copy(O.color).multiplyScalar($),re.groundColor.copy(O.groundColor).multiplyScalar($),n.hemi[A]=re,A++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let L=n.hash;(L.sunLength!==g||L.directionalLength!==m||L.pointLength!==f||L.spotLength!==w||L.rectAreaLength!==C||L.hemiLength!==A||L.numSunShadows!==_||L.numDirectionalShadows!==P||L.numPointShadows!==E||L.numSpotShadows!==d||L.numSpotMaps!==M)&&(n.sun.length=g,n.directional.length=m,n.spot.length=w,n.rectArea.length=C,n.point.length=f,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-U,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=U,L.sunLength=g,L.directionalLength=m,L.pointLength=f,L.spotLength=w,L.rectAreaLength=C,L.hemiLength=A,L.numSunShadows=_,L.numDirectionalShadows=P,L.numPointShadows=E,L.numSpotShadows=d,L.numSpotMaps=M,n.version=fg++)}function l(c,h){let p=0,u=0,g=0,_=0,b=0,m=0,f=h.matrixWorldInverse;for(let w=0,C=c.length;w<C;w++){let A=c[w];if(A.isSunLight){let P=n.sun[p];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(f),p++}else if(A.isDirectionalLight){let P=n.directional[u];P.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(f),u++}else if(A.isSpotLight){let P=n.spot[_];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(f),_++}else if(A.isRectAreaLight){let P=n.rectArea[b];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(f),a.identity(),r.copy(A.matrixWorld),r.premultiply(f),a.extractRotation(r),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),b++}else if(A.isPointLight){let P=n.point[g];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(f),g++}else if(A.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function pu(i){let e=new pg(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pu(i),e.set(s,[o])):r>=a.length?(o=new pu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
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
}`,xg=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],vg=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],mu=new Ct,zr=new V,uc=new V;function yg(i,e,t){let n=new rs,s=new We,r=new We,a=new Dt,o=new Ba,l=new za,c={},h=t.maxTextureSize,p={[Hi]:gn,[gn]:Hi,[zn]:zn},u=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:gg,fragmentShader:_g}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new an;_.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new on(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let f=this.type;this.render=function(E,d,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===uh&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let U=i.getRenderTarget(),L=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),q=i.state;q.setBlending(wi),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let O=f!==this.type;O&&d.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach($=>$.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,$=E.length;X<$;X++){let ie=E[X],H=ie.shadow;if(H===void 0){Je("WebGLShadowMap:",ie,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let re=H.getFrameExtents();s.multiply(re),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,H.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=j,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ks){if(ie.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Vt(s.x,s.y,{format:qi,type:Xt,minFilter:sn,magFilter:sn,generateMipmaps:!1}),H.map.texture.name=ie.name+".shadowMap",H.map.depthTexture=new Ti(s.x,s.y,Gn),H.map.depthTexture.name=ie.name+".shadowMapDepth",H.map.depthTexture.format=li,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Bt,H.map.depthTexture.magFilter=Bt}else ie.isPointLight?(H.map=new hs(s.x),H.map.depthTexture=new br(s.x,Kn)):(H.map=new Vt(s.x,s.y),H.map.depthTexture=new Ti(s.x,s.y,Kn)),H.map.depthTexture.name=ie.name+".shadowMap",H.map.depthTexture.format=li,this.type===Cr?(H.map.depthTexture.compareFunction=j?tc:ec,H.map.depthTexture.minFilter=sn,H.map.depthTexture.magFilter=sn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Bt,H.map.depthTexture.magFilter=Bt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ae=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();ie.isPointLight!==!0&&H.updateMatrices(ie,M);let Ae=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let Ce=0;Ce<ae;Ce++){let it=H.getCamera(Ce);if(ie.isPointLight){let J=H.camera,we=H.matrix,k=ie.distance||J.far;k!==J.far&&(J.far=k,J.updateProjectionMatrix()),zr.setFromMatrixPosition(ie.matrixWorld),J.position.copy(zr),uc.copy(J.position),uc.add(xg[Ce]),J.up.copy(vg[Ce]),J.lookAt(uc),J.updateMatrixWorld(),we.makeTranslation(-zr.x,-zr.y,-zr.z),mu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(mu,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(H.map),i.clear());let J=H.getViewport(Ce);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),q.viewport(a)}n=H.getFrustum(Ce),A(d,M,it,ie,Ae,this.type)}H.isPointLightShadow!==!0&&this.type===ks&&w(H,M),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(U,L,B)};function w(E,d){let M=e.update(b);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new Vt(s.x,s.y,{format:qi,type:Xt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(d,null,M,u,b,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(d,null,M,g,b,null)}function C(E,d,M,U){let L=null,B=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)L=B;else if(L=M.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let q=L.uuid,O=d.uuid,X=c[q];X===void 0&&(X={},c[q]=X);let $=X[O];$===void 0&&($=L.clone(),X[O]=$,d.addEventListener("dispose",P)),L=$}if(L.visible=d.visible,L.wireframe=d.wireframe,U===ks?L.side=d.shadowSide!==null?d.shadowSide:d.side:L.side=d.shadowSide!==null?d.shadowSide:p[d.side],L.alphaMap=d.alphaMap,L.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,L.map=d.map,L.clipShadows=d.clipShadows,L.clippingPlanes=d.clippingPlanes,L.clipIntersection=d.clipIntersection,L.displacementMap=d.displacementMap,L.displacementScale=d.displacementScale,L.displacementBias=d.displacementBias,L.wireframeLinewidth=d.wireframeLinewidth,L.linewidth=d.linewidth,M.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let q=i.properties.get(L);q.light=M}return L}function A(E,d,M,U,L,B){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&B===ks)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let X=e.update(E),$=E.material;if(Array.isArray($)){let ie=X.groups;for(let H=0,re=ie.length;H<re;H++){let j=ie[H],ae=$[j.materialIndex];if(ae&&ae.visible){let Ae=C(E,ae,U,B);E.onBeforeShadow(i,E,d,M,X,Ae,j),i.renderBufferDirect(M,null,X,Ae,E,j),E.onAfterShadow(i,E,d,M,X,Ae,j)}}}else if($.visible){let ie=C(E,$,U,B);E.onBeforeShadow(i,E,d,M,X,ie,null),i.renderBufferDirect(M,null,X,ie,E,null),E.onAfterShadow(i,E,d,M,X,ie,null)}}let O=E.children;for(let X=0,$=O.length;X<$;X++)A(O[X],d,M,U,L,B)}function P(E){E.target.removeEventListener("dispose",P);for(let M in c){let U=c[M],L=E.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}}function bg(i,e){function t(){let R=!1,K=new Dt,te=null,ge=new Dt(0,0,0,0);return{setMask:function(pe){te!==pe&&!R&&(i.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){R=pe},setClear:function(pe,Ee,Xe,oe,Qe){Qe===!0&&(pe*=oe,Ee*=oe,Xe*=oe),K.set(pe,Ee,Xe,oe),ge.equals(K)===!1&&(i.clearColor(pe,Ee,Xe,oe),ge.copy(K))},reset:function(){R=!1,te=null,ge.set(-1,0,0,0)}}}function n(){let R=!1,K=!1,te=null,ge=null,pe=null;return{setReversed:function(Ee){if(K!==Ee){let Xe=e.get("EXT_clip_control");Ee?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),K=Ee;let oe=pe;pe=null,this.setClear(oe)}},getReversed:function(){return K},setTest:function(Ee){Ee?me(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(Ee){te!==Ee&&!R&&(i.depthMask(Ee),te=Ee)},setFunc:function(Ee){if(K&&(Ee=Xh[Ee]),ge!==Ee){switch(Ee){case Ma:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ee}},setLocked:function(Ee){R=Ee},setClear:function(Ee){pe!==Ee&&(pe=Ee,K&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){R=!1,te=null,ge=null,pe=null,K=!1}}}function s(){let R=!1,K=null,te=null,ge=null,pe=null,Ee=null,Xe=null,oe=null,Qe=null;return{setTest:function(Be){R||(Be?me(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Be){K!==Be&&!R&&(i.stencilMask(Be),K=Be)},setFunc:function(Be,be,tt){(te!==Be||ge!==be||pe!==tt)&&(i.stencilFunc(Be,be,tt),te=Be,ge=be,pe=tt)},setOp:function(Be,be,tt){(Ee!==Be||Xe!==be||oe!==tt)&&(i.stencilOp(Be,be,tt),Ee=Be,Xe=be,oe=tt)},setLocked:function(Be){R=Be},setClear:function(Be){Qe!==Be&&(i.clearStencil(Be),Qe=Be)},reset:function(){R=!1,K=null,te=null,ge=null,pe=null,Ee=null,Xe=null,oe=null,Qe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},p={},u={},g=new WeakMap,_=[],b=null,m=!1,f=null,w=null,C=null,A=null,P=null,E=null,d=null,M=new et(0,0,0),U=0,L=!1,B=null,q=null,O=null,X=null,$=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,re=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=re>=1):j.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=re>=2);let ae=null,Ae={},Ce=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),J=new Dt().fromArray(Ce),we=new Dt().fromArray(it);function k(R,K,te,ge){let pe=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(R,Ee),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<te;Xe++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(K+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return Ee}let _e={};_e[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(Is),mt(!1),tn(Il),me(i.CULL_FACE),St(wi);function me(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Oe(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function pt(R,K){return R===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[R]===K?!1:(i.bindFramebuffer(R,K),u[R]=K,!0)}function De(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),u[R]||null}function Ke(R,K){let te=_,ge=!1;if(R){te=g.get(K),te===void 0&&(te=[],g.set(K,te));let pe=R.textures;if(te.length!==pe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Xe=pe.length;Ee<Xe;Ee++)te[Ee]=i.COLOR_ATTACHMENT0+Ee;te.length=pe.length,ge=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ge=!0);ge&&i.drawBuffers(te)}function lt(R){return b!==R?(i.useProgram(R),b=R,!0):!1}let Ve={[as]:i.FUNC_ADD,[dh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};Ve[mh]=i.MIN,Ve[gh]=i.MAX;let Pt={[_h]:i.ZERO,[xh]:i.ONE,[vh]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[wh]:i.SRC_ALPHA_SATURATE,[Sh]:i.DST_COLOR,[bh]:i.DST_ALPHA,[yh]:i.ONE_MINUS_SRC_COLOR,[Ul]:i.ONE_MINUS_SRC_ALPHA,[Th]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[Eh]:i.CONSTANT_COLOR,[Ah]:i.ONE_MINUS_CONSTANT_COLOR,[Rh]:i.CONSTANT_ALPHA,[Ch]:i.ONE_MINUS_CONSTANT_ALPHA};function St(R,K,te,ge,pe,Ee,Xe,oe,Qe,Be){if(R===wi){m===!0&&(Oe(i.BLEND),m=!1);return}if(m===!1&&(me(i.BLEND),m=!0),R!==fh){if(R!==f||Be!==L){if((w!==as||P!==as)&&(i.blendEquation(i.FUNC_ADD),w=as,P=as),Be)switch(R){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",R);break}else switch(R){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",R);break}C=null,A=null,E=null,d=null,M.set(0,0,0),U=0,f=R,L=Be}return}pe=pe||K,Ee=Ee||te,Xe=Xe||ge,(K!==w||pe!==P)&&(i.blendEquationSeparate(Ve[K],Ve[pe]),w=K,P=pe),(te!==C||ge!==A||Ee!==E||Xe!==d)&&(i.blendFuncSeparate(Pt[te],Pt[ge],Pt[Ee],Pt[Xe]),C=te,A=ge,E=Ee,d=Xe),(oe.equals(M)===!1||Qe!==U)&&(i.blendColor(oe.r,oe.g,oe.b,Qe),M.copy(oe),U=Qe),f=R,L=!1}function Nt(R,K){R.side===zn?Oe(i.CULL_FACE):me(i.CULL_FACE);let te=R.side===gn;K&&(te=!te),mt(te),R.blending===Gs&&R.transparent===!1?St(wi):St(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ge=R.stencilWrite;o.setTest(ge),ge&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Jt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(R){B!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),B=R)}function tn(R){R!==ch?(me(i.CULL_FACE),R!==q&&(R===Il?i.cullFace(i.BACK):R===hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),q=R}function Ut(R){R!==O&&(H&&i.lineWidth(R),O=R)}function Jt(R,K,te){R?(me(i.POLYGON_OFFSET_FILL),(X!==K||$!==te)&&(X=K,$=te,a.getReversed()&&(K=-K,te=-te),i.polygonOffset(K,te))):Oe(i.POLYGON_OFFSET_FILL)}function Kt(R){R?me(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function cn(R){R===void 0&&(R=i.TEXTURE0+ie-1),ae!==R&&(i.activeTexture(R),ae=R)}function N(R,K,te){te===void 0&&(ae===null?te=i.TEXTURE0+ie-1:te=ae);let ge=Ae[te];ge===void 0&&(ge={type:void 0,texture:void 0},Ae[te]=ge),(ge.type!==R||ge.texture!==K)&&(ae!==te&&(i.activeTexture(te),ae=te),i.bindTexture(R,K||_e[R]),ge.type=R,ge.texture=K)}function xn(){let R=Ae[ae];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function vt(){try{i.compressedTexImage2D(...arguments)}catch(R){Ze("WebGLState:",R)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(R){Ze("WebGLState:",R)}}function Me(){try{i.texSubImage2D(...arguments)}catch(R){Ze("WebGLState:",R)}}function Ft(){try{i.texSubImage3D(...arguments)}catch(R){Ze("WebGLState:",R)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ze("WebGLState:",R)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ze("WebGLState:",R)}}function S(){try{i.texStorage2D(...arguments)}catch(R){Ze("WebGLState:",R)}}function x(){try{i.texStorage3D(...arguments)}catch(R){Ze("WebGLState:",R)}}function T(){try{i.texImage2D(...arguments)}catch(R){Ze("WebGLState:",R)}}function he(){try{i.texImage3D(...arguments)}catch(R){Ze("WebGLState:",R)}}function ne(R){return p[R]!==void 0?p[R]:i.getParameter(R)}function xe(R,K){p[R]!==K&&(i.pixelStorei(R,K),p[R]=K)}function ye(R){J.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function ee(R){we.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),we.copy(R))}function Q(R,K){let te=c.get(K);te===void 0&&(te=new WeakMap,c.set(K,te));let ge=te.get(R);ge===void 0&&(ge=i.getUniformBlockIndex(K,R.name),i.uniformBlockBinding(K,ge,ge),te.set(R,ge))}function ve(R,K,te){let pe=c.get(K).get(R);l[pe]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,te),l[pe]=te)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},ae=null,Ae={},u={},l={},g=new WeakMap,_=[],b=null,m=!1,f=null,w=null,C=null,A=null,P=null,E=null,d=null,M=new et(0,0,0),U=0,L=!1,B=null,q=null,O=null,X=null,$=null,J.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Oe,bindFramebuffer:pt,getBoundFramebuffer:De,drawBuffers:Ke,useProgram:lt,setBlending:St,setMaterial:Nt,setFlipSided:mt,setCullFace:tn,setLineWidth:Ut,setPolygonOffset:Jt,setScissorTest:Kt,activeTexture:cn,bindTexture:N,unbindTexture:xn,compressedTexImage2D:vt,compressedTexImage3D:Rt,texImage2D:T,texImage3D:he,pixelStorei:xe,getParameter:ne,updateUBOMapping:Q,uniformBlockBinding:ve,texStorage2D:S,texStorage3D:x,texSubImage2D:Me,texSubImage3D:Ft,compressedTexSubImage2D:ke,compressedTexSubImage3D:$e,scissor:ye,viewport:ee,reset:Ie}}function Mg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,h=new WeakMap,p=new Set,u,g=new WeakMap,_=new Set,b=new FinalizationRegistry(S=>_.delete(S)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(S,x){return m?new OffscreenCanvas(S,x):fr("canvas")}function w(S,x,T){let he=1,ne=$e(S);if((ne.width>T||ne.height>T)&&(he=T/Math.max(ne.width,ne.height)),he<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let xe=Math.floor(he*ne.width),ye=Math.floor(he*ne.height);u===void 0&&(u=f(xe,ye));let ee=x?f(xe,ye):u;return ee.width=xe,ee.height=ye,ee.getContext("2d").drawImage(S,0,0,xe,ye),Je("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+xe+"x"+ye+")."),ee}else return"data"in S&&Je("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),S;return S}function C(S){return S.type===Gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function A(S){i.generateMipmap(S)}function P(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(S,x,T,he,ne,xe=!1){if(S!==null){if(i[S]!==void 0)return i[S];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ye;he&&(ye=e.get("EXT_texture_norm16"),ye||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=x;if(x===i.RED&&(T===i.FLOAT&&(ee=i.R32F),T===i.HALF_FLOAT&&(ee=i.R16F),T===i.UNSIGNED_BYTE&&(ee=i.R8),T===i.UNSIGNED_SHORT&&ye&&(ee=ye.R16_EXT),T===i.SHORT&&ye&&(ee=ye.R16_SNORM_EXT)),x===i.RED_INTEGER&&(T===i.UNSIGNED_BYTE&&(ee=i.R8UI),T===i.UNSIGNED_SHORT&&(ee=i.R16UI),T===i.UNSIGNED_INT&&(ee=i.R32UI),T===i.BYTE&&(ee=i.R8I),T===i.SHORT&&(ee=i.R16I),T===i.INT&&(ee=i.R32I)),x===i.RG&&(T===i.FLOAT&&(ee=i.RG32F),T===i.HALF_FLOAT&&(ee=i.RG16F),T===i.UNSIGNED_BYTE&&(ee=i.RG8),T===i.UNSIGNED_SHORT&&ye&&(ee=ye.RG16_EXT),T===i.SHORT&&ye&&(ee=ye.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(T===i.UNSIGNED_BYTE&&(ee=i.RG8UI),T===i.UNSIGNED_SHORT&&(ee=i.RG16UI),T===i.UNSIGNED_INT&&(ee=i.RG32UI),T===i.BYTE&&(ee=i.RG8I),T===i.SHORT&&(ee=i.RG16I),T===i.INT&&(ee=i.RG32I)),x===i.RGB_INTEGER&&(T===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),T===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),T===i.UNSIGNED_INT&&(ee=i.RGB32UI),T===i.BYTE&&(ee=i.RGB8I),T===i.SHORT&&(ee=i.RGB16I),T===i.INT&&(ee=i.RGB32I)),x===i.RGBA_INTEGER&&(T===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),T===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),T===i.UNSIGNED_INT&&(ee=i.RGBA32UI),T===i.BYTE&&(ee=i.RGBA8I),T===i.SHORT&&(ee=i.RGBA16I),T===i.INT&&(ee=i.RGBA32I)),x===i.RGB&&(T===i.UNSIGNED_SHORT&&ye&&(ee=ye.RGB16_EXT),T===i.SHORT&&ye&&(ee=ye.RGB16_SNORM_EXT),T===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),T===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),x===i.RGBA){let Q=xe?hr:ft.getTransfer(ne);T===i.FLOAT&&(ee=i.RGBA32F),T===i.HALF_FLOAT&&(ee=i.RGBA16F),T===i.UNSIGNED_BYTE&&(ee=Q===wt?i.SRGB8_ALPHA8:i.RGBA8),T===i.UNSIGNED_SHORT&&ye&&(ee=ye.RGBA16_EXT),T===i.SHORT&&ye&&(ee=ye.RGBA16_SNORM_EXT),T===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),T===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function d(S,x){let T;return S?x===null||x===Kn||x===os?T=i.DEPTH24_STENCIL8:x===Gn?T=i.DEPTH32F_STENCIL8:x===Vs&&(T=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Kn||x===os?T=i.DEPTH_COMPONENT24:x===Gn?T=i.DEPTH_COMPONENT32F:x===Vs&&(T=i.DEPTH_COMPONENT16),T}function M(S,x){return C(S)===!0||S.isFramebufferTexture&&S.minFilter!==Bt&&S.minFilter!==sn?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function U(S){let x=new WeakRef(S);n.get(S).__ref=x,_.add(x),b.register(S,x,x)}function L(S){let x=n.get(S).__ref;x!==void 0&&(_.delete(x),b.unregister(x))}function B(S){O(S.target)}function q(S){X(S.target)}function O(S){S.removeEventListener("dispose",B),L(S),ie(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&p.delete(S)}function X(S){S.removeEventListener("dispose",q),L(S),re(S)}function $(){for(let S of _){let x=S.deref();x!==void 0&&(x.isRenderTarget===!0?X(x):O(x))}_.clear(),p.clear()}function ie(S){let x=n.get(S);if(x.__webglInit===void 0)return;let T=S.source,he=g.get(T);if(he){let ne=he[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&H(S),Object.keys(he).length===0&&g.delete(T)}n.remove(S)}function H(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let T=S.source,he=g.get(T);delete he[x.__cacheKey],a.memory.textures--}function re(S){let x=n.get(S);x.__depthDisposeCallback&&x.__depthDisposeCallback();let T=S.depthTexture;if(T&&T.renderTarget===S&&O(T),S.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(x.__webglFramebuffer[ne]))for(let xe=0;xe<x.__webglFramebuffer[ne].length;xe++)i.deleteFramebuffer(x.__webglFramebuffer[ne][xe]);else i.deleteFramebuffer(x.__webglFramebuffer[ne]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ne])}else{if(Array.isArray(x.__webglFramebuffer))for(let ne=0;ne<x.__webglFramebuffer.length;ne++)i.deleteFramebuffer(x.__webglFramebuffer[ne]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ne=0;ne<x.__webglColorRenderbuffer.length;ne++)x.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ne]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let he=S.textures;for(let ne=0,xe=he.length;ne<xe;ne++){let ye=n.get(he[ne]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(he[ne])}n.remove(S)}let j=0;function ae(){j=0}function Ae(){return j}function Ce(S){j=S}function it(){let S=j;return S>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,S}function J(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.mipmapsAutoUpdate),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function we(S,x){let T=n.get(S);if(S.isVideoTexture&&Ft(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&T.__version!==S.version){let he=S.image;if(he===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{St(T,S,x);return}}else S.isExternalTexture&&(T.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,T.__webglTexture,i.TEXTURE0+x)}function k(S,x){let T=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&T.__version!==S.version){St(T,S,x);return}else S.isExternalTexture&&(T.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,T.__webglTexture,i.TEXTURE0+x)}function _e(S,x){let T=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&T.__version!==S.version){St(T,S,x);return}t.bindTexture(i.TEXTURE_3D,T.__webglTexture,i.TEXTURE0+x)}function me(S,x){let T=n.get(S);if(S.version>0&&T.__version!==S.version){Nt(T,S,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+x)}let Oe={[ns]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},pt={[Bt]:i.NEAREST,[Ka]:i.NEAREST_MIPMAP_NEAREST,[Xl]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Lh]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},De={[Fh]:i.NEVER,[nc]:i.ALWAYS,[Oh]:i.LESS,[ec]:i.LEQUAL,[Bh]:i.EQUAL,[tc]:i.GEQUAL,[zh]:i.GREATER,[kh]:i.NOTEQUAL};function Ke(S,x){let T=x.magFilter,he=x.minFilter;if(x.type===Gn&&x.format!==li&&x.format!==ui&&e.has("OES_texture_float_linear")===!1&&((T!==Bt||he!==Bt&&he!==Ka)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),T=Bt,he=he!==Bt&&he!==sn&&x.mipmaps.length>0?Ka:Bt),i.texParameteri(S,i.TEXTURE_WRAP_S,Oe[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Oe[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Oe[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,pt[T]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,pt[he]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,De[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Bt||x.minFilter!==Xl&&x.minFilter!==Jn||x.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function lt(S,x){let T=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",B),U(x));let he=x.source,ne=g.get(he);ne===void 0&&(ne={},g.set(he,ne));let xe=J(x);if(xe!==S.__cacheKey){ne[xe]===void 0&&(ne[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,T=!0),ne[xe].usedTimes++;let ye=ne[S.__cacheKey];ye!==void 0&&(ne[S.__cacheKey].usedTimes--,ye.usedTimes===0&&H(x)),S.__cacheKey=xe,S.__webglTexture=ne[xe].texture}return T}function Ve(S,x,T){return Math.floor(Math.floor(S/T)/x)}function Pt(S,x,T,he){let xe=S.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,T,he,x.data);else{xe.sort((Ie,R)=>Ie.start-R.start);let ye=0;for(let Ie=1;Ie<xe.length;Ie++){let R=xe[ye],K=xe[Ie],te=R.start+R.count,ge=Ve(K.start,x.width,4),pe=Ve(R.start,x.width,4);K.start<=te+1&&ge===pe&&Ve(K.start+K.count-1,x.width,4)===ge?R.count=Math.max(R.count,K.start+K.count-R.start):(++ye,xe[ye]=K)}xe.length=ye+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ie=0,R=xe.length;Ie<R;Ie++){let K=xe[Ie],te=Math.floor(K.start/4),ge=Math.ceil(K.count/4),pe=te%x.width,Ee=Math.floor(te/x.width),Xe=ge,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,pe,Ee,Xe,oe,T,he,x.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function St(S,x,T){let he=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(he=i.TEXTURE_3D);let ne=lt(S,x),xe=x.source;t.bindTexture(he,S.__webglTexture,i.TEXTURE0+T);let ye=n.get(xe);if(xe.version!==ye.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+T),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let oe=ft.getPrimaries(ft.workingColorSpace),Qe=x.colorSpace===Ai?null:ft.getPrimaries(x.colorSpace),Be=x.colorSpace===Ai||oe===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=w(x.image,!1,s.maxTextureSize);Q=ke(x,Q);let ve=r.convert(x.format,x.colorSpace),Ie=r.convert(x.type),R=E(x.internalFormat,ve,Ie,x.normalized,x.colorSpace,x.isVideoTexture);Ke(he,x);let K,te=x.mipmaps,ge=x.isVideoTexture!==!0,pe=ye.__version===void 0||ne===!0,Ee=xe.dataReady,Xe=M(x,Q);if(x.isDepthTexture)R=d(x.format===ui,x.type),pe&&(ge?t.texStorage2D(i.TEXTURE_2D,1,R,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,R,Q.width,Q.height,0,ve,Ie,null));else if(x.isDataTexture)if(te.length>0){ge&&pe&&t.texStorage2D(i.TEXTURE_2D,Xe,R,te[0].width,te[0].height);for(let oe=0,Qe=te.length;oe<Qe;oe++)K=te[oe],ge?Ee&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,ve,Ie,K.data):t.texImage2D(i.TEXTURE_2D,oe,R,K.width,K.height,0,ve,Ie,K.data);x.generateMipmaps=!1}else ge?(pe&&t.texStorage2D(i.TEXTURE_2D,Xe,R,Q.width,Q.height),Ee&&Pt(x,Q,ve,Ie)):t.texImage2D(i.TEXTURE_2D,0,R,Q.width,Q.height,0,ve,Ie,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ge&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,R,te[0].width,te[0].height,Q.depth);for(let oe=0,Qe=te.length;oe<Qe;oe++)if(K=te[oe],x.format!==jn)if(ve!==null)if(ge){if(Ee)if(x.layerUpdates.size>0){let Be=cc(K.width,K.height,x.format,x.type);for(let be of x.layerUpdates){let tt=K.data.subarray(be*Be/K.data.BYTES_PER_ELEMENT,(be+1)*Be/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,be,K.width,K.height,1,ve,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,Q.depth,ve,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,R,K.width,K.height,Q.depth,0,K.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,Q.depth,ve,Ie,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,R,K.width,K.height,Q.depth,0,ve,Ie,K.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ge&&pe&&t.texStorage2D(i.TEXTURE_2D,Xe,R,te[0].width,te[0].height);for(let oe=0,Qe=te.length;oe<Qe;oe++)K=te[oe],x.format!==jn?ve!==null?ge?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,ve,K.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,R,K.width,K.height,0,K.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ee&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,ve,Ie,K.data):t.texImage2D(i.TEXTURE_2D,oe,R,K.width,K.height,0,ve,Ie,K.data)}else if(x.isDataArrayTexture)if(ge){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,R,Q.width,Q.height,Q.depth),Ee)if(x.layerUpdates.size>0){let oe=cc(Q.width,Q.height,x.format,x.type);for(let Qe of x.layerUpdates){let Be=Q.data.subarray(Qe*oe/Q.data.BYTES_PER_ELEMENT,(Qe+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,Q.width,Q.height,1,ve,Ie,Be)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ve,Ie,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,R,Q.width,Q.height,Q.depth,0,ve,Ie,Q.data);else if(x.isData3DTexture)ge?(pe&&t.texStorage3D(i.TEXTURE_3D,Xe,R,Q.width,Q.height,Q.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ve,Ie,Q.data)):t.texImage3D(i.TEXTURE_3D,0,R,Q.width,Q.height,Q.depth,0,ve,Ie,Q.data);else if(x.isFramebufferTexture){if(pe)if(ge)t.texStorage2D(i.TEXTURE_2D,Xe,R,Q.width,Q.height);else{let oe=Q.width,Qe=Q.height;for(let Be=0;Be<Xe;Be++)t.texImage2D(i.TEXTURE_2D,Be,R,oe,Qe,0,ve,Ie,null),oe>>=1,Qe>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==oe){oe.appendChild(Q),p.add(x),oe.onpaint=tt=>{let yt=tt.changedElements;for(let vn of p)yt.includes(vn.image)&&(vn.needsUpdate=!0)},oe.requestPaint();return}let Qe;try{Qe=oe.getElementImageDefaultSize(Q)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;oe.requestPaint();return}let Be=Math.ceil(Qe.width),be=Math.ceil(Qe.height);if(Be===0||be===0)return;(pe||S.__width!==Be||S.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,be,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=Be,S.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Be,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(ge&&pe){let oe=$e(te[0]);t.texStorage2D(i.TEXTURE_2D,Xe,R,oe.width,oe.height)}for(let oe=0,Qe=te.length;oe<Qe;oe++)K=te[oe],ge?Ee&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ve,Ie,K):t.texImage2D(i.TEXTURE_2D,oe,R,ve,Ie,K);x.generateMipmaps=!1}else if(ge){if(pe){let oe=$e(Q);t.texStorage2D(i.TEXTURE_2D,Xe,R,oe.width,oe.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ie,Q)}else t.texImage2D(i.TEXTURE_2D,0,R,ve,Ie,Q);C(x)&&x.mipmapsAutoUpdate===!0&&A(he),ye.__version=xe.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Nt(S,x,T){if(x.image.length!==6)return;let he=lt(S,x),ne=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+T);let xe=n.get(ne);if(ne.version!==xe.__version||he===!0){t.activeTexture(i.TEXTURE0+T);let ye=ft.getPrimaries(ft.workingColorSpace),ee=x.colorSpace===Ai?null:ft.getPrimaries(x.colorSpace),Q=x.colorSpace===Ai||ye===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ve=x.isCompressedTexture||x.image[0].isCompressedTexture,Ie=x.image[0]&&x.image[0].isDataTexture,R=[];for(let be=0;be<6;be++)!ve&&!Ie?R[be]=w(x.image[be],!0,s.maxCubemapSize):R[be]=Ie?x.image[be].image:x.image[be],R[be]=ke(x,R[be]);let K=R[0],te=r.convert(x.format,x.colorSpace),ge=r.convert(x.type),pe=E(x.internalFormat,te,ge,x.normalized,x.colorSpace),Ee=x.isVideoTexture!==!0,Xe=xe.__version===void 0||he===!0,oe=ne.dataReady,Qe=M(x,K);Ke(i.TEXTURE_CUBE_MAP,x);let Be;if(x.isDepthTexture){if(pe=d(x.format===ui,x.type),Xe)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,K.width,K.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,K.width,K.height,0,te,ge,null)}else if(ve){Ee&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,pe,K.width,K.height);for(let be=0;be<6;be++){Be=R[be].mipmaps;for(let tt=0;tt<Be.length;tt++){let yt=Be[tt];x.format!==jn?te!==null?Ee?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,0,0,yt.width,yt.height,te,yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,pe,yt.width,yt.height,0,yt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,0,0,yt.width,yt.height,te,ge,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,pe,yt.width,yt.height,0,te,ge,yt.data)}}}else{if(Be=x.mipmaps,Ee&&Xe){Be.length>0&&Qe++;let be=$e(R[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,pe,be.width,be.height)}for(let be=0;be<6;be++)if(Ie){Ee?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,R[be].width,R[be].height,te,ge,R[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,R[be].width,R[be].height,0,te,ge,R[be].data);for(let tt=0;tt<Be.length;tt++){let vn=Be[tt].image[be].image;Ee?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,0,0,vn.width,vn.height,te,ge,vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,pe,vn.width,vn.height,0,te,ge,vn.data)}}else{Ee?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,te,ge,R[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,te,ge,R[be]);for(let tt=0;tt<Be.length;tt++){let yt=Be[tt];Ee?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,0,0,te,ge,yt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,pe,te,ge,yt.image[be])}}}C(x)&&x.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),xe.__version=ne.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function mt(S,x,T,he,ne,xe){let ye=r.convert(T.format,T.colorSpace),ee=r.convert(T.type),Q=E(T.internalFormat,ye,ee,T.normalized,T.colorSpace),ve=n.get(x),Ie=n.get(T);if(Ie.__renderTarget=x,!ve.__hasExternalTextures){let R=Math.max(1,x.width>>xe),K=Math.max(1,x.height>>xe);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,xe,Q,R,K,x.depth,0,ye,ee,null):t.texImage2D(ne,xe,Q,R,K,0,ye,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),Me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ne,Ie.__webglTexture,0,Rt(x)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ne,Ie.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(S,x,T){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let he=x.depthTexture,ne=he&&he.isDepthTexture?he.type:null,xe=d(x.stencilBuffer,ne),ye=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(x),xe,x.width,x.height):T?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(x),xe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,xe,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,S)}else{let he=x.textures;for(let ne=0;ne<he.length;ne++){let xe=he[ne],ye=r.convert(xe.format,xe.colorSpace),ee=r.convert(xe.type),Q=E(xe.internalFormat,ye,ee,xe.normalized,xe.colorSpace);Me(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(x),Q,x.width,x.height):T?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(x),Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(S,x,T){let he=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(x.depthTexture);ne.__renderTarget=x;let xe=he?x.depthTexture.image[0]:x.depthTexture.image;(!ne.__webglTexture||xe.width!==x.width||xe.height!==x.height)&&(xe.width=x.width,xe.height=x.height,x.depthTexture.needsUpdate=!0),he?me(x.depthTexture,0):we(x.depthTexture,0);let ye=ne.__webglTexture,ee=Rt(x),Q=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+T:i.TEXTURE_2D,ve=x.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===li)Me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,Q,ye,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,Q,ye,0);else if(x.depthTexture.format===ui)Me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,Q,ye,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,Q,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(S){let x=n.get(S),T=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let he=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),he){let ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,he.removeEventListener("dispose",ne)};he.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=he}if(S.depthTexture&&!x.__autoAllocateDepthBuffer)if(T)for(let he=0;he<6;he++)Ut(x.__webglFramebuffer[he],S,he);else S.texture.mipmaps.length>0?Ut(x.__webglFramebuffer[0],S,0):Ut(x.__webglFramebuffer,S,0);else if(T){x.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[he]),x.__webglDepthbuffer[he]===void 0)x.__webglDepthbuffer[he]=i.createRenderbuffer(),tn(x.__webglDepthbuffer[he],S,!1);else{let ne=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=x.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,xe)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),tn(x.__webglDepthbuffer,S,!1);else{let ne=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(S,x,T){let he=n.get(S);x!==void 0&&mt(he.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),T!==void 0&&Jt(S)}function cn(S){let x=S.texture,T=n.get(S),he=n.get(x);S.addEventListener("dispose",q),U(S);let ne=S.textures,xe=S.isWebGLCubeRenderTarget===!0,ye=ne.length>1;if(ye||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=x.version,a.memory.textures++),xe){T.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(x.mipmaps.length>0){T.__webglFramebuffer[ee]=[];for(let Q=0;Q<x.mipmaps.length;Q++)T.__webglFramebuffer[ee][Q]=i.createFramebuffer()}else T.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(x.mipmaps.length>0){T.__webglFramebuffer=[];for(let ee=0;ee<x.mipmaps.length;ee++)T.__webglFramebuffer[ee]=i.createFramebuffer()}else T.__webglFramebuffer=i.createFramebuffer();if(ye)for(let ee=0,Q=ne.length;ee<Q;ee++){let ve=n.get(ne[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&Me(S)===!1){T.__webglMultisampledFramebuffer=i.createFramebuffer(),T.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let Q=ne[ee];T.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,T.__webglColorRenderbuffer[ee]);let ve=r.convert(Q.format,Q.colorSpace),Ie=r.convert(Q.type),R=E(Q.internalFormat,ve,Ie,Q.normalized,Q.colorSpace,S.isXRRenderTarget===!0),K=Rt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,R,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,T.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(T.__webglDepthRenderbuffer=i.createRenderbuffer(),tn(T.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,x);for(let ee=0;ee<6;ee++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)mt(T.__webglFramebuffer[ee][Q],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Q);else mt(T.__webglFramebuffer[ee],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);C(x)?A(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ee=0,Q=ne.length;ee<Q;ee++){let ve=ne[ee],Ie=n.get(ve),R=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(R=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,Ie.__webglTexture),Ke(R,ve),mt(T.__webglFramebuffer,S,ve,i.COLOR_ATTACHMENT0+ee,R,0),C(ve)&&A(R)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ee=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,he.__webglTexture),Ke(ee,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)mt(T.__webglFramebuffer[Q],S,x,i.COLOR_ATTACHMENT0,ee,Q);else mt(T.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,ee,0);C(x)?A(ee):x.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&Jt(S)}function N(S){let x=S.textures;for(let T=0,he=x.length;T<he;T++){let ne=x[T];if(C(ne)&&ne.mipmapsAutoUpdate===!0){let xe=P(S),ye=n.get(ne).__webglTexture;t.bindTexture(xe,ye),A(xe),t.unbindTexture()}}}let xn=[];function vt(S){if(S.samples>0){if(Me(S)===!1){let x=S.textures,T=S.width,he=S.height,ne=i.COLOR_BUFFER_BIT,xe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(S),ee=x.length>1;if(ee)for(let ve=0;ve<x.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ve=0;ve<x.length;ve++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);let Ie=n.get(x[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,T,he,0,0,T,he,ne,i.NEAREST),l===!0&&(xn.length=0,xn.push(i.COLOR_ATTACHMENT0+ve),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&xn.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<x.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);let Ie=n.get(x[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Rt(S){return Math.min(s.maxSamples,S.samples)}function Me(S){let x=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ft(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function ke(S,x){let T=S.colorSpace,he=S.format,ne=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||T!==is&&T!==Ai&&(ft.getTransfer(T)===wt?(he!==jn||ne!==Ln)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",T)),x}function $e(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=ae,this.getTextureUnits=Ae,this.setTextureUnits=Ce,this.setTexture2D=we,this.setTexture2DArray=k,this.setTexture3D=_e,this.setTextureCube=me,this.rebindTextures=Kt,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Me,this.dispose=$}function Sg(i,e){function t(n,s=Ai){let r,a=ft.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ql)return i.BYTE;if(n===Yl)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Xt)return i.HALF_FLOAT;if(n===Jl)return i.ALPHA;if(n===Kl)return i.RGB;if(n===jn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===jl)return i.RED;if(n===to)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===Lr||n===Dr||n===Nr||n===Ur)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===Fr||n===po)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lo||n===co)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ho)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uo)return r.COMPRESSED_R11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hs||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===bo||n===Mo||n===So||n===To||n===wo||n===Eo||n===Ao)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hs)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Co||n===Po)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Io||n===Lo||n===Or||n===Do)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wg=`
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

}`,vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zt({vertexShader:Tg,fragmentShader:wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new Sr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yc=class extends ci{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,g=null,_=null,b=typeof XRWebGLBinding<"u",m=new vc,f={},w=t.getContextAttributes(),C=null,A=null,P=[],E=[],d=new We,M=null,U=null,L=new dn;L.viewport=new Dt;let B=new dn;B.viewport=new Dt;let q=[L,B],O=new Ja,X=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let we=P[J];return we===void 0&&(we=new Us,P[J]=we),we.getTargetRaySpace()},this.getControllerGrip=function(J){let we=P[J];return we===void 0&&(we=new Us,P[J]=we),we.getGripSpace()},this.getHand=function(J){let we=P[J];return we===void 0&&(we=new Us,P[J]=we),we.getHandSpace()};function ie(J){let we=E.indexOf(J.inputSource);if(we===-1)return;let k=P[we];k!==void 0&&(k.update(J.inputSource,J.frame,c||a),k.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",re);for(let J=0;J<P.length;J++){let we=E[J];we!==null&&(E[J]=null,P[J].disconnect(we))}X=null,$=null,m.reset();for(let J in f)delete f[J];if(e.setRenderTarget(C),g=null,u=null,p=null,s=null,A=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(d.width,d.height,!1),U!==null){let J=U.camera;J.fov=U.fov,J.zoom=U.zoom,J.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",H),s.addEventListener("inputsourceschange",re),w.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,_e=null,me=null;w.depth&&(me=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=w.stencil?ui:li,_e=w.stencil?os:Kn);let Oe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new Vt(u.textureWidth,u.textureHeight,{format:jn,type:Ln,depthTexture:new Ti(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let k={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,k),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new Vt(g.framebufferWidth,g.framebufferHeight,{format:jn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(J){for(let we=0;we<J.removed.length;we++){let k=J.removed[we],_e=E.indexOf(k);_e>=0&&(E[_e]=null,P[_e].disconnect(k))}for(let we=0;we<J.added.length;we++){let k=J.added[we],_e=E.indexOf(k);if(_e===-1){for(let Oe=0;Oe<P.length;Oe++)if(Oe>=E.length){E.push(k),_e=Oe;break}else if(E[Oe]===null){E[Oe]=k,_e=Oe;break}if(_e===-1)break}let me=P[_e];me&&me.connect(k)}}function j(J,we){we===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(we.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let we=J.near,k=J.far;m.texture!==null&&(m.depthNear>0&&(we=m.depthNear),m.depthFar>0&&(k=m.depthFar)),O.near=B.near=L.near=we,O.far=B.far=L.far=k,(X!==O.near||$!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),X=O.near,$=O.far),O.layers.mask=J.layers.mask|6,L.layers.mask=O.layers.mask&-5,B.layers.mask=O.layers.mask&-3;let _e=J.parent,me=O.cameras;j(O,_e);for(let Oe=0;Oe<me.length;Oe++)j(me[Oe],_e);O.projectionMatrix.copy(L.projectionMatrix),O.projectionMatrixInverse.copy(L.projectionMatrixInverse),U===null&&J.isPerspectiveCamera&&(U={camera:J,fov:J.fov,zoom:J.zoom}),ae(J,O,_e)};function ae(J,we,k){k===null?J.matrix.copy(we.matrixWorld):(J.matrix.copy(k.matrixWorld),J.matrix.invert(),J.matrix.multiply(we.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(we.projectionMatrix),J.projectionMatrixInverse.copy(we.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ia*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(J){return f[J]};let Ae=null;function Ce(J,we){if(h=we.getViewerPose(c||a),_=we,h!==null){let k=h.views;g!==null&&(e.setRenderTargetFramebuffer(A,g.framebuffer),e.setRenderTarget(A));let _e=!1;k.length!==O.cameras.length&&(O.cameras.length=0,_e=!0);for(let De=0;De<k.length;De++){let Ke=k[De],lt=null;if(g!==null)lt=g.getViewport(Ke);else{let Pt=p.getViewSubImage(u,Ke);lt=Pt.viewport,De===0&&(e.setRenderTargetTextures(A,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(A))}let Ve=q[De];Ve===void 0&&(Ve=new dn,Ve.layers.enable(De),Ve.viewport=new Dt,q[De]=Ve),Ve.matrix.fromArray(Ke.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ke.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(lt.x,lt.y,lt.width,lt.height),De===0&&(O.matrix.copy(Ve.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),_e===!0&&O.cameras.push(Ve)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=n.getBinding();let De=p.getDepthInformation(k[0]);De&&De.isValid&&De.texture&&m.init(De,s.renderState)}if(me&&me.includes("camera-access")&&b){e.state.unbindTexture(),p=n.getBinding();for(let De=0;De<k.length;De++){let Ke=k[De].camera;if(Ke){let lt=f[Ke];lt||(lt=new Mr,f[Ke]=lt);let Ve=p.getCameraImage(Ke);lt.sourceTexture=Ve}}}}for(let k=0;k<P.length;k++){let _e=E[k],me=P[k];_e!==null&&me!==void 0&&me.update(_e,we,c||a)}Ae&&Ae(J,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),_=null}let it=new gu;it.setAnimationLoop(Ce),this.setAnimationLoop=function(J){Ae=J},this.dispose=function(){}}},Eg=new Ct,Eu=new je;Eu.set(-1,0,0,0,1,0,0,0,1);function Ag(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ac(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,C,A){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),p(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&g(m,f,A)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,C):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===gn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===gn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),C=w.envMap,A=w.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(A)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Eu),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,C){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=C*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function g(m,f,w){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===gn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rg(i,e,t,n){let s={},r={};function a(w,C){let A=C.program;n.uniformBlockBinding(w,A,s[w.id])}function o(w,C){let A=s[w.id];A===void 0&&(_(w),A=l(w),s[w.id]=A,w.addEventListener("dispose",m));let P=C.program;n.updateUBOMapping(w,P);let E=e.render.frame;r[w.id]!==E&&(c(w),r[w.id]=E)}function l(w){let C=i.createBuffer(),A=w.__size,P=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(w){let C=s[w.id],A=w.uniforms,P=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let E=0,d=A.length;E<d;E++){let M=A[E];if(Array.isArray(M))for(let U=0,L=M.length;U<L;U++)h(M[U],E,U,P);else h(M,E,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,C,A,P){if(u(w,C,A,P)===!0){let E=w.__offset,d=w.value;if(Array.isArray(d)){let M=0;for(let U=0;U<d.length;U++){let L=d[U],B=b(L,!0);p(L,w.__data,M),M+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,w.__data)}}function p(w,C,A){typeof w=="number"||typeof w=="boolean"?C[A]=w:w.isMatrix3?(C[A]=w.elements[0],C[A+1]=w.elements[1],C[A+2]=w.elements[2],C[A+3]=0,C[A+4]=w.elements[3],C[A+5]=w.elements[4],C[A+6]=w.elements[5],C[A+7]=0,C[A+8]=w.elements[6],C[A+9]=w.elements[7],C[A+10]=w.elements[8],C[A+11]=0):ArrayBuffer.isView(w)?C.set(w.subarray(0,C.length-A),A):w.toArray(C,A)}function u(w,C,A,P){let E=w.value,d=C+"_"+A;if(Array.isArray(E)){P[d]===void 0&&(P[d]=[]);let M=P[d],U=!1;for(let L=0;L<E.length;L++)g(E[L],M,L)===!0&&(U=!0);return U}return g(E,P,d)}function g(w,C,A){if(C[A]===void 0)return typeof w=="number"||typeof w=="boolean"?C[A]=w:ArrayBuffer.isView(w)?C[A]=w.slice():C[A]=w.clone(),!0;{let P=C[A];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return C[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(P.equals(w)===!1)return P.copy(w),!0}}return!1}function _(w){let C=w.uniforms,A=0,P=16;for(let d=0,M=C.length;d<M;d++){let U=Array.isArray(C[d])?C[d]:[C[d]];for(let L=0,B=U.length;L<B;L++){let q=U[L],O=Array.isArray(q.value)?q.value:[q.value],X=Array.isArray(C[d])||Array.isArray(q.value),$=A;for(let H=0,re=O.length;H<re;H++){let j=O[H],ae=b(j,X),Ae=A%P,Ce=Ae%ae.boundary,it=Ae+Ce;A+=Ce,it!==0&&P-it<ae.storage&&(A+=P-it),H===0&&($=A),A+=ae.storage}let ie=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new ie((A-$)/Float32Array.BYTES_PER_ELEMENT),q.__offset=$}}let E=A%P;return E>0&&(A+=P-E),w.__size=A,w.__cache={},this}function b(w,C){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=16,A.storage=48):w.isMatrix4?(A.boundary=16,A.storage=64):w.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",w),C===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(w){let C=w.target;C.removeEventListener("dispose",m),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:f}}var Cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function Pg(){return fi===null&&(fi=new Bi(Cg,16,16,qi,Xt),fi.name="DFG_LUT",fi.minFilter=sn,fi.magFilter=sn,fi.wrapS=ai,fi.wrapT=ai,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var ko=class{constructor(e={}){let{canvas:t=Vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Ln}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=g,m=new Set([io,no,to]),f=new Set([Ln,Kn,Vs,os,Qa,eo]),w=new Uint32Array(4),C=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,E=null,d=[],M=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,B=!1,q=null,O=null,X=null,$=null;this._outputColorSpace=fn;let ie=0,H=0,re=null,j=-1,ae=null,Ae=new Dt,Ce=new Dt,it=null,J=new et(0),we=0,k=t.width,_e=t.height,me=1,Oe=null,pt=null,De=new Dt(0,0,k,_e),Ke=new Dt(0,0,k,_e),lt=!1,Ve=new rs,Pt=new Ua,St=!1,Nt=!1,mt=new Ct,tn=new V,Ut=new Dt,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function cn(){return re===null?me:1}let N=n;function xn(v,D){return t.getContext(v,D)}let vt,Rt,Me,Ft,ke,$e,S,x,T,he,ne,xe,ye,ee,Q,ve,Ie,R,K,te,ge,pe,Ee;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",be,!1),N===null){let D="webgl2";if(N=xn(D,v),N===null)throw xn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(v){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ze("WebGLRenderer: "+v.message),v}function Xe(){vt=new Gm(N),vt.init(),ge=new Sg(N,vt),Rt=new Pm(N,vt,e,ge),Me=new bg(N,vt),Rt.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),O=N.createFramebuffer(),X=N.createFramebuffer(),$=N.createFramebuffer(),Ft=new Wm(N),ke=new og,$e=new Mg(N,vt,Me,ke,Rt,ge,Ft),S=new km(L),x=new Hf(N),pe=new Rm(N,x),T=new Vm(N,x,Ft,pe),he=new qm(N,T,x,pe,Ft),R=new Xm(N,Rt,$e),Q=new Im(ke),ne=new ag(L,S,vt,Rt,pe,Q),xe=new Ag(L,ke),ye=new cg,ee=new mg(vt),Ie=new Am(L,S,Me,he,_,l),ve=new yg(L,he,Rt),Ee=new Rg(N,Ft,Rt,Me),K=new Cm(N,vt,Ft),te=new Hm(N,vt,Ft),Ft.programs=ne.programs,L.capabilities=Rt,L.extensions=vt,L.properties=ke,L.renderLists=ye,L.shadowMap=ve,L.state=Me,L.info=Ft}b!==Ln&&(U=new Zm(b,t.width,t.height,o,s,r));let oe=new yc(L,N);this.xr=oe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=vt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=vt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(v){v===void 0||v===me||(me=v,this.setSize(k,_e,!1))},this.getSize=function(v){return v.set(k,_e)},this.setSize=function(v,D,W=!0){if(oe.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}k=v,_e=D,t.width=Math.floor(v*me),t.height=Math.floor(D*me),W===!0&&(t.style.width=v+"px",t.style.height=D+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(k*me,_e*me).floor()},this.setDrawingBufferSize=function(v,D,W){k=v,_e=D,me=W,t.width=Math.floor(v*W),t.height=Math.floor(D*W),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,v,D)},this.setEffects=function(v){if(b===Ln){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Ae)},this.getViewport=function(v){return v.copy(De)},this.setViewport=function(v,D,W,z){v.isVector4?De.set(v.x,v.y,v.z,v.w):De.set(v,D,W,z),Me.viewport(Ae.copy(De).multiplyScalar(cn()).round())},this.getScissor=function(v){return v.copy(Ke)},this.setScissor=function(v,D,W,z){v.isVector4?Ke.set(v.x,v.y,v.z,v.w):Ke.set(v,D,W,z),Me.scissor(Ce.copy(Ke).multiplyScalar(cn()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(v){Me.setScissorTest(lt=v)},this.setOpaqueSort=function(v){Oe=v},this.setTransparentSort=function(v){pt=v},this.getClearColor=function(v){return v.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,W=!0){let z=0;if(v){let G=!1;if(re!==null){let Se=re.texture.format;G=m.has(Se)}if(G){let Se=re.texture.type,Ne=f.has(Se),Te=Ie.getClearColor(),le=Ie.getClearAlpha(),ze=Te.r,He=Te.g,nt=Te.b;Ne?(w[0]=ze,w[1]=He,w[2]=nt,w[3]=le,N.clearBufferuiv(N.COLOR,0,w)):(C[0]=ze,C[1]=He,C[2]=nt,C[3]=le,N.clearBufferiv(N.COLOR,0,C))}else z|=N.COLOR_BUFFER_BIT}D&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),q=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",be,!1),U!==null&&U.dispose(),Ie.dispose(),ye.dispose(),ee.dispose(),$e.dispose(),ke.dispose(),S.dispose(),he.dispose(),T.dispose(),pe.dispose(),Ee.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ds),oe.removeEventListener("sessionend",mi),bn.stop()};function Qe(v){v.preventDefault(),sc("WebGLRenderer: Context Lost."),B=!0}function Be(){sc("WebGLRenderer: Context Restored."),B=!1;let v=Ft.autoReset,D=ve.enabled,W=ve.autoUpdate,z=ve.needsUpdate,G=ve.type;Xe(),Ft.autoReset=v,ve.enabled=D,ve.autoUpdate=W,ve.needsUpdate=z,ve.type=G}function be(v){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function tt(v){let D=v.target;D.removeEventListener("dispose",tt),yt(D)}function yt(v){vn(v),ke.remove(v)}function vn(v){let D=ke.get(v).programs;D!==void 0&&(D.forEach(function(W){ne.releaseProgram(W)}),(v.isShaderMaterial||v.isNodeMaterial)&&ne.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,W,z,G,Se){D===null&&(D=Jt);let Ne=G.isMesh&&G.matrixWorld.determinantAffine()<0,Te=tr(v,D,W,z,G);Me.setMaterial(z,Ne);let le=W.index,ze=1;if(z.wireframe===!0){if(le=T.getWireframeAttribute(W),le===void 0)return;ze=2}let He=W.drawRange,nt=W.attributes.position,Fe=He.start*ze,rt=(He.start+He.count)*ze;Se!==null&&(Fe=Math.max(Fe,Se.start*ze),rt=Math.min(rt,(Se.start+Se.count)*ze)),le!==null?(Fe=Math.max(Fe,0),rt=Math.min(rt,le.count)):nt!=null&&(Fe=Math.max(Fe,0),rt=Math.min(rt,nt.count));let It=rt-Fe;if(It<0||It===1/0)return;pe.setup(G,z,Te,W,le);let _t,Et=K;if(le!==null&&(_t=x.get(le),Et=te,Et.setIndex(_t)),G.isMesh)z.wireframe===!0?(Me.setLineWidth(z.wireframeLinewidth*cn()),Et.setMode(N.LINES)):Et.setMode(N.TRIANGLES);else if(G.isLine){let Ot=z.linewidth;Ot===void 0&&(Ot=1),Me.setLineWidth(Ot*cn()),G.isLineSegments?Et.setMode(N.LINES):G.isLineLoop?Et.setMode(N.LINE_LOOP):Et.setMode(N.LINE_STRIP)}else G.isPoints?Et.setMode(N.POINTS):G.isSprite&&Et.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Et.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ot=G._multiDrawStarts,Ue=G._multiDrawCounts,nn=G._multiDrawCount,ot=le?x.get(le).bytesPerElement:1,xt=ke.get(z).currentProgram.getUniforms();for(let Zt=0;Zt<nn;Zt++)xt.setValue(N,"_gl_DrawID",Zt),Et.render(Ot[Zt]/ot,Ue[Zt])}else if(G.isInstancedMesh)Et.renderInstances(Fe,It,G.count);else if(W.isInstancedBufferGeometry){let Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ue=Math.min(W.instanceCount,Ot);Et.renderInstances(Fe,It,Ue)}else Et.render(Fe,It)};function Rn(v,D,W,z){q!==null&&v.isNodeMaterial&&q.setObject(z,v),St===!0&&Q.setState(v,W,!1),v.transparent===!0&&v.side===zn&&v.forceSinglePass===!1?(v.side=gn,v.needsUpdate=!0,Yt(v,D,z),v.side=Hi,v.needsUpdate=!0,Yt(v,D,z),v.side=zn):Yt(v,D,z)}this.compile=function(v,D,W=null){W===null&&(W=v),q!==null&&q.renderStart(v,D,W),E=ee.get(W),E.init(D),M.push(E),W.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),v!==W&&v.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),q!==null&&q.updateLights(E.state.lightsArray),Nt=this.localClippingEnabled,St=Q.init(this.clippingPlanes,Nt),St===!0&&Q.setGlobalState(this.clippingPlanes,D),q!==null&&ve.render(E.state.shadowsArray,W,D);let z=new Set;return v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Se=G.material;if(Se)if(Array.isArray(Se))for(let Ne=0;Ne<Se.length;Ne++){let Te=Se[Ne];Rn(Te,W,D,G),z.add(Te)}else Rn(Se,W,D,G),z.add(Se)}),E=M.pop(),q!==null&&q.renderEnd(),z},this.compileAsync=function(v,D,W=null){let z=this.compile(v,D,W);return new Promise(G=>{function Se(){if(z.forEach(function(Ne){let le=ke.get(Ne).currentProgram;(le===void 0||le.isReady())&&z.delete(Ne)}),z.size===0){G(v);return}setTimeout(Se,10)}vt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let yn=null;function Ko(v){yn&&yn(v)}function ds(){bn.stop()}function mi(){bn.start()}let bn=new gu;bn.setAnimationLoop(Ko),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(v){yn=v,oe.setAnimationLoop(v),v===null?bn.stop():bn.start()},oe.addEventListener("sessionstart",ds),oe.addEventListener("sessionend",mi),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;q!==null&&q.renderStart(v,D);let W=oe.enabled===!0&&oe.isPresenting===!0,z=U!==null&&(re===null||W)&&U.begin(L,re);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(D),D=oe.getCamera()),v.isScene===!0&&v.onBeforeRender(L,v,D,re),E=ee.get(v,M.length),E.init(D),E.state.textureUnits=$e.getTextureUnits(),M.push(E),mt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Pt.setFromArrayCamera(D):Ve.setFromProjectionMatrix(mt,Bn,D.reversedDepth),Nt=this.localClippingEnabled,St=Q.init(this.clippingPlanes,Nt),P=ye.get(v,d.length),P.init(),d.push(P),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ne=L.xr.getDepthSensingMesh();Ne!==null&&ei(Ne,D,-1/0,L.sortObjects)}ei(v,D,0,L.sortObjects),P.finish(),q!==null&&q.updateLights(E.state.lightsArray),L.sortObjects===!0&&P.sort(Oe,pt),Kt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Kt&&Ie.addToRenderList(P,v),this.info.autoReset===!0&&this.info.reset(),St===!0&&Q.beginShadows();let G=E.state.shadowsArray;if(ve.render(G,v,D),St===!0&&Q.endShadows(),(z&&U.hasRenderPass())===!1){let Ne=P.opaque,Te=P.transmissive;if(E.setupLights(),D.isArrayCamera){let le=D.cameras;if(Te.length>0)for(let ze=0,He=le.length;ze<He;ze++){let nt=le[ze];gi(Ne,Te,v,nt)}Kt&&Ie.render(v);for(let ze=0,He=le.length;ze<He;ze++){let nt=le[ze];ps(P,v,nt,nt.viewport)}}else Te.length>0&&gi(Ne,Te,v,D),Kt&&Ie.render(v),ps(P,v,D)}re!==null&&H===0&&($e.updateMultisampleRenderTarget(re),$e.updateRenderTargetMipmap(re)),z&&U.end(L),v.isScene===!0&&v.onAfterRender(L,v,D),pe.resetDefaultState(),j=-1,ae=null,M.pop(),M.length>0?(E=M[M.length-1],$e.setTextureUnits(E.state.textureUnits),St===!0&&Q.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,d.pop(),d.length>0?P=d[d.length-1]:P=null,q!==null&&q.renderEnd()};function ei(v,D,W,z){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let Ne=D.isArrayCamera?Pt:Ve;if(!v.frustumCulled||v.intersectsFrustum(Ne)){z&&Ut.setFromMatrixPosition(v.matrixWorld).applyMatrix4(mt);let Te=he.update(v),le=v.material;le.visible&&P.push(v,Te,le,W,Ut.z,null,D)}}else if(v.isMesh||v.isLine||v.isPoints){let Ne=D.isArrayCamera?Pt:Ve;if(!v.frustumCulled||v.intersectsFrustum(Ne)){let Te=he.update(v),le=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ut.copy(v.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ut.copy(Te.boundingSphere.center)),Ut.applyMatrix4(v.matrixWorld).applyMatrix4(mt)),Array.isArray(le)){let ze=Te.groups;for(let He=0,nt=ze.length;He<nt;He++){let Fe=ze[He],rt=le[Fe.materialIndex];rt&&rt.visible&&P.push(v,Te,rt,W,Ut.z,Fe,D)}}else le.visible&&P.push(v,Te,le,W,Ut.z,null,D)}}}let Se=v.children;for(let Ne=0,Te=Se.length;Ne<Te;Ne++)ei(Se[Ne],D,W,z)}function ps(v,D,W,z){let{opaque:G,transmissive:Se,transparent:Ne}=v;E.setupLightsView(W),St===!0&&Q.setGlobalState(L.clippingPlanes,W),z&&Me.viewport(Ae.copy(z)),G.length>0&&ms(G,D,W),Se.length>0&&ms(Se,D,W),Ne.length>0&&ms(Ne,D,W),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function gi(v,D,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Fe=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new Vt(1,1,{generateMipmaps:!0,type:Fe?Xt:Ln,minFilter:Jn,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Se=E.state.transmissionRenderTarget[z.id],Ne=z.viewport||Ae;Se.setSize(Ne.z*L.transmissionResolutionScale,Ne.w*L.transmissionResolutionScale);let Te=L.getRenderTarget(),le=L.getActiveCubeFace(),ze=L.getActiveMipmapLevel();L.setRenderTarget(Se),L.getClearColor(J),we=L.getClearAlpha(),we<1&&L.setClearColor(16777215,.5),L.clear(),Kt&&Ie.render(W);let He=L.toneMapping;L.toneMapping=kn;let nt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),St===!0&&Q.setGlobalState(L.clippingPlanes,z),ms(v,W,z),$e.updateMultisampleRenderTarget(Se),$e.updateRenderTargetMipmap(Se),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let rt=0,It=D.length;rt<It;rt++){let _t=D[rt],{object:Et,geometry:Ot,material:Ue,group:nn}=_t;if(Ue.side===zn&&Et.layers.test(z.layers)){let ot=Ue.side;Ue.side=gn,Ue.needsUpdate=!0,Vr(Et,W,z,Ot,Ue,nn),Ue.side=ot,Ue.needsUpdate=!0,Fe=!0}}Fe===!0&&($e.updateMultisampleRenderTarget(Se),$e.updateRenderTargetMipmap(Se))}L.setRenderTarget(Te,le,ze),L.setClearColor(J,we),nt!==void 0&&(z.viewport=nt),L.toneMapping=He}function ms(v,D,W){let z=D.isScene===!0?D.overrideMaterial:null;for(let G=0,Se=v.length;G<Se;G++){let Ne=v[G],{object:Te,geometry:le,group:ze}=Ne,He=Ne.material;He.allowOverride===!0&&z!==null&&(He=z),Te.layers.test(W.layers)&&Vr(Te,D,W,le,He,ze)}}function Vr(v,D,W,z,G,Se){q!==null&&G.isNodeMaterial&&q.setObject(v,G),v.onBeforeRender(L,D,W,z,G,Se),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(L,D,W,z,v,Se),G.transparent===!0&&G.side===zn&&G.forceSinglePass===!1?(G.side=gn,G.needsUpdate=!0,L.renderBufferDirect(W,D,z,G,v,Se),G.side=Hi,G.needsUpdate=!0,L.renderBufferDirect(W,D,z,G,v,Se),G.side=zn):L.renderBufferDirect(W,D,z,G,v,Se),v.onAfterRender(L,D,W,z,G,Se)}function st(v){let D=0;for(let W of v)W.texture!==null&&D++;return D}function Yt(v,D,W){D.isScene!==!0&&(D=Jt);let z=ke.get(v),G=E.state.lights,Se=E.state.shadowsArray,Ne=G.state.version,Te=ne.getParameters(v,G.state,Se,D,W,E.state.lightProbeGridArray),le=ne.getProgramCacheKey(Te),ze=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let He=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=S.get(v.envMap||z.environment,He),z.envMapRotation=z.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,ze===void 0&&(v.addEventListener("dispose",tt),ze=new Map,z.programs=ze,z.programVariants=new Map);let nt=ze.get(le);if(nt!==void 0){if(z.currentProgram===nt&&z.lightsStateVersion===Ne)return Dn(v,Te),nt}else Te.uniforms=ne.getUniforms(v),q!==null&&v.isNodeMaterial&&q.build(v,W,Te),v.onBeforeCompile(Te,L),nt=ne.acquireProgram(Te,le),ze.set(le,nt),z.uniforms=Te.uniforms;let Fe=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Fe.clippingPlanes=Q.uniform),Dn(v,Te),z.needsLights=Hr(v),z.lightsStateVersion=Ne,z.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.sunLights.value=G.state.sun,Fe.sunLightShadows.value=G.state.sunShadow,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.sunShadowMatrix.value=G.state.sunShadowMatrix,Fe.sunShadowCascade.value=G.state.sunShadowCascade,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=st(E.state.lightProbeGridArray),z.currentProgram=nt,z.uniformsList=null,nt}function Hn(v,D,W,z,G){let Se=ke.get(v),Ne=Se.currentProgram.id+","+z+","+G,Te=Se.programVariants.get(Ne);return Te===void 0?(Te=Yt(v,D,W),Se.programVariants.set(Ne,Te)):(Se.currentProgram=Te,Se.uniformsList=null,Se.outputColorSpace=z,Se.toneMapping=G),Te}function Ji(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=Ws.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function Dn(v,D){let W=ke.get(v);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function tr(v,D,W,z,G){D.isScene!==!0&&(D=Jt),$e.resetTextureUnits();let Se=D.fog,Ne=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,Te=re===null?L.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ft.workingColorSpace,le=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ze=S.get(z.envMap||Ne,le),He=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,nt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Fe=!!W.morphAttributes.position,rt=!!W.morphAttributes.normal,It=!!W.morphAttributes.color,_t=kn;z.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(_t=L.toneMapping);let Et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ot=Et!==void 0?Et.length:0,Ue=ke.get(z),nn=E.state.lights;if(St===!0&&(Nt===!0||v!==ae)){let Tt=v===ae&&z.id===j;Q.setState(z,v,Tt)}let ot=!1,xt=!1;z.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==nn.state.version||G.isBatchedMesh&&Ue.batching===!1||!G.isBatchedMesh&&Ue.batching===!0||G.isBatchedMesh&&Ue.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ue.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ue.instancing===!1||!G.isInstancedMesh&&Ue.instancing===!0||G.isSkinnedMesh&&Ue.skinning===!1||!G.isSkinnedMesh&&Ue.skinning===!0||G.isInstancedMesh&&Ue.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ue.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ue.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ue.instancingMorph===!1&&G.morphTexture!==null||Ue.envMap!==ze||z.fog===!0&&Ue.fog!==Se||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Q.numPlanes||Ue.numIntersection!==Q.numIntersection)||Ue.vertexAlphas!==He||Ue.vertexTangents!==nt||Ue.morphTargets!==Fe||Ue.morphNormals!==rt||Ue.morphColors!==It||Ue.morphTargetsCount!==Ot||Ue.numLightProbeGrids!==st(E.state.lightProbeGridArray)?ot=!0:(Ue.outputColorSpace!==Te||Ue.toneMapping!==_t)&&(xt=!0):(ot=!0,Ue.__version=z.version);let Zt=Ue.currentProgram;(ot===!0||xt===!0)&&(Zt=xt===!0?Hn(z,D,G,Te,_t):Yt(z,D,G),q&&z.isNodeMaterial&&q.onUpdateProgram(z,Zt,Ue));let Ci=!1,Nn=!1,ti=!1,ct=Zt.getUniforms(),ut=Ue.uniforms;if(Me.useProgram(Zt.program)&&(Ci=!0,Nn=!0,ti=!0),z.id!==j&&(j=z.id,Nn=!0),Ci||ae!==v){Me.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ct.setValue(N,"projectionMatrix",v.projectionMatrix),ct.setValue(N,"viewMatrix",v.matrixWorldInverse);let kt=ct.map.cameraPosition;kt!==void 0&&kt.setValue(N,tn.setFromMatrixPosition(v.matrixWorld)),Rt.logarithmicDepthBuffer&&ct.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ct.setValue(N,"isOrthographic",v.isOrthographicCamera===!0),ae!==v&&(ae=v,Nn=!0,ti=!0)}if(Ue.needsLights&&(nn.state.sunShadowMap.length>0&&ct.setValue(N,"sunShadowMap",nn.state.sunShadowMap,$e),nn.state.directionalShadowMap.length>0&&ct.setValue(N,"directionalShadowMap",nn.state.directionalShadowMap,$e),nn.state.spotShadowMap.length>0&&ct.setValue(N,"spotShadowMap",nn.state.spotShadowMap,$e),nn.state.pointShadowMap.length>0&&ct.setValue(N,"pointShadowMap",nn.state.pointShadowMap,$e)),G.isSkinnedMesh){ct.setOptional(N,G,"bindMatrix"),ct.setOptional(N,G,"bindMatrixInverse");let Tt=G.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ct.setValue(N,"boneTexture",Tt.boneTexture,$e))}G.isBatchedMesh&&(ct.setOptional(N,G,"batchingTexture"),ct.setValue(N,"batchingTexture",G._matricesTexture,$e),ct.setOptional(N,G,"batchingIdTexture"),ct.setValue(N,"batchingIdTexture",G._indirectTexture,$e),ct.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&ct.setValue(N,"batchingColorTexture",G._colorsTexture,$e));let Mn=W.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&R.update(G,W,Zt),(Nn||Ue.receiveShadow!==G.receiveShadow)&&(Ue.receiveShadow=G.receiveShadow,ct.setValue(N,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(ut.envMapIntensity.value=D.environmentIntensity),ut.dfgLUT!==void 0&&(ut.dfgLUT.value=Pg()),Nn){if(ct.setValue(N,"toneMappingExposure",L.toneMappingExposure),Ue.needsLights&&Ri(ut,ti),Se&&z.fog===!0&&xe.refreshFogUniforms(ut,Se),xe.refreshMaterialUniforms(ut,z,me,_e,E.state.transmissionRenderTarget[v.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Tt=A,kt=0;for(let Un of E.state.lightProbeGridArray)Un.texture!==null&&(Tt.textures[kt]=Un.texture,Tt.min[kt]=Un.boundingBox.min,Tt.max[kt]=Un.boundingBox.max,Tt.resolution[kt]=Un.resolution,Tt.intensity[kt]=Un.intensity,kt++);for(let Un in Tt)Tt[Un].length=kt;ut.probesSH.value=Tt.textures,ut.probesMin.value=Tt.min,ut.probesMax.value=Tt.max,ut.probesResolution.value=Tt.resolution,ut.probesIntensity.value=Tt.intensity}Ws.upload(N,Ji(Ue),ut,$e)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ws.upload(N,Ji(Ue),ut,$e),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ct.setValue(N,"center",G.center),ct.setValue(N,"modelViewMatrix",G.modelViewMatrix),ct.setValue(N,"normalMatrix",G.normalMatrix),ct.setValue(N,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Tt=z.uniformsGroups;for(let kt=0,Un=Tt.length;kt<Un;kt++){let Wr=Tt[kt];Ee.update(Wr,Zt),Ee.bind(Wr,Zt)}}return Zt}function Ri(v,D){v.ambientLightColor.needsUpdate=D,v.sunLights.needsUpdate=D,v.sunLightShadows.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function Hr(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(v,D,W){let z=ke.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),ke.get(v.texture).__webglTexture=D,ke.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let W=ke.get(v);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,W=0){re=v,ie=D,H=W;let z=null,G=!1,Se=!1;if(v){let Te=ke.get(v);if(Te.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(N.FRAMEBUFFER,Te.__webglFramebuffer),Ae.copy(v.viewport),Ce.copy(v.scissor),it=v.scissorTest,Me.viewport(Ae),Me.scissor(Ce),Me.setScissorTest(it),j=-1;return}else if(Te.__webglFramebuffer===void 0)$e.setupRenderTarget(v);else if(Te.__hasExternalTextures)$e.rebindTextures(v,ke.get(v.texture).__webglTexture,ke.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let He=v.depthTexture;if(Te.__boundDepthTexture!==He){if(He!==null&&ke.has(He)&&(v.width!==He.image.width||v.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(v)}}let le=v.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Se=!0);let ze=ke.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(ze[D])?z=ze[D][W]:z=ze[D],G=!0):v.samples>0&&$e.useMultisampledRTT(v)===!1?z=ke.get(v).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[W]:z=ze,Ae.copy(v.viewport),Ce.copy(v.scissor),it=v.scissorTest}else Ae.copy(De).multiplyScalar(me).round(),Ce.copy(Ke).multiplyScalar(me).round(),it=lt;if(W!==0&&(z=O),Me.bindFramebuffer(N.FRAMEBUFFER,z)&&Me.drawBuffers(v,z),Me.viewport(Ae),Me.scissor(Ce),Me.setScissorTest(it),G){let Te=ke.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,Te.__webglTexture,W)}else if(Se){let Te=D;for(let le=0;le<v.textures.length;le++){let ze=ke.get(v.textures[le]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+le,ze.__webglTexture,W,Te)}}else if(v!==null&&W!==0){let Te=ke.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Te.__webglTexture,W)}j=-1};function nr(v){let D=ke.get(v);return(D.__readFormat!==v.format||D.__readType!==v.type)&&(D.__readFormat=v.format,D.__readType=v.type,D.__formatReadable=Rt.textureFormatReadable(v.format),D.__typeReadable=Rt.textureTypeReadable(v.type)),D}this.readRenderTargetPixels=function(v,D,W,z,G,Se,Ne,Te=0){if(!(v&&v.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=ke.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ne!==void 0&&(le=le[Ne]),Array.isArray(le)&&(le=le[0]),le){let ze=Me.getBoundFramebuffer(N.READ_FRAMEBUFFER);Me.bindFramebuffer(N.READ_FRAMEBUFFER,le);try{let He=v.textures[Te],nt=He.format,Fe=He.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Te);let rt=nr(He);if(rt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-z&&W>=0&&W<=v.height-G&&N.readPixels(D,W,z,G,ge.convert(nt),ge.convert(Fe),Se)}finally{Me.bindFramebuffer(N.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(v,D,W,z,G,Se,Ne,Te=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=ke.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ne!==void 0&&(le=le[Ne]),Array.isArray(le)&&(le=le[0]),le)if(D>=0&&D<=v.width-z&&W>=0&&W<=v.height-G){let ze=Me.getBoundFramebuffer(N.READ_FRAMEBUFFER);Me.bindFramebuffer(N.READ_FRAMEBUFFER,le);let He=v.textures[Te],nt=He.format,Fe=He.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Te);let rt=nr(He);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,It),N.bufferData(N.PIXEL_PACK_BUFFER,Se.byteLength,N.STREAM_READ),N.readPixels(D,W,z,G,ge.convert(nt),ge.convert(Fe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(N.READ_FRAMEBUFFER,ze);let _t=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Wh(N,_t,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,It),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Se),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(It),N.deleteSync(_t),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,W=0){let z=Math.pow(2,-W),G=Math.floor(v.image.width*z),Se=Math.floor(v.image.height*z),Ne=D!==null?D.x:0,Te=D!==null?D.y:0;$e.setTexture2D(v,0),Me.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Ne,Te,G,Se),Me.unbindTexture()},this.copyTextureToTexture=function(v,D,W=null,z=null,G=0,Se=0){let Ne,Te,le,ze,He,nt,Fe,rt,It,_t=v.isCompressedTexture?v.mipmaps[Se]:v.image;if(W!==null)Ne=W.max.x-W.min.x,Te=W.max.y-W.min.y,le=W.isBox3?W.max.z-W.min.z:1,ze=W.min.x,He=W.min.y,nt=W.isBox3?W.min.z:0;else{let ct=Math.pow(2,-G);Ne=Math.floor(v.width*ct),Te=Math.floor(v.height*ct),v.isDataArrayTexture?le=_t.depth:v.isData3DTexture?le=Math.floor(_t.depth*ct):le=1,ze=0,He=0,nt=0}z!==null?(Fe=z.x,rt=z.y,It=z.z):(Fe=0,rt=0,It=0);let Et=ge.convert(D.format),Ot=ge.convert(D.type),Ue;D.isData3DTexture?($e.setTexture3D(D,0),Ue=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?($e.setTexture2DArray(D,0),Ue=N.TEXTURE_2D_ARRAY):($e.setTexture2D(D,0),Ue=N.TEXTURE_2D),Me.activeTexture(N.TEXTURE0),Me.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),Me.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Me.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let nn=Me.getParameter(N.UNPACK_ROW_LENGTH),ot=Me.getParameter(N.UNPACK_IMAGE_HEIGHT),xt=Me.getParameter(N.UNPACK_SKIP_PIXELS),Zt=Me.getParameter(N.UNPACK_SKIP_ROWS),Ci=Me.getParameter(N.UNPACK_SKIP_IMAGES);Me.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),Me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),Me.pixelStorei(N.UNPACK_SKIP_PIXELS,ze),Me.pixelStorei(N.UNPACK_SKIP_ROWS,He),Me.pixelStorei(N.UNPACK_SKIP_IMAGES,nt);let Nn=v.isDataArrayTexture||v.isData3DTexture,ti=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let ct=ke.get(v),ut=ke.get(D),Mn=ke.get(ct.__renderTarget),Tt=ke.get(ut.__renderTarget);Me.bindFramebuffer(N.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let kt=0;kt<le;kt++)Nn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(v).__webglTexture,G,nt+kt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(D).__webglTexture,Se,It+kt)),N.blitFramebuffer(ze,He,ze+Ne,He+Te,Fe,rt,Fe+Ne,rt+Te,N.DEPTH_BUFFER_BIT,N.NEAREST);Me.bindFramebuffer(N.READ_FRAMEBUFFER,null),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||ke.has(v)){let ct=ke.get(v),ut=ke.get(D);Me.bindFramebuffer(N.READ_FRAMEBUFFER,X),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,$);for(let Mn=0;Mn<le;Mn++)Nn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ct.__webglTexture,G,nt+Mn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ct.__webglTexture,G),ti?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.__webglTexture,Se,It+Mn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ut.__webglTexture,Se),G!==0?N.blitFramebuffer(ze,He,ze+Ne,He+Te,Fe,rt,Fe+Ne,rt+Te,N.COLOR_BUFFER_BIT,N.NEAREST):ti?N.copyTexSubImage3D(Ue,Se,Fe,rt,It+Mn,ze,He,Ne,Te):N.copyTexSubImage2D(Ue,Se,Fe,rt,ze,He,Ne,Te);Me.bindFramebuffer(N.READ_FRAMEBUFFER,null),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ti?v.isDataTexture||v.isData3DTexture?N.texSubImage3D(Ue,Se,Fe,rt,It,Ne,Te,le,Et,Ot,_t.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(Ue,Se,Fe,rt,It,_t.width,_t.height,le,Et,_t.data):N.texSubImage3D(Ue,Se,Fe,rt,It,Ne,Te,le,Et,Ot,_t):v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Se,Fe,rt,Ne,Te,Et,Ot,_t.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Se,Fe,rt,_t.width,_t.height,Et,_t.data):N.texSubImage2D(N.TEXTURE_2D,Se,Fe,rt,Ne,Te,Et,Ot,_t);Me.pixelStorei(N.UNPACK_ROW_LENGTH,nn),Me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ot),Me.pixelStorei(N.UNPACK_SKIP_PIXELS,xt),Me.pixelStorei(N.UNPACK_SKIP_ROWS,Zt),Me.pixelStorei(N.UNPACK_SKIP_IMAGES,Ci),Se===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(Ue),Me.unbindTexture()},this.initRenderTarget=function(v){ke.get(v).__webglFramebuffer===void 0&&$e.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?$e.setTextureCube(v,0):v.isData3DTexture?$e.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?$e.setTexture2DArray(v,0):$e.setTexture2D(v,0),Me.unbindTexture()},this.resetState=function(){ie=0,H=0,re=null,Me.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Ys={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Qn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Lg=new zs(-1,1,1,-1,0,1),bc=class extends an{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},Dg=new bc,Zs=class{constructor(e){this._mesh=new on(Dg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Lg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var $s=class extends Qn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cs.clone(e.uniforms),this.material=new zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Zs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Gr=class extends Qn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ho=class extends Qn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Wo=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new We);this._width=n.width,this._height=n.height,t=new Vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $s(Ys),this.copyPass.material.blending=wi,this.timer=new Ar}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Gr!==void 0&&(a instanceof Gr?n=!0:a instanceof Ho&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new We);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Xo=class extends Qn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new et}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Au={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Js=class i extends Qn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new We(e.x,e.y):new We(256,256),this.clearColor=new et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Vt(r,a,{type:Xt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new Vt(r,a,{type:Xt,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new Vt(r,a,{type:Xt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Au;this.highPassUniforms=cs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new We(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cs.clone(Ys.uniforms),this.blendMaterial=new zt({uniforms:this.copyUniforms,vertexShader:Ys.vertexShader,fragmentShader:Ys.fragmentShader,premultipliedAlpha:!0,blending:Wi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new et,this._oldClearAlpha=1,this._basic=new Os,this._fsQuad=new Zs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new We(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new zt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new We(.5,.5)},direction:{value:new We(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Js.BlurDirectionX=new We(1,0);Js.BlurDirectionY=new We(0,1);var Yi={B:0,P:0,T:0,A:1.65,V:0,G:0,R:0,L:0},qo=i=>[i[0],i[1],i[2]-.6],Yo=i=>[i[0],i[1]*.82,-15.9+(i[2]+20.3)*.82],Ng=i=>Math.abs(i.x)<2.06&&i.z>-4.8&&i.z<4.5,Ug=i=>i.x>5.95&&i.z<-16.15&&i.z>-20.8&&i.y<.8,qt={id:"porziuncola",title:"\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C",name:"\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C \uC21C\uB840",lead:"\uCC9C\uC0AC\uB4E4\uC758 \uC131\uBAA8 \uB9C8\uB9AC\uC544 \uB300\uC131\uB2F9 \uC548, \uC791\uC740 \uD615\uC81C\uB4E4\uC758 \uCCAB \uC9D1\uC744 \uAC78\uC5B4\uC11C \uC21C\uB840\uD569\uB2C8\uB2E4.",note:"\uAC74\uBB3C\uC740 \uC0AC\uC9C4\uACFC \uBB38\uD5CC\uC73C\uB85C \uB9CC\uB4E0 \uBAA8\uD615\uC785\uB2C8\uB2E4.",owner:"\uC791\uC740\uD615\uC81C\uD68C(\uD504\uB780\uCE58\uC2A4\uCF54\uD68C) \uD55C\uAD6D\uAD00\uAD6C",logoLabel:"\uC791\uC740\uD615\uC81C\uD68C(\uD504\uB780\uCE58\uC2A4\uCF54\uD68C)",year:2026,sources:'\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C \uC55E\uBA74\uACFC \uC81C\uB2E8\uD654, \uAC74\uB108\uAC10 \uACBD\uB2F9\uC758 \uBCBD\uD654\uC640 \uC131\uC778\uC0C1, \uB3D4 \uBC11 \uADF8\uB9BC \uB450 \uC810\uC740 \uAD00\uAD6C\uAC00 \uD604\uC9C0\uC5D0\uC11C \uCC0D\uC740 \uC0AC\uC9C4\uC785\uB2C8\uB2E4. \uAC74\uB108\uAC10 \uACBD\uB2F9\uC758 <a href="https://commons.wikimedia.org/wiki/File:Assisi_Santa_Maria_degli_Angeli_-_Capella_del_Transito_5.jpg" target="_blank" rel="noopener">\uC5EC\uC12F \uB3D9\uB8CC</a>\uC640 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C <a href="https://commons.wikimedia.org/wiki/File:Assisi_Santa_Maria_degli_Angeli_-_Portiuncula_R%C3%BCckseite_1.jpg" target="_blank" rel="noopener">\uB4B7\uBA74\uC758 \uC2ED\uC790\uAC00 \uBCBD\uD654</a>\uB294 Wolfgang Sauber \uB2D8\uC758 \uC0AC\uC9C4(CC BY-SA 3.0)\uC744 \uD3B4\uC11C \uBD99\uC600\uC2B5\uB2C8\uB2E4. \uBC14\uAE65\uBCBD\uC758 <a href="https://commons.wikimedia.org/wiki/File:S.M.degli.Angeli027.jpg" target="_blank" rel="noopener">\uC131 \uBCA0\uB974\uB098\uB974\uB514\uB178 \uC870\uAC01</a>\uC740 Georges Jansoone \uB2D8\uC758 \uC0AC\uC9C4(CC BY-SA 3.0)\uC5D0\uC11C \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uBC14\uAE65\uBCBD \uC544\uCE58 \uC548\uC758 \uADF8\uB9BC\uC740 \uC800\uC791\uAD8C\uC774 \uB05D\uB09C <a href="https://commons.wikimedia.org/wiki/File:Pietro_Lorenzetti_-_Madonna_with_St_Francis_and_St_John_the_Evangelist_-_WGA13519.jpg" target="_blank" rel="noopener">\uB85C\uB80C\uCCB4\uD2F0\uC758 \uBCBD\uD654</a>\uB85C \uB300\uC2E0\uD588\uC2B5\uB2C8\uB2E4. \uACBD\uB2F9 \uC548\uC758 \uBCC4 \uD558\uB298 \uCC9C\uC7A5\uC740 \uC2E4\uC81C \uAD6C\uB3C4\uB97C \uBCF4\uACE0 \uC0C8\uB85C \uADF8\uB838\uACE0, \uD574\uC124\uC5D0 \u300C\uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC\u300D\uC774\uB77C\uACE0 \uC801\uC5C8\uC2B5\uB2C8\uB2E4. \uB0A0\uAC1C\uC758 \uB450 \uC81C\uB300, \uAE08\uBE5B \uC131\uBAA8 \uC81C\uB300, \uC131\uCCB4 \uACBD\uB2F9\uC758 \uC81C\uB300\uC640 \uB450 \uBB38, \uC131 \uB514\uC5D0\uACE0 \uACBD\uB2F9\uC758 \uC81C\uB300, \uB3D4 \uBC11 \uC55E\uCABD \uB450 \uADF8\uB9BC, \uBB34\uB364 \uAE30\uB150\uBB3C, \uBE44\uBB38, \uC131\uBAA8\uC0C1\uACFC \uB450 \uC131\uC778\uC0C1, \uAC15\uB860\uB300\uC758 \uC0C8\uAE40\uC740 \uC704\uD0A4\uBBF8\uB514\uC5B4 \uACF5\uC6A9\uC5D0 \uC800\uC791\uAD8C\uC744 \uB0B4\uB824\uB193\uACE0(CC0) \uACF5\uAC1C\uB41C Effems \uB2D8\uC758 2026\uB144 \uC0AC\uC9C4\uC744 \uD3B4\uAC70\uB098 \uC624\uB824 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uAC74\uBB3C\uC740 \uC0AC\uC9C4\uACFC \uBB38\uD5CC(\uAD6C\uC544\uC2A4\uD2F0 1882\uB144\uC758 \uCE58\uC218, \uD398\uB8E8\uC790 \uB300\uD559 \uC5F0\uAD6C\uC9C4\uC774 2015\uB144\xB72016\uB144\xB72025\uB144\uC5D0 \uD3B4\uB0B8 \uD3C9\uBA74\uB3C4\uC640 \uB2E8\uBA74\uB3C4), \uACF5\uAC1C\uB41C \uC21C\uB840 \uC601\uC0C1\uC744 \uBC14\uD0D5\uC73C\uB85C \uC0C8\uB85C \uB9CC\uB4E0 \uBAA8\uD615\uC774\uC5B4\uC11C, \uCE58\uC218\uC640 \uC77C\uBD80 \uBC30\uCE58\uC640 \uC7A5\uC2DD\uC740 \uC2E4\uC81C\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uC131\uD0C4 \uACBD\uB2F9\uC758 \uC81C\uB300\uC640 \uC131\uB140 \uC548\uB098 \uACBD\uB2F9\uC758 \uC561\uC790, \uC2ED\uC790\uAC00\uC5D0\uC11C \uB0B4\uB9AC\uC6B0\uC2EC \uACBD\uB2F9\uC758 \uCC9C\uC7A5 \uD2C0, \uB3D4 \uC55E \uC67C\uCABD \uAE30\uB465\uC758 \uAE30\uB150\uBB3C\uC740 \uC791\uC740\uD615\uC81C\uD68C \uC544\uC2DC\uC2DC \uAD00\uAD6C \uB204\uB9AC\uC9D1(assisiofm.it)\uC758 \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uBAA8\uC591\uB9CC \uC0C8\uB85C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC606 \uACBD\uB2F9 \uAC00\uC6B4\uB370 \uC2E4\uC81C \uADF8\uB9BC\uC758 \uC0AC\uC9C4\uC744 \uAD6C\uD558\uC9C0 \uBABB\uD55C \uC790\uB9AC\uC5D0\uB294, \uAC19\uC740 \uC774\uC57C\uAE30\uB97C \uADF8\uB9B0 \uC61B \uD654\uAC00\uC758 \uB2E4\uB978 \uC791\uD488\uC744 \uAC78\uC5C8\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C\uB85C \uADF8 \uACBD\uB2F9\uC5D0 \uC788\uB294 \uADF8\uB9BC\uC774 \uC544\uB2D9\uB2C8\uB2E4. <a href="https://commons.wikimedia.org/wiki/File:Chiesa_di_San_Bernardino_Diego_di_Alcal%C3%A0_Sal%C3%B2.jpg" target="_blank" rel="noopener">\uC131 \uB514\uC5D0\uACE0(\uC0B4\uB85C)</a>\uB294 Wolfgang Moroder \uB2D8(CC BY-SA 3.0), <a href="https://commons.wikimedia.org/wiki/File:Federico_Barocci,_Stimmate_di_San_Francesco.jpg" target="_blank" rel="noopener">\uBC14\uB85C\uCE58\uC758 \uC624\uC0C1</a>\uACFC <a href="https://commons.wikimedia.org/wiki/File:Pentecoste_di_Giuseppe_Nicola_Nasini,_Chiesa_di_Santo_Spirito_(Siena).jpg" target="_blank" rel="noopener">\uB098\uC2DC\uB2C8\uC758 \uC131\uB839 \uAC15\uB9BC</a>\uC740 Mongolo1984 \uB2D8(CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:Annibale_Carracci_San_Diego_Alcal%C3%A0.JPG" target="_blank" rel="noopener">\uCE74\uB77C\uCE58\uC758 \uC131 \uB514\uC5D0\uACE0</a>\uB294 Never covered \uB2D8(CC BY-SA 3.0), <a href="https://commons.wikimedia.org/wiki/File:Raffaello,_Giulio_Romano,_Giovan_F._Penni,_Incoronazione_della_Vergine_detta_Madonna_di_Monteluce,_1505-25_-FG1.jpg" target="_blank" rel="noopener">\uBAAC\uD154\uB8E8\uCCB4\uC758 \uC131\uBAA8</a>\uB294 Fabrizio Garrisi \uB2D8(CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:Pomarancio,_nativit%C3%A0_di_ges%C3%B9,_1606,_01.JPG" target="_blank" rel="noopener">\uD3EC\uB9C8\uB780\uCD08\uC758 \uC8FC\uB2D8\uC758 \uD0C4\uC0DD</a>(CC BY-SA 4.0)\uACFC <a href="https://commons.wikimedia.org/wiki/File:Santa_sabina,_convento,_celle_di_san_pio_V,_09_sogno_di_san_filippo_neri.jpg" target="_blank" rel="noopener">\uC0B0\uD0C0 \uC0AC\uBE44\uB098\uC758 \uADF8\uB9BC</a>(CC BY 3.0)\uC740 Sailko \uB2D8\uC758 \uC0AC\uC9C4\uC785\uB2C8\uB2E4. \uC800\uC791\uAD8C\uC774 \uB05D\uB09C \uADF8\uB9BC\uC740 <a href="https://commons.wikimedia.org/wiki/File:Domenico_Ghirlandaio_-_Obsequies_of_St_Francis_-_WGA08804.jpg" target="_blank" rel="noopener">\uAE30\uB97C\uB780\uB2E4\uC694</a>, <a href="https://commons.wikimedia.org/wiki/File:Muerte_de_San_Francisco_de_As%C3%ADs,_de_Pedro_Atanasio_Bocanegra_(Museo_de_Bellas_Artes_de_Granada).jpg" target="_blank" rel="noopener">\uBCF4\uCE74\uB124\uADF8\uB77C</a>, <a href="https://commons.wikimedia.org/wiki/File:Francisco_de_Herrera_(I)_-_St_Bonaventure_Enters_the_Franciscan_Order_-_WGA11374.jpg" target="_blank" rel="noopener">\uC5D0\uB808\uB77C</a>, <a href="https://commons.wikimedia.org/wiki/File:Santi_di_Tito_-_Resurrezione.jpg" target="_blank" rel="noopener">\uC0B0\uD2F0 \uB514 \uD2F0\uD1A0</a>, <a href="https://commons.wikimedia.org/wiki/File:San_Francisco_cort%C3%A1ndole_el_cabello_a_Clara_de_As%C3%ADs,_de_Antonio_Carnicero_(Museo_del_Prado).jpg" target="_blank" rel="noopener">\uCE74\uB974\uB2C8\uC138\uB85C</a>, <a href="https://commons.wikimedia.org/wiki/File:Bartolom%C3%A9_Esteban_Murillo,_Der_Tod_der_Hl._Klara.jpg" target="_blank" rel="noopener">\uBB34\uB9AC\uC694</a>, <a href="https://commons.wikimedia.org/wiki/File:Antoni_Viladomat_-_Saint_Francis_and_Saint_Clare_at_Supper_in_the_Convent_of_Saint_Damian_-_Google_Art_Project.jpg" target="_blank" rel="noopener">\uBE4C\uB77C\uB3C4\uB9C8\uD2B8\uC758 \uC2DD\uC0AC</a>, <a href="https://commons.wikimedia.org/wiki/File:Antoni_Viladomat_-_Bernat_de_Quintaval_Distributes_his_Riches_to_the_Poor_-_Google_Art_Project.jpg" target="_blank" rel="noopener">\uBE4C\uB77C\uB3C4\uB9C8\uD2B8\uC758 \uBCA0\uB974\uB098\uB974\uB3C4</a>, <a href="https://commons.wikimedia.org/wiki/File:Dio_Padre_-_Lanfranco.jpg" target="_blank" rel="noopener">\uB780\uD504\uB791\uCF54\uC758 \uD558\uB290\uB2D8 \uC544\uBC84\uC9C0</a>, <a href="https://commons.wikimedia.org/wiki/File:Giovanni_Lanfranco_-_Ecstasy_of_St_Margaret_of_Cortona_-_WGA12453.jpg" target="_blank" rel="noopener">\uB780\uD504\uB791\uCF54\uC758 \uB9C8\uB974\uAC00\uB9AC\uD0C0</a>, <a href="https://commons.wikimedia.org/wiki/File:Madonna_del_Rosario_-_Maratta.png" target="_blank" rel="noopener">\uB9C8\uB77C\uD0C0</a>, <a href="https://commons.wikimedia.org/wiki/File:Francisco_de_Zurbar%C3%A1n_-_St_Anthony_Abbot_-_WGA26064.jpg" target="_blank" rel="noopener">\uC218\uB974\uBC14\uB780</a>, <a href="https://commons.wikimedia.org/wiki/File:Giovanni_Battista_Lucini_-_Miracle_of_Saint_Peter_of_Alcantara.JPG" target="_blank" rel="noopener">\uB8E8\uCE58\uB2C8</a>, <a href="https://commons.wikimedia.org/wiki/File:El_jubileo_de_la_Porci%C3%BAncula_(Ludovico_Carracci).jpg" target="_blank" rel="noopener">\uB8E8\uB3C4\uBE44\uCF54 \uCE74\uB77C\uCE58</a>, <a href="https://commons.wikimedia.org/wiki/File:Valdes_leal-la_procesion_de_santa_clara.jpg" target="_blank" rel="noopener">\uBC1C\uB370\uC2A4 \uB808\uC54C</a>\uC758 \uC791\uD488\uC774\uACE0, <a href="https://commons.wikimedia.org/wiki/File:Volta_Oratorio_S.Antonio_Abbate_PG_Francesco_Appiani_JPEG.jpg" target="_blank" rel="noopener">\uC544\uD53C\uC544\uB2C8\uC758 \uCC9C\uC7A5\uD654</a>\uB294 \uD398\uB8E8\uC790 \uC2DC\uAC00 \uC800\uC791\uAD8C\uC744 \uB0B4\uB824\uB193\uACE0(CC0) \uACF5\uAC1C\uD55C \uC0AC\uC9C4\uC785\uB2C8\uB2E4. \uC138\uB840\uC790 \uC694\uD55C \uACBD\uB2F9\uC758 <a href="https://commons.wikimedia.org/wiki/File:S.Maria.degli.Angeli10.jpg" target="_blank" rel="noopener">\uC81C\uB300 \uADF8\uB9BC</a>\uACFC <a href="https://commons.wikimedia.org/wiki/File:Cesare_Sermei_%E2%80%93_Die_Heilige_Dreifaltigkeit_in_Herrlichkeit,_Fresko,_Gew%C3%B6lbe_der_Cappella_di_San_Giovanni_Battista,_Basilika_Santa_Maria_degli_Angeli,_Assisi.jpg" target="_blank" rel="noopener">\uCC9C\uC7A5\uD654</a>\uB294 \uC774\uACF3\uC758 \uC2E4\uC81C \uADF8\uB9BC\uC785\uB2C8\uB2E4. \uBAA8\uB450 \uC790\uB974\uACE0 \uD3B4\uACE0 \uBC1D\uAE30\uC640 \uBE5B\uAE54\uC744 \uACE0\uCCE4\uC73C\uBA70, CC BY-SA \uADF8\uB9BC\uC744 \uACE0\uCE5C \uAC83\uC740 \uAC19\uC740 \uC870\uAC74\uC73C\uB85C \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC606 \uACBD\uB2F9\uC758 \uC2E4\uC81C \uADF8\uB9BC\uC740 \uC704\uD0A4\uBBF8\uB514\uC5B4 \uACF5\uC6A9\uC758 \uC0AC\uC9C4\uC785\uB2C8\uB2E4. <a href="https://commons.wikimedia.org/wiki/File:S.M.degli.Angeli017.jpg" target="_blank" rel="noopener">\uC2ED\uC790\uAC00\uC5D0\uC11C \uB0B4\uB9AC\uC6B0\uC2EC \uACBD\uB2F9\uC758 \uC81C\uB300\uC640 \uC624\uB978\uCABD \uBCBD</a>, <a href="https://commons.wikimedia.org/wiki/File:S.M.degli.Angeli018.jpg" target="_blank" rel="noopener">\uAC19\uC740 \uACBD\uB2F9\uC758 \uC67C\uCABD \uBCBD</a>, <a href="https://commons.wikimedia.org/wiki/File:S.M.degli.Angeli029kopie.jpg" target="_blank" rel="noopener">\uC131\uC804\uC5D0 \uBC14\uCCD0\uC9C0\uB294 \uB9C8\uB9AC\uC544</a>, <a href="https://commons.wikimedia.org/wiki/File:S.M.degli.Angeli031kopie.jpg" target="_blank" rel="noopener">\uC694\uD55C\uC758 \uD0C4\uC0DD</a>\uC740 Georges Jansoone(JoJan) \uB2D8, <a href="https://commons.wikimedia.org/wiki/File:Santa_maria_degli_angeli,_assisi,_annunciazione_di_federico_barocci.JPG" target="_blank" rel="noopener">\uBC14\uB85C\uCE58\uC758 \uC8FC\uB2D8 \uD0C4\uC0DD \uC608\uACE0</a>\uB294 Sailko \uB2D8\uC774 \uCC0D\uC5B4 <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.ko" target="_blank" rel="noopener">CC BY-SA 3.0</a>\uC73C\uB85C \uACF5\uAC1C\uD588\uC2B5\uB2C8\uB2E4. \uBC18\uB4EF\uD558\uAC8C \uD3B4\uACE0 \uC790\uB974\uACE0 \uBC1D\uAE30\uC640 \uBE5B\uAE54\uC744 \uACE0\uCCE4\uC73C\uBA70, \uACE0\uCE5C \uADF8\uB9BC\uB4E4\uB3C4 \uAC19\uC740 \uC870\uAC74\uC73C\uB85C \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00\uC5D0\uC11C \uB0B4\uB9AC\uC6B0\uC2EC \uACBD\uB2F9\uC758 \uC624\uB978\uCABD \uBCBD\uC740 \uC67C\uCABD \uBCBD\uC758 \uD2C0\uC744 \uB4A4\uC9D1\uACE0 \uADF8\uB9BC\uB9CC \uBC14\uAFBC \uAC83\uC785\uB2C8\uB2E4. <a href="https://commons.wikimedia.org/wiki/File:S.Maria.degli.Angeli07.jpg" target="_blank" rel="noopener">\uCE78\uB098\uB77C\uC758 \uC81C3\uD68C</a>, <a href="https://commons.wikimedia.org/wiki/File:S.Maria.degli.Angeli08.jpg" target="_blank" rel="noopener">\uC131 \uBE44\uC624 5\uC138</a>, <a href="https://commons.wikimedia.org/wiki/File:S.Maria.degli.Angeli09.jpg" target="_blank" rel="noopener">\uB9C8\uB9AC\uC544\uC640 \uC694\uC149\uC758 \uD63C\uC778</a>\uC740 \uAC19\uC740 Jansoone \uB2D8\uC774 \uC800\uC791\uAD8C \uC5C6\uB294 \uADF8\uB9BC\uC73C\uB85C \uC62C\uB9B0 \uC0AC\uC9C4\uC774\uBA70, \uC55E\uC758 \uB450 \uADF8\uB9BC\uC740 \uC55E\uC744 \uAC00\uB9B0 \uCD1B\uBD88\uC744 \uC9C0\uC6E0\uC2B5\uB2C8\uB2E4. \uD654\uAD00 \uC4F0\uC2EC \uACBD\uB2F9\uC758 \uC81C\uB300\uB294 Assisi Mia \uC758 \uC0AC\uC9C4\uC744, \uBB35\uC8FC \uACBD\uB2F9\uC758 \uAE08\uBE5B \uD587\uC0B4\uC740 \uC704\uD0A4\uBBF8\uB514\uC5B4 \uACF5\uC6A9\uC758 \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uBAA8\uC591\uB9CC \uC0C8\uB85C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC131 \uC548\uD1A0\uB2C8\uC624 \uC544\uBE60\uC2A4 \uACBD\uB2F9\uC740 \uC0AC\uC9C4\uC744 \uCC3E\uC9C0 \uBABB\uD574 \uC81C\uB300\uC758 \uBAA8\uC591\uC774 \uC9D0\uC791\uC785\uB2C8\uB2E4. \uC606 \uACBD\uB2F9\uC758 \uD574\uC124\uC740 \uC21C\uB840 \uC548\uB0B4\uC11C\uC640 \uC774\uD0C8\uB9AC\uC544\uC5B4 \uC704\uD0A4\uBC31\uACFC, Key to Umbria \uC758 \uC790\uB8CC\uB97C \uD568\uAED8 \uBCF4\uACE0 \uC37C\uC2B5\uB2C8\uB2E4. \uACE0\uD574\uC18C\uC640 \uC624\uB974\uAC04, \uB450 \uC131\uC778\uC0C1\uC758 \uC790\uB9AC\uB294 \uC9D0\uC791\uC785\uB2C8\uB2E4. \uC81C\uB300 \uB4A4\uC758 \uC0C9\uC720\uB9AC\uB294 \uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC\uC774\uBA70 \uC2E4\uC81C \uCC3D\uC774 \uC544\uB2D9\uB2C8\uB2E4. \uD604\uB300 \uC791\uAC00\uC758 \uC791\uD488\uC774\uB77C \uC62E\uAE30\uC9C0 \uC54A\uACE0 \uC8FC\uC81C\uC640 \uBE5B\uAE54\uC758 \uB290\uB08C\uB9CC \uC0B4\uB838\uC2B5\uB2C8\uB2E4. \uC7A5\uBBF8 \uC815\uC6D0\uACFC \uB450 \uACBD\uB2F9\uC740 \uC21C\uB840 \uC548\uB0B4\uC11C\uC758 \uD3C9\uBA74\uB3C4\uC640 \uACF5\uAC1C\uB41C \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uC9C0\uC5C8\uC2B5\uB2C8\uB2E4. \uD68C\uB791\uC758 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC0C1\uC740 <a href="https://commons.wikimedia.org/wiki/File:S.M.degli.Angeli035.jpg" target="_blank" rel="noopener">Georges Jansoone \uB2D8\uC758 \uC0AC\uC9C4</a>(CC BY-SA 3.0)\uC744 \uC624\uB824 \uBD99\uC600\uACE0, \uCE74\uB974\uB450\uCE58\uC758 \uC2DC\uB97C \uC0C8\uAE34 \uB3CC\uC740 <a href="https://commons.wikimedia.org/wiki/File:S.Maria.degli.Angeli19.jpg" target="_blank" rel="noopener">\uAC19\uC740 \uBD84\uC758 \uC0AC\uC9C4</a>(CC BY 2.5)\uC744 \uD3B4\uC11C \uBD99\uC600\uC2B5\uB2C8\uB2E4. \uD574\uC124\uC5D0 \uB123\uC740 \uC815\uC6D0 \uC0AC\uC9C4\uC740 <a href="https://commons.wikimedia.org/wiki/File:Thornless_Rose_Garden_10-11_495.jpg" target="_blank" rel="noopener">Chris Light \uB2D8</a>(CC BY-SA 4.0), \uC7A5\uBBF8 \uACBD\uB2F9 \uC55E\uBA74 \uC0AC\uC9C4\uC740 <a href="https://commons.wikimedia.org/wiki/File:Santa_Maria_degli_Angeli_-_Cappella_del_Roseto_-_panoramio.jpg" target="_blank" rel="noopener">MarkusMark3 \uB2D8</a>(CC BY-SA 3.0)\uC758 \uAC83\uC785\uB2C8\uB2E4. \uBAA8\uB450 \uD06C\uAE30\uB97C \uC904\uC600\uC2B5\uB2C8\uB2E4. \uD2F0\uBCA0\uB9AC\uC624 \uB2E4\uC2DC\uC2DC\uC758 \uBCBD\uD654\uC640 \uB760\uBB34\uB2AC\uB294 <a href="https://commons.wikimedia.org/wiki/Category:Cappella_del_Roseto" target="_blank" rel="noopener">Sailko \uB2D8\uC774 \uCC0D\uC740 \uC2E4\uC81C \uBCBD\uD654\uC758 \uC0AC\uC9C4</a>(CC BY-SA 3.0)\uC744 \uD3B4\uC11C \uBD99\uC600\uC2B5\uB2C8\uB2E4. \uCC3D\uC5D0 \uAC00\uB9B0 \uACF3\uACFC \uC0AC\uC9C4\uC5D0 \uB098\uC624\uC9C0 \uC54A\uC740 \uAC00\uC7A5\uC790\uB9AC\uB294 \uB458\uB808\uC758 \uBE5B\uAE54\uB85C \uC774\uC5C8\uC2B5\uB2C8\uB2E4. \uB208\uBB3C \uACBD\uB2F9\uC758 \uB3C4\uC790\uAE30 \uADF8\uB9BC\uC740 \uB8EC\uAE30\uC758 \uC791\uD488\uC744 \uCC0D\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC774\uBA70, \uD310\uC758 \uD14C\uB450\uB9AC\uC5D0 \uB9DE\uCD94\uC5B4 \uC798\uB790\uC2B5\uB2C8\uB2E4. \uB208\uBB3C \uACBD\uB2F9 \uC548\uC740 \u300CI Percorsi di San Francesco\u300D\uC758 \uC0AC\uC9C4 \uB450 \uC7A5\uC744 \uBCF4\uACE0 \uC9C0\uC5C8\uC2B5\uB2C8\uB2E4. \uADF8 \uB450 \uC7A5\uC740 \uC571\uC5D0 \uB123\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uB4E4\uC5B4\uC624\uB294 \uCABD\uC758 \uBCBD\uACFC \uBB38 \uB108\uBA38 \uBC29\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4. \uB2F4\uACFC \uBC29\uC758 \uB192\uC774\uB3C4 \uC9D0\uC791\uC774 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4. \uC9C0\uD558 \uACBD\uB2F9\uACFC \uC81C\uC758\uC2E4\uC740 \uC544\uC9C1 \uC9D3\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC55E\uCABD \uB450 \uBCBD\uAC10\uC758 \uC0C1\uC740 \uC790\uB8CC\uB97C \uAD6C\uD558\uC9C0 \uBABB\uD574 \uBE44\uC6CC \uB450\uC5C8\uACE0, \uC2E0\uC790\uC11D\uC758 \uCC3D\uACFC \uC815\uBB38 \uC548\uCABD \uBCBD\uC740 \uB2E8\uC21C\uD558\uAC8C \uB450\uC5C8\uC2B5\uB2C8\uB2E4.',rights:"\uC774 \uC571\uC758 \uAC74\uBB3C \uBAA8\uD615\uACFC \uD574\uC124 \uAE00, \uC0AC\uC9C4\uACFC \uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC, \uBC30\uACBD\uC74C\uC545 \uB179\uC74C\uC744 \uD5C8\uB77D \uC5C6\uC774 \uBCF5\uC81C\uD558\uAC70\uB098 \uBC30\uD3EC\uD558\uAC70\uB098 \uACE0\uCCD0 \uC4F8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uBC30\uACBD\uC74C\uC545\uC740 \u300C\uC138\uB77C\uD54C \uD504\uB780\uCE58\uC2A4\uCF54\u300D(4\uC131\uBD80)\uC785\uB2C8\uB2E4.",musicUp:1.66,areas:[{k:"B",name:"\uB3D4 \uC544\uB798",sub:"Sotto la cupola",short:"\uB3D4 \uC544\uB798",floor:Yi.B,start:{x:0,z:16.6,yaw:0,pitch:.2},see:["B","P","A","T"],lightFrom:["A"],near:26,expo:1.25,haze:[.0012,[.26,.245,.22]],env:[0,4,10],echo:.95,door:"\uB300\uC131\uB2F9\uC774 \uD488\uC740 \uC791\uC740 \uC131\uB2F9"},{k:"P",name:"\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C \uC548",sub:"Porziuncola",short:"\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C",floor:Yi.P,start:{x:0,z:3.4,yaw:0,pitch:.12},see:["P","B"],lightFrom:["B"],near:12,expo:1.8,haze:[.002,[.2,.13,.07]],env:[0,2.2,.9],echo:.25,door:"1393\uB144 \uC81C\uB2E8\uD654\uC640 \uB3CC\uBCBD"},{k:"T",name:"\uAC74\uB108\uAC10 \uACBD\uB2F9",sub:"Cappella del Transito",short:"\uAC74\uB108\uAC10",floor:Yi.T,start:{x:7.02,z:-16.75,yaw:-.05,pitch:-.06},see:["T","B"],lightFrom:["B"],near:10,expo:1.9,haze:[.002,[.18,.12,.07]],env:[7.36,1.7,-17.9],echo:.25,door:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC138\uC0C1\uC744 \uB5A0\uB09C \uACF3"},{k:"A",name:"\uAC00\uB300",sub:"Coro",short:"\uAC00\uB300",floor:Yi.A,start:{x:0,z:-31,yaw:0,pitch:.12},see:["A","B"],lightFrom:["B"],near:26,expo:1.05,haze:[.0012,[.26,.23,.18]],env:[0,5,-36],echo:.9,door:""},{k:"V",name:"\uC815\uC6D0 \uAC00\uB294 \uAE38",sub:"Verso il Roseto",floor:Yi.V,see:["V","B","G"],lightFrom:["G"],near:12,expo:1.5,haze:[.002,[.2,.16,.12]],env:[28,2,-15.9],echo:.5},{k:"G",name:"\uC7A5\uBBF8 \uC815\uC6D0",sub:"Roseto",short:"\uC7A5\uBBF8 \uC815\uC6D0",floor:Yi.G,start:{x:44.79,z:-32.43,yaw:.662,pitch:.02},see:["G","V","R","L"],lightFrom:[],near:30,expo:1.05,haze:[.0012,[.55,.6,.66]],env:[43,2.4,-37],echo:.15,door:"\uAC00\uC2DC \uC5C6\uB294 \uC7A5\uBBF8\uC640 \uBE44\uB458\uAE30\uC758 \uC131\uC778\uC0C1"},{k:"R",name:"\uC7A5\uBBF8 \uACBD\uB2F9",sub:"Cappella delle Rose",short:"\uC7A5\uBBF8 \uACBD\uB2F9",floor:Yi.R,start:{x:58.9,z:-46.9,yaw:Math.PI,pitch:.12},see:["R","G"],lightFrom:["G"],near:12,expo:1.6,haze:[.002,[.2,.14,.08]],env:[58.9,2.2,-44.5],echo:.25,door:"\uC6C0\uB9C9 \uC790\uB9AC\uC640 \uBC31\uD569\uC744 \uB4E0 \uC131\uB140 \uD074\uB77C\uB77C"},{k:"L",name:"\uB208\uBB3C \uACBD\uB2F9",sub:"Cappella del Pianto",short:"\uB208\uBB3C \uACBD\uB2F9",floor:Yi.L,start:{x:54.5,z:-33.6,yaw:Math.PI,pitch:.04},see:["L","G"],lightFrom:["G"],near:12,expo:1.6,haze:[.002,[.2,.14,.08]],env:[55,1.9,-23],echo:.3,door:"\uC0AC\uB791\uBC1B\uC9C0 \uBABB\uD558\uC2DC\uB294 \uC0AC\uB791\uC744 \uC704\uD55C \uB208\uBB3C"}],zone:i=>i.x>13&&i.z<-12.6?i.x>52&&i.z>-37.4?i.x>56.7&&i.z<-37.1?"R":"L":i.x>56.6&&i.z>-48.25&&i.x<61.5?"R":i.z<-24.6?"G":"V":Ng(i)?"P":Ug(i)?"T":i.y>.8&&i.z<-26.8?"A":"B",preload:(i,e)=>i==="P"?["A"]:i==="T"?["A"]:i==="A"?["T"]:[],shafts:[],shaftOn:i=>!1},ln=Object.fromEntries(qt.areas.map(i=>[i.k,i])),Mc=qt.areas.map(i=>i.k),us=qt.areas.filter(i=>"door"in i),Ks=Object.fromEntries(us.map(i=>[i.k,{y:i.floor,yaw:0,pitch:.05,...i.start}])),Zo=Object.fromEntries(qt.areas.map(i=>[i.k,[i.name,i.sub||""]])),Ru=(i,e)=>[...new Set([...ln[i].see,...qt.preload?.(i,e)||[]])];var Sc={img:{s:1,b:.25},glass:{s:1,e:1.6},...Object.fromEntries([..."abcdef"].map(i=>["glass:"+i,{s:1,e:1.05,r:.97,b:0}])),stucD:{s:.12,b:.08},stuc:{s:.13,b:.1},stucB:{s:.13,b:.1},stucG:{s:.13,b:.1},gialla:{s:.6,r:.3},breccia:{s:.6,r:.3},verde:{s:.7,r:.25,b:.1},tinta:{s:1,b:.1},plasT:{s:.5,b:.5},stat:{s:.5,b:.15,r:.5},base:{s:.5,b:.4},floorB:{s:.294,r:.2,f:.5,b:.1},floorX:{s:1,r:.2,f:.5,b:.1},floorI:{s:1,r:.3,f:.35,b:.2},floorC:{s:.9,r:.3,f:.3,b:.2},floorA:{s:.3,r:.25,f:.4,b:.2},stoneA:{s:.36,b:.8},stoneI:{s:.5,b:1,r:.6},plasI:{s:.34,b:.45},vaultT:{s:.5},lesena:{s:1},stoneF:{s:.5,b:.9},brick:{s:.42,b:.6},roofP:{s:.4,b:.5},roofE:{s:.8,b:.5},redM:{s:.6,r:.3,b:.2},stepR:{s:.5,r:.25,b:.15},choirW:{s:.9,r:.4,b:.3},stepW:{s:.9,r:.45},blueN:{s:.5,b:.3},blueR:{s:.5,b:.3},bronze:{s:1,r:.45,b:.8},check:{s:1},terra:{s:.6,r:.5},dark:{s:.5},organ:{s:1,r:.3,m:.4},gold:{s:1.5,r:.35,m:.6},fregio:{s:[.9,4]},lace:{s:1},ebony:{s:2,r:.25},wood:{s:.9,r:.4,b:.3},pewW:{s:.9,r:.4,b:.25},door:{s:1,r:.7,b:.5},iron:{s:2,r:.45},brass:{s:2,r:.25,m:1},marble:{s:.6,r:.3},cosmati:{s:1.3,r:.4},cloth:{s:1},candle:{s:1,e:.5},flame:{s:1,e:9},lamp:{s:1,e:2.6},ocraR:{s:.6,b:.2},muro:{s:.42,b:.7},mattone:{s:.42,b:.5},cotto:{s:.75,r:.5,f:.15,b:.4},lastreR:{s:.33,r:.3,f:.3,b:.3},lastre:{s:.3,b:.5},latte:{s:.4,b:.25},giallo:{s:.6,b:.3},grigio:{s:.6,b:.2},aranc:{s:.5,b:.2},intR:{s:.35,b:.4},cassett:{s:1.6,b:.3},fregioR:{s:1,b:.2},fregioO:{s:[.6,3.6],b:.2},voltaR:{s:1,b:.2},voltaB:{s:1,b:.2},floorR:{s:.62,r:.25,f:.35,b:.1},floorQ:{s:.55,r:.3,f:.3,b:.1},capit:{s:1,b:.5},pannR:{s:.7,b:.5},terraR:{s:.6,b:.7},facR:{s:.28,b:.5},tegole:{s:.4,b:1},siepe:{s:1,b:.8},prato:{s:.5,b:.6},foglia:{s:1,r:.7,b:0},stelo:{s:1,b:0},rosa:{s:1,b:0},rosaR:{s:1,b:0},rosaB:{s:1,b:0},patina:{s:1,r:.5,b:.4},cieloB:{s:1,e:.5},asse:{s:.8,b:.5},trave:{s:.9,b:.5},muroL:{s:.42,b:.8},pianella:{s:.6306,b:.5},cottoL:{s:.5,r:.5,f:.12,b:.5},paglia:{s:1,b:.8},pagliaB:{s:2,b:.8},uncin:{s:1,b:.5},pietraC:{s:1,b:.35},pietraP:{s:1,b:.35},armad:{s:1,r:.45,b:.6},panca:{s:.9,r:.45,b:.35},legnoC:{s:1.2,r:.45,b:.2},telo:{s:1,b:.1},vetroV:{s:1,r:.15,b:0},verdeF:{s:2,r:.35,b:.2},libro:{s:2,b:.2},"img:pianto":{s:1,r:.85,b:.08},travN:{s:.9,b:.6},archit:{s:.7,b:.6},croceL:{s:1.2,b:.4},"glass:sky":{s:1,e:1.15,r:.97,b:0}};var Vn=" \xB7 \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4",Fg=" \xB7 \uC0C8\uB85C \uADF8\uB9B0 \uADF8\uB9BC \xB7 \uC2E4\uC81C \uBCBD\uD654\uAC00 \uC544\uB2D9\uB2C8\uB2E4",Zi={facade:{t:"\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uC55E\uBA74",s:"\uD504\uB9AC\uB4DC\uB9AC\uD788 \uC624\uBC84\uBCA0\uD06C \xB7 1829\uB144(1830\uB144\uC73C\uB85C \uC801\uC740 \uCC45\uB3C4 \uC788\uC74C)",d:'\uC704\uCABD\uC5D0 \uC608\uC218\uB2D8\uACFC \uC131\uBAA8\uB2D8\uC774 \uCC9C\uC0AC\uB4E4\uC758 \uC74C\uC545\uC5D0 \uB458\uB7EC\uC2F8\uC5EC \uB098\uB780\uD788 \uC549\uC544 \uACC4\uC2ED\uB2C8\uB2E4. \uC624\uB978\uCABD \uC544\uB798\uC5D0\uC11C \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uB450 \uC190\uC744 \uB0B4\uBC00\uC5B4, \uC774 \uC791\uC740 \uC131\uB2F9\uC744 \uCC3E\uB294 \uBAA8\uB4E0 \uC774\uB97C \uC6A9\uC11C\uD574 \uC8FC\uC2DC\uAE30\uB97C \uCCAD\uD569\uB2C8\uB2E4. \uADF8 \uACC1\uC5D0\uB294 \uB450 \uCC9C\uC0AC\uAC00 \uC11C \uC788\uACE0, \uC67C\uCABD\uC5D0\uB294 \uB180\uB780 \uB450 \uD615\uC81C\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uADF8\uB9BC \uC704\uCABD\uC5D0\uB294 "\uD504\uB780\uCE58\uC2A4\uCF54\uC57C, \uB108\uC758 \uCCAD\uC744 \uBC1B\uC544\uB4E4\uC778\uB2E4"\uB77C\uB294 \uB73B\uC758 \uB77C\uD2F4\uC5B4\uAC00 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC55E\uBA74\uC758 \uADF8\uB9BC\uC740 \uC2DC\uB300\uB9C8\uB2E4 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. 1492\uB144\uC758 \uADF8\uB9BC, \uC54C\uB8EC\uB178\uC758 \uADF8\uB9BC, 1638\uB144 \uB9C8\uB974\uD2F0\uB12C\uB9AC\uC758 \uADF8\uB9BC\uC744 \uAC70\uCCD0 \uC9C0\uAE08\uC758 \uADF8\uB9BC\uC774 \uB418\uC5C8\uC2B5\uB2C8\uB2E4.',img:"facade"},porta:{t:"\uC601\uC6D0\uD55C \uC0DD\uBA85\uC758 \uBB38",s:"Haec est porta vitae aeternae",d:'\uBB38 \uC704 \uADF8\uB9BC \uC18D \uC81C\uB300\uC5D0 \uC801\uD78C \uB77C\uD2F4\uC5B4\uB294 "\uC774\uAC83\uC740 \uC601\uC6D0\uD55C \uC0DD\uBA85\uC758 \uBB38\uC774\uB2E4"\uB77C\uB294 \uB73B\uC785\uB2C8\uB2E4. \uC774 \uBB38\uC73C\uB85C \uB4E4\uC5B4\uC11C\uB294 \uC774\uAC00 \uD558\uB290\uB2D8\uC758 \uC6A9\uC11C\uB97C \uB9CC\uB09C\uB2E4\uB294 \uBBFF\uC74C\uC744 \uB2F4\uC558\uC2B5\uB2C8\uB2E4. \uBB38\uC740 \uB192\uC774\uAC00 \uC0AC\uB78C \uD0A4\uC758 \uB450 \uBC30\uAC00 \uCC44 \uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uAC70\uB300\uD55C \uB300\uC131\uB2F9 \uD55C\uAC00\uC6B4\uB370\uC5D0\uC11C, \uC21C\uB840\uC790\uB294 \uC774 \uC791\uC740 \uBB38 \uC55E\uC5D0 \uC774\uB974\uB7EC \uAC78\uC74C\uC744 \uBA48\uCD94\uAC8C \uB429\uB2C8\uB2E4.'},edicola:{t:"\uC9C0\uBD95 \uC704\uC758 \uC791\uC740 \uD0D1",s:"\uACE0\uB515 \uC591\uC2DD\uC758 \uD770 \uB3CC \uC7A5\uC2DD",d:"\uC55E\uBA74 \uAF2D\uB300\uAE30\uC5D0 \uB193\uC778 \uC5EC\uB35F \uAE30\uB465\uC758 \uC791\uC740 \uD0D1\uC785\uB2C8\uB2E4. \uC548\uC5D0\uB294 \uC544\uAE30 \uC608\uC218\uB2D8\uC744 \uC548\uC740 \uC131\uBAA8\uC0C1\uC774 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uC18C\uBC15\uD55C \uB3CC\uC9D1\uC744 \uC544\uB07C\uB358 \uD6C4\uB300 \uC0AC\uB78C\uB4E4\uC774 \uD558\uB098\uC529 \uBCF4\uD0E0 \uC7A5\uC2DD \uAC00\uC6B4\uB370 \uC9C0\uAE08\uAE4C\uC9C0 \uB0A8\uC740 \uAC83\uC785\uB2C8\uB2E4. \uC774 \uC571\uC758 \uD0D1\uACFC \uC131\uBAA8\uC0C1\uC740 \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uB2E8\uC21C\uD558\uAC8C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4."},lato:{t:"\uC61B \uACBD\uB2F9\uC774 \uBD99\uC5B4 \uC788\uB358 \uC790\uB9AC",s:"\uC624\uB978\uCABD \uBC14\uAE65\uBCBD \xB7 \uB85C\uB80C\uCCB4\uD2F0\uC758 \uB2E4\uB978 \uBCBD\uD654\uB85C \uB300\uC2E0\uD568",d:"\uC774 \uBFB0\uC871\uD55C \uC544\uCE58\uB294 \uD55C\uB54C \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C \uC606\uC5D0 \uBD99\uC5B4 \uC788\uB358 \uC791\uC740 \uACBD\uB2F9\uC758 \uD754\uC801\uC785\uB2C8\uB2E4. \uD770 \uACE0\uB515 \uC625\uC88C\uC5D0 \uC131\uBAA8\uB2D8\uC774 \uC544\uAE30 \uC608\uC218\uB2D8\uC744 \uC548\uACE0 \uC549\uC544 \uACC4\uC2DC\uACE0, \uC591\uC606\uC5D0 \uC131\uC778\uC774 \uD55C \uBD84\uC529 \uC11C \uC788\uC2B5\uB2C8\uB2E4. \uC544\uB798\uCABD\uC740 \uB5A8\uC5B4\uC838 \uB098\uAC00 \uB3CC\uBCBD\uC774 \uB4DC\uB7EC\uB0AC\uACE0, \uC67C\uCABD\uC740 \uC811\uC5B4 \uB454 \uC1E0\uBB38\uC5D0 \uAC00\uB824 \uC788\uC2B5\uB2C8\uB2E4. \uC774 \uBCBD\uD654\uB97C \uC81C\uB300\uB85C \uB2F4\uC740 \uC0AC\uC9C4\uC744 \uAD6C\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uADF8\uB798\uC11C \uAC19\uC740 \uC2DC\uB300\uC5D0 \uD53C\uC5D0\uD2B8\uB85C \uB85C\uB80C\uCCB4\uD2F0\uAC00 \uC544\uC2DC\uC2DC \uC131 \uD504\uB780\uCE58\uC2A4\uCF54 \uB300\uC131\uB2F9\uC5D0 \uADF8\uB9B0 \uC131\uBAA8\uC790\uC640 \uB450 \uC131\uC778\uC744 \uB300\uC2E0 \uBCF4\uC5EC \uB4DC\uB9BD\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uB294 \uC774\uBCF4\uB2E4 \uB9CE\uC774 \uBC14\uB7AC\uC2B5\uB2C8\uB2E4.",img:"lunetta"},catani:{t:"\uD53C\uC5D0\uD2B8\uB85C \uCE74\uD0C0\uB2C8 \uD615\uC81C\uC758 \uBE44\uBB38",s:"1221\uB144 \xB7 \uD615\uC81C\uD68C\uC5D0\uC11C \uAC00\uC7A5 \uC624\uB798\uB41C \uBE44\uBB38 \uAC00\uC6B4\uB370 \uD558\uB098",d:"1221\uB144 3\uC6D4 10\uC77C \uC774\uACF3\uC5D0\uC11C \uC138\uC0C1\uC744 \uB5A0\uB09C \uD53C\uC5D0\uD2B8\uB85C \uCE74\uD0C0\uB2C8 \uD615\uC81C\uAC00 \uC5EC\uAE30 \uBB3B\uD600 \uC788\uB2E4\uACE0 \uC54C\uB9AC\uB294 \uBE44\uBB38\uC785\uB2C8\uB2E4. \uB77C\uD2F4\uC5B4 \uBE44\uBB38\uC740 \uC8FC\uB2D8\uAED8\uC11C \uADF8\uC758 \uC601\uD63C\uC5D0 \uAC15\uBCF5\uD558\uC2DC\uAE30\uB97C \uBE4C\uBA70 \uB05D\uB0A9\uB2C8\uB2E4. \uADF8\uB294 \uC544\uC2DC\uC2DC \uC8FC\uAD50\uC88C \uC131\uB2F9\uC758 \uBC95\uB960 \uACE0\uBB38\uC774\uC5C8\uACE0, 1209\uB144\uC5D0 \uBCA0\uB974\uB098\uB974\uB3C4 \uD615\uC81C\uC640 \uD568\uAED8 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uCCAB \uB3D9\uB8CC\uAC00 \uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC131\uC778\uACFC \uD568\uAED8 \uB3D9\uBC29\uC5D0 \uB2E4\uB140\uC628 \uB4A4, 1220\uB144\uC5D0 \uC131\uC778\uC744 \uB300\uC2E0\uD574 \uD615\uC81C\uD68C\uB97C \uB9E1\uC558\uC73C\uB098 \uC774\uB4EC\uD574\uC5D0 \uC138\uC0C1\uC744 \uB5A0\uB0AC\uC2B5\uB2C8\uB2E4."},bernardino:{t:"\uC131 \uBCA0\uB974\uB098\uB974\uB514\uB178\uB85C \uC804\uD558\uB294 \uBCBD\uD654 \uC870\uAC01",s:"\uC624\uB978\uCABD \uBC14\uAE65\uBCBD \xB7 \uBCBD\uD654 \uC870\uAC01"+Vn,d:"\uC606\uBB38 \uC704 \uC624\uB978\uCABD\uC5D0 \uD6C4\uAD11\uC744 \uB450\uB978 \uC131\uC778\uC758 \uC717\uBAB8\uB9CC \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4. \uC21C\uB840 \uC548\uB0B4\uC11C\uB294 \uC774 \uBCBD\uC5D0 \uC2DC\uC5D0\uB098\uC758 \uC131 \uBCA0\uB974\uB098\uB974\uB514\uB178\uAC00 \uADF8\uB824\uC838 \uC788\uB2E4\uACE0 \uC801\uC5C8\uB294\uB370, \uC774 \uC870\uAC01\uC774 \uADF8 \uADF8\uB9BC\uC73C\uB85C \uBCF4\uC785\uB2C8\uB2E4. \uBCA0\uB974\uB098\uB974\uB514\uB178\uB294 15\uC138\uAE30\uC5D0 \uC608\uC218\uB2D8\uC758 \uC774\uB984\uC744 \uB110\uB9AC \uACF5\uACBD\uD558\uAC8C \uD55C \uC124\uAD50\uAC00\uB85C, \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC5D0 \uBA38\uBB3C\uBA70 \uACBD\uB2F9\uC744 \uB113\uD614\uC2B5\uB2C8\uB2E4. \uBA40\uB9AC\uC11C \uCC0D\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC5D0\uC11C \uC62E\uACA8 \uC870\uAE08 \uD750\uB9BF\uD569\uB2C8\uB2E4.",img:"bernardino"},finestre:{t:"\uAC70\uCE5C \uB3CC\uBCBD\uACFC \uC791\uC740 \uCC3D",s:"\uC67C\uCABD \uBC14\uAE65\uBCBD",d:"\uC218\uBC14\uC2DC\uC624 \uC0B0\uC758 \uB3CC\uC744 \uD06C\uAE30\uB3C4 \uACE0\uB974\uC9C0 \uC54A\uAC8C \uC313\uC544 \uC62C\uB9B0 \uBCBD\uC785\uB2C8\uB2E4. 13\uC138\uAE30 \uCD08\uC5D0 \uC774 \uC131\uB2F9\uC740 \uBC18\uCBE4 \uD5C8\uBB3C\uC5B4\uC838 \uC788\uC5C8\uACE0, \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC190\uC218 \uACE0\uCCE4\uC2B5\uB2C8\uB2E4. \uCC3D\uC740 \uC544\uCE58 \uBAA8\uC591\uC758 \uC791\uC740 \uCC3D \uB450 \uAC1C\uBFD0\uC774\uC5B4\uC11C \uC548\uC740 \uB298 \uC5B4\uB451\uD569\uB2C8\uB2E4. \uC2E4\uCE21 \uD3C9\uBA74\uB3C4\uB85C \uC7AC\uBA74 \uC774\uCABD \uBCBD\uC758 \uB450\uAED8\uB294 85\uC13C\uD2F0\uBBF8\uD130\uCBE4\uC785\uB2C8\uB2E4."},retro:{t:"\uC798\uB824 \uB098\uAC04 \uC2ED\uC790\uAC00 \uBCBD\uD654",s:"\uB4B7\uBA74 \uC704\uCABD \xB7 15\uC138\uAE30 \uB9D0 \uBB34\uB835"+Vn,d:"\uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2E0 \uC608\uC218\uB2D8\uC740 \uB2E4\uB9AC\uB9CC \uB0A8\uACE0 \uC704\uCABD\uC774 \uBAA8\uB450 \uC0AC\uB77C\uC84C\uC2B5\uB2C8\uB2E4. \uC774\uACF3\uC5D0 \uC788\uB358 \uD615\uC81C\uB4E4\uC758 \uAE30\uB3C4\uC11D \uBCBD\uC744 \uD5D0 \uB54C \uD568\uAED8 \uC5C6\uC5B4\uC9C4 \uAC83\uC785\uB2C8\uB2E4. \uAC00\uC6B4\uB370\uC5D0\uC11C \uC131\uBAA8\uB2D8\uC774 \uC4F0\uB7EC\uC9C0\uC2DC\uACE0 \uC5EC\uC778\uB4E4\uC774 \uBD99\uB4E4\uBA70, \uC67C\uCABD\uC5D0 \uD478\uB978 \uC637\uC758 \uC694\uD55C\uC774 \uB450 \uC190\uC744 \uBAA8\uC73C\uACE0 \uC11C \uC788\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD\uC5D0\uC11C\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uC2ED\uC790\uAC00\uB97C \uB04C\uC5B4\uC548\uC2B5\uB2C8\uB2E4. \uC21C\uB840 \uC548\uB0B4\uC11C\uB294 \uC544\uC2DC\uC2DC\uC758 \uC548\uB4DC\uB808\uC544\uAC00 \uADF8\uB838\uB2E4\uACE0 \uD558\uACE0, \uC624\uB798\uC804\uBD80\uD130 \uD398\uB8E8\uC9C0\uB178\uC758 \uC791\uD488\uC73C\uB85C\uB3C4 \uC54C\uB824\uC838 \uC654\uC2B5\uB2C8\uB2E4.",img:"retro"},abside:{t:"\uB465\uADFC \uB4B7\uBCBD\uACFC \uC1E0\uC0B4\uBB38",s:"\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uB4B7\uBA74",d:"\uC81C\uB300\uAC00 \uC788\uB294 \uCABD\uC758 \uBCBD\uC774 \uBC18\uB2EC\uCC98\uB7FC \uB465\uAE00\uAC8C \uB098\uC640 \uC788\uC2B5\uB2C8\uB2E4. \uC591\uC606\uC5D0 \uD1B1\uB2C8\uCC98\uB7FC \uB0A8\uC740 \uB3CC\uC740 \uB4A4\uC5D0 \uC774\uC5B4\uC838 \uC788\uB358 \uC61B \uAE30\uB3C4\uC11D \uBCBD\uC758 \uD754\uC801\uC785\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC740 \uC774 \uC791\uC740 \uC131\uB2F9 \uB4A4\uC5D0 \uBAA8\uC5EC \uC2DC\uAC04\uB9C8\uB2E4 \uAE30\uB3C4\uB97C \uBC14\uCCE4\uC2B5\uB2C8\uB2E4. \uAC00\uC6B4\uB370\uC758 \uB0AE\uC740 \uC544\uCE58\uC5D0\uB294 \uC1E0\uC0B4\uBB38\uC774 \uB2EB\uD600 \uC788\uACE0, \uADF8 \uB108\uBA38\uAC00 \uBC14\uB85C \uC81C\uB300 \uB4A4\uC785\uB2C8\uB2E4."},cupola:{t:"\uB3D4",s:"\uAC08\uB808\uC544\uCD08 \uC54C\uB808\uC2DC \uC124\uACC4 \xB7 16~17\uC138\uAE30",d:'\uC791\uC740 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uB97C \uBE44\uBC14\uB78C\uC5D0\uC11C \uC9C0\uD0A4\uB824\uACE0 \uADF8 \uC704\uC5D0 \uC138\uC6B4 \uAC70\uB300\uD55C \uB3D4\uC785\uB2C8\uB2E4. 1569\uB144 3\uC6D4 25\uC77C\uC5D0 \uCCAB \uB3CC\uC744 \uB193\uC740 \uB300\uC131\uB2F9\uC740 \uBC31 \uB144\uC774 \uB118\uAC8C \uAC78\uB824 1679\uB144\uC5D0 \uC644\uC131\uB418\uC5C8\uC2B5\uB2C8\uB2E4. 1832\uB144 \uC9C0\uC9C4\uC73C\uB85C \uB300\uC131\uB2F9\uC774 \uD06C\uAC8C \uBB34\uB108\uC84C\uC744 \uB54C\uB3C4 \uB3D4\uC740 \uBB34\uB108\uC9C0\uC9C0 \uC54A\uC544, \uADF8 \uC544\uB798 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uB3C4 \uBB34\uC0AC\uD588\uC2B5\uB2C8\uB2E4. \uC548\uCABD \uB108\uBE44\uB294 20\uBBF8\uD130\uCBE4\uC774\uACE0, \uBC14\uB2E5\uC5D0\uC11C \uAF2D\uB300\uAE30\uAE4C\uC9C0\uB294 75\uBBF8\uD130\uC785\uB2C8\uB2E4. \uAF2D\uB300\uAE30\uC758 \uB465\uADFC \uBE5B\uCC3D\uC5D0\uB294 \uB77C\uD2F4\uC5B4\uB85C "\uCC9C\uC0AC\uB4E4\uC758 \uC5EC\uC655\uB2D8, \uAE30\uBED0\uD558\uC18C\uC11C"\uB77C\uACE0 \uB458\uB7EC \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4.'},pend_chiara:{t:"\uC218\uB3C4\uBCF5\uC744 \uBC1B\uB294 \uC131\uB140 \uD074\uB77C\uB77C",s:"\uD504\uB780\uCCB4\uC2A4\uCF54 \uC544\uD53C\uC544\uB2C8 \xB7 1757\uB144",d:"1212\uB144 \uC131\uC9C0\uC8FC\uC77C \uBC24, \uADC0\uC871\uC758 \uB538 \uD074\uB77C\uB77C\uAC00 \uC9D1\uC744 \uB098\uC640 \uC774\uACF3 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uB85C \uC654\uC2B5\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC774 \uD683\uBD88\uC744 \uB4E4\uACE0 \uB9DE\uC774\uD588\uACE0, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uD074\uB77C\uB77C\uC758 \uBA38\uB9AC\uB97C \uC790\uB974\uACE0 \uAC70\uCE5C \uC637\uC744 \uC785\uD600 \uC8FC\uC5C8\uC2B5\uB2C8\uB2E4. \uD074\uB77C\uB77C\uD68C\uAC00 \uC2DC\uC791\uB41C \uBC24\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uBCBD\uD654\uB97C \uCC0D\uC740 \uC0AC\uC9C4\uC785\uB2C8\uB2E4.",img:"pend1"},pend_bona:{t:"\uC131\uC778\uC758 \uC0DD\uC560\uB97C \uC4F0\uB294 \uC131 \uBCF4\uB098\uBCA4\uD22C\uB77C",s:"\uD504\uB780\uCCB4\uC2A4\uCF54 \uC544\uD53C\uC544\uB2C8 \xB7 1757\uB144",d:"\uC131 \uBCF4\uB098\uBCA4\uD22C\uB77C\uAC00 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0DD\uC560\uB97C \uAE00\uB85C \uC4F0\uB294 \uBAA8\uC2B5\uC785\uB2C8\uB2E4. \uB3D4\uC744 \uBC1B\uCE58\uB294 \uC138\uBAA8\uAF34 \uBA74 \uB124 \uACF3\uC5D0\uB294 \uD615\uC81C\uD68C\uC758 \uCC3D\uC124\uC790 \uD504\uB780\uCE58\uC2A4\uCF54, \uADF8\uC5D0\uAC8C \uC774 \uC131\uB2F9\uC744 \uB0B4\uC900 \uBCA0\uB124\uB515\uD1A0\uD68C \uC218\uB3C4\uC790\uB4E4, \uD074\uB77C\uB77C, \uBCF4\uB098\uBCA4\uD22C\uB77C\uAC00 \uCC28\uB840\uB85C \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC55E\uCABD \uB450 \uBA74\uC740 \uC4F8 \uC218 \uC788\uB294 \uC0AC\uC9C4\uC774 \uC5C6\uC5B4 \uC774 \uC571\uC5D0\uC11C\uB294 \uBE44\uC6CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"pend2"},david:{t:"\uC608\uC5B8\uC790 \uB2E4\uC717",s:"\uC870\uC544\uD0A4\uB178 \uADF8\uB78C\uD53C\uB2C8\uC758 \uC11D\uACE0\uC0C1",d:"\uC655\uAD00\uC744 \uC4F4 \uC784\uAE08 \uB2E4\uC717\uC774 \uC624\uB978\uC190\uC744 \uB4E4\uACE0 \uB9D0\uC500\uC744 \uC0C8\uAE34 \uB450\uB8E8\uB9C8\uB9AC\uC5D0 \uC67C\uC190\uC744 \uC5B9\uC5C8\uC2B5\uB2C8\uB2E4. \uB3D4\uC744 \uBC1B\uCE58\uB294 \uB124 \uAE30\uB465\uC5D0 \uAD6C\uC57D\uC758 \uC778\uBB3C\uC774 \uD55C \uBD84\uC529 \uC11C\uC11C, \uAC00\uC6B4\uB370\uC758 \uC791\uC740 \uC131\uB2F9\uC744 \uBC14\uB77C\uBD05\uB2C8\uB2E4. \uB2E4\uC717\uC740 \uD558\uB290\uB2D8\uC744 \uCC2C\uBBF8\uD558\uB294 \uC2DC\uD3B8\uC744 \uB178\uB798\uD55C \uC784\uAE08\uC73C\uB85C \uC804\uD574\uC9D1\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB3C4 \uB9C8\uC9C0\uB9C9 \uC21C\uAC04\uC5D0 \uC2DC\uD3B8\uC744 \uB178\uB798\uD558\uBA70 \uD558\uB290\uB2D8\uAED8 \uAC14\uC2B5\uB2C8\uB2E4.",img:"david"},isaia:{t:"\uC608\uC5B8\uC790 \uC774\uC0AC\uC57C",s:"\uC870\uC544\uD0A4\uB178 \uADF8\uB78C\uD53C\uB2C8\uC758 \uC11D\uACE0\uC0C1",d:"\uB450\uB8E8\uB9C8\uB9AC\uB97C \uB4E0 \uC774\uC0AC\uC57C\uC785\uB2C8\uB2E4. \uB3D9\uC815\uB140\uAC00 \uC544\uB4E4\uC744 \uB0B3\uC73C\uB9AC\uB77C\uB294 \uB9D0\uC500\uC744 \uB0A8\uAE34 \uC608\uC5B8\uC790\uC5EC\uC11C, \uC131\uBAA8\uB2D8\uAED8 \uBC14\uCE5C \uC131\uB2F9\uC5D0 \uC798 \uC5B4\uC6B8\uB9BD\uB2C8\uB2E4. \uC55E\uCABD \uB450 \uAE30\uB465\uC758 \uBCBD\uAC10\uC5D0\uB3C4 \uC0C1\uC774 \uC788\uC9C0\uB9CC, \uC4F8 \uC218 \uC788\uB294 \uC0AC\uC9C4\uC774 \uC5C6\uC5B4 \uC774 \uC571\uC5D0\uC11C\uB294 \uBE44\uC6CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"isaia"},quadri:{t:"\uC6A9\uC11C\uB97C \uCCAD\uD558\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uC67C\uCABD \uAE30\uB465 \xB7 \uB098\uBB34 \uC561\uC790\uC758 \uC720\uD654",d:"\uAD6C\uB984 \uC704\uC5D0 \uC608\uC218\uB2D8\uACFC \uC131\uBAA8\uB2D8\uC774 \uC549\uC544 \uACC4\uC2DC\uACE0, \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB4F1\uC744 \uBCF4\uC778 \uCC44 \uB450 \uD314\uC744 \uBC8C\uB824 \uBB34\uB98E\uC744 \uAFC7\uC5C8\uC2B5\uB2C8\uB2E4. \uC591\uC606\uC5D0\uC11C \uCC9C\uC0AC\uB4E4\uC774 \uC9C0\uCF1C\uBD05\uB2C8\uB2E4. \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uC6A9\uC11C\uB97C \uCCAD\uD558\uB294 \uC7A5\uBA74\uC73C\uB85C \uBCF4\uC785\uB2C8\uB2E4. \uB204\uAC00 \uC5B8\uC81C \uADF8\uB838\uB294\uC9C0\uB294 \uC790\uB8CC\uC5D0\uC11C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",img:"quadro1"},quadri2:{t:"\uC6A9\uC11C\uB97C \uC54C\uB9AC\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uC624\uB978\uCABD \uAE30\uB465 \xB7 \uB098\uBB34 \uC561\uC790\uC758 \uC720\uD654",d:"\uBD89\uC740 \uCC9C\uC744 \uB450\uB978 \uB2E8 \uC704\uC5D0\uC11C \uC218\uB3C4\uBCF5\uC744 \uC785\uC740 \uC774\uAC00 \uC190\uC744 \uB4E4\uC5B4 \uBAA8\uC778 \uC0AC\uB78C\uB4E4\uC5D0\uAC8C \uB9D0\uD558\uACE0, \uADF8 \uB4A4\uC5D0 \uC8FC\uAD50\uB4E4\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC8FC\uAD50\uB4E4 \uC55E\uC5D0\uC11C \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uC6A9\uC11C\uB97C \uC54C\uB9AC\uB294 \uC7A5\uBA74\uC73C\uB85C \uBCF4\uC785\uB2C8\uB2E4. \uB9DE\uC740\uD3B8 \uADF8\uB9BC\uACFC \uC9DD\uC744 \uC774\uB8F9\uB2C8\uB2E4. \uB204\uAC00 \uC5B8\uC81C \uADF8\uB838\uB294\uC9C0\uB294 \uC790\uB8CC\uC5D0\uC11C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",img:"quadro2"},pend_fr1:{t:"\uB3D4 \uBC11\uC758 \uADF8\uB9BC, \uC815\uBB38 \uCABD \uC624\uB978\uD3B8",s:"\uD504\uB780\uCCB4\uC2A4\uCF54 \uC544\uD53C\uC544\uB2C8 \xB7 1757\uB144",d:"\uB3D4\uC744 \uBC1B\uCE58\uB294 \uB124 \uC138\uBAA8\uAF34 \uBA74\uC5D0 \uADF8\uB9B0 \uADF8\uB9BC \uAC00\uC6B4\uB370 \uD558\uB098\uC785\uB2C8\uB2E4. \uCC9C\uC0AC\uB4E4\uC774 \uAE00\uC774 \uC801\uD78C \uAE34 \uB760\uB97C \uB4E4\uACE0 \uC788\uACE0, \uADF8 \uC544\uB798\uC5D0 \uC0AC\uB78C\uB4E4\uC774 \uBAA8\uC5EC \uC788\uC2B5\uB2C8\uB2E4. \uC5B4\uB5A4 \uC7A5\uBA74\uC778\uC9C0\uB294 \uC790\uB8CC\uC5D0\uC11C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC544\uB798\uC5D0\uC11C \uC62C\uB824\uB2E4\uBCF8 \uC0AC\uC9C4\uC744 \uD3B4\uC11C \uBD99\uC600\uAE30 \uB54C\uBB38\uC5D0 \uBAA8\uC591\uC774 \uC870\uAE08 \uB298\uC5B4\uB098 \uC788\uC2B5\uB2C8\uB2E4."},pend_fr2:{t:"\uB3D4 \uBC11\uC758 \uADF8\uB9BC, \uC815\uBB38 \uCABD \uC67C\uD3B8",s:"\uD504\uB780\uCCB4\uC2A4\uCF54 \uC544\uD53C\uC544\uB2C8 \xB7 1757\uB144",d:"\uD478\uB978 \uD558\uB298 \uC544\uB798 \uC218\uB3C4\uBCF5\uC744 \uC785\uC740 \uD615\uC81C\uB4E4\uC774 \uBAA8\uC5EC \uC788\uACE0, \uCC9C\uC0AC\uAC00 \uAE00\uC774 \uC801\uD78C \uB760\uB97C \uD3BC\uCCD0 \uB4ED\uB2C8\uB2E4. \uC5B4\uB5A4 \uC7A5\uBA74\uC778\uC9C0\uB294 \uC790\uB8CC\uC5D0\uC11C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uC544\uB798\uB294 \uC0AC\uC9C4\uC5D0\uC11C \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uC791\uC740 \uD0D1\uC5D0 \uAC00\uB824\uC838 \uC788\uC5B4, \uC9C0\uC5B4\uB0B4\uC9C0 \uC54A\uACE0 \uD750\uB9AC\uAC8C \uB450\uC5C8\uC2B5\uB2C8\uB2E4."},tomba:{t:"\uAE30\uB465\uC5D0 \uB9E4\uB2EC\uB9B0 \uBB34\uB364 \uAE30\uB150\uBB3C",s:"\uD1B0\uB9C8\uC18C \uB9AC\uAE30\uC758 \uC791\uD488\uC73C\uB85C \uBCF4\uC784 \xB7 1764\uB144 \xB7 \uD770 \uB3CC",d:"\uCC9C\uC774 \uBB3C\uACB0\uCE58\uB4EF \uB298\uC5B4\uC9C0\uACE0, \uAC00\uC6B4\uB370 \uB465\uADFC \uD310\uC5D0 \uC5BC\uAD74\uC774 \uC0C8\uACA8\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC544\uB798\uC5D0\uB294 \uD574\uACE8\uC774 \uC788\uC5B4 \uC8FD\uC74C\uC744 \uB5A0\uC62C\uB9AC\uAC8C \uD569\uB2C8\uB2E4. \uC790\uB8CC\uC5D0\uB294 \uB85C\uB9C8\uC758 \uC870\uAC01\uAC00 \uD1B0\uB9C8\uC18C \uB9AC\uAE30\uAC00 \uB9CC\uB4E0 \uD14C\uB808\uC0AC \uD31C\uD544\uB9AC \uADF8\uB9B4\uB85C\uC758 \uBB34\uB364\uC774 \uB3D4 \uC55E \uAE30\uB465\uC5D0 \uC788\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uB2E4\uB9CC \uC790\uB8CC\uB294 \uC67C\uCABD \uAE30\uB465\uC774\uB77C\uACE0 \uC801\uC5C8\uACE0, \uC67C\uCABD\uC5D0\uB3C4 \uB2E4\uB978 \uAE30\uB150\uBB3C\uC774 \uC788\uC5B4 \uC5B4\uB290 \uCABD\uC778\uC9C0\uB294 \uD655\uC778\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.",img:"tomba"},lapide:{t:"\uB2E4\uC2DC \uC138\uC6B4 \uC77C\uC744 \uC801\uC740 \uBE44\uBB38",s:"\uB77C\uD2F4\uC5B4 \uBE44\uBB38 \xB7 1840\uB144 \uBB34\uB835",d:"1832\uB144 3\uC6D4\uC758 \uC9C0\uC9C4\uC73C\uB85C \uC131\uB2F9\uC774 \uAC70\uC758 \uBB34\uB108\uC84C\uACE0, \uAD50\uD669 \uADF8\uB808\uACE0\uB9AC\uC624 16\uC138 \uB54C\uC778 1836\uB144\uC5D0 \uD070 \uACF5\uC0AC\uB97C \uC2DC\uC791\uD588\uB2E4\uACE0 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uAC74\uCD95\uAC00 \uB8E8\uC774\uC9C0 \uD3F4\uB808\uD2F0\uAC00 \uBB34\uB108\uC9C4 \uCC9C\uC7A5\uACFC \uAE30\uB465\uC744 \uB354 \uB098\uC740 \uBAA8\uC2B5\uC73C\uB85C \uB418\uC0B4\uB824, 1840\uB144 8\uC6D4\uC5D0 \uB9C8\uCCE4\uC2B5\uB2C8\uB2E4. \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uB294 \uADF8 \uC9C0\uC9C4\uC5D0\uB3C4 \uBB34\uB108\uC9C0\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",img:"lapide"},addolorata:{t:"\uC2AC\uD514\uC758 \uC131\uBAA8\uC0C1",s:"\uC131\uCCB4 \uACBD\uB2F9 \uC785\uAD6C \uACC1 \xB7 \uC720\uB9AC \uBB38\uC744 \uB2E8 \uB098\uBB34 \uC7A5",d:'\uD478\uB978 \uC637\uC744 \uC785\uC740 \uC131\uBAA8\uB2D8\uAED8\uC11C \uB450 \uC190\uC744 \uBAA8\uC73C\uACE0 \uACE0\uAC1C\uB97C \uC219\uC774\uACE0 \uACC4\uC2ED\uB2C8\uB2E4. \uAC00\uC2B4\uC5D0\uB294 \uCE7C\uC774 \uAF42\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC2DC\uBA54\uC628\uC774 "\uB2F9\uC2E0\uC758 \uC601\uD63C\uC774 \uCE7C\uC5D0 \uAFF0\uCC14\uB9B4 \uAC83\uC785\uB2C8\uB2E4"\uB77C\uACE0 \uD55C \uB8E8\uCE74 \uBCF5\uC74C 2\uC7A5\uC758 \uB9D0\uC744 \uB098\uD0C0\uB0C5\uB2C8\uB2E4. \uC544\uB4DC\uB2D8\uC758 \uC218\uB09C\uC744 \uD568\uAED8 \uACAA\uC73C\uC2E0 \uC5B4\uBA38\uB2C8\uC758 \uBAA8\uC2B5\uC785\uB2C8\uB2E4.',img:"addol"},porta_a:{t:"\uC131\uCCB4 \uACBD\uB2F9\uC73C\uB85C \uAC00\uB294 \uC67C\uCABD \uBB38",s:"\uBD89\uC740 \uB3CC \uAE30\uB465\uACFC \uD770 \uC870\uAC01",d:'\uBD89\uC740 \uAE30\uB465 \uC704\uC5D0 \uD770 \uAF43\uC904\uACFC \uCC9C\uC0AC\uB4E4\uC774 \uADF8\uB9BC\uC744 \uB458\uB7EC\uC2F8\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uADF8\uB9BC\uC5D0\uB294 \uAC80\uC740 \uC218\uB3C4\uBCF5\uC744 \uC785\uC740 \uC774\uAC00 \uBCF4\uC774\uB294\uB370, \uB204\uAD6C\uC778\uC9C0\uB294 \uC790\uB8CC\uC5D0\uC11C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC1E0\uBB38 \uC704\uC5D0\uB294 \uB77C\uD2F4\uC5B4\uB85C "\uBCF4\uB77C, \uCC9C\uC0AC\uB4E4\uC758 \uBE75"\uC774\uB77C\uACE0 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC131\uCCB4\uB97C \uBAA8\uC2E0 \uACBD\uB2F9\uC758 \uBB38\uC774\uB77C\uB294 \uB73B\uC785\uB2C8\uB2E4. \uAE30\uB465\uC5D0 \uAC00\uB824 \uC0AC\uC9C4\uC5D0 \uB098\uC624\uC9C0 \uC54A\uC740 \uC624\uB978\uCABD \uB05D\uC740 \uC67C\uCABD\uACFC \uAC19\uC740 \uBAA8\uC591\uC73C\uB85C \uCC44\uC6E0\uC2B5\uB2C8\uB2E4.',img:"portA"},porta_b:{t:"\uC131\uCCB4 \uACBD\uB2F9\uC73C\uB85C \uAC00\uB294 \uC624\uB978\uCABD \uBB38",s:"\uCD08\uB85D \uB3CC \uAE30\uB465\uACFC \uAE08\uBE5B \uC7A5\uC2DD",d:'\uCD08\uB85D \uAE30\uB465 \uC704\uC758 \uBB34\uB300 \uAC19\uC740 \uC790\uB9AC\uC5D0\uC11C \uD55C \uC0AC\uB78C\uC774 \uBB34\uB98E\uC744 \uAFC7\uACE0, \uCC9C\uC0AC\uAC00 \uB0B4\uB824\uC635\uB2C8\uB2E4. \uAC9F\uC138\uB9C8\uB2C8\uC5D0\uC11C \uAE30\uB3C4\uD558\uC2DC\uB294 \uC608\uC218\uB2D8\uC758 \uBAA8\uC2B5\uC73C\uB85C \uBCF4\uC785\uB2C8\uB2E4. \uC1E0\uBB38 \uC704\uC5D0\uB294 \uB77C\uD2F4\uC5B4\uB85C "\uC640\uC11C \uC8FC\uB2D8\uC744 \uD760\uC22D\uD558\uC138"\uB77C\uACE0 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uBB38\uC73C\uB85C \uB4E4\uC5B4\uAC00\uBA74 \uC131\uCCB4 \uACBD\uB2F9\uC785\uB2C8\uB2E4.',img:"portB"},statua_f:{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC0C1",s:"\uB098\uBB34\uC5D0 \uAE08\uBE5B\uC744 \uC785\uD78C \uC870\uAC01 \xB7 \uB193\uC778 \uC790\uB9AC\uB294 \uC9D0\uC791",d:'\uD55C \uC190\uC744 \uBC8C\uB9AC\uACE0 \uACE0\uAC1C\uB97C \uB4E4\uC5B4 \uD558\uB298\uC744 \uBC14\uB77C\uBCF4\uB294 \uC131\uC778\uC785\uB2C8\uB2E4. \uB2E4\uB978 \uC190\uC5D0\uB294 \uC2ED\uC790\uAC00\uB97C \uB4E4\uC5C8\uACE0, \uBC1C\uCE58\uC5D0\uB294 \uD574\uACE8\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uD574\uACE8\uC740 \uC8FD\uC74C\uC744 \uB450\uB824\uC6CC\uD558\uC9C0 \uC54A\uACE0 "\uC790\uB9E4"\uB77C\uACE0 \uBD80\uB978 \uC131\uC778\uC744 \uB5A0\uC62C\uB9AC\uAC8C \uD569\uB2C8\uB2E4. \uC0AC\uC9C4\uC5D0\uB294 \uC790\uB9AC\uAC00 \uC801\uD600 \uC788\uC9C0 \uC54A\uC544, \uC815\uBB38 \uC548\uCABD\uC5D0 \uB450\uC5C8\uC2B5\uB2C8\uB2E4.',img:"fra"},statua_c:{t:"\uC131\uB140 \uD074\uB77C\uB77C\uC758 \uC0C1",s:"\uB098\uBB34\uC5D0 \uAE08\uBE5B\uC744 \uC785\uD78C \uC870\uAC01 \xB7 \uB193\uC778 \uC790\uB9AC\uB294 \uC9D0\uC791",d:"\uC131\uCCB4\uB97C \uBAA8\uC2E0 \uADF8\uB987\uC744 \uB192\uC774 \uB4E0 \uC131\uB140\uC785\uB2C8\uB2E4. 1240\uB144 \uAD70\uC778\uB4E4\uC774 \uC0B0 \uB2E4\uBBF8\uC544\uB178 \uC218\uB3C4\uC6D0\uC5D0 \uCCD0\uB4E4\uC5B4\uC654\uC744 \uB54C, \uD074\uB77C\uB77C\uAC00 \uC131\uCCB4 \uC55E\uC5D0\uC11C \uAE30\uB3C4\uD558\uC790 \uBB3C\uB7EC\uAC14\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4. \uC0AC\uC9C4\uC5D0\uB294 \uC790\uB9AC\uAC00 \uC801\uD600 \uC788\uC9C0 \uC54A\uC544, \uC815\uBB38 \uC548\uCABD\uC5D0 \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",img:"chi"},pulpito:{t:"\uB098\uBB34 \uAC15\uB860\uB300",s:"\uC81C\uB300 \uC55E \uC67C\uCABD \uBCBD",d:"\uB9C8\uC774\uD06C\uAC00 \uC5C6\uB358 \uC2DC\uC808, \uC124\uAD50\uD558\uB294 \uC774\uAC00 \uC5EC\uAE30\uC5D0 \uC62C\uB77C \uB9D0\uC500\uC744 \uC804\uD588\uC2B5\uB2C8\uB2E4. \uC704\uC758 \uC9C0\uBD95\uC740 \uBAA9\uC18C\uB9AC\uAC00 \uD769\uC5B4\uC9C0\uC9C0 \uC54A\uACE0 \uC544\uB798\uB85C \uD37C\uC9C0\uAC8C \uB3D5\uC2B5\uB2C8\uB2E4. \uC55E\uBA74\uC740 \uC78E\uACFC \uBB38\uC7A5 \uBB34\uB2AC\uB85C \uBE7D\uBE7D\uD558\uAC8C \uC0C8\uACBC\uC2B5\uB2C8\uB2E4. \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uB9CC\uB4E4\uC5C8\uACE0, \uBCBD\uC5D0\uC11C\uC758 \uC815\uD655\uD55C \uC790\uB9AC\uB294 \uC9D0\uC791\uC785\uB2C8\uB2E4."},pala:{t:"\uC8FC\uB2D8 \uD0C4\uC0DD \uC608\uACE0\uC640 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uC6A9\uC11C",s:"\uBE44\uD14C\uB974\uBCF4\uC758 \uC77C\uB77C\uB9AC\uC624 \uC0AC\uC81C \xB7 1393\uB144",d:"\uAC00\uC6B4\uB370 \uD070 \uC7A5\uBA74\uC740 \uAC00\uBE0C\uB9AC\uC5D8 \uCC9C\uC0AC\uAC00 \uB9C8\uB9AC\uC544\uAED8 \uC608\uC218\uB2D8\uC758 \uD0C4\uC0DD\uC744 \uC54C\uB9AC\uB294 \uBAA8\uC2B5\uC785\uB2C8\uB2E4. \uADF8 \uC704\uC5D0\uC11C\uB294 \uC608\uC218\uB2D8\uACFC \uC131\uBAA8\uB2D8\uC774 \uCC9C\uC0AC\uB4E4\uC5D0 \uB458\uB7EC\uC2F8\uC5EC \uC6A9\uC11C\uB97C \uCCAD\uD558\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uB9DE\uC774\uD558\uC2ED\uB2C8\uB2E4. \uC624\uB978\uCABD\uC5D0\uB294 \uAC00\uC2DC\uB364\uBD88\uC5D0 \uBAB8\uC744 \uB358\uC9C4 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uB450 \uCC9C\uC0AC\uC5D0\uAC8C \uC774\uB04C\uB824 \uAC00\uB294 \uBAA8\uC2B5\uC774, \uC67C\uCABD\uC5D0\uB294 \uAD50\uD669 \uD638\uB178\uB9AC\uC624 3\uC138\uC5D0\uAC8C \uD5C8\uB77D\uC744 \uBC1B\uACE0 \uC0AC\uB78C\uB4E4\uC5D0\uAC8C \uC6A9\uC11C\uB97C \uC54C\uB9AC\uB294 \uBAA8\uC2B5\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB9E8 \uC544\uB798\uC5D0\uB294 \uC0B0\uC81C\uBBF8\uB2C8\uC758 \uD504\uB780\uCE58\uC2A4\uCF54 \uD615\uC81C\uAC00 \uD5CC\uAE08\uC744 \uBAA8\uC544, \uC804\uC7C1\uACFC \uAD76\uC8FC\uB9BC \uC18D\uC5D0\uC11C 8\uC6D4\uC5D0 \uC2DC\uC791\uD574 11\uC6D4\uC5D0 \uB9C8\uCCE4\uB2E4\uACE0 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC77C\uB77C\uB9AC\uC624 \uC0AC\uC81C\uC758 \uB2E4\uB978 \uADF8\uB9BC\uC740 \uC54C\uB824\uC9C4 \uAC83\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",img:"pala"},altarino:{t:"\uC791\uC740 \uB3CC \uC81C\uB300",s:"\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uC81C\uB300",d:"\uD615\uC81C\uD68C\uAC00 \uD0DC\uC5B4\uB09C \uC131\uB2F9\uC758 \uC81C\uB300\uC785\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 1209\uB144 \uBB34\uB835 \uC774\uACF3\uC5D0\uC11C, \uC608\uC218\uB2D8\uAED8\uC11C \uC81C\uC790\uB4E4\uC744 \uBCF4\uB0B4\uC2DC\uBA70 \uC544\uBB34\uAC83\uB3C4 \uC9C0\uB2C8\uC9C0 \uB9D0\uB77C\uACE0 \uD558\uC2E0 \uBCF5\uC74C\uC744 \uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uADF8\uB294 \uBC14\uB85C \uC2E0\uC744 \uBC97\uACE0 \uC9C0\uD321\uC774\uB97C \uB193\uACE0, \uD5C8\uB9AC\uB760 \uB300\uC2E0 \uB048\uC744 \uB458\uB800\uC2B5\uB2C8\uB2E4. \uBCF5\uC74C\uB300\uB85C \uC0AC\uB294 \uC0B6\uC774 \uC5EC\uAE30\uC11C \uC2DC\uC791\uB418\uC5C8\uC2B5\uB2C8\uB2E4."},pietre:{t:"\uC190\uAE38\uC5D0 \uB2F3\uC740 \uB3CC",s:"\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uC548\uBCBD",d:'\uC548\uC5D0\uB294 \uC81C\uB2E8\uD654 \uB9D0\uACE0 \uAFB8\uBC08\uC774 \uAC70\uC758 \uC5C6\uC2B5\uB2C8\uB2E4. \uAC80\uAC8C \uADF8\uC744\uB9AC\uACE0 \uB9E4\uB044\uB7EC\uC6CC\uC9C4 \uB3CC\uC740 \uD314\uBC31 \uB144 \uB3D9\uC548 \uCC3E\uC544\uC628 \uC21C\uB840\uC790\uB4E4\uC758 \uC190\uACFC \uB4F1\uBD88\uC774 \uB9CC\uB4E0 \uAC83\uC785\uB2C8\uB2E4. \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uB294 "\uC791\uC740 \uBAAB"\uC774\uB77C\uB294 \uB73B\uC785\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC774 \uC774\uB984\uCC98\uB7FC \uC791\uACE0 \uAC00\uB09C\uD55C \uACF3\uC744 \uD615\uC81C\uB4E4\uC758 \uC9D1\uC73C\uB85C \uC0BC\uC558\uC2B5\uB2C8\uB2E4.'},finestra:{t:"\uAE4A\uC740 \uCC3D",s:"\uC67C\uCABD \uC548\uBCBD",d:"\uB450\uAEBC\uC6B4 \uB3CC\uBCBD\uC744 \uC548\uCABD\uC73C\uB85C \uB113\uAC8C \uBC8C\uB824 \uD30C\uC11C, \uC791\uC740 \uCC3D\uC73C\uB85C \uB4E4\uC5B4\uC628 \uBE5B\uC774 \uC548\uC5D0 \uACE0\uB8E8 \uD37C\uC9C0\uAC8C \uD588\uC2B5\uB2C8\uB2E4. \uC544\uB798\uD131\uC740 \uBE44\uC2A4\uB4EC\uD558\uACE0, \uC704\uC5D0\uB294 \uBCBD\uB3CC\uB85C \uB0AE\uC740 \uC544\uCE58\uB97C \uB458\uB800\uC73C\uBA70, \uCC3D\uC5D0\uB294 \uC1E0\uCC3D\uC0B4\uC774 \uB07C\uC6CC\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uCC3D \uC544\uB798\uC5D0\uB294 \uC81C\uB300\uB97C \uBC14\uB77C\uBCF4\uB294 \uC9E7\uC740 \uC7A5\uADA4 \uC758\uC790\uAC00 \uC904\uC9C0\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uC21C\uB840\uC790\uB4E4\uC740 \uC5EC\uAE30\uC5D0 \uC549\uAC70\uB098 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uAE30\uB3C4\uD569\uB2C8\uB2E4."},nicchia:{t:"\uBCBD\uC5D0 \uD30C\uC778 \uC791\uC740 \uBCBD\uAC10",s:"\uC624\uB978\uCABD \uC548\uBCBD",d:"\uB3CC\uBCBD\uC744 \uB124\uBAA8\uB098\uAC8C \uD30C\uB0B8 \uC790\uB9AC\uC785\uB2C8\uB2E4. \uBCF8\uB798 \uBB34\uC5C7\uC5D0 \uC37C\uB294\uC9C0\uB294 \uC790\uB8CC\uC5D0\uC11C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD398\uB8E8\uC790 \uB300\uD559\uC758 \uC2E4\uCE21 \uB2E8\uBA74\uB3C4\uC5D0 \uADF8\uB824\uC9C4 \uC790\uB9AC\uC640 \uD06C\uAE30\uC5D0 \uB9DE\uCD94\uC5C8\uACE0, \uAE4A\uC774\uB294 \uC9D0\uC791\uD588\uC2B5\uB2C8\uB2E4."},porta_lato:{t:"\uB098\uC911\uC5D0 \uB0B8 \uC606\uBB38",s:"\uC624\uB978\uCABD \uBC14\uAE65\uBCBD \xB7 14\uC138\uAE30",d:"\uC774 \uBB38\uC740 \uCC98\uC74C\uBD80\uD130 \uC788\uB358 \uAC83\uC774 \uC544\uB2C8\uB77C 14\uC138\uAE30\uC5D0 \uC0C8\uB85C \uB0C8\uC2B5\uB2C8\uB2E4. \uC6A9\uC11C\uB97C \uCCAD\uD558\uB7EC \uC624\uB294 \uC21C\uB840\uC790\uAC00 \uBAB0\uB824\uB4E4\uC790, \uC55E\uBB38\uC73C\uB85C \uB4E4\uC5B4\uC628 \uC774\uB4E4\uC774 \uC606\uC73C\uB85C \uB098\uAC08 \uC218 \uC788\uAC8C \uD55C \uAC83\uC785\uB2C8\uB2E4. \uC791\uC740 \uC131\uB2F9\uC5D0 \uBE44\uD574 \uBB38\uC774 \uC720\uB09C\uD788 \uD070 \uAE4C\uB2ED\uC774 \uC5EC\uAE30\uC5D0 \uC788\uC2B5\uB2C8\uB2E4."},stelle:{t:"\uBCC4\uC774 \uBE5B\uB098\uB294 \uCC9C\uC7A5",s:"\uC81C\uB300 \uC704 \uCC9C\uC7A5 \xB7 \uBCBD\uD654"+Fg,d:"\uC81C\uB300 \uC704 \uCC9C\uC7A5\uC740 \uC9D9\uC740 \uB0A8\uC0C9 \uD558\uB298\uC5D0 \uD770 \uBCC4\uC774 \uAC00\uB4DD\uD569\uB2C8\uB2E4. \uAC00\uC6B4\uB370 \uC591\uCABD\uC5D0\uB294 \uBE5B\uC0B4\uC744 \uB450\uB978 \uB465\uADFC \uBB34\uB2AC\uAC00 \uD558\uB098\uC529 \uC788\uC2B5\uB2C8\uB2E4. \uBCC4 \uD558\uB298\uC758 \uC55E\uB4A4\uB85C\uB294 \uAF43\uBB34\uB2AC \uB760\uAC00 \uC544\uCE58\uCC98\uB7FC \uB458\uB7EC \uC788\uACE0, \uC544\uB798\uCABD\uC740 \uCE60\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC14\uC2B5\uB2C8\uB2E4. \uBC14\uB85C \uC55E \uAF2D\uB300\uAE30\uC5D0\uB294 \uC9C0\uBD95\uAE4C\uC9C0 \uB6AB\uB9B0 \uC791\uC740 \uAD6C\uBA4D\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uAD00\uAD6C \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uC790\uB9AC\uC640 \uBB34\uB2AC\uB97C \uB9DE\uCD94\uC5B4 \uC0C8\uB85C \uADF8\uB838\uACE0, \uC0AC\uC9C4\uC5D0 \uB098\uC624\uC9C0 \uC54A\uB294 \uC55E\uCABD \uAF2D\uB300\uAE30\uC758 \uBB34\uB2AC\uB294 \uC9D0\uC791\uD574 \uADF8\uB838\uC2B5\uB2C8\uB2E4.",img:"volta"},transito_f:{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC8FD\uC74C",s:"\uB3C4\uBA54\uB2C8\uCF54 \uBE0C\uB8E8\uC2A4\uD0A4 \xB7 1886\uB144 \xB7 \uACBD\uB2F9 \uBC14\uAE65\uBCBD",d:"\uBA38\uB9AC\uC5D0 \uBE5B\uC744 \uB450\uB978 \uC131\uC778\uC774 \uB545\uC5D0 \uB204\uC6CC \uC788\uACE0, \uD615\uC81C\uB4E4\uC774 \uBB34\uB98E\uC744 \uAFC7\uACE0 \uB458\uB7EC\uC549\uC544 \uC2AC\uD37C\uD569\uB2C8\uB2E4. \uC704\uC5D0\uC11C\uB294 \uCC9C\uC0AC\uB4E4\uC774 \uB0B4\uB824\uC640 \uC131\uC778\uC744 \uB9DE\uC774\uD569\uB2C8\uB2E4. \uC624\uB978\uCABD \uBB38 \uC55E\uC5D0\uB294 \uB450 \uC5EC\uC778\uC774 \uC11C \uC788\uC2B5\uB2C8\uB2E4. \uC544\uB798\uC758 \uB3CC\uBCBD\uC740 \uC61B \uAC74\uBB3C\uC758 \uC77C\uBD80\uC785\uB2C8\uB2E4. \uC544\uB9C8 \uBCA0\uB124\uB515\uD1A0\uD68C \uC218\uB3C4\uC790\uB4E4\uC758 \uBC29\uC774\uC5C8\uB2E4\uAC00, \uCD08\uAE30 \uD615\uC81C\uB4E4\uC774 \uC553\uC744 \uB54C \uBA38\uBB34\uB294 \uBC29\uC774 \uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uAD00\uAD6C\uAC00 \uD604\uC9C0\uC5D0\uC11C \uCC0D\uC740 \uC2E4\uC81C \uBCBD\uD654 \uC0AC\uC9C4\uC785\uB2C8\uB2E4.",img:"bruschi"},cancello:{t:"\uAC74\uB108\uAC10 \uACBD\uB2F9\uC758 \uC1E0\uBB38",s:"\uBD89\uC740 \uB3CC \uBB38\uD2C0\uACFC \uC1E0\uBB38",d:'\uC774 \uBB38 \uC548\uC774 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC138\uC0C1\uC744 \uB5A0\uB09C \uBC29\uC785\uB2C8\uB2E4. "\uAC74\uB108\uAC10"\uC740 \uC774 \uC138\uC0C1\uC5D0\uC11C \uD558\uB290\uB2D8\uAED8\uB85C \uAC74\uB108\uAC14\uB2E4\uB294 \uB73B\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uC21C\uB840\uC790\uB4E4\uC740 \uB300\uAC1C \uC1E0\uBB38 \uBC16\uC5D0\uC11C \uAE30\uB3C4\uD558\uC9C0\uB9CC, \uC774 \uC571\uC5D0\uC11C\uB294 \uC548\uC73C\uB85C \uB4E4\uC5B4\uAC00 \uBCFC \uC218 \uC788\uAC8C \uBB38\uC744 \uC5F4\uC5B4 \uB450\uC5C8\uC2B5\uB2C8\uB2E4.'},robbia:{t:"\uC2ED\uC790\uAC00\uC640 \uBCF5\uC74C\uC11C\uB97C \uB4E0 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uC548\uB4DC\uB808\uC544 \uB378\uB77C \uB85C\uBE44\uC544 \xB7 1490\uB144 \uBB34\uB835 \xB7 \uC720\uC57D\uC744 \uC785\uD78C \uB3C4\uC790\uAE30",d:"\uD55C \uC190\uC5D0 \uC2ED\uC790\uAC00\uB97C, \uB2E4\uB978 \uC190\uC5D0 \uBCF5\uC74C\uC11C\uB97C \uB4E0 \uC131\uC778\uC785\uB2C8\uB2E4. \uD654\uB824\uD55C \uBE5B\uAE54 \uC5C6\uC774 \uD76C\uACE0 \uACE0\uC694\uD55C \uB3C4\uC790\uAE30\uB85C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC628\uD654\uD558\uBA74\uC11C\uB3C4 \uC2AC\uD514\uC774 \uC5B4\uB9B0 \uC5BC\uAD74\uB85C \uC774\uB984\uB09C \uC791\uD488\uC785\uB2C8\uB2E4. \uC131\uC778\uC740 \uD3C9\uC0DD \uC2ED\uC790\uAC00\uC640 \uBCF5\uC74C\uC744 \uBD99\uB4E4\uACE0 \uC0B4\uC558\uACE0, \uD558\uB290\uB2D8\uC758 \uC0AC\uB791\uC774 \uC0AC\uB791\uBC1B\uC9C0 \uBABB\uD55C\uB2E4\uBA70 \uC6B8\uC5C8\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4.",img:"tsanto"},reliquie:{t:"\uC131\uC778\uC758 \uD5C8\uB9AC\uB048",s:"\uC81C\uB300 \uAC00\uC6B4\uB370\uC758 \uC720\uBB3C\uD568",d:"\uC81C\uB300 \uAC00\uC6B4\uB370\uC758 \uC720\uBB3C\uD568\uC5D0\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB450\uB974\uB358 \uD5C8\uB9AC\uB048\uC774 \uBAA8\uC154\uC838 \uC788\uC2B5\uB2C8\uB2E4. 19\uC138\uAE30\uC5D0 \uAD50\uD669 \uBE44\uC624 9\uC138\uAC00 \uC774 \uC131\uB2F9\uC5D0 \uC900 \uAC83\uC785\uB2C8\uB2E4. \uAC00\uC8FD \uD5C8\uB9AC\uB760\uB97C \uBC84\uB9AC\uACE0 \uB450\uB978 \uC774 \uAC70\uCE5C \uB048\uC740, \uC138 \uB9E4\uB4ED\uACFC \uD568\uAED8 \uC9C0\uAE08\uB3C4 \uD504\uB780\uCE58\uC2A4\uCF54\uD68C \uC218\uB3C4\uBCF5\uC758 \uD45C\uC9C0\uC785\uB2C8\uB2E4. \uC720\uBB3C\uD568\uC740 \uBAA8\uC591\uB9CC \uB2E8\uC21C\uD558\uAC8C \uB9CC\uB4E0 \uAC83\uC785\uB2C8\uB2E4."},santi_s:{t:"\uC131 \uC548\uD1A0\uB2C8\uC624, \uC131 \uBCF4\uB098\uBCA4\uD22C\uB77C, \uC131 \uBCA0\uB77C\uB974\uB3C4",s:"\uC870\uBC18\uB2C8 \uB514 \uD53C\uC5D0\uD2B8\uB85C(\uB85C \uC2A4\uD30C\uB0D0) \xB7 1516~1520\uB144 \uBB34\uB835",d:'\uADF8\uB9BC \uC704\uC5D0 \uC774\uB984\uC774 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC67C\uCABD\uC740 \uCC45\uC744 \uB4E0 \uD30C\uB3C4\uBC14\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624\uC785\uB2C8\uB2E4. \uAC00\uC6B4\uB370\uB294 \uD654\uB824\uD55C \uB9DD\uD1A0\uB97C \uB450\uB974\uACE0 \uBD89\uC740 \uCD94\uAE30\uACBD \uBAA8\uC790\uB97C \uB4E0 \uC131 \uBCF4\uB098\uBCA4\uD22C\uB77C\uC785\uB2C8\uB2E4. \uC624\uB978\uCABD\uC758 \uC131 \uBCA0\uB77C\uB974\uB3C4\uB294 1220\uB144 \uBAA8\uB85C\uCF54\uC5D0\uC11C \uC21C\uAD50\uD55C \uD615\uC81C\uC785\uB2C8\uB2E4. \uD654\uAC00\uB294 \uC2A4\uD398\uC778\uC5D0\uC11C \uC628 \uC0AC\uB78C\uC774\uC5B4\uC11C "\uB85C \uC2A4\uD30C\uB0D0"\uB77C\uACE0 \uBD88\uB838\uC2B5\uB2C8\uB2E4.',img:"tsx"},santi_d:{t:"\uC131 \uBCA0\uB4DC\uB85C, \uC131 \uB8E8\uB3C4\uBE44\uCF54, \uC131 \uBCA0\uB974\uB098\uB974\uB514\uB178",s:"\uC870\uBC18\uB2C8 \uB514 \uD53C\uC5D0\uD2B8\uB85C(\uB85C \uC2A4\uD30C\uB0D0) \xB7 1516~1520\uB144 \uBB34\uB835",d:"\uC67C\uCABD\uC758 \uACE0\uAC1C \uC219\uC778 \uD615\uC81C\uB294 \uBCA0\uB77C\uB974\uB3C4\uC640 \uD568\uAED8 \uBAA8\uB85C\uCF54\uC5D0\uC11C \uC21C\uAD50\uD55C \uBCA0\uB4DC\uB85C\uC785\uB2C8\uB2E4. \uAC00\uC6B4\uB370\uB294 \uC9C0\uD321\uC774\uB97C \uB4E0 \uC8FC\uAD50, \uD234\uB8E8\uC988\uC758 \uC131 \uB8E8\uB3C4\uBE44\uCF54\uC785\uB2C8\uB2E4. \uC624\uB978\uCABD\uC5D0\uC11C \uC2DC\uC5D0\uB098\uC758 \uC131 \uBCA0\uB974\uB098\uB974\uB514\uB178\uAC00 \uC190\uAC00\uB77D\uC73C\uB85C \uD310\uC744 \uAC00\uB9AC\uD0B5\uB2C8\uB2E4. \uD68C\uBCBD\uC774 \uB5A8\uC5B4\uC838 \uB098\uAC04 \uC790\uB9AC\uB3C4 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4.",img:"tdx"},compagni:{t:"\uC131\uC778\uC758 \uC5EC\uC12F \uB3D9\uB8CC",s:"\uB85C \uC2A4\uD30C\uB0D0 \xB7 1516~1520\uB144 \uBB34\uB835 \xB7 \uC624\uB978\uCABD \uBCBD"+Vn,d:"\uC544\uCFE0\uB974\uC2DC\uC624, \uC2E4\uBCA0\uC2A4\uD14C\uB974, \uB8E8\uD53C\uB178, \uB9DB\uC138\uC624, \uB808\uC624, \uC5D0\uC9C0\uB514\uC624 \uD615\uC81C\uAC00 \uB098\uB780\uD788 \uC11C \uC788\uC2B5\uB2C8\uB2E4. \uC544\uCFE0\uB974\uC2DC\uC624\uB294 \uBAA8\uB85C\uCF54\uC758 \uC21C\uAD50\uC790\uC774\uACE0, \uB098\uBA38\uC9C0 \uB2E4\uC12F\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uD568\uAED8 \uC0B4\uB358 \uB3D9\uB8CC\uB4E4\uC785\uB2C8\uB2E4. \uB808\uC624\uB294 \uC131\uC778\uC758 \uACE0\uD574 \uC2E0\uBD80\uC774\uC790 \uBE44\uC11C\uC600\uACE0, \uC5D0\uC9C0\uB514\uC624\uB294 \uAE30\uB3C4\uC5D0 \uAE4A\uC774 \uC7A0\uAE30\uB358 \uD615\uC81C\uB85C \uC774\uB984\uB0AC\uC2B5\uB2C8\uB2E4. \uC21C\uB840 \uC548\uB0B4\uC11C\uC5D0\uB294 \uBCA0\uB974\uB098\uB974\uB3C4\uC640 \uC8FC\uB2C8\uD398\uB85C\uB3C4 \uADF8\uB824\uC838 \uC788\uB2E4\uACE0 \uD558\uC9C0\uB9CC, \uADF8 \uC790\uB9AC\uB294 \uC0AC\uC9C4\uC744 \uAD6C\uD558\uC9C0 \uBABB\uD574 \uBE44\uC6CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4. \uBE44\uC2A4\uB4EC\uD788 \uCC0D\uD78C \uC2E4\uC81C \uBCBD\uD654\uC758 \uC0AC\uC9C4\uC744 \uBC18\uB4EF\uD558\uAC8C \uD3C8\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD\uC5D0 \uC9C4 \uADF8\uB298\uACFC \uBE5B \uC5BC\uB8E9\uC740 \uC0AC\uC9C4\uC744 \uCC0D\uC744 \uB54C\uC758 \uAC83\uC785\uB2C8\uB2E4.",img:"compagni"},portina:{t:"\uC131\uC778 \uC2DC\uB300\uC758 \uB098\uBB34\uBB38",s:"\uC67C\uCABD \uBCBD",d:"\uC774 \uC791\uC740 \uB098\uBB34\uBB38\uC740 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC0B4\uB358 \uB54C\uC758 \uAC83\uC774\uB77C\uACE0 \uC804\uD569\uB2C8\uB2E4. \uC131\uC778\uC740 1226\uB144 9\uC6D4 \uB9D0, \uB208\uC774 \uAC70\uC758 \uBCF4\uC774\uC9C0 \uC54A\uB294 \uBAB8\uC73C\uB85C \uD615\uC81C\uB4E4\uC5D0\uAC8C \uB4E4\uB824 \uC774\uACF3\uC5D0 \uC654\uC2B5\uB2C8\uB2E4. \uC624\uB294 \uAE38\uC5D0 \uB4E4\uAC83\uC744 \uB3CC\uB9AC\uAC8C \uD558\uC5EC \uC544\uC2DC\uC2DC\uB97C \uD5A5\uD574 \uCD95\uBCF5\uD588\uB2E4\uACE0 \uD569\uB2C8\uB2E4."},qui:{t:"\uC5EC\uAE30\uC11C \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC138\uC0C1\uC744 \uB5A0\uB0AC\uC2B5\uB2C8\uB2E4",s:"Qui mor\xEC S. Francesco, 3 ottobre 1226 \xB7 \uAE00\uC528\uB294 \uC0C8\uB85C \uC0C8\uAE34 \uAC83",d:'1226\uB144 10\uC6D4 3\uC77C \uC800\uB141, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC637\uC744 \uBC97\uACE0 \uB9E8\uB545\uC5D0 \uB215\uAE30\uB97C \uCCAD\uD588\uC2B5\uB2C8\uB2E4. \uC694\uD55C \uBCF5\uC74C\uC758 \uC218\uB09C\uAE30\uB97C \uB4E3\uACE0 \uC2DC\uD3B8 142\uD3B8\uC744 \uB178\uB798\uD558\uBA70 "\uC790\uB9E4\uC778 \uC8FD\uC74C"\uC744 \uB9DE\uC558\uC2B5\uB2C8\uB2E4. \uB9C8\uD754\uB124 \uC0B4 \uBB34\uB835\uC774\uC5C8\uC2B5\uB2C8\uB2E4. \uD574\uB9C8\uB2E4 10\uC6D4 3\uC77C \uC800\uB141\uC774\uBA74 \uC628 \uC138\uACC4\uC758 \uD615\uC81C\uC790\uB9E4\uB4E4\uC774 \uC774 \uC2DC\uAC04\uC744 \uAE30\uC5B5\uD558\uBA70 \uAE30\uB3C4\uD569\uB2C8\uB2E4.',img:"qui"},scala:{t:"\uC81C\uB300\uB85C \uC624\uB974\uB294 \uACC4\uB2E8",s:"\uC81C\uB300 \uB4A4\uCABD \xB7 1970\uB144 \uBB34\uB835 \uACE0\uCE68",d:"\uBD89\uC740 \uB3CC\uACC4\uB2E8 \uC704\uC5D0 \uC81C\uB300\uC640 \uC131\uC9C1\uC790\uC11D\uC774 \uC788\uC2B5\uB2C8\uB2E4. 1966\uB144\uBD80\uD130 1970\uB144\uAE4C\uC9C0 \uC774 \uC544\uB798\uB97C \uD30C\uC11C, 13\uC138\uAE30 \uCD08 \uD615\uC81C\uB4E4\uC774 \uC4F0\uB358 \uAC74\uBB3C\uC758 \uAE30\uCD08\uB97C \uCC3E\uC544\uB0C8\uC2B5\uB2C8\uB2E4. \uADF8 \uC790\uB9AC\uC5D0 \uC9C0\uD558 \uACBD\uB2F9\uC744 \uB9CC\uB4E4\uBA74\uC11C \uC81C\uB300 \uB458\uB808\uB3C4 \uC0C8\uB85C \uACE0\uCCE4\uC2B5\uB2C8\uB2E4. \uC9C0\uD558 \uACBD\uB2F9\uC740 \uB2E4\uC74C \uCC28\uB840\uC5D0 \uB9CC\uB4E4 \uC608\uC815\uC774\uC5B4\uC11C \uC544\uC9C1 \uB4E4\uC5B4\uAC08 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4."},altare:{t:"\uC911\uC559 \uC81C\uB300",s:"\uAD50\uD669 \uC81C\uB300 \xB7 1909\uB144 \xB7 \uCCAD\uB3D9 \uC7A5\uC2DD\uC740 1968\uB144",d:"\uB300\uC131\uB2F9\uC758 \uC911\uC559 \uC81C\uB300\uC785\uB2C8\uB2E4. \uC2DC\uC5D0\uB098\uC758 \uB178\uB780 \uB300\uB9AC\uC11D\uC73C\uB85C \uB9CC\uB4E4\uACE0, \uADF8\uB9AC\uC2A4\uB3C4\uC640 \uD504\uB780\uCE58\uC2A4\uCF54\uD68C \uC131\uC778\uB4E4\uC744 \uC0C8\uAE34 \uCCAD\uB3D9\uD310 \uC77C\uACF1 \uC7A5\uC73C\uB85C \uAFB8\uBA84\uC2B5\uB2C8\uB2E4. 1909\uB144\uC5D0 \uC774 \uC131\uB2F9\uC740 \uAD50\uD669\uC758 \uD2B9\uBCC4\uD55C \uC9C0\uC704\uB97C \uBC1B\uC740 \uB300\uC131\uC804\uC774 \uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC81C\uB300 \uC55E\uC5D0\uC11C \uB4A4\uB97C \uB3CC\uC544\uBCF4\uBA74 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uB4B7\uBA74\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uC774 \uD070 \uC131\uB2F9 \uC804\uCCB4\uAC00 \uADF8 \uC791\uC740 \uC9D1\uC744 \uD488\uC73C\uB824\uACE0 \uC9C0\uC5B4\uC84C\uC74C\uC744 \uC54C \uC218 \uC788\uC2B5\uB2C8\uB2E4."},coro:{t:"\uB098\uBB34\uB85C \uC0C8\uAE34 \uC131\uC9C1\uC790\uC11D",s:"17\uC138\uAE30 \xB7 \uD615\uC81C\uB4E4\uC774 \uC9C1\uC811 \uC0C8\uAE40",d:"\uBC18\uC6D0\uC744 \uB530\uB77C \uB450 \uC904\uB85C \uB193\uC778 \uB098\uBB34 \uC758\uC790\uC785\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC774 \uD558\uB8E8\uC5D0 \uC5EC\uB7EC \uBC88 \uBAA8\uC5EC \uC2DC\uD3B8\uC744 \uB178\uB798\uD558\uBA70 \uAE30\uB3C4\uD558\uB294 \uC790\uB9AC\uC785\uB2C8\uB2E4. 1689\uB144\uC5D0 \uC2DC\uC791\uD574, \uB8E8\uC774\uC9C0 \uB2E4 \uC140\uCE58 \uD615\uC81C\uC758 \uC9C0\uB3C4\uB85C \uD615\uC81C\uB4E4\uC774 \uC190\uC218 \uD638\uB450\uB098\uBB34\uB97C \uAE4E\uC544 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uB4F1\uBC1B\uC774\uC758 \uC790\uC138\uD55C \uC0C8\uAE40\uC740 \uC774 \uC571\uC5D0\uC11C \uB2E8\uC21C\uD558\uAC8C \uB098\uD0C0\uB0C8\uC2B5\uB2C8\uB2E4."},g_corr:{t:"\uC7A5\uBBF8 \uC815\uC6D0 \uAC00\uB294 \uAE38",s:"\uB300\uC131\uB2F9 \uC624\uB978\uCABD\uC758 \uB3CC \uD1B5\uB85C",d:"\uB300\uC131\uB2F9\uC758 \uC55E\uCABD \uC624\uB978\uD3B8\uC5D0\uC11C \uB3CC\uBCBD\uACFC \uBCBD\uB3CC \uCC9C\uC7A5\uC73C\uB85C \uB41C \uD1B5\uB85C\uAC00 \uC2DC\uC791\uB429\uB2C8\uB2E4. \uC21C\uB840\uC790\uB4E4\uC740 \uC774 \uAE38\uC744 \uB530\uB77C \uC7A5\uBBF8 \uC815\uC6D0\uACFC \uC7A5\uBBF8 \uACBD\uB2F9\uC5D0 \uC774\uB985\uB2C8\uB2E4. \uD070 \uC131\uB2F9\uC774 \uB4E4\uC5B4\uC11C\uAE30 \uC804, \uC774 \uB458\uB808\uB294 \uD615\uC81C\uB4E4\uC774 \uC6C0\uB9C9\uC744 \uC9D3\uACE0 \uC0B4\uB358 \uC232\uC774\uC5C8\uC2B5\uB2C8\uB2E4."},g_roseto:{t:"\uAC00\uC2DC \uC5C6\uB294 \uC7A5\uBBF8",s:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC720\uD639 \uC774\uC57C\uAE30 \xB7 \uD504\uB780\uCCB4\uC2A4\uCF54 \uB514 \uBC14\uB974\uD1A8\uB85C\uAC00 \uC804\uD568",d:"\uC5B4\uB290 \uBC24 \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uD3B8\uD55C \uC0B6\uC73C\uB85C \uB3CC\uC544\uAC00\uB77C\uB294 \uC720\uD639\uC744 \uBC1B\uC790, \uC637\uC744 \uBC97\uACE0 \uAC00\uC2DC\uB364\uBD88\uC5D0 \uBAB8\uC744 \uB358\uC84C\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uADF8\uB7EC\uC790 \uAC00\uC2DC\uB364\uBD88\uC740 \uAC00\uC2DC \uC5C6\uB294 \uC7A5\uBBF8\uB85C \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uC9C0\uAE08\uB3C4 \uC774 \uC815\uC6D0\uC758 \uC7A5\uBBF8\uB294 \uC904\uAE30\uC5D0 \uAC00\uC2DC\uAC00 \uC5C6\uACE0 \uC78E\uC5D0 \uBD89\uC740 \uC810\uC774 \uC788\uB2E4\uACE0 \uC804\uD574\uC9D1\uB2C8\uB2E4. \uC2E4\uC81C\uB85C\uB294 \uD68C\uB791\uC758 \uCC3D \uB108\uBA38\uB85C \uC815\uC6D0\uC744 \uBC14\uB77C\uBD05\uB2C8\uB2E4. \uC774 \uC571\uC5D0\uC11C\uB294 \uCCAD\uB3D9\uC0C1 \uC55E\uAE4C\uC9C0 \uAC78\uC5B4 \uB4E4\uC5B4\uAC08 \uC218 \uC788\uAC8C \uD588\uC2B5\uB2C8\uB2E4.",img:"roseto"},g_statua:{t:"\uC591\uC744 \uD488\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uBE48\uCCB8\uCD08 \uB85C\uC2DC\uB1F0\uB9AC \xB7 1916\uB144 \xB7 \uCCAD\uB3D9",d:"\uC131\uC778\uC774 \uBAB8\uC744 \uAD7D\uD788\uACE0, \uC5B4\uB9B0 \uC591\uC774 \uC55E\uBC1C\uC744 \uB4E4\uC5B4 \uADF8\uC5D0\uAC8C \uAE30\uB311\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC591\uC744 \uBCFC \uB54C\uB9C8\uB2E4 \uD558\uB290\uB2D8\uC758 \uC5B4\uB9B0\uC591\uC774\uC2E0 \uC608\uC218\uB2D8\uC744 \uB5A0\uC62C\uB838\uC2B5\uB2C8\uB2E4. \uC774 \uC571\uC758 \uC0C1\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uBAA8\uC591\uC744 \uAC04\uB2E8\uD788 \uB9CC\uB4E0 \uAC83\uC785\uB2C8\uB2E4. \uD45C\uC815\uACFC \uC637\uC8FC\uB984\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC5D0\uC11C \uD655\uC778\uD574 \uC8FC\uC2ED\uC2DC\uC624.",img:"roseto"},g_laudato:{t:"\uBC1B\uCE68\uB3CC\uC5D0 \uC0C8\uAE34 \uCC2C\uAC00",s:"\uD0DC\uC591\uC758 \uCC2C\uAC00 \uCCAB\uBA38\uB9AC\uC640 \uC0C8\uB4E4",d:'\uBC1B\uCE68\uB3CC\uC5D0\uB294 "\uC800\uC758 \uC8FC\uB2D8, \uCC2C\uBBF8\uBC1B\uC73C\uC18C\uC11C. \uB2F9\uC2E0\uC758 \uBAA8\uB4E0 \uD53C\uC870\uBB3C\uACFC \uB354\uBD88\uC5B4"\uB77C\uB294 \uB73B\uC758 \uD0DC\uC591\uC758 \uCC2C\uAC00 \uAD6C\uC808\uC774 \uC0C8\uACA8\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uB458\uB808\uC5D0\uB294 \uB9E4\uBBF8\uC640 \uAE4C\uB9C8\uADC0, \uB098\uC774\uD305\uAC8C\uC77C\uACFC \uC885\uB2EC\uC0C8 \uC774\uC57C\uAE30\uB97C \uC0C8\uAE34 \uCCAD\uB3D9\uD310\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uBB34\uD654\uACFC\uB098\uBB34\uC5D0 \uC0B4\uB358 \uB9E4\uBBF8\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uBD80\uB974\uBA74 \uC190\uC5D0 \uB0B4\uB824\uC549\uC544 \uB178\uB798\uD588\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC571\uC5D0\uC11C\uB294 \uCCAD\uB3D9\uD310\uC758 \uC790\uB9AC\uB9CC \uB098\uD0C0\uB0C8\uC2B5\uB2C8\uB2E4.'},g_colombe:{t:"\uBE44\uB458\uAE30\uAC00 \uC549\uC544 \uC788\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC0C1",s:"\uC7A5\uBBF8 \uC815\uC6D0\uC73C\uB85C \uAC00\uB294 \uD68C\uB791 \xB7 \uC2E4\uC81C \uC0AC\uC9C4\uC73C\uB85C \uB9CC\uB4E6",d:"\uC774 \uC131\uC778\uC0C1\uC5D0\uB294 \uB298 \uBE44\uB458\uAE30\uAC00 \uC549\uC544 \uC788\uB2E4\uACE0 \uB110\uB9AC \uC54C\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC131\uC778\uC774 \uB450 \uC190\uC73C\uB85C \uC548\uC740 \uBC14\uAD6C\uB2C8\uC5D0 \uC0B4\uC544 \uC788\uB294 \uD770 \uBE44\uB458\uAE30\uAC00 \uB465\uC9C0\uB97C \uD2C0\uACE0, \uC0AC\uB78C\uB4E4\uC774 \uC9C0\uB098\uAC00\uB3C4 \uAC00\uB9CC\uD788 \uC549\uC544 \uC788\uC2B5\uB2C8\uB2E4. \uC5B8\uC81C\uBD80\uD130 \uAE43\uB4E4\uC5C8\uB294\uC9C0 \uBAA8\uB97C \uB9CC\uD07C \uC624\uB798\uB41C \uC77C\uC774\uB77C\uACE0 \uD569\uB2C8\uB2E4. \uC0AC\uC9C4 \uC18D \uBC14\uAD6C\uB2C8 \uC704\uB85C\uB3C4 \uD770 \uBE44\uB458\uAE30\uC758 \uBA38\uB9AC\uAC00 \uBCF4\uC785\uB2C8\uB2E4. \uC804\uD574 \uC624\uB294 \uC774\uC57C\uAE30\uC5D0, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC2DC\uC7A5\uC5D0 \uD314\uB824 \uAC00\uB358 \uC0B0\uBE44\uB458\uAE30\uB4E4\uC744 \uC5BB\uC5B4 \uC640 \uB465\uC9C0\uB97C \uB9CC\uB4E4\uC5B4 \uC8FC\uC5C8\uC2B5\uB2C8\uB2E4. \uBE44\uB458\uAE30\uB4E4\uC740 \uADF8\uACF3\uC5D0\uC11C \uC0C8\uB07C\uB97C \uCE58\uBA70 \uD615\uC81C\uB4E4 \uACC1\uC5D0 \uC0B4\uC558\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC131\uC778\uC0C1 \uACC1\uC5D0\uB294 \u300C\uC0B0\uBE44\uB458\uAE30\uB97C \uB9CC\uC9C0\uC9C0 \uB9C8\uC138\uC694\u300D\uB77C\uB294 \uC774\uD0C8\uB9AC\uC544 \uB9D0 \uC548\uB0B4\uD310\uC774 \uC788\uC2B5\uB2C8\uB2E4. (\u300C\uC794\uAF43\uC1A1\uC774\u300D 22)",img:"colombe"},g_basilica:{t:"\uBC16\uC5D0\uC11C \uBCF8 \uB300\uC131\uB2F9",s:"\uBCBD\uB3CC \uC606\uBCBD\uACFC \uC81C\uB300 \uB4A4\uC758 \uB465\uADFC \uBCBD",d:"\uC7A5\uBBF8 \uC815\uC6D0\uC5D0\uC11C\uB294 \uB300\uC131\uB2F9\uC758 \uBCBD\uB3CC \uC606\uBCBD\uACFC \uB465\uADFC \uB4B7\uBCBD\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uC548\uC5D0\uC11C \uBCF8 \uC81C\uB300 \uB4A4\uCABD\uC774 \uBC14\uB85C \uC800 \uB465\uADFC \uBCBD \uC548\uC785\uB2C8\uB2E4. \uC774 \uC571\uC5D0\uC11C\uB294 \uCC3D\uC758 \uC790\uB9AC\uC640 \uD06C\uAE30\uB97C \uB2E8\uC21C\uD558\uAC8C \uB098\uD0C0\uB0C8\uC2B5\uB2C8\uB2E4."},r_facciata:{t:"\uC7A5\uBBF8 \uACBD\uB2F9\uC758 \uC55E\uBA74",s:"\uC548\uB9C8\uB2F9\uC5D0\uC11C \uBCF8 \uBAA8\uC2B5",d:"\uBD84\uD64D \uB3CC\uACFC \uD770 \uB3CC\uC744 \uC313\uC740 \uC55E\uBA74\uC5D0 \uB465\uADFC \uBB38\uC774 \uC788\uACE0, \uADF8 \uC704\uB85C \uBFB0\uC871\uD55C \uACE0\uB515 \uC7A5\uC2DD\uC774 \uC19F\uC558\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uC704\uC5D0\uB294 \uC791\uC740 \uC885 \uB450 \uAC1C\uB97C \uB2E8 \uBCBD\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC774\uACF3\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uBA38\uBB3C\uB358 \uC6C0\uB9C9\uC758 \uC790\uB9AC\uC785\uB2C8\uB2E4. \uC131\uC778\uC774 \uB5A0\uB09C \uB4A4 \uD615\uC81C\uB4E4\uC774 \uADF8 \uC790\uB9AC\uC5D0 \uAE30\uB3C4\uBC29\uC744 \uC9C0\uC5C8\uACE0, \uB4A4\uC5D0 \uC2DC\uC5D0\uB098\uC758 \uC131 \uBCA0\uB974\uB098\uB974\uB514\uB178\uAC00 1438\uB144\uC5D0 \uC55E\uC73C\uB85C \uB113\uD614\uC2B5\uB2C8\uB2E4.",img:"capfac"},r_orat:{t:"\uC6A9\uC11C\uB97C \uCCAD\uD558\uB2E4",s:"\uD2F0\uBCA0\uB9AC\uC624 \uB2E4\uC2DC\uC2DC \xB7 1506~1516\uB144"+Vn,d:"\uC81C\uB300 \uC55E\uC5D0 \uBB34\uB98E \uAFC7\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB450 \uC190\uC744 \uB192\uC774 \uB4ED\uB2C8\uB2E4. \uC704\uC5D0\uB294 \uC608\uC218\uB2D8\uACFC \uC131\uBAA8\uB2D8\uC774 \uCC9C\uC0AC\uB4E4\uC5D0 \uB458\uB7EC\uC2F8\uC5EC \uACC4\uC2ED\uB2C8\uB2E4. \uC81C\uB300\uC5D0\uB294 \uC7A5\uBBF8\uAC00 \uB193\uC5EC \uC788\uC2B5\uB2C8\uB2E4. \uADF8\uB294 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uB97C \uCC3E\uB294 \uBAA8\uB4E0 \uC774\uAC00 \uC6A9\uC11C\uBC1B\uAE30\uB97C \uCCAD\uD588\uC2B5\uB2C8\uB2E4.",img:"rosa1"},r_onorio:{t:"\uAD50\uD669 \uC55E\uC5D0 \uC11C\uB2E4",s:"\uD2F0\uBCA0\uB9AC\uC624 \uB2E4\uC2DC\uC2DC \xB7 1506~1516\uB144"+Vn,d:"\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD638\uB178\uB9AC\uC624 3\uC138 \uAD50\uD669 \uC55E\uC5D0 \uBB34\uB98E\uC744 \uAFC7\uACE0, \uD558\uB290\uB2D8\uAED8 \uCCAD\uD55C \uC6A9\uC11C\uB97C \uD5C8\uB77D\uD574 \uB2EC\uB77C\uACE0 \uB9D0\uD569\uB2C8\uB2E4. \uC7A5\uBBF8\uB97C \uADF8 \uC99D\uAC70\uB85C \uB0B4\uBC09\uB2C8\uB2E4. \uBD89\uC740 \uBAA8\uC790\uB97C \uC4F4 \uCD94\uAE30\uACBD\uB4E4\uC774 \uC9C0\uCF1C\uBD05\uB2C8\uB2E4. \uC804\uD574\uC9C0\uAE30\uB85C\uB294 1216\uB144 \uC5EC\uB984\uC758 \uC77C\uC785\uB2C8\uB2E4.",img:"rosa2"},r_perdono:{t:"\uC6A9\uC11C\uB97C \uC54C\uB9AC\uB2E4",s:"\uD2F0\uBCA0\uB9AC\uC624 \uB2E4\uC2DC\uC2DC \xB7 1506~1516\uB144"+Vn,d:'\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C \uC55E\uC5D0 \uC0AC\uB78C\uB4E4\uC774 \uAC00\uB4DD \uBAA8\uC600\uC2B5\uB2C8\uB2E4. \uAC15\uB860\uB300\uC5D0 \uC120 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC8FC\uAD50\uB4E4 \uACC1\uC5D0\uC11C \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uC6A9\uC11C\uB97C \uC54C\uB9BD\uB2C8\uB2E4. "\uC800\uB294 \uC5EC\uB7EC\uBD84\uC744 \uBAA8\uB450 \uCC9C\uAD6D\uC5D0 \uBCF4\uB0B4\uACE0 \uC2F6\uC2B5\uB2C8\uB2E4"\uB77C\uB294 \uB9D0\uC774 \uC774\uB54C\uC758 \uB9D0\uB85C \uC804\uD574\uC9D1\uB2C8\uB2E4. \uD574\uB9C8\uB2E4 8\uC6D4 1\uC77C\uACFC 2\uC77C\uC5D0 \uC774 \uC6A9\uC11C\uC758 \uCD95\uC81C\uB97C \uC9C0\uB0C5\uB2C8\uB2E4.',img:"rosa3"},r_spine:{t:"\uAC00\uC2DC\uB364\uBD88\uC758 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uD2F0\uBCA0\uB9AC\uC624 \uB2E4\uC2DC\uC2DC \xB7 1506~1516\uB144"+Vn,d:"\uC720\uD639\uC744 \uBC1B\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC637\uC744 \uBC97\uACE0 \uC6C0\uB9C9 \uC55E \uAC00\uC2DC\uB364\uBD88\uC5D0 \uBAB8\uC744 \uB358\uC9C4 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uBD89\uC740 \uC7A5\uBBF8\uC640 \uD770 \uC7A5\uBBF8\uAC00 \uD53C\uC5B4\uB098\uACE0, \uB450 \uCC9C\uC0AC\uAC00 \uB2E4\uAC00\uC635\uB2C8\uB2E4. \uBC14\uB85C \uC774 \uC790\uB9AC\uC5D0\uC11C \uC788\uC5C8\uB2E4\uACE0 \uC804\uD574\uC9C0\uB294 \uC77C\uC785\uB2C8\uB2E4. \uC544\uB798\uCABD\uC740 \uD68C\uBC18\uC8FD\uC774 \uB5A8\uC5B4\uC838 \uADF8\uB9BC\uC774 \uC0AC\uB77C\uC84C\uC2B5\uB2C8\uB2E4.",img:"rosa5"},r_angeli:{t:"\uCC9C\uC0AC\uB4E4\uC774 \uC774\uB04C\uB2E4",s:"\uD2F0\uBCA0\uB9AC\uC624 \uB2E4\uC2DC\uC2DC \xB7 1506~1516\uB144"+Vn,d:"\uB450 \uCC9C\uC0AC\uAC00 \uC0C8 \uC637\uC744 \uC785\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uB85C \uB370\uB824\uAC11\uB2C8\uB2E4. \uADF8\uACF3\uC5D0 \uC608\uC218\uB2D8\uACFC \uC131\uBAA8\uB2D8\uC774 \uAE30\uB2E4\uB9AC\uC2E0\uB2E4\uB294 \uB9D0\uC744 \uC804\uD569\uB2C8\uB2E4. \uB2E4\uC12F \uC7A5\uBA74\uC740 \uC5EC\uAE30\uC11C \uB9DE\uC740\uD3B8 \uBCBD\uC758 \uC81C\uB300 \uC55E \uC7A5\uBA74\uC73C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",img:"rosa4"},r_grata:{t:"\uC1E0\uCC3D\uC0B4 \uB108\uBA38\uC758 \uC717\uBC29",s:"\uBCF4\uB098\uBCA4\uD22C\uB77C \uB54C \uC138\uC6B4 \uACBD\uB2F9",d:"\uC55E\uCABD \uAE30\uB3C4\uBC29\uC5D0\uC11C \uC21C\uB840\uC790\uB294 \uC774 \uC1E0\uCC3D\uC0B4 \uB108\uBA38\uB85C \uC717\uBC29\uC744 \uBD05\uB2C8\uB2E4. \uBCF4\uB098\uBCA4\uD22C\uB77C\uAC00 \uCD1D\uBD09\uC0AC\uC790\uC774\uB358 \uB54C(1257~1274\uB144)\uC5D0 \uC131\uC778\uC758 \uC6C0\uB9C9 \uC704\uC5D0 \uC138\uC6B4 \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uC2E4\uC81C\uB85C\uB294 \uC548\uC5D0 \uB4E4\uC5B4\uAC00\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC774 \uC571\uC5D0\uC11C\uB294 \uC606\uBB38\uC73C\uB85C \uB4E4\uC5B4\uAC00 \uBCBD\uD654\uB97C \uAC00\uAE4C\uC774 \uBCFC \uC218 \uC788\uAC8C \uD588\uC2B5\uB2C8\uB2E4."},r_grotta:{t:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC6C0\uB9C9 \uC790\uB9AC",s:"\uC791\uC740 \uCC3D\uC0B4\uBB38 \uC544\uB798\uC758 \uAD74",d:"\uC81C\uB300 \uC544\uB798 \uC791\uC740 \uCC3D\uC0B4 \uC548\uCABD\uC758 \uB0AE\uC740 \uAD74\uC740 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uBC24\uC5D0 \uAE30\uB3C4\uD558\uACE0 \uC26C\uB358 \uC6C0\uB9C9\uC758 \uC790\uB9AC\uB85C \uC804\uD574\uC9D1\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC740 \uC9C4\uD759\uACFC \uB098\uBB47\uAC00\uC9C0\uB85C \uC5EE\uC740 \uC6C0\uB9C9\uC5D0 \uC0B4\uC558\uC2B5\uB2C8\uB2E4. \uD070 \uC9D1\uC744 \uAC16\uC9C0 \uC54A\uACE0, \uB098\uADF8\uB124\uCC98\uB7FC \uBA38\uBB3C\uAE30\uB97C \uBC14\uB790\uAE30 \uB54C\uBB38\uC785\uB2C8\uB2E4. \uAD74 \uC548\uC758 \uC790\uC138\uD55C \uBAA8\uC2B5\uC740 \uC9D0\uC791\uC774 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4."},r_compagni:{t:"\uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uCCAB \uB3D9\uB8CC\uB4E4",s:"\uD2F0\uBCA0\uB9AC\uC624 \uB2E4\uC2DC\uC2DC \xB7 1506\uB144"+Vn,d:"\uD55C\uAC00\uC6B4\uB370 \uCC45\uC744 \uB4E0 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uCCAB \uB3D9\uB8CC\uB4E4\uC774 \uB458\uB7EC\uC130\uC2B5\uB2C8\uB2E4. \uBA87\uBA87\uC758 \uBC1C\uCE58\uC5D0\uB294 \uC774\uB984\uC774 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC774 \uB458\uB808\uC758 \uC6C0\uB9C9\uC5D0\uB294 \uB808\uC624\uC640 \uB9C8\uC138\uC624, \uB2E8\uC21C\uD55C \uC694\uD55C\uCC98\uB7FC \uAC00\uB09C\uD558\uAC8C \uC0B0 \uD615\uC81C\uB4E4\uC774 \uBA38\uBB3C\uB800\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uC704\uB294 \uD68C\uBC18\uC8FD\uC774 \uB5A8\uC5B4\uC84C\uC2B5\uB2C8\uB2E4.",img:"rosa6"},r_santi:{t:"\uD615\uC81C\uD68C\uC758 \uC131\uC778\uB4E4",s:"\uD2F0\uBCA0\uB9AC\uC624 \uB2E4\uC2DC\uC2DC \xB7 1506\uB144 \xB7 \uC67C\uCABD \uBCBD"+Vn,d:"\uC8FC\uD669\uBE5B \uAC89\uC637\uC744 \uC785\uC740 \uC774\uB294 \uC131 \uBCF4\uB098\uBCA4\uD22C\uB77C, \uC608\uC218\uB2D8 \uC774\uB984\uC774 \uC801\uD78C \uD310\uC744 \uB4E0 \uC774\uB294 \uC2DC\uC5D0\uB098\uC758 \uC131 \uBCA0\uB974\uB098\uB974\uB514\uB178\uC785\uB2C8\uB2E4. \uB450 \uBD84 \uBAA8\uB450 \uC774 \uACBD\uB2F9\uC744 \uC9D3\uAC70\uB098 \uB113\uD78C \uBD84\uC785\uB2C8\uB2E4. \uC606\uC5D0\uB294 \uD234\uB8E8\uC988\uC758 \uC131 \uB8E8\uB3C4\uBE44\uCF54\uC640 \uD30C\uB3C4\uBC14\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624\uAC00 \uC11C \uC788\uC2B5\uB2C8\uB2E4.",img:"rosa7"},r_chiara:{t:"\uBC31\uD569\uC744 \uB4E0 \uC131\uB140 \uD074\uB77C\uB77C",s:"\uD2F0\uBCA0\uB9AC\uC624 \uB2E4\uC2DC\uC2DC \xB7 1506\uB144 \xB7 \uC624\uB978\uCABD \uBCBD"+Vn,d:"\uC774 \uB300\uC131\uB2F9\uC5D0\uC11C \uB110\uB9AC \uC0AC\uB791\uBC1B\uB294 \uBCBD\uD654\uC785\uB2C8\uB2E4. \uBD89\uC740 \uBC14\uD0D5 \uC55E\uC5D0 \uC120 \uD074\uB77C\uB77C\uAC00 \uD55C \uC190\uC73C\uB85C \uCC45\uC744 \uBC1B\uCCD0 \uB4E4\uACE0, \uADF8 \uACC1\uC5D0 \uD770 \uBC31\uD569 \uC138 \uC1A1\uC774\uAC00 \uD53C\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uBC31\uD569\uC740 \uD558\uB290\uB2D8\uAED8 \uC628\uC804\uD788 \uBC14\uCE5C \uAE68\uB057\uD55C \uB9C8\uC74C\uC744 \uB73B\uD569\uB2C8\uB2E4. \uD074\uB77C\uB77C\uB294 1212\uB144 \uBC14\uB85C \uC606 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC5D0\uC11C \uC218\uB3C4 \uC0DD\uD65C\uC744 \uC2DC\uC791\uD588\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD\uC5D0 \uC120 \uC774\uB294 \uD5DD\uAC00\uB9AC\uC758 \uC131\uB140 \uC5D8\uB9AC\uC0AC\uBCB3\uC785\uB2C8\uB2E4. \uC5D8\uB9AC\uC0AC\uBCB3\uC740 \uC655\uAC00\uC758 \uBD80\uC778\uC774\uC5C8\uC73C\uB098 \uAC00\uB09C\uD55C \uC774\uB4E4\uC744 \uB3CC\uBCF4\uBA70 \uC0B4\uC558\uC2B5\uB2C8\uB2E4. \uACC1\uC758 \uBB38\uD2C0 \uC704\uC5D0\uB294 1506\uB144\uC744 \uB73B\uD558\uB294 \uB85C\uB9C8 \uC22B\uC790\uAC00 \uC788\uC2B5\uB2C8\uB2E4.",img:"rosa9"},r_padre:{t:"\uD558\uB298\uC758 \uD558\uB290\uB2D8 \uC544\uBC84\uC9C0",s:"\uD2F0\uBCA0\uB9AC\uC624 \uB2E4\uC2DC\uC2DC \xB7 1506\uB144 \xB7 \uCC9C\uC7A5"+Vn,d:"\uC5B4\uB450\uC6B4 \uD558\uB298 \uD55C\uAC00\uC6B4\uB370 \uC8FC\uD669\uBE5B \uAD11\uCC44\uC5D0 \uC2F8\uC778 \uD558\uB290\uB2D8 \uC544\uBC84\uC9C0\uAED8\uC11C \uB450 \uD314\uC744 \uBC8C\uB9AC\uACE0 \uACC4\uC2ED\uB2C8\uB2E4. \uB458\uB808\uC5D0\uB294 \uC544\uAE30 \uCC9C\uC0AC\uB4E4\uC758 \uC5BC\uAD74\uC774 \uB5A0 \uC788\uC2B5\uB2C8\uB2E4.",img:"rosa10"},l_carducci:{t:"\uCE74\uB974\uB450\uCE58\uC758 \uC2DC\uB97C \uC0C8\uAE34 \uB3CC",s:"\uC870\uC218\uC5D0 \uCE74\uB974\uB450\uCE58 \u300C\uCC9C\uC0AC\uB4E4\uC758 \uC131\uBAA8 \uB9C8\uB9AC\uC544\u300D \xB7 \uC2E4\uC81C \uC0AC\uC9C4\uC73C\uB85C \uB9CC\uB4E6",d:"19\uC138\uAE30 \uC774\uD0C8\uB9AC\uC544\uC758 \uC2DC\uC778 \uCE74\uB974\uB450\uCE58\uAC00 \uC774 \uC131\uB2F9\uC744 \uB450\uACE0 \uC4F4 \uC2DC\uC785\uB2C8\uB2E4. \uC2DC\uC778\uC740 \uC544\uB984\uB2E4\uC6B4 \uB3D4 \uC544\uB798\uC5D0\uC11C, \uB9E8\uB545\uC5D0 \uB204\uC6CC \uC228\uC744 \uAC70\uB454 \uD504\uB780\uCE58\uC2A4\uCF54\uB97C \uB5A0\uC62C\uB9BD\uB2C8\uB2E4. \uADF8\uB9AC\uACE0 \uB4E4\uC5D0\uC11C \uC77C\uD558\uB294 \uC0AC\uB78C\uB4E4\uC758 \uB178\uB798 \uC18D\uC5D0 \uADF8\uC758 \uBAA8\uC2B5\uC774 \uB2E4\uC2DC \uB098\uD0C0\uB098\uAE30\uB97C \uBC14\uB78D\uB2C8\uB2E4.",img:"pianvia"},l_pianto:{t:"\uB208\uBB3C\uC744 \uB2E6\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54",s:"\uB3C4\uC790\uAE30 \uADF8\uB9BC, \uB8EC\uAE30, 1931\uB144 \xB7 \uC2E4\uC81C \uC0AC\uC9C4",d:"\uC131\uC778\uC774 \uD478\uB978 \uC218\uAC74\uC73C\uB85C \uB208\uBB3C\uC744 \uB2E6\uC2B5\uB2C8\uB2E4. \uD3BC\uCE5C \uC190\uACFC \uC606\uAD6C\uB9AC\uC5D0 \uC624\uC0C1\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uB4A4\uC5D0\uB294 \uC791\uC740 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC640 \uC7A5\uBBF8\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uADF8\uB808\uCD08\uC5D0 \uC804\uD574 \uC624\uB294 \uC61B \uCD08\uC0C1\uC744 \uB530\uB978 \uBAA8\uC2B5\uC785\uB2C8\uB2E4. \uC544\uB798\uC5D0\uB294 \uC774\uD0C8\uB9AC\uC544 \uB9D0\uB85C \uC774\uC57C\uAE30\uAC00 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C \uAC00\uAE4C\uC774\uC5D0\uC11C \uD63C\uC790 \uD070 \uC18C\uB9AC\uB85C \uC6B8\uACE0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uC5B4\uB5A4 \uC2E0\uC2EC \uAE4A\uC740 \uC0AC\uB78C\uC774 \uB4E3\uACE0, \uC544\uD508 \uB370\uAC00 \uC788\uB294\uAC00 \uD558\uC5EC \uAE4C\uB2ED\uC744 \uBB3C\uC5C8\uC2B5\uB2C8\uB2E4. \uC131\uC778\uC740 \uC8FC \uC608\uC218 \uADF8\uB9AC\uC2A4\uB3C4\uC758 \uC218\uB09C \uB54C\uBB38\uC5D0 \uC6B4\uB2E4\uACE0 \uB2F5\uD588\uC2B5\uB2C8\uB2E4. \uADF8 \uC0AC\uB78C\uB3C4 \uD568\uAED8 \uC18C\uB9AC \uB0B4\uC5B4 \uC6B8\uAE30 \uC2DC\uC791\uD588\uC2B5\uB2C8\uB2E4. (\u300C\uC138 \uB3D9\uB8CC\uB4E4\uC758 \uC804\uAE30\u300D 14) \uC624\uB978\uCABD \uC544\uB798\uC5D0\uC11C \uC6B0\uB294 \uC774\uAC00 \uADF8 \uC0AC\uB78C\uC785\uB2C8\uB2E4.",img:"pianto"}};var Tc={r_orat:"t8z.g,ao.h,an.i,lq.8,9.3,am.8,9.3,al.a,8.3,al.b,7.3,ap.3,b2.3,4.2,7,aq.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,2.2,ax.7,az.5,b0.5,4,ax.3,3.2,az,3.3,b2.3,b2.2,b4",r_onorio:"t94.b,as.d,ar.e,lt.7,7.3,ao.8,7.3,ao.8,7.3,an.a,6.3,ap.3,b2.3,5,ax.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,2.2,av.8,ax.7,az.4,7,au.3,6.2,b1.3,b1.4,b0.5,az.6,b0.5,b1.4,b2.3,b3.2",r_perdono:"tvj.4,lz,7.3,at.3,7.3,as.5,6.3,aq.7,6.3,ap.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,ay.2,b3,b4,9,av,5.6,au.8,ax.6,b0.3,6,aw,7.2,b1.4,b0.5,b0.5,b0.5,b0.5,b0.5,b1.4,b3.2,b4",r_spine:"tvd.5,m4.3,6.2,av.3,6.4,at.3,6.5,as.3,5.7,58k,b3.2,b3.2,b3",r_angeli:"t95.g,ap.g,ap.h,b3.2,ao.3,9.6,ao.3,8.7,ao.3,7.8,ao.3,6.9,ls.2,7,b4,4bd,b3.2,b3.2,b3.2,b4,b4,b4,b4",r_grata:"t92.g,am.l,ai.p,b3.2,ae.c,7.9,ae.c,7.9,ae.c,6.a,ae.c,6.a,ai.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,2,aw.9,aw.9,aw.a",r_grotta:"tvc.b,lt.8,7.7,aj.9,7.9,af.b,6.a,ae.c,6.a,ai.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,m2.2,b3,b4,9",r_compagni:"zf9,b3.2,2.2,b2.4,ax.2,4.3,8,ao.4,4,ax.6,ay.8,ax.a,av.9,aw.9,aw.9,aw.9",r_santi:"z45,b4,b3.2,b3.4,a,at.3,9,av,18a.7,ay.7,az.6,az.6,b0.5,b0.5,b0.5,b0.5,b1.4,b2.3,b3.2,b4",r_chiara:"vey.2,5,4xm",r_padre:"yhx,b2.3,b2.3,b2.3,b2.3,2.2,ax.8,aw.a,av.6,3,aw.6,az.7,ay.8,ax.9,aw.9,aw.9,aw.9,aw.2,3.5,b0.5,b0.5,b0.5,b0.5,b0.5,b0.5,b1.4,b3.2",g_corr:"1f35.2,2.5,ax.2,2.5,ax.2,2.5,ax.9,aw.9,ax.8,ax.8,ax.8,ax.8,mj,5,az,5,az,5,ax.2,7.2,av.2,7.2,av.2,7.2,av.2,7.2,av,9,av,9,4.5,an,9.7,az.5,b0.2",g_roseto:"xvo.2,b2.3,b2.3,b2.3,4,ay.3,4,ay.3,4.2,ax.3,2.4,aw.9,av.b,au.4,6.2,au.3,b0.2,be.3,ap,d.3,ao,e.3,b2.2,am,a.6,2.2,al.6,7.5,av,5.5,al,f.5,ak.2,f.5,am,e.5,an,d.5,ah,j.5,ah,j.5,ah,j.5,ad,4,j.5,b0.5,aa,q.5,a9,8,g.8,a7,q.8,a6,r.7,a6,s.7,a8,q.6,a4.3,t.5,a4,2,u.4,a4,3,u.3,a6,w.2,aa,t,ab",g_statua:"v3m,b3.3,b4,b4.2,b3.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,b2.3,4,ay.3,4,ay.3,2.3,ax.8,ax.8,aw.8,2,av.a,au.6,md,aq.5,a,b4,an,a.6,2,am.3,a.5,at.3,5.5,al,9,6.5,al.2,e.5,ao,c.5,ai,8,a.5,ai,i.5,aj,h.5,ae,6,g.5,ae,7,f.4,ag,l.4,ab,n,3.3,ai,h.6,a9,4,5,h.5,a9.2,4,n.4,aa,4,m.4,ab,4.2,l.4,a6.2,8,m.3,a8,u.2,a6,x,a5.2,8,au.3,b2.2,4,az.2,b3.2,b9,b2,2,b2,2,b4,b3.2,b3.2",g_laudato:"13qd,b4.2,m4,b4,b5,az,b4,b5,az",g_colombe:"10mu,b4,b4,p,1jo,ad,b6,b4,b4,ba,b3,m7,3e4,1uh,b3",g_basilica:"1197,b2,bo,b3.5,m1,b3.9,lx.2,b4.8,lx,b6.4,b5,au.2,b5.3,ax,9,au.2,b6,ay,8.2,aw,7,ay,az,7,ax,7,ay,az,6,b5,x8",r_facciata:"tk2.4,3.3,3.3,4.3,4,af.q",l_carducci:"12i8.4,az.6,ay.5,az.4,b0.4,b0.4,b0.3,b1.3,b2.2,b2.2,18p.2,b3.2,b3.2,333,7.2,aw,7.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3,b4,b0,b4",l_pianto:"16ip.2,b3.2,b3.2,1uu,ax,7,ax,7,ax.2,6",pend_fr1:"1h8z.7,ay.7,bf,b4.3,b2.2,b3.2,b1.3,a5.3,v.3,a5.5,t.3,a4.8,r.2,a4.a,q.2,a4.c,o,a4.f,m,a4.f,m,a4.f,aq.4,2,9,aq.4,b1.4,b1.4,2.a,aq.4,2.a,aq.4,2.3,5.3,aq.4,2.3,5.3,aq.4,2.a,aq.4,6.2,x.3,9v.4,3.9,s.3,9w.4,3.9,r.3,9x.4,3.9,q.3,9y.4,3.9,p.3,9z.4,3.9,o.3,a0.4,3.8,o.3,a1.4,3.8,n.3,a2.4,3.8,m.3,a0.7,3.8,l.3,a1.7,3.8,l.2,a5.4,3.8,l,a6.4,3.8,k,a7.4,3.8,j,a8.4,5.4,k,b3,9s.2,b3.2,b3.2,14,9z.2,b3.2,b3.2,b3.2,b3.2,b3.2,b4,11,a3,10,a4,z,a5,b4,u.4,a7,u.3,a9.3,6.4,h.3,aa.3,6,j.3,ab.7,k.3,ad.4,l.3,ae.2,m.3,b1.3,b1.3,b1.3,b2.2,b3",pend_fr2:"1h86.7,ay.7,lp.2,b4,b4,b5.3,b2.3,v.3,9u,b.3,t.5,9u,c.2,r.8,9t,c.2,q.a,a5,o.c,a5,m.f,a4,m.f,aq.f,aq,9,2.4,b1.4,b1.4,aq.a,2.4,aq.a,2.4,aq.3,5.3,2.4,aq.3,5.3,2.4,aq.a,2.4,9v.3,x.2,6.4,9w.3,t.e,9x.3,s.e,9y.3,r.e,9z.3,q.e,a0.3,p.e,a1.3,o.8,3.4,a2.3,n.8,3.4,a3.3,m.8,3.4,a4.3,l.8,3.7,a2.2,l.8,3.7,a3,l.8,3.4,a7,k.8,3.4,a8,j.8,3.4,a9,k.4,5.4,aa,cf.2,b3.2,9z,14.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,a2,11,a4,10,a5,z,b4,a7.4,u,a8.3,u,a9.3,h.4,6.3,ab.3,j,6.3,ac.3,k.7,ad.3,l.4,af.3,m.2,ag.3,b3.3,b3.3,b3.2,b4",tomba:"1p9o,b1.4,az.7,ax.6,az.6,b0.5,au,7.4,at.2,7.4,as.3,8.3,as.3,8.3,at.2,9.2,au",lapide:"1msj.7,ay.7,ay.3,b2.3,b2.6,b3.2,b0.5,b0.5,b0.5,b0.4,b1.4,b1.3,b2.3,b2.2,b3",addolorata:"1e48.6,az.9,aw.a,av.9,aw.9,av.9,5.2,aq.8,5.4,ap.8,4.6,ao.7,5.7,an.7,4.8,an.6,4.a,am.4,5.b,b3.3,b2.3,b2.3,b2.3,ay.8,ax.8,ax.8,ax.8,ax.8,ax.8,ax.7,b1.4",porta_a:"1j2c.a,av.a,av.a,av.a,av.a,av.a,ah,c.c,au.b,aw.9,ax.8,ay.7,b0.9,ax.8,ay.6,b1.4,b2.2",porta_b:"1j20.9,t.5,9z.9,t.5,9z.9,t.5,9z.9,t.5,9z.9,t.4,a0.9,s.5,9y.c,q.6,9y.b,q.7,9y.9,r.7,9z.8,r.8,a2.3,s.9,a2.2,l.g,aq.f,ar.d,as.d,at.b,av.9,aw.8,ay.6,az.5,b1.3",statua_f:"2ivm.3,b0.5,ay.8,ax.8,ax.3,b3.2,b4,b4,4mb.e,ar.e,ar.e",statua_c:"2iwr.3,b2.5,az.8,ax.8,b2.3,b2.2,b3,b4,4mo.e,ar.e,ar.e",pulpito:"1je5,b4,b4,b4,b3.2,b2.3,b1.3",facade:"1t8w.e,1h.e,8x.e,1h.e,8x.e,1h.e,8x.e,1h.e,8x.e,1h.e,8x,a.4,1h.4,a,8x,a.4,1h.4,9h.4,1h.4,9h.4,1h.4,9h.4,1h.4,9h.4,1h.4,9h.4,1h.4,9h.4,1h.4,9h.4,1h.4,9h.4,1h.4,9a.e,6.6,p.6,6.e,94.d,6.5,r.5,6.d,95.m,t.m,96.k,v.k,97.j,x.j,98.h,z.h,99.7,5.5,11.g,9a.6,5.5,11.f,9c.5,5.4,13.d,9d.5,5.3,15.c,9e.4,5.2,17.a,9g.3,5,19.8,9i.6,1b.6,9k.4,1d.4,9m.3,1d.3,9o,1f",edicola:"1t95.5,1h.5,96.e,1h.e,8x.e,1h.e,8x.e,1h.e,8x.e,1h.e,8x,a.4,1h.4,a,97.4,1h.4,9h.4,1h.4,9h.4,1h.4,9h.4,1h.4,9h.4,1h.4,9h.4,1h.4,9h.4,1h.4,9h.4,1h.4,9h.4,1h.4,9a.e,6.6,p.6,6.e,94.d,6.5,r.5,6.d,95.m,t.m,96.k,v.k,97.j,x.j,98.h,z.h,99.7,5.6,z.h,9a.6,5.5,11.f,9c.5,5.4,13.d,9e.4,5.3,15.b,9f.4,5.2,17.a,9g.3,5,19.8,9i.6,1b.6,9k.4,1d.4,9m.3,1d.3,9o,1f",lato:"1pvx,3px,b4,402",retro:"1eh0.2,b3.4,b1.4,b1.3,b2.2,b8,a5,z,a5.2,x.2,a5.3,v.3,a5.4,t.4,a5.5,r.5,2fo,1h,9n,1h,9n,1h,9n,1h,9n,1h,9n,1h,9n,1h",abside:"1hje,r",cupola:"1jo8.9,4.a,1h.a,8t.9,4.a,1h.a,8t.9,4.a,1h.a,8t.9,4.a,1h.a,4.9,8f.o,1h.l,8g.o,1h.l,8g.o,1h.l,8g.o,1h.l,8j.l,1h.l,8j.q,17.q,8j.m,j,2.a,2,j.m,8j.j,m,2.a,2,m.j,8j.g,p,2.3,5.3,2,p.c,8n.d,s,2.3,5.3,2,s.9,8n.9,w,2.a,2,w.5,8n.8,x,6.2,6,x.4,8n.6,z,3.b,z.2,8n.4,11,3.b,9n.3,12,3.b,9n.2,13,3.b,9n,14,3.b,ar,3.8,3,ar,3.8,3,ar,3.8,3,ar,3.8,3,ar,3.8,3,ar,3.8,3,ar,3.8,3,ar,3.8,3,ar,5.4,5,ar,5.4,5,ar.e,ar.e,a7,k.e,k,9m.2,k.6,3.6,k.2,9k.3,l.5,3.5,l.3,9i.4,n.8,n.4,97,a.4,o.6,o.4,9h.4,q.2,q.4,9h.4,q.2,q.4,9h.4,q.2,q.4,9h.4,q.2,q.4,9h.4,q.2,q.4,9h.4,q.2,q.4,9h.4,q.2,q.4,9h.4,1h.4,9a.e,6.7,n.7,6.e,94.d,6.7,n.7,6.d,96.n,p.n,99.l,p.l,9c.k,p.k,9f.h,r.h,9j,5.a,r.f,9q.a,s.c,9s.9,t.a,9v.8,t.8,a0.5,t.5,a6,v",pend_chiara:"1bp4.2,b2.3,b1.4,b0.5,m3.5,b2.2,m5,b4.5,b0.5,b0.5,c.7,ai.5,c.7,ai.3,e.7,ay.8,ax.8,ax.8,ax.6,an.2,b.6,al.4,b.6,az.6,az.6,az.6,az.6,ax.a,av.a,av.a,av.a,av.a,av.a,av.d,as.d,as.d,9x,9,m.d,a8.2,j.d,a8.3,q.4,9y.a,2.4,aq.a,2.4,aq.3,5.3,2.4,aq.3,5.3,2.4,aq.a,2.4,au.2,6.4,ar.e,ar.e,ar.e,ar.e,ar.e,ar.8,3.4,ar.8,3.4,ar.8,3.4,ar.8,3.4,ar.8,3.4,ar.8,3.4,ar.8,3.4,ar.8,3.4,at.4,5.4,at.4,5.4,aq.f,aq.f,h,a9.f,h.3,9l,m.4,3.9,h.4,9k,n.3,3.9,h.3,9k.2,o.c,i.3,98,c.2,q.a,i.2,9l.2,s.7,j,9k.4,u.5,a3.4,v.4,a3.4,x.2,a3.4,y,a3.4,b1.4,g,j.3,a0.4,g,ac.2,6.9,6.8,m.7,9c.6,3,7.9,6.8,l.8,9d.5,3,6.n,l.7,9g.5,7.n,m.4,9j.4,6.o,n,9n,7.o,ah.7,5.e,af.8,5.e,af.8,5.e,ai.5,5.e,al.2,5.e,ar.e,aw.7",pend_bona:"1bcs,b3.2,b3.2,b2.3,b1.4,b1.4,b0.5,b0.5,az.6,az.6,ay.7,ay.7,ax.8,ax.8,ax.9,av.a,av.a,av.a,au.b,au.b,9.2,ak.b,9.4,an.3,b2.3,b2.3,b2.3,ay.a,av.a,av.a,av.a,av.a,av.a,as.d,as.d,as.d,as.d,m,9,9x.d,j.2,a9.4,q.3,b1.4,2.a,aq.4,2.a,aq.4,2.3,5.3,aq.4,2.3,5.3,aq.4,2.a,aq.4,6.2,au.4,3.9,aq.4,3.9,aq.4,3.9,aq.4,3.9,aq.4,3.9,aq.4,3.8,ar.4,3.8,ar.4,3.8,ar.4,3.8,ar.4,3.8,ar.4,3.8,ar.4,3.8,ar.4,3.8,ar.4,5.4,at.4,5.4,at.f,a9,h.f,a7.3,h.f,a6.4,h.9,3.4,m,9l.3,h.9,3.3,n,9l.3,i.c,o.2,9l.2,i.a,q.2,9m,j.7,s.2,a5.5,u.4,a3.4,v.4,a3.2,x.4,a3,i,g.4,b1.4,a0.3,j,g.4,al,g.4,9t.7,m.8,6.9,6.2,9k.8,l.8,6.9,7,3.6,9d.7,l.n,6,3.5,9g.4,m.n,7.5,9k,n.o,6.4,a8.o,7,aa.o,ah.p,ag.p,ag.m,aj.j,am.f,ar.7",david:"1eh0,b4,b4.2,b3.3,b2.3,1jm.2,b1.4,4ay,9,b6.6,az.9,3,ai.a,2.e,ag.a,2.e,ag.3,5.3,2.e,ag.3,5.3,2.e,ah,3.6,2.d,al.2,6.d,ai.n,ai.m,aj.m,aj.m,aj.l,ak.8,3.b,ak.8,3.a,al.8,3.a,al.8,3.9,am.8,3.8,an.8,3.8,an.8,3.7,ao.8,3.6,ar.4,5.5,as.4,5.4,aq.e,ar.d,at.b,a7,n.3,3.4,a9,n.3,3.3,a9.2,o.5,ab.2,o.3",isaia:"1h86.2,b3.4,4bu,9,ao.6,at,3.9,ar.e,2.a,ag.e,2.a,ag.e,2.3,5.3,ag.e,2.3,5.3,ah.d,2.a,ah.d,6.2,al.d,3.9,ai.c,3.8,aj.c,3.8,aj.c,3.8,ak.b,3.7,al.b,3.8,al.a,3.8,al.a,3.8,am.9,3.8,an.8,3.8,an.8,3.8,ao.7,3.8,ap.6,3.8,aq.5,5.4,at.4,5.4,au.e,as.d,at.b,aw.4,3.3,n,aa.3,3.3,n,ac.5,o.2,ad.3,o.2",quadri:"1lv7,9,b6.4,b1.4,aq.a,2.4,aq.a,2.3,ar.3,5.3,2.3,ar.3,5.3,2.3,ar.a,2.2,aw.2,6.2,at.c,at.b,au.a,av.a,av.9,aw.8,ax.7,ay.6,az.5,b0.4,b1.2,b3",quadri2:"1lv7,9,aq.4,b1.4,b1.4,2.a,ar.3,2.a,ar.3,2.3,5.3,ar.3,2.3,5.3,as.2,2.a,as.2,6.2,aw.2,3.9,at,3.8,ax.7,ay.6,az.5,b0.4,b2.2,b4,5,b3.2,b3.2,b3.2,b4",pala:"1mrz.j,d.2,8.a,9r.j,d.4,6.a,9s.8,8.3,d.i,9t.7,a.2,d.i,9t.4,d.2,d.i,a6.5,d.i,a3.8,c.j,9z.c,d.i,9w.f,d.h,9v.h,e.g,9v.h,e.g,9w.g,d,2.e,9x.g,d.g,9y.f,d.f,a0.e,d.e,a1.e,d.e,a2.d,d.d,a4.c,d.c,a6.b,d.b,a8.a,d.a,aa.9,d.9,ad.a,7.a,ah.8,7.8,al.6,7.6,aq.3,7.3",altarino:"1nef.b,d.b,a7.b,d.b,a7.b,d.b,a7.b,d.b,a8.a,h.6,a9.a,av.a,av.a,aw.9,aw.9,ax.8,d,ak.8,d.2,ak.7,d.2,al.6,d.3,al.5,d.4,am.3,d.3,ao.2,d.2",pietre:"1q72.2,b3.2,b3.2,b3,b4,b4,1j9.2,b3.2,b3.2",finestra:"1lk2.6,b0,xc,b4,b,at,b.2,as,b.2,as,b.2,25r.3,b2.3,b2.3,b2.3,b2.2,b3.2,b3,b4,x0.3,b2.4,b1.4",nicchia:"1o18,1ud,b4,b4,b4,b3.2,b3.2,b4,b4,b4,b4,m9.2,8.2,b3.2,b3.2,b3.2,b3.2,b3.2",stelle:"1obp.d,d.d,a3.d,c.e,a3.d,d.d,a3.d,d.d,a3.d,d.d,a3.b,2,d.d,a4.a,2,d.c,a5.c,d.c,a5.c,d.c,a6.b,d.b,a7.b,d.b,a8.a,d.a,aa.9,d.9,ab.9,d.9,ac.8,d.8,ae.7,d.7,ah.8,7.8,ak.7,7.7,an.5,7.5,as,9",transito_f:"1cmc,1jk,b4,b4,b4,b4,b4,b4,b4,4mo,b4,b4,b4,b4,b4",cancello:"1fpg,g.7,ay.7,ay.7,ay.7,ay.6,az.6,az.6,az.6,az.6,ah,i.5,ah.2,i.5,ah.2,g.6,ah.3,g.6,ag.4,g.5,ah.4,g.4,ah.5,g.3,ah.7,f.2,ai.8,e,ak.8,b0.6,b2.4",robbia:"1d86.d,4.2,an.d,as.d,as.d,as.d,as.d,at.c,i.3,a9.c,i.2,aa.c,i.2,ab.e,f,ad.c,g,ad.c,au.b,av.a,aw.9,ax.6,b1.4,b4",reliquie:"1duh.a,av.a,av.a,av.a,av.a,av.a,aw.9,aw.c,au.a,av.a,aw.9,ax.7,az.6,b1.3,b4",santi_s:"1c09,b3.2,b2.3,m7,b3,m3,b3.2,b2.3,b1.4,b0.5,az.6,ay.a,aw.9,ax.8,ay.7,b1.4",santi_d:"1bds.2,b2.4,b1.5,az.7,ay.8,aw.6,az.6,2,ax.6,az.6,az.6,az.6,az.6,b0.5,b0.5,b1.4,b2.6,az.5,b2.3,b3",compagni:"1b2w.2,b0.5,ay.7,aw.9,aw.9,av.a,au.4,b1.4,2.5,au.5,5,av.5,b0.5,b0.5,b0.5,b0.5,b0.5,b0.5,b1.7,ay.6,b0.4,b1.4,b2.2",portina:"1cmb.3,m7.5,b3,2gs.3,b2.3,b2.3,b2.4,b1.4,b1.4",qui:"1e5p.6,az.6,az.6,az.6,az.6,az.6,b0.7,ay.7,az.5,b1.3,b3",altare:"196v.7,ay.7,9.7,n.7,9q.7,9.7,n.7,9q.7,9.6,p.6,9r.6,9.5,r.5,9r.5,a.4,t.4,9s.4,a.3,v.3,9s.4,a.3,v.3,9t.3,a.2,x.2,9u.2,a,z,9v,yg.5,b2.2,m5,b4.5,b0.5,b0.4,b1.2",coro:"xh9,3q4",scala:"1d8k.5,b2.2,m5,b4.4,b1.3,b2",p_porz:"1xw6.6,p.6,a5.5,r.5,a6.3,t.3,a8,v",p_trans:"1g10.a,av.a,av.a,av.6,az.6,az.6,az.6,az.6,ah,i.6,ag.2,i.6,ag.2,g.9,ae.3,g.9,ad.4,g.8,ae.4,g.8,ad.5,g.7,ad.7,f.6,ad.9,e.5,ae.a,d.4,ae.c,c.3,ag,2.a,b,ak.b,ax.e,av.6",p_c1:"2h0g.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b4,h.2",p_c2:"2dm8,b4,i,7pa.2,h,am.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2",p_c3:"25a8.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,h,7ps,am",p_c4:"2274,bm,7pa.2,h,am.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2",p_c5:"1tv4.5,b0.5,b0.5,b0,b4,4c2.5,az.6,az.6,az.6,az.6,az.6,az.6,b0.5,2re,i,am",p_c6:"2h2m.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,al.2,h",p_c7:"2dof,am,i,7pa,h.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2",p_c8:"25ce.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,am,h.2,7pa,bm",p_c9:"229b,am,7ps,h.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2",p_c10:"1tx7.5,b0.5,b0.5,b4,9jy,i,b4",p_c13:"1knv",p_c12:"1j4a.2,b4,b4",p_c15:"1j2c.2,b3,b4",p_c16:"1iqz.3,w.5,9z.9,t.5,9z.9,t.5,9z.9,t.5,9z.9,t.4,a0.9,t.4,a0.9,s.5,9y.c,q.6,9y.b,q.6,9z.a,q.7,9z.9,q.8,a2.4,r.8,a3.3,k.g,a3.2,m.e,a4,n.e,as.c,au.a,av.9,ax.7,ay.6,b0.4,b1.2",p_grotta:"wc4.2,4,az.2,4,az.2,4,b0,4,b0,4,b0,4,b0,4,b0,4,b4,b4,b4,ly.2,b3.2,b3,b4",p_rose:"tk0.q,af.q",p_pianto:"134h,b0.3,b0.4,az.5,az.4,b0.4,b0.4,b0.4,b0.3,b1.3,b2.2,b2,f.2,an,g.2,b3.2",st_gospel:"1n3w,b4,b4,b4,185,b4,b4,b3.2,b3.2,b3.2,b3.2,b4,b4,b4,18j,7.2,b3.2,b3.2,b3.2",st_clare:"1lk3.5,b0,1jv,b4,b4,25s",st_perdono:"1lvg,xc,b4,b4,b4,at,b,at,b4,b3.2,b3.2,b3.2,b4,b4,b4",st_feste:"28ow,b4,b4,xg",st_mats:"1x02.3,b2.3,b2.3,az.6,az.6,av.a,ay.6,b3.2",st_jacoba:"1bp1.5,ay.7,ax.8,aw.9,av.3,b1.4,2.5,av.4,5,av.5,b0.5,b0.5,b0.5,b0.5,b0.5,b0.5,b0.7,az.6,az.5,b1,2,m7",md_cupola:"1wyj.3,b2.3,b2.3,b2.6,az.6,az.a,aw.6,az.2",md_trans:"1bdv.5,b0.7,ay.7,ay.7,ay.7,m4.4,b3,2gs.3,b2.3,b2.3,b2.3,b2.3,b2.3",md_coro:"xhu,3ok",st_ugolino:"tvj.4,m6.3,b2.3,b2.3,au.2,7.3,lz.2,7",md_rose:"12t5,2,b1,b3,b2.2,2.2,x5,b7.3,b5,au,b5,b5,ay,m5,4,az.2,4,az,5,az,6,au,4,b0,m5,ba.2",st_amore:"16iw,b1.4,az.6,ay.7,ax.8,az.6,b0.5,b0.5,b1.4,b2.3,b3.2,ax,6.2,3e4,b2.3,b2.3,b2.3,b3.2",md_pianto:"17r5.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,b3.2,6"};var Cu=(i,e)=>i>56.6&&i<61.6&&e>-51&&e<-37.1?"R":i>52&&e>-37.6&&e<-17.5?"L":i>29&&e<-24.4?"G":"",Pu={},Og=(i,e,t)=>{if(Tc[i]===void 0)return!1;let n=Pu[i];if(!n){n=Pu[i]=new Set;let s=0;for(let r of Tc[i].split(",")){let[a,o]=r.split(".");s+=parseInt(a,36);for(let l=0,c=o?parseInt(o,36):1;l<c;l++)n.add(s+l);s+=(o?parseInt(o,36):1)-1}}return n.has((Math.floor(t*2)+200)*400+Math.floor(e*2)+200)},wc=(i,e,t)=>Og(i.k,e,t)||!i.gate&&!i.up&&Cu(i.p[0],i.p[2])!==Cu(e,t)||(i.ix?Math.abs(e)>i.ix:!!i.ox&&Math.abs(e)<2.6&&t>-5&&t<5.6);function Iu({cam:i,canvas:e,poi:t,me:n,INFO:s,cur:r,pick:a,gw:o=1}){let l=document.querySelector("#marks"),c=document.querySelector("#hud"),h=6,p=[],u=document.querySelector("#card"),g=document.querySelector("#map"),_=null,b=!0,m=[0,0,1,1],f=null,w=0,C=new Map,A=220,P=260;for(let M=0;M<h;M++){let U=document.createElement("button");U.className="mk",U.tabIndex=-1,U.innerHTML="<i></i><span></span>",U.hidden=!0,U.onclick=L=>{L.stopPropagation(),U._q&&a(U._q),U.blur()},l.append(U),p.push({b:U,k:null})}let E=()=>{let M=e.getBoundingClientRect(),U=c.getBoundingClientRect();m=[M.left-U.left,M.top-U.top,M.width,M.height,U.width,U.height];let L=u.getBoundingClientRect();f=L.width?[L.left-U.left,L.top-U.top,L.right-U.left,L.bottom-U.top]:null;let B=g&&g.getBoundingClientRect();_=B&&B.width?[B.left-U.left,B.top-U.top,B.right-U.left,B.bottom-U.top]:null};addEventListener("resize",()=>{w=0});function d(){if(!b||c.hidden)return;w++%12===0&&E();let M=performance.now(),U=Math.min(devicePixelRatio||1,3),L=k=>(Math.round(k*U)/U).toFixed(2),B=i.matrixWorldInverse.elements,q=i.projectionMatrix.elements,[O,X,$,ie,H,re]=m,j=Math.min(H,re)<520,ae=[],Ae=i.position.x,Ce=i.position.y,it=i.position.z;for(let k of t){if(wc(k,Ae,it))continue;let _e=k.p[0]-Ae,me=k.p[1]-Ce,Oe=k.p[2]-it,pt=Math.hypot(_e,Oe),De=(k.r||12)*1.2,Ke=C.get(k),lt=Ke?1.08:1;if(pt>De*lt||Math.abs(me)>(k.up?32:4.5)*lt||k.n[1]===0&&_e*k.n[0]+Oe*k.n[2]>(Ke?.25:0))continue;let[Ve,Pt,St]=k.p,Nt=B[0]*Ve+B[4]*Pt+B[8]*St+B[12],mt=B[1]*Ve+B[5]*Pt+B[9]*St+B[13],tn=B[2]*Ve+B[6]*Pt+B[10]*St+B[14];if(tn>-.4)continue;let Ut=q[0]*Nt/-tn,Jt=q[5]*mt/-tn;if(Math.abs(Ut)>(Ke?1:.95)||Math.abs(Jt)>(Ke?.99:.94))continue;let Kt=k.k===r();ae.push({q:k,x:O+(Ut+1)/2*$,y:X+(1-Jt)/2*ie,h:pt,near:pt<De/1.2*(Ke&&Ke.l?1.08:1),a:Kt,o:Ke,s:(Kt?-9:0)-(Ke?.55:0)-(k.gate?.7:0)+Math.hypot(Ut,Jt)+pt/De*.7})}ae.sort((k,_e)=>k.s-_e.s);let J=[];for(let k of ae){if(J.length>=(j?4:h))break;let _e=k.o?6:16,me=k.o?2:14;if(f&&k.x>f[0]-_e&&k.x<f[2]+_e&&k.y>f[1]-_e&&k.y<f[3]+_e||_&&k.x>_[0]&&k.x<_[2]&&k.y>_[1]&&k.y<_[3]||k.x<me||k.y<me||k.x>H-me||k.y>re-me||J.some(Ve=>Ve.q.k===k.q.k||Math.hypot(Ve.x-k.x,Ve.y-k.y)<(k.q.gate||Ve.q.gate?30:44)-(k.o&&Ve.o?10:0)))continue;let Oe=s[k.q.k]?k.q.gate?k.q.name.length*18*o+38:Math.max(k.q.story?120*o:0,s[k.q.k].t.length*15*o+34):0;if(!Oe)continue;k.lx=Oe+12>H?H/2:Math.max(Oe/2+6,Math.min(H-Oe/2-6,k.x));let pt=k.o&&k.o.l,De=pt?-4:6,Ke=!!((k.near||k.a||k.q.gate||!J.length||pt&&J.length<2)&&!(f&&k.lx+Oe/2+De>f[0]&&k.lx-Oe/2-De<f[2]&&k.y+48+De>f[1]&&k.y+24-De<f[3])&&!(_&&k.lx+Oe/2+De>_[0]&&k.lx-Oe/2-De<_[2]&&k.y+48+De>_[1]&&k.y+24-De<_[3])&&!J.some(Ve=>Ve.l&&Math.abs(Ve.y-k.y)<(Ve.q.story||k.q.story?52:34)+De&&Math.abs(Ve.lx-k.lx)<(Ve.w+Oe)/2+De));k.w=Oe;let lt=k.o||{l:Ke,t:M,since:M};Ke===lt.l?lt.t=M:M-lt.t>(Ke?P:A)&&(lt.l=Ke,lt.t=M),k.l=lt.l,k.st=lt,J.push(k)}C.clear();for(let k of J)C.set(k.q,k.st);let we=[];for(let k of p){let _e=J.find(me=>me.q===k.b._q&&!me.e);_e?_e.e=k:we.push(k)}for(let k of J)k.e||(k.e=we.pop());for(let k of we)k.k!==null&&(k.k=null,k.b.hidden=!0,k.b._q=null);for(let k of J){let{b:_e}=k.e;_e._q!==k.q&&(k.e.k=k.q.k,_e._g=!!k.q.gate,_e.classList.toggle("gate",_e._g),_e.classList.toggle("story",!!k.q.story),_e.querySelector("span").dataset.c=k.q.story||"",_e.querySelector("span").textContent=k.q.name||s[k.q.k].t,_e.setAttribute("aria-label",s[k.q.k].t+" \uD574\uC124 \uBCF4\uAE30")),_e._q=k.q,_e.hidden=!1,_e.classList.toggle("on",k.a),_e.classList.toggle("name",k.l);let me=`translate3d(${L(k.x)}px,${L(k.y)}px,0)`,Oe=`translate3d(calc(-50% + ${L(k.lx-k.x)}px),0,0)`;_e._T!==me&&(_e.style.transform=_e._T=me),_e._D!==Oe&&(_e.lastChild.style.transform=_e._D=Oe)}}return{draw:d,toggle(){return b=!b,l.hidden=!b,b}}}var Lu=.105*(qt.musicUp||1),Bg=12;function Du(i,e,t,n=3){let s=(m,f,w,C)=>{let A=i.createBiquadFilter();return A.type=m,A.frequency.value=f,w&&(A.gain.value=w),C&&(A.Q.value=C),A},r=m=>{let f=i.createGain();return f.gain.value=m,f},a=[s("highpass",130,0,.6),s("peaking",320,-2,.9),s("peaking",2700,-7,.8),s("highshelf",4200,-9),s("lowpass",5200,0,.5)],o=e;for(let m of a)o.connect(m),o=m;let l=i.sampleRate,c=4.6,h=Math.round(l*c),p=i.createBuffer(2,h,l);for(let m=0;m<2;m++){let f=p.getChannelData(m),w=0;for(let C=0;C<h;C++){let A=C/l,P=Math.min(1,.42*Math.exp(-A*.9)+.05);w+=(Math.random()*2-1-w)*P,f[C]=w*Math.exp(-6.9*A/c)*Math.min(1,A/.05)*(1+.9*A)}}let u=i.createDelay(.2),g=i.createConvolver(),_=r(.5),b=r(.62);u.delayTime.value=.045,g.buffer=p,n&1&&o.connect(_),_.connect(t),n&2&&o.connect(u),u.connect(g),g.connect(b),b.connect(t)}function Nu({btn:i,load:e,label:t}){let n=!0,s=null,r,a,o=null,l=null,c=null,h=0,p=!1;try{n=localStorage.getItem(qt.id+":music")!=="off"}catch{}let u=()=>{i.setAttribute("aria-pressed",n),t(i,n)};function g(){if(clearTimeout(h),!n||!o||l)return;if(c){try{c.stop()}catch{}c=null}let f=l=s.createBufferSource();f.buffer=o,f.connect(a),f.onended=()=>{l===f&&(l=null,h=setTimeout(g,Bg*1e3))},f.start()}let _=(f,w)=>{let C=r.gain,A=s.currentTime;C.cancelScheduledValues(A),C.setValueAtTime(C.value,A),C.linearRampToValueAtTime(f,A+w)};async function b(f){if(s=s||f,!(!s||!n||p)){if(r||(r=s.createGain(),r.gain.value=0,r.connect(s.destination),a=s.createGain(),Du(s,a,r)),!o){p=!0;try{o=await s.decodeAudioData(await e())}catch{}p=!1}o&&n&&(g(),_(Lu,4))}}function m(f){n=!n;try{localStorage.setItem(qt.id+":music",n?"on":"off")}catch{}if(u(),n)b(f);else if(r){clearTimeout(h),_(0,1.2);let w=l;l=null,w&&(c=w,w.stop(s.currentTime+1.3))}}return u(),{start:b,toggle:m,chapel:Du,VOL:Lu,get buf(){return o},get state(){return{on:n,playing:!!l,gain:r?r.gain.value:0,len:o?o.duration:0,ctx:s?s.state:null}}}}var fs=(i,e,t,n,s,r,a,o,l)=>({k:i,name:t,d:n,lv:e,box:s,chapel:1,gate:{k:i,name:t,p:r,n:a,r:o,gate:1,to:l}}),zg=" \xB7 \uC81C\uB300\uB294 \uC2E4\uC81C \uC0AC\uC9C4\uC73C\uB85C \uB9CC\uB4E6",kg=" \xB7 \uC77C\uBD80\uB294 \uB2E4\uB978 \uC791\uD488",Gg=" \xB7 \uB2E4\uB978 \uC791\uD488\uC73C\uB85C \uB300\uC2E0\uD568",Uu=i=>[1,3,8,9].includes(i)?kg:[2,4,5,6,10,11].includes(i)?Gg:[7,13].includes(i)?" \xB7 \uADF8\uB9BC\uC740 \uC2E4\uC81C \uC0AC\uC9C4":zg,Vg=["\uCCAB\uC9F8","\uB458\uC9F8","\uC14B\uC9F8","\uB137\uC9F8","\uB2E4\uC12F\uC9F8"],pi=(i,e,t,n,s)=>{let r=12.9+(t+.5)*9.3,a=(o,l)=>[Math.min(e*o,e*l),Math.max(e*o,e*l)];return{...fs("p_c"+i,"B",n,s,[...a(19.7,27.8),r-3.85,r+3.85],[e*19.4,2.7,r],[-e,0,0],8,[e*21.6,r,e*27.8,2.6,r]),no:i,s:(e<0?"\uC67C\uCABD ":"\uC624\uB978\uCABD ")+"\uC606 \uD1B5\uB85C, \uC815\uBB38\uC5D0\uC11C "+Vg[4-t]+Uu(i),stand:{x:e*21.4,z:r,yaw:-e*Math.PI/2}}},js=(i,e,t,n,s,r,a,[o,l,c])=>({...fs("p_c"+i,"B",e,n,s,r,a,9,[o,l,o-Math.sin(c)*6,2.4,l-Math.cos(c)*6]),no:i,s:t+Uu(i),stand:{x:o,z:l,yaw:c}}),Qs=[fs("p_porz","P","\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C","\uC131\uBAA8 \uB9C8\uB9AC\uC544\uAED8 \uBC14\uCE5C \uC791\uC740 \uB3CC \uC131\uB2F9\uC73C\uB85C, \uC791\uC740 \uD615\uC81C\uD68C\uAC00 \uD0DC\uC5B4\uB09C \uACF3\uC785\uB2C8\uB2E4. \uC548\uCABD \uD3ED\uC774 4\uBBF8\uD130 \uB0A8\uC9D3\uD569\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC190\uC218 \uACE0\uCE58\uACE0, \uBCA0\uB124\uB515\uD1A0\uD68C\uC5D0\uC11C \uBE4C\uB824 \uD615\uC81C\uB4E4\uC758 \uCCAB \uC9D1\uC73C\uB85C \uC0BC\uC558\uC2B5\uB2C8\uB2E4. \uADF8\uB294 \uD615\uC81C\uB4E4\uC5D0\uAC8C \uC774\uACF3\uC744 \uACB0\uCF54 \uB5A0\uB098\uC9C0 \uB9D0\uB77C\uACE0 \uB2F9\uBD80\uD588\uC2B5\uB2C8\uB2E4.",[-2.05,2.05,-4.2,5.1],[0,1.75,6.25],[0,0,1],9,[0,3.6,0,3.4,-4]),fs("p_trans","T","\uAC74\uB108\uAC10 \uACBD\uB2F9","1226\uB144 10\uC6D4 3\uC77C \uC800\uB141, \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uB9E8\uB545\uC5D0 \uB204\uC6CC \uC138\uC0C1\uC744 \uB5A0\uB09C \uBC29\uC785\uB2C8\uB2E4. \uBCF8\uB798 \uC553\uB294 \uD615\uC81C\uB4E4\uC744 \uB3CC\uBCF4\uB358 \uBC29\uC774\uC5C8\uACE0, \uC131\uC778\uC774 \uB5A0\uB09C \uB4A4 \uACBD\uB2F9\uC774 \uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uBCBD\uC5D0\uB294 \uC131\uC778\uC744 \uB458\uB7EC\uC2F8\uB4EF \uCCAB \uB3D9\uB8CC\uB4E4\uC774 \uADF8\uB824\uC838 \uC788\uC2B5\uB2C8\uB2E4.",[6,8.75,-25.1,-20.6],[7.87,2.75,-19.95],[0,0,1],8,[7.36,-21.8,7.36,2.4,-25]),{k:"p_cupola",lv:"B",name:"\uB3D4 \uC544\uB798",d:"\uB300\uC131\uB2F9\uC758 \uD55C\uAC00\uC6B4\uB370, \uB124 \uAC1C\uC758 \uD070 \uAE30\uB465\uC774 \uB3D4\uC744 \uBC1B\uCE58\uB294 \uC790\uB9AC\uC785\uB2C8\uB2E4. \uADF8 \uC544\uB798\uC5D0 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uD070 \uC131\uB2F9\uC740 \uC774 \uC791\uC740 \uC131\uB2F9\uC744 \uC9C0\uD0A4\uACE0 \uC21C\uB840\uC790\uB4E4\uC744 \uB9DE\uC73C\uB824\uACE0 \uC9C0\uC5C8\uC2B5\uB2C8\uB2E4. \uD55C \uBC14\uD034 \uB3CC\uBA70 \uC55E\uACFC \uC606\uACFC \uB4A4\uB97C \uBAA8\uB450 \uBCF4\uC138\uC694.",box:[-9.6,9.6,-7.5,9.5]},{k:"p_nave",lv:"B",name:"\uC2E0\uC790\uC11D",d:"\uC2E0\uC790\uB4E4\uC774 \uC549\uC544 \uAE30\uB3C4\uD558\uB294 \uAE34 \uC790\uB9AC\uC785\uB2C8\uB2E4. \uB300\uC131\uB2F9\uC740 \uAE38\uC774 126\uBBF8\uD130, \uB108\uBE44 65\uBBF8\uD130\uC785\uB2C8\uB2E4. \uC9C0\uBD95\uACFC \uAE30\uB465\uC740 1832\uB144 \uC9C0\uC9C4\uC73C\uB85C \uBB34\uB108\uC9C4 \uB4A4, 1836\uB144\uBD80\uD130 1840\uB144\uAE4C\uC9C0 \uB8E8\uC774\uC9C0 \uD3F4\uB808\uD2F0\uAC00 \uB2E4\uC2DC \uC138\uC6E0\uC2B5\uB2C8\uB2E4. \uC815\uBB38 \uC548\uCABD \uBCBD\uC740 \uC790\uB8CC\uB97C \uAD6C\uD558\uC9C0 \uBABB\uD574 \uB2E8\uC21C\uD558\uAC8C \uB450\uC5C8\uC2B5\uB2C8\uB2E4.",box:[-8.9,8.9,9.5,59.4]},{k:"p_side_d",lv:"B",name:"\uC624\uB978\uCABD \uC606 \uD1B5\uB85C",d:"\uBCBD\uC744 \uB530\uB77C \uC791\uC740 \uACBD\uB2F9 \uB2E4\uC12F\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uC5EC\uB7EC \uD654\uAC00\uAC00 \uAFB8\uBBFC \uACBD\uB2F9\uB4E4\uC785\uB2C8\uB2E4. \uBCBD\uACFC \uBC29\uC758 \uD06C\uAE30\uB294 \uC2E4\uCE21 \uD3C9\uBA74\uB3C4\uC5D0 \uB9DE\uCD94\uC5C8\uC2B5\uB2C8\uB2E4. \uB458\uC9F8\uC640 \uC14B\uC9F8\uC640 \uB137\uC9F8 \uACBD\uB2F9\uC5D0\uB294 \uC2E4\uC81C \uADF8\uB9BC\uC758 \uC0AC\uC9C4\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC4F8 \uC218 \uC788\uB294 \uC0AC\uC9C4\uC774 \uC5C6\uB294 \uC790\uB9AC\uC5D0\uB294, \uAC19\uC740 \uC774\uC57C\uAE30\uB97C \uADF8\uB9B0 \uC61B \uD654\uAC00\uC758 \uB2E4\uB978 \uC791\uD488\uC744 \uAC78\uACE0 \uD574\uC124\uC5D0 \uBC1D\uD614\uC2B5\uB2C8\uB2E4.",box:[8.9,19.6,7.85,59.4]},{k:"p_side_s",lv:"B",name:"\uC67C\uCABD \uC606 \uD1B5\uB85C",d:"\uC624\uB978\uCABD\uACFC \uB9C8\uC8FC \uBCF4\uBA70 \uC791\uC740 \uACBD\uB2F9 \uB2E4\uC12F\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uCCAB\uC9F8\uC778 \uC131 \uB514\uC5D0\uACE0 \uACBD\uB2F9\uC758 \uC81C\uB300\uC640, \uC14B\uC9F8 \uACBD\uB2F9\uC758 \uC81C\uB300\uC640 \uC591\uCABD \uBCBD\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC785\uB2C8\uB2E4. \uB098\uBA38\uC9C0 \uC790\uB9AC\uC5D0\uB294 \uAC19\uC740 \uC774\uC57C\uAE30\uB97C \uADF8\uB9B0 \uC61B \uD654\uAC00\uC758 \uB2E4\uB978 \uC791\uD488\uC744 \uAC78\uACE0 \uD574\uC124\uC5D0 \uBC1D\uD614\uC2B5\uB2C8\uB2E4.",box:[-19.6,-8.9,7.85,59.4]},pi(1,-1,4,"\uC54C\uCE7C\uB77C\uC758 \uC131 \uB514\uC5D0\uACE0 \uACBD\uB2F9","\uC131 \uB514\uC5D0\uACE0\uB294 15\uC138\uAE30 \uC2A4\uD398\uC778\uC758 \uD3C9\uD615\uC81C\uB85C, \uC553\uB294 \uC774\uB4E4\uC744 \uB3CC\uBCF4\uC558\uC2B5\uB2C8\uB2E4. \uC81C\uB300 \uADF8\uB9BC\uC5D0\uC11C\uB294 \uC131\uBAA8\uB2D8\uC758 \uADF8\uB9BC\uC744 \uBAA8\uC2E0 \uC81C\uB300 \uC55E\uC5D0 \uC0AC\uB78C\uB4E4\uC774 \uBAA8\uC5EC \uC788\uC2B5\uB2C8\uB2E4. \uCC9C\uC7A5\uC5D0\uB294 1773\uB144\uC5D0 \uAC00\uB974\uBE44\uAC00 \uD558\uB298\uC758 \uC601\uAD11\uC5D0 \uC624\uB978 \uC131 \uB514\uC5D0\uACE0\uB97C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uADF8 \uC0AC\uC9C4\uC744 \uAD6C\uD558\uC9C0 \uBABB\uD574, \uC0B4\uB85C\uC758 \uC131 \uBCA0\uB974\uB098\uB974\uB514\uB178 \uC131\uB2F9\uC5D0 \uC788\uB294 \uC131 \uB514\uC5D0\uACE0 \uADF8\uB9BC\uC744 \uB300\uC2E0 \uAC78\uC5C8\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC758 \uADF8\uB9BC\uC740 \uC544\uC9C1 \uC62E\uAE30\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."),pi(2,-1,3,"\uC624\uC0C1 \uACBD\uB2F9","\uC624\uC0C1\uC740 \uC2ED\uC790\uAC00\uC5D0 \uBABB \uBC15\uD788\uC2E0 \uC608\uC218\uB2D8\uC758 \uB2E4\uC12F \uC0C1\uCC98\uC785\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 1224\uB144 \uB77C \uBCA0\uB974\uB098 \uC0B0\uC5D0\uC11C \uAE30\uB3C4\uD558\uB2E4 \uC774 \uC0C1\uCC98\uB97C \uBC1B\uC558\uC2B5\uB2C8\uB2E4. \uC81C3\uD68C\uAC00 \uB9E1\uC544 1625\uB144\uBD80\uD130 1631\uB144 \uBB34\uB835 \uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774\uC640 \uC790\uCF54\uBAA8 \uC870\uB974\uC81C\uD2F0\uAC00 \uAFB8\uBA84\uC2B5\uB2C8\uB2E4. \uBCBD\uC5D0\uB294 \uC0B0 \uB2E4\uBBF8\uC544\uB178 \uC55E\uC5D0\uC11C \uC131\uC778\uC758 \uC8FD\uC74C\uC744 \uC2AC\uD37C\uD558\uB294 \uD074\uB77C\uB77C\uC640, \uC624\uC0C1\uC744 \uD655\uC778\uD558\uB294 \uC0AC\uB78C\uB4E4\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uCC9C\uC7A5\uC5D0\uB294 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC0C8\uB85C \uC628 \uC0AC\uB78C\uC5D0\uAC8C \uC218\uB3C4\uBCF5\uC744 \uC785\uD788\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC774 \uADF8\uB9BC\uB4E4\uC758 \uC0AC\uC9C4\uC744 \uAD6C\uD558\uC9C0 \uBABB\uD574 \uAC19\uC740 \uC774\uC57C\uAE30\uB97C \uADF8\uB9B0 \uB2E4\uB978 \uC791\uD488\uC744 \uAC78\uC5C8\uC2B5\uB2C8\uB2E4. \uC81C\uB300\uB294 \uBC14\uB85C\uCE58\uC758 \u300C\uC624\uC0C1\u300D, \uBCBD\uC740 \uAE30\uB97C\uB780\uB2E4\uC694\uC758 \u300C\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC7A5\uB840\u300D\uC640 \uBCF4\uCE74\uB124\uADF8\uB77C\uC758 \u300C\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC8FD\uC74C\u300D, \uCC9C\uC7A5\uC740 \uC5D0\uB808\uB77C\uC758 \u300C\uC218\uB3C4\uD68C\uC5D0 \uB4E4\uC5B4\uC624\uB294 \uBCF4\uB098\uBCA4\uD22C\uB77C\u300D\uC785\uB2C8\uB2E4. \uAE30\uB465\uACFC \uCC98\uB9C8\uC758 \uBAA8\uC591\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4."),pi(3,-1,2,"\uC2ED\uC790\uAC00\uC5D0\uC11C \uB0B4\uB9AC\uC6B0\uC2EC \uACBD\uB2F9","\uB3CC\uC544\uAC00\uC2E0 \uC608\uC218\uB2D8\uC744 \uC2ED\uC790\uAC00\uC5D0\uC11C \uB0B4\uB824 \uBAA8\uC2DC\uB294 \uC7A5\uBA74\uC5D0 \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uC81C\uB300 \uADF8\uB9BC\uC740 \uBC1C\uB2E4\uC0AC\uB808 \uD06C\uB85C\uCCB4\uAC00 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uCC9C\uC7A5\uC758 \uD314\uAC01\uD615 \uC548\uC5D0\uB294 \uAE43\uBC1C\uC744 \uB4E4\uACE0 \uB418\uC0B4\uC544\uB098 \uC624\uB974\uC2DC\uB294 \uC608\uC218\uB2D8\uC774, \uADF8 \uC591\uC606\uC5D0\uB294 \uC131\uB140 \uD074\uB77C\uB77C\uAC00 \uC218\uB3C4\uBCF5\uC744 \uBC1B\uB294 \uC7A5\uBA74\uACFC \uC138\uC0C1\uC744 \uB5A0\uB098\uB294 \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. 1602\uB144 \uBB34\uB835 \uBCA4\uD22C\uB77C \uC0B4\uB9BC\uBCA0\uB2C8\uC640 \uD06C\uB85C\uCCB4\uAC00 \uD568\uAED8 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC740 \uC218\uB09C\uC744 \uC55E\uB454 \uC608\uC218\uB2D8\uAED8\uC11C \uC5B4\uBA38\uB2C8\uC640 \uC791\uBCC4\uD558\uC2DC\uB294 \uC7A5\uBA74\uC774\uACE0, \uC624\uB978\uCABD \uBCBD\uC740 \uB418\uC0B4\uC544\uB098\uC2E0 \uC608\uC218\uB2D8\uAED8\uC11C \uC61B\uC0AC\uB78C\uB4E4\uC744 \uC131\uBAA8\uB2D8\uAED8 \uBCF4\uC774\uC2DC\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uC81C\uB300\uC640 \uC591\uCABD \uBCBD\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC785\uB2C8\uB2E4. \uCC9C\uC7A5\uC5D0\uB294 \uC0B0\uD2F0 \uB514 \uD2F0\uD1A0\uC758 \u300C\uBD80\uD65C\u300D, \uCE74\uB974\uB2C8\uC138\uB85C\uAC00 \uADF8\uB9B0 \uD074\uB77C\uB77C\uC758 \uC0AD\uBC1C, \uBB34\uB9AC\uC694\uC758 \u300C\uC131\uB140 \uD074\uB77C\uB77C\uC758 \uC8FD\uC74C\u300D\uC744 \uB300\uC2E0 \uAC78\uC5C8\uC2B5\uB2C8\uB2E4."),pi(4,-1,1,"\uB3D9\uC815 \uB9C8\uB9AC\uC544\uC758 \uD654\uAD00 \uC4F0\uC2EC \uACBD\uB2F9","\uD558\uB298\uC5D0 \uC624\uB974\uC2E0 \uC131\uBAA8\uB2D8\uAED8\uC11C \uD654\uAD00\uC744 \uBC1B\uC73C\uC2DC\uB294 \uC7A5\uBA74\uC5D0 \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. 1603\uB144\uC5D0 \uC2DC\uBAA8\uB124 \uCE58\uBD80\uB9AC\uAC00, \uB77C\uD30C\uC5D8\uB85C\uAC00 \uBAAC\uD154\uB8E8\uCCB4 \uC218\uB3C4\uC6D0\uC744 \uC704\uD574 \uB9E1\uC558\uB358 \uADF8\uB9BC\uC744 \uC790\uC720\uB86D\uAC8C \uBCF8\uB5A0 \uC81C\uB300 \uADF8\uB9BC\uC744 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC5D0\uB294 \uC2DD\uC0AC\uD558\uB294 \uD615\uC81C\uC790\uB9E4\uB4E4\uC5D0\uAC8C \uD504\uB780\uCE58\uC2A4\uCF54\uC640 \uD074\uB77C\uB77C\uAC00 \uB098\uD0C0\uB09C \uADF8\uB9BC\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD \uBCBD\uC5D0\uB294 \uC131 \uB514\uC5D0\uACE0\uAC00 \uC2A4\uD398\uC778 \uC655\uC790 \uB3C8 \uCE74\uB97C\uB85C\uC2A4\uB97C \uB0AB\uAC8C \uD558\uB294 \uADF8\uB9BC\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uCC9C\uC7A5 \uD55C\uAC00\uC6B4\uB370\uC5D0\uB294 \uD558\uB290\uB2D8 \uC544\uBC84\uC9C0\uAC00 \uACC4\uC2ED\uB2C8\uB2E4. \uC0B4\uAD6C\uBE5B \uAE30\uB465 \uB137\uACFC \uC138\uBAA8 \uC9C0\uBD95\uC740 \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC774 \uACBD\uB2F9\uC758 \uADF8\uB9BC \uC0AC\uC9C4\uC740 \uAD6C\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uADF8\uB798\uC11C \uC81C\uB300\uC5D0\uB294 \uCE58\uBD80\uB9AC\uAC00 \uBCF8\uB72C \uC6D0\uC791\uC778 \u300C\uBAAC\uD154\uB8E8\uCCB4\uC758 \uC131\uBAA8\u300D\uB97C, \uBCBD\uC5D0\uB294 \uBE4C\uB77C\uB3C4\uB9C8\uD2B8\uC758 \u300C\uC0B0 \uB2E4\uBBF8\uC544\uB178\uC758 \uC2DD\uC0AC\u300D\uC640 \uC548\uB2C8\uBC1C\uB808 \uCE74\uB77C\uCE58\uC758 \u300C\uC131 \uB514\uC5D0\uACE0\u300D\uB97C, \uCC9C\uC7A5\uC5D0\uB294 \uB780\uD504\uB791\uCF54\uC758 \u300C\uD558\uB290\uB2D8 \uC544\uBC84\uC9C0\u300D\uB97C \uAC78\uC5C8\uC2B5\uB2C8\uB2E4."),pi(5,-1,0,"\uBB35\uC8FC \uACBD\uB2F9","\uBB35\uC8FC\uC758 \uC131\uBAA8\uB2D8\uAED8 \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uC81C\uB300 \uADF8\uB9BC\uC740 \uB3C4\uBA54\uB2C8\uCF54 \uB9C8\uB9AC\uC544 \uBB34\uB77C\uD1A0\uB9AC\uAC00 1718\uB144\uC5D0\uC11C 1720\uB144 \uBB34\uB835\uC5D0 \uADF8\uB838\uACE0, \uC131\uBAA8\uB2D8 \uACC1\uC5D0 \uC131 \uB8E8\uD53C\uB178\uC640 \uD074\uB77C\uB77C\uC640 \uBCA0\uB124\uB515\uD1A0\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD \uBCBD\uC5D0\uB294 \uAC74\uCD95\uAC00 \uC54C\uB808\uC2DC\uAC00 \uC131 \uBE44\uC624 5\uC138 \uAD50\uD669\uC5D0\uAC8C \uB300\uC131\uB2F9 \uC124\uACC4\uB97C \uBCF4\uC774\uB294 \uADF8\uB9BC\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC548\uB0B4\uC11C\uB294 \uC774 \uADF8\uB9BC\uB3C4 \uBB34\uB77C\uD1A0\uB9AC\uC758 \uAC83\uC73C\uB85C \uC801\uC5C8\uC9C0\uB9CC, \uADF8\uB9BC\uC5D0\uB294 \uBC1C\uB2E4\uC0AC\uB808 \uC624\uB974\uC2DC\uB2C8\uC758 \uC774\uB984\uC774 \uC801\uD600 \uC788\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC81C\uB300 \uC55E\uC758 \uAE08\uBE5B \uD587\uC0B4\uACFC \uAE08\uBE5B \uC131\uBAA8\uC0C1\uC740 \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uB450 \uADF8\uB9BC\uC758 \uC0AC\uC9C4\uC744 \uAD6C\uD558\uC9C0 \uBABB\uD574, \uC81C\uB300\uC5D0\uB294 \uB9C8\uB77C\uD0C0\uC758 \u300C\uBB35\uC8FC\uC758 \uC131\uBAA8\u300D\uB97C, \uC624\uB978\uCABD \uBCBD\uC5D0\uB294 \uB85C\uB9C8 \uC0B0\uD0C0 \uC0AC\uBE44\uB098 \uC218\uB3C4\uC6D0\uC758 \uC131 \uBE44\uC624 5\uC138 \uBC29\uC5D0 \uC788\uB294 \uADF8\uB9BC\uC744 \uB300\uC2E0 \uAC78\uC5C8\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC758 \uADF8\uB9BC\uC740 \uBB34\uC5C7\uC778\uC9C0 \uD655\uC778\uD558\uC9C0 \uBABB\uD574 \uBE44\uC6CC \uB450\uC5C8\uC2B5\uB2C8\uB2E4."),pi(6,1,4,"\uC131 \uC548\uD1A0\uB2C8\uC624 \uC544\uBE60\uC2A4 \uACBD\uB2F9","\uC131 \uC548\uD1A0\uB2C8\uC624 \uC544\uBE60\uC2A4\uB294 \uC774\uC9D1\uD2B8 \uC0AC\uB9C9\uC5D0\uC11C \uC0B4\uBA70 \uC218\uB3C4 \uC0DD\uD65C\uC758 \uAE38\uC744 \uC5F0 \uBD84\uC73C\uB85C, \uD30C\uB3C4\uBC14\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624\uC640\uB294 \uB2E4\uB978 \uC131\uC778\uC785\uB2C8\uB2E4. \uC81C\uB300 \uADF8\uB9BC\uC740 \uC790\uCF54\uBAA8 \uC870\uB974\uC81C\uD2F0\uAC00, \uCC9C\uC7A5\uC740 1756\uB144\uC5D0 \uD504\uB780\uCCB4\uC2A4\uCF54 \uC544\uD53C\uC544\uB2C8\uAC00 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC5D0\uB294 \uC131\uC778\uC774 \uC8FD\uC740 \uC544\uC774\uB97C \uB418\uC0B4\uB9AC\uB294 \uADF8\uB9BC\uC774 \uC788\uC2B5\uB2C8\uB2E4. 1773\uB144\uC5D0 \uAC00\uB974\uBE44\uAC00 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC774 \uACBD\uB2F9\uC740 \uC0AC\uC9C4\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC81C\uB300\uC5D0\uB294 \uC218\uB974\uBC14\uB780\uC758 \u300C\uC131 \uC548\uD1A0\uB2C8\uC624 \uC544\uBE60\uC2A4\u300D\uB97C, \uCC9C\uC7A5\uC5D0\uB294 \uAC19\uC740 \uD654\uAC00 \uC544\uD53C\uC544\uB2C8\uAC00 \uD398\uB8E8\uC790\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624 \uAE30\uB3C4\uC18C\uC5D0 \uADF8\uB9B0 \uCC9C\uC7A5\uD654\uB97C \uAC78\uC5C8\uC2B5\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC5D0\uB294 \uC54C\uCE78\uD0C0\uB77C\uC758 \uC131 \uBCA0\uB4DC\uB85C\uAC00 \uC544\uC774\uB97C \uC0B4\uB9AC\uB294 \uB8E8\uCE58\uB2C8\uC758 \uADF8\uB9BC\uC744 \uAC78\uC5C8\uC73C\uB2C8, \uC131\uC778\uC774 \uC11C\uB85C \uB2E4\uB985\uB2C8\uB2E4. \uC81C\uB300\uC758 \uBAA8\uC591\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4. \uBC29 \uD55C\uCABD\uC5D0 \uB465\uAE00\uAC8C \uD30C\uC778 \uC790\uB9AC\uB294 \uD3C9\uBA74\uB3C4\uC5D0 \uC788\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4."),pi(7,1,3,"\uC138\uB840\uC790 \uC131 \uC694\uD55C \uACBD\uB2F9","\uC608\uC218\uB2D8\uAED8 \uC138\uB840\uB97C \uBCA0\uD47C \uC131 \uC694\uD55C\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. 1602\uB144 \uBB34\uB835 \uCCB4\uC0AC\uB808 \uC138\uB974\uBA54\uC774\uAC00 \uAFB8\uBA84\uC2B5\uB2C8\uB2E4. \uC81C\uB300\uC5D0\uB294 \uC608\uC218\uB2D8\uAED8\uC11C \uC138\uB840\uBC1B\uC73C\uC2DC\uB294 \uADF8\uB9BC\uC774 \uC788\uACE0, \uBCBD\uACFC \uCC9C\uC7A5\uC5D0\uB294 \uC694\uD55C\uC758 \uC0DD\uC560\uAC00 \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uCC9C\uC7A5 \uAC00\uC6B4\uB370\uC5D0\uB294 \uD558\uB298\uC758 \uC601\uAD11\uC5D0 \uACC4\uC2E0 \uC0BC\uC704\uC77C\uCCB4 \uD558\uB290\uB2D8\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC138 \uADF8\uB9BC \uBAA8\uB450 \uC774\uACF3\uC758 \uC2E4\uC81C \uADF8\uB9BC\uC744 \uCC0D\uC740 \uC0AC\uC9C4\uC785\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC5D0\uB294 \uC694\uD55C\uC758 \uD0C4\uC0DD\uC744 \uAC78\uC5C8\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C\uB85C \uC5B4\uB290 \uBCBD\uC5D0 \uC788\uB294\uC9C0\uB294 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC138\uB840 \uB54C \uCC98\uC74C \uBC1B\uC740 \uC774\uB984\uB3C4 \uC694\uD55C, \uC774\uD0C8\uB9AC\uC544 \uB9D0\uB85C \uC870\uBC18\uB2C8\uC600\uC2B5\uB2C8\uB2E4."),pi(8,1,2,"\uC131\uB140 \uC548\uB098 \uACBD\uB2F9","\uC131\uBAA8\uB2D8\uC758 \uC5B4\uBA38\uB2C8\uB85C \uC804\uD574\uC9C0\uB294 \uC131\uB140 \uC548\uB098\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC785\uB2C8\uB2E4. 1602\uB144 \uBB34\uB835 \uC548\uD1A0\uB2C8\uC624 \uCE58\uB974\uCE58\uB0D0\uB2C8\uAC00 \uBCBD\uACFC \uCC9C\uC7A5\uC744 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD \uBCBD\uC740 \uC5B4\uB9B0 \uB9C8\uB9AC\uC544\uB97C \uC131\uC804\uC5D0 \uBC14\uCE58\uB294 \uC7A5\uBA74, \uC67C\uCABD \uBCBD\uC740 \uB9C8\uB9AC\uC544\uC640 \uC694\uC149\uC758 \uD63C\uC778, \uCC9C\uC7A5 \uAC00\uC6B4\uB370\uB294 \uC131\uB839\uAED8\uC11C \uB0B4\uB824\uC624\uC2DC\uB294 \uC7A5\uBA74\uC785\uB2C8\uB2E4. \uD654\uAC00\uB294 \uC608\uC5B8\uC790\uB4E4 \uC0AC\uC774\uC5D0 \uC790\uAE30 \uC5BC\uAD74\uB3C4 \uADF8\uB824 \uB123\uC5C8\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC591\uCABD \uBCBD\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC785\uB2C8\uB2E4. \uCC9C\uC7A5\uC5D0\uB294 \uC2DC\uC5D0\uB098\uC758 \uC131\uB839 \uC131\uB2F9\uC5D0 \uB098\uC2DC\uB2C8\uAC00 \uADF8\uB9B0 \uC131\uB839 \uAC15\uB9BC \uBCBD\uD654\uB97C \uB300\uC2E0 \uAC78\uC5C8\uC2B5\uB2C8\uB2E4."),pi(9,1,1,"\uC131 \uBE44\uC624 5\uC138 \uACBD\uB2F9","\uC131 \uBE44\uC624 5\uC138\uB294 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uB97C \uC9C0\uD0A4\uACE0 \uC21C\uB840\uC790\uB97C \uB9DE\uC744 \uD070 \uC131\uB2F9\uC744 \uC9D3\uAC8C \uD55C \uAD50\uD669\uC785\uB2C8\uB2E4. \uBCF8\uB798\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC5D0\uAC8C \uBC14\uCE5C \uACBD\uB2F9\uC774\uC5B4\uC11C, \uBCBD\uC5D0\uB294 1602\uB144 \uBB34\uB835 \uBC1C\uB2E4\uC0AC\uB808 \uD06C\uB85C\uCCB4\uAC00 \uADF8\uB9B0 \uC131\uC778\uC758 \uC0DD\uC560\uAC00 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD \uBCBD\uC740 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uC6A9\uC11C \uC774\uC57C\uAE30\uC785\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC5D0\uB294 \uC0C8\uB4E4\uC5D0\uAC8C \uD558\uC2E0 \uC124\uAD50\uC640, \uCE78\uB098\uB77C \uB9C8\uC744\uC5D0\uC11C \uC81C3\uD68C\uB97C \uC138\uC6B0\uB294 \uC7A5\uBA74\uACFC, \uC131\uC778\uC758 \uAE30\uC801\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC571\uC5D0 \uAC74 \uBE44\uC624 5\uC138\uC758 \uC81C\uB300 \uADF8\uB9BC\uACFC \uC67C\uCABD \uBCBD\uC758 \uCE78\uB098\uB77C \uC7A5\uBA74\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC785\uB2C8\uB2E4. \uC624\uB978\uCABD \uBCBD\uC758 \uC6A9\uC11C \uC774\uC57C\uAE30\uB294 \uC0AC\uC9C4\uC744 \uAD6C\uD558\uC9C0 \uBABB\uD574, \uB8E8\uB3C4\uBE44\uCF54 \uCE74\uB77C\uCE58\uAC00 \uADF8\uB9B0 \u300C\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uC6A9\uC11C\u300D\uB97C \uB300\uC2E0 \uAC78\uC5C8\uC2B5\uB2C8\uB2E4."),pi(10,1,0,"\uC8FC\uB2D8\uC758 \uD0C4\uC0DD \uC608\uACE0 \uACBD\uB2F9","\uC9C0\uAE08\uC740 \uC544\uAE30 \uC608\uC218\uB2D8\uC758 \uB9D0\uAD6C\uC720\uB97C \uBAA8\uC2E0 \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uCD08\uB85D \uAE30\uB465 \uC0AC\uC774\uC5D0 \uC131\uBAA8\uB2D8\uACFC \uC694\uC149\uACFC \uBAA9\uC790\uB4E4\uC774 \uC544\uAE30 \uC608\uC218\uB2D8\uC744 \uB458\uB7EC\uC2FC \uC7A5\uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4. 1591\uB144\uC5D0 \uB77C\uC6B0\uB77C \uD3F0\uD0C0\uB2C8 \uCF5C\uB9AC\uAC00 \uC774 \uACBD\uB2F9\uC744 \uC0AC\uC11C \uC8FC\uB2D8\uC758 \uD0C4\uC0DD \uC608\uACE0\uC5D0 \uBC14\uCCE4\uACE0, \uADF8\uB54C \uBC14\uB85C\uCE58\uAC00 \uADF8\uB9B0 \uADF8\uB9BC\uC740 \uC9C0\uAE08 \uB0A0\uAC1C\uC758 \uACBD\uB2F9\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD \uBCBD\uC5D0\uB294 \uB77C \uBCA0\uB974\uB098 \uC0B0\uC744 \uC120\uBB3C\uBC1B\uB294 \uD504\uB780\uCE58\uC2A4\uCF54, \uC67C\uCABD \uBCBD\uC5D0\uB294 \uC131\uBAA8\uB2D8\uC758 \uBCA0\uC77C\uC744 \uBAA8\uC2E0 \uD589\uB82C\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uAE30\uB465\uACFC \uD2C0\uC740 \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC774 \uADF8\uB9BC\uB4E4\uC758 \uC0AC\uC9C4\uC740 \uAD6C\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC81C\uB300\uC5D0\uB294 \uD3EC\uB9C8\uB780\uCD08\uAC00 1606\uB144\uC5D0 \uADF8\uB9B0 \u300C\uC8FC\uB2D8\uC758 \uD0C4\uC0DD\u300D\uC744, \uBCBD\uC5D0\uB294 \uBC1C\uB370\uC2A4 \uB808\uC54C\uC758 \u300C\uC131\uB140 \uD074\uB77C\uB77C\uC758 \uD589\uB82C\u300D\uACFC \uBE4C\uB77C\uB3C4\uB9C8\uD2B8\uAC00 \uADF8\uB9B0 \uD038\uD0C0\uBC1C\uB808\uC758 \uBCA0\uB974\uB098\uB974\uB3C4\uB97C \uAC78\uC5C8\uC2B5\uB2C8\uB2E4. \uB450 \uBCBD\uC758 \uADF8\uB9BC\uC740 \uC774\uACF3\uC758 \uADF8\uB9BC\uACFC \uC774\uC57C\uAE30\uAC00 \uB2E4\uB985\uB2C8\uB2E4."),js(11,"\uC54C\uCE78\uD0C0\uB77C\uC758 \uC131 \uBCA0\uB4DC\uB85C\uC640 \uC131\uB140 \uB9C8\uB974\uAC00\uB9AC\uD0C0 \uACBD\uB2F9","\uC624\uB978\uCABD \uB0A0\uAC1C \xB7 \uC2E0\uC790\uC11D \uCABD","\uC54C\uCE78\uD0C0\uB77C\uC758 \uC131 \uBCA0\uB4DC\uB85C\uB294 16\uC138\uAE30 \uC2A4\uD398\uC778\uC5D0\uC11C \uAC00\uB09C\uACFC \uAE30\uB3C4\uC758 \uC0B6\uC744 \uB418\uC0B4\uB9B0 \uD615\uC81C\uC785\uB2C8\uB2E4. \uCF54\uB974\uD1A0\uB098\uC758 \uC131\uB140 \uB9C8\uB974\uAC00\uB9AC\uD0C0\uB294 13\uC138\uAE30\uC5D0 \uD68C\uAC1C\uD558\uC5EC \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uAE38\uC744 \uB530\uB978 \uC5EC\uC778\uC785\uB2C8\uB2E4. \uC81C\uB300\uC5D0\uB294 \uC608\uC218\uB2D8\uAED8\uC11C \uB450 \uC131\uC778\uC5D0\uAC8C \uB098\uD0C0\uB098\uC2E0 \uADF8\uB9BC\uC774 \uC788\uC2B5\uB2C8\uB2E4. 1760\uB144\uC5D0 \uD504\uB780\uCCB4\uC2A4\uCF54 \uC544\uD53C\uC544\uB2C8\uAC00 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uADF8 \uADF8\uB9BC\uC758 \uBE5B\uAE54 \uC0AC\uC9C4\uC744 \uAD6C\uD558\uC9C0 \uBABB\uD574, \uB780\uD504\uB791\uCF54\uC758 \u300C\uCF54\uB974\uD1A0\uB098\uC758 \uC131\uB140 \uB9C8\uB974\uAC00\uB9AC\uD0C0\uC758 \uD669\uD640\u300D\uC744 \uB300\uC2E0 \uAC78\uC5C8\uC2B5\uB2C8\uB2E4. \uC81C\uB300\uC758 \uBAA8\uC591\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4.",[19.5,24.1,4,11.2],[21.8,2.6,7.8],[0,0,-1],[21.8,5,3.14]),js(13,"\uC720\uD488 \uACBD\uB2F9","\uC624\uB978\uCABD \uB0A0\uAC1C \xB7 \uC81C\uB300 \uCABD","\uC131\uC778\uB4E4\uC758 \uC720\uD488\uC744 \uBAA8\uC2DC\uB358 \uACBD\uB2F9\uC785\uB2C8\uB2E4. 13\uC138\uAE30\uC758 \uD654\uAC00 \uC900\uD0C0 \uD53C\uC0AC\uB178\uAC00 \uADF8\uB9B0 \uC2ED\uC790\uAC00\uB3C4 \uD55C\uB54C \uC774\uACF3\uC5D0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uC9C0\uAE08\uC740 \uBC15\uBB3C\uAD00\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uBCBD\uC758 \uADF8\uB9BC\uC740 \uD398\uB370\uB9AC\uCF54 \uBC14\uB85C\uCE58\uAC00 1590\uB144\uB300\uC5D0 \uADF8\uB9B0 \uC8FC\uB2D8\uC758 \uD0C4\uC0DD \uC608\uACE0\uC785\uB2C8\uB2E4. \uBCF8\uB798 \uC624\uB978\uCABD \uC606 \uD1B5\uB85C\uC758 \uB2E4\uC12F\uC9F8 \uACBD\uB2F9\uC5D0 \uC788\uB358 \uAC83\uC785\uB2C8\uB2E4. \uC790\uB8CC\uC5D0\uB294 \uC624\uB978\uCABD \uB0A0\uAC1C\uC758 \uCCAB\uC9F8 \uC67C\uCABD \uACBD\uB2F9\uC5D0 \uC788\uB2E4\uACE0 \uD558\uC5EC, \uC774 \uC790\uB9AC\uB85C \uBCF4\uC558\uC2B5\uB2C8\uB2E4.",[19.5,24.1,-11.2,-4],[21.8,2.6,-7.8],[0,0,1],[21.8,-5,0]),js(14,"\uC740\uCD1D\uC758 \uBCF5\uB418\uC2E0 \uB3D9\uC815\uB140 \uACBD\uB2F9","\uC67C\uCABD \uB0A0\uAC1C \xB7 \uC2E0\uC790\uC11D \uCABD","\uBAA8\uB4E0 \uC740\uCD1D\uC758 \uC131\uBAA8\uB2D8\uAED8 \uBC14\uCE5C \uAE08\uBE5B \uC81C\uB300\uC785\uB2C8\uB2E4. \uD544\uB808\uB974\uBAA8\uC758 \uC131\uBAA8\uB77C\uACE0\uB3C4 \uBD80\uB985\uB2C8\uB2E4. \uAC00\uC6B4\uB370\uC758 \uAC80\uC740 \uB3CB\uC744\uC0C8\uAE40 \uD310 \uD55C\uBCF5\uD310\uC5D0 \uC131\uBAA8\uB2D8\uC758 \uC791\uC740 \uC5BC\uAD74 \uADF8\uB9BC\uC774 \uBAA8\uC154\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uD544\uB808\uB974\uBAA8\uB294 \uADF8\uB9AC\uC2A4 \uB85C\uB3C4\uC2A4 \uC12C\uC5D0 \uC788\uB294 \uC0B0\uC758 \uC774\uB984\uC73C\uB85C, \uC131 \uC694\uD55C \uAE30\uC0AC\uB2E8\uC774 \uACF5\uACBD\uD558\uB358 \uC131\uBAA8\uB2D8 \uADF8\uB9BC\uC774 \uADF8\uACF3\uC5D0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4.",[-24.1,-19.5,4,11.2],[-21.8,2.6,7.8],[0,0,-1],[-21.8,5,3.14]),js(12,"\uC1E0\uC0AC\uC2AC\uC758 \uC131 \uBCA0\uB4DC\uB85C \uACBD\uB2F9","\uC624\uB978\uCABD \uB0A0\uAC1C","\uAC10\uC625\uC758 \uC1E0\uC0AC\uC2AC\uC5D0\uC11C \uD480\uB824\uB098\uB294 \uC131 \uBCA0\uB4DC\uB85C\uB97C \uAE30\uB9AC\uB294 \uC81C\uB300\uC785\uB2C8\uB2E4. \uAC00\uC6B4\uB370\uC5D0\uC11C \uCC9C\uC0AC\uAC00 \uBCA0\uB4DC\uB85C\uB97C \uAE68\uC6CC \uC77C\uC73C\uD0A4\uACE0, \uADF8 \uC704\uB85C \uAE08\uBE5B \uBE5B\uC0B4\uC774 \uC3DF\uC544\uC9D1\uB2C8\uB2E4. 1675\uB144\uC5D0 \uC694\uD55C \uB77C\uC778\uD640\uB4DC\uAC00 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uC0AC\uB3C4\uD589\uC804 12\uC7A5\uC758 \uC774\uC57C\uAE30\uC785\uB2C8\uB2E4.",[9.6,25,-7.85,7.85],[22.9,2.4,0],[-1,0,0],[16.5,0,-1.571]),js(15,"\uD30C\uB3C4\uBC14\uC758 \uC131 \uC548\uD1A0\uB2C8\uC624 \uACBD\uB2F9","\uC67C\uCABD \uB0A0\uAC1C","\uC131 \uC548\uD1A0\uB2C8\uC624\uB294 \uD3EC\uB974\uD22C\uAC08\uC5D0\uC11C \uD0DC\uC5B4\uB098 \uC791\uC740 \uD615\uC81C\uAC00 \uB418\uC5C8\uACE0, 1221\uB144 \uC774\uACF3\uC5D0\uC11C \uC5F4\uB9B0 \uCD1D\uD68C\uC5D0 \uC654\uC2B5\uB2C8\uB2E4. \uAC00\uC6B4\uB370 \uADF8\uB9BC\uC5D0\uC11C\uB294 \uC131\uBAA8\uB2D8\uAED8\uC11C \uD488\uC5D0 \uC548\uC73C\uC2E0 \uC544\uAE30 \uC608\uC218\uB2D8\uC744 \uBB34\uB98E \uAFC7\uC740 \uC131\uC778\uC5D0\uAC8C \uBCF4\uC774\uC2ED\uB2C8\uB2E4. \uBC1C\uCE58\uC5D0\uB294 \uD770 \uBC31\uD569\uACFC \uCC45\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uAC80\uC740 \uAE30\uB465\uACFC \uBD89\uC740 \uB3CC\uB85C \uAFB8\uBBFC \uC81C\uB300 \uC591\uC606\uC5D0\uB294 \uD615\uC81C\uB4E4\uC744 \uADF8\uB9B0 \uADF8\uB9BC\uC774 \uD558\uB098\uC529 \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4.",[-25,-9.6,-7.85,7.85],[-22.9,2.4,0],[1,0,0],[-16.5,0,1.571]),js(16,"\uC131\uCCB4 \uACBD\uB2F9","\uC67C\uCABD \uB0A0\uAC1C \uC548\uCABD","\uC131\uCCB4 \uC55E\uC5D0 \uBA38\uBB3C\uB7EC \uAE30\uB3C4\uD558\uB294 \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uAE08\uBE5B \uCC9C\uC0AC\uB4E4\uC774 \uB098\uBB34\uB85C \uC0C8\uAE34 \uD070 \uAC10\uC2E4\uC744 \uB5A0\uBC1B\uCE58\uACE0, \uC591\uC606\uC758 \uCC9C\uC0AC\uB294 \uCD1B\uB300\uB97C \uB4E4\uACE0 \uC788\uC2B5\uB2C8\uB2E4. 1984\uB144\uACFC 1985\uB144\uC5D0 \uC0C8\uB85C \uAFB8\uBA70 \uC131\uB140 \uD074\uB77C\uB77C\uC5D0\uAC8C \uBC14\uCCE4\uC2B5\uB2C8\uB2E4. \uBC29\uC758 \uD06C\uAE30\uB294 \uD3C9\uBA74\uB3C4\uB97C, \uC81C\uB300 \uCABD \uBCBD\uC740 \uC0AC\uC9C4\uC744 \uB530\uB790\uACE0, \uCC9C\uC7A5 \uB192\uC774\uC640 \uC606 \uBCBD\uC758 \uC758\uC790\uB294 \uC9D0\uC791\uC785\uB2C8\uB2E4.",[-24.6,-12.9,-27.1,-11.2],[-15.4,2.5,-11.1],[0,0,1],[-18.7,-15.5,0]),{k:"p_retro",lv:"B",name:"\uC81C\uB300 \uC55E \uC2E0\uC790\uC11D",d:"\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC640 \uC911\uC559 \uC81C\uB300 \uC0AC\uC774\uC758 \uC790\uB9AC\uC785\uB2C8\uB2E4. \uC624\uB978\uCABD\uC5D0 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC138\uC0C1\uC744 \uB5A0\uB09C \uAC74\uB108\uAC10 \uACBD\uB2F9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uACC4\uB2E8\uC744 \uC624\uB974\uBA74 \uC81C\uB300\uC640 \uC131\uC9C1\uC790\uC11D\uC5D0 \uC774\uB985\uB2C8\uB2E4.",box:[-8.9,8.9,-27.1,-7.5]},{k:"p_presb",lv:"A",name:"\uC81C\uB300\uC640 \uC131\uC9C1\uC790\uC11D",d:"\uBBF8\uC0AC\uB97C \uB4DC\uB9AC\uB294 \uC911\uC559 \uC81C\uB300\uC640, \uD615\uC81C\uB4E4\uC774 \uBAA8\uC5EC \uAE30\uB3C4\uD558\uB294 \uC131\uC9C1\uC790\uC11D\uC774 \uC788\uB294 \uACF3\uC785\uB2C8\uB2E4. 1970\uB144 \uBB34\uB835 \uC804\uB840\uC5D0 \uB9DE\uAC8C \uACE0\uCCE4\uC2B5\uB2C8\uB2E4.",box:[-8.9,8.9,-48.6,-27.1]},{k:"p_via",lv:"V",name:"\uC7A5\uBBF8 \uC815\uC6D0 \uAC00\uB294 \uAE38",d:"\uB3CC\uBCBD\uACFC \uBCBD\uB3CC \uCC9C\uC7A5\uC758 \uD1B5\uB85C\uB97C \uC9C0\uB098 \uC7A5\uBBF8 \uC815\uC6D0\uC73C\uB85C \uAC11\uB2C8\uB2E4. \uAC08\uB9BC\uAE38\uC5D0\uC11C \uC67C\uCABD\uC73C\uB85C \uAEBE\uC73C\uBA74 \uC720\uB9AC\uCC3D\uC774 \uC774\uC5B4\uC9C4 \uD68C\uB791\uC774 \uB098\uC635\uB2C8\uB2E4. \uD68C\uB791\uC758 \uBCBD\uAC10\uC5D0\uB294 \uB298 \uBE44\uB458\uAE30\uAC00 \uC549\uC544 \uC788\uB2E4\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC0C1\uC774 \uC788\uC2B5\uB2C8\uB2E4.",box:[14,38,-24.4,-12.6]},fs("p_grotta","R","\uC7A5\uBBF8 \uACBD\uB2F9 \uC717\uBC29","\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uC6C0\uB9C9 \uC790\uB9AC \uC704\uC5D0, \uBCF4\uB098\uBCA4\uD22C\uB77C\uAC00 \uCD1D\uBD09\uC0AC\uC790\uC774\uB358 \uB54C\uC5D0 \uC138\uC6B4 \uACBD\uB2F9\uC785\uB2C8\uB2E4. \uD2F0\uBCA0\uB9AC\uC624 \uB2E4\uC2DC\uC2DC\uAC00 1506\uB144\uC5D0 \uBCBD\uACFC \uCC9C\uC7A5\uC744 \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD \uBCBD\uC5D0 \uB110\uB9AC \uC54C\uB824\uC9C4 \u300C\uBC31\uD569\uC744 \uB4E0 \uC131\uB140 \uD074\uB77C\uB77C\u300D\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC2E4\uC81C \uC21C\uB840\uC790\uB294 \uC55E\uCABD \uAE30\uB3C4\uBC29\uC758 \uC1E0\uCC3D\uC0B4 \uB108\uBA38\uB85C \uBD05\uB2C8\uB2E4. \uC774 \uC571\uC5D0\uC11C\uB294 \uC606\uBB38\uC73C\uB85C \uB4E4\uC5B4\uC62C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBCBD\uD654\uB294 \uC2E4\uC81C \uBCBD\uD654\uB97C \uCC0D\uC740 \uACF5\uAC1C \uC0AC\uC9C4\uC744 \uD3B4\uC11C \uBD99\uC600\uC2B5\uB2C8\uB2E4.",[57.3,60.5,-40.8,-37.1],[56.3,2.25,-39.75],[-1,0,0],6,[58.4,-39.9,58.9,2.4,-37.2]),fs("p_rose","R","\uC7A5\uBBF8 \uACBD\uB2F9","\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uBC24\uB9C8\uB2E4 \uAE30\uB3C4\uD558\uACE0 \uC26C\uB358 \uC6C0\uB9C9\uC758 \uC790\uB9AC\uC785\uB2C8\uB2E4. \uC6C0\uB9C9 \uC704\uC5D0 \uACBD\uB2F9\uC744 \uC9D3\uACE0, 1438\uB144\uC5D0 \uC2DC\uC5D0\uB098\uC758 \uC131 \uBCA0\uB974\uB098\uB974\uB514\uB178\uAC00 \uC55E\uCABD\uC744 \uB113\uD614\uC2B5\uB2C8\uB2E4. \uBCBD\uC5D0\uB294 \uD2F0\uBCA0\uB9AC\uC624 \uB2E4\uC2DC\uC2DC\uAC00 \uAC00\uC2DC\uB364\uBD88\uC758 \uC7A5\uBBF8\uC640 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uC6A9\uC11C \uC774\uC57C\uAE30\uB97C \uB2E4\uC12F \uC7A5\uBA74\uC73C\uB85C \uADF8\uB838\uC2B5\uB2C8\uB2E4. \uC774 \uC571\uC758 \uBCBD\uD654\uB294 \uC2E4\uC81C \uBCBD\uD654\uB97C \uCC0D\uC740 \uACF5\uAC1C \uC0AC\uC9C4\uC744 \uD3B4\uC11C \uBD99\uC600\uC2B5\uB2C8\uB2E4.",[56.7,61.1,-48.3,-40.8],[58.9,3.3,-49.1],[0,0,-1],9,[58.9,-46.6,58.9,2.6,-41]),fs("p_pianto","L","\uB208\uBB3C \uACBD\uB2F9","\uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC8FC\uB2D8\uC758 \uC218\uB09C\uC744 \uC0DD\uAC01\uD558\uBA70 \uD070 \uC18C\uB9AC\uB85C \uC6B8\uC5C8\uB2E4\uB294 \uC774\uC57C\uAE30\uB97C \uAE30\uB9AC\uB294 \uACBD\uB2F9\uC785\uB2C8\uB2E4. 1926\uB144\uC5D0 \uBCF5\uC6D0\uD588\uC2B5\uB2C8\uB2E4. \uC5F7\uC740 \uBE5B\uC758 \uB3CC\uBCBD \uC704\uC5D0 \uB098\uBB34 \uB4E4\uBCF4\uC640 \uBCBD\uB3CC\uD310\uC73C\uB85C \uB41C \uC9C0\uBD95\uC774 \uB0AE\uAC8C \uB36E\uC5EC \uC788\uC2B5\uB2C8\uB2E4. \uC2ED\uC790\uAC00\uB97C \uC0C8\uAE34 \uB3CC\uAE30\uB465 \uD558\uB098\uAC00 \uC81C\uB300\uB97C \uBC1B\uCE69\uB2C8\uB2E4. \uC548\uC758 \uBAA8\uC2B5\uC740 \uC2E4\uC81C \uC0AC\uC9C4\uC744 \uBCF4\uACE0 \uC9C0\uC5C8\uC2B5\uB2C8\uB2E4. \uB4E4\uC5B4\uC624\uB294 \uCABD\uC758 \uBCBD\uC740 \uC9D0\uC791\uC785\uB2C8\uB2E4.",[52,58,-25.6,-20.8],[54.6,2.75,-26],[0,0,-1],8,[55,-24.5,55.05,2,-20.9]),{k:"p_lvia",lv:"L",name:"\uB208\uBB3C \uACBD\uB2F9 \uC55E \uD1B5\uB85C",d:"\uB3CC\uBCBD\uACFC \uB098\uBB34 \uB4E4\uBCF4\uC758 \uD1B5\uB85C\uC785\uB2C8\uB2E4. \uC67C\uCABD \uBCBD\uC5D0 \uCE74\uB974\uB450\uCE58\uC758 \uC2DC\uB97C \uC0C8\uAE34 \uB3CC\uC774 \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4.",box:[52.5,56.5,-37.4,-25.6]},{k:"p_corte",lv:"G",name:"\uC548\uB9C8\uB2F9",d:"\uC7A5\uBBF8 \uACBD\uB2F9\uC758 \uC55E\uBA74\uC774 \uBCF4\uC774\uB294 \uC791\uC740 \uBC14\uAE65 \uB9C8\uB2F9\uC785\uB2C8\uB2E4. \uB0AE\uC740 \uBCBD\uB3CC\uB2F4\uACFC \uC0B0\uC6B8\uD0C0\uB9AC\uAC00 \uB458\uB7EC \uC788\uC2B5\uB2C8\uB2E4.",box:[46,74,-66,-48.3]},{k:"p_canto",lv:"G",name:"\uB450 \uACBD\uB2F9 \uC55E",d:"\uC7A5\uBBF8 \uC815\uC6D0\uC758 \uD68C\uB791\uC774 \uB05D\uB098\uB294 \uBC29\uC785\uB2C8\uB2E4. \uC67C\uCABD \uD1B5\uB85C\uB294 \uC548\uB9C8\uB2F9\uACFC \uC7A5\uBBF8 \uACBD\uB2F9\uC758 \uC815\uBB38\uC73C\uB85C, \uC624\uB978\uCABD \uD1B5\uB85C\uB294 \uB208\uBB3C \uACBD\uB2F9\uC73C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4. \uC55E\uCABD \uBCBD\uC758 \uB450 \uBB38\uC740 \uC7A5\uBBF8 \uACBD\uB2F9\uC73C\uB85C \uBC14\uB85C \uB4E4\uC5B4\uAC11\uB2C8\uB2E4.",box:[51.4,56.6,-48.3,-37.2]},{k:"p_roseto",lv:"G",name:"\uC7A5\uBBF8 \uC815\uC6D0",d:"\uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uBAB8\uC744 \uB358\uC9C4 \uAC00\uC2DC\uB364\uBD88\uC774 \uAC00\uC2DC \uC5C6\uB294 \uC7A5\uBBF8\uAC00 \uB418\uC5C8\uB2E4\uB294 \uC815\uC6D0\uC785\uB2C8\uB2E4. \uC720\uB9AC\uCC3D\uC774 \uC774\uC5B4\uC9C4 \uD68C\uB791\uC740 1882\uB144\uC5D0 \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4. \uCC3D \uB108\uBA38\uB85C \uCCAD\uB3D9 \uC131\uC778\uC0C1\uC774 \uBCF4\uC774\uACE0, \uB9DE\uC740\uD3B8 \uBCBD\uAC10\uC5D0\uB294 \uBE44\uB458\uAE30\uAC00 \uC549\uC544 \uC788\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC0C1\uC774 \uC788\uC2B5\uB2C8\uB2E4.",box:[30,53,-48,-24.4]}];for(let[i,e]of[["p_porz",qo],["p_trans",Yo]]){let t=Qs.find(r=>r.k===i),n=t.gate,s=t.box;if(t.box=[s[0],s[1],e([0,0,s[2]])[2],e([0,0,s[3]])[2]],n.p=e(n.p),n.to){let r=n.to,a=e([r[0],0,r[1]]),o=e([r[2],r[3],r[4]]);n.to=[a[0],a[2],...o]}}for(let i of Qs)Zi[i.k]={t:i.title||i.name,s:i.s||ln[i.lv].name,d:i.d};var Fu=Qs.filter(i=>i.gate).map(i=>i.gate),Hg=(i,e,t)=>Qs.find(n=>{let s=ln[n.lv];return(s.floor===null||Math.abs(e-s.floor)<(s.tol||.8))&&i>=n.box[0]&&i<=n.box[1]&&t>=n.box[2]&&t<=n.box[3]})||null;function Ou({me:i,NAME:e,zone:t,show:n,hold:s,busy:r,compact:a,pinned:o}){let l=document.querySelector("#where"),c=l.querySelector("b"),h=l.querySelector("i"),p=new Set,u,g=null,_=0,b=0;return l.onclick=()=>{g&&(n(g.k,!0),s(15e3),b=o())},()=>{let m=t(),f=Hg(i.x,i.y,i.z),w=m+(f?f.k:""),C=performance.now();w!==u&&(u=w,g=f,_=C,b&&o()===b&&s(0),b=0,c.textContent=f&&f.chapel?f.name:e[m][0],h.textContent=f?(f.chapel?e[f.lv][0]:f.name)+" \xB7 \uC124\uBA85 \uBCF4\uAE30":e[m][1],l.classList.toggle("has",!!f)),g&&!p.has(g.k)&&C-_>700&&!r()&&(p.add(g.k),n(g.k,!!g.chapel&&!a),s(g.chapel?a?8e3:15e3:5e3),b=o())}}var Ec=([i,e,t])=>[35+.6146*i-.7888*t,e,-26.2+.7888*i+.6146*t];var M2=Ec([-7.3,0,-11.55]);var _n="\uC21C\uB840\uC790\uC758 \uC774\uC57C\uAE30",er="\uBA38\uBB3C\uB7EC \uC0DD\uAC01\uD558\uAE30",Wg=Ec([-3.4,1.15,-9.8]),Bu=[["st_gospel",_n,"\uC774\uAC83\uC774 \uB0B4\uAC00 \uCC3E\uB358 \uAC83","\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C \uC548",[1.98,1.6,2.1],[-1,0,0],4,"1209\uB144 \uBB34\uB835 \uBBF8\uC0AC\uC5D0\uC11C, \uC608\uC218\uB2D8\uAED8\uC11C \uC81C\uC790\uB4E4\uC5D0\uAC8C \uAE08\uB3C4 \uC740\uB3C4 \uC9C0\uD321\uC774\uB3C4 \uC2E0\uB3C4 \uC9C0\uB2C8\uC9C0 \uB9D0\uACE0 \uB5A0\uB098\uB77C\uACE0 \uD558\uC2E0 \uBCF5\uC74C\uC774 \uC77D\uD614\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uBBF8\uC0AC\uAC00 \uB05D\uB09C \uB4A4 \uC0AC\uC81C\uC5D0\uAC8C \uB73B\uC744 \uD480\uC5B4 \uB2EC\uB77C\uACE0 \uCCAD\uD588\uC2B5\uB2C8\uB2E4. \uC124\uBA85\uC744 \uB4E3\uACE0 \uADF8\uB294 \uAE30\uBED0\uD558\uBA70, \uC774\uAC83\uC774 \uBC14\uB85C \uC628 \uB9C8\uC74C\uC73C\uB85C \uBC14\uB77C\uB358 \uAC83\uC774\uB77C\uACE0 \uC678\uCCE4\uC2B5\uB2C8\uB2E4. \uADF8\uB9AC\uACE0 \uACE7\uBC14\uB85C \uC2E0\uC744 \uBC97\uC5C8\uC2B5\uB2C8\uB2E4. (\uCCBC\uB77C\uB178 \u300C\uC81C1\uC0DD\uC560\u300D 22)"],["st_clare",_n,"\uD683\uBD88\uC744 \uB4E0 \uBC24","\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C \uC548",[-1.98,1.6,-.7],[1,0,0],4,"1212\uB144 \uC131\uC9C0\uC8FC\uC77C \uBC24, \uC5F4\uC5EC\uB35F \uC0B4 \uBB34\uB835\uC758 \uD074\uB77C\uB77C\uB294 \uAC00\uC871 \uBAB0\uB798 \uC9D1\uC744 \uB098\uC130\uC2B5\uB2C8\uB2E4. \uB4E4\uD310\uC758 \uC774 \uC791\uC740 \uC131\uB2F9\uC5D0\uC11C \uD615\uC81C\uB4E4\uC774 \uD683\uBD88\uC744 \uB4E4\uACE0 \uAE30\uB2E4\uB9AC\uACE0 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uD074\uB77C\uB77C\uB294 \uC774 \uC81C\uB300 \uC55E\uC5D0\uC11C \uD654\uB824\uD55C \uC637\uACFC \uAE34 \uBA38\uB9AC\uCE74\uB77D\uC744 \uB0B4\uB824\uB193\uC558\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uAE38\uC744 \uB530\uB978 \uCCAB \uC5EC\uC131\uC774\uC5C8\uC2B5\uB2C8\uB2E4."],["st_perdono",_n,"\uBAA8\uB450\uB97C \uCC9C\uAD6D\uC5D0 \uBCF4\uB0B4\uACE0 \uC2F6\uC2B5\uB2C8\uB2E4","\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C \uC548",[1.98,1.6,-.15],[-1,0,0],4,"1216\uB144 \uC5EC\uB984, \uC720\uD639\uC744 \uC774\uAE30\uB824\uACE0 \uAC00\uC2DC\uB364\uBD88\uC5D0 \uBAB8\uC744 \uB358\uC9C4 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC774\uACF3\uC5D0\uC11C \uAE30\uB3C4\uD558\uB2E4 \uC608\uC218\uB2D8\uACFC \uC131\uBAA8\uB2D8\uC744 \uBD48\uC5C8\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4. \uBB34\uC5C7\uC744 \uBC14\uB77C\uB290\uB0D0\uB294 \uBB3C\uC74C\uC5D0, \uADF8\uB294 \uC774 \uC131\uB2F9\uC5D0 \uC624\uB294 \uBAA8\uB4E0 \uC774\uAC00 \uC8C4\uB97C \uC6A9\uC11C\uBC1B\uAC8C \uD574 \uB2EC\uB77C\uACE0 \uCCAD\uD588\uC2B5\uB2C8\uB2E4. \uAD50\uD669 \uD638\uB178\uB9AC\uC624 3\uC138\uAC00 \uC774\uB97C \uB9D0\uB85C \uD5C8\uB77D\uD558\uC790, \uADF8\uB294 \uC0AC\uB78C\uB4E4 \uC55E\uC5D0\uC11C \uBAA8\uB450\uB97C \uCC9C\uAD6D\uC5D0 \uBCF4\uB0B4\uACE0 \uC2F6\uB2E4\uACE0 \uB9D0\uD588\uB2E4\uACE0 \uD569\uB2C8\uB2E4. \uC774 \uC77C\uC744 \uBC14\uB85C \uC801\uC740 \uCD08\uAE30 \uBB38\uD5CC\uC740 \uC5C6\uACE0, 1277\uB144\uBD80\uD130 \uD615\uC81C\uB4E4\uC758 \uC99D\uC5B8\uC774 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4. \uC9C0\uAE08\uB3C4 8\uC6D4 2\uC77C\uC774\uBA74 \uB9CE\uC740 \uC774\uAC00 \uC774 \uC6A9\uC11C\uB97C \uCCAD\uD558\uB7EC \uC635\uB2C8\uB2E4."],["st_storia",_n,"\uD504\uB780\uCE58\uC2A4\uCF54\uBCF4\uB2E4 \uC624\uB798\uB41C \uC131\uB2F9","\uC67C\uCABD \uBC14\uAE65\uBCBD",[-3.05,1.6,5.2],[-1,0,0],6,'352\uB144\uC5D0 \uC608\uB8E8\uC0B4\uB818\uC5D0\uC11C \uC628 \uC21C\uB840\uC790 \uB124 \uC0AC\uB78C\uC774 \uC131\uBAA8\uB2D8 \uBB34\uB364\uC758 \uC720\uBB3C\uC744 \uBAA8\uC2DC\uACE0 \uC774 \uB4E4\uD310\uC5D0 \uACBD\uB2F9\uC744 \uC9C0\uC5C8\uB2E4\uACE0 \uC804\uD569\uB2C8\uB2E4. \uBB38\uD5CC\uC5D0\uB294 1045\uB144\uC5D0 "\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uB5A1\uAC08\uB098\uBB34 \uC232"\uC774\uB77C\uB294 \uB545 \uC774\uB984\uC774 \uBA3C\uC800 \uB098\uC635\uB2C8\uB2E4. \uAC74\uBB3C\uC744 \uC0B4\uD3B4\uBCF8 \uD559\uC790\uB4E4\uC740 10\uC138\uAE30 \uC774\uD6C4\uC5D0 \uC9C0\uC740 \uAC83\uC73C\uB85C \uBD05\uB2C8\uB2E4. 13\uC138\uAE30 \uCD08\uC5D0\uB294 \uBC18\uCBE4 \uD5C8\uBB3C\uC5B4\uC838 \uC788\uC5C8\uACE0, 1208\uB144 \uBB34\uB835 \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC774\uB97C \uACE0\uCCE4\uC2B5\uB2C8\uB2E4.'],["st_feste",_n,"\uC774\uACF3\uC774 \uAC00\uC7A5 \uBD90\uBE44\uB294 \uB0A0","\uC2E0\uC790\uC11D \uC55E",[-4,1.35,24],[0,0,1],8,"8\uC6D4 2\uC77C\uC740 \uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C\uC758 \uC6A9\uC11C\uB97C \uCCAD\uD558\uB294 \uB0A0\uC774\uACE0, 10\uC6D4 3\uC77C \uC800\uB141\uC5D0\uB294 \uC131 \uD504\uB780\uCE58\uC2A4\uCF54\uC758 \uAC74\uB108\uAC10\uC744 \uAE30\uC5B5\uD569\uB2C8\uB2E4. 3\uC6D4 25\uC77C \uC8FC\uB2D8 \uD0C4\uC0DD \uC608\uACE0 \uB300\uCD95\uC77C \uBB34\uB835\uC5D0\uB294 \uC628 \uC138\uACC4\uC5D0\uC11C \uC131\uBAA8\uB2D8\uAED8 \uC4F4 \uD3B8\uC9C0\uAC00 \uC774\uACF3\uC73C\uB85C \uC635\uB2C8\uB2E4. 1986\uB144 10\uC6D4 27\uC77C\uC5D0\uB294 \uC138\uACC4 \uC5EC\uB7EC \uC885\uAD50\uC758 \uC9C0\uB3C4\uC790\uB4E4\uC774 \uD3C9\uD654\uB97C \uC704\uD574 \uC774\uACF3\uC5D0 \uBAA8\uC600\uC2B5\uB2C8\uB2E4."],["st_corteo",_n,"\uC131 \uB2E4\uBBF8\uC544\uB178 \uC55E\uC5D0 \uBA48\uCD98 \uD589\uB82C","\uAC74\uB108\uAC10 \uACBD\uB2F9 \uBC14\uAE65",[5.6,1.45,-22.4],[-1,0,0],6,"\uC131\uC778\uC774 \uC138\uC0C1\uC744 \uB5A0\uB09C \uB2E4\uC74C \uB0A0, \uD615\uC81C\uB4E4\uACFC \uC544\uC2DC\uC2DC \uC0AC\uB78C\uB4E4\uC740 \uC2DC\uC2E0\uC744 \uBAA8\uC2DC\uACE0 \uC774\uACF3\uC5D0\uC11C \uB3C4\uC2DC\uB85C \uC62C\uB77C\uAC14\uC2B5\uB2C8\uB2E4. \uD589\uB82C\uC740 \uAE38\uC744 \uB3CC\uC544 \uC131 \uB2E4\uBBF8\uC544\uB178\uC758 \uC791\uC740 \uC131\uB2F9 \uC55E\uC5D0 \uBA48\uCD94\uC5C8\uC2B5\uB2C8\uB2E4. \uADF8\uACF3\uC5D0 \uC0B4\uB358 \uD074\uB77C\uB77C\uC640 \uC790\uB9E4\uB4E4\uC774 \uB9C8\uC9C0\uB9C9\uC73C\uB85C \uC131\uC778\uC744 \uBCFC \uC218 \uC788\uAC8C \uD55C \uAC83\uC785\uB2C8\uB2E4."],["st_fish",_n,"\uD574\uB9C8\uB2E4 \uBB3C\uACE0\uAE30 \uD55C \uAD11\uC8FC\uB9AC","\uC67C\uCABD \uBC14\uAE65\uBCBD",[-3.05,1.6,3.1],[-1,0,0],6,"\uC774 \uC131\uB2F9\uC740 \uC218\uBC14\uC2DC\uC624 \uC0B0 \uBCA0\uB124\uB515\uD1A0\uD68C\uC758 \uAC83\uC774\uC5C8\uC2B5\uB2C8\uB2E4. \uC544\uBE60\uC2A4\uB294 \uAC70\uC800 \uC8FC\uB824 \uD588\uC9C0\uB9CC, \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC544\uBB34\uAC83\uB3C4 \uC18C\uC720\uD558\uC9C0 \uC54A\uC73C\uB824\uACE0 \uBE4C\uB824 \uC4F0\uAE30\uB97C \uC6D0\uD588\uC2B5\uB2C8\uB2E4. \uADF8\uB798\uC11C \uD615\uC81C\uB4E4\uC740 \uD574\uB9C8\uB2E4 \uBB3C\uACE0\uAE30 \uD55C \uAD11\uC8FC\uB9AC\uB97C \uC138\uCC98\uB7FC \uAC00\uC838\uB2E4\uB4DC\uB838\uC2B5\uB2C8\uB2E4. \uC218\uB3C4\uC790\uB4E4\uC740 \uB2F5\uC73C\uB85C \uAE30\uB984 \uD55C \uB2E8\uC9C0\uB97C \uBCF4\uB0C8\uB2E4\uACE0 \uD569\uB2C8\uB2E4. (\u300C\uD398\uB8E8\uC790 \uC804\uAE30\u300D 8)"],["st_roof",_n,"\uC9C0\uBD95\uC5D0 \uC62C\uB77C\uAC04 \uC131\uC778","\uC67C\uCABD \uBC14\uAE65\uBCBD",[-3.05,1.6,-1.6],[-1,0,0],6,"\uCD1D\uD68C\uC5D0 \uBAA8\uC77C \uD615\uC81C\uB4E4\uC744 \uC704\uD574 \uC544\uC2DC\uC2DC \uC0AC\uB78C\uB4E4\uC774 \uC774 \uACC1\uC5D0 \uB3CC\uC9D1\uC744 \uC9C0\uC5C8\uC2B5\uB2C8\uB2E4. \uB3CC\uC544\uC628 \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uD615\uC81C\uB4E4\uC774 \uC9D1\uC744 \uC18C\uC720\uD558\uAC8C \uB420\uAE4C \uAC71\uC815\uD558\uC5EC, \uC9C0\uBD95\uC5D0 \uC62C\uB77C\uAC00 \uAE30\uC640\uB97C \uAC77\uC5B4 \uB0B4\uAE30 \uC2DC\uC791\uD588\uC2B5\uB2C8\uB2E4. \uC774 \uC9D1\uC740 \uB3C4\uC2DC\uC758 \uAC83\uC774\uB77C\uB294 \uB9D0\uC744 \uB4E3\uACE0\uC11C\uC57C \uC190\uC744 \uBA48\uCD94\uC5C8\uC2B5\uB2C8\uB2E4. (\u300C\uD398\uB8E8\uC790 \uC804\uAE30\u300D 11, \uCCBC\uB77C\uB178 \u300C\uC81C2\uC0DD\uC560\u300D 57)"],["st_cicala",_n,"\uC790\uB9E4 \uB9E4\uBBF8","\uC624\uB978\uCABD \uBC14\uAE65\uBCBD",[3.05,1.6,2.55],[1,0,0],6,"\uC131\uC778\uC758 \uC6C0\uB9C9 \uACC1 \uBB34\uD654\uACFC\uB098\uBB34\uC5D0\uC11C \uB9E4\uBBF8\uAC00 \uC6B8\uC5C8\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uAC00 \uC190\uC744 \uB0B4\uBC00\uC5B4 \uBD80\uB974\uC790 \uB9E4\uBBF8\uB294 \uC190 \uC704\uB85C \uB0B4\uB824\uC549\uC558\uC2B5\uB2C8\uB2E4. \uB178\uB798\uD558\uBA70 \uCC3D\uC870\uC8FC\uB97C \uCC2C\uBBF8\uD558\uB77C\uACE0 \uD558\uB2C8 \uB2E4\uC2DC \uC6B8\uC5C8\uACE0, \uC131\uC778\uB3C4 \uD568\uAED8 \uB178\uB798\uD588\uC2B5\uB2C8\uB2E4. \uC5EC\uB4DC\uB808\uB97C \uADF8\uB807\uAC8C \uC9C0\uB0B8 \uB4A4, \uC131\uC778\uC740 \uB9E4\uBBF8\uB97C \uC790\uC720\uB86D\uAC8C \uBCF4\uB0B4 \uC8FC\uC5C8\uC2B5\uB2C8\uB2E4. (\uCCBC\uB77C\uB178 \u300C\uC81C2\uC0DD\uC560\u300D 171)"],["st_bible",_n,"\uD558\uB098\uBFD0\uC778 \uC2E0\uC57D\uC131\uACBD","\uC624\uB978\uCABD \uBC14\uAE65\uBCBD",[3.05,1.6,-4.1],[1,0,0],6,"\uB450 \uC544\uB4E4\uC744 \uD615\uC81C\uD68C\uC5D0 \uBCF4\uB0B8 \uAC00\uB09C\uD55C \uC5B4\uBA38\uB2C8\uAC00 \uB3C4\uC6C0\uC744 \uCCAD\uD558\uB7EC \uC654\uC2B5\uB2C8\uB2E4. \uC904 \uAC83\uC774\uB77C\uACE0\uB294 \uAE30\uB3C4 \uB54C \uC77D\uB358 \uC2E0\uC57D\uC131\uACBD \uD55C \uAD8C\uBFD0\uC774\uC5C8\uC2B5\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uADF8\uAC83\uC744 \uB0B4\uC8FC\uC5B4 \uD314\uC544 \uC4F0\uAC8C \uD558\uB77C\uACE0 \uD588\uC2B5\uB2C8\uB2E4. \uC77D\uB294 \uAC83\uBCF4\uB2E4 \uADF8 \uB9D0\uC500\uB300\uB85C \uC8FC\uB294 \uAC83\uC744 \uD558\uB290\uB2D8\uAED8\uC11C \uB354 \uAE30\uBED0\uD558\uC2E0\uB2E4\uB294 \uAC83\uC774\uC5C8\uC2B5\uB2C8\uB2E4. (\uCCBC\uB77C\uB178 \u300C\uC81C2\uC0DD\uC560\u300D 91)"],["st_mats",_n,"\uB3D7\uC790\uB9AC\uB97C \uAE54\uACE0 \uBAA8\uC778 \uD615\uC81C\uB4E4","\uC2E0\uC790\uC11D \uC55E",[3.6,1.35,12.1],[0,0,1],8,'\uD574\uB9C8\uB2E4 \uC131\uB839\uAC15\uB9BC \uB300\uCD95\uC77C\uC774\uBA74 \uD769\uC5B4\uC838 \uC788\uB358 \uD615\uC81C\uB4E4\uC774 \uC774 \uB4E4\uD310\uC5D0 \uBAA8\uC600\uC2B5\uB2C8\uB2E4. \uBA38\uBB3C \uC9D1\uC774 \uC5C6\uC5B4 \uAC08\uB300\uB85C \uC5EE\uC740 \uB3D7\uC790\uB9AC\uB85C \uC6C0\uB9C9\uC744 \uC9D3\uACE0 \uC7A4\uC2B5\uB2C8\uB2E4. \uADF8\uB798\uC11C "\uB3D7\uC790\uB9AC \uCD1D\uD68C"\uB77C\uACE0 \uBD80\uB985\uB2C8\uB2E4. \uC774 \uBAA8\uC784\uC5D0\uC11C \uD615\uC81C\uB4E4\uC740 \uB3C5\uC77C\uACFC \uC2A4\uD398\uC778, \uD5DD\uAC00\uB9AC\uC640 \uBAA8\uB85C\uCF54\uB85C \uB5A0\uB098\uAE30\uB85C \uD588\uC2B5\uB2C8\uB2E4.'],["st_jacoba",_n,"\uC57C\uCF54\uD30C \uC790\uB9E4\uB97C \uB4E4\uC5B4\uC624\uAC8C \uD558\uC2ED\uC2DC\uC624","\uAC74\uB108\uAC10 \uACBD\uB2F9",[8.68,1.35,-22.2],[-1,0,0],4,'\uC8FD\uC74C\uC744 \uC55E\uB454 \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uB85C\uB9C8\uC758 \uBC97 \uC57C\uCF54\uD30C \uBD80\uC778\uC5D0\uAC8C \uD3B8\uC9C0\uB97C \uC4F0\uAC8C \uD588\uC2B5\uB2C8\uB2E4. \uC218\uC758\uB85C \uC4F8 \uCC9C\uACFC \uCD08, \uADF8\uB9AC\uACE0 \uC553\uC744 \uB54C \uB9CC\uB4E4\uC5B4 \uC8FC\uB358 \uACFC\uC790\uB97C \uAC00\uC838\uC640 \uB2EC\uB77C\uB294 \uBD80\uD0C1\uC774\uC5C8\uC2B5\uB2C8\uB2E4. \uADF8\uB7F0\uB370 \uD3B8\uC9C0\uB97C \uBCF4\uB0B4\uAE30\uB3C4 \uC804\uC5D0 \uBD80\uC778\uC774 \uADF8\uAC83\uB4E4\uC744 \uBAA8\uB450 \uAC00\uC9C0\uACE0 \uBB38 \uC55E\uC5D0 \uC640 \uC788\uC5C8\uC2B5\uB2C8\uB2E4. \uC5EC\uC790\uB294 \uB4E4\uC5B4\uC62C \uC218 \uC5C6\uB294 \uACF3\uC774\uC5C8\uC9C0\uB9CC, \uC131\uC778\uC740 "\uC57C\uCF54\uD30C \uD615\uC81C"\uC5D0\uAC8C\uB294 \uBB38\uC744 \uC5F4\uC5B4 \uC8FC\uB77C\uACE0 \uD588\uC2B5\uB2C8\uB2E4. (\u300C\uD398\uB8E8\uC790 \uC804\uAE30\u300D 101)'],["st_lodole",_n,"\uC800\uB141 \uD558\uB298\uC758 \uC885\uB2EC\uC0C8","\uAC74\uB108\uAC10 \uACBD\uB2F9 \uBC14\uAE65",[5.6,1.45,-24.7],[-1,0,0],6,"\uC131\uC778\uC774 \uC138\uC0C1\uC744 \uB5A0\uB098\uB358 \uD1A0\uC694\uC77C \uC800\uB141, \uC885\uB2EC\uC0C8\uB4E4\uC774 \uC9C0\uBD95 \uC704\uB85C \uB0A0\uC544\uC640 \uB0AE\uAC8C \uB9F4\uB3CC\uBA70 \uB178\uB798\uD588\uC2B5\uB2C8\uB2E4. \uC885\uB2EC\uC0C8\uB294 \uBE5B\uC744 \uC88B\uC544\uD558\uC5EC \uC5B4\uB450\uC6CC\uC9C0\uBA74 \uB0A0\uC9C0 \uC54A\uB294 \uC0C8\uC785\uB2C8\uB2E4. \uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uB545 \uBE5B\uAE54\uC758 \uC18C\uBC15\uD55C \uAE43\uC744 \uC9C0\uB2CC \uC774 \uC0C8\uB97C \uD2B9\uBCC4\uD788 \uC0AC\uB791\uD588\uC2B5\uB2C8\uB2E4. (\u300C\uD398\uB8E8\uC790 \uC804\uAE30\u300D 110)"],["md_porta",er,"\uC791\uC740 \uBB38 \uC55E\uC5D0\uC11C","\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C \uC55E",[1.35,1.45,6.1],[0,0,1],6,"\uD070 \uC131\uB2F9\uC744 \uC9C0\uB098 \uC791\uC740 \uBB38 \uC55E\uC5D0 \uC130\uC2B5\uB2C8\uB2E4. \uB4E4\uC5B4\uC11C\uAE30 \uC804\uC5D0 \uBB38\uBC16\uC5D0 \uB0B4\uB824\uB193\uACE0 \uC2F6\uC740 \uAC83\uC740 \uBB34\uC5C7\uC785\uB2C8\uAE4C? \uC6A9\uC11C\uB97C \uCCAD\uD558\uACE0 \uC2F6\uC740 \uC77C, \uC6A9\uC11C\uD558\uACE0 \uC2F6\uC740 \uC0AC\uB78C\uC744 \uB5A0\uC62C\uB824 \uBCF4\uC138\uC694."],["md_cupola",er,"\uC791\uC740 \uAC83\uC744 \uD488\uB294 \uD070 \uAC83","\uB3D4 \uC544\uB798",[-3.6,1.35,12.1],[0,0,1],8,"\uC0AC\uB78C\uB4E4\uC740 \uC791\uACE0 \uB0A1\uC740 \uB3CC\uC9D1\uC744 \uD5D0\uC9C0 \uC54A\uACE0, \uADF8 \uC704\uC5D0 \uD070 \uC9D1\uC744 \uC9C0\uC5C8\uC2B5\uB2C8\uB2E4. \uB0B4 \uC0B6\uC5D0\uC11C \uC791\uC9C0\uB9CC \uAF2D \uC9C0\uD0A4\uACE0 \uC2F6\uC740 \uC790\uB9AC\uB294 \uC5B4\uB514\uC785\uB2C8\uAE4C?"],["md_trans",er,"\uC790\uB9E4\uC778 \uC8FD\uC74C","\uAC74\uB108\uAC10 \uACBD\uB2F9",[6.05,1.75,-22.7],[1,0,0],4,"\uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC8FD\uC74C\uC744 \uC790\uB9E4\uB77C \uBD80\uB974\uBA70 \uB178\uB798\uB85C \uB9DE\uC558\uC2B5\uB2C8\uB2E4. \uC7A0\uC2DC \uADF8 \uC790\uB9AC\uC5D0 \uD568\uAED8 \uC11C \uBCF4\uC138\uC694. \uBA3C\uC800 \uB5A0\uB09C \uC774\uB4E4 \uAC00\uC6B4\uB370 \uC9C0\uAE08 \uAE30\uC5B5\uD558\uACE0 \uC2F6\uC740 \uC0AC\uB78C\uC774 \uC788\uC2B5\uB2C8\uAE4C?"],["md_coro",er,"\uD568\uAED8 \uB4DC\uB9AC\uB294 \uAE30\uB3C4","\uC131\uC9C1\uC790\uC11D",[-4.6,4.2,-44.5],[.7,0,.7],10,"\uC774 \uC758\uC790\uC5D0 \uC549\uC740 \uD615\uC81C\uB4E4\uC740 \uD63C\uC790\uAC00 \uC544\uB2C8\uB77C \uD568\uAED8 \uAE30\uB3C4\uD569\uB2C8\uB2E4. \uC9C0\uAE08 \uC138\uC0C1 \uC5B4\uB514\uC5D0\uC120\uAC00 \uB204\uAD70\uAC00\uAC00 \uB098\uB97C \uC704\uD574 \uAE30\uB3C4\uD558\uACE0 \uC788\uB2E4\uBA74, \uB098\uB294 \uB204\uAD6C\uB97C \uC704\uD574 \uAE30\uB3C4\uD558\uACE0 \uC2F6\uC2B5\uB2C8\uAE4C?"],["st_ugolino",_n,"\uC6C0\uB9C9\uC744 \uCC3E\uC544\uC628 \uCD94\uAE30\uACBD","\uC7A5\uBBF8 \uACBD\uB2F9",[60.8,1.35,-46.1],[-1,0,0],4,"\uD615\uC81C\uB4E4\uC774 \uCD1D\uD68C\uB85C \uBAA8\uC600\uC744 \uB54C, \uC6B0\uACE8\uB9AC\uB178 \uCD94\uAE30\uACBD\uC774 \uC774\uACF3\uC744 \uCC3E\uC544\uC654\uC2B5\uB2C8\uB2E4. \uD615\uC81C\uB4E4\uC774 \uC9DA \uC704\uC5D0\uC11C \uC790\uACE0 \uC0C1\uB3C4 \uC5C6\uC774 \uB545\uC5D0 \uC549\uC544 \uBA39\uB294 \uAC83\uC744 \uBCF4\uACE0 \uCD94\uAE30\uACBD\uC740 \uB208\uBB3C\uC744 \uD758\uB838\uC2B5\uB2C8\uB2E4. \uB109\uB109\uD558\uAC8C \uC0AC\uB294 \uC6B0\uB9AC\uB294 \uC5B4\uB5BB\uAC8C \uB418\uACA0\uB290\uB0D0\uACE0 \uADF8\uAC00 \uB9D0\uD588\uC2B5\uB2C8\uB2E4. (\u300C\uD398\uB8E8\uC790 \uC804\uAE30\u300D)"],["md_rose",er,"\uAC00\uC2DC\uC640 \uC7A5\uBBF8","\uC7A5\uBBF8 \uC815\uC6D0",Wg,[.6146,0,.7888],7,"\uAC00\uC2DC\uB364\uBD88\uC740 \uC0AC\uB77C\uC9C0\uC9C0 \uC54A\uACE0 \uC7A5\uBBF8\uAC00 \uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB0B4\uAC00 \uD53C\uD558\uACE0 \uC2F6\uC740 \uAC00\uC2DC \uAC00\uC6B4\uB370, \uD558\uB290\uB2D8\uAED8\uC11C \uAF43\uC73C\uB85C \uBC14\uAFB8\uACE0 \uACC4\uC2E0 \uAC83\uC740 \uBB34\uC5C7\uC77C\uAE4C\uC694?"],["st_amore",_n,"\uC0AC\uB791\uC774 \uC0AC\uB791\uBC1B\uC9C0 \uBABB\uD569\uB2C8\uB2E4","\uB208\uBB3C \uACBD\uB2F9",[57.4,1.5,-24.3],[-1,0,0],5,"\uD504\uB780\uCE58\uC2A4\uCF54\uB294 \uC0B0 \uB2E4\uBBF8\uC544\uB178\uC758 \uC2ED\uC790\uAC00\uB97C \uB9CC\uB09C \uB4A4\uB85C \uC8FC\uB2D8\uC758 \uC218\uB09C\uC744 \uC0DD\uAC01\uD558\uBA74 \uB208\uBB3C\uC744 \uCC38\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uAE38\uC5D0\uC11C\uB3C4 \uC18C\uB9AC \uB0B4\uC5B4 \uC6B8\uC5C8\uC2B5\uB2C8\uB2E4. \uC0AC\uB791\uC774\uC2E0 \uBD84\uC774 \uC0AC\uB791\uBC1B\uC9C0 \uBABB\uD558\uC2E0\uB2E4\uB294 \uB9D0\uC774 \uADF8\uC758 \uB9D0\uB85C \uC624\uB798 \uC804\uD574\uC84C\uC2B5\uB2C8\uB2E4. (\uCCBC\uB77C\uB178 \u300C\uC81C2\uC0DD\uC560\u300D 11, \u300C\uC644\uB355\uC758 \uAC70\uC6B8\u300D 92)"],["md_pianto",er,"\uB208\uBB3C\uC758 \uC790\uB9AC","\uB208\uBB3C \uACBD\uB2F9",[52.7,1.5,-22.2],[1,0,0],5,"\uBD80\uB044\uB7EC\uC6CC\uD558\uC9C0 \uC54A\uACE0 \uC6B8 \uC218 \uC788\uB294 \uACF3\uC774 \uB098\uC5D0\uAC8C \uC788\uC2B5\uB2C8\uAE4C? \uB204\uAD6C\uC758 \uC544\uD514 \uC55E\uC5D0\uC11C \uB9C8\uC9C0\uB9C9\uC73C\uB85C \uC6B8\uC5C8\uC2B5\uB2C8\uAE4C?"]];for(let[i,e,t,n,,,,s]of Bu)Zi[i]={t,s:e+" \xB7 "+n,d:s};var Xg=new Set(["st_corteo","st_jacoba","st_lodole","md_trans"]),qg=new Set(["st_feste","st_mats","md_cupola","md_coro","st_ugolino","md_rose","st_amore","md_pianto"]),zu=Bu.map(([i,e,,,t,n,s,,r])=>({k:i,p:Xg.has(i)?Yo(t):qg.has(i)?t:qo(t),n,r:s,story:e,...r?{up:1}:{}}));var An=i=>+i.toFixed(2),gt=(i,e,t,n)=>`M${An(i)} ${An(t)}H${An(e)}V${An(n)}H${An(i)}Z`,wn=(i,e,t,n)=>gt(i,e,t,n)+gt(-e,-i,t,n),$o=i=>"M"+i.map(e=>e.map(An).join(" ")).join("L")+"Z",Gu=12.9,Yg=59.4,Zg=(Yg-Gu)/5,$i=i=>Gu+(i+.5)*Zg,En={x0:-28.9,x1:62.5,z0:-52,z1:64},Vu=gt(-28.9,28.9,-39.6,64)+"M-11.7 -39.6V-39.9A11.7 11.7 0 0 1 11.7 -39.9V-39.6Z",Ac=$o([[-5.5,-9.5],[5.5,-9.5],[9.5,-5.5],[9.5,5.5],[5.5,9.5],[-5.5,9.5],[-9.5,5.5],[-9.5,-5.5]])+gt(-5.5,5.5,-13,13)+wn(9.3,13,-5.5,5.5)+gt(-8.9,8.9,12.9,60.6)+gt(-8.9,8.9,-40,-12.9)+"M-8.9 -39.9A8.9 8.9 0 0 1 8.9 -39.9Z"+wn(12.9,25,-7.85,7.85)+wn(11.6,19.5,12.9,60.2)+wn(12.9,18,7.7,13)+wn(12.9,18.2,-11.1,-7.7)+wn(19.5,24.1,-11.1,-7.7)+wn(19.5,24.1,7.7,11)+gt(-24.6,-12.9,-27.1,-12.8)+gt(-16.5,-14.3,-13,-11)+gt(-22.9,-20.5,-13,-11)+$o([[-2.1,60.5],[2.1,60.5],[3.2,64.1],[-3.2,64.1]])+wn(14.1,17,60.1,64.1)+"M23.4 58.5A1.1 1.1 0 0 0 25.6 58.5Z";for(let i=0;i<5;i++)Ac+=wn(8.8,11.7,$i(i)-3.3,$i(i)+3.3)+wn(19.4,20.7,$i(i)-3.2,$i(i)+3.2)+wn(20.6,27.8,$i(i)-3.85,$i(i)+3.85);var Hu=gt(16.6,26.4,-28.3,-18.9)+gt(11.4,15,-36.6,-13)+gt(19.6,26,-36.6,-32.2)+gt(-17.7,-12,-36.6,-29.5)+gt(-25.2,-19.8,-36.6,-29.5),Wu=gt(14.4,16.6,-15,-11)+gt(14.4,37.7,-17.2,-14.6)+gt(35,37.7,-24.6,-14.6)+$o([[35,-24.6],[37.7,-24.6],[37.7,-25.4],[53.9,-37.4],[56.4,-37.4],[56.4,-42.2],[52.6,-42.2],[35,-26.2]])+gt(53.4,55,-49,-42.2)+gt(51.5,66.4,-51,-49)+gt(56.85,60.95,-48.9,-41)+gt(57.4,60.4,-40.7,-37.2)+gt(56.2,57.6,-42.1,-41.1)+gt(56.2,57.6,-40.2,-39.3)+gt(54.1,56.4,-37.6,-31)+gt(52.6,56.4,-31.3,-25.9)+gt(53.6,55.6,-26,-25.3)+gt(52.2,57.9,-25.4,-20.9),Xu=gt(56.1,61.5,-49.3,-36.8)+gt(52.1,56.9,-37.5,-25.6)+gt(51.7,58.4,-26,-20.4),qu=$o([[30,-46.2],[52.7,-47.9],[53,-42.9],[35,-27.2],[34.3,-31],[30,-31]]),$g="M43.2 -30.2L51.1 -30.2L51.1 -21.7L43.2 -22.3ZM35.0 -11.6L41.0 -12.2L43.9 15.9L36.9 16.5ZM30.0 -12.6L33.9 -12.1L35.4 7.3L30.0 7.8ZM31.4 8.7L35.4 8.3L35.8 15.7L32.9 16.0Z",Yu=gt(-13.1,-8.8,-18.6,-15.8)+gt(8.8,11.6,-22.9,-21.3)+gt(14.8,16.8,-24.5,-22.5),Zu="M-2.96 5.35H-1.15V4.5H-2.03V-4.7H2.03V-2.1H2.96V-5.65H1.7A1.85 1.2 0 0 1 -1.7 -5.65H-2.96ZM2.96 5.35H1.15V4.5H2.03V.3H2.96ZM5.7 -20.8H8.9V-19.8H7.9L6.9 -19.8L6.02 -19V-16.2H6.5V-15.9H5.7Z",Jg=gt(-1.8,1.8,-35.2,-34.1)+Array.from({length:6},(i,e)=>`M-4.3 ${An(-29.7+e*.7)}H4.3`).join("")+[0,1,2,3,4].map(i=>wn(26.5,27.6,$i(i)-1.4,$i(i)+1.4)).join("")+wn(23.7,24.8,-1.6,1.6)+wn(20.6,23,10.3,10.9)+gt(20.6,23,-11,-10.4),ku=null;function $u(){let i=Math.min(144/(En.x1-En.x0),171/(En.z1-En.z0));return{MS:i,MX:e=>75+(e-(En.x0+En.x1)/2)*i,MZ:e=>87.5+(e-(En.z0+En.z1)/2)*i}}function Ju(i,{MS:e,MX:t,MZ:n}){ku||=[Vu+Xu,Ac+Wu,Hu+Yu,Zu,qu].map(s=>new Path2D(s)),i.save(),i.translate(t(0),n(0)),i.scale(e,e),["#4a3323","#d9c096","#8a7350","#3a2415","#6f8550"].forEach((s,r)=>{i.fillStyle=s,i.globalAlpha=r?1:.95,i.fill(ku[r])}),i.restore()}var C2=Math.PI/2,Kg=[["\uAC00","\uD3EC\uB974\uCE58\uC6B4\uCFE8\uB77C",0,-.4,"P"],["\uB098","\uAC74\uB108\uAC10 \uACBD\uB2F9",7.35,-17.9,"T"],["\uB2E4","\uB4B7\uBA74\uC758 \uBC18\uC6D0 \uBCBD\uACFC \uC2ED\uC790\uAC00 \uBCBD\uD654",0,-9.6,{x:0,z:-11.8,yaw:Math.PI,k:"retro"}],["\uB77C","\uC0AC\uC81C\uC11D",0,-38.5,"A"],["\uB9C8","\uC9C0\uD558\uC2E4(\uD615\uC81C\uB4E4\uC758 \uC61B \uAC70\uCC98)",13.2,-33.5],["\uBC14","\uC81C\uC758\uC2E4",21.5,-23.6],["\uC0AC","\uC791\uC740 \uC7A5\uBBF8 \uC815\uC6D0",46.5,-41.2,"G"],["\uC544","\uC7A5\uBBF8 \uACBD\uB2F9",58.9,-45.6,"R"],["\uC790","\uB208\uBB3C \uACBD\uB2F9",55.05,-23.2,"L"],["\uCC28","\uBC15\uBB3C\uAD00, \uC61B \uC218\uB3C4\uC6D0",39.4,3.8]],jg=(i,e)=>{let t=Qs.find(a=>a.no===i),{x:n,z:s,yaw:r}=t.stand;return[String(i),e||t.name,(t.box[0]+t.box[1])/2,[11,13,14].includes(i)?Math.sign(t.box[2]+t.box[3])*9.4:(t.box[2]+t.box[3])/2,{x:n,z:s,yaw:r}]},Qg=()=>[...Kg,...Array.from({length:16},(i,e)=>jg(e+1))];function Ku({hud:i,map:e,me:t,jump:n,stop:s}){let r=Qg(),a=document.createElement("div");a.id="plan",a.hidden=!0,a.setAttribute("role","dialog"),a.setAttribute("aria-label","\uD3C9\uBA74\uB3C4");let o=document.createElement("style");o.textContent="#map{pointer-events:auto;cursor:pointer}#plan{position:absolute;inset:0;z-index:30;background:rgba(10,7,5,.985);pointer-events:auto;color:#f3e6cc;overflow:auto;overscroll-behavior:contain;padding:max(14px,var(--t,14px)) max(16px,var(--r,16px)) max(16px,var(--b,16px)) max(16px,var(--l,16px));box-sizing:border-box;touch-action:pan-y}#plan[hidden]{display:none}#plan .in{display:flex;gap:26px;justify-content:center;align-items:center;min-height:100%}#plan svg{height:min(88vh,860px);max-width:52vw;flex:none}#plan .side{max-width:560px}#plan h2{margin:0 0 4px;font-size:22px}#plan p{margin:0 0 12px;font-size:15px;line-height:1.55;opacity:.85}#plan ul{list-style:none;margin:0;padding:0;columns:2;column-gap:14px}#plan li{break-inside:avoid}#plan li button{display:flex;gap:8px;width:100%;min-height:40px;align-items:center;text-align:left;background:none;border:0;color:inherit;font:inherit;font-size:15.5px;line-height:1.3;padding:4px 6px;border-radius:8px;cursor:pointer}#plan li button:hover:not(:disabled),#plan li button:focus-visible{background:rgba(216,170,90,.22)}#plan li button:disabled{opacity:.5;cursor:default}#plan li b{min-width:26px;color:#e6b95f;text-align:right}#plan .x{position:sticky;top:0;display:block;margin:0 0 -44px auto;z-index:2;min-width:64px;min-height:44px;border-radius:12px;border:1px solid rgba(230,185,95,.5);background:#2a1d12;color:inherit;font:inherit;font-size:16px;cursor:pointer}#plan g.n{cursor:pointer}@media(max-width:820px){#plan .in{flex-direction:column;gap:12px;box-sizing:border-box;padding-top:48px}#plan svg{height:auto;width:min(92vw,400px);max-width:none}#plan li button{min-height:44px}}@media(max-height:520px){#plan svg{height:auto;width:42vw}#plan .in{align-items:flex-start}}",document.head.append(o);let l=r.map(([p,u,g,_,b],m)=>`<g class="${b?"n":""}" data-i="${m}"><circle cx="${An(g)}" cy="${An(_)}" r="3" fill="${b?"#fff3d6":"none"}" fill-opacity="${b?.01:0}"/><text x="${An(g)}" y="${An(_+1.05)}" text-anchor="middle" font-size="3" font-weight="700" fill="${b?"#2b190c":"#f3e6cc"}">${p}</text></g>`).join("");a.innerHTML=`<button class="x">\uB2EB\uAE30</button><div class="in"><svg viewBox="${En.x0-1} ${En.z0-1} ${En.x1-En.x0+2} ${En.z1-En.z0+2}" aria-label="\uB300\uC131\uB2F9 \uD3C9\uBA74\uB3C4"><path d="${qu}" fill="#8fa668"/><path d="${Vu+Xu}" fill="#6b4a2f"/><path d="${Ac+Wu}" fill="#ecd9b3"/><path d="${Hu+Yu}" fill="#8d7350"/><path d="${$g}" fill="#3a2a1b" stroke="#8d7350" stroke-width=".5"/><path d="${Jg}" fill="none" stroke="#a3855a" stroke-width=".22"/><path d="${Zu}" fill="#2b190c"/>${l}<g class="me"><circle r="1.5" fill="#c8362b" stroke="#fff" stroke-width=".4"/><path d="M0 -4L1.3 -1.6H-1.3Z" fill="#c8362b"/></g></svg><div class="side"><h2>\uD3C9\uBA74\uB3C4</h2><p>\uBC88\uD638\uB098 \uC774\uB984\uC744 \uB204\uB974\uBA74 \uADF8 \uC790\uB9AC\uB85C \uAC11\uB2C8\uB2E4. \uBD89\uC740 \uC810\uC740 \uC9C0\uAE08 \uC11C \uC788\uB294 \uACF3\uC785\uB2C8\uB2E4. \uD750\uB9B0 \uC774\uB984\uC740 \uC544\uC9C1 \uB9CC\uB4E4\uC9C0 \uC54A\uC740 \uACF3\uC785\uB2C8\uB2E4. \uBC88\uD638\uC640 \uC774\uB984\uC740 \uC21C\uB840 \uC548\uB0B4\uC11C\uC758 \uD3C9\uBA74\uB3C4\uB97C \uB530\uB790\uC2B5\uB2C8\uB2E4.</p><ul>${r.map(([p,u,,,g],_)=>`<li><button data-i="${_}"${g?"":" disabled"}><b>${p}</b><span>${u}</span></button></li>`).join("")}</ul></div></div>`,i.append(a);let c=()=>{a.hidden=!0},h=()=>{s&&s(),a.querySelector(".me").setAttribute("transform",`translate(${An(t.x)} ${An(t.z)}) rotate(${An(-t.yaw*180/Math.PI)})`),a.hidden=!1,a.scrollTop=0,a.querySelector(".x").focus({preventScroll:!0})};a.onclick=p=>{if(p.target.closest(".x"))return c();let u=p.target.closest("[data-i]"),g=u&&r[u.dataset.i][4];g&&(c(),n(typeof g=="string"?g:{y:0,pitch:.12,...g}))};for(let p of["pointerdown","touchstart","wheel"])a.addEventListener(p,u=>u.stopPropagation(),{passive:!0});return addEventListener("keydown",p=>{a.hidden||((p.code==="Escape"||p.code==="KeyM")&&(c(),p.preventDefault()),p.code!=="Tab"&&p.code!=="Enter"&&p.code!=="Space"?p.stopImmediatePropagation():p.stopPropagation())},!0),e.setAttribute("role","button"),e.tabIndex=0,e.title="\uD06C\uAC8C \uBCF4\uAE30",e.setAttribute("aria-label","\uD3C9\uBA74\uB3C4 \uD06C\uAC8C \uBCF4\uAE30"),e.onclick=p=>{p.stopPropagation(),e.blur(),h()},e.onkeydown=p=>{p.key==="Enter"&&(p.stopPropagation(),h())},{open:h,close:c}}var ce=i=>document.querySelector(i);var Jo=i=>{ce("#status").textContent=i};addEventListener("error",i=>{i.error&&Jo("\uBB38\uC81C\uAC00 \uC0DD\uACBC\uC2B5\uB2C8\uB2E4: "+i.message)});ce("#view").addEventListener("webglcontextlost",i=>{i.preventDefault(),ce("#load").hidden=!1,ce("#load span").textContent="\uD654\uBA74\uC744 \uB2E4\uC2DC \uC5EC\uB294 \uC911\uC785\uB2C8\uB2E4",setTimeout(()=>location.reload(),800)});(async()=>{Jo("\uBB38\uC744 \uC5EC\uB294 \uC911");let i=await(await fetch("data/meta.json",{cache:"no-cache"})).json(),e=y=>y+"?"+i.files[y],t=y=>e("img/"+y+".jpg"),n=ce("#view"),s=new ko({canvas:n,antialias:!1,powerPreference:"high-performance",stencil:!1});s.toneMapping=kn,s.outputColorSpace=is;let r=Math.min(devicePixelRatio,2),a=new pr;a.background=new et(131586);let o=new dn(64,1,.06,160);o.rotation.order="YXZ";let l={uEye:{value:new V},uRefl:{value:null},uReflM:{value:new Ct},uReflY:{value:-99},uReflOn:{value:0},uClip:{value:-99},uTime:{value:0},uHaze:{value:new et},uHz:{value:0}},c=`attribute vec3 aL; attribute vec3 aD; varying vec3 vE,vDr,vN,vW; varying vec2 vUv; uniform vec2 uS; uniform mat4 uReflM; varying vec4 vR;
void main(){ vE=max(exp2(aL*20.-13.3)-1e-4,0.); vDr=aD; vN=normal; vUv=uv*uS; vW=position; vR=uReflM*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);} `,h=`precision highp float; uniform sampler2D map; uniform sampler2D uRefl; uniform samplerCube uEnv; uniform float uEnvOn,uR,uF,uB,uEm,uM,uReflY,uReflOn,uClip,uTime,uHz,uFl; uniform vec3 uEye,uHaze; varying vec3 vE,vDr,vN,vW; varying vec2 vUv; varying vec4 vR;
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){ if(vW.y<uClip) discard; vec3 alb=texture2D(map,vUv).rgb; vec3 n=normalize(vN), V=normalize(uEye-vW); float dist=length(uEye-vW);
 vec3 dp1=dFdx(vW),dp2=dFdy(vW); vec2 d1=dFdx(vUv),d2=dFdy(vUv); float fade=exp(-dist*.09);
 if(uB>0.){ float h=lum(texture2D(map,vUv,1.).rgb),hx=lum(texture2D(map,vUv+d1,1.).rgb)-h,hy=lum(texture2D(map,vUv+d2,1.).rgb)-h; vec3 r1=cross(dp2,n),r2=cross(n,dp1); float det=dot(dp1,r1); vec3 g=sign(det)*(hx*r1+hy*r2)*.02*uB; n=normalize(max(abs(det),1e-9)*n-g*fade); }
 vec3 D=normalize(vDr+1e-4); float rel=clamp(1.+(dot(n,D)-dot(normalize(vN),D))*1.35,.35,1.8);
 vec3 E=vE*rel; float fr=.04+.96*pow(1.-max(dot(n,V),0.),5.); vec3 H=normalize(D+V); float sp=pow(max(dot(n,H),0.),mix(220.,8.,uR))*mix(1.6,.12,uR);
 vec3 col=alb*E*(1.-uM*.8); vec3 sc=mix(vec3(1.),alb*1.6,uM); col+=E*sp*sc*(uM>0.?1.:.35);
 if(uEnvOn>.5){ vec3 R=reflect(-V,n); vec3 env=textureLod(uEnv,vec3(-R.x,R.yz),uR*6.).rgb; float k=uM>0.?.75:fr*(1.-uR)*.9; 
  if(uF>0.&&uReflOn>.5&&abs(vW.y-uReflY)<.03){ vec2 q=vR.xy/vR.w+n.xz*.035; float lod=uR*7.+.6; vec3 a=textureLod(uRefl,q,lod).rgb+textureLod(uRefl,q+vec2(.004,.002),lod).rgb+textureLod(uRefl,q-vec2(.004,.002),lod).rgb; env=a/3.; k=uF*(.10+.75*pow(1.-max(dot(normalize(vN),V),0.),3.))*(.6+.8*lum(alb)); }
  col+=env*k*sc; }
 col+=alb*uEm*(uFl>0.?1.+.12*sin(uTime*9.+vW.x*31.+vW.z*17.)+.08*sin(uTime*23.+vW.x*11.):1.);
 float hz=1.-exp(-dist*uHz); col=mix(col,uHaze,hz); gl_FragColor=vec4(col,1.);} `,p={},u=[],g=Math.min(screen.width,screen.height)<700,_=s.extensions.has("WEBGL_compressed_texture_astc"),b={},m=[],f=navigator.hardwareConcurrency>2?3:2,w=6,C=new Map,A=()=>{let y=new Worker(e("enc.js"));y.busy=null,y.onmessage=I=>re(y,I.data),m.push(y)},P=null,E=ln[us[0].k].see,d=[],M=[],U=[],L=0,B=0,q=y=>y.startsWith("img:")?"img/"+y.slice(4)+".jpg":"tex/"+y.replace(":","_")+".webp",O=null,X=async y=>{if(!y.ok)throw new Error("\uC790\uB8CC "+y.status);return new Response(y.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},$=fetch(e("data/th.bin")).then(X).then(y=>{O=new Uint8Array(y)}).catch(()=>{});function ie(y){if(b[y])return b[y];let I=i.avg[y]||[150,128,100],F=O?i.th.indexOf(y):-1,Y=F<0?new Uint8Array([...I,255]):new Uint8Array(576).map((se,fe)=>fe%4===3?255:O[F*432+(fe>>2)*3+fe%4]),Z=new Bi(Y,F<0?1:12,F<0?1:12);return F>=0&&(Z.wrapS=Z.wrapT=ns,Z.minFilter=Z.magFilter=sn),Z.colorSpace=fn,Z.needsUpdate=!0,b[y]={k:y,ph:Z,map:null,st:0,use:[],lv:new Set,bytes:0}}function H(y,I){y.st=0,y.fail=(y.fail||0)+1,y.err=I,y.fail<3?setTimeout(()=>we([y]),500*y.fail):(y.st=3,y.ft=performance.now(),B++)}function re(y,I){let F=y.busy;y.busy=null,I.err?H(F,I.err):U.push([F,I]),Ce()}let j=new V,ae=(y,I)=>Math.min(...y.use.map(F=>F.geometry.boundingSphere.center.distanceTo(I)-F.geometry.boundingSphere.radius*.8)),Ae=y=>{let I=P?P.lv:E;return([...y.lv].some(F=>I.includes(F))?0:1e3)+ae(y,P?P.p:o.position)};function Ce(){if(d.length&&C.size<w&&C.size+M.length<14){let y=new Map(d.map(I=>[I,Ae(I)]));for(d.sort((I,F)=>y.get(I)-y.get(F));d.length&&C.size<w&&C.size+M.length<14;){let I=d.shift(),F=new AbortController;C.set(I,F),fetch(e(q(I.k)),{signal:F.signal}).then(Y=>{if(!Y.ok)throw new Error(I.k+" "+Y.status);return Y.blob()}).then(Y=>{C.get(I)===F&&(C.delete(I),M.push([I,Y]))},Y=>{C.get(I)===F&&(C.delete(I),H(I,String(Y.message||Y)))}).then(Ce)}}if(!(U.length>4||!M.length)){for(;M.length&&m.length<f&&m.every(y=>y.busy);)A();for(let y of m)if(!y.busy&&M.length){let I=0;for(let Z=1;Z<M.length;Z++)Ae(M[Z][0])<Ae(M[I][0])&&(I=Z);let[F,Y]=M.splice(I,1)[0];y.busy=F,y.postMessage({id:F.k,blob:Y,astc:_})}M.length&&m.length<f&&Ce()}}function it(y){let I=F=>![...F.lv].some(Y=>y.includes(Y));d=d.filter(F=>I(F)?(F.st=0,!1):!0),M=M.filter(([F])=>I(F)?(F.st=0,!1):!0);for(let[F,Y]of[...C])I(F)&&(C.delete(F),F.st=0,Y.abort());for(let F in me)y.includes(F)||(me[F].abort(),delete me[F],delete _e[F])}let J=()=>!!(P||d.length||C.size);function we(y){for(let I of y)I.st===0&&(I.st=1,d.push(I));Ce()}function k(y=1){for(;y-- >0&&U.length;){let[I,F]=U.shift();if(I.st!==1)continue;let Y=F.lv,Z=F.astc?new vr(Y,Y[0].width,Y[0].height,Hs):new Bi(Y[0].data,Y[0].width,Y[0].height);F.astc||(Z.mipmaps=Y),Z.colorSpace=fn,Z.wrapS=Z.wrapT=ns,Z.minFilter=Jn,Z.magFilter=sn,Z.generateMipmaps=!1,Z.anisotropy=16,Z.needsUpdate=!0,I.bytes=Y.reduce((se,fe)=>se+fe.data.byteLength,0),s.initTexture(Z);for(let se of Y)se.data=null;F.astc||(Z.image={width:Y[0].width,height:Y[0].height,data:null}),I.map=Z,I.st=2,B++;for(let se of I.use)se.material.uniforms.map.value=Z}Ce()}let _e={},me={};function Oe(y){if(_e[y])return _e[y];let I=me[y]=new AbortController,F=_e[y]=(async()=>{let Y=await fetch(e("data/"+y+".bin"),{signal:I.signal}).then(X);if(await $,I.signal.aborted)throw new Error("\uBA48\uCDA4");delete me[y];let Z=0,se=(de,ue)=>{let Le=new de(Y,Z,ue).slice();return Z+=Le.byteLength,Le},fe=function(){this.array=null};for(let[de,ue,Le]of i.lv[y]){let Pe=de.split(":")[0],qe=Sc[de]||Sc[Pe]||{},At=[].concat(qe.s||1),bt=new an,Gt=(Mt,Ge,Ht,Sn)=>bt.setAttribute(Mt,new Tn(Ge,Ht,Sn));Gt("position",se(Float32Array,ue*3),3),Gt("uv",se(Float32Array,ue*2),2);let ii=se(Uint32Array,Le);Gt("normal",se(Int16Array,ue*4),4,!0),Gt("aL",se(Uint16Array,ue*4),4,!0),Gt("aD",se(Int8Array,ue*4),4,!0),bt.setIndex(new Tn(ii,1)),bt.computeBoundingSphere();for(let Mt of["uv","normal","aL","aD"])bt.attributes[Mt].onUpload(fe);let rn=new an;rn.setAttribute("position",bt.attributes.position),rn.setIndex(bt.index),rn.boundingSphere=bt.boundingSphere;let Pi=ie(de),ht=new zt({vertexShader:c,fragmentShader:h,uniforms:{...l,map:{value:Pi.map||Pi.ph},uS:{value:new We(At[0],At[1]??At[0])},uEnv:{value:p[y]||null},uEnvOn:{value:p[y]?1:0},uR:{value:qe.r??.8},uF:{value:qe.f||0},uB:{value:qe.b??.6},uEm:{value:qe.e||0},uM:{value:qe.m||0},uFl:{value:Pe==="flame"?1:0}}}),Ye=new on(bt,ht);Ye.matrixAutoUpdate=!1,Ye.userData.level=y,Ye.userData.key=de,Ye.visible=!1,Ye.raycast=function(Mt,Ge){this.geometry=rn,on.prototype.raycast.call(this,Mt,Ge),this.geometry=bt},Pi.use.push(Ye),Pi.lv.add(y),a.add(Ye),u.push(Ye)}return!0})();return F.catch(()=>{_e[y]===F&&(delete _e[y],delete me[y])}),F}let pt=y=>Object.values(b).filter(I=>I.lv.has(y)),De=y=>_e[y]&&pt(y).length>0&&pt(y).every(I=>I.st>=2),Ke={};async function lt(y){for(let I of Object.values(b))I.st===3&&performance.now()-I.ft>1e4&&(I.st=I.fail=0);await Promise.all(y.map(Oe));for(let I of y)we(pt(I))}let Ve=y=>{let I=y.flatMap(pt);return I.length?I.filter(F=>F.st>=2).length/I.length:0},Pt={};function St(y,I){if(d.length||C.size||M.length||U.length||m.some(F=>F.busy))St.t=I;else if(I-(St.t||0)>3e3)for(;m.length;)m.pop().terminate();for(let F of Mc)(y.includes(F)||!Pt[F])&&(Pt[F]=I);for(let F of Object.values(b))if(F.st===2&&[...F.lv].every(Y=>I-Pt[Y]>(g?6e3:2e4))){for(let Y of F.use)Y.material.uniforms.map.value=F.ph;F.map.dispose(),F.map=null,F.st=0,F.bytes=0}d=d.filter(F=>{let Y=[...F.lv].some(Z=>y.includes(Z));return Y||(F.st=0),Y})}let Nt=new Mi;{let y=new zt({transparent:!0,depthWrite:!1,blending:Wi,side:zn,uniforms:{uTime:l.uTime},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying vec3 w;uniform float uTime;void main(){float a=smoothstep(0.,.25,v.x)*smoothstep(1.,.75,v.x)*pow(max(1.-v.y,0.),1.5)*smoothstep(0.,.04,v.y);a*=.7+.3*sin(w.y*1.3+w.z*2.+uTime*.12);gl_FragColor=vec4(vec3(1.,.88,.68)*a*.075,1.);}"}),I=[],F=[],Y=[];for(let fe of qt.shafts||[]){let de=I.length/3;I.push(...fe.flat()),F.push(0,0,1,0,0,1,1,1),Y.push(de,de+1,de+2,de+1,de+3,de+2)}let Z=new an;Z.setAttribute("position",new Wt(I,3)),Z.setAttribute("uv",new Wt(F,2)),Z.setIndex(Y);let se=new on(Z,y);se.renderOrder=9,Nt.add(se),a.add(Nt)}let mt=new xr(new an,new zt({transparent:!0,depthWrite:!1,blending:Wi,uniforms:{uTime:l.uTime,uEye:l.uEye},vertexShader:"uniform float uTime;uniform vec3 uEye;varying float a;void main(){vec3 p=position*10.;p+=vec3(sin(uTime*.1+p.y),uTime*.05,cos(uTime*.08+p.x))*.7;p=mod(p-uEye,10.)-5.+uEye;vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;a=smoothstep(5.,2.,d)*smoothstep(.4,1.2,d)*.35;gl_PointSize=clamp(5./d,1.,4.);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.85,.6)*a*smoothstep(.5,.1,d)*.4,1.);}"}));{let y=new Float32Array(2700).map(()=>Math.random());mt.geometry.setAttribute("position",new Tn(y,3)),mt.frustumCulled=!1,a.add(mt)}let tn=y=>{for(let I of u)I.visible=y.includes(I.userData.level)},Ut=Object.fromEntries(qt.areas.map(y=>[y.k,y.env]));function Jt(y){if(Ke[y])return;Ke[y]=!0;let I=Nt.visible,F=mt.visible,Y=l.uEye.value.clone(),Z=l.uReflOn.value;Nt.visible=mt.visible=!1,l.uReflOn.value=0;let se=new hs(128,{type:Xt,generateMipmaps:!0,minFilter:Jn}),fe=new Vi(.1,120,se);fe.position.set(...Ut[y]),l.uEye.value.set(...Ut[y]),tn([y]),fe.update(s,a),p[y]=se.texture;for(let de of u)de.userData.level===y&&(de.material.uniforms.uEnv.value=se.texture,de.material.uniforms.uEnvOn.value=1);l.uEye.value.copy(Y),l.uReflOn.value=Z,Nt.visible=I,mt.visible=F}let Kt=new Vt(512,512,{type:Xt,generateMipmaps:!0,minFilter:Jn}),cn=new Bi(new Uint8Array([0,0,0,255]),1,1);cn.needsUpdate=!0,l.uRefl.value=cn;let N=new dn;function xn(y){let I=new V,F=new V,Y=new V(0,1,0).applyQuaternion(o.quaternion);o.getWorldPosition(I),o.getWorldDirection(F),N.position.set(I.x,2*y-I.y,I.z),F.y*=-1,Y.y*=-1,N.up.copy(Y),N.lookAt(N.position.clone().add(F)),N.fov=o.fov,N.aspect=o.aspect,N.near=.06,N.far=70,N.updateProjectionMatrix(),N.updateMatrixWorld(),N.matrixWorldInverse.copy(N.matrixWorld).invert(),l.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(N.projectionMatrix).multiply(N.matrixWorldInverse),l.uReflY.value=y,l.uClip.value=y+.004,l.uReflOn.value=0;let Z=Nt.visible;Nt.visible=mt.visible=!1,l.uRefl.value=cn,s.setRenderTarget(Kt),s.clear(),s.render(a,N),s.setRenderTarget(null),Nt.visible=Z,mt.visible=!0,l.uClip.value=-99,l.uRefl.value=Kt.texture,l.uReflOn.value=1}let vt=new Wo(s,new Vt(4,4,{type:Xt,samples:4}));vt.addPass(new Xo(a,o));let Rt=new Js(new We(256,256),.32,.75,1.1);vt.addPass(Rt);let Me=new $s({uniforms:{tDiffuse:{value:null},uEx:{value:1},uT:{value:0},uFade:{value:1},uPx:{value:new We}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uEx,uT,uFade;uniform vec2 uPx;varying vec2 v;
 vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
 void main(){vec3 c=texture2D(tDiffuse,v).rgb*uEx;vec2 q=v-.5;c*=1.-dot(q,q)*.75;c=aces(c);c=mix(12.92*c,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));float g=fract(sin(dot(v*vec2(913.,711.)+uT,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4((c+g*.014)*uFade,1.);}`});vt.addPass(Me);let Ft=62,ke=1,$e=g;function S(){let y=n.clientWidth||innerWidth,I=n.clientHeight||innerHeight;s.setPixelRatio(r),s.setSize(y,I,!1),vt.setPixelRatio(r),vt.setSize(y,I),o.aspect=y/I,Ft=y<I?74:62,o.fov=Ft/ke,o.updateProjectionMatrix();let F=Math.min(1.3,($e?700:1100)/Math.max(y,I));Kt.setSize(Math.round(y*F),Math.round(I*F))}new ResizeObserver(()=>S()).observe(n),S();let x=.27,T={...Ks[us[0].k],eye:Ks[us[0].k].y+1.62,v:0,sv:0,w:0,bob:0},he=(y,I,F)=>I>=y.x0&&I<=y.x1&&F>=y.z0&&F<=y.z1&&(!y.circle||Math.hypot(I-y.circle[0],F-y.circle[1])<=y.circle[2]),ne=(y,I,F)=>{if(y.ax&&(I=F),!y.ramp)return y.y;let[Y,Z,se,fe]=y.ramp;return Z+(fe-Z)*Math.max(0,Math.min(1,(I-Y)/(se-Y)))};function xe(y,I,F){let Y=null,Z=.75;for(let se of i.walk)if(he(se,y,I)){let fe=ne(se,I,y),de=Math.abs(fe-F)-(se.ramp?.6:0);Math.abs(fe-F)<.85&&de<Z&&(Z=de,Y=fe)}return Y}function ye(y,I,F){let Y=xe(y,I,F);if(Y===null)return null;for(let Z=0;Z<8;Z++){let se=Z*Math.PI/4;if(xe(y+Math.cos(se)*x,I+Math.sin(se)*x,Y)===null)return null}for(let Z of i.solid)if(Math.abs(Z.y-Y)<.3&&y>Z.x0-x&&y<Z.x1+x&&I>Z.z0-x&&I<Z.z1+x)return null;return Y}function ee(y,I){let F=Math.max(1,Math.ceil(Math.hypot(y,I)/.08)),Y=0;for(let Z=0;Z<F;Z++){let se=T.x+y/F,fe=T.z+I/F,de=ye(se,fe,T.y);if(de!==null){T.x=se,T.z=fe,T.y=de,Y++;continue}if(de=ye(se,T.z,T.y),de!==null&&Math.abs(y)>1e-5){T.x=se,T.y=de,Y+=.6;continue}de=ye(T.x,fe,T.y),de!==null&&Math.abs(I)>1e-5&&(T.z=fe,T.y=de,Y+=.6)}return Y/F}let Q=0,ve=null;function Ie(y,I){ve=typeof y=="string"?Ks[y]:y,I&&(Object.assign(T,ve),T.eye=T.y+1.62,T.v=T.w=T.sv=0,ve=null,Q=0)}let R=()=>qt.zone(T),K=ln[us[0].k].expo,te={},ge={ArrowUp:"f",KeyW:"f",ArrowDown:"b",KeyS:"b",ArrowLeft:"sl",ArrowRight:"sr",KeyA:"sl",KeyD:"sr",KeyQ:"l",KeyE:"r",PageUp:"pu",KeyR:"pu",PageDown:"pd",KeyF:"pd",ShiftLeft:"run",ShiftRight:"run"},pe=!1;addEventListener("keydown",y=>{if(y.metaKey||y.ctrlKey||y.altKey)return;let I=document.querySelector(".sheet:not([hidden])");if(I){["Escape","Enter","Space"].includes(y.code)&&(I.hidden=!0,y.preventDefault());return}if(!ce("#zoom").hidden){["Escape","Enter","Space"].includes(y.code)&&(ti(),y.preventDefault());return}if(!pe){y.code==="Escape"&&Se&&Ne();return}if(ge[y.code]){te[ge[y.code]]=1,y.preventDefault();return}{let F=/^Digit([1-9])$/.exec(y.code),Y=F&&us[F[1]-1];Y&&z(Y.k)}y.code==="KeyM"&&(ce("#map").hidden=!ce("#map").hidden),y.code==="KeyN"&&It(),y.code==="KeyB"&&ce("#bgm").click(),y.code==="Enter"&&(y.preventDefault(),ce("#card").classList.contains("open")?Nn():Ot&&ce("#card").classList.add("open")),y.code==="KeyT"&&ce("#mkBtn").click(),(y.code==="Escape"||y.code==="KeyH")&&Te()}),addEventListener("keyup",y=>{ge[y.code]&&(te[ge[y.code]]=0)}),addEventListener("blur",()=>{for(let y in te)te[y]=0});let Ee=0,Xe=!1,oe=0;function Qe(){let y=ce("#guide");y.hidden||y.classList.contains("out")||(clearTimeout(oe),y.classList.add("out"),oe=setTimeout(()=>{y.hidden=!0},700))}function Be(){let y=ce("#guide");clearTimeout(oe),Ee=0,Xe=!0,y.classList.remove("out"),y.hidden=!1,oe=setTimeout(Qe,8e3)}let be=null,tt=0,yt=new Map,vn=0,Rn=null,yn=1;n.addEventListener("pointerdown",y=>{if(n.setPointerCapture(y.pointerId),yt.set(y.pointerId,[y.clientX,y.clientY]),yt.size===1)be=[y.clientX,y.clientY],Rn=[y.clientX,y.clientY,performance.now()];else{Rn=null;let[I,F]=[...yt.values()];vn=Math.hypot(I[0]-F[0],I[1]-F[1])/yn}}),n.addEventListener("pointermove",y=>{if(!yt.has(y.pointerId)||!pe)return;if(yt.set(y.pointerId,[y.clientX,y.clientY]),Rn&&Math.hypot(y.clientX-Rn[0],y.clientY-Rn[1])>9&&(Rn=null),yt.size>1){let[F,Y]=[...yt.values()];yn=Math.max(1,Math.min(4.5,Math.hypot(F[0]-Y[0],F[1]-Y[1])/vn)),be=null;return}if(!be)return;let I=.0046/ke*(g?1.4:1.1);Rn||(Ee+=Math.hypot(y.clientX-be[0],y.clientY-be[1]),Ee>70&&Qe(),T.yaw+=(y.clientX-be[0])*I,T.pitch=Math.max(-1.2,Math.min(1.45,T.pitch+(y.clientY-be[1])*I)),tt=performance.now(),st&&(st.face=null,st.free=!0)),be=[y.clientX,y.clientY]});let Ko=y=>{yt.delete(y.pointerId),y.type==="pointerup"&&Rn&&performance.now()-Rn[2]<450&&pe&&Hr(y.clientX,y.clientY),Rn=null,be=yt.size===1?[...yt.values()][0]:null};for(let y of["pointerup","pointercancel"])n.addEventListener(y,Ko);n.addEventListener("wheel",y=>{y.preventDefault(),yn=Math.max(1,Math.min(4.5,yn*Math.exp(-y.deltaY*.0015)))},{passive:!1});for(let y of["gesturestart","gesturechange","dblclick"])addEventListener(y,I=>I.preventDefault());let ds={x:0,y:0};{let y=ce("#stick"),I=ds,F=y.querySelector("i"),Y=null,Z=se=>{let fe=y.getBoundingClientRect(),de=fe.width/2,ue=(se.clientX-fe.left-de)/de,Le=(se.clientY-fe.top-de)/de,Pe=Math.hypot(ue,Le);Pe>1&&(ue/=Pe,Le/=Pe),I.x=Math.abs(ue)<.16?0:ue,I.y=Math.abs(Le)<.16?0:Le,F.style.transform=`translate(${ue*de*.5}px,${Le*de*.5}px)`,Hn(),yn=1};y.addEventListener("pointerdown",se=>{Y=se.pointerId,y.setPointerCapture(Y),Z(se)}),y.addEventListener("pointermove",se=>{se.pointerId===Y&&Z(se)});for(let se of["pointerup","pointercancel"])y.addEventListener(se,fe=>{fe.pointerId===Y&&(Y=null,I.x=I.y=0,F.style.transform="")})}for(let y of[n,ce("#stick"),ce("#zoom")])for(let I of["touchstart","touchmove"])y.addEventListener(I,F=>{F.cancelable&&F.target.id!=="zx"&&F.preventDefault()},{passive:!1});let mi=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,bn=()=>matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches||navigator.standalone===!0,ei=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),ps=300;function gi(){let y=document.documentElement,I=innerHeight>innerWidth,F=(I?Math.max:Math.min)(screen.width,screen.height),Y=Math.min(200,F-innerHeight),Z=bn(),se=mi&&(Y>4||ei());if(y.classList.toggle("under",se),y.style.setProperty("--ih",innerHeight+(Z?Y:0)+"px"),se){let fe=Z?8:g&&I?72:Y+8,de=Z?Y+8:g?Y:24;for(let ue of[n,ce("#shade")])ue.style.top=ps-fe+"px",ue.style.height=innerHeight+fe+de+"px";scrollTo(0,ps)}else n.style.top=n.style.height="",scrollTo(0,0)}addEventListener("resize",gi),addEventListener("scroll",()=>{let y=document.documentElement.classList.contains("under")?ps:0;Math.abs(scrollY-y)>1&&scrollTo(0,y)}),gi(),setTimeout(gi,400);let ms=ce("#fsT").textContent,Vr=ce("#fsWhy").textContent;{let y=document.documentElement,I=y.requestFullscreen||y.webkitRequestFullscreen,F=document.exitFullscreen||document.webkitExitFullscreen,Y=[...document.querySelectorAll(".full")],Z=Y.map(ue=>ue.textContent),se=0,fe=!1;for(let ue of["touchmove","touchend","touchcancel"])for(let Le of[n,ce("#stick")])Le.addEventListener(ue,()=>{se=performance.now()},{passive:!0});let de=ue=>{y.classList.toggle("fs",mi&&ei()),ue&&!ei()&&mi&&!fe&&performance.now()-se<1500&&(fe=!0,ce("#fsT").textContent="\uC804\uCCB4 \uD654\uBA74\uC774 \uD480\uB838\uC2B5\uB2C8\uB2E4",ce("#fsWhy").textContent="\uC544\uC774\uD328\uB4DC\uC758 \uC0AC\uD30C\uB9AC\uB294 \uD654\uBA74\uC744 \uC544\uB798\uB85C \uB04C\uBA74 \uC804\uCCB4 \uD654\uBA74\uC744 \uB05D\uB0C5\uB2C8\uB2E4. \uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00\uD574\uC11C \uC5F4\uBA74 \uB04C\uC5B4\uB3C4 \uD480\uB9AC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",ce("#fsHelp ol").hidden=!1,ce("#fsMore").hidden=!0,ce("#fsAgain").hidden=!1,ce("#fsHelp").hidden=!1),Y.forEach((Le,Pe)=>{Le.textContent=ei()?"\uC804\uCCB4 \uD654\uBA74 \uB05D\uB0B4\uAE30":Z[Pe],Le.hidden=bn()&&!ei()}),gi(),setTimeout(gi,350)};for(let ue of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(ue,de);de(),Y.forEach(ue=>ue.onclick=()=>{if(ei()){F.call(document);return}if(!I){ce("#fsT").textContent=ms,ce("#fsWhy").textContent=Vr,ce("#fsHelp ol").hidden=!1,ce("#fsMore").hidden=!0,ce("#fsHelp").hidden=!1;return}let Le=I.call(y);Le&&Le.catch&&Le.catch(()=>{ce("#fsHelp").hidden=!1})})}ce("#fsAgain").onclick=()=>{ce("#fsHelp").hidden=!0,document.querySelector("#top .full").click()},document.querySelectorAll("[data-close]").forEach(y=>y.onclick=()=>{y.closest(".sheet").hidden=!0}),ce("#helpBtn").onclick=()=>Be(),ce("#infoBtn").onclick=()=>{ce("#info").hidden=!1,ce("#info").scrollTop=0},ce("#moreBtn").onclick=()=>{ce("#moreBtn").setAttribute("aria-expanded",ce("#tools").classList.toggle("on"))},ce("#tools").addEventListener("click",()=>{ce("#tools").classList.remove("on"),ce("#moreBtn").setAttribute("aria-expanded",!1)});let st=null,Yt=0,Hn=()=>{st=null,Dn.visible=!1},Ji=new Rr,Dn=new on(new Tr(.2,.27,40).rotateX(-Math.PI/2),new zt({transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.4,1.,.45,.85);}"}));Dn.visible=!1,Dn.renderOrder=8,a.add(Dn);function tr(y,I,F=T.y){let Z=(ht,Ye,Mt)=>ht+","+Ye+","+Math.round(Mt*2),se=(ht,Ye)=>Math.hypot(T.x+ht*.3-y,T.z+Ye*.3-I),fe={i:0,j:0,y:T.y,c:0,h:se(0,0)},de=new Map([[Z(0,0,T.y),fe]]),ue=[fe],Le=fe,Pe=(ht,Ye)=>ht.c+ht.h*1.35<Ye.c+Ye.h*1.35,qe=ht=>{let Ye=ue.push(ht)-1;for(;Ye;){let Mt=Ye-1>>1;if(!Pe(ue[Ye],ue[Mt]))break;[ue[Ye],ue[Mt]]=[ue[Mt],ue[Ye]],Ye=Mt}},At=()=>{let ht=ue[0],Ye=ue.pop();if(ue.length){ue[0]=Ye;let Mt=0;for(;;){let Ge=Mt*2+1;if(Ge>=ue.length||(Ge+1<ue.length&&Pe(ue[Ge+1],ue[Ge])&&Ge++,!Pe(ue[Ge],ue[Mt])))break;[ue[Mt],ue[Ge]]=[ue[Ge],ue[Mt]],Mt=Ge}}return ht};for(let ht=0;ue.length&&ht<9e3;ht++){let Ye=At();if(!Ye.z){if(Ye.z=1,Math.abs(Ye.y-F)<1.6&&((Ye.h<Le.h||Math.abs(Le.y-F)>=1.6)&&(Le=Ye),Ye.h<.22))break;for(let[Mt,Ge]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let Ht=Ye.i+Mt,Sn=Ye.j+Ge,qr=T.x+Ht*.3,Qo=T.z+Sn*.3,jt=Ye.y;{let gs=de.get(Z(Ht,Sn,jt));if(gs&&(gs.z||gs.c<=Ye.c+Math.hypot(Mt,Ge)*.3))continue}for(let gs of[.34,.67,1])if(jt=ye(qr-Mt*.3*(1-gs),Qo-Ge*.3*(1-gs),jt),jt===null)break;if(jt===null)continue;let Fn=Ye.c+Math.hypot(Mt,Ge)*.3,Lc=Z(Ht,Sn,jt),Dc=de.get(Lc);if(Dc&&Dc.c<=Fn)continue;let Nc={i:Ht,j:Sn,y:jt,c:Fn,h:se(Ht,Sn),p:Ye};de.set(Lc,Nc),qe(Nc)}}}let bt=[];for(let ht=Le;ht.p;ht=ht.p)bt.unshift([T.x+ht.i*.3,T.z+ht.j*.3,ht.y]);if(!bt.length)return null;let Gt=[],ii=[T.x,T.z,T.y],rn=0,Pi=(ht,Ye)=>{let Mt=Math.ceil(Math.hypot(Ye[0]-ht[0],Ye[1]-ht[1])/.1),Ge=ht[2];for(let Ht=1;Ht<=Mt;Ht++)if(Ge=ye(ht[0]+(Ye[0]-ht[0])*Ht/Mt,ht[1]+(Ye[1]-ht[1])*Ht/Mt,Ge),Ge===null)return!1;return Math.abs(Ge-Ye[2])<.3};for(;rn<bt.length;){let ht=rn;for(let Ye=Math.min(bt.length-1,rn+48);Ye>rn;Ye-=Ye-rn>12?5:1)if(Pi(ii,bt[Ye])){ht=Ye;break}Gt.push(bt[ht]),ii=bt[ht],rn=ht+1}return Gt}function Ri(y,I,F,Y){let Z=tr(y,I,Y);if(!Z){st=F?{P:[],face:F}:null;return}st={P:Z,face:F,t:0};let se=Z[Z.length-1];Dn.position.set(se[0],se[2]+.02,se[1]),Dn.visible=!0}function Hr(y,I){let F=n.getBoundingClientRect();Ji.setFromCamera(new We((y-F.left)/F.width*2-1,1-(I-F.top)/F.height*2),o);let Y=Ji.intersectObjects(u.filter(Pe=>Pe.visible),!1)[0];if(!Y)return;let Z=Y.face.normal,se=Y.point;if(i.seats.some(Pe=>se.x>Pe.x0-.05&&se.x<Pe.x1+.05&&se.z>Pe.z0-.05&&se.z<Pe.z1+.05&&se.y>Pe.y+.03&&se.y<Pe.y+1.2)){let Pe=xe(se.x,se.z,T.y);if(Pe!==null){Yt=0,Ri(se.x,se.z,null,Pe);return}}if(Z.y>.6){let Pe=xe(se.x,se.z,se.y);if(Pe!==null&&Math.abs(Pe-se.y)<.5){Yt=0,Ri(se.x,se.z,null,se.y);return}}let fe=null,de=1,ue=Ji.ray.origin,Le=Ji.ray.direction;for(let Pe of i.poi){let qe=[Pe.p[0]-ue.x,Pe.p[1]-ue.y,Pe.p[2]-ue.z],At=qe[0]*Le.x+qe[1]*Le.y+qe[2]*Le.z;if(At<.3||At>Y.distance+(Pe.up?4:1.2)||!Pe.up&&Math.abs(Pe.n[1])<.5&&Le.x*Pe.n[0]+Le.z*Pe.n[2]>.05)continue;let bt=Math.sqrt(Math.max(0,qe[0]**2+qe[1]**2+qe[2]**2-At*At)),Gt=Math.hypot(Pe.p[0]-se.x,(Pe.p[1]-se.y)*.8,Pe.p[2]-se.z),ii=Y.object.userData.key.startsWith("img:"),rn=Math.min(bt/(Pe.up?3.2:Math.min(1.5,.75+At*.03)),Gt/(Pe.up?4.8:ii?2.3:1.7));rn<de&&(de=rn,fe=Pe)}fe?nr(fe):(Yt=0,Ri(se.x+Z.x*1.3,se.z+Z.z*1.3))}function nr(y){if(y.gate){ot(y.k,!0),Yt=performance.now()+2e4;let[se,fe,de,ue,Le]=y.to;Ri(se,fe,[de,ue,Le]);return}ot(y.k,!0),Yt=performance.now()+(y.story?2e4:6e3);let I=y.up?5.2:Math.min(3.1,(y.r||3)*.85),F=y.p[0]+y.n[0]*I,Y=y.p[2]+y.n[2]*I,Z=Math.hypot(y.p[0]-T.x,y.p[2]-T.z);y.up||Z<I+.6?st={P:[],face:y.p}:Ri(F,Y,y.p)}let v=y=>Math.atan2(Math.sin(y),Math.cos(y));function D(y){if(!st)return;let I=st.P[0];if(I){let F=I[0]-T.x,Y=I[1]-T.z,Z=Math.hypot(F,Y);if(Z<.06){st.P.shift();return}let se=Math.atan2(-F,-Y),fe=v(se-T.yaw);(!st.free||performance.now()-tt>2500)&&(T.yaw+=Math.sign(fe)*Math.min(Math.abs(fe),Math.min(2.4,Math.abs(fe)*3.2+.05)*y)),st.v=ni(st.v||0,st.free?2.3:2.5*Math.max(.12,Math.cos(Math.min(1.45,Math.abs(fe)))),1-Math.exp(-y*6));let de=Math.min(Z,st.v*y),ue=T.x,Le=T.z;ee(F/Z*de,Y/Z*de);let Pe=Math.hypot(T.x-ue,T.z-Le),qe=T.bob;if(T.bob+=Pe*1.38,Math.floor(qe)!==Math.floor(T.bob)&&rt(),Pe<de*.2){if(st.stuck=(st.stuck||0)+y,st.stuck>.2){let At=st.P[st.P.length-1],bt=(st.re=(st.re||0)+1)<6&&tr(At[0],At[1],At[2]);st.stuck=0,bt?st.P=bt:st.face?st.P=[]:Hn()}}else st.stuck=0;st&&!st.free&&(T.pitch=ni(T.pitch,.06,y*1.5))}else if(st.face){let F=st.face,Y=F[0]-T.x,Z=F[2]-T.z,se=Math.max(.6,Math.hypot(Y,Z)),fe=v(Math.atan2(-Y,-Z)-T.yaw),de=Math.max(-.6,Math.min(1.15,Math.atan2(F[1]-T.eye,se))),ue=1-Math.exp(-y*4);Dn.visible=!1,T.yaw+=fe*ue,T.pitch+=(de-T.pitch)*ue,Math.abs(fe)<.01&&Math.abs(de-T.pitch)<.01&&Hn()}else Hn()}document.querySelectorAll("[data-go]").forEach(y=>y.onclick=()=>{Yt=0,ot(null),z(y.dataset.go),y.blur()}),ce("#menuBtn").onclick=()=>Te(),ce("#sndBtn").onclick=()=>It(),ce("#card").onclick=y=>{if(y.target.closest("#big"))Nn();else{let I=ce("#card").classList;I.contains("mini")?(I.remove("mini"),I.add("open"),Hn()):I.toggle("open"),jo=0,ce("#card").scrollTop=0}},ce("#mapBtn").onclick=()=>ce("#map").hidden=!ce("#map").hidden;let W=0;async function z(y){let I=++W,F=ln[y].see,Y=[y],Z=Ks[y],se=(Le,Pe)=>{ce("#load i").style.width=Le+"%",ce("#load span").textContent=Pe};Hn(),yn=1,G=F,P={lv:Y,p:new V(Z.x,Z.y+1.62,Z.z)},it(Y);let fe=setTimeout(()=>{I===W&&P&&(se(0,Zo[y][0]+" \uBB38\uC744 \uC5EC\uB294 \uC911"),ce("#load").hidden=!1)},120);for(;;)try{await Promise.all(Y.map(Oe));break}catch{if(I!==W||(se(0,navigator.onLine?"\uB2E4\uC2DC \uBC1B\uB294 \uC911\uC785\uB2C8\uB2E4":"\uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911\uC785\uB2C8\uB2E4"),await new Promise(Pe=>setTimeout(Pe,1500)),I!==W))return clearTimeout(fe)}if(I!==W)return clearTimeout(fe);let de=pt(Y[0]);for(let Le of de)Le.st===3&&(Le.st=Le.fail=0);we(de);let ue=de.filter(Le=>ae(Le,P.p)<(ln[y].near||30));window.__need=ue.length+"/"+de.length;for(let Le;(Le=ue.filter(Pe=>Pe.st>=2).length)<ue.length;){let Pe=(Le/ue.length*100).toFixed(0);if(se(Pe,Zo[y][0]+" \uADF8\uB9BC\uC744 \uD3BC\uCE58\uB294 \uC911 "+Pe+"%"),k(4),await new Promise(qe=>setTimeout(qe,30)),I!==W)return clearTimeout(fe)}clearTimeout(fe),ce("#load").hidden=!0,P=null,E=Y,Ie(y,!pe),Ne(),setTimeout(()=>{I===W&&(G=[])},3e3)}let G=[],Se=!1;function Ne(){pe=Se=!0,ce("#title").hidden=!0,ce("#hud").hidden=!1,n.focus({preventScroll:!0}),Xe||Be(),i.files["snd/bgm.mp3"]&&_t.start(le)}function Te(){pe=!1,Hn();for(let y in te)te[y]=0;ce("#title").hidden=!1,ce("#hud").hidden=!0,ce("#title").classList.add("again")}let le=null,ze,He,nt=!0;function Fe(){if(le)return;try{le=new AudioContext}catch{return}ze=le.createGain(),ze.gain.value=nt?.5:0,ze.connect(le.destination),He=le.createConvolver();let y=le.sampleRate*4,I=le.createBuffer(2,y,le.sampleRate);for(let ue=0;ue<2;ue++){let Le=I.getChannelData(ue);for(let Pe=0;Pe<y;Pe++)Le[Pe]=(Math.random()*2-1)*Math.pow(1-Pe/y,3.6)}He.buffer=I;let F=le.createGain();F.gain.value=.5,He.connect(F),F.connect(ze);let Y=le.createBuffer(1,le.sampleRate*6,le.sampleRate),Z=Y.getChannelData(0),se=0;for(let ue=0;ue<Z.length;ue++)se=se*.995+(Math.random()*2-1)*.005,Z[ue]=se*Math.min(1,ue/9e3,(Z.length-ue)/9e3);let fe=le.createBufferSource();fe.buffer=Y,fe.loop=!0;let de=le.createGain();de.gain.value=.55,fe.connect(de),de.connect(ze),fe.start()}function rt(){if(!le||!nt)return;let y=le.currentTime,I=le.sampleRate*.09|0,F=le.createBuffer(1,I,le.sampleRate),Y=F.getChannelData(0);for(let ue=0;ue<I;ue++)Y[ue]=(Math.random()*2-1)*Math.pow(1-ue/I,5);let Z=le.createBufferSource();Z.buffer=F;let se=le.createBiquadFilter();se.type="bandpass",se.frequency.value=260+Math.random()*160,se.Q.value=.8;let fe=le.createGain();fe.gain.value=.3,Z.connect(se),se.connect(fe),fe.connect(ze);let de=le.createGain();de.gain.value=ln[R()].echo??.5,fe.connect(de),de.connect(He),Z.start(y)}function It(){nt=!nt,ce("#sndBtn").textContent=nt?"\uD6A8\uACFC\uC74C \uCF2C":"\uD6A8\uACFC\uC74C \uB054",le?ze.gain.value=nt?.5:0:Fe()}let _t=Nu({btn:ce("#bgm"),load:async()=>(await fetch(e("snd/bgm.mp3"))).arrayBuffer(),label:(y,I)=>{y.setAttribute("aria-label",I?"\uBC30\uACBD\uC74C\uC545 \uB044\uAE30":"\uBC30\uACBD\uC74C\uC545 \uCF1C\uAE30")}});i.files["snd/bgm.mp3"]||(ce("#bgm").style.display="none"),ce("#bgm").onclick=()=>{Fe(),_t.toggle(le),ce("#bgm").blur()};let Et=y=>{Fe(),le&&(le.state!=="running"&&le.resume(),!(y.target.closest&&y.target.closest("#bgm"))&&pe&&i.files["snd/bgm.mp3"]&&!_t.state.len&&_t.start(le))};for(let y of["click","touchend","keydown"])addEventListener(y,Et,{passive:!0});document.addEventListener("visibilitychange",()=>{le&&(document.hidden?le.suspend():le.resume())});let Ot=null,Ue=Iu({cam:o,canvas:n,poi:[...i.poi,...Fu,...zu],me:T,INFO:Zi,cur:()=>Ot,gw:.84,pick:y=>nr(y)});ce("#mkBtn").onclick=()=>{ce("#mkBtn").textContent=Ue.toggle()?"\uD45C\uC2DC \uCF2C":"\uD45C\uC2DC \uB054"};function nn(){if(performance.now()<Yt)return;let y=[-Math.sin(T.yaw)*Math.cos(T.pitch),Math.sin(T.pitch),-Math.cos(T.yaw)*Math.cos(T.pitch)],I=null,F=.62;for(let Y of i.poi){if(wc(Y,T.x,T.z))continue;let Z=[Y.p[0]-T.x,Y.p[1]-T.eye,Y.p[2]-T.z],se=Math.hypot(...Z),fe=Math.hypot(Z[0],Z[2]);if(Math.abs(Z[1])>(Y.up?32:4.5))continue;let de=Y.r||12;if(fe>de||Y.up&&T.pitch<.32||Y.n[1]===0&&Z[0]*Y.n[0]+Z[2]*Y.n[2]>0)continue;let ue=(Z[0]*y[0]+Z[1]*y[1]+Z[2]*y[2])/se,Le=ue-fe/de*.12+(Y.up?.05:0);Le>F&&(F=Le,I=Y)}ot(I&&I.k,!1)}function ot(y,I){if(y===Ot){I&&ce("#card").classList.add("open");return}Ot=y;let F=ce("#card"),Y=Zi[y];if(!Y){F.classList.remove("on","open");return}ce("#card h2").textContent=Y.t,ce("#card .s").textContent=Y.s,ce("#card p").textContent=Y.d,ce("#big").hidden=!Y.img,F.classList.toggle("open",!!I),F.classList.add("on"),F.scrollTop=0}let xt={k:1,x:0,y:0},Zt=ce("#zoom img"),Ci=()=>{Zt.style.transform=`translate(${xt.x}px,${xt.y}px) scale(${xt.k})`};function Nn(){let y=Zi[Ot];if(!(!y||!y.img)){Zt.src=t(y.img),Zt.alt=y.t,ce("#zoom figcaption").textContent=y.t+" \xB7 "+y.s,xt.k=1,xt.x=xt.y=0,Ci(),ce("#zoom").hidden=!1;for(let I in te)te[I]=0}}function ti(){ce("#zoom").hidden=!0}{let y=ce("#zoom"),I=new Map,F=0,Y=1,Z=0;y.addEventListener("pointerdown",fe=>{if(fe.target.id!=="zx"&&(y.setPointerCapture(fe.pointerId),I.set(fe.pointerId,[fe.clientX,fe.clientY]),Z=0,I.size===2)){let[de,ue]=[...I.values()];F=Math.hypot(de[0]-ue[0],de[1]-ue[1]),Y=xt.k}}),y.addEventListener("pointermove",fe=>{let de=I.get(fe.pointerId);if(!de)return;let ue=fe.clientX-de[0],Le=fe.clientY-de[1];if(Z+=Math.abs(ue)+Math.abs(Le),I.set(fe.pointerId,[fe.clientX,fe.clientY]),I.size===1)xt.k>1&&(xt.x+=ue,xt.y+=Le);else{let[Pe,qe]=[...I.values()],At=Math.max(1,Math.min(6,Y*Math.hypot(Pe[0]-qe[0],Pe[1]-qe[1])/F)),bt=(Pe[0]+qe[0])/2-innerWidth/2,Gt=(Pe[1]+qe[1])/2-innerHeight/2;xt.x=bt-(bt-xt.x)*At/xt.k,xt.y=Gt-(Gt-xt.y)*At/xt.k,xt.k=At}xt.k===1&&(xt.x=xt.y=0),Ci()});let se=0;for(let fe of["pointerup","pointercancel"])y.addEventListener(fe,de=>{if(I.delete(de.pointerId),fe==="pointerup"&&Z<8){let ue=performance.now();ue-se<320?(xt.k=xt.k>1?1:2.6,xt.x=xt.y=0,Ci(),se=0):se=ue}});ce("#zx").onclick=ti}let ct=ce("#map canvas"),ut=ct.getContext("2d"),Mn="",Tt=document.createElement("canvas"),kt=$u(),{MX:Un,MZ:Wr}=kt;Tt.width=ct.width=300,Tt.height=ct.height=350;function ju(y){let I=y+(ln[y].floor===null?Math.round(T.y):"");if(I!==Mn){Mn=I;let F=Tt.getContext("2d");F.setTransform(2,0,0,2,0,0),F.clearRect(0,0,150,175),Ju(F,kt)}ut.setTransform(1,0,0,1,0,0),ut.clearRect(0,0,300,350),ut.drawImage(Tt,0,0),ut.setTransform(2,0,0,2,0,0),ut.translate(Un(T.x),Wr(T.z)),ut.rotate(-T.yaw),ut.fillStyle="rgba(255,240,200,.35)",ut.beginPath(),ut.moveTo(0,0),ut.arc(0,0,16,-Math.PI/2-.5,-Math.PI/2+.5),ut.fill(),ut.fillStyle="#fff",ut.beginPath(),ut.moveTo(0,-5),ut.lineTo(3.6,4),ut.lineTo(-3.6,4),ut.fill()}let jo=0;function Qu(y){let I=ce("#card").classList,F=Math.hypot(T.v,T.sv)>.35,Y=st&&st.P.length;F||Y?(jo=y+500,I.add("mini"),(F||!st.face)&&I.remove("open")):y>jo&&(I.remove("mini"),I.contains("open")&&(Yt=Math.max(Yt,y+400)))}let Rc="",Cc=performance.now(),ir=0,sr=0,ni=(y,I,F)=>y+(I-y)*F;function Pc(y){let I=1-Math.exp(-y*9),F=te.run?5.2:2.5,Y=((te.f?1:0)-(te.b?.8:0)-ds.y)*F,Z=((te.sr?1:0)-(te.sl?1:0)+ds.x)*F*.7,se=((te.l?1:0)-(te.r?1:0))*1.45;(Y||Z||se)&&Hn(),D(y),T.v=ni(T.v,Y,I),T.sv=ni(T.sv,Z,I),T.w=ni(T.w,se,1-Math.exp(-y*11)),T.yaw+=T.w*y,T.pitch=Math.max(-1.2,Math.min(1.45,T.pitch+((te.pu?1:0)-(te.pd?1:0))*y*.9)),!te.pu&&!te.pd&&!be&&!st&&Math.abs(T.v)>1&&T.pitch>.5&&(T.pitch=ni(T.pitch,.12,y*1.2));let fe=Math.sin(T.yaw),de=Math.cos(T.yaw),ue=(-fe*T.v+de*T.sv)*y,Le=(-de*T.v-fe*T.sv)*y,Pe=T.x,qe=T.z;Math.hypot(ue,Le)>1e-5&&ee(ue,Le);let At=Math.hypot(T.x-Pe,T.z-qe),bt=T.bob;T.bob+=At*1.38,Math.floor(bt)!==Math.floor(T.bob)&&rt(),T.eye=ni(T.eye,T.y+1.62,1-Math.exp(-y*11))}function Xr(y){let I=performance.now(),F=Math.min(.12,(I-Cc)/1e3);Cc=I,y&&(F=0),l.uTime.value=I/1e3%1e3;let Y=R();pe&&ce("#zoom").hidden?Pc(F):Se||(T.yaw=Math.sin(I/9e3)*.16),ve?(Q-=F*2.6,(Q<=0||y)&&Ie(ve,!0)):Q=y?1:Math.min(1,Q+F*1.4);let Z=R();Z!==Rc&&(Rc=Z,document.querySelectorAll("#hud [data-go]").forEach(ue=>ue.setAttribute("aria-pressed",ue.dataset.go===Z)));let se=ln[Z].see;if(k(1),P||(E=[Z]),sr%30===0&&!P){let ue=[...new Set([...Ru(Z,T),...G])];lt(ue).catch(()=>{}),St(ue,I);for(let Le of se)if(De(Le)&&!Ke[Le]){Jt(Le);break}}tn(se.filter(ue=>_e[ue])),Nt.visible=!!qt.shaftOn?.(Z,T),K=y?ln[Z].expo:ni(K,ln[Z].expo,1-Math.exp(-F*1.6)),Me.uniforms.uEx.value=K,Me.uniforms.uT.value=I%977/977,Me.uniforms.uFade.value=Math.max(0,Q)*(Se||pe?1:.8),l.uHz.value=ln[Z].haze[0],l.uHaze.value.setRGB(...ln[Z].haze[1]);let fe=T.bob*Math.PI;o.position.set(T.x+Math.cos(fe)*.012*Math.min(1,Math.abs(T.v)),T.eye+Math.abs(Math.sin(fe))*.028*Math.min(1,Math.abs(T.v)),T.z),o.rotation.set(T.pitch,T.yaw,0),(!ce("#zoom").hidden||T.v>.5||st&&st.P.length)&&(yn=ni(yn,1,1-Math.exp(-F*4))),Math.abs(ke-yn)>.001&&(ke=ni(ke,yn,1-Math.exp(-F*12)),o.fov=Ft/ke,o.updateProjectionMatrix()),Dn.visible&&Dn.scale.setScalar(1+.12*Math.sin(I/180)),o.updateMatrixWorld(),l.uEye.value.copy(o.position);let de=ln[Z].floor;de!==null&&Math.abs(T.y-de)<.05?xn(de):(l.uReflOn.value=0,l.uReflY.value=-99),!ce("#map").hidden&&pe&&ju(Z),pe&&(ef(),Qu(I)),pe&&sr%6===0&&nn(),pe&&Ue.draw(),sr++,vt.render(F),y||(ir=ir*.97+Math.min(200,I-(Xr.p||I))*.03,Xr.p=I,sr>240&&sr%90===0&&ir>38&&pe&&ce("#load").hidden&&!d.length&&document.visibilityState==="visible"&&(document.documentElement.classList.contains("plain")?$e?r>Math.min(devicePixelRatio,1.5)&&(r-=.25,S()):($e=!0,S()):document.documentElement.classList.add("plain"),ir=20))}let e1=Ku({hud:ce("#hud"),map:ce("#map"),me:T,stop:()=>{Hn();for(let y in te)te[y]=0},jump:y=>{if(Yt=0,ot(null),typeof y=="string")return z(y);let{k:I,...F}=y;Ie(F),I&&setTimeout(()=>{ot(I),Yt=performance.now()+6e3},900)}}),ef=Ou({me:T,NAME:Zo,zone:R,show:ot,hold:y=>{Yt=performance.now()+y},pinned:()=>Yt,busy:()=>!pe||!ce("#guide").hidden||performance.now()<Yt,compact:!0});window.__t={bgm:_t,tap:Hr,walkTo:Ri,route:tr,enter:z,size:S,get pr(){return r},get auto(){return st},get slow(){return ir},ASTC:_,TEX:b,prog:Ve,full:De,mem:()=>{let y={};for(let I of Mc)y[I]=+(pt(I).reduce((F,Y)=>F+Y.bytes,0)/1e6).toFixed(1);return y.all=+(Object.values(b).reduce((I,F)=>I+F.bytes,0)/1e6).toFixed(1),y.raw=Object.values(b).filter(I=>I.map&&!I.map.isCompressedTexture).map(I=>I.k),y},me:T,go:Ie,frame:Xr,begin:Ne,keys:te,tick:Pc,free:ye,step:ee,zone:R,scn:i,START:Ks,look:nn,openZoom:Nn,get cur(){return Ot}};let Ic=()=>{Xr(),requestAnimationFrame(Ic)};g||(ce("#map").hidden=!1),"serviceWorker"in navigator&&isSecureContext&&(navigator.serviceWorker.register("sw.js").catch(()=>{}),(async()=>{let y=["./","data/meta.json","manifest.webmanifest","icon-180.png","icon-192.png"],I=/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(navigator.userAgent),F=[...new Set([...Object.keys(i.files).map(Ge=>e(Ge)),...[...document.querySelectorAll("script[src]")].map(Ge=>Ge.src)].map(Ge=>new URL(Ge,location.href).href))],Y=new Set(F),Z=await caches.open(qt.id);for(let Ge of await Z.keys())/\?[0-9a-f]{8}$/.test(Ge.url)&&!Y.has(Ge.url)&&Z.delete(Ge);let se=async()=>new Set((await Z.keys()).map(Ge=>Ge.url)),fe=async()=>{let Ge=await se();return F.every(Ht=>Ge.has(Ht))&&y.every(Ht=>Ge.has(new URL(Ht,location.href).href))},de=ce("#offBtn"),ue=ce("#save"),Le=Ge=>{ce("#offMsg").textContent=Ge,ce("#saveMsg").textContent=Ge},Pe="\uC57D "+i.mb+"MB",qe=await fe()?"done":bn()&&localStorage.getItem(qt.id+":nosave")?"paused":"idle",At=!1,bt=!1,Gt=()=>{let Ge=bn(),Ht=!!window.__inst,Sn=!Ge&&(mi||I);de.hidden=qe==="done"&&(Ge||!(Ht||Sn)),ue.hidden=!(qe==="run"||qe==="paused"||qe==="bad"),ce("#saveBtn").textContent=de.textContent=qe==="run"?"\uBA48\uCD94\uAE30":"\uC774\uC5B4\uC11C \uC800\uC7A5",qe!=="run"&&(qe==="done"?(Le(Ge||!Sn?"\uC804\uCCB4\uAC00 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4 \uC778\uD130\uB137 \uC5C6\uC774\uB3C4 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.":"\uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00\uD558\uBA74 \uC571\uCC98\uB7FC \uC5F4\uB9BD\uB2C8\uB2E4."),de.textContent="\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uAE30"):qe==="bad"?Le("\uB2E4 \uBC1B\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uBC1B\uC740 \uB370\uAE4C\uC9C0\uB294 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4."):qe==="paused"?Le(bt?"\uC9C0\uAE08\uC740 \uD734\uB300\uD3F0 \uB370\uC774\uD130\uB77C \uC804\uCCB4 \uC800\uC7A5("+Pe+")\uC744 \uBBF8\uB8E8\uC5C8\uC2B5\uB2C8\uB2E4.":"\uC804\uCCB4 \uC800\uC7A5\uC744 \uBA48\uCD94\uC5C8\uC2B5\uB2C8\uB2E4. "+Pe+", \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uAD8C\uD569\uB2C8\uB2E4."):Sn?(de.textContent="\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uAE30",Le("\uD648 \uD654\uBA74\uC5D0\uC11C \uCC98\uC74C \uC5F4\uBA74 \uC804\uCCB4("+Pe+")\uAC00 \uC800\uC808\uB85C \uC800\uC7A5\uB429\uB2C8\uB2E4. \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uAD8C\uD569\uB2C8\uB2E4.")):(de.textContent=Ht&&!Ge?"\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uACE0 \uC804\uCCB4 \uC800\uC7A5":"\uC778\uD130\uB137 \uC5C6\uC774 \uBCF4\uB3C4\uB85D \uC804\uCCB4 \uC800\uC7A5",Le(Pe+", \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uAD8C\uD569\uB2C8\uB2E4.")))},ii=async()=>{if(qe==="run"||qe==="done")return;qe="run",At=bt=!1,localStorage.removeItem(qt.id+":nosave"),Le("\uC804\uCCB4\uB97C \uC800\uC7A5\uD558\uB294 \uC911 0%"),Gt(),navigator.storage?.persist?.().catch(()=>{});let Ge=0;await Promise.all(y.map(async jt=>{try{let Fn=await fetch(jt,{cache:"reload"});if(!Fn.ok)throw 0;await Z.put(jt,Fn)}catch{Ge++}}));let Ht=await se(),Sn=F.filter(jt=>!Ht.has(jt)),qr=async()=>{let jt=await se();qe==="run"&&!At&&Le("\uC804\uCCB4\uB97C \uC800\uC7A5\uD558\uB294 \uC911 "+Math.floor(F.filter(Fn=>jt.has(Fn)).length/F.length*100)+"% \xB7 \uB05D\uB0A0 \uB54C\uAE4C\uC9C0 \uCF1C \uB450\uC138\uC694")},Qo=setInterval(qr,700);qr(),await Promise.all([0,1,2,3].map(async()=>{for(;Sn.length&&!At&&Ge<8;){for(;J()&&!At;)await new Promise(Fn=>setTimeout(Fn,250));if(At)break;let jt=Sn.shift();if(!jt)break;try{if(await Z.match(jt))continue;let Fn=await fetch(jt);if(!Fn.ok)throw 0;await Z.put(jt,Fn)}catch{Ge++}}})),clearInterval(Qo),qe=await fe()?"done":At?"paused":"bad",qe==="done"&&localStorage.setItem(qt.id+":saved","1"),Gt()},rn=()=>{At=!0,localStorage.setItem(qt.id+":nosave","1")},Pi=async()=>{let Ge=window.__inst;window.__inst=null,Ge.prompt(),await Ge.userChoice.catch(()=>{}),Gt()};ce("#saveBtn").onclick=()=>qe==="run"?rn():ii(),de.onclick=()=>{if(qe==="run")return rn();if(!bn()&&(mi||I)&&qe!=="paused"&&qe!=="bad")return ht();window.__inst&&Pi(),ii()};let ht=()=>{ce("#info").hidden=!0,ce("#fsAgain").hidden=!0,ce("#fsT").textContent="\uD648 \uD654\uBA74\uC5D0 \uC124\uCE58\uD558\uAE30";let Ge=ce("#fsHelp ol");Ge.hidden=I,ce("#fsMore").hidden=I,ce("#fsWhy").textContent=I?"\uC9C0\uAE08\uC740 \uB2E4\uB978 \uC571 \uC548\uC5D0\uC11C \uC5F4\uB824 \uC788\uC5B4 \uC124\uCE58\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD654\uBA74\uC758 \uBA54\uB274\uC5D0\uC11C \u300C\uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800\uB85C \uC5F4\uAE30\u300D\uB97C \uACE8\uB77C "+(mi?"\uC0AC\uD30C\uB9AC":"\uD06C\uB86C")+"\uC5D0\uC11C \uC5F0 \uB2E4\uC74C, \uB2E4\uC2DC \uC774 \uB2E8\uCD94\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694.":(Ye?"\uC544\uC774\uD328\uB4DC":"\uC544\uC774\uD3F0")+"\uC5D0\uC11C\uB294 \uC544\uB798 \uC21C\uC11C\uB300\uB85C \uC9C1\uC811 \uCD94\uAC00\uD574 \uC8FC\uC154\uC57C \uD569\uB2C8\uB2E4.",ce("#fsMore").textContent="\uCC98\uC74C \uC5F4\uBA74 \uC804\uCCB4("+Pe+")\uAC00 \uC800\uC808\uB85C \uC800\uC7A5\uB418\uACE0, \uADF8 \uB4A4\uB85C\uB294 \uC778\uD130\uB137 \uC5C6\uC774\uB3C4 \uC5F4\uB9BD\uB2C8\uB2E4. \uC640\uC774\uD30C\uC774\uC5D0\uC11C \uC5EC\uC2DC\uAE30\uB97C \uAD8C\uD569\uB2C8\uB2E4.",ce("#fsHelp").hidden=!1,ce("#fsHelp").scrollTop=0},Ye=!/iPhone|iPod/.test(navigator.userAgent),Mt=()=>{if(!(qe==="done"||qe==="run"||!navigator.onLine||localStorage.getItem(qt.id+":nosave")||!(bn()||localStorage.getItem(qt.id+":saved")))){if(navigator.connection?.type==="cellular"){qe="paused",bt=!0,Gt();return}ii()}};addEventListener("caninstall",Gt),addEventListener("appinstalled",()=>{window.__inst=null,Gt()}),addEventListener("online",Mt),document.addEventListener("visibilitychange",()=>{!document.hidden&&qe==="bad"&&Mt()}),Gt(),Mt(),window.__save={get state(){return qe},all:F,paint:Gt}})().catch(y=>console.warn(y))),ce("#title").classList.add("ready"),gi(),Jo(""),Ic()})().catch(i=>{console.error(i),Jo(navigator.onLine?"\uC2DC\uC791\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4: "+i.message:"\uC778\uD130\uB137\uC5D0 \uC5F0\uACB0\uB418\uC5B4 \uC788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uCC98\uC74C \uD55C \uBC88\uC740 \uC5F0\uACB0\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
