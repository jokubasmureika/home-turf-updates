import{a as Xw,b as Yw}from"./chunk-K5UOT2TQ.js";import{a as ct,b as Re,c as Ru,d as p}from"./chunk-X3MNVSOY.js";var gv=ct((m5,hv)=>{p();hv.exports=Ge;var vr=null;try{vr=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function Ge(r,e,t){this.low=r|0,this.high=e|0,this.unsigned=!!t}Ge.prototype.__isLong__;Object.defineProperty(Ge.prototype,"__isLong__",{value:!0});function rr(r){return(r&&r.__isLong__)===!0}Ge.isLong=rr;var av={},iv={};function ks(r,e){var t,n,o;return e?(r>>>=0,(o=0<=r&&r<256)&&(n=iv[r],n)?n:(t=ze(r,(r|0)<0?-1:0,!0),o&&(iv[r]=t),t)):(r|=0,(o=-128<=r&&r<128)&&(n=av[r],n)?n:(t=ze(r,r<0?-1:0,!1),o&&(av[r]=t),t))}Ge.fromInt=ks;function Sr(r,e){if(isNaN(r))return e?_s:Ir;if(e){if(r<0)return _s;if(r>=cv)return dv}else{if(r<=-lv)return tr;if(r+1>=lv)return fv}return r<0?Sr(-r,e).neg():ze(r%Ti|0,r/Ti|0,e)}Ge.fromNumber=Sr;function ze(r,e,t){return new Ge(r,e,t)}Ge.fromBits=ze;var Zp=Math.pow;function Mx(r,e,t){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return Ir;if(typeof e=="number"?(t=e,e=!1):e=!!e,t=t||10,t<2||36<t)throw RangeError("radix");var n;if((n=r.indexOf("-"))>0)throw Error("interior hyphen");if(n===0)return Mx(r.substring(1),e,t).neg();for(var o=Sr(Zp(t,8)),s=Ir,a=0;a<r.length;a+=8){var u=Math.min(8,r.length-a),l=parseInt(r.substring(a,a+u),t);if(u<8){var i=Sr(Zp(t,u));s=s.mul(i).add(Sr(l))}else s=s.mul(o),s=s.add(Sr(l))}return s.unsigned=e,s}Ge.fromString=Mx;function Ar(r,e){return typeof r=="number"?Sr(r,e):typeof r=="string"?Mx(r,e):ze(r.low,r.high,typeof e=="boolean"?e:r.unsigned)}Ge.fromValue=Ar;var uv=65536,fO=1<<24,Ti=uv*uv,cv=Ti*Ti,lv=cv/2,pv=ks(fO),Ir=ks(0);Ge.ZERO=Ir;var _s=ks(0,!0);Ge.UZERO=_s;var Ni=ks(1);Ge.ONE=Ni;var mv=ks(1,!0);Ge.UONE=mv;var Px=ks(-1);Ge.NEG_ONE=Px;var fv=ze(-1,2147483647,!1);Ge.MAX_VALUE=fv;var dv=ze(-1,-1,!0);Ge.MAX_UNSIGNED_VALUE=dv;var tr=ze(0,-2147483648,!1);Ge.MIN_VALUE=tr;var K=Ge.prototype;K.toInt=function(){return this.unsigned?this.low>>>0:this.low};K.toNumber=function(){return this.unsigned?(this.high>>>0)*Ti+(this.low>>>0):this.high*Ti+(this.low>>>0)};K.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(tr)){var t=Sr(e),n=this.div(t),o=n.mul(t).sub(this);return n.toString(e)+o.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var s=Sr(Zp(e,6),this.unsigned),a=this,u="";;){var l=a.div(s),i=a.sub(l.mul(s)).toInt()>>>0,c=i.toString(e);if(a=l,a.isZero())return c+u;for(;c.length<6;)c="0"+c;u=""+c+u}};K.getHighBits=function(){return this.high};K.getHighBitsUnsigned=function(){return this.high>>>0};K.getLowBits=function(){return this.low};K.getLowBitsUnsigned=function(){return this.low>>>0};K.getNumBitsAbs=function(){if(this.isNegative())return this.eq(tr)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&(e&1<<t)==0;t--);return this.high!=0?t+33:t+1};K.isZero=function(){return this.high===0&&this.low===0};K.eqz=K.isZero;K.isNegative=function(){return!this.unsigned&&this.high<0};K.isPositive=function(){return this.unsigned||this.high>=0};K.isOdd=function(){return(this.low&1)===1};K.isEven=function(){return(this.low&1)===0};K.equals=function(e){return rr(e)||(e=Ar(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low};K.eq=K.equals;K.notEquals=function(e){return!this.eq(e)};K.neq=K.notEquals;K.ne=K.notEquals;K.lessThan=function(e){return this.comp(e)<0};K.lt=K.lessThan;K.lessThanOrEqual=function(e){return this.comp(e)<=0};K.lte=K.lessThanOrEqual;K.le=K.lessThanOrEqual;K.greaterThan=function(e){return this.comp(e)>0};K.gt=K.greaterThan;K.greaterThanOrEqual=function(e){return this.comp(e)>=0};K.gte=K.greaterThanOrEqual;K.ge=K.greaterThanOrEqual;K.compare=function(e){if(rr(e)||(e=Ar(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1};K.comp=K.compare;K.negate=function(){return!this.unsigned&&this.eq(tr)?tr:this.not().add(Ni)};K.neg=K.negate;K.add=function(e){rr(e)||(e=Ar(e));var t=this.high>>>16,n=this.high&65535,o=this.low>>>16,s=this.low&65535,a=e.high>>>16,u=e.high&65535,l=e.low>>>16,i=e.low&65535,c=0,m=0,f=0,d=0;return d+=s+i,f+=d>>>16,d&=65535,f+=o+l,m+=f>>>16,f&=65535,m+=n+u,c+=m>>>16,m&=65535,c+=t+a,c&=65535,ze(f<<16|d,c<<16|m,this.unsigned)};K.subtract=function(e){return rr(e)||(e=Ar(e)),this.add(e.neg())};K.sub=K.subtract;K.multiply=function(e){if(this.isZero())return Ir;if(rr(e)||(e=Ar(e)),vr){var t=vr.mul(this.low,this.high,e.low,e.high);return ze(t,vr.get_high(),this.unsigned)}if(e.isZero())return Ir;if(this.eq(tr))return e.isOdd()?tr:Ir;if(e.eq(tr))return this.isOdd()?tr:Ir;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(pv)&&e.lt(pv))return Sr(this.toNumber()*e.toNumber(),this.unsigned);var n=this.high>>>16,o=this.high&65535,s=this.low>>>16,a=this.low&65535,u=e.high>>>16,l=e.high&65535,i=e.low>>>16,c=e.low&65535,m=0,f=0,d=0,g=0;return g+=a*c,d+=g>>>16,g&=65535,d+=s*c,f+=d>>>16,d&=65535,d+=a*i,f+=d>>>16,d&=65535,f+=o*c,m+=f>>>16,f&=65535,f+=s*i,m+=f>>>16,f&=65535,f+=a*l,m+=f>>>16,f&=65535,m+=n*c+o*i+s*l+a*u,m&=65535,ze(d<<16|g,m<<16|f,this.unsigned)};K.mul=K.multiply;K.divide=function(e){if(rr(e)||(e=Ar(e)),e.isZero())throw Error("division by zero");if(vr){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?vr.div_u:vr.div_s)(this.low,this.high,e.low,e.high);return ze(t,vr.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?_s:Ir;var n,o,s;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return _s;if(e.gt(this.shru(1)))return mv;s=_s}else{if(this.eq(tr)){if(e.eq(Ni)||e.eq(Px))return tr;if(e.eq(tr))return Ni;var a=this.shr(1);return n=a.div(e).shl(1),n.eq(Ir)?e.isNegative()?Ni:Px:(o=this.sub(e.mul(n)),s=n.add(o.div(e)),s)}else if(e.eq(tr))return this.unsigned?_s:Ir;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();s=Ir}for(o=this;o.gte(e);){n=Math.max(1,Math.floor(o.toNumber()/e.toNumber()));for(var u=Math.ceil(Math.log(n)/Math.LN2),l=u<=48?1:Zp(2,u-48),i=Sr(n),c=i.mul(e);c.isNegative()||c.gt(o);)n-=l,i=Sr(n,this.unsigned),c=i.mul(e);i.isZero()&&(i=Ni),s=s.add(i),o=o.sub(c)}return s};K.div=K.divide;K.modulo=function(e){if(rr(e)||(e=Ar(e)),vr){var t=(this.unsigned?vr.rem_u:vr.rem_s)(this.low,this.high,e.low,e.high);return ze(t,vr.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))};K.mod=K.modulo;K.rem=K.modulo;K.not=function(){return ze(~this.low,~this.high,this.unsigned)};K.and=function(e){return rr(e)||(e=Ar(e)),ze(this.low&e.low,this.high&e.high,this.unsigned)};K.or=function(e){return rr(e)||(e=Ar(e)),ze(this.low|e.low,this.high|e.high,this.unsigned)};K.xor=function(e){return rr(e)||(e=Ar(e)),ze(this.low^e.low,this.high^e.high,this.unsigned)};K.shiftLeft=function(e){return rr(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?ze(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):ze(0,this.low<<e-32,this.unsigned)};K.shl=K.shiftLeft;K.shiftRight=function(e){return rr(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?ze(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):ze(this.high>>e-32,this.high>=0?0:-1,this.unsigned)};K.shr=K.shiftRight;K.shiftRightUnsigned=function(e){if(rr(e)&&(e=e.toInt()),e&=63,e===0)return this;var t=this.high;if(e<32){var n=this.low;return ze(n>>>e|t<<32-e,t>>>e,this.unsigned)}else return e===32?ze(t,0,this.unsigned):ze(t>>>e-32,0,this.unsigned)};K.shru=K.shiftRightUnsigned;K.shr_u=K.shiftRightUnsigned;K.toSigned=function(){return this.unsigned?ze(this.low,this.high,!1):this};K.toUnsigned=function(){return this.unsigned?this:ze(this.low,this.high,!0)};K.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()};K.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]};K.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]};Ge.fromBytes=function(e,t,n){return n?Ge.fromBytesLE(e,t):Ge.fromBytesBE(e,t)};Ge.fromBytesLE=function(e,t){return new Ge(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)};Ge.fromBytesBE=function(e,t){return new Ge(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)}});var s0=ct(()=>{p()});var a0=ct(()=>{p()});var OS=ct((FS,my)=>{p();(function(r,e,t){function n(u){var l=this,i=a();l.next=function(){var c=2091639*l.s0+l.c*23283064365386963e-26;return l.s0=l.s1,l.s1=l.s2,l.s2=c-(l.c=c|0)},l.c=1,l.s0=i(" "),l.s1=i(" "),l.s2=i(" "),l.s0-=i(u),l.s0<0&&(l.s0+=1),l.s1-=i(u),l.s1<0&&(l.s1+=1),l.s2-=i(u),l.s2<0&&(l.s2+=1),i=null}function o(u,l){return l.c=u.c,l.s0=u.s0,l.s1=u.s1,l.s2=u.s2,l}function s(u,l){var i=new n(u),c=l&&l.state,m=i.next;return m.int32=function(){return i.next()*4294967296|0},m.double=function(){return m()+(m()*2097152|0)*11102230246251565e-32},m.quick=m,c&&(typeof c=="object"&&o(c,i),m.state=function(){return o(i,{})}),m}function a(){var u=4022871197,l=function(i){i=String(i);for(var c=0;c<i.length;c++){u+=i.charCodeAt(c);var m=.02519603282416938*u;u=m>>>0,m-=u,m*=u,u=m>>>0,m-=u,u+=m*4294967296}return(u>>>0)*23283064365386963e-26};return l}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.alea=s})(FS,typeof my=="object"&&my,typeof define=="function"&&define)});var MS=ct((PS,fy)=>{p();(function(r,e,t){function n(a){var u=this,l="";u.x=0,u.y=0,u.z=0,u.w=0,u.next=function(){var c=u.x^u.x<<11;return u.x=u.y,u.y=u.z,u.z=u.w,u.w^=u.w>>>19^c^c>>>8},a===(a|0)?u.x=a:l+=a;for(var i=0;i<l.length+64;i++)u.x^=l.charCodeAt(i)|0,u.next()}function o(a,u){return u.x=a.x,u.y=a.y,u.z=a.z,u.w=a.w,u}function s(a,u){var l=new n(a),i=u&&u.state,c=function(){return(l.next()>>>0)/4294967296};return c.double=function(){do var m=l.next()>>>11,f=(l.next()>>>0)/4294967296,d=(m+f)/(1<<21);while(d===0);return d},c.int32=l.next,c.quick=c,i&&(typeof i=="object"&&o(i,l),c.state=function(){return o(l,{})}),c}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.xor128=s})(PS,typeof fy=="object"&&fy,typeof define=="function"&&define)});var BS=ct((LS,dy)=>{p();(function(r,e,t){function n(a){var u=this,l="";u.next=function(){var c=u.x^u.x>>>2;return u.x=u.y,u.y=u.z,u.z=u.w,u.w=u.v,(u.d=u.d+362437|0)+(u.v=u.v^u.v<<4^(c^c<<1))|0},u.x=0,u.y=0,u.z=0,u.w=0,u.v=0,a===(a|0)?u.x=a:l+=a;for(var i=0;i<l.length+64;i++)u.x^=l.charCodeAt(i)|0,i==l.length&&(u.d=u.x<<10^u.x>>>4),u.next()}function o(a,u){return u.x=a.x,u.y=a.y,u.z=a.z,u.w=a.w,u.v=a.v,u.d=a.d,u}function s(a,u){var l=new n(a),i=u&&u.state,c=function(){return(l.next()>>>0)/4294967296};return c.double=function(){do var m=l.next()>>>11,f=(l.next()>>>0)/4294967296,d=(m+f)/(1<<21);while(d===0);return d},c.int32=l.next,c.quick=c,i&&(typeof i=="object"&&o(i,l),c.state=function(){return o(l,{})}),c}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.xorwow=s})(LS,typeof dy=="object"&&dy,typeof define=="function"&&define)});var US=ct((VS,hy)=>{p();(function(r,e,t){function n(a){var u=this;u.next=function(){var i=u.x,c=u.i,m,f,d;return m=i[c],m^=m>>>7,f=m^m<<24,m=i[c+1&7],f^=m^m>>>10,m=i[c+3&7],f^=m^m>>>3,m=i[c+4&7],f^=m^m<<7,m=i[c+7&7],m=m^m<<13,f^=m^m<<9,i[c]=f,u.i=c+1&7,f};function l(i,c){var m,f,d=[];if(c===(c|0))f=d[0]=c;else for(c=""+c,m=0;m<c.length;++m)d[m&7]=d[m&7]<<15^c.charCodeAt(m)+d[m+1&7]<<13;for(;d.length<8;)d.push(0);for(m=0;m<8&&d[m]===0;++m);for(m==8?f=d[7]=-1:f=d[m],i.x=d,i.i=0,m=256;m>0;--m)i.next()}l(u,a)}function o(a,u){return u.x=a.x.slice(),u.i=a.i,u}function s(a,u){a==null&&(a=+new Date);var l=new n(a),i=u&&u.state,c=function(){return(l.next()>>>0)/4294967296};return c.double=function(){do var m=l.next()>>>11,f=(l.next()>>>0)/4294967296,d=(m+f)/(1<<21);while(d===0);return d},c.int32=l.next,c.quick=c,i&&(i.x&&o(i,l),c.state=function(){return o(l,{})}),c}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.xorshift7=s})(VS,typeof hy=="object"&&hy,typeof define=="function"&&define)});var GS=ct((WS,gy)=>{p();(function(r,e,t){function n(a){var u=this;u.next=function(){var i=u.w,c=u.X,m=u.i,f,d;return u.w=i=i+1640531527|0,d=c[m+34&127],f=c[m=m+1&127],d^=d<<13,f^=f<<17,d^=d>>>15,f^=f>>>12,d=c[m]=d^f,u.i=m,d+(i^i>>>16)|0};function l(i,c){var m,f,d,g,y,x=[],b=128;for(c===(c|0)?(f=c,c=null):(c=c+"\0",f=0,b=Math.max(b,c.length)),d=0,g=-32;g<b;++g)c&&(f^=c.charCodeAt((g+32)%c.length)),g===0&&(y=f),f^=f<<10,f^=f>>>15,f^=f<<4,f^=f>>>13,g>=0&&(y=y+1640531527|0,m=x[g&127]^=f+y,d=m==0?d+1:0);for(d>=128&&(x[(c&&c.length||0)&127]=-1),d=127,g=512;g>0;--g)f=x[d+34&127],m=x[d=d+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,x[d]=f^m;i.w=y,i.X=x,i.i=d}l(u,a)}function o(a,u){return u.i=a.i,u.w=a.w,u.X=a.X.slice(),u}function s(a,u){a==null&&(a=+new Date);var l=new n(a),i=u&&u.state,c=function(){return(l.next()>>>0)/4294967296};return c.double=function(){do var m=l.next()>>>11,f=(l.next()>>>0)/4294967296,d=(m+f)/(1<<21);while(d===0);return d},c.int32=l.next,c.quick=c,i&&(i.X&&o(i,l),c.state=function(){return o(l,{})}),c}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.xor4096=s})(WS,typeof gy=="object"&&gy,typeof define=="function"&&define)});var HS=ct((zS,xy)=>{p();(function(r,e,t){function n(a){var u=this,l="";u.next=function(){var c=u.b,m=u.c,f=u.d,d=u.a;return c=c<<25^c>>>7^m,m=m-f|0,f=f<<24^f>>>8^d,d=d-c|0,u.b=c=c<<20^c>>>12^m,u.c=m=m-f|0,u.d=f<<16^m>>>16^d,u.a=d-c|0},u.a=0,u.b=0,u.c=-1640531527,u.d=1367130551,a===Math.floor(a)?(u.a=a/4294967296|0,u.b=a|0):l+=a;for(var i=0;i<l.length+20;i++)u.b^=l.charCodeAt(i)|0,u.next()}function o(a,u){return u.a=a.a,u.b=a.b,u.c=a.c,u.d=a.d,u}function s(a,u){var l=new n(a),i=u&&u.state,c=function(){return(l.next()>>>0)/4294967296};return c.double=function(){do var m=l.next()>>>11,f=(l.next()>>>0)/4294967296,d=(m+f)/(1<<21);while(d===0);return d},c.int32=l.next,c.quick=c,i&&(typeof i=="object"&&o(i,l),c.state=function(){return o(l,{})}),c}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.tychei=s})(zS,typeof xy=="object"&&xy,typeof define=="function"&&define)});var qS=ct(()=>{p()});var jS=ct((KS,Wc)=>{p();(function(r,e,t){var n=256,o=6,s=52,a="random",u=t.pow(n,o),l=t.pow(2,s),i=l*2,c=n-1,m;function f(N,k,$){var D=[];k=k==!0?{entropy:!0}:k||{};var O=x(y(k.entropy?[N,I(e)]:N??b(),3),D),P=new d(D),F=function(){for(var M=P.g(o),U=u,H=0;M<l;)M=(M+H)*n,U*=n,H=P.g(1);for(;M>=i;)M/=2,U/=2,H>>>=1;return(M+H)/U};return F.int32=function(){return P.g(4)|0},F.quick=function(){return P.g(4)/4294967296},F.double=F,x(I(P.S),e),(k.pass||$||function(M,U,H,X){return X&&(X.S&&g(X,P),M.state=function(){return g(P,{})}),H?(t[a]=M,U):M})(F,O,"global"in k?k.global:this==t,k.state)}function d(N){var k,$=N.length,D=this,O=0,P=D.i=D.j=0,F=D.S=[];for($||(N=[$++]);O<n;)F[O]=O++;for(O=0;O<n;O++)F[O]=F[P=c&P+N[O%$]+(k=F[O])],F[P]=k;(D.g=function(M){for(var U,H=0,X=D.i,ae=D.j,pe=D.S;M--;)U=pe[X=c&X+1],H=H*n+pe[c&(pe[X]=pe[ae=c&ae+U])+(pe[ae]=U)];return D.i=X,D.j=ae,H})(n)}function g(N,k){return k.i=N.i,k.j=N.j,k.S=N.S.slice(),k}function y(N,k){var $=[],D=typeof N,O;if(k&&D=="object")for(O in N)try{$.push(y(N[O],k-1))}catch{}return $.length?$:D=="string"?N:N+"\0"}function x(N,k){for(var $=N+"",D,O=0;O<$.length;)k[c&O]=c&(D^=k[c&O]*19)+$.charCodeAt(O++);return I(k)}function b(){try{var N;return m&&(N=m.randomBytes)?N=N(n):(N=new Uint8Array(n),(r.crypto||r.msCrypto).getRandomValues(N)),I(N)}catch{var k=r.navigator,$=k&&k.plugins;return[+new Date,r,$,r.screen,I(e)]}}function I(N){return String.fromCharCode.apply(0,N)}if(x(t.random(),e),typeof Wc=="object"&&Wc.exports){Wc.exports=f;try{m=qS()}catch{}}else typeof define=="function"&&define.amd?define(function(){return f}):t["seed"+a]=f})(typeof self<"u"?self:KS,[],Math)});var YS=ct((nme,XS)=>{p();var L3=OS(),B3=MS(),V3=BS(),U3=US(),W3=GS(),G3=HS(),Ws=jS();Ws.alea=L3;Ws.xor128=B3;Ws.xorwow=V3;Ws.xorshift7=U3;Ws.xor4096=W3;Ws.tychei=G3;XS.exports=Ws});var yw=ct(()=>{p()});var bw=ct(()=>{p()});var XD=ct(()=>{p()});var YD=ct(()=>{p()});var QD=ct(()=>{p()});var ZD=ct((Od,vw)=>{p();var ww=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),(function(e){e=e||{};function t(){return Fe.buffer!=Nt&&Tt(Fe.buffer),jl}function n(){return Fe.buffer!=Nt&&Tt(Fe.buffer),Xl}function o(){return Fe.buffer!=Nt&&Tt(Fe.buffer),Yl}function s(){return Fe.buffer!=Nt&&Tt(Fe.buffer),Ql}function a(){return Fe.buffer!=Nt&&Tt(Fe.buffer),Zl}function u(){return Fe.buffer!=Nt&&Tt(Fe.buffer),Jl}function l(){return Fe.buffer!=Nt&&Tt(Fe.buffer),ep}var i=typeof e<"u"?e:{},c,m;i.ready=new Promise(function(A,L){c=A,m=L});var f;typeof process<"u"&&process.listeners&&(f={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var d=Object.assign({},i),g=[],y="./this.program",x=(A,L)=>{throw L},b=typeof window=="object",I=typeof importScripts=="function",N=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",k=i.ENVIRONMENT_IS_PTHREAD||!1,$="";function D(A){return i.locateFile?i.locateFile(A,$):$+A}var O,P,F,M;function U(A){if(A instanceof $o)return;ce("exiting due to exception: "+A)}if(N){var H=yw(),X=bw();I?$=X.dirname($)+"/":$=__dirname+"/",O=(L,q)=>(L=ca(L)?new URL(L):X.normalize(L),H.readFileSync(L,q?void 0:"utf8")),F=L=>{var q=O(L,!0);return q.buffer||(q=new Uint8Array(q)),q},P=(L,q,ie)=>{L=ca(L)?new URL(L):X.normalize(L),H.readFile(L,function(he,fe){he?ie(he):q(fe.buffer)})},process.argv.length>1&&(y=process.argv[1].replace(/\\/g,"/")),g=process.argv.slice(2),process.on("uncaughtException",function(L){if(!(L instanceof $o))throw L}),process.on("unhandledRejection",function(L){throw L}),x=(L,q)=>{if(ko())throw process.exitCode=L,q;U(q),process.exit(L)},i.inspect=function(){return"[Emscripten Module object]"};let A;try{A=XD()}catch(L){throw console.error('The "worker_threads" module is not supported in this node.js build - perhaps a newer version is needed?'),L}global.Worker=A.Worker}else(b||I)&&(I?$=self.location.href:typeof document<"u"&&document.currentScript&&($=document.currentScript.src),typeof r<"u"&&r&&($=r),$.indexOf("blob:")!==0?$=$.substr(0,$.replace(/[?#].*/,"").lastIndexOf("/")+1):$="",N||(O=A=>{var L=new XMLHttpRequest;return L.open("GET",A,!1),L.send(null),L.responseText},I&&(F=A=>{var L=new XMLHttpRequest;return L.open("GET",A,!1),L.responseType="arraybuffer",L.send(null),new Uint8Array(L.response)}),P=(A,L,q)=>{var ie=new XMLHttpRequest;ie.open("GET",A,!0),ie.responseType="arraybuffer",ie.onload=()=>{if(ie.status==200||ie.status==0&&ie.response){L(ie.response);return}q()},ie.onerror=q,ie.send(null)}),M=A=>document.title=A);N&&typeof performance>"u"&&(global.performance=YD().performance);var ae=console.log.bind(console),pe=console.warn.bind(console);N&&(ae=A=>H.writeSync(1,A+`
`),pe=A=>H.writeSync(2,A+`
`));var Ae=i.print||ae,ce=i.printErr||pe;Object.assign(i,d),d=null,i.arguments&&(g=i.arguments),i.thisProgram&&(y=i.thisProgram),i.quit&&(x=i.quit);var De=4,Qe=Atomics.load,pt=Atomics.store,Rt=Atomics.compareExchange,tt;i.wasmBinary&&(tt=i.wasmBinary);var st=i.noExitRuntime||!0;typeof WebAssembly!="object"&&Eo("no native wasm support detected");var Fe,wr,pr=!1,rn;function Iu(A,L){A||Eo(L)}var Cu=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function Vd(A,L,q){L>>>=0;for(var ie=L+q,he=L;A[he]&&!(he>=ie);)++he;if(he-L>16&&A.buffer&&Cu)return Cu.decode(A.buffer instanceof SharedArrayBuffer?A.slice(L,he):A.subarray(L,he));for(var fe="";L<he;){var Q=A[L++];if(!(Q&128)){fe+=String.fromCharCode(Q);continue}var ne=A[L++]&63;if((Q&224)==192){fe+=String.fromCharCode((Q&31)<<6|ne);continue}var Ze=A[L++]&63;if((Q&240)==224?Q=(Q&15)<<12|ne<<6|Ze:Q=(Q&7)<<18|ne<<12|Ze<<6|A[L++]&63,Q<65536)fe+=String.fromCharCode(Q);else{var mr=Q-65536;fe+=String.fromCharCode(55296|mr>>10,56320|mr&1023)}}return fe}function Hl(A,L){return A>>>=0,A?Vd(n(),A,L):""}function ql(A,L,q,ie){if(q>>>=0,!(ie>0))return 0;for(var he=q,fe=q+ie-1,Q=0;Q<A.length;++Q){var ne=A.charCodeAt(Q);if(ne>=55296&&ne<=57343){var Ze=A.charCodeAt(++Q);ne=65536+((ne&1023)<<10)|Ze&1023}if(ne<=127){if(q>=fe)break;L[q++>>>0]=ne}else if(ne<=2047){if(q+1>=fe)break;L[q++>>>0]=192|ne>>6,L[q++>>>0]=128|ne&63}else if(ne<=65535){if(q+2>=fe)break;L[q++>>>0]=224|ne>>12,L[q++>>>0]=128|ne>>6&63,L[q++>>>0]=128|ne&63}else{if(q+3>=fe)break;L[q++>>>0]=240|ne>>18,L[q++>>>0]=128|ne>>12&63,L[q++>>>0]=128|ne>>6&63,L[q++>>>0]=128|ne&63}}return L[q>>>0]=0,q-he}function Kl(A,L,q){return ql(A,n(),L,q)}var Nt,jl,Xl,Yl,Ud,Ql,Zl,Jl,ep;k&&(Nt=i.buffer);function Tt(A){Nt=A,i.HEAP8=jl=new Int8Array(A),i.HEAP16=Yl=new Int16Array(A),i.HEAP32=Ql=new Int32Array(A),i.HEAPU8=Xl=new Uint8Array(A),i.HEAPU16=Ud=new Uint16Array(A),i.HEAPU32=Zl=new Uint32Array(A),i.HEAPF32=Jl=new Float32Array(A),i.HEAPF64=ep=new Float64Array(A)}var ua=i.INITIAL_MEMORY||16777216;if(k)Fe=i.wasmMemory,Nt=i.buffer;else if(i.wasmMemory)Fe=i.wasmMemory;else if(Fe=new WebAssembly.Memory({initial:ua/65536,maximum:65536,shared:!0}),!(Fe.buffer instanceof SharedArrayBuffer))throw ce("requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag"),N&&ce("(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and/or recent version)"),Error("bad memory");Fe&&(Nt=Fe.buffer),ua=Nt.byteLength,Tt(Nt);var Tn,tp=[],rp=[],_n=[],Wd=!1;function ko(){return st}function la(){if(i.preRun)for(typeof i.preRun=="function"&&(i.preRun=[i.preRun]);i.preRun.length;)Gd(i.preRun.shift());Tu(tp)}function _t(){Wd=!0,!k&&Tu(rp)}function np(){if(!k){if(i.postRun)for(typeof i.postRun=="function"&&(i.postRun=[i.postRun]);i.postRun.length;)Mw(i.postRun.shift());Tu(_n)}}function Gd(A){tp.unshift(A)}function zd(A){rp.unshift(A)}function Mw(A){_n.unshift(A)}var kn=0,pa=null,nn=null;function Hd(A){kn++,i.monitorRunDependencies&&i.monitorRunDependencies(kn)}function op(A){if(kn--,i.monitorRunDependencies&&i.monitorRunDependencies(kn),kn==0&&(pa!==null&&(clearInterval(pa),pa=null),nn)){var L=nn;nn=null,L()}}function Eo(A){i.onAbort&&i.onAbort(A),A="Aborted("+A+")",ce(A),pr=!0,rn=1,A+=". Build with -sASSERTIONS for more info.";var L=new WebAssembly.RuntimeError(A);throw m(L),L}var qd="data:application/octet-stream;base64,";function sp(A){return A.startsWith(qd)}function ca(A){return A.startsWith("file://")}var kt;kt="tfjs-backend-wasm-threaded-simd.wasm",sp(kt)||(kt=D(kt));function ap(A){try{if(A==kt&&tt)return new Uint8Array(tt);if(F)return F(A);throw"both async and sync fetching of the wasm failed"}catch(L){Eo(L)}}function Kd(){if(!tt&&(b||I)){if(typeof fetch=="function"&&!ca(kt))return fetch(kt,{credentials:"same-origin"}).then(function(A){if(!A.ok)throw"failed to load wasm binary file at '"+kt+"'";return A.arrayBuffer()}).catch(function(){return ap(kt)});if(P)return new Promise(function(A,L){P(kt,function(q){A(new Uint8Array(q))},L)})}return Promise.resolve().then(function(){return ap(kt)})}function jd(){var A={env:bp,wasi_snapshot_preview1:bp};function L(Q,ne){var Ze=Q.exports;if(i.asm=Ze,nh(i.asm._emscripten_tls_init),Tn=i.asm.__indirect_function_table,zd(i.asm.__wasm_call_ctors),wr=ne,!k){var mr=me.unusedWorkers.length;me.unusedWorkers.forEach(function(sn){me.loadWasmModuleToWorker(sn,function(){--mr||op("wasm-instantiate")})})}}k||Hd("wasm-instantiate");function q(Q){L(Q.instance,Q.module)}function ie(Q){return Kd().then(function(ne){return WebAssembly.instantiate(ne,A)}).then(function(ne){return ne}).then(Q,function(ne){ce("failed to asynchronously prepare wasm: "+ne),Eo(ne)})}function he(){return!tt&&typeof WebAssembly.instantiateStreaming=="function"&&!sp(kt)&&!ca(kt)&&!N&&typeof fetch=="function"?fetch(kt,{credentials:"same-origin"}).then(function(Q){var ne=WebAssembly.instantiateStreaming(Q,A);return ne.then(q,function(Ze){return ce("wasm streaming compile failed: "+Ze),ce("falling back to ArrayBuffer instantiation"),ie(q)})}):ie(q)}if(i.instantiateWasm)try{var fe=i.instantiateWasm(A,L);return fe}catch(Q){ce("Module.instantiateWasm callback failed with error: "+Q),m(Q)}return he().catch(m),{}}var Lw,Bw,ip={};function $o(A){this.name="ExitStatus",this.message="Program terminated with exit("+A+")",this.status=A}function Xd(A){var L=me.pthreads[A];delete me.pthreads[A],L.terminate(),bx(A),me.runningWorkers.splice(me.runningWorkers.indexOf(L),1),L.pthread_ptr=0}function Yd(A){var L=me.pthreads[A];L.postMessage({cmd:"cancel"})}function Nu(A){var L=me.pthreads[A];Iu(L),me.returnWorkerToPool(L)}function Qd(A){var L=me.getNewWorker();if(!L)return 6;me.runningWorkers.push(L),me.pthreads[A.pthread_ptr]=L,L.pthread_ptr=A.pthread_ptr;var q={cmd:"run",start_routine:A.startRoutine,arg:A.arg,pthread_ptr:A.pthread_ptr};return L.runPthread=()=>{N&&L.ref(),L.postMessage(q,A.transferList),delete L.runPthread},L.loaded&&L.runPthread(),0}var up={varargs:void 0,get:function(){up.varargs+=4;var A=s()[up.varargs-4>>>2];return A},getStr:function(A){var L=Hl(A);return L}};function lp(A){if(k)return En(1,1,A);rn=A,ko()||(me.terminateAllThreads(),i.onExit&&i.onExit(A),pr=!0),x(A,new $o(A))}function Zd(A,L){if(rn=A,!L&&k)throw cp(A),"unwind";lp(A)}var pp=Zd;function Jd(A){if(A instanceof $o||A=="unwind")return rn;x(1,A)}var me={unusedWorkers:[],runningWorkers:[],tlsInitFunctions:[],pthreads:{},init:function(){k?me.initWorker():me.initMainThread()},initMainThread:function(){for(var A=8;A--;)me.allocateUnusedWorker()},initWorker:function(){st=!1},setExitStatus:function(A){rn=A},terminateAllThreads:function(){for(var A of Object.values(me.pthreads))me.returnWorkerToPool(A);for(var A of me.unusedWorkers)A.terminate();me.unusedWorkers=[]},returnWorkerToPool:function(A){var L=A.pthread_ptr;delete me.pthreads[L],me.unusedWorkers.push(A),me.runningWorkers.splice(me.runningWorkers.indexOf(A),1),A.pthread_ptr=0,N&&A.unref(),bx(L)},receiveObjectTransfer:function(A){},threadInitTLS:function(){me.tlsInitFunctions.forEach(A=>A())},loadWasmModuleToWorker:function(A,L){A.onmessage=fe=>{var Q=fe.data,ne=Q.cmd;if(A.pthread_ptr&&(me.currentProxiedOperationCallerThread=A.pthread_ptr),Q.targetThread&&Q.targetThread!=Np()){var Ze=me.pthreads[Q.targetThread];Ze?Ze.postMessage(Q,Q.transferList):ce('Internal error! Worker sent a message "'+ne+'" to target pthread '+Q.targetThread+", but that thread no longer exists!"),me.currentProxiedOperationCallerThread=void 0;return}ne==="processProxyingQueue"?_u(Q.queue):ne==="spawnThread"?Qd(Q):ne==="cleanupThread"?Nu(Q.thread):ne==="killThread"?Xd(Q.thread):ne==="cancelThread"?Yd(Q.thread):ne==="loaded"?(A.loaded=!0,N&&A.unref(),L&&L(A),A.runPthread&&A.runPthread()):ne==="print"?Ae("Thread "+Q.threadId+": "+Q.text):ne==="printErr"?ce("Thread "+Q.threadId+": "+Q.text):ne==="alert"?alert("Thread "+Q.threadId+": "+Q.text):Q.target==="setimmediate"?A.postMessage(Q):ne==="callHandler"?i[Q.handler](...Q.args):ne&&ce("worker sent an unknown command "+ne),me.currentProxiedOperationCallerThread=void 0},A.onerror=fe=>{var Q="worker sent an error!";throw ce(Q+" "+fe.filename+":"+fe.lineno+": "+fe.message),fe},N&&(A.on("message",function(fe){A.onmessage({data:fe})}),A.on("error",function(fe){A.onerror(fe)}),A.on("detachedExit",function(){}));var q=[],ie=["onExit","onAbort","print","printErr"];for(var he of ie)i.hasOwnProperty(he)&&q.push(he);A.postMessage({cmd:"load",handlers:q,urlOrBlob:i.mainScriptUrlOrBlob||r,wasmMemory:Fe,wasmModule:wr})},allocateUnusedWorker:function(){var A,L=D("tfjs-backend-wasm-threaded-simd.worker.js");A=new Worker(L),me.unusedWorkers.push(A)},getNewWorker:function(){return me.unusedWorkers.length==0&&(me.allocateUnusedWorker(),me.loadWasmModuleToWorker(me.unusedWorkers[0])),me.unusedWorkers.pop()}};i.PThread=me;function Tu(A){for(;A.length>0;)A.shift()(i)}function eh(){var A=Np(),L=s()[A+52>>>2],q=s()[A+56>>>2],ie=L-q;Hw(L,ie),Tp(L)}i.establishStackSpace=eh;function cp(A){if(k)return En(2,0,A);try{pp(A)}catch(L){Jd(L)}}var ma=[];function th(A){var L=ma[A];return L||(A>=ma.length&&(ma.length=A+1),ma[A]=L=Tn.get(A)),L}function rh(A,L){var q=th(A)(L);ko()?me.setExitStatus(q):zw(q)}i.invokeEntryPoint=rh;function nh(A){me.tlsInitFunctions.push(A)}function oh(A){Uw(A,!I,1,!b),me.threadInitTLS()}function sh(A){k?postMessage({cmd:"cleanupThread",thread:A}):Nu(A)}function mp(A,L,q,ie){return k?En(3,1,A,L,q,ie):fp(A,L,q,ie)}function fp(A,L,q,ie){if(typeof SharedArrayBuffer>"u")return ce("Current environment does not support SharedArrayBuffer, pthreads are not available!"),6;var he=[],fe=0;if(k&&(he.length===0||fe))return mp(A,L,q,ie);if(fe)return fe;var Q={startRoutine:q,pthread_ptr:A,arg:ie,transferList:he};return k?(Q.cmd="spawnThread",postMessage(Q,he),0):Qd(Q)}function ah(){return 65536}var ih=!0;function uh(){return ih}function _u(A){Atomics.store(s(),A>>2,1),Np()&&Gw(A),Atomics.compareExchange(s(),A>>2,1,0)}i.executeNotifiedProxyingQueue=_u;function lh(A,L,q,ie){if(A==L)setTimeout(()=>_u(ie));else if(k)postMessage({targetThread:A,cmd:"processProxyingQueue",queue:ie});else{var he=me.pthreads[A];if(!he)return;he.postMessage({cmd:"processProxyingQueue",queue:ie})}return 1}function ph(A,L,q){return-1}function ch(){Eo("")}function Ao(A){Ao.shown||(Ao.shown={}),Ao.shown[A]||(Ao.shown[A]=1,N&&(A="warning: "+A),ce(A))}function mh(){N||I||Ao("Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread")}function fh(){return Date.now()}function dp(){return 4294901760}function dh(){return dp()}var ku;N?ku=()=>{var A=process.hrtime();return A[0]*1e3+A[1]/1e6}:ku=()=>performance.timeOrigin+performance.now();function hh(A,L,q){n().copyWithin(A>>>0,L>>>0,L+q>>>0)}function gh(){return N?QD().cpus().length:navigator.hardwareConcurrency}function xh(A){var L=wx(),q=A();return Tp(L),q}function En(A,L){var q=arguments.length-2,ie=arguments;return xh(()=>{for(var he=q,fe=_p(he*8),Q=fe>>3,ne=0;ne<q;ne++){var Ze=ie[2+ne];l()[Q+ne>>>0]=Ze}return Ww(A,he,fe,L)})}var Eu=[];function yh(A,L,q){Eu.length=L;for(var ie=q>>3,he=0;he<L;he++)Eu[he]=l()[ie+he>>>0];var fe=A<0,Q=fe?ip[-A-1]:_h[A];return Q.apply(null,Eu)}function bh(A){try{return Fe.grow(A-Nt.byteLength+65535>>>16),Tt(Fe.buffer),1}catch{}}function wh(A){var L=n().length;if(A=A>>>0,A<=L)return!1;var q=dp();if(A>q)return!1;let ie=(Ze,mr)=>Ze+(mr-Ze%mr)%mr;for(var he=1;he<=4;he*=2){var fe=L*(1+.2/he);fe=Math.min(fe,A+100663296);var Q=Math.min(q,ie(Math.max(A,fe),65536)),ne=bh(Q);if(ne)return!0}return!1}function vh(){throw"unwind"}function hp(A){return k?En(4,1,A):52}function gp(A,L,q,ie,he){return k?En(5,1,A,L,q,ie,he):70}var Sh=[null,[],[]];function Ih(A,L){var q=Sh[A];L===0||L===10?((A===1?Ae:ce)(Vd(q,0)),q.length=0):q.push(L)}function xp(A,L,q,ie){if(k)return En(6,1,A,L,q,ie);for(var he=0,fe=0;fe<q;fe++){var Q=a()[L>>>2],ne=a()[L+4>>>2];L+=8;for(var Ze=0;Ze<ne;Ze++)Ih(A,n()[Q+Ze>>>0]);he+=ne}return a()[ie>>>2]=he,0}function yp(A){var L=i["_"+A];return L}function Ch(A,L){t().set(A,L>>>0)}function Nh(A,L,q,ie,he){var fe={string:Zt=>{var ga=0;if(Zt!=null&&Zt!==0){var jw=(Zt.length<<2)+1;ga=_p(jw),Kl(Zt,ga,jw)}return ga},array:Zt=>{var ga=_p(Zt.length);return Ch(Zt,ga),ga}};function Q(Zt){return L==="string"?Hl(Zt):L==="boolean"?!!Zt:Zt}var ne=yp(A),Ze=[],mr=0;if(ie)for(var sn=0;sn<ie.length;sn++){var Kw=fe[q[sn]];Kw?(mr===0&&(mr=wx()),Ze[sn]=Kw(ie[sn])):Ze[sn]=ie[sn]}var vx=ne.apply(null,Ze);function GF(Zt){return mr!==0&&Tp(mr),Q(Zt)}return vx=GF(vx),vx}function Th(A,L,q,ie){q=q||[];var he=q.every(Q=>Q==="number"||Q==="boolean"),fe=L!=="string";return fe&&he&&!ie?yp(A):function(){return Nh(A,L,q,arguments,ie)}}me.init();var _h=[null,lp,cp,mp,hp,gp,xp],bp={__emscripten_init_main_thread_js:oh,__emscripten_thread_cleanup:sh,__pthread_create_js:fp,_emscripten_default_pthread_stack_size:ah,_emscripten_get_now_is_monotonic:uh,_emscripten_notify_task_queue:lh,_emscripten_set_offscreencanvas_size:ph,abort:ch,emscripten_check_blocking_allowed:mh,emscripten_date_now:fh,emscripten_get_heap_max:dh,emscripten_get_now:ku,emscripten_memcpy_big:hh,emscripten_num_logical_cores:gh,emscripten_receive_on_main_thread_js:yh,emscripten_resize_heap:wh,emscripten_unwind_to_js_event_loop:vh,exit:pp,fd_close:hp,fd_seek:gp,fd_write:xp,memory:Fe||i.wasmMemory},Vw=jd(),kh=i.___wasm_call_ctors=function(){return(kh=i.___wasm_call_ctors=i.asm.__wasm_call_ctors).apply(null,arguments)},Eh=i._init=function(){return(Eh=i._init=i.asm.init).apply(null,arguments)},$h=i._init_with_threads_count=function(){return($h=i._init_with_threads_count=i.asm.init_with_threads_count).apply(null,arguments)},Ah=i._get_threads_count=function(){return(Ah=i._get_threads_count=i.asm.get_threads_count).apply(null,arguments)},Rh=i._register_tensor=function(){return(Rh=i._register_tensor=i.asm.register_tensor).apply(null,arguments)},Dh=i._dispose_data=function(){return(Dh=i._dispose_data=i.asm.dispose_data).apply(null,arguments)},Fh=i._dispose=function(){return(Fh=i._dispose=i.asm.dispose).apply(null,arguments)},Oh=i._Abs=function(){return(Oh=i._Abs=i.asm.Abs).apply(null,arguments)},Ph=i._Acos=function(){return(Ph=i._Acos=i.asm.Acos).apply(null,arguments)},Mh=i._Acosh=function(){return(Mh=i._Acosh=i.asm.Acosh).apply(null,arguments)},Lh=i._Add=function(){return(Lh=i._Add=i.asm.Add).apply(null,arguments)},Bh=i._AddN=function(){return(Bh=i._AddN=i.asm.AddN).apply(null,arguments)},Vh=i._All=function(){return(Vh=i._All=i.asm.All).apply(null,arguments)},Uh=i._Any=function(){return(Uh=i._Any=i.asm.Any).apply(null,arguments)},Wh=i._ArgMax=function(){return(Wh=i._ArgMax=i.asm.ArgMax).apply(null,arguments)},Gh=i._ArgMin=function(){return(Gh=i._ArgMin=i.asm.ArgMin).apply(null,arguments)},zh=i._Asin=function(){return(zh=i._Asin=i.asm.Asin).apply(null,arguments)},Hh=i._Asinh=function(){return(Hh=i._Asinh=i.asm.Asinh).apply(null,arguments)},qh=i._Atan=function(){return(qh=i._Atan=i.asm.Atan).apply(null,arguments)},Kh=i._Atan2=function(){return(Kh=i._Atan2=i.asm.Atan2).apply(null,arguments)},jh=i._Atanh=function(){return(jh=i._Atanh=i.asm.Atanh).apply(null,arguments)},Xh=i._AvgPool=function(){return(Xh=i._AvgPool=i.asm.AvgPool).apply(null,arguments)},Yh=i._AvgPool3D=function(){return(Yh=i._AvgPool3D=i.asm.AvgPool3D).apply(null,arguments)},Qh=i._AvgPool3DGrad=function(){return(Qh=i._AvgPool3DGrad=i.asm.AvgPool3DGrad).apply(null,arguments)},Zh=i._AvgPoolGrad=function(){return(Zh=i._AvgPoolGrad=i.asm.AvgPoolGrad).apply(null,arguments)},Jh=i._BatchMatMul=function(){return(Jh=i._BatchMatMul=i.asm.BatchMatMul).apply(null,arguments)},eg=i._Bincount=function(){return(eg=i._Bincount=i.asm.Bincount).apply(null,arguments)},tg=i._BitwiseAnd=function(){return(tg=i._BitwiseAnd=i.asm.BitwiseAnd).apply(null,arguments)},rg=i._Ceil=function(){return(rg=i._Ceil=i.asm.Ceil).apply(null,arguments)},ng=i._ClipByValue=function(){return(ng=i._ClipByValue=i.asm.ClipByValue).apply(null,arguments)},og=i._Conv2D=function(){return(og=i._Conv2D=i.asm.Conv2D).apply(null,arguments)},sg=i._Conv2DBackpropInput=function(){return(sg=i._Conv2DBackpropInput=i.asm.Conv2DBackpropInput).apply(null,arguments)},ag=i._Conv3D=function(){return(ag=i._Conv3D=i.asm.Conv3D).apply(null,arguments)},ig=i._Conv3DBackpropFilterV2=function(){return(ig=i._Conv3DBackpropFilterV2=i.asm.Conv3DBackpropFilterV2).apply(null,arguments)},ug=i._Conv3DBackpropInputV2=function(){return(ug=i._Conv3DBackpropInputV2=i.asm.Conv3DBackpropInputV2).apply(null,arguments)},lg=i._Cos=function(){return(lg=i._Cos=i.asm.Cos).apply(null,arguments)},pg=i._Cosh=function(){return(pg=i._Cosh=i.asm.Cosh).apply(null,arguments)},cg=i._CropAndResize=function(){return(cg=i._CropAndResize=i.asm.CropAndResize).apply(null,arguments)},mg=i._Cumprod=function(){return(mg=i._Cumprod=i.asm.Cumprod).apply(null,arguments)},fg=i._Cumsum=function(){return(fg=i._Cumsum=i.asm.Cumsum).apply(null,arguments)},dg=i._DenseBincount=function(){return(dg=i._DenseBincount=i.asm.DenseBincount).apply(null,arguments)},hg=i._DepthToSpace=function(){return(hg=i._DepthToSpace=i.asm.DepthToSpace).apply(null,arguments)},gg=i._DepthwiseConv2dNative=function(){return(gg=i._DepthwiseConv2dNative=i.asm.DepthwiseConv2dNative).apply(null,arguments)},xg=i._Diag=function(){return(xg=i._Diag=i.asm.Diag).apply(null,arguments)},yg=i._Dilation2D=function(){return(yg=i._Dilation2D=i.asm.Dilation2D).apply(null,arguments)},bg=i._Dilation2DBackpropFilter=function(){return(bg=i._Dilation2DBackpropFilter=i.asm.Dilation2DBackpropFilter).apply(null,arguments)},wg=i._Dilation2DBackpropInput=function(){return(wg=i._Dilation2DBackpropInput=i.asm.Dilation2DBackpropInput).apply(null,arguments)},vg=i._Elu=function(){return(vg=i._Elu=i.asm.Elu).apply(null,arguments)},Sg=i._EluGrad=function(){return(Sg=i._EluGrad=i.asm.EluGrad).apply(null,arguments)},Ig=i._Equal=function(){return(Ig=i._Equal=i.asm.Equal).apply(null,arguments)},Cg=i._Erf=function(){return(Cg=i._Erf=i.asm.Erf).apply(null,arguments)},Ng=i._Exp=function(){return(Ng=i._Exp=i.asm.Exp).apply(null,arguments)},Tg=i._Expm1=function(){return(Tg=i._Expm1=i.asm.Expm1).apply(null,arguments)},_g=i._FlipLeftRight=function(){return(_g=i._FlipLeftRight=i.asm.FlipLeftRight).apply(null,arguments)},kg=i._Floor=function(){return(kg=i._Floor=i.asm.Floor).apply(null,arguments)},Eg=i._FloorDiv=function(){return(Eg=i._FloorDiv=i.asm.FloorDiv).apply(null,arguments)},$g=i._FusedBatchNorm=function(){return($g=i._FusedBatchNorm=i.asm.FusedBatchNorm).apply(null,arguments)},Ag=i._FusedConv2D=function(){return(Ag=i._FusedConv2D=i.asm.FusedConv2D).apply(null,arguments)},Rg=i._FusedDepthwiseConv2D=function(){return(Rg=i._FusedDepthwiseConv2D=i.asm.FusedDepthwiseConv2D).apply(null,arguments)},Dg=i._Gather=function(){return(Dg=i._Gather=i.asm.Gather).apply(null,arguments)},Fg=i._GatherNd=function(){return(Fg=i._GatherNd=i.asm.GatherNd).apply(null,arguments)},Og=i._Greater=function(){return(Og=i._Greater=i.asm.Greater).apply(null,arguments)},Pg=i._GreaterEqual=function(){return(Pg=i._GreaterEqual=i.asm.GreaterEqual).apply(null,arguments)},Mg=i._IsFinite=function(){return(Mg=i._IsFinite=i.asm.IsFinite).apply(null,arguments)},Lg=i._IsInf=function(){return(Lg=i._IsInf=i.asm.IsInf).apply(null,arguments)},Bg=i._IsNan=function(){return(Bg=i._IsNan=i.asm.IsNan).apply(null,arguments)},Vg=i._LRN=function(){return(Vg=i._LRN=i.asm.LRN).apply(null,arguments)},Ug=i._LRNGrad=function(){return(Ug=i._LRNGrad=i.asm.LRNGrad).apply(null,arguments)},Wg=i._LeakyRelu=function(){return(Wg=i._LeakyRelu=i.asm.LeakyRelu).apply(null,arguments)},Gg=i._Less=function(){return(Gg=i._Less=i.asm.Less).apply(null,arguments)},zg=i._LessEqual=function(){return(zg=i._LessEqual=i.asm.LessEqual).apply(null,arguments)},Hg=i._LinSpace=function(){return(Hg=i._LinSpace=i.asm.LinSpace).apply(null,arguments)},qg=i._Log=function(){return(qg=i._Log=i.asm.Log).apply(null,arguments)},Kg=i._Log1p=function(){return(Kg=i._Log1p=i.asm.Log1p).apply(null,arguments)},jg=i._LogicalAnd=function(){return(jg=i._LogicalAnd=i.asm.LogicalAnd).apply(null,arguments)},Xg=i._LogicalNot=function(){return(Xg=i._LogicalNot=i.asm.LogicalNot).apply(null,arguments)},Yg=i._LogicalOr=function(){return(Yg=i._LogicalOr=i.asm.LogicalOr).apply(null,arguments)},Qg=i._LogicalXor=function(){return(Qg=i._LogicalXor=i.asm.LogicalXor).apply(null,arguments)},Zg=i._Max=function(){return(Zg=i._Max=i.asm.Max).apply(null,arguments)},Jg=i._MaxPool=function(){return(Jg=i._MaxPool=i.asm.MaxPool).apply(null,arguments)},ex=i._MaxPool3D=function(){return(ex=i._MaxPool3D=i.asm.MaxPool3D).apply(null,arguments)},tx=i._MaxPool3DGrad=function(){return(tx=i._MaxPool3DGrad=i.asm.MaxPool3DGrad).apply(null,arguments)},rx=i._MaxPoolGrad=function(){return(rx=i._MaxPoolGrad=i.asm.MaxPoolGrad).apply(null,arguments)},nx=i._MaxPoolWithArgmax=function(){return(nx=i._MaxPoolWithArgmax=i.asm.MaxPoolWithArgmax).apply(null,arguments)},ox=i._Maximum=function(){return(ox=i._Maximum=i.asm.Maximum).apply(null,arguments)},sx=i._Mean=function(){return(sx=i._Mean=i.asm.Mean).apply(null,arguments)},ax=i._Min=function(){return(ax=i._Min=i.asm.Min).apply(null,arguments)},ix=i._Minimum=function(){return(ix=i._Minimum=i.asm.Minimum).apply(null,arguments)},ux=i._MirrorPad=function(){return(ux=i._MirrorPad=i.asm.MirrorPad).apply(null,arguments)},lx=i._Mod=function(){return(lx=i._Mod=i.asm.Mod).apply(null,arguments)},px=i._Multinomial=function(){return(px=i._Multinomial=i.asm.Multinomial).apply(null,arguments)},cx=i._Multiply=function(){return(cx=i._Multiply=i.asm.Multiply).apply(null,arguments)},mx=i._Neg=function(){return(mx=i._Neg=i.asm.Neg).apply(null,arguments)},fx=i._NonMaxSuppressionV3=function(){return(fx=i._NonMaxSuppressionV3=i.asm.NonMaxSuppressionV3).apply(null,arguments)},dx=i._NonMaxSuppressionV4=function(){return(dx=i._NonMaxSuppressionV4=i.asm.NonMaxSuppressionV4).apply(null,arguments)},wp=i._NonMaxSuppressionV5=function(){return(wp=i._NonMaxSuppressionV5=i.asm.NonMaxSuppressionV5).apply(null,arguments)},vp=i._NotEqual=function(){return(vp=i._NotEqual=i.asm.NotEqual).apply(null,arguments)},$u=i._OneHot=function(){return($u=i._OneHot=i.asm.OneHot).apply(null,arguments)},hx=i._PadV2=function(){return(hx=i._PadV2=i.asm.PadV2).apply(null,arguments)},gx=i._Pow=function(){return(gx=i._Pow=i.asm.Pow).apply(null,arguments)},fa=i._Prelu=function(){return(fa=i._Prelu=i.asm.Prelu).apply(null,arguments)},Sp=i._Prod=function(){return(Sp=i._Prod=i.asm.Prod).apply(null,arguments)},da=i._RealDiv=function(){return(da=i._RealDiv=i.asm.RealDiv).apply(null,arguments)},ha=i._Reciprocal=function(){return(ha=i._Reciprocal=i.asm.Reciprocal).apply(null,arguments)},xx=i._Relu=function(){return(xx=i._Relu=i.asm.Relu).apply(null,arguments)},V=i._Relu6=function(){return(V=i._Relu6=i.asm.Relu6).apply(null,arguments)},z=i._ResizeBilinear=function(){return(z=i._ResizeBilinear=i.asm.ResizeBilinear).apply(null,arguments)},se=i._ResizeBilinearGrad=function(){return(se=i._ResizeBilinearGrad=i.asm.ResizeBilinearGrad).apply(null,arguments)},Ee=i._ResizeNearestNeighbor=function(){return(Ee=i._ResizeNearestNeighbor=i.asm.ResizeNearestNeighbor).apply(null,arguments)},qe=i._ResizeNearestNeighborGrad=function(){return(qe=i._ResizeNearestNeighborGrad=i.asm.ResizeNearestNeighborGrad).apply(null,arguments)},Ke=i._Reverse=function(){return(Ke=i._Reverse=i.asm.Reverse).apply(null,arguments)},Ie=i._RotateWithOffset=function(){return(Ie=i._RotateWithOffset=i.asm.RotateWithOffset).apply(null,arguments)},ve=i._Round=function(){return(ve=i._Round=i.asm.Round).apply(null,arguments)},ut=i._Rsqrt=function(){return(ut=i._Rsqrt=i.asm.Rsqrt).apply(null,arguments)},cr=i._ScatterNd=function(){return(cr=i._ScatterNd=i.asm.ScatterNd).apply(null,arguments)},on=i._SearchSorted=function(){return(on=i._SearchSorted=i.asm.SearchSorted).apply(null,arguments)},Ip=i._SelectV2=function(){return(Ip=i._SelectV2=i.asm.SelectV2).apply(null,arguments)},Au=i._Selu=function(){return(Au=i._Selu=i.asm.Selu).apply(null,arguments)},yx=i._Sigmoid=function(){return(yx=i._Sigmoid=i.asm.Sigmoid).apply(null,arguments)},Dt=i._Sign=function(){return(Dt=i._Sign=i.asm.Sign).apply(null,arguments)},$n=i._Sin=function(){return($n=i._Sin=i.asm.Sin).apply(null,arguments)},Cp=i._Sinh=function(){return(Cp=i._Sinh=i.asm.Sinh).apply(null,arguments)},cF=i._Softmax=function(){return(cF=i._Softmax=i.asm.Softmax).apply(null,arguments)},mF=i._Softplus=function(){return(mF=i._Softplus=i.asm.Softplus).apply(null,arguments)},fF=i._SparseFillEmptyRows=function(){return(fF=i._SparseFillEmptyRows=i.asm.SparseFillEmptyRows).apply(null,arguments)},dF=i._SparseReshape=function(){return(dF=i._SparseReshape=i.asm.SparseReshape).apply(null,arguments)},hF=i._SparseSegmentReduction=function(){return(hF=i._SparseSegmentReduction=i.asm.SparseSegmentReduction).apply(null,arguments)},gF=i._SparseToDense=function(){return(gF=i._SparseToDense=i.asm.SparseToDense).apply(null,arguments)},xF=i._Sqrt=function(){return(xF=i._Sqrt=i.asm.Sqrt).apply(null,arguments)},yF=i._Square=function(){return(yF=i._Square=i.asm.Square).apply(null,arguments)},bF=i._SquaredDifference=function(){return(bF=i._SquaredDifference=i.asm.SquaredDifference).apply(null,arguments)},wF=i._Step=function(){return(wF=i._Step=i.asm.Step).apply(null,arguments)},vF=i._StridedSlice=function(){return(vF=i._StridedSlice=i.asm.StridedSlice).apply(null,arguments)},SF=i._Sub=function(){return(SF=i._Sub=i.asm.Sub).apply(null,arguments)},IF=i._Sum=function(){return(IF=i._Sum=i.asm.Sum).apply(null,arguments)},CF=i._Tan=function(){return(CF=i._Tan=i.asm.Tan).apply(null,arguments)},NF=i._Tanh=function(){return(NF=i._Tanh=i.asm.Tanh).apply(null,arguments)},TF=i._TensorScatterUpdate=function(){return(TF=i._TensorScatterUpdate=i.asm.TensorScatterUpdate).apply(null,arguments)},_F=i._Tile=function(){return(_F=i._Tile=i.asm.Tile).apply(null,arguments)},kF=i._TopK=function(){return(kF=i._TopK=i.asm.TopK).apply(null,arguments)},EF=i._Transform=function(){return(EF=i._Transform=i.asm.Transform).apply(null,arguments)},$F=i._Transpose=function(){return($F=i._Transpose=i.asm.Transpose).apply(null,arguments)},AF=i.__FusedMatMul=function(){return(AF=i.__FusedMatMul=i.asm._FusedMatMul).apply(null,arguments)},RF=i._malloc=function(){return(RF=i._malloc=i.asm.malloc).apply(null,arguments)},DF=i._free=function(){return(DF=i._free=i.asm.free).apply(null,arguments)},FF=i.__emscripten_tls_init=function(){return(FF=i.__emscripten_tls_init=i.asm._emscripten_tls_init).apply(null,arguments)},Np=i._pthread_self=function(){return(Np=i._pthread_self=i.asm.pthread_self).apply(null,arguments)},OF=i.___errno_location=function(){return(OF=i.___errno_location=i.asm.__errno_location).apply(null,arguments)},Uw=i.__emscripten_thread_init=function(){return(Uw=i.__emscripten_thread_init=i.asm._emscripten_thread_init).apply(null,arguments)},PF=i.__emscripten_thread_crashed=function(){return(PF=i.__emscripten_thread_crashed=i.asm._emscripten_thread_crashed).apply(null,arguments)},MF=i._emscripten_main_thread_process_queued_calls=function(){return(MF=i._emscripten_main_thread_process_queued_calls=i.asm.emscripten_main_thread_process_queued_calls).apply(null,arguments)},LF=i._emscripten_main_browser_thread_id=function(){return(LF=i._emscripten_main_browser_thread_id=i.asm.emscripten_main_browser_thread_id).apply(null,arguments)},Ww=i._emscripten_run_in_main_runtime_thread_js=function(){return(Ww=i._emscripten_run_in_main_runtime_thread_js=i.asm.emscripten_run_in_main_runtime_thread_js).apply(null,arguments)},BF=i._emscripten_dispatch_to_thread_=function(){return(BF=i._emscripten_dispatch_to_thread_=i.asm.emscripten_dispatch_to_thread_).apply(null,arguments)},Gw=i.__emscripten_proxy_execute_task_queue=function(){return(Gw=i.__emscripten_proxy_execute_task_queue=i.asm._emscripten_proxy_execute_task_queue).apply(null,arguments)},bx=i.__emscripten_thread_free_data=function(){return(bx=i.__emscripten_thread_free_data=i.asm._emscripten_thread_free_data).apply(null,arguments)},zw=i.__emscripten_thread_exit=function(){return(zw=i.__emscripten_thread_exit=i.asm._emscripten_thread_exit).apply(null,arguments)},Hw=i._emscripten_stack_set_limits=function(){return(Hw=i._emscripten_stack_set_limits=i.asm.emscripten_stack_set_limits).apply(null,arguments)},wx=i.stackSave=function(){return(wx=i.stackSave=i.asm.stackSave).apply(null,arguments)},Tp=i.stackRestore=function(){return(Tp=i.stackRestore=i.asm.stackRestore).apply(null,arguments)},_p=i.stackAlloc=function(){return(_p=i.stackAlloc=i.asm.stackAlloc).apply(null,arguments)},VF=i.dynCall_iijjiiii=function(){return(VF=i.dynCall_iijjiiii=i.asm.dynCall_iijjiiii).apply(null,arguments)},UF=i.dynCall_jiji=function(){return(UF=i.dynCall_jiji=i.asm.dynCall_jiji).apply(null,arguments)};i.keepRuntimeAlive=ko,i.wasmMemory=Fe,i.cwrap=Th,i.ExitStatus=$o,i.PThread=me;var kp;nn=function A(){kp||qw(),kp||(nn=A)};function qw(A){if(A=A||g,kn>0)return;if(k){c(i),_t(),startWorker(i);return}if(la(),kn>0)return;function L(){kp||(kp=!0,i.calledRun=!0,!pr&&(_t(),c(i),i.onRuntimeInitialized&&i.onRuntimeInitialized(),np()))}i.setStatus?(i.setStatus("Running..."),setTimeout(function(){setTimeout(function(){i.setStatus("")},1),L()},1)):L()}if(i.preInit)for(typeof i.preInit=="function"&&(i.preInit=[i.preInit]);i.preInit.length>0;)i.preInit.pop()();qw();var Ep;f&&(Ep={uncaughtException:process.listeners("uncaughtException").filter(function(A){return!f.uncaughtException.indexOf(A)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(A){return!f.unhandledRejection.indexOf(A)>-1})});var $p;if(typeof WasmBackendModule<"u")$p=WasmBackendModule;else if(typeof e<"u")$p=e;else throw new Error("Could not find wasm module in post.js");if(Ep){var WF=$p._dispose;$p._dispose=function(){WF(),Ep.uncaughtException.forEach(function(A){process.removeListener("uncaughtException",A)}),Ep.unhandledRejection.forEach(function(A){process.removeListener("unhandledRejection",A)})}}return e.ready})})();typeof Od=="object"&&typeof vw=="object"?vw.exports=ww:typeof define=="function"&&define.amd?define([],function(){return ww}):typeof Od=="object"&&(Od.WasmBackendModuleThreadedSimd=ww)});var eF=ct((Kvt,JD)=>{p();JD.exports.wasmWorkerContents=`"use strict";var Module={};var ENVIRONMENT_IS_NODE=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";if(ENVIRONMENT_IS_NODE){var nodeWorkerThreads=require("worker_threads");var parentPort=nodeWorkerThreads.parentPort;parentPort.on("message",data=>onmessage({data:data}));var fs=require("fs");Object.assign(global,{self:global,require:require,Module:Module,location:{href:__filename},Worker:nodeWorkerThreads.Worker,importScripts:function(f){(0,eval)(fs.readFileSync(f,"utf8")+"//# sourceURL="+f)},postMessage:function(msg){parentPort.postMessage(msg)},performance:global.performance||{now:function(){return Date.now()}}})}var initializedJS=false;var pendingNotifiedProxyingQueues=[];function threadPrintErr(){var text=Array.prototype.slice.call(arguments).join(" ");if(ENVIRONMENT_IS_NODE){fs.writeSync(2,text+"
");return}console.error(text)}function threadAlert(){var text=Array.prototype.slice.call(arguments).join(" ");postMessage({cmd:"alert",text:text,threadId:Module["_pthread_self"]()})}var err=threadPrintErr;self.alert=threadAlert;Module["instantiateWasm"]=(info,receiveInstance)=>{var instance=new WebAssembly.Instance(Module["wasmModule"],info);receiveInstance(instance);Module["wasmModule"]=null;return instance.exports};self.onunhandledrejection=e=>{throw e.reason??e};self.startWorker=instance=>{Module=instance;postMessage({"cmd":"loaded"})};self.onmessage=e=>{try{if(e.data.cmd==="load"){Module["wasmModule"]=e.data.wasmModule;for(const handler of e.data.handlers){Module[handler]=function(){postMessage({cmd:"callHandler",handler:handler,args:[...arguments]})}}Module["wasmMemory"]=e.data.wasmMemory;Module["buffer"]=Module["wasmMemory"].buffer;Module["ENVIRONMENT_IS_PTHREAD"]=true;if(typeof e.data.urlOrBlob=="string"){importScripts(e.data.urlOrBlob)}else{var objectUrl=URL.createObjectURL(e.data.urlOrBlob);importScripts(objectUrl);URL.revokeObjectURL(objectUrl)}WasmBackendModuleThreadedSimd(Module)}else if(e.data.cmd==="run"){Module["__emscripten_thread_init"](e.data.pthread_ptr,0,0,1);Module["establishStackSpace"]();Module["PThread"].receiveObjectTransfer(e.data);Module["PThread"].threadInitTLS();if(!initializedJS){pendingNotifiedProxyingQueues.forEach(queue=>{Module["executeNotifiedProxyingQueue"](queue)});pendingNotifiedProxyingQueues=[];initializedJS=true}try{Module["invokeEntryPoint"](e.data.start_routine,e.data.arg)}catch(ex){if(ex!="unwind"){if(ex instanceof Module["ExitStatus"]){if(Module["keepRuntimeAlive"]()){}else{Module["__emscripten_thread_exit"](ex.status)}}else{throw ex}}}}else if(e.data.cmd==="cancel"){if(Module["_pthread_self"]()){Module["__emscripten_thread_exit"](-1)}}else if(e.data.target==="setimmediate"){}else if(e.data.cmd==="processProxyingQueue"){if(initializedJS){Module["executeNotifiedProxyingQueue"](e.data.queue)}else{pendingNotifiedProxyingQueues.push(e.data.queue)}}else if(e.data.cmd){err("worker.js received unknown command "+e.data.cmd);err(e.data)}}catch(ex){if(Module["__emscripten_thread_crashed"]){Module["__emscripten_thread_crashed"]()}throw ex}};`});var tF=ct((Pd,Iw)=>{p();var Sw=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),(function(e){e=e||{};var t=typeof e<"u"?e:{},n,o;t.ready=new Promise(function(V,z){n=V,o=z});var s;typeof process<"u"&&process.listeners&&(s={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var a=Object.assign({},t),u=[],l="./this.program",i=(V,z)=>{throw z},c=typeof window=="object",m=typeof importScripts=="function",f=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",d="";function g(V){return t.locateFile?t.locateFile(V,d):d+V}var y,x,b,I;function N(V){if(V instanceof pa)return;O("exiting due to exception: "+V)}if(f){var k=yw(),$=bw();m?d=$.dirname(d)+"/":d=__dirname+"/",y=(V,z)=>(V=la(V)?new URL(V):$.normalize(V),k.readFileSync(V,z?void 0:"utf8")),b=V=>{var z=y(V,!0);return z.buffer||(z=new Uint8Array(z)),z},x=(V,z,se)=>{V=la(V)?new URL(V):$.normalize(V),k.readFile(V,function(Ee,qe){Ee?se(Ee):z(qe.buffer)})},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),process.on("uncaughtException",function(V){if(!(V instanceof pa))throw V}),process.on("unhandledRejection",function(V){throw V}),i=(V,z)=>{if(Xl())throw process.exitCode=V,z;N(z),process.exit(V)},t.inspect=function(){return"[Emscripten Module object]"}}else(c||m)&&(m?d=self.location.href:typeof document<"u"&&document.currentScript&&(d=document.currentScript.src),r&&(d=r),d.indexOf("blob:")!==0?d=d.substr(0,d.replace(/[?#].*/,"").lastIndexOf("/")+1):d="",y=V=>{var z=new XMLHttpRequest;return z.open("GET",V,!1),z.send(null),z.responseText},m&&(b=V=>{var z=new XMLHttpRequest;return z.open("GET",V,!1),z.responseType="arraybuffer",z.send(null),new Uint8Array(z.response)}),x=(V,z,se)=>{var Ee=new XMLHttpRequest;Ee.open("GET",V,!0),Ee.responseType="arraybuffer",Ee.onload=()=>{if(Ee.status==200||Ee.status==0&&Ee.response){z(Ee.response);return}se()},Ee.onerror=se,Ee.send(null)},I=V=>document.title=V);var D=t.print||console.log.bind(console),O=t.printErr||console.warn.bind(console);Object.assign(t,a),a=null,t.arguments&&(u=t.arguments),t.thisProgram&&(l=t.thisProgram),t.quit&&(i=t.quit);var P=4,F;t.wasmBinary&&(F=t.wasmBinary);var M=t.noExitRuntime||!0;typeof WebAssembly!="object"&&_n("no native wasm support detected");var U,H=!1,X;function ae(V,z){V||_n(z)}var pe=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function Ae(V,z,se){z>>>=0;for(var Ee=z+se,qe=z;V[qe]&&!(qe>=Ee);)++qe;if(qe-z>16&&V.buffer&&pe)return pe.decode(V.subarray(z,qe));for(var Ke="";z<qe;){var Ie=V[z++];if(!(Ie&128)){Ke+=String.fromCharCode(Ie);continue}var ve=V[z++]&63;if((Ie&224)==192){Ke+=String.fromCharCode((Ie&31)<<6|ve);continue}var ut=V[z++]&63;if((Ie&240)==224?Ie=(Ie&15)<<12|ve<<6|ut:Ie=(Ie&7)<<18|ve<<12|ut<<6|V[z++]&63,Ie<65536)Ke+=String.fromCharCode(Ie);else{var cr=Ie-65536;Ke+=String.fromCharCode(55296|cr>>10,56320|cr&1023)}}return Ke}function ce(V,z){return V>>>=0,V?Ae(tt,V,z):""}function De(V,z,se,Ee){if(se>>>=0,!(Ee>0))return 0;for(var qe=se,Ke=se+Ee-1,Ie=0;Ie<V.length;++Ie){var ve=V.charCodeAt(Ie);if(ve>=55296&&ve<=57343){var ut=V.charCodeAt(++Ie);ve=65536+((ve&1023)<<10)|ut&1023}if(ve<=127){if(se>=Ke)break;z[se++>>>0]=ve}else if(ve<=2047){if(se+1>=Ke)break;z[se++>>>0]=192|ve>>6,z[se++>>>0]=128|ve&63}else if(ve<=65535){if(se+2>=Ke)break;z[se++>>>0]=224|ve>>12,z[se++>>>0]=128|ve>>6&63,z[se++>>>0]=128|ve&63}else{if(se+3>=Ke)break;z[se++>>>0]=240|ve>>18,z[se++>>>0]=128|ve>>12&63,z[se++>>>0]=128|ve>>6&63,z[se++>>>0]=128|ve&63}}return z[se>>>0]=0,se-qe}function Qe(V,z,se){return De(V,tt,z,se)}var pt,Rt,tt,st,Fe,wr,pr,rn,Iu;function Cu(V){pt=V,t.HEAP8=Rt=new Int8Array(V),t.HEAP16=st=new Int16Array(V),t.HEAP32=wr=new Int32Array(V),t.HEAPU8=tt=new Uint8Array(V),t.HEAPU16=Fe=new Uint16Array(V),t.HEAPU32=pr=new Uint32Array(V),t.HEAPF32=rn=new Float32Array(V),t.HEAPF64=Iu=new Float64Array(V)}var Vd=t.INITIAL_MEMORY||16777216,Hl,ql=[],Kl=[],Nt=[],jl=!1;function Xl(){return M}function Yl(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Zl(t.preRun.shift());nn(ql)}function Ud(){jl=!0,nn(Kl)}function Ql(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)ep(t.postRun.shift());nn(Nt)}function Zl(V){ql.unshift(V)}function Jl(V){Kl.unshift(V)}function ep(V){Nt.unshift(V)}var Tt=0,ua=null,Tn=null;function tp(V){Tt++,t.monitorRunDependencies&&t.monitorRunDependencies(Tt)}function rp(V){if(Tt--,t.monitorRunDependencies&&t.monitorRunDependencies(Tt),Tt==0&&(ua!==null&&(clearInterval(ua),ua=null),Tn)){var z=Tn;Tn=null,z()}}function _n(V){t.onAbort&&t.onAbort(V),V="Aborted("+V+")",O(V),H=!0,X=1,V+=". Build with -sASSERTIONS for more info.";var z=new WebAssembly.RuntimeError(V);throw o(z),z}var Wd="data:application/octet-stream;base64,";function ko(V){return V.startsWith(Wd)}function la(V){return V.startsWith("file://")}var _t;_t="tfjs-backend-wasm.wasm",ko(_t)||(_t=g(_t));function np(V){try{if(V==_t&&F)return new Uint8Array(F);if(b)return b(V);throw"both async and sync fetching of the wasm failed"}catch(z){_n(z)}}function Gd(){if(!F&&(c||m)){if(typeof fetch=="function"&&!la(_t))return fetch(_t,{credentials:"same-origin"}).then(function(V){if(!V.ok)throw"failed to load wasm binary file at '"+_t+"'";return V.arrayBuffer()}).catch(function(){return np(_t)});if(x)return new Promise(function(V,z){x(_t,function(se){V(new Uint8Array(se))},z)})}return Promise.resolve().then(function(){return np(_t)})}function zd(){var V={env:Nu,wasi_snapshot_preview1:Nu};function z(Ie,ve){var ut=Ie.exports;t.asm=ut,U=t.asm.memory,Cu(U.buffer),Hl=t.asm.__indirect_function_table,Jl(t.asm.__wasm_call_ctors),rp("wasm-instantiate")}tp("wasm-instantiate");function se(Ie){z(Ie.instance)}function Ee(Ie){return Gd().then(function(ve){return WebAssembly.instantiate(ve,V)}).then(function(ve){return ve}).then(Ie,function(ve){O("failed to asynchronously prepare wasm: "+ve),_n(ve)})}function qe(){return!F&&typeof WebAssembly.instantiateStreaming=="function"&&!ko(_t)&&!la(_t)&&!f&&typeof fetch=="function"?fetch(_t,{credentials:"same-origin"}).then(function(Ie){var ve=WebAssembly.instantiateStreaming(Ie,V);return ve.then(se,function(ut){return O("wasm streaming compile failed: "+ut),O("falling back to ArrayBuffer instantiation"),Ee(se)})}):Ee(se)}if(t.instantiateWasm)try{var Ke=t.instantiateWasm(V,z);return Ke}catch(Ie){O("Module.instantiateWasm callback failed with error: "+Ie),o(Ie)}return qe().catch(o),{}}var Mw,kn;function pa(V){this.name="ExitStatus",this.message="Program terminated with exit("+V+")",this.status=V}function nn(V){for(;V.length>0;)V.shift()(t)}function Hd(){_n("")}function op(){return 4294901760}function Eo(){return op()}function qd(V,z,se){tt.copyWithin(V>>>0,z>>>0,z+se>>>0)}function sp(V){try{return U.grow(V-pt.byteLength+65535>>>16),Cu(U.buffer),1}catch{}}function ca(V){var z=tt.length;V=V>>>0;var se=op();if(V>se)return!1;let Ee=(ut,cr)=>ut+(cr-ut%cr)%cr;for(var qe=1;qe<=4;qe*=2){var Ke=z*(1+.2/qe);Ke=Math.min(Ke,V+100663296);var Ie=Math.min(se,Ee(Math.max(V,Ke),65536)),ve=sp(Ie);if(ve)return!0}return!1}var kt={varargs:void 0,get:function(){kt.varargs+=4;var V=wr[kt.varargs-4>>>2];return V},getStr:function(V){var z=ce(V);return z}};function ap(V){return 52}function Kd(V,z,se,Ee,qe){return 70}var jd=[null,[],[]];function Lw(V,z){var se=jd[V];z===0||z===10?((V===1?D:O)(Ae(se,0)),se.length=0):se.push(z)}function Bw(V,z,se,Ee){for(var qe=0,Ke=0;Ke<se;Ke++){var Ie=pr[z>>>2],ve=pr[z+4>>>2];z+=8;for(var ut=0;ut<ve;ut++)Lw(V,tt[Ie+ut>>>0]);qe+=ve}return pr[Ee>>>2]=qe,0}function ip(V){var z=t["_"+V];return z}function $o(V,z){Rt.set(V,z>>>0)}function Xd(V,z,se,Ee,qe){var Ke={string:Dt=>{var $n=0;if(Dt!=null&&Dt!==0){var Cp=(Dt.length<<2)+1;$n=$u(Cp),Qe(Dt,$n,Cp)}return $n},array:Dt=>{var $n=$u(Dt.length);return $o(Dt,$n),$n}};function Ie(Dt){return z==="string"?ce(Dt):z==="boolean"?!!Dt:Dt}var ve=ip(V),ut=[],cr=0;if(Ee)for(var on=0;on<Ee.length;on++){var Ip=Ke[se[on]];Ip?(cr===0&&(cr=wp()),ut[on]=Ip(Ee[on])):ut[on]=Ee[on]}var Au=ve.apply(null,ut);function yx(Dt){return cr!==0&&vp(cr),Ie(Dt)}return Au=yx(Au),Au}function Yd(V,z,se,Ee){se=se||[];var qe=se.every(Ie=>Ie==="number"||Ie==="boolean"),Ke=z!=="string";return Ke&&qe&&!Ee?ip(V):function(){return Xd(V,z,se,arguments,Ee)}}var Nu={abort:Hd,emscripten_get_heap_max:Eo,emscripten_memcpy_big:qd,emscripten_resize_heap:ca,fd_close:ap,fd_seek:Kd,fd_write:Bw},Qd=zd(),up=t.___wasm_call_ctors=function(){return(up=t.___wasm_call_ctors=t.asm.__wasm_call_ctors).apply(null,arguments)},lp=t._init=function(){return(lp=t._init=t.asm.init).apply(null,arguments)},Zd=t._init_with_threads_count=function(){return(Zd=t._init_with_threads_count=t.asm.init_with_threads_count).apply(null,arguments)},pp=t._get_threads_count=function(){return(pp=t._get_threads_count=t.asm.get_threads_count).apply(null,arguments)},Jd=t._register_tensor=function(){return(Jd=t._register_tensor=t.asm.register_tensor).apply(null,arguments)},me=t._dispose_data=function(){return(me=t._dispose_data=t.asm.dispose_data).apply(null,arguments)},Tu=t._dispose=function(){return(Tu=t._dispose=t.asm.dispose).apply(null,arguments)},eh=t._Abs=function(){return(eh=t._Abs=t.asm.Abs).apply(null,arguments)},cp=t._Acos=function(){return(cp=t._Acos=t.asm.Acos).apply(null,arguments)},ma=t._Acosh=function(){return(ma=t._Acosh=t.asm.Acosh).apply(null,arguments)},th=t._Add=function(){return(th=t._Add=t.asm.Add).apply(null,arguments)},rh=t._AddN=function(){return(rh=t._AddN=t.asm.AddN).apply(null,arguments)},nh=t._All=function(){return(nh=t._All=t.asm.All).apply(null,arguments)},oh=t._Any=function(){return(oh=t._Any=t.asm.Any).apply(null,arguments)},sh=t._ArgMax=function(){return(sh=t._ArgMax=t.asm.ArgMax).apply(null,arguments)},mp=t._ArgMin=function(){return(mp=t._ArgMin=t.asm.ArgMin).apply(null,arguments)},fp=t._Asin=function(){return(fp=t._Asin=t.asm.Asin).apply(null,arguments)},ah=t._Asinh=function(){return(ah=t._Asinh=t.asm.Asinh).apply(null,arguments)},ih=t._Atan=function(){return(ih=t._Atan=t.asm.Atan).apply(null,arguments)},uh=t._Atan2=function(){return(uh=t._Atan2=t.asm.Atan2).apply(null,arguments)},_u=t._Atanh=function(){return(_u=t._Atanh=t.asm.Atanh).apply(null,arguments)},lh=t._AvgPool=function(){return(lh=t._AvgPool=t.asm.AvgPool).apply(null,arguments)},ph=t._AvgPool3D=function(){return(ph=t._AvgPool3D=t.asm.AvgPool3D).apply(null,arguments)},ch=t._AvgPool3DGrad=function(){return(ch=t._AvgPool3DGrad=t.asm.AvgPool3DGrad).apply(null,arguments)},Ao=t._AvgPoolGrad=function(){return(Ao=t._AvgPoolGrad=t.asm.AvgPoolGrad).apply(null,arguments)},mh=t._BatchMatMul=function(){return(mh=t._BatchMatMul=t.asm.BatchMatMul).apply(null,arguments)},fh=t._Bincount=function(){return(fh=t._Bincount=t.asm.Bincount).apply(null,arguments)},dp=t._BitwiseAnd=function(){return(dp=t._BitwiseAnd=t.asm.BitwiseAnd).apply(null,arguments)},dh=t._Ceil=function(){return(dh=t._Ceil=t.asm.Ceil).apply(null,arguments)},ku=t._ClipByValue=function(){return(ku=t._ClipByValue=t.asm.ClipByValue).apply(null,arguments)},hh=t._Conv2D=function(){return(hh=t._Conv2D=t.asm.Conv2D).apply(null,arguments)},gh=t._Conv2DBackpropInput=function(){return(gh=t._Conv2DBackpropInput=t.asm.Conv2DBackpropInput).apply(null,arguments)},xh=t._Conv3D=function(){return(xh=t._Conv3D=t.asm.Conv3D).apply(null,arguments)},En=t._Conv3DBackpropFilterV2=function(){return(En=t._Conv3DBackpropFilterV2=t.asm.Conv3DBackpropFilterV2).apply(null,arguments)},Eu=t._Conv3DBackpropInputV2=function(){return(Eu=t._Conv3DBackpropInputV2=t.asm.Conv3DBackpropInputV2).apply(null,arguments)},yh=t._Cos=function(){return(yh=t._Cos=t.asm.Cos).apply(null,arguments)},bh=t._Cosh=function(){return(bh=t._Cosh=t.asm.Cosh).apply(null,arguments)},wh=t._CropAndResize=function(){return(wh=t._CropAndResize=t.asm.CropAndResize).apply(null,arguments)},vh=t._Cumprod=function(){return(vh=t._Cumprod=t.asm.Cumprod).apply(null,arguments)},hp=t._Cumsum=function(){return(hp=t._Cumsum=t.asm.Cumsum).apply(null,arguments)},gp=t._DenseBincount=function(){return(gp=t._DenseBincount=t.asm.DenseBincount).apply(null,arguments)},Sh=t._DepthToSpace=function(){return(Sh=t._DepthToSpace=t.asm.DepthToSpace).apply(null,arguments)},Ih=t._DepthwiseConv2dNative=function(){return(Ih=t._DepthwiseConv2dNative=t.asm.DepthwiseConv2dNative).apply(null,arguments)},xp=t._Diag=function(){return(xp=t._Diag=t.asm.Diag).apply(null,arguments)},yp=t._Dilation2D=function(){return(yp=t._Dilation2D=t.asm.Dilation2D).apply(null,arguments)},Ch=t._Dilation2DBackpropFilter=function(){return(Ch=t._Dilation2DBackpropFilter=t.asm.Dilation2DBackpropFilter).apply(null,arguments)},Nh=t._Dilation2DBackpropInput=function(){return(Nh=t._Dilation2DBackpropInput=t.asm.Dilation2DBackpropInput).apply(null,arguments)},Th=t._Elu=function(){return(Th=t._Elu=t.asm.Elu).apply(null,arguments)},_h=t._EluGrad=function(){return(_h=t._EluGrad=t.asm.EluGrad).apply(null,arguments)},bp=t._Equal=function(){return(bp=t._Equal=t.asm.Equal).apply(null,arguments)},Vw=t._Erf=function(){return(Vw=t._Erf=t.asm.Erf).apply(null,arguments)},kh=t._Exp=function(){return(kh=t._Exp=t.asm.Exp).apply(null,arguments)},Eh=t._Expm1=function(){return(Eh=t._Expm1=t.asm.Expm1).apply(null,arguments)},$h=t._FlipLeftRight=function(){return($h=t._FlipLeftRight=t.asm.FlipLeftRight).apply(null,arguments)},Ah=t._Floor=function(){return(Ah=t._Floor=t.asm.Floor).apply(null,arguments)},Rh=t._FloorDiv=function(){return(Rh=t._FloorDiv=t.asm.FloorDiv).apply(null,arguments)},Dh=t._FusedBatchNorm=function(){return(Dh=t._FusedBatchNorm=t.asm.FusedBatchNorm).apply(null,arguments)},Fh=t._FusedConv2D=function(){return(Fh=t._FusedConv2D=t.asm.FusedConv2D).apply(null,arguments)},Oh=t._FusedDepthwiseConv2D=function(){return(Oh=t._FusedDepthwiseConv2D=t.asm.FusedDepthwiseConv2D).apply(null,arguments)},Ph=t._Gather=function(){return(Ph=t._Gather=t.asm.Gather).apply(null,arguments)},Mh=t._GatherNd=function(){return(Mh=t._GatherNd=t.asm.GatherNd).apply(null,arguments)},Lh=t._Greater=function(){return(Lh=t._Greater=t.asm.Greater).apply(null,arguments)},Bh=t._GreaterEqual=function(){return(Bh=t._GreaterEqual=t.asm.GreaterEqual).apply(null,arguments)},Vh=t._IsFinite=function(){return(Vh=t._IsFinite=t.asm.IsFinite).apply(null,arguments)},Uh=t._IsInf=function(){return(Uh=t._IsInf=t.asm.IsInf).apply(null,arguments)},Wh=t._IsNan=function(){return(Wh=t._IsNan=t.asm.IsNan).apply(null,arguments)},Gh=t._LRN=function(){return(Gh=t._LRN=t.asm.LRN).apply(null,arguments)},zh=t._LRNGrad=function(){return(zh=t._LRNGrad=t.asm.LRNGrad).apply(null,arguments)},Hh=t._LeakyRelu=function(){return(Hh=t._LeakyRelu=t.asm.LeakyRelu).apply(null,arguments)},qh=t._Less=function(){return(qh=t._Less=t.asm.Less).apply(null,arguments)},Kh=t._LessEqual=function(){return(Kh=t._LessEqual=t.asm.LessEqual).apply(null,arguments)},jh=t._LinSpace=function(){return(jh=t._LinSpace=t.asm.LinSpace).apply(null,arguments)},Xh=t._Log=function(){return(Xh=t._Log=t.asm.Log).apply(null,arguments)},Yh=t._Log1p=function(){return(Yh=t._Log1p=t.asm.Log1p).apply(null,arguments)},Qh=t._LogicalAnd=function(){return(Qh=t._LogicalAnd=t.asm.LogicalAnd).apply(null,arguments)},Zh=t._LogicalNot=function(){return(Zh=t._LogicalNot=t.asm.LogicalNot).apply(null,arguments)},Jh=t._LogicalOr=function(){return(Jh=t._LogicalOr=t.asm.LogicalOr).apply(null,arguments)},eg=t._LogicalXor=function(){return(eg=t._LogicalXor=t.asm.LogicalXor).apply(null,arguments)},tg=t._Max=function(){return(tg=t._Max=t.asm.Max).apply(null,arguments)},rg=t._MaxPool=function(){return(rg=t._MaxPool=t.asm.MaxPool).apply(null,arguments)},ng=t._MaxPool3D=function(){return(ng=t._MaxPool3D=t.asm.MaxPool3D).apply(null,arguments)},og=t._MaxPool3DGrad=function(){return(og=t._MaxPool3DGrad=t.asm.MaxPool3DGrad).apply(null,arguments)},sg=t._MaxPoolGrad=function(){return(sg=t._MaxPoolGrad=t.asm.MaxPoolGrad).apply(null,arguments)},ag=t._MaxPoolWithArgmax=function(){return(ag=t._MaxPoolWithArgmax=t.asm.MaxPoolWithArgmax).apply(null,arguments)},ig=t._Maximum=function(){return(ig=t._Maximum=t.asm.Maximum).apply(null,arguments)},ug=t._Mean=function(){return(ug=t._Mean=t.asm.Mean).apply(null,arguments)},lg=t._Min=function(){return(lg=t._Min=t.asm.Min).apply(null,arguments)},pg=t._Minimum=function(){return(pg=t._Minimum=t.asm.Minimum).apply(null,arguments)},cg=t._MirrorPad=function(){return(cg=t._MirrorPad=t.asm.MirrorPad).apply(null,arguments)},mg=t._Mod=function(){return(mg=t._Mod=t.asm.Mod).apply(null,arguments)},fg=t._Multinomial=function(){return(fg=t._Multinomial=t.asm.Multinomial).apply(null,arguments)},dg=t._Multiply=function(){return(dg=t._Multiply=t.asm.Multiply).apply(null,arguments)},hg=t._Neg=function(){return(hg=t._Neg=t.asm.Neg).apply(null,arguments)},gg=t._NonMaxSuppressionV3=function(){return(gg=t._NonMaxSuppressionV3=t.asm.NonMaxSuppressionV3).apply(null,arguments)},xg=t._NonMaxSuppressionV4=function(){return(xg=t._NonMaxSuppressionV4=t.asm.NonMaxSuppressionV4).apply(null,arguments)},yg=t._NonMaxSuppressionV5=function(){return(yg=t._NonMaxSuppressionV5=t.asm.NonMaxSuppressionV5).apply(null,arguments)},bg=t._NotEqual=function(){return(bg=t._NotEqual=t.asm.NotEqual).apply(null,arguments)},wg=t._OneHot=function(){return(wg=t._OneHot=t.asm.OneHot).apply(null,arguments)},vg=t._PadV2=function(){return(vg=t._PadV2=t.asm.PadV2).apply(null,arguments)},Sg=t._Pow=function(){return(Sg=t._Pow=t.asm.Pow).apply(null,arguments)},Ig=t._Prelu=function(){return(Ig=t._Prelu=t.asm.Prelu).apply(null,arguments)},Cg=t._Prod=function(){return(Cg=t._Prod=t.asm.Prod).apply(null,arguments)},Ng=t._RealDiv=function(){return(Ng=t._RealDiv=t.asm.RealDiv).apply(null,arguments)},Tg=t._Reciprocal=function(){return(Tg=t._Reciprocal=t.asm.Reciprocal).apply(null,arguments)},_g=t._Relu=function(){return(_g=t._Relu=t.asm.Relu).apply(null,arguments)},kg=t._Relu6=function(){return(kg=t._Relu6=t.asm.Relu6).apply(null,arguments)},Eg=t._ResizeBilinear=function(){return(Eg=t._ResizeBilinear=t.asm.ResizeBilinear).apply(null,arguments)},$g=t._ResizeBilinearGrad=function(){return($g=t._ResizeBilinearGrad=t.asm.ResizeBilinearGrad).apply(null,arguments)},Ag=t._ResizeNearestNeighbor=function(){return(Ag=t._ResizeNearestNeighbor=t.asm.ResizeNearestNeighbor).apply(null,arguments)},Rg=t._ResizeNearestNeighborGrad=function(){return(Rg=t._ResizeNearestNeighborGrad=t.asm.ResizeNearestNeighborGrad).apply(null,arguments)},Dg=t._Reverse=function(){return(Dg=t._Reverse=t.asm.Reverse).apply(null,arguments)},Fg=t._RotateWithOffset=function(){return(Fg=t._RotateWithOffset=t.asm.RotateWithOffset).apply(null,arguments)},Og=t._Round=function(){return(Og=t._Round=t.asm.Round).apply(null,arguments)},Pg=t._Rsqrt=function(){return(Pg=t._Rsqrt=t.asm.Rsqrt).apply(null,arguments)},Mg=t._ScatterNd=function(){return(Mg=t._ScatterNd=t.asm.ScatterNd).apply(null,arguments)},Lg=t._SearchSorted=function(){return(Lg=t._SearchSorted=t.asm.SearchSorted).apply(null,arguments)},Bg=t._SelectV2=function(){return(Bg=t._SelectV2=t.asm.SelectV2).apply(null,arguments)},Vg=t._Selu=function(){return(Vg=t._Selu=t.asm.Selu).apply(null,arguments)},Ug=t._Sigmoid=function(){return(Ug=t._Sigmoid=t.asm.Sigmoid).apply(null,arguments)},Wg=t._Sign=function(){return(Wg=t._Sign=t.asm.Sign).apply(null,arguments)},Gg=t._Sin=function(){return(Gg=t._Sin=t.asm.Sin).apply(null,arguments)},zg=t._Sinh=function(){return(zg=t._Sinh=t.asm.Sinh).apply(null,arguments)},Hg=t._Softmax=function(){return(Hg=t._Softmax=t.asm.Softmax).apply(null,arguments)},qg=t._Softplus=function(){return(qg=t._Softplus=t.asm.Softplus).apply(null,arguments)},Kg=t._SparseFillEmptyRows=function(){return(Kg=t._SparseFillEmptyRows=t.asm.SparseFillEmptyRows).apply(null,arguments)},jg=t._SparseReshape=function(){return(jg=t._SparseReshape=t.asm.SparseReshape).apply(null,arguments)},Xg=t._SparseSegmentReduction=function(){return(Xg=t._SparseSegmentReduction=t.asm.SparseSegmentReduction).apply(null,arguments)},Yg=t._SparseToDense=function(){return(Yg=t._SparseToDense=t.asm.SparseToDense).apply(null,arguments)},Qg=t._Sqrt=function(){return(Qg=t._Sqrt=t.asm.Sqrt).apply(null,arguments)},Zg=t._Square=function(){return(Zg=t._Square=t.asm.Square).apply(null,arguments)},Jg=t._SquaredDifference=function(){return(Jg=t._SquaredDifference=t.asm.SquaredDifference).apply(null,arguments)},ex=t._Step=function(){return(ex=t._Step=t.asm.Step).apply(null,arguments)},tx=t._StridedSlice=function(){return(tx=t._StridedSlice=t.asm.StridedSlice).apply(null,arguments)},rx=t._Sub=function(){return(rx=t._Sub=t.asm.Sub).apply(null,arguments)},nx=t._Sum=function(){return(nx=t._Sum=t.asm.Sum).apply(null,arguments)},ox=t._Tan=function(){return(ox=t._Tan=t.asm.Tan).apply(null,arguments)},sx=t._Tanh=function(){return(sx=t._Tanh=t.asm.Tanh).apply(null,arguments)},ax=t._TensorScatterUpdate=function(){return(ax=t._TensorScatterUpdate=t.asm.TensorScatterUpdate).apply(null,arguments)},ix=t._Tile=function(){return(ix=t._Tile=t.asm.Tile).apply(null,arguments)},ux=t._TopK=function(){return(ux=t._TopK=t.asm.TopK).apply(null,arguments)},lx=t._Transform=function(){return(lx=t._Transform=t.asm.Transform).apply(null,arguments)},px=t._Transpose=function(){return(px=t._Transpose=t.asm.Transpose).apply(null,arguments)},cx=t.__FusedMatMul=function(){return(cx=t.__FusedMatMul=t.asm._FusedMatMul).apply(null,arguments)},mx=t._malloc=function(){return(mx=t._malloc=t.asm.malloc).apply(null,arguments)},fx=t._free=function(){return(fx=t._free=t.asm.free).apply(null,arguments)},dx=t.___errno_location=function(){return(dx=t.___errno_location=t.asm.__errno_location).apply(null,arguments)},wp=t.stackSave=function(){return(wp=t.stackSave=t.asm.stackSave).apply(null,arguments)},vp=t.stackRestore=function(){return(vp=t.stackRestore=t.asm.stackRestore).apply(null,arguments)},$u=t.stackAlloc=function(){return($u=t.stackAlloc=t.asm.stackAlloc).apply(null,arguments)},hx=t.dynCall_iijjiiii=function(){return(hx=t.dynCall_iijjiiii=t.asm.dynCall_iijjiiii).apply(null,arguments)},gx=t.dynCall_jiji=function(){return(gx=t.dynCall_jiji=t.asm.dynCall_jiji).apply(null,arguments)};t.cwrap=Yd;var fa;Tn=function V(){fa||Sp(),fa||(Tn=V)};function Sp(V){if(V=V||u,Tt>0||(Yl(),Tt>0))return;function z(){fa||(fa=!0,t.calledRun=!0,!H&&(Ud(),n(t),t.onRuntimeInitialized&&t.onRuntimeInitialized(),Ql()))}t.setStatus?(t.setStatus("Running..."),setTimeout(function(){setTimeout(function(){t.setStatus("")},1),z()},1)):z()}if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.pop()();Sp();var da;s&&(da={uncaughtException:process.listeners("uncaughtException").filter(function(V){return!s.uncaughtException.indexOf(V)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(V){return!s.unhandledRejection.indexOf(V)>-1})});var ha;if(typeof e<"u")ha=e;else if(typeof WasmBackendModuleThreadedSimd<"u")ha=WasmBackendModuleThreadedSimd;else throw new Error("Could not find wasm module in post.js");if(da){var xx=ha._dispose;ha._dispose=function(){xx(),da.uncaughtException.forEach(function(V){process.removeListener("uncaughtException",V)}),da.unhandledRejection.forEach(function(V){process.removeListener("unhandledRejection",V)})}}return e.ready})})();typeof Pd=="object"&&typeof Iw=="object"?Iw.exports=Sw:typeof define=="function"&&define.amd?define([],function(){return Sw}):typeof Pd=="object"&&(Pd.WasmBackendModule=Sw)});p();p();p();p();p();var Ro=class{constructor(e,t){this.backend=e,this.dataMover=t,this.data=new WeakMap,this.dataIdsCount=0}get(e){return this.data.has(e)||this.dataMover.moveData(this.backend,e),this.data.get(e)}set(e,t){this.dataIdsCount++,this.data.set(e,t)}has(e){return this.data.has(e)}delete(e){return this.dataIdsCount--,this.data.delete(e)}numDataIds(){return this.dataIdsCount}},an=class{refCount(e){return Jt("refCount")}incRef(e){return Jt("incRef")}timerAvailable(){return!0}time(e){return Jt("time")}read(e){return Jt("read")}readSync(e){return Jt("readSync")}readToGPU(e,t){return Jt("readToGPU")}numDataIds(){return Jt("numDataIds")}disposeData(e,t){return Jt("disposeData")}write(e,t,n){return Jt("write")}move(e,t,n,o,s){return Jt("move")}createTensorFromGPUData(e,t,n){return Jt("createTensorFromGPUData")}memory(){return Jt("memory")}floatPrecision(){return Jt("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return Jt("dispose")}};function Jt(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}p();p();function Qw(r){let e=r.length,t=0;for(;e>0;)t=Math.random()*e|0,e--,Ap(r,e,t)}function zF(r,e){if(r.length!==e.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${e.length}`);let t=r.length,n=0;for(;t>0;)n=Math.random()*t|0,t--,Ap(r,t,n),Ap(e,t,n)}function xa(r,e,t){return Math.max(r,Math.min(e,t))}function HF(r){return r%2===0?r:r+1}function Ap(r,e,t){let n=r[e];r[e]=r[t],r[t]=n}function qF(r){let e=0;for(let t=0;t<r.length;t++)e+=r[t];return e}function KF(r,e){let t=Math.random();return e*t+(1-t)*r}function jF(r,e){let t=0;for(let n=0;n<r.length;n++){let o=Number(r[n])-Number(e[n]);t+=o*o}return t}function E(r,e){if(!r)throw new Error(typeof e=="string"?e:e())}function je(r,e,t=""){E(er(r,e),()=>t+` Shapes ${r} and ${e} must match`)}function fr(r){E(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function ge(r){if(r.length===0)return 1;let e=r[0];for(let t=1;t<r.length;t++)e*=r[t];return e}function XF(r){return r.length===0}function Sx(r,e){if(r===e)return!0;if(r==null||e==null||r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==null&&e[t]!==null&&r[t]!==e[t])return!1;return!0}function er(r,e){if(r===e)return!0;if(r==null||e==null||r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0}function un(r){return r%1===0}function YF(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let e=Math.exp(2*r);return(e-1)/(e+1)}}function QF(r){let e=Math.ceil(Math.sqrt(r));return[e,Math.ceil(r/e)]}function ZF(r){let e=new Uint32Array(r);for(let t=0;t<r;++t)e[t]=t;return Qw(e),e}function Fo(r,e){return e<=r.length?r:r+" ".repeat(e-r.length)}function JF(r,e=o=>0,t,n){return new Promise((o,s)=>{let a=0,u=()=>{if(r()){o();return}a++;let l=e(a);if(t!=null&&a>=t){s();return}n!=null?n(u,l):setTimeout(u,l)};u()})}function eO(r,e){let t=1,n=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)t*=r[s];else if(r[s]===-1){if(n!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${n} and dim ${s}`);n=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(n===-1){if(e>0&&e!==t)throw Error(`Size(${e}) must match the product of shape ${r}`);return r}if(t===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(e%t!==0)throw Error(`The implicit shape can't be a fractional number. Got ${e} / ${t}`);let o=r.slice();return o[n]=e/t,o}function An(r,e){let t=e.length;return r=r==null?e.map((n,o)=>o):[].concat(r),E(r.every(n=>n>=-t&&n<t),()=>`All values in axis param must be in range [-${t}, ${t}) but got axis ${r}`),E(r.every(n=>un(n)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(n=>n<0?t+n:n)}function Ix(r,e){let t=[],n=[],o=e!=null&&Array.isArray(e)&&e.length===0,s=e==null||o?null:An(e,r).sort(),a=0;for(let u=0;u<r.length;++u){if(s!=null){if(s[a]===u&&r[u]!==1)throw new Error(`Can't squeeze axis ${u} since its dim '${r[u]}' is not 1`);(s[a]==null||s[a]>u)&&r[u]===1&&(t.push(r[u]),n.push(u)),s[a]<=u&&a++}r[u]!==1&&(t.push(r[u]),n.push(u))}return{newShape:t,keptDims:n}}function Cx(r,e){return Rp(r,e)}function Rp(r,e){let t=null;if(r==null||r==="float32")t=new Float32Array(e);else if(r==="int32")t=new Int32Array(e);else if(r==="bool")t=new Uint8Array(e);else if(r==="string")t=new Array(e);else throw new Error(`Unknown data type ${r}`);return t}function Nx(r,e){for(let t=0;t<r.length;t++){let n=r[t];if(isNaN(n)||!isFinite(n))throw Error(`A tensor of type ${e} being uploaded contains ${n}.`)}}function Tx(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function tO(r,e){return!(e==="complex64"||e==="float32"&&r!=="complex64"||e==="int32"&&r!=="float32"&&r!=="complex64"||e==="bool"&&r==="bool")}function ya(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function _x(r){if(r==null)return 0;let e=0;return r.forEach(t=>e+=t.length),e}function ba(r){return typeof r=="string"||r instanceof String}function Zw(r){return typeof r=="boolean"}function Jw(r){return typeof r=="number"}function Rn(r){return Array.isArray(r)?Rn(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":Jw(r)?"float32":ba(r)?"string":Zw(r)?"bool":"float32"}function wa(r){return!!(r&&r.constructor&&r.call&&r.apply)}function va(r,e){for(let t=e;t<r;++t)if(r%t===0)return t;return r}function Vr(r){let e=r.length;if(e<2)return[];let t=new Array(e-1);t[e-2]=r[e-1];for(let n=e-3;n>=0;--n)t[n]=t[n+1]*r[n+1];return t}function ev(r,e,t,n=!1){let o=new Array;if(e.length===1){let s=e[0]*(n?2:1);for(let a=0;a<s;a++)o[a]=t[r+a]}else{let s=e[0],a=e.slice(1),u=a.reduce((l,i)=>l*i)*(n?2:1);for(let l=0;l<s;l++)o[l]=ev(r+l*u,a,t,n)}return o}function Do(r,e,t=!1){if(r.length===0)return e[0];let n=r.reduce((o,s)=>o*s)*(t?2:1);if(n===0)return[];if(n!==e.length)throw new Error(`[${r}] does not match the input size ${e.length}${t?" for a complex tensor":""}.`);return ev(0,r,e,t)}function rO(r,e){if(Array.isArray(r))return r;if(e==="float32")return r instanceof Float32Array?r:new Float32Array(r);if(e==="int32")return r instanceof Int32Array?r:new Int32Array(r);if(e==="bool"||e==="string")return Uint8Array.from(new Int32Array(r));throw new Error(`Unknown dtype ${e}`)}function Du(r,e){let t=Sa(r,e);for(let n=0;n<t.length;n++)t[n]=1;return t}function Sa(r,e){if(e==null||e==="float32"||e==="complex64")return new Float32Array(r);if(e==="int32")return new Int32Array(r);if(e==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${e}`)}function nO(r,e){let t=r.reduce((n,o)=>n*o,1);if(e==null||e==="float32")return Do(r,new Float32Array(t));if(e==="int32")return Do(r,new Int32Array(t));if(e==="bool")return Do(r,new Uint8Array(t));throw new Error(`Unknown data type ${e}`)}function Ve(r){r.forEach(e=>{E(Number.isInteger(e)&&e>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function oO(r,e,t){if(e===0)return 0;if(e===1)return r[0];let n=r[r.length-1];for(let o=0;o<r.length-1;++o)n+=t[o]*r[o];return n}function sO(r,e,t){if(e===0)return[];if(e===1)return[r];let n=new Array(e);for(let o=0;o<n.length-1;++o)n[o]=Math.floor(r/t[o]),r-=n[o]*t[o];return n[n.length-1]=r,n}function Oo(r){return r&&r.then&&typeof r.then=="function"}var tv="tfjsflags",Fu=class{constructor(e){this.global=e,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=iO,this.populateURLFlags()}setPlatform(e,t){this.platform!=null&&(R().getBool("IS_TEST")||R().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${e}.`)),this.platformName=e,this.platform=t}registerFlag(e,t,n){if(this.flagRegistry[e]={evaluationFn:t,setHook:n},this.urlFlags[e]!=null){let o=this.urlFlags[e];R().getBool("IS_TEST")||R().getBool("PROD")||console.warn(`Setting feature override from URL ${e}: ${o}.`),this.set(e,o)}}async getAsync(e){return e in this.flags?this.flags[e]:(this.flags[e]=await this.evaluateFlag(e),this.flags[e])}get(e){if(e in this.flags)return this.flags[e];let t=this.evaluateFlag(e);if(Oo(t))throw new Error(`Flag ${e} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[e]=t,this.flags[e]}getNumber(e){return this.get(e)}getBool(e){return this.get(e)}getString(e){return this.get(e)}getFlags(){return this.flags}get features(){return this.flags}set(e,t){if(this.flagRegistry[e]==null)throw new Error(`Cannot set flag ${e} as it has not been registered.`);this.flags[e]=t,this.flagRegistry[e].setHook!=null&&this.flagRegistry[e].setHook(t)}evaluateFlag(e){if(this.flagRegistry[e]==null)throw new Error(`Cannot evaluate flag '${e}': no evaluation function found.`);return this.flagRegistry[e].evaluationFn()}setFlags(e){this.flags=Object.assign({},e)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let e=this.getQueryParams(this.global.location.search);tv in e&&e[tv].split(",").forEach(n=>{let[o,s]=n.split(":");this.urlFlags[o]=lO(o,s)})}};function iO(r){let e={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(t,...n)=>(uO(e,n[0],n[1]),n.join("="))),e}function uO(r,e,t){r[decodeURIComponent(e)]=decodeURIComponent(t||"")}function lO(r,e){let t=e.toLowerCase();return t==="true"||t==="false"?t==="true":`${+t}`===t?+t:e}function R(){return kx}var kx=null;function rv(r){kx=r}p();var Ex;function $x(){if(Ex==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");Ex=r}return Ex}function pO(){let r=$x();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function Ou(r,e){let t=pO();if(t.has(r))return t.get(r);{let n=e();return t.set(r,n),t.get(r)}}p();var Ia="Acos",Ca="Acosh";var Po="AddN";var Na="ArgMax",Ta="ArgMin",_a="Asin",ka="Asinh",Ea="Atan",$a="Atanh",Aa="Atan2",Mo="AvgPool",Dp="AvgPoolGrad",Ra="AvgPool3D",Fp="AvgPool3DGrad",Lo="BatchMatMul",Da="BatchToSpaceND",Bo="Bincount",Dn="BitwiseAnd";var Fa="BroadcastArgs",ln="Cast",Fn="Ceil",Vo="ClipByValue",Pu="Complex",Op="ComplexAbs",Oa="Concat",Uo="Conv2D",Pp="Conv2DBackpropFilter",Wo="Conv2DBackpropInput",Go="Conv3D",Mu="Conv3DBackpropFilterV2",zo="Conv3DBackpropInputV2";var Pa="Cosh",Ho="Cumprod",qo="Cumsum",Ko="CropAndResize",Ma="DenseBincount",jo="DepthToSpace",Xo="DepthwiseConv2dNative",Mp="DepthwiseConv2dNativeBackpropFilter",Lp="DepthwiseConv2dNativeBackpropInput",La="Diag",Yo="Dilation2D",Ax="Dilation2DBackpropInput",Rx="Dilation2DBackpropFilter",Dx="Draw",Ba="RealDiv",Bp="Einsum";var Lu="EluGrad";var On="Equal";var Va="ExpandDims",Pn="Expm1";var Ua="Fill",Qo="FlipLeftRight",Mn="Floor",Ln="FloorDiv",Zo="FusedBatchNorm",Wa="GatherV2",Jo="GatherNd",Bn="Greater",Vn="GreaterEqual",pn="Identity",Vp="IFFT",Up="Imag",Ga="IsFinite",za="IsInf",Ha="IsNan",es="LeakyRelu",Un="Less",Wn="LessEqual",ts="LinSpace";var qa="Log1p",Ka="LogicalAnd",ja="LogicalNot",Xa="LogicalOr",nv="LogicalXor";var Bu="LRNGrad";var Gn="Maximum",rs="MaxPool",Wp="MaxPoolGrad",Ya="MaxPool3D",Gp="MaxPool3DGrad",Qa="MaxPoolWithArgmax",ns="Mean";var zn="Minimum",os="MirrorPad";var ss="Multinomial",Hn="Multiply";var qn="NotEqual",as="NonMaxSuppressionV3",is="NonMaxSuppressionV4",us="NonMaxSuppressionV5",Za="OnesLike",ls="OneHot",Ja="Pack",ps="PadV2";var cs="Prelu",Kn="Prod",zp="RaggedGather",Hp="RaggedRange",qp="RaggedTensorToTensor",ei="Range",Vu="Real",ti="Reciprocal",ri="Relu",ni="Reshape",ms="ResizeNearestNeighbor",Uu="ResizeNearestNeighborGrad",fs="ResizeBilinear",Wu="ResizeBilinearGrad",oi="Relu6",ds="Reverse",si="Round",jn="Rsqrt",hs="ScatterNd",gs="TensorScatterUpdate",xs="SearchSorted",ai="Select",ii="Selu",ys="Slice";var ui="Sinh",li="Sign",Xn="Sigmoid",pi="Softplus",Yn="Sqrt";var ci="SpaceToBatchND",mi="SplitV",bs="Softmax",fi="SparseFillEmptyRows",ws="SparseReshape",di="SparseSegmentMean",hi="SparseSegmentSum",vs="SparseToDense",Qn="SquaredDifference",Kp="Square",gi="StaticRegexReplace",Ss="StridedSlice",xi="StringNGrams",yi="StringSplit",bi="StringToHashBucketFast";var wi="Tanh",cn="Tile",Is="TopK",Cs="Transform",mn="Transpose",vi="Unique",Si="Unpack",jp="UnsortedSegmentSum";var Ii="ZerosLike",Ns="Step",Gu="FromPixels",Ts="RotateWithOffset",Zn="_FusedMatMul",Jn="FusedConv2D",eo="FusedDepthwiseConv2D";p();p();function fn(...r){R().getBool("IS_TEST")||R().getBool("PROD")||console.warn(...r)}function cO(...r){R().getBool("IS_TEST")||R().getBool("PROD")||console.log(...r)}var Xp=Ou("kernelRegistry",()=>new Map),mO=Ou("gradRegistry",()=>new Map);function Ci(r,e){let t=sv(r,e);return Xp.get(t)}function Fx(r){return mO.get(r)}function Ox(r){let e=Xp.entries(),t=[];for(;;){let{done:n,value:o}=e.next();if(n)break;let[s,a]=o,[u]=s.split("_");u===r&&t.push(a)}return t}function Yp(r){let{kernelName:e,backendName:t}=r,n=sv(e,t);Xp.has(n)&&fn(`The kernel '${e}' for backend '${t}' is already registered`),Xp.set(n,r)}function sv(r,e){return`${e}_${r}`}p();var v={};Re(v,{arraysEqual:()=>er,arraysEqualWithNull:()=>Sx,assert:()=>E,assertNonNegativeIntegerDimensions:()=>Ve,assertNonNull:()=>fr,assertShapesMatch:()=>je,bytesFromStringArray:()=>_x,bytesPerElement:()=>ya,checkConversionForErrors:()=>Nx,clamp:()=>xa,computeStrides:()=>Vr,convertBackendValuesAndArrayBuffer:()=>rO,createScalarValue:()=>bO,createShuffledIndices:()=>ZF,decodeString:()=>Ei,distSquared:()=>jF,encodeString:()=>ki,fetch:()=>vO,fingerPrint64:()=>yO,flatten:()=>ro,getArrayFromDType:()=>Rp,getTypedArrayFromDType:()=>Cx,hasEncodingLoss:()=>tO,hexToLong:()=>zu,indexToLoc:()=>sO,inferDtype:()=>Rn,inferFromImplicitShape:()=>eO,isBoolean:()=>Zw,isFunction:()=>wa,isInt:()=>un,isNumber:()=>Jw,isPromise:()=>Oo,isScalarShape:()=>XF,isString:()=>ba,isTypedArray:()=>Et,isValidDtype:()=>Tx,locToIndex:()=>oO,makeOnesTypedArray:()=>Du,makeZerosNestedTypedArray:()=>nO,makeZerosTypedArray:()=>Sa,nearestDivisor:()=>va,nearestLargerEven:()=>HF,now:()=>As,parseAxisParam:()=>An,randUniform:()=>KF,repeatedTry:()=>JF,rightPad:()=>Fo,shuffle:()=>Qw,shuffleCombo:()=>zF,sizeFromShape:()=>ge,sizeToSquarishShape:()=>QF,squeezeShape:()=>Ix,sum:()=>qF,swap:()=>Ap,tanh:()=>YF,toNestedArray:()=>Do,toTypedArray:()=>_i});p();p();function Qp(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}p();var Bx=Ru(gv());var $s=Bx.default||Bx;function zu(r){return $s.fromString(r,!0,16)}var yv=zu("c3a5c85c97cb3127"),Es=zu("b492b66fbe98f273"),Ft=zu("9ae16a3b2f90404f");function Lx(r){return r.xor(r.shru(47))}function bv(r,e,t){let n=r.slice(e,e+t);return $s.fromBytes(Array.from(n),!0,!0)}function Ue(r,e){return bv(r,e,8)}function xv(r,e){return bv(r,e,4)}function dt(r,e){return e===0?r:r.shru(e).or(r.shl(64-e))}function to(r,e,t=zu("9ddfea08eb382d69")){let n=r.xor(e).mul(t);n=n.xor(n.shru(47));let o=e.xor(n).mul(t);return o=o.xor(o.shru(47)),o=o.mul(t),o}function dO(r,e,t,n,o,s){o=o.add(r),s=dt(s.add(o).add(n),21);let a=o;return o=o.add(e),o=o.add(t),s=s.add(dt(o,44)),[o.add(n),s.add(a)]}function Jp(r,e,t,n){return dO(Ue(r,e),Ue(r,e+8),Ue(r,e+16),Ue(r,e+24),t,n)}function hO(r,e=r.length){if(e>=8){let t=Ft.add(e*2),n=Ue(r,0).add(Ft),o=Ue(r,e-8),s=dt(o,37).mul(t).add(n),a=dt(n,25).add(o).mul(t);return to(s,a,t)}if(e>=4){let t=Ft.add(e*2),n=xv(r,0);return to(n.shl(3).add(e),xv(r,e-4),t)}if(e>0){let t=r[0],n=r[e>>1],o=r[e-1],s=t+(n<<8),a=e+(o<<2);return Lx(Ft.mul(s).xor(yv.mul(a))).mul(Ft)}return Ft}function gO(r,e=r.length){let t=Ft.add(e*2),n=Ue(r,0).mul(Es),o=Ue(r,8),s=Ue(r,e-8).mul(t),a=Ue(r,e-16).mul(Ft);return to(dt(n.add(o),43).add(dt(s,30)).add(a),n.add(dt(o.add(Ft),18)).add(s),t)}function xO(r,e=r.length){let t=Ft.add(e*2),n=Ue(r,0).mul(Ft),o=Ue(r,8),s=Ue(r,e-8).mul(t),a=Ue(r,e-16).mul(Ft),u=dt(n.add(o),43).add(dt(s,30)).add(a),l=to(u,n.add(dt(o.add(Ft),18)).add(s),t),i=Ue(r,16).mul(t),c=Ue(r,24),m=u.add(Ue(r,e-32)).mul(t),f=l.add(Ue(r,e-24)).mul(t);return to(dt(i.add(c),43).add(dt(m,30)).add(f),i.add(dt(c.add(n),18)).add(m),t)}function yO(r,e=r.length){let t=$s.fromNumber(81,!0);if(e<=32)return e<=16?hO(r,e):gO(r,e);if(e<=64)return xO(r,e);let n=t,o=t.mul(Es).add(113),s=Lx(o.mul(Ft).add(113)).mul(Ft),a=[$s.UZERO,$s.UZERO],u=[$s.UZERO,$s.UZERO];n=n.mul(Ft).add(Ue(r,0));let l=0,i=(e-1>>6)*64,c=i+(e-1&63)-63;do n=dt(n.add(o).add(a[0]).add(Ue(r,l+8)),37).mul(Es),o=dt(o.add(a[1]).add(Ue(r,l+48)),42).mul(Es),n=n.xor(u[1]),o=o.add(a[0]).add(Ue(r,l+40)),s=dt(s.add(u[0]),33).mul(Es),a=Jp(r,l,a[1].mul(Es),n.add(u[0])),u=Jp(r,l+32,s.add(u[1]),o.add(Ue(r,l+16))),[s,n]=[n,s],l+=64;while(l!==i);let m=Es.add(s.and(255).shl(1));return l=c,u[0]=u[0].add(e-1&63),a[0]=a[0].add(u[0]),u[0]=u[0].add(a[0]),n=dt(n.add(o).add(a[0]).add(Ue(r,l+8)),37).mul(m),o=dt(o.add(a[1]).add(Ue(r,l+48)),42).mul(m),n=n.xor(u[1].mul(9)),o=o.add(a[0].mul(9).add(Ue(r,l+40))),s=dt(s.add(u[0]),33).mul(m),a=Jp(r,l,a[1].mul(m),n.add(u[0])),u=Jp(r,l+32,s.add(u[1]),o.add(Ue(r,l+16))),[s,n]=[n,s],to(to(a[0],u[0],m).add(Lx(o).mul(yv)).add(s),to(a[1],u[1],m).add(n),m)}function bO(r,e){return e==="string"?ki(r):_i([r],e)}function wO(r,e){return r instanceof Float32Array&&e==="float32"||r instanceof Int32Array&&e==="int32"||r instanceof Uint8Array&&e==="bool"}function _i(r,e){if(e==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=ro(r)),R().getBool("DEBUG")&&Nx(r,e),wO(r,e))return r;if(e==null||e==="float32"||e==="complex64")return new Float32Array(r);if(e==="int32")return new Int32Array(r);if(e==="bool"){let t=new Uint8Array(r.length);for(let n=0;n<t.length;++n)Math.round(r[n])!==0&&(t[n]=1);return t}else throw new Error(`Unknown data type ${e}`)}function As(){return R().platform.now()}function vO(r,e){return R().platform.fetch(r,e)}function ki(r,e="utf-8"){return e=e||"utf-8",R().platform.encode(r,e)}function Ei(r,e="utf-8"){return e=e||"utf-8",R().platform.decode(r,e)}function Et(r){return R().platform.isTypedArray!=null?R().platform.isTypedArray(r):Qp(r)}function ro(r,e=[],t=!1){if(e==null&&(e=[]),typeof r=="boolean"||typeof r=="number"||typeof r=="string"||Oo(r)||r==null||Et(r)&&t)e.push(r);else if(Array.isArray(r)||Et(r))for(let n=0;n<r.length;++n)ro(r[n],e,t);else{let n=-1;for(let o of Object.keys(r))/^([1-9]+[0-9]*|0)$/.test(o)&&(n=Math.max(n,Number(o)));for(let o=0;o<=n;o++)ro(r[o],e,t)}return e}var ec=class{constructor(e,t){this.backendTimer=e,this.logger=t,t==null&&(this.logger=new Vx)}profileKernel(e,t,n){let o,s=()=>{o=n()},a,u=As();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let i of o)i.dataSync();a=Promise.resolve({kernelMs:As()-u})}if(R().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let i=0;i<o.length;i++){let c=o[i];c.data().then(m=>{SO(m,c.dtype,e)})}return{kernelName:e,outputs:o,inputs:t,timeMs:a.then(i=>i.kernelMs),extraInfo:a.then(i=>i.getExtraProfileInfo!=null?i.getExtraProfileInfo():"")}}logKernelProfile(e){let{kernelName:t,outputs:n,timeMs:o,inputs:s,extraInfo:a}=e;n.forEach(u=>{Promise.all([u.data(),o,a]).then(l=>{this.logger.logKernelProfile(t,u,l[0],l[1],s,l[2])})})}};function SO(r,e,t){if(e!=="float32")return!1;for(let n=0;n<r.length;n++){let o=r[n];if(isNaN(o)||!isFinite(o))return console.warn(`Found ${o} in the result of '${t}'`),!0}return!1}var Vx=class{logKernelProfile(e,t,n,o,s,a){let u=typeof o=="number"?Fo(`${o}ms`,9):o.error,l=Fo(e,25),i=t.rank,c=t.size,m=Fo(t.shape.toString(),14),f="";for(let d in s){let g=s[d];if(g!=null){let y=g.shape||t.shape,x=y.length;f+=`${d}: ${x}D ${x>0?y:""} `}}console.log(`%c${l}	%c${u}	%c${i}D ${m}	%c${c}	%c${f}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};p();function wv(r,e,t){let n={},o={};for(let l=0;l<e.length;l++)n[e[l].id]=!0;for(let l=0;l<r.length;l++){let i=r[l],c=i.inputs;for(let m in c){let f=c[m],d=!1;for(let g=0;g<e.length;g++)if(n[f.id]){i.outputs.forEach(y=>n[y.id]=!0),d=!0,o[i.id]=!0;break}if(d)break}}let s={};s[t.id]=!0;let a={};for(let l=r.length-1;l>=0;l--){let i=r[l],c=i.inputs;for(let m=0;m<i.outputs.length;m++)if(s[i.outputs[m].id]){for(let f in c)s[c[f].id]=!0,a[i.id]=!0;break}}let u=[];for(let l=0;l<r.length;l++){let i=r[l];if(o[i.id]&&a[i.id]){let c={};for(let f in i.inputs){let d=i.inputs[f];n[d.id]&&(c[f]=d)}let m=Object.assign({},i);m.inputs=c,m.outputs=i.outputs,u.push(m)}}return u}function vv(r,e,t,n){for(let o=e.length-1;o>=0;o--){let s=e[o],a=[];if(s.outputs.forEach(l=>{let i=r[l.id];i!=null?a.push(i):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let u=s.gradient(a);for(let l in s.inputs){if(!(l in u))throw new Error(`Cannot backprop through input ${l}. Available gradients found: ${Object.keys(u)}.`);let i=t(()=>u[l]());if(i.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${l} must have 'float32' dtype, but has '${i.dtype}'`);let c=s.inputs[l];if(!er(i.shape,c.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${l}' has shape '${i.shape}', which does not match the shape of the input '${c.shape}'`);if(r[c.id]==null)r[c.id]=i;else{let m=r[c.id];r[c.id]=n(m,i),m.dispose()}}}}p();p();var Sv=20,Hu=3,Ux=7;function Iv(r,e,t,n){let o=Vr(e),s=IO(r,e,t,o),a=e.length,u=tc(r,e,t,o,s),l=["Tensor"];return n&&(l.push(`  dtype: ${t}`),l.push(`  rank: ${a}`),l.push(`  shape: [${e}]`),l.push("  values:")),l.push(u.map(i=>"    "+i).join(`
`)),l.join(`
`)}function IO(r,e,t,n){let o=ge(e),s=n[n.length-1],a=new Array(s).fill(0),u=e.length,l=t==="complex64"?Ku(r):r;if(u>1)for(let i=0;i<o/s;i++){let c=i*s;for(let m=0;m<s;m++)a[m]=Math.max(a[m],qu(l[c+m],0,t).length)}return a}function qu(r,e,t){let n;return Array.isArray(r)?n=`${parseFloat(r[0].toFixed(Ux))} + ${parseFloat(r[1].toFixed(Ux))}j`:ba(r)?n=`'${r}'`:t==="bool"?n=Cv(r):n=parseFloat(r.toFixed(Ux)).toString(),Fo(n,e)}function Cv(r){return r===0?"false":"true"}function tc(r,e,t,n,o,s=!0){let a=t==="complex64"?2:1,u=e[0],l=e.length;if(l===0){if(t==="complex64"){let y=Ku(r);return[qu(y[0],0,t)]}return t==="bool"?[Cv(r[0])]:[r[0].toString()]}if(l===1){if(u>Sv){let x=Hu*a,b=Array.from(r.slice(0,x)),I=Array.from(r.slice((u-Hu)*a,u*a));return t==="complex64"&&(b=Ku(b),I=Ku(I)),["["+b.map((N,k)=>qu(N,o[k],t)).join(", ")+", ..., "+I.map((N,k)=>qu(N,o[u-Hu+k],t)).join(", ")+"]"]}return["["+(t==="complex64"?Ku(r):Array.from(r)).map((x,b)=>qu(x,o[b],t)).join(", ")+"]"]}let i=e.slice(1),c=n.slice(1),m=n[0]*a,f=[];if(u>Sv){for(let y=0;y<Hu;y++){let x=y*m,b=x+m;f.push(...tc(r.slice(x,b),i,t,c,o,!1))}f.push("...");for(let y=u-Hu;y<u;y++){let x=y*m,b=x+m;f.push(...tc(r.slice(x,b),i,t,c,o,y===u-1))}}else for(let y=0;y<u;y++){let x=y*m,b=x+m;f.push(...tc(r.slice(x,b),i,t,c,o,y===u-1))}let d=l===2?",":"";f[0]="["+(u>0?f[0]+d:"");for(let y=1;y<f.length-1;y++)f[y]=" "+f[y]+d;let g=`,
`;for(let y=2;y<l;y++)g+=`
`;return f[f.length-1]=" "+f[f.length-1]+"]"+(s?"":g),f}function Ku(r){let e=[];for(let t=0;t<r.length;t+=2)e.push([r[t],r[t+1]]);return e}var dr=class{constructor(e,t,n){if(this.dtype=t,this.shape=e.slice(),this.size=ge(e),n!=null){let o=n.length;E(o===this.size,()=>`Length of values '${o}' does not match the size inferred by the shape '${this.size}'.`)}if(t==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=n||Rp(t,this.size),this.strides=Vr(e)}set(e,...t){t.length===0&&(t=[0]),E(t.length===this.rank,()=>`The number of provided coordinates (${t.length}) must match the rank (${this.rank})`);let n=this.locToIndex(t);this.values[n]=e}get(...e){e.length===0&&(e=[0]);let t=0;for(let o of e){if(o<0||o>=this.shape[t]){let s=`Requested out of range element at ${e}.   Buffer shape=${this.shape}`;throw new Error(s)}t++}let n=e[e.length-1];for(let o=0;o<e.length-1;++o)n+=this.strides[o]*e[o];return this.values[n]}locToIndex(e){if(this.rank===0)return 0;if(this.rank===1)return e[0];let t=e[e.length-1];for(let n=0;n<e.length-1;++n)t+=this.strides[n]*e[n];return t}indexToLoc(e){if(this.rank===0)return[];if(this.rank===1)return[e];let t=new Array(this.shape.length);for(let n=0;n<t.length-1;++n)t[n]=Math.floor(e/this.strides[n]),e-=t[n]*this.strides[n];return t[t.length-1]=e,t}get rank(){return this.shape.length}toTensor(){return Rr().makeTensor(this.values,this.shape,this.dtype)}},Rr=null,$i=null,CO=null;function Nv(r){Rr=r}function Tv(r){$i=r}function _v(r){CO=r}var Pe=class{constructor(e,t,n,o){this.kept=!1,this.isDisposedInternal=!1,this.shape=e.slice(),this.dtype=t||"float32",this.size=ge(e),this.strides=Vr(e),this.dataId=n,this.id=o,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let e=await this.data();return $i.buffer(this.shape,this.dtype,e)}bufferSync(){return $i.buffer(this.shape,this.dtype,this.dataSync())}async array(){let e=await this.data();return Do(this.shape,e,this.dtype==="complex64")}arraySync(){return Do(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let e=Rr().read(this.dataId);if(this.dtype==="string"){let t=await e;try{return t.map(n=>Ei(n))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return e}dataToGPU(e){return this.throwIfDisposed(),Rr().readToGPU(this.dataId,e)}dataSync(){this.throwIfDisposed();let e=Rr().readSync(this.dataId);if(this.dtype==="string")try{return e.map(t=>Ei(t))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return e}async bytes(){this.throwIfDisposed();let e=await Rr().read(this.dataId);return this.dtype==="string"?e:new Uint8Array(e.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),Rr().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(e=!1){return $i.print(this,e)}clone(){return this.throwIfDisposed(),$i.clone(this)}toString(e=!1){let t=this.dataSync();return Iv(t,this.shape,this.dtype,e)}cast(e){return this.throwIfDisposed(),$i.cast(this,e)}variable(e=!0,t,n){return this.throwIfDisposed(),Rr().makeVariable(this,e,t,n)}};Object.defineProperty(Pe,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function Wx(){return Ou("Tensor",()=>Pe)}Wx();var dn=class extends Pe{constructor(e,t,n,o){super(e.shape,e.dtype,e.dataId,o),this.trainable=t,this.name=n}assign(e){if(e.dtype!==this.dtype)throw new Error(`dtype of the new value (${e.dtype}) and previous value (${this.dtype}) must match`);if(!er(e.shape,this.shape))throw new Error(`shape of the new value (${e.shape}) and previous value (${this.shape}) must match`);Rr().disposeTensor(this),this.dataId=e.dataId,Rr().incRef(this,null)}dispose(){Rr().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(dn,Symbol.hasInstance,{value:r=>r instanceof Pe&&r.assign!=null&&r.assign instanceof Function});p();p();var Gx;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Gx||(Gx={}));var zx;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(zx||(zx={}));var Hx;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(Hx||(Hx={}));var qx;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(qx||(qx={}));var Kx;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(Kx||(Kx={}));var NO={float32:qx,int32:zx,bool:Hx,complex64:Kx};function $t(r,e){if(r==="string"||e==="string"){if(r==="string"&&e==="string")return"string";throw new Error(`Can not upcast ${r} with ${e}`)}return NO[r][e]}function Rs(r){return $t(r,"int32")}function rc(r){return r!=null&&typeof r=="object"&&"texture"in r&&r.texture instanceof WebGLTexture}function nc(r){return typeof GPUBuffer<"u"&&r!=null&&typeof r=="object"&&"buffer"in r&&r.buffer instanceof GPUBuffer}function de(r,e){if(r.dtype===e.dtype)return[r,e];let t=$t(r.dtype,e.dtype);return[r.cast(t),e.cast(t)]}function kv(r,e){E(r.dtype===e.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${e.dtype}) input must match`)}function oc(r){let e=[];return Ev(r,e,new Set),e}function Ev(r,e,t){if(r==null)return;if(r instanceof Pe){e.push(r);return}if(!TO(r))return;let n=r;for(let o in n){let s=n[o];t.has(s)||(t.add(s),Ev(s,e,t))}}function TO(r){return Array.isArray(r)||typeof r=="object"}function jx(r){return r.kernelName!=null}var sc=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(e=>e.name)))}}}dispose(){for(let e in this.registeredVariables)this.registeredVariables[e].dispose()}},ju=class r{constructor(e){this.ENV=e,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new sc}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let n=e[t];if(await this.initializeBackend(n).success){await this.setBackend(n);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:e,asyncInit:t}=this.initializeBackendsAndReturnBest();if(t)throw new Error(`The highest priority backend '${e}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(e)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(e){if(!(e in this.registry))if(e in this.registryFactory){let{asyncInit:t}=this.initializeBackend(e);if(t)return null}else return null;return this.registry[e]}findBackendFactory(e){return e in this.registryFactory?this.registryFactory[e].factory:null}registerBackend(e,t,n=1){return e in this.registryFactory?(fn(`${e} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[e]={factory:t,priority:n},!0)}async setBackend(e){if(this.registryFactory[e]==null)throw new Error(`Backend name '${e}' not found in registry`);if(this.backendName=e,this.registry[e]==null){this.backendInstance=null;let{success:t,asyncInit:n}=this.initializeBackend(e);if(!(n?await t:t))return!1}return this.backendInstance=this.registry[e],this.setupRegisteredKernels(),this.profiler=new ec(this.backendInstance),!0}setupRegisteredKernels(){Ox(this.backendName).forEach(t=>{t.setupFunc!=null&&t.setupFunc(this.backendInstance)})}disposeRegisteredKernels(e){Ox(e).forEach(n=>{n.disposeFunc!=null&&n.disposeFunc(this.registry[e])})}initializeBackend(e){let t=this.registryFactory[e];if(t==null)throw new Error(`Cannot initialize backend ${e}, no registration found.`);try{let n=t.factory();if(n&&!(n instanceof an)&&typeof n.then=="function"){let o=++this.pendingBackendInitId,s=n.then(a=>o<this.pendingBackendInitId?!1:(this.registry[e]=a,this.pendingBackendInit=null,!0)).catch(a=>(o<this.pendingBackendInitId||(this.pendingBackendInit=null,fn(`Initialization of backend ${e} failed`),fn(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[e]=n,{success:!0,asyncInit:!1}}catch(n){return fn(`Initialization of backend ${e} failed`),fn(n.stack||n.message),{success:!1,asyncInit:!1}}}removeBackend(e){if(!(e in this.registryFactory))throw new Error(`${e} backend not found in registry`);this.backendName===e&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,e in this.registry&&(this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e]),delete this.registryFactory[e],this.backendName===e&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((e,t)=>this.registryFactory[t].priority-this.registryFactory[e].priority)}initializeBackendsAndReturnBest(){let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let n=e[t],{success:o,asyncInit:s}=this.initializeBackend(n);if(s||o)return{name:n,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(e,t){let n=this.state.tensorInfo.get(t),o=n.backend,s=this.readSync(t),a=o.refCount(t);o.disposeData(t,!0),n.backend=e,e.move(t,s,n.shape,n.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(e,t){let n=null;if(t==null){if(typeof e!="function")throw new Error("Please provide a function to tidy()");t=e}else{if(typeof e!="string"&&!(e instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof t!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");n=e}let o;return this.scopedRun(()=>this.startScope(n),()=>this.endScope(o),()=>(o=t(),o instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),o))}scopedRun(e,t,n){e();try{let o=n();return t(),o}catch(o){throw t(),o}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(e){let t=T.runKernel(pn,{x:e}),n={x:e},o=a=>({x:()=>{let u="float32",l={x:a},i={dtype:u};return T.runKernel(ln,l,i)}}),s=[];return this.addTapeNode(this.state.activeScope.name,n,[t],o,s,{}),t}runKernel(e,t,n){if(this.backendName==null&&this.backend,!(Ci(e,this.backendName)!=null))throw new Error(`Kernel '${e}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:e,inputs:t,attrs:n})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(e,t,n){let o=this.backend.numDataIds(),s=0;n.forEach(l=>{s+=l.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],u=o-t-s-a;if(u>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${u} data ids) after running '${e}'`)}runKernelFunc(e){let t,n=[],o=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let u;this.backendName==null&&this.backend;let l,i=jx(e)?e.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(jx(e)){let{kernelName:g,inputs:y,attrs:x}=e;this.backendName==null&&this.backend;let b=Ci(g,this.backendName);E(b!=null,()=>`Cannot find registered kernel '${g}' for backend '${this.backendName}'`),u=()=>{let I=this.backend.numDataIds();l=b.kernelFunc({inputs:y,attrs:x,backend:this.backend});let N=Array.isArray(l)?l:[l];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(g,I,N);let k=N.map($=>$.rank!=null?$:this.makeTensorFromTensorInfo($));if(o){let $=this.getTensorsForGradient(g,y,k);n=this.saveTensorsForBackwardMode($)}return k}}else{let{forwardFunc:g}=e,y=x=>{o&&(n=x.map(b=>this.keep(this.clone(b))))};u=()=>{let x=this.backend.numDataIds();l=this.tidy(()=>g(this.backend,y));let b=Array.isArray(l)?l:[l];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(i,x,b),b}}let{inputs:c,attrs:m}=e,f=jx(e)?null:e.backwardsFunc,d;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?t=u():(d=this.profiler.profileKernel(i,c,()=>u()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(d),t=d.outputs)}),o&&this.addTapeNode(i,c,t,f,n,m),this.state.profiling&&this.state.activeProfile.kernels.push({name:i,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(c).map(g=>c[g]!=null?c[g].shape:null),outputShapes:t.map(g=>g.shape),kernelTimeMs:d.timeMs,extraInfo:d.extraInfo}),Array.isArray(l)?t:t[0]}saveTensorsForBackwardMode(e){return e.map(n=>this.keep(this.clone(n)))}getTensorsForGradient(e,t,n){let o=Fx(e);if(o!=null){let s=o.inputsToSave||[],a=o.outputsToSave||[],u;o.saveAllInputs?(E(Array.isArray(t),()=>"saveAllInputs is true, expected inputs to be an array."),u=Object.keys(t).map(i=>t[i])):u=s.map(i=>t[i]);let l=n.filter((i,c)=>a[c]);return u.concat(l)}return[]}makeTensor(e,t,n,o){if(e==null)throw new Error("Values passed to engine.makeTensor() are null");n=n||"float32",o=o||this.backend;let s=e;n==="string"&&ba(e[0])&&(s=e.map(l=>ki(l)));let a=o.write(s,t,n),u=new Pe(t,n,a,this.nextTensorId());if(this.trackTensor(u,o),n==="string"){let l=this.state.tensorInfo.get(a),i=_x(s);this.state.numBytes+=i-l.bytes,l.bytes=i}return u}makeTensorFromDataId(e,t,n,o){n=n||"float32";let s={dataId:e,shape:t,dtype:n};return this.makeTensorFromTensorInfo(s,o)}makeTensorFromTensorInfo(e,t){let{dataId:n,shape:o,dtype:s}=e,a=new Pe(o,s,n,this.nextTensorId());return this.trackTensor(a,t),a}makeVariable(e,t=!0,n,o){n=n||this.nextVariableId().toString(),o!=null&&o!==e.dtype&&(e=e.cast(o));let s=new dn(e,t,n,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(e,t){this.state.numTensors++,e.dtype==="string"&&this.state.numStringTensors++;let n=0;e.dtype!=="complex64"&&e.dtype!=="string"&&(n=e.size*ya(e.dtype)),this.state.numBytes+=n,this.state.tensorInfo.has(e.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(e.dataId,{backend:t||this.backend,dtype:e.dtype,shape:e.shape,bytes:n})),e instanceof dn||this.track(e)}incRef(e,t){this.trackTensor(e,t),this.backend.incRef(e.dataId)}removeDataId(e,t){this.state.tensorInfo.has(e)&&this.state.tensorInfo.get(e).backend===t&&(this.state.tensorInfo.delete(e),this.state.numDataBuffers--)}disposeTensor(e){if(!this.state.tensorInfo.has(e.dataId))return;let t=this.state.tensorInfo.get(e.dataId);if(this.state.numTensors--,e.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=t.bytes),e.dtype!=="complex64"&&e.dtype!=="string"){let n=e.size*ya(e.dtype);this.state.numBytes-=n}t.backend.disposeData(e.dataId)&&this.removeDataId(e.dataId,t.backend)}disposeVariables(){for(let e in this.state.registeredVariables){let t=this.state.registeredVariables[e];this.disposeVariable(t)}}disposeVariable(e){this.disposeTensor(e),this.state.registeredVariables[e.name]!=null&&delete this.state.registeredVariables[e.name]}memory(){let e=this.backend.memory();return e.numTensors=this.state.numTensors,e.numDataBuffers=this.state.numDataBuffers,e.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(e.unreliable=!0,e.reasons==null&&(e.reasons=[]),e.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),e}async profile(e){this.state.profiling=!0;let t=this.state.numBytes,n=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await e(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(o=>o.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-t,this.state.activeProfile.newTensors=this.state.numTensors-n;for(let o of this.state.activeProfile.kernels)o.kernelTimeMs=await o.kernelTimeMs,o.extraInfo=await o.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(e,t,n,o,s,a){let u={id:this.state.nextTapeNodeId++,kernelName:e,inputs:t,outputs:n,saved:s},l=Fx(e);l!=null&&(o=l.gradFunc),o!=null&&(u.gradient=i=>(i=i.map((c,m)=>{if(c==null){let f=n[m],d=Sa(f.size,f.dtype);return this.makeTensor(d,f.shape,f.dtype)}return c}),o(i.length>1?i:i[0],s,a))),this.state.activeTape.push(u)}keep(e){return e.kept=!0,e}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(e){let t={track:[],name:"unnamed scope",id:this.state.nextScopeId++};e&&(t.name=e),this.state.scopeStack.push(t),this.state.activeScope=t}endScope(e){let t=oc(e),n=new Set(t.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!n.has(a.id)&&a.dispose()}let o=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],t.forEach(s=>{!s.kept&&s.scopeId===o.id&&this.track(s)})}gradients(e,t,n,o=!1){if(E(t.length>0,()=>"gradients() received an empty list of xs."),n!=null&&n.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${n.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",e));E(s instanceof Pe,()=>"The result y returned by f() must be a tensor.");let a=wv(this.state.activeTape,t,s);if(!o&&a.length===0&&t.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let u={};u[s.id]=n??_O(s.shape),vv(u,a,i=>this.tidy(i),kO);let l=t.map(i=>u[i.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(i=>{for(let c of i.saved)c.dispose()}),this.state.activeTape=null),{value:s,grads:l}})}customGrad(e){return E(wa(e),()=>"The f passed in customGrad(f) must be a function."),(...t)=>{E(t.every(u=>u instanceof Pe),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let n,o={};t.forEach((u,l)=>{o[l]=u});let s=(u,l)=>(n=e(...t,l),E(n.value instanceof Pe,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),E(wa(n.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),n.value),a=(u,l)=>{let i=n.gradFunc(u,l),c=Array.isArray(i)?i:[i];E(c.length===t.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),E(c.every(f=>f instanceof Pe),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let m={};return c.forEach((f,d)=>{m[d]=()=>f}),m};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:o})}}readSync(e){return this.state.tensorInfo.get(e).backend.readSync(e)}read(e){return this.state.tensorInfo.get(e).backend.read(e)}readToGPU(e,t){return this.state.tensorInfo.get(e).backend.readToGPU(e,t)}async time(e){let t=As(),n=await this.backend.time(e);return n.wallMs=As()-t,n}track(e){return this.state.activeScope!=null&&(e.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(e)),e}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new sc;for(let e in this.registry)this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};ju.nextTensorId=0;ju.nextVariableId=0;function _O(r){let e=Du(ge(r),"float32");return T.makeTensor(e,r,"float32")}function Xx(){let r=$x();if(r._tfengine==null){let e=new Fu(r);r._tfengine=new ju(e)}return rv(r._tfengine.ENV),Nv(()=>r._tfengine),r._tfengine}var T=Xx();function kO(r,e){let t={a:r,b:e};return T.runKernel("Add",t)}p();var oo={};Re(oo,{isBrowser:()=>Qx,isMobile:()=>AO,mockIsMobile:()=>$O});p();function EO(){return typeof navigator<"u"&&navigator!=null}var Yx;function $O(r){Yx=r}function AO(r){if(Yx!==void 0)return Yx;if(r||EO()){if(r||(r=navigator),r.product==="ReactNative")return!0;let e=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!e){let t=r;return t.userAgentData&&t.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(e)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(e.substr(0,4))}return!1}function Qx(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var Bt=R();Bt.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});Bt.registerFlag("IS_BROWSER",()=>Qx());Bt.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");Bt.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));Bt.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));Bt.registerFlag("PROD",()=>!1);Bt.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>Bt.getBool("DEBUG"));Bt.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);Bt.registerFlag("IS_TEST",()=>!1);Bt.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>Bt.getBool("DEBUG"));Bt.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);Bt.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);Bt.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);p();p();p();p();p();function Vt(r,e){let t=r;if(Et(r))return e==="string"?[]:[r.length];if(rc(r)){let o=r.channels||"RGBA";return[r.height,r.width*o.length]}else if(nc(r))return[r.buffer.size/(e==null?4:ya(e))];if(!Array.isArray(r))return[];let n=[];for(;Array.isArray(t)||Et(t)&&e!=="string";)n.push(t.length),t=t[0];return Array.isArray(r)&&R().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&Av(r,n,[]),n}function Av(r,e,t){if(t=t||[],!Array.isArray(r)&&!Et(r)){E(e.length===0,()=>`Element arr[${t.join("][")}] is a primitive, but should be an array/TypedArray of ${e[0]} elements`);return}E(e.length>0,()=>`Element arr[${t.join("][")}] should be a primitive, but is an array of ${r.length} elements`),E(r.length===e[0],()=>`Element arr[${t.join("][")}] should have ${e[0]} elements, but has ${r.length} elements`);let n=e.slice(1);for(let o=0;o<r.length;++o)Av(r[o],n,t.concat(o))}function $v(r,e,t,n){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==e||r==="numeric"&&e==="string")throw new Error(`Argument '${t}' passed to '${n}' must be ${r} tensor, but got ${e} tensor`)}}function S(r,e,t,n="numeric"){if(r instanceof Wx())return $v(n,r.dtype,e,t),r;let o=Rn(r);if(o!=="string"&&["bool","int32","float32"].indexOf(n)>=0&&(o=n),$v(n,o,e,t),r==null||!Et(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let l=r==null?"null":r.constructor.name;throw new Error(`Argument '${e}' passed to '${t}' must be a Tensor or TensorLike, but got '${l}'`)}let s=Vt(r,o);!Et(r)&&!Array.isArray(r)&&(r=[r]);let u=o!=="string"?_i(r,o):ro(r,[],!0);return T.makeTensor(u,s,o)}function Ds(r,e,t,n="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${e} passed to ${t} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>S(s,`${e}[${a}]`,t,n))}p();var Zx="__op";function C(r){let e=Object.keys(r);if(e.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${e.length} keys.`);let t=e[0],n=r[t];t.endsWith("_")&&(t=t.substring(0,t.length-1)),t=t+Zx;let o=(...s)=>{T.startScope(t);try{let a=n(...s);return Oo(a)&&console.error("Cannot return a Promise inside of tidy."),T.endScope(a),a}catch(a){throw T.endScope(null),a}};return Object.defineProperty(o,"name",{value:t,configurable:!0}),o}function RO(r,e){let t=S(r,"real","complex"),n=S(e,"imag","complex");je(t.shape,n.shape,`real and imag shapes, ${t.shape} and ${n.shape}, must match in call to tf.complex().`);let o={real:t,imag:n};return T.runKernel(Pu,o)}var Ut=C({complex_:RO});p();p();function Ot(r,e,t,n){if(n==null)n=Rn(r);else if(n==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(nc(r)||rc(r)){if(n!=="float32"&&n!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${n}.`);return T.backend.createTensorFromGPUData(r,e||t,n)}if(!Et(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(e!=null){Ve(e);let o=ge(e),s=ge(t);E(o===s,()=>`Based on the provided shape, [${e}], the tensor should have ${o} values but has ${s}`);for(let a=0;a<t.length;++a){let u=t[a],l=a===t.length-1?u!==ge(e.slice(a)):!0;E(t[a]===e[a]||!l,()=>`Error creating a new Tensor. Inferred shape (${t}) does not match the provided shape (${e}). `)}}return!Et(r)&&!Array.isArray(r)&&(r=[r]),e=e||t,r=n!=="string"?_i(r,n):ro(r,[],!0),T.makeTensor(r,e,n)}function wt(r,e,t){let n=Vt(r,t);return Ot(r,e,n,t)}p();var hn={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};p();var vt=class r{static join(e){return new r(e).slice()}constructor(e){if(this.shards=[],this.previousShardIndex=0,e==null||(e instanceof Array||(e=[e]),e=e.map(n=>Et(n)?n.buffer:n),e.length===0))return;this.bufferUniformSize=e[0].byteLength;let t=0;for(let n=0;n<e.length;n++){let o=e[n];n!==e.length-1&&o.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=t+o.byteLength;this.shards.push({buffer:o,start:t,end:s}),t=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(e=0,t=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(e=isNaN(Number(e))?0:e,t=isNaN(Number(t))?0:t,e=Math.max(0,e),t=Math.min(this.byteLength,t),t<=e)return new ArrayBuffer(0);let n=this.findShardForByte(e);if(n===-1)throw new Error(`Could not find start shard for byte ${e}`);let o=t-e,s=new ArrayBuffer(o),a=new Uint8Array(s),u=0;for(let l=n;l<this.shards.length;l++){let i=this.shards[l],m=e+u-i.start,f=u,g=Math.min(t,i.end)-i.start,y=new Uint8Array(i.buffer,m,g-m);if(a.set(y,f),u+=y.length,t<i.end)break}return s}findShardForByte(e){if(this.shards.length===0||e<0||e>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(e/this.bufferUniformSize),this.previousShardIndex;function t(o){return e<o.start?-1:e>=o.end?1:0}if(t(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let n=DO(this.shards,t);return n===-1?-1:(this.previousShardIndex=n,this.previousShardIndex)}};function DO(r,e){let t=0,n=r.length;for(;t<=n;){let o=Math.floor((n-t)/2)+t,s=e(r[o]);if(s===0)return o;s<0?n=o:t=o+1}return-1}p();function Rv(r){R().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}_v(Rv);function Dr(){return T}function le(r,e){return T.tidy(r,e)}function Je(r){oc(r).forEach(t=>t.dispose())}function Wt(r){return T.keep(r)}function Dv(r){return T.setBackend(r)}function Fv(){return T.ready()}function Ov(){return T.backendName}function ac(r,e,t=1){return T.registerBackend(r,e,t)}function Pv(){return T.backend}var so=4;async function Bv(r,e){let t=[],n=[],o=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<o.length;++a){let u=o[a],l=Array.isArray(r)?r[a].tensor:r[u];if(l.dtype!=="float32"&&l.dtype!=="int32"&&l.dtype!=="bool"&&l.dtype!=="string"&&l.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${u}': ${l.dtype}`);let i={name:u,shape:l.shape,dtype:l.dtype};if(l.dtype==="string"){let c=new Promise(async m=>{let f=await l.bytes(),d=f.reduce((x,b)=>x+b.length,0)+so*f.length,g=new Uint8Array(d),y=0;for(let x=0;x<f.length;x++){let b=f[x],I=new Uint8Array(new Uint32Array([b.length]).buffer);g.set(I,y),y+=so,g.set(b,y),y+=b.length}m(g)});n.push(c)}else n.push(l.data());e!=null&&(i.group=e),t.push(i)}let s=await Promise.all(n);return{data:PO(s),specs:t}}function ic(r,e){let t=new vt(r),n={},o=0;for(let s of e){let a=FO(s,(u,l)=>t.slice(o+u,o+l));n[s.name]=Vv(s,t.slice(o,o+a)),o+=a}return n}function FO(r,e){let t=ge(r.shape),n;if("quantization"in r){let o=r.quantization;n=hn[o.dtype]}else if(r.dtype==="string"){let o=0;for(let s=0;s<t;s++)o+=so+new Uint32Array(e(o,o+so))[0];return o}else n=hn[r.dtype];return t*n}async function OO(r,e){let t=ge(r.shape),n;if("quantization"in r){let o=r.quantization;n=hn[o.dtype]}else if(r.dtype==="string"){let o=0;for(let s=0;s<t;s++)o+=so+new Uint32Array(await e(o,o+so))[0];return o}else n=hn[r.dtype];return t*n}function Vv(r,e){let t=r.name,n=r.dtype,o=r.shape,s=ge(o),a,u=0;if("quantization"in r){let l=r.quantization;if(l.dtype==="uint8"||l.dtype==="uint16"){if(!("min"in l&&"scale"in l))throw new Error(`Weight ${r.name} with quantization ${l.dtype} doesn't have corresponding metadata min and scale.`)}else if(l.dtype==="float16"){if(n!=="float32")throw new Error(`Weight ${r.name} is quantized with ${l.dtype} which only supports weights of type float32 not ${n}.`)}else throw new Error(`Weight ${r.name} has unknown quantization dtype ${l.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let i=hn[l.dtype],c=l.dtype==="uint8"?new Uint8Array(e):new Uint16Array(e);if(n==="float32")if(l.dtype==="uint8"||l.dtype==="uint16"){a=new Float32Array(c.length);for(let m=0;m<c.length;m++){let f=c[m];a[m]=f*l.scale+l.min}}else if(l.dtype==="float16")a=VO()(c);else throw new Error(`Unsupported quantization type ${l.dtype} for weight type float32.`);else if(n==="int32"){if(l.dtype!=="uint8"&&l.dtype!=="uint16")throw new Error(`Unsupported quantization type ${l.dtype} for weight type int32.`);a=new Int32Array(c.length);for(let m=0;m<c.length;m++){let f=c[m];a[m]=Math.round(f*l.scale+l.min)}}else throw new Error(`Unsupported dtype in weight '${t}': ${n}`);u+=s*i}else if(n==="string"){let l=ge(r.shape);a=[];for(let i=0;i<l;i++){let c=new Uint32Array(e.slice(u,u+so))[0];u+=so;let m=new Uint8Array(e.slice(u,u+c));a.push(m),u+=c}}else{let l=hn[n];if(n==="float32")a=new Float32Array(e);else if(n==="int32")a=new Int32Array(e);else if(n==="bool")a=new Uint8Array(e);else if(n==="complex64"){a=new Float32Array(e);let i=new Float32Array(a.length/2),c=new Float32Array(a.length/2);for(let g=0;g<i.length;g++)i[g]=a[g*2],c[g]=a[g*2+1];let m=wt(i,o,"float32"),f=wt(c,o,"float32"),d=Ut(m,f);return m.dispose(),f.dispose(),d}else throw new Error(`Unsupported dtype in weight '${t}': ${n}`);u+=s*l}return wt(a,o,n)}async function Mv(r,e,t){let n=new Uint8Array(e);for(;n.byteLength<t;){let{done:o,value:s}=await r.read();if(o&&s==null){let u=t-n.byteLength;throw new Error(`Reader is done but ${u} bytes are still expected`)}let a=new Uint8Array(n.length+s.byteLength);a.set(n,0),a.set(new Uint8Array(s),n.length),n=a}return n.buffer}async function uc(r,e){let t={},n=r.getReader(),o=new ArrayBuffer(0);for(let s of e){let a=await OO(s,async(i,c)=>(o=await Mv(n,o,c),o.slice(i,c)));o=await Mv(n,o,a);let u=o.slice(0,a);o=o.slice(a);let l=Vv(s,u);if(t[s.name]=l,Ov()==="webgpu"){let i=Pv();"uploadToGPU"in i&&ge(l.shape)>=R().get("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD")&&i.uploadToGPU(l.dataId)}}return t}function PO(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let e=0,t=[];r.forEach(s=>{if(e+=s.byteLength,t.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let n=new Uint8Array(e),o=0;return t.forEach(s=>{n.set(new Uint8Array(s.buffer),o),o+=s.byteLength}),n.buffer}var Jx=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function Lv(r){return Jx?Buffer.byteLength(r,"utf8"):new Blob([r]).size}function Uv(r){if(Jx)return Buffer.from(r).toString("base64");let e=new Uint8Array(r),t="";for(let n=0,o=e.length;n<o;n++)t+=String.fromCharCode(e[n]);return btoa(t)}function Wv(r){if(Jx){let n=Buffer.from(r,"base64");return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength)}let e=atob(r),t=new Uint8Array(e.length);for(let n=0;n<e.length;++n)t.set([e.charCodeAt(n)],n);return t.buffer}function Gv(r){return vt.join(r)}function ey(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let t=r.split("/");return t[t.length-1]}function lc(r,e){let t={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:e};return r.signature!=null&&(t.signature=r.signature),r.userDefinedMetadata!=null&&(t.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(t.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(t.initializerSignature=r.initializerSignature),r.trainingConfig!=null&&(t.trainingConfig=r.trainingConfig),t}function ty(r,e,t){let n={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(n.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!e)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!t)throw new Error("modelJSON has weightsManifest but weightData is null");n.weightSpecs=e,n.weightData=t}return r.signature!=null&&(n.signature=r.signature),r.userDefinedMetadata!=null&&(n.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(n.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(n.initializerSignature=r.initializerSignature),n}async function Ai(r,e){let t,n;return r.weightsManifest!=null&&([t,n]=await e(r.weightsManifest)),ty(r,t,n)}function Ur(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:Lv(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:Lv(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:new vt(r.weightData).byteLength}}function Xu(r){let e=[];for(let t of r)e.push(...t.weights);return e}function MO(){let r=t=>{let n=t<<13,o=0;for(;(n&8388608)===0;)o-=8388608,n<<=1;return n&=-8388609,o+=947912704,n|o},e=new Uint32Array(2048);e[0]=0;for(let t=1;t<1024;t++)e[t]=r(t);for(let t=1024;t<2048;t++)e[t]=939524096+(t-1024<<13);return e}function LO(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let e=1;e<31;e++)r[e]=e<<23;for(let e=33;e<63;e++)r[e]=2147483648+(e-32<<23);return r}function BO(){let r=new Uint32Array(64);for(let e=0;e<64;e++)r[e]=1024;return r[0]=r[32]=0,r}function VO(){let r=MO(),e=LO(),t=BO();return n=>{let o=new ArrayBuffer(4*n.length),s=new Uint32Array(o);for(let a=0;a<n.length;a++){let u=n[a],l=r[t[u>>10]+(u&1023)]+e[u>>10];s[a]=l}return new Float32Array(o)}}p();var mt=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(e){r.getInstance().saveRouters.push(e)}static registerLoadRouter(e){r.getInstance().loadRouters.push(e)}static getSaveHandlers(e){return r.getHandlers(e,"save")}static getLoadHandlers(e,t){return r.getHandlers(e,"load",t)}static getHandlers(e,t,n){let o=[];return(t==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let u=a(e,n);u!==null&&o.push(u)}),o}},zv=r=>mt.registerSaveRouter(r),Hv=r=>mt.registerLoadRouter(r),qv=r=>mt.getSaveHandlers(r),Kv=(r,e)=>mt.getLoadHandlers(r,e);var ry="tensorflowjs",ny=1,Fs="models_store",ao="model_info_store";function jv(){if(!R().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,e=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(e==null)throw new Error("The current browser does not appear to support IndexedDB.");return e}function oy(r){let e=r.result;e.createObjectStore(Fs,{keyPath:"modelPath"}),e.createObjectStore(ao,{keyPath:"modelPath"})}var Wr=class{constructor(e){if(this.indexedDB=jv(),e==null||!e)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=e}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,e)}async load(){return this.databaseAction(this.modelPath)}databaseAction(e,t){return new Promise((n,o)=>{let s=this.indexedDB.open(ry,ny);s.onupgradeneeded=()=>oy(s),s.onsuccess=()=>{let a=s.result;if(t==null){let u=a.transaction(Fs,"readonly"),i=u.objectStore(Fs).get(this.modelPath);i.onsuccess=()=>{if(i.result==null)return a.close(),o(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));n(i.result.modelArtifacts)},i.onerror=c=>(a.close(),o(i.error)),u.oncomplete=()=>a.close()}else{t.weightData=vt.join(t.weightData);let u=Ur(t),l=a.transaction(ao,"readwrite"),i=l.objectStore(ao),c;try{c=i.put({modelPath:this.modelPath,modelArtifactsInfo:u})}catch(f){return o(f)}let m;c.onsuccess=()=>{m=a.transaction(Fs,"readwrite");let f=m.objectStore(Fs),d;try{d=f.put({modelPath:this.modelPath,modelArtifacts:t,modelArtifactsInfo:u})}catch(g){return o(g)}d.onsuccess=()=>n({modelArtifactsInfo:u}),d.onerror=g=>{i=l.objectStore(ao);let y=i.delete(this.modelPath);y.onsuccess=()=>(a.close(),o(d.error)),y.onerror=x=>(a.close(),o(d.error))}},c.onerror=f=>(a.close(),o(c.error)),l.oncomplete=()=>{m==null?a.close():m.oncomplete=()=>a.close()}}},s.onerror=a=>o(s.error)})}};Wr.URL_SCHEME="indexeddb://";var Xv=r=>R().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Wr.URL_SCHEME)?UO(r.slice(Wr.URL_SCHEME.length)):null;mt.registerSaveRouter(Xv);mt.registerLoadRouter(Xv);function UO(r){return new Wr(r)}function WO(r){return r.startsWith(Wr.URL_SCHEME)?r.slice(Wr.URL_SCHEME.length):r}var pc=class{constructor(){this.indexedDB=jv()}async listModels(){return new Promise((e,t)=>{let n=this.indexedDB.open(ry,ny);n.onupgradeneeded=()=>oy(n),n.onsuccess=()=>{let o=n.result,s=o.transaction(ao,"readonly"),u=s.objectStore(ao).getAll();u.onsuccess=()=>{let l={};for(let i of u.result)l[i.modelPath]=i.modelArtifactsInfo;e(l)},u.onerror=l=>(o.close(),t(u.error)),s.oncomplete=()=>o.close()},n.onerror=o=>t(n.error)})}async removeModel(e){return e=WO(e),new Promise((t,n)=>{let o=this.indexedDB.open(ry,ny);o.onupgradeneeded=()=>oy(o),o.onsuccess=()=>{let s=o.result,a=s.transaction(ao,"readwrite"),u=a.objectStore(ao),l=u.get(e),i;l.onsuccess=()=>{if(l.result==null)return s.close(),n(new Error(`Cannot find model with path '${e}' in IndexedDB.`));{let c=u.delete(e),m=()=>{i=s.transaction(Fs,"readwrite");let d=i.objectStore(Fs).delete(e);d.onsuccess=()=>t(l.result.modelArtifactsInfo),d.onerror=g=>n(l.error)};c.onsuccess=m,c.onerror=f=>(m(),s.close(),n(l.error))}},l.onerror=c=>(s.close(),n(l.error)),a.oncomplete=()=>{i==null?s.close():i.oncomplete=()=>s.close()}},o.onerror=s=>n(o.error)})}};p();var gn="/",Ri="tensorflowjs_models",Yv="info",GO="model_topology",zO="weight_specs",HO="weight_data",qO="model_metadata";function Qv(r){return{info:[Ri,r,Yv].join(gn),topology:[Ri,r,GO].join(gn),weightSpecs:[Ri,r,zO].join(gn),weightData:[Ri,r,HO].join(gn),modelMetadata:[Ri,r,qO].join(gn)}}function Zv(r){for(let e of Object.values(r))window.localStorage.removeItem(e)}function KO(r){let e=r.split(gn);if(e.length<3)throw new Error(`Invalid key format: ${r}`);return e.slice(1,e.length-1).join(gn)}function jO(r){return r.startsWith(Gr.URL_SCHEME)?r.slice(Gr.URL_SCHEME.length):r}var Gr=class{constructor(e){if(!R().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,e==null||!e)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=e,this.keys=Qv(this.modelPath)}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let t=JSON.stringify(e.modelTopology),n=JSON.stringify(e.weightSpecs),o=Ur(e),s=vt.join(e.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(o)),this.LS.setItem(this.keys.topology,t),this.LS.setItem(this.keys.weightSpecs,n),this.LS.setItem(this.keys.weightData,Uv(s));let a={format:e.format,generatedBy:e.generatedBy,convertedBy:e.convertedBy,signature:e.signature!=null?e.signature:void 0,userDefinedMetadata:e.userDefinedMetadata!=null?e.userDefinedMetadata:void 0,modelInitializer:e.modelInitializer!=null?e.modelInitializer:void 0,initializerSignature:e.initializerSignature!=null?e.initializerSignature:void 0,trainingConfig:e.trainingConfig!=null?e.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(a)),{modelArtifactsInfo:o}}catch{throw Zv(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${o.modelTopologyBytes}, weightSpecsBytes=${o.weightSpecsBytes}, weightDataBytes=${o.weightDataBytes}.`)}}}async load(){let e=JSON.parse(this.LS.getItem(this.keys.info));if(e==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(e.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let t={},n=JSON.parse(this.LS.getItem(this.keys.topology));if(n==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);t.modelTopology=n;let o=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(o==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);t.weightSpecs=o;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let u=JSON.parse(s);t.format=u.format,t.generatedBy=u.generatedBy,t.convertedBy=u.convertedBy,u.signature!=null&&(t.signature=u.signature),u.userDefinedMetadata!=null&&(t.userDefinedMetadata=u.userDefinedMetadata),u.modelInitializer!=null&&(t.modelInitializer=u.modelInitializer),u.initializerSignature!=null&&(t.initializerSignature=u.initializerSignature),u.trainingConfig!=null&&(t.trainingConfig=u.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return t.weightData=Wv(a),t}};Gr.URL_SCHEME="localstorage://";var Jv=r=>R().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Gr.URL_SCHEME)?XO(r.slice(Gr.URL_SCHEME.length)):null;mt.registerSaveRouter(Jv);mt.registerLoadRouter(Jv);function XO(r){return new Gr(r)}var cc=class{constructor(){E(R().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),E(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let e={},t=Ri+gn,n=gn+Yv;for(let o=0;o<this.LS.length;++o){let s=this.LS.key(o);if(s.startsWith(t)&&s.endsWith(n)){let a=KO(s);e[a]=JSON.parse(this.LS.getItem(s))}}return e}async removeModel(e){e=jO(e);let t=Qv(e);if(this.LS.getItem(t.info)==null)throw new Error(`Cannot find model at path '${e}'`);let n=JSON.parse(this.LS.getItem(t.info));return Zv(t),n}};p();var Di="://",Fr=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(e,t){E(e!=null,()=>"scheme must not be undefined or null."),e.endsWith(Di)&&(e=e.slice(0,e.indexOf(Di))),E(e.length>0,()=>"scheme must not be an empty string.");let n=r.getInstance();E(n.managers[e]==null,()=>`A model store manager is already registered for scheme '${e}'.`),n.managers[e]=t}static getManager(e){let t=r.getInstance().managers[e];if(t==null)throw new Error(`Cannot find model manager for scheme '${e}'`);return t}static getSchemes(){return Object.keys(r.getInstance().managers)}};function mc(r){if(r.indexOf(Di)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${Fr.getSchemes().join(",")}`);return{scheme:r.split(Di)[0],path:r.split(Di)[1]}}async function e0(r,e,t=!1){E(r!==e,()=>`Old path and new path are the same: '${r}'`);let n=mt.getLoadHandlers(r);E(n.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),E(n.length<2,()=>`Copying failed because more than one (${n.length}) load handlers for source URL ${r}.`);let o=n[0],s=mt.getSaveHandlers(e);E(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${e}.`),E(s.length<2,()=>`Copying failed because more than one (${n.length}) save handlers for destination URL ${e}.`);let a=s[0],u=mc(r).scheme,l=mc(r).path,i=u===mc(r).scheme,c=await o.load();t&&i&&await Fr.getManager(u).removeModel(l);let m=await a.save(c);return t&&!i&&await Fr.getManager(u).removeModel(l),m.modelArtifactsInfo}async function t0(){let r=Fr.getSchemes(),e={};for(let t of r){let n=await Fr.getManager(t).listModels();for(let o in n){let s=t+Di+o;e[s]=n[o]}}return e}async function r0(r){let e=mc(r);return Fr.getManager(e.scheme).removeModel(e.path)}async function n0(r,e){return e0(r,e,!1)}async function o0(r,e){return e0(r,e,!0)}var sy=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(e,t){return fetch(e,t)}now(){return performance.now()}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${t}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(e)}decode(e,t){return new TextDecoder(t).decode(e)}setTimeoutCustom(e,t){if(typeof window>"u"||!R().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(e,t);return}this.functionRefs.push(e),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},t),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",n=>{if(n.source===window&&n.data.name===this.messageName){n.stopPropagation();let o=this.functionRefs[n.data.index];o(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(e){return Qp(e)}};if(R().get("IS_BROWSER")){R().setPlatform("browser",new sy);try{Fr.registerManager(Gr.URL_SCHEME,new cc)}catch{}try{Fr.registerManager(Wr.URL_SCHEME,new pc)}catch{}}p();var YO={importFetch:()=>s0()},ay;var iy=class{constructor(){this.util=a0(),this.textEncoder=new this.util.TextEncoder}fetch(e,t){return R().global.fetch!=null?R().global.fetch(e,t):(ay==null&&(ay=YO.importFetch()),ay(e,t))}now(){let e=process.hrtime();return e[0]*1e3+e[1]/1e6}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${t}`);return this.textEncoder.encode(e)}decode(e,t){return e.length===0?"":new this.util.TextDecoder(t).decode(e)}isTypedArray(e){return this.util.types.isFloat32Array(e)||this.util.types.isInt32Array(e)||this.util.types.isUint8Array(e)||this.util.types.isUint8ClampedArray(e)}};R().get("IS_NODE")&&!R().get("IS_BROWSER")&&R().setPlatform("node",new iy);p();function xe(r,e="float32",t){return e=e||"float32",Ve(r),new dr(r,e,t)}p();function QO(r,e){let t=S(r,"x","cast");if(!Tx(e))throw new Error(`Failed to cast to unknown dtype ${e}`);if(e==="string"&&t.dtype!=="string"||e!=="string"&&t.dtype==="string")throw new Error("Only strings can be casted to strings");let n={x:t},o={dtype:e};return T.runKernel(ln,n,o)}var ye=C({cast_:QO});p();function ZO(r){let t={x:S(r,"x","clone","string_or_numeric")};return T.runKernel(pn,t)}var nr=C({clone_:ZO});p();function fc(r,e=!1){console.log(r.toString(e))}Xx();var JO={buffer:xe,cast:ye,clone:nr,print:fc};Tv(JO);p();p();p();function eP(r,e){let t=S(r,"a","add"),n=S(e,"b","add");[t,n]=de(t,n);let o={a:t,b:n};return T.runKernel("Add",o)}var J=C({add_:eP});p();p();function tP(r,e){let t=S(r,"a","floorDiv"),n=S(e,"b","floorDiv");[t,n]=de(t,n);let o={a:t,b:n};return T.runKernel(Ln,o)}var dc=C({floorDiv_:tP});function rP(r,e){let t=S(r,"a","div"),n=S(e,"b","div");if([t,n]=de(t,n),t.dtype==="int32"&&n.dtype==="int32")return dc(t,n);let o={a:t,b:n},s={};return T.runKernel(Ba,o,s)}var be=C({div_:rP});p();function nP(r,e){let t=S(r,"a","mul"),n=S(e,"b","mul");[t,n]=de(t,n);let o={a:t,b:n};return T.runKernel(Hn,o)}var G=C({mul_:nP});p();p();function oP(r){let e=S(r,"x","abs");if(e.dtype==="complex64"){let t={x:e};return T.runKernel(Op,t)}else{let t={x:e};return T.runKernel("Abs",t)}}var ht=C({abs_:oP});p();function sP(r){let t={x:S(r,"x","acos")};return T.runKernel(Ia,t)}var i0=C({acos_:sP});p();function aP(r){let t={x:S(r,"x","acosh")};return T.runKernel(Ca,t)}var u0=C({acosh_:aP});p();function iP(r){E(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),E(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let e=r.map((o,s)=>S(o,`tensors${s}`,"addN")),t=e[0];e.forEach(o=>{if(o.dtype!==t.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),e.forEach(o=>{if(!er(o.shape,t.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let n=e;return T.runKernel(Po,n)}var l0=C({addN_:iP});p();function uP(r,e=null,t=!1){let o={x:S(r,"x","all","bool")},s={axis:e,keepDims:t};return T.runKernel("All",o,s)}var p0=C({all_:uP});p();function lP(r,e=null,t=!1){let o={x:S(r,"x","any","bool")},s={axis:e,keepDims:t};return T.runKernel("Any",o,s)}var c0=C({any_:lP});p();function pP(r,e=0){let n={x:S(r,"x","argMax")},o={axis:e};return T.runKernel(Na,n,o)}var m0=C({argMax_:pP});p();function cP(r,e=0){let n={x:S(r,"x","argMin")},o={axis:e};return T.runKernel(Ta,n,o)}var f0=C({argMin_:cP});p();function mP(r){let t={x:S(r,"x","asin")};return T.runKernel(_a,t)}var d0=C({asin_:mP});p();function fP(r){let t={x:S(r,"x","asinh")};return T.runKernel(ka,t)}var h0=C({asinh_:fP});p();function dP(r){let t={x:S(r,"x","atan")};return T.runKernel(Ea,t)}var g0=C({atan_:dP});p();function hP(r,e){let t=S(r,"a","atan2"),n=S(e,"b","atan2");[t,n]=de(t,n);let o={a:t,b:n};return T.runKernel(Aa,o)}var x0=C({atan2_:hP});p();function gP(r){let t={x:S(r,"x","atanh")};return T.runKernel($a,t)}var y0=C({atanh_:gP});p();p();function xP(r,e,t,n,o="NHWC",s){let a=r[3],u=[...e,a],l=w0(o);return Ps(r,u,t,s,n,null,null,l)}function ly(r,e,t,n,o,s,a="channelsLast"){let[u,l]=Zu(e),i;if(a==="channelsLast")i=[u,l,r[3],r[3]];else if(a==="channelsFirst")i=[u,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return Ps(r,i,t,n,o,s,!1,a)}function yP(r,e,t,n,o,s,a="NDHWC"){let[u,l,i]=uy(e),c,m;if(a==="NDHWC")m="channelsLast",c=[u,l,i,r[4],r[4]];else if(a==="NCDHW")m="channelsFirst",c=[u,l,i,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return b0(r,c,t,n,o,!1,m,s)}function Ps(r,e,t,n,o,s,a=!1,u="channelsLast"){let[l,i,c,m]=[-1,-1,-1,-1];if(u==="channelsLast")[l,i,c,m]=r;else if(u==="channelsFirst")[l,m,i,c]=r;else throw new Error(`Unknown dataFormat ${u}`);let[f,d,,g]=e,[y,x]=Zu(t),[b,I]=Zu(n),N=Oi(f,b),k=Oi(d,I),{padInfo:$,outHeight:D,outWidth:O}=vP(o,i,c,y,x,N,k,s,u),P=a?g*m:g,F;return u==="channelsFirst"?F=[l,P,D,O]:u==="channelsLast"&&(F=[l,D,O,P]),{batchSize:l,dataFormat:u,inHeight:i,inWidth:c,inChannels:m,outHeight:D,outWidth:O,outChannels:P,padInfo:$,strideHeight:y,strideWidth:x,filterHeight:f,filterWidth:d,effectiveFilterHeight:N,effectiveFilterWidth:k,dilationHeight:b,dilationWidth:I,inShape:r,outShape:F,filterShape:e}}function b0(r,e,t,n,o,s=!1,a="channelsLast",u){let[l,i,c,m,f]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[l,i,c,m,f]=r;else if(a==="channelsFirst")[l,f,i,c,m]=r;else throw new Error(`Unknown dataFormat ${a}`);let[d,g,y,,x]=e,[b,I,N]=uy(t),[k,$,D]=uy(n),O=Oi(d,k),P=Oi(g,$),F=Oi(y,D),{padInfo:M,outDepth:U,outHeight:H,outWidth:X}=SP(o,i,c,m,b,I,N,O,P,F,u),ae=s?x*f:x,pe;return a==="channelsFirst"?pe=[l,ae,U,H,X]:a==="channelsLast"&&(pe=[l,U,H,X,ae]),{batchSize:l,dataFormat:a,inDepth:i,inHeight:c,inWidth:m,inChannels:f,outDepth:U,outHeight:H,outWidth:X,outChannels:ae,padInfo:M,strideDepth:b,strideHeight:I,strideWidth:N,filterDepth:d,filterHeight:g,filterWidth:y,effectiveFilterDepth:O,effectiveFilterHeight:P,effectiveFilterWidth:F,dilationDepth:k,dilationHeight:$,dilationWidth:D,inShape:r,outShape:pe,filterShape:e}}function bP(r,e,t,n,o){n==null&&(n=py(r,e,t));let s=r[0],a=r[1],u=Ju((s-e+2*n)/t+1,o),l=Ju((a-e+2*n)/t+1,o);return[u,l]}function wP(r,e,t,n,o,s){o==null&&(o=py(r,e[0],n[0]));let a=[0,0,0,t];for(let u=0;u<3;u++)r[u]+2*o>=e[u]&&(a[u]=Ju((r[u]-e[u]+2*o)/n[u]+1,s));return a}function py(r,e,t,n=1){let o=Oi(e,n);return Math.floor((r[0]*(t-1)-t+o)/2)}function Zu(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function uy(r){return typeof r=="number"?[r,r,r]:r}function Oi(r,e){return e<=1?r:r+(r-1)*(e-1)}function vP(r,e,t,n,o,s,a,u,l){let i,c,m;if(typeof r=="number"){i={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let d=bP([e,t],s,n,r,u);c=d[0],m=d[1]}else if(r==="same"){c=Math.ceil(e/n),m=Math.ceil(t/o);let f=Math.max(0,(c-1)*n+s-e),d=Math.max(0,(m-1)*o+a-t),g=Math.floor(f/2),y=f-g,x=Math.floor(d/2),b=d-x;i={top:g,bottom:y,left:x,right:b,type:"SAME"}}else if(r==="valid")i={top:0,bottom:0,left:0,right:0,type:"VALID"},c=Math.ceil((e-s+1)/n),m=Math.ceil((t-a+1)/o);else if(typeof r=="object"){let f=l==="channelsLast"?r[1][0]:r[2][0],d=l==="channelsLast"?r[1][1]:r[2][1],g=l==="channelsLast"?r[2][0]:r[3][0],y=l==="channelsLast"?r[2][1]:r[3][1];i={top:f,bottom:d,left:g,right:y,type:f===0&&d===0&&g===0&&y===0?"VALID":"EXPLICIT"},c=Ju((e-s+f+d)/n+1,u),m=Ju((t-a+g+y)/o+1,u)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:i,outHeight:c,outWidth:m}}function SP(r,e,t,n,o,s,a,u,l,i,c){let m,f,d,g;if(r==="valid"&&(r=0),typeof r=="number"){m={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let x=wP([e,t,n,1],[u,l,i],1,[o,s,a],r,c);f=x[0],d=x[1],g=x[2]}else if(r==="same"){f=Math.ceil(e/o),d=Math.ceil(t/s),g=Math.ceil(n/a);let y=(f-1)*o+u-e,x=(d-1)*s+l-t,b=(g-1)*a+i-n,I=Math.floor(y/2),N=y-I,k=Math.floor(x/2),$=x-k,D=Math.floor(b/2),O=b-D;m={top:k,bottom:$,left:D,right:O,front:I,back:N,type:"SAME"}}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:m,outDepth:f,outHeight:d,outWidth:g}}function Ju(r,e){if(!e)return Math.trunc(r);switch(e){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${e}`)}}function Os(r){let[e,t,n]=Zu(r);return e===1&&t===1&&n===1}function At(r,e){return Os(r)||Os(e)}function zr(r){return Zu(r).every(e=>e>0)}function w0(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function rt(r,e,t){if(t!=null){if(typeof e=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);if(typeof e=="number")E(un(e),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);else if(typeof e=="object")e.forEach(n=>{n.forEach(o=>{E(un(o),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${o}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${e}`)}}p();function IP(r,e){let n={x:S(r,"x","reshape","string_or_numeric")},o={shape:e};return T.runKernel(ni,n,o)}var B=C({reshape_:IP});function CP(r,e,t,n,o){let s=S(r,"x","avgPool","float32"),a=1;E(At(t,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${t} and dilations '${a}'`);let u=s,l=!1;s.rank===3&&(l=!0,u=B(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(u.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${u.rank}.`),rt("avgPool",n,o);let i={x:u},c={filterSize:e,strides:t,pad:n,dimRoundingMode:o},m=T.runKernel(Mo,i,c);return m=ye(m,s.dtype),l?B(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var Pi=C({avgPool_:CP});p();function NP(r,e,t,n,o,s="NDHWC"){let a=S(r,"x","avgPool3d","float32"),u=a,l=!1;a.rank===4&&(l=!0,u=B(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(u.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${u.rank}.`),E(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),E(typeof t=="number"&&t>0||Array.isArray(t)&&t[0]>0&&t[1]>0&&t[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${t}'`),rt("avgPool3d",n,o);let i={x:u},c={filterSize:e,strides:t,pad:n,dimRoundingMode:o,dataFormat:s},m=T.runKernel(Ra,i,c);return m=ye(m,u.dtype),l?B(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var v0=C({avgPool3d_:NP});p();p();function TP(r,e=0){E(r.length>=1,()=>"Pass at least one tensor to concat");let t=Ds(r,"tensors","concat","string_or_numeric");if(t[0].dtype==="complex64"&&t.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),t.length===1)return nr(t[0]);let n=t,o={axis:e};return T.runKernel(Oa,n,o)}var Me=C({concat_:TP});p();function _P(r,e,t=!1,n=!1){let o=S(r,"a","matMul"),s=S(e,"b","matMul");[o,s]=de(o,s);let a={a:o,b:s},u={transposeA:t,transposeB:n};return T.runKernel(Lo,a,u)}var Te=C({matMul_:_P});p();function kP(r){let t={x:S(r,"x","sigmoid","float32")};return T.runKernel(Xn,t)}var qr=C({sigmoid_:kP});p();function EP(r,e,t){let n=S(r,"x","slice","string_or_numeric");if(n.rank===0)throw new Error("Slicing scalar is not possible");let o={x:n},s={begin:e,size:t};return T.runKernel(ys,o,s)}var Se=C({slice_:EP});p();function $P(r){let t={x:S(r,"x","tanh","float32")};return T.runKernel(wi,t)}var el=C({tanh_:$P});function AP(r,e,t,n,o,s){let a=S(r,"forgetBias","basicLSTMCell"),u=S(e,"lstmKernel","basicLSTMCell"),l=S(t,"lstmBias","basicLSTMCell"),i=S(n,"data","basicLSTMCell"),c=S(o,"c","basicLSTMCell"),m=S(s,"h","basicLSTMCell"),f=Me([i,m],1),d=Te(f,u),g=J(d,l),y=g.shape[0],x=g.shape[1]/4,b=[y,x],I=Se(g,[0,0],b),N=Se(g,[0,x],b),k=Se(g,[0,x*2],b),$=Se(g,[0,x*3],b),D=J(G(qr(I),el(N)),G(c,qr(J(a,k)))),O=G(el(D),qr($));return[D,O]}var S0=C({basicLSTMCell_:AP});p();function RP(r,e,t){let n=S(r,"x","batchToSpaceND"),o=e.reduce((u,l)=>u*l);E(n.rank>=1+e.length,()=>`input rank is ${n.rank} but should be > than blockShape.length ${e.length}`),E(t.length===e.length,()=>`crops.length is ${t.length} but should be equal to blockShape.length  ${e.length}`),E(n.shape[0]%o===0,()=>`input tensor batch is ${n.shape[0]} but is not divisible by the product of the elements of blockShape ${e.join(" * ")} === ${o}`);let s={x:n},a={blockShape:e,crops:t};return T.runKernel(Da,s,a)}var hc=C({batchToSpaceND_:RP});p();p();function I0(r){let e;return r.rank===0||r.rank===1?e=B(r,[1,1,1,r.size]):r.rank===2?e=B(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?e=B(r,[1,r.shape[0],r.shape[1],r.shape[2]]):e=r,e}function DP(r,e,t,n,o,s){s==null&&(s=.001);let a=S(r,"x","batchNorm"),u=S(e,"mean","batchNorm"),l=S(t,"variance","batchNorm"),i;o!=null&&(i=S(o,"scale","batchNorm"));let c;n!=null&&(c=S(n,"offset","batchNorm")),E(u.rank===l.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),E(c==null||u.rank===c.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),E(i==null||u.rank===i.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let f={x:I0(a),scale:i,offset:c,mean:u,variance:l},d={varianceEpsilon:s},g=T.runKernel(Zo,f,d);return B(g,a.shape)}var io=C({batchNorm_:DP});p();function FP(r,e,t,n,o,s){let a=S(r,"x","batchNorm"),u=S(e,"mean","batchNorm"),l=S(t,"variance","batchNorm"),i;o!=null&&(i=S(o,"scale","batchNorm"));let c;return n!=null&&(c=S(n,"offset","batchNorm")),E(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),E(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${u.rank}.`),E(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${l.rank}.`),i!=null&&E(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${i.rank}.`),c!=null&&E(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${c.rank}.`),io(a,u,l,c,i,s)}var C0=C({batchNorm2d_:FP});p();function OP(r,e,t,n,o,s){let a=S(r,"x","batchNorm"),u=S(e,"mean","batchNorm"),l=S(t,"variance","batchNorm"),i;o!=null&&(i=S(o,"scale","batchNorm"));let c;return n!=null&&(c=S(n,"offset","batchNorm")),E(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),E(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${u.rank}.`),E(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${l.rank}.`),i!=null&&E(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${i.rank}.`),c!=null&&E(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${c.rank}.`),io(a,u,l,c,i,s)}var N0=C({batchNorm3d_:OP});p();function PP(r,e,t,n,o,s){let a=S(r,"x","batchNorm"),u=S(e,"mean","batchNorm"),l=S(t,"variance","batchNorm"),i;o!=null&&(i=S(o,"scale","batchNorm"));let c;return n!=null&&(c=S(n,"offset","batchNorm")),E(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),E(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${u.rank}.`),E(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${l.rank}.`),i!=null&&E(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${i.rank}.`),c!=null&&E(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${c.rank}.`),io(a,u,l,c,i,s)}var T0=C({batchNorm4d_:PP});p();function MP(r,e,t){let n=S(r,"x","bincount"),o=S(e,"weights","bincount");E(n.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${n.dtype}`),E(t>=0,()=>`size must be non-negative, but got ${t}.`),E(o.size===n.size||o.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${n.shape}, weights shape: ${o.shape}.`);let s={x:n,weights:o},a={size:t};return T.runKernel(Bo,s,a)}var gc=C({bincount_:MP});p();function LP(r,e){let t=S(r,"x","bitwiseAnd"),n=S(e,"y","bitwiseAnd");if(!er(t.shape,n.shape))throw new Error(`BitwiseAnd: Tensors must have the same shape. x: ${t.shape}, y: ${n.shape}`);if(t.dtype!=="int32"||n.dtype!=="int32")throw new Error(`BitwiseAnd: Only supports 'int32' values in tensor, found type of x: ${t.dtype} and type of y: ${n.dtype}`);let o={a:t,b:n};return T.runKernel(Dn,o)}var _0=C({bitwiseAnd_:LP});p();function BP(r,e){let t=S(r,"s0","broadcastArgs","int32"),n=S(e,"s1","broadcastArgs","int32");if(t.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${t.rank}`);if(n.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${n.rank}`);let o={s0:t,s1:n};return T.runKernel(Fa,o)}var k0=C({broadcastArgs_:BP});p();function VP(r,e){let t=S(r,"broadcastTo","x"),n=t.shape;if(Ve(e),e.length<t.rank)throw new Error(`broadcastTo(): shape.length=${e.length} < input.rank=${t.rank}.`);if(e.length>t.rank){let i=t.shape.slice();for(;i.length<e.length;)i.unshift(1);t=B(t,i)}let o=t.shape,s=Array.from(e);for(let i=e.length-1;i>=0;i--)if(o[i]===e[i])s[i]=1;else if(t.shape[i]!==1)throw new Error(`broadcastTo(): [${n}] cannot be broadcast to [${e}].`);if(s.map((i,c)=>i>1?c:-1).filter(i=>i>=0).length===0)return nr(t);let u={x:t},l={reps:s};return T.runKernel(cn,u,l)}var uo=C({broadcastTo_:VP});p();function UP(r){let t={x:S(r,"x","ceil","float32")};return T.runKernel(Fn,t)}var E0=C({ceil_:UP});p();p();function Kr(r,e,t){Ve(r),t=t||Rn(e);let n={shape:r,value:e,dtype:t};return T.runKernel(Ua,{},n)}function WP(r,e,t){let n=S(r,"x","clipByValue");if(E(e<=t,()=>`Error in clip: min (${e}) must be less than or equal to max (${t}).`),e===t)return Kr(n.shape,e,n.dtype);let o={x:n},s={clipValueMin:e,clipValueMax:t};return T.runKernel(Vo,o,s)}var $0=C({clipByValue_:WP});p();function GP(r){return Me(r,0)}var A0=C({concat1d_:GP});p();function zP(r,e){return Me(r,e)}var R0=C({concat2d_:zP});p();function HP(r,e){return Me(r,e)}var D0=C({concat3d_:HP});p();function qP(r,e){return Me(r,e)}var F0=C({concat4d_:qP});p();p();function KP(r,e,t,n,o="NHWC",s=[1,1],a){let u=S(r,"x","conv2d","float32"),l=S(e,"filter","conv2d","float32"),i=u,c=!1;u.rank===3&&(c=!0,i=B(u,[1,u.shape[0],u.shape[1],u.shape[2]])),E(i.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${i.rank}.`),E(l.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${l.rank}.`),rt("conv2d",n,a);let m=o==="NHWC"?i.shape[3]:i.shape[1];E(m===l.shape[2],()=>`Error in conv2d: depth of input (${m}) must match input depth for filter ${l.shape[2]}.`),E(At(t,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),E(zr(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),E(zr(t),()=>"Error in conv2D: Strides should be larger than 0.");let f={x:i,filter:l},d={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a},g=T.runKernel(Uo,f,d);return c?B(g,[g.shape[1],g.shape[2],g.shape[3]]):g}var lo=C({conv2d_:KP});function jP(r,e,t,n,o="NWC",s=1,a){let u=S(r,"x","conv1d"),l=S(e,"filter","conv1d"),i=u,c=!1;u.rank===2&&(c=!0,i=B(u,[1,u.shape[0],u.shape[1]])),E(i.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${i.rank}.`),E(l.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${l.rank}.`),rt("conv1d",n,a),E(i.shape[2]===l.shape[1],()=>`Error in conv1d: depth of input (${i.shape[2]}) must match input depth for filter ${l.shape[1]}.`),E(At(t,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${t} and dilation '${s}'`),E(zr(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),E(zr(t),()=>"Error in conv1D: Stride should be larger than 0."),E(o==="NWC",()=>`Error in conv1d: got dataFormat of ${o} but only NWC is currently supported.`);let m=B(l,[1,l.shape[0],l.shape[1],l.shape[2]]),f=B(i,[i.shape[0],1,i.shape[1],i.shape[2]]),x=lo(f,m,[1,t],n,"NHWC",[1,s],a);return c?B(x,[x.shape[2],x.shape[3]]):B(x,[x.shape[0],x.shape[2],x.shape[3]])}var O0=C({conv1d_:jP});p();p();function XP(r,e,t,n,o,s="NHWC",a){E(r.length===e.rank,()=>`Length of inShape (${r.length}) and rank of dy (${e.rank}) must match`);let u=r,l=e,i=!1;e.rank===3&&(i=!0,l=B(e,[1,e.shape[0],e.shape[1],e.shape[2]]),u=[1,r[0],r[1],r[2]]),E(u.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${u.length}.`),E(l.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${l.rank}`),E(t.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${t.rank}`);let c=s==="NHWC"?u[3]:u[1],m=s==="NHWC"?l.shape[3]:l.shape[1];E(c===t.shape[2],()=>`Error in conv2dDerInput: depth of input (${c}) must match input depth for filter ${t.shape[2]}.`),E(m===t.shape[3],()=>`Error in conv2dDerInput: depth of output (${m}) must match output depth for filter ${t.shape[3]}.`),rt("conv2dDerInput",o,a);let f={dy:l,filter:t},d={strides:n,pad:o,dataFormat:s,dimRoundingMode:a,inputShape:u},g=T.runKernel(Wo,f,d);return i?B(g,[g.shape[1],g.shape[2],g.shape[3]]):g}var xc=C({conv2DBackpropInput_:XP});function YP(r,e,t,n,o,s){let a=S(r,"x","conv2dTranspose"),u=S(e,"filter","conv2dTranspose");return xc(t,a,u,n,o,"NHWC",s)}var P0=C({conv2dTranspose_:YP});p();function QP(r,e,t,n,o="NDHWC",s=[1,1,1]){let a=S(r,"x","conv3d"),u=S(e,"filter","conv3d"),l=a,i=!1;a.rank===4&&(i=!0,l=B(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(l.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${l.rank}.`),E(u.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${u.rank}.`),E(l.shape[4]===u.shape[3],()=>`Error in conv3d: depth of input (${l.shape[4]}) must match input depth for filter ${u.shape[3]}.`),E(At(t,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),E(o==="NDHWC",()=>`Error in conv3d: got dataFormat of ${o} but only NDHWC is currently supported.`),E(zr(s),()=>"Error in conv3D: Dilated rates should be larger than 0."),E(zr(t),()=>"Error in conv3D: Strides should be larger than 0.");let c={x:l,filter:u},m={strides:t,pad:n,dataFormat:o,dilations:s},f=T.runKernel(Go,c,m);return i?B(f,[f.shape[1],f.shape[2],f.shape[3],f.shape[4]]):f}var M0=C({conv3d_:QP});p();p();function ZP(r,e,t,n,o){E(r.length===e.rank,()=>`Length of inShape (${r.length}) and rank of dy (${e.rank}) must match`);let s=r,a=e,u=!1;e.rank===4&&(u=!0,a=B(e,[1,e.shape[0],e.shape[1],e.shape[2],e.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let l=s[4],i=a.shape[4];E(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),E(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),E(t.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${t.rank}`),E(l===t.shape[3],()=>`Error in conv3dDerInput: depth of input (${l}) must match input depth for filter ${t.shape[3]}.`),E(i===t.shape[4],()=>`Error in conv3dDerInput: depth of output (${i}) must match output depth for filter ${t.shape[4]}.`);let c={dy:a,filter:t},m={pad:o,strides:n,inputShape:s},f=T.runKernel(zo,c,m);return u?B(f,[f.shape[1],f.shape[2],f.shape[3],f.shape[4]]):f}var L0=C({conv3DBackpropInput_:ZP});function JP(r,e,t,n,o){let s=S(r,"x","conv3dTranspose"),a=S(e,"filter","conv3dTranspose");return L0(t,s,a,n,o)}var B0=C({conv3dTranspose_:JP});p();function eM(r){let t={x:S(r,"x","cos","float32")};return T.runKernel("Cos",t)}var V0=C({cos_:eM});p();function tM(r){let t={x:S(r,"x","cosh","float32")};return T.runKernel(Pa,t)}var U0=C({cosh_:tM});p();function rM(r,e=0,t=!1,n=!1){let s={x:S(r,"x","cumprod")},a={axis:e,exclusive:t,reverse:n};return T.runKernel(Ho,s,a)}var W0=C({cumprod_:rM});p();function nM(r,e=0,t=!1,n=!1){let s={x:S(r,"x","cumsum")},a={axis:e,exclusive:t,reverse:n};return T.runKernel(qo,s,a)}var G0=C({cumsum_:nM});p();function oM(r,e,t,n=!1){let o=S(r,"x","denseBincount"),s=S(e,"weights","denseBincount");E(o.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${o.dtype}`),E(o.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${o.rank}.`),E(t>=0,()=>`size must be non-negative, but got ${t}.`),E(s.size===o.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${o.shape}, weights shape: ${s.shape}.`);let a={x:o,weights:s},u={size:t,binaryOutput:n};return T.runKernel(Ma,a,u)}var z0=C({denseBincount_:oM});p();function sM(r,e,t="NHWC"){let n=S(r,"x","depthToSpace","float32"),o=t==="NHWC"?n.shape[1]:n.shape[2],s=t==="NHWC"?n.shape[2]:n.shape[3],a=t==="NHWC"?n.shape[3]:n.shape[1];E(e>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${e}`),E(o*e>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${o} and ${e}  for depthToSpace with input shape
    ${n.shape}`),E(s*e>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${e} for depthToSpace with input shape
        ${n.shape}`),E(a%(e*e)===0,()=>`Dimension size must be evenly divisible by ${e*e} but is ${a} for depthToSpace with input shape ${n.shape}`);let u={x:n},l={blockSize:e,dataFormat:t};return T.runKernel(jo,u,l)}var H0=C({depthToSpace_:sM});p();function aM(r,e,t,n,o="NHWC",s=[1,1],a){let u=S(r,"x","depthwiseConv2d","float32"),l=S(e,"filter","depthwiseConv2d","float32"),i=u,c=!1;u.rank===3&&(c=!0,i=B(u,[1,u.shape[0],u.shape[1],u.shape[2]])),E(i.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${i.rank}.`),E(l.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${l.rank}.`);let m=o==="NHWC"?i.shape[3]:i.shape[1];E(m===l.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${m}) must match the inChannels dimension in filter ${l.shape[2]}.`),rt("depthwiseConv2d",n,a);let f={x:i,filter:l},d={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a},g=T.runKernel(Xo,f,d);return c?B(g,[g.shape[1],g.shape[2],g.shape[3]]):g}var Mi=C({depthwiseConv2d_:aM});p();function iM(r){let t={x:S(r,"x","diag")};return T.runKernel(La,t)}var q0=C({diag_:iM});p();function uM(r,e,t,n,o=[1,1],s="NHWC"){let a=S(r,"x","dilation2d"),u=S(e,"filter","dilation2d");E(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),E(u.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${u.rank}.`),E(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let l=a,i=!1;a.rank===3&&(l=B(a,[1,a.shape[0],a.shape[1],a.shape[2]]),i=!0),E(l.shape[3]===u.shape[2],()=>`Error in dilation2d:  input and filter must have the same depth: ${l.shape[3]} vs ${u.shape[2]}`);let c={x:l,filter:u},m={strides:t,pad:n,dilations:o},f=T.runKernel(Yo,c,m);return i?B(f,[f.shape[1],f.shape[2],f.shape[3]]):f}var K0=C({dilation2d_:uM});p();p();var Cr={};Re(Cr,{assertAndGetBroadcastShape:()=>Ne,getBroadcastDims:()=>j0,getReductionAxes:()=>bc});p();function j0(r,e){let t=r.length,n=[];for(let o=0;o<t;o++){let s=t-1-o,a=r[s]||1;(e[e.length-1-o]||1)>1&&a===1&&n.unshift(s)}return n}function bc(r,e){let t=[];for(let n=0;n<e.length;n++){let o=r[r.length-n-1],s=e.length-n-1,a=e[s];(o==null||o===1&&a>1)&&t.unshift(s)}return t}function Ne(r,e){let t=Math.max(r.length,e.length),n=new Array(t);for(let o=0;o<t;o++){let s=r[r.length-o-1];s==null&&(s=1);let a=e[e.length-o-1];if(a==null&&(a=1),s===1)n[t-o-1]=a;else if(a===1)n[t-o-1]=s;else if(s!==a){let u=`Operands could not be broadcast together with shapes ${r} and ${e}.`;throw Error(u)}else n[t-o-1]=s}return n}function lM(r,e){let t=S(r,"a","equal","string_or_numeric"),n=S(e,"b","equal","string_or_numeric");[t,n]=de(t,n),Ne(t.shape,n.shape);let o={a:t,b:n};return T.runKernel(On,o)}var wc=C({equal_:lM});p();function pM(r,e,t){let n=S(e,"a","where"),o=S(t,"b","where"),s=S(r,"condition","where","bool"),a=Ne(Ne(s.shape,n.shape),o.shape),u=uo(s,a),l=uo(n,a),i=uo(o,a),c={condition:u,t:l,e:i};return T.runKernel(ai,c)}var hr=C({where_:pM});p();function cM(r){let t={x:S(r,"x","zerosLike")};return T.runKernel(Ii,t)}var lt=C({zerosLike_:cM});function mM(r,e){let t=S(r,"a","div"),n=S(e,"b","div");[t,n]=de(t,n);let o=be(t,n),s=lt(o),a=wc(n,s);return hr(a,s,o)}var X0=C({divNoNan_:mM});p();function fM(r,e){let t=S(r,"t1","dot"),n=S(e,"t2","dot");E((t.rank===1||t.rank===2)&&(n.rank===1||n.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${t.rank} and ${n.rank}.`);let o=t.rank===1?t.size:t.shape[1],s=n.rank===1?n.size:n.shape[0];if(E(o===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${o} and ${s}.`),t.rank===1&&n.rank===1){let a=B(t,[1,-1]),u=B(n,[-1,1]),l=Te(a,u);return B(l,[])}else if(t.rank===1&&n.rank===2){let a=B(t,[1,-1]),u=B(n,[n.shape[0],n.shape[1]]),l=Te(a,u);return B(l,[l.size])}else if(t.rank===2&&n.rank===1){let a=B(n,[-1,1]),u=Te(t,a);return B(u,[u.size])}else{let a=B(n,[n.shape[0],n.shape[1]]);return Te(t,a)}}var Y0=C({dot_:fM});p();function dM(r,...e){let t=e.map((o,s)=>S(o,`tensors${s}`,"einsum")),n={equation:r};return T.runKernel(Bp,t,n)}var po=C({einsum_:dM});p();function hM(r){let t={x:S(r,"x","elu","float32")};return T.runKernel("Elu",t)}var Sc=C({elu_:hM});p();function gM(r,e){let t=S(r,"x","ensureShape","string_or_numeric");if(!Sx(t.shape,e))throw new Error(`EnsureShape: Shape of tensor ${t.shape} is not compatible with expected shape ${e}`);return r}var Q0=C({ensureShape_:gM});p();function xM(r){let e=S(r,"x","erf");E(e.dtype==="int32"||e.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),e.dtype==="int32"&&(e=ye(e,"float32"));let t={x:e};return T.runKernel("Erf",t)}var Z0=C({erf_:xM});p();p();p();function cy(r,e){for(let t=0;t<r.length;++t)if(r[r.length-t-1]!==e-1-t)return!1;return!0}function J0(r,e,t){let n=r.length+e.length,o=[],s=0,a=0;for(let u=0;u<n;u++)t.indexOf(u)===-1?o.push(r[s++]):o.push(e[a++]);return o}function yM(r,e){let t=[],n=r.length;for(let s=0;s<n;s++)e.indexOf(s)===-1&&t.push(r[s]);let o=e.map(s=>r[s]);return[t,o]}function xn(r,e){let t=e.map(n=>1);return J0(r,t,e)}function bM(r,e,t){E(cy(e,t),()=>`${r} supports only inner-most axes for now. Got axes ${e} and rank-${t} input.`)}function wM(r,e){if(cy(r,e))return null;let t=[];for(let n=0;n<e;++n)r.indexOf(n)===-1&&t.push(n);return r.forEach(n=>t.push(n)),t}function vM(r){return r.map((e,t)=>[t,e]).sort((e,t)=>e[1]-t[1]).map(e=>e[0])}function SM(r,e){let t=[];for(let n=e-r;n<e;++n)t.push(n);return t}p();function CM(r,e=null,t=!1){let o={x:S(r,"x","max")},s={reductionIndices:e,keepDims:t};return T.runKernel("Max",o,s)}var jr=C({max_:CM});p();function NM(r,e=null,t=!1){let o={x:S(r,"x","min")},s={axis:e,keepDims:t};return T.runKernel("Min",o,s)}var nl=C({min_:NM});p();function TM(r,e){let t=S(r,"base","pow"),n=S(e,"exp","pow");[t,n]=de(t,n);let o={a:t,b:n};return T.runKernel("Pow",o)}var yn=C({pow_:TM});p();function re(r,e){if((Et(r)&&e!=="string"||Array.isArray(r))&&e!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(e==="string"&&Et(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Ot(r,[],[],e)}p();function _M(r){let t={x:S(r,"x","sqrt","float32")};return T.runKernel(Yn,t)}var Gt=C({sqrt_:_M});p();function kM(r){let e=S(r,"x","square"),t={};return T.runKernel("Square",{x:e},t)}var gt=C({square_:kM});p();function EM(r,e=null,t=!1){let n=S(r,"x","sum");n.dtype==="bool"&&(n=ye(n,"int32"));let o={x:n},s={axis:e,keepDims:t};return T.runKernel("Sum",o,s)}var _e=C({sum_:EM});function $M(r,e="euclidean",t=null,n=!1){r=S(r,"x","norm");let o=eS(r,e,t),s=o.shape;if(n){let a=An(t,r.shape);s=xn(o.shape,a)}return B(o,s)}function eS(r,e,t=null){if(r.rank===0)return ht(r);if(r.rank!==1&&t===null)return eS(B(r,[-1]),e,t);if(r.rank===1||typeof t=="number"||Array.isArray(t)&&t.length===1){if(e===1)return _e(ht(r),t);if(e===1/0)return jr(ht(r),t);if(e===-1/0)return nl(ht(r),t);if(e==="euclidean"||e===2)return Gt(_e(yn(ht(r),re(2,"int32")),t));throw new Error(`Error in norm: invalid ord value: ${e}`)}if(Array.isArray(t)&&t.length===2){if(e===1)return jr(_e(ht(r),t[0]),t[1]-1);if(e===1/0)return jr(_e(ht(r),t[1]),t[0]);if(e===-1/0)return nl(_e(ht(r),t[1]),t[0]);if(e==="fro"||e==="euclidean")return Gt(_e(gt(r),t));throw new Error(`Error in norm: invalid ord value: ${e}`)}throw new Error(`Error in norm: invalid axis: ${t}`)}var Ms=C({norm_:$M});function AM(r,e=null,t=!1){return Ms(r,"euclidean",e,t)}var tS=C({euclideanNorm_:AM});p();function RM(r){let t={x:S(r,"x","exp")};return T.runKernel("Exp",t)}var Nr=C({exp_:RM});p();function DM(r,e=0){let t=S(r,"x","expandDims","string_or_numeric");E(e<=t.rank,()=>"Axis must be <= rank of the tensor");let n={input:t},o={dim:e};return T.runKernel(Va,n,o)}var or=C({expandDims_:DM});p();function FM(r){let t={x:S(r,"x","expm1")};return T.runKernel(Pn,t)}var rS=C({expm1_:FM});p();p();function OM(r,e){let t=S(r,"x","tile","string_or_numeric");E(t.rank===e.length,()=>`Error in transpose: rank of input ${t.rank} must match length of reps ${e}.`);let n={x:t},o={reps:e};return T.runKernel(cn,n,o)}var co=C({tile_:OM});function PM(r,e,t,n="float32"){e==null&&(e=r);let o=xe([r,e],n),s=r<=e?r:e;for(let u=0;u<s;++u)o.set(1,u,u);let a=B(o.toTensor(),[r,e]);if(t==null)return a;if(t.length===1)return co(or(a,0),[t[0],1,1]);if(t.length===2)return co(or(or(a,0),0),[t[0],t[1],1,1]);if(t.length===3)return co(or(or(or(a,0),0),0),[t[0],t[1],t[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${t.length}D.`)}var Nc=C({eye_:PM});p();function MM(r){let t={x:S(r,"x","floor","float32")};return T.runKernel(Mn,t)}var Tc=C({floor_:MM});p();function LM(r,e,t=0,n=0){let o=S(r,"x","gather"),s=S(e,"indices","gather","int32"),a={x:o,indices:s},u={axis:t,batchDims:n};return T.runKernel(Wa,a,u)}var _c=C({gather_:LM});p();function BM(r,e){let t=S(r,"a","greater","string_or_numeric"),n=S(e,"b","greater","string_or_numeric");[t,n]=de(t,n),Ne(t.shape,n.shape);let o={a:t,b:n};return T.runKernel(Bn,o)}var Ls=C({greater_:BM});p();function VM(r,e){let t=S(r,"a","greaterEqual","string_or_numeric"),n=S(e,"b","greaterEqual","string_or_numeric");[t,n]=de(t,n),Ne(t.shape,n.shape);let o={a:t,b:n};return T.runKernel(Vn,o)}var kc=C({greaterEqual_:VM});p();function UM(r){let t={input:S(r,"input","imag")};return T.runKernel(Up,t)}var mo=C({imag_:UM});p();function WM(r){let t={x:S(r,"x","isFinite")};return T.runKernel(Ga,t)}var nS=C({isFinite_:WM});p();function GM(r){let t={x:S(r,"x","isInf")};return T.runKernel(za,t)}var oS=C({isInf_:GM});p();function zM(r){let t={x:S(r,"x","isNaN")};return T.runKernel(Ha,t)}var sS=C({isNaN_:zM});p();function HM(r,e=.2){let n={x:S(r,"x","leakyRelu")},o={alpha:e};return T.runKernel(es,n,o)}var Ec=C({leakyRelu_:HM});p();function qM(r,e){let t=S(r,"a","less","string_or_numeric"),n=S(e,"b","less","string_or_numeric");[t,n]=de(t,n),Ne(t.shape,n.shape);let o={a:t,b:n};return T.runKernel(Un,o)}var sl=C({less_:qM});p();function KM(r,e){let t=S(r,"a","lessEqual","string_or_numeric"),n=S(e,"b","lessEqual","string_or_numeric");[t,n]=de(t,n),Ne(t.shape,n.shape);let o={a:t,b:n};return T.runKernel(Wn,o)}var Bi=C({lessEqual_:KM});p();function aS(r,e,t){if(t<=0)throw new Error("The number of values should be positive.");let n={start:r,stop:e,num:t};return T.runKernel(ts,{},n)}p();function jM(r,e=5,t=1,n=1,o=.5){let s=S(r,"x","localResponseNormalization");E(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),E(un(e),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${e}.`);let a=s,u=!1;s.rank===3&&(u=!0,a=B(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let l={x:a},i={depthRadius:e,bias:t,alpha:n,beta:o},c=T.runKernel("LRN",l,i);return u?B(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var iS=C({localResponseNormalization_:jM});p();function XM(r){let t={x:S(r,"x","log","float32")};return T.runKernel("Log",t)}var bn=C({log_:XM});p();function YM(r){let t={x:S(r,"x","log1p")};return T.runKernel(qa,t)}var $c=C({log1p_:YM});p();p();function uS(r,e){E(wa(r),()=>"The f passed in variableGrads(f) must be a function"),E(e==null||Array.isArray(e)&&e.every(i=>i instanceof dn),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let t=e!=null;if(!t){e=[];for(let i in T.registeredVariables)e.push(T.registeredVariables[i])}let n=t?e.filter(i=>!i.trainable):null,o=e.length;e=e.filter(i=>i.trainable),E(e.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${o} variables is trainable.`);let s=!0,{value:a,grads:u}=T.gradients(r,e,null,s);E(u.some(i=>i!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),E(a.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${a.rank} tensor`);let l={};return e.forEach((i,c)=>{u[c]!=null&&(l[i.name]=u[c])}),n!=null&&n.forEach(i=>l[i.name]=null),{value:a,grads:l}}function zt(r){return T.customGrad(r)}p();function QM(r){let t={x:S(r,"x","neg")};return T.runKernel("Neg",t)}var St=C({neg_:QM});p();function ZM(r){let t={x:S(r,"x","softplus")};return T.runKernel(pi,t)}var Ac=C({softplus_:ZM});function JM(r){let e=S(r,"x","logSigmoid");return zt(n=>({value:St(Ac(St(n))),gradFunc:a=>G(a,qr(St(n)))}))(e)}var lS=C({logSigmoid_:JM});p();p();function e3(r,e){let t=S(r,"a","sub"),n=S(e,"b","sub");[t,n]=de(t,n);let o={a:t,b:n};return T.runKernel("Sub",o)}var oe=C({sub_:e3});function t3(r,e=-1){let t=S(r,"logits","logSoftmax");if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${t.rank} and axis was ${e}`);return zt((o,s)=>{let u=jr(o,e,!0),l=oe(o,u),i=oe(ye(l,"float32"),bn(_e(Nr(l),e,!0)));return s([i]),{value:i,gradFunc:(m,f)=>{let[d]=f,g=!0,y=Nr(d);return oe(m,G(_e(m,e,g),y))}}})(t)}var pS=C({logSoftmax_:t3});p();function r3(r,e=null,t=!1){let n=S(r,"x","logSumExp"),o=An(e,n.shape),s=jr(n,o,!0),a=oe(n,s),u=Nr(a),l=_e(u,o),i=bn(l),c=J(B(s,i.shape),i);if(t){let m=xn(c.shape,o);return B(c,m)}return c}var Rc=C({logSumExp_:r3});p();function n3(r,e){let t=S(r,"a","logicalAnd","bool"),n=S(e,"b","logicalAnd","bool");Ne(t.shape,n.shape);let o={a:t,b:n};return T.runKernel(Ka,o)}var Bs=C({logicalAnd_:n3});p();function o3(r){let t={x:S(r,"x","logicalNot","bool")};return T.runKernel(ja,t)}var Dc=C({logicalNot_:o3});p();function s3(r,e){let t=S(r,"a","logicalOr","bool"),n=S(e,"b","logicalOr","bool");Ne(t.shape,n.shape);let o={a:t,b:n};return T.runKernel(Xa,o)}var Fc=C({logicalOr_:s3});p();function a3(r,e){let t=S(r,"a","logicalXor","bool"),n=S(e,"b","logicalXor","bool");return Ne(t.shape,n.shape),Bs(Fc(r,e),Dc(Bs(r,e)))}var cS=C({logicalXor_:a3});p();p();var Oc=2147483648;function i3(r,e,t="left"){let n=S(r,"sortedSequence","searchSorted"),o=S(e,"values","searchSorted"),s=n.shape[n.shape.length-1],a=o.shape[o.shape.length-1],u=B(n,[-1,s]),l=B(o,[-1,a]);if(u.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(u.shape[0]!==l.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(ge(l.shape)>=Oc)throw new Error(`values tensor size must less than ${Oc}`);if(u.shape[1]>=Oc)throw new Error(`trailing dim_size must less than ${Oc} for int32 output type, was ${u.shape[1]}`);let i={sortedSequence:u,values:l},c={side:t};return T.runKernel(xs,i,c)}var ul=C({searchSorted_:i3});function mS(r,e){return ul(r,e,"left")}p();function u3(r,e,t,n,o){let s=S(r,"x","maxPool"),a=1,u=s,l=!1;s.rank===3&&(l=!0,u=B(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(u.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${u.rank}.`),E(At(t,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${t} and dilations '${a}'`),rt("maxPool",n,o);let i={x:u},c={filterSize:e,strides:t,pad:n,dimRoundingMode:o},m=T.runKernel(rs,i,c);return l?B(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var Pc=C({maxPool_:u3});p();function l3(r,e=[1,1,1],t,n,o,s="NDHWC"){let a=S(r,"x","maxPool3d"),u=a,l=!1;a.rank===4&&(l=!0,u=B(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(u.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${u.rank}.`),E(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),rt("maxPool3d",n,o);let i={x:u},c={filterSize:e,strides:t,pad:n,dimRoundingMode:o,dataFormat:s},m=T.runKernel(Ya,i,c);return l?B(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var fS=C({maxPool3d_:l3});p();function p3(r,e,t,n,o=!1){let a={x:S(r,"x","maxPoolWithArgmax")},u={filterSize:e,strides:t,pad:n,includeBatchInIndex:o},l=T.runKernel(Qa,a,u);return{result:l[0],indexes:l[1]}}var dS=C({maxPoolWithArgmax_:p3});p();function c3(r,e){let t=S(r,"a","maximum"),n=S(e,"b","maximum");[t,n]=de(t,n),t.dtype==="bool"&&(t=ye(t,"int32"),n=ye(n,"int32")),Ne(t.shape,n.shape);let o={a:t,b:n};return T.runKernel(Gn,o)}var Mc=C({maximum_:c3});p();function m3(r,e=null,t=!1){let o={x:S(r,"x","mean")},s={axis:e,keepDims:t};return T.runKernel(ns,o,s)}var Vs=C({mean_:m3});p();p();p();function Tr(r,e="float32"){if(Ve(r),e==="complex64"){let n=Tr(r,"float32"),o=Tr(r,"float32");return Ut(n,o)}let t=Sa(ge(r),e);return T.makeTensor(t,r,e)}function Xr(r,e="float32"){if(Ve(r),e==="complex64"){let n=Xr(r,"float32"),o=Tr(r,"float32");return Ut(n,o)}let t=Du(ge(r),e);return T.makeTensor(t,r,e)}function hS(r,e,{indexing:t="xy"}={}){if(t!=="xy"&&t!=="ij")throw new TypeError(`${t} is not a valid third argument to meshgrid`);if(r===void 0)return[];let n=S(r,"x","meshgrid",r instanceof Pe?r.dtype:"float32");if(e===void 0)return[n];let o=S(e,"y","meshgrid",e instanceof Pe?e.dtype:"float32"),s=ge(n.shape),a=ge(o.shape);return t==="xy"?(n=B(n,[1,-1]),o=B(o,[-1,1]),[Te(Xr([a,1],n.dtype),n),Te(o,Xr([1,s],o.dtype))]):(n=B(n,[-1,1]),o=B(o,[1,-1]),[Te(n,Xr([1,a],n.dtype)),Te(Xr([s,1],o.dtype),o)])}p();function f3(r,e){let t=S(r,"a","minimum"),n=S(e,"b","minimum");[t,n]=de(t,n),t.dtype==="bool"&&(t=ye(t,"int32"),n=ye(n,"int32")),Ne(t.shape,n.shape);let o={a:t,b:n};return T.runKernel(zn,o)}var Us=C({minimum_:f3});p();function d3(r,e,t){E(t==="reflect"||t==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${t}.`);let n=S(r,"x","mirrorPad");if(n.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");E(e.length===n.rank,()=>`Padding doesn't match input. Must be ${n.rank}. Got ${e.length}.`);let o=t==="reflect"?1:0;for(let u=0;u<n.rank;u++)E(e[u].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),E(e[u][0]>=0&&e[u][0]<=n.shape[u]-o&&e[u][1]>=0&&e[u][1]<=n.shape[u]-o,()=>`Padding in dimension ${u} cannot be greater than or equal to ${n.shape[u]-o} or less than 0 for input of shape ${n.shape}`);let s={paddings:e,mode:t},a={x:n};return T.runKernel(os,a,s)}var gS=C({mirrorPad_:d3});p();function h3(r,e){let t=S(r,"a","mod"),n=S(e,"b","mod");[t,n]=de(t,n);let o={a:t,b:n};return T.runKernel("Mod",o)}var xS=C({mod_:h3});p();function g3(r,e=null,t=!1){r=S(r,"x","moments");let n=An(e,r.shape),o=Vs(r,n,t),s=o.shape;t||(s=xn(o.shape,n));let a=gt(oe(ye(r,"float32"),B(o,s))),u=Vs(a,n,t);return{mean:o,variance:u}}var yS=C({moments_:g3});p();function x3(r,e,t,n){let o=S(e,"data","multiRNNCell"),s=Ds(t,"c","multiRNNCell"),a=Ds(n,"h","multiRNNCell"),u=o,l=[];for(let m=0;m<r.length;m++){let f=r[m](u,s[m],a[m]);l.push(f[0]),l.push(f[1]),u=f[1]}let i=[],c=[];for(let m=0;m<l.length;m+=2)i.push(l[m]),c.push(l[m+1]);return[i,c]}var bS=C({multiRNNCell_:x3});p();function y3(r,e,t,n=!1){let o=S(r,"logits","multinomial"),s=o.size,a=o.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);t=t||Math.random();let l={logits:a===1?B(o,[1,-1]):o},i={numSamples:e,seed:t,normalized:n},c=T.runKernel(ss,l,i);return a===1?B(c,[c.size]):c}var wS=C({multinomial_:y3});p();function b3(r,e){let t=S(r,"a","notEqual","string_or_numeric"),n=S(e,"b","notEqual","string_or_numeric");[t,n]=de(t,n),Ne(t.shape,n.shape);let o={a:t,b:n};return T.runKernel(qn,o)}var Bc=C({notEqual_:b3});p();function w3(r,e,t=1,n=0,o="int32"){if(e<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${e}`);let a={indices:S(r,"indices","oneHot","int32")},u={dtype:o,depth:e,onValue:t,offValue:n};return T.runKernel(ls,a,u)}var vS=C({oneHot_:w3});p();function v3(r){let t={x:S(r,"x","onesLike")};return T.runKernel(Za,t)}var SS=C({onesLike_:v3});p();function S3(r,e){let t=S(r,"v1","outerProduct"),n=S(e,"v2","outerProduct");E(t.rank===1&&n.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${t.rank} and ${n.rank}.`);let o=B(t,[-1,1]),s=B(n,[1,-1]);return Te(o,s)}var IS=C({outerProduct_:S3});p();function I3(r,e,t=0){let n=S(r,"x","pad");if(n.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let o={paddings:e,constantValue:t},s={x:n};return T.runKernel(ps,s,o)}var Yr=C({pad_:I3});p();function C3(r,e,t=0){return E(e.length===2,()=>"Invalid number of paddings. Must be length of 2."),Yr(r,[e],t)}var CS=C({pad1d_:C3});p();function N3(r,e,t=0){return E(e.length===2&&e[0].length===2&&e[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Yr(r,e,t)}var NS=C({pad2d_:N3});p();function T3(r,e,t=0){return E(e.length===3&&e[0].length===2&&e[1].length===2&&e[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Yr(r,e,t)}var TS=C({pad3d_:T3});p();function _3(r,e,t=0){return E(e.length===4&&e[0].length===2&&e[1].length===2&&e[2].length===2&&e[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Yr(r,e,t)}var _S=C({pad4d_:_3});p();p();function k3(r,e,t){let n=S(r,"x","spaceToBatchND");E(n.rank>=1+e.length,()=>`input rank ${n.rank} should be > than [blockShape] ${e.length}`),E(t.length===e.length,()=>`paddings.shape[0] ${t.length} must be equal to [blockShape] ${e.length}`),E(n.shape.reduce((a,u,l)=>l>0&&l<=e.length?a&&(u+t[l-1][0]+t[l-1][1])%e[l-1]===0:a,!0),()=>`input spatial dimensions ${n.shape.slice(1)} with paddings ${t.toString()} must be divisible by blockShapes ${e.toString()}`);let o={x:n},s={blockShape:e,paddings:t};return T.runKernel(ci,o,s)}var Vc=C({spaceToBatchND_:k3});function E3(r,e,t,n,o,s,a){o==null&&(o=[1,1]),s==null&&(s=1),n===0&&(n="valid");let u=S(r,"x","maxPool"),l=u,i=!1;u.rank===3&&(i=!0,l=B(u,[1,u.shape[0],u.shape[1],u.shape[2]])),E(At(s,o),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${o}'`);let c=ly(l.shape,e,s,o,n),m=[c.dilationHeight,c.dilationWidth],f;n==="same"?f=A3([c.filterHeight,c.filterWidth],m):f=[[0,0],[0,0]];let d=m[0]===1&&m[1]===1,[g,y]=$3([c.inHeight,c.inWidth],m,f),x=d?n:"valid",b=d?l:Vc(l,m,g),N=(t==="avg"?()=>Pi(b,e,s,x,a):()=>Pc(b,e,s,x,a))(),k=d?N:hc(N,m,y);return i?B(k,[k.shape[1],k.shape[2],k.shape[3]]):k}function $3(r,e,t){let n=t.map(c=>c[0]),o=t.map(c=>c[1]),s=r.concat(n,o),a=e.map((c,m)=>(c-s[m]%c)%c),u=o.map((c,m)=>c+a[m]),l=e.map((c,m)=>[n[m],u[m]]),i=e.map((c,m)=>[0,a[m]]);return[l,i]}function A3(r,e){let n=r.map((a,u)=>a+(a-1)*(e[u]-1)).map(a=>a-1),o=n.map(a=>Math.floor(a/2)),s=n.map((a,u)=>a-o[u]);return n.map((a,u)=>[o[u],s[u]])}var kS=C({pool_:E3});p();function R3(r,e){let t=S(r,"x","prelu"),n=S(e,"alpha","prelu"),o={x:t,alpha:n};return T.runKernel(cs,o)}var Uc=C({prelu_:R3});p();function D3(r,e=null,t=!1){let n=S(r,"x","prod");n.dtype==="bool"&&(n=ye(n,"int32"));let o={x:n},s={axis:e,keepDims:t};return T.runKernel(Kn,o,s)}var ES=C({prod_:D3});p();function F3(r,e,t,n){let o=r.map((c,m)=>S(c,`tensors${m}`,"raggedGather","int32")),s=S(e,"paramsDenseValues","raggedGather"),a=S(t,"indices","raggedGather","int32"),u={paramsNestedSplits:o,paramsDenseValues:s,indices:a},l={outputRaggedRank:n},i=T.runKernel(zp,u,l);return{outputNestedSplits:i.slice(0,i.length-1),outputDenseValues:i[i.length-1]}}var $S=C({raggedGather_:F3});p();function O3(r,e,t){let n=S(r,"starts","raggedRange"),o=S(e,"limits","raggedRange",n.dtype),s=S(t,"deltas","raggedRange",n.dtype),a={starts:n,limits:o,deltas:s},u=T.runKernel(Hp,a);return{rtNestedSplits:u[0],rtDenseValues:u[1]}}var AS=C({raggedRange_:O3});p();function P3(r,e,t,n,o){let s=S(r,"shape","raggedTensorToTensor","int32"),a=S(e,"values","raggedTensorToTensor"),u=S(t,"defaultValue","raggedTensorToTensor",a.dtype),l=n.map((m,f)=>S(m,`tensors${f}`,"raggedTensorToTensor","int32")),i={shape:s,values:a,defaultValue:u,rowPartitionTensors:l},c={rowPartitionTypes:o};return T.runKernel(qp,i,c)}var RS=C({raggedTensorToTensor_:P3});p();function M3(r,e,t){Ve(r);let n=ge(r),o=null;if(t==null||t==="float32")o=new Float32Array(n);else if(t==="int32")o=new Int32Array(n);else if(t==="bool")o=new Uint8Array(n);else throw new Error(`Unknown data type ${t}`);for(let s=0;s<n;s++)o[s]=e();return T.makeTensor(o,r,t)}var DS=C({rand_:M3});p();p();var Hc=Ru(YS());var Gs=class{constructor(e,t,n,o,s){this.mean=e,this.stdDev=t,this.dtype=n,this.nextVal=NaN,this.truncated=o,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=Hc.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let o=this.nextVal;return this.nextVal=NaN,o}let e,t,n=!1;for(;!n;){let o,s,a;do o=2*this.random()-1,s=2*this.random()-1,a=o*o+s*s;while(a>=1||a===0);let u=Math.sqrt(-2*Math.log(a)/a);e=this.mean+this.stdDev*o*u,t=this.mean+this.stdDev*s*u,(!this.truncated||this.isValidTruncated(e))&&(n=!0)}return(!this.truncated||this.isValidTruncated(t))&&(this.nextVal=this.convertValue(t)),this.convertValue(e)}convertValue(e){return this.dtype==null||this.dtype==="float32"?e:Math.round(e)}isValidTruncated(e){return e<=this.upper&&e>=this.lower}},Gc=class{constructor(e,t,n,o){this.alpha=e,this.beta=1/t,this.dtype=n;let s=o||Math.random();this.randu=Hc.alea(s.toString()),this.randn=new Gs(0,1,n,!1,this.randu()),e<1?this.d=e+2/3:this.d=e-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let e,t,n,o,s,a;for(;;){do o=this.randn.nextValue(),a=1+this.c*o;while(a<=0);if(a*=a*a,e=o*o,t=1-.331*e*e,n=.5*e+this.d*(1-a+Math.log(a)),s=this.randu(),s<t||Math.log(s)<n)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(e){return this.dtype==="float32"?e:Math.round(e)}},zc=class{constructor(e=0,t=1,n,o){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=e,this.range=t-e,this.dtype=n,o==null&&(o=Math.random()),typeof o=="number"&&(o=o.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${e} - ${t} <= 1 and dtype is not float`);this.random=Hc.alea(o)}convertValue(e){return this.canReturnFloat()?e:Math.round(e)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function z3(r,e,t=1,n="float32",o){if(Ve(r),t==null&&(t=1),n==null&&(n="float32"),n!=="float32"&&n!=="int32")throw new Error(`Unsupported data type ${n}`);let s=new Gc(e,t,n,o),a=xe(r,n);for(let u=0;u<a.values.length;u++)a.values[u]=s.nextValue();return a.toTensor()}var QS=C({randomGamma_:z3});p();function H3(r,e=0,t=1,n,o){if(Ve(r),n!=null&&n==="bool")throw new Error(`Unsupported data type ${n}`);let s=new Gs(e,t,n,!1,o),a=xe(r,n);for(let u=0;u<a.values.length;u++)a.values[u]=s.nextValue();return a.toTensor()}var qc=C({randomNormal_:H3});p();function q3(r,e,t){if(e!=null&&e==="bool")throw new Error(`Unsupported data type ${e}`);return qc(r,0,1,e,t)}var ZS=C({randomStandardNormal_:q3});p();function K3(r,e=0,t=1,n="float32",o){Ve(r);let s=xe(r,n),a=new zc(e,t,null,o);for(let u=0;u<s.values.length;u++)s.values[u]=a.nextValue();return s.toTensor()}var Wi=C({randomUniform_:K3});p();function j3(r,e,t,n){return Wi(r,e,t,"int32",n)}var JS=C({randomUniformInt_:j3});p();function fo(r,e,t=1,n="float32"){if(t===0)throw new Error("Cannot have a step of zero");let o={start:r,stop:e,step:t,dtype:n};return T.runKernel(ei,{},o)}p();function X3(r){let t={input:S(r,"input","real")};return T.runKernel(Vu,t)}var wn=C({real_:X3});p();function Y3(r){let t={x:S(r,"x","reciprocal")};return T.runKernel(ti,t)}var eI=C({reciprocal_:Y3});p();function Q3(r){let t={x:S(r,"x","relu")};return T.runKernel(ri,t)}var ho=C({relu_:Q3});p();function Z3(r){let t={x:S(r,"x","relu6")};return T.runKernel(oi,t)}var Kc=C({relu6_:Z3});p();function J3(r,e){let n={x:S(r,"x","reverse")},o={dims:e};return T.runKernel(ds,n,o)}var gr=C({reverse_:J3});p();function eL(r){let e=S(r,"x","reverse");return E(e.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${e.rank}.`),gr(e,0)}var tI=C({reverse1d_:eL});p();function tL(r,e){let t=S(r,"x","reverse");return E(t.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${t.rank}.`),gr(t,e)}var rI=C({reverse2d_:tL});p();function rL(r,e){let t=S(r,"x","reverse");return E(t.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${t.rank}.`),gr(t,e)}var nI=C({reverse3d_:rL});p();function nL(r,e){let t=S(r,"x","reverse");return E(t.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${t.rank}.`),gr(t,e)}var oI=C({reverse4d_:nL});p();function oL(r){let t={x:S(r,"x","round")};return T.runKernel(si,t)}var jc=C({round_:oL});p();function sL(r){let t={x:S(r,"x","rsqrt","float32")};return T.runKernel(jn,t)}var sI=C({rsqrt_:sL});p();function aL(r){let t={x:S(r,"x","selu")};return T.runKernel(ii,t)}var aI=C({selu_:aL});p();function iL(r,e,t,n,o,s=[1,1],a="NHWC"){let u=S(r,"x","separableConv2d"),l=S(e,"depthwiseFilter","separableConv2d"),i=S(t,"pointwiseFilter","separableConv2d"),c=u,m=!1;if(u.rank===3&&(m=!0,c=B(u,[1,u.shape[0],u.shape[1],u.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");E(c.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${c.rank}.`),E(l.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${l.rank}.`),E(i.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${l.rank}.`),E(i.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${i.shape[0]}.`),E(i.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${i.shape[1]}.`);let f=l.shape[2],d=l.shape[3];E(i.shape[2]===f*d,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${f*d}, but got ${i.shape[2]}.`);let g=Mi(c,l,n,o,a,s),x=lo(g,i,1,"valid",a);return m?B(x,[x.shape[1],x.shape[2],x.shape[3]]):x}var iI=C({separableConv2d_:iL});p();async function uL(r,e){let t=S(r,"x","setdiff1d"),n=S(e,"y","setdiff1d");E(t.dtype===n.dtype,()=>`x and y should have the same dtype, but got x (${t.dtype}) and y (${n.dtype}).`),E(t.rank===1,()=>`x should be 1D tensor, but got x (${t.shape}).`),E(n.rank===1,()=>`y should be 1D tensor, but got y (${n.shape}).`);let o=await t.data(),s=await n.data(),a=new Set(s),u=0;for(let c=0;c<o.length;c++)a.has(o[c])||u++;let l=new dr([u],t.dtype),i=new dr([u],"int32");for(let c=0,m=0;c<o.length;c++)a.has(o[c])||(l.values[m]=o[c],i.values[m]=c,m++);return[l.toTensor(),i.toTensor()]}var uI=uL;p();function lL(r){let t={x:S(r,"x","sign")};return T.runKernel(li,t)}var lI=C({sign_:lL});p();function pL(r){let t={x:S(r,"x","sin","float32")};return T.runKernel("Sin",t)}var pI=C({sin_:pL});p();function cL(r){let t={x:S(r,"x","sinh")};return T.runKernel(ui,t)}var cI=C({sinh_:cL});p();function mL(r,e,t){let n=S(r,"x","slice1d");return E(n.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${n.rank} tensor`),Se(n,[e],[t])}var mI=C({slice1d_:mL});p();function fL(r,e,t){let n=S(r,"x","slice2d");return E(n.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${n.rank} tensor`),Se(n,e,t)}var fI=C({slice2d_:fL});p();function dL(r,e,t){let n=S(r,"x","slice3d");return E(n.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${n.rank} tensor`),Se(n,e,t)}var dI=C({slice3d_:dL});p();function hL(r,e,t){let n=S(r,"x","slice4d");return E(n.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${n.rank} tensor`),Se(n,e,t)}var hI=C({slice4d_:hL});p();function gL(r,e=-1){let t=S(r,"logits","softmax","float32");if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${t.rank} and dim was ${e}`);let n={logits:t},o={dim:e};return T.runKernel(bs,n,o)}var gI=C({softmax_:gL});p();function xL(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let e={input:r};return T.runKernel("FFT",e)}var Gi=C({fft_:xL});p();function yL(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let e={input:r};return T.runKernel(Vp,e)}var zs=C({ifft_:yL});p();function bL(r){let e=r.shape[r.shape.length-1],t=r.size/e,n;if(e<=2){let o=B(r,[t,e]);n=zs(o)}else{let o=[t,2*(e-1)],s=B(wn(r),[t,e]),a=B(mo(r),[t,e]),u=gr(Se(s,[0,1],[t,e-2]),1),l=G(gr(Se(a,[0,1],[t,e-2]),1),re(-1)),i=Me([s,u],1),c=Me([a,l],1),m=B(Ut(i,c),[o[0],o[1]]);n=zs(m)}if(n=wn(n),r.rank===3&&r.shape[0]!==0){let o=n,s=r.shape[0];n=B(n,[s,n.shape[0]/s,n.shape[1]]),o.dispose()}return n}var Yc=C({irfft_:bL});p();p();function wL(r,e,t=0){let o={x:S(r,"x","split")},s={numOrSizeSplits:e,axis:t};return T.runKernel(mi,o,s)}var vn=C({split_:wL});function vL(r,e){E(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let t=r.shape[r.shape.length-1],n=r.size/t,o;if(e!=null&&e<t){let g=r.shape.map(x=>0),y=r.shape.map(x=>x);y[r.shape.length-1]=e,o=Se(r,g,y),t=e}else if(e!=null&&e>t){let g=r.shape.map(y=>y);g[r.shape.length-1]=e-t,o=Me([r,Tr(g)],r.shape.length-1),t=e}else o=r;let s=lt(o),a=B(Ut(o,s),[n,t]),u=Gi(a),l=Math.floor(t/2)+1,i=wn(u),c=mo(u),m=vn(i,[l,t-l],i.shape.length-1),f=vn(c,[l,t-l],c.shape.length-1),d=o.shape.slice();return d[o.shape.length-1]=l,B(Ut(m[0],f[0]),d)}var zi=C({rfft_:vL});p();function SL(r,e){let t=S(r,"a","squaredDifference"),n=S(e,"b","squaredDifference");[t,n]=de(t,n),Ne(t.shape,n.shape);let o={a:t,b:n},s={};return T.runKernel(Qn,o,s)}var Qc=C({squaredDifference_:SL});p();function IL(r,e){let t=S(r,"x","squeeze","string_or_numeric");return B(t,Ix(t.shape,e).newShape)}var go=C({squeeze_:IL});p();function CL(r,e=0){let t=Ds(r,"tensors","stack","string_or_numeric");E(t.length>=1,()=>"Pass at least one tensor to tf.stack"),t.length>0&&E(e<=t[0].rank,()=>"Axis must be <= rank of the tensor");let n=t,o={axis:e};return T.runKernel(Ja,n,o)}var Pt=C({stack_:CL});p();function NL(r,e=0){let n={x:S(r,"x","step")},o={alpha:e};return T.runKernel(Ns,n,o)}var Zc=C({step_:NL});p();function TL(r,e,t,n,o=0,s=0,a=0,u=0,l=0){let c={x:S(r,"x","stridedSlice","string_or_numeric")},m={begin:e,end:t,strides:n,beginMask:o,endMask:s,ellipsisMask:a,newAxisMask:u,shrinkAxisMask:l};return T.runKernel(Ss,c,m)}var yI=C({stridedSlice_:TL});p();function _L(r){let t={x:S(r,"x","tan","float32")};return T.runKernel("Tan",t)}var bI=C({tan_:_L});p();function xt(r,e){fr(r);let t=Vt(r,e);if(t.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Ot(r,null,t,e)}p();function xo(r,e,t){if(fr(r),e!=null&&e.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let n=Vt(r,t);if(n.length!==2&&n.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Ot(r,e,n,t)}p();function em(r,e,t){if(fr(r),e!=null&&e.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let n=Vt(r,t);if(n.length!==3&&n.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Ot(r,e,n,t)}p();function wI(r,e,t){if(fr(r),e!=null&&e.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let n=Vt(r,t);if(n.length!==4&&n.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return Ot(r,e,n,t)}p();function vI(r,e,t){if(fr(r),e!=null&&e.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let n=Vt(r,t);if(n.length!==5&&n.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return Ot(r,e,n,t)}p();function SI(r,e,t){if(fr(r),e!=null&&e.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let n=Vt(r,t);if(n.length!==6&&n.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return e=e||n,Ot(r,e,n,t)}p();var yo={};Re(yo,{calculateShapes:()=>II,validateInput:()=>Hi,validateUpdateShape:()=>yy});p();function yy(r,e,t){let n=e.rank>1?e.shape[e.rank-1]:1,o=e.rank>1?e.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${t.shape}, indices.shape: ${e.shape}, shape: ${r}, sliceDim: ${n}, and batchDim: ${o}.`;if(t.rank<o)throw new Error(s+` update.rank < ${o}. `);if(r.length<n+(t.rank-o))throw new Error(s+` Output shape length < ${n+(t.rank-o)}`);if(t.rank!==o+r.length-n)throw new Error(s+` update.rank != ${o+r.length-n}`);for(let a=0;a<o;++a)if(t.shape[a]!==e.shape[a])throw new Error(s+` updates.shape[${a}] (${t.shape[a]}) != indices.shape[${a}] (${e.shape[a]}).`);for(let a=0;a<t.rank-o;++a)if(t.shape[a+o]!==r[a+n])throw new Error(s+` updates.shape[${a+o}] (${t.shape[a+o]}) != shape[${a+o}] (${r[a+o]})`)}function Hi(r,e,t){if(e.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${e.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(e.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${e.dtype}`);if(t.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${t}`);if(t.length===0){if(e.size===0)throw new Error(`Indices specified for empty output. indices shape: ${e.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}yy(t,e,r)}function II(r,e,t){let n=e.shape.length,o=n>1?e.shape[n-1]:1,s=t.length,a=1;for(let m=o;m<s;++m)a*=t[m];let u=o<1?1:o,l=ge(e.shape)/u,i=[...Vr(t.slice(0,o)),1],c=ge(t);return{sliceRank:o,numUpdates:l,sliceSize:a,strides:i,outputSize:c}}function kL(r,e,t){let n=S(r,"tensor","tensorScatterupdate"),o=S(e,"indices","tensorScatterupdate","int32"),s=S(t,"updates","tensorScatterupdate");if(Hi(s,o,n.shape),n.dtype!==s.dtype)throw new Error(`tensor and updates must have the same dtype, instead they are ${n.dtype} and ${s.dtype}.`);let a={tensor:n,indices:o,updates:s},u={};return T.runKernel(gs,a,u)}var CI=C({tensorScatterUpdate_:kL});p();function EL(r,e=1,t=!0){let n=S(r,"x","topk");if(n.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let o=n.shape[n.shape.length-1];if(e<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${e}`);if(e>o)throw new Error(`'k' passed to topk() must be <= the last dimension (${o}) but got ${e}`);let s={x:n},a={k:e,sorted:t},[u,l]=T.runKernel(Is,s,a);return{values:u,indices:l}}var NI=C({topk_:EL});p();function $L(r,e=0,t=1,n,o){if(Ve(r),n!=null&&n==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new Gs(e,t,n,!0,o),a=xe(r,n);for(let u=0;u<a.values.length;u++)a.values[u]=s.nextValue();return a.toTensor()}var TI=C({truncatedNormal_:$L});p();function AL(r,e=0){let t=S(r,"x","unique","string_or_numeric");E(t.rank>0,()=>"The input tensor must be at least 1D");let n={x:t},o={axis:e},[s,a]=T.runKernel(vi,n,o);return{values:s,indices:a}}var _I=C({unique_:AL});p();function RL(r,e,t){let n=S(r,"x","unsortedSegmentSum"),o=S(e,"segmentIds","unsortedSegmentSum","int32");E(un(t),()=>"numSegments must be of dtype int");let s={x:n,segmentIds:o},a={numSegments:t};return T.runKernel(jp,s,a)}var kI=C({unsortedSegmentSum_:RL});p();function DL(r,e=0){let t=S(r,"x","unstack","string_or_numeric");E(e>=-t.shape.length&&e<t.shape.length,()=>`Axis = ${e} is not in [-${t.shape.length}, ${t.shape.length})`);let n={value:t},o={axis:e};return T.runKernel(Si,n,o)}var xr=C({unstack_:DL});p();function EI(r,e){return ul(r,e,"right")}p();function $I(r,e=!0,t,n){return T.makeVariable(r,e,t,n)}p();p();function tm(r,e){let t=[];for(let s=0;s<e.length;s++)e[s]&&t.push(s);let n=xe(r,"int32"),o=xe([t.length,r.length],"int32");for(let s=0;s<t.length;s++){let a=n.indexToLoc(t[s]),u=s*r.length;o.values.set(a,u)}return o.toTensor()}async function FL(r){let e=S(r,"condition","whereAsync","bool"),t=await e.data(),n=tm(e.shape,t);return r!==e&&e.dispose(),n}var rm=FL;p();async function OL(r,e,t){let n=S(r,"tensor","boolMask"),o=S(e,"mask","boolMask","bool"),s=t??0,a=o.rank,u=n.shape;E(a>0,()=>"mask cannot be scalar"),je(u.slice(s,s+a),o.shape,"mask's shape must match the first K dimensions of tensor's shape,");let l=1;for(let y=s;y<s+a;y++)l*=u[y];let i=u.slice(0,s).concat([l],u.slice(s+a)),c=B(n,i),m=B(o,[-1]),f=await rm(m),d=go(f,[1]),g=_c(c,d,s);return r!==n&&n.dispose(),e!==o&&o.dispose(),d.dispose(),c.dispose(),m.dispose(),f.dispose(),g}var PL=OL;p();function ML(r,e,t){let n=S(r,"x","transpose");if(e==null&&(e=n.shape.map((a,u)=>u).reverse()),E(n.rank===e.length,()=>`Error in transpose: rank of input ${n.rank} must match length of perm ${e}.`),e.forEach(a=>{E(a>=0&&a<n.rank,()=>`All entries in 'perm' must be between 0 and ${n.rank-1} but got ${e}`)}),n.rank<=1)return n.clone();let o={x:n},s={perm:e};return n.dtype==="complex64"?le(()=>{let a=wn(n),u=mo(n);return a=T.runKernel(mn,{x:a},s),u=T.runKernel(mn,{x:u},s),t&&(u=St(u)),Ut(a,u)}):T.runKernel(mn,o,s)}var nm=C({transpose_:ML});p();function LL(r,e,t,n,o=!0){let s=S(r,"v","movingAverage"),a=S(e,"x","movingAverage"),u=S(t,"decay","movingAverage");kv(s,a),E(er(s.shape,a.shape),()=>"Shape mismatch in v and x");let l=re(1),i=oe(l,u),c=G(oe(a,s),i);if(o){E(n!=null,()=>"When using zeroDebias: true, step is required.");let m=S(n,"step","movingAverage");c=be(c,oe(l,yn(u,m)))}return J(s,c)}var BL=C({movingAverage_:LL});p();function VL(r,e,t){Ve(t);let n=S(r,"indices","scatterND","int32"),o=S(e,"updates","scatterND");Hi(o,n,t);let s={indices:n,updates:o},a={shape:t};return T.runKernel(hs,s,a)}var UL=C({scatterND_:VL});p();p();function AI(r,e,t,n){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let o=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(t.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${t.length}, should be: ${s}.`);let a=e.size;if(!(e.rank===0||e.rank===1&&a===o))throw new Error(`sparseValues has incorrect shape ${e.shape}, should be [] or [${o}]`);if(e.dtype!==n.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}function GL(r,e,t,n=0){Ve(t);let o=S(r,"sparseIndices","sparseToDense","int32"),s=S(e,"sparseValues","sparseToDense","string_or_numeric"),a=S(n,"defaultValue","sparseToDense",s.dtype);AI(o,s,t,a);let u={sparseIndices:o,sparseValues:s,defaultValue:a},l={outputShape:t};return T.runKernel(vs,u,l)}var zL=C({sparseToDense_:GL});p();function HL(r,e){let t=S(e,"indices","gatherND","int32"),o={params:S(r,"x","gatherND","string_or_numeric"),indices:t};return T.runKernel(Jo,o)}var qL=C({gatherND_:HL});p();p();function RI(r,e){if(e==null)return r.shape.slice();if(er(r.shape,e))return e;if(r.shape.length===e.length){let t=[];for(let n=0;n<r.shape.length;n++)e[n]==null&&r.shape[n]!=null?t.push(r.shape[n]):t.push(e[n]);return t}return e}function KL(r,e,t,n){let o=S(r,"x","dropout");if(E(o.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${o.dtype} tensor instead.`),E(e>=0&&e<1,()=>`rate must be a float in the range [0, 1), but got ${e}.`),e===0)return r instanceof Pe?o.clone():o;let s=RI(o,t),a=1-e,u=be(Tc(J(Wi(s,0,1,"float32",n),a)),a);return G(o,u)}var jL=C({dropout_:KL});p();function by(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function ll(r,e,t){let n=1-r%2,o=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+n-1);o[s]=e-t*Math.cos(a)}return xt(o,"float32")}p();async function XL(r,e,t=1){let n=S(r,"predictions","inTopK"),o=S(e,"targets","inTopK");E(n.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${n.rank}`),E(n.rank-1===o.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${n.rank} and targets rank ${o.rank}`),je(n.shape.slice(0,n.shape.length-1),o.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=n.shape[n.shape.length-1];E(t>0&&t<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${t}`);let a=await n.data(),u=await o.data(),[l,i]=[a.length/s,s],c=Cx("bool",l);for(let m=0;m<l;m++){let f=m*i,d=a.subarray(f,f+i),g=[];for(let y=0;y<d.length;y++)g.push({value:d[y],index:y});g.sort((y,x)=>x.value-y.value),c[m]=0;for(let y=0;y<t;y++)if(g[y].index===u[m]){c[m]=1;break}}return r!==n&&n.dispose(),e!==o&&o.dispose(),wt(c,o.shape,"bool")}var YL=XL;var wy={};Re(wy,{conv2d:()=>FI,depthwiseConv2d:()=>MI,matMul:()=>LI});p();p();p();function QL(r,e,t,n,o,s="NHWC",a){let u=r;r.rank===3&&(u=B(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=e;l.rank===3&&(l=B(e,[1,e.shape[0],e.shape[1],e.shape[2]])),E(u.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${u.shape}.`),E(l.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${l.shape}.`),E(t.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${t}.`);let i=s==="NHWC"?u.shape[3]:u.shape[1],c=s==="NHWC"?l.shape[3]:l.shape[1];E(i===t[2],()=>`Error in conv2dDerFilter: depth of input ${i}) must match input depth in filter (${t[2]}.`),E(c===t[3],()=>`Error in conv2dDerFilter: depth of dy (${c}) must match output depth for filter (${t[3]}).`),rt("conv2dDerFilter",o,a);let m={x:u,dy:l},f={strides:n,pad:o,dataFormat:s,dimRoundingMode:a,filterShape:t};return T.runKernel(Pp,m,f)}var DI=C({conv2DBackpropFilter_:QL});p();function Hs(r,e,t){if(t==null||t==="linear")return r;if(t==="relu")return G(r,Zc(e));throw new Error(`Cannot compute gradient for fused activation ${t}.`)}function qs(r,e){let t=e,n=bc(r.shape,e.shape);return n.length>0&&(t=_e(t,n)),B(t,r.shape)}function Ks(r,e,t,n){if(e==="linear")return r;if(e==="relu")return ho(r);if(e==="elu")return Sc(r);if(e==="relu6")return Kc(r);if(e==="prelu")return Uc(r,t);if(e==="leakyrelu")return Ec(r,n);if(e==="sigmoid")return qr(r);throw new Error(`Unknown fused activation ${e}.`)}var js=(r,e)=>!(r>0)||e==="linear";function ZL({x:r,filter:e,strides:t,pad:n,dataFormat:o="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:u,activation:l="linear",preluActivationWeights:i,leakyreluAlpha:c}){if(l=l||"linear",js(T.state.gradientDepth,l)===!1){E(o==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${o} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let D=lo(r,e,t,n,o,s,a);return u!=null&&(D=J(D,u)),Ks(D,l,i,c)}let m=S(r,"x","conv2d","float32"),f=S(e,"filter","conv2d","float32"),d=m,g=!1;m.rank===3&&(g=!0,d=B(m,[1,m.shape[0],m.shape[1],m.shape[2]])),E(d.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${d.rank}.`),E(f.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${f.rank}.`),rt("fused conv2d",n,a);let y=o==="NHWC"?d.shape[3]:d.shape[1];E(f.shape[2]===y,()=>`Error in conv2d: depth of input (${y}) must match input depth for filter ${f.shape[2]}.`),E(At(t,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`);let x=Ps(d.shape,f.shape,t,s,n,a),b;u!=null&&(b=S(u,"bias","fused conv2d"),[b]=de(b,m),o==="NHWC"?Ne(x.outShape,b.shape):(E(b.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${b.shape.length}.`),E(b.shape.length===0||b.shape[0]===x.outChannels||b.shape[0]===1,()=>`Error in fused conv2d: bias shape (${b.shape}) is not compatible with the number of output channels (${x.outChannels})`)));let I;if(i!=null){let D=i.shape;if(E(D.length<=1||D.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${D.length}.`),D.length===1)E(D[0]===1||D[0]===x.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${D}) is not compatible with the number of output channels (${x.outChannels}).`);else if(D.length===3)try{Ne(D,x.outShape)}catch{let P=`Error in fused conv2d: PReLU activation weights (${D}) is not compatible with the output shape of the conv2d (${x.outShape}).`;throw Error(P)}I=S(i,"prelu weights","fused conv2d")}let N=(D,O)=>{E(o==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${o} but only NHWC is currently supported.`);let[P,F,M,U]=O,H=Hs(D,M,l);E(Os(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let X=xc(F.shape,H,P,t,n),ae=DI(F,H,P.shape,t,n),pe=[X,ae];if(U!=null){let Ae=qs(U,H);pe.push(Ae)}return pe},k={x:d,filter:f,bias:b,preluActivationWeights:I},$={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a,activation:l,leakyreluAlpha:c};return u==null?zt((O,P,F)=>{let M=T.runKernel(Jn,k,$);return F([P,O,M]),g&&(M=B(M,[M.shape[1],M.shape[2],M.shape[3]])),{value:M,gradFunc:N}})(d,f):zt((O,P,F,M)=>{let U=T.runKernel(Jn,k,$);return M([P,O,U,F]),g&&(U=B(U,[U.shape[1],U.shape[2],U.shape[3]])),{value:U,gradFunc:N}})(d,f,b)}var FI=C({fusedConv2d_:ZL});p();p();function JL(r,e,t,n,o,s=[1,1],a){let u=r;r.rank===3&&(u=B(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=e;l.rank===3&&(l=B(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let i={x:u,dy:l},c={strides:n,pad:o,dimRoundingMode:a,dilations:s,filterShape:t};return T.runKernel(Mp,i,c)}var OI=C({depthwiseConv2dNativeBackpropFilter_:JL});p();function eB(r,e,t,n,o,s=[1,1],a){let u=e,l=!1;e.rank===3&&(l=!0,u=B(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let i={dy:u,filter:t},c={strides:n,pad:o,dimRoundingMode:a,dilations:s,inputShape:r},m=T.runKernel(Lp,i,c);return l?B(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var PI=C({depthwiseConv2dNativeBackpropInput_:eB});function tB({x:r,filter:e,strides:t,pad:n,dataFormat:o="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:u,activation:l="linear",preluActivationWeights:i,leakyreluAlpha:c}){if(js(T.state.gradientDepth,l)===!1){let $=Mi(r,e,t,n,o,s,a);return u!=null&&($=J($,u)),Ks($,l,i,c)}let m=S(r,"x","depthwiseConv2d","float32"),f=S(e,"filter","depthwiseConv2d","float32"),d=m,g=!1;m.rank===3&&(g=!0,d=B(m,[1,m.shape[0],m.shape[1],m.shape[2]])),E(d.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${d.rank}.`),E(f.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${f.rank}.`),E(d.shape[3]===f.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${d.shape[3]}) must match the inChannels dimension in filter ${f.shape[2]}.`),s==null&&(s=[1,1]),E(At(t,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),rt("fused depthwiseConv2d",n,a);let y=Ps(d.shape,f.shape,t,s,n,a,!0),x;u!=null&&(x=S(u,"bias","fused conv2d"),[x]=de(x,m),Ne(y.outShape,x.shape));let b;i!=null&&(b=S(i,"prelu weights","fused depthwiseConv2d"));let I=($,D)=>{E(Os(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[O,P,F,M]=D,U=Hs($,F,l),H=PI(P.shape,U,O,t,n,s,a),X=OI(P,U,O.shape,t,n,s,a);if(M!=null){let ae=qs(x,U);return[H,X,ae]}return[H,X]},N={x:d,filter:f,bias:x,preluActivationWeights:b},k={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a,activation:l,leakyreluAlpha:c};return u==null?zt((D,O,P)=>{let F=T.runKernel(eo,N,k);return P([O,D,F]),g&&(F=B(F,[F.shape[1],F.shape[2],F.shape[3]])),{value:F,gradFunc:I}})(d,f):zt((D,O,P,F)=>{let M=T.runKernel(eo,N,k);return F([O,D,M,P]),g&&(M=B(M,[M.shape[1],M.shape[2],M.shape[3]])),{value:M,gradFunc:I}})(d,f,x)}var MI=C({fusedDepthwiseConv2d_:tB});p();function rB({a:r,b:e,transposeA:t=!1,transposeB:n=!1,bias:o,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:u=.2}){if(js(T.state.gradientDepth,s)===!1){let U=Te(r,e,t,n);return o!=null&&(U=J(U,o)),Ks(U,s,a,u)}let l=S(r,"a","fused matMul"),i=S(e,"b","fused matMul");[l,i]=de(l,i);let c=t?l.shape[l.rank-2]:l.shape[l.rank-1],m=n?i.shape[i.rank-1]:i.shape[i.rank-2],f=t?l.shape[l.rank-1]:l.shape[l.rank-2],d=n?i.shape[i.rank-2]:i.shape[i.rank-1],g=l.shape.slice(0,-2),y=i.shape.slice(0,-2),x=ge(g),b=ge(y);E(c===m,()=>`Error in fused matMul: inner shapes (${c}) and (${m}) of Tensors with shapes ${l.shape} and ${i.shape} and transposeA=${t} and transposeB=${n} must match.`);let N=Ne(l.shape.slice(0,-2),i.shape.slice(0,-2)).concat([f,d]),k=t?B(l,[x,c,f]):B(l,[x,f,c]),$=n?B(i,[b,d,m]):B(i,[b,m,d]),D;o!=null&&(D=S(o,"bias","fused matMul"),[D]=de(D,l),Ne(N,D.shape));let O;a!=null&&(O=S(a,"prelu weights","fused matMul"));let P=(U,H)=>{let[X,ae,pe,Ae]=H,ce=Hs(B(U,pe.shape),pe,s),De,Qe;if(!t&&!n?(De=Te(ce,ae,!1,!0),Qe=Te(X,ce,!0,!1)):!t&&n?(De=Te(ce,ae,!1,!1),Qe=Te(ce,X,!0,!1)):t&&!n?(De=Te(ae,ce,!1,!0),Qe=Te(X,ce,!1,!1)):(De=Te(ae,ce,!0,!0),Qe=Te(ce,X,!0,!0)),o!=null){let pt=qs(Ae,ce);return[De,Qe,pt]}else return[De,Qe]},F={a:k,b:$,bias:D,preluActivationWeights:O},M={transposeA:t,transposeB:n,activation:s,leakyreluAlpha:u};return o==null?zt((H,X,ae)=>{let pe=T.runKernel(Zn,F,M);return ae([H,X,pe]),{value:B(pe,N),gradFunc:P}})(k,$):zt((H,X,ae,pe)=>{let Ae=T.runKernel(Zn,F,M);return pe([H,X,Ae,ae]),{value:B(Ae,N),gradFunc:P}})(k,$,D)}var LI=C({fusedMatMul_:rB});p();function nB(r){return ll(r,.54,.46)}var BI=C({hammingWindow_:nB});p();function oB(r){return ll(r,.5,.5)}var om=C({hannWindow_:oB});p();function sB(r,e,t,n=!1,o=0){let s=0,a=[];for(;s+e<=r.size;)a.push(Se(r,s,e)),s+=t;if(n)for(;s<r.size;){let u=s+e-r.size,l=Me([Se(r,s,e-u),Kr([u],o)]);a.push(l),s+=t}return a.length===0?xo([],[0,e]):B(Me(a),[a.length,e])}var sm=C({frame_:sB});p();function aB(r,e,t,n,o=om){n==null&&(n=by(e));let s=sm(r,e,t),a=G(s,o(e));return zi(a,n)}var VI=C({stft_:aB});p();function iB(r,e,t,n,o="bilinear",s=0){let a=S(r,"image","cropAndResize"),u=S(e,"boxes","cropAndResize","float32"),l=S(t,"boxInd","cropAndResize","int32"),i=u.shape[0];E(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),E(u.rank===2&&u.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${i},4] but had shape ${u.shape}.`),E(l.rank===1&&l.shape[0]===i,()=>`Error in cropAndResize: boxInd must be have size [${i}] but had shape ${u.shape}.`),E(n.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${n.length}.`),E(n[0]>=1&&n[1]>=1,()=>`cropSize must be atleast [1,1], but was ${n}`),E(o==="bilinear"||o==="nearest",()=>`method must be bilinear or nearest, but was ${o}`);let c={image:a,boxes:u,boxInd:l},m={method:o,extrapolationValue:s,cropSize:n};return T.runKernel(Ko,c,m)}var UI=C({cropAndResize_:iB});p();function uB(r){let e=S(r,"image","flipLeftRight","float32");E(e.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${e.rank}.`);let t={image:e};return T.runKernel(Qo,t,{})}var WI=C({flipLeftRight_:uB});p();function lB(r){let e=S(r,"image","grayscaleToRGB"),t=e.rank-1,n=e.shape[t];E(e.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${e.rank}.`),E(n===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${n}.`);let o=new Array(e.rank);return o.fill(1,0,t),o[t]=3,co(e,o)}var GI=C({grayscaleToRGB_:lB});p();function pB(r){let e=S(r,"image","RGBToGrayscale"),t=e.rank-1,n=e.shape[t];E(e.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${e.rank}.`),E(n===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${n}.`);let o=e.dtype,s=ye(e,"float32"),a=xt([.2989,.587,.114]),u;switch(e.rank){case 2:u=po("ij,j->i",s,a);break;case 3:u=po("ijk,k->ij",s,a);break;case 4:u=po("ijkl,l->ijk",s,a);break;case 5:u=po("ijklm,m->ijkl",s,a);break;case 6:u=po("ijklmn,n->ijklm",s,a);break;default:throw new Error("Not a valid tensor rank.")}return u=or(u,-1),ye(u,o)}var zI=C({rgbToGrayscale_:pB});p();function cB(r,e,t=0,n=.5){let o=S(r,"image","rotateWithOffset","float32");E(o.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${o.rank}.`);let s={image:o},a={radians:e,fillValue:t,center:n};return T.runKernel(Ts,s,a)}var HI=C({rotateWithOffset_:cB});p();p();function _r(r,e,t,n,o,s){n==null&&(n=.5),o==null&&(o=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return t=Math.min(t,a),E(0<=n&&n<=1,()=>`iouThreshold must be in [0, 1], but was '${n}'`),E(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),E(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),E(e.rank===1,()=>"scores must be a 1D tensor"),E(e.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${e.shape[0]}`),E(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:t,iouThreshold:n,scoreThreshold:o,softNmsSigma:s}}function mB(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY){let s=S(r,"boxes","nonMaxSuppression","float32"),a=S(e,"scores","nonMaxSuppression","float32"),u=_r(s,a,t,n,o);t=u.maxOutputSize,n=u.iouThreshold,o=u.scoreThreshold;let l={maxOutputSize:t,iouThreshold:n,scoreThreshold:o};return T.runKernel(as,{boxes:s,scores:a},l)}var qI=C({nonMaxSuppression_:mB});p();p();p();function KI(r,e,t){let n=fB(r,e,t),o=n<0?-(n+1):n;r.splice(o,0,e)}function fB(r,e,t){return hB(r,e,t||dB)}function dB(r,e){return r>e?1:r<e?-1:0}function hB(r,e,t){let n=0,o=r.length,s=0,a=!1;for(;n<o;){s=n+(o-n>>>1);let u=t(e,r[s]);u>0?n=s+1:(o=s,a=!u)}return a?n:-n-1}function am(r,e,t,n,o){return vy(r,e,t,n,o,0)}function im(r,e,t,n,o,s){return vy(r,e,t,n,o,0,!1,s,!0)}function um(r,e,t,n,o,s){return vy(r,e,t,n,o,s,!0)}function vy(r,e,t,n,o,s,a=!1,u=!1,l=!1){let i=[];for(let x=0;x<e.length;x++)e[x]>o&&i.push({score:e[x],boxIndex:x,suppressBeginIndex:0});i.sort(jI);let c=s>0?-.5/s:0,m=[],f=[];for(;m.length<t&&i.length>0;){let x=i.pop(),{score:b,boxIndex:I,suppressBeginIndex:N}=x;if(b<o)break;let k=!1;for(let $=m.length-1;$>=N;--$){let D=gB(r,I,m[$]);if(D>=n){k=!0;break}if(x.score=x.score*xB(n,c,D),x.score<=o)break}x.suppressBeginIndex=m.length,k||(x.score===b?(m.push(I),f.push(x.score)):x.score>o&&KI(i,x,jI))}let d=m.length,g=t-d;u&&g>0&&(m.push(...new Array(g).fill(0)),f.push(...new Array(g).fill(0)));let y={selectedIndices:m};return a&&(y.selectedScores=f),l&&(y.validOutputs=d),y}function gB(r,e,t){let n=r.subarray(e*4,e*4+4),o=r.subarray(t*4,t*4+4),s=Math.min(n[0],n[2]),a=Math.min(n[1],n[3]),u=Math.max(n[0],n[2]),l=Math.max(n[1],n[3]),i=Math.min(o[0],o[2]),c=Math.min(o[1],o[3]),m=Math.max(o[0],o[2]),f=Math.max(o[1],o[3]),d=(u-s)*(l-a),g=(m-i)*(f-c);if(d<=0||g<=0)return 0;let y=Math.max(s,i),x=Math.max(a,c),b=Math.min(u,m),I=Math.min(l,f),N=Math.max(b-y,0)*Math.max(I-x,0);return N/(d+g-N)}function xB(r,e,t){let n=Math.exp(e*t*t);return t<=r?n:0}function jI(r,e){return r.score-e.score||r.score===e.score&&e.boxIndex-r.boxIndex}async function yB(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY){let s=S(r,"boxes","nonMaxSuppressionAsync"),a=S(e,"scores","nonMaxSuppressionAsync"),u=_r(s,a,t,n,o);t=u.maxOutputSize,n=u.iouThreshold,o=u.scoreThreshold;let l=await Promise.all([s.data(),a.data()]),i=l[0],c=l[1],{selectedIndices:m}=am(i,c,t,n,o);return s!==r&&s.dispose(),a!==e&&a.dispose(),xt(m,"int32")}var XI=yB;p();function bB(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=0){let a=S(r,"boxes","nonMaxSuppression"),u=S(e,"scores","nonMaxSuppression"),l=_r(a,u,t,n,o,s);t=l.maxOutputSize,n=l.iouThreshold,o=l.scoreThreshold,s=l.softNmsSigma;let i={boxes:a,scores:u},c={maxOutputSize:t,iouThreshold:n,scoreThreshold:o,softNmsSigma:s},m=T.runKernel(us,i,c);return{selectedIndices:m[0],selectedScores:m[1]}}var YI=C({nonMaxSuppressionWithScore_:bB});p();async function wB(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=0){let a=S(r,"boxes","nonMaxSuppressionAsync"),u=S(e,"scores","nonMaxSuppressionAsync"),l=_r(a,u,t,n,o,s);t=l.maxOutputSize,n=l.iouThreshold,o=l.scoreThreshold,s=l.softNmsSigma;let i=await Promise.all([a.data(),u.data()]),c=i[0],m=i[1],{selectedIndices:f,selectedScores:d}=um(c,m,t,n,o,s);return a!==r&&a.dispose(),u!==e&&u.dispose(),{selectedIndices:xt(f,"int32"),selectedScores:xt(d)}}var QI=wB;p();function vB(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=!1){let a=S(r,"boxes","nonMaxSuppression"),u=S(e,"scores","nonMaxSuppression"),l=_r(a,u,t,n,o,null),i=l.maxOutputSize,c=l.iouThreshold,m=l.scoreThreshold,f={boxes:a,scores:u},d={maxOutputSize:i,iouThreshold:c,scoreThreshold:m,padToMaxOutputSize:s},g=T.runKernel(is,f,d);return{selectedIndices:g[0],validOutputs:g[1]}}var ZI=C({nonMaxSuppressionPadded_:vB});p();async function SB(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=!1){let a=S(r,"boxes","nonMaxSuppressionAsync"),u=S(e,"scores","nonMaxSuppressionAsync"),l=_r(a,u,t,n,o,null),i=l.maxOutputSize,c=l.iouThreshold,m=l.scoreThreshold,[f,d]=await Promise.all([a.data(),u.data()]),{selectedIndices:g,validOutputs:y}=im(f,d,i,c,m,s);return a!==r&&a.dispose(),u!==e&&u.dispose(),{selectedIndices:xt(g,"int32"),validOutputs:re(y,"int32")}}var JI=SB;p();function IB(r,e,t=!1,n=!1){let o=S(r,"images","resizeBilinear");E(o.rank===3||o.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${o.rank}.`),E(e.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${e}.`),E(n===!1||t===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=o,a=!1;o.rank===3&&(a=!0,s=B(o,[1,o.shape[0],o.shape[1],o.shape[2]]));let[]=e,u={images:s},l={alignCorners:t,halfPixelCenters:n,size:e},i=T.runKernel(fs,u,l);return a?B(i,[i.shape[1],i.shape[2],i.shape[3]]):i}var eC=C({resizeBilinear_:IB});p();function CB(r,e,t=!1,n=!1){let o=S(r,"images","resizeNearestNeighbor");E(o.rank===3||o.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${o.rank}.`),E(e.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${e}.`),E(o.dtype==="float32"||o.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),E(n===!1||t===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=o,a=!1;o.rank===3&&(a=!0,s=B(o,[1,o.shape[0],o.shape[1],o.shape[2]]));let[]=e,u={images:s},l={alignCorners:t,halfPixelCenters:n,size:e},i=T.runKernel(ms,u,l);return a?B(i,[i.shape[1],i.shape[2],i.shape[3]]):i}var tC=C({resizeNearestNeighbor_:CB});p();function NB(r,e="binary",t=!1,n=.5){let o=S(r,"image","threshold"),s=.2989,a=.587,u=.114,l=o.shape[0]*o.shape[1],i=G(xt([n]),255),c,m,f,d;if(E(o.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${o.rank}.`),E(o.shape[2]===3||o.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${o.shape[2]}.`),E(o.dtype==="int32"||o.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${o.dtype}.`),E(e==="otsu"||e==="binary",()=>`Method must be binary or otsu, but was ${e}`),o.shape[2]===3){[c,m,f]=vn(o,[1,1,1],-1);let x=G(c,s),b=G(m,a),I=G(f,u);d=J(J(x,b),I)}else d=r;if(e==="otsu"){let x=gc(ye(jc(d),"int32"),wt([]),256);i=TB(x,l)}let g=t?Bi(d,i):Ls(d,i);return ye(G(g,255),"int32")}function TB(r,e){let t=xt([-1]),n=xt([0]),o=xt([0]),s,a,u,l,i,c;for(let m=0;m<r.size-1;m++){s=Se(r,0,m+1),a=Se(r,m+1),i=be(_e(s),e),c=be(_e(a),e);let f=_e(G(s,fo(0,s.size)));u=be(f,_e(s));let d=Kr(a.shape,s.size),g=J(fo(0,a.size),d),y=G(a,g);l=be(_e(y),_e(a));let x=oe(u,l),b=oe(u,l),I=G(i,c);o=G(G(I,x),b);let N=Ls(o,n);n=hr(N,o,n),t=hr(N,xt([m]),t)}return t}var rC=C({threshold_:NB});p();function _B(r,e,t="nearest",n="constant",o=0,s){let a=S(r,"image","transform","float32"),u=S(e,"transforms","transform","float32");E(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),E(u.rank===2&&(u.shape[0]===a.shape[0]||u.shape[0]===1)&&u.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),E(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let l={image:a,transforms:u},i={interpolation:t,fillMode:n,fillValue:o,outputShape:s};return T.runKernel(Cs,l,i)}var nC=C({transform_:_B});p();function kB(r,e,t){let n=S(r,"a","bandPart");E(n.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${n.rank}.`);let o=n.shape,[s,a]=n.shape.slice(-2),u,l;typeof e=="number"?(E(e%1===0,()=>`bandPart(): numLower must be an integer, got ${e}.`),E(e<=s,()=>`bandPart(): numLower (${e}) must not be greater than the number of rows (${s}).`),u=S(e<0?s:e,"numLower","bandPart")):(E(e.dtype==="int32",()=>"bandPart(): numLower's dtype must be an int32."),u=hr(sl(e,0),s,Us(e,s))),typeof t=="number"?(E(t%1===0,()=>`bandPart(): numUpper must be an integer, got ${t}.`),E(t<=a,()=>`bandPart(): numUpper (${t}) must not be greater than the number of columns (${a}).`),l=S(t<0?a:t,"numUpper","bandPart")):(E(t.dtype==="int32",()=>"bandPart(): numUpper's dtype must be an int32."),l=hr(sl(t,0),a,Us(t,a)));let i=B(fo(0,s,1,"int32"),[-1,1]),c=fo(0,a,1,"int32"),m=oe(i,c),f=Bs(Bi(m,u),kc(m,St(l))),d=Tr([s,a],n.dtype);return B(Pt(xr(B(n,[-1,s,a])).map(g=>hr(f,g,d))),o)}var oC=C({bandPart_:kB});p();function EB(r){let e;if(Array.isArray(r)){e=!1,E(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let o=r[0].shape[0];for(let s=1;s<r.length;++s)E(r[s].shape[0]===o,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${o})`)}else e=!0,r=vn(r,r.shape[0],0).map(o=>go(o,[0]));E(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let t=[],n=r;for(let o=0;o<r.length;++o)t.push(T.tidy(()=>{let s=n[o];if(o>0)for(let a=0;a<o;++a){let u=G(_e(G(t[a],s)),t[a]);s=oe(s,u)}return be(s,Ms(s,"euclidean"))}));return e?Pt(t,0):t}var sC=C({gramSchmidt_:EB});p();function $B(r,e=!1){if(E(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return aC(r,e);{let t=r.shape.slice(0,r.shape.length-2).reduce((l,i)=>l*i),n=xr(B(r,[t,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),o=[],s=[];n.forEach(l=>{let[i,c]=aC(l,e);o.push(i),s.push(c)});let a=B(Pt(o,0),r.shape),u=B(Pt(s,0),r.shape);return[a,u]}}function aC(r,e=!1){return T.tidy(()=>{E(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let t=r.shape[0],n=r.shape[1],o=Nc(t),s=nr(r),a=xo([[1]],[1,1]),u=nr(a),l=t>=n?n:t;for(let i=0;i<l;++i){let c=s,m=u,f=o;[u,s,o]=T.tidy(()=>{let d=Se(s,[i,i],[t-i,1]),g=Ms(d),y=Se(s,[i,i],[1,1]),x=hr(Ls(y,0),xo([[-1]]),xo([[1]])),b=oe(y,G(x,g)),I=be(d,b);I.shape[0]===1?u=nr(a):u=Me([a,Se(I,[1,0],[I.shape[0]-1,I.shape[1]])],0);let N=St(be(Te(x,b),g)),k=Se(s,[i,0],[t-i,n]),$=G(N,u),D=nm(u);if(i===0)s=oe(k,Te($,Te(D,k)));else{let F=oe(k,Te($,Te(D,k)));s=Me([Se(s,[0,0],[i,n]),F],0)}let O=nm($),P=Se(o,[0,i],[t,o.shape[1]-i]);if(i===0)o=oe(P,Te(Te(P,u),O));else{let F=oe(P,Te(Te(P,u),O));o=Me([Se(o,[0,0],[t,i]),F],1)}return[u,s,o]}),Je([c,m,f])}return!e&&t>n&&(o=Se(o,[0,0],[t,n]),s=Se(s,[0,0],[n,n])),[o,s]})}var iC=C({qr_:$B});p();p();var et;(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(et||(et={}));p();function AB(r,e,t=et.SUM_BY_NONZERO_WEIGHTS){let n=S(r,"losses","computeWeightedLoss"),o=null;e!=null&&(o=S(e,"weights","computeWeightedLoss"));let s=o==null?n:G(n,o);if(t===et.NONE)return s;if(t===et.SUM)return _e(s);if(t===et.MEAN){if(o==null)return Vs(s);{let a=n.size/o.size,u=be(_e(s),_e(o));return a>1?be(u,re(a)):u}}if(t===et.SUM_BY_NONZERO_WEIGHTS){if(o==null)return be(_e(s),re(n.size));{let a=G(o,Xr(n.shape)),u=ye(_e(Bc(a,re(0))),"float32");return be(_e(s),u)}}throw Error(`Unknown reduction: ${t}`)}var It=C({computeWeightedLoss_:AB});function RB(r,e,t,n=et.SUM_BY_NONZERO_WEIGHTS){let o=S(r,"labels","absoluteDifference"),s=S(e,"predictions","absoluteDifference"),a=null;t!=null&&(a=S(t,"weights","absoluteDifference")),je(o.shape,s.shape,"Error in absoluteDifference: ");let u=ht(oe(o,s));return It(u,a,n)}var uC=C({absoluteDifference_:RB});p();function DB(r,e,t,n,o=et.SUM_BY_NONZERO_WEIGHTS){let s=S(r,"labels","cosineDistance"),a=S(e,"predictions","cosineDistance"),u=null;n!=null&&(u=S(n,"weights","cosineDistance")),je(s.shape,a.shape,"Error in cosineDistance: ");let l=re(1),i=oe(l,_e(G(s,a),t,!0));return It(i,u,o)}var lC=C({cosineDistance_:DB});p();function FB(r,e,t,n=et.SUM_BY_NONZERO_WEIGHTS){let o=S(r,"labels","hingeLoss"),s=S(e,"predictions","hingeLoss"),a=null;t!=null&&(a=S(t,"weights","hingeLoss")),je(o.shape,s.shape,"Error in hingeLoss: ");let u=re(1);o=oe(G(re(2),o),u);let l=ho(oe(u,G(o,s)));return It(l,a,n)}var pC=C({hingeLoss_:FB});p();function OB(r,e,t,n=1,o=et.SUM_BY_NONZERO_WEIGHTS){let s=S(r,"labels","huberLoss"),a=S(e,"predictions","huberLoss"),u=null;t!=null&&(u=S(t,"weights","huberLoss")),je(s.shape,a.shape,"Error in huberLoss: ");let l=re(n),i=ht(oe(a,s)),c=Us(i,l),m=oe(i,c),f=J(G(re(.5),gt(c)),G(l,m));return It(f,u,o)}var cC=C({huberLoss_:OB});p();function PB(r,e,t,n=1e-7,o=et.SUM_BY_NONZERO_WEIGHTS){let s=S(r,"labels","logLoss"),a=S(e,"predictions","logLoss"),u=null;t!=null&&(u=S(t,"weights","logLoss")),je(s.shape,a.shape,"Error in logLoss: ");let l=re(1),i=re(n),c=St(G(s,bn(J(a,i)))),m=G(oe(l,s),bn(J(oe(l,a),i))),f=oe(c,m);return It(f,u,o)}var mC=C({logLoss_:PB});p();function MB(r,e,t,n=et.SUM_BY_NONZERO_WEIGHTS){let o=S(r,"labels","meanSquaredError"),s=S(e,"predictions","meanSquaredError"),a=null;t!=null&&(a=S(t,"weights","meanSquaredError")),je(o.shape,s.shape,"Error in meanSquaredError: ");let u=Qc(o,s);return It(u,a,n)}var fC=C({meanSquaredError_:MB});p();function LB(r,e){let t=S(r,"labels","sigmoidCrossEntropyWithLogits"),n=S(e,"logits","sigmoidCrossEntropyWithLogits");je(t.shape,n.shape,"Error in sigmoidCrossEntropyWithLogits: ");let o=ho(n),s=G(n,t),a=$c(Nr(St(ht(n))));return J(oe(o,s),a)}function BB(r,e,t,n=0,o=et.SUM_BY_NONZERO_WEIGHTS){let s=S(r,"multiClassLabels","sigmoidCrossEntropy"),a=S(e,"logits","sigmoidCrossEntropy"),u=null;if(t!=null&&(u=S(t,"weights","sigmoidCrossEntropy")),je(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),n>0){let i=re(n),c=re(1),m=re(.5);s=J(G(s,oe(c,i)),G(m,i))}let l=LB(s,a);return It(l,u,o)}var dC=C({sigmoidCrossEntropy_:BB});p();function VB(r,e,t=-1){if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${e.rank} and dim was ${t}`);return zt((o,s,a)=>{let l=Rc(s,[t],!0),i=oe(ye(s,"float32"),l);a([o,i]);let c=St(G(i,o));return{value:_e(c,[t]),gradFunc:(d,g)=>{let[y,x]=g,b=xn(d.shape,[t]);return[G(B(d,b),oe(ye(y,"float32"),Nr(x))),G(B(d,b),oe(Nr(x),ye(y,"float32")))]}}})(r,e)}function UB(r,e,t,n=0,o=et.SUM_BY_NONZERO_WEIGHTS){let s=S(r,"onehotLabels","softmaxCrossEntropy"),a=S(e,"logits","softmaxCrossEntropy"),u=null;if(t!=null&&(u=S(t,"weights","softmaxCrossEntropy")),je(s.shape,a.shape,"Error in softmaxCrossEntropy: "),n>0){let i=re(n),c=re(1),m=re(s.shape[1]);s=J(G(s,oe(c,i)),be(i,m))}let l=VB(s,a);return It(l,u,o)}var hC=C({softmaxCrossEntropy_:UB});p();function WB(r,e,t,n){let o=S(r,"indices","sparseFillEmptyRows","int32"),s=S(e,"values","sparseFillEmptyRows"),a=S(t,"denseShape","sparseFillEmptyRows","int32"),u=S(n,"defaultValue","sparseFillEmptyRows",s.dtype);if(o.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${o.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(u.rank!==0)throw new Error(`Default value should be a scalar but received shape ${u.shape}`);let l={indices:o,values:s,denseShape:a,defaultValue:u},i=T.runKernel(fi,l);return{outputIndices:i[0],outputValues:i[1],emptyRowIndicator:i[2],reverseIndexMap:i[3]}}var gC=C({sparseFillEmptyRows_:WB});p();function GB(r,e,t){let n=S(r,"inputIndices","sparseReshape","int32"),o=S(e,"inputShape","sparseReshape","int32"),s=S(t,"newShape","sparseReshape","int32");if(n.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${n.shape}`);if(o.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${o.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:n,inputShape:o,newShape:s},u=T.runKernel(ws,a);return{outputIndices:u[0],outputShape:u[1]}}var xC=C({sparseReshape_:GB});p();function zB(r,e,t){let n=S(r,"data","sparseSegmentMean"),o=S(e,"indices","sparseSegmentMean","int32"),s=S(t,"segmentIds","sparseSegmentMean","int32");if(n.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${o.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:n,indices:o,segmentIds:s};return T.runKernel(di,a)}var yC=C({sparseSegmentMean_:zB});p();function HB(r,e,t){let n=S(r,"data","sparseSegmentSum"),o=S(e,"indices","sparseSegmentSum","int32"),s=S(t,"segmentIds","sparseSegmentSum","int32");if(n.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${o.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:n,indices:o,segmentIds:s};return T.runKernel(hi,a)}var bC=C({sparseSegmentSum_:HB});p();function qB(r,e,t,n,o,s,a,u){let l=S(r,"data","stringNGrams","string");if(l.dtype!=="string")throw new Error("Data must be of datatype string");if(l.shape.length!==1)throw new Error(`Data must be a vector, saw: ${l.shape}`);let i=S(e,"dataSplits","stringNGrams");if(i.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let c={separator:t,nGramWidths:n,leftPad:o,rightPad:s,padWidth:a,preserveShortSequences:u},m={data:l,dataSplits:i},f=T.runKernel(xi,m,c);return{nGrams:f[0],nGramsSplits:f[1]}}var wC=C({stringNGrams_:qB});p();function KB(r,e,t=!0){let n=S(r,"input","stringSplit","string"),o=S(e,"delimiter","stringSplit","string");if(n.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${n.shape}`);if(o.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${o.shape}`);let s={skipEmpty:t},a={input:n,delimiter:o},u=T.runKernel(yi,a,s);return{indices:u[0],values:u[1],shape:u[2]}}var vC=C({stringSplit_:KB});p();function jB(r,e){let t=S(r,"input","stringToHashBucketFast","string"),n={numBuckets:e};if(e<=0)throw new Error("Number of buckets must be at least 1");let o={input:t};return T.runKernel(bi,o,n)}var SC=C({stringToHashBucketFast_:jB});p();function XB(r,e,t,n=!0){let o=S(r,"input","staticRegexReplace","string"),s={pattern:e,rewrite:t,replaceGlobal:n};return T.runKernel(gi,{x:o},s)}var IC=C({staticRegexReplace_:XB});var YB={fft:Gi,ifft:zs,rfft:zi,irfft:Yc},QB={hammingWindow:BI,hannWindow:om,frame:sm,stft:VI},ZB={flipLeftRight:WI,grayscaleToRGB:GI,resizeNearestNeighbor:tC,resizeBilinear:eC,rgbToGrayscale:zI,rotateWithOffset:HI,cropAndResize:UI,nonMaxSuppression:qI,nonMaxSuppressionAsync:XI,nonMaxSuppressionWithScore:YI,nonMaxSuppressionWithScoreAsync:QI,nonMaxSuppressionPadded:ZI,nonMaxSuppressionPaddedAsync:JI,threshold:rC,transform:nC},JB={bandPart:oC,gramSchmidt:sC,qr:iC},eV={absoluteDifference:uC,computeWeightedLoss:It,cosineDistance:lC,hingeLoss:pC,huberLoss:cC,logLoss:mC,meanSquaredError:fC,sigmoidCrossEntropy:dC,softmaxCrossEntropy:hC},tV={sparseFillEmptyRows:gC,sparseReshape:xC,sparseSegmentMean:yC,sparseSegmentSum:bC},rV={stringNGrams:wC,stringSplit:vC,stringToHashBucketFast:SC,staticRegexReplace:IC};p();p();var nV=new Map,oV=new Map,lm=class{getClassName(){return this.constructor.className}static fromConfig(e,t){return new e(t)}},Sy=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(e){r.getMap().classNameMap[e.className]=[e,e.fromConfig]}};function CC(r,e,t){E(r.className!=null,()=>"Class being registered does not have the static className property defined."),E(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),E(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof e>"u"&&(e="Custom"),typeof t>"u"&&(t=r.className);let n=t,o=e+">"+n;return Sy.register(r),nV.set(o,r),oV.set(r,o),r}var Ht=class extends lm{minimize(e,t=!1,n){let{value:o,grads:s}=this.computeGradients(e,n);if(n!=null){let a=n.map(u=>({name:u.name,tensor:s[u.name]}));this.applyGradients(a)}else this.applyGradients(s);return Je(s),t?o:(o.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(e,t){return uS(e,t)}dispose(){this.iterations_!=null&&Je(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:re(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(e){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(e){return this.iterations_=(await e[0].tensor.data())[0],e.slice(1)}};Object.defineProperty(Ht,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var pm=class extends Ht{static get className(){return"Adadelta"}constructor(e,t,n=null){super(),this.learningRate=e,this.rho=t,this.epsilon=n,this.accumulatedGrads=[],this.accumulatedUpdates=[],n==null&&(this.epsilon=T.backend.epsilon())}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=T.registeredVariables[n],a=!1;this.accumulatedGrads[o]==null&&(this.accumulatedGrads[o]={originalName:`${n}/accum_grad`,variable:le(()=>lt(s).variable(a))}),this.accumulatedUpdates[o]==null&&(this.accumulatedUpdates[o]={originalName:`${n}/accum_var`,variable:le(()=>lt(s).variable(a))});let u=Array.isArray(e)?e[o].tensor:e[n];if(u==null)return;let l=this.accumulatedGrads[o].variable,i=this.accumulatedUpdates[o].variable;le(()=>{let c=J(G(l,this.rho),G(gt(u),1-this.rho)),m=G(be(Gt(J(i,this.epsilon)),Gt(J(l,this.epsilon))),u),f=J(G(i,this.rho),G(gt(m),1-this.rho));l.assign(c),i.assign(f);let d=J(G(m,-this.learningRate),s);s.assign(d)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(Je(this.accumulatedGrads.map(e=>e.variable)),Je(this.accumulatedUpdates.map(e=>e.variable)))}async getWeights(){let e=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=e.length/2,n=!1;this.accumulatedGrads=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedUpdates=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.rho,t.epsilon)}};p();var cm=class extends Ht{static get className(){return"Adagrad"}constructor(e,t=.1){super(),this.learningRate=e,this.initialAccumulatorValue=t,this.accumulatedGrads=[]}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=T.registeredVariables[n];this.accumulatedGrads[o]==null&&(this.accumulatedGrads[o]={originalName:`${n}/accumulator`,variable:le(()=>Kr(s.shape,this.initialAccumulatorValue).variable(!1))});let a=Array.isArray(e)?e[o].tensor:e[n];if(a==null)return;let u=this.accumulatedGrads[o].variable;le(()=>{let l=J(u,gt(a));u.assign(l);let i=J(G(be(a,Gt(J(l,T.backend.epsilon()))),-this.learningRate),s);s.assign(i)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&Je(this.accumulatedGrads.map(e=>e.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulatedGrads=e.map(n=>({originalName:n.name,variable:n.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(e,t){return new e(t.learningRate,t.initialAccumulatorValue)}};p();var mm=class extends Ht{static get className(){return"Adam"}constructor(e,t,n,o=null){super(),this.learningRate=e,this.beta1=t,this.beta2=n,this.epsilon=o,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],le(()=>{this.accBeta1=re(t).variable(),this.accBeta2=re(n).variable()}),o==null&&(this.epsilon=T.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(n=>n.name):Object.keys(e);le(()=>{let n=oe(1,this.accBeta1),o=oe(1,this.accBeta2);t.forEach((s,a)=>{let u=T.registeredVariables[s],l=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:le(()=>lt(u).variable(l))}),this.accumulatedSecondMoment[a]==null&&(this.accumulatedSecondMoment[a]={originalName:`${s}/v`,variable:le(()=>lt(u).variable(l))});let i=Array.isArray(e)?e[a].tensor:e[s];if(i==null)return;let c=this.accumulatedFirstMoment[a].variable,m=this.accumulatedSecondMoment[a].variable,f=J(G(c,this.beta1),G(i,1-this.beta1)),d=J(G(m,this.beta2),G(gt(i),1-this.beta2)),g=be(f,n),y=be(d,o);c.assign(f),m.assign(d);let x=J(G(be(g,J(Gt(y),this.epsilon)),-this.learningRate),u);u.assign(x)}),this.accBeta1.assign(G(this.accBeta1,this.beta1)),this.accBeta2.assign(G(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&Je(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedSecondMoment!=null&&Je(this.accumulatedSecondMoment.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e),le(()=>{this.accBeta1.assign(yn(this.beta1,this.iterations_+1)),this.accBeta2.assign(yn(this.beta2,this.iterations_+1))});let t=e.length/2,n=!1;this.accumulatedFirstMoment=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedSecondMoment=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon)}};p();var fm=class extends Ht{static get className(){return"Adamax"}constructor(e,t,n,o=null,s=0){super(),this.learningRate=e,this.beta1=t,this.beta2=n,this.epsilon=o,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],le(()=>{this.iteration=re(0).variable(),this.accBeta1=re(t).variable()}),o==null&&(this.epsilon=T.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(n=>n.name):Object.keys(e);le(()=>{let n=oe(1,this.accBeta1),o=be(-this.learningRate,J(G(this.iteration,this.decay),1));t.forEach((s,a)=>{let u=T.registeredVariables[s],l=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:lt(u).variable(l)}),this.accumulatedWeightedInfNorm[a]==null&&(this.accumulatedWeightedInfNorm[a]={originalName:`${s}/v`,variable:lt(u).variable(l)});let i=Array.isArray(e)?e[a].tensor:e[s];if(i==null)return;let c=this.accumulatedFirstMoment[a].variable,m=this.accumulatedWeightedInfNorm[a].variable,f=J(G(c,this.beta1),G(i,1-this.beta1)),d=G(m,this.beta2),g=ht(i),y=Mc(d,g);c.assign(f),m.assign(y);let x=J(G(be(o,n),be(f,J(y,this.epsilon))),u);u.assign(x)}),this.iteration.assign(J(this.iteration,1)),this.accBeta1.assign(G(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&Je(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedWeightedInfNorm!=null&&Je(this.accumulatedWeightedInfNorm.map(e=>e.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(e){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon,t.decay)}};p();p();var qi=class extends Ht{static get className(){return"SGD"}constructor(e){super(),this.learningRate=e,this.setLearningRate(e)}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=Array.isArray(e)?e[o].tensor:e[n];if(s==null)return;let a=T.registeredVariables[n];le(()=>{let u=J(G(this.c,s),a);a.assign(u)})}),this.incrementIterations()}setLearningRate(e){this.learningRate=e,this.c!=null&&this.c.dispose(),this.c=Wt(re(-e))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(e){if(e=await this.extractIterations(e),e.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(e,t){return new e(t.learningRate)}};var dm=class extends qi{static get className(){return"Momentum"}constructor(e,t,n=!1){super(e),this.learningRate=e,this.momentum=t,this.useNesterov=n,this.accumulations=[],this.m=re(this.momentum)}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=T.registeredVariables[n];this.accumulations[o]==null&&(this.accumulations[o]={originalName:`${n}/momentum`,variable:le(()=>lt(s).variable(!1))});let a=this.accumulations[o].variable,u=Array.isArray(e)?e[o].tensor:e[n];u!=null&&le(()=>{let l,i=J(G(this.m,a),u);this.useNesterov?l=J(G(this.c,J(u,G(i,this.m))),s):l=J(G(this.c,i),s),a.assign(i),s.assign(l)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&Je(this.accumulations.map(e=>e.variable))}setMomentum(e){this.momentum=e}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulations=e.map(n=>({originalName:n.name,variable:n.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(e,t){return new e(t.learningRate,t.momentum,t.useNesterov)}};p();var hm=class extends Ht{static get className(){return"RMSProp"}constructor(e,t=.9,n=0,o=null,s=!1){if(super(),this.learningRate=e,this.decay=t,this.momentum=n,this.epsilon=o,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,o==null&&(this.epsilon=T.backend.epsilon()),e==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=T.registeredVariables[n],a=!1;this.accumulatedMeanSquares[o]==null&&(this.accumulatedMeanSquares[o]={originalName:`${n}/rms`,variable:le(()=>lt(s).variable(a))}),this.accumulatedMoments[o]==null&&(this.accumulatedMoments[o]={originalName:`${n}/momentum`,variable:le(()=>lt(s).variable(a))}),this.accumulatedMeanGrads[o]==null&&this.centered&&(this.accumulatedMeanGrads[o]={originalName:`${n}/mg`,variable:le(()=>lt(s).variable(a))});let u=Array.isArray(e)?e[o].tensor:e[n];if(u==null)return;let l=this.accumulatedMeanSquares[o].variable,i=this.accumulatedMoments[o].variable;le(()=>{let c=J(G(l,this.decay),G(gt(u),1-this.decay));if(this.centered){let m=this.accumulatedMeanGrads[o].variable,f=J(G(m,this.decay),G(u,1-this.decay)),d=be(G(u,this.learningRate),Gt(oe(c,J(gt(f),this.epsilon)))),g=J(G(i,this.momentum),d);l.assign(c),m.assign(f),i.assign(g);let y=oe(s,g);s.assign(y)}else{let m=J(G(l,this.decay),G(gt(u),1-this.decay)),f=J(G(i,this.momentum),be(G(u,this.learningRate),Gt(J(m,this.epsilon))));l.assign(m),i.assign(f);let d=oe(s,f);s.assign(d)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&Je(this.accumulatedMeanSquares.map(e=>e.variable)),this.accumulatedMeanGrads!=null&&this.centered&&Je(this.accumulatedMeanGrads.map(e=>e.variable)),this.accumulatedMoments!=null&&Je(this.accumulatedMoments.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&e.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=this.centered?e.length/3:e.length/2,n=!1;this.accumulatedMeanSquares=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedMoments=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.centered&&(this.accumulatedMeanGrads=e.slice(t*2,t*3).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(e,t){return new e(t.learningRate,t.decay,t.momentum,t.epsilon,t.centered)}};var sV=[pm,cm,mm,fm,dm,hm,qi];function NC(){for(let r of sV)CC(r)}p();var ml={};Re(ml,{CompositeArrayBuffer:()=>vt,browserFiles:()=>_C,browserHTTPRequest:()=>AC,concatenateArrayBuffers:()=>Gv,copyModel:()=>n0,decodeWeights:()=>ic,decodeWeightsStream:()=>uc,encodeWeights:()=>Bv,fromMemory:()=>RC,fromMemorySync:()=>ky,getLoadHandlers:()=>Kv,getModelArtifactsForJSON:()=>Ai,getModelArtifactsForJSONSync:()=>ty,getModelArtifactsInfoForJSON:()=>Ur,getSaveHandlers:()=>qv,getWeightSpecs:()=>Xu,http:()=>xm,isHTTPScheme:()=>gm,listModels:()=>t0,loadWeights:()=>EC,moveModel:()=>o0,registerLoadRouter:()=>Hv,registerSaveRouter:()=>zv,removeModel:()=>r0,weightsLoaderFactory:()=>Ty,withSaveHandler:()=>DC,withSaveHandlerSync:()=>FC});p();p();var aV="model",iV=".json",uV=".weights.bin";function TC(r){return new Promise(e=>setTimeout(e)).then(r)}var Ki=class r{constructor(e){if(!R().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");e.startsWith(r.URL_SCHEME)&&(e=e.slice(r.URL_SCHEME.length)),(e==null||e.length===0)&&(e=aV),this.modelJsonFileName=e+iV,this.weightDataFileName=e+uV}async save(e){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let t=vt.join(e.weightData),n=window.URL.createObjectURL(new Blob([t],{type:"application/octet-stream"}));if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:e.weightSpecs}],s=lc(e,o),a=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),u=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(u.download=this.modelJsonFileName,u.href=a,await TC(()=>u.dispatchEvent(new MouseEvent("click"))),e.weightData!=null){let l=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;l.download=this.weightDataFileName,l.href=n,await TC(()=>l.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:Ur(e)}}}};Ki.URL_SCHEME="downloads://";var Iy=class{constructor(e){if(e==null||e.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${e}`);this.jsonFile=e[0],this.weightsFiles=e.slice(1)}async load(){return new Promise((e,t)=>{let n=new FileReader;n.onload=o=>{let s=JSON.parse(o.target.result),a=s.modelTopology;if(a==null){t(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){t(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){e({modelTopology:a});return}let l=Ai(s,i=>this.loadWeights(i));e(l)},n.onerror=o=>t(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),n.readAsText(this.jsonFile)})}loadWeights(e){let t=[],n=[];for(let a of e)t.push(...a.weights),n.push(...a.paths);let o=this.checkManifestAndWeightFiles(e),s=n.map(a=>this.loadWeightsFile(a,o[a]));return Promise.all(s).then(a=>[t,a])}loadWeightsFile(e,t){return new Promise((n,o)=>{let s=new FileReader;s.onload=a=>{let u=a.target.result;n(u)},s.onerror=a=>o(`Failed to weights data from file of path '${e}'.`),s.readAsArrayBuffer(t)})}checkManifestAndWeightFiles(e){let t=[],n=this.weightsFiles.map(s=>ey(s.name)),o={};for(let s of e)s.paths.forEach(a=>{let u=ey(a);if(t.indexOf(u)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${u}'`);if(t.push(u),n.indexOf(u)===-1)throw new Error(`Weight file with basename '${u}' is not provided.`);o[a]=this.weightsFiles[n.indexOf(u)]});if(t.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${t.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return o}},lV=r=>R().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Ki.URL_SCHEME)?pV(r.slice(Ki.URL_SCHEME.length)):null;mt.registerSaveRouter(lV);function pV(r="model"){return new Ki(r)}function _C(r){return new Iy(r)}p();p();p();function Cy(r,e,t,n){a(r),t=t??0,n=n??1,u(t,n);let o=0,s=l=>(l.then(i=>{let c=t+ ++o/r.length*(n-t);return e(c),i}),l);function a(l){E(l!=null&&Array.isArray(l)&&l.length>0,()=>"promises must be a none empty array")}function u(l,i){E(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${l}`),E(i>=0&&i<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${i}`),E(i>=l,()=>`startFraction must be no more than endFraction, but got startFraction ${l} and endFraction ${i}`)}return Promise.all(r.map(s))}async function Ny(r,e){e==null&&(e={});let t=e.fetchFunc==null?R().platform.fetch:e.fetchFunc,n=r.map(m=>t(m,e.requestInit,{isBinary:!0})),u=(e.onProgress==null?await Promise.all(n):await Cy(n,e.onProgress,0,.5)).map(m=>m.arrayBuffer());return e.onProgress==null?await Promise.all(u):await Cy(u,e.onProgress,.5,1)}function kC(r,e){var t;let n=e.fetchFunc==null?R().platform.fetch:e.fetchFunc,o=0,s;return(t=e.onProgress)===null||t===void 0||t.call(e,0),new ReadableStream({pull:async a=>{for(var u;o<r.length;){s||(s=(await n(r[o],e.requestInit,{isBinary:!0})).body.getReader());let{done:l,value:i}=await s.read();if(l){o++,s=void 0,(u=e.onProgress)===null||u===void 0||u.call(e,o/r.length);continue}a.enqueue(i);return}a.close()}})}async function EC(r,e="",t,n){return Ty(a=>Ny(a,{requestInit:n}))(r,e,t)}function Ty(r){return async(e,t="",n)=>{let o=e.map(()=>!1),s={},a=n!=null?n.map(()=>!1):[],u=[];if(e.forEach((d,g)=>{let y=0;d.weights.forEach(x=>{let b="quantization"in x?x.quantization.dtype:x.dtype,I=hn[b]*ge(x.shape),N=()=>{o[g]=!0,s[g]==null&&(s[g]=[]),s[g].push({manifestEntry:x,groupOffset:y,sizeBytes:I})};n!=null?n.forEach((k,$)=>{k===x.name&&(N(),a[$]=!0)}):N(),u.push(x.name),y+=I})}),!a.every(d=>d)){let d=n.filter((g,y)=>!a[y]);throw new Error(`Could not find weights in manifest with names: ${d.join(", ")}. 
Manifest JSON has weights with names: ${u.join(", ")}.`)}let l=o.reduce((d,g,y)=>(g&&d.push(y),d),[]),i=[];l.forEach(d=>{e[d].paths.forEach(g=>{let y=t+(t.endsWith("/")?"":"/")+g;i.push(y)})});let c=await r(i),m={},f=0;return l.forEach(d=>{let g=e[d].paths.length,y=new vt(c.slice(f,f+g));s[d].forEach(b=>{let I=y.slice(b.groupOffset,b.groupOffset+b.sizeBytes),N=ic(I,[b.manifestEntry]);for(let k in N)m[k]=N[k]}),f+=g}),m}}var cV="application/octet-stream",mV="application/json",pl=class{constructor(e,t){if(this.DEFAULT_METHOD="POST",t==null&&(t={}),this.weightPathPrefix=t.weightPathPrefix,this.weightUrlConverter=t.weightUrlConverter,t.fetchFunc!=null?(E(typeof t.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=t.fetchFunc):this.fetch=R().platform.fetch,E(e!=null&&e.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(e)&&E(e.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${e.length}).`),this.path=e,t.requestInit!=null&&t.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=t.requestInit||{},this.loadOptions=t}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let t=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);t.body=new FormData;let n=[{paths:["./model.weights.bin"],weights:e.weightSpecs}],o=lc(e,n);if(t.body.append("model.json",new Blob([JSON.stringify(o)],{type:mV}),"model.json"),e.weightData!=null){let a=vt.join(e.weightData);t.body.append("model.weights.bin",new Blob([a],{type:cV}),"model.weights.bin")}let s=await this.fetch(this.path,t);if(s.ok)return{modelArtifactsInfo:Ur(e),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let e=await this.fetch(this.path,this.requestInit);if(!e.ok)throw new Error(`Request to ${this.path} failed with status code ${e.status}. Please verify this URL points to the model JSON of the model to load.`);let t;try{t=await e.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let n=t.modelTopology,o=t.weightsManifest;if(n==null&&o==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return t}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let e=await this.loadModelJSON();return Ai(e,t=>this.loadWeights(t))}async loadStream(){let e=await this.loadModelJSON(),t=await this.getWeightUrls(e.weightsManifest),n=Xu(e.weightsManifest),o=()=>kC(t,this.loadOptions);return Object.assign(Object.assign({},e),{weightSpecs:n,getWeightStream:o})}async getWeightUrls(e){let t=Array.isArray(this.path)?this.path[1]:this.path,[n,o]=fV(t),s=this.weightPathPrefix||n,a=[],u=[];for(let l of e)for(let i of l.paths)this.weightUrlConverter!=null?u.push(this.weightUrlConverter(i)):a.push(s+i+o);return this.weightUrlConverter&&a.push(...await Promise.all(u)),a}async loadWeights(e){let t=await this.getWeightUrls(e),n=Xu(e),o=await Ny(t,this.loadOptions);return[n,o]}};pl.URL_SCHEME_REGEX=/^https?:\/\//;function fV(r){let e=r.lastIndexOf("/"),t=r.lastIndexOf("?"),n=r.substring(0,e),o=t>e?r.substring(t):"";return[n+"/",o]}function gm(r){return r.match(pl.URL_SCHEME_REGEX)!=null}var $C=(r,e)=>{if(typeof fetch>"u"&&(e==null||e.fetchFunc==null))return null;{let t=!0;if(Array.isArray(r)?t=r.every(n=>gm(n)):t=gm(r),t)return xm(r,e)}return null};mt.registerSaveRouter($C);mt.registerLoadRouter($C);function xm(r,e){return new pl(r,e)}function AC(r,e){return xm(r,e)}p();var cl=class{constructor(e){this.modelArtifacts=e}load(){return this.modelArtifacts}},ym=class{constructor(e){this.saveHandler=e}save(e){return this.saveHandler(e)}},_y=class{constructor(e){e.load&&(this.load=()=>Promise.resolve(e.load())),e.save&&(this.save=t=>Promise.resolve(e.save(t)))}};function RC(r,e,t,n){let o=arguments;return new _y(ky(...o))}function ky(r,e,t,n){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new cl(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new cl({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new cl({modelTopology:r,weightSpecs:e,weightData:t,trainingConfig:n}))}function DC(r){return new ym(r)}function FC(r){return new ym(r)}var bm={};Re(bm,{draw:()=>vV,fromPixels:()=>SV,fromPixelsAsync:()=>yV,toPixels:()=>wV});p();var Xs,OC=!1;function PC(r,e=3){if(e>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let t=!1,n=!1,o=!1,s=!1,a=!1,u=!1;if(r.data instanceof Uint8Array)t=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)n=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)o=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)a=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)u=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(Ci(Gu,T.backendName)!=null){let g={pixels:r},y={numChannels:e};return T.runKernel(Gu,g,y)}let[i,c]=o?[r.videoWidth,r.videoHeight]:[r.width,r.height],m;if(a)m=r.getContext("2d").getImageData(0,0,i,c).data;else if(n||t)m=r.data;else if(s||o||u){if(Xs==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")Xs=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else Xs=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});Xs.canvas.width=i,Xs.canvas.height=c,Xs.drawImage(r,0,0,i,c),m=Xs.getImageData(0,0,i,c).data}let f;if(e===4)f=new Int32Array(m);else{let g=i*c;f=new Int32Array(g*e);for(let y=0;y<g;y++)for(let x=0;x<e;++x)f[y*e+x]=m[y*4+x]}return em(f,[c,i,e],"int32")}function dV(r){return r!=null&&r.data instanceof Uint8Array}function hV(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function gV(r){return r!=null&&r.width!==0&&r.height!==0}function xV(r){return hV()&&!(r instanceof ImageBitmap)&&gV(r)&&!dV(r)}async function yV(r,e=3){let t=null;if(R().getBool("WRAP_TO_IMAGEBITMAP")&&xV(r)){let n;try{n=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{n=null}n!=null&&n.width===r.width&&n.height===r.height?t=n:t=r}else t=r;return PC(t,e)}function MC(r){if(r.rank!==2&&r.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${r.rank}.`);let e=r.rank===2?1:r.shape[2];if(e>4||e===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${e}`);if(r.dtype!=="float32"&&r.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${r.dtype}. Please use float32 or int32 tensors.`)}function bV(r){let e=(r==null?void 0:r.alpha)||1;if(e>1||e<0)throw new Error(`Alpha value ${e} is suppoed to be in range [0 - 1].`)}async function wV(r,e){let t=S(r,"img","toPixels");if(!(r instanceof Pe)){let i=t;t=ye(i,"int32"),i.dispose()}MC(t);let[n,o]=t.shape.slice(0,2),s=t.rank===2?1:t.shape[2],a=await t.data(),u=t.dtype==="float32"?255:1,l=new Uint8ClampedArray(o*n*4);for(let i=0;i<n*o;++i){let c=[0,0,0,255];for(let f=0;f<s;f++){let d=a[i*s+f];if(t.dtype==="float32"){if(d<0||d>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${d}.`)}else if(t.dtype==="int32"&&(d<0||d>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${d}.`);s===1?(c[0]=d*u,c[1]=d*u,c[2]=d*u):c[f]=d*u}let m=i*4;l[m+0]=Math.round(c[0]),l[m+1]=Math.round(c[1]),l[m+2]=Math.round(c[2]),l[m+3]=Math.round(c[3])}if(e!=null){OC||Ci(Dx,T.backendName)!=null&&(console.warn("tf.browser.toPixels is not efficient to draw tensor on canvas. Please try tf.browser.draw instead."),OC=!0),e.width=o,e.height=n;let i=e.getContext("2d"),c=new ImageData(l,o,n);i.putImageData(c,0,0)}return t!==r&&t.dispose(),l}function vV(r,e,t){let n=S(r,"img","draw");if(!(r instanceof Pe)){let a=n;n=ye(a,"int32"),a.dispose()}MC(n),bV(t==null?void 0:t.imageOptions);let o={image:n},s={canvas:e,options:t};T.runKernel(Dx,o,s)}var SV=C({fromPixels_:PC});var wm={};Re(wm,{prepareAndValidate:()=>LC});p();function LC(r,e){let t=r.shape.length,n=e.shape.length;if(t<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${t}.`);if(n<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${n}.`);if(e.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${e.dtype}.`);if(e.shape[n-1]>t)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${e.shape[n-1]} vs. ${t}`);if(ge(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let o=e.shape,s=o[o.length-1],a=1;for(let m=0;m<o.length-1;++m)a*=o[m];let u=r.shape,l=o.slice();l.pop();let i=1;for(let m=s;m<t;++m)i*=u[m],l.push(u[m]);let c=[...Vr(r.shape).map(m=>m/i),1].slice(0,s);return[l,a,i,c]}var at={};Re(at,{assertParamsValid:()=>CV,computeFlatOffset:()=>EV,computeOutShape:()=>TV,getNormalizedAxes:()=>_V,isSliceContinous:()=>kV,maskToAxes:()=>NV,parseSliceParams:()=>$V,sliceInfo:()=>AV,startForAxis:()=>qC,startIndicesWithElidedDims:()=>GC,stopForAxis:()=>KC,stopIndicesWithElidedDims:()=>zC,stridesForAxis:()=>HC,stridesWithElidedDims:()=>VC});p();var Ey=-2,IV=-1;function CV(r,e,t){let n=r.shape.length;E(n===e.length,()=>`Error in slice${n}D: Length of begin ${e} must match the rank of the array (${n}).`),E(n===t.length,()=>`Error in slice${n}D: Length of size ${t} must match the rank of the array (${n}).`);for(let o=0;o<n;++o)E(e[o]+t[o]<=r.shape[o],()=>`Error in slice${n}D: begin[${o}] + size[${o}] (${e[o]+t[o]}) would overflow input.shape[${o}] (${r.shape[o]})`)}function NV(r){let e=[],t=0;for(;r>0;)r&1&&e.push(t),r/=2,t++;return e}function TV(r,e,t){let n=[];for(let o=0;o<r.length;o++)n[o]=Math.ceil((e[o]-r[o])/t[o]);return n}function VC(r,e,t,n){let o=[...r];for(let s=o.length;s<n.length;s++)o.push(1);for(let s=0;s<t;s++)s===0?o[e]=1:(o.splice(e,0,1),o.pop());return o}function UC(r,e,t){return t<=r?t:t-(e-1)}function WC(r,e){let t=[];for(let n=0;n<r;n++)t.push(e+n);return t}function _V(r,e,t,n,o,s,a,u,l){let i=r.length,c=new Array(i),m=new Array(i),f=new Array(i);if(e.length&&t>0){let d=e[0],g=t+1;c=GC(a,d,g,n,r),m=zC(u,d,g,o,r),f=VC(s,d,g,r)}else for(let d=0;d<i;d++)c[d]=qC(a,n,s,r,d,l),m[d]=KC(u,o,s,r,d,l),f[d]=HC(s,d,l);return{begin:c,end:m,strides:f}}function GC(r,e,t,n,o){let s=[...o],a=WC(t,e);for(let u=0;u<s.length;u++)if(a.indexOf(u)>-1)s[u]=0;else{let l=UC(e,t,u),i=n[l];r&1<<l&&(i=0),s[u]=i}return s}function zC(r,e,t,n,o){let s=[...o],a=WC(t,e);for(let u=0;u<s.length;u++)if(a.indexOf(u)>-1)s[u]=Number.MAX_SAFE_INTEGER;else{let l=UC(e,t,u),i=n[l];r&1<<l&&(i=Number.MAX_SAFE_INTEGER),s[u]=i}for(let u=0;u<s.length;u++){let l=o[u];s[u]<0&&(s[u]+=l),s[u]=xa(0,s[u],o[u])}return s}function HC(r,e,t){let n=r[e];return(t&1<<e||n==null)&&(n=1),n}function qC(r,e,t,n,o,s){let a=e[o],u=t[o]||1;(r&1<<o||s&1<<o||a==null)&&(u>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let l=n[o];return a<0&&(a+=l),a=xa(0,a,l-1),a}function KC(r,e,t,n,o,s){let a=e[o],u=t[o]||1;(r&1<<o||s&1<<o||a==null)&&(u>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let l=n[o];return a<0&&(a+=l),u>0?a=xa(0,a,l):a=xa(-1,a,l-1),a}function kV(r,e,t){let n=t.length;for(let o=0;o<t.length;o++)if(t[o]>1){n=o;break}for(let o=n+1;o<t.length;o++)if(e[o]>0||t[o]!==r[o])return!1;return!0}function EV(r,e){let t=r.length>0?r[r.length-1]:1;for(let n=0;n<r.length-1;n++)t+=r[n]*e[n];return t}function $V(r,e,t){let n,o=r.shape.length;typeof e=="number"?n=[e,...new Array(o-1).fill(0)]:e.length<o?n=e.concat(new Array(o-e.length).fill(0)):n=e.slice(),n.forEach(a=>{E(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return t==null?s=new Array(o).fill(-1):typeof t=="number"?s=[t,...new Array(o-1).fill(-1)]:t.length<o?s=t.concat(new Array(o-t.length).fill(-1)):s=t,s=s.map((a,u)=>a>=0?a:(E(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${u}.`),r.shape[u]-n[u])),[n,s]}function AV(r,e,t,n,o,s,a,u,l){let i;if(n==null?(i=new Array(e.length),i.fill(1)):i=n,a!=null&&(a&a-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let c=!1,m={dims:i.length,numAddAxisAfterEllipsis:0,begin:e.slice(),end:t.slice(),strides:i.slice(),beginMask:o,endMask:s,ellipsisMask:a,newAxisMask:u,shrinkAxisMask:l};for(let N=0;N<m.dims;N++)c&&(1<<N&u)!==0&&m.numAddAxisAfterEllipsis++,1<<N&a&&(c=!0);c||(m.ellipsisMask|=1<<m.dims,m.dims++);let f={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};RV(m,f);let d=!0,g=!0,y=!0,x=[],b=[];for(let N=0;N<r.length;++N){if(f.strides[N]===0)throw Error(`strides[${N}] must be non-zero`);let k=!!(f.shrinkAxisMask&1<<N),$=r[N];if($===-1){x.push(k?1:-1);continue}let D=[f.beginMask&1<<N,f.endMask&1<<N],O=[f.strides[N]>0?0:-1,f.strides[N]>0?$:$-1];if(k&&f.strides[N]<=0)throw Error("only stride 1 allowed on non-range indexing.");y=y&&f.strides[N]===1;let P=!!(f.beginMask&1<<N&&f.endMask&1<<N);if(f.beginValid&&f.endValid){if(k){let H=f.begin[N]<0?$+f.begin[N]:f.begin[N];if(f.begin[N]=H,f.end[N]=f.begin[N]+1,H<0||H>=$)throw Error(`slice index ${f.begin[N]} of dimension ${N} out of bounds.`)}else f.begin[N]=BC(f.begin[N],0,f.strides[N],$,D,O),f.end[N]=BC(f.end[N],1,f.strides[N],$,D,O);let U=f.strides[N]===1&&f.begin[N]===0&&f.end[N]===$;d=d&&U,g=g&&(N===0&&f.strides[N]===1||U)}else d=d&&f.strides[N]===1&&P,g=g&&(N===0&&f.strides[N]===1||P);let F,M=!1;if(f.beginValid&&f.endValid?(F=f.end[N]-f.begin[N],M=!0):k?(F=1,M=!0):P&&$>=0&&(f.strides[N]<0?F=-$:F=$,M=!0),M){let U;F===0||F<0!=f.strides[N]<0?U=0:U=Math.trunc(F/f.strides[N])+(F%f.strides[N]!==0?1:0),x.push(U)}else x.push(-1)}for(let N=0;N<f.finalShapeGatherIndices.length;++N){let k=f.finalShapeGatherIndices[N];k>=0?b.push(x[k]):k===Ey&&b.push(1)}return{finalShapeSparse:b.filter((N,k)=>f.finalShapeGatherIndices[k]!==Ey),finalShape:b,isIdentity:d,sliceDim0:g,isSimpleSlice:y,begin:f.begin,end:f.end,strides:f.strides}}function RV(r,e){e.beginMask=0,e.endMask=0,e.shrinkAxisMask=0;let t=0;e.beginValid=r.begin!=null,e.endValid=r.end!=null,e.begin=new Array(e.dims),e.end=new Array(e.dims),e.strides=new Array(e.dims),e.finalShapeGatherIndices=[],e.finalShapeGatherIndicesSparse=[],e.inputShapeGatherIndicesSparse=new Array(e.dims);for(let n=0;n<r.dims;n++)if(1<<n&r.ellipsisMask){let o=Math.min(e.dims-(r.dims-n)+1+r.numAddAxisAfterEllipsis,e.dims);for(;t<o;t++)e.begin[t]=0,e.end[t]=0,e.strides[t]=1,e.beginMask|=1<<t,e.endMask|=1<<t,e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(-1),e.inputShapeGatherIndicesSparse[t]=n}else if(1<<n&r.newAxisMask)e.finalShapeGatherIndices.push(Ey),e.finalShapeGatherIndicesSparse.push(-1);else{if(t===e.begin.length)throw Error(`Index out of range using input dim ${t}; input has only ${e.dims} dims, ${e.begin.length}.`);r.begin!=null&&(e.begin[t]=r.begin[n]),r.end!=null&&(e.end[t]=r.end[n]),e.strides[t]=r.strides[n],r.beginMask&1<<n&&(e.beginMask|=1<<t),r.endMask&1<<n&&(e.endMask|=1<<t),r.shrinkAxisMask&1<<n?(e.finalShapeGatherIndices.push(IV),e.finalShapeGatherIndicesSparse.push(-1),e.shrinkAxisMask|=1<<t):(e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(n)),e.inputShapeGatherIndicesSparse[t]=n,t++}}function BC(r,e,t,n,o,s){if(o[e])return t>0?s[e]:s[e+1&1];{let a=r<0?n+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}p();var DV=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function $y(){return new Promise(r=>DV(()=>r()))}var _={};Re(_,{ERF_A1:()=>YV,ERF_A2:()=>QV,ERF_A3:()=>ZV,ERF_A4:()=>JV,ERF_A5:()=>eU,ERF_P:()=>XV,PARALLELIZE_THRESHOLD:()=>vm,RowPartitionType:()=>Qr,SELU_SCALE:()=>jV,SELU_SCALEALPHA:()=>KV,applyActivation:()=>Ks,assertAndGetBroadcastShape:()=>Ne,assertAxesAreInnerMostDims:()=>bM,assertParamsConsistent:()=>FV,assignToTypedArray:()=>aU,axesAreInnerMostDims:()=>cy,calculateShapes:()=>II,checkEinsumDimSizes:()=>mU,checkPadOnDimRoundingMode:()=>rt,combineLocations:()=>J0,combineRaggedTensorToTensorShapes:()=>PV,complexWithEvenIndex:()=>nU,complexWithOddIndex:()=>oU,computeConv2DInfo:()=>Ps,computeConv3DInfo:()=>b0,computeDefaultPad:()=>py,computeDilation2DInfo:()=>xP,computeOptimalWindowSize:()=>VV,computeOutAndReduceShapes:()=>yM,computeOutShape:()=>OV,computePool2DInfo:()=>ly,computePool3DInfo:()=>yP,convertConv2DDataFormat:()=>w0,decodeEinsumEquation:()=>pU,eitherStridesOrDilationsAreOne:()=>At,expandShapeToKeepDim:()=>xn,exponent:()=>uU,exponents:()=>iU,fromStringArrayToUint8:()=>DU,fromUint8ToStringArray:()=>RU,getAxesPermutation:()=>wM,getBroadcastDims:()=>j0,getComplexWithIndex:()=>sU,getEinsumComputePath:()=>fU,getEinsumPermutation:()=>cU,getFusedBiasGradient:()=>qs,getFusedDyActivation:()=>Hs,getImageCenter:()=>UV,getInnerMostAxes:()=>SM,getPermuted:()=>GV,getRaggedRank:()=>LV,getReductionAxes:()=>bc,getReshaped:()=>WV,getReshapedPermuted:()=>zV,getRowPartitionTypesHelper:()=>MV,getSliceBeginCoords:()=>HV,getSliceSize:()=>qV,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>xU,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>yU,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>bU,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>SU,getSparseReshapeInputOutputMismatchErrorMessage:()=>CU,getSparseReshapeInputOutputMultipleErrorMessage:()=>IU,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>wU,getSparseReshapeNegativeOutputDimErrorMessage:()=>vU,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>kU,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>NU,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>TU,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>_U,getUndoAxesPermutation:()=>vM,isIdentityPermutation:()=>dU,log:()=>cO,mergeRealAndImagArrays:()=>tU,prepareAndValidate:()=>LC,prepareSplitSize:()=>gU,segment_util:()=>Ry,shouldFuse:()=>js,slice_util:()=>at,splitRealAndImagArrays:()=>rU,stridesOrDilationsArePositive:()=>zr,tupleValuesAreOne:()=>Os,upcastType:()=>$t,validateDefaultValueShape:()=>BV,validateInput:()=>Hi,validateUpdateShape:()=>yy,warn:()=>fn});p();p();function FV(r,e){let t=r[0].length;r.forEach((o,s)=>{E(o.length===t,()=>`Error in concat${t}D: rank of tensors[${s}] must be the same as the rank of the rest (${t})`)}),E(e>=0&&e<t,()=>`Error in concat${t}D: axis must be between 0 and ${t-1}.`);let n=r[0];r.forEach((o,s)=>{for(let a=0;a<t;a++)E(a===e||o[a]===n[a],()=>`Error in concat${t}D: Shape of tensors[${s}] (${o}) does not match the shape of the rest (${n}) along the non-concatenated axis ${s}.`)})}function OV(r,e){let t=r[0].slice();for(let n=1;n<r.length;n++)t[e]+=r[n][e];return t}p();var Qr;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(Qr||(Qr={}));function PV(r,e,t){let n=new Array;if(t==null&&e==null)return n;if(e==null)for(;n.length<r+t.length;)n.push(-1);else n=e.slice();if(t==null)return n;if(r+t.length!==n.length)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.rank = ${r+t.length}, but shape.rank = ${n.length}`);for(let o=1;o<t.length;++o){let s=t[o],a=n[n.length-t.length+o],u=n[a];if(s>=0)if(u>=0){if(u!==s)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.shape[${o+r}] = ${s} but shape[${o+r}] = ${u}`)}else n[a]=s}return n}function MV(r){let e={FIRST_DIM_SIZE:Qr.FIRST_DIM_SIZE,VALUE_ROWIDS:Qr.VALUE_ROWIDS,ROW_LENGTHS:Qr.ROW_LENGTHS,ROW_SPLITS:Qr.ROW_SPLITS,ROW_LIMITS:Qr.ROW_LIMITS,ROW_STARTS:Qr.ROW_STARTS},t=[];for(let n of r)if(n in e)t.push(e[n]);else break;return t}function LV(r){return r.length===0?0:r[0]===Qr.FIRST_DIM_SIZE?r.length-1:r.length}function BV(r,e){if(r==null||e==null)return;let t=r.length,n=e.length;if(t>=n)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${e}, are incompatible: defaultValue.rank = ${t} must be less than ragged tensor input flatValues.rank = ${n})`);for(let o=0;o<Math.min(t,n-1);++o){let s=r[o],a=e[o+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${e} are incompatible: defaultValue.shape[${o-r.length}] = ${s} but ragged tensor input.flatValues.shape[${o-r.length}] = ${a}`)}}p();var vm=30;function VV(r){return r<=vm?r:va(r,Math.floor(Math.sqrt(r)))}p();function UV(r,e,t){let n=t*(typeof r=="number"?r:r[0]),o=e*(typeof r=="number"?r:r[1]);return[n,o]}p();function WV(r,e,t,n=!0){let o=[];if(n)o=o.concat(e.slice(0)),o.push(r[0]/t),o=o.concat(r.slice(1));else{o=o.concat(r[0]);let s=e.length;for(let a=0;a<s;++a)o=o.concat([r[a+1]/e[a],e[a]]);o=o.concat(r.slice(s+1))}return o}function GV(r,e,t=!0){let n=[];if(t){n.push(e);for(let o=e+1;o<r;++o)o<=2*e?(n.push(o),n.push(o-(e+1))):n.push(o)}else{let o=[],s=[];for(let a=1;a<r;++a)a>=e*2+1||a%2===1?s.push(a):o.push(a);n.push(...o),n.push(0),n.push(...s)}return n}function zV(r,e,t,n=!0){let o=[];n?o.push(r[0]/t):o.push(r[0]*t);for(let s=1;s<r.length;++s)s<=e.length?n?o.push(e[s-1]*r[s]):o.push(r[s]/e[s-1]):o.push(r[s]);return o}function HV(r,e){let t=[0];for(let n=0;n<e;++n)t.push(r[n][0]);return t}function qV(r,e,t){let n=r.slice(0,1);for(let o=0;o<t;++o)n.push(r[o+1]-e[o][0]-e[o][1]);return n}p();var KV=1.7580993408473768,jV=1.0507009873554805;p();var XV=.3275911,YV=.254829592,QV=-.284496736,ZV=1.421413741,JV=-1.453152027,eU=1.061405429;p();function tU(r,e){if(r.length!==e.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${e.length}.`);let t=new Float32Array(r.length*2);for(let n=0;n<t.length;n+=2)t[n]=r[n/2],t[n+1]=e[n/2];return t}function rU(r){let e=new Float32Array(r.length/2),t=new Float32Array(r.length/2);for(let n=0;n<r.length;n+=2)e[n/2]=r[n],t[n/2]=r[n+1];return{real:e,imag:t}}function nU(r){let e=Math.ceil(r.length/4),t=new Float32Array(e),n=new Float32Array(e);for(let o=0;o<r.length;o+=4)t[Math.floor(o/4)]=r[o],n[Math.floor(o/4)]=r[o+1];return{real:t,imag:n}}function oU(r){let e=Math.floor(r.length/4),t=new Float32Array(e),n=new Float32Array(e);for(let o=2;o<r.length;o+=4)t[Math.floor(o/4)]=r[o],n[Math.floor(o/4)]=r[o+1];return{real:t,imag:n}}function sU(r,e){let t=r[e*2],n=r[e*2+1];return{real:t,imag:n}}function aU(r,e,t,n){r[n*2]=e,r[n*2+1]=t}function iU(r,e){let t=new Float32Array(r/2),n=new Float32Array(r/2);for(let o=0;o<Math.ceil(r/2);o++){let s=(e?2:-2)*Math.PI*(o/r);t[o]=Math.cos(s),n[o]=Math.sin(s)}return{real:t,imag:n}}function uU(r,e,t){let n=(t?2:-2)*Math.PI*(r/e),o=Math.cos(n),s=Math.sin(n);return{real:o,imag:s}}p();var Ay="->",lU=/->/g,jC=",",XC="...";function pU(r,e){r=r.replace(/\s/g,"");let t=(r.length-r.replace(lU,"").length)/Ay.length;if(t<1)throw new Error("Equations without an arrow are not supported.");if(t>1)throw new Error(`Equation must contain exactly one arrow ("${Ay}").`);let[n,o]=r.split(Ay);E(n.indexOf(XC)===-1,()=>`The ellipsis notation ("${XC}") is not supported yet.`);let s=n.split(jC),a=s.length;if(e!==a)throw new Error(`Expected ${a} input tensors, received ${e}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let u=[];for(let f=0;f<o.length;++f){let d=o[f];if(!s.some(g=>g.indexOf(d)!==-1))throw new Error(`Output subscripts contain the label ${d} not present in the input subscripts.`);u.indexOf(d)===-1&&u.push(d)}for(let f=0;f<n.length;++f){let d=n[f];u.indexOf(d)===-1&&d!==jC&&u.push(d)}let l=new Array(s.length);for(let f=0;f<a;++f){if(new Set(s[f].split("")).size!==s[f].length)throw new Error(`Found duplicate axes in input component ${s[f]}. Support for duplicate axes in input is not implemented yet.`);l[f]=[];for(let d=0;d<s[f].length;++d)l[f].push(u.indexOf(s[f][d]))}let i=u.length,c=o.length,m=[];for(let f=c;f<i;++f)m.push(f);return{allDims:u,summedDims:m,idDims:l}}function cU(r,e){let t=new Array(r);t.fill(-1);for(let o=0;o<e.length;++o)t[e[o]]=o;let n=[];for(let o=0;o<r;++o)t[o]===-1&&n.push(o);return t=t.filter(o=>o!==-1),{permutationIndices:t,expandDims:n}}function mU(r,e,t){let n=new Array(r);for(let o=0;o<t.length;++o){let s=t[o].shape;for(let a=0;a<e[o].length;++a)n[e[o][a]]===void 0?n[e[o][a]]=s[a]:E(n[e[o][a]]===s[a],()=>`Expected dimension ${n[e[o][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function fU(r,e){let t=r,n=[],o=0;r.length===0&&t.push(-1),o=r.length+1;for(let a=0;a<o;++a)n.push([]);let s=[];for(let a=0;a<t.length;++a){let u=t[a],l=hU(e,u);for(let i of l)s.indexOf(i)===-1&&(n[a].push(i),s.push(i))}return{path:t,steps:n}}function dU(r){return r.every((e,t)=>e===t)}function hU(r,e){let t=[];for(let n=0;n<r.length;++n)(r[n].length===0||r[n].indexOf(e)!==-1||e===-1)&&t.push(n);return t}p();function gU(r,e,t=0){let n=[];if(typeof e=="number")E(r.shape[t]%e===0,()=>"Number of splits must evenly divide the axis."),n=new Array(e).fill(r.shape[t]/e);else{let o=e.reduce((a,u)=>(u===-1&&(a+=1),a),0);E(o<=1,()=>"There should be only one negative value in split array.");let s=e.indexOf(-1);if(s!==-1){let a=e.reduce((u,l)=>l>0?u+l:u);e[s]=r.shape[t]-a}E(r.shape[t]===e.reduce((a,u)=>a+u),()=>"The sum of sizes must match the size of the axis dimension."),n=e}return n}p();function xU(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function yU(r,e){return`indices(${r}, 0) is invalid: ${e} < 0`}function bU(r,e,t){return`indices(${r}, 0) is invalid: ${e} >= ${t}`}p();function wU(r,e){return`only one output dimension may be -1, not both ${r} and ${e}`}function vU(r,e){return`size ${r} must be non-negative, not ${e}`}function SU(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function IU(r,e){let t=ge(r),n=ge(e);return`Input to reshape is a SparseTensor with ${t}
  dense values, but the requested shape requires a multiple of ${n}. inputShape=${r} outputShape= ${e}`}function CU(r,e){let t=ge(r),n=ge(e);return`Input to reshape is a tensor with ${t} dense values, but the requested shape has ${n}. inputShape=${r} outputShape=${e}`}p();function NU(){return"segment ids must be >= 0"}function TU(){return"segment ids are not increasing"}function _U(r,e){return`Segment id ${r} out of range [0, ${e}), possibly because segmentIds input is not sorted.`}function kU(r,e,t){return`Bad: indices[${r}] == ${e} out of range [0, ${t})`}var Ry={};Re(Ry,{collectGatherOpShapeInfo:()=>AU,computeOutShape:()=>$U,segOpComputeOptimalWindowSize:()=>EU});p();function EU(r,e){let t=!1,n;for(r<=vm?(n=r,t=!0):n=va(r,Math.floor(Math.sqrt(r)));!t;)n>e||n===r?t=!0:n=va(r,n+1);return n}function $U(r,e,t){let n=[],o=r.length;for(let s=0;s<o;s++)s!==e?n.push(r[s]):n.push(t);return n}function AU(r,e,t,n){let o=e.shape.length,s=r.shape.length;if(n!==0&&(n<-o||n>o))throw new Error(`Expect batchDims in the range of [-${o}, ${o}], but got ${n}`);if(n<0&&(n+=o),n>s)throw new Error(`batchDims (${n}) must be less than rank(x) (
    ${s}).`);if(t<n)throw new Error(`batchDims (${n}) must be less than or equal to axis (${t}).`);for(let m=0;m<n;++m)if(r.shape[m]!==e.shape[m])throw new Error(`x.shape[${m}]: ${r.shape[m]} should be equal to indices.shape[${m}]: ${e.shape[m]}.`);let a=r.shape[t],u=[],l=1,i=1,c=1;for(let m=0;m<n;++m)u.push(r.shape[m]),l*=r.shape[m];for(let m=n;m<t;m++)u.push(r.shape[m]),i*=r.shape[m];for(let m=n;m<o;m++)u.push(e.shape[m]);for(let m=t+1;m<s;m++)u.push(r.shape[m]),c*=r.shape[m];return{batchSize:l,sliceSize:c,outerSize:i,dimSize:a,outputShape:u}}function RU(r){try{return r.map(e=>Ei(e))}catch(e){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${e}`)}}function DU(r){return r.map(e=>ki(e))}var Zr={};Re(Zr,{nonMaxSuppressionV3Impl:()=>am,nonMaxSuppressionV4Impl:()=>im,nonMaxSuppressionV5Impl:()=>um,whereImpl:()=>tm});p();NC();p();p();var FU=R();FU.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});p();p();p();var qt;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(qt||(qt={}));var YC;(function(r){let e;(function(t){t[t.LEGACY=0]="LEGACY",t[t.V1=1]="V1",t[t.V2=2]="V2"})(e=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(YC||(YC={}));p();var PU={};function Sm(r){return PU[r]}p();function w(r,e,t,n,o){let s=e.inputParams[r];if(s&&s.inputIndexStart!==void 0){let u=s.inputIndexStart,l=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?u+1:s.inputIndexEnd,i=u<0?e.inputNames.length+u:u;if(s.type==="tensor")return nt(e.inputNames[i],t,n,o);if(s.type==="tensors"){let f=e.inputs.slice(u,l);return e.inputNames.slice(u,l).filter((g,y)=>{var x;return((x=f[y])===null||x===void 0?void 0:x.op)!=="NoOp"}).map(g=>nt(g,t,n,o))}let c=nt(e.inputNames[i],t,n,o),m=c.dataSync();return s.type==="number"?m[0]:v.toNestedArray(c.shape,m)}let a=e.attrParams[r];return a&&a.value}function nt(r,e,t,n){let[o,s]=Mt(r,t);if(n!=null){let u=n.getHashTableHandleByName(o);if(u!=null)return u}let a=t.currentContextIds.find(u=>!!e[Im(o,u)]);return a!==void 0?e[Im(o,a)][s]:void 0}function Fy(r,e,t){return e[Im(r,t.currentContextId)]}function Or(r,e){let[t,n,o]=Mt(r,e);return[Im(t,e&&e.currentContextId),n,o]}function Im(r,e){return e?`${r}-${e}`:r}function Mt(r,e){if(r==="")return["",0,void 0];let t=e!=null&&e.parseNodeNameCache!=null;if(t){let s=e.parseNodeNameCache.get(r);if(s!=null)return s}let n=r.split(":"),o;if(n.length===1)o=[r,0,void 0];else{let s=n[0],a=n.length===3?n[1]:void 0,u=Number(n[n.length-1]);o=[s,u,a]}return t&&e.parseNodeNameCache.set(r,o),o}function fl(r,e,t){let n=w("pad",r,e,t);if(n==="explicit"){n=w("explicitPaddings",r,e,t);let o=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)o[s][0]=n[s*2],o[s][1]=n[s*2+1];return o}return n}function Pr(r){return r.kept?r:nr(r)}var Oy={};Re(Oy,{json:()=>MU});p();var MU=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Py={};Re(Py,{json:()=>LU});p();var LU=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsFinite",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsInf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var My={};Re(My,{json:()=>BU});p();var BU=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}];var Ly={};Re(Ly,{json:()=>VU});p();var VU=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}];var By={};Re(By,{json:()=>UU});p();var UU=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniformInt",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number"},{tfName:"maxval",name:"maxval",type:"number"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}];var Vy={};Re(Vy,{json:()=>WU});p();var WU=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Uy={};Re(Uy,{json:()=>GU});p();var GU=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}];var Wy={};Re(Wy,{json:()=>zU});p();var zU=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}];var Gy={};Re(Gy,{json:()=>HU});p();var HU=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"InitializeTable",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]},{tfOpName:"InitializeTableV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]}];var zy={};Re(zy,{json:()=>qU});p();var qU=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}];var Hy={};Re(Hy,{json:()=>KU});p();var KU=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BitwiseAnd",category:"logical",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}]}];var qy={};Re(qy,{json:()=>jU});p();var jU=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"MatrixBandPart",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"numLower",type:"tensor"},{start:1,name:"numUpper",type:"tensor"}]}];var Ky={};Re(Ky,{json:()=>XU});p();var XU=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]}];var jy={};Re(jy,{json:()=>YU});p();var YU=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}];var Xy={};Re(Xy,{json:()=>QU});p();var QU=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]},{tfOpName:"TensorScatterUpdate",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"values",type:"tensor"}]}];var Yy={};Re(Yy,{json:()=>ZU});p();var ZU=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}];var Qy={};Re(Qy,{json:()=>JU});p();var JU=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}];var Zy={};Re(Zy,{json:()=>eW});p();var eW=[{tfOpName:"StaticRegexReplace",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"pattern",name:"pattern",type:"string"},{tfName:"rewrite",name:"rewrite",type:"string"},{tfName:"replace_global",name:"replaceGlobal",type:"bool"}]},{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}];var Jy={};Re(Jy,{json:()=>tW});p();var tW=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"EnsureShape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}];var dl=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let e=[Oy,Py,My,Ly,By,Vy,Uy,Wy,Gy,zy,Hy,qy,Ky,jy,Xy,Yy,Qy,Zy,Jy],t=[].concat(...e.map(n=>n.json));this.opMappers=t.reduce((n,o)=>(n[o.tfOpName]=o,n),{})}transformGraph(e,t={}){let n=e.node,o=[],s=[],a=[],u=n.reduce((y,x)=>(y[x.name]=this.mapNode(x),x.op.startsWith("Placeholder")?o.push(y[x.name]):x.op==="Const"?s.push(y[x.name]):(x.input==null||x.input.length===0)&&a.push(y[x.name]),y),{}),l=[],i=[],c={},m={};t!=null&&(c=this.mapSignatureEntries(t.inputs),m=this.mapSignatureEntries(t.outputs));let f=Object.keys(u);f.forEach(y=>{let x=u[y];x.inputNames.forEach((b,I)=>{let[N,,k]=Or(b),$=u[N];if($.outputs!=null){let D=$.outputs.indexOf(k);if(D!==-1){let O=`${N}:${D}`;x.inputNames[I]=O}}x.inputs.push($),$.children.push(x)})}),Object.keys(m).length===0?f.forEach(y=>{let x=u[y];x.children.length===0&&i.push(x)}):Object.keys(m).forEach(y=>{let[x]=Or(y),b=u[x];b!=null&&(b.signatureKey=m[y],i.push(b))}),Object.keys(c).length>0?Object.keys(c).forEach(y=>{let[x]=Or(y),b=u[x];b&&(b.signatureKey=c[y],l.push(b))}):l=o;let d={};e.library!=null&&e.library.function!=null&&(d=e.library.function.reduce((y,x)=>(y[x.signature.name]=this.mapFunction(x),y),{}));let g={nodes:u,inputs:l,outputs:i,weights:s,placeholders:o,signature:t,functions:d};return a.length>0&&(g.initNodes=a),g}mapSignatureEntries(e){return Object.keys(e||{}).reduce((t,n)=>(t[e[n].name]=n,t),{})}mapNode(e){let t=Sm(e.op)||this.opMappers[e.op]||{};e.attr==null&&(e.attr={});let n={name:e.name,op:e.op,category:t.category,inputNames:(e.input||[]).map(o=>o.startsWith("^")?o.slice(1):o),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:e.attr,outputs:t.outputs};return t.inputs!=null&&(n.inputParams=t.inputs.reduce((o,s)=>(o[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},o),{})),t.attrs!=null&&(n.attrParams=t.attrs.reduce((o,s)=>{let a=s.type,u;switch(s.type){case"string":u=Cm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Cm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":u=Am(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Am(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":u=Tm(e.attr,s.tfName,s.defaultValue||0),u===void 0&&s.tfDeprecatedName&&(u=Tm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":u=$m(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=$m(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":u=Nm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Nm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":u=Dm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Dm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":u=Em(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Em(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":u=Rm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Rm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":u=_m(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=_m(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":u=km(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=km(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":u=QC(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=QC(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${e.op}`)}return o[s.name]={value:u,type:a},o},{})),n}mapFunction(e){let t=e.nodeDef,n=[],o=[],s={};t!=null&&(s=t.reduce((m,f)=>(m[f.name]=this.mapNode(f),f.op==="Const"&&o.push(m[f.name]),m),{}));let a=[],u=[];e.signature.inputArg.forEach(m=>{let[f]=Or(m.name),d={name:f,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:eb(m.type),type:"dtype"}},children:[]};d.signatureKey=m.name,a.push(d),s[f]=d}),Object.keys(s).forEach(m=>{let f=s[m];f.inputNames.forEach((d,g)=>{let[y,,x]=Or(d),b=s[y];if(b.outputs!=null){let I=b.outputs.indexOf(x);if(I!==-1){let N=`${y}:${I}`;f.inputNames[g]=N}}f.inputs.push(b),b.children.push(f)})});let i=e.ret;e.signature.outputArg.forEach(m=>{let[f,d]=Or(i[m.name]),g=s[f];g!=null&&(g.defaultOutput=d,u.push(g))});let c=this.mapArgsToSignature(e);return{nodes:s,inputs:a,outputs:u,weights:o,placeholders:n,signature:c}}mapArgsToSignature(e){return{methodName:e.signature.name,inputs:e.signature.inputArg.reduce((t,n)=>(t[n.name]=this.mapArgToTensorInfo(n),t),{}),outputs:e.signature.outputArg.reduce((t,n)=>(t[n.name]=this.mapArgToTensorInfo(n,e.ret),t),{})}}mapArgToTensorInfo(e,t){let n=e.name;return t!=null&&(n=t[n]),{name:n,dtype:e.type}}};function rW(r){let e=R().global;if(typeof e.atob<"u")return e.atob(r);if(typeof Buffer<"u")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function ZC(r,e){let t=Array.isArray(r)?String.fromCharCode.apply(null,r):rW(r);return e?t:t.toLowerCase()}function Cm(r,e,t,n=!1){let o=r[e];return o!=null?ZC(o.s,n):t}function Nm(r,e,t){let n=r[e];return n?n.b:t}function Tm(r,e,t){let n=r[e]||{},o=n.i!=null?n.i:n.f!=null?n.f:t;return typeof o=="number"?o:parseInt(o,10)}function eb(r){switch(typeof r=="string"&&(r=qt[r]),r){case qt.DT_FLOAT:case qt.DT_HALF:return"float32";case qt.DT_INT32:case qt.DT_INT64:case qt.DT_INT8:case qt.DT_UINT8:return"int32";case qt.DT_BOOL:return"bool";case qt.DT_DOUBLE:return"float32";case qt.DT_STRING:return"string";case qt.DT_COMPLEX64:case qt.DT_COMPLEX128:return"complex64";default:return null}}function QC(r,e,t){let n=r[e];return n&&n.func?n.func.name:t}function _m(r,e,t){let n=r[e];return n&&n.type?eb(n.type):t}function km(r,e,t){let n=r[e];return n&&n.list&&n.list.type?n.list.type.map(o=>eb(o)):t}function JC(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(e=>typeof e.size=="number"?e.size:parseInt(e.size,10)):[]}function Em(r,e,t){let n=r[e];return n&&n.shape?JC(n.shape):t}function $m(r,e,t){let n=r[e];return n?((n.list.f&&n.list.f.length?n.list.f:n.list.i)||[]).map(o=>typeof o=="number"?o:parseInt(o,10)):t}function Am(r,e,t,n=!1){let o=r[e];return o&&o.list&&o.list.s?o.list.s.map(s=>ZC(s,n)):t}function Rm(r,e,t){let n=r[e];return n&&n.list&&n.list.shape?n.list.shape.map(o=>JC(o)):t}function Dm(r,e,t){let n=r[e];return n&&n.list&&n.list.b?n.list.b:t}p();p();p();var Fm=class{constructor(e,t,n){this.node=e,this.tensorMap=t,this.context=n,this.inputs=[],this.attrs={},this.inputs=e.inputNames.map(o=>this.getInput(o)),e.rawAttrs!=null&&(this.attrs=Object.keys(e.rawAttrs).reduce((o,s)=>(o[s]=this.getAttr(s),o),{}))}getInput(e){return nt(e,this.tensorMap,this.context)}getAttr(e,t){let n=this.node.rawAttrs[e];if(n.tensor!=null)return nt(e,this.tensorMap,this.context);if(n.i!=null||n.f!=null)return Tm(this.node.rawAttrs,e,t);if(n.s!=null)return Cm(this.node.rawAttrs,e,t);if(n.b!=null)return Nm(this.node.rawAttrs,e,t);if(n.shape!=null)return Em(this.node.rawAttrs,e,t);if(n.type!=null)return _m(this.node.rawAttrs,e,t);if(n.list!=null){if(n.list.i!=null||n.list.f!=null)return $m(this.node.rawAttrs,e,t);if(n.list.s!=null)return Am(this.node.rawAttrs,e,t);if(n.list.shape!=null)return Rm(this.node.rawAttrs,e,t);if(n.list.b!=null)return Dm(this.node.rawAttrs,e,t);if(n.list.type!=null)return km(this.node.rawAttrs,e,t)}return t}};p();var Ce={};Re(Ce,{OP_SCOPE_SUFFIX:()=>Zx,abs:()=>ht,acos:()=>i0,acosh:()=>u0,add:()=>J,addN:()=>l0,all:()=>p0,any:()=>c0,argMax:()=>m0,argMin:()=>f0,asin:()=>d0,asinh:()=>h0,atan:()=>g0,atan2:()=>x0,atanh:()=>y0,avgPool:()=>Pi,avgPool3d:()=>v0,basicLSTMCell:()=>S0,batchNorm:()=>io,batchNorm2d:()=>C0,batchNorm3d:()=>N0,batchNorm4d:()=>T0,batchToSpaceND:()=>hc,bincount:()=>gc,bitwiseAnd:()=>_0,booleanMaskAsync:()=>PL,broadcastArgs:()=>k0,broadcastTo:()=>uo,buffer:()=>xe,cast:()=>ye,ceil:()=>E0,clipByValue:()=>$0,clone:()=>nr,complex:()=>Ut,concat:()=>Me,concat1d:()=>A0,concat2d:()=>R0,concat3d:()=>D0,concat4d:()=>F0,conv1d:()=>O0,conv2d:()=>lo,conv2dTranspose:()=>P0,conv3d:()=>M0,conv3dTranspose:()=>B0,cos:()=>V0,cosh:()=>U0,cosineWindow:()=>ll,cumprod:()=>W0,cumsum:()=>G0,denseBincount:()=>z0,depthToSpace:()=>H0,depthwiseConv2d:()=>Mi,diag:()=>q0,dilation2d:()=>K0,div:()=>be,divNoNan:()=>X0,dot:()=>Y0,dropout:()=>jL,einsum:()=>po,elu:()=>Sc,enclosingPowerOfTwo:()=>by,ensureShape:()=>Q0,equal:()=>wc,erf:()=>Z0,euclideanNorm:()=>tS,exp:()=>Nr,expandDims:()=>or,expm1:()=>rS,eye:()=>Nc,fft:()=>Gi,fill:()=>Kr,floor:()=>Tc,floorDiv:()=>dc,fused:()=>wy,gather:()=>_c,gatherND:()=>qL,greater:()=>Ls,greaterEqual:()=>kc,ifft:()=>zs,imag:()=>mo,image:()=>ZB,inTopKAsync:()=>YL,irfft:()=>Yc,isFinite:()=>nS,isInf:()=>oS,isNaN:()=>sS,leakyRelu:()=>Ec,less:()=>sl,lessEqual:()=>Bi,linalg:()=>JB,linspace:()=>aS,localResponseNormalization:()=>iS,log:()=>bn,log1p:()=>$c,logSigmoid:()=>lS,logSoftmax:()=>pS,logSumExp:()=>Rc,logicalAnd:()=>Bs,logicalNot:()=>Dc,logicalOr:()=>Fc,logicalXor:()=>cS,losses:()=>eV,lowerBound:()=>mS,matMul:()=>Te,max:()=>jr,maxPool:()=>Pc,maxPool3d:()=>fS,maxPoolWithArgmax:()=>dS,maximum:()=>Mc,mean:()=>Vs,meshgrid:()=>hS,min:()=>nl,minimum:()=>Us,mirrorPad:()=>gS,mod:()=>xS,moments:()=>yS,movingAverage:()=>BL,mul:()=>G,multiRNNCell:()=>bS,multinomial:()=>wS,neg:()=>St,norm:()=>Ms,notEqual:()=>Bc,oneHot:()=>vS,ones:()=>Xr,onesLike:()=>SS,op:()=>C,outerProduct:()=>IS,pad:()=>Yr,pad1d:()=>CS,pad2d:()=>NS,pad3d:()=>TS,pad4d:()=>_S,pool:()=>kS,pow:()=>yn,prelu:()=>Uc,print:()=>fc,prod:()=>ES,raggedGather:()=>$S,raggedRange:()=>AS,raggedTensorToTensor:()=>RS,rand:()=>DS,randomGamma:()=>QS,randomNormal:()=>qc,randomStandardNormal:()=>ZS,randomUniform:()=>Wi,randomUniformInt:()=>JS,range:()=>fo,real:()=>wn,reciprocal:()=>eI,relu:()=>ho,relu6:()=>Kc,reshape:()=>B,reverse:()=>gr,reverse1d:()=>tI,reverse2d:()=>rI,reverse3d:()=>nI,reverse4d:()=>oI,rfft:()=>zi,round:()=>jc,rsqrt:()=>sI,scalar:()=>re,scatterND:()=>UL,searchSorted:()=>ul,selu:()=>aI,separableConv2d:()=>iI,setdiff1dAsync:()=>uI,sigmoid:()=>qr,sign:()=>lI,signal:()=>QB,sin:()=>pI,sinh:()=>cI,slice:()=>Se,slice1d:()=>mI,slice2d:()=>fI,slice3d:()=>dI,slice4d:()=>hI,softmax:()=>gI,softplus:()=>Ac,spaceToBatchND:()=>Vc,sparse:()=>tV,sparseToDense:()=>zL,spectral:()=>YB,split:()=>vn,sqrt:()=>Gt,square:()=>gt,squaredDifference:()=>Qc,squeeze:()=>go,stack:()=>Pt,step:()=>Zc,stridedSlice:()=>yI,string:()=>rV,sub:()=>oe,sum:()=>_e,tan:()=>bI,tanh:()=>el,tensor:()=>wt,tensor1d:()=>xt,tensor2d:()=>xo,tensor3d:()=>em,tensor4d:()=>wI,tensor5d:()=>vI,tensor6d:()=>SI,tensorScatterUpdate:()=>CI,tile:()=>co,topk:()=>NI,transpose:()=>nm,truncatedNormal:()=>TI,unique:()=>_I,unsortedSegmentSum:()=>kI,unstack:()=>xr,upperBound:()=>EI,variable:()=>$I,where:()=>hr,whereAsync:()=>rm,zeros:()=>Tr,zerosLike:()=>lt});p();var eN=(r,e,t,n=Ce)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[n.add(w("a",r,e,t),w("b",r,e,t))];case"AddN":return[n.addN(w("tensors",r,e,t))];case"FloorMod":case"Mod":return[n.mod(w("a",r,e,t),w("b",r,e,t))];case"Mul":return[n.mul(w("a",r,e,t),w("b",r,e,t))];case"RealDiv":case"Div":return[n.div(w("a",r,e,t),w("b",r,e,t))];case"DivNoNan":return[n.divNoNan(w("a",r,e,t),w("b",r,e,t))];case"FloorDiv":return[n.floorDiv(w("a",r,e,t),w("b",r,e,t))];case"Sub":return[n.sub(w("a",r,e,t),w("b",r,e,t))];case"Minimum":return[n.minimum(w("a",r,e,t),w("b",r,e,t))];case"Maximum":return[n.maximum(w("a",r,e,t),w("b",r,e,t))];case"Pow":return[n.pow(w("a",r,e,t),w("b",r,e,t))];case"SquaredDifference":return[n.squaredDifference(w("a",r,e,t),w("b",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var tN=(r,e,t,n=Ce)=>{switch(r.op){case"Abs":case"ComplexAbs":return[n.abs(w("x",r,e,t))];case"Acos":return[n.acos(w("x",r,e,t))];case"Acosh":return[n.acosh(w("x",r,e,t))];case"Asin":return[n.asin(w("x",r,e,t))];case"Asinh":return[n.asinh(w("x",r,e,t))];case"Atan":return[n.atan(w("x",r,e,t))];case"Atan2":return[n.atan2(w("x",r,e,t),w("y",r,e,t))];case"Atanh":return[n.atanh(w("x",r,e,t))];case"Ceil":return[n.ceil(w("x",r,e,t))];case"Complex":return[n.complex(w("real",r,e,t),w("imag",r,e,t))];case"Cos":return[n.cos(w("x",r,e,t))];case"Cosh":return[n.cosh(w("x",r,e,t))];case"Elu":return[n.elu(w("x",r,e,t))];case"Erf":return[n.erf(w("x",r,e,t))];case"Exp":return[n.exp(w("x",r,e,t))];case"Expm1":return[n.expm1(w("x",r,e,t))];case"Floor":return[n.floor(w("x",r,e,t))];case"Log":return[n.log(w("x",r,e,t))];case"Log1p":return[n.log1p(w("x",r,e,t))];case"Imag":return[n.imag(w("x",r,e,t))];case"Neg":return[n.neg(w("x",r,e,t))];case"Reciprocal":return[n.reciprocal(w("x",r,e,t))];case"Real":return[n.real(w("x",r,e,t))];case"Relu":return[n.relu(w("x",r,e,t))];case"Round":return[n.round(w("x",r,e,t))];case"Selu":return[n.selu(w("x",r,e,t))];case"Sigmoid":return[n.sigmoid(w("x",r,e,t))];case"Sin":return[n.sin(w("x",r,e,t))];case"Sign":return[n.sign(w("x",r,e,t))];case"Sinh":return[n.sinh(w("x",r,e,t))];case"Softplus":return[n.softplus(w("x",r,e,t))];case"Sqrt":return[n.sqrt(w("x",r,e,t))];case"Square":return[n.square(w("x",r,e,t))];case"Tanh":return[n.tanh(w("x",r,e,t))];case"Tan":return[n.tan(w("x",r,e,t))];case"ClipByValue":return[n.clipByValue(w("x",r,e,t),w("clipValueMin",r,e,t),w("clipValueMax",r,e,t))];case"Relu6":return[n.relu6(w("x",r,e,t))];case"Rsqrt":return[n.rsqrt(nt(r.inputNames[0],e,t))];case"LeakyRelu":return[n.leakyRelu(w("x",r,e,t),w("alpha",r,e,t))];case"Prelu":return[n.prelu(w("x",r,e,t),w("alpha",r,e,t))];case"IsNan":return[n.isNaN(nt(r.inputNames[0],e,t))];case"IsInf":return[n.isInf(nt(r.inputNames[0],e,t))];case"IsFinite":return[n.isFinite(nt(r.inputNames[0],e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();p();p();function sr(r,e,t=""){if(!(typeof r=="number"||typeof e=="number")){v.assert(r.length===e.length,()=>t+` Shapes ${r} and ${e} must match`);for(let n=0;n<r.length;n++){let o=r[n],s=e[n];v.assert(o<0||s<0||o===s,()=>t+` Shapes ${r} and ${e} must match`)}}}function rN(r){return!(typeof r=="number"||r.some(e=>e<0))}function ji(r,e,t){let n=Om(r,t),o=!rN(n);if(o&&e.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${n}`);if(o&&e.forEach(s=>{n=Om(s.shape,n)}),!rN(n))throw new Error(`Non-fully-defined elementShape: ${n}`);return n}function Om(r,e){if(typeof r=="number")return e;if(typeof e=="number")return r;if(r.length!==e.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${e}`);let t=[];for(let n=0;n<r.length;++n){let o=r[n],s=e[n];if(o>=0&&s>=0&&o!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${e}`);t[n]=o>=0?o:s}return t}var Pm=class{constructor(e,t,n,o,s,a,u){this.name=e,this.dtype=t,this.maxSize=n,this.elementShape=o,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=u,this.tensors=[],this.closed_=!1,this.idTensor=re(0),Wt(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(e){this.tensors.forEach(t=>{(e==null||!e.has(t.tensor.id))&&t.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(e<0||e>=this.size())throw new Error(`Tried to read from index ${e}, but array size is: ${this.size()}`);let t=this.tensors[e];if(t.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${e} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(t.cleared=!0),t.read=!0,t.tensor}readMany(e){return e.map(t=>this.read(t))}write(e,t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(e<0||!this.dynamicSize&&e>=this.maxSize)throw new Error(`Tried to write to index ${e}, but array is not resizeable and size is: ${this.maxSize}`);let n=this.tensors[e]||{};if(t.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e},
          because the value dtype is ${t.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=t.shape),sr(this.elementShape,t.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${e}.`),n.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e}, because it has already been read.`);if(n.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e}, because it has already been written.`);n.tensor=t,Wt(t),n.written=!0,this.tensors[e]=n}writeMany(e,t){if(e.length!==t.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${e.length} is not the same as tensors size: ${t.length}.`);e.forEach((n,o)=>this.write(n,t[o]))}gather(e,t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${t}`);if(e)e=e.slice(0,this.size());else{e=[];for(let o=0;o<this.size();o++)e.push(o)}if(e.length===0)return wt([],[0].concat(this.elementShape));let n=this.readMany(e);return sr(this.elementShape,n[0].shape,"TensorArray shape mismatch: "),Pt(n,0)}concat(e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${e}`);if(this.size()===0)return wt([],[0].concat(this.elementShape));let t=[];for(let o=0;o<this.size();o++)t.push(o);let n=this.readMany(t);return sr(this.elementShape,n[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${n[0].shape})`),Me(n,0)}scatter(e,t){if(t.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${t.dtype}`);if(e.length!==t.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${e.length} vs. ${t.shape[0]}`);let n=Math.max(...e);if(!this.dynamicSize&&n>=this.maxSize)throw new Error(`Max index must be < array size (${n}  vs. ${this.maxSize})`);this.writeMany(e,xr(t,0))}split(e,t){if(t.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${t.dtype}`);let n=0,o=e.map(l=>(n+=l,n));if(n!==t.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${n}, and tensor's shape is: ${t.shape}`);if(!this.dynamicSize&&e.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${e.length}), and the TensorArray is not marked as dynamically resizeable`);let s=n===0?0:t.size/n,a=[];le(()=>{t=B(t,[1,n,s]);for(let l=0;l<e.length;++l){let c=[0,l===0?0:o[l-1],0],m=[1,e[l],s];a[l]=B(Se(t,c,m),this.elementShape)}return a});let u=[];for(let l=0;l<e.length;l++)u[l]=l;this.writeMany(u,a)}};p();var Xi=class r{get id(){return this.idTensor.id}constructor(e,t,n,o=-1){this.tensors=e,this.elementShape=t,this.elementDtype=n,e!=null&&e.forEach(s=>{if(n!==s.dtype)throw new Error(`Invalid data types; op elements ${n}, but list elements ${s.dtype}`);sr(t,s.shape,"TensorList shape mismatch: "),Wt(s)}),this.idTensor=re(0),this.maxNumElements=o,Wt(this.idTensor)}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(e){this.tensors.forEach(t=>{(e==null||!e.has(t.id))&&t.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(e,t,n=-1){if(t!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);if(n!==-1&&this.tensors.length!==n)throw new Error(`Operation expected a list with ${n} elements but got a list with ${this.tensors.length} elements.`);sr(e,this.elementShape,"TensorList shape mismatch: ");let o=ji(this.elementShape,this.tensors,e);return le(()=>{let s=this.tensors.map(a=>B(a,o));return Pt(s,0)})}popBack(e,t){if(t!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let n=ji(this.elementShape,this.tensors,e),o=this.tensors.pop();return o.kept=!1,sr(o.shape,e,"TensorList shape mismatch: "),B(o,n)}pushBack(e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(sr(e.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");Wt(e),this.tensors.push(e)}resize(e){if(e<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${e}`);if(this.maxNumElements!==-1&&e>this.maxNumElements)throw new Error(`TensorListResize input size ${e} is greater maxNumElement ${this.maxNumElements}.`);let t=new r([],this.elementShape,this.elementDtype,this.maxNumElements);t.tensors.length=e;for(let n=0;n<Math.min(this.tensors.length,e);++n)t.tensors[n]=this.tensors[n];return t}getItem(e,t,n){if(n!==this.elementDtype)throw new Error(`Invalid data types; op elements ${n}, but list elements ${this.elementDtype}`);if(e<0||e>this.tensors.length)throw new Error(`Trying to access element ${e} in a list with ${this.tensors.length} elements.`);if(this.tensors[e]==null)throw new Error(`element at index ${e} is null.`);sr(this.tensors[e].shape,t,"TensorList shape mismatch: ");let o=ji(this.elementShape,this.tensors,t);return B(this.tensors[e],o)}setItem(e,t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(e<0||this.maxNumElements!==-1&&e>=this.maxNumElements)throw new Error(`Trying to set element ${e} in a list with max ${this.maxNumElements} elements.`);sr(this.elementShape,t.shape,"TensorList shape mismatch: "),Wt(t),this.tensors[e]!=null&&(this.tensors[e].kept=!1),this.tensors[e]=t}gather(e,t,n){if(t!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);sr(this.elementShape,n,"TensorList shape mismatch: "),e=e.slice(0,this.size());let o=ji(this.elementShape,this.tensors,n);return e.length===0?wt([],[0].concat(o)):le(()=>{let s=e.map(a=>B(this.tensors[a],o));return Pt(s,0)})}concat(e,t){if(e&&e!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${e}`);sr(this.elementShape,t,"TensorList shape mismatch: ");let n=ji(this.elementShape,this.tensors,t);return this.size()===0?wt([],[0].concat(n)):le(()=>{let o=this.tensors.map(s=>B(s,n));return Me(o,0)})}};function nN(r,e,t){let n=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==t)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${t}`);let o=r.shape.slice(1);sr(o,e,"TensorList shape mismatch: ");let s=xr(r);return new Xi(s,e,n)}function oN(r,e,t,n){return new Xi([],r,e,n)}function sN(r,e,t,n){if(e.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${e.length} vs. ${r.shape[0]}`);let o=Math.max(...e);if(n!=null&&n!==-1&&o>=n)throw new Error(`Max index must be < array size (${o}  vs. ${n})`);let s=new Xi([],t,r.dtype,n),a=xr(r,0);return e.forEach((u,l)=>{s.setItem(u,a[l])}),s}function aN(r,e,t){let n=0,o=e.map(c=>(n+=c,n));if(n!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${n}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=Om(s,t),u=n===0?0:r.size/n,l=le(()=>{let c=[];r=B(r,[1,n,u]);for(let m=0;m<e.length;++m){let d=[0,m===0?0:o[m-1],0],g=[1,e[m],u];c[m]=B(Se(r,d,g),a)}return r.dispose(),c}),i=new Xi([],t,r.dtype,e.length);for(let c=0;c<l.length;c++)i.setItem(c,l[c]);return i}var iN=async(r,e,t)=>{switch(r.op){case"If":case"StatelessIf":{let n=w("thenBranch",r,e,t),o=w("elseBranch",r,e,t),s=w("cond",r,e,t),a=w("args",r,e,t);return(await s.data())[0]?t.functionMap[n].executeFunctionAsync(a,t.tensorArrayMap,t.tensorListMap):t.functionMap[o].executeFunctionAsync(a,t.tensorArrayMap,t.tensorListMap)}case"While":case"StatelessWhile":{let n=w("body",r,e,t),o=w("cond",r,e,t),s=w("args",r,e,t),a=await t.functionMap[o].executeFunctionAsync(s,t.tensorArrayMap,t.tensorListMap),u=s.map(c=>c.id),l=await a[0].data();a.forEach(c=>{!c.kept&&u.indexOf(c.id)===-1&&c.dispose()});let i=s;for(;l[0];){let c=i;i=await t.functionMap[n].executeFunctionAsync(i,t.tensorArrayMap,t.tensorListMap);let m=i.map(d=>d.id);c.forEach(d=>{!d.kept&&u.indexOf(d.id)===-1&&m.indexOf(d.id)===-1&&d.dispose()});let f=await t.functionMap[o].executeFunctionAsync(i,t.tensorArrayMap,t.tensorListMap);l=await f[0].data(),f.forEach(d=>{!d.kept&&u.indexOf(d.id)===-1&&m.indexOf(d.id)===-1&&d.dispose()})}return i}case"LoopCond":{let n=w("pred",r,e,t);return[Pr(n)]}case"Switch":{let n=w("pred",r,e,t),o=w("data",r,e,t);return o.kept||(o=Pr(o)),(await n.data())[0]?[void 0,o]:[o,void 0]}case"Merge":{let n=r.inputNames.find(o=>nt(o,e,t)!==void 0);if(n){let o=nt(n,e,t);return[Pr(o)]}return}case"Enter":{let n=w("frameName",r,e,t),o=w("tensor",r,e,t);return t.enterFrame(n),[Pr(o)]}case"Exit":{let n=w("tensor",r,e,t);return t.exitFrame(),[Pr(n)]}case"NextIteration":{let n=w("tensor",r,e,t);return t.nextIteration(),[Pr(n)]}case"TensorArrayV3":{let n=w("size",r,e,t),o=w("dtype",r,e,t),s=w("elementShape",r,e,t),a=w("dynamicSize",r,e,t),u=w("clearAfterRead",r,e,t),l=w("identicalElementShapes",r,e,t),i=w("name",r,e,t),c=new Pm(i,o,n,s,l,a,u);return t.addTensorArray(c),[c.idTensor,re(1)]}case"TensorArrayWriteV3":{let n=w("tensorArrayId",r,e,t),o=w("index",r,e,t),s=w("tensor",r,e,t),a=t.getTensorArray(n.id);return a.write(o,s),[a.idTensor]}case"TensorArrayReadV3":{let n=w("tensorArrayId",r,e,t),o=w("index",r,e,t);return[t.getTensorArray(n.id).read(o)]}case"TensorArrayGatherV3":{let n=w("tensorArrayId",r,e,t),o=w("indices",r,e,t),s=w("dtype",r,e,t);return[t.getTensorArray(n.id).gather(o,s)]}case"TensorArrayScatterV3":{let n=w("tensorArrayId",r,e,t),o=w("indices",r,e,t),s=w("tensor",r,e,t),a=t.getTensorArray(n.id);return a.scatter(o,s),[a.idTensor]}case"TensorArrayConcatV3":{let n=w("tensorArrayId",r,e,t),o=t.getTensorArray(n.id),s=w("dtype",r,e,t);return[o.concat(s)]}case"TensorArraySplitV3":{let n=w("tensorArrayId",r,e,t),o=w("tensor",r,e,t),s=w("lengths",r,e,t),a=t.getTensorArray(n.id);return a.split(s,o),[a.idTensor]}case"TensorArraySizeV3":{let n=w("tensorArrayId",r,e,t),o=t.getTensorArray(n.id);return[re(o.size(),"int32")]}case"TensorArrayCloseV3":{let n=w("tensorArrayId",r,e,t),o=t.getTensorArray(n.id);return o.clearAndClose(),[o.idTensor]}case"TensorListSetItem":{let n=w("tensorListId",r,e,t),o=w("index",r,e,t),s=w("tensor",r,e,t),a=t.getTensorList(n.id);return a.setItem(o,s),[a.idTensor]}case"TensorListGetItem":{let n=w("tensorListId",r,e,t),o=w("index",r,e,t),s=w("elementShape",r,e,t),a=w("elementDType",r,e,t);return[t.getTensorList(n.id).getItem(o,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let n=w("indices",r,e,t),o=w("tensor",r,e,t),s=w("elementShape",r,e,t),a=w("numElements",r,e,t),u=sN(o,n,s,a);return t.addTensorList(u),[u.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let n=w("elementShape",r,e,t),o=w("elementDType",r,e,t),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=w(s,r,e,t),u=r.op==="TensorListReserve"?-1:a,l=oN(n,o,a,u);return t.addTensorList(l),[l.idTensor]}case"TensorListGather":{let n=w("tensorListId",r,e,t),o=w("indices",r,e,t),s=w("elementShape",r,e,t),a=w("elementDType",r,e,t);return[t.getTensorList(n.id).gather(o,a,s)]}case"TensorListStack":{let n=w("tensorListId",r,e,t),o=w("elementShape",r,e,t),s=w("elementDType",r,e,t),a=w("numElements",r,e,t);return[t.getTensorList(n.id).stack(o,s,a)]}case"TensorListFromTensor":{let n=w("tensor",r,e,t),o=w("elementShape",r,e,t),s=w("elementDType",r,e,t),a=nN(n,o,s);return t.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let n=w("tensorListId",r,e,t),o=t.getTensorList(n.id),s=w("dtype",r,e,t),a=w("elementShape",r,e,t);return[o.concat(s,a)]}case"TensorListPushBack":{let n=w("tensorListId",r,e,t),o=w("tensor",r,e,t),s=t.getTensorList(n.id);return s.pushBack(o),[s.idTensor]}case"TensorListPopBack":{let n=w("tensorListId",r,e,t),o=w("elementShape",r,e,t),s=w("elementDType",r,e,t);return[t.getTensorList(n.id).popBack(o,s)]}case"TensorListSplit":{let n=w("tensor",r,e,t),o=w("elementShape",r,e,t),s=w("lengths",r,e,t),a=aN(n,s,o);return t.addTensorList(a),[a.idTensor]}case"TensorListLength":{let n=w("tensorListId",r,e,t),o=t.getTensorList(n.id);return[re(o.size(),"int32")]}case"TensorListResize":{let n=w("tensorListId",r,e,t),o=w("size",r,e,t),a=t.getTensorList(n.id).resize(o);return t.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();function uN(r,e,t){let[n,o]=w("fusedOps",r,e,t),s=n==="biasadd",a=!s,u=o==="prelu",l=n==="fusedbatchnorm",i=w("numArgs",r,e,t);if(s){if(u&&i!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!u&&s&&i!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(l)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let c=w("strides",r,e,t),m=fl(r,e,t),f=w("dataFormat",r,e,t).toUpperCase(),d=w("dilations",r,e,t),[g,y]=w("args",r,e,t);a&&(y=g,g=void 0);let x=w("leakyreluAlpha",r,e,t);return{stride:c,pad:m,dataFormat:f,dilations:d,biasArg:g,preluArg:y,activationFunc:o,leakyreluAlpha:x}}var lN=(r,e,t,n=Ce)=>{switch(r.op){case"Conv1D":{let o=w("stride",r,e,t),s=w("pad",r,e,t),a=w("dataFormat",r,e,t).toUpperCase(),u=w("dilation",r,e,t);return[n.conv1d(w("x",r,e,t),w("filter",r,e,t),o,s,a,u)]}case"Conv2D":{let o=w("strides",r,e,t),s=fl(r,e,t),a=w("dataFormat",r,e,t).toUpperCase(),u=w("dilations",r,e,t);return[n.conv2d(w("x",r,e,t),w("filter",r,e,t),[o[1],o[2]],s,a,[u[1],u[2]])]}case"_FusedConv2D":{let{stride:o,pad:s,dataFormat:a,dilations:u,biasArg:l,preluArg:i,activationFunc:c,leakyreluAlpha:m}=uN(r,e,t);return[n.fused.conv2d({x:w("x",r,e,t),filter:w("filter",r,e,t),strides:[o[1],o[2]],pad:s,dataFormat:a,dilations:[u[1],u[2]],bias:l,activation:c,preluActivationWeights:i,leakyreluAlpha:m})]}case"FusedDepthwiseConv2dNative":{let{stride:o,pad:s,dataFormat:a,dilations:u,biasArg:l,preluArg:i,activationFunc:c,leakyreluAlpha:m}=uN(r,e,t);return[n.fused.depthwiseConv2d({x:w("x",r,e,t),filter:w("filter",r,e,t),strides:[o[1],o[2]],pad:s,dataFormat:a,dilations:[u[1],u[2]],bias:l,activation:c,preluActivationWeights:i,leakyreluAlpha:m})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let o=w("outputShape",r,e,t),s=w("strides",r,e,t),a=fl(r,e,t);return[n.conv2dTranspose(w("x",r,e,t),w("filter",r,e,t),o,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let o=w("strides",r,e,t),s=fl(r,e,t),a=w("dilations",r,e,t),u=w("dataFormat",r,e,t).toUpperCase();return[n.depthwiseConv2d(w("input",r,e,t),w("filter",r,e,t),[o[1],o[2]],s,u,[a[1],a[2]])]}case"Conv3D":{let o=w("strides",r,e,t),s=w("pad",r,e,t),a=w("dataFormat",r,e,t).toUpperCase(),u=w("dilations",r,e,t);return[n.conv3d(w("x",r,e,t),w("filter",r,e,t),[o[1],o[2],o[3]],s,a,[u[1],u[2],u[3]])]}case"AvgPool":{let o=w("strides",r,e,t),s=w("pad",r,e,t),a=w("kernelSize",r,e,t);return[n.avgPool(w("x",r,e,t),[a[1],a[2]],[o[1],o[2]],s)]}case"MaxPool":{let o=w("strides",r,e,t),s=w("pad",r,e,t),a=w("kernelSize",r,e,t);return[n.maxPool(w("x",r,e,t),[a[1],a[2]],[o[1],o[2]],s)]}case"MaxPoolWithArgmax":{let o=w("strides",r,e,t),s=w("pad",r,e,t),a=w("kernelSize",r,e,t),u=w("includeBatchInIndex",r,e,t),{result:l,indexes:i}=n.maxPoolWithArgmax(w("x",r,e,t),[a[1],a[2]],[o[1],o[2]],s,u);return[l,i]}case"AvgPool3D":{let o=w("strides",r,e,t),s=w("pad",r,e,t),a=w("kernelSize",r,e,t);return[n.avgPool3d(w("x",r,e,t),[a[1],a[2],a[3]],[o[1],o[2],o[3]],s)]}case"MaxPool3D":{let o=w("strides",r,e,t),s=w("pad",r,e,t),a=w("kernelSize",r,e,t);return[n.maxPool3d(w("x",r,e,t),[a[1],a[2],a[3]],[o[1],o[2],o[3]],s)]}case"Dilation2D":{let o=w("strides",r,e,t),s=w("pad",r,e,t),a=w("dilations",r,e,t),u=o[1],l=o[2],i=a[1],c=a[2];return[n.dilation2d(w("x",r,e,t),w("filter",r,e,t),[u,l],s,[i,c],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var pN=(r,e,t,n=Ce)=>{switch(r.op){case"Fill":{let o=w("shape",r,e,t),s=w("dtype",r,e,t),a=w("value",r,e,t);return[n.fill(o,a,s)]}case"LinSpace":{let o=w("start",r,e,t),s=w("stop",r,e,t),a=w("num",r,e,t);return[n.linspace(o,s,a)]}case"Multinomial":{let o=w("logits",r,e,t),s=w("numSamples",r,e,t),a=w("seed",r,e,t);return[n.multinomial(o,s,a)]}case"OneHot":{let o=w("indices",r,e,t),s=w("depth",r,e,t),a=w("onValue",r,e,t),u=w("offValue",r,e,t),l=w("dtype",r,e,t);return[n.oneHot(o,s,a,u,l)]}case"Ones":return[n.ones(w("shape",r,e,t),w("dtype",r,e,t))];case"OnesLike":return[n.onesLike(w("x",r,e,t))];case"RandomStandardNormal":return[n.randomStandardNormal(w("shape",r,e,t),w("dtype",r,e,t),w("seed",r,e,t))];case"RandomUniform":return[n.randomUniform(w("shape",r,e,t),w("minval",r,e,t),w("maxval",r,e,t),w("dtype",r,e,t))];case"RandomUniformInt":return[n.randomUniformInt(w("shape",r,e,t),w("minval",r,e,t),w("maxval",r,e,t),w("seed",r,e,t))];case"Range":{let o=w("start",r,e,t),s=w("stop",r,e,t),a=w("step",r,e,t);return[n.range(o,s,a,w("dtype",r,e,t))]}case"TruncatedNormal":{let o=w("shape",r,e,t),s=w("mean",r,e,t),a=w("stdDev",r,e,t),u=w("seed",r,e,t);return[n.truncatedNormal(o,s,a,w("dtype",r,e,t),u)]}case"Zeros":return[n.zeros(w("shape",r,e,t),w("dtype",r,e,t))];case"ZerosLike":return[n.zerosLike(w("x",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();function tb(r,e,t){let n=w("boxes",r,e,t),o=w("scores",r,e,t),s=w("maxOutputSize",r,e,t),a=w("iouThreshold",r,e,t),u=w("scoreThreshold",r,e,t),l=w("softNmsSigma",r,e,t);return{boxes:n,scores:o,maxOutputSize:s,iouThreshold:a,scoreThreshold:u,softNmsSigma:l}}var cN=async(r,e,t,n,o=Ce)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:u,iouThreshold:l,scoreThreshold:i,softNmsSigma:c}=tb(r,e,t),m=await o.image.nonMaxSuppressionWithScoreAsync(s,a,u,l,i,c);return[m.selectedIndices,m.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:u,iouThreshold:l,scoreThreshold:i}=tb(r,e,t),c=w("padToMaxOutputSize",r,e,t),m=await o.image.nonMaxSuppressionPaddedAsync(s,a,u,l,i,c);return[m.selectedIndices,m.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:u,iouThreshold:l,scoreThreshold:i}=tb(r,e,t);return[await o.image.nonMaxSuppressionAsync(s,a,u,l,i)]}case"Where":{let s=o.cast(w("condition",r,e,t),"bool"),a=[await o.whereAsync(s)];return s.dispose(),a}case"ListDiff":return o.setdiff1dAsync(w("x",r,e,t),w("y",r,e,t));default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var mN=(r,e,t,n=Ce)=>{switch(r.op){case"LowerBound":{let o=w("sortedSequence",r,e,t),s=w("values",r,e,t);return[n.lowerBound(o,s)]}case"TopKV2":{let o=w("x",r,e,t),s=w("k",r,e,t),a=w("sorted",r,e,t),u=n.topk(o,s,a);return[u.values,u.indices]}case"UpperBound":{let o=w("sortedSequence",r,e,t),s=w("values",r,e,t);return[n.upperBound(o,s)]}case"Unique":{let o=w("x",r,e,t),s=n.unique(o);return[s.values,s.indices]}case"UniqueV2":{let o=w("x",r,e,t),s=w("axis",r,e,t),a=n.unique(o,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var fN=(r,e,t,n=Ce)=>{switch(r.op){case"Const":return e[r.name];case"PlaceholderWithDefault":let o=w("default",r,e,t);return[nt(r.name,e,t)||o];case"Placeholder":return[nt(r.name,e,t)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let c=w("x",r,e,t);return[Pr(c)]}case"IdentityN":return w("x",r,e,t).map(c=>Pr(c));case"Snapshot":let s=w("x",r,e,t);return[Pr(s)];case"Shape":return[n.tensor1d(w("x",r,e,t).shape,"int32")];case"ShapeN":return w("x",r,e,t).map(c=>n.tensor1d(c.shape));case"Size":return[n.scalar(w("x",r,e,t).size,"int32")];case"Rank":return[n.scalar(w("x",r,e,t).rank,"int32")];case"NoOp":return[n.scalar(1)];case"Print":let a=w("x",r,e,t),u=w("data",r,e,t),l=w("message",r,e,t),i=w("summarize",r,e,t);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(l);for(let c=0;c<u.length;c++)console.log(Array.prototype.slice.call(u[c].dataSync()).slice(0,i));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();p();var Mm=class{get id(){return this.handle.id}constructor(e,t){this.keyDType=e,this.valueDType=t,this.handle=re(0),this.tensorMap=new Map,Wt(this.handle)}clearAndClose(){this.tensorMap.forEach(e=>e.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return re(this.size(),"int32")}async import(e,t){this.checkKeyAndValueTensor(e,t);let n=await e.data();return this.tensorMap.forEach(o=>o.dispose()),this.tensorMap.clear(),le(()=>{let o=xr(t),s=n.length,a=o.length;v.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let u=0;u<s;u++){let l=n[u],i=o[u];Wt(i),this.tensorMap.set(l,i)}return this.handle})}async find(e,t){this.checkKeyAndValueTensor(e,t);let n=await e.data();return le(()=>{let o=[];for(let s=0;s<n.length;s++){let a=n[s],u=this.findWithDefault(a,t);o.push(u)}return Pt(o)})}findWithDefault(e,t){let n=this.tensorMap.get(e);return n??t}checkKeyAndValueTensor(e,t){if(e.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${e.dtype}`);if(t.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${t.dtype}`)}};var dN=async(r,e,t,n)=>{switch(r.op){case"HashTable":case"HashTableV2":{let o=n.getHashTableHandleByName(r.name);if(o!=null)return[o];{let s=w("keyDType",r,e,t),a=w("valueDType",r,e,t),u=new Mm(s,a);return n.addHashTable(r.name,u),[u.handle]}}case"InitializeTable":case"InitializeTableV2":case"LookupTableImport":case"LookupTableImportV2":{let o=w("tableHandle",r,e,t,n),s=w("keys",r,e,t),a=w("values",r,e,t);return[await n.getHashTableById(o.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let o=w("tableHandle",r,e,t,n),s=w("keys",r,e,t),a=w("defaultValue",r,e,t);return[await n.getHashTableById(o.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let o=w("tableHandle",r,e,t,n);return[n.getHashTableById(o.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var hN=(r,e,t,n=Ce)=>{switch(r.op){case"ResizeBilinear":{let o=w("images",r,e,t),s=w("size",r,e,t),a=w("alignCorners",r,e,t),u=w("halfPixelCenters",r,e,t);return[n.image.resizeBilinear(o,[s[0],s[1]],a,u)]}case"ResizeNearestNeighbor":{let o=w("images",r,e,t),s=w("size",r,e,t),a=w("alignCorners",r,e,t),u=w("halfPixelCenters",r,e,t);return[n.image.resizeNearestNeighbor(o,[s[0],s[1]],a,u)]}case"CropAndResize":{let o=w("image",r,e,t),s=w("boxes",r,e,t),a=w("boxInd",r,e,t),u=w("cropSize",r,e,t),l=w("method",r,e,t),i=w("extrapolationValue",r,e,t);return[n.image.cropAndResize(o,s,a,u,l,i)]}case"ImageProjectiveTransformV3":{let o=w("images",r,e,t),s=w("transforms",r,e,t),a=w("outputShape",r,e,t),u=w("fillValue",r,e,t),l=w("interpolation",r,e,t),i=w("fillMode",r,e,t);return[n.image.transform(o,s,l.toLowerCase(),i.toLowerCase(),u,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var gN=(r,e,t,n=Ce)=>{switch(r.op){case"Equal":return[n.equal(w("a",r,e,t),w("b",r,e,t))];case"NotEqual":return[n.notEqual(w("a",r,e,t),w("b",r,e,t))];case"Greater":return[n.greater(w("a",r,e,t),w("b",r,e,t))];case"GreaterEqual":return[n.greaterEqual(w("a",r,e,t),w("b",r,e,t))];case"Less":return[n.less(w("a",r,e,t),w("b",r,e,t))];case"LessEqual":return[n.lessEqual(w("a",r,e,t),w("b",r,e,t))];case"LogicalAnd":return[n.logicalAnd(w("a",r,e,t),w("b",r,e,t))];case"LogicalNot":return[n.logicalNot(w("a",r,e,t))];case"LogicalOr":return[n.logicalOr(w("a",r,e,t),w("b",r,e,t))];case"Select":case"SelectV2":return[n.where(w("condition",r,e,t),w("a",r,e,t),w("b",r,e,t))];case"BitwiseAnd":return[n.bitwiseAnd(w("a",r,e,t),w("b",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var xN=(r,e,t,n=Ce)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[n.matMul(w("a",r,e,t),w("b",r,e,t),w("transposeA",r,e,t),w("transposeB",r,e,t))];case"Einsum":return[n.einsum(w("equation",r,e,t),...w("tensors",r,e,t))];case"Transpose":return[n.transpose(w("x",r,e,t),w("perm",r,e,t))];case"_FusedMatMul":let[o,s]=w("fusedOps",r,e,t),a=o==="biasadd",u=s==="prelu",l=w("numArgs",r,e,t),i=w("leakyreluAlpha",r,e,t);if(a){if(u&&l!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!u&&l!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[c,m]=w("args",r,e,t);return[n.fused.matMul({a:w("a",r,e,t),b:w("b",r,e,t),transposeA:w("transposeA",r,e,t),transposeB:w("transposeB",r,e,t),bias:c,activation:s,preluActivationWeights:m,leakyreluAlpha:i})];case"MatrixBandPart":return[n.linalg.bandPart(w("a",r,e,t),w("numLower",r,e,t),w("numUpper",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var yN=(r,e,t,n=Ce)=>{switch(r.op){case"EuclideanNorm":return[n.euclideanNorm(w("x",r,e,t),w("axis",r,e,t),w("keepDims",r,e,t))];case"FusedBatchNorm":case"FusedBatchNormV2":return[n.batchNorm(w("x",r,e,t),w("mean",r,e,t),w("variance",r,e,t),w("offset",r,e,t),w("scale",r,e,t),w("epsilon",r,e,t))];case"FusedBatchNormV3":return[n.batchNorm(w("x",r,e,t),w("mean",r,e,t),w("variance",r,e,t),w("offset",r,e,t),w("scale",r,e,t),w("epsilon",r,e,t))];case"LRN":return[n.localResponseNormalization(w("x",r,e,t),w("radius",r,e,t),w("bias",r,e,t),w("alpha",r,e,t),w("beta",r,e,t))];case"Softmax":return[n.softmax(w("x",r,e,t))];case"LogSoftmax":return[n.logSoftmax(w("x",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var bN=(r,e,t,n=Ce)=>{switch(r.op){case"RaggedGather":{let{outputNestedSplits:o,outputDenseValues:s}=n.raggedGather(w("paramsNestedSplits",r,e,t),w("paramsDenseValues",r,e,t),w("indices",r,e,t),w("outputRaggedRank",r,e,t));return o.concat(s)}case"RaggedRange":{let{rtNestedSplits:o,rtDenseValues:s}=n.raggedRange(w("starts",r,e,t),w("limits",r,e,t),w("splits",r,e,t));return[o,s]}case"RaggedTensorToTensor":return[n.raggedTensorToTensor(w("shape",r,e,t),w("values",r,e,t),w("defaultValue",r,e,t),w("rowPartitionTensors",r,e,t),w("rowPartitionTypes",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var wN=(r,e,t,n=Ce)=>{switch(r.op){case"Max":{let u=w("axis",r,e,t),l=w("keepDims",r,e,t);return[n.max(w("x",r,e,t),u,l)]}case"Mean":{let u=w("axis",r,e,t),l=w("keepDims",r,e,t);return[n.mean(w("x",r,e,t),u,l)]}case"Min":{let u=w("axis",r,e,t),l=w("keepDims",r,e,t);return[n.min(w("x",r,e,t),u,l)]}case"Sum":{let u=w("axis",r,e,t),l=w("keepDims",r,e,t);return[n.sum(w("x",r,e,t),u,l)]}case"All":{let u=w("axis",r,e,t),l=w("keepDims",r,e,t);return[n.all(w("x",r,e,t),u,l)]}case"Any":{let u=w("axis",r,e,t),l=w("keepDims",r,e,t);return[n.any(w("x",r,e,t),u,l)]}case"ArgMax":{let u=w("axis",r,e,t);return[n.argMax(w("x",r,e,t),u)]}case"ArgMin":{let u=w("axis",r,e,t);return[n.argMin(w("x",r,e,t),u)]}case"Prod":{let u=w("axis",r,e,t),l=w("keepDims",r,e,t);return[n.prod(w("x",r,e,t),u,l)]}case"Cumprod":{let u=w("axis",r,e,t),l=w("exclusive",r,e,t),i=w("reverse",r,e,t);return[n.cumprod(w("x",r,e,t),u,l,i)]}case"Cumsum":{let u=w("axis",r,e,t),l=w("exclusive",r,e,t),i=w("reverse",r,e,t);return[n.cumsum(w("x",r,e,t),u,l,i)]}case"Bincount":let o=w("x",r,e,t),s=w("weights",r,e,t),a=w("size",r,e,t);return[n.bincount(o,s,a)];case"DenseBincount":{let u=w("x",r,e,t),l=w("weights",r,e,t),i=w("size",r,e,t),c=w("binaryOutput",r,e,t);return[n.denseBincount(u,l,i,c)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var vN=(r,e,t,n=Ce)=>{switch(r.op){case"ConcatV2":case"Concat":{let o=w("n",r,e,t),s=w("axis",r,e,t),a=w("tensors",r,e,t);return a=a.slice(0,o),[n.concat(a,s)]}case"Gather":{let o=w("x",r,e,t),s=w("indices",r,e,t);return[n.gather(o,n.cast(s,"int32"),0)]}case"GatherV2":{let o=w("axis",r,e,t),s=w("batchDims",r,e,t),a=w("x",r,e,t),u=w("indices",r,e,t);return[n.gather(a,n.cast(u,"int32"),o,s)]}case"Reverse":{let o=w("dims",r,e,t),s=[];for(let u=0;u<o.length;u++)o[u]&&s.push(u);let a=w("x",r,e,t);return[n.reverse(a,s)]}case"ReverseV2":{let o=w("axis",r,e,t),s=w("x",r,e,t);return[n.reverse(s,o)]}case"Slice":{let o=w("begin",r,e,t),s=w("size",r,e,t);return[n.slice(w("x",r,e,t),o,s)]}case"StridedSlice":{let o=w("begin",r,e,t),s=w("end",r,e,t),a=w("strides",r,e,t),u=w("beginMask",r,e,t),l=w("endMask",r,e,t),i=w("ellipsisMask",r,e,t),c=w("newAxisMask",r,e,t),m=w("shrinkAxisMask",r,e,t),f=w("x",r,e,t);return[n.stridedSlice(f,o,s,a,u,l,i,c,m)]}case"Pack":return le(()=>{let o=w("axis",r,e,t),s=w("tensors",r,e,t),a=s[0].shape,u=n.squeeze(s[0]).shape,l=s.map(i=>{let c=v.arraysEqual(i.shape,a);if(!c&&!v.arraysEqual(n.squeeze(i).shape,u))throw new Error("the input tensors shape does not match");return c?i:n.reshape(i,a)});return[n.stack(l,o)]});case"Unpack":{let o=w("axis",r,e,t),s=w("tensor",r,e,t);return n.unstack(s,o)}case"Tile":{let o=w("reps",r,e,t);return[n.tile(w("x",r,e,t),o)]}case"Split":case"SplitV":{let o=w("axis",r,e,t),s=w("numOrSizeSplits",r,e,t),a=w("x",r,e,t);return n.split(a,s,o)}case"ScatterNd":{let o=w("indices",r,e,t),s=w("values",r,e,t),a=w("shape",r,e,t);return[n.scatterND(o,s,a)]}case"GatherNd":{let o=w("x",r,e,t),s=w("indices",r,e,t);return[n.gatherND(o,s)]}case"SparseToDense":{let o=w("sparseIndices",r,e,t),s=w("outputShape",r,e,t),a=w("sparseValues",r,e,t),u=w("defaultValue",r,e,t);return[n.sparseToDense(o,a,s,a.dtype===u.dtype?u:n.cast(u,a.dtype))]}case"TensorScatterUpdate":{let o=w("indices",r,e,t),s=w("values",r,e,t),a=w("tensor",r,e,t);return[n.tensorScatterUpdate(a,o,s)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var SN=(r,e,t,n=Ce)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:o,outputValues:s,emptyRowIndicator:a,reverseIndexMap:u}=n.sparse.sparseFillEmptyRows(w("indices",r,e,t),w("values",r,e,t),w("denseShape",r,e,t),w("defaultValue",r,e,t));return[o,s,a,u]}case"SparseReshape":{let{outputIndices:o,outputShape:s}=n.sparse.sparseReshape(w("inputIndices",r,e,t),w("inputShape",r,e,t),w("newShape",r,e,t));return[o,s]}case"SparseSegmentMean":return[n.sparse.sparseSegmentMean(w("data",r,e,t),w("indices",r,e,t),w("segmentIds",r,e,t))];case"SparseSegmentSum":return[n.sparse.sparseSegmentSum(w("data",r,e,t),w("indices",r,e,t),w("segmentIds",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var IN=(r,e,t,n=Ce)=>{switch(r.op){case"FFT":return[n.fft(w("x",r,e,t))];case"IFFT":return[n.ifft(w("x",r,e,t))];case"RFFT":return[n.rfft(w("x",r,e,t))];case"IRFFT":return[n.irfft(w("x",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var CN=(r,e,t,n=Ce)=>{switch(r.op){case"StaticRegexReplace":return[n.string.staticRegexReplace(w("input",r,e,t),w("pattern",r,e,t),w("rewrite",r,e,t),w("replaceGlobal",r,e,t))];case"StringNGrams":{let{nGrams:o,nGramsSplits:s}=n.string.stringNGrams(w("data",r,e,t),w("dataSplits",r,e,t),w("separator",r,e,t),w("nGramWidths",r,e,t),w("leftPad",r,e,t),w("rightPad",r,e,t),w("padWidth",r,e,t),w("preserveShortSequences",r,e,t));return[o,s]}case"StringSplit":{let{indices:o,values:s,shape:a}=n.string.stringSplit(w("input",r,e,t),w("delimiter",r,e,t),w("skipEmpty",r,e,t));return[o,s,a]}case"StringToHashBucketFast":return[n.string.stringToHashBucketFast(w("input",r,e,t),w("numBuckets",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};p();var NN=(r,e,t,n=Ce)=>{switch(r.op){case"Cast":return[n.cast(w("x",r,e,t),w("dtype",r,e,t))];case"ExpandDims":{let o=w("axis",r,e,t);return[n.expandDims(w("x",r,e,t),o)]}case"Squeeze":{let o=w("axis",r,e,t);return[n.squeeze(w("x",r,e,t),o)]}case"Reshape":return[n.reshape(w("x",r,e,t),w("shape",r,e,t))];case"EnsureShape":return[n.ensureShape(w("x",r,e,t),w("shape",r,e,t))];case"MirrorPad":return[n.mirrorPad(w("x",r,e,t),w("padding",r,e,t),w("mode",r,e,t))];case"PadV2":case"Pad":return[n.pad(w("x",r,e,t),w("padding",r,e,t),w("constantValue",r,e,t))];case"SpaceToBatchND":{let o=w("blockShape",r,e,t),s=w("paddings",r,e,t);return[n.spaceToBatchND(w("x",r,e,t),o,s)]}case"BatchToSpaceND":{let o=w("blockShape",r,e,t),s=w("crops",r,e,t);return[n.batchToSpaceND(w("x",r,e,t),o,s)]}case"DepthToSpace":{let o=w("blockSize",r,e,t),s=w("dataFormat",r,e,t).toUpperCase();return[n.depthToSpace(w("x",r,e,t),o,s)]}case"BroadcastTo":return[n.broadcastTo(w("x",r,e,t),w("shape",r,e,t))];case"BroadcastArgs":return[n.broadcastArgs(w("s0",r,e,t),w("s1",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function rb(r,e,t,n,o=le){let s=((a,u,l)=>{switch(a.category){case"arithmetic":return o(()=>eN(a,u,l));case"basic_math":return o(()=>tN(a,u,l));case"control":return iN(a,u,l);case"convolution":return o(()=>lN(a,u,l));case"creation":return o(()=>pN(a,u,l));case"dynamic":return cN(a,u,l);case"evaluation":return o(()=>mN(a,u,l));case"image":return o(()=>hN(a,u,l));case"graph":return o(()=>fN(a,u,l));case"logical":return o(()=>gN(a,u,l));case"matrices":return o(()=>xN(a,u,l));case"normalization":return o(()=>yN(a,u,l));case"ragged":return o(()=>bN(a,u,l));case"reduction":return o(()=>wN(a,u,l));case"slice_join":return o(()=>vN(a,u,l));case"sparse":return o(()=>SN(a,u,l));case"spectral":return o(()=>IN(a,u,l));case"string":return o(()=>CN(a,u,l));case"transformation":return o(()=>NN(a,u,l));case"hash_table":return dN(a,u,l,n);case"custom":let i=Sm(a.op);if(i&&i.customExecutor)return i.customExecutor(new Fm(a,u,l));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,e,t);return v.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}p();var hl=class{constructor(e={},t={},n={},o={},s){this.weightMap=e,this.tensorArrayMap=t,this.tensorListMap=n,this.functionMap=o,this.parseNodeNameCache=s,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(e,t){return{id:e,frameName:t,iterationId:0}}set currentContext(e){this.contexts!==e&&(this.contexts=e,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let e=[];for(let t=0;t<this.contexts.length-1;t++){let n=this.contexts.slice(0,this.contexts.length-t);e.push(this.contextIdforContexts(n))}e.push(""),this._currentContextIds=e}contextIdforContexts(e){return e?e.map(t=>t.id===0&&t.iterationId===0?"":`${t.frameName}-${t.iterationId}`).join("/"):""}enterFrame(e){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,e)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let e=Object.assign({},this.contexts[this.contexts.length-1]);e.iterationId+=1,e.id=this.lastId,this.contexts.splice(-1,1,e),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(e){return this.weightMap[e]}addTensorArray(e){this.tensorArrayMap[e.id]=e}getTensorArray(e){return this.tensorArrayMap[e]}addTensorList(e){this.tensorListMap[e.id]=e}getTensorList(e){return this.tensorListMap[e]}dispose(e){for(let t in this.tensorArrayMap)this.tensorArrayMap[t].clearAndClose(e);for(let t in this.tensorListMap)this.tensorListMap[t].clearAndClose(e)}};p();function nb(r,e,t,n){let o=new Set,s=[],a=null,u=null,l=new Set,i=new Set(Object.keys(r).map(f=>Mt(f)[0]));n=n||[];let c=new Set(n.map(f=>Mt(f.name)[0])),m=[...e];for(;m.length>0;){let f=m.pop();if((bo(f)||kW(f)||EW(f))&&a==null&&(a=f,u=a.children.map(d=>d.name).filter(d=>o.has(d))),o.add(f.name),t[f.name]==null&&!i.has(f.name)&&!c.has(f.name)){if(f.inputs.length===0){s.push(f.name);continue}f.inputs.forEach(d=>{l.has(d.name)||(l.add(d.name),m.push(d))})}}return{inputs:r,outputs:e,usedNodes:o,missingInputs:s,dynamicNode:a,syncInputs:u}}function TN(r,e){let{usedNodes:t,inputs:n}=e,o=Object.keys(n).map(x=>Mt(x)[0]).map(x=>r.nodes[x]),s=r.initNodes||[],a=x=>t.has(typeof x=="string"?x:x.name);function u(x){return[...new Map(x.map(b=>[b.name,b])).values()]}let l=u([...o,...r.weights,...s]).filter(a),i=u([...l,...Object.values(r.nodes)]).filter(a),c=new Map(i.map(x=>[x.name,x])),m={};for(let x of i){m[x.name]=m[x.name]||0;for(let b of x.children)a(b)||(m[b.name]=Number.POSITIVE_INFINITY),m[b.name]=(m[b.name]||0)+1}let f=Object.entries(m).filter(([,x])=>x===0).map(([x])=>x),d=[...f];for(;f.length>0;){let x=f.pop(),b=c.get(x);for(let I of b.children.filter(a))--m[I.name]===0&&(d.push(I.name),f.push(I.name))}let g=d.map(x=>c.get(x)),y=IW(g,l);return CW(y,l),y}function IW(r,e){let t=new Map(r.map(a=>[a.name,a])),n=e.map(a=>a.name),o=new Set(n);for(;n.length>0;){let a=n.pop(),u=t.get(a);for(let l of u.children)!t.has(l.name)||o.has(l.name)||(o.add(l.name),n.push(l.name))}return r.filter(a=>o.has(a.name))}var Yi=class extends Error{constructor(e){super(`NodesExecutionOrderError: ${e}`)}};function CW(r,e){let t=new Map(r.map((u,l)=>[u.name,l])),n=new Set(e.map(u=>u.name)),o=u=>n.has(typeof u=="string"?u:u.name),s=new Set(r.map(u=>u.name)),a=u=>s.has(typeof u=="string"?u:u.name);for(let u of r){for(let l of u.children.filter(a)){if(!t.has(l.name))throw new Yi(`Child ${l.name} of node ${u.name} is unreachable.`);if(t.get(u.name)>t.get(l.name))throw new Yi(`Node ${u.name} is scheduled to run after its child ${l.name}.`)}if(!o(u))for(let l of u.inputs){if(!t.has(l.name))throw new Yi(`Input ${l.name} of node ${u.name} is unreachable.`);if(t.get(l.name)>t.get(u.name))throw new Yi(`Node ${u.name} is scheduled to run before its input ${l.name}.`)}}}function _N(r){let e=new Map(r.map((u,l)=>[u.name,l])),t=Number.MAX_SAFE_INTEGER,n=r.map((u,l)=>bo(u)?t:l),o=u=>{let l=n[e.get(u.name)];return l??-1},s=r.map((u,l)=>u.children.map(o).reduce((i,c)=>Math.max(i,c),n[l])),a=new Map;for(let u=0;u<r.length;++u){let l=s[u];if(l===t)continue;let i=r[u],c=r[l];a.has(c.name)||a.set(c.name,[]),a.get(c.name).push(i)}return a}var NW=new Set(["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"]),TW=new Set(["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"]),_W=new Set(["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"]);function bo(r){return NW.has(r.op)}function kW(r){return TW.has(r.op)}function EW(r){return _W.has(r.op)}var gl=class r{get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(e){let t=Object.keys(e).map(n=>e[n].map(o=>o.id));this._weightIds=[].concat(...t),this._weightMap=e}set resourceManager(e){this._resourceManager=e}get inputs(){return this._inputs.map(e=>({name:e.name,shape:e.attrParams.shape?e.attrParams.shape.value:void 0,dtype:e.attrParams.dtype?e.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(e=>({name:e.name,shape:e.attrParams.shape?e.attrParams.shape.value:void 0,dtype:e.attrParams.dtype?e.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(e=>e.signatureKey||e.name)}get outputNodes(){return this._outputs.map(e=>{let t=e.signatureKey||e.name;return e.defaultOutput?`${t}:${e.defaultOutput}`:t})}get functions(){return Object.keys(this._functions).reduce((e,t)=>(e[t]=this._functions[t].signature,e),{})}constructor(e,t){this.graph=e,this.parent=t,this.compiledMap=new Map,this.parseNodeNameCache=new Map,this._weightMap={},this.SEPARATOR=",",this._functions={},this._functionExecutorMap={},this.keepIntermediateTensors=!1,this._outputs=e.outputs,this._inputs=e.inputs,this._initNodes=e.initNodes,this._signature=e.signature,this._functions=e.functions,e.functions!=null&&Object.keys(e.functions).forEach(n=>{this._functionExecutorMap[n]=new r(e.functions[n],this)})}getCompilationKey(e,t){let n=e.map(s=>s.name).sort(),o=t.map(s=>s.name).sort();return n.join(this.SEPARATOR)+"--"+o.join(this.SEPARATOR)}compile(e,t){let n=nb(e,t,this.weightMap,this._initNodes),{missingInputs:o,dynamicNode:s,syncInputs:a}=n;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(o.length>0){let i=t.map(m=>m.name),c=Object.keys(e);throw new Error(`Cannot compute the outputs [${i}] from the provided inputs [${c}]. Missing the following inputs: [${o}]`)}let u=TN(this.graph,n),l=_N(u);return{orderedNodes:u,nodeLiveUntilMap:l}}cloneAndKeepTensor(e){if(e==null)return null;let t=e.clone();return Wt(t),t}cloneTensorList(e){return e?e.map(n=>this.cloneAndKeepTensor(n)):null}cloneTensorMap(e){return Object.fromEntries(Object.entries(e).map(([t,n])=>[t,this.cloneTensorList(n)]))}execute(e,t){this.disposeIntermediateTensors(),e=this.mapInputs(e);let n=Object.keys(e).sort();this.checkInputs(e),this.checkInputShapeAndType(e),t=this.mapOutputs(t),this.checkOutputs(t);let o=n.map(f=>this.graph.nodes[Mt(f)[0]]),s=t.map(f=>Mt(f)[0]),a=new Set(s),u=s.map(f=>this.graph.nodes[f]);u.length===0&&(u=this._outputs);let l=this.getCompilationKey(o,u),i=this.compiledMap.get(l);i==null&&(i=this.compile(e,u),this.compiledMap.set(l,i));try{this.keepIntermediateTensors=R().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(f){this.keepIntermediateTensors=!1,console.warn(f.message)}let c={},m={};return le(()=>{let f=new hl(this.weightMap,c,m,this.functionExecutorMap,this.parseNodeNameCache),d=Object.assign({},this.weightMap);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap)),Object.keys(e).forEach(b=>{let[I,N]=Mt(b,f),k=[];k[N]=e[b],d[I]=k,this.keepIntermediateTensors&&(this.clonedTensorsMap[I]=this.cloneTensorList(k))});let g=this.getFrozenTensorIds(d),{orderedNodes:y,nodeLiveUntilMap:x}=i;for(let b of y){if(d[b.name])continue;let I=rb(b,d,f,this._resourceManager);if(v.isPromise(I))throw new Error(`The execution of the op '${b.op}' returned a promise. Please use model.executeAsync() instead.`);d[b.name]=I,this.keepIntermediateTensors&&(this.clonedTensorsMap[b.name]=this.cloneTensorList(I)),this.checkTensorForDisposalWithNodeLiveUntilInfo(b,d,f,g,a,x.get(b.name))}return this.parent==null&&f.dispose(g),t.map(b=>nt(b,d,f))})}getFrozenTensorIds(e){let t=[].concat.apply([],Object.keys(e).map(n=>e[n]).map(n=>n.map(o=>o.id)));return new Set(t)}checkTensorForDisposal(e,t,n,o,s,a,u){if(!(bo(t)||a.has(e))){for(let l of n[e])l!=null&&(u[l.id]=(u[l.id]||0)+t.children.length);for(let l of t.inputs){if(bo(l))continue;let i=Fy(l.name,n,o);if(i!=null)for(let c of i){if(!c||c.kept||s.has(c.id))continue;let m=u[c.id];m===1?(c.dispose(),delete u[c.id]):m!=null&&u[c.id]--}}}}checkTensorForDisposalWithNodeLiveUntilInfo(e,t,n,o,s,a){function u(l){return bo(l)||s.has(l.name)}if(!(bo(e)||a==null))for(let l of a){if(u(l))continue;let i=Fy(l.name,t,n);for(let c of i)!c||c.kept||o.has(c.id)||c.dispose()}}async executeAsync(e,t){return this._executeAsync(e,t)}disposeIntermediateTensors(){this.clonedTensorsMap&&(Object.values(this.clonedTensorsMap).forEach(e=>{for(let t of e)t&&!t.isDisposed&&t.dispose()}),this.clonedTensorsMap=null)}getIntermediateTensors(){return this.clonedTensorsMap}async _executeAsync(e,t,n=!1,o={},s={}){this.disposeIntermediateTensors(),n||(e=this.mapInputs(e),this.checkInputs(e),this.checkInputShapeAndType(e),t=this.mapOutputs(t),this.checkOutputs(t));try{this.keepIntermediateTensors=R().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(f){this.keepIntermediateTensors=!1,console.warn(f.message)}let a=new hl(this.weightMap,o,s,this.functionExecutorMap,this.parseNodeNameCache);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap));let u=await this.executeWithControlFlow(e,a,t,n),l=t.map(f=>nt(f,u,a)),i=l.map(f=>f.id),c=Object.keys(e).map(f=>e[f].id),m=new Set([...i,...c,...this.weightIds]);return Object.values(u).forEach(f=>{f.forEach(d=>{d&&!d.isDisposed&&!m.has(d.id)&&d.dispose()})}),this.parent==null&&a.dispose(m),l}async executeFunctionAsync(e,t,n){let o=e.reduce((s,a,u)=>(s[this.inputs[u].name]=a,s),{});return this._executeAsync(o,this.outputNodes,!0,t,n)}async executeWithControlFlow(e,t,n,o){let s=Object.keys(e),a=s.map(k=>this.graph.nodes[Mt(k)[0]]),u=n.map(k=>Mt(k)[0]),l=new Set(u),i=u.map(k=>this.graph.nodes[k]);i.length===0&&(i=this._outputs);let{usedNodes:c,missingInputs:m,dynamicNode:f,syncInputs:d}=nb(e,i,this.weightMap,this._initNodes),g=[...a,...this.graph.weights,...this._initNodes||[]].map(k=>({node:k,contexts:t.currentContext})),y=Object.assign({},this.weightMap);Object.keys(e).forEach(k=>{let[$,D]=Mt(k),O=[];O[D]=e[k],y[$]=O});let x={},b=this.getFrozenTensorIds(y),I={};for(;g.length>0;){let k=this.processStack(a,g,t,y,I,b,l,x,c);await Promise.all(k)}f==null&&!o&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let N=i.filter(k=>!bo(k)&&!nt(k.name,y,t)).map(k=>k.name);if(N.length>0){let k="";throw f!=null&&(k=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${d}]`),new Error(`Cannot compute the outputs [${N}] from the provided inputs [${s}]. Consider providing the following inputs: [${m}]. ${k}`)}return y}processStack(e,t,n,o,s,a,u,l,i){let c=[];for(;t.length>0;){let m=t.pop();n.currentContext=m.contexts;let f="";if(m.node.op==="Enter"&&w("isConstant",m.node,o,n)&&([f]=Or(m.node.name,n)),o[m.node.name]==null){let d=rb(m.node,o,n,this._resourceManager);f||([f]=Or(m.node.name,n));let g=n.currentContext;v.isPromise(d)?c.push(d.then(y=>(o[f]=y,this.keepIntermediateTensors&&(this.clonedTensorsMap[f]=this.cloneTensorList(y)),n.currentContext=g,this.checkTensorForDisposal(f,m.node,o,n,a,u,l),this.processChildNodes(m.node,t,n,o,s,i),y))):(o[f]=d,this.keepIntermediateTensors&&(this.clonedTensorsMap[f]=this.cloneTensorList(d)),this.checkTensorForDisposal(f,m.node,o,n,a,u,l),this.processChildNodes(m.node,t,n,o,s,i))}else this.processChildNodes(m.node,t,n,o,s,i)}return c}processChildNodes(e,t,n,o,s,a){e.children.forEach(u=>{let[l]=Or(u.name,n);s[l]||!a.has(u.name)||(u.op==="Merge"?u.inputNames.some(i=>!!nt(i,o,n))&&(s[l]=!0,t.push({contexts:n.currentContext,node:u})):u.inputNames.every(i=>!!nt(i,o,n))&&(s[l]=!0,t.push({contexts:n.currentContext,node:u})))})}dispose(){Object.keys(this.weightMap).forEach(e=>this.weightMap[e].forEach(t=>t.dispose()))}checkInputShapeAndType(e){Object.keys(e).forEach(t=>{let n=e[t],[o]=Mt(t),s=this.graph.nodes[o];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,u=a.length===n.shape.length&&n.shape.every((l,i)=>a[i]===-1||a[i]===l);v.assert(u,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${n.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&v.assert(n.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${n.dtype}`)})}mapInputs(e){var t,n;let o={};for(let s in e){let a=(n=(t=this._signature)===null||t===void 0?void 0:t.inputs)===null||n===void 0?void 0:n[s];a!=null?o[a.name]=e[s]:o[s]=e[s]}return o}checkInputs(e){let t=Object.keys(e).filter(n=>{let[o]=Mt(n);return this.graph.nodes[o]==null});if(t.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${t}] that are not part of graph`)}mapOutputs(e){return e.map(t=>{var n,o;let s=(o=(n=this._signature)===null||n===void 0?void 0:n.outputs)===null||o===void 0?void 0:o[t];return s!=null?s.name:t},{})}checkOutputs(e){e.forEach(t=>{let[n]=Mt(t);if(!this.graph.nodes[n])throw new Error(`The output '${t}' is not found in the graph`)})}};p();var Lm=class{constructor(e={},t={}){this.hashTableNameToHandle=e,this.hashTableMap=t}addHashTable(e,t){this.hashTableNameToHandle[e]=t.handle,this.hashTableMap[t.id]=t}getHashTableHandleByName(e){return this.hashTableNameToHandle[e]}getHashTableById(e){return this.hashTableMap[e]}dispose(){for(let e in this.hashTableMap)this.hashTableMap[e].clearAndClose(),delete this.hashTableMap[e];for(let e in this.hashTableNameToHandle)this.hashTableNameToHandle[e].dispose(),delete this.hashTableNameToHandle[e]}};var $W="?tfjs-format=file",AW="model.json",Bm=class{get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}constructor(e,t={},n=ml){this.modelUrl=e,this.loadOptions=t,this.version="n/a",this.io=n,t==null&&(this.loadOptions={}),this.resourceManager=new Lm}findIOHandler(){let e=this.modelUrl;if(e.load!=null)this.handler=e;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(e,this.loadOptions);else{let t=this.io.getLoadHandlers(e,this.loadOptions);if(t.length===0)t.push(this.io.browserHTTPRequest(e,this.loadOptions));else if(t.length>1)throw new Error(`Found more than one (${t.length}) load handlers for URL '${[e]}'`);this.handler=t[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let e=this.handler.load();return v.isPromise(e)?e.then(t=>t.getWeightStream==null?this.loadSync(t):this.loadStreaming(t)):this.loadSync(e)}loadSync(e){let t=this.io.decodeWeights(e.weightData,e.weightSpecs);return this.loadWithWeightMap(e,t)}async loadStreaming(e){if(e.getWeightStream==null)throw new Error("Model artifacts missing streamWeights function");let t=await uc(e.getWeightStream(),e.weightSpecs);return this.loadWithWeightMap(e,t)}loadWithWeightMap(e,t){this.artifacts=e;let n=this.artifacts.modelTopology,o=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(o=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}if(this.signature=o,this.version=`${n.versions.producer}.${n.versions.minConsumer}`,this.executor=new gl(dl.Instance.transformGraph(n,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(t),this.executor.resourceManager=this.resourceManager,e.modelInitializer!=null&&e.modelInitializer.node!=null){let s=dl.Instance.transformGraph(e.modelInitializer);this.initializer=new gl(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializerSignature=e.initializerSignature}return!0}async save(e,t){if(typeof e=="string"){let n=this.io.getSaveHandlers(e);if(n.length===0)throw new Error(`Cannot find any save handlers for URL '${e}'`);if(n.length>1)throw new Error(`Found more than one (${n.length}) save handlers for URL '${e}'`);e=n[0]}if(e.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return e.save(this.artifacts)}addStructuredOutputNames(e){if(this.structuredOutputKeys){let t=e instanceof Pe?[e]:e,n={};return t.forEach((o,s)=>n[this.structuredOutputKeys[s]]=o),n}return e}predict(e,t){let n=this.execute(e,this.outputNodes);return this.addStructuredOutputNames(n)}async predictAsync(e,t){let n=await this.executeAsync(e,this.outputNodes);return this.addStructuredOutputNames(n)}normalizeInputs(e){var t;if(!(e instanceof Pe)&&!Array.isArray(e)){let s=(t=this.signature)===null||t===void 0?void 0:t.inputs;if(s!=null)for(let a in s){let u=s[a];u.resourceId!=null&&(e[a]=this.resourceIdToCapturedInput[u.resourceId])}return e}e=Array.isArray(e)?e:[e];let n=Object.keys(this.resourceIdToCapturedInput).length;if(e.length+n!==this.inputNodes.length)throw new Error(`Input tensor count mismatch, the graph model has ${this.inputNodes.length-n} non-resource placeholders, while there are ${e.length} input tensors provided.`);let o=0;return this.inputNodes.reduce((s,a)=>{var u,l,i;let c=(i=(l=(u=this.signature)===null||u===void 0?void 0:u.inputs)===null||l===void 0?void 0:l[a])===null||i===void 0?void 0:i.resourceId;return c!=null?s[a]=this.resourceIdToCapturedInput[c]:s[a]=e[o++],s},{})}normalizeOutputs(e){return e=e||this.outputNodes,Array.isArray(e)?e:[e]}executeInitializerGraph(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.execute({},[]):this.initializer.execute({},Object.keys(this.initializerSignature.outputs))}async executeInitializerGraphAsync(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.executeAsync({},[]):this.initializer.executeAsync({},Object.keys(this.initializerSignature.outputs))}setResourceIdToCapturedInput(e){if(this.resourceIdToCapturedInput={},this.initializerSignature){let t=this.initializerSignature.outputs,n=Object.keys(t);for(let o=0;o<n.length;o++){let s=n[o],a=t[s];this.resourceIdToCapturedInput[a.resourceId]=e[o]}}}execute(e,t){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(this.executeInitializerGraph()),e=this.normalizeInputs(e),t=this.normalizeOutputs(t);let n=this.executor.execute(e,t);return n.length>1?n:n[0]}async executeAsync(e,t){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(await this.executeInitializerGraphAsync()),e=this.normalizeInputs(e),t=this.normalizeOutputs(t);let n=await this.executor.executeAsync(e,t);return n.length>1?n:n[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(e){return Object.keys(e).reduce((t,n)=>(t[n]=[e[n]],t),{})}dispose(){this.executor.dispose(),this.initializer&&(this.initializer.dispose(),this.resourceIdToCapturedInput&&Je(this.resourceIdToCapturedInput)),this.resourceManager.dispose()}};async function ob(r,e={},t=ml){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");e==null&&(e={}),e.fromTFHub&&typeof r=="string"&&(r=RW(r));let n=new Bm(r,e,t);return await n.load(),n}function RW(r){return r.endsWith("/")||(r=r+"/"),`${r}${AW}${$W}`}p();p();p();p();p();p();p();var Ys={},Vm={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function kN(r,e){Ys[r]=e}function ar(r,e){if(!(r in Ys)||e!=null){let n=FW(r,e);if(n!==null)Ys[r]=n;else return console.log("Could not get context for WebGL version",r),null}let t=Ys[r];return t==null||t.isContextLost()?(delete Ys[r],ar(r)):(t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.BLEND),t.disable(t.DITHER),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SAMPLE_COVERAGE),t.enable(t.SCISSOR_TEST),t.enable(t.CULL_FACE),t.cullFace(t.BACK),Ys[r])}function DW(r){if(!R().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function FW(r,e){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let t=e??DW(r);return t.addEventListener("webglcontextlost",n=>{n.preventDefault(),delete Ys[r]},!1),R().getBool("SOFTWARE_WEBGL_ENABLED")&&(Vm.failIfMajorPerformanceCaveat=!1),r===1?t.getContext("webgl",Vm)||t.getContext("experimental-webgl",Vm):t.getContext("webgl2",Vm)}p();var wo;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(wo||(wo={}));var Ct;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(Ct||(Ct={}));var yt;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(yt||(yt={}));function Qs(r,e){return[e,r]}function EN(r,e){return r*e}function xl(r){let e=v.sizeFromShape(r),t=Math.ceil(e/4);return v.sizeToSquarishShape(t)}function Jr(r,e){return[Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(r/2))]}function $N(r,e){let[t,n]=Jr(r,e);return t*n*4}function yl(r,e){let t=r,n,o,s,a,u,l,i,c,m,f;return R().getNumber("WEBGL_VERSION")===2?(n=t.R32F,o=t.R16F,s=t.RGBA16F,a=t.RGBA32F,u=t.RED,i=4,c=1,m=t.HALF_FLOAT,f=t.FLOAT,l=t.RGBA8):(n=r.RGBA,o=r.RGBA,s=r.RGBA,a=t.RGBA,u=r.RGBA,i=4,c=4,m=e!=null?e.HALF_FLOAT_OES:null,f=r.FLOAT,l=r.RGBA),{internalFormatFloat:n,internalFormatHalfFloat:o,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:u,downloadTextureFormat:l,downloadUnpackNumChannels:i,defaultNumChannels:c,textureTypeHalfFloat:m,textureTypeFloat:f}}function j(r,e){let t=e();return R().getBool("DEBUG")&&OW(r),t}function OW(r){let e=r.getError();if(e!==r.NO_ERROR)throw new Error("WebGL Error: "+LW(r,e))}var PW=596e-10,MW=65504;function AN(r){return!!(R().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||PW<Math.abs(r)&&Math.abs(r)<MW)}function LW(r,e){switch(e){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${e}`}}function bl(r,e){return Sn(r,()=>r.getExtension(e),'Extension "'+e+'" not supported on this browser.')}function RN(r,e){let t=Sn(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(j(r,()=>r.shaderSource(t,e)),j(r,()=>r.compileShader(t)),r.getShaderParameter(t,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(t)),new Error("Failed to compile vertex shader.");return t}function DN(r,e){let t=Sn(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(j(r,()=>r.shaderSource(t,e)),j(r,()=>r.compileShader(t)),R().get("ENGINE_COMPILE_ONLY"))return t;if(r.getShaderParameter(t,r.COMPILE_STATUS)===!1)throw lb(e,r.getShaderInfoLog(t)),new Error("Failed to compile fragment shader.");return t}var BW=/ERROR: [0-9]+:([0-9]+):/g;function lb(r,e){let t=BW.exec(e);if(t==null){console.log(`Couldn't parse line number in error: ${e}`),console.log(r);return}let n=+t[1],o=r.split(`
`),s=o.length.toString().length+2,a=o.map((m,f)=>v.rightPad((f+1).toString(),s)+m),u=0;for(let m=0;m<a.length;m++)u=Math.max(a[m].length,u);let l=a.slice(0,n-1),i=a.slice(n-1,n),c=a.slice(n);console.log(l.join(`
`)),console.log(e.split(`
`)[0]),console.log(`%c ${v.rightPad(i[0],u)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(c.join(`
`))}function FN(r){return Sn(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function ON(r,e){if(j(r,()=>r.linkProgram(e)),!R().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(e,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(e)),new Error("Failed to link vertex and fragment shaders.")}function Wm(r,e){if(j(r,()=>r.validateProgram(e)),r.getProgramParameter(e,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(e)),new Error("Shader program validation failed.")}function PN(r,e){let t=Sn(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return j(r,()=>r.bindBuffer(r.ARRAY_BUFFER,t)),j(r,()=>r.bufferData(r.ARRAY_BUFFER,e,r.STATIC_DRAW)),t}function MN(r,e){let t=Sn(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return j(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t)),j(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,e,r.STATIC_DRAW)),t}function LN(r){return Sn(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function BN(r,e){let t=R().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||e<=0){let n=`[${r}x${e}]`;throw new Error("Requested texture size "+n+" is invalid.")}if(r>t||e>t){let n=`[${r}x${e}]`,o=`[${t}x${t}]`;throw new Error("Requested texture size "+n+" greater than WebGL maximum on this browser / GPU "+o+".")}}function VN(r){return Sn(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function pb(r,e,t,n,o,s,a){let u=r.getAttribLocation(e,t);return u===-1?!1:(j(r,()=>r.bindBuffer(r.ARRAY_BUFFER,n)),j(r,()=>r.vertexAttribPointer(u,o,r.FLOAT,!1,s,a)),j(r,()=>r.enableVertexAttribArray(u)),!0)}function VW(r,e,t){WW(r,t),j(r,()=>r.activeTexture(r.TEXTURE0+t)),j(r,()=>r.bindTexture(r.TEXTURE_2D,e))}function UN(r,e,t){return Sn(r,()=>r.getUniformLocation(e,t),'uniform "'+t+'" not present in program.')}function WN(r,e,t){return r.getUniformLocation(e,t)}function GN(r,e,t,n){j(r,()=>VW(r,e,n)),j(r,()=>r.uniform1i(t,n))}function Gm(r,e,t){j(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),j(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0))}function cb(r,e){j(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),j(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function wl(r){let e=r.checkFramebufferStatus(r.FRAMEBUFFER);if(e!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+UW(r,e))}function UW(r,e){switch(e){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${e}`}}function Sn(r,e,t){let n=j(r,()=>e());if(n==null)throw new Error(t);return n}function WW(r,e){let t=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,n=e+r.TEXTURE0;if(n<r.TEXTURE0||n>t){let o=`[gl.TEXTURE0, gl.TEXTURE${t}]`;throw new Error(`textureUnit must be in ${o}.`)}}function vo(r,e=2){return v.sizeFromShape(r.slice(0,r.length-e))}function So(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function vl(r){let e=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(e=[vo(r),...So(r)]),e}function zN(r,e=!1){let t=R().getNumber("WEBGL_MAX_TEXTURE_SIZE"),n=R().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");n===1/0&&R().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(n=t/2),e&&(t=t*2,n=n*2,r=r.map((u,l)=>l>=r.length-2?v.nearestLargerEven(r[l]):r[l]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=v.squeezeShape(r).newShape);let o=v.sizeFromShape(r),s=null;r.length<=1&&o<=t?s=[1,o]:r.length===2&&r[0]<=t&&r[1]<=t?s=r:r.length===3&&r[0]*r[1]<=t&&r[2]<=t?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=t&&r[1]*r[2]<=t?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=t&&r[3]<=t?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=t&&r[1]*r[2]*r[3]<=t&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>n&&Math.min(...s)<=(e?2:1)&&Math.min(...s)>0;if(s==null||a)if(e){let u=vo(r),l=2,i=2;r.length&&([l,i]=So(r)),o=u*(l/2)*(i/2),s=v.sizeToSquarishShape(o).map(c=>c*2)}else s=v.sizeToSquarishShape(o);return s}function Um(r){return r%2===0}function Zs(r,e){if(r=r.slice(-2),e=e.slice(-2),v.arraysEqual(r,e)||!r.length||!e.length||r[0]===0||r[1]===0||e[0]===0||e[1]===0)return!0;if(r.length!==e.length){let t=r[r.length-1],n=e[e.length-1];if(t===n||Um(t)&&Um(n)&&(r[0]===1||e[0]===1))return!0}return r[1]===e[1]&&Um(r[0])&&Um(e[0])}var ab,ib;function HN(r){if(ab==null){let e=ar(r);ab=e.getParameter(e.MAX_TEXTURE_SIZE)}return ab}function qN(r){if(ib==null){let e=ar(r);ib=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,ib)}function KN(r){if(r===0)return 0;let e,t=ar(r);return yr(t,"EXT_disjoint_timer_query_webgl2")&&r===2?e=2:yr(t,"EXT_disjoint_timer_query")?e=1:e=0,e}function yr(r,e){return r.getExtension(e)!=null}function mb(r){try{if(ar(r)!=null)return!0}catch(e){return console.log("Error when getting WebGL context: ",e),!1}return!1}function jN(r){if(r===0)return!1;let e=ar(r);if(r===1){if(!yr(e,"OES_texture_float"))return!1}else if(!yr(e,"EXT_color_buffer_float"))return!1;return ub(e)}function XN(r){if(r===0)return!1;let e=ar(r);if(r===1){if(!yr(e,"OES_texture_float")||!yr(e,"WEBGL_color_buffer_float"))return!1}else{if(yr(e,"EXT_color_buffer_float"))return ub(e);let n="EXT_color_buffer_half_float";if(yr(e,n)){let o=e.getExtension(n);return GW(e,o)}return!1}return ub(e)}function ub(r){let e=yl(r),t=r.createTexture();r.bindTexture(r.TEXTURE_2D,t),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatFloat,1,1,0,e.textureFormatFloat,e.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(t),r.deleteFramebuffer(s),a}function GW(r,e){let t=yl(r,e),n=r.createTexture();r.bindTexture(r.TEXTURE_2D,n),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatHalfFloat,1,1,0,t.textureFormatFloat,t.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,n,0);let u=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(n),r.deleteFramebuffer(a),u}function YN(r){return r!==2?!1:ar(r).fenceSync!=null}function en(r,e){Array.isArray(r)||(r=[r]),r.forEach(t=>{t!=null&&v.assert(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the WebGL backend.`)})}var te=R();te.registerFlag("HAS_WEBGL",()=>te.getNumber("WEBGL_VERSION")>0);te.registerFlag("WEBGL_VERSION",()=>mb(2)?2:mb(1)?1:0);te.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);te.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>te.get("WEBGL_VERSION")===2);te.registerFlag("WEBGL_CPU_FORWARD",()=>!0);te.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);te.registerFlag("WEBGL_PACK",()=>te.getBool("HAS_WEBGL"));te.registerFlag("WEBGL_PACK_NORMALIZATION",()=>te.getBool("WEBGL_PACK"));te.registerFlag("WEBGL_PACK_CLIP",()=>te.getBool("WEBGL_PACK"));te.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>te.getBool("WEBGL_PACK"));te.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>te.getBool("WEBGL_PACK"));te.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>te.getBool("WEBGL_PACK"));te.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>te.getBool("WEBGL_PACK"));te.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>te.getBool("WEBGL_PACK"));te.registerFlag("WEBGL_PACK_REDUCE",()=>te.getBool("WEBGL_PACK"));te.registerFlag("WEBGL_LAZILY_UNPACK",()=>te.getBool("WEBGL_PACK"));te.registerFlag("WEBGL_CONV_IM2COL",()=>te.getBool("WEBGL_PACK"));te.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>te.getBool("WEBGL_PACK"));te.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>HN(te.getNumber("WEBGL_VERSION")));te.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>qN(te.getNumber("WEBGL_VERSION")));te.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=te.getNumber("WEBGL_VERSION");return r===0?0:KN(r)});te.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>te.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!oo.isMobile());te.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>jN(te.getNumber("WEBGL_VERSION")));te.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>te.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:te.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));te.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>XN(te.getNumber("WEBGL_VERSION")));te.registerFlag("WEBGL_FENCE_API_ENABLED",()=>YN(te.getNumber("WEBGL_VERSION")));te.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>te.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);te.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});te.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>oo.isMobile()?1:-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});te.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);te.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);te.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);te.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);te.registerFlag("WEBGL_EXP_CONV",()=>!1);te.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>te.getBool("IS_TEST"));te.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);te.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);te.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);te.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);p();p();function We(){let r,e,t,n,o,s,a,u,l,i;return R().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",e="in",t="out",n="in",o="texture",s="outputColor",a="out vec4 outputColor;",u=R().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",l="",i=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",e="attribute",t="varying",n="varying",o="texture2D",s="gl_FragColor",a="",u=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,l=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,i=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:e,varyingVs:t,varyingFs:n,texture2D:o,output:s,defineOutput:a,defineSpecialNaN:u,defineSpecialInf:l,defineRound:i}}p();p();p();function Mr(r,e,t="index"){let n=v.computeStrides(e);return n.map((o,s)=>{let a=`int ${r[s]} = ${t} / ${o}`,u=s===n.length-1?`int ${r[s+1]} = ${t} - ${r[s]} * ${o}`:`index -= ${r[s]} * ${o}`;return`${a}; ${u};`}).join("")}function Js(r,e,t="index"){let n=v.computeStrides(e);return n.map((o,s)=>{let a=`int ${r[s]} = ${t} / outShapeStrides[${s}]`,u=s===n.length-1?`int ${r[s+1]} = ${t} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${u};`}).join("")}function zW(r,e){let t=r.length,n=r.map(s=>`${e}[${s}]`),o=new Array(t-1);o[t-2]=n[t-1];for(let s=t-3;s>=0;--s)o[s]=`(${o[s+1]} * ${n[s+1]})`;return o}function QN(r,e,t="index"){let n=r.map((s,a)=>a),o=zW(n,e);return o.map((s,a)=>{let u=`int ${r[a]} = ${t} / ${o[a]}`,l=a===o.length-1?`int ${r[a+1]} = ${t} - ${r[a]} * ${o[a]}`:`index -= ${r[a]} * ${o[a]}`;return`${u}; ${l};`}).join("")}function Qi(r){let e=v.computeStrides(r).map(t=>t.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${e[0]} + coords.y * ${e[1]} + coords.z;
  }
`}function Zi(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var Hm=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:ZN}=_;function JN(r,e,t){let n=[];if(r.forEach(d=>{let g=v.sizeFromShape(d.shapeInfo.logicalShape);if(d.shapeInfo.isUniform?n.push(`uniform float ${d.name}${g>1?`[${g}]`:""};`):(n.push(`uniform sampler2D ${d.name};`),n.push(`uniform int offset${d.name};`)),t.enableShapeUniforms){let{uniformShape:y}=qm(t.packedInputs,d.shapeInfo.logicalShape,d.shapeInfo.texShape);switch(y.length){case 1:n.push(`uniform int ${d.name}Shape;`);break;case 2:n.push(`uniform ivec2 ${d.name}Shape;`);break;case 3:n.push(`uniform ivec3 ${d.name}Shape;`);break;case 4:n.push(`uniform ivec4 ${d.name}Shape;`);break;default:break}n.push(`uniform ivec2 ${d.name}TexShape;`)}}),t.enableShapeUniforms){switch(e.logicalShape.length){case 1:n.push("uniform int outShape;");break;case 2:n.push("uniform ivec2 outShape;"),n.push("uniform int outShapeStrides;");break;case 3:n.push("uniform ivec3 outShape;"),n.push("uniform ivec2 outShapeStrides;");break;case 4:n.push("uniform ivec4 outShape;"),n.push("uniform ivec3 outShapeStrides;");break;default:break}n.push("uniform ivec2 outTexShape;")}t.customUniforms&&t.customUniforms.forEach(d=>{n.push(`uniform ${d.type} ${d.name}${d.arrayIndex?`[${d.arrayIndex}]`:""};`)});let o=n.join(`
`),s=r.map(d=>HW(d,e,t.packedInputs,t.enableShapeUniforms)).join(`
`),a=e.texShape,u=We(),l=jW(u),i,c,m=QW(u);return e.isPacked?(i=qW(e.logicalShape,a,t.enableShapeUniforms),c=YW(u)):(i=KW(e.logicalShape,a,t.enableShapeUniforms),c=XW(u)),t.packedInputs&&(m+=tG),[m,l,c,o,i,s,t.userCode].join(`
`)}function eu(r,e=!1){let t=r.shapeInfo.logicalShape;switch(t.length){case 0:return fG(r,e);case 1:return hG(r,e);case 2:return xG(r,e);case 3:return bG(r,e);case 4:return vG(r,e);case 5:return SG(r);case 6:return IG(r);default:throw new Error(`${t.length}-D input sampling is not yet supported`)}}function eT(r,e){switch(r.shapeInfo.logicalShape.length){case 0:return mG(r);case 1:return dG(r,e);case 2:return gG(r,e);case 3:return yG(r,e);default:return wG(r,e)}}function HW(r,e,t=!1,n){let o="";t?o+=eT(r,n):o+=eu(r,n);let s=r.shapeInfo.logicalShape,a=e.logicalShape;return s.length<=a.length&&(t?o+=CG(r,e):o+=NG(r,e)),o}function qW(r,e,t){switch(r.length){case 0:return tT();case 1:return rG(r,e,t);case 2:return pG(r,e,t);case 3:return oG(r,e,t);default:return aG(r,e,t)}}function KW(r,e,t){switch(r.length){case 0:return tT();case 1:return nG(r,e,t);case 2:return cG(r,e,t);case 3:return sG(r,e,t);case 4:return iG(r,e,t);case 5:return uG(r,e);case 6:return lG(r,e);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function jW(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function XW(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function YW(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function QW(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${ZW}
    ${JW}
    ${eG}
  `}var ZW=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,JW=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,eG=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,tG=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function tT(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function rG(r,e,t){let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];return n[0]===1?t?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${n[1]}.0);
      }
    `:n[1]===1?t?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${n[0]}.0);
      }
    `:t?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      return 2 * (resTexRC.x * ${n[1]} + resTexRC.y);
    }
  `}function nG(r,e,t){return e[0]===1?t?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${e[1]}.0);
      }
    `:e[1]===1?t?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${e[0]}.0);
      }
    `:t?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      return resTexRC.x * ${e[1]} + resTexRC.y;
    }
  `}function oG(r,e,t){if(t)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)],o=Math.ceil(r[2]/2),s=o*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      int index = resTexRC.x * ${n[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec3(b, r, c);
    }
  `}function sG(r,e,t){if(t)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${Js(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let n=Mr(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${n}
      return ivec3(r, c, d);
    }
  `}function aG(r,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)],o=Math.ceil(r[r.length-1]/2),s=o*Math.ceil(r[r.length-2]/2),a=s,u="",l="b, r, c";for(let i=2;i<r.length-1;i++)a*=r[r.length-i-1],u=`
      int b${i} = index / ${a};
      index -= b${i} * ${a};
    `+u,l=`b${i}, `+l;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));
      int index = resTexRC.x * ${n[1]} + resTexRC.y;

      ${u}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec${r.length}(${l});
    }
  `}function iG(r,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${Js(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let n=Mr(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${n}
      return ivec4(r, c, d, d2);
    }
  `}function uG(r,e){let t=Mr(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${e[0]},
                             ${e[1]}));

      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function lG(r,e){let t=Mr(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function pG(r,e,t){let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];if(v.arraysEqual(r,e))return t?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${n[0]}, ${n[1]}));
      }
    `;let o=Math.ceil(r[1]/2);return t?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${n[0]}, ${n[1]}));

      int index = resTexRC.x * ${n[1]} + resTexRC.y;
      int r = 2 * (index / ${o});
      int c = imod(index, ${o}) * 2;

      return ivec2(r, c);
    }
  `}function cG(r,e,t){return v.arraysEqual(r,e)?t?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${e[0]}, ${e[1]}));
      }
    `:r[1]===1?t?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${e[0]}, ${e[1]}));
        int index = resTexRC.x * ${e[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?t?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${e[0]}, ${e[1]}));
        int index = resTexRC.x * ${e[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:t?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function ea(r){return`offset${r}`}function mG(r){let e=r.name,t="get"+e.charAt(0).toUpperCase()+e.slice(1),n=We();return`
    vec4 ${t}() {
      return ${n.texture2D}(${e}, halfCR);
    }
  `}function fG(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1);if(r.shapeInfo.isUniform)return`float ${n}() {return ${t};}`;let[o,s]=r.shapeInfo.texShape;if(o===1&&s===1)return`
      float ${n}() {
        return sampleTexture(${t}, halfCR);
      }
    `;let a=ea(t);if(e)return`
    float ${n}() {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], ${a});
      return sampleTexture(${t}, uv);
    }
  `;let[u,l]=r.shapeInfo.texShape;return`
    float ${n}() {
      vec2 uv = uvFromFlat(${u}, ${l}, ${a});
      return sampleTexture(${t}, uv);
    }
  `}function dG(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=r.shapeInfo.texShape,s=We();if(e)return`
    vec4 ${n}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${t}TexShape[0]) / 2.0), ceil(float(${t}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${t}, uv);
    }
  `;let a=[Math.ceil(o[0]/2),Math.ceil(o[1]/2)];return`
    vec4 ${n}(int index) {
      vec2 uv = packedUVfrom1D(
        ${a[0]}, ${a[1]}, index);
      return ${s.texture2D}(${t}, uv);
    }
  `}function hG(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1);if(r.shapeInfo.isUniform)return`
      float ${n}(int index) {
        ${tu(r)}
      }
    `;let o=r.shapeInfo.texShape,s=o[0],a=o[1];if(a===1&&s===1)return`
      float ${n}(int index) {
        return sampleTexture(${t}, halfCR);
      }
    `;let u=ea(t);return a===1?e?`
      float ${n}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${u}) + 0.5) / float(${t}TexShape[0]));
        return sampleTexture(${t}, uv);
      }
    `:`
      float ${n}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${u}) + 0.5) / ${s}.0);
        return sampleTexture(${t}, uv);
      }
    `:s===1?e?`
      float ${n}(int index) {
        vec2 uv = vec2((float(index + ${u}) + 0.5) / float(${t}TexShape[1]), 0.5);
        return sampleTexture(${t}, uv);
      }
    `:`
      float ${n}(int index) {
        vec2 uv = vec2((float(index + ${u}) + 0.5) / ${a}.0, 0.5);
        return sampleTexture(${t}, uv);
      }
    `:e?`
    float ${n}(int index) {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], index + ${u});
      return sampleTexture(${t}, uv);
    }
  `:`
    float ${n}(int index) {
      vec2 uv = uvFromFlat(${s}, ${a}, index + ${u});
      return sampleTexture(${t}, uv);
    }
  `}function gG(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape,a=s[0],u=s[1],l=We();if(s!=null&&v.arraysEqual(t,s))return e?`
      vec4 ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);

        return ${l.texture2D}(${n}, uv);
      }
    `:`
      vec4 ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${u}.0, ${a}.0);

        return ${l.texture2D}(${n}, uv);
      }
    `;if(e)return`
    vec4 ${o}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${n}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${l.texture2D}(${n}, uv);
    }
  `;let i=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],c=Math.ceil(t[1]/2);return`
    vec4 ${o}(int row, int col) {
      vec2 uv = packedUVfrom2D(${c}, ${i[0]}, ${i[1]}, row, col);
      return ${l.texture2D}(${n}, uv);
    }
  `}function xG(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape;if(s!=null&&v.arraysEqual(t,s)){if(e)return`
      float ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `;let f=s[0],d=s[1];return`
    float ${o}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${d}.0, ${f}.0);
      return sampleTexture(${n}, uv);
    }
  `}let{newShape:a,keptDims:u}=v.squeezeShape(t),l=a;if(l.length<t.length){let f=ru(r,l),d=["row","col"];return`
      ${eu(f,e)}
      float ${o}(int row, int col) {
        return ${o}(${nu(d,u)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${t[1]}, 1)));
        ${tu(r)}
      }
    `;let i=s[0],c=s[1],m=ea(n);return c===1?e?`
      float ${o}(int row, int col) {
        float index = dot(vec3(row, col, ${m}), vec3(${n}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${n}TexShape[0]));
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col) {
      float index = dot(vec3(row, col, ${m}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${i}.0);
      return sampleTexture(${n}, uv);
    }
  `:i===1?e?`
      float ${o}(int row, int col) {
        float index = dot(vec3(row, col, ${m}), vec3(${n}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${n}TexShape[1]), 0.5);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col) {
      float index = dot(vec3(row, col, ${m}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${c}.0, 0.5);
      return sampleTexture(${n}, uv);
    }
  `:e?`
      float ${o}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${n}Shape[1] + col + ${m};
        vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index);
        return sampleTexture(${n}, uv);
      }
    `:`
  float ${o}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${t[1]} + col + ${m};
    vec2 uv = uvFromFlat(${i}, ${c}, index);
    return sampleTexture(${n}, uv);
  }
`}function yG(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(t[0]===1){let f=t.slice(1),d=[1,2],g=ru(r,f),y=["b","row","col"];return`
        ${eT(g,e)}
        vec4 ${o}(int b, int row, int col) {
          return ${o}(${nu(y,d)});
        }
      `}let u=We();if(e)return`
    vec4 ${o}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${n}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${n}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${u.texture2D}(${n}, uv);
    }
  `;let l=a[0],i=a[1],c=Math.ceil(t[2]/2),m=c*Math.ceil(t[1]/2);return`
    vec4 ${o}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${l}, ${i}, ${m}, ${c}, b, row, col);
      return ${u.texture2D}(${n}, uv);
    }
  `}function bG(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=t[1]*t[2],a=t[2],{newShape:u,keptDims:l}=v.squeezeShape(t),i=u;if(i.length<t.length){let y=ru(r,i),x=["row","col","depth"];return`
        ${eu(y,e)}
        float ${o}(int row, int col, int depth) {
          return ${o}(${nu(x,l)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${tu(r)}
      }
    `;let c=r.shapeInfo.texShape,m=c[0],f=c[1],d=r.shapeInfo.flatOffset;if(f===s&&d==null)return e?`
      float ${o}(int row, int col, int depth) {
        int stride1 = ${n}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
        float ${o}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${a}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${f}.0, ${m}.0);
          return sampleTexture(${n}, uv);
        }
      `;if(f===a&&d==null)return e?`
      float ${o}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${n}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${t[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${n}, uv);
    }
  `;let g=ea(n);return e?`
    float ${o}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${n}Shape[1] * ${n}Shape[2];
      int stride1 = ${n}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${g};
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index);
      return sampleTexture(${n}, uv);
    }
    `:`
      float ${o}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${g};
        vec2 uv = uvFromFlat(${m}, ${f}, index);
        return sampleTexture(${n}, uv);
      }
  `}function wG(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=We();if(e)return`
    vec4 ${n}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${t}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${t}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${t}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${t}TexShape[0]) / 2.0), ceil(float(${t}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${o.texture2D}(${t}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,a=s.length,u=r.shapeInfo.texShape,l=[Math.ceil(u[0]/2),Math.ceil(u[1]/2)],i=l[0],c=l[1],m=Math.ceil(s[a-1]/2),f=m*Math.ceil(s[a-2]/2),d="int b, int row, int col",g=`b * ${f} + (row / 2) * ${m} + (col / 2)`;for(let y=2;y<a-1;y++)d=`int b${y}, `+d,f*=s[a-y-1],g=`b${y} * ${f} + `+g;return`
    vec4 ${n}(${d}) {
      int index = ${g};
      int texR = index / ${c};
      int texC = index - texR * ${c};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${c}, ${i});
      return ${o.texture2D}(${t}, uv);
    }
  `}function vG(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=t[3],a=t[2]*s,u=t[1]*a,{newShape:l,keptDims:i}=v.squeezeShape(t);if(l.length<t.length){let I=ru(r,l),N=["row","col","depth","depth2"];return`
      ${eu(I,e)}
      float ${o}(int row, int col, int depth, int depth2) {
        return ${o}(${nu(N,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${u}, ${a}, ${s}, 1)));
        ${tu(r)}
      }
    `;let c=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1],g=`int stride2 = ${n}Shape[3];`,y=`int stride1 = ${n}Shape[2] * stride2;`,x=`int stride0 = ${n}Shape[1] * stride1;`;if(d===u&&c==null)return e?`
      float ${o}(int row, int col, int depth, int depth2) {
        ${g}
        ${y}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${a}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${n}, uv);
      }
    `;if(d===s&&c==null)return e?`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${n}Shape[1] * ${n}Shape[2], ${n}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `:`
      float ${o}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${t[1]*t[2]}, ${t[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${n}, uv);
      }
    `;let b=ea(n);return e?`
    float ${o}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${g}
      ${y}
      ${x}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index + ${b});
      return sampleTexture(${n}, uv);
    }
  `:`
    float ${o}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${f}, ${d}, index + ${b});
      return sampleTexture(${n}, uv);
    }
  `}function SG(r){let e=r.shapeInfo.logicalShape,t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=e[4],s=e[3]*o,a=e[2]*s,u=e[1]*a,{newShape:l,keptDims:i}=v.squeezeShape(e);if(l.length<e.length){let y=ru(r,l),x=["row","col","depth","depth2","depth3"];return`
      ${eu(y)}
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        return ${n}(${nu(x,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${a}, ${s}, ${o})) +
          depth3;
        ${tu(r)}
      }
    `;let c=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1];if(d===u&&c==null)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${o}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(d===o&&c==null)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]},
               ${e[2]*e[3]}, ${e[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${t}, uv);
      }
    `;let g=ea(t);return`
    float ${n}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${a} + depth * ${s} +
          depth2 * ${o} + depth3 + ${g};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${t}, uv);
    }
  `}function IG(r){let e=r.shapeInfo.logicalShape,t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),{newShape:o,keptDims:s}=v.squeezeShape(e);if(o.length<e.length){let x=ru(r,o),b=["row","col","depth","depth2","depth3","depth4"];return`
      ${eu(x)}
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${n}(${nu(b,s)});
      }
    `}let a=e[5],u=e[4]*a,l=e[3]*u,i=e[2]*l,c=e[1]*i;if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${c}, ${i}, ${l}, ${u})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${tu(r)}
      }
    `;let m=r.shapeInfo.flatOffset,f=r.shapeInfo.texShape,d=f[0],g=f[1];if(g===c&&m==null)return`
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${i}, ${l}, ${u}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${g}.0, ${d}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(g===a&&m==null)return`
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]*e[4]},
               ${e[2]*e[3]*e[4]},
               ${e[3]*e[4]},
               ${e[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${g}.0, ${d}.0);
        return sampleTexture(${t}, uv);
      }
    `;let y=ea(t);return`
    float ${n}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${c} + col * ${i} + depth * ${l} +
          depth2 * ${u} + depth3 * ${a} + depth4 + ${y};
      vec2 uv = uvFromFlat(${d}, ${g}, index);
      return sampleTexture(${t}, uv);
    }
  `}function tu(r){let e=r.name,t=v.sizeFromShape(r.shapeInfo.logicalShape);return t<2?`return ${e};`:`
    for (int i = 0; i < ${t}; i++) {
      if (i == index) {
        return ${e}[i];
      }
    }
  `}function CG(r,e){let t=r.name,n=t.charAt(0).toUpperCase()+t.slice(1),o="get"+n+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=e.logicalShape.length,u=ZN(r.shapeInfo.logicalShape,e.logicalShape),l=ue(a),i=a-s,c,m=["x","y","z","w","u","v"];s===0?c="":a<2&&u.length>=1?c="coords = 0;":c=u.map(I=>`coords.${m[I+i]} = 0;`).join(`
`);let f="";a<2&&s>0?f="coords":f=r.shapeInfo.logicalShape.map((I,N)=>`coords.${m[N+i]}`).join(", ");let d="return outputValue;",y=v.sizeFromShape(r.shapeInfo.logicalShape)===1,b=v.sizeFromShape(e.logicalShape)===1;if(s===1&&!y&&!b)d=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(y&&!b)a===1?d=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:d=`
        return vec4(outputValue.x);
      `;else if(u.length){let I=s-2,N=s-1;u.indexOf(I)>-1&&u.indexOf(N)>-1?d="return vec4(outputValue.x);":u.indexOf(I)>-1?d="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":u.indexOf(N)>-1&&(d="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${o}() {
      ${l} coords = getOutputCoords();
      ${c}
      vec4 outputValue = get${n}(${f});
      ${d}
    }
  `}function NG(r,e){let t=r.name,n=t.charAt(0).toUpperCase()+t.slice(1),o="get"+n+"AtOutCoords",s=e.texShape,a=r.shapeInfo.texShape,u=r.shapeInfo.logicalShape.length,l=e.logicalShape.length;if(!r.shapeInfo.isUniform&&u===l&&r.shapeInfo.flatOffset==null&&v.arraysEqual(a,s))return`
      float ${o}() {
        return sampleTexture(${t}, resultUV);
      }
    `;let i=ue(l),c=ZN(r.shapeInfo.logicalShape,e.logicalShape),m=l-u,f,d=["x","y","z","w","u","v"];u===0?f="":l<2&&c.length>=1?f="coords = 0;":f=c.map(y=>`coords.${d[y+m]} = 0;`).join(`
`);let g="";return l<2&&u>0?g="coords":g=r.shapeInfo.logicalShape.map((y,x)=>`coords.${d[x+m]}`).join(", "),`
    float ${o}() {
      ${i} coords = getOutputCoords();
      ${f}
      return get${n}(${g});
    }
  `}function ue(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function qm(r,e,t){let{newShape:n,keptDims:o}=v.squeezeShape(e),s=e.length,a=r&&s===3&&e[0]===1,u=a?e.slice(1):n,l=!r&&s>1&&!v.arraysEqual(e,t)&&n.length<s||a;return{useSqueezeShape:l,uniformShape:l?u:e,keptDims:o}}function ru(r,e){let t=JSON.parse(JSON.stringify(r));return t.shapeInfo.logicalShape=e,t}function nu(r,e){return e.map(t=>r[t]).join(", ")}function nT(r,e,t,n){let o=t.map((c,m)=>{let f={logicalShape:c.shape,texShape:c.isUniform?null:c.texData.texShape,isUniform:c.isUniform,isPacked:c.isUniform?!1:c.texData.isPacked,flatOffset:null};return c.texData!=null&&c.texData.slice!=null&&c.texData.slice.flatOffset>0&&(f.flatOffset=c.texData.slice.flatOffset),{name:e.variableNames[m],shapeInfo:f}}),s=o.map(c=>c.shapeInfo),a={logicalShape:n.shape,texShape:n.texData.texShape,isUniform:!1,isPacked:n.texData.isPacked,flatOffset:null},u=JN(o,a,e),l=DN(r.gl,u),i=r.createProgram(l);return R().get("ENGINE_COMPILE_ONLY")?{program:e,fragmentShader:l,source:u,webGLProgram:i,inShapeInfos:s,outShapeInfo:a,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(r.buildVao(i),Object.assign({program:e,fragmentShader:l,source:u,webGLProgram:i,inShapeInfos:s,outShapeInfo:a},fb(r,e,i)))}function fb(r,e,t){let n=[],o=[],s,a,u,l=null,i=null;i=r.getUniformLocation(t,"NAN",!1),R().getNumber("WEBGL_VERSION")===1&&(l=r.getUniformLocation(t,"INFINITY",!1));let c=!1;for(let m of e.variableNames){let f={name:m,uniform:r.getUniformLocation(t,m,c),offset:r.getUniformLocation(t,`offset${m}`,c)};e.enableShapeUniforms&&(f.shape=r.getUniformLocation(t,`${m}Shape`,c),f.texShape=r.getUniformLocation(t,`${m}TexShape`,c)),n.push(f)}if(e.enableShapeUniforms&&(s=r.getUniformLocation(t,"outShape",c),u=r.getUniformLocation(t,"outShapeStrides",c),a=r.getUniformLocation(t,"outTexShape",c)),e.customUniforms)for(let m of e.customUniforms)o.push(r.getUniformLocation(t,m.name,c));return{variablesLocations:n,customUniformLocations:o,infLoc:l,nanLoc:i,outShapeLocation:s,outShapeStridesLocation:u,outTexShapeLocation:a}}function rT(r,e){if(r.length!==e.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${e.length} inputs`);r.forEach((t,n)=>{let o=t.logicalShape,s=e[n],a=s.shape;if(!v.arraysEqual(o,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${o} and ${a} must match`);if(t.isUniform&&s.isUniform)return;let u=t.texShape,l=s.isUniform?null:s.texData.texShape;if(!v.arraysEqual(u,l))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${u} and ${l} must match`)})}function oT(r,e,t,n,o){e.program.enableShapeUniforms||(rT(e.inShapeInfos,t),rT([e.outShapeInfo],[n]));let s=n.texData.texture,a=n.texData.texShape;n.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(e.webGLProgram),r.bindVertexArray(e.webGLProgram.vao),R().getNumber("WEBGL_VERSION")===1&&e.infLoc!==null&&r.gl.uniform1f(e.infLoc,1/0),e.nanLoc!==null&&r.gl.uniform1f(e.nanLoc,NaN);for(let l=0;l<t.length;++l){let i=t[l],{uniform:c,offset:m,shape:f,texShape:d}=e.variablesLocations[l];if(f){let{uniformShape:g}=qm(e.program.packedInputs,i.shape,i.texData.texShape);switch(g.length){case 1:r.gl.uniform1iv(f,new Int32Array(g));break;case 2:r.gl.uniform2iv(f,new Int32Array(g));break;case 3:r.gl.uniform3iv(f,new Int32Array(g));break;case 4:r.gl.uniform4iv(f,new Int32Array(g));break;default:break}}if(d&&r.gl.uniform2i(d,i.texData.texShape[0],i.texData.texShape[1]),c!=null){if(i.isUniform){if(v.sizeFromShape(i.shape)<2)r.gl.uniform1f(c,i.uniformValues[0]);else{let g=i.uniformValues;g instanceof Float32Array||(g=new Float32Array(g)),r.gl.uniform1fv(c,g)}continue}i.texData.slice!=null&&m!=null&&r.gl.uniform1i(m,i.texData.slice.flatOffset),r.setInputMatrixTexture(i.texData.texture.texture,c,l)}}let u=e.outShapeLocation;if(u)switch(n.shape.length){case 1:r.gl.uniform1iv(u,new Int32Array(n.shape));break;case 2:r.gl.uniform2iv(u,new Int32Array(n.shape));break;case 3:r.gl.uniform3iv(u,new Int32Array(n.shape));break;case 4:r.gl.uniform4iv(u,new Int32Array(n.shape));break;default:break}if(e.outShapeStridesLocation){let l=v.computeStrides(n.shape);switch(n.shape.length){case 2:r.gl.uniform1iv(e.outShapeStridesLocation,new Int32Array(l));break;case 3:r.gl.uniform2iv(e.outShapeStridesLocation,new Int32Array(l));break;case 4:r.gl.uniform3iv(e.outShapeStridesLocation,new Int32Array(l));break;default:break}}if(e.outTexShapeLocation&&r.gl.uniform2i(e.outTexShapeLocation,n.texData.texShape[0],n.texData.texShape[1]),e.program.customUniforms&&o)for(let l=0;l<e.program.customUniforms.length;++l){let i=e.program.customUniforms[l],c=e.customUniformLocations[l],m=o[l];if(i.type==="float")r.gl.uniform1fv(c,m);else if(i.type==="vec2")r.gl.uniform2fv(c,m);else if(i.type==="vec3")r.gl.uniform3fv(c,m);else if(i.type==="vec4")r.gl.uniform4fv(c,m);else if(i.type==="int")r.gl.uniform1iv(c,m);else if(i.type==="ivec2")r.gl.uniform2iv(c,m);else if(i.type==="ivec3")r.gl.uniform3iv(c,m);else if(i.type==="ivec4")r.gl.uniform4iv(c,m);else throw Error(`uniform type ${i.type} is not supported yet.`)}r.executeProgram()}function sT(r,e,t){let n="";e.concat(t).forEach(a=>{let u=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let l=a.texData.texShape,{useSqueezeShape:i,uniformShape:c,keptDims:m}=qm(r.packedInputs,a.shape,l),f="",d="",g="";if(c.length===1&&r.packedInputs){let $=[Math.ceil(l[0]/2),Math.ceil(l[1]/2)];f=`${$[0]>1}_${$[1]>1}`}else if(c.length===2&&!r.packedInputs)d=`${c[0]>1}_${c[1]>1}`;else if(c.length>2&&!r.packedInputs){let $=v.computeStrides(c);g=`${$[0]===l[1]}_${$[$.length-1]===l[1]}`}let y=a.shape.length,x=c.length===2&&v.arraysEqual(a.shape,l),b=v.sizeFromShape(a.shape)===1,I=_.getBroadcastDims(a.shape,t.shape),N=!r.packedInputs&&y===t.shape.length&&v.arraysEqual(l,t.texData.texShape),k=r.packedInputs||c.length>2?"":`${l[0]>1}_${l[1]>1}`;n+=`${y}_${N}_${i?m:""}_${c.length}_${b}_${I}_${x}_${f}_${d}_${g}_${k}_${u}`}else{let l=a.isUniform?"uniform":a.texData.texShape;n+=`${a.shape}_${l}_${u}`}});let o=r.userCode,s=r.constructor.name;return s+="_"+n+"_"+o+`${R().getNumber("WEBGL_VERSION")}`,s}function $e(r){return R().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var Km=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=wo.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=We();this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Js(["r","c","d"],e):Mr(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${t.output} = result;
      }
    `}};p();var jm=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=wo.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=We();this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Js(["r","c","d"],e):Mr(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${t.output} = result;
      }
    `}};p();var Xm=class{constructor(e){this.variableNames=["A"],this.outTexUsage=Ct.DOWNLOAD;let t=We();this.outputShape=e,this.userCode=`
      ${Hm}

      void main() {
        float x = getAAtOutCoords();
        ${t.output} = encode_float(x);
      }
    `}};p();var Ym=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=Ct.DOWNLOAD;let t=We();this.outputShape=e,this.userCode=`
      ${Hm}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${t.output} = encode_float(x);
      }
    `}};p();var kG={R:0,G:1,B:2,A:3},Sl=class{constructor(e,t=!1,n="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=We();this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length);let s="result";t&&(s="floor(result * 255. + 0.5)");let a="";for(let u=0;u<n.length;u++){let l=n[u];a+=`
          if(offset == ${u}) {
            result = values[${kG[l]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?Zi():Qi(e)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${n.length});

        flatIndex = idiv(flatIndex, ${n.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${o.texture2D}(A, uv);
          ${a}
        }
        ${o.output} = vec4(${s}, 0., 0., 0.);
      }
    `}};p();var Qm=class{constructor(e,t=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=We();this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length);let o="",s="result";t&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let u=0;u<=1;u++){let l=a*2+u;o+=`
          localCoords = coords;
          if(localCoords[2] + ${u} < ${this.enableShapeUniforms?"outShape[2]":`${e[2]}`}) {
          localCoords[2] += ${u};
          if (localCoords[1] + ${a} < ${this.enableShapeUniforms?"outShape[1]":`${e[1]}`}) {
            localCoords[1] += ${a};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${n.texture2D}(A, uv);

            if (offset == 0) {
              result[${l}] = values[0];
            } else if (offset == 1) {
              result[${l}] = values[1];
            } else if (offset == 2) {
              result[${l}] = values[2];
            } else {
              result[${l}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?Zi():Qi(e)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${o}

          ${n.output} = ${s};
        }
    `}};p();p();function aT(r){let e=We(),t=`${e.version}
    precision highp float;
    ${e.attribute} vec3 clipSpacePos;
    ${e.attribute} vec2 uv;
    ${e.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return RN(r,t)}function iT(r){let e=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return PN(r,e)}function uT(r){let e=new Uint16Array([0,1,2,2,1,3]);return MN(r,e)}function Il(r,e,t,n,o,s){BN(e,t);let a=LN(r),u=r.TEXTURE_2D;return j(r,()=>r.bindTexture(u,a)),j(r,()=>r.texParameteri(u,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),j(r,()=>r.texParameteri(u,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),j(r,()=>r.texParameteri(u,r.TEXTURE_MIN_FILTER,r.NEAREST)),j(r,()=>r.texParameteri(u,r.TEXTURE_MAG_FILTER,r.NEAREST)),R().getNumber("WEBGL_VERSION")===1?j(r,()=>r.texImage2D(u,0,n,e,t,0,o,s,null)):j(r,()=>r.texStorage2D(u,1,n,e,t)),j(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[t,e]}}function db(r){return r.internalFormatFloat}function lT(r,e,t,n){let[o,s]=Qs(e,t);return Il(r,o,s,db(n),n.textureFormatFloat,r.FLOAT)}function hb(r){return r.internalFormatHalfFloat}function pT(r,e,t,n){let[o,s]=Qs(e,t);return Il(r,o,s,hb(n),n.textureFormatFloat,n.textureTypeHalfFloat)}function gb(r){return r.downloadTextureFormat}function cT(r,e,t,n){let[o,s]=Qs(e,t);return Il(r,o,s,gb(n),r.RGBA,r.UNSIGNED_BYTE)}function xb(r){return r.internalFormatPackedFloat}function mT(r,e,t,n){let[o,s]=Jr(e,t);return Il(r,o,s,xb(n),r.RGBA,r.FLOAT)}function yb(r){return r.internalFormatPackedHalfFloat}function fT(r,e,t,n){let[o,s]=Jr(e,t);return Il(r,o,s,yb(n),r.RGBA,n.textureTypeHalfFloat)}function dT(r,e,t){return j(r,()=>r.bindBuffer(r.ARRAY_BUFFER,t)),pb(r,e,"clipSpacePos",t,3,20,0)&&pb(r,e,"uv",t,2,20,12)}function hT(r,e,t,n,o,s){j(r,()=>r.bindTexture(r.TEXTURE_2D,e));let a,u,l;o instanceof Uint8Array?(a=new Uint8Array(t*n*4),u=r.UNSIGNED_BYTE,l=r.RGBA):(a=new Float32Array(t*n*4),u=r.FLOAT,l=s.internalFormatPackedFloat),a.set(o),R().getNumber("WEBGL_VERSION")===2?j(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,t,n,r.RGBA,u,a)):j(r,()=>r.texImage2D(r.TEXTURE_2D,0,l,t,n,0,r.RGBA,u,a)),j(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function gT(r,e,t){j(r,()=>r.bindTexture(r.TEXTURE_2D,e)),t.data instanceof Uint8Array?R().getNumber("WEBGL_VERSION")===2?j(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,t.width,t.height,r.RGBA,r.UNSIGNED_BYTE,t.data)):j(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,t.width,t.height,0,r.RGBA,r.UNSIGNED_BYTE,t.data)):R().getNumber("WEBGL_VERSION")===2?j(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,t)):j(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t)),j(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function xT(r,e,t,n){let o=r.createBuffer();j(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,o));let u=4*4*e*t;return j(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,u,r.STREAM_READ)),j(r,()=>r.readPixels(0,0,t,e,r.RGBA,r.FLOAT,0)),j(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),o}function yT(r,e,t){let n=r,o=new Float32Array(t);return n.bindBuffer(n.PIXEL_PACK_BUFFER,e),n.getBufferSubData(n.PIXEL_PACK_BUFFER,0,o),n.bindBuffer(n.PIXEL_PACK_BUFFER,null),o}function bT(r,e,t,n){let[o,s]=Qs(e,t),a=4,u=new Uint8Array(EN(e*t,a));return j(r,()=>r.readPixels(0,0,o,s,n.downloadTextureFormat,r.UNSIGNED_BYTE,u)),new Float32Array(u.buffer)}function wT(r,e,t,n,o,s,a,u){let l=r,i=new Float32Array($N(s,a));return l.bindBuffer(l.PIXEL_PACK_BUFFER,e),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,i),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),i}function vT(r,e,t){let n=new Float32Array(e*t*4);return j(r,()=>r.readPixels(0,0,t,e,r.RGBA,r.FLOAT,n)),n}var ou=class{constructor(e){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let t=R().getNumber("WEBGL_VERSION");if(e!=null?(this.gl=e,kN(t,e)):this.gl=ar(t),e=this.gl,R().getNumber("WEBGL_VERSION")===2){let s=e;this.createVertexArray=()=>j(s,()=>s.createVertexArray()),this.bindVertexArray=a=>j(s,()=>s.bindVertexArray(a)),this.deleteVertexArray=a=>j(s,()=>s.deleteVertexArray(a)),this.getVertexArray=()=>j(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(e!=null){let s=e.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>j(e,()=>s.createVertexArrayOES()),this.bindVertexArray=a=>j(e,()=>s.bindVertexArrayOES(a)),this.deleteVertexArray=a=>j(e,()=>s.deleteVertexArrayOES(a)),this.getVertexArray=()=>j(e,()=>e.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let n="WEBGL_color_buffer_float",o="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),R().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=bl(this.gl,s),yr(this.gl,a))this.textureHalfFloatExtension=bl(this.gl,a);else if(R().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(n),yr(this.gl,o))this.colorBufferHalfFloatExtension=bl(this.gl,o);else if(R().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(n="EXT_color_buffer_float",yr(this.gl,n))this.colorBufferFloatExtension=this.gl.getExtension(n);else if(yr(this.gl,o))this.colorBufferHalfFloatExtension=this.gl.getExtension(o);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=iT(this.gl),this.indexBuffer=uT(this.gl),this.framebuffer=VN(this.gl),this.textureConfig=yl(this.gl,this.textureHalfFloatExtension)}get debug(){return R().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let e=this.gl;j(e,()=>e.finish()),j(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,null)),j(e,()=>e.deleteFramebuffer(this.framebuffer)),j(e,()=>e.bindBuffer(e.ARRAY_BUFFER,null)),j(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)),j(e,()=>e.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(e,t){return this.throwIfDisposed(),lT(this.gl,e,t,this.textureConfig)}createFloat16MatrixTexture(e,t){return this.throwIfDisposed(),pT(this.gl,e,t,this.textureConfig)}createUnsignedBytesMatrixTexture(e,t){return this.throwIfDisposed(),cT(this.gl,e,t,this.textureConfig)}uploadPixelDataToTexture(e,t){this.throwIfDisposed(),gT(this.gl,e,t)}uploadDenseMatrixToTexture(e,t,n,o){this.throwIfDisposed(),hT(this.gl,e,t,n,o,this.textureConfig)}createFloat16PackedMatrixTexture(e,t){return this.throwIfDisposed(),fT(this.gl,e,t,this.textureConfig)}createPackedMatrixTexture(e,t){return this.throwIfDisposed(),mT(this.gl,e,t,this.textureConfig)}deleteMatrixTexture(e){this.throwIfDisposed(),this.outputTexture===e&&(cb(this.gl,this.framebuffer),this.outputTexture=null),j(this.gl,()=>this.gl.deleteTexture(e))}downloadByteEncodedFloatMatrixFromOutputTexture(e,t,n){return this.downloadMatrixDriver(e,()=>bT(this.gl,t,n,this.textureConfig))}downloadPackedMatrixFromBuffer(e,t,n,o,s,a){return wT(this.gl,e,t,n,o,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(e,t){return yT(this.gl,e,t)}createBufferFromTexture(e,t,n){this.bindTextureToFrameBuffer(e);let o=xT(this.gl,t,n,this.textureConfig);return this.unbindTextureToFrameBuffer(),o}createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n;if(R().getBool("WEBGL_FENCE_API_ENABLED")){let o=e,s=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush(),n=()=>{let a=o.clientWaitSync(s,0,0);return a===o.ALREADY_SIGNALED||a===o.CONDITION_SATISFIED},t=s}else R().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(t=this.beginQuery(),this.endQuery(),n=()=>this.isQueryAvailable(t,R().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):n=()=>!0;return{query:t,isFencePassed:n}}downloadMatrixFromPackedTexture(e,t,n){return this.downloadMatrixDriver(e,()=>vT(this.gl,t,n))}createProgram(e){this.throwIfDisposed();let t=this.gl;this.vertexShader==null&&(this.vertexShader=aT(t));let n=FN(t);j(t,()=>t.attachShader(n,this.vertexShader)),j(t,()=>t.attachShader(n,e)),ON(t,n);let o=Object.assign(n,{vao:this.createVertexArray()});return this.debug&&Wm(t,o),o}buildVao(e){this.setProgram(e),this.bindVertexArray(e.vao);let t=this.gl;j(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),dT(t,e,this.vertexBuffer)}deleteProgram(e){this.throwIfDisposed(),e===this.program&&(this.program=null),e!=null&&(j(this.gl,()=>this.gl.deleteProgram(e)),this.deleteVertexArray(e.vao))}setProgram(e){this.throwIfDisposed(),this.program=e,this.program!=null&&this.debug&&Wm(this.gl,this.program),j(this.gl,()=>this.gl.useProgram(e))}getUniformLocation(e,t,n=!0){return this.throwIfDisposed(),n?UN(this.gl,e,t):WN(this.gl,e,t)}getAttributeLocation(e,t){return this.throwIfDisposed(),j(this.gl,()=>this.gl.getAttribLocation(e,t))}getUniformLocationNoThrow(e,t){return this.throwIfDisposed(),this.gl.getUniformLocation(e,t)}setInputMatrixTexture(e,t,n){this.throwIfDisposed(),this.throwIfNoProgram(),GN(this.gl,e,t,n)}setOutputMatrixTexture(e,t,n){this.setOutputMatrixTextureDriver(e,n,t)}setOutputPackedMatrixTexture(e,t,n){this.throwIfDisposed();let[o,s]=Jr(t,n);this.setOutputMatrixTextureDriver(e,o,s)}setOutputMatrixWriteRegion(e,t,n,o){this.setOutputMatrixWriteRegionDriver(n,e,o,t)}setOutputPackedMatrixWriteRegion(e,t,n,o){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&Wm(this.gl,this.program),wl(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let e=this.gl;if(this.debug){let t=this.getVertexArray();console.assert(t===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}j(e,()=>e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),j(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=bl(this.gl,R().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(R().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let n=this.gl,o=this.getQueryTimerExtensionWebGL2(),s=n.createQuery();return n.beginQuery(o.TIME_ELAPSED_EXT,s),s}let e=this.getQueryTimerExtensionWebGL1(),t=e.createQueryEXT();return e.beginQueryEXT(e.TIME_ELAPSED_EXT,t),t}endQuery(){if(R().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let t=this.gl,n=this.getQueryTimerExtensionWebGL2();t.endQuery(n.TIME_ELAPSED_EXT);return}let e=this.getQueryTimerExtensionWebGL1();e.endQueryEXT(e.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(e){return await v.repeatedTry(()=>this.disposed||this.isQueryAvailable(e,R().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(e,R().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(e,t){if(t===0)return null;if(t===2){let n=this.gl;return n.getQueryParameter(e,n.QUERY_RESULT)/1e6}else{let n=this.getQueryTimerExtensionWebGL1();return n.getQueryObjectEXT(e,n.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(e,t){if(t===0)return!0;if(t===2){let n=this.gl,o=this.getQueryTimerExtensionWebGL2(),s=n.getQueryParameter(e,n.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let n=this.getQueryTimerExtensionWebGL1(),o=n.getQueryObjectEXT(e,n.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),o&&!this.disjoint}}pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=$G(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:n}=this.itemsToPoll[t];n()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}addItemToPoll(e,t){if(this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),this.itemsToPoll.length>1)return;let n;"setTimeoutCustom"in R().platform&&(n=R().platform.setTimeoutCustom.bind(R().platform)),v.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,n)}bindTextureToFrameBuffer(e){this.throwIfDisposed(),Gm(this.gl,e,this.framebuffer),this.debug&&wl(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(Gm(this.gl,this.outputTexture,this.framebuffer),this.debug&&wl(this.gl)):cb(this.gl,this.framebuffer)}downloadMatrixDriver(e,t){this.bindTextureToFrameBuffer(e);let n=t();return this.unbindTextureToFrameBuffer(),n}setOutputMatrixTextureDriver(e,t,n){this.throwIfDisposed();let o=this.gl;Gm(o,e,this.framebuffer),this.debug&&wl(o),this.outputTexture=e,j(o,()=>o.viewport(0,0,t,n)),j(o,()=>o.scissor(0,0,t,n))}setOutputMatrixWriteRegionDriver(e,t,n,o){this.throwIfDisposed(),j(this.gl,()=>this.gl.scissor(e,t,n,o))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function $G(r){let e=0;for(;e<r.length&&r[e]();++e);return e-1}p();var Gb={};Re(Gb,{addImpl:()=>vb,bincountImpl:()=>CT,bincountReduceImpl:()=>NT,bitwiseAndImpl:()=>Sb,castImpl:()=>wb,ceilImpl:()=>Ib,concatImpl:()=>Nl,equalImpl:()=>Cb,expImpl:()=>Nb,expm1Impl:()=>Tb,floorDivImpl:()=>kb,floorImpl:()=>_b,gatherNdImpl:()=>TT,gatherV2Impl:()=>_T,greaterEqualImpl:()=>$b,greaterImpl:()=>Eb,lessEqualImpl:()=>Rb,lessImpl:()=>Ab,linSpaceImpl:()=>kT,logImpl:()=>Db,maxImpl:()=>ET,maximumImpl:()=>Fb,minimumImpl:()=>Ob,multiplyImpl:()=>Tl,negImpl:()=>$T,notEqualImpl:()=>Pb,prodImpl:()=>RT,raggedGatherImpl:()=>FT,raggedRangeImpl:()=>PT,raggedTensorToTensorImpl:()=>BT,rangeImpl:()=>_l,rsqrtImpl:()=>Lb,scatterImpl:()=>VT,sigmoidImpl:()=>UT,simpleAbsImpl:()=>ST,sliceImpl:()=>iu,sparseFillEmptyRowsImpl:()=>WT,sparseReshapeImpl:()=>GT,sparseSegmentReductionImpl:()=>zT,sqrtImpl:()=>HT,squaredDifferenceImpl:()=>Bb,staticRegexReplaceImpl:()=>Vb,stridedSliceImpl:()=>qT,stringNGramsImpl:()=>kl,stringSplitImpl:()=>El,stringToHashBucketFastImpl:()=>$l,subImpl:()=>Wb,tileImpl:()=>KT,topKImpl:()=>XT,transposeImpl:()=>AT,uniqueImpl:()=>Rl});p();p();p();function Zm(r,e){Array.isArray(r)||(r=[r]),r.forEach(t=>{t!=null&&v.assert(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the CPU backend.`)})}function ST(r){let e=new Float32Array(r.length);for(let t=0;t<r.length;++t)e[t]=Math.abs(r[t]);return e}p();p();function Oe(r){return(e,t,n,o,s)=>{let a=_.assertAndGetBroadcastShape(e,t),u=a.length,l=v.computeStrides(a),i=v.sizeFromShape(a),c=v.getTypedArrayFromDType(s,i),m=e.length,f=t.length,d=v.computeStrides(e),g=v.computeStrides(t),y=_.getBroadcastDims(e,a),x=_.getBroadcastDims(t,a);if(y.length+x.length===0)for(let b=0;b<c.length;++b)c[b]=r(n[b%n.length],o[b%o.length]);else for(let b=0;b<c.length;++b){let I=v.indexToLoc(b,u,l),N=I.slice(-m);y.forEach(O=>N[O]=0);let k=v.locToIndex(N,m,d),$=I.slice(-f);x.forEach(O=>$[O]=0);let D=v.locToIndex($,f,g);c[b]=r(n[k],o[D])}return[c,a]}}p();p();p();p();function su(r){let{inputs:e,backend:t}=r,{real:n,imag:o}=e,s=t.data.get(n.dataId).values,a=t.data.get(o.dataId).values,u=t.makeTensorInfo(n.shape,"complex64"),l=t.data.get(u.dataId);return l.complexTensorInfos={real:t.makeTensorInfo(n.shape,"float32",s),imag:t.makeTensorInfo(o.shape,"float32",a)},u}function Jm(r,e,t="float32"){if(t==="complex64"){let o=Jm(r,e,"float32"),s=Jm(r,e,"float32");return su({inputs:{real:o,imag:s},backend:r})}let n=v.makeZerosTypedArray(v.sizeFromShape(e),t);return r.makeTensorInfo(e,t,n)}p();function bb(r){let{inputs:e,backend:t}=r,{x:n}=e;return t.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}p();function IT(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.data.get(n.dataId).complexTensorInfos.real,s=t.data.get(o.dataId).values;return t.makeTensorInfo(o.shape,o.dtype,s)}function wb(r,e,t,n){if(n==="int32"){let o=Int32Array.from(r);return[e,"int32",o]}if(n==="bool"){let o=v.toTypedArray([0],t),[s,a]=Oe((u,l)=>u!==l?1:0)(e,[],r,o,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${t} to ${n}`)}function Cl(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dtype:s}=n;if(s==="complex64"){if(o.dtype==="complex64")return bb({inputs:{x:o},backend:t});let c=Jm(t,o.shape,o.dtype),m=Cl({inputs:{x:o},backend:t,attrs:{dtype:"float32"}}),f=su({inputs:{real:m,imag:c},backend:t});return t.disposeIntermediateTensorInfo(c),t.disposeIntermediateTensorInfo(m),f}if(o.dtype==="complex64"){let c=IT({inputs:{input:o},backend:t}),m=Cl({inputs:{x:c},backend:t,attrs:{dtype:s}});return t.disposeIntermediateTensorInfo(c),m}if(!v.hasEncodingLoss(o.dtype,s)){let c=bb({inputs:{x:o},backend:t});return{dataId:c.dataId,shape:c.shape,dtype:s}}let a=t.data.get(o.dataId).values,[u,l,i]=wb(a,o.shape,o.dtype,s);return t.makeTensorInfo(u,l,i)}function Le(r,e,t,n){return t==null?({inputs:o,backend:s})=>{let{a,b:u}=o,l=s;Zm([a,u],r);let i=l.data.get(a.dataId).values,c=l.data.get(u.dataId).values,m=a.dtype==="string"?_.fromUint8ToStringArray(i):i,f=a.dtype==="string"?_.fromUint8ToStringArray(c):c,d=n||a.dtype,[g,y]=e(a.shape,u.shape,m,f,d);return l.makeTensorInfo(y,d,g)}:({inputs:o,backend:s})=>{let{a,b:u}=o,l=s;if(a.dtype==="complex64"||u.dtype==="complex64"){let i=Cl({inputs:{x:a},backend:l,attrs:{dtype:"complex64"}}),c=l.data.get(i.dataId),m=c.complexTensorInfos.real,f=c.complexTensorInfos.imag,d=l.data.get(m.dataId).values,g=l.data.get(f.dataId).values,y=Cl({inputs:{x:u},backend:l,attrs:{dtype:"complex64"}}),x=l.data.get(y.dataId),b=x.complexTensorInfos.real,I=x.complexTensorInfos.imag,N=l.data.get(b.dataId).values,k=l.data.get(I.dataId).values,[$,D,O]=t(a.shape,u.shape,d,g,N,k),P=l.makeTensorInfo(O,"float32",$),F=l.makeTensorInfo(O,"float32",D),M=su({inputs:{real:P,imag:F},backend:l});return l.disposeIntermediateTensorInfo(i),l.disposeIntermediateTensorInfo(y),l.disposeIntermediateTensorInfo(P),l.disposeIntermediateTensorInfo(F),M}else{let i=l.data.get(a.dataId).values,c=l.data.get(u.dataId).values,m=n||a.dtype,[f,d]=e(a.shape,u.shape,i,c,m);return l.makeTensorInfo(d,m,f)}}}function au(r){return(e,t,n,o,s,a)=>{let u=_.assertAndGetBroadcastShape(e,t),l=v.sizeFromShape(u),i=u.length,c=v.computeStrides(u),m=v.getTypedArrayFromDType("float32",l),f=v.getTypedArrayFromDType("float32",l),d=_.getBroadcastDims(e,u),g=_.getBroadcastDims(t,u),y=_.mergeRealAndImagArrays(n,o),x=_.mergeRealAndImagArrays(s,a),b=e.length,I=v.computeStrides(e),N=t.length,k=v.computeStrides(t);if(d.length+g.length===0)for(let $=0;$<m.length;$++){let D=$%y.length,O=$%x.length,P=r(y[D*2],y[D*2+1],x[O*2],x[O*2+1]);m[$]=P.real,f[$]=P.imag}else for(let $=0;$<m.length;$++){let D=v.indexToLoc($,i,c),O=D.slice(-b);d.forEach(H=>O[H]=0);let P=v.locToIndex(O,b,I),F=D.slice(-N);g.forEach(H=>F[H]=0);let M=v.locToIndex(F,N,k),U=r(y[P*2],y[P*2+1],x[M*2],x[M*2+1]);m[$]=U.real,f[$]=U.imag}return[m,f,u]}}var vb=Oe(((r,e)=>r+e)),AG=au(((r,e,t,n)=>({real:r+t,imag:e+n}))),kMe=Le("Add",vb,AG);p();function CT(r,e,t,n,o){let s=v.sizeFromShape(n),a=v.makeZerosTypedArray(o,t);for(let u=0;u<r.length;u++){let l=r[u];if(l<0)throw new Error("Input x must be non-negative!");l>=o||(s>0?a[l]+=e[u]:a[l]+=1)}return a}function NT(r,e,t,n=!1){let o=r.shape[0],s=r.shape[1],a=xe([o,t],e.dtype);for(let u=0;u<o;u++)for(let l=0;l<s;l++){let i=r.get(u,l);if(i<0)throw new Error("Input x must be non-negative!");i>=t||(n?a.set(1,u,i):e.size>0?a.set(a.get(u,i)+e.get(u,l),u,i):a.set(a.get(u,i)+1,u,i))}return a}p();var Sb=Oe(((r,e)=>r&e)),MMe=Le(Dn,Sb);p();p();function ft(r){return(e,t,n)=>{let o=v.getArrayFromDType(t,e.length);for(let s=0;s<e.length;++s)o[s]=r(e[s],n);return o}}p();function ef(r,e,t){let n=ft(e);return Kt(r,n,t)}function Kt(r,e,t){return({inputs:n,attrs:o,backend:s})=>{let{x:a}=n;Zm(a,r);let u=s,l=u.data.get(a.dataId).values,i;if(a.dtype==="string"){if(!Array.isArray(l))throw new Error("String tensor's value was not an instance of Array");i=_.fromUint8ToStringArray(l)}else i=l;let c=t||a.dtype,m=e(i,c,o);return u.makeTensorInfo(a.shape,c,m)}}var Ib=ft(r=>Math.ceil(r)),QMe=Kt(Fn,Ib);p();function Nl(r,e,t,n){let o=v.getArrayFromDType(t,v.sizeFromShape(e));if(n&&t!=="string"){let s=0;r.forEach(a=>{let u=v.sizeFromShape(a.shape);o.set(a.vals,s),s+=u})}else{let s=0;r.forEach(a=>{let u=t==="string"?_.fromUint8ToStringArray(a.vals):a.vals,l=0;for(let i=0;i<a.shape[0];++i){let c=i*e[1]+s;for(let m=0;m<a.shape[1];++m)o[c+m]=u[l++]}s+=a.shape[1]})}return o}p();var Cb=Oe((r,e)=>r===e?1:0),a3e=Le(On,Cb,null,"bool");p();var Nb=ft(r=>Math.exp(r)),m3e=Kt("Exp",Nb,"float32");p();var Tb=ft(r=>Math.expm1(r)),y3e=Kt(Pn,Tb);p();var _b=ft(r=>Math.floor(r)),C3e=Kt(Mn,_b);p();var kb=Oe((r,e)=>Math.floor(r/e)),$3e=Le(Ln,kb,null,"int32");p();function TT(r,e,t,n,o,s,a,u,l){let i=xe([n,s],t);for(let c=0;c<n;c++){let m=[],f=0;for(let d=0;d<o;d++){let g=r[c*o+d];f+=g*a[d],m.push(g)}if(f<0||f>=l/s)throw new Error(`Invalid indices: ${m} does not index into ${u}`);for(let d=0;d<s;d++)i.values[c*s+d]=e.get(...e.indexToLoc(f*s+d))}return i}p();function _T(r,e,t){let n=xe(t,r.dtype);for(let o=0;o<n.size;++o){let a=n.indexToLoc(o).slice(),u=a[0],l=a[2],i=e.locToIndex([u,l]);a[2]=e.values[i];let c=r.locToIndex(a);0<=c&&c<r.values.length&&(n.values[o]=r.values[c])}return n}p();var Eb=Oe((r,e)=>r>e?1:0),W3e=Le(Bn,Eb,null,"bool");p();var $b=Oe((r,e)=>r>=e?1:0),j3e=Le(Vn,$b,null,"bool");p();var Ab=Oe((r,e)=>r<e?1:0),eLe=Le(Un,Ab,null,"bool");p();var Rb=Oe((r,e)=>r<=e?1:0),aLe=Le(Wn,Rb,null,"bool");p();function kT(r,e,t){let n=(e-r)/(t-1),o=v.makeZerosTypedArray(t,"float32");o[0]=r;for(let s=1;s<o.length;s++)o[s]=o[s-1]+n;return o}p();var Db=ft(r=>Math.log(r)),hLe=Kt("Log",Db);p();function ET(r,e,t,n){let o=v.getTypedArrayFromDType(n,v.sizeFromShape(t));for(let s=0;s<o.length;++s){let a=s*e,u=r[a];for(let l=0;l<e;++l){let i=r[a+l];(Number.isNaN(i)||i>u)&&(u=i)}o[s]=u}return o}p();var Fb=Oe(((r,e)=>Math.max(r,e))),CLe=Le(Gn,Fb);p();var Ob=Oe(((r,e)=>Math.min(r,e))),$Le=Le(zn,Ob);p();var Tl=Oe(((r,e)=>r*e)),RG=au(((r,e,t,n)=>({real:r*t-e*n,imag:r*n+e*t}))),PLe=Le(Hn,Tl,RG);p();function $T(r,e,t){let n=v.createScalarValue(-1,t);return Tl([],e,n,r,t)}p();var Pb=Oe(((r,e)=>r!==e?1:0)),qLe=Le(qn,Pb,null,"bool");p();p();function AT(r,e,t,n,o){let s=e.length,a=v.sizeFromShape(e),u=v.computeStrides(e),l=v.computeStrides(o),i=v.getTypedArrayFromDType(t,v.sizeFromShape(o));for(let c=0;c<a;++c){let m=v.indexToLoc(c,s,u),f=new Array(m.length);for(let g=0;g<f.length;g++)f[g]=m[n[g]];let d=v.locToIndex(f,s,l);i[d]=r[c]}return i}function RT(r,e,t,n){let[o,s]=_.computeOutAndReduceShapes(r,n),a=$t(e,"int32"),u=v.makeZerosTypedArray(v.sizeFromShape(o),a),l=v.sizeFromShape(s);for(let i=0;i<u.length;++i){let c=i*l,m=1;for(let f=0;f<l;++f)m*=t[c+f];u[i]=m}return{outVals:u,outShape:o,outDtype:a}}p();function DG(r,e,t){r.forEach((n,o)=>{if(n<0||n>=t){let s=v.indexToLoc(o,e.length,v.computeStrides(e)).join(",");throw new Error(`indices[${s}] = ${n} is not in [0, ${t})`)}})}function FG(r,e){for(let t=0;t<r.length;++t){let n=r[t],o=t===r.length-1?e:r[t+1].length;if(n.length===0)throw new Error("Ragged splits may not be empty");if(n[0]<0)throw new Error("Ragged splits must be non-negative");if(n[n.length-1]>o)throw new Error("Ragged splits must not point past values");for(let s=1;s<n.length;++s)if(n[s-1]>n[s])throw new Error("Ragged splits must be sorted in ascending order")}}function OG(r,e,t,n){let o=[],s=0,a=e.length-1+t.length,u=new Array(a).fill(null).map(()=>[0]);FG(t,n);let l=1;for(let i=0;i<e.length-1;++i){l*=e[i];let c=e[i+1];for(let m=1;m<l+1;++m)u[i].push(m*c)}for(let i=0;i<r.length;++i){let c=r[i],m=r[i]+1;for(let f=0;f<t.length;++f){let d=t[f],g=f+e.length-1;if(g>=0){let y=u[g],x=y[y.length-1]-d[c];for(let b=c;b<m;++b)u[g].push(d[b+1]+x)}c=d[c],m=d[m]}m!==c&&(o.push([c,m]),s+=m-c)}return{outSplits:u,valueSlices:o,numValues:s}}function PG(r){let e=[];for(let t=0;t<r.length;++t){let n=r[t].length,o=v.getArrayFromDType("int32",n);e.push(o),r[t].forEach((s,a)=>o[a]=s)}return e}function DT(r,e){let t=r.slice(0,e);for(;t.length<e;)t.push(1);for(let n=e;n<r.length;n++)t[e-1]*=r[n];return t}function MG(r,e,t,n,o,s){let a=DT(e,2)[1],u=DT(s,2)[1],l=0;for(let i of t)for(let c=i[0];c<i[1];++c){for(let m=0;m<n;++m)o[l*u+m]=r[c*a+m];++l}}function LG(r,e,t,n,o){let s=e.slice();s[0]=o;let a=v.getArrayFromDType(t,v.sizeFromShape(s)),u=r.length,l=u===0?0:u/e[0];return MG(r,e,n,l,a,s),[a,s]}function FT(r,e,t,n,o,s,a,u){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(e[0].length===0)throw new Error("Split tensors must not be scalars");let l=e[0][0]-1;if(DG(s,a,l),n.length===0)throw new Error("params.rank must be nonzero");let i=n[0],{outSplits:c,valueSlices:m,numValues:f}=OG(s,a,r,i),d=PG(c),g=LG(t,n,o,m,f);return[d,g[0],g[1]]}p();var OT=2147483647;function PT(r,e,t,n,o,s,a){if(e.length>1)throw new Error("starts must be a scalar or vector");if(o.length>1)throw new Error("limits must be a scalar or vector");if(a.length>1)throw new Error("deltas must be a scalar or vector");let u=e.length===0,l=o.length===0,i=a.length===0,c=[];u||c.push(e[0]),l||c.push(o[0]),i||c.push(a[0]);for(let x=1;x<c.length;++x)if(c[x]!==c[x-1])throw new Error("starts, limits, and deltas must have the same shape");let m=c.length===0?1:c[0],f=v.getArrayFromDType("int32",m+1);f[0]=0;for(let x=0;x<m;++x){let b=u?r[0]:r[x],I=l?n[0]:n[x],N=i?s[0]:s[x];if(N===0)throw new Error("Requires delta != 0");let k;if(N>0&&I<b||N<0&&I>b)k=0;else if(k=Math.ceil(Math.abs((I-b)/N)),k>OT)throw new Error(`Requires ((limit - start) / delta) <= ${OT}`);f[x+1]=f[x]+k}let d=f[m],g=v.getArrayFromDType(t,d),y=0;for(let x=0;x<m;++x){let b=f[x+1]-f[x],I=u?r[0]:r[x],N=i?s[0]:s[x];for(let k=0;k<b;++k)g[y++]=I,I+=N}return[f,g]}p();var kr=_.RowPartitionType,Mb=class r{constructor(e,t,n,o,s,a,u,l,i,c){this.shape=e,this.shapeShape=t,this.values=n,this.valuesShape=o,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=u,this.rowPartitionValues=l,this.rowPartitionValuesShapes=i,this.rowPartitionTypes=_.getRowPartitionTypesHelper(c),this.raggedRank=_.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(e){return this.rowPartitionTypes[0]===kr.FIRST_DIM_SIZE?this.rowPartitionTypes[e+1]:this.rowPartitionTypes[e]}getRowPartitionTensor(e){return this.rowPartitionTypes[0]===kr.FIRST_DIM_SIZE?this.rowPartitionValues[e+1]:this.rowPartitionValues[e]}getMaxWidth(e){let t=this.getRowPartitionTensor(e-1);switch(this.getRowPartitionTypeByDimension(e-1)){case kr.VALUE_ROWIDS:return r.getMaxWidthValueRowID(t);case kr.ROW_SPLITS:return r.getMaxWidthRowSplit(t);default:throw new Error(`Cannot handle partition type ${kr[this.getRowPartitionTypeByDimension(e-1)]}`)}}static getMaxWidthRowSplit(e){let t=e.length;if(t===0||t===1)return 0;let n=0;for(let o=0;o<t-1;++o){let s=e[o+1]-e[o];s>n&&(n=s)}return n}static getMaxWidthValueRowID(e){let t=e.length;if(t===0)return 0;let n=0,o=e[0],s=0;for(let a=1;a<t;++a){let u=e[a];u!==o&&(o=u,s=Math.max(a-n,s),n=a)}return Math.max(t-n,s)}tensorShapeFromTensor(e,t,n=!0){if(t.length===0){if(e[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return LT(e,n)}calculateOutputSize(e){let t=this.valuesShape,n=this.defaultValueShape;_.validateDefaultValueShape(n,t);let o=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=_.combineRaggedTensorToTensorShapes(this.raggedRank,o,t);a[0]<0&&(a[0]=e);for(let u=1;u<=this.raggedRank;++u)a[u]<0&&(a[u]=this.getMaxWidth(u));return a}calculateFirstParentOutputIndex(e,t,n){let o=Math.min(e,n),s=[],a=0;for(let u=0;u<o;++u,a+=t)s.push(a);for(let u=o;u<e;++u)s.push(-1);return v.assert(s.length===e,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(e,t,n,o){let s=e.length,a=[];for(let u=0;u<s-1;++u){let l=e[u+1]-e[u],i=Math.min(o,l),c=t[u];c===-1&&(i=0);for(let m=0;m<i;++m)a.push(c),c+=n;for(let m=0;m<l-i;++m)a.push(-1)}if(s>0&&a.length!==e[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(e,t,n,o){let s=e.length,a=[];if(s===0)return[];let u=0,l=e[0];if(l>=t.length)throw new Error(`Got currentValueRowId=${l}, which is not less than ${t.length}`);let i=t[l];a.push(i);for(let c=1;c<s;++c){let m=e[c];if(m===l)i>=0&&(++u,u<o?i+=n:i=-1);else{if(u=0,l=m,m>=t.length)throw new Error(`Got nextValueRowId=${m} which is not less than ${t.length}`);i=t[m]}a.push(i)}if(a.length!==e.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(e,t,n,o){let s=this.getRowPartitionTensor(e),a=this.getRowPartitionTypeByDimension(e);switch(a){case kr.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,t,n,o);case kr.ROW_SPLITS:if(s.length-1>t.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${t.length}`);return this.calculateOutputIndexRowSplit(s,t,n,o);default:throw new Error(`Unsupported partition type: ${kr[a]}`)}}getFirstDimensionSize(){let e=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let t=this.rowPartitionTypes[0];switch(t){case kr.FIRST_DIM_SIZE:return e[0];case kr.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case kr.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${kr[t]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let t=this.getFirstDimensionSize(),n=this.calculateOutputSize(t),o=new Array(this.raggedRank+1);o[o.length-1]=1;for(let l=o.length-2;l>=0;--l)o[l]=o[l+1]*n[l+1];let s=LT(n,!1),a=v.getArrayFromDType(this.valuesDType,v.sizeFromShape(s));if(o[0]*n[0]>0){let l=this.calculateFirstParentOutputIndex(t,o[0],n[0]);for(let i=1;i<=this.raggedRank;++i)l=this.calculateOutputIndex(i-1,l,o[i],n[i]);this.setOutput(this.raggedRank,l,a,s)}return[s,a]}setOutput(e,t,n,o){if(n.length===0)return;let s=this.values,a=n,u=o.slice();u=u.slice(e+1);let l=v.sizeFromShape(u),i=t.length,c=this.defaultValue;if(c.length!==l&&c.length!==1){let g=this.defaultValueShape;le(()=>{let y=B(c,g);c=uo(y,u).dataSync()})}let m=0,f=0,d=0;for(let g=0;g<=i;++g){let y=g<i?t[g]:-1;if(y===d){++d;continue}if(f<d){let x=s.subarray(m*l),b=a.subarray(f*l),I=(d-f)*l;MT(b,x,I)}if(g>=i){let x=n.length;y=Math.floor(x/l)}if(y>d)if(this.defaultValue.length===1)a.subarray(d*l,y*l).fill(this.defaultValue[0]),d=y;else for(;y>d;){let x=a.slice(d*l);MT(x,c,l),++d}y<0?(m=g+1,f=d):(m=g,f=d,d=f+1)}}};function MT(r,e,t){for(let n=0;n<t;n++)r[n]=e[n]}function LT(r,e){let t=[];for(let n of r){if(n<0){if(!e)throw new Error(`Dimension ${n} must be >= 0`);if(n<-1)throw new Error(`Dimension ${n} must be >= -1`);n=-1}t.push(n)}return t}function BT(r,e,t,n,o,s,a,u,l,i){return new Mb(r,e,t,n,o,s,a,u,l,i).compute()}p();function _l(r,e,t,n){let o=r===e,s=r<e&&t<0,a=e<r&&t>1;if(o||s||a)return v.makeZerosTypedArray(0,n);let u=Math.abs(Math.ceil((e-r)/t)),l=v.makeZerosTypedArray(u,n);e<r&&t===1&&(t=-1),l[0]=r;for(let i=1;i<l.length;i++)l[i]=l[i-1]+t;return l}p();var Lb=ft(r=>1/Math.sqrt(r)),gBe=Kt(jn,Lb);p();function VT(r,e,t,n,o,s,a,u,l,i){let c=[n/o,o],m=r.values,f=e.values;if(n===0)return xe(t,e.dtype);let d=l instanceof dr?l:xe(c,e.dtype);typeof l=="string"||typeof l=="number"?d.values.fill(l):typeof l=="boolean"&&d.values.fill(+l);for(let g=0;g<s;g++){let y=[],x=0;for(let b=0;b<a;b++){let I=m[g*a+b];y.push(I),x+=I*u[b]}if(x<0||x>=n/o)throw new Error(`Invalid indices: ${y} does not index into ${t}`);for(let b=0;b<o;b++)i?d.values[x*o+b]+=f[g*o+b]:d.values[x*o+b]=e.rank===0?f[0]:f[g*o+b]}return d}p();var UT=ft(r=>1/(1+Math.exp(-r))),NBe=ef(Xn,r=>1/(1+Math.exp(-r)));p();function iu(r,e,t,n,o){let s=at.isSliceContinous(n,e,t),a=v.sizeFromShape(t),u=v.computeStrides(n);if(s){let m=at.computeFlatOffset(e,u);return o==="string"?r.slice(m,m+a):r.subarray(m,m+a)}let l=o==="string"?_.fromUint8ToStringArray(r):r,i=xe(n,o,l),c=xe(t,o);for(let m=0;m<c.size;++m){let f=c.indexToLoc(m),d=f.map((g,y)=>g+e[y]);c.set(i.get(...d),...f)}return o==="string"?_.fromStringArrayToUint8(c.values):c.values}p();function WT(r,e,t,n,o,s,a){let u=e[0],l=s[0],i=new Array(l),c=new Array(u),m=e[1];if(l===0){if(u!==0)throw new Error(_.getSparseFillEmptyRowsIndicesDenseShapeMismatch(u));let x=v.getArrayFromDType(t,0),b=v.getArrayFromDType(o,0);return[x,[0,m],b,i,c]}let f=!0,d=0,g=new Array(l).fill(0);for(let x=0;x<u;++x){let b=r[x*m];if(b<0)throw new Error(_.getSparseFillEmptyRowsNegativeIndexErrorMessage(x,b));if(b>=l)throw new Error(_.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(x,b,l));++g[b],f=f&&b>=d,d=b}let y=!0;for(let x=0;x<l;++x){let b=g[x]===0;i[x]=b,y=y&&!b,g[x]=Math.max(g[x],1),x>0&&(g[x]+=g[x-1])}if(y&&f){let x=r,b=n;for(let I=0;I<u;++I)c[I]=I;return[x,[u,m],b,i,c]}else{let x=g[l-1],b=v.getArrayFromDType(t,x*m),I=v.getArrayFromDType(o,x),N=new Array(l).fill(0);for(let k=0;k<u;++k){let $=r[k*m],D=N[$],O=($===0?0:g[$-1])+D;N[$]++;for(let P=0;P<m;++P)b[O*m+P]=r[k*m+P];I[O]=n[k],c[k]=O}for(let k=0;k<l;++k)if(N[k]===0){let D=k===0?0:g[k-1];b[D*m+0]=k;for(let O=1;O<m;++O)b[D*m+O]=0;I[D]=a}return[b,[x,m],I,i,c]}}p();function GT(r,e,t,n,o){let s=v.sizeFromShape(n),a=e[0],u=o.length,l=[],i=1,c=-1;for(let x=0;x<u;++x){let b=o[x];if(b===-1){if(c!==-1)throw new Error(_.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(c,x));c=x,l.push(1)}else{if(b<0)throw new Error(_.getSparseReshapeNegativeOutputDimErrorMessage(x,b));i*=b,l.push(b)}}if(c!==-1){if(i<=0)throw new Error(_.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let x=Math.trunc(s/i);if(i*x!==s)throw new Error(_.getSparseReshapeInputOutputMultipleErrorMessage(n,l));l[c]=x}if(v.sizeFromShape(l)!==s)throw new Error(_.getSparseReshapeInputOutputMismatchErrorMessage(n,l));let f=n.length,d=[];if(f>0){d[f-1]=1;for(let x=f-2;x>=0;--x)d[x]=d[x+1]*n[x+1]}let g=[];if(u>0){g[u-1]=1;for(let x=u-2;x>=0;--x)g[x]=g[x+1]*l[x+1]}let y=v.getArrayFromDType(t,a*u);for(let x=0;x<a;++x){let b=0;for(let I=0;I<f;++I)b+=r[x*f+I]*d[I];for(let I=0;I<u;++I)y[x*u+I]=Math.trunc(b/g[I]),b%=g[I]}return[y,[a,u],l]}p();function zT(r,e,t,n,o,s=!1,a=0){let u=n.length,l=[e[0],r.length/e[0]],i=l[1],m=u>0?o[u-1]+1:0;if(m<0)throw new Error(_.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let f=e.slice();f[0]=m;let d=f.reduce((N,k)=>N*k,1),g=v.getArrayFromDType(t,d);if(u===0)return m>0&&g.fill(a),[g,f];if(m<=0)throw new Error(_.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let y=0,x=1,b=0,I=o[y];for(;;){let N=0;if(x<u){if(N=o[x],I===N){++x;continue}if(I>=N)throw new Error(_.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(I<0||I>=m)throw new Error(_.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(I,m));I>b&&g.fill(a,b*i,I*i);for(let k=y;k<x;++k){let $=n[k];if($<0||$>=l[0])throw new Error(_.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(k,n[k],l[0]));for(let D=0;D<i;D++)g[I*i+D]+=r[$*i+D]}if(s)for(let k=0;k<i;k++)g[I*i+k]/=x-y;if(y=x,++x,b=I+1,I=N,x>u)break}return b<m&&g.fill(a,b*i,m*i),[g,f]}p();var HT=ft(r=>Math.sqrt(r)),GBe=ef(Yn,r=>Math.sqrt(r));p();var Bb=Oe(((r,e)=>{let t=r-e;return t*t})),XBe=Le(Qn,Bb);p();var Vb=ft((r,e)=>{let{pattern:t,replaceGlobal:n,rewrite:o}=e;return r.replace(new RegExp(t,n?"g":""),o)}),tVe=Kt(gi,Vb);p();function qT(r,e,t,n){let o=xe(r,e.dtype);for(let s=0;s<o.size;s++){let a=o.indexToLoc(s),u=new Array(a.length);for(let l=0;l<u.length;l++)u[l]=a[l]*t[l]+n[l];o.set(e.get(...u),...a)}return o}p();var Ub=class{constructor(e,t,n,o,s,a){this.separator=v.encodeString(e),this.nGramWidths=t,this.leftPad=v.encodeString(n),this.rightPad=v.encodeString(o),this.padWidth=s,this.preserveShort=a}getPadWidth(e){return Math.min(this.padWidth<0?e-1:this.padWidth,e-1)}getNumNGrams(e,t){let n=this.getPadWidth(t);return Math.max(0,e+2*n-t+1)}createNGrams(e,t,n,o,s,a){for(let u=0;u<s;++u){let l=this.getPadWidth(a),i=Math.max(0,l-u),c=Math.max(0,l-(s-(u+1))),m=a-(i+c),f=t+(i>0?0:u-l),d=0;d+=i*this.leftPad.length;for(let I=0;I<m;++I)d+=e[f+I].length;d+=c*this.rightPad.length;let g=i+c+m-1;d+=g*this.separator.length,n[o+u]=new Uint8Array(d);let y=n[o+u],x=0,b=I=>I.forEach(N=>y[x++]=N);for(let I=0;I<i;++I)b(this.leftPad),b(this.separator);for(let I=0;I<m-1;++I)b(e[f+I]),b(this.separator);if(m>0){b(e[f+m-1]);for(let I=0;I<c;++I)b(this.separator),b(this.rightPad)}else{for(let I=0;I<c-1;++I)b(this.rightPad),b(this.separator);b(this.rightPad)}}}compute(e,t){let n=e.length,o=t.length;if(o>0){let l=t[0];if(l!==0)throw new Error(`First split value must be 0, got ${l}`);for(let i=1;i<o;++i){let c=t[i]>=l;if(c=c&&t[i]<=n,!c)throw new Error(`Invalid split value ${t[i]}, must be in [${l}, ${n}]`);l=t[i]}if(l!==n)throw new Error(`Last split value must be data size. Expected ${n}, got ${l}`)}let s=o-1,a=v.getArrayFromDType("int32",o);if(n===0||o===0){let l=new Array(n);for(let i=0;i<=s;++i)a[i]=0;return[l,a]}a[0]=0;for(let l=1;l<=s;++l){let i=t[l]-t[l-1],c=0;this.nGramWidths.forEach(m=>{c+=this.getNumNGrams(i,m)}),this.preserveShort&&i>0&&c===0&&(c=1),a[l]=a[l-1]+c}let u=new Array(a[s]);for(let l=0;l<s;++l){let i=t[l],c=a[l];if(this.nGramWidths.forEach(m=>{let f=t[l+1]-t[l],d=this.getNumNGrams(f,m);this.createNGrams(e,i,u,c,d,m),c+=d}),this.preserveShort&&c===a[l]){let m=t[l+1]-t[l];if(m===0)continue;let f=m+2*this.padWidth;this.createNGrams(e,i,u,c,1,f)}}return[u,a]}};function kl(r,e,t,n,o,s,a,u){return new Ub(t,n,o,s,a,u).compute(r,e)}p();function BG(r,e,t,n){if(!r.length)return;if(e.length===0){for(let s=0;s<r.length;++s)n.push(r.subarray(s,s+1));return}if(e.length===1){let s=e[0],a=r.indexOf(s);for(;a!==-1;){let u=r.subarray(0,a);(!t||u.length!==0)&&n.push(u),r=r.subarray(a+1),a=r.indexOf(s)}(!t||r.length!==0)&&n.push(r);return}let o=0;for(let s=0;s<r.length+1;s++)if(s===r.length||e.indexOf(r[s])!==-1){let a=r.subarray(o,s);(!t||a.length!==0)&&n.push(a),o=s+1}}function El(r,e,t){let n=r.length,o=[],s=0,a=0,u=new Array(n);for(let f=0;f<n;++f){let d=o.length;BG(r[f],e,t,o);let g=o.length-d;u[f]=g,s+=g,a=Math.max(a,g)}let l=v.getArrayFromDType("int32",s*2),i=new Array(s),c=[n,a],m=0;for(let f=0;f<n;++f)for(let d=0;d<u[f];++d)l[m*2]=f,l[m*2+1]=d,i[m]=o[m],++m;return[l,i,c]}p();function $l(r,e){let t=v.getArrayFromDType("int32",r.length);for(let n=0;n<r.length;++n)t[n]=v.fingerPrint64(r[n]).modulo(e).getLowBitsUnsigned();return t}p();var Wb=Oe(((r,e)=>r-e)),VG=au(((r,e,t,n)=>({real:r-t,imag:e-n}))),bVe=Le("Sub",Wb,VG);p();function KT(r,e){let t=new Array(r.rank);for(let o=0;o<t.length;o++)t[o]=r.shape[o]*e[o];let n=xe(t,r.dtype);for(let o=0;o<n.values.length;++o){let s=n.indexToLoc(o),a=new Array(r.rank);for(let l=0;l<a.length;l++)a[l]=s[l]%r.shape[l];let u=r.locToIndex(a);n.values[o]=r.values[u]}return n}p();var Al=(r,e)=>{let t=e.value-r.value;return t===0?r.index-e.index:t};function jT(r,e,t=0,n=r.length-1){for(;n>t;){if(n-t>600){let u=n-t+1,l=e-t+1,i=Math.log(u),c=.5*Math.exp(2*i/3),m=.5*Math.sqrt(i*c*(u-c)/u)*Math.sign(l-u/2),f=Math.max(t,Math.floor(e-l*c/u+m)),d=Math.min(n,Math.floor(e+(u-l)*c/u+m));jT(r,e,f,d)}let o=r[e],s=t,a=n;for(v.swap(r,t,e),Al(r[n],o)>0&&v.swap(r,t,n);s<a;){for(v.swap(r,s,a),s++,a--;Al(r[s],o)<0;)s=s+1;for(;Al(r[a],o)>0;)a=a-1}Al(r[t],o)===0?v.swap(r,t,a):(a=a+1,v.swap(r,a,n)),a<=e&&(t=a+1),e<=a&&(n=a-1)}}function XT(r,e,t,n,o){let s=e[e.length-1],[a,u]=[r.length/s,s],l=v.getTypedArrayFromDType(t,a*n),i=v.getTypedArrayFromDType("int32",a*n);for(let m=0;m<a;m++){let f=m*u,d=r.subarray(f,f+u),g=new Array(d.length);d.forEach((I,N)=>g[N]={value:I,index:N}),n<g.length&&(jT(g,n),g=g.slice(0,n)),o&&g.sort(Al);let y=m*n,x=l.subarray(y,y+n),b=i.subarray(y,y+n);for(let I=0;I<n;I++)x[I]=g[I].value,b[I]=g[I].index}let c=e.slice();return c[c.length-1]=n,[xe(c,t,l),xe(c,"int32",i)]}p();function Rl(r,e,t,n){let o=v.parseAxisParam(e,t)[0],s=[1,t[0],1];for(let g=0;g<o;g++)s[0]*=t[g];s[1]=t[o];for(let g=o+1;g<t.length;g++)s[2]*=t[g];let a=new Map,u=new Int32Array(t[o]),l=new dr(s,n,r),i=[],c=s[0]===1&&s[2]===1;for(let g=0;g<t[o];g++){let y;if(c)y=r[g].toString();else{let b=[];for(let I=0;I<s[0];I++)for(let N=0;N<s[2];N++)b.push(l.get(I,g,N));y=b.join(",")}let x=a.get(y);if(x!=null)u[g]=x;else{let b=a.size;a.set(y,b),u[g]=b,i.push(g)}}let m=s.slice();m[1]=a.size;let f=new dr(m,n);i.forEach((g,y)=>{for(let x=0;x<s[0];x++)for(let b=0;b<s[2];b++)f.set(l.get(x,g,b),x,y,b)});let d=t.slice();return d[o]=m[1],{outputValues:f.values,outputShape:d,indices:u}}var{addImpl:YT,bincountImpl:tf,bincountReduceImpl:QT,bitwiseAndImpl:ZT,castImpl:JT,ceilImpl:e_,concatImpl:t_,equalImpl:r_,expImpl:n_,expm1Impl:o_,floorImpl:s_,gatherNdImpl:a_,gatherV2Impl:i_,greaterImpl:u_,greaterEqualImpl:l_,lessImpl:p_,lessEqualImpl:c_,linSpaceImpl:m_,logImpl:f_,maxImpl:d_,maximumImpl:h_,minimumImpl:g_,multiplyImpl:x_,negImpl:y_,notEqualImpl:b_,prodImpl:w_,raggedGatherImpl:v_,raggedRangeImpl:S_,raggedTensorToTensorImpl:I_,rangeImpl:C_,rsqrtImpl:N_,scatterImpl:T_,sigmoidImpl:__,simpleAbsImpl:rf,sliceImpl:k_,sparseFillEmptyRowsImpl:E_,sparseReshapeImpl:$_,sparseSegmentReductionImpl:nf,sqrtImpl:A_,staticRegexReplaceImpl:R_,stridedSliceImpl:D_,stringNGramsImpl:F_,stringSplitImpl:O_,stringToHashBucketFastImpl:P_,subImpl:M_,tileImpl:L_,topKImpl:B_,transposeImpl:ta,uniqueImpl:V_}=Gb;p();p();function zb(r,e){return["x","y","z","w","u","v"].slice(0,e).map(t=>`${r}.${t}`)}function Xe(r,e){return e===1?[r]:zb(r,e)}function U_(r,e){if(r===1)return"rc";let t="";for(let n=0;n<r;n++)t+=e[n],n<r-1&&(t+=",");return t}var of=class{constructor(e){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.enableShapeUniforms=$e(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let t=Xe("rc",this.rank),n=ue(this.rank),o=this.getOutOfBoundsCondition(t),s=this.getSetup(t),a=this.getOutput(t);this.userCode=`
        void main() {
          ${n} rc = getOutputCoords();

          if(${o}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${a}));
          }
        }
      `}}getSourceCoordsArr(e){let t=[];for(let n=0;n<=1;n++)for(let o=0;o<=1;o++){let s=`${n===0?"r":"rp1"}, ${o===0?"c":"cp1"}`;for(let a=2;a<this.rank;a++)s=`${e[e.length-1-a]},`+s;t.push(s)}return t}getOutOfBoundsCondition(e){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let t="";for(let n=this.rank-2;n<this.rank;n++)t+=`${e[n]} >= ${this.enableShapeUniforms?`outShape[${n}]`:this.outputShape[n]}`,n<this.rank-1&&(t+="||");return t}getSetup(e){if(this.rank===1)return"";let t=e.slice(-2),n=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],o=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${t[0]};
      int c = ${t[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${n};
      bool rEdge = rp1 >= ${o};
    `}getOutput(e){let t=this.getSourceCoordsArr(e);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${t[0]}),
            cEdge ? 0. : getA(${t[1]}),
            rEdge ? 0. : getA(${t[2]}),
            rEdge || cEdge ? 0. : getA(${t[3]})`}};p();var uu=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length);let n="";for(let o=0;o<4;o++){let s="thisRC = rc;";o%2===1&&(s+="thisRC.z += 1;"),o>1&&(s+="thisRC.y += 1;"),n+=`
        ${s}
        ${o>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${o}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${o>0?"}":""}
      `}this.userCode=`
      ${UG(t,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?Zi():Qi(e)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":e[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":e[2]};

        ${n}

        setOutput(result);
      }
    `}};function UG(r,e){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${e?QN(["r","c","d"],"inputShape"):Mr(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}p();var sf=class{constructor(e){this.gpgpu=e,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(e,t,n){let o=G_(t,n),s=z_(e,o,n);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=W_(e,o,this.gpgpu.gl,this.gpgpu.textureConfig,n);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let l=this.freeTextures[s].pop();return this.usedTextures[s].push(l),l}let u;return o===yt.PACKED_2X2_FLOAT32?u=this.gpgpu.createPackedMatrixTexture(e[0],e[1]):o===yt.PACKED_2X2_FLOAT16?u=this.gpgpu.createFloat16PackedMatrixTexture(e[0],e[1]):o===yt.UNPACKED_FLOAT32?u=this.gpgpu.createFloat32MatrixTexture(e[0],e[1]):o===yt.UNPACKED_FLOAT16?u=this.gpgpu.createFloat16MatrixTexture(e[0],e[1]):o===yt.PACKED_4X1_UNSIGNED_BYTE&&(u=this.gpgpu.createUnsignedBytesMatrixTexture(e[0],e[1])),this.usedTextures[s].push(u),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),u}releaseTexture(e,t,n,o){if(this.freeTextures==null)return;let s=G_(n,o),a=z_(t,s,o);a in this.freeTextures||(this.freeTextures[a]=[]);let u=W_(t,s,this.gpgpu.gl,this.gpgpu.textureConfig,o),l=R().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");l!==-1&&this._numBytesAllocated>l?(this.gpgpu.deleteMatrixTexture(e.texture),this._numBytesAllocated-=u):(this.freeTextures[a].push(e),this.numFreeTextures++,this._numBytesFree+=u),this.numUsedTextures--;let i=this.usedTextures[a],c=i&&i.indexOf(e);if(c==null||c<0)throw new Error("Cannot release a texture that was never provided by this texture manager");i[c]=i[i.length-1],i.pop(),this.log()}log(){if(!this.logEnabled)return;let e=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${e})`);let t=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*t)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let e in this.freeTextures)this.freeTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});for(let e in this.usedTextures)this.usedTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function WG(r,e){let t=r;if(e===t.R32F)return 4;if(e===t.R16F)return 2;if(e===t.RGBA32F)return 16;if(e===r.RGBA)return 16;if(e===t.RGBA16F)return 8;if(e===t.RGBA8)return 4;throw new Error(`Unknown internal format ${e}`)}function W_(r,e,t,n,o){let s=GG(e,n),a;if(o){let[l,i]=Jr(r[0],r[1]);a=l*i}else{let[l,i]=Qs(r[0],r[1]);a=l*i}let u=WG(t,s);return a*u}function GG(r,e){switch(r){case yt.PACKED_2X2_FLOAT32:return xb(e);case yt.PACKED_2X2_FLOAT16:return yb(e);case yt.UNPACKED_FLOAT32:return db(e);case yt.UNPACKED_FLOAT16:return hb(e);case yt.PACKED_4X1_UNSIGNED_BYTE:return gb(e);default:throw new Error(`Unknown physical texture type ${r}`)}}function zG(r){return R().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?yt.PACKED_2X2_FLOAT32:yt.UNPACKED_FLOAT32:r?yt.PACKED_2X2_FLOAT16:yt.UNPACKED_FLOAT16}function G_(r,e){if(r===Ct.UPLOAD)return yt.PACKED_2X2_FLOAT32;if(r===Ct.RENDER||r==null)return zG(e);if(r===Ct.DOWNLOAD||r===Ct.PIXELS)return yt.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function z_(r,e,t){return`${r[0]}_${r[1]}_${e}_${t}`}p();var bt=class{constructor(e,t){this.variableNames=["A"],this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${t}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},it="if (isnan(x)) return x;",H_="return x;",Hb="return abs(x);";var q_="return (x >= 0.0) ? x : (exp(x) - 1.0);",K_=it+`
  return (x < 0.0) ? 0.0 : x;
`,j_=it+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,tn="return x;",X_="return 1.0 / (1.0 + exp(-1.0 * x));";p();var Q_="return x;",Z_=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,J_=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,e1=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,t1="return 1.0 / (1.0 + exp(-1.0 * x));",jt=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${t}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};p();var af=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length);let t=e.length,n=Xe("rc",t),o=ue(t),s=U_(t,n),a=n.slice(-2),u=t<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${o} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${u}));
      }
    `}};var qG=Zr.whereImpl,KG=1e-7,jG=1e-4,uf={};function XG(r){return r in uf||(uf[r]={}),uf[r]}var YG=R().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),QG=600;function ZG(){return R().global.screen==null?1024:R().global.screen.height*R().global.screen.width*window.devicePixelRatio*QG/1024/1024}var Dl=class r extends an{nextDataId(){return r.nextDataId++}constructor(e){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!R().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let t;if(e!=null){if(e instanceof ou)t=e;else{let n=ar(R().getNumber("WEBGL_VERSION"),e);t=new ou(n)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let n=ar(R().getNumber("WEBGL_VERSION"));t=new ou(n),this.binaryCache=XG(R().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=t,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new sf(this.gpgpu),this.numMBBeforeWarning=ZG(),this.texData=new Ro(this,Dr())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(e,t,n,o,s,a){let u=this.makeTensorInfo(t,n),l=this.texData.get(u.dataId);l.isPacked=!1,l.texture={texture:e,texShape:[o,s]},l.texShape=[o,s];let i=vl(t),c=new Sl(i,!1,a),m=this.runWebGLProgram(c,[u],n,[[o,s]]);return m.shape=t,l.texture=null,this.disposeIntermediateTensorInfo(u),m.dataId}write(e,t,n){if((R().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||R().getBool("DEBUG"))&&this.checkNumericalProblems(e),n==="complex64"&&e!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let o={id:this.nextDataId()};return this.texData.set(o,{shape:t,dtype:n,values:e,usage:Ct.UPLOAD,refCount:1}),o}refCount(e){return this.texData.has(e)?this.texData.get(e).refCount:0}incRef(e){let t=this.texData.get(e);t.refCount++}decRef(e){if(this.texData.has(e)){let t=this.texData.get(e);t.refCount--}}move(e,t,n,o,s){if(R().getBool("DEBUG")&&this.checkNumericalProblems(t),o==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(e,{shape:n,dtype:o,values:t,usage:Ct.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(e){this.disposeData(e.dataId)}readSync(e){let t=this.texData.get(e),{values:n,dtype:o,complexTensorInfos:s,slice:a,shape:u,isPacked:l}=t;if(a!=null){let f;l?f=new jt(u,tn):f=new bt(u,tn);let d=this.runWebGLProgram(f,[{dataId:e,shape:u,dtype:o}],o),g=this.readSync(d.dataId);return this.disposeIntermediateTensorInfo(d),g}if(n!=null)return this.convertAndCacheOnCPU(e);if(o==="string")return n;let i=this.activeTimers!=null,c;i&&(c=v.now());let m;if(o==="complex64"){let f=this.readSync(s.real.dataId),d=this.readSync(s.imag.dataId);m=_.mergeRealAndImagArrays(f,d)}else m=this.getValuesFromTexture(e);return i&&(this.downloadWaitMs+=v.now()-c),this.convertAndCacheOnCPU(e,m)}async read(e){if(this.pendingRead.has(e)){let g=this.pendingRead.get(e);return new Promise(y=>g.push(y))}let t=this.texData.get(e),{values:n,shape:o,slice:s,dtype:a,complexTensorInfos:u,isPacked:l}=t;if(s!=null){let g;l?g=new jt(o,tn):g=new bt(o,tn);let y=this.runWebGLProgram(g,[{dataId:e,shape:o,dtype:a}],a),x=this.read(y.dataId);return this.disposeIntermediateTensorInfo(y),x}if(n!=null)return this.convertAndCacheOnCPU(e);if(R().getBool("DEBUG")&&!R().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&R().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let i=null,c;if(a!=="complex64"&&R().get("WEBGL_BUFFER_SUPPORTED")){c=this.decode(e);let g=this.texData.get(c.dataId);i=this.gpgpu.createBufferFromTexture(g.texture.texture,...xl(o))}this.pendingRead.set(e,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let m;if(a==="complex64"){let g=await Promise.all([this.read(u.real.dataId),this.read(u.imag.dataId)]),y=g[0],x=g[1];m=_.mergeRealAndImagArrays(y,x)}else if(i==null)m=this.getValuesFromTexture(e);else{let g=v.sizeFromShape(o);m=this.gpgpu.downloadFloat32MatrixFromBuffer(i,g)}if(c!=null&&this.disposeIntermediateTensorInfo(c),i!=null){let g=this.gpgpu.gl;j(g,()=>g.deleteBuffer(i))}let f=this.convertAndCacheOnCPU(e,m),d=this.pendingRead.get(e);return this.pendingRead.delete(e),d.forEach(g=>g(f)),this.pendingDisposal.has(e)&&(this.pendingDisposal.delete(e),this.disposeData(e)&&Dr().removeDataId(e,this),this.pendingDeletes--),f}readToGPU(e,t={}){let n=this.texData.get(e),{values:o,shape:s,slice:a,dtype:u,isPacked:l,texture:i}=n;if(u==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let d;l?d=new jt(s,tn):d=new bt(s,tn);let g=this.runWebGLProgram(d,[{dataId:e,shape:s,dtype:u}],u),y=this.readToGPU(g,t);return this.disposeIntermediateTensorInfo(g),y}if(i==null)throw o!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let c=this.decode(e,t.customTexShape),m=Dr().makeTensorFromTensorInfo(c),f=this.texData.get(c.dataId);return Object.assign({tensorRef:m},f.texture)}bufferSync(e){let t=this.readSync(e.dataId);if(e.dtype==="string")try{let n=t.map(o=>v.decodeString(o));return xe(e.shape,e.dtype,n)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return xe(e.shape,e.dtype,t)}checkNumericalProblems(e){if(e!=null)for(let t=0;t<e.length;t++){let n=e[t];if(!AN(n))throw R().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${n} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${n} cannot be represented on this device.`)}}getValuesFromTexture(e){let{shape:t,dtype:n,isPacked:o}=this.texData.get(e),s=v.sizeFromShape(t);if(R().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let f=this.decode(e),d=this.texData.get(f.dataId),g=this.gpgpu.downloadMatrixFromPackedTexture(d.texture.texture,...xl(t)).subarray(0,s);return this.disposeIntermediateTensorInfo(f),g}let a=R().getBool("WEBGL_PACK")&&o===!0,u=a?vl(t):t,l=a?new Ym(u):new Xm(u),i=this.runWebGLProgram(l,[{shape:u,dtype:n,dataId:e}],"float32"),c=this.texData.get(i.dataId),m=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(c.texture.texture,c.texShape[0],c.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(i),m}timerAvailable(){return R().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(e){let t=this.activeTimers,n=[],o=!1;this.programTimersStack==null?(this.programTimersStack=n,o=!0):this.activeTimers.push(n),this.activeTimers=n,e();let s=v.flatten(this.activeTimers.map(l=>l.query)).filter(l=>l!=null),a=v.flatten(this.activeTimers.map(l=>l.name)).filter(l=>l!=null);this.activeTimers=t,o&&(this.programTimersStack=null);let u={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(R().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let l=await Promise.all(s);u.kernelMs=v.sum(l),u.getExtraProfileInfo=()=>l.map((i,c)=>({name:a[c],ms:i})).map(i=>`${i.name}: ${i.ms}`).join(", ")}else u.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,u})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return R().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:v.now(),endMs:null}}endTimer(e){return R().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),e):(e.endMs=v.now(),e)}async getQueryTime(e){if(R().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(e);let t=e;return t.endMs-t.startMs}disposeData(e,t=!1){if(this.pendingDisposal.has(e))return!1;if(!this.texData.has(e))return!0;if(t?this.texData.get(e).refCount=0:this.texData.get(e).refCount--,!t&&this.texData.get(e).refCount>0)return!1;if(this.pendingRead.has(e))return this.pendingDisposal.add(e),this.pendingDeletes++,!1;this.releaseGPUData(e);let{complexTensorInfos:n}=this.texData.get(e);return n!=null&&(this.disposeData(n.real.dataId,t),this.disposeData(n.imag.dataId,t)),this.texData.delete(e),!0}releaseGPUData(e){let{texture:t,dtype:n,texShape:o,usage:s,isPacked:a,slice:u}=this.texData.get(e),l=u&&u.origDataId||e,i=this.dataRefCount.get(l);i>1?this.dataRefCount.set(l,i-1):(this.dataRefCount.delete(l),t!=null&&(this.numBytesInGPU-=this.computeBytes(o,n),this.textureManager.releaseTexture(t,o,s,a)));let c=this.texData.get(e);c.texture=null,c.texShape=null,c.isPacked=!1,c.slice=null}getTexture(e){return this.uploadToGPU(e),this.texData.get(e).texture.texture}getDataInfo(e){return this.texData.get(e)}shouldExecuteOnCPU(e,t=YG){return R().getBool("WEBGL_CPU_FORWARD")&&e.every(n=>this.texData.get(n.dataId).texture==null&&v.sizeFromShape(n.shape)<t)}getGPGPUContext(){return this.gpgpu}where(e){_.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let t=e.dataSync();return qG(e.shape,t)}packedUnaryOp(e,t,n){let o=new jt(e.shape,t),s=this.compileAndRun(o,[e],n);return Dr().makeTensorFromTensorInfo(s)}abs(e){if(this.shouldExecuteOnCPU([e])&&e.dtype!=="complex64"){let o=rf(this.texData.get(e.dataId).values);return this.makeOutput(e.shape,e.dtype,o)}if(R().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(e,Hb,e.dtype);let t=new bt(e.shape,Hb),n=this.compileAndRun(t,[e]);return Dr().makeTensorFromTensorInfo(n)}makeTensorInfo(e,t,n){let o;if(t==="string"&&n!=null&&n.length>0&&v.isString(n[0])){let s=n.map(a=>v.encodeString(a));o=this.write(s,e,t)}else o=this.write(n,e,t);return this.texData.get(o).usage=null,{dataId:o,shape:e,dtype:t}}makeOutput(e,t,n){return Dr().makeTensorFromTensorInfo(this.makeTensorInfo(e,t,n),this)}unpackTensor(e){let t=new af(e.shape);return this.runWebGLProgram(t,[e],e.dtype)}packTensor(e){let t=new of(e.shape);return this.runWebGLProgram(t,[e],e.dtype,null,!0)}packedReshape(e,t){let n=[vo(e.shape),...So(e.shape)],o={dtype:e.dtype,shape:n,dataId:e.dataId},s=[vo(t),...So(t)],a=new uu(s,n),u=!0,l=[n],i=this.runWebGLProgram(a,[o],e.dtype,l,u);return{dataId:i.dataId,shape:t,dtype:i.dtype}}decode(e,t){let n=this.texData.get(e),{isPacked:o,shape:s,dtype:a}=n;if(t!=null){let f=v.sizeFromShape(s),d=t[0]*t[1]*4;v.assert(f<=d,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let u=vl(s),l;o?l=new jm(u):l=new Km(u);let i=!0,c=[t??xl(u)],m=this.runWebGLProgram(l,[{shape:u,dtype:a,dataId:e}],a,c,i,t);return{dtype:a,shape:s,dataId:m.dataId}}runWebGLProgram(e,t,n,o,s=!1,a){let u=this.makeTensorInfo(e.outputShape,n),l=this.texData.get(u.dataId);if(e.packedOutput&&(l.isPacked=!0),e.outPackingScheme===wo.DENSE){let b=a??xl(e.outputShape);l.texShape=b.map(I=>I*2)}if(e.outTexUsage!=null&&(l.usage=e.outTexUsage),v.sizeFromShape(u.shape)===0)return l.values=v.getTypedArrayFromDType(u.dtype,0),u;let i=[],c=t.map(b=>{if(b.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let I=this.texData.get(b.dataId);if(I.texture==null){if(!e.packedInputs&&v.sizeFromShape(b.shape)<=R().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:b.shape,texData:null,isUniform:!0,uniformValues:I.values};e.packedInputs&&(I.isPacked=!0,I.shape=b.shape)}if(this.uploadToGPU(b.dataId),!!I.isPacked!=!!e.packedInputs)b=I.isPacked?this.unpackTensor(b):this.packTensor(b),i.push(b),I=this.texData.get(b.dataId);else if(I.isPacked&&!Zs(I.shape,b.shape)){let N=b,k=b.shape;b.shape=I.shape,b=this.packedReshape(b,k),i.push(b),I=this.texData.get(b.dataId),N.shape=k}return{shape:b.shape,texData:I,isUniform:!1}});this.uploadToGPU(u.dataId);let m={shape:u.shape,texData:l,isUniform:!1},f=sT(e,c,m),d=this.getAndSaveBinary(f,()=>nT(this.gpgpu,e,c,m)),g=this.activeTimers!=null,y;g&&(y=this.startTimer()),R().get("ENGINE_COMPILE_ONLY")||oT(this.gpgpu,d,c,m,o),i.forEach(b=>this.disposeIntermediateTensorInfo(b)),g&&(y=this.endTimer(y),this.activeTimers.push({name:e.constructor.name,query:this.getQueryTime(y)}));let x=R().getNumber("WEBGL_FLUSH_THRESHOLD");if(x>0){let b=v.now();b-this.lastGlFlushTime>x&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=b)}if(!R().getBool("WEBGL_LAZILY_UNPACK")&&l.isPacked&&s===!1){let b=this.unpackTensor(u);return this.disposeIntermediateTensorInfo(u),b}return u}compileAndRun(e,t,n,o,s=!1){return n=n||t[0].dtype,this.runWebGLProgram(e,t,n,o,s)}getAndSaveBinary(e,t){return e in this.binaryCache||(this.binaryCache[e]=t()),this.binaryCache[e]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(R().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(t=>{this.gpgpu.deleteProgram(this.binaryCache[t].webGLProgram),delete this.binaryCache[t]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=le(()=>{if(!R().get("WEBGL_RENDER_FLOAT32_ENABLED")){let e=R().getBool("DEBUG");R().set("DEBUG",!1);let t=this.abs(re(1e-8)).dataSync()[0];if(R().set("DEBUG",e),t>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?KG:jG}uploadToGPU(e){let t=this.texData.get(e),{shape:n,dtype:o,values:s,texture:a,usage:u,isPacked:l}=t;if(a!=null)return;let i=this.activeTimers!=null,c;i&&(c=v.now());let m=t.texShape;if(m==null&&(m=zN(n,l),t.texShape=m),s!=null){let f=vl(n),d,g=m[1],y=m[0],x=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(l||!x)&&([g,y]=Jr(m[0],m[1])),l?d=new Qm(f,x):d=new Sl(f,x);let b=x?[y,g]:m,I=this.makeTensorInfo(b,o),N=this.texData.get(I.dataId);x?N.usage=Ct.PIXELS:N.usage=Ct.UPLOAD,N.texShape=b,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(I.dataId),g,y,s);let k=[[y,g]],D=this.runWebGLProgram(d,[I],o,k,!0),O=this.texData.get(D.dataId);t.texShape=O.texShape,t.isPacked=O.isPacked,t.usage=O.usage,R().get("ENGINE_COMPILE_ONLY")?this.disposeData(D.dataId):(t.texture=O.texture,t.values=null,this.texData.delete(D.dataId)),this.disposeIntermediateTensorInfo(I),i&&(this.uploadWaitMs+=v.now()-c)}else{let f=this.acquireTexture(m,u,o,l);t.texture=f}}convertAndCacheOnCPU(e,t){let n=this.texData.get(e),{dtype:o}=n;return t!=null&&(n.values=JG(t,o)),n.values}acquireTexture(e,t,n,o){if(this.numBytesInGPU+=this.computeBytes(e,n),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(e,t,o)}computeBytes(e,t){return e[0]*e[1]*v.bytesPerElement(t)}checkCompileCompletion(){for(let[,e]of Object.entries(this.binaryCache))this.checkCompletion_(e)}async checkCompileCompletionAsync(){let e=[];if(this.gpgpu.parallelCompilationExtension){for(let[,t]of Object.entries(this.binaryCache))e.push(this.checkCompletionAsync_(t));return Promise.all(e)}else{for(let[,t]of Object.entries(this.binaryCache)){let n=new Promise(o=>{try{this.checkCompletion_(t),o(!0)}catch(s){throw s}});e.push(n)}return Promise.all(e)}}async checkCompletionAsync_(e){return this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(e):(await $y(),this.checkCompletionAsync_(e))}checkCompletion_(e){if(this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(e.webGLProgram)),this.gpgpu.gl.getShaderParameter(e.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(lb(e.source,this.gpgpu.gl.getShaderInfoLog(e.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let e of Object.values(this.binaryCache)){this.gpgpu.buildVao(e.webGLProgram);let{variablesLocations:t,customUniformLocations:n,infLoc:o,nanLoc:s,outShapeLocation:a,outShapeStridesLocation:u,outTexShapeLocation:l}=fb(this.gpgpu,e.program,e.webGLProgram);e.variablesLocations=t,e.customUniformLocations=n,e.infLoc=o,e.nanLoc=s,e.outShapeLocation=a,e.outShapeStridesLocation=u,e.outTexShapeLocation=l}}createTensorFromGPUData(e,t,n){e.channels=e.channels||"RGBA";let{texture:o,height:s,width:a,channels:u}=e,l=Dr().backend;if(!l.gpgpu.gl.isTexture(o))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let i=l.writeTexture(o,t,n,s,a,u);return Dr().makeTensorFromDataId(i,t,n,l)}};Dl.nextDataId=0;function JG(r,e){if(e==="float32"||e==="complex64")return r;if(e==="int32"||e==="bool"){let t=e==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let n=0;n<t.length;++n)t[n]=Math.round(r[n]);return t}else throw new Error(`Unknown dtype ${e}`)}oo.isBrowser()&&ac("webgl",()=>new Dl,2);p();p();p();p();p();var lu=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var Xt=class{constructor(e,t,n){this.variableNames=["A","B"],this.outputShape=_.assertAndGetBroadcastShape(t,n),this.enableShapeUniforms=$e(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${e}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};p();var ur=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var ir=class{constructor(e,t,n,o=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=_.assertAndGetBroadcastShape(t,n);let s=this.outputShape.length;this.enableShapeUniforms=$e(s);let a="";if(o)if(s===0||v.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${ue(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let l=Xe("coords",s);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${e}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}};p();p();function Ye(r){let{inputs:e,backend:t}=r,{x:n}=e;return t.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}var r1={kernelName:pn,backendName:"webgl",kernelFunc:Ye};function Yt(r){let{inputs:e,backend:t}=r,{real:n,imag:o}=e,s=t.makeTensorInfo(n.shape,"complex64"),a=t.texData.get(s.dataId),u=Ye({inputs:{x:n},backend:t}),l=Ye({inputs:{x:o},backend:t});return a.complexTensorInfos={real:u,imag:l},s}var n1={kernelName:Pu,backendName:"webgl",kernelFunc:Yt};p();var qb="return (a < 0.) ? b * a : a;",Kb=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function ez(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{alpha:s}=n,a=t.makeTensorInfo([],"float32",v.createScalarValue(s,"float32")),u=R().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new ir(Kb,o.shape,a.shape):new Xt(qb,o.shape,a.shape),l=t.runWebGLProgram(u,[o,a],"float32");return t.disposeIntermediateTensorInfo(a),l}var o1={kernelName:es,backendName:"webgl",kernelFunc:ez};p();var jb="return (a < 0.) ? b * a : a;",Xb=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function tz(r){let{inputs:e,backend:t}=r,{x:n,alpha:o}=e,s=R().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new ir(Xb,n.shape,o.shape):new Xt(jb,n.shape,o.shape);return t.runWebGLProgram(s,[n,o],"float32")}var s1={kernelName:cs,backendName:"webgl",kernelFunc:tz};var Er="if (isnan(x)) return x;";function Z({opSnippet:r,packedOpSnippet:e,cpuKernelImpl:t,dtype:n}){return({inputs:o,backend:s})=>{let{x:a}=o,u=s,l=n||a.dtype;if(u.shouldExecuteOnCPU([a])&&t!=null){let m=u.texData.get(a.dataId),f=t(m.values,l);return u.makeTensorInfo(a.shape,l,f)}let i=R().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&e!=null,c;return i?c=new jt(a.shape,e):c=new bt(a.shape,r),u.runWebGLProgram(c,[a],l)}}function ke({opSnippet:r,packedOpSnippet:e,checkOutOfBounds:t=!1,supportsComplex:n=!1,cpuKernelImpl:o,dtype:s}){return({inputs:a,backend:u})=>{let{a:l,b:i}=a,c=u;if(n&&l.dtype==="complex64"){let g=c.texData.get(l.dataId),y=c.texData.get(i.dataId),[x,b]=[[g.complexTensorInfos.real,y.complexTensorInfos.real],[g.complexTensorInfos.imag,y.complexTensorInfos.imag]].map(N=>{let[k,$]=N,D={dataId:k.dataId,dtype:k.dtype,shape:l.shape},O={dataId:$.dataId,dtype:$.dtype,shape:i.shape},P=new Xt(r,l.shape,i.shape);return c.runWebGLProgram(P,[D,O],$t(k.dtype,$.dtype))}),I=Yt({inputs:{real:x,imag:b},backend:c});return c.disposeIntermediateTensorInfo(x),c.disposeIntermediateTensorInfo(b),I}let m=s||$t(l.dtype,i.dtype);if((l.dtype==="string"||i.dtype==="string"||c.shouldExecuteOnCPU([l,i]))&&o!=null){let g=c.texData.get(l.dataId).values,y=c.texData.get(i.dataId).values,x=l.dtype==="string"?_.fromUint8ToStringArray(g):g,b=l.dtype==="string"?_.fromUint8ToStringArray(y):y,[I,N]=o(l.shape,i.shape,x,b,m),k=c.makeTensorInfo(N,m),$=c.texData.get(k.dataId);return $.values=I,k}let f=R().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&e!=null,d;return f?d=new ir(e,l.shape,i.shape,t):d=new Xt(r,l.shape,i.shape),c.runWebGLProgram(d,[l,i],m)}}function In(r,e=!1){if(r==="linear")return e?Q_:H_;if(r==="relu")return e?J_:K_;if(r==="elu")return e?Z_:q_;if(r==="relu6")return e?e1:j_;if(r==="prelu")return e?Xb:jb;if(r==="leakyrelu")return e?Kb:qb;if(r==="sigmoid")return e?t1:X_;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}p();var pu=class{constructor(e,t,n,o=!1,s=!1,a=!1,u=null,l=!1,i=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=n,this.enableShapeUniforms=$e(this.outputShape.length);let c=o?e[1]:e[2],m=Math.ceil(c/2),f=o?"i * 2, rc.y":"rc.y, i * 2",d=s?"rc.z, i * 2":"i * 2, rc.z",g=o?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],y=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],x="",b="";u&&(l?x=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${u}
        }`:i?x=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${u}
        }`:x=`vec4 activation(vec4 x) {
          ${u}
        }`,b="result = activation(result);");let I=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),l&&this.variableNames.push("preluActivationWeights"),i&&this.variableNames.push("leakyreluAlpha");let N="rc.x",k="rc.x";e[0]<t[0]?N=`imod(rc.x, ${e[0]})`:t[0]<e[0]&&(k=`imod(rc.x, ${t[0]})`),this.userCode=`
      ${x}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${m}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${N};
        int batchB = ${k};
        for (int i = 0; i < ${m}; i++) {
          vec4 a = getMatrixA(batchA, ${f});
          vec4 b = getMatrixB(batchB, ${d});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${g[0]} * ${y[0]});
          result += (${g[1]} * ${y[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${I}

        ${b}

        setOutput(result);
      }
    `}};p();p();var Yb={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},Fl=class{constructor(e,t,n){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=_.assertAndGetBroadcastShape(t,n),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${e}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var a1="return a * b;";function Ol(r){let{inputs:e,backend:t}=r,{a:n,b:o}=e,s=_.upcastType(n.dtype,o.dtype);if(n.dtype==="complex64"){let u=t.texData.get(n.dataId),l=t.texData.get(o.dataId),i=new Fl(Yb.REAL,n.shape,o.shape),c=new Fl(Yb.IMAG,n.shape,o.shape),m=[{dataId:u.complexTensorInfos.real.dataId,dtype:u.complexTensorInfos.real.dtype,shape:n.shape},{dataId:u.complexTensorInfos.imag.dataId,dtype:u.complexTensorInfos.imag.dtype,shape:n.shape},{dataId:l.complexTensorInfos.real.dataId,dtype:l.complexTensorInfos.real.dtype,shape:o.shape},{dataId:l.complexTensorInfos.imag.dataId,dtype:l.complexTensorInfos.imag.dtype,shape:o.shape}],f=t.runWebGLProgram(i,m,"float32"),d=t.runWebGLProgram(c,m,"float32"),g=Yt({inputs:{real:f,imag:d},backend:t});return t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(d),g}if(t.shouldExecuteOnCPU([n,o])){let u=t.texData.get(n.dataId),l=t.texData.get(o.dataId),[i,c]=x_(n.shape,o.shape,u.values,l.values,s),m=t.makeTensorInfo(c,s),f=t.texData.get(m.dataId);return f.values=i,m}let a;return R().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new ir(a1,n.shape,o.shape):a=new Xt(a1,n.shape,o.shape),t.runWebGLProgram(a,[n,o],s)}var i1={kernelName:Hn,backendName:"webgl",kernelFunc:Ol};p();p();function u1(r,e,t){let n=[vo(r.shape),...So(r.shape)],o={dtype:r.dtype,shape:n,dataId:r.dataId},s=[vo(e),...So(e)],a=new uu(s,n),u=!0,l=[n],i=t.runWebGLProgram(a,[o],r.dtype,l,u);return{dataId:i.dataId,shape:e,dtype:i.dtype}}function W(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{shape:s}=n,a=t,u=v.sizeFromShape(o.shape),l=v.inferFromImplicitShape(s,u),i=v.sizeFromShape(l);v.assert(u===i,()=>`The new shape (${l}) has ${i} elements and the old shape (${o.shape}) has ${u} elements. The new shape and old shape must have the same number of elements.`);let c=a.texData.get(o.dataId);return c.isPacked&&!Zs(o.shape,l)&&!(c.texture!==null&&Zs(c.shape,l))?u1(o,l,a):(a.incRef(o.dataId),{dataId:o.dataId,shape:l,dtype:o.dtype})}var l1={kernelName:ni,backendName:"webgl",kernelFunc:W};p();p();p();p();var Pl=class{constructor(e,t){this.variableNames=["x"];let{windowSize:n,batchSize:o,inSize:s,outSize:a}=e;this.outputShape=[o,a];let u=Math.floor(n/4)*4,l=n%4,i="sumValue += dot(values, ones);";if(t!=null){let m=1/t;i=`sumValue += dot(values * ${v.isInt(m)?m.toPrecision(2):m}, ones);`}let c="";s%n>0&&(c=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${c}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${i}
        }

        int inIdx = inOffset + ${u};
        if (${l===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${i}
        } else if (${l===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${i}
        } else if (${l===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${i}
        }
        setOutput(sumValue);
      }
    `}};p();var lf=class{constructor(e,t){this.variableNames=["x"];let{windowSize:n,batchSize:o,inSize:s,outSize:a}=e;this.outputShape=[o,a];let u="0.0",l="";t==="prod"?u="1.0":t==="min"?(u="1.0 / 1e-20",l="min"):t==="max"&&(u="-1.0 / 1e-20",l="max");let i=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="sum"?i="sumValue":t==="prod"?i="prodValue":t==="all"?i="allValue":t==="any"&&(i="anyValue");let c=Math.floor(n/4)*4,m=n%4,f=`
      if (${t==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${t==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${l}(values, minMaxValue);
        if (${t==="min"} || ${t==="max"}) {
          minMaxValue = ${l}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,d="vec4";t==="all"?(u="1.0",f=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,d="bvec4"):t==="any"&&(u="0.0",f=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,d="bvec4");let g="";s%n>0&&(g=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${u};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${g}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        vec4 minMaxValue = vec4(${u});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          ${d} values = ${d}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${f}
        }

        int inIdx = inOffset + ${c};
        if (${m===1}) {
          ${d} values = ${d}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${f}
        } else if (${m===2}) {
          ${d} values = ${d}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${f}
        } else if (${m===3}) {
          ${d} values = ${d}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${f}
        }
        setOutput(${i});
      }
    `}};function nz(r){let e=[];for(;e.length===0||e[e.length-1].outSize!==1;){let t=e.length?e[e.length-1].outSize:r[1],n=_.computeOptimalWindowSize(t);e.push({inSize:t,windowSize:n,outSize:Math.ceil(t/n)})}return e}function lr(r,e,t,n){let o=nz(r.shape),s=r;for(let a=0;a<o.length;a++){let{inSize:u,windowSize:l,outSize:i}=o[a],c,m;t==="mean"?c=a===0?new Pl({windowSize:l,inSize:u,batchSize:r.shape[0],outSize:i},u):new Pl({windowSize:l,inSize:u,batchSize:r.shape[0],outSize:i}):c=new lf({windowSize:l,inSize:u,batchSize:r.shape[0],outSize:i},t),m=s,s=n.runWebGLProgram(c,[s],e),m.dataId!==r.dataId&&n.disposeIntermediateTensorInfo(m)}return s}p();p();var pf=class{constructor(e,t){this.variableNames=["A"];let n=new Array(e.length);for(let a=0;a<n.length;a++)n[a]=e[t[a]];this.outputShape=n,this.rank=n.length;let o=ue(this.rank),s=oz(t);this.userCode=`
    void main() {
      ${o} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function oz(r){let e=r.length;if(e>6)throw Error(`Transpose for rank ${e} is not yet supported`);let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],n=new Array(e);for(let o=0;o<r.length;o++)n[r[o]]=t[o];return n.join()}p();var cf=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let n=new Array(e.length);for(let c=0;c<n.length;c++)n[c]=e[t[c]];if(this.outputShape=n,this.rank=n.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let o=ue(this.rank),s=zb("rc",this.rank),a=new Array(this.rank);for(let c=0;c<t.length;c++)a[t[c]]=s[c];let u=`vec2(${a.slice(-2).join()})`,l=`++${s[this.rank-1]} < ${n[this.rank-1]}`,i=`getChannel(getA(${a.join()}), ${u})`;this.userCode=`
    void main() {
      ${o} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${i};
      if(${l}) {
        result[1] = ${i};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${n[this.rank-2]}) {
        result[2] = ${i};
        if(${l}) {
          result[3] = ${i};
        }
      }
      setOutput(result);
    }
    `}};function Io(r,e,t){let n=R().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new cf(r.shape,e):new pf(r.shape,e);return t.runWebGLProgram(n,[r],r.dtype)}function p1(r,e,t,n){let o=e,s=r.shape.length,a=v.parseAxisParam(o,r.shape),u=a,l=_.getAxesPermutation(u,s),i=l!=null,c=r;i&&(c=Io(r,l,n),u=_.getInnerMostAxes(u.length,s)),_.assertAxesAreInnerMostDims("sum",u,s);let[m,f]=_.computeOutAndReduceShapes(c.shape,u),d=m;t&&(d=_.expandShapeToKeepDim(m,a));let g=v.sizeFromShape(f),x=v.sizeFromShape(r.shape)/g,b=W({inputs:{x:c},attrs:{shape:[x,g]},backend:n}),I=Rs(r.dtype),N=lr(b,I,"sum",n),k=W({inputs:{x:N},attrs:{shape:d},backend:n});return n.disposeIntermediateTensorInfo(b),n.disposeIntermediateTensorInfo(N),i&&n.disposeIntermediateTensorInfo(c),k}function ra(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n;return p1(o,s,a,t)}var c1={kernelName:"Sum",backendName:"webgl",kernelFunc:ra};p();function Be(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{perm:s}=n,a=t,u=o.shape.length,l=new Array(u);for(let c=0;c<l.length;c++)l[c]=o.shape[s[c]];let i;if(a.shouldExecuteOnCPU([o])){let m=a.texData.get(o.dataId).values,f=ta(m,o.shape,o.dtype,s,l);i=a.makeTensorInfo(l,o.dtype);let d=a.texData.get(i.dataId);d.values=f}else i=Io(o,s,a);return i}var m1={kernelName:mn,backendName:"webgl",kernelFunc:Be};var Qb=1e3;function na({a:r,b:e,transposeA:t,transposeB:n,backend:o,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:u=0,activation:l=null}){let i=r.shape.length,c=e.shape.length,m=t?r.shape[i-2]:r.shape[i-1],f=n?e.shape[c-1]:e.shape[c-2],d=t?r.shape[i-1]:r.shape[i-2],g=n?e.shape[c-2]:e.shape[c-1],y=r.shape.slice(0,-2),x=e.shape.slice(0,-2),b=v.sizeFromShape(y),I=v.sizeFromShape(x),k=Cr.assertAndGetBroadcastShape(r.shape.slice(0,-2),e.shape.slice(0,-2)).concat([d,g]);v.assert(m===f,()=>`Error in matMul: inner shapes (${m}) and (${f}) of Tensors with shapes ${r.shape} and ${e.shape} and transposeA=${t} and transposeB=${n} must match.`);let $=t?[b,m,d]:[b,d,m],D=n?[I,g,f]:[I,f,g],O=W({inputs:{x:r},backend:o,attrs:{shape:$}}),P=W({inputs:{x:e},backend:o,attrs:{shape:D}}),F=[O,P],M=Math.max(b,I),U=t?O.shape[1]:O.shape[2],H=s!=null,X=a!=null,ae=l==="leakyrelu",pe=l!=null?In(l,!0):null,Ae=H||X||ae||pe!=null,ce;if((d===1||g===1)&&U>Qb&&Ae===!1){let Qe=O,pt=P;t&&(Qe=Be({inputs:{x:O},backend:o,attrs:{perm:[0,2,1]}}),F.push(Qe)),n&&(pt=Be({inputs:{x:P},backend:o,attrs:{perm:[0,2,1]}}),F.push(pt));let Rt=g!==1,tt=g===1,st=Qe;Rt&&(st=W({inputs:{x:Qe},backend:o,attrs:{shape:[M,U,1]}}),F.push(st));let Fe=g===1?2:1,wr=pt;tt&&(wr=W({inputs:{x:pt},backend:o,attrs:{shape:[M,1,U]}}),F.push(wr));let pr=Ol({inputs:{a:st,b:wr},backend:o});ce=ra({inputs:{x:pr},backend:o,attrs:{axis:Fe,keepDims:!0}}),F.push(pr)}else{let Qe=$t(r.dtype,e.dtype),pt=new pu($,D,[M,d,g],t,n,H,pe,X,ae),Rt=[O,P];if(s!=null&&Rt.push(s),X&&Rt.push(a),ae){let tt=o.makeTensorInfo([],"float32",v.createScalarValue(u,"float32"));Rt.push(tt),F.push(tt)}ce=o.runWebGLProgram(pt,Rt,Qe)}let De=W({inputs:{x:ce},backend:o,attrs:{shape:k}});F.push(ce);for(let Qe of F)o.disposeIntermediateTensorInfo(Qe);return De}function sz(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s,bias:a,preluActivationWeights:u}=e,{transposeA:l,transposeB:i,activation:c,leakyreluAlpha:m}=n;return na({a:o,b:s,transposeA:l,transposeB:i,backend:t,bias:a,preluActivationWeights:u,leakyreluAlpha:m,activation:c})}var f1={kernelName:Zn,backendName:"webgl",kernelFunc:sz};p();var d1="return abs(x);";function az(r){let{inputs:e,backend:t}=r,{x:n}=e;if(t.shouldExecuteOnCPU([n])&&n.dtype!=="complex64"){let s=t.texData.get(n.dataId),a=rf(s.values);return t.makeTensorInfo(n.shape,n.dtype,a)}let o;return R().getBool("WEBGL_PACK_UNARY_OPERATIONS")?o=new jt(n.shape,d1):o=new bt(n.shape,d1),t.runWebGLProgram(o,[n],n.dtype)}var h1={kernelName:"Abs",backendName:"webgl",kernelFunc:az};p();var iz=it+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,uz=Z({opSnippet:iz}),g1={kernelName:Ia,backendName:"webgl",kernelFunc:uz};p();var lz=it+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,pz=Z({opSnippet:lz}),x1={kernelName:Ca,backendName:"webgl",kernelFunc:pz};p();var y1="return a + b;",cz=ke({opSnippet:y1,packedOpSnippet:y1,supportsComplex:!0,cpuKernelImpl:YT}),b1={kernelName:"Add",backendName:"webgl",kernelFunc:cz};p();p();var mf=class{constructor(e,t){this.outputShape=[],this.outputShape=e,this.variableNames=t.map((s,a)=>`T${a}`);let n=[];this.variableNames.forEach(s=>{n.push(`float v${s} = get${s}AtOutCoords();`)});let o=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${n.join(`
        `)}

        float result = ${o};
        setOutput(result);
      }
    `}};p();var ff=class{constructor(e,t){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.variableNames=t.map((s,a)=>`T${a}`);let n=[];this.variableNames.forEach(s=>{n.push(`vec4 v${s} = get${s}AtOutCoords();`)});let o=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${n.join(`
        `)}

        vec4 result = ${o};
        setOutput(result);
      }
    `}};function df(r){let{inputs:e,backend:t}=r,n=e;if(n.length===1)return Ye({inputs:{x:n[0]},backend:t});if(n.length>R().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let l=Math.floor(n.length/2),i=df({inputs:n.slice(0,l),backend:t}),c=df({inputs:n.slice(l),backend:t});return df({inputs:[i,c],backend:t})}let o=n.map(l=>l.dtype).reduce((l,i)=>$t(l,i)),s=n.map(l=>l.shape),u=R().getBool("WEBGL_PACK")?new ff(n[0].shape,s):new mf(n[0].shape,s);return t.runWebGLProgram(u,n,o)}var w1={kernelName:Po,backendName:"webgl",kernelFunc:df};p();function mz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n,u=o.shape.length,l=v.parseAxisParam(s,o.shape),i=l,c=_.getAxesPermutation(i,u),m=o;c!=null&&(m=Be({inputs:{x:o},backend:t,attrs:{perm:c}}),i=_.getInnerMostAxes(i.length,u)),_.assertAxesAreInnerMostDims("all",i,u);let[f,d]=_.computeOutAndReduceShapes(m.shape,i),g=v.sizeFromShape(d),y=W({inputs:{x:m},backend:t,attrs:{shape:[-1,g]}}),x=lr(y,y.dtype,"all",t),b;if(a){let I=_.expandShapeToKeepDim(f,l);b=W({inputs:{x},backend:t,attrs:{shape:I}})}else b=W({inputs:{x},backend:t,attrs:{shape:f}});return t.disposeIntermediateTensorInfo(y),t.disposeIntermediateTensorInfo(x),c!=null&&t.disposeIntermediateTensorInfo(m),b}var v1={kernelName:"All",backendName:"webgl",kernelFunc:mz};p();function fz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n,u=o.shape.length,l=v.parseAxisParam(s,o.shape),i=l,c=_.getAxesPermutation(i,u),m=o;c!=null&&(m=Be({inputs:{x:o},backend:t,attrs:{perm:c}}),i=_.getInnerMostAxes(i.length,u)),_.assertAxesAreInnerMostDims("any",i,u);let[f,d]=_.computeOutAndReduceShapes(m.shape,i),g=v.sizeFromShape(d),y=W({inputs:{x:m},backend:t,attrs:{shape:[-1,g]}}),x=lr(y,y.dtype,"any",t),b;if(a){let I=_.expandShapeToKeepDim(f,l);b=W({inputs:{x},backend:t,attrs:{shape:I}})}else b=W({inputs:{x},backend:t,attrs:{shape:f}});return t.disposeIntermediateTensorInfo(y),t.disposeIntermediateTensorInfo(x),c!=null&&t.disposeIntermediateTensorInfo(m),b}var S1={kernelName:"Any",backendName:"webgl",kernelFunc:fz};p();p();p();var hf=class{constructor(e,t,n){this.variableNames=["A"];let{windowSize:o,batchSize:s,outSize:a}=e;n||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let u=t==="max"?">":"<",l=n?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${o}; i++) {
          int inIdx = ${l};
          float candidate = getA(batch, inIdx);
          if (candidate ${u} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};p();var gf=class{constructor(e,t,n,o){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,v.assert(e.length>2,()=>`Packed arg${n.charAt(0).toUpperCase()+n.slice(1)} supports only inputs with rank above 2.`);let s=e[e.length-1],a=Math.ceil(s/t);this.outputShape=e.slice(0,-1),a>1&&this.outputShape.push(a),o||this.variableNames.push("bestIndicesA");let u=this.outputShape,l=u.length,i=ue(l),c=Xe("coords",l),m,f;if(a===1){f=l+1;let P=ue(f);m=`
        ${P} sourceLocR = ${P}(${c.join()}, 0);
        ++${c[l-1]};
        ${P} sourceLocG = ${P}(${c.join()}, 0);
        ++${c[l-2]};
        ${P} sourceLocA = ${P}(${c.join()}, 0);
        --${c[l-1]};
        ${P} sourceLocB = ${P}(${c.join()}, 0);
        --${c[l-2]};`}else f=l,m=`
        ${i} sourceLocR = coords;
        ++${c[l-1]};
        ${i} sourceLocG = coords;
        ++${c[l-2]};
        ${i} sourceLocA = coords;
        --${c[l-1]};
        ${i} sourceLocB = coords;
        --${c[l-2]};`;let d=["x","y","z","w","u","v"].slice(0,f),g="."+d[f-1],y=d.map(P=>"int "+P),x=Xe("sourceLocR",f-1).concat("inIdx.r"),b=Xe("sourceLocG",f-1).concat("inIdx.g"),I=Xe("sourceLocB",f-1).concat("inIdx.b"),N=Xe("sourceLocA",f-1).concat("inIdx.a"),k=n==="max"?"greaterThan":"lessThan",$=o?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${b.join()}),
                             getBestIndicesAChannel(${I.join()}),
                             getBestIndicesAChannel(${N.join()})));`,D=`vec4(
            getAChannel(${x.join()}),
            hasNextCol ? getAChannel(${b.join()}) : 0.,
            hasNextRow ? getAChannel(${I.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${N.join()}) : 0.)`,O=o?"":`
      float getBestIndicesAChannel(${y.join()}) {
        return getChannel(getBestIndicesA(${d.join()}),
                                          vec2(${d.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${y.join()}) {
        return getChannel(getA(${d.join()}),
                               vec2(${d.slice(-2).join()}));
      }
      ${O}
      void main() {
        ${i} coords = getOutputCoords();
        bool hasNextCol = ${c[l-1]} < ${u[l-1]-1};
        bool hasNextRow = ${c[l-2]} < ${u[l-2]-1};
        ${m}
        ivec4 srcIdx = ivec4(sourceLocR${g}, sourceLocG${g},
          sourceLocB${g}, sourceLocA${g}) * ${t};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${D};

        for (int i = 0; i < ${t}; i++) {
          inIdx = srcIdx;
          ${$}
          vec4 candidate = ${D};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${k}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function I1(r,e,t,n=null){let o=e.shape[0],s=e.shape[1];n!=null&&(o=n.shape[0],s=n.shape[1]);let a=_.computeOptimalWindowSize(s),u={windowSize:a,inSize:s,batchSize:o,outSize:Math.ceil(s/a)},l=new hf(u,t,n==null),i=[e];n!=null&&i.push(n);let c=r.runWebGLProgram(l,i,"int32");if(c.shape[1]===1)return c;let m=I1(r,e,t,c);return r.disposeIntermediateTensorInfo(c),m}function C1(r,e,t,n=null){let o=n!=null?n.shape:e.shape,s=o[o.length-1],a=_.computeOptimalWindowSize(s),u=new gf(o,a,t,n==null),l=n==null?[e]:[e,n],i=r.runWebGLProgram(u,l,"int32");if(i.shape.length===e.shape.length){let c=C1(r,e,t,i);return r.disposeIntermediateTensorInfo(i),c}return i}function xf(r,e,t,n){let o=[t];if(_.assertAxesAreInnerMostDims("arg"+n.charAt(0).toUpperCase()+n.slice(1),o,e.shape.length),!R().getBool("WEBGL_PACK_REDUCE")||e.shape.length<=2){let s=[],a=r.texData.get(e.dataId),u=a!==null&&a.isPacked,l=e;u&&(l=r.unpackTensor(e),s.push(l));let[i,c]=_.computeOutAndReduceShapes(l.shape,o),m=v.sizeFromShape(c),f=W({inputs:{x:l},backend:r,attrs:{shape:[-1,m]}});s.push(f);let d=I1(r,f,n);s.push(d);let g=W({inputs:{x:d},backend:r,attrs:{shape:i}});return s.forEach(y=>r.disposeIntermediateTensorInfo(y)),g}return C1(r,e,n)}function dz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s}=n,a=v.parseAxisParam(s,o.shape),u=_.getAxesPermutation(a,o.shape.length),l=o,i=[];u!=null&&(l=Be({inputs:{x:o},backend:t,attrs:{perm:u}}),i.push(l),a=_.getInnerMostAxes(a.length,l.shape.length)),_.assertAxesAreInnerMostDims("argMax",[a[0]],l.shape.length);let c=xf(t,l,a[0],"max");return i.forEach(m=>t.disposeIntermediateTensorInfo(m)),c}var N1={kernelName:Na,backendName:"webgl",kernelFunc:dz};p();function hz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s}=n,a=v.parseAxisParam(s,o.shape),u=_.getAxesPermutation(a,o.shape.length),l=o,i=[];u!=null&&(l=Be({inputs:{x:o},backend:t,attrs:{perm:u}}),i.push(l),a=_.getInnerMostAxes(a.length,l.shape.length)),_.assertAxesAreInnerMostDims("argMin",[a[0]],l.shape.length);let c=xf(t,l,a[0],"min");return i.forEach(m=>t.disposeIntermediateTensorInfo(m)),c}var T1={kernelName:Ta,backendName:"webgl",kernelFunc:hz};p();var gz=it+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,xz=Z({opSnippet:gz}),_1={kernelName:_a,backendName:"webgl",kernelFunc:xz};p();var yz=it+"return log(x + sqrt(x * x + 1.0));",bz=Z({opSnippet:yz}),k1={kernelName:ka,backendName:"webgl",kernelFunc:bz};p();var wz=it+`
  return atan(x);
`,vz=Z({opSnippet:wz}),E1={kernelName:Ea,backendName:"webgl",kernelFunc:vz};p();var Sz=lu+`
  return atan(a, b);
`,Iz=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+ur+`
  return result;
`,Cz=ke({opSnippet:Sz,packedOpSnippet:Iz}),$1={kernelName:Aa,backendName:"webgl",kernelFunc:Cz};p();var Nz=it+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,Tz=Z({opSnippet:Nz}),A1={kernelName:$a,backendName:"webgl",kernelFunc:Tz};p();p();var Lr=class{constructor(e,t,n,o=!1,s=!1){if(this.variableNames=["x"],t==="avg"&&n)throw new Error("Cannot compute positions for average pool.");let a=e.filterWidth,u=e.strideHeight,l=e.strideWidth,i=e.dilationHeight,c=e.dilationWidth,m=e.effectiveFilterHeight,f=e.effectiveFilterWidth,d=e.padInfo.top,g=e.padInfo.left;this.outputShape=e.outShape;let y=t==="avg",x=`((batch  * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + d`,b=`(xR * ${e.inWidth} + xC) * ${e.inChannels} + d`,I="0.0";if(y||(I="-1.0 / 1e-20"),n){this.userCode=`
        const ivec2 strides = ivec2(${u}, ${l});
        const ivec2 pads = ivec2(${d}, ${g});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${m};
              wR += ${i}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f};
                wC += ${c}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${o?s?x:b:`wR * ${f} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let N="max",k=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(k="avgValue / max(count, 1.0)");let $=Math.floor(a/4)*4,D=a%4,O=`
      if (${y}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${N}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${u}, ${l});
      const ivec2 pads = ivec2(${d}, ${g});
      const float initializationValue = ${I};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${I});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${m};
            wR += ${i}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${$}; wC += 4) {
            int xC = xCCorner + wC * ${c};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              getValue(batch, xR, xC + 3 * ${c}, d)
            );

            ${O}
          }

          int xC = xCCorner + ${$};
          if (${D===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${O}
          } else if (${D===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              initializationValue,
              initializationValue
            );

            ${O}
          } else if (${D===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              initializationValue
            );

            ${O}
          }
        }
        setOutput(${k});
      }
    `}},Co=class{constructor(e,t,n,o=!1,s=!1){if(this.variableNames=["x"],t==="avg"&&n)throw new Error("Cannot compute positions for average pool.");let a=e.filterWidth,u=e.strideDepth,l=e.strideHeight,i=e.strideWidth,c=e.dilationDepth,m=e.dilationHeight,f=e.dilationWidth,d=e.effectiveFilterDepth,g=e.effectiveFilterHeight,y=e.effectiveFilterWidth,x=e.padInfo.front,b=e.padInfo.top,I=e.padInfo.left;this.outputShape=e.outShape;let N=t==="avg",k="0.0";if(N||(k="-1.0 / 1e-20"),n){this.userCode=`
        const ivec3 strides =
            ivec3(${u}, ${l}, ${i});
        const ivec3 pads = ivec3(${x}, ${b}, ${I});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${d};
              wD += ${c}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${e.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${g};
                wR += ${m}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${y};
                  wC += ${f}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${o?s?`(((batch * ${e.inDepth} + xD) * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`((xD * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`wD * ${g} * ${y} +
                      wR * ${y} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let $="max",D=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(D="avgValue / max(count, 1.0)");let O=Math.floor(a/4)*4,P=a%4,F=`
      if (${N}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${$}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${u}, ${l}, ${i});
      const ivec3 pads = ivec3(${x}, ${b}, ${I});
      const float initializationValue = ${k};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${k});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${d};
            wD += ${c}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${g};
            wR += ${m}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${O}; wC += 4) {
              int xC = xCCorner + wC * ${f};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${f}, ch),
                getValue(batch, xD, xR, xC + 2 * ${f}, ch),
                getValue(batch, xD, xR, xC + 3 * ${f}, ch)
              );

              ${F}
            }

            int xC = xCCorner + ${O};
            if (${P===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${F}
            } else if (${P===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${f}, ch),
                initializationValue,
                initializationValue
              );

              ${F}
            } else if (${P===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${f}, ch),
                getValue(batch, xD, xR, xC + 2 * ${f}, ch),
                initializationValue
              );

              ${F}
            }
          }
        }
        setOutput(${D});
      }
    `}};function _z(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;en(o,"avgPool");let{filterSize:s,strides:a,pad:u,dimRoundingMode:l}=n,i=1;v.assert(_.eitherStridesOrDilationsAreOne(a,i),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let c=_.computePool2DInfo(o.shape,s,a,i,u,l);if(c.filterWidth===1&&c.filterHeight===1&&v.arraysEqual(c.inShape,c.outShape))return Ye({inputs:{x:o},backend:t});let m=new Lr(c,"avg",!1);return t.runWebGLProgram(m,[o],"float32")}var R1={kernelName:Mo,backendName:"webgl",kernelFunc:_z};p();function kz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,dimRoundingMode:l,dataFormat:i}=n,c=[1,1,1],m=_.computePool3DInfo(o.shape,s,a,c,u,l,i),f=new Co(m,"avg",!1);return t.runWebGLProgram(f,[o],"float32")}var D1={kernelName:Ra,backendName:"webgl",kernelFunc:kz};p();p();var yf=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,a=e.dilationHeight,u=e.dilationWidth,l=e.effectiveFilterHeight,i=e.effectiveFilterWidth,c=l-1-e.padInfo.top,m=i-1-e.padInfo.left,f=1/(t*n);this.userCode=`
      const ivec2 pads = ivec2(${c}, ${m});
      const float avgMultiplier = float(${f});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${l};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${i};
            wC+= ${u}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},bf=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterDepth,n=e.filterHeight,o=e.filterWidth,s=e.strideDepth,a=e.strideHeight,u=e.strideWidth,l=e.dilationDepth,i=e.dilationHeight,c=e.dilationWidth,m=e.effectiveFilterDepth,f=e.effectiveFilterHeight,d=e.effectiveFilterWidth,g=m-1-e.padInfo.front,y=f-1-e.padInfo.top,x=d-1-e.padInfo.left,b=1/(t*n*o);this.userCode=`
      const ivec3 pads = ivec3(${g}, ${y}, ${x});
      const float avgMultiplier = float(${b});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${m};
            wD += ${l}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${f};
              wR += ${i}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${d};
                wC += ${c}) {
              float dyC = float(dyCCorner + wC) / ${u}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function Ez(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,a=s,{filterSize:u,strides:l,pad:i,dimRoundingMode:c}=n,m=[1,1,1],f=_.computePool3DInfo(a.shape,u,l,m,i,c),d=new bf(f);return t.runWebGLProgram(d,[o],a.dtype)}var F1={kernelName:Fp,backendName:"webgl",kernelFunc:Ez};p();function $z(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,a=s;en([o,s],"avgPoolGrad");let{filterSize:u,strides:l,pad:i}=n,c=_.computePool2DInfo(a.shape,u,l,1,i),m=new yf(c);return t.runWebGLProgram(m,[o],a.dtype)}var O1={kernelName:Dp,backendName:"webgl",kernelFunc:$z};p();function Az(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s}=e,{transposeA:a,transposeB:u}=n;return na({a:o,b:s,transposeA:a,transposeB:u,backend:t})}var P1={kernelName:Lo,backendName:"webgl",kernelFunc:Az};p();p();var wf=class{constructor(e,t,n,o,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],_.assertAndGetBroadcastShape(e,t),_.assertAndGetBroadcastShape(e,n);let u="0.0";o!=null&&(_.assertAndGetBroadcastShape(e,o),this.variableNames.push("offset"),u="getOffsetAtOutCoords()");let l="1.0";s!=null&&(_.assertAndGetBroadcastShape(e,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${u};
        float scale = ${l};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};p();var vf=class{constructor(e,t,n,o,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],_.assertAndGetBroadcastShape(e,t),_.assertAndGetBroadcastShape(e,n);let u="vec4(0.0)";o!=null&&(_.assertAndGetBroadcastShape(e,o),this.variableNames.push("offset"),u="getOffsetAtOutCoords()");let l="vec4(1.0)";s!=null&&(_.assertAndGetBroadcastShape(e,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        vec4 offset = ${u};
        vec4 scale = ${l};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var Rz=({inputs:r,backend:e,attrs:t})=>{let{x:n,mean:o,variance:s,offset:a,scale:u}=r;v.assert(o.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),v.assert(a==null||o.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),v.assert(u==null||o.shape.length===u.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:l}=t;l==null&&(l=.001);let i=[n,o,s],c=null;a!=null&&(c=a.shape,i.push(a));let m=null;u!=null&&(m=u.shape,i.push(u));let f=R().getBool("WEBGL_PACK_NORMALIZATION")?new vf(n.shape,o.shape,s.shape,c,m,l):new wf(n.shape,o.shape,s.shape,c,m,l);return e.runWebGLProgram(f,i,i[0].dtype)},M1={kernelName:Zo,backendName:"webgl",kernelFunc:Rz};p();p();p();var Sf=class{constructor(e){this.variableNames=["source"],this.outputShape=e,this.rank=e.length;let t=ue(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let n=Dz(this.rank),o,s=e.map((a,u)=>`sourceLoc.${Zb[u]} = start[${u}] + coords.${Zb[u]};`);o=`
        ${t} sourceLoc;
        ${t} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${o}
        setOutput(getSource(${n}));
      }
    `}},Zb=["x","y","z","w","u","v"];function Dz(r){if(r===1)return"sourceLoc";if(r<=6)return Zb.slice(0,r).map(e=>"sourceLoc."+e).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}p();var If=class{constructor(e){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let t=ue(this.rank),n=Xe("coords",this.rank),o=Xe("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${o.slice(-2).join()})`,a=`getChannel(getSource(${o.join()}), ${s})`,u=`
      result.x = ${a};
      if (++${n[this.rank-1]} < ${e[this.rank-1]}) {
        ++${o[this.rank-1]};
        result.y = ${a};
        --${o[this.rank-1]};
      }
    `,l=this.rank===1?"":`
      --${n[this.rank-1]};
      if (++${n[this.rank-2]} < ${e[this.rank-2]}) {
        ++${o[this.rank-2]};
        result.z = ${a};
        if (++${n[this.rank-1]} < ${e[this.rank-1]}) {
          ++${o[this.rank-1]};
          result.w = ${a};
        }
      }
    `,i=this.rank<=4?`sourceLoc = coords +
            ${t}(${e.map((c,m)=>`start[${m}]`).join()});`:e.map((c,m)=>`${o[m]} = ${n[m]} + start[${m}];`).join(`
`);this.userCode=`
      void main() {
        ${t} coords = getOutputCoords();
        ${t} sourceLoc;
        ${i}
        vec4 result = vec4(0.);
        ${u}
        ${l}
        setOutput(result);
      }
    `}};function Fz(r,e,t,n){let o=n.texData.get(r.dataId),s=n.makeTensorInfo(t,r.dtype),a=n.texData.get(s.dataId);Object.assign(a,o),a.refCount=1,a.shape=t,a.dtype=r.dtype;let u=at.computeFlatOffset(e,v.computeStrides(r.shape));o.slice&&(u+=o.slice.flatOffset),a.slice={flatOffset:u,origDataId:o.slice&&o.slice.origDataId||r.dataId};let l=n.dataRefCount.get(a.slice.origDataId)||1;return n.dataRefCount.set(a.slice.origDataId,l+1),s}function Br(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{begin:s,size:a}=n,[u,l]=at.parseSliceParams(o,s,a);if(at.assertParamsValid(o,u,l),v.sizeFromShape(l)===0)return t.makeTensorInfo(l,o.dtype,[]);if(t.shouldExecuteOnCPU([o])||o.dtype==="string"){let m=t.texData.get(o.dataId),f=k_(m.values,u,l,o.shape,o.dtype);return t.makeTensorInfo(l,o.dtype,f)}let{isPacked:i}=t.texData.get(o.dataId),c=at.isSliceContinous(o.shape,u,l);if(i||!c){let m=R().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new If(l):new Sf(l),f=[u];return t.runWebGLProgram(m,[o],o.dtype,f)}return t.uploadToGPU(o.dataId),Fz(o,u,l,t)}var L1={kernelName:ys,backendName:"webgl",kernelFunc:Br};var Oz=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,crops:a}=n;v.assert(o.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let u=s.reduce((I,N)=>I*N),l=_.getReshaped(o.shape,s,u),i=_.getPermuted(l.length,s.length),c=_.getReshapedPermuted(o.shape,s,u),m=_.getSliceBeginCoords(a,s.length),f=_.getSliceSize(c,a,s.length),d=[],g=W({inputs:{x:o},backend:t,attrs:{shape:l}}),y=Be({inputs:{x:g},backend:t,attrs:{perm:i}}),x=W({inputs:{x:y},backend:t,attrs:{shape:c}}),b=Br({inputs:{x},backend:t,attrs:{begin:m,size:f}});return d.push(g),d.push(y),d.push(x),d.forEach(I=>t.disposeIntermediateTensorInfo(I)),b},B1={kernelName:Da,backendName:"webgl",kernelFunc:Oz};p();function Pz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,weights:s}=e,{size:a}=n,u=t.readSync(o.dataId),l=t.readSync(s.dataId),i=tf(u,l,s.dtype,s.shape,a);return t.makeTensorInfo([a],s.dtype,i)}var V1={kernelName:Bo,backendName:"webgl",kernelFunc:Pz};p();var Mz=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,Lz=`
  return float(int(a.r) & int(b.r));
`;function Bz(r){let{inputs:e,backend:t}=r,{a:n,b:o}=e,s=R().getBool("WEBGL_PACK_BINARY_OPERATIONS"),a=R().getNumber("WEBGL_VERSION");if(t.shouldExecuteOnCPU([n,o])||a===1){let l=t.texData.get(n.dataId).values,i=t.texData.get(o.dataId).values,[c,m]=ZT(n.shape,o.shape,l,i,n.dtype),f=t.makeTensorInfo(m,n.dtype),d=t.texData.get(f.dataId);return d.values=c,f}let u;return s?u=new ir(Mz,n.shape,o.shape,!1):u=new Xt(Lz,n.shape,o.shape),t.runWebGLProgram(u,[n,o],n.dtype)}var U1={kernelName:Dn,backendName:"webgl",kernelFunc:Bz};p();function Vz(r){let{inputs:e,backend:t}=r,{s0:n,s1:o}=e,s=t.readSync(n.dataId),a=t.readSync(o.dataId),u=_.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return t.makeTensorInfo([u.length],"int32",Int32Array.from(u))}var W1={kernelName:Fa,backendName:"webgl",kernelFunc:Vz};p();p();var Uz="return float(a != b);",Jb=ke({opSnippet:Uz,cpuKernelImpl:b_,dtype:"bool"}),G1={kernelName:qn,backendName:"webgl",kernelFunc:Jb};p();function Cn(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.texData.get(n.dataId);return Ye({inputs:{x:o.complexTensorInfos.real},backend:t})}var z1={kernelName:Vu,backendName:"webgl",kernelFunc:Cn};p();var Wz="return float(int(x));";function H1(r,e){let t=new bt(r.shape,Wz),n=e.runWebGLProgram(t,[r],"int32");return{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}function ew(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dtype:s}=n;if(s==="complex64"){if(o.dtype==="complex64")return Ye({inputs:{x:o},backend:t});let a=Tr(o.shape),u=ew({inputs:{x:o},backend:t,attrs:{dtype:"float32"}}),l=Yt({inputs:{real:u,imag:a},backend:t});return a.dispose(),t.disposeIntermediateTensorInfo(u),l}if(o.dtype==="complex64"){let a=Cn({inputs:{input:o},backend:t}),u=ew({inputs:{x:a},backend:t,attrs:{dtype:s}});return t.disposeIntermediateTensorInfo(a),u}if(!v.hasEncodingLoss(o.dtype,s)){let a=Ye({inputs:{x:o},backend:t});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(t.shouldExecuteOnCPU([o])){let a=t.texData.get(o.dataId).values,[u,l,i]=JT(a,o.shape,o.dtype,s);return t.makeTensorInfo(u,l,i)}if(s==="int32")return H1(o,t);if(s==="bool"){let a=t.makeTensorInfo([],"bool",v.getTypedArrayFromDType("bool",1)),l=Jb({inputs:{a:o,b:a},backend:t});return t.disposeIntermediateTensorInfo(a),l}throw new Error(`Error in Cast: failed to cast ${o.dtype} to ${s}`)}var q1={kernelName:ln,backendName:"webgl",kernelFunc:ew};p();var K1="return ceil(x);",Gz=Z({opSnippet:K1,packedOpSnippet:K1,cpuKernelImpl:e_}),j1={kernelName:Fn,backendName:"webgl",kernelFunc:Gz};p();p();var Cf=class{constructor(e){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};p();var Nf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function zz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{clipValueMin:s,clipValueMax:a}=n,u;R().getBool("WEBGL_PACK_CLIP")?u=new Nf(o.shape):u=new Cf(o.shape);let l=[[s],[a]];return t.runWebGLProgram(u,[o],o.dtype,l)}var X1={kernelName:Vo,backendName:"webgl",kernelFunc:zz};p();p();var Tf=class{constructor(e){this.variableNames=["real","imag"],this.outputShape=e,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function Y1(r,e){return{dataId:e.dataId,dtype:e.dtype,shape:r.shape}}function Hz(r){let{inputs:e,backend:t}=r,{x:n}=e,o=t.texData.get(n.dataId),s=new Tf(n.shape),a=[Y1(n,o.complexTensorInfos.real),Y1(n,o.complexTensorInfos.imag)];return t.runWebGLProgram(s,a,a[0].dtype)}var Q1={kernelName:Op,backendName:"webgl",kernelFunc:Hz};p();p();p();var _f=class{constructor(e){this.outputShape=[],this.outputShape=_.computeOutShape(e,1),this.variableNames=e.map((a,u)=>`T${u}`);let t=new Array(e.length-1);t[0]=e[0][1];for(let a=1;a<t.length;a++)t[a]=t[a-1]+e[a][1];let n=[`if (yC < ${t[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<t.length;a++){let u=t[a-1];n.push(`else if (yC < ${t[a]}) setOutput(getT${a}(yR, yC-${u}));`)}let o=t.length,s=t[t.length-1];n.push(`else setOutput(getT${o}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${n.join(`
        `)}
      }
    `}};p();var Ef=class{constructor(e,t){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=_.computeOutShape(e,t);let n=this.outputShape,o=n.length,s=ue(o),a=Xe("coords",o),u=["x","y","z","w","u","v"].slice(0,o);this.variableNames=e.map((y,x)=>`T${x}`);let l=new Array(e.length-1);l[0]=e[0][t];for(let y=1;y<l.length;y++)l[y]=l[y-1]+e[y][t];let i=u[t],c=u.slice(-2),m=u.join(),f=`if (${i} < ${l[0]}) {
        return getChannel(
            getT0(${m}), vec2(${c.join()}));
        }`;for(let y=1;y<l.length;y++){let x=l[y-1];f+=`
        if (${i} < ${l[y]}  && ${i} >= ${l[y-1]}) {
          return getChannel(
            getT${y}(${kf(u,i,x)}),
            vec2(${kf(c,i,x)}));
        }`}let d=l.length,g=l[l.length-1];f+=`
        return getChannel(
          getT${d}(${kf(u,i,g)}),
          vec2(${kf(c,i,g)}));`,this.userCode=`
      float getValue(${u.map(y=>"int "+y)}) {
        ${f}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[o-1]} = ${a[o-1]} + 1;
        if (${a[o-1]} < ${n[o-1]}) {
          result.g = getValue(${a});
        }

        ${a[o-2]} = ${a[o-2]} + 1;
        if (${a[o-2]} < ${n[o-2]}) {
          result.a = getValue(${a});
        }

        ${a[o-1]} = ${a[o-1]} - 1;
        if (${a[o-2]} < ${n[o-2]} &&
            ${a[o-1]} < ${n[o-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}};function kf(r,e,t){let n=r.indexOf(e);return r.map((s,a)=>a===n?`${s} - ${t}`:s).join()}p();function oa(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.texData.get(n.dataId);return Ye({inputs:{x:o.complexTensorInfos.imag},backend:t})}var Z1={kernelName:Up,backendName:"webgl",kernelFunc:oa};function cu(r,e,t){let n=r[0].dtype;if(n==="complex64"){let d=r.map(I=>Cn({inputs:{input:I},backend:t})),g=r.map(I=>oa({inputs:{input:I},backend:t})),y=cu(d,e,t),x=cu(g,e,t),b=Yt({inputs:{real:y,imag:x},backend:t});return d.forEach(I=>t.disposeIntermediateTensorInfo(I)),g.forEach(I=>t.disposeIntermediateTensorInfo(I)),t.disposeIntermediateTensorInfo(y),t.disposeIntermediateTensorInfo(x),b}let o=t.shouldExecuteOnCPU(r);if(n==="string"&&(o=!0),o){let d=r.map(k=>{let D=[-1,v.sizeFromShape(k.shape.slice(e))];return W({inputs:{x:k},backend:t,attrs:{shape:D}})}),g=d.map(k=>({vals:t.readSync(k.dataId),shape:k.shape})),y=_.computeOutShape(d.map(k=>k.shape),1),x=d[0].shape[0]===1,b=t_(g,y,n,x),I=_.computeOutShape(r.map(k=>k.shape),e),N=t.makeTensorInfo(I,n,b);return d.forEach(k=>t.disposeIntermediateTensorInfo(k)),N}let s=r.filter(d=>v.sizeFromShape(d.shape)>0),a=R().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let d=a?new bt(r[0].shape,tn):new jt(r[0].shape,tn);return t.runWebGLProgram(d,r,n)}let u=R().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>u){let d=[];for(let y=0;y<s.length;y+=u){let x=s.slice(y,y+u);d.push(cu(x,e,t))}let g=cu(d,e,t);for(let y of d)t.disposeIntermediateTensorInfo(y);return g}if(a){let d=new Ef(s.map(g=>g.shape),e);return t.runWebGLProgram(d,s,n)}let{tensors2D:l,outShape:i}=qz(s,e,t),c=new _f(l.map(d=>d.shape)),m=t.runWebGLProgram(c,l,n);l.forEach(d=>t.disposeIntermediateTensorInfo(d));let f=W({inputs:{x:m},attrs:{shape:i},backend:t});return t.disposeIntermediateTensorInfo(m),f}function qz(r,e,t){let n=_.computeOutShape(r.map(s=>s.shape),e);return{tensors2D:r.map(s=>W({inputs:{x:s},attrs:{shape:[-1,v.sizeFromShape(s.shape.slice(e))]},backend:t})),outShape:n}}function tw(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n,s=v.parseAxisParam(o,e[0].shape)[0],a=e.map(i=>i.shape);_.assertParamsConsistent(a,s);let u=_.computeOutShape(e.map(i=>i.shape),s);if(v.sizeFromShape(u)===0)return t.makeTensorInfo(u,e[0].dtype,[]);let l=e.filter(i=>v.sizeFromShape(i.shape)>0);return l.length===1?Ye({inputs:{x:l[0]},backend:t}):cu(l,s,t)}var J1={kernelName:Oa,backendName:"webgl",kernelFunc:tw};p();p();var mu=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.outputShape=e.outShape;let a=e.padInfo.top,u=e.padInfo.left,l=e.strideHeight,i=e.strideWidth,c=e.dilationHeight,m=e.dilationWidth,f=e.filterHeight,d=e.filterWidth,g=Math.floor(e.inChannels/4)*4,y=e.inChannels%4,x=e.dataFormat==="channelsLast",b=x?1:2,I=x?2:3,N=x?3:1,k="",$="";n&&(o?k=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?k=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:k=`
          float activation(float x) {
            ${n}
          }
        `,$="result = activation(result);");let D=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${k}

      const ivec2 strides = ivec2(${l}, ${i});
      const ivec2 pads = ivec2(${a}, ${u});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${N}];

        ivec2 xRCCorner =
            ivec2(coords[${b}], coords[${I}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${f}; wR++) {
          int xR = xRCorner + wR * ${c};

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${d}; wC++) {
            int xC = xCCorner + wC * ${m};

            if (xC < 0 || xC >= ${e.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${g}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${x}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${y===1}) {

              if (${x}) {
                dotProd +=
                    getX(batch, xR, xC, ${g}) *
                    getW(wR, wC, ${g}, d2);
              } else {
                dotProd +=
                    getX(batch, ${g}, xR, xC) *
                    getW(wR, wC, ${g}, d2);
              }

            } else if (${y===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${g}, d2),
                getW(wR, wC, ${g} + 1, d2)
              );

              if (${x}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${g}),
                  getX(batch, xR, xC, ${g} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${g}, xR, xC),
                  getX(batch, ${g} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${y===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${g}, d2),
                getW(wR, wC, ${g} + 1, d2),
                getW(wR, wC, ${g} + 2, d2)
              );

              if (${x}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${g}),
                  getX(batch, xR, xC, ${g} + 1),
                  getX(batch, xR, xC, ${g} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${g}, xR, xC),
                  getX(batch, ${g} + 1, xR, xC),
                  getX(batch, ${g} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${D}
        ${$}
        setOutput(result);
      }
    `}},$f=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let t=e.padInfo.front,n=e.padInfo.top,o=e.padInfo.left,s=e.strideDepth,a=e.strideHeight,u=e.strideWidth,l=e.dilationDepth,i=e.dilationHeight,c=e.dilationWidth,m=e.filterDepth,f=e.filterHeight,d=e.filterWidth,g=Math.floor(e.inChannels/4)*4,y=e.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${a}, ${u});
      const ivec3 pads = ivec3(${t}, ${n}, ${o});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${m}; wF++) {
          int xF = xFCorner + wF * ${l};

          if (xF < 0 || xF >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${f}; wR++) {
            int xR = xRCorner + wR * ${i};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${d}; wC++) {
              int xC = xCCorner + wC * ${c};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${g}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${y===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${g}) *
                  getW(wF, wR, wC, ${g}, d2);
              } else if (${y===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${g}),
                  getX(batch, xF, xR, xC, ${g} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${g}, d2),
                  getW(wF, wR, wC, ${g} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${y===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${g}),
                  getX(batch, xF, xR, xC, ${g} + 1),
                  getX(batch, xF, xR, xC, ${g} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${g}, d2),
                  getW(wF, wR, wC, ${g} + 1, d2),
                  getW(wF, wR, wC, ${g} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};p();var fu=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=$e(this.outputShape.length);let a=e.padInfo.left,u=e.strideWidth,l=e.dilationWidth,i=e.filterHeight,c=e.filterWidth,m=c,f=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<c;x++)f+=`
           vec4 xTexelC${x*2};
           int xTexelC${x*2}Ready;
           vec4 xTexelC${x*2+1};
           int xTexelC${x*2+1}Ready;
           vec4 xC${x};`;f+=`
     for (int r = 0; r < ${i}; r++) {
      for (int d1 = 0; d1 < ${e.inChannels}; d1 += 2) {
       `;for(let x=0;x<c;x++)f+=`
           xTexelC${x*2} = vec4(0.0);
           xTexelC${x*2}Ready = 0;
           xTexelC${x*2+1} = vec4(0.0);
           xTexelC${x*2+1}Ready = 0;
           xC${x} = vec4(0.0);`;f+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let x=0;x<(m+1)/2;x++){let b=x*2;if(f+=`
           xC = xCCorner + ${b*l};
           `,u===1){if(b<c&&(a%2===1?(f+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                   xTexelC${b} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${b}.zw = vec2(0.0);
                   }
                   xTexelC${b}Ready = 1;
                 }
               `,l===1&&b>0?f+=`
                 xC${b} = vec4(xTexelC${b-2}.zw, xTexelC${b}.xy);
                 `:f+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${b} = vec4(previous.zw, xTexelC${b}.xy);
                   } else {
                     xC${b} = vec4(0.0, 0.0, xTexelC${b}.xy);
                   }
                   `):f+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                   xTexelC${b} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${b}.zw = vec2(0.0);
                   }
                   xTexelC${b}Ready = 1;
                 }

                 xC${b} = xTexelC${b};
                 `,b+1<c)){let I=a%2===0?v.nearestLargerEven(l):l;l%2===0&&a%2===1||l%2!==0&&a%2!==1?(f+=`
                   xCOffset = xC + imod(pads[1], 2) + ${I};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                     xTexelC${b+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${b+1}.zw = vec2(0.0);
                     }
                     xTexelC${b+1}Ready = 1;
                   }
                   `,l>1?f+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${b+1} = vec4(previous.zw, xTexelC${b+1}.xy);
                     } else {
                      xC${b+1} = vec4(0.0, 0.0, xTexelC${b+1}.xy);
                     }
                     `:f+=`
                     xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.xy);
                     `):I===1?f+=`
                     xC${b+1} = xTexelC${b};
                     `:f+=`
                     xCOffset = xC + ${I};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                       xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${b+1}.zw = vec2(0.0);
                       }
                       xTexelC${b+1}Ready = 1;
                     }

                     xC${b+1} = xTexelC${b+1};
                     `}}else b<c&&(a%2===1?(f+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                   xTexelC${b} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${b}.zw = vec2(0.0);
                   }
                   xTexelC${b}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${b+1}Ready == 0) {
                   xTexelC${b+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${b+1}.zw = vec2(0.0);
                   }
                   xTexelC${b+1}Ready = 1;
                 }

                 xC${b} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
               `,b+1<c&&(f+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${b+1} = vec4(xTexelC${b+1}.xy, final.xy);
                 `)):(f+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                   xTexelC${b} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${b}.zw = vec2(0.0);
                   }
                   xTexelC${b}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                   xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${b+1}.zw = vec2(0.);
                   }
                   xTexelC${b+1}Ready = 1;
                 }

                 xC${b} = vec4(
                   xTexelC${b}.xy, xTexelC${b+1}.xy);
               `,b+1<c&&(f+=`
                   xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
                 `)));b<c&&(f+=`
             wTexel = getW(r, ${b}, d1, d2);
             dotProd += xC${b}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${e.inChannels}) {
               dotProd += xC${b}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,b+1<c&&(f+=`
               wTexel = getW(r, ${b+1}, d1, d2);
               dotProd += xC${b+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${e.inChannels}) {
                 dotProd += xC${b+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}f+=`
     }
   `,f+=`
     }
   `,f+=`
     }
   `;let d="",g="";n&&(o?d=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${n}
         }`:s?d=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${n}
         }`:d=`vec4 activation(vec4 x) {
           ${n}
         }`,g="result = activation(result);");let y=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${d}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${f}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${y}
         ${g}
         setOutput(result);
       }
     `}};p();p();var Af=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=e,this.enableShapeUniforms=$e(this.outputShape.length);let{dataFormat:n}=t,o=We(),s=n==="channelsLast",a=s?1:2,u=s?2:3,l=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${e[2]} && pos < ${e[1]}) {`,i="";for(let c=0;c<=1;c++)for(let m=0;m<=1;m++)i+=`
          blockIndex = rc.z + ${m};
          pos = rc.y + ${c};

          ${l}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${u}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${c*2+m}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${c*2+m}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${i}

        ${o.output} = result;
      }
    `}};function Rf(r,e){let t=r.length;return t>=3?e?[...r.slice(0,-3),r[t-3]*r[t-2],r[t-1]]:[...r.slice(0,-3),r[t-3],r[t-2]*r[t-1]]:!e&&t===1&&r[0]>1?[r[0],1]:null}function Df({x:r,filter:e,convInfo:t,backend:n,bias:o=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:u=null}){let l=r.shape,i=n.texData.get(r.dataId),c=t.inChannels,m=l[0]*l[1]*l[2],f=t.outChannels,d=t.dataFormat==="channelsLast",g=!1,y=!1,x,b=[];if(s!=null){let k=Rf(s.shape,d);k!=null&&(s=W({inputs:{x:s},backend:n,attrs:{shape:k}}),b.push(s))}if(o!=null){let k=Rf(o.shape,d);k!=null&&(o=W({inputs:{x:o},backend:n,attrs:{shape:k}}),b.push(o))}if(!((m===1||f===1)&&c>Qb)&&i.isPacked&&d&&i.texture!=null&&l[2]%2!==0&&v.arraysEqual(i.shape.slice(-3),l.slice(-3))){let k=l[0]*l[1]*(l[2]+1),$={dataId:r.dataId,shape:[1,k,t.inChannels],dtype:r.dtype},D=i.shape;i.shape=i.shape.slice(),i.shape[i.shape.length-2]++,v.assert(Zs(i.shape,$.shape),()=>`packed reshape ${i.shape} to ${$.shape} isn't free`);let O=W({inputs:{x:e},backend:n,attrs:{shape:[1,t.inChannels,t.outChannels]}});b.push(O);let P=na({a:$,b:O,backend:n,transposeA:g,transposeB:y,bias:o,activation:u,preluActivationWeights:s,leakyreluAlpha:a}),F=n.texData.get(P.dataId);v.assert(F.isPacked,()=>"batchMatMul result is expected to be packed"),i.shape=D,F.shape=t.outShape,x=Ye({inputs:{x:P},backend:n}),x.shape=t.outShape,b.push(P)}else{let k=t.outHeight*t.outWidth,$=W({inputs:{x:r},backend:n,attrs:{shape:d?[t.batchSize,k,t.inChannels]:[t.batchSize,t.inChannels,k]}}),D=W({inputs:{x:e},backend:n,attrs:{shape:[1,t.inChannels,t.outChannels]}}),O=na({a:d?$:D,b:d?D:$,transposeA:!d,transposeB:y,backend:n,bias:o,activation:u,preluActivationWeights:s,leakyreluAlpha:a});x=W({inputs:{x:O},backend:n,attrs:{shape:t.outShape}}),b.push($),b.push(D),b.push(O)}for(let k of b)n.disposeIntermediateTensorInfo(k);return x}function Ff({x:r,filter:e,convInfo:t,backend:n,bias:o=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:u=null}){let{filterWidth:l,filterHeight:i,inChannels:c,outWidth:m,outHeight:f,dataFormat:d}=t,g=d==="channelsLast",y=l*i*c,x=f*m,b=[t.batchSize,y,x],I=!0,N=!1,k=[];if(s!=null){let De=Rf(s.shape,g);De!=null&&(s=W({inputs:{x:s},backend:n,attrs:{shape:De}}),k.push(s))}if(o!=null){let De=Rf(o.shape,g);De!=null&&(o=W({inputs:{x:o},backend:n,attrs:{shape:De}}),k.push(o))}let $=W({inputs:{x:e},backend:n,attrs:{shape:[1,y,v.sizeFromShape(e.shape)/y]}});k.push($);let D=new Af(b,t),O=[r.shape,[t.padInfo.top,t.padInfo.left],[t.strideHeight,t.strideWidth],[t.dilationHeight,t.dilationWidth],[t.inChannels],[t.filterWidth*t.inChannels],[t.outWidth]],P=n.runWebGLProgram(D,[r],"float32",O),F=W({inputs:{x:P},backend:n,attrs:{shape:b}});k.push(P),k.push(F);let M=o!=null,U=s!=null,H=u==="leakyrelu",X=u?In(u,!0):null,ae=new pu(g?F.shape:$.shape,g?$.shape:F.shape,g?[t.batchSize,x,t.outChannels]:[t.batchSize,t.outChannels,x],I,N,M,X,U,H),pe=g?[F,$]:[$,F];if(o&&pe.push(o),U&&pe.push(s),H){let De=n.makeTensorInfo([],"float32",v.createScalarValue(a,"float32"));pe.push(De),k.push(De)}let Ae=n.runWebGLProgram(ae,pe,"float32"),ce=W({inputs:{x:Ae},backend:n,attrs:{shape:t.outShape}});k.push(Ae);for(let De of k)n.disposeIntermediateTensorInfo(De);return ce}function Kz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dataFormat:l,dilations:i,dimRoundingMode:c}=n,m=_.convertConv2DDataFormat(l),f=_.computeConv2DInfo(o.shape,s.shape,a,i,u,c,!1,m),d;if(f.filterHeight===1&&f.filterWidth===1&&f.dilationHeight===1&&f.dilationWidth===1&&f.strideHeight===1&&f.strideWidth===1&&(f.padInfo.type==="SAME"||f.padInfo.type==="VALID"))d=Df({x:o,filter:s,convInfo:f,backend:t});else if(f.strideWidth<=2&&m==="channelsLast"&&R().getBool("WEBGL_EXP_CONV")){let y=new fu(f),x=[[f.padInfo.top,f.padInfo.left],[f.strideHeight,f.strideWidth],[f.dilationHeight,f.dilationWidth],[f.inHeight,f.inWidth]];d=t.runWebGLProgram(y,[o,s],"float32",x)}else if(R().getBool("WEBGL_CONV_IM2COL"))d=Ff({x:o,filter:s,convInfo:f,backend:t});else{let y=new mu(f);d=t.runWebGLProgram(y,[o,s],"float32")}let g=W({inputs:{x:d},backend:t,attrs:{shape:f.outShape}});return t.disposeIntermediateTensorInfo(d),g}var ek={kernelName:Uo,backendName:"webgl",kernelFunc:Kz};p();p();var Of=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,n=e.strideWidth,o=e.padInfo.top,s=e.padInfo.left,a=e.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${o};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${n} - ${s};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              ${a?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Pf=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,a=e.dataFormat==="channelsLast",u=t-1-e.padInfo.top,l=n-1-e.padInfo.left,i=a?1:2,c=a?2:3,m=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${u}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${m}];

        ivec2 dyCorner = ivec2(coords[${i}], coords[${c}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${n} - 1 - wC;

            for (int d2 = 0; d2 < ${e.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},Mf=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideDepth,n=e.strideHeight,o=e.strideWidth,s=e.padInfo.front,a=e.padInfo.top,u=e.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yF = 0; yF < ${e.outDepth}; yF++) {
            int xF = wF + yF * ${t} - ${s};

            if (xF < 0 || xF >= ${e.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${e.outHeight}; yR++) {
              int xR = wR + yR * ${n} - ${a};

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${e.outWidth}; yC++) {
                int xC = wC + yC * ${o} - ${u};

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Lf=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterDepth,n=e.filterHeight,o=e.filterWidth,s=e.strideDepth,a=e.strideHeight,u=e.strideWidth,l=t-1-e.padInfo.front,i=n-1-e.padInfo.top,c=o-1-e.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${l}, ${i}, ${c});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${t}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${e.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${t} - 1 - wF;

          for (int wR = 0; wR < ${n}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${n} - 1 - wR;

            for (int wC = 0; wC < ${o}; wC++) {
              float dyC = float(dyCCorner + wC) / ${u}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${o} - 1 - wC;

              for (int d2 = 0; d2 < ${e.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function jz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:a,pad:u,dataFormat:l,dimRoundingMode:i,filterShape:c}=n,m=_.convertConv2DDataFormat(l),f=_.computeConv2DInfo(o.shape,c,a,1,u,i,!1,m),d=new Of(f);return t.runWebGLProgram(d,[o,s],"float32")}var tk={kernelName:Pp,backendName:"webgl",kernelFunc:jz};p();p();var Bf=class{constructor(e){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=e.inShape,this.enableShapeUniforms=$e(this.outputShape.length);let t=e.filterHeight,n=e.filterWidth,o=t-1-e.padInfo.top,s=n-1-e.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${o}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            int wCPerm = ${n} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${e.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${e.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function Xz(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{inputShape:a,strides:u,pad:l,dataFormat:i,dimRoundingMode:c}=n,m=_.convertConv2DDataFormat(i),f=_.computeConv2DInfo(a,s.shape,u,1,l,c,!1,m);if(R().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&m==="channelsLast"){let d=[[f.strideHeight,f.strideWidth]],g=new Bf(f);return t.runWebGLProgram(g,[o,s],"float32",d)}else{let d=new Pf(f);return t.runWebGLProgram(d,[o,s],"float32")}}var rk={kernelName:Wo,backendName:"webgl",kernelFunc:Xz};p();function Yz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:l}=n,i=_.computeConv3DInfo(o.shape,s.shape,a,l,u),c=new $f(i);return t.runWebGLProgram(c,[o,s],"float32")}var nk={kernelName:Go,backendName:"webgl",kernelFunc:Yz};p();function Qz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:a,pad:u,filterShape:l}=n,i=_.computeConv3DInfo(o.shape,l,a,1,u),c=new Mf(i);return t.runWebGLProgram(c,[o,s],"float32")}var ok={kernelName:Mu,backendName:"webgl",kernelFunc:Qz};p();function Zz(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{pad:a,strides:u,inputShape:l}=n,i=_.computeConv3DInfo(l,s.shape,u,1,a),c=new Lf(i);return t.runWebGLProgram(c,[o,s],"float32")}var sk={kernelName:zo,backendName:"webgl",kernelFunc:Zz};p();var Jz=Er+`
  return cos(x);
`,e4=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${ur}
  return result;
`,t4=Z({opSnippet:Jz,packedOpSnippet:e4}),ak={kernelName:"Cos",backendName:"webgl",kernelFunc:t4};p();var r4=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,n4=Z({opSnippet:r4}),ik={kernelName:Pa,backendName:"webgl",kernelFunc:n4};p();p();var Vf=class{constructor(e,t,n,o,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,u,l,i]=e,[c]=t,[m,f]=n;this.outputShape=[c,m,f,i];let d=o==="bilinear"?1:0,[g,y]=[`${u-1}.0`,`${l-1}.0`],[x,b,I]=m>1?[`${(u-1)/(m-1)}`,"(y2-y1) * height_ratio",`y1*${g} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${g}`],[N,k,$]=f>1?[`${(l-1)/(f-1)}`,"(x2-x1) * width_ratio",`x1*${y} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${y}`];this.userCode=`
      const float height_ratio = float(${x});
      const float width_ratio = float(${N});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${b};
        float width_scale = ${k};

        float in_y = ${I};
        if( in_y < 0.0 || in_y > ${g} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${$};
        if( in_x < 0.0 || in_x > ${y} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${d} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var o4=r=>{let{inputs:e,backend:t,attrs:n}=r,{image:o,boxes:s,boxInd:a}=e,{cropSize:u,method:l,extrapolationValue:i}=n,c=new Vf(o.shape,s.shape,u,l,i);return t.runWebGLProgram(c,[o,s,a],"float32")},uk={kernelName:Ko,backendName:"webgl",kernelFunc:o4};p();p();var sa;(function(r){r.Prod="*",r.Sum="+"})(sa||(sa={}));var Ml=class{constructor(e,t,n,o){this.op=e,this.outputShape=t,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===sa.Prod?"1.0":"0.0",u=n?a:`getX(${lk(s,"coords",this.op)})`,l=this.outputShape[this.outputShape.length-1],i="",c="";n?(i=o?`end != ${l-1}`:"end != 0",c=o?"end + 1":"end - 1"):(i=o?`end + pow2 < ${l}`:"end >= pow2",c=o?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${ue(s)} coords = getOutputCoords();
        int end = ${pk(s,"coords",this.op)};
        float val = ${u};
        int pow2 = int(pow(2.0, index));
        if (${i}) {
          int idx = ${c};
          ${pk(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${lk(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function lk(r,e,t){if(r===1)return`${e}`;if(r===2)return`${e}.x, ${e}.y`;if(r===3)return`${e}.x, ${e}.y, ${e}.z`;if(r===4)return`${e}.x, ${e}.y, ${e}.z, ${e}.w`;throw new Error(`Cumulative ${t} for rank ${r} is not yet supported`)}function pk(r,e,t){if(r===1)return`${e}`;if(r===2)return`${e}.y`;if(r===3)return`${e}.z`;if(r===4)return`${e}.w`;throw new Error(`Cumulative ${t} for rank ${r} is not yet supported`)}p();function Uf(r,e,t,n,o,s){let a=e.shape.length,u=_.getAxesPermutation([n],a),l=e;u!=null&&(l=Be({inputs:{x:e},backend:t,attrs:{perm:u}}));let i=_.getInnerMostAxes(1,a)[0];if(i!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${e.shape.length-1} but got axis=${n}`);let c=l.shape[i],m=Ye({inputs:{x:l},backend:t});for(let f=0;f<=Math.ceil(Math.log2(c))-1;f++){let d=new Ml(r,l.shape,!1,s),g=[[f]],y=m;m=t.runWebGLProgram(d,[m],m.dtype,g),t.disposeIntermediateTensorInfo(y)}if(o){let f=new Ml(r,l.shape,o,s),d=m;m=t.runWebGLProgram(f,[m],m.dtype),t.disposeIntermediateTensorInfo(d)}if(u!=null){let f=_.getUndoAxesPermutation(u),d=Be({inputs:{x:m},backend:t,attrs:{perm:f}});return t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(l),d}return m}function s4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:a,reverse:u}=n;return Uf(sa.Prod,o,t,s,a,u)}var ck={kernelName:Ho,backendName:"webgl",kernelFunc:s4};p();function a4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:a,reverse:u}=n;return Uf(sa.Sum,o,t,s,a,u)}var mk={kernelName:qo,backendName:"webgl",kernelFunc:a4};p();function i4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,weights:s}=e,{size:a,binaryOutput:u}=n;if(o.shape.length===1){let l=t.readSync(o.dataId),i=t.readSync(s.dataId),c=tf(l,i,s.dtype,s.shape,a);return t.makeTensorInfo([a],s.dtype,c)}else if(o.shape.length===2){let l=t.bufferSync(o),i=t.bufferSync(s),c=QT(l,i,a,u);return t.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${o.shape.length}.`)}var fk={kernelName:Ma,backendName:"webgl",kernelFunc:i4};p();p();var Wf=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=[],this.outputShape=e,this.blockSize=t,this.dataFormat=n,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${t};
      int offset_h = imod(h, ${t});
      int in_w = w / ${t};
      int offset_w = imod(w, ${t});
      int offset_d = (offset_h * ${t} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function u4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockSize:s,dataFormat:a}=n,u=o.shape[0],l=a==="NHWC"?o.shape[1]:o.shape[2],i=a==="NHWC"?o.shape[2]:o.shape[3],c=a==="NHWC"?o.shape[3]:o.shape[1],m=l*s,f=i*s,d=c/(s*s),g=a==="NHWC"?[u,m,f,d]:[u,d,m,f],y=new Wf(g,s,a);return t.runWebGLProgram(y,[o],o.dtype)}var dk={kernelName:jo,backendName:"webgl",kernelFunc:u4};p();p();var du=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=$e(this.outputShape.length);let a=e.filterHeight,u=e.filterWidth,l=e.outChannels/e.inChannels,i="",c="";n&&(o?i=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?i=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:i=`
          float activation(float x) {
            ${n}
          }
        `,c="result = activation(result);");let m=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${i}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${l};
        int q = d2 - d1 * ${l};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${u}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${m}
        ${c}
        setOutput(result);
      }
    `}};p();var hu=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=$e(this.outputShape.length);let a=e.outChannels/e.inChannels,u=e.padInfo.left,l=e.strideWidth,i=e.dilationWidth,c=e.filterHeight,m=e.filterWidth,f=m,d=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let b=0;b<m;b++)d+=`
          vec4 xTexelC${b*2};
          int xTexelC${b*2}Ready;
          vec4 xTexelC${b*2+1};
          int xTexelC${b*2+1}Ready;
          vec4 xC${b};`;d+=`
    for (int r = 0; r < ${c}; r++) {
      `;for(let b=0;b<m;b++)d+=`
          xTexelC${b*2} = vec4(0.0);
          xTexelC${b*2}Ready = 0;
          xTexelC${b*2+1} = vec4(0.0);
          xTexelC${b*2+1}Ready = 0;
          xC${b} = vec4(0.0);`;d+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let b=0;b<(f+1)/2;b++){let I=b*2;if(d+=`
          xC = xCCorner + ${I*i};
          `,l===1){if(I<m&&(u%2===1?(d+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${I}Ready == 0) {
                  xTexelC${I} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${I}.zw = vec2(0.0);
                  }
                  xTexelC${I}Ready = 1;
                }
              `,i===1&&I>0?d+=`
                xC${I} = vec4(xTexelC${I-2}.zw, xTexelC${I}.xy);
                `:d+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${I} = vec4(previous.zw, xTexelC${I}.xy);
                  } else {
                    xC${I} = vec4(0.0, 0.0, xTexelC${I}.xy);
                  }
                  `):d+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${I}Ready == 0) {
                  xTexelC${I} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${I}.zw = vec2(0.0);
                  }
                  xTexelC${I}Ready = 1;
                }

                xC${I} = xTexelC${I};
                `,I+1<m)){let N=u%2===0?v.nearestLargerEven(i):i;i%2===0&&u%2===1||i%2!==0&&u%2!==1?(d+=`
                  xCOffset = xC + imod(pads[1], 2) + ${N};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${I+1}Ready == 0) {
                    xTexelC${I+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${I+1}.zw = vec2(0.0);
                    }
                    xTexelC${I+1}Ready = 1;
                  }
                  `,i>1?d+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${I+1} = vec4(previous.zw, xTexelC${I+1}.xy);
                    } else {
                     xC${I+1} = vec4(0.0, 0.0, xTexelC${I+1}.xy);
                    }
                    `:d+=`
                    xC${I+1} = vec4(xTexelC${I}.zw, xTexelC${I+1}.xy);
                    `):N===1?d+=`
                    xC${I+1} = xTexelC${I};
                    `:d+=`
                    xCOffset = xC + ${N};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${I+1}Ready == 0) {
                      xTexelC${I+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${I+1}.zw = vec2(0.0);
                      }
                      xTexelC${I+1}Ready = 1;
                    }

                    xC${I+1} = xTexelC${I+1};
                    `}}else I<m&&(u%2===1?(d+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${I}Ready == 0) {
                  xTexelC${I} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${I}.zw = vec2(0.0);
                  }
                  xTexelC${I}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${I+1}Ready == 0) {
                  xTexelC${I+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${I+1}.zw = vec2(0.0);
                  }
                  xTexelC${I+1}Ready = 1;
                }

                xC${I} = vec4(xTexelC${I}.zw, xTexelC${I+1}.zw);
              `,I+1<m&&(d+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${I+1} = vec4(xTexelC${I+1}.xy, final.xy);
                `)):(d+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${I}Ready == 0) {
                  xTexelC${I} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${I}.zw = vec2(0.0);
                  }
                  xTexelC${I}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${I+1}Ready == 0) {
                  xTexelC${I+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${I+1}.zw = vec2(0.);
                  }
                  xTexelC${I+1}Ready = 1;
                }

                xC${I} = vec4(
                  xTexelC${I}.xy, xTexelC${I+1}.xy);
              `,I+1<m&&(d+=`
                  xC${I+1} = vec4(xTexelC${I}.zw, xTexelC${I+1}.zw);
                `)));I<m&&(d+=`
            wTexel = getW(r, ${I}, d1, q);
            dotProd += xC${I} * vec4(wTexel.xz, wTexel.xz);
          `,I+1<m&&(d+=`
              wTexel = getW(r, ${I+1}, d1, q);
              dotProd += xC${I+1} * vec4(wTexel.xz, wTexel.xz);
            `))}d+=`
    }
  `,d+=`
      }
    `;let g="",y="";n&&(o?g=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?g=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:g=`vec4 activation(vec4 x) {
          ${n}
        }`,y="result = activation(result);");let x=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${g}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${d}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${x}
        ${y}
        setOutput(result);
      }
    `}};function l4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:l,dimRoundingMode:i}=n,c=l;c==null&&(c=[1,1]),v.assert(_.eitherStridesOrDilationsAreOne(a,c),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${c}'`);let m=_.computeConv2DInfo(o.shape,s.shape,a,c,u,i,!0),f;R().getBool("WEBGL_PACK_DEPTHWISECONV")&&m.strideWidth<=2&&m.outChannels/m.inChannels===1?f=new hu(m):f=new du(m);let d=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];return t.runWebGLProgram(f,[o,s],"float32",d)}var hk={kernelName:Xo,backendName:"webgl",kernelFunc:l4};p();p();var Gf=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,n=e.strideWidth,o=e.padInfo.top,s=e.padInfo.left,a=e.outChannels/e.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${o};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${n} - ${s};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},zf=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,a=t-1-e.padInfo.top,u=n-1-e.padInfo.left,l=e.outChannels/e.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${u});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${o}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${n} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${l}; dm++) {
              int d2 = d1 * ${l} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function p4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:a,dilations:u,pad:l,dimRoundingMode:i,filterShape:c}=n,m=_.computeConv2DInfo(o.shape,c,a,u,l,i,!0),f=new Gf(m);return t.runWebGLProgram(f,[o,s],"float32")}var gk={kernelName:Mp,backendName:"webgl",kernelFunc:p4};p();function c4(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{strides:a,dilations:u,pad:l,dimRoundingMode:i,inputShape:c}=n,m=_.computeConv2DInfo(c,s.shape,a,u,l,i,!0),f=new zf(m);return t.runWebGLProgram(f,[o,s],"float32")}var xk={kernelName:Lp,backendName:"webgl",kernelFunc:c4};p();p();var Hf=class{constructor(e){this.variableNames=["X"],this.outputShape=[e,e],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function m4(r){let{inputs:e,backend:t}=r,{x:n}=e,o=[...n.shape,...n.shape],s=v.sizeFromShape(n.shape),a=W({inputs:{x:n},backend:t,attrs:{shape:[s]}}),u=new Hf(s),l=t.runWebGLProgram(u,[a],a.dtype),i=W({inputs:{x:l},backend:t,attrs:{shape:o}});return t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(l),i}var yk={kernelName:La,backendName:"webgl",kernelFunc:m4};p();p();var qf=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let{inHeight:t,inWidth:n,padInfo:o,strideHeight:s,strideWidth:a,filterHeight:u,filterWidth:l,dilationHeight:i,dilationWidth:c}=e,{top:m,left:f}=o;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${m}, ${f});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${u}; h++) {
          int hIn = hBeg + h * ${i};

          if (hIn >= 0 && hIn < ${t}) {
            for (int w = 0; w < ${l}; w++) {
              int wIn = wBeg + w * ${c};

              if (wIn >= 0 && wIn < ${n}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function f4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:l}=n,i=_.computeDilation2DInfo(o.shape,s.shape,a,u,"NHWC",l),c,m=new qf(i);c=t.runWebGLProgram(m,[o,s],"float32");let f=W({inputs:{x:c},backend:t,attrs:{shape:i.outShape}});return t.disposeIntermediateTensorInfo(c),f}var bk={kernelName:Yo,backendName:"webgl",kernelFunc:f4};p();function d4(r){let{inputs:e,backend:t,attrs:n}=r,{equation:o}=n,s=e,{allDims:a,summedDims:u,idDims:l}=_.decodeEinsumEquation(o,s.length);_.checkEinsumDimSizes(a.length,l,s);let{path:i,steps:c}=_.getEinsumComputePath(u,l),m=c.length,f=null,d=a.length,g=[];for(let y=0;y<m;++y){for(let x of c[y]){let{permutationIndices:b,expandDims:I}=_.getEinsumPermutation(d,l[x]),N;_.isIdentityPermutation(b)?N=s[x]:(N=Be({inputs:{x:s[x]},backend:t,attrs:{perm:b}}),g.push(N));let k=N.shape.slice();for(let $=0;$<I.length;++$)k.splice(I[$],0,1);v.arraysEqual(N.shape,k)||(N=W({inputs:{x:N},backend:t,attrs:{shape:k}}),g.push(N)),f===null?f=N:(f=Ol({inputs:{a:N,b:f},backend:t}),g.push(f))}y<m-1&&(i[y]>=0&&(f=ra({inputs:{x:f},backend:t,attrs:{axis:i[y]-(a.length-d),keepDims:!1}}),g.push(f)),d--)}for(let y of g)y!==f&&t.disposeIntermediateTensorInfo(y);return f}var wk={kernelName:Bp,backendName:"webgl",kernelFunc:d4};p();var h4="return (x >= 0.0) ? x : (exp(x) - 1.0);",g4=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,x4=Z({opSnippet:h4,packedOpSnippet:g4}),vk={kernelName:"Elu",backendName:"webgl",kernelFunc:x4};p();var y4="return (b >= 0.0) ? a : a * (b + 1.0);",b4=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,w4=r=>{let{inputs:e,backend:t}=r,{dy:n,y:o}=e,s=R().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new ir(b4,n.shape,o.shape):new Xt(y4,n.shape,o.shape);return t.runWebGLProgram(s,[n,o],n.dtype)},Sk={kernelName:Lu,backendName:"webgl",kernelFunc:w4};p();var v4=`
  return vec4(equal(a, b));
`,S4="return float(a == b);",I4=ke({opSnippet:S4,packedOpSnippet:v4,dtype:"bool",cpuKernelImpl:r_}),Ik={kernelName:On,backendName:"webgl",kernelFunc:I4};p();var C4=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${_.ERF_P};
  float a1 = ${_.ERF_A1};
  float a2 = ${_.ERF_A2};
  float a3 = ${_.ERF_A3};
  float a4 = ${_.ERF_A4};
  float a5 = ${_.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,N4=Z({opSnippet:C4}),Ck={kernelName:"Erf",backendName:"webgl",kernelFunc:N4};p();var T4=Er+`
  return exp(x);
`,_4=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,rw=Z({opSnippet:T4,packedOpSnippet:_4,cpuKernelImpl:n_,dtype:"float32"}),Nk={kernelName:"Exp",backendName:"webgl",kernelFunc:rw};p();function Kf(r){let{inputs:e,attrs:t,backend:n}=r,{dim:o}=t,{input:s}=e,a=s.shape.length,u=s.shape.slice(),l=o;return o<0&&(v.assert(-(a+1)<=o,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),l=a+o+1),u.splice(l,0,1),W({inputs:{x:s},backend:n,attrs:{shape:u}})}var Tk={kernelName:Va,backendName:"webgl",kernelFunc:Kf};p();var _k="return exp(x) - 1.0;",k4=Z({opSnippet:_k,packedOpSnippet:_k,cpuKernelImpl:o_}),kk={kernelName:Pn,backendName:"webgl",kernelFunc:k4};p();p();p();var Ll=class{constructor(e,t,n){this.variableNames=["real","imag"];let o=t[1];this.outputShape=t;let s=n?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=n?`${o}.0`:"1.0",u;if(e==="real")u="return real * expR - imag * expI;";else if(e==="imag")u="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${e}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${u}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${o});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${o}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function jf(r,e,t){let n=t.texData.get(r.dataId),o=v.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=o/s,u=W({inputs:{x:r},backend:t,attrs:{shape:[a,s]}}),l=u.shape,i=new Ll("real",l,e),c=new Ll("imag",l,e),m=[{dataId:n.complexTensorInfos.real.dataId,dtype:n.complexTensorInfos.real.dtype,shape:l},{dataId:n.complexTensorInfos.imag.dataId,dtype:n.complexTensorInfos.imag.dtype,shape:l}],f=t.runWebGLProgram(i,m,"float32"),d=t.runWebGLProgram(c,m,"float32"),g=Yt({inputs:{real:f,imag:d},backend:t});t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(d);let y=W({inputs:{x:g},backend:t,attrs:{shape:r.shape}});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(g),y}function E4(r){let{inputs:e,backend:t}=r,{input:n}=e;return jf(n,!1,t)}var Ek={kernelName:"FFT",backendName:"webgl",kernelFunc:E4};p();p();var Xf=class{constructor(e,t){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=e,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Nn(r){let{backend:e,attrs:t}=r,{shape:n,value:o}=t,{dtype:s}=t;if(s=s||v.inferDtype(o),s==="string"){let a=v.getArrayFromDType(s,v.sizeFromShape(n));return a.fill(o),e.makeTensorInfo(n,s,a)}else{let a=new Xf(n,o),u=[[o]];return e.runWebGLProgram(a,[],s,u)}}var $k={kernelName:Ua,backendName:"webgl",kernelFunc:Nn};p();p();var Yf=class{constructor(e){this.variableNames=["Image"],this.outputShape=[];let t=e[2];this.outputShape=e,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${t} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${t}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var Ak={kernelName:Qo,backendName:"webgl",kernelFunc:({inputs:r,backend:e})=>{let{image:t}=r,n=e,o=new Yf(t.shape);return n.runWebGLProgram(o,[t],t.dtype)}};p();var Rk="return floor(x);",$4=Z({opSnippet:Rk,packedOpSnippet:Rk,cpuKernelImpl:s_}),Dk={kernelName:Mn,backendName:"webgl",kernelFunc:$4};p();var A4=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,R4=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,D4=ke({opSnippet:A4,packedOpSnippet:R4,dtype:"int32"}),Fk={kernelName:Ln,backendName:"webgl",kernelFunc:D4};p();p();var Qf=class{constructor(e){this.variableNames=["A"];let t=We(),[n,o]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}.0, ${n}.0);

        vec4 values = ${t.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};p();var Zf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let t=We(),[n,o]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${o}.0, ${n}.0);
            vec4 values = ${t.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${t.output} = result;
      }
    `}};var Ok={kernelName:Gu,backendName:"webgl",kernelFunc:F4},gu,nw=R().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function F4(r){let{inputs:e,backend:t,attrs:n}=r,{pixels:o}=e,{numChannels:s}=n,a=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement,u=typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement,[l,i]=a?[o.videoWidth,o.videoHeight]:[o.width,o.height],c=[i,l],m=[i,l,s];if(u||a){let y=R().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(gu==null||y!==nw)&&(nw=y,gu=document.createElement("canvas").getContext("2d",{willReadFrequently:nw})),gu.canvas.width=l,gu.canvas.height=i,gu.drawImage(o,0,0,l,i),o=gu.canvas}let f=t.makeTensorInfo(c,"int32");t.texData.get(f.dataId).usage=Ct.PIXELS,t.gpgpu.uploadPixelDataToTexture(t.getTexture(f.dataId),o);let d=R().getBool("WEBGL_PACK")?new Zf(m):new Qf(m),g=t.runWebGLProgram(d,[f],"int32");return t.disposeData(f.dataId),g}p();function O4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=e,{strides:l,pad:i,dataFormat:c,dilations:m,dimRoundingMode:f,activation:d,leakyreluAlpha:g}=n,y=_.convertConv2DDataFormat(c),x=_.computeConv2DInfo(o.shape,s.shape,l,m,i,f,!1,y),b,I=[],N=a!=null,k=u!=null,$=d==="leakyrelu",D=()=>{let P=[o,s],F=(M,U)=>{if(U==="NCHW"&&M.shape.length===1&&M.shape[0]!==1){let H=W({inputs:{x:M},backend:t,attrs:{shape:[M.shape[0],1,1]}});return I.push(H),H}return M};if(N&&P.push(F(a,c)),k&&P.push(F(u,c)),$){let M=t.makeTensorInfo([],"float32",v.createScalarValue(g,"float32"));P.push(M),I.push(M)}return P};if(x.filterHeight===1&&x.filterWidth===1&&x.dilationHeight===1&&x.dilationWidth===1&&x.strideHeight===1&&x.strideWidth===1&&(x.padInfo.type==="SAME"||x.padInfo.type==="VALID"))b=Df({x:o,filter:s,convInfo:x,backend:t,bias:a,activation:d,preluActivationWeights:u,leakyreluAlpha:g});else if(x.strideWidth<=2&&y==="channelsLast"&&R().getBool("WEBGL_EXP_CONV")){let P=d?In(d,!0):null,F=new fu(x,N,P,k,$),M=[[x.padInfo.top,x.padInfo.left],[x.strideHeight,x.strideWidth],[x.dilationHeight,x.dilationWidth],[x.inHeight,x.inWidth]],U=D();b=t.runWebGLProgram(F,U,"float32",M)}else if(R().getBool("WEBGL_CONV_IM2COL"))b=Ff({x:o,filter:s,convInfo:x,backend:t,bias:a,activation:d,preluActivationWeights:u,leakyreluAlpha:g});else{let P=d?In(d,!1):null,F=new mu(x,N,P,k,$),M=D();b=t.runWebGLProgram(F,M,"float32")}let O=W({inputs:{x:b},backend:t,attrs:{shape:x.outShape}});return I.push(b),I.forEach(P=>t.disposeIntermediateTensorInfo(P)),O}var Pk={kernelName:Jn,backendName:"webgl",kernelFunc:O4};p();function P4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=e,{strides:l,pad:i,dilations:c,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=n,g=[],y=c;y==null&&(y=[1,1]),v.assert(_.eitherStridesOrDilationsAreOne(l,y),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${l} and dilations '${y}'`);let x=_.computeConv2DInfo(o.shape,s.shape,l,y,i,m,!0),b=R().getBool("WEBGL_PACK_DEPTHWISECONV")&&x.strideWidth<=2&&x.outChannels/x.inChannels===1,I=f?In(f,b):null,N=[o,s],k=a!=null,$=u!=null,D=f==="leakyrelu";if(k&&N.push(a),$&&N.push(u),D){let M=t.makeTensorInfo([],"float32",v.createScalarValue(d,"float32"));N.push(M),g.push(M)}let O;b?O=new hu(x,k,I,$,D):O=new du(x,k,I,$,D);let P=[[x.padInfo.top,x.padInfo.left],[x.strideHeight,x.strideWidth],[x.dilationHeight,x.dilationWidth],[x.inHeight,x.inWidth]],F=t.runWebGLProgram(O,N,"float32",P);return g.forEach(M=>t.disposeIntermediateTensorInfo(M)),F}var Mk={kernelName:eo,backendName:"webgl",kernelFunc:P4};p();p();var Jf=class{constructor(e,t,n,o){this.sliceDim=e,this.strides=t,this.paramsShape=o,this.variableNames=["x","indices"],this.outputShape=n;let s=ue(n.length),a=`
    int index;`;for(let u=0;u<this.sliceDim;u++)a+=`
          index = round(getIndices(coords[0], ${u}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[u]};
          flattenIndex += index * ${this.strides[u]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function M4(r){let{inputs:e,backend:t}=r,{params:n,indices:o}=e,s=o.shape,a=s[s.length-1],u=v.sizeFromShape(n.shape),[l,i,c,m]=_.prepareAndValidate(n,o),f=W({inputs:{x:o},backend:t,attrs:{shape:[i,a]}}),d=W({inputs:{x:n},backend:t,attrs:{shape:[v.sizeFromShape(n.shape)/c,c]}});if(t.shouldExecuteOnCPU([n,o])||n.dtype==="string"){let b=t.readSync(o.dataId),I=t.bufferSync(n),N=a_(b,I,n.dtype,i,a,c,m,n.shape,u);return t.makeTensorInfo(l,n.dtype,N.values)}let g=new Jf(a,m,[i,c],n.shape),y=t.runWebGLProgram(g,[d,f],d.dtype),x=W({inputs:{x:y},backend:t,attrs:{shape:l}});return t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(y),x}var Lk={kernelName:Jo,backendName:"webgl",kernelFunc:M4};p();p();var ed=class{constructor(e,t){this.variableNames=["A","indices"],this.outputShape=t,this.rank=t.length;let n=ue(this.rank),o=L4(e,2);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${e[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${o}));
      }
    `}};function L4(r,e){let t=["resRC.x","resRC.y","resRC.z","resRC.w"],n=[];for(let o=0;o<r.length;o++)o===2?n.push("index"):n.push(`${t[o]}`);return n.join()}function ow(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,indices:s}=e,{axis:a,batchDims:u}=n,l=v.parseAxisParam(a,o.shape)[0];if(R().get("DEBUG")){let I=t.readSync(s.dataId),N=o.shape[l];for(let k=0;k<I.length;++k){let $=I[k];v.assert($<=N-1&&$>=0,()=>`GatherV2: the index value ${$} is not in [0, ${N-1}]`)}}let i=_.segment_util.collectGatherOpShapeInfo(o,s,l,u),c=v.sizeFromShape(s.shape),m=[],f=W({inputs:{x:o},backend:t,attrs:{shape:[i.batchSize,i.outerSize,i.dimSize,i.sliceSize]}}),d=W({inputs:{x:s},backend:t,attrs:{shape:[i.batchSize,c/i.batchSize]}});m.push(f),m.push(d);let g=[i.batchSize,i.outerSize,c/i.batchSize,i.sliceSize];if(t.shouldExecuteOnCPU([o,s])||o.dtype==="string"){let I=t.bufferSync(d),N=t.bufferSync(f),k=i_(N,I,g);return m.forEach($=>t.disposeIntermediateTensorInfo($)),t.makeTensorInfo(i.outputShape,k.dtype,k.values)}let y=new ed(f.shape,g),x=t.runWebGLProgram(y,[f,d],f.dtype);m.push(x);let b=W({inputs:{x},backend:t,attrs:{shape:i.outputShape}});return m.forEach(I=>t.disposeIntermediateTensorInfo(I)),b}var Bk={kernelName:Wa,backendName:"webgl",kernelFunc:ow};p();var B4="return float(a > b);",V4=`
  return vec4(greaterThan(a, b));
`,U4=ke({opSnippet:B4,packedOpSnippet:V4,cpuKernelImpl:u_,dtype:"bool"}),Vk={kernelName:Bn,backendName:"webgl",kernelFunc:U4};p();var W4="return float(a >= b);",G4=`
  return vec4(greaterThanEqual(a, b));
`,z4=ke({opSnippet:W4,packedOpSnippet:G4,dtype:"bool",cpuKernelImpl:l_}),Uk={kernelName:Vn,backendName:"webgl",kernelFunc:z4};p();function H4(r){let{inputs:e,backend:t}=r,{input:n}=e;return jf(n,!0,t)}var Wk={kernelName:Vp,backendName:"webgl",kernelFunc:H4};p();var q4="return float(!isnan(x) && !isinf(x));",K4=Z({opSnippet:q4,dtype:"bool"}),Gk={kernelName:Ga,backendName:"webgl",kernelFunc:K4};p();var j4="return float(isinf(x));",X4=Z({opSnippet:j4,dtype:"bool"}),zk={kernelName:za,backendName:"webgl",kernelFunc:X4};p();var Y4="return float(isnan(x));",Q4=Z({opSnippet:Y4,dtype:"bool"}),Hk={kernelName:Ha,backendName:"webgl",kernelFunc:Q4};p();var Z4="return float(a < b);",J4=`
  return vec4(lessThan(a, b));
`,eH=ke({opSnippet:Z4,packedOpSnippet:J4,cpuKernelImpl:p_,dtype:"bool"}),qk={kernelName:Un,backendName:"webgl",kernelFunc:eH};p();var tH="return float(a <= b);",rH=`
  return vec4(lessThanEqual(a, b));
`,nH=ke({opSnippet:tH,packedOpSnippet:rH,cpuKernelImpl:c_,dtype:"bool"}),Kk={kernelName:Wn,backendName:"webgl",kernelFunc:nH};p();function oH(r){let{backend:e,attrs:t}=r,{start:n,stop:o,num:s}=t,a=m_(n,o,s);return e.makeTensorInfo([a.length],"float32",a)}var jk={kernelName:ts,backendName:"webgl",kernelFunc:oH};p();var sH=Er+`
  return x < 0.0 ? 0./0. : log(x);
`,aH=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,iH=Z({opSnippet:sH,packedOpSnippet:aH,cpuKernelImpl:f_}),Xk={kernelName:"Log",backendName:"webgl",kernelFunc:iH};p();var uH=Er+`
  return log(1.0 + x);
`,lH=Z({opSnippet:uH}),Yk={kernelName:qa,backendName:"webgl",kernelFunc:lH};p();var pH="return float(a >= 1.0 && b >= 1.0);",cH=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,mH=ke({opSnippet:pH,packedOpSnippet:cH,dtype:"bool"}),Qk={kernelName:Ka,backendName:"webgl",kernelFunc:mH};p();var fH="return float(!(x >= 1.0));",dH=Z({opSnippet:fH}),Zk={kernelName:ja,backendName:"webgl",kernelFunc:dH};p();var hH="return float(a >= 1.0 || b >= 1.0);",gH=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,xH=ke({opSnippet:hH,packedOpSnippet:gH,dtype:"bool"}),Jk={kernelName:Xa,backendName:"webgl",kernelFunc:xH};p();p();var td=class{constructor(e,t,n,o,s){this.variableNames=["x"],this.outputShape=[];let a=t,u=e[3]-1;this.outputShape=e;let l,i=`float(${n}) + float(${o}) * sum`;s===.5?l=`inversesqrt(${i})`:s===1?l=`1.0/(${i})`:l=`exp(log(${i}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${a}; j <= ${a}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${u}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${l};
        setOutput(val);
      }
    `}};p();var rd=class{constructor(e,t,n,o,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=t,u=e[3]-1;this.outputShape=e;let l,i=`float(${n}) + float(${o}) * sum`;s===.5?l=`inversesqrt(${i})`:s===1?l=`1.0/(${i})`:l=`exp(log(${i}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${a};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${a}; j <= ${a}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${u}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${l};
        setOutput(result);
      }
    `}};var yH=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{depthRadius:s,bias:a,alpha:u,beta:l}=n,i=R().getBool("WEBGL_PACK_NORMALIZATION")?new rd(o.shape,s,a,u,l):new td(o.shape,s,a,u,l);return t.runWebGLProgram(i,[o],o.dtype)},eE={kernelName:"LRN",backendName:"webgl",kernelFunc:yH};p();p();var nd=class{constructor(e,t,n,o,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=e,this.depth=e[3],this.depthRadius=t,this.bias=n,this.alpha=o,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${t})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${t} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${o}) * norm + float(${n});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${o})
                * float(${s})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var bH=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o,y:s,dy:a}=e,{depthRadius:u,bias:l,alpha:i,beta:c}=n,m=new nd(o.shape,u,l,i,c);return t.runWebGLProgram(m,[o,s,a],o.dtype)},tE={kernelName:Bu,backendName:"webgl",kernelFunc:bH};p();p();function rE(r,e,t,n){let o=v.sizeFromShape(e),a=v.sizeFromShape(r.shape)/o,u=W({inputs:{x:r},attrs:{shape:[a,o]},backend:n}),l=lr(u,r.dtype,"max",n),i=W({inputs:{x:l},attrs:{shape:t},backend:n});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(l),i}function sw(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{reductionIndices:s,keepDims:a}=n,u=o.shape.length,l=v.parseAxisParam(s,o.shape),i=l,c=_.getAxesPermutation(i,u),m=c!=null,f=t.shouldExecuteOnCPU([o]),d=o;if(m){if(f){let N=t.texData.get(d.dataId).values,k=new Array(u);for(let O=0;O<k.length;O++)k[O]=o.shape[c[O]];let $=ta(N,o.shape,o.dtype,c,k);d=t.makeTensorInfo(k,o.dtype);let D=t.texData.get(d.dataId);D.values=$}else d=Io(o,c,t);i=_.getInnerMostAxes(i.length,u)}_.assertAxesAreInnerMostDims("max",i,u);let[g,y]=_.computeOutAndReduceShapes(d.shape,i),x=g;a&&(x=_.expandShapeToKeepDim(g,l));let b;if(f){let N=t.texData.get(d.dataId).values,k=d_(N,v.sizeFromShape(y),x,o.dtype);b=t.makeTensorInfo(x,o.dtype);let $=t.texData.get(b.dataId);$.values=k}else b=rE(d,y,x,t);return m&&t.disposeIntermediateTensorInfo(d),b}var nE={kernelName:"Max",backendName:"webgl",kernelFunc:sw};p();var wH=lu+`
  return max(a, b);
`,vH=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+ur+`
  return result;
`,SH=ke({opSnippet:wH,packedOpSnippet:vH,cpuKernelImpl:h_}),oE={kernelName:Gn,backendName:"webgl",kernelFunc:SH};p();function IH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;en(o,"maxPool");let{filterSize:s,strides:a,pad:u,dimRoundingMode:l}=n,i=1;v.assert(_.eitherStridesOrDilationsAreOne(a,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let c=_.computePool2DInfo(o.shape,s,a,i,u,l);if(c.filterWidth===1&&c.filterHeight===1&&v.arraysEqual(c.inShape,c.outShape))return Ye({inputs:{x:o},backend:t});let m=new Lr(c,"max",!1);return t.runWebGLProgram(m,[o],o.dtype)}var sE={kernelName:rs,backendName:"webgl",kernelFunc:IH};p();function CH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,dataFormat:l,dimRoundingMode:i}=n,c=[1,1,1],m=_.computePool3DInfo(o.shape,s,a,c,u,i,l),f=new Co(m,"max",!1);return t.runWebGLProgram(f,[o],o.dtype)}var aE={kernelName:Ya,backendName:"webgl",kernelFunc:CH};p();p();var od=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideHeight,n=e.strideWidth,o=e.dilationHeight,s=e.effectiveFilterHeight,a=e.effectiveFilterWidth,u=s-1-e.padInfo.top,l=a-1-e.padInfo.left,i=s*a-1;this.userCode=`
      const ivec2 pads = ivec2(${u}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${o}) {
          float dyR = float(dyRCorner + wR) / ${t}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${n}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${i} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},sd=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideDepth,n=e.strideHeight,o=e.strideWidth,s=e.dilationDepth,a=e.dilationHeight,u=e.dilationWidth,l=e.effectiveFilterDepth,i=e.effectiveFilterHeight,c=e.effectiveFilterWidth,m=l-1-e.padInfo.front,f=i-1-e.padInfo.top,d=c-1-e.padInfo.left,g=l*i*c-1;this.userCode=`
      const ivec3 pads = ivec3(${m}, ${f}, ${d});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${l};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${t}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${i};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${n}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${c};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${o}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${g} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${i} * ${c} +
                  wR * ${c} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function NH(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,a=s,{filterSize:u,strides:l,pad:i,dimRoundingMode:c}=n,m=[1,1,1],f=_.computePool3DInfo(a.shape,u,l,m,i,c),d=new Co(f,"max",!0),g=t.runWebGLProgram(d,[a],a.dtype),y=new sd(f),x=t.runWebGLProgram(y,[o,g],a.dtype);return t.disposeIntermediateTensorInfo(g),x}var iE={kernelName:Gp,backendName:"webgl",kernelFunc:NH};p();function TH(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s,output:a}=e,u=s;en([s,a],"maxPoolGrad");let{filterSize:l,strides:i,pad:c,dimRoundingMode:m}=n,f=_.computePool2DInfo(u.shape,l,i,1,c,m),d=!0,g=new Lr(f,"max",d),y=t.runWebGLProgram(g,[u],u.dtype),x=new od(f),b=t.runWebGLProgram(x,[o,y],u.dtype);return t.disposeIntermediateTensorInfo(y),b}var uE={kernelName:Wp,backendName:"webgl",kernelFunc:TH};p();p();function lE(r,e,t,n){let o=new Lr(t,"max",!1),s=n.runWebGLProgram(o,[r],"float32");o=new Lr(t,"max",!0,!0,e);let a=n.runWebGLProgram(o,[r],"float32");return[s,a]}var pE={kernelName:Qa,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{x:n}=r,{filterSize:o,strides:s,pad:a,includeBatchInIndex:u}=e,l=t;v.assert(n.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${n.shape.length}.`);let i=[1,1];v.assert(_.eitherStridesOrDilationsAreOne(s,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${i}'`);let c=_.computePool2DInfo(n.shape,o,s,i,a),[m,f]=lE(n,u,c,l);return[m,f]}};p();p();function cE(r,e,t,n){let o=v.sizeFromShape(e),a=v.sizeFromShape(r.shape)/o,u=W({inputs:{x:r},attrs:{shape:[a,o]},backend:n}),l=lr(u,"float32","mean",n),i=W({inputs:{x:l},attrs:{shape:t},backend:n});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(l),i}var mE={kernelName:ns,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{x:n}=r,{keepDims:o,axis:s}=e,a=t,u=n.shape.length,l=v.parseAxisParam(s,n.shape),i=l,c=_.getAxesPermutation(i,u),m=c!=null,f=a.shouldExecuteOnCPU([n]),d=[],g=n;if(m){if(f){let k=a.texData.get(g.dataId).values,$=new Array(u);for(let P=0;P<$.length;P++)$[P]=n.shape[c[P]];let D=ta(k,n.shape,n.dtype,c,$);g=a.makeTensorInfo($,n.dtype);let O=a.texData.get(g.dataId);O.values=D}else g=Io(n,c,a);d.push(g),i=_.getInnerMostAxes(i.length,u)}_.assertAxesAreInnerMostDims("sum",i,u);let[y,x]=_.computeOutAndReduceShapes(g.shape,i),b=y;o&&(b=_.expandShapeToKeepDim(y,l));let I=cE(g,x,b,a);for(let N of d)a.disposeIntermediateTensorInfo(N);return I}};p();function _H(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n,u=o.shape.length,l=v.parseAxisParam(s,o.shape),i=l,c=_.getAxesPermutation(i,u),m=o;c!=null&&(m=Be({inputs:{x:o},backend:t,attrs:{perm:c}}),i=_.getInnerMostAxes(i.length,o.shape.length)),_.assertAxesAreInnerMostDims("min",i,u);let[f,d]=_.computeOutAndReduceShapes(m.shape,i),g=v.sizeFromShape(d),y=W({inputs:{x:m},backend:t,attrs:{shape:[-1,g]}}),x=lr(y,y.dtype,"min",t),b;if(a){let I=_.expandShapeToKeepDim(f,l);b=W({inputs:{x},backend:t,attrs:{shape:I}})}else b=W({inputs:{x},backend:t,attrs:{shape:f}});return t.disposeIntermediateTensorInfo(y),t.disposeIntermediateTensorInfo(x),c!=null&&t.disposeIntermediateTensorInfo(m),b}var fE={kernelName:"Min",backendName:"webgl",kernelFunc:_H};p();var kH=lu+`
  return min(a, b);
`,EH=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+ur+`
  return result;
`,$H=ke({opSnippet:kH,packedOpSnippet:EH,cpuKernelImpl:g_}),dE={kernelName:zn,backendName:"webgl",kernelFunc:$H};p();p();var ad=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=t.map((c,m)=>c[0]+e[m]+c[1]);let o=e.length,s=ue(o),a=t.map(c=>c[0]).join(","),u=t.map((c,m)=>c[0]+e[m]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,o),i=n==="reflect"?0:1;if(o===1){this.userCode=`
        int start = ${a};
        int end = ${u};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${i};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${i};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${u});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${o}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${i};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${i};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${l}));
      }
    `}};p();var id=class{constructor(e,t,n){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t.map((g,y)=>g[0]+e[y]+g[1]);let o=e.length,s=ue(o),a=t.map(g=>g[0]).join(","),u=t.map((g,y)=>g[0]+e[y]).join(","),l=Xe("rc",o),i=Xe("source",o),c=`${l[o-1]} < ${this.outputShape[o-1]}`,m=o===1?"source":`vec2(${i.slice(-2).join()})`,f=n==="reflect"?0:1,d="";if(o===1){let g=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${f};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${f};
        }
        source -= start;
      `;d=`
        ${s} rc = outputLoc;
        ${g}
        result[0] = getChannel(getX(${i.join()}), ${m});
        ${l[o-1]} += 1;
        if(${c}) {
          ${g}
          result[1] = getChannel(getX(${i.join()}), ${m});
        }
      `}else{let g=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${f}) +
                gte * ((end - 1) * 2 - source + ${f});
        source -= start;
      `;d=`
        ${s} rc = outputLoc;
        ${g}
        result[0] = getChannel(getX(${i.join()}), ${m});
        ${l[o-1]} += 1;
        if(${c}) {
          ${g}
          result[1] = getChannel(getX(${i.join()}), ${m});
        }
        rc = outputLoc;
        ${l[o-2]} += 1;
        if(${l[o-2]} < ${this.outputShape[o-2]}) {
          ${g}
          result[2] = getChannel(getX(${i.join()}), ${m});
          ${l[o-1]} += 1;
          if(${c}) {
            ${g}
            result[3] = getChannel(getX(${i.join()}), ${m});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${u});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var AH=({inputs:r,backend:e,attrs:t})=>{let{x:n}=r,{paddings:o,mode:s}=t,a=R().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new id(n.shape,o,s):new ad(n.shape,o,s);return e.runWebGLProgram(a,[n],n.dtype)},hE={kernelName:os,backendName:"webgl",kernelFunc:AH};p();var RH=`if (b == 0.0) return NAN;
  return mod(a, b);`,DH=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+ur+`
  return result;
`,FH=ke({opSnippet:RH,packedOpSnippet:DH}),gE={kernelName:"Mod",backendName:"webgl",kernelFunc:FH};p();p();var ud=class{constructor(e,t,n){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[e,n],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${t-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${t-1}));
      }
    `}};p();p();var OH=`
if (a == b) {
  return 1.0;
};
return a / b;`,PH=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,aw=ke({opSnippet:OH,packedOpSnippet:PH,checkOutOfBounds:!0}),xE={kernelName:Ba,backendName:"webgl",kernelFunc:aw};p();var yE="return a - b;",iw=ke({opSnippet:yE,packedOpSnippet:yE,supportsComplex:!0,cpuKernelImpl:M_}),bE={kernelName:"Sub",backendName:"webgl",kernelFunc:iw};function uw(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{dim:s}=n,a=v.parseAxisParam([s],o.shape),u=sw({inputs:{x:o},backend:t,attrs:{reductionIndices:a,keepDims:!1}}),l=_.expandShapeToKeepDim(u.shape,a),i=W({inputs:{x:u},backend:t,attrs:{shape:l}}),c=iw({inputs:{a:o,b:i},backend:t}),m=rw({inputs:{x:c},backend:t}),f=ra({inputs:{x:m},backend:t,attrs:{axis:a,keepDims:!1}}),d=W({inputs:{x:f},backend:t,attrs:{shape:l}}),g=aw({inputs:{a:m,b:d},backend:t});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(c),t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(d),g}var wE={kernelName:bs,backendName:"webgl",kernelFunc:uw};function MH(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{numSamples:s,seed:a,normalized:u}=n,l=u?o:uw({inputs:{logits:o},backend:t,attrs:{dim:o.shape.length-1}}),i=l.shape[0],c=l.shape[1],m=new ud(i,c,s),f=[[a]],d=t.runWebGLProgram(m,[l],"int32",f);return u||t.disposeIntermediateTensorInfo(l),d}var vE={kernelName:ss,backendName:"webgl",kernelFunc:MH};p();var LH=it+`
  return -x;
`,BH=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function VH(r){let{inputs:e,backend:t}=r,{x:n}=e;if(t.shouldExecuteOnCPU([n])){let s=t.texData.get(n.dataId),[a,u]=y_(s.values,n.shape,n.dtype);return t.makeTensorInfo(u,n.dtype,a)}let o;return R().getBool("WEBGL_PACK_UNARY_OPERATIONS")?o=new jt(n.shape,BH):o=new bt(n.shape,LH),t.runWebGLProgram(o,[n],n.dtype)}var SE={kernelName:"Neg",backendName:"webgl",kernelFunc:VH};p();var UH=Zr.nonMaxSuppressionV3Impl;function WH(r){_.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:a,iouThreshold:u,scoreThreshold:l}=n,i=t.readSync(o.dataId),c=t.readSync(s.dataId),{selectedIndices:m}=UH(i,c,a,u,l);return t.makeTensorInfo([m.length],"int32",new Int32Array(m))}var IE={kernelName:as,backendName:"webgl",kernelFunc:WH};p();var GH=Zr.nonMaxSuppressionV4Impl;function zH(r){_.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:a,iouThreshold:u,scoreThreshold:l,padToMaxOutputSize:i}=n,c=t.readSync(o.dataId),m=t.readSync(s.dataId),{selectedIndices:f,validOutputs:d}=GH(c,m,a,u,l,i);return[t.makeTensorInfo([f.length],"int32",new Int32Array(f)),t.makeTensorInfo([],"int32",new Int32Array([d]))]}var CE={kernelName:is,backendName:"webgl",kernelFunc:zH};p();var HH=Zr.nonMaxSuppressionV5Impl;function qH(r){_.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:a,iouThreshold:u,scoreThreshold:l,softNmsSigma:i}=n,c=t.readSync(o.dataId),m=t.readSync(s.dataId),f=a,d=u,g=l,y=i,{selectedIndices:x,selectedScores:b}=HH(c,m,f,d,g,y);return[t.makeTensorInfo([x.length],"int32",new Int32Array(x)),t.makeTensorInfo([b.length],"float32",new Float32Array(b))]}var NE={kernelName:us,backendName:"webgl",kernelFunc:qH};p();p();var ld=class{constructor(e,t,n,o){this.variableNames=["indices"],this.outputShape=[e,t],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${o}), float(${n}),
                      float(index == coords.y)));
      }
    `}};var KH=r=>{let{inputs:e,backend:t,attrs:n}=r,{indices:o}=e,{dtype:s,depth:a,onValue:u,offValue:l}=n,i=v.sizeFromShape(o.shape),c=new ld(i,a,u,l),m=W({inputs:{x:o},backend:t,attrs:{shape:[i]}}),f=t.runWebGLProgram(c,[m],s);t.disposeIntermediateTensorInfo(m);let d=[...o.shape,a],g=W({inputs:{x:f},backend:t,attrs:{shape:d}});return t.disposeIntermediateTensorInfo(f),g},TE={kernelName:ls,backendName:"webgl",kernelFunc:KH};p();p();function Bl(r){let{inputs:e,backend:t}=r,{x:n}=e;if(n.dtype==="complex64"){let o=Cn({inputs:{input:n},backend:t}),s=Bl({inputs:{x:o},backend:t}),a=oa({inputs:{input:n},backend:t}),u=Bl({inputs:{x:a},backend:t}),l=Yt({inputs:{real:s,imag:u},backend:t});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(s),t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(u),l}else return Nn({attrs:{shape:n.shape,dtype:n.dtype,value:n.dtype==="string"?"":0},backend:t})}var _E={kernelName:Ii,backendName:"webgl",kernelFunc:Bl};function kE(r){let{inputs:e,backend:t}=r,{x:n}=e;if(n.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(n.dtype==="complex64"){let o=Cn({inputs:{input:n},backend:t}),s=kE({inputs:{x:o},backend:t}),a=oa({inputs:{input:n},backend:t}),u=Bl({inputs:{x:a},backend:t}),l=Yt({inputs:{real:s,imag:u},backend:t});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(s),t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(u),l}else return Nn({attrs:{shape:n.shape,dtype:n.dtype,value:1},backend:t})}var EE={kernelName:Za,backendName:"webgl",kernelFunc:kE};p();function jH(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n;if(e.length===1)return Kf({inputs:{input:e[0]},backend:t,attrs:{dim:o}});let s=e[0].shape,a=e[0].dtype;e.forEach(c=>{v.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),v.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let u=[],l=e.map(c=>{let m=Kf({inputs:{input:c},backend:t,attrs:{dim:o}});return u.push(m),m}),i=tw({inputs:l,backend:t,attrs:{axis:o}});return u.forEach(c=>t.disposeIntermediateTensorInfo(c)),i}var $E={kernelName:Ja,backendName:"webgl",kernelFunc:jH};p();p();var pd=class{constructor(e,t,n){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((i,c)=>i[0]+e[c]+i[1]);let o=e.length,s=ue(o),a=t.map(i=>i[0]).join(","),u=t.map((i,c)=>i[0]+e[c]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,o);if(o===1){this.userCode=`
        int start = ${a};
        int end = ${u};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${u});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${l}));
        }
      }
    `}};p();var cd=class{constructor(e,t,n){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((y,x)=>y[0]+e[x]+y[1]);let o=e.length,s=ue(o),a=t.map(y=>y[0]).join(","),u=t.map((y,x)=>y[0]+e[x]).join(","),l=Xe("rc",o),i=Xe("source",o),c=`${l[o-1]} < ${this.outputShape[o-1]}`,m=o===1?"source":`vec2(${i.slice(-2).join()})`,f=[`${s} rc = outputLoc;`,`${l[o-1]} += 1;
       if(${c}) {
      `,o===1?"":`}
       rc = outputLoc;
       ${l[o-2]} += 1;
       if(${l[o-2]} < ${this.outputShape[o-2]}) {`,o===1?"":`  ${l[o-1]} += 1;
         if(${c}) {`],d=o===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",g="";for(let y=0,x=o===1?2:4;y<x;y++)g+=`
        ${f[y]}
        if (${d}) {
          result[${y}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${y}] = getChannel(getX(${i.join()}), ${m});
        }
      `;g+=o===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${u});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${g}
        setOutput(result);
      }
    `}};var lw=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{paddings:s,constantValue:a}=n;if(v.sizeFromShape(o.shape)===0){let i=s.map((c,m)=>c[0]+o.shape[m]+c[1]);return Nn({backend:t,attrs:{shape:i,value:a,dtype:o.dtype}})}let u=R().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new cd(o.shape,s,a):new pd(o.shape,s,a),l=[[a]];return t.runWebGLProgram(u,[o],o.dtype,l)},AE={kernelName:ps,backendName:"webgl",kernelFunc:lw};p();var XH=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,YH=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+ur+`
  return result;
`,QH=ke({opSnippet:XH,packedOpSnippet:YH}),RE={kernelName:"Pow",backendName:"webgl",kernelFunc:QH};p();function ZH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n,u=o.shape.length,l=[],i=v.parseAxisParam(s,o.shape),c=i,m=_.getAxesPermutation(c,u),f=o;m!=null&&(f=Be({inputs:{x:o},backend:t,attrs:{perm:m}}),c=_.getInnerMostAxes(c.length,u),l.push(f)),_.assertAxesAreInnerMostDims("prod",c,u);let d;if(t.shouldExecuteOnCPU([f])){let g=t.texData.get(f.dataId).values,{outVals:y,outShape:x,outDtype:b}=w_(f.shape,f.dtype,g,c);d=t.makeTensorInfo(x,b,y)}else{let[g,y]=_.computeOutAndReduceShapes(f.shape,c),x=v.sizeFromShape(y),b=W({inputs:{x:f},backend:t,attrs:{shape:[-1,x]}}),I=Rs(o.dtype),N=lr(b,I,"prod",t);d=W({inputs:{x:N},backend:t,attrs:{shape:g}}),l.push(b),l.push(N)}if(a){l.push(d);let g=_.expandShapeToKeepDim(d.shape,i);d=W({inputs:{x:d},backend:t,attrs:{shape:g}})}return l.forEach(g=>t.disposeIntermediateTensorInfo(g)),d}var DE={kernelName:Kn,backendName:"webgl",kernelFunc:ZH};p();function JH(r){let{inputs:e,backend:t,attrs:n}=r,{paramsNestedSplits:o,paramsDenseValues:s,indices:a}=e,{outputRaggedRank:u}=n,l=o.map(b=>t.readSync(b.dataId)),i=o.map(b=>b.shape),c=t.readSync(s.dataId),m=t.readSync(a.dataId),[f,d,g]=v_(l,i,c,s.shape,s.dtype,m,a.shape,u),y=f.map(b=>t.makeTensorInfo([b.length],"int32",b)),x=t.makeTensorInfo(g,s.dtype,d);return y.concat([x])}var FE={kernelName:zp,backendName:"webgl",kernelFunc:JH};p();function eq(r){let{inputs:e,backend:t}=r,{starts:n,limits:o,deltas:s}=e,a=t.readSync(n.dataId),u=t.readSync(o.dataId),l=t.readSync(s.dataId),[i,c]=S_(a,n.shape,n.dtype,u,o.shape,l,s.shape),m=t.makeTensorInfo([i.length],"int32",i),f=t.makeTensorInfo([c.length],n.dtype,c);return[m,f]}var OE={kernelName:Hp,backendName:"webgl",kernelFunc:eq};p();function tq(r){let{inputs:e,backend:t,attrs:n}=r,{shape:o,values:s,defaultValue:a,rowPartitionTensors:u}=e,{rowPartitionTypes:l}=n,i=t.readSync(o.dataId),c=t.readSync(s.dataId),m=t.readSync(a.dataId),f=u.map(x=>t.readSync(x.dataId)),d=u.map(x=>x.shape),[g,y]=I_(i,o.shape,c,s.shape,s.dtype,m,a.shape,f,d,l);return t.makeTensorInfo(g,s.dtype,y)}var PE={kernelName:qp,backendName:"webgl",kernelFunc:tq};p();var pw=r=>{let{backend:e,attrs:t}=r,{start:n,stop:o,step:s,dtype:a}=t,u=C_(n,o,s,a);return e.makeTensorInfo([u.length],a,u)},ME={kernelName:ei,backendName:"webgl",kernelFunc:pw};p();var rq="return 1.0 / x;",nq=Z({opSnippet:rq}),LE={kernelName:ti,backendName:"webgl",kernelFunc:nq};p();var oq=it+`
  return (x < 0.0) ? 0.0 : x;
`,sq=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,aq=Z({opSnippet:oq,packedOpSnippet:sq}),BE={kernelName:ri,backendName:"webgl",kernelFunc:aq};p();var iq=it+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,uq=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,lq=Z({opSnippet:iq,packedOpSnippet:uq}),VE={kernelName:oi,backendName:"webgl",kernelFunc:lq};p();p();var md=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.outputShape=[];let[a,u,l,i]=e;this.outputShape=[a,t,n,i];let c=[o&&t>1?u-1:u,o&&n>1?l-1:l],m=[o&&t>1?t-1:t,o&&n>1?n-1:n],f;s?f="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/m[0]},
          ${c[1]/m[1]});
      const vec2 inputShapeRC = vec2(${u}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};p();var fd=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,u,l,i]=e;this.outputShape=[a,t,n,i];let c=[o&&t>1?u-1:u,o&&n>1?l-1:l],m=[o&&t>1?t-1:t,o&&n>1?n-1:n],f;s?f="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/m[0]},
          ${c[1]/m[1]},
          ${c[1]/m[1]});
      const vec3 inputShapeRC = vec3(${u}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${i-1};
        bool hasNextRow = coords.z < ${n-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function pq(r){let{inputs:e,backend:t,attrs:n}=r,{images:o}=e,{alignCorners:s,halfPixelCenters:a,size:u}=n,[l,i]=u,c=R().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new fd(o.shape,l,i,s,a):new md(o.shape,l,i,s,a);return t.runWebGLProgram(c,[o],"float32")}var UE={kernelName:fs,backendName:"webgl",kernelFunc:pq};p();p();var dd=class{constructor(e,t,n){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,o,s]=t,[,a,u]=e,l=[n&&a>1?o-1:o,n&&u>1?s-1:s],i=[n&&a>1?a-1:a,n&&u>1?u-1:u],c=l[0]/i[0],m=l[1]/i[1],f=1/c,d=1/m,g=Math.ceil(f)*2+2,y=Math.ceil(d)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${m});

        const float invHeightScale = float(${f});
        const float invWidthScale = float(${d});

        const int winHeight = int(${g});
        const int winWidth = int(${y});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${u}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${o-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function cq(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:a}=n,u=new dd(s.shape,o.shape,a);return t.runWebGLProgram(u,[s],s.dtype)}var WE={kernelName:Wu,backendName:"webgl",kernelFunc:cq};p();p();var hd=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.outputShape=[];let[a,u,l,i]=e;this.outputShape=[a,t,n,i];let c=[o&&t>1?u-1:u,o&&n>1?l-1:l],m=[o&&t>1?t-1:t,o&&n>1?n-1:n],f=o?"0.5":"0.0",d;s?d="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":d="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/m[0]},
          ${c[1]/m[1]});
      const vec2 inputShapeRC = vec2(${u}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${d};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${f})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};p();var gd=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,u,l,i]=e;this.outputShape=[a,t,n,i];let c=[o&&t>1?u-1:u,o&&n>1?l-1:l],m=[o&&t>1?t-1:t,o&&n>1?n-1:n],f=o?"0.5":"0.0",d;s?d="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":d="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/m[0]},
          ${c[1]/m[1]},
          ${c[1]/m[1]});
      const vec3 inputShapeRC = vec3(${u}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${d};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${f})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${i-1};
        bool hasNextRow = coords.z < ${n-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function mq(r){let{inputs:e,backend:t,attrs:n}=r,{images:o}=e,{alignCorners:s,halfPixelCenters:a,size:u}=n,[l,i]=u,c=R().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new gd(o.shape,l,i,s,a):new hd(o.shape,l,i,s,a);return t.runWebGLProgram(c,[o],o.dtype)}var GE={kernelName:ms,backendName:"webgl",kernelFunc:mq};p();p();var xd=class{constructor(e,t,n){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,o,s]=t,[,a,u]=e,l=[n&&a>1?o-1:o,n&&u>1?s-1:s],i=[n&&a>1?a-1:a,n&&u>1?u-1:u],c=l[0]/i[0],m=l[1]/i[1],f=1/c,d=1/m,g=Math.ceil(f)*2+2,y=Math.ceil(d)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${m});

        const float invHeightScale = float(${f});
        const float invWidthScale = float(${d});

        const int winHeight = int(${g});
        const int winWidth = int(${y});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${u}) {
              continue;
            }

            float sourceFracRow =
              float(${l[0]}) *
                (float(dyR) / float(${i[0]}));

            float sourceFracCol =
                float(${l[1]}) *
                  (float(dyC) / float(${i[1]}));

            int sourceNearestRow = int(min(
                float(int(${o}) - 1),
                ${n} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${n} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function fq(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:a}=n,u=new xd(s.shape,o.shape,a);return t.runWebGLProgram(u,[s],s.dtype)}var zE={kernelName:Uu,backendName:"webgl",kernelFunc:fq};p();p();var yd=class{constructor(e,t){this.variableNames=["x"];let n=e.length;if(n>4)throw new Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);if(this.outputShape=e,n===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${e[0]} - coord - 1));
        }
      `;return}let o=u=>t.indexOf(u)!==-1&&e[u]!==1?`${e[u]} - coords[${u}] - 1`:`coords[${u}]`,s=e.map((u,l)=>o(l)).join(","),a=ue(n);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};p();var bd=class{constructor(e,t){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let n=e.length;if(n>4)throw new Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);this.outputShape=e;let o=Xe("rc",n),s=`${o[n-1]} + 1 < ${this.outputShape[n-1]}`,a=`${o[n-2]} + 1 < ${this.outputShape[n-2]}`,u=ue(n);n===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${e[0]} - rc - 1),
            ${e[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${e[0]} - (rc  + 1) - 1),
                ${e[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${u} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${l(o.slice())};
          if(${s}){
            result.g = ${i(o.slice())};
          }
          if(${a}) {
            result.b = ${c(o.slice())};
            if(${s}) {
              result.a = ${m(o.slice())};
            }
          }
          setOutput(result);
        }
    `;function l(g){return f(g)}function i(g){return g[n-1]="("+g[n-1]+" + 1)",f(g)}function c(g){return g[n-2]="("+g[n-2]+" + 1)",f(g)}function m(g){return g[n-1]="("+g[n-1]+" + 1)",g[n-2]="("+g[n-2]+" + 1)",f(g)}function f(g){let y=e.map((I,N)=>d(N,g)),x=y.join(","),b=y.slice(-2).join(",");return`getChannel(getX(${x}), vec2(${b}))`}function d(g,y){return t.indexOf(g)!==-1&&e[g]!==1?`${e[g]} - ${y[g]} - 1`:`${y[g]}`}}};function dq(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dims:s}=n,a=o.shape.length,u=v.parseAxisParam(s,o.shape);if(a===0)return Ye({inputs:{x:o},backend:t});let l=R().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new bd(o.shape,u):new yd(o.shape,u);return t.runWebGLProgram(l,[o],o.dtype)}var HE={kernelName:ds,backendName:"webgl",kernelFunc:dq};p();p();var wd=class{constructor(e,t){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let n=e[1],o=e[2];this.outputShape=e;let s="";typeof t=="number"?s=`float outputValue = ${t.toFixed(2)};`:s=`
        vec3 fill = vec3(${t.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${o} && coordY >= 0 && coordY < ${n}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var qE={kernelName:Ts,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{image:n}=r,{radians:o,fillValue:s,center:a}=e,u=t,l=new wd(n.shape,s),[i,c]=_.getImageCenter(a,n.shape[1],n.shape[2]),m=[[i,c,Math.sin(o),Math.cos(o)]];return u.runWebGLProgram(l,[n],n.dtype,m)}};p();var hq=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,gq=Z({opSnippet:hq}),KE={kernelName:si,backendName:"webgl",kernelFunc:gq};p();var xq="return inversesqrt(x);",yq=Z({opSnippet:xq,cpuKernelImpl:N_}),jE={kernelName:jn,backendName:"webgl",kernelFunc:yq};p();p();var No=class{constructor(e,t,n,o,s,a,u=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let i=ue(s.length),c=ue(a.length),m="";n===1?m="i":n===2&&(m="i, j");let f=`getIndices(${m})`,d="";o===1?d="i":o===2&&(d="i, coords[1]");let g=`getUpdates(${d})`,y="";l&&(y="coords[0], coords[1]");let x=`getDefaultValue(${y})`,b=t>1?"strides[j]":"strides";this.userCode=`
        ${i} strides = ${i}(${s});

        void main() {
          ${c} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${e}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${t}; j++) {
              int index = round(${f});
              flattenedIndex += index * ${b};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${g};
              found = true;
            }
          }
          setOutput(mix(${x}, sum, float(found)));
        }
      `}};p();var vd=class{constructor(e,t,n,o,s,a,u=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=a;let i=ue(s.length),c=ue(a.length),m="";n===1?m="i":n===2&&(m="i, j");let f=`getIndices(${m})`,d="";o===1?d="i":o===2&&(d="i, coords[1]");let g=`getUpdates(${d})`,y="";l&&(y="coords[0], coords[1]");let x=`getDefaultValue(${y})`,b=t>1?"strides[j]":"strides",I=t>1?"strides[j + 1]":"strides";this.userCode=`
        ${i} strides = ${i}(${s});

        void main() {
          ${c} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${e}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${t}; j+=2) {
              ivec4 index = round(${f});
              flattenedIndex += index.xz * ${b};
              if (j + 1 < ${t}) {
                flattenedIndex += index.yw * ${I};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${g};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${x}, sum, found));
        }
      `}};function bq(r){let{inputs:e,backend:t,attrs:n}=r,{indices:o,updates:s}=e,{shape:a}=n,{sliceRank:u,numUpdates:l,sliceSize:i,strides:c,outputSize:m}=_.calculateShapes(s,o,a),f=[m/i,i];if(m===0)return t.makeTensorInfo(a,o.dtype);let d=W({inputs:{x:o},backend:t,attrs:{shape:[l,u]}}),g=W({inputs:{x:s},backend:t,attrs:{shape:[l,i]}}),y=t.makeTensorInfo([],"float32",new Float32Array([0])),x;R().getBool("WEBGL_PACK")?x=new vd(l,u,d.shape.length,g.shape.length,c,f):x=new No(l,u,d.shape.length,g.shape.length,c,f);let b=t.runWebGLProgram(x,[g,d,y],g.dtype),I=W({inputs:{x:b},backend:t,attrs:{shape:a}});return t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(b),t.disposeIntermediateTensorInfo(y),I}var XE={kernelName:hs,backendName:"webgl",kernelFunc:bq};p();p();var Sd=class{constructor(e,t,n,o){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[e,n];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(t+1))}; ++i) { if (left >= right) break;`,u=R().getNumber("WEBGL_VERSION")===2?s:a,l=o==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${u}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${l} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function wq(r){let{inputs:e,backend:t,attrs:n}=r,{sortedSequence:o,values:s}=e,{side:a}=n,u=new Sd(o.shape[0],o.shape[1],s.shape[1],a),l=[[o.shape[1]]];return t.runWebGLProgram(u,[o,s],"int32",l)}var YE={kernelName:xs,backendName:"webgl",kernelFunc:wq};p();p();var Id=class{constructor(e,t,n){this.variableNames=["c","a","b"],this.outputShape=t;let o,s;if(n>4)throw Error(`Where for rank ${n} is not yet supported`);if(n===1)s="resRC",o="resRC";else{let u=["resRC.x","resRC.y","resRC.z","resRC.w"],l=[],i=[];for(let c=0;c<t.length;c++)i.push(`${u[c]}`),c<e&&l.push(`${u[c]}`);o=l.join(),s=i.join()}let a=ue(n);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${o});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function vq(r){let{inputs:e,backend:t}=r,{condition:n,t:o,e:s}=e,a=new Id(n.shape.length,o.shape,o.shape.length);return t.runWebGLProgram(a,[n,o,s],$t(o.dtype,s.dtype))}var QE={kernelName:ai,backendName:"webgl",kernelFunc:vq};p();var Sq=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${_.SELU_SCALEALPHA};
  float scale = ${_.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,Iq=Z({opSnippet:Sq}),ZE={kernelName:ii,backendName:"webgl",kernelFunc:Iq};p();var Cq=Er+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,Nq=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Tq=Z({opSnippet:Cq,packedOpSnippet:Nq,cpuKernelImpl:__}),JE={kernelName:Xn,backendName:"webgl",kernelFunc:Tq};p();var _q=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,kq=Z({opSnippet:_q}),e2={kernelName:li,backendName:"webgl",kernelFunc:kq};p();var Eq=Er+`
  return sin(x);
`,$q=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${ur}
  return result;
`,Aq=Z({opSnippet:Eq,packedOpSnippet:$q}),t2={kernelName:"Sin",backendName:"webgl",kernelFunc:Aq};p();var Rq=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,Dq=Z({opSnippet:Rq}),r2={kernelName:ui,backendName:"webgl",kernelFunc:Dq};p();var Fq=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,Oq=Z({opSnippet:Fq}),n2={kernelName:pi,backendName:"webgl",kernelFunc:Oq};p();var Pq=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,paddings:a}=n;v.assert(o.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let u=s.reduce((b,I)=>b*I),l=[[0,0]];l.push(...a);for(let b=1+s.length;b<o.shape.length;++b)l.push([0,0]);let i=[],c=lw({inputs:{x:o},backend:t,attrs:{paddings:l,constantValue:0}}),m=_.getReshaped(c.shape,s,u,!1),f=_.getPermuted(m.length,s.length,!1),d=_.getReshapedPermuted(c.shape,s,u,!1),g=W({inputs:{x:c},backend:t,attrs:{shape:m}}),y=Be({inputs:{x:g},backend:t,attrs:{perm:f}}),x=W({inputs:{x:y},backend:t,attrs:{shape:d}});return i.push(c),i.push(g),i.push(y),i.forEach(b=>t.disposeIntermediateTensorInfo(b)),x},o2={kernelName:ci,backendName:"webgl",kernelFunc:Pq};p();function Mq(r){let{inputs:e,backend:t}=r,{indices:n,values:o,denseShape:s,defaultValue:a}=e;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(n.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${n.shape}`);if(o.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${o.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let u=t.readSync(n.dataId),l=t.readSync(o.dataId),i=t.readSync(s.dataId),c=t.readSync(a.dataId)[0],[m,f,d,g,y]=E_(u,n.shape,n.dtype,l,o.dtype,i,c);return[t.makeTensorInfo(f,n.dtype,m),t.makeTensorInfo([f[0]],o.dtype,d),t.makeTensorInfo([g.length],"bool",new Uint8Array(g.map(x=>Number(x)))),t.makeTensorInfo([y.length],n.dtype,new Int32Array(y))]}var s2={kernelName:fi,backendName:"webgl",kernelFunc:Mq};p();function Lq(r){let{inputs:e,backend:t}=r,{inputIndices:n,inputShape:o,newShape:s}=e;if(n.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${n.shape}`);if(o.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${o.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(t.readSync(o.dataId)),u=t.readSync(n.dataId),l=Array.from(t.readSync(s.dataId)),[i,c,m]=$_(u,n.shape,n.dtype,a,l);return[t.makeTensorInfo(c,n.dtype,i),t.makeTensorInfo([m.length],s.dtype,new Int32Array(m))]}var a2={kernelName:ws,backendName:"webgl",kernelFunc:Lq};p();function Bq(r){let{inputs:e,backend:t}=r,{data:n,indices:o,segmentIds:s}=e;if(n.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${o.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=t.readSync(n.dataId),u=t.readSync(o.dataId),l=t.readSync(s.dataId),[i,c]=nf(a,n.shape,n.dtype,u,l,!0);return t.makeTensorInfo(c,n.dtype,i)}var i2={kernelName:di,backendName:"webgl",kernelFunc:Bq};p();function Vq(r){let{inputs:e,backend:t}=r,{data:n,indices:o,segmentIds:s}=e;if(n.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${o.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=t.readSync(n.dataId),u=t.readSync(o.dataId),l=t.readSync(s.dataId),[i,c]=nf(a,n.shape,n.dtype,u,l);return t.makeTensorInfo(c,n.dtype,i)}var u2={kernelName:hi,backendName:"webgl",kernelFunc:Vq};p();function Uq(r){let{inputs:e,backend:t,attrs:n}=r,{sparseIndices:o,sparseValues:s,defaultValue:a}=e,{outputShape:u}=n,{sliceRank:l,numUpdates:i,sliceSize:c,strides:m,outputSize:f}=_.calculateShapes(s,o,u),d=!1;if(s.dtype==="string"){let b=t.bufferSync(o),I=t.bufferSync(s),N=v.decodeString(t.readSync(a.dataId)[0]),k=T_(b,I,u,f,c,i,l,m,N,d);return t.makeTensorInfo(u,k.dtype,k.values)}let g=new No(i,l,o.shape.length,s.shape.length,m,[f,1],d),y=t.runWebGLProgram(g,[s,o,a],s.dtype),x=W({inputs:{x:y},backend:t,attrs:{shape:u}});return t.disposeIntermediateTensorInfo(y),x}var l2={kernelName:vs,backendName:"webgl",kernelFunc:Uq};p();function Wq(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{numOrSizeSplits:s,axis:a}=n,u=v.parseAxisParam(a,o.shape)[0],l=_.prepareSplitSize(o,s,u),i=o.shape.length,c=new Array(i).fill(0),m=o.shape.slice();return l.map(f=>{let d=[...m];d[u]=f;let g=Br({inputs:{x:o},backend:t,attrs:{begin:c,size:d}});return c[u]+=f,g})}var p2={kernelName:mi,backendName:"webgl",kernelFunc:Wq};p();var c2="return sqrt(x);",Gq=Z({opSnippet:c2,packedOpSnippet:c2,cpuKernelImpl:A_}),m2={kernelName:Yn,backendName:"webgl",kernelFunc:Gq};p();var zq="return x * x;",Hq=Z({opSnippet:zq}),f2={kernelName:Kp,backendName:"webgl",kernelFunc:Hq};p();var d2="return (a - b) * (a - b);",qq=ke({opSnippet:d2,packedOpSnippet:d2}),h2={kernelName:Qn,backendName:"webgl",kernelFunc:qq};p();function Kq(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;if(o.dtype!=="string")throw new Error("Input must be of datatype string");let s=t.readSync(o.dataId),a=_.fromUint8ToStringArray(s),u=R_(a,"string",n);return t.makeTensorInfo(o.shape,"string",u)}var g2={kernelName:gi,backendName:"webgl",kernelFunc:Kq};p();function jq({inputs:r,attrs:e,backend:t}){let{x:n}=r,o=it+`
    return x > 0.0 ? 1.0 : float(${e.alpha});
  `,s=new bt(n.shape,o);return t.runWebGLProgram(s,[n],n.dtype)}var x2={kernelName:Ns,backendName:"webgl",kernelFunc:jq};p();p();var Cd=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=n;let o=n.length,s=ue(n.length),a=ue(n.length),u="";if(o===1)u="coords * strides + begin";else{let l=0;u=n.map((i,c)=>(l++,n.length===1?`coords * strides[${c}] + begin[${c}]`:`coords[${l-1}] * strides[${c}] + begin[${c}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${e});
      ${s} strides = ${s}(${t});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${u}));
      }
    `}};function Xq(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{begin:s,end:a,strides:u,beginMask:l,endMask:i,ellipsisMask:c,newAxisMask:m,shrinkAxisMask:f}=n,{finalShapeSparse:d,finalShape:g,isIdentity:y,sliceDim0:x,isSimpleSlice:b,begin:I,end:N,strides:k}=at.sliceInfo(o.shape,s,a,u,l,i,c,m,f),$;if(y)$=W({inputs:{x:o},backend:t,attrs:{shape:g}});else if(x||b){v.assert(o.shape.length>=1,()=>`Input must have rank at least 1, got: ${o.shape.length}`);let O=at.computeOutShape(I,N,k),P=Br({inputs:{x:o},backend:t,attrs:{begin:I,size:O}});$=W({inputs:{x:P},backend:t,attrs:{shape:g}}),t.disposeIntermediateTensorInfo(P)}else if(t.shouldExecuteOnCPU([o])){let P=t.readSync(o.dataId),F=xe(o.shape,o.dtype,P),M=D_(d,F,k,I);$=t.makeTensorInfo(g,o.dtype,M.values)}else{let P=new Cd(I,k,d);$=t.runWebGLProgram(P,[o],o.dtype)}let D=W({inputs:{x:$},backend:t,attrs:{shape:g}});return t.disposeIntermediateTensorInfo($),D}var y2={kernelName:Ss,backendName:"webgl",kernelFunc:Xq};p();function Yq(r){let{inputs:e,backend:t,attrs:n}=r,{separator:o,nGramWidths:s,leftPad:a,rightPad:u,padWidth:l,preserveShortSequences:i}=n,{data:c,dataSplits:m}=e,f=t.readSync(c.dataId),d=t.readSync(m.dataId),[g,y]=F_(f,d,o,s,a,u,l,i);return[t.makeTensorInfo([g.length],"string",g),t.makeTensorInfo(m.shape,"int32",y)]}var b2={kernelName:xi,backendName:"webgl",kernelFunc:Yq};p();function Qq(r){let{inputs:e,backend:t,attrs:n}=r,{skipEmpty:o}=n,{input:s,delimiter:a}=e;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let u=t.readSync(s.dataId),l=t.readSync(a.dataId)[0],[i,c,m]=O_(u,l,o),f=c.length;return[t.makeTensorInfo([f,2],"int32",i),t.makeTensorInfo([f],"string",c),t.makeTensorInfo([2],"int32",new Int32Array(m))]}var w2={kernelName:yi,backendName:"webgl",kernelFunc:Qq};p();function Zq(r){let{inputs:e,backend:t,attrs:n}=r,{numBuckets:o}=n,{input:s}=e;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(o<=0)throw new Error("Number of buckets must be at least 1");let a=t.readSync(s.dataId),u=P_(a,o);return t.makeTensorInfo(s.shape,"int32",u)}var v2={kernelName:bi,backendName:"webgl",kernelFunc:Zq};p();var Jq="return tan(x);",eK=Z({opSnippet:Jq}),S2={kernelName:"Tan",backendName:"webgl",kernelFunc:eK};p();var tK=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,rK=Z({opSnippet:tK}),I2={kernelName:wi,backendName:"webgl",kernelFunc:rK};p();function nK(r){let{inputs:e,backend:t,attrs:n}=r,{tensor:o,indices:s,updates:a}=e,{}=n,{sliceRank:u,numUpdates:l,sliceSize:i,strides:c,outputSize:m}=_.calculateShapes(a,s,o.shape),f=[m/i,i];if(m===0)return t.makeTensorInfo(o.shape,s.dtype);let d=W({inputs:{x:s},backend:t,attrs:{shape:[l,u]}}),g=W({inputs:{x:a},backend:t,attrs:{shape:[l,i]}}),y=W({inputs:{x:o},backend:t,attrs:{shape:f}}),x=new No(l,u,d.shape.length,g.shape.length,c,f,!1,!0),b=t.runWebGLProgram(x,[g,d,y],y.dtype),I=W({inputs:{x:b},backend:t,attrs:{shape:o.shape}});return t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(y),t.disposeIntermediateTensorInfo(b),I}var C2={kernelName:gs,backendName:"webgl",kernelFunc:nK};p();p();var Nd=class{constructor(e,t){this.variableNames=["A"];let n=new Array(e.length);for(let a=0;a<n.length;a++)n[a]=e[a]*t[a];this.outputShape=n,this.rank=n.length;let o=ue(this.rank),s=oK(e);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function oK(r){let e=r.length;if(e>5)throw Error(`Tile for rank ${e} is not yet supported`);if(e===1)return`imod(resRC, ${r[0]})`;let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],n=[];for(let o=0;o<r.length;o++)n.push(`imod(${t[o]}, ${r[o]})`);return n.join()}function cw(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{reps:s}=n;if(o.dtype==="string"||o.shape.length>5){let l=t.readSync(o.dataId),i=o.dtype==="string"?l.map(f=>v.decodeString(f)):l,c=xe(o.shape,o.dtype,i),m=L_(c,s);return t.makeTensorInfo(m.shape,m.dtype,m.values)}let a=new Nd(o.shape,s);return t.runWebGLProgram(a,[o],o.dtype)}var N2={kernelName:cn,backendName:"webgl",kernelFunc:cw};p();p();var Td=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=e,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},_d=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=e,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function aa(r,e){e!==null&&r.disposeIntermediateTensorInfo(e)}function T2(r){let e=1;for(;e<r;)e*=2;return e}function sK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{k:s,sorted:a}=n,u=R().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),l=R().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),i=o.shape,c=i[i.length-1];if(t.shouldExecuteOnCPU([o])||c<u||s>l){let M=t.readSync(o.dataId),[U,H]=B_(M,i,o.dtype,s,a);return[t.makeTensorInfo(U.shape,U.dtype,U.values),t.makeTensorInfo(H.shape,H.dtype,H.values)]}if(s===0)return i[i.length-1]=0,[t.makeTensorInfo(i,o.dtype,[]),t.makeTensorInfo(i,"int32",[])];if(c===1)return[o,Nn({attrs:{shape:i,dtype:"int32",value:0},backend:t})];let m=t.texData.get(o.dataId),f=m!==null&&m.isPacked,d=f?t.unpackTensor(o):o,y=v.sizeFromShape(i)/c,x=W({inputs:{x:d},attrs:{shape:[y,c]},backend:t});f&&aa(t,d);let b=T2(s),I=T2(c),N=null,k=()=>N===null?[x,x]:[x,N],$=(M,U,H)=>{let X=k(),ae=new Td(H),Ae=[[c],[N===null?1:0],[Number.NEGATIVE_INFINITY],[M],[U]],ce=N;N=t.runWebGLProgram(ae,X,"int32",Ae),aa(t,ce)};for(let M=1;M<b;M*=2){let U=M*2;for(let H=M;H>=1;H/=2)$(U,H,[y,I])}for(let M=I;M>b;M/=2){let U=k(),H=new _d([y,M/2]),ae=[[c],[N===null?1:0],[b]],pe=N;N=t.runWebGLProgram(H,U,"int32",ae),aa(t,pe);let Ae=b/2,ce=Ae*2;for(let De=Ae;De>=1;De/=2)$(ce,De,N.shape)}let D=N;N=Br({inputs:{x:N},backend:t,attrs:{begin:0,size:[y,s]}}),aa(t,D);let O=ow({inputs:{x,indices:N},backend:t,attrs:{axis:1,batchDims:1}});aa(t,x);let P=i.slice(0,-1);P.push(s),D=N,N=W({inputs:{x:N},attrs:{shape:P},backend:t}),aa(t,D);let F=O;return O=W({inputs:{x:O},attrs:{shape:P},backend:t}),aa(t,F),[O,N]}var _2={kernelName:Is,backendName:"webgl",kernelFunc:sK};p();p();var kd=class{constructor(e,t,n,o,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let u=n==="nearest"?1:2,l;switch(o){case"constant":l=1;break;case"reflect":l=2;break;case"wrap":l=3;break;case"nearest":l=4;break;default:l=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${l} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${e} && 0 <= coordX && coordX < ${t}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${t}));
                float mapY = mapCoord(inY, float(${e}));

                if (${u} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function aK(r){let{inputs:e,backend:t,attrs:n}=r,{image:o,transforms:s}=e,{interpolation:a,fillMode:u,fillValue:l,outputShape:i}=n,[c,m,f,d]=o.shape,[g,y]=i??[m,f],x=[c,g,y,d],b=new kd(m,f,a,u,l,x);return t.runWebGLProgram(b,[o,s],"float32")}var k2={kernelName:Cs,backendName:"webgl",kernelFunc:aK};p();function iK(r){let{inputs:e,attrs:t,backend:n}=r,{axis:o}=t,{x:s}=e;en(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=n.readSync(s.dataId),{outputValues:u,outputShape:l,indices:i}=V_(a,o,s.shape,s.dtype);return[n.makeTensorInfo(l,s.dtype,u),n.makeTensorInfo([i.length],"int32",i)]}var E2={kernelName:vi,backendName:"webgl",kernelFunc:iK};p();function uK(r){let{inputs:e,backend:t,attrs:n}=r,{value:o}=e,{axis:s}=n;s<0&&(s+=o.shape.length);let a=o,u=a.shape.length,l=o.shape[s],i=new Array(u-1),c=0;for(let y=0;y<u;y++)y!==s&&(i[c++]=a.shape[y]);let m=[],f=new Array(u).fill(0),d=a.shape.slice();d[s]=1;let g=new Array(l);for(let y=0;y<g.length;y++){f[s]=y;let x=Br({inputs:{x:a},backend:t,attrs:{begin:f,size:d}}),b=W({inputs:{x},backend:t,attrs:{shape:i}});g[y]=b,m.push(x)}return m.forEach(y=>t.disposeIntermediateTensorInfo(y)),g}var $2={kernelName:Si,backendName:"webgl",kernelFunc:uK};p();p();var Ed=class{constructor(e,t){this.variableNames=["x","segmentIds"];let n=e.windowSize,o=e.batchSize,s=e.inSize,a=e.numSegments,u=a*Math.ceil(s/n);this.outputShape=[o,u];let l="0.0",i="sumValue",c=Math.floor(n/4)*4,m=n%4,f=`
        sumValue += dot(values, segFilter);
    `,d="";s%n>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let g="";s%n>0&&(g=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${l};

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${g}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${n}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${f}
        }

        int inIdx = inOffset + ${c};
        if (${m===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${f}
        } else if (${m===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${f}
        } else if (${m===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${f}
        }
        setOutput(${i});
      }
    `}};function lK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,segmentIds:s}=e,{numSegments:a}=n,u=o.shape.length,l=[],i=0,c=_.getAxesPermutation([i],u),m=o;c!=null&&(m=Be({inputs:{x:o},backend:t,attrs:{perm:c}}),l.push(m),i=_.getInnerMostAxes(1,u)[0]);let f=_.segment_util.computeOutShape(m.shape,i,a),d=v.sizeFromShape([m.shape[i]]),g=W({inputs:{x:m},backend:t,attrs:{shape:[-1,d]}});l.push(g);let y=Rs(o.dtype),x=(k,$,D,O,P)=>{let F=k.shape[0],M=k.shape[1],U=_.segment_util.segOpComputeOptimalWindowSize(M,P),H={windowSize:U,inSize:M,batchSize:F,numSegments:P},X=new Ed(H,$),ae=t.compileAndRun(X,[k,D],O);if(l.push(ae),ae.shape[1]===P)return ae;let pe=pw({backend:t,attrs:{start:0,stop:P,step:1,dtype:"float32"}}),Ae=cw({inputs:{x:pe},backend:t,attrs:{reps:[M/U]}});return l.push(pe),l.push(Ae),x(ae,$,Ae,O,P)},b=x(g,"unsortedSegmentSum",s,y,a),I=W({inputs:{x:b},backend:t,attrs:{shape:f}}),N=I;if(c!=null){l.push(I);let k=_.getUndoAxesPermutation(c);N=Be({inputs:{x:N},backend:t,attrs:{perm:k}})}return l.forEach(k=>t.disposeIntermediateTensorInfo(k)),N}var A2={kernelName:jp,backendName:"webgl",kernelFunc:lK};var pK=[f1,h1,g1,x1,b1,w1,v1,S1,N1,T1,_1,k1,E1,$1,A1,R1,D1,F1,O1,P1,M1,B1,V1,U1,W1,q1,j1,X1,n1,Q1,J1,ek,tk,rk,nk,ok,sk,ak,ik,uk,ck,mk,fk,dk,hk,gk,xk,yk,bk,wk,vk,Sk,Ik,Ck,Nk,Tk,kk,Ek,$k,Ak,Dk,Fk,Ok,Pk,Mk,Lk,Bk,Vk,Uk,r1,Wk,Z1,Gk,zk,Hk,o1,qk,Kk,jk,Xk,Yk,Qk,Zk,Jk,eE,tE,nE,oE,sE,aE,iE,uE,pE,mE,fE,dE,hE,gE,vE,i1,SE,IE,CE,NE,G1,TE,EE,$E,AE,RE,s1,DE,FE,OE,PE,ME,z1,xE,LE,BE,VE,l1,UE,WE,GE,zE,HE,qE,KE,jE,XE,YE,QE,ZE,JE,e2,t2,r2,L1,wE,n2,o2,s2,a2,i2,u2,l2,p2,m2,f2,h2,g2,x2,y2,b2,w2,v2,bE,c1,S2,I2,C2,N2,_2,k2,m1,E2,$2,A2,_E];for(let r of pK)Yp(r);p();p();p();p();var ee;(function(r){r[r.float32=0]="float32",r[r.int32=1]="int32",r[r.bool=2]="bool",r[r.string=3]="string",r[r.complex64=4]="complex64"})(ee||(ee={}));var To;(function(r){r[r.linear=0]="linear",r[r.relu=1]="relu",r[r.relu6=2]="relu6",r[r.prelu=3]="prelu",r[r.leakyrelu=4]="leakyrelu",r[r.sigmoid=5]="sigmoid",r[r.elu=6]="elu"})(To||(To={}));var R2;function cK(r){R2=r.wasm.cwrap(Zn,null,["number","array","number","number","array","number","number","number","number","number","number","number","number"])}function mK(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s,bias:a,preluActivationWeights:u}=e;if(o.dtype!=="float32"||s.dtype!=="float32")throw new Error("_FusedMatMul for non non-float32 tensors not yet supported.");let{transposeA:l,transposeB:i,activation:c,leakyreluAlpha:m}=n,f=t.dataIdMap.get(o.dataId).id,d=t.dataIdMap.get(s.dataId).id,g=0;if(a!=null){let P=t.dataIdMap.get(a.dataId);if(P.shape.length!==1)throw new Error(`_FusedMatMul only supports rank-1 bias but got rank ${P.shape.length}.`);g=P.id}let y=u==null?0:t.dataIdMap.get(u.dataId).id,x=To[c];if(x==null)throw new Error(`${c} activation not yet supported for FusedConv2D in the wasm backend.`);let b=l?o.shape[2]:o.shape[1],I=i?s.shape[1]:s.shape[2],N=Cr.assertAndGetBroadcastShape(o.shape.slice(0,-2),s.shape.slice(0,-2)),k=t.makeOutput([...N,b,I],o.dtype),$=t.dataIdMap.get(k.dataId).id,D=new Uint8Array(new Int32Array(o.shape).buffer),O=new Uint8Array(new Int32Array(s.shape).buffer);return R2(f,D,o.shape.length,d,O,s.shape.length,l,i,x,g,y,m||0,$),k}var D2={kernelName:Zn,backendName:"wasm",setupFunc:cK,kernelFunc:mK};p();p();function Y(r,e){let t;function n(s){t=s.wasm.cwrap(r,null,["number","number","number"])}function o(s){let{backend:a,inputs:{x:u}}=s,l=a.dataIdMap.get(u.dataId).id,i=a.makeOutput(u.shape,e||u.dtype),c=a.dataIdMap.get(i.dataId).id;return v.sizeFromShape(i.shape)===0||t(l,ee[u.dtype],c),i}return{kernelName:r,backendName:"wasm",setupFunc:n,kernelFunc:o}}var F2=Y("Abs");p();var O2=Y(Ia);p();var P2=Y(Ca);p();p();function we(r,e,t){let n;function o(a){n=a.wasm.cwrap(r,null,["number","array","number","number","array","number","number","number"])}function s(a){let{backend:u,inputs:l}=a,{a:i,b:c}=l,m=u.dataIdMap.get(i.dataId).id,f=u.dataIdMap.get(c.dataId).id,d=t??i.dtype,g=_.assertAndGetBroadcastShape(i.shape,c.shape),y=u.makeOutput(g,d);if(v.sizeFromShape(g)===0)return y;let x=new Uint8Array(new Int32Array(i.shape).buffer),b=new Uint8Array(new Int32Array(c.shape).buffer),I=u.dataIdMap.get(y.dataId).id;return n(m,x,i.shape.length,f,b,c.shape.length,ee[i.dtype],I),y}return{kernelName:r,backendName:"wasm",setupFunc:o,kernelFunc:s}}var fK=!0,M2=we("Add",fK);p();var L2;function dK(r){L2=r.wasm.cwrap(Po,null,["array","number","number","number"])}function hK(r){let{inputs:e,backend:t}=r,n=t.makeOutput(e[0].shape,e[0].dtype);if(v.sizeFromShape(n.shape)===0)return n;let o=e.map(u=>t.dataIdMap.get(u.dataId).id),s=new Uint8Array(new Int32Array(o).buffer),a=t.dataIdMap.get(n.dataId).id;return L2(s,o.length,ee[n.dtype],a),n}var B2={kernelName:Po,backendName:"wasm",setupFunc:dK,kernelFunc:hK};p();p();p();p();function ia(r){let{inputs:{x:e},backend:t}=r;if(e.dtype==="string")return wt(t.readSync(e.dataId),e.shape,e.dtype);let n=t.makeOutput(e.shape,e.dtype),o=t.typedArrayFromHeap(e);return t.typedArrayFromHeap(n).set(o),n}var V2={kernelName:pn,backendName:"wasm",kernelFunc:ia};var U2;function gK(r){U2=r.wasm.cwrap(mn,null,["number","array","number","number","number","array","number"])}function br(r){let{inputs:e,backend:t,attrs:n}=r,[o,s]=yK(e.x.shape,n.perm),a=!0;for(let g=0;g<s.length;g++)s[g]!==g&&(a=!1);let u=xK(e.x.shape,n.perm),l={dataId:e.x.dataId,shape:o,dtype:e.x.dtype};if(a){let g=ia({inputs:e,backend:t});return g.shape=u,g}let i=t.makeOutput(u,l.dtype),c=t.dataIdMap.get(l.dataId).id,m=t.dataIdMap.get(i.dataId).id,f=new Uint8Array(new Int32Array(s).buffer),d=new Uint8Array(new Int32Array(l.shape).buffer);return U2(c,d,l.shape.length,ee[l.dtype],m,f,s.length),i}function xK(r,e){let t=new Array(r.length);for(let n=0;n<t.length;n++)t[n]=r[e[n]];return t}function yK(r,e){let t=[],n=[];for(let o=0;o<r.length;++o)r[o]!==1&&t.push(r[o]),r[e[o]]!==1&&n.push(e[o]);for(let o=0;o<n.length;++o){let s=-1;for(let a=0;a<n.length;++a)n[a]>=o&&(s===-1||n[s]>n[a])&&(s=a);n[s]=o}return[t,n]}var W2={kernelName:mn,backendName:"wasm",kernelFunc:br,setupFunc:gK};function Lt(r,e,t){let n=r.shape,o=r.shape.length,s=v.parseAxisParam(e,n),a=s,u=_.getAxesPermutation(a,o),l=null,i=!1;if(u!=null){let c=new Array(o);for(let d=0;d<c.length;d++)c[d]=n[u[d]];a=_.getInnerMostAxes(a.length,o),l=br({inputs:{x:r},attrs:{perm:u},backend:t});let m=t.dataIdMap.get(r.dataId).id;t.dataIdMap.get(l.dataId).id!==m&&(i=!0)}return{transposed:l,originalAxes:s,axes:a,inputWasTransposed:i}}var G2;function bK(r){G2=r.wasm.cwrap("All",null,["number, number, number"])}function wK(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,l=e.dataIdMap.get(a.dataId).id,i=a,{transposed:c,axes:m,originalAxes:f,inputWasTransposed:d}=Lt(a,o,e);if(d){let N=e.dataIdMap.get(c.dataId).id;i=c,l=N}let g=i.shape.length;_.assertAxesAreInnerMostDims("all",m,g);let[y,x]=_.computeOutAndReduceShapes(i.shape,m),b=v.sizeFromShape(x),I=e.makeOutput(y,a.dtype);if(v.sizeFromShape(i.shape)!==0){let N=e.dataIdMap.get(I.dataId).id;G2(l,b,N)}if(d&&e.disposeData(c.dataId),s){let N=_.expandShapeToKeepDim(I.shape,f);I.shape=N}return I}var z2={kernelName:"All",backendName:"wasm",setupFunc:bK,kernelFunc:wK};p();var H2;function vK(r){H2=r.wasm.cwrap("Any",null,["number, number, number"])}function SK(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,l=e.dataIdMap.get(a.dataId).id,i=a,{transposed:c,axes:m,originalAxes:f,inputWasTransposed:d}=Lt(a,o,e);if(d){let N=e.dataIdMap.get(c.dataId).id;i=c,l=N}let g=i.shape.length;_.assertAxesAreInnerMostDims("any",m,g);let[y,x]=_.computeOutAndReduceShapes(i.shape,m),b=v.sizeFromShape(x),I=e.makeOutput(y,a.dtype);if(v.sizeFromShape(i.shape)!==0){let N=e.dataIdMap.get(I.dataId).id;H2(l,b,N)}if(d&&e.disposeData(c.dataId),s){let N=_.expandShapeToKeepDim(I.shape,f);I.shape=N}return I}var q2={kernelName:"Any",backendName:"wasm",setupFunc:vK,kernelFunc:SK};p();p();function $d(r){let e;function t(o){e=o.wasm.cwrap(r,null,["number","number","number","number","number"])}function n(o){let{backend:s,inputs:a,attrs:u}=o,{axis:l}=u,{x:i}=a,c=s.dataIdMap.get(i.dataId).id,m=c,f=i,{transposed:d,axes:g,inputWasTransposed:y}=Lt(i,l,s);if(y){let $=s.dataIdMap.get(d.dataId).id;$!==c&&(f=d,m=$)}let x=f.shape.slice(0,-1),b=s.makeOutput(x,"int32"),I=s.dataIdMap.get(b.dataId).id,N=v.sizeFromShape(b.shape),k=f.shape[g[0]];return e(m,ee[f.dtype],N,k,I),y&&s.disposeData(d.dataId),b}return{kernelName:r,backendName:"wasm",setupFunc:t,kernelFunc:n}}var K2=$d(Na);p();var j2=$d(Ta);p();var X2=Y(_a);p();var Y2=Y(ka);p();var Q2=Y(Ea);p();var Z2=we(Aa,!1);p();var J2=Y($a);p();var e$;function IK(r){e$=r.wasm.cwrap(Mo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function CK(r){let{inputs:e,attrs:t,backend:n}=r,o=e.x,s=n.dataIdMap.get(o.dataId).id,{filterSize:a,strides:u,pad:l,dimRoundingMode:i}=t,c=_.computePool2DInfo(o.shape,a,u,1,l,i),m=c.filterHeight,f=c.filterWidth,d=c.padInfo.top,g=c.padInfo.right,y=c.padInfo.bottom,x=c.padInfo.left,b=c.strideHeight,I=c.strideWidth,N=c.inChannels;if(c.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${c.dataFormat}'. Please use 'channelsLast'.`);if(c.dilationWidth!==1||c.dilationHeight!==1)throw new Error(`was backend only supports average pooling with dilation = [1, 1], got [${c.dilationHeight}, ${c.dilationWidth}].`);let k=n.makeOutput(c.outShape,"float32"),$=n.dataIdMap.get(k.dataId).id;return e$(s,o.shape[0],o.shape[1],o.shape[2],m,f,d,g,y,x,b,I,N,$),k}var t$={kernelName:Mo,backendName:"wasm",setupFunc:IK,kernelFunc:CK};p();var r$;function NK(r){r$=r.wasm.cwrap("AvgPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function TK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,dimRoundingMode:l,dataFormat:i}=n,c=_.computePool3DInfo(o.shape,s,a,1,u,l,i),m=t.makeOutput(c.outShape,o.dtype);return r$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(m.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left),m}var n$={kernelName:Ra,backendName:"wasm",setupFunc:NK,kernelFunc:TK};p();var o$;function _K(r){o$=r.wasm.cwrap("AvgPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function kK(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:a,strides:u,pad:l,dimRoundingMode:i}=n,c=_.computePool3DInfo(s.shape,a,u,1,l,i),m=t.makeOutput(s.shape,s.dtype);return o$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(m.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left,c.filterDepth,c.filterHeight,c.filterWidth),m}var s$={kernelName:Fp,backendName:"wasm",setupFunc:_K,kernelFunc:kK};p();var a$;function EK(r){a$=r.wasm.cwrap("AvgPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function $K(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:a,strides:u,pad:l}=n,i=_.computePool2DInfo(s.shape,a,u,1,l),c=t.makeOutput(s.shape,s.dtype);return a$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(c.dataId).id,i.batchSize,i.inChannels,i.inHeight,i.inWidth,i.outHeight,i.outWidth,i.strideHeight,i.strideWidth,i.dilationHeight,i.dilationWidth,i.effectiveFilterHeight,i.effectiveFilterWidth,i.padInfo.top,i.padInfo.left,i.filterHeight,i.filterWidth),c}var i$={kernelName:Dp,backendName:"wasm",setupFunc:EK,kernelFunc:$K};p();p();function ot(r){let{inputs:e,attrs:t}=r,{x:n}=e,{shape:o}=t,s=v.sizeFromShape(n.shape),a=v.inferFromImplicitShape(o,s);return v.assert(s===v.sizeFromShape(a),()=>`new shape: ${a}, old shape: ${n.shape}. New shape and old shape must have the same number of elements.`),r.backend.incRef(n.dataId),{dataId:n.dataId,shape:a,dtype:n.dtype}}var u$={kernelName:ni,backendName:"wasm",kernelFunc:ot};var l$;function AK(r){l$=r.wasm.cwrap(Lo,null,["number","array","number","number","array","number","number","number","number"])}function RK(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s}=e,{transposeA:a,transposeB:u}=n;if(o.dtype!=="float32"||s.dtype!=="float32")throw new Error("BatchMatMul for non non-float32 tensors not yet supported.");let l=o.shape.length,i=s.shape.length,c=a?o.shape[l-2]:o.shape[l-1],m=u?s.shape[i-1]:s.shape[i-2],f=a?o.shape[l-1]:o.shape[l-2],d=u?s.shape[i-2]:s.shape[i-1],g=o.shape.slice(0,-2),y=s.shape.slice(0,-2),x=v.sizeFromShape(g),b=v.sizeFromShape(y),N=Cr.assertAndGetBroadcastShape(o.shape.slice(0,-2),s.shape.slice(0,-2)).concat([f,d]);v.assert(c===m,()=>`Error in matMul: inner shapes (${c}) and (${m}) of Tensors with shapes ${o.shape} and ${s.shape} and transposeA=${a} and transposeB=${u} must match.`);let k=a?[x,c,f]:[x,f,c],$=u?[b,d,m]:[b,m,d],D=ot({inputs:{x:o},backend:t,attrs:{shape:k}}),O=ot({inputs:{x:s},backend:t,attrs:{shape:$}}),P=t.dataIdMap.get(D.dataId).id,F=t.dataIdMap.get(O.dataId).id,M=a?D.shape[2]:D.shape[1],U=u?O.shape[1]:O.shape[2],H=Math.max(x,b),X=t.makeOutput([H,M,U],D.dtype),ae=t.dataIdMap.get(X.dataId).id,pe=new Uint8Array(new Int32Array(D.shape).buffer),Ae=new Uint8Array(new Int32Array(O.shape).buffer);return l$(P,pe,D.shape.length,F,Ae,O.shape.length,a,u,ae),t.disposeData(D.dataId),t.disposeData(O.dataId),X.shape=N,X}var p$={kernelName:Lo,backendName:"wasm",setupFunc:AK,kernelFunc:RK};p();p();p();function $r(r){let{inputs:{x:e},attrs:{begin:t,size:n},backend:o}=r,[s,a]=at.parseSliceParams(e,t,n),u=at.isSliceContinous(e.shape,s,a),l=o.readSync(e.dataId),i=o.makeOutput(a,e.dtype),c=v.computeStrides(e.shape),m=o.dataIdMap.get(i.dataId);if(u){let g=at.computeFlatOffset(s,c);return e.dtype==="string"?m.stringBytes=l.slice(g,g+v.sizeFromShape(a)):o.typedArrayFromHeap(i).set(l.subarray(g,g+v.sizeFromShape(a))),i}if(e.dtype==="string"){let g=iu(l,s,a,e.shape,e.dtype);return m.stringBytes=g,i}let f=o.typedArrayFromHeap(i),d=e.shape.length;if(d===2)DK(l,c[0],f,s,a);else if(d===3)FK(l,c[0],c[1],f,s,a);else if(d===4)OK(l,c[0],c[1],c[2],f,s,a);else{let g=iu(l,s,a,e.shape,e.dtype);f.set(g)}return i}function DK(r,e,t,n,o){let s=0,a=n[0],u=n[1],l=a+o[0];for(let i=a;i<l;i++){let c=i*e+u;t.set(r.subarray(c,c+o[1]),s),s+=o[1]}}function FK(r,e,t,n,o,s){let a=0,u=o[0],l=o[1],i=o[2],c=u+s[0],m=l+s[1];for(let f=u;f<c;f++)for(let d=l;d<m;d++){let g=f*e+d*t+i;n.set(r.subarray(g,g+s[2]),a),a+=s[2]}}function OK(r,e,t,n,o,s,a){let u=0,l=s[0],i=s[1],c=s[2],m=l+a[0],f=i+a[1],d=c+a[2],g=s[3];for(let y=l;y<m;y++)for(let x=i;x<f;x++)for(let b=c;b<d;b++){let I=y*e+x*t+b*n+g;o.set(r.subarray(I,I+a[3]),u),u+=a[3]}}var c$={kernelName:ys,backendName:"wasm",kernelFunc:$r};function PK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,crops:a}=n,u=s.reduce((b,I)=>b*I),l=_.getReshaped(o.shape,s,u),i=_.getPermuted(l.length,s.length),c=_.getReshapedPermuted(o.shape,s,u),m=_.getSliceBeginCoords(a,s.length),f=_.getSliceSize(c,a,s.length),d=ot({inputs:{x:o},backend:t,attrs:{shape:l}}),g=br({inputs:{x:d},backend:t,attrs:{perm:i}}),y=ot({inputs:{x:g},backend:t,attrs:{shape:c}}),x=$r({inputs:{x:y},backend:t,attrs:{begin:m,size:f}});return t.disposeData(d.dataId),t.disposeData(g.dataId),t.disposeData(y.dataId),x}var m$={kernelName:Da,backendName:"wasm",kernelFunc:PK};p();var f$;function MK(r){f$=r.wasm.cwrap(Bo,null,["number","number","boolean","number","number","number"])}function LK(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,weights:s}=t,{size:a}=n,u=s.shape.reduce((m,f)=>m*f,1)!==0,l=o.shape.length===1?[a]:[o.shape[0],a],i=e.makeOutput(l,s.dtype);function c(m){return e.dataIdMap.get(m.dataId).id}return f$(c(o),a,u,c(s),ee[s.dtype],c(i)),i}var d$={kernelName:Bo,backendName:"wasm",setupFunc:MK,kernelFunc:LK};p();var BK=!0,h$=we(Dn,BK);p();function VK(r){let{inputs:e,backend:t}=r,{s0:n,s1:o}=e,s=t.typedArrayFromHeap(n),a=t.typedArrayFromHeap(o),u=_.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return t.makeOutput([u.length],"int32",void 0,new Int32Array(u))}var g$={kernelName:Fa,backendName:"wasm",kernelFunc:VK};p();function Qt(r){let{inputs:{x:e},attrs:{dtype:t},backend:n}=r,o=n.makeOutput(e.shape,t),s=n.typedArrayFromHeap(e);return n.typedArrayFromHeap(o).set(s),o}var x$={kernelName:ln,backendName:"wasm",kernelFunc:Qt};p();var y$=Y(Fn);p();var b$;function UK(r){b$=r.wasm.cwrap(Vo,null,["number","number","number","number"])}function WK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{clipValueMin:s,clipValueMax:a}=n,u=t.dataIdMap.get(o.dataId).id,l=t.makeOutput(o.shape,o.dtype),i=t.dataIdMap.get(l.dataId).id;return b$(u,s,a,i),l}var w$={kernelName:Vo,backendName:"wasm",setupFunc:UK,kernelFunc:WK};p();function mw(r){let{inputs:e,backend:t}=r,n=v.parseAxisParam(r.attrs.axis,e[0].shape)[0],o=e.map(d=>d.shape);_.assertParamsConsistent(o,n);let s=_.computeOutShape(e.map(d=>d.shape),n),a=e.filter(d=>v.sizeFromShape(d.shape)>0);if(a.length===1)return ia({inputs:{x:a[0]},backend:t});let u=t.makeOutput(s,e[0].dtype);if(v.sizeFromShape(s)===0)return u;if(a[0].dtype==="string"){let d=a.map(N=>{let $=[-1,v.sizeFromShape(N.shape.slice(n))];return ot({inputs:{x:N},backend:t,attrs:{shape:$}})}),g=d.map(N=>({vals:t.readSync(N.dataId),shape:N.shape}));s=_.computeOutShape(d.map(N=>N.shape),1);let y=d[0].shape[0]===1,x=Nl(g,s,e[0].dtype,y),b=_.computeOutShape(a.map(N=>N.shape),n);u.shape=b;let I=t.dataIdMap.get(u.dataId);return I.stringBytes=_.fromStringArrayToUint8(x),d.forEach(N=>t.disposeData(N.dataId)),u}let l=v.sizeFromShape(a[0].shape.slice(0,n)),i=0,c=a.map(d=>{let g=v.sizeFromShape(d.shape.slice(n));return i+=g,g}),m=a.map(d=>t.typedArrayFromHeap(d)),f=t.typedArrayFromHeap(u);for(let d=0;d<l;d++){let g=d*i;for(let y=0;y<m.length;y++){let x=c[y],b=d*x,I=m[y].subarray(b,b+x);f.set(I,g),g+=x}}return u}var v$={kernelName:Oa,backendName:"wasm",kernelFunc:mw};p();var S$;function GK(r){S$=r.wasm.cwrap(Uo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function zK(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s}=e,a=n.dataIdMap.get(o.dataId).id,u=n.dataIdMap.get(s.dataId).id,{strides:l,dilations:i,pad:c,dimRoundingMode:m,dataFormat:f}=t,d=_.convertConv2DDataFormat(f),g=_.computeConv2DInfo(o.shape,s.shape,l,i,c,m,!1,d),y=g.filterHeight,x=g.filterWidth,b=g.padInfo.top,I=g.padInfo.right,N=g.padInfo.bottom,k=g.padInfo.left,$=g.dilationHeight,D=g.dilationWidth,O=g.strideHeight,P=g.strideWidth,F=g.inChannels,M=g.outChannels,U=g.padInfo.type==="SAME"?1:0;if(g.dataFormat!=="channelsLast")throw new Error(`wasm backend Conv2D does not support dataFormat:'${g.dataFormat}'. Please use 'channelsLast'.`);let H=n.makeOutput(g.outShape,"float32"),X=n.dataIdMap.get(H.dataId).id;return S$(a,o.shape[0],o.shape[1],o.shape[2],u,y,x,b,I,N,k,U,$,D,O,P,F,M,X),H}var I$={kernelName:Uo,backendName:"wasm",setupFunc:GK,kernelFunc:zK};p();var C$;function HK(r){C$=r.wasm.cwrap(Wo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function qK(r){let{backend:e,inputs:t,attrs:n}=r,{dy:o,filter:s}=t,{strides:a,pad:u,dataFormat:l,dimRoundingMode:i,inputShape:c}=n,m=1,f=_.convertConv2DDataFormat(l),d=_.computeConv2DInfo(c,s.shape,a,m,u,i,!1,f),{batchSize:g,filterHeight:y,filterWidth:x,inChannels:b,inHeight:I,inWidth:N,outChannels:k,outHeight:$,outWidth:D,strideHeight:O,strideWidth:P}=d,F=y-1-d.padInfo.top,M=x-1-d.padInfo.left,U=d.dataFormat==="channelsLast",H=v.computeStrides(d.inShape),X=v.computeStrides(o.shape),[ae,pe,Ae]=v.computeStrides(s.shape),ce=H[0],De=U?H[1]:H[2],Qe=U?H[2]:1,pt=U?1:H[1],Rt=X[0],tt=U?X[1]:X[2],st=U?X[2]:1,Fe=U?1:X[1],wr=e.makeOutput(d.inShape,"float32"),pr=e.dataIdMap.get(wr.dataId).id,rn=e.dataIdMap.get(o.dataId).id,Iu=e.dataIdMap.get(s.dataId).id;return C$(rn,Iu,g,y,x,I,N,b,$,D,k,O,P,F,M,ae,pe,Ae,ce,De,Qe,pt,Rt,tt,st,Fe,pr),wr}var N$={kernelName:Wo,backendName:"wasm",setupFunc:HK,kernelFunc:qK};p();var T$;function KK(r){T$=r.wasm.cwrap(Go,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function jK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:l}=n;if(o.dtype!=="float32")throw new Error(`Tensor x must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let i=_.computeConv3DInfo(o.shape,s.shape,a,l,u),c=t.makeOutput(i.outShape,o.dtype);return T$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(c.dataId).id,i.batchSize,i.inDepth,i.inHeight,i.inWidth,i.inChannels,i.outDepth,i.outHeight,i.outWidth,i.outChannels,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.filterDepth,i.filterHeight,i.filterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),c}var _$={kernelName:Go,backendName:"wasm",setupFunc:KK,kernelFunc:jK};p();var k$;function XK(r){k$=r.wasm.cwrap(Mu,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function YK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:a,pad:u,filterShape:l}=n;if(o.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let i=_.computeConv3DInfo(o.shape,l,a,1,u),c=t.makeOutput(i.filterShape,s.dtype);return k$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(c.dataId).id,i.batchSize,i.inDepth,i.inHeight,i.inWidth,i.inChannels,i.outDepth,i.outHeight,i.outWidth,i.outChannels,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.filterDepth,i.filterHeight,i.filterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),c}var E$={kernelName:Mu,backendName:"wasm",setupFunc:XK,kernelFunc:YK};p();var $$;function QK(r){$$=r.wasm.cwrap(zo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function ZK(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{pad:a,strides:u,inputShape:l}=n;if(o.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let i=_.computeConv3DInfo(l,s.shape,u,1,a),c=t.makeOutput(i.inShape,o.dtype);return $$(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(c.dataId).id,i.batchSize,i.inDepth,i.inHeight,i.inWidth,i.inChannels,i.outDepth,i.outHeight,i.outWidth,i.outChannels,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.filterDepth,i.filterHeight,i.filterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),c}var A$={kernelName:zo,backendName:"wasm",setupFunc:QK,kernelFunc:ZK};p();var R$=Y("Cos");p();var D$=Y(Pa);p();var fw;(function(r){r[r.bilinear=0]="bilinear",r[r.nearest=1]="nearest"})(fw||(fw={}));var F$;function JK(r){F$=r.wasm.cwrap(Ko,null,["number","number","number","number","array","number","number","number","number","number"])}function e6(r){let{backend:e,inputs:t,attrs:n}=r,{method:o,extrapolationValue:s,cropSize:a}=n,{image:u,boxes:l,boxInd:i}=t,c=l.shape[0],[m,f]=a,d=[c,m,f,u.shape[3]],g=e.dataIdMap.get(u.dataId),y;u.dtype!=="float32"&&(y=Qt({backend:e,inputs:{x:u},attrs:{dtype:"float32"}}),g=e.dataIdMap.get(y.dataId));let x=g.id,b=e.dataIdMap.get(l.dataId).id,I=e.dataIdMap.get(i.dataId).id,N=e.makeOutput(d,"float32"),k=e.dataIdMap.get(N.dataId).id,$=new Uint8Array(new Int32Array(u.shape).buffer);return F$(x,b,I,c,$,m,f,fw[o],s,k),y!=null&&e.disposeData(y.dataId),N}var O$={kernelName:Ko,backendName:"wasm",setupFunc:JK,kernelFunc:e6};p();var P$;function t6(r){P$=r.wasm.cwrap(Ho,null,["number","number","number","number","number","number"])}function r6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:a,reverse:u}=n,l=o.shape.length;v.assert(o.dtype==="float32"||o.dtype==="int32",()=>`cumprod does not support ${o.dtype} tensors in the WASM backend`);let i=_.getAxesPermutation([s],l),c=o;i!==null&&(c=br({inputs:{x:o},attrs:{perm:i},backend:t}));let m=_.getInnerMostAxes(1,l)[0];_.assertAxesAreInnerMostDims("cumprod",[m],l);let f=t.makeOutput(c.shape,c.dtype),d=c.shape[m],g=t.dataIdMap.get(c.dataId).id,y=t.dataIdMap.get(f.dataId).id;P$(g,a?1:0,u?1:0,d,y,ee[o.dtype]);let x=f;if(i!==null){let b=_.getUndoAxesPermutation(i);x=br({inputs:{x:f},attrs:{perm:b},backend:t}),t.disposeData(c.dataId),t.disposeData(f.dataId)}return x}var M$={kernelName:Ho,backendName:"wasm",setupFunc:t6,kernelFunc:r6};p();var L$;function n6(r){L$=r.wasm.cwrap(qo,null,["number","number","number","number","number","number"])}function o6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:a,reverse:u}=n,l=o.shape.length;v.assert(o.dtype==="float32"||o.dtype==="int32",()=>`cumsum does not support ${o.dtype} tensors in the WASM backend`);let i=_.getAxesPermutation([s],l),c=o;i!==null&&(c=br({inputs:{x:o},attrs:{perm:i},backend:t}));let m=_.getInnerMostAxes(1,l)[0];_.assertAxesAreInnerMostDims("cumsum",[m],l);let f=t.makeOutput(c.shape,c.dtype),d=c.shape[m],g=t.dataIdMap.get(c.dataId).id,y=t.dataIdMap.get(f.dataId).id;L$(g,a?1:0,u?1:0,d,y,ee[o.dtype]);let x=f;if(i!==null){let b=_.getUndoAxesPermutation(i);x=br({inputs:{x:f},attrs:{perm:b},backend:t}),t.disposeData(c.dataId),t.disposeData(f.dataId)}return x}var B$={kernelName:qo,backendName:"wasm",setupFunc:n6,kernelFunc:o6};p();var V$;function s6(r){V$=r.wasm.cwrap("DenseBincount",null,["number","array","number","number","boolean","number","number","boolean","number"])}function a6(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,weights:s}=t,{size:a,binaryOutput:u}=n,l=s.shape.reduce((f,d)=>f*d,1)!==0,i=o.shape.length===1?[a]:[o.shape[0],a],c=e.makeOutput(i,s.dtype);function m(f){return e.dataIdMap.get(f.dataId).id}return V$(m(o),new Uint8Array(new Int32Array(o.shape).buffer),o.shape.length,a,l,m(s),ee[s.dtype],u,m(c)),c}var U$={kernelName:Ma,backendName:"wasm",setupFunc:s6,kernelFunc:a6};p();var W$;function i6(r){W$=r.wasm.cwrap(jo,null,["number","number","number","array","number","array","array","number","number"])}function u6(r){let{backend:e,inputs:t,attrs:n}=r,{x:o}=t,{blockSize:s,dataFormat:a}=n,u=o.shape[0],l=a==="NHWC"?o.shape[1]:o.shape[2],i=a==="NHWC"?o.shape[2]:o.shape[3],c=a==="NHWC"?o.shape[3]:o.shape[1],m=l*s,f=i*s,d=c/(s*s),g=a==="NHWC"?[u,m,f,d]:[u,d,m,f],y=e.makeOutput(g,"float32"),b=e.dataIdMap.get(o.dataId).id,I=new Uint8Array(new Int32Array(v.computeStrides(o.shape)).buffer),N=new Uint8Array(new Int32Array(g).buffer),k=new Uint8Array(new Int32Array(v.computeStrides(g)).buffer),$=e.dataIdMap.get(y.dataId).id;return W$(b,s,a==="NHWC"?1:0,I,o.shape.length-1,N,k,g.length,$),y}var G$={kernelName:jo,backendName:"wasm",setupFunc:i6,kernelFunc:u6};p();var z$;function l6(r){z$=r.wasm.cwrap(Xo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function p6(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s}=e,a=n.dataIdMap.get(o.dataId).id,u=n.dataIdMap.get(s.dataId).id,{strides:l,dilations:i,pad:c,dimRoundingMode:m}=t,f=i??[1,1],d=_.computeConv2DInfo(o.shape,s.shape,l,f,c,m,!0),g=d.filterHeight,y=d.filterWidth,x=d.padInfo.top,b=d.padInfo.right,I=d.padInfo.bottom,N=d.padInfo.left,k=d.dilationHeight,$=d.dilationWidth,D=d.strideHeight,O=d.strideWidth,P=d.inChannels,F=d.outChannels,M=d.padInfo.type==="SAME"?1:0;if(d.dataFormat!=="channelsLast")throw new Error(`wasm backend DepthwiseConv2dNative does not support dataFormat:'${d.dataFormat}'. Please use 'channelsLast'.`);let U=n.makeOutput(d.outShape,"float32"),H=n.dataIdMap.get(U.dataId).id;return z$(a,o.shape[0],o.shape[1],o.shape[2],u,g,y,x,b,I,N,M,k,$,D,O,P,F,H),U}var H$={kernelName:Xo,backendName:"wasm",setupFunc:l6,kernelFunc:p6};p();var q$;function c6(r){q$=r.wasm.cwrap("Diag",null,["number","number","number","number"])}function m6(r){let{inputs:e,backend:t}=r,{x:n}=e,o=v.sizeFromShape(n.shape),s=t.makeOutput([...n.shape,...n.shape],n.dtype);return q$(t.dataIdMap.get(n.dataId).id,ee[n.dtype],o,t.dataIdMap.get(s.dataId).id),s}var K$={kernelName:La,backendName:"wasm",setupFunc:c6,kernelFunc:m6};p();var j$;function f6(r){j$=r.wasm.cwrap(Yo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function d6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:l}=n;if(o.dtype!==s.dtype)throw new Error(`Dilation2D error: x must have the same dtype as filter. Got ${o.dtype} and ${s.dtype}`);let i=_.computeDilation2DInfo(o.shape,s.shape,a,u,"NHWC",l),c=t.makeOutput(i.outShape,o.dtype);return j$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(c.dataId).id,ee[o.dtype],i.batchSize,i.inChannels,i.inHeight,i.inWidth,i.outHeight,i.outWidth,i.strideHeight,i.strideWidth,i.dilationHeight,i.dilationWidth,i.filterHeight,i.filterWidth,i.padInfo.top,i.padInfo.left),c}var X$={kernelName:Yo,backendName:"wasm",setupFunc:f6,kernelFunc:d6};p();var Y$;function h6(r){Y$=r.wasm.cwrap(Rx,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function g6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,dy:a}=e,{strides:u,pad:l,dilations:i}=n;if(o.dtype!==s.dtype||o.dtype!==a.dtype)throw new Error(`Dilation2DBackpropFilter error: x must have the same dtype as filter and dy. Got ${o.dtype}, ${s.dtype}, and ${a.dtype}`);let c=_.computeDilation2DInfo(o.shape,s.shape,u,l,"NHWC",i),m=t.makeOutput(s.shape,s.dtype);return Y$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(a.dataId).id,t.dataIdMap.get(m.dataId).id,ee[o.dtype],c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.filterHeight,c.filterWidth,c.padInfo.top,c.padInfo.left),m}var Q$={kernelName:Rx,backendName:"wasm",setupFunc:h6,kernelFunc:g6};p();var Z$;function x6(r){Z$=r.wasm.cwrap(Ax,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function y6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,dy:a}=e,{strides:u,pad:l,dilations:i}=n;if(o.dtype!==s.dtype||o.dtype!==a.dtype)throw new Error(`Dilation2DBackpropInput error: x must have the same dtype as filter and dy. Got ${o.dtype}, ${s.dtype}, and ${a.dtype}`);let c=_.computeDilation2DInfo(o.shape,s.shape,u,l,"NHWC",i),m=t.makeOutput(o.shape,o.dtype);return Z$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(a.dataId).id,t.dataIdMap.get(m.dataId).id,ee[o.dtype],c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.filterHeight,c.filterWidth,c.padInfo.top,c.padInfo.left),m}var J$={kernelName:Ax,backendName:"wasm",setupFunc:x6,kernelFunc:y6};p();var eA=Y("Elu");p();var tA;function b6(r){tA=r.wasm.cwrap(Lu,null,["number","number","number"])}function w6(r){let{inputs:e,backend:t}=r,{dy:n,y:o}=e,s=t.makeOutput(o.shape,"float32"),a=u=>t.dataIdMap.get(u.dataId).id;return tA(a(o),a(n),a(s)),s}var rA={kernelName:Lu,backendName:"wasm",setupFunc:b6,kernelFunc:w6};p();var v6=!1,nA=we(On,v6,"bool");p();var oA=Y("Erf");p();var sA=Y("Exp","float32");p();function Ad(r){let{inputs:e,attrs:t,backend:n}=r,{input:o}=e,{dim:s}=t,a=o.shape.length,u=o.shape.slice(),l=s;return s<0&&(v.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),l=a+s+1),u.splice(l,0,1),ot({inputs:{x:o},backend:n,attrs:{shape:u}})}var aA={kernelName:Va,backendName:"wasm",kernelFunc:Ad};p();var iA=Y(Pn,"float32");p();function dw(r){let{attrs:{shape:e,value:t},backend:n}=r,{attrs:{dtype:o}}=r;o=o||v.inferDtype(t);let s=n.makeOutput(e,o);return n.typedArrayFromHeap(s).fill(t),s}var uA={kernelName:Ua,backendName:"wasm",kernelFunc:dw};p();var lA;function S6(r){lA=r.wasm.cwrap(Qo,null,["number","number","number","number","number","number"])}function I6(r){let{inputs:e,backend:t}=r,{image:n}=e,o=t.makeOutput(n.shape,n.dtype),s=t.dataIdMap.get(n.dataId).id,a=t.dataIdMap.get(o.dataId).id,[u,l,i,c]=n.shape;return lA(s,u,l,i,c,a),o}var pA={kernelName:Qo,backendName:"wasm",kernelFunc:I6,setupFunc:S6};p();var cA=Y(Mn);p();var C6=!1,mA=we(Ln,C6);p();var fA;function N6(r){fA=r.wasm.cwrap(Zo,null,["number","number","number","number","number","number","number"])}function T6(r){let{backend:e,inputs:t,attrs:n}=r,{varianceEpsilon:o}=n,{x:s,mean:a,variance:u,offset:l,scale:i}=t,c=e.dataIdMap.get(s.dataId).id,m=e.dataIdMap.get(a.dataId).id,f=e.dataIdMap.get(u.dataId).id,d=l!=null?e.dataIdMap.get(l.dataId).id:0,g=i!=null?e.dataIdMap.get(i.dataId).id:0,y=e.makeOutput(s.shape,s.dtype);if(v.sizeFromShape(s.shape)===0)return y;let x=e.dataIdMap.get(y.dataId).id;return fA(c,m,f,d,g,o,x),y}var dA={kernelName:Zo,backendName:"wasm",setupFunc:N6,kernelFunc:T6};p();var hA;function _6(r){hA=r.wasm.cwrap(Jn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function k6(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=e,{strides:l,pad:i,dilations:c,dataFormat:m,dimRoundingMode:f,activation:d,leakyreluAlpha:g}=t,y=_.computeConv2DInfo(o.shape,s.shape,l,c,i,f),x=To[d];if(x==null)throw new Error(`${d} activation not yet supported for FusedConv2D in the wasm backend.`);let b=n.dataIdMap.get(o.dataId).id,I=n.dataIdMap.get(s.dataId).id,N=y.outChannels,k=0;if(a!=null){let st=n.dataIdMap.get(a.dataId);if(st.shape.length!==1)throw new Error(`FusedConv2D only supports rank-1 bias but got rank ${st.shape.length}.`);if(st.shape[0]!==N)throw new Error(`FusedConv2D bias shape (${st.shape}) does not match the number of output channels (${N})`);k=st.id}let $=y.filterHeight,D=y.filterWidth,O=y.padInfo.top,P=y.padInfo.right,F=y.padInfo.bottom,M=y.padInfo.left,U=y.dilationHeight,H=y.dilationWidth,X=y.strideHeight,ae=y.strideWidth,pe=y.inChannels,Ae=y.padInfo.type==="SAME"?1:0,ce=y.batchSize,De=y.inHeight,Qe=y.inWidth;if(m!=="NHWC")throw new Error(`wasm backend FusedConv2D does not support dataFormat:'${m}'. Please use 'NHWC'.`);let pt=n.makeOutput(y.outShape,"float32"),Rt=n.dataIdMap.get(pt.dataId).id,tt=u==null?0:n.dataIdMap.get(u.dataId).id;return hA(b,ce,De,Qe,I,$,D,k,O,P,F,M,Ae,U,H,X,ae,pe,N,x,tt,g||0,Rt),pt}var gA={kernelName:Jn,backendName:"wasm",setupFunc:_6,kernelFunc:k6};p();var xA;function E6(r){xA=r.wasm.cwrap(eo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function $6(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=e,{strides:l,pad:i,dilations:c,dataFormat:m,dimRoundingMode:f,activation:d,leakyreluAlpha:g}=t,y=_.computeConv2DInfo(o.shape,s.shape,l,c,i,f,!0),x=To[d];if(x==null)throw new Error(`${d} activation not yet supported for FusedDepthwiseConv2D in the wasm backend.`);let b=n.dataIdMap.get(o.dataId).id,I=n.dataIdMap.get(s.dataId).id,N=y.outChannels,k=0;if(a!=null){let st=n.dataIdMap.get(a.dataId);if(st.shape.length!==1)throw new Error(`FusedDepthwiseConv2D only supports rank-1 bias but got rank ${st.shape.length}.`);if(st.shape[0]!==N)throw new Error(`FusedDepthwiseConv2D bias shape (${st.shape}) does not match the number of output channels (${N})`);k=st.id}let $=y.filterHeight,D=y.filterWidth,O=y.padInfo.top,P=y.padInfo.right,F=y.padInfo.bottom,M=y.padInfo.left,U=y.dilationHeight,H=y.dilationWidth,X=y.strideHeight,ae=y.strideWidth,pe=y.inChannels,Ae=y.padInfo.type==="SAME"?1:0,ce=y.batchSize,De=y.inHeight,Qe=y.inWidth;if(m!=="NHWC")throw new Error(`wasm backend FusedDepthwiseConv2D does not support dataFormat:'${m}'. Please use 'NHWC'.`);let pt=n.makeOutput(y.outShape,"float32"),Rt=n.dataIdMap.get(pt.dataId).id,tt=u==null?0:n.dataIdMap.get(u.dataId).id;return xA(b,ce,De,Qe,I,$,D,k,O,P,F,M,Ae,U,H,X,ae,pe,N,x,tt,g||0,Rt),pt}var yA={kernelName:eo,backendName:"wasm",setupFunc:E6,kernelFunc:$6};p();var bA;function A6(r){bA=r.wasm.cwrap(Jo,null,["number","number","number","number","number","number","array","number"])}function R6(r){let{backend:e,inputs:t}=r,{params:n,indices:o}=t,[s,a,u,l]=wm.prepareAndValidate(n,o),i=e.makeOutput(s,n.dtype);if(a===0)return i;let c=o.shape,m=c[c.length-1],d=e.dataIdMap.get(n.dataId).id,y=e.dataIdMap.get(o.dataId).id,x=new Uint8Array(new Int32Array(l).buffer),b=e.dataIdMap.get(i.dataId).id;return bA(d,ee[n.dtype],y,a,m,u,x,b),i}var wA={kernelName:Jo,backendName:"wasm",setupFunc:A6,kernelFunc:R6};p();var vA;function D6(r){vA=r.wasm.cwrap("Gather",null,["number","number","array","number","number","number","array","number"])}function F6(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,indices:s}=t,{axis:a,batchDims:u}=n,l=v.parseAxisParam(a,o.shape)[0],i=e.readSync(s.dataId),c=o.shape[l];for(let F=0;F<i.length;++F){let M=i[F];v.assert(M<=c-1&&M>=0,()=>`GatherV2: the index value ${M} is not in [0, ${c-1}]`)}let m=_.segment_util.collectGatherOpShapeInfo(o,s,l,u),f=ot({inputs:{x:o},attrs:{shape:[m.batchSize,m.outerSize,m.dimSize,m.sliceSize]},backend:e}),d=v.sizeFromShape(s.shape),g=ot({inputs:{x:s},attrs:{shape:[m.batchSize,d/m.batchSize]},backend:e}),y=[m.batchSize,m.outerSize,d/m.batchSize,m.sliceSize],x=e.makeOutput(y,o.dtype);if(v.sizeFromShape(o.shape)===0)return x;let b=f.shape.length-1,N=e.dataIdMap.get(f.dataId).id,$=e.dataIdMap.get(g.dataId).id,D=e.dataIdMap.get(x.dataId).id,O=new Uint8Array(new Int32Array(v.computeStrides(f.shape)).buffer),P=new Uint8Array(new Int32Array(v.computeStrides(y)).buffer);return vA(N,ee[o.dtype],O,b,$,m.batchSize,P,D),e.disposeData(f.dataId),e.disposeData(g.dataId),x.shape=m.outputShape,x}var SA={kernelName:Wa,backendName:"wasm",setupFunc:D6,kernelFunc:F6};p();var O6=!1,IA=we(Bn,O6,"bool");p();var P6=!1,CA=we(Vn,P6,"bool");p();var NA=Y(Ga,"bool");p();var TA=Y(za,"bool");p();var _A=Y(Ha,"bool");p();var kA;function M6(r){kA=r.wasm.cwrap(es,null,["number","number","number","number"])}function L6(r){let{inputs:{x:e},attrs:{alpha:t},backend:n}=r,o=n.dataIdMap.get(e.dataId).id,s=n.makeOutput(e.shape,"float32");if(v.sizeFromShape(e.shape)!==0){let a=n.dataIdMap.get(s.dataId).id;kA(o,ee[e.dtype],t,a)}return s}var EA={kernelName:es,backendName:"wasm",setupFunc:M6,kernelFunc:L6};p();var B6=!1,$A=we(Un,B6,"bool");p();var V6=!1,AA=we(Wn,V6,"bool");p();var RA;function U6(r){RA=r.wasm.cwrap(ts,null,["number","number","number","number"])}function W6(r){let{attrs:e,backend:t}=r,{start:n,stop:o,num:s}=e,a=Math.floor(s),u=t.makeOutput([a],"float32");return RA(t.dataIdMap.get(u.dataId).id,n,o,a),u}var DA={kernelName:ts,backendName:"wasm",setupFunc:U6,kernelFunc:W6};p();var FA=Y("Log");p();var OA=Y(qa);p();var G6=!1,PA=we(Ka,G6,"bool");p();var MA=Y(ja);p();var z6=!1,LA=we(Xa,z6,"bool");p();var H6=!1,BA=we(nv,H6,"bool");p();var VA;function q6(r){VA=r.wasm.cwrap("LRN",null,["number","number","number","number","number","number","number"])}function K6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{depthRadius:s,bias:a,alpha:u,beta:l}=n;if(o.dtype!=="float32")throw new Error("LRN error: x must have dtype float32");let i=t.makeOutput(o.shape,o.dtype);return VA(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(i.dataId).id,o.shape[3],s,a,u,l),i}var UA={kernelName:"LRN",backendName:"wasm",setupFunc:q6,kernelFunc:K6};p();var WA;function j6(r){WA=r.wasm.cwrap(Bu,null,["number","number","number","number","number","number","number","number","number"])}function X6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,y:s,dy:a}=e,{depthRadius:u,bias:l,alpha:i,beta:c}=n;if(o.dtype!=="float32"||s.dtype!=="float32"||a.dtype!=="float32")throw new Error("LRNGrad error: x, y, and dy must have dtype float32");let m=t.makeOutput(o.shape,o.dtype);return WA(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(a.dataId).id,t.dataIdMap.get(m.dataId).id,a.shape[3],u,l,i,c),m}var GA={kernelName:Bu,backendName:"wasm",setupFunc:j6,kernelFunc:X6};p();var zA;function Y6(r){zA=r.wasm.cwrap("Max",null,["number","number","number","number"])}function Q6(r){let{backend:e,inputs:t,attrs:n}=r,{reductionIndices:o,keepDims:s}=n,{x:a}=t,l=e.dataIdMap.get(a.dataId).id,i=a,{transposed:c,axes:m,originalAxes:f,inputWasTransposed:d}=Lt(a,o,e);if(d){let N=e.dataIdMap.get(c.dataId).id;i=c,l=N}let g=i.shape.length;_.assertAxesAreInnerMostDims("max",m,g);let[y,x]=_.computeOutAndReduceShapes(i.shape,m),b=v.sizeFromShape(x),I=e.makeOutput(y,a.dtype);if(v.sizeFromShape(i.shape)!==0){let N=e.dataIdMap.get(I.dataId).id;zA(l,ee[a.dtype],b,N)}if(d&&e.disposeData(c.dataId),s){let N=_.expandShapeToKeepDim(I.shape,f);I.shape=N}return I}var HA={kernelName:"Max",backendName:"wasm",setupFunc:Y6,kernelFunc:Q6};p();var Z6=!1,qA=we(Gn,Z6);p();var KA;function J6(r){KA=r.wasm.cwrap(rs,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function ej(r){let{inputs:e,attrs:t,backend:n}=r,o=e.x,s=n.dataIdMap.get(o.dataId).id;v.assert(o.dtype==="float32",()=>`Error in MaxPool: only float32 input is supported. Got ${o.dtype}.`);let{filterSize:a,strides:u,pad:l,dimRoundingMode:i}=t,c=_.computePool2DInfo(o.shape,a,u,1,l,i),m=c.filterHeight,f=c.filterWidth,d=c.padInfo.top,g=c.padInfo.right,y=c.padInfo.bottom,x=c.padInfo.left,b=c.dilationHeight,I=c.dilationWidth,N=c.strideHeight,k=c.strideWidth,$=c.inChannels,D=c.outChannels;if(c.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${c.dataFormat}'. Please use 'channelsLast'.`);let O=n.makeOutput(c.outShape,"float32"),P=n.dataIdMap.get(O.dataId).id;return KA(s,o.shape[0],o.shape[1],o.shape[2],m,f,d,g,y,x,b,I,N,k,$,D,P),O}var jA={kernelName:rs,backendName:"wasm",setupFunc:J6,kernelFunc:ej};p();var XA;function tj(r){XA=r.wasm.cwrap("MaxPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function rj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,dimRoundingMode:l,dataFormat:i}=n,c=_.computePool3DInfo(o.shape,s,a,1,u,l,i),m=t.makeOutput(c.outShape,o.dtype);return XA(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(m.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left),m}var YA={kernelName:Ya,backendName:"wasm",setupFunc:tj,kernelFunc:rj};p();var QA;function nj(r){QA=r.wasm.cwrap("MaxPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function oj(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:a,strides:u,pad:l,dimRoundingMode:i}=n,c=_.computePool3DInfo(s.shape,a,u,1,l,i),m=t.makeOutput(s.shape,s.dtype);return QA(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(m.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left),m}var ZA={kernelName:Gp,backendName:"wasm",setupFunc:nj,kernelFunc:oj};p();var JA;function sj(r){JA=r.wasm.cwrap("MaxPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function aj(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:a,strides:u,pad:l,dimRoundingMode:i}=n,c=_.computePool2DInfo(s.shape,a,u,1,l,i),m=t.makeOutput(s.shape,s.dtype);return JA(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(m.dataId).id,c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.top,c.padInfo.left),m}var eR={kernelName:Wp,backendName:"wasm",setupFunc:sj,kernelFunc:aj};p();var tR;function ij(r){tR=r.wasm.cwrap("MaxPoolWithArgmax",null,["number","number","number","number","boolean","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function uj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,includeBatchInIndex:l}=n;v.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let i=[1,1];v.assert(_.eitherStridesOrDilationsAreOne(a,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let c=_.computePool2DInfo(o.shape,s,a,[1,1],u),m=t.makeOutput(c.outShape,o.dtype),f=t.makeOutput(c.outShape,"int32");return tR(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(m.dataId).id,t.dataIdMap.get(f.dataId).id,ee[o.dtype],l,c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.top,c.padInfo.left),[m,f]}var rR={kernelName:Qa,backendName:"wasm",setupFunc:ij,kernelFunc:uj};p();var nR;function lj(r){nR=r.wasm.cwrap(ns,null,["number, number, number"])}function pj(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,u=e.dataIdMap.get(a.dataId).id,l=u,i=a,{transposed:c,axes:m,originalAxes:f,inputWasTransposed:d}=Lt(a,o,e),g=m;if(d){let k=e.dataIdMap.get(c.dataId).id;k!==u&&(i=c,l=k,g=_.getInnerMostAxes(g.length,i.shape.length))}_.assertAxesAreInnerMostDims("mean",g,i.shape.length);let[y,x]=_.computeOutAndReduceShapes(i.shape,g),b=v.sizeFromShape(x),I=i;i.dtype!=="float32"&&(I=Qt({backend:e,inputs:{x:i},attrs:{dtype:"float32"}}),l=e.dataIdMap.get(I.dataId).id);let N=e.makeOutput(y,"float32");if(v.sizeFromShape(i.shape)!==0){let k=e.dataIdMap.get(N.dataId).id;nR(l,b,k)}if(d&&e.disposeData(c.dataId),s){let k=_.expandShapeToKeepDim(N.shape,f);N.shape=k}return i.dtype!=="float32"&&e.disposeData(I.dataId),N}var oR={kernelName:ns,backendName:"wasm",setupFunc:lj,kernelFunc:pj};p();var sR;function cj(r){sR=r.wasm.cwrap("Min",null,["number","number","number","number"])}function mj(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,u=e.dataIdMap.get(a.dataId).id,l=u,i=a,{transposed:c,axes:m,originalAxes:f,inputWasTransposed:d}=Lt(a,o,e);if(d){let N=e.dataIdMap.get(c.dataId).id;N!==u&&(i=c,l=N)}let g=i.shape.length;_.assertAxesAreInnerMostDims("min",m,g);let[y,x]=_.computeOutAndReduceShapes(i.shape,m),b=v.sizeFromShape(x),I=e.makeOutput(y,i.dtype);if(v.sizeFromShape(i.shape)!==0){let N=e.dataIdMap.get(I.dataId).id;sR(l,ee[a.dtype],b,N)}if(d&&e.disposeData(c.dataId),s){let N=_.expandShapeToKeepDim(I.shape,f);I.shape=N}return I}var aR={kernelName:"Min",backendName:"wasm",setupFunc:cj,kernelFunc:mj};p();var fj=!1,iR=we(zn,fj);p();var hw;(function(r){r[r.reflect=0]="reflect",r[r.symmetric=1]="symmetric"})(hw||(hw={}));var uR;function dj(r){uR=r.wasm.cwrap(os,null,["number","array","number","number","array","array","number","number"])}function hj(r){let{inputs:{x:e},backend:t,attrs:{paddings:n,mode:o}}=r,s=n.map((g,y)=>g[0]+e.shape[y]+g[1]),a=t.dataIdMap.get(e.dataId).id,u=t.makeOutput(s,e.dtype),l=t.dataIdMap.get(u.dataId).id,i=new Uint8Array(new Int32Array(e.shape).buffer),c=n.map(g=>g[0]),m=n.map(g=>g[1]),f=new Uint8Array(new Int32Array(c).buffer),d=new Uint8Array(new Int32Array(m).buffer);return uR(a,i,e.shape.length,ee[e.dtype],f,d,hw[o],l),u}var lR={kernelName:os,backendName:"wasm",kernelFunc:hj,setupFunc:dj};p();p();var pR;function gj(r){pR=r.wasm.cwrap(bs,null,["number","number","number","number"])}function gw(r){let{backend:e,inputs:{logits:t},attrs:{dim:n}}=r,o=e.dataIdMap.get(t.dataId).id,s=e.makeOutput(t.shape,t.dtype),a=e.dataIdMap.get(s.dataId).id,u=t.shape[n],l=v.sizeFromShape(t.shape)/u;return v.sizeFromShape(s.shape)===0||pR(o,a,u,l),s}var cR={kernelName:bs,backendName:"wasm",setupFunc:gj,kernelFunc:gw};var mR;function xj(r){mR=r.wasm.cwrap(ss,null,["number","number","number","number","number","number"])}function yj(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{numSamples:s,seed:a,normalized:u}=n;if(o.dtype!=="float32")throw new Error(`Tensor logits must have dtype float32, got ${o.dtype}`);let l=u?o:gw({inputs:{logits:o},backend:t,attrs:{dim:o.shape.length-1}}),[i,c]=l.shape,m=t.makeOutput([i,s],"int32");return mR(t.dataIdMap.get(l.dataId).id,i,c,s,a,t.dataIdMap.get(m.dataId).id),u||t.disposeData(l.dataId),m}var fR={kernelName:ss,backendName:"wasm",setupFunc:xj,kernelFunc:yj};p();var dR=we("Mod",!0);p();var bj=!0,hR=we(Hn,bj);p();var gR=Y("Neg");p();p();function xu(r,e){let t=new Int32Array(r.wasm.HEAPU8.buffer,e,4),n=t[0],o=t[1],s=t[2],a=t[3];return r.wasm._free(e),{pSelectedIndices:n,selectedSize:o,pSelectedScores:s,pValidOutputs:a}}var xR;function wj(r){xR=r.wasm.cwrap(as,"number",["number","number","number","number","number"])}function vj(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:a}=n,{boxes:u,scores:l}=t,i=e.dataIdMap.get(u.dataId).id,c=e.dataIdMap.get(l.dataId).id,m=xR(i,c,s,o,a),{pSelectedIndices:f,selectedSize:d,pSelectedScores:g,pValidOutputs:y}=xu(e,m);return e.wasm._free(g),e.wasm._free(y),e.makeOutput([d],"int32",f)}var yR={kernelName:as,backendName:"wasm",setupFunc:wj,kernelFunc:vj};p();var bR;function Sj(r){bR=r.wasm.cwrap(is,"number",["number","number","number","number","number","bool"])}function Ij(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:a,padToMaxOutputSize:u}=n,{boxes:l,scores:i}=t,c=e.dataIdMap.get(l.dataId).id,m=e.dataIdMap.get(i.dataId).id,f=bR(c,m,s,o,a,u),{pSelectedIndices:d,selectedSize:g,pSelectedScores:y,pValidOutputs:x}=xu(e,f);e.wasm._free(y);let b=e.makeOutput([g],"int32",d),I=e.makeOutput([],"int32",x);return[b,I]}var wR={kernelName:is,backendName:"wasm",setupFunc:Sj,kernelFunc:Ij};p();var vR;function Cj(r){vR=r.wasm.cwrap(us,"number",["number","number","number","number","number","number"])}function Nj(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:a,softNmsSigma:u}=n,{boxes:l,scores:i}=t,c=e.dataIdMap.get(l.dataId).id,m=e.dataIdMap.get(i.dataId).id,f=vR(c,m,s,o,a,u),{pSelectedIndices:d,selectedSize:g,pSelectedScores:y,pValidOutputs:x}=xu(e,f);e.wasm._free(x);let b=e.makeOutput([g],"int32",d),I=e.makeOutput([g],"float32",y);return[b,I]}var SR={kernelName:us,backendName:"wasm",setupFunc:Cj,kernelFunc:Nj};p();var Tj=!1,IR=we(qn,Tj,"bool");p();var CR;function _j(r){CR=r.wasm.cwrap(ls,null,["number","number","number","number","number"])}function kj(r){let{inputs:e,backend:t,attrs:n}=r,{indices:o}=e,{dtype:s,depth:a,onValue:u,offValue:l}=n,i=t.makeOutput([...o.shape,a],s),c=t.dataIdMap.get(i.dataId).id,f=t.dataIdMap.get(o.dataId).id;return CR(f,a,u,l,c),i}var NR={kernelName:ls,backendName:"wasm",setupFunc:_j,kernelFunc:kj};p();function Ej(r){let{inputs:{x:e},backend:t}=r,n=t.makeOutput(e.shape,e.dtype);return t.typedArrayFromHeap(n).fill(1),n}var TR={kernelName:Za,backendName:"wasm",kernelFunc:Ej};p();function $j(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n;if(e.length===1)return Ad({inputs:{input:e[0]},backend:t,attrs:{dim:o}});let s=e[0].shape,a=e[0].dtype;e.forEach(c=>{v.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),v.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let u=[],l=e.map(c=>{let m=Ad({inputs:{input:c},backend:t,attrs:{dim:o}});return u.push(m),m}),i=mw({inputs:l,backend:t,attrs:{axis:o}});return u.forEach(c=>t.disposeData(c.dataId)),i}var _R={kernelName:Ja,backendName:"wasm",kernelFunc:$j};p();var kR;function Aj(r){kR=r.wasm.cwrap(ps,null,["number","array","number","number","array","array","number","number"])}function Rj(r){let{inputs:{x:e},backend:t,attrs:{paddings:n,constantValue:o}}=r,s=n.map((y,x)=>y[0]+e.shape[x]+y[1]);if(v.sizeFromShape(e.shape)===0)return dw({backend:t,attrs:{shape:s,value:o,dtype:e.dtype}});let a=t.dataIdMap.get(e.dataId).id,u=t.makeOutput(s,e.dtype),i=t.dataIdMap.get(u.dataId).id,c=new Uint8Array(new Int32Array(e.shape).buffer),m=n.map(y=>y[0]),f=n.map(y=>y[1]),d=new Uint8Array(new Int32Array(m).buffer),g=new Uint8Array(new Int32Array(f).buffer);return kR(a,c,e.shape.length,ee[e.dtype],d,g,o,i),u}var Rd={kernelName:ps,backendName:"wasm",kernelFunc:Rj,setupFunc:Aj};p();var Dj=!1,ER=we("Pow",Dj);p();var $R;function Fj(r){$R=r.wasm.cwrap(cs,null,["number","number","number"])}function Oj(r){let{inputs:e,backend:t}=r,{x:n,alpha:o}=e,s=t.dataIdMap.get(n.dataId).id,a=t.dataIdMap.get(o.dataId).id,u=s,l=n,i=l;l.dtype!=="float32"&&(i=Qt({backend:t,inputs:{x:n},attrs:{dtype:"float32"}}),u=t.dataIdMap.get(i.dataId).id);let c=t.makeOutput(n.shape,"float32"),m=t.dataIdMap.get(c.dataId).id;return $R(u,a,m),l.dtype!=="float32"&&t.disposeData(i.dataId),c}var AR={kernelName:cs,backendName:"wasm",setupFunc:Fj,kernelFunc:Oj};p();var RR;function Pj(r){RR=r.wasm.cwrap(Kn,null,["number","number","number","number"])}function Mj(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,u=e.dataIdMap.get(a.dataId).id,l=u,i=a,{transposed:c,axes:m,originalAxes:f,inputWasTransposed:d}=Lt(a,o,e),g=m;if(d){let N=e.dataIdMap.get(c.dataId).id;N!==u&&(i=c,l=N,g=_.getInnerMostAxes(g.length,i.shape.length))}_.assertAxesAreInnerMostDims("prod",g,i.shape.length);let[y,x]=_.computeOutAndReduceShapes(i.shape,g),b=v.sizeFromShape(x),I=e.makeOutput(y,i.dtype);if(v.sizeFromShape(i.shape)!==0){let N=e.dataIdMap.get(I.dataId).id;RR(l,b,ee[I.dtype],N)}if(d&&e.disposeData(c.dataId),s){let N=_.expandShapeToKeepDim(I.shape,f);I.shape=N}return I}var DR={kernelName:Kn,backendName:"wasm",setupFunc:Pj,kernelFunc:Mj};p();var Lj=r=>{let{backend:e,attrs:t}=r,{start:n,stop:o,step:s,dtype:a}=t,u=_l(n,o,s,a),l=e.makeOutput([u.length],a);return e.typedArrayFromHeap(l).set(u),l},FR={kernelName:ei,backendName:"wasm",kernelFunc:Lj};p();var Bj=!0,OR=we(Ba,Bj);p();var PR=Y(ti);p();var MR=Y(ri);p();var LR=Y(oi);p();var BR;function Vj(r){BR=r.wasm.cwrap(fs,null,["number","number","number","number","number","number","number","number","number","number"])}function Uj(r){let{backend:e,inputs:t,attrs:n}=r,{images:o}=t,{alignCorners:s,halfPixelCenters:a,size:u}=n,[l,i]=u,[c,m,f,d]=o.shape,g=[c,l,i,d],y=e.dataIdMap.get(o.dataId),x;y.dtype!=="float32"&&(x=Qt({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),y=e.dataIdMap.get(x.dataId));let b=y.id,I=e.makeOutput(g,"float32");if(v.sizeFromShape(o.shape)===0)return I;let N=e.dataIdMap.get(I.dataId).id;return BR(b,c,m,f,d,l,i,s?1:0,a?1:0,N),x!=null&&e.disposeData(x.dataId),I}var VR={kernelName:fs,backendName:"wasm",setupFunc:Vj,kernelFunc:Uj};p();var UR;function Wj(r){UR=r.wasm.cwrap(Wu,null,["number","number","number","array","array","boolean"])}function Gj(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:a}=n,u=t.makeOutput(o.shape,"float32"),l=t.dataIdMap.get(o.dataId),i;return l.dtype!=="float32"&&(i=Qt({backend:t,inputs:{x:o},attrs:{dtype:"float32"}}),l=t.dataIdMap.get(i.dataId)),UR(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(o.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),a),i!=null&&t.disposeData(i.dataId),u}var WR={kernelName:Wu,backendName:"wasm",setupFunc:Wj,kernelFunc:Gj};p();var GR;function zj(r){GR=r.wasm.cwrap(ms,null,["number","number","number","number","number","number","number","number","number","number"])}function Hj(r){let{backend:e,inputs:t,attrs:n}=r,{images:o}=t,{alignCorners:s,halfPixelCenters:a,size:u}=n,[l,i]=u,[c,m,f,d]=o.shape,g=[c,l,i,d],y=e.makeOutput(g,"float32");if(v.sizeFromShape(o.shape)===0)return y;let x=e.dataIdMap.get(o.dataId),b;x.dtype!=="float32"&&(b=Qt({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),x=e.dataIdMap.get(b.dataId));let I=x.id,N=e.dataIdMap.get(y.dataId).id;return GR(I,c,m,f,d,l,i,s?1:0,a?1:0,N),b!=null&&e.disposeData(b.dataId),y}var zR={kernelName:ms,backendName:"wasm",setupFunc:zj,kernelFunc:Hj};p();var HR;function qj(r){HR=r.wasm.cwrap(Uu,null,["number","number","number","array","array","boolean"])}function Kj(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:a}=n,u=t.makeOutput(o.shape,"float32"),l=t.dataIdMap.get(o.dataId),i;return l.dtype!=="float32"&&(i=Qt({backend:t,inputs:{x:o},attrs:{dtype:"float32"}}),l=t.dataIdMap.get(i.dataId)),HR(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(o.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),a),i!=null&&t.disposeData(i.dataId),u}var qR={kernelName:Uu,backendName:"wasm",setupFunc:qj,kernelFunc:Kj};p();var KR;function jj(r){KR=r.wasm.cwrap(ds,null,["number","array","number","array","number","number"])}function Xj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dims:s}=n,a=v.parseAxisParam(s,o.shape);if(o.shape.length===0)return ia({inputs:{x:o},backend:t});let u=t.makeOutput(o.shape,o.dtype),l=t.dataIdMap.get(o.dataId).id,i=t.dataIdMap.get(u.dataId).id,c=new Uint8Array(new Int32Array(a).buffer),m=new Uint8Array(new Int32Array(o.shape).buffer);KR(l,c,a.length,m,o.shape.length,i);let f=ot({inputs:{x:u},attrs:{shape:o.shape},backend:t});return t.disposeData(u.dataId),f}var jR={kernelName:ds,backendName:"wasm",kernelFunc:Xj,setupFunc:jj};p();var XR;function Yj(r){XR=r.wasm.cwrap(Ts,null,["number","number","number","number","number","number","number","number","array","number","number"])}function Qj(r){let{inputs:e,backend:t,attrs:n}=r,{image:o}=e,{radians:s,fillValue:a,center:u}=n,l=t.makeOutput(o.shape,o.dtype),i=t.dataIdMap.get(o.dataId).id,c=t.dataIdMap.get(l.dataId).id,[m,f,d,g]=o.shape,[y,x]=_.getImageCenter(u,f,d),b=a===0,I=255,N=typeof a=="number"?[a,a,a,b?0:I]:[...a,I],k=new Uint8Array(new Int32Array(N).buffer);return XR(i,m,f,d,g,s,y,x,k,N.length,c),l}var YR={kernelName:Ts,backendName:"wasm",kernelFunc:Qj,setupFunc:Yj};p();var QR=Y(si);p();var ZR=Y(jn);p();var JR;function Zj(r){JR=r.wasm.cwrap(hs,null,["number","number","number","number","number","number","array","number","number"])}function Jj(r){let{backend:e,inputs:t,attrs:n}=r,{indices:o,updates:s}=t,{shape:a}=n,u=e.makeOutput(a,s.dtype);if(v.sizeFromShape(a)===0)return u;let{sliceRank:l,numUpdates:i,sliceSize:c,strides:m,outputSize:f}=yo.calculateShapes(s,o,a),g=e.dataIdMap.get(o.dataId).id,x=e.dataIdMap.get(s.dataId).id,b=new Uint8Array(new Int32Array(m).buffer),I=e.dataIdMap.get(u.dataId).id;return JR(g,x,ee[s.dtype],l,i,c,b,f,I),u}var eD={kernelName:hs,backendName:"wasm",setupFunc:Zj,kernelFunc:Jj};p();var tD;function eX(r){tD=r.wasm.cwrap(xs,null,["number","number","number","number","number","number","bool","number"])}function tX(r){let{inputs:e,backend:t,attrs:n}=r,{sortedSequence:o,values:s}=e,{side:a}=n;if(o.dtype!==s.dtype)throw new Error(`SearchSorted error: sorted_sequence must have the same dtype as values. Got ${o.dtype} and ${s.dtype}`);let u=t.makeOutput(s.shape,"int32");function l(i){return t.dataIdMap.get(i.dataId).id}return tD(l(o),l(s),o.shape[0],o.shape[1],s.shape[1],ee[o.dtype],a==="left",l(u)),u}var rD={kernelName:xs,backendName:"wasm",setupFunc:eX,kernelFunc:tX};p();var nD;function rX(r){nD=r.wasm.cwrap("SelectV2",null,["number","number","number","number","number"])}function nX(r){let{inputs:e,backend:t}=r,{condition:n,t:o,e:s}=e,a=t.dataIdMap.get(n.dataId).id,u=t.dataIdMap.get(o.dataId).id,l=t.dataIdMap.get(s.dataId).id,i=t.makeOutput(o.shape,o.dtype),c=t.dataIdMap.get(i.dataId).id,m=n.shape.length,f=o.shape.length,d=m===0||m>1||f===1?1:v.sizeFromShape(o.shape.slice(1));return nD(a,u,l,d,c),i}var oD={kernelName:ai,backendName:"wasm",kernelFunc:nX,setupFunc:rX};p();var sD=Y(ii);p();var aD;function oX(r){aD=r.wasm.cwrap(Xn,null,["number","number"])}function sX(r){let{backend:e,inputs:{x:t}}=r,n=e.dataIdMap.get(t.dataId).id,o=e.makeOutput(t.shape,t.dtype),s=e.dataIdMap.get(o.dataId).id;return v.sizeFromShape(o.shape)===0||aD(n,s),o}var iD={kernelName:"Sigmoid",backendName:"wasm",setupFunc:oX,kernelFunc:sX};p();var uD=Y(li);p();var lD=Y("Sin");p();var pD=Y(ui);p();var cD=Y(pi);p();function aX(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,paddings:a}=n,u=v.sizeFromShape(s),l=[[0,0]];l.push(...a);for(let D=1+s.length;D<o.shape.length;++D)l.push([0,0]);let i=Rd.kernelFunc({inputs:{x:o},backend:t,attrs:{paddings:l,constantValue:0}}),c=_.getReshaped(i.shape,s,u,!1),m=_.getPermuted(c.length,s.length,!1),f=_.getReshapedPermuted(i.shape,s,u,!1),y=ot({inputs:{x:i},backend:t,attrs:{shape:c}}),I=br({inputs:{x:y},backend:t,attrs:{perm:m}}),$=ot({inputs:{x:I},backend:t,attrs:{shape:f}});return t.disposeData(i.dataId),t.disposeData(y.dataId),t.disposeData(I.dataId),$}var mD={kernelName:ci,backendName:"wasm",kernelFunc:aX};p();var fD;function iX(r){fD=r.wasm.cwrap("SparseFillEmptyRows","number",["number","number","number","number","number","number","number","number","number","number","number","number"])}function uX(r){let{backend:e,inputs:t}=r,{indices:n,values:o,denseShape:s,defaultValue:a}=t,u=n.shape[0],l=n.shape[1],i=e.readSync(s.dataId)[0],c=[u+i,l],m=e.dataIdMap.get(n.dataId).id,f=e.dataIdMap.get(o.dataId).id,d=e.dataIdMap.get(a.dataId).id,g=e.makeOutput(c,n.dtype),y=e.dataIdMap.get(g.dataId).id,x=e.makeOutput(c.slice(0,1),o.dtype),b=e.dataIdMap.get(x.dataId).id,I=e.makeOutput([i],"bool"),N=e.dataIdMap.get(I.dataId).id,k=e.makeOutput([u],n.dtype),$=e.dataIdMap.get(k.dataId).id,D=e.makeOutput([4],"int32"),O=e.dataIdMap.get(D.dataId).id,P=fD(m,f,ee[o.dtype],u,i,l,d,y,b,N,$,O),F=e.readSync(D.dataId),M;switch(F[0]){case 1:{M=_.getSparseFillEmptyRowsIndicesDenseShapeMismatch(F[1]);break}case 2:{M=_.getSparseFillEmptyRowsNegativeIndexErrorMessage(F[1],F[2]);break}case 3:M=_.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(F[1],F[2],F[3]);break;default:M=""}if(e.disposeData(D.dataId),M)throw e.disposeData(g.dataId),e.disposeData(x.dataId),e.disposeData(I.dataId),e.disposeData(k.dataId),new Error(M);let U=g,H=x;return P!==c[0]&&(U=$r({inputs:{x:g},attrs:{begin:0,size:[P,l]},backend:e}),H=$r({inputs:{x},attrs:{begin:0,size:P},backend:e}),e.disposeData(g.dataId),e.disposeData(x.dataId)),[U,H,I,k]}var dD={kernelName:fi,backendName:"wasm",setupFunc:iX,kernelFunc:uX};p();var hD;function lX(r){hD=r.wasm.cwrap(ws,null,["number","number","number","number","number","number","number"])}function pX(r){let{backend:e,inputs:t}=r,{inputIndices:n,inputShape:o,newShape:s}=t;if(n.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${n.shape}`);if(o.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${o.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=e.dataIdMap.get(n.dataId).id,u=e.dataIdMap.get(o.dataId).id,l=e.dataIdMap.get(s.dataId).id,i=n.shape[0],c=v.sizeFromShape(s.shape),m=e.makeOutput([i,c],n.dtype),f=e.dataIdMap.get(m.dataId).id,d=e.makeOutput([c],s.dtype),g=e.dataIdMap.get(d.dataId).id,y=e.makeOutput([3],"int32"),x=e.dataIdMap.get(y.dataId).id;hD(a,u,l,i,f,g,x);let b=e.readSync(y.dataId),I;switch(b[0]){case 0:{I=_.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(b[1],b[2]);break}case 1:{I=_.getSparseReshapeNegativeOutputDimErrorMessage(b[1],b[2]);break}case 2:I=_.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage();break;case 3:{let N=Array.from(e.readSync(o.dataId)),k=Array.from(e.readSync(d.dataId));I=_.getSparseReshapeInputOutputMultipleErrorMessage(N,k);break}case 4:{let N=Array.from(e.readSync(o.dataId)),k=Array.from(e.readSync(d.dataId));I=_.getSparseReshapeInputOutputMismatchErrorMessage(N,k);break}default:I=""}if(e.disposeData(y.dataId),I)throw e.disposeData(m.dataId),e.disposeData(d.dataId),new Error(I);return[m,d]}var gD={kernelName:ws,backendName:"wasm",setupFunc:lX,kernelFunc:pX};p();p();var xD;function Dd(r){xD=r.wasm.cwrap("SparseSegmentReduction",null,["number","number","number","number","number","number","number","number","number"])}function Fd(r,e){let{backend:t,inputs:n}=r,{data:o,indices:s,segmentIds:a}=n,u=s.shape[0],l=t.readSync(a.dataId,u-1,u)[0],c=u>0?l+1:0;if(c<0)throw new Error(_.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=o.shape.slice();m[0]=c;let f=t.dataIdMap.get(o.dataId).id,d=t.dataIdMap.get(s.dataId).id,g=t.dataIdMap.get(a.dataId).id,y=t.makeOutput(m,o.dtype),x=t.dataIdMap.get(y.dataId).id,b=t.makeOutput([4],"int32"),I=t.dataIdMap.get(b.dataId).id;xD(f,ee[o.dtype],o.shape[0],d,g,x,I,e,0);let N=t.readSync(b.dataId),k;switch(N[0]){case 0:{k=_.getSparseSegmentReductionNegativeSegmentIdsErrorMessage();break}case 1:{k=_.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage();break}case 2:k=_.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(N[1],N[2]);break;case 3:k=_.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(N[1],N[2],N[3]);break;default:k=""}if(t.disposeData(b.dataId),k)throw t.disposeData(y.dataId),new Error(k);return y}function cX(r){return Fd(r,!0)}var yD={kernelName:di,backendName:"wasm",setupFunc:Dd,kernelFunc:cX};p();function mX(r){return Fd(r,!1)}var bD={kernelName:hi,backendName:"wasm",setupFunc:Dd,kernelFunc:mX};p();var wD;function fX(r){wD=r.wasm.cwrap(vs,null,["number","number","number","number","number","number","number","number","array","number","number"])}function dX(r){let{backend:e,inputs:t,attrs:n}=r,{sparseIndices:o,sparseValues:s,defaultValue:a}=t,{outputShape:u}=n,l=e.makeOutput(u,a.dtype);if(v.sizeFromShape(u)===0)return l;let{sliceRank:i,numUpdates:c,sliceSize:m,strides:f,outputSize:d}=_.calculateShapes(s,o,u),g=e.dataIdMap.get(o.dataId).id,y=e.dataIdMap.get(s.dataId).id,x=e.dataIdMap.get(a.dataId).id,b=new Uint8Array(new Int32Array(f).buffer),I=e.dataIdMap.get(l.dataId).id;return wD(g,y,s.shape.length,x,ee[a.dtype],i,c,m,b,d,I),l}var vD={kernelName:vs,backendName:"wasm",setupFunc:fX,kernelFunc:dX};p();function hX(r){let{inputs:e,attrs:t,backend:n}=r,{x:o}=e,{numOrSizeSplits:s,axis:a}=t,u=v.parseAxisParam(a,o.shape)[0],l=_.prepareSplitSize(o,s,u),i=new Array(o.shape.length).fill(0),c=o.shape.slice();return l.map(m=>{let f=[...c];f[u]=m;let d=$r({inputs:{x:o},attrs:{begin:i,size:f},backend:n});return i[u]+=m,d})}var SD={kernelName:mi,backendName:"wasm",kernelFunc:hX};p();var ID=Y(Yn);p();var CD=Y(Kp);p();var gX=!0,ND=we(Qn,gX);p();var TD;function xX(r){TD=r.wasm.cwrap(Ns,null,["number","number","number","number"])}function yX(r){let{backend:e,inputs:t,attrs:n}=r,{alpha:o}=n,{x:s}=t,a=e.dataIdMap.get(s.dataId).id,u=e.makeOutput(s.shape,s.dtype),l=e.dataIdMap.get(u.dataId).id;return TD(a,o,ee[s.dtype],l),u}var _D={kernelName:Ns,backendName:"wasm",setupFunc:xX,kernelFunc:yX};p();var kD;function bX(r){kD=r.wasm.cwrap(Ss,null,["number","array","number","array","array","array","array","array","number","number"])}function wX(r){let{backend:e,inputs:t,attrs:n}=r,{x:o}=t,{begin:s,end:a,strides:u,beginMask:l,endMask:i,ellipsisMask:c,newAxisMask:m,shrinkAxisMask:f}=n,{finalShapeSparse:d,finalShape:g,isIdentity:y,sliceDim0:x,isSimpleSlice:b,begin:I,end:N,strides:k}=at.sliceInfo(o.shape,s,a,u,l,i,c,m,f),$;if(y)$=ot({inputs:{x:o},backend:e,attrs:{shape:g}});else if(x||b){v.assert(o.shape.length>=1,()=>`Input must have rank at least 1, got: ${o.shape.length}`);let D=at.computeOutShape(I,N,k),O=$r({inputs:{x:o},backend:e,attrs:{begin:I,size:D}});$=ot({inputs:{x:O},backend:e,attrs:{shape:g}}),e.disposeData(O.dataId)}else{let D=e.makeOutput(d,"float32"),O=e.dataIdMap.get(o.dataId).id,P=new Uint8Array(new Int32Array(v.computeStrides(o.shape)).buffer),F=new Uint8Array(new Int32Array(I).buffer),M=new Uint8Array(new Int32Array(N).buffer),U=new Uint8Array(new Int32Array(k).buffer),H=new Uint8Array(new Int32Array(d).buffer),X=new Uint8Array(new Int32Array(v.computeStrides(d)).buffer),ae=e.dataIdMap.get(D.dataId).id;kD(O,P,o.shape.length,F,M,U,H,X,d.length,ae),$=ot({inputs:{x:D},backend:e,attrs:{shape:g}}),e.disposeData(D.dataId)}return $}var ED={kernelName:Ss,backendName:"wasm",setupFunc:bX,kernelFunc:wX};p();function vX(r){let{backend:e,inputs:t,attrs:n}=r,{data:o,dataSplits:s}=t,{separator:a,nGramWidths:u,leftPad:l,rightPad:i,padWidth:c,preserveShortSequences:m}=n,f=e.readSync(o.dataId),d=e.readSync(s.dataId),[g,y]=kl(f,d,a,u,l,i,c,m),x=e.makeOutput([g.length],"string"),b=e.dataIdMap.get(x.dataId);b.stringBytes=g;let I=e.makeOutput(s.shape,"int32");return e.typedArrayFromHeap(I).set(y),[x,I]}var $D={kernelName:xi,backendName:"wasm",kernelFunc:vX};p();function SX(r){let{backend:e,inputs:t,attrs:n}=r,{input:o,delimiter:s}=t,{skipEmpty:a}=n,u=e.readSync(o.dataId),l=e.readSync(s.dataId),[i,c,m]=El(u,l[0],a),f=c.length,d=e.makeOutput([f,2],"int32");e.typedArrayFromHeap(d).set(i);let y=e.makeOutput([f],"string"),x=e.dataIdMap.get(y.dataId);x.stringBytes=c;let b=e.makeOutput([2],"int32");return e.typedArrayFromHeap(b).set(m),[d,y,b]}var AD={kernelName:yi,backendName:"wasm",kernelFunc:SX};p();function IX(r){let{backend:e,inputs:t,attrs:n}=r,{input:o}=t,{numBuckets:s}=n,a=e.readSync(o.dataId),u=$l(a,s),l=e.makeOutput(o.shape,"int32");return e.typedArrayFromHeap(l).set(u),l}var RD={kernelName:bi,backendName:"wasm",kernelFunc:IX};p();var CX=!0,DD=we("Sub",CX);p();var FD;function NX(r){FD=r.wasm.cwrap("Sum",null,["number","number","number","number"])}function TX(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,u=e.dataIdMap.get(a.dataId).id,l=u,i=a,{transposed:c,axes:m,originalAxes:f,inputWasTransposed:d}=Lt(a,o,e),g=m;if(d){let N=e.dataIdMap.get(c.dataId).id;N!==u&&(i=c,l=N,g=_.getInnerMostAxes(g.length,i.shape.length))}_.assertAxesAreInnerMostDims("sum",g,i.shape.length);let[y,x]=_.computeOutAndReduceShapes(i.shape,g),b=v.sizeFromShape(x),I=e.makeOutput(y,i.dtype);if(v.sizeFromShape(i.shape)!==0){let N=e.dataIdMap.get(I.dataId).id;FD(l,b,ee[I.dtype],N)}if(d&&e.disposeData(c.dataId),s){let N=_.expandShapeToKeepDim(I.shape,f);I.shape=N}return I}var OD={kernelName:"Sum",backendName:"wasm",setupFunc:NX,kernelFunc:TX};p();var PD=Y("Tan");p();var MD=Y(wi);p();var LD;function _X(r){LD=r.wasm.cwrap(gs,null,["number","number","number","number","number","number","array","number","number","number"])}function kX(r){let{backend:e,inputs:t,attrs:n}=r,{tensor:o,indices:s,updates:a}=t,{}=n,u=e.makeOutput(o.shape,o.dtype);if(v.sizeFromShape(o.shape)===0)return u;let{sliceRank:l,numUpdates:i,sliceSize:c,strides:m,outputSize:f}=yo.calculateShapes(a,s,o.shape),g=e.dataIdMap.get(s.dataId).id,x=e.dataIdMap.get(a.dataId).id,I=e.dataIdMap.get(o.dataId).id,N=new Uint8Array(new Int32Array(m).buffer),k=e.dataIdMap.get(u.dataId).id;return LD(g,x,ee[a.dtype],l,i,c,N,f,k,I),u}var BD={kernelName:gs,backendName:"wasm",setupFunc:_X,kernelFunc:kX};p();var VD;function EX(r){VD=r.wasm.cwrap(cn,null,["number","array","number","array","number","number"])}function $X(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,s=t.dataIdMap.get(o.dataId).id,{reps:a}=n,u=new Array(o.shape.length);for(let f=0;f<u.length;f++)u[f]=o.shape[f]*a[f];let l=new Uint8Array(new Int32Array(o.shape).buffer),i=new Uint8Array(new Int32Array(u).buffer),c=t.makeOutput(u,o.dtype),m=t.dataIdMap.get(c.dataId).id;return VD(s,l,o.shape.length,i,u.length,ee[c.dtype],m),c}var UD={kernelName:cn,backendName:"wasm",setupFunc:EX,kernelFunc:$X};p();var WD;function AX(r){WD=r.wasm.cwrap(Is,null,["number","array","number","number","number","bool","number","number"])}var RX=({inputs:r,backend:e,attrs:t})=>{let{x:n}=r,{k:o,sorted:s}=t,a=e.dataIdMap.get(n.dataId).id,u=new Uint8Array(new Int32Array(n.shape).buffer),l=n.shape.slice();l[l.length-1]=o;let i=e.makeOutput(l,n.dtype),c=e.dataIdMap.get(i.dataId).id,m=e.makeOutput(l,"int32"),f=e.dataIdMap.get(m.dataId).id;return WD(a,u,n.shape.length,ee[n.dtype],o,s,c,f),[i,m]},GD={kernelName:Is,backendName:"wasm",setupFunc:AX,kernelFunc:RX};p();var zD;function DX(r){zD=r.wasm.cwrap(Cs,null,["number","number","bool","number","number","number","number","number","number","array","number","array","number","number","number","number","number"])}function FX(r){let{backend:e,inputs:t,attrs:n}=r,{image:o,transforms:s}=t,{interpolation:a,fillMode:u,fillValue:l,outputShape:i}=n,[c,m,f,d]=o.shape,[g,y]=i??[m,f],x=[c,g,y,d],b=new Uint8Array(new Int32Array(v.computeStrides(o.shape)).buffer),I=new Uint8Array(new Int32Array(v.computeStrides(x)).buffer),N=e.makeOutput(x,o.dtype),k=e.dataIdMap.get(N.dataId).id,D=e.dataIdMap.get(o.dataId).id,P=e.dataIdMap.get(s.dataId).id,F=a==="nearest"?1:2,M;switch(u){case"constant":M=1;break;case"reflect":M=2;break;case"wrap":M=3;break;case"nearest":M=4;break;default:M=1;break}return zD(D,P,s.shape[0]>1,c,g,y,d,f,m,b,o.shape.length-1,I,x.length-1,F,M,l,k),N}var HD={kernelName:Cs,backendName:"wasm",setupFunc:DX,kernelFunc:FX};p();function OX(r){let{inputs:e,attrs:t,backend:n}=r,{axis:o}=t,{x:s}=e,{outputValues:a,outputShape:u,indices:l}=Rl(n.readSync(s.dataId),o,s.shape,s.dtype);return[n.makeOutput(u,s.dtype,void 0,a),n.makeOutput([l.length],"int32",void 0,l)]}var qD={kernelName:vi,backendName:"wasm",kernelFunc:OX};p();function PX(r){let{inputs:e,backend:t,attrs:n}=r,{value:o}=e,{axis:s}=n;s<0&&(s+=o.shape.length);let a=o.shape[s],u=o.shape.length,l=new Array(u-1),i=0;for(let d=0;d<u;d++)d!==s&&(l[i++]=o.shape[d]);let c=new Array(a),m=new Array(u).fill(0),f=o.shape.slice();f[s]=1;for(let d=0;d<c.length;d++)m[s]=d,c[d]=$r({inputs:{x:o},attrs:{begin:m,size:f},backend:t});return c.map(({dataId:d,dtype:g})=>({dataId:d,dtype:g,shape:l}))}var KD={kernelName:Si,backendName:"wasm",kernelFunc:PX};p();function MX(r){let{inputs:{x:e},backend:t}=r,n=t.makeOutput(e.shape,e.dtype);return t.typedArrayFromHeap(n).fill(0),n}var jD={kernelName:Ii,backendName:"wasm",kernelFunc:MX};var LX=[D2,F2,O2,P2,M2,B2,z2,q2,K2,j2,X2,Y2,Q2,Z2,J2,t$,i$,n$,s$,p$,m$,d$,h$,g$,x$,y$,w$,v$,I$,N$,_$,E$,A$,R$,D$,O$,M$,B$,U$,G$,H$,K$,X$,Q$,J$,eA,rA,nA,oA,sA,aA,iA,uA,pA,cA,mA,dA,gA,yA,wA,SA,IA,CA,V2,NA,TA,_A,EA,$A,AA,DA,OA,FA,PA,MA,LA,BA,UA,GA,HA,qA,jA,YA,ZA,eR,rR,oR,aR,iR,lR,fR,dR,hR,gR,yR,wR,SR,IR,NR,TR,_R,Rd,ER,AR,DR,FR,OR,PR,MR,LR,u$,VR,WR,zR,qR,jR,YR,QR,ZR,eD,rD,oD,sD,iD,uD,lD,pD,c$,cR,cD,mD,dD,gD,yD,bD,vD,SD,ID,CD,ND,_D,ED,$D,AD,RD,DD,OD,PD,MD,BD,UD,GD,HD,W2,qD,KD,jD];for(let r of LX)Yp(r);p();p();var xw=R();xw.registerFlag("WASM_HAS_SIMD_SUPPORT",async()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]))}catch{return!1}});xw.registerFlag("WASM_HAS_MULTITHREAD_SUPPORT",async()=>{if(xw.get("IS_NODE"))return!1;try{return new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}});p();var Nw=Ru(ZD()),oF=Ru(eF()),Tw=Ru(tF());var rF=Nw.default||Nw,BX=Tw.default||Tw,Wl=class extends an{constructor(e){super(),this.wasm=e,this.dataIdNextNumber=1,this.wasm.tfjs.initWithThreadsCount(GX),zX=this.wasm.tfjs.getThreadsCount(),this.dataIdMap=new Ro(this,Dr())}write(e,t,n){let o={id:this.dataIdNextNumber++};return this.move(o,e,t,n,1),o}numDataIds(){return this.dataIdMap.numDataIds()}async time(e){let t=v.now();return e(),{kernelMs:v.now()-t}}move(e,t,n,o,s){let a=this.dataIdNextNumber++;if(o==="string"){let c=t;this.dataIdMap.set(e,{id:a,stringBytes:c,shape:n,dtype:o,memoryOffset:null,refCount:s});return}let u=v.sizeFromShape(n),l=u*v.bytesPerElement(o),i=this.wasm._malloc(l)>>>0;this.dataIdMap.set(e,{id:a,memoryOffset:i,shape:n,dtype:o,refCount:s}),this.wasm.tfjs.registerTensor(a,u,i),t!=null&&this.wasm.HEAPU8.set(new Uint8Array(t.buffer,t.byteOffset,l),i)}async read(e){return this.readSync(e)}readSync(e,t,n){let{memoryOffset:o,dtype:s,shape:a,stringBytes:u}=this.dataIdMap.get(e);if(s==="string")return(t==null||t===0)&&(n==null||n>=u.length)?u:u.slice(t,n);t=t||0,n=n||v.sizeFromShape(a);let l=v.bytesPerElement(s),i=this.wasm.HEAPU8.slice(o+t*l,o+n*l);return UX(i.buffer,s)}disposeData(e,t=!1){if(this.dataIdMap.has(e)){let n=this.dataIdMap.get(e);if(n.refCount--,!t&&n.refCount>0)return!1;this.wasm._free(n.memoryOffset),this.wasm.tfjs.disposeData(n.id),this.dataIdMap.delete(e)}return!0}refCount(e){return this.dataIdMap.has(e)?this.dataIdMap.get(e).refCount:0}incRef(e){let t=this.dataIdMap.get(e);t!=null&&t.refCount++}floatPrecision(){return 32}getMemoryOffset(e){return this.dataIdMap.get(e).memoryOffset}dispose(){this.wasm.tfjs.dispose(),"PThread"in this.wasm&&this.wasm.PThread.terminateAllThreads(),this.wasm=null}memory(){return{unreliable:!1}}makeOutput(e,t,n,o){let s;if(n==null)s=this.write(o??null,e,t);else{let a=this.dataIdNextNumber++;s={id:a},this.dataIdMap.set(s,{id:a,memoryOffset:n,shape:e,dtype:t,refCount:1});let u=v.sizeFromShape(e);this.wasm.tfjs.registerTensor(a,u,n)}return{dataId:s,shape:e,dtype:t}}typedArrayFromHeap({shape:e,dtype:t,dataId:n}){let o=this.wasm.HEAPU8.buffer,{memoryOffset:s}=this.dataIdMap.get(n),a=v.sizeFromShape(e);switch(t){case"float32":return new Float32Array(o,s,a);case"int32":return new Int32Array(o,s,a);case"bool":return new Uint8Array(o,s,a);default:throw new Error(`Unknown dtype ${t}`)}}};function VX(r){return(e,t)=>(v.fetch(r,{credentials:"same-origin"}).then(n=>{n.ok||e.env.a(`failed to load wasm binary file at '${r}'`),n.arrayBuffer().then(o=>{WebAssembly.instantiate(o,e).then(s=>{t(s.instance,s.module)})})}),{})}function nF(r,e,t){if(Cw!=null)return Cw;let n="tfjs-backend-wasm.wasm";return r&&e?n="tfjs-backend-wasm-threaded-simd.wasm":r&&(n="tfjs-backend-wasm-simd.wasm"),Ul!=null&&Ul[n]!=null?Ul[n]:t+n}async function sF(){let[r,e]=await Promise.all([R().getAsync("WASM_HAS_SIMD_SUPPORT"),R().getAsync("WASM_HAS_MULTITHREAD_SUPPORT")]);return new Promise((t,n)=>{let o={};o.locateFile=(u,l)=>{if(u.endsWith(".worker.js")){let i=oF.wasmWorkerContents.replace(/\n/g,"\\n"),c=new Blob([i],{type:"application/javascript"});return URL.createObjectURL(c)}return u.endsWith(".wasm")?nF(r,e,Vl??l):l+u},aF&&(o.instantiateWasm=VX(nF(r,e,Vl??"")));let s=!1;o.onAbort=()=>{if(s||Md)return;Md=!0,n({message:"Make sure the server can serve the `.wasm` file relative to the bundled js file. For more details see https://github.com/tensorflow/tfjs/blob/master/tfjs-backend-wasm/README.md#using-bundlers"})};let a;e&&r&&Cw==null?(o.mainScriptUrlOrBlob=new Blob(["var WasmBackendModuleThreadedSimd = "+rF.toString()],{type:"text/javascript"}),a=rF(o)):a=BX(o),a.then(u=>{s=!0,Md=!1;let l=null;u.tfjs={init:u.cwrap("init",null,[]),initWithThreadsCount:u.cwrap("init_with_threads_count",null,["number"]),getThreadsCount:u.cwrap("get_threads_count","number",[]),registerTensor:u.cwrap("register_tensor",null,["number","number","number"]),disposeData:u.cwrap("dispose_data",l,["number"]),dispose:u.cwrap("dispose",l,[])},t({wasm:u})}).catch(n)})}function UX(r,e){switch(e){case"float32":return new Float32Array(r);case"int32":return new Int32Array(r);case"bool":return new Uint8Array(r);default:throw new Error(`Unknown dtype ${e}`)}}var WX=["tfjs-backend-wasm.wasm","tfjs-backend-wasm-simd.wasm","tfjs-backend-wasm-threaded-simd.wasm"],Cw=null,Vl=null,Ul={},Md=!1,aF=!1;function _w(r,e=!1){if(Md)throw new Error("The WASM backend was already initialized. Make sure you call `setWasmPaths()` before you call `tf.setBackend()` or `tf.ready()`");if(typeof r=="string")Vl=r;else{Ul=r;let t=WX.filter(n=>Ul[n]==null);if(t.length>0)throw new Error(`There were no entries found for the following binaries: ${t.join(",")}. Please either call setWasmPaths with a map providing a path for each binary, or with a string indicating the directory where all the binaries can be found.`)}aF=e}var GX=-1,zX=-1;p();var HX=2;ac("wasm",async()=>{let{wasm:r}=await sF();return new Wl(r)},HX);var bu=192,kw=(r,e)=>{if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(r,e);let t=document.createElement("canvas");return t.width=r,t.height=e,t},Su=null,Rw=null,Dw,_o,Ld=1,Ew=0,Fw,wu,iF,Bd,vu={ms:0,backend:""},yu=(r,e,t,n)=>{let o=n[0]-t[0],s=n[1]-t[1],a=o*o+s*s,u=a?Math.max(0,Math.min(1,((r-t[0])*o+(e-t[1])*s)/a)):0;return Math.hypot(r-t[0]-u*o,e-t[1]-u*s)};function qX(r,e=0){let n=F=>r[F]&&r[F][2]>=.24,o=(F,M)=>[(r[F][0]+r[M][0])/2,(r[F][1]+r[M][1])/2];if(!(n(5)||n(6)))return null;let s=[5,6,11,12].map(F=>r[F][2]),a=s.reduce((F,M)=>F+M)/4,u=r.reduce((F,M)=>F+M[2],0)/17;if(a<.38||u<.24)return null;let l=o(5,6),i=o(11,12),c=Math.hypot(l[0]-i[0],l[1]-i[1]),m=Math.hypot(r[5][0]-r[6][0],r[5][1]-r[6][1]),f=Math.max(c,m*1.25);if(f<.035||f>1.6||l[1]>i[1]+f*.4)return null;let d=(l[0]-i[0])/(c||1),g=(l[1]-i[1])/(c||1),y=[l[0]+d*f*.42,l[1]+g*f*.42],x=y[0]*.7,b=y[1]*.7,I=.7,N=(F,M,U,H)=>{let X=Math.hypot(F-y[0],M-y[1])/f;X<H&&(U*=1-X/H*.6,x+=F*U,b+=M*U,I+=U)};for(let F of[0,1,2,3,4])n(F)&&N(r[F][0],r[F][1]-(F?0:f*.05),r[F][2]*.8,.5);if(r[9][2]>.3&&r[10][2]>.3&&Math.hypot(r[9][0]-r[10][0],r[9][1]-r[10][1])<f*.8){let F=o(9,10);N(F[0],F[1]-f*.1,.7,.42)}let k=[x/I,b/I],$={part:"",d:1e9},D=(F,M)=>{M<$.d&&($={part:F,d:M})},O=Math.hypot(k[0],(k[1]+f*.06)*.8)-f*.235;D("head",O);let P=Math.max(m/2,f*.27);D("body",yu(0,0,[l[0],l[1]+f*.05],i)-P),D("body",yu(0,0,r[5],r[6])-f*.13);for(let[F,M,U]of[[5,7,9],[6,8,10]])n(F)&&n(M)&&D("arm",yu(0,0,r[F],r[M])-f*.13),n(M)&&n(U)&&D("arm",yu(0,0,r[M],r[U])-f*.12);for(let[F,M,U]of[[11,13,15],[12,14,16]])n(F)&&n(M)&&D("leg",yu(0,0,r[F],r[M])-f*.18),n(M)&&n(U)&&D("leg",yu(0,0,r[M],r[U])-f*.14);return O<=Math.min(e,f*.05)&&($={part:"head",d:O}),{hit:$.d<=e,part:$.part,off:$.d,conf:a,size:f,head:k,sh:l,hp:i,k:r}}var uF=r=>ob({load:async()=>{let e=r.json;return{modelTopology:e.modelTopology,weightSpecs:e.weightsManifest.flatMap(t=>t.weights),weightData:r.bin,signature:e.signature,userDefinedMetadata:e.userDefinedMetadata}}}),pF=(r,e)=>bm.fromPixels(e.getImageData(0,0,r.width,r.height));async function Ow(){let r=le(()=>Su.execute({[Su.inputs[0].name]:ye(or(pF(Fw,wu),0),Su.inputs[0].dtype)})),e=await r.data();return r.dispose(),e}async function v0t(r){if(Su)return vu;Fw=kw(bu,bu),wu=Fw.getContext("2d",{willReadFrequently:!0}),wu.fillStyle="#777",wu.fillRect(0,0,bu,bu),iF=kw(96,128),Bd=iF.getContext("2d",{willReadFrequently:!0}),Dw=kw(256,256),_o=Dw.getContext("2d",{willReadFrequently:!0}),_o.fillRect(0,0,256,256);for(let e of[wu,Bd,_o])e.imageSmoothingQuality="medium";_w(r.wasm,!0),R().set("WASM_HAS_MULTITHREAD_SUPPORT",!1);for(let e of["wasm","webgl"])try{if(!await Dv(e))continue;await Fv(),Su=await uF(r.pose),Rw=await uF(r.seg),await Ow(),await Pw();let t=performance.now();return await Ow(),await Pw(),vu.ms=performance.now()-t,vu.backend=e,vu}catch(t){console.warn("AI "+e,t),Su=Rw=null}throw Error("no backend")}async function Pw(){let r=le(()=>{let t=Rw.execute(be(ye(or(pF(Dw,_o),0),"float32"),255));return go(Pi(Array.isArray(t)?t[0]:t,4,4,"valid"))}),e=await r.data();return r.dispose(),e}var He=64;function KX(r,e=1.6){let t=(P,F)=>P>=0&&F>=0&&P<He&&F<He&&r[F*He+P]>.5,o=-1,s=-1,a=1e9;for(let P=20;P<44;P++)for(let F=20;F<44;F++)if(t(F,P)){let M=Math.hypot(F-31.5,P-31.5);M<a&&(a=M,o=F,s=P)}if(o<0)return null;let u=(P,F)=>{for(let M=1;M<=8;M++)if(t(Math.round(31.5+P*M),Math.round(31.5+F*M)))return 1;return 0},l=u(-1,0)+u(1,0),i=u(0,-1)+u(0,1),c=l+i>=3,m=new Uint8Array(He*He),f=[s*He+o];m[f[0]]=1;let d=0,g=He,y=0,x=He,b=0,I=new Int16Array(He).fill(He),N=new Int16Array(He).fill(-1);for(;f.length;){let P=f.pop(),F=P%He,M=P/He|0;d++,F<I[M]&&(I[M]=F),F>N[M]&&(N[M]=F),F<g&&(g=F),F>y&&(y=F),M<x&&(x=M),M>b&&(b=M);for(let[U,H]of[[F+1,M],[F-1,M],[F,M+1],[F,M-1]])t(U,H)&&!m[H*He+U]&&(m[H*He+U]=1,f.push(H*He+U))}if(d<9)return null;let k="body",$=0,D=0,O=0;if(x>0){let P=X=>N[X]-I[X]+1,F=Math.min(5,b-x),M=[];for(let X=1;X<=F;X++)M.push(P(x+X));M.sort((X,ae)=>X-ae),$=Math.max(2,M[M.length>>1]||P(x));let U=x;for(;U<b&&P(U)<$*1.75;)U++;let H=Math.min(Math.max(U-x,$*1.15),$*1.75);O=(I[Math.min(He-1,x+1)]+N[Math.min(He-1,x+1)])/2,D=x+H*.5,y-g+1>=$*.8&&31.5>=x-e&&31.5<=x+H&&Math.abs(31.5-O)<=$*.72+e&&$<34&&(U<b||b-x<$*2.1)&&(k="head")}return{d:c?0:Math.max(0,a-.7),n:d,x0:g,x1:y,y0:x,y1:b,part:k,hx:O,hy:D,hw:$,cut:x===0,seen:m}}var Gl=1,$w=1,jX=0,Aw=0,lF=0,zl=null;async function S0t(r,e,t,n){let o=t,s=Math.min(e,o),a=performance.now(),u=Aw?[1,.6,.4][jX++%3]:$w,l=s*u;_o.filter=Gl>1.08?`brightness(${Gl.toFixed(2)})`:"none",_o.drawImage(r,(e-l)/2,(t-l)/2,l,l,0,0,256,256);let i=l/o/He,c=KX(await Pw());if(lF%6===0){let g=_o.getImageData(0,0,256,256).data,y=0;for(let x=0;x<g.length;x+=1028)y+=g[x]*.3+g[x+1]*.59+g[x+2]*.11;y/=g.length/1028*Gl,Gl=Gl*.5+.5*Math.max(1,Math.min(3,105/Math.max(12,y)))}c&&c.n>He*He*.93&&(c=null),c?(Aw=0,$w=Math.max(.36,Math.min(1,$w*.55+.45*u*Math.max((c.y1-c.y0+1)/He*1.45,(c.x1-c.x0+1)/He*1.2)))):Aw++;let m=zl&&a-zl.t<170?zl.p:null,f=null;if(n||lF++%2===0){let g=s*Ld;wu.drawImage(r,(e-g)/2,(t-g)/2,g,g,0,0,bu,bu);let y=await Ow(),x=g/o,b=[];for(let I=0;I<17;I++)b.push([(y[I*3+1]-.5)*x,(y[I*3]-.5)*x,y[I*3+2]]);if(m=qX(b),m){Ew=0;let I=Math.min(m.head[1],m.sh[1])-m.size*.3,N=Math.max(m.hp[1]+m.size*1.05,I+.05),k=Math.min(...[5,6,7,8,11,12].map(D=>m.k[D][0]))-m.size*.2,$=Math.max(...[5,6,7,8,11,12].map(D=>m.k[D][0]))+m.size*.2;Bd.drawImage(r,e/2+k*o,t/2+I*o,($-k)*o,(N-I)*o,0,0,96,128),f=Xw(Bd.getImageData(0,0,96,128),m,(D,O)=>[(D-k)/($-k)*96,(O-I)/(N-I)*128]),Ld=Math.max(.34,Math.min(1,Ld*.6+.4*m.size*3.4)),zl={p:m,t:a}}else Ew++,Ld=[1,.62,.38][Ew%3],zl=null}let d=null;if(c||m){let g=Math.min(c?c.d*i:1,m&&m.conf>.45?Math.max(0,m.off):1),y=m&&(!c||m.off<.12)?m:null,x=y&&(y.off<=0||y.part==="head")?y.part:(c==null?void 0:c.part)||"body",b=y?y.head:c&&!c.cut?[(c.hx-31.5)*i,(c.hy-31.5)*i]:null,I=y?y.size:c?c.cut||c.hw>30?Math.max(.12,(c.x1-c.x0)*i*.9):Math.max(.05,c.hw*i*2.7):0;if(d={at:g,part:y&&c&&c.part==="head"&&y.off>0?"head":x,head:b,size:I,pose:y,sure:!!y&&y.off<.05,k:m==null?void 0:m.k,sh:m==null?void 0:m.sh,hp:m==null?void 0:m.hp},c&&g<.06){let N=_o.getImageData(0,0,256,256).data,k=[];for(let $=0;$<220;$++){let D=Math.random()*6.28,O=Math.sqrt(Math.random())*13,P=Math.round(31.5+Math.cos(D)*O),F=Math.round(31.5+Math.sin(D)*O);if(P<0||F<0||P>=He||F>=He||!c.seen[F*He+P]||F<c.y0+(c.cut?0:c.hw*1.2))continue;let M=((F*4+2)*256+P*4+2)*4;k.push([N[M],N[M+1],N[M+2]])}d.patch=Yw(k)}}return vu.ms=vu.ms*.8+(performance.now()-a)*.2,{person:d,pose:m,look:f,at:a}}export{vu as V,KX as blob,v0t as init,qX as judge,S0t as look};
/*! Bundled license information:

@tensorflow/tfjs-core/dist/backends/backend.js:
@tensorflow/tfjs-core/dist/util_base.js:
@tensorflow/tfjs-core/dist/global_util.js:
@tensorflow/tfjs-core/dist/ops/complex.js:
@tensorflow/tfjs-core/dist/ops/clone.js:
@tensorflow/tfjs-core/dist/ops/add.js:
@tensorflow/tfjs-core/dist/ops/floorDiv.js:
@tensorflow/tfjs-core/dist/ops/div.js:
@tensorflow/tfjs-core/dist/ops/mul.js:
@tensorflow/tfjs-core/dist/ops/add_n.js:
@tensorflow/tfjs-core/dist/ops/all.js:
@tensorflow/tfjs-core/dist/ops/any.js:
@tensorflow/tfjs-core/dist/ops/atan2.js:
@tensorflow/tfjs-core/dist/ops/conv_util.js:
@tensorflow/tfjs-core/dist/ops/reshape.js:
@tensorflow/tfjs-core/dist/ops/avg_pool.js:
@tensorflow/tfjs-core/dist/ops/avg_pool_3d.js:
@tensorflow/tfjs-core/dist/ops/concat.js:
@tensorflow/tfjs-core/dist/ops/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/basic_lstm_cell.js:
@tensorflow/tfjs-core/dist/ops/batch_to_space_nd.js:
@tensorflow/tfjs-core/dist/ops/batchnorm.js:
@tensorflow/tfjs-core/dist/ops/bincount.js:
@tensorflow/tfjs-core/dist/ops/broadcast_to.js:
@tensorflow/tfjs-core/dist/ops/fill.js:
@tensorflow/tfjs-core/dist/ops/conv2d.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/conv3d.js:
@tensorflow/tfjs-core/dist/ops/conv3d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/dense_bincount.js:
@tensorflow/tfjs-core/dist/ops/depth_to_space.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/diag.js:
@tensorflow/tfjs-core/dist/ops/dilation2d.js:
@tensorflow/tfjs-core/dist/ops/equal.js:
@tensorflow/tfjs-core/dist/ops/where.js:
@tensorflow/tfjs-core/dist/ops/div_no_nan.js:
@tensorflow/tfjs-core/dist/ops/dot.js:
@tensorflow/tfjs-core/dist/ops/elu.js:
@tensorflow/tfjs-core/dist/ops/max.js:
@tensorflow/tfjs-core/dist/ops/pow.js:
@tensorflow/tfjs-core/dist/ops/expand_dims.js:
@tensorflow/tfjs-core/dist/ops/tile.js:
@tensorflow/tfjs-core/dist/ops/eye.js:
@tensorflow/tfjs-core/dist/ops/greater.js:
@tensorflow/tfjs-core/dist/ops/greater_equal.js:
@tensorflow/tfjs-core/dist/ops/imag.js:
@tensorflow/tfjs-core/dist/ops/leaky_relu.js:
@tensorflow/tfjs-core/dist/ops/less.js:
@tensorflow/tfjs-core/dist/ops/less_equal.js:
@tensorflow/tfjs-core/dist/ops/local_response_normalization.js:
@tensorflow/tfjs-core/dist/ops/sub.js:
@tensorflow/tfjs-core/dist/ops/log_sum_exp.js:
@tensorflow/tfjs-core/dist/ops/logical_and.js:
@tensorflow/tfjs-core/dist/ops/logical_not.js:
@tensorflow/tfjs-core/dist/ops/logical_or.js:
@tensorflow/tfjs-core/dist/ops/logical_xor.js:
@tensorflow/tfjs-core/dist/ops/max_pool.js:
@tensorflow/tfjs-core/dist/ops/max_pool_3d.js:
@tensorflow/tfjs-core/dist/ops/maximum.js:
@tensorflow/tfjs-core/dist/ops/minimum.js:
@tensorflow/tfjs-core/dist/ops/mirror_pad.js:
@tensorflow/tfjs-core/dist/ops/mod.js:
@tensorflow/tfjs-core/dist/ops/moments.js:
@tensorflow/tfjs-core/dist/ops/multinomial.js:
@tensorflow/tfjs-core/dist/ops/not_equal.js:
@tensorflow/tfjs-core/dist/ops/one_hot.js:
@tensorflow/tfjs-core/dist/ops/pad.js:
@tensorflow/tfjs-core/dist/ops/space_to_batch_nd.js:
@tensorflow/tfjs-core/dist/ops/prelu.js:
@tensorflow/tfjs-core/dist/ops/prod.js:
@tensorflow/tfjs-core/dist/ops/rand.js:
@tensorflow/tfjs-core/dist/ops/random_gamma.js:
@tensorflow/tfjs-core/dist/ops/random_normal.js:
@tensorflow/tfjs-core/dist/ops/random_uniform.js:
@tensorflow/tfjs-core/dist/ops/real.js:
@tensorflow/tfjs-core/dist/ops/relu.js:
@tensorflow/tfjs-core/dist/ops/relu6.js:
@tensorflow/tfjs-core/dist/ops/reverse_1d.js:
@tensorflow/tfjs-core/dist/ops/reverse_2d.js:
@tensorflow/tfjs-core/dist/ops/reverse_3d.js:
@tensorflow/tfjs-core/dist/ops/reverse_4d.js:
@tensorflow/tfjs-core/dist/ops/selu.js:
@tensorflow/tfjs-core/dist/ops/spectral/fft.js:
@tensorflow/tfjs-core/dist/ops/spectral/ifft.js:
@tensorflow/tfjs-core/dist/ops/split.js:
@tensorflow/tfjs-core/dist/ops/squared_difference.js:
@tensorflow/tfjs-core/dist/ops/squeeze.js:
@tensorflow/tfjs-core/dist/ops/stack.js:
@tensorflow/tfjs-core/dist/ops/truncated_normal.js:
@tensorflow/tfjs-core/dist/ops/unique.js:
@tensorflow/tfjs-core/dist/ops/unsorted_segment_sum.js:
@tensorflow/tfjs-core/dist/ops/unstack.js:
@tensorflow/tfjs-core/dist/ops/where_async.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/image/crop_and_resize.js:
@tensorflow/tfjs-core/dist/ops/image/flip_left_right.js:
@tensorflow/tfjs-core/dist/ops/image/rotate_with_offset.js:
@tensorflow/tfjs-core/dist/ops/nonmax_util.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_impl.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded_async.js:
@tensorflow/tfjs-core/dist/ops/image/resize_bilinear.js:
@tensorflow/tfjs-core/dist/ops/image/resize_nearest_neighbor.js:
@tensorflow/tfjs-core/dist/ops/linalg/band_part.js:
@tensorflow/tfjs-core/dist/ops/linalg/gram_schmidt.js:
@tensorflow/tfjs-core/dist/ops/linalg/qr.js:
@tensorflow/tfjs-core/dist/ops/loss_ops_utils.js:
@tensorflow/tfjs-core/dist/ops/losses/absolute_difference.js:
@tensorflow/tfjs-core/dist/ops/losses/huber_loss.js:
@tensorflow/tfjs-core/dist/ops/losses/log_loss.js:
@tensorflow/tfjs-core/dist/ops/losses/mean_squared_error.js:
@tensorflow/tfjs-core/dist/ops/losses/sigmoid_cross_entropy.js:
@tensorflow/tfjs-core/dist/ops/losses/softmax_cross_entropy.js:
@tensorflow/tfjs-core/dist/ops/ops.js:
@tensorflow/tfjs-core/dist/ops/rotate_util.js:
@tensorflow/tfjs-core/dist/backends/kernel_impls.js:
@tensorflow/tfjs-core/dist/ops/ops_for_converter.js:
@tensorflow/tfjs-converter/dist/executor/tensor_utils.js:
@tensorflow/tfjs-converter/dist/executor/tensor_list.js:
@tensorflow/tfjs-converter/dist/executor/hash_table.js:
@tensorflow/tfjs-converter/dist/operations/executors/hash_table_executor.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-cpu/dist/utils/zeros_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Real.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Add.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Less.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Scatter_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique_impl.js:
@tensorflow/tfjs-backend-cpu/dist/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/kernel_funcs_utils.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-webgl/dist/mean_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reduce.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Add.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/All.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Any.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/arg_min_max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Real.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/int.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-webgl/dist/flip_left_right_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Less.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Min.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Range.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-webgl/dist/rotate_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Round.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Select.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Step.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-webgl/dist/index.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-wasm/dist/kernel_utils/shared.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Range.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Select.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Step.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-wasm/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-wasm/dist/flags_wasm.js:
@tensorflow/tfjs-backend-wasm/dist/base.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/environment.js:
@tensorflow/tfjs-core/dist/util.js:
@tensorflow/tfjs-core/dist/tape.js:
@tensorflow/tfjs-core/dist/tensor.js:
@tensorflow/tfjs-core/dist/types.js:
@tensorflow/tfjs-core/dist/device_util.js:
@tensorflow/tfjs-core/dist/ops/broadcast_util.js:
@tensorflow/tfjs-core/dist/ops/axis_util.js:
@tensorflow/tfjs-core/dist/browser_util.js:
@tensorflow/tfjs-core/dist/ops/concat_util.js:
@tensorflow/tfjs-core/dist/ops/reduce_util.js:
@tensorflow/tfjs-core/dist/index.js:
@tensorflow/tfjs-backend-webgl/dist/tex_util.js:
@tensorflow/tfjs-backend-webgl/dist/webgl_util.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_math.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_util.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_context.js:
@tensorflow/tfjs-backend-webgl/dist/texture_manager.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/backend_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reduce_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pool_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/avg_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/crop_and_resize_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/dilation_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/gather_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/max_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/multinomial_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/onehot_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/select_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/strided_slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/tile_gpu.js:
  (**
   * @license
   * Copyright 2017 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/log.js:
@tensorflow/tfjs-core/dist/profiler.js:
@tensorflow/tfjs-core/dist/tensor_format.js:
@tensorflow/tfjs-core/dist/tensor_util.js:
@tensorflow/tfjs-core/dist/engine.js:
@tensorflow/tfjs-core/dist/tensor_util_env.js:
@tensorflow/tfjs-core/dist/ops/operation.js:
@tensorflow/tfjs-core/dist/ops/tensor_ops_util.js:
@tensorflow/tfjs-core/dist/ops/tensor.js:
@tensorflow/tfjs-core/dist/io/types.js:
@tensorflow/tfjs-core/dist/globals.js:
@tensorflow/tfjs-core/dist/io/io_utils.js:
@tensorflow/tfjs-core/dist/io/router_registry.js:
@tensorflow/tfjs-core/dist/io/indexed_db.js:
@tensorflow/tfjs-core/dist/io/local_storage.js:
@tensorflow/tfjs-core/dist/io/model_management.js:
@tensorflow/tfjs-core/dist/ops/abs.js:
@tensorflow/tfjs-core/dist/ops/acos.js:
@tensorflow/tfjs-core/dist/ops/acosh.js:
@tensorflow/tfjs-core/dist/ops/asin.js:
@tensorflow/tfjs-core/dist/ops/asinh.js:
@tensorflow/tfjs-core/dist/ops/atan.js:
@tensorflow/tfjs-core/dist/ops/atanh.js:
@tensorflow/tfjs-core/dist/ops/sigmoid.js:
@tensorflow/tfjs-core/dist/ops/slice.js:
@tensorflow/tfjs-core/dist/ops/tanh.js:
@tensorflow/tfjs-core/dist/ops/ceil.js:
@tensorflow/tfjs-core/dist/ops/clip_by_value.js:
@tensorflow/tfjs-core/dist/ops/cos.js:
@tensorflow/tfjs-core/dist/ops/cosh.js:
@tensorflow/tfjs-core/dist/ops/cumsum.js:
@tensorflow/tfjs-core/dist/ops/zeros_like.js:
@tensorflow/tfjs-core/dist/ops/erf.js:
@tensorflow/tfjs-core/dist/ops/scalar.js:
@tensorflow/tfjs-core/dist/ops/sqrt.js:
@tensorflow/tfjs-core/dist/ops/sum.js:
@tensorflow/tfjs-core/dist/ops/norm.js:
@tensorflow/tfjs-core/dist/ops/exp.js:
@tensorflow/tfjs-core/dist/ops/expm1.js:
@tensorflow/tfjs-core/dist/ops/floor.js:
@tensorflow/tfjs-core/dist/ops/gather.js:
@tensorflow/tfjs-core/dist/ops/is_finite.js:
@tensorflow/tfjs-core/dist/ops/is_inf.js:
@tensorflow/tfjs-core/dist/ops/is_nan.js:
@tensorflow/tfjs-core/dist/ops/linspace.js:
@tensorflow/tfjs-core/dist/ops/log.js:
@tensorflow/tfjs-core/dist/ops/log1p.js:
@tensorflow/tfjs-core/dist/gradients.js:
@tensorflow/tfjs-core/dist/ops/neg.js:
@tensorflow/tfjs-core/dist/ops/softplus.js:
@tensorflow/tfjs-core/dist/ops/log_sigmoid.js:
@tensorflow/tfjs-core/dist/ops/max_pool_with_argmax.js:
@tensorflow/tfjs-core/dist/ops/zeros.js:
@tensorflow/tfjs-core/dist/ops/ones.js:
@tensorflow/tfjs-core/dist/ops/ones_like.js:
@tensorflow/tfjs-core/dist/ops/pool.js:
@tensorflow/tfjs-core/dist/ops/rand_util.js:
@tensorflow/tfjs-core/dist/ops/range.js:
@tensorflow/tfjs-core/dist/ops/reciprocal.js:
@tensorflow/tfjs-core/dist/ops/reverse.js:
@tensorflow/tfjs-core/dist/ops/round.js:
@tensorflow/tfjs-core/dist/ops/rsqrt.js:
@tensorflow/tfjs-core/dist/ops/sign.js:
@tensorflow/tfjs-core/dist/ops/sin.js:
@tensorflow/tfjs-core/dist/ops/sinh.js:
@tensorflow/tfjs-core/dist/ops/slice1d.js:
@tensorflow/tfjs-core/dist/ops/slice2d.js:
@tensorflow/tfjs-core/dist/ops/slice3d.js:
@tensorflow/tfjs-core/dist/ops/slice4d.js:
@tensorflow/tfjs-core/dist/ops/softmax.js:
@tensorflow/tfjs-core/dist/ops/spectral/irfft.js:
@tensorflow/tfjs-core/dist/ops/spectral/rfft.js:
@tensorflow/tfjs-core/dist/ops/step.js:
@tensorflow/tfjs-core/dist/ops/strided_slice.js:
@tensorflow/tfjs-core/dist/ops/tan.js:
@tensorflow/tfjs-core/dist/ops/tensor1d.js:
@tensorflow/tfjs-core/dist/ops/tensor2d.js:
@tensorflow/tfjs-core/dist/ops/tensor3d.js:
@tensorflow/tfjs-core/dist/ops/tensor4d.js:
@tensorflow/tfjs-core/dist/ops/tensor5d.js:
@tensorflow/tfjs-core/dist/ops/tensor6d.js:
@tensorflow/tfjs-core/dist/ops/topk.js:
@tensorflow/tfjs-core/dist/ops/variable.js:
@tensorflow/tfjs-core/dist/backends/where_impl.js:
@tensorflow/tfjs-core/dist/ops/boolean_mask.js:
@tensorflow/tfjs-core/dist/ops/transpose.js:
@tensorflow/tfjs-core/dist/ops/moving_average.js:
@tensorflow/tfjs-core/dist/ops/scatter_nd.js:
@tensorflow/tfjs-core/dist/ops/sparse_to_dense.js:
@tensorflow/tfjs-core/dist/ops/gather_nd.js:
@tensorflow/tfjs-core/dist/ops/dropout.js:
@tensorflow/tfjs-core/dist/serialization.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adadelta_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adagrad_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adam_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adamax_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/sgd_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/momentum_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/rmsprop_optimizer.js:
@tensorflow/tfjs-core/dist/io/browser_files.js:
@tensorflow/tfjs-core/dist/io/weights_loader.js:
@tensorflow/tfjs-core/dist/io/http.js:
@tensorflow/tfjs-core/dist/io/passthrough.js:
@tensorflow/tfjs-core/dist/io/io.js:
@tensorflow/tfjs-core/dist/ops/array_ops_util.js:
@tensorflow/tfjs-core/dist/ops/selu_util.js:
@tensorflow/tfjs-core/dist/ops/erf_util.js:
@tensorflow/tfjs-core/dist/backends/complex_util.js:
@tensorflow/tfjs-core/dist/ops/segment_util.js:
@tensorflow/tfjs-core/dist/backends/backend_util.js:
@tensorflow/tfjs-converter/dist/operations/executors/utils.js:
@tensorflow/tfjs-converter/dist/operations/operation_mapper.js:
@tensorflow/tfjs-converter/dist/operations/executors/arithmetic_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/basic_math_executor.js:
@tensorflow/tfjs-converter/dist/executor/tensor_array.js:
@tensorflow/tfjs-converter/dist/operations/executors/control_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/convolution_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/creation_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/dynamic_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/evaluation_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/graph_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/image_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/logical_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/matrices_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/normalization_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/reduction_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/slice_join_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/spectral_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/transformation_executor.js:
@tensorflow/tfjs-converter/dist/operations/operation_executor.js:
@tensorflow/tfjs-converter/dist/executor/graph_executor.js:
@tensorflow/tfjs-converter/dist/executor/graph_model.js:
@tensorflow/tfjs-converter/dist/index.js:
@tensorflow/tfjs-backend-webgl/dist/canvas_util.js:
@tensorflow/tfjs-backend-webgl/dist/glsl_version.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler_util.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/packing_util.js:
@tensorflow/tfjs-backend-webgl/dist/pack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reshape_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unpack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mulmat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_complex_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/complex_abs_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/depth_to_space_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/fft_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_grad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/segment_gpu.js:
  (**
   * @license
   * Copyright 2018 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/kernel_registry.js:
@tensorflow/tfjs-core/dist/flags.js:
@tensorflow/tfjs-core/dist/platforms/platform_browser.js:
@tensorflow/tfjs-core/dist/platforms/platform_node.js:
@tensorflow/tfjs-core/dist/ops/square.js:
@tensorflow/tfjs-core/dist/ops/dropout_util.js:
@tensorflow/tfjs-core/dist/ops/signal_ops_util.js:
@tensorflow/tfjs-core/dist/ops/in_top_k.js:
@tensorflow/tfjs-core/dist/ops/fused_util.js:
@tensorflow/tfjs-core/dist/ops/fused/conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/fused_ops.js:
@tensorflow/tfjs-core/dist/ops/signal/hamming_window.js:
@tensorflow/tfjs-core/dist/ops/signal/hann_window.js:
@tensorflow/tfjs-core/dist/ops/signal/frame.js:
@tensorflow/tfjs-core/dist/ops/signal/stft.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_util.js:
@tensorflow/tfjs-core/dist/io/progress.js:
@tensorflow/tfjs-core/dist/ops/browser.js:
@tensorflow/tfjs-converter/dist/operations/custom_op/register.js:
@tensorflow/tfjs-converter/dist/operations/custom_op/node_value_impl.js:
@tensorflow/tfjs-converter/dist/executor/model_analysis.js:
@tensorflow/tfjs-backend-webgl/dist/flags_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-cpu/dist/cpu_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile_impl.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/im2col_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/diag_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/fill_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Square.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/types.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/unary_kernel.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/binary_kernel.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Add.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/FusedBatchNorm.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Less.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Log.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LogicalXor.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Max.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Min.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/NonMaxSuppression_util.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Square.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-wasm/dist/backend_wasm.js:
@tensorflow/tfjs-backend-wasm/dist/index.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/platforms/is_typed_array_browser.js:
@tensorflow/tfjs-core/dist/ops/bitwise_and.js:
@tensorflow/tfjs-core/dist/ops/ensure_shape.js:
@tensorflow/tfjs-core/dist/ops/random_uniform_int.js:
@tensorflow/tfjs-core/dist/ops/image/rgb_to_grayscale.js:
@tensorflow/tfjs-core/dist/ops/string/static_regex_replace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StaticRegexReplace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StaticRegexReplace.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/argminmax_kernel.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Dilation2DBackpropFilter.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Dilation2DBackpropInput.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Unique.js:
  (**
   * @license
   * Copyright 2023 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/hash_util.js:
@tensorflow/tfjs-core/dist/ops/broadcast_args.js:
@tensorflow/tfjs-core/dist/ops/einsum.js:
@tensorflow/tfjs-core/dist/ops/meshgrid.js:
@tensorflow/tfjs-core/dist/ops/image/grayscale_to_rgb.js:
@tensorflow/tfjs-core/dist/ops/image/transform.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_mean.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_sum.js:
@tensorflow/tfjs-core/dist/ops/string/string_n_grams.js:
@tensorflow/tfjs-core/dist/ops/string/string_split.js:
@tensorflow/tfjs-core/dist/ops/string/string_to_hash_bucket_fast.js:
@tensorflow/tfjs-core/dist/ops/slice_util.js:
@tensorflow/tfjs-core/dist/backends/einsum_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_reduction_util.js:
@tensorflow/tfjs-converter/dist/flags.js:
@tensorflow/tfjs-converter/dist/operations/executors/sparse_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/string_executor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd_Impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentReduction_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-webgl/dist/transform_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transform.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/All.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Any.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Round.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SparseSegmentReduction.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Transform.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/buffer.js:
@tensorflow/tfjs-core/dist/ops/cast.js:
@tensorflow/tfjs-core/dist/ops/print.js:
@tensorflow/tfjs-core/dist/base_side_effects.js:
@tensorflow/tfjs-core/dist/ops/arg_max.js:
@tensorflow/tfjs-core/dist/ops/arg_min.js:
@tensorflow/tfjs-core/dist/ops/min.js:
@tensorflow/tfjs-core/dist/ops/log_softmax.js:
@tensorflow/tfjs-core/dist/ops/mean.js:
@tensorflow/tfjs-core/dist/ops/setdiff1d_async.js:
@tensorflow/tfjs-core/dist/base.js:
@tensorflow/tfjs-backend-webgl/dist/base.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/kernel_utils.js:
  (**
   * @license
   * Copyright 2020 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/cumprod.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the 'License');
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an 'AS IS' BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/euclidean_norm.js:
@tensorflow/tfjs-core/dist/ops/search_sorted.js:
@tensorflow/tfjs-core/dist/ops/lower_bound.js:
@tensorflow/tfjs-core/dist/ops/ragged_gather.js:
@tensorflow/tfjs-core/dist/ops/ragged_tensor_to_tensor.js:
@tensorflow/tfjs-core/dist/ops/random_standard_normal.js:
@tensorflow/tfjs-core/dist/ops/tensor_scatter_update.js:
@tensorflow/tfjs-core/dist/ops/upper_bound.js:
@tensorflow/tfjs-core/dist/ops/ragged_to_dense_util.js:
@tensorflow/tfjs-converter/dist/operations/executors/ragged_executor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor_impl.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-webgl/dist/search_sorted_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TensorScatterUpdate.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/TensorScatterUpdate.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/ragged_range.js:
@tensorflow/tfjs-core/dist/optimizers/register_optimizers.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedRange_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedRange.js:
  (**
   * @license
   * Copyright 2022 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/image/threshold.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-converter/dist/data/compiled_api.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *
   * =============================================================================
   *)

@tensorflow/tfjs-converter/dist/operations/op_list/arithmetic.js:
@tensorflow/tfjs-converter/dist/operations/op_list/basic_math.js:
@tensorflow/tfjs-converter/dist/operations/op_list/control.js:
@tensorflow/tfjs-converter/dist/operations/op_list/convolution.js:
@tensorflow/tfjs-converter/dist/operations/op_list/creation.js:
@tensorflow/tfjs-converter/dist/operations/op_list/dynamic.js:
@tensorflow/tfjs-converter/dist/operations/op_list/evaluation.js:
@tensorflow/tfjs-converter/dist/operations/op_list/graph.js:
@tensorflow/tfjs-converter/dist/operations/op_list/hash_table.js:
@tensorflow/tfjs-converter/dist/operations/op_list/image.js:
@tensorflow/tfjs-converter/dist/operations/op_list/logical.js:
@tensorflow/tfjs-converter/dist/operations/op_list/matrices.js:
@tensorflow/tfjs-converter/dist/operations/op_list/normalization.js:
@tensorflow/tfjs-converter/dist/operations/op_list/reduction.js:
@tensorflow/tfjs-converter/dist/operations/op_list/slice_join.js:
@tensorflow/tfjs-converter/dist/operations/op_list/sparse.js:
@tensorflow/tfjs-converter/dist/operations/op_list/spectral.js:
@tensorflow/tfjs-converter/dist/operations/op_list/string.js:
@tensorflow/tfjs-converter/dist/operations/op_list/transformation.js:
@tensorflow/tfjs-backend-wasm/dist/kernels/LinSpace.js:
  (**
   * @license
   * Copyright 2023 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-converter/dist/version.js:
@tensorflow/tfjs-backend-wasm/dist/version.js:
  (** @license See the LICENSE file. *)

@tensorflow/tfjs-backend-cpu/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unique.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an AS IS BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-wasm/dist/kernels/IsNan.js:
  (**
   * @license
   * Copyright 2022 The TensorFlow Authors. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an AS IS BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-wasm/dist/kernels/Reciprocal.js:
  (**
   * @license
   * Copyright 2022 The TensorFlow Authors. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-wasm/dist/kernels/ResizeNearestNeighbor.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the 'License');
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an 'AS IS' BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
*/
