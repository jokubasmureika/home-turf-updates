(()=>{var jF=Object.create;var vx=Object.defineProperty;var XF=Object.getOwnPropertyDescriptor;var YF=Object.getOwnPropertyNames;var QF=Object.getPrototypeOf,ZF=Object.prototype.hasOwnProperty;var lt=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},$e=(r,e)=>{for(var t in e)vx(r,t,{get:e[t],enumerable:!0})},JF=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of YF(e))!ZF.call(r,o)&&o!==t&&vx(r,o,{get:()=>e[o],enumerable:!(n=XF(e,o))||n.enumerable});return r};var Au=(r,e,t)=>(t=r!=null?jF(QF(r)):{},JF(e||!r||!r.__esModule?vx(t,"default",{value:r,enumerable:!0}):t,r));var dv=lt((xX,fv)=>{fv.exports=Ue;var br=null;try{br=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function Ue(r,e,t){this.low=r|0,this.high=e|0,this.unsigned=!!t}Ue.prototype.__isLong__;Object.defineProperty(Ue.prototype,"__isLong__",{value:!0});function er(r){return(r&&r.__isLong__)===!0}Ue.isLong=er;var ov={},sv={};function _s(r,e){var t,n,o;return e?(r>>>=0,(o=0<=r&&r<256)&&(n=sv[r],n)?n:(t=We(r,(r|0)<0?-1:0,!0),o&&(sv[r]=t),t)):(r|=0,(o=-128<=r&&r<128)&&(n=ov[r],n)?n:(t=We(r,r<0?-1:0,!1),o&&(ov[r]=t),t))}Ue.fromInt=_s;function wr(r,e){if(isNaN(r))return e?Ts:vr;if(e){if(r<0)return Ts;if(r>=lv)return mv}else{if(r<=-iv)return Jt;if(r+1>=iv)return cv}return r<0?wr(-r,e).neg():We(r%Ni|0,r/Ni|0,e)}Ue.fromNumber=wr;function We(r,e,t){return new Ue(r,e,t)}Ue.fromBits=We;var Qp=Math.pow;function Mx(r,e,t){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return vr;if(typeof e=="number"?(t=e,e=!1):e=!!e,t=t||10,t<2||36<t)throw RangeError("radix");var n;if((n=r.indexOf("-"))>0)throw Error("interior hyphen");if(n===0)return Mx(r.substring(1),e,t).neg();for(var o=wr(Qp(t,8)),s=vr,a=0;a<r.length;a+=8){var u=Math.min(8,r.length-a),l=parseInt(r.substring(a,a+u),t);if(u<8){var i=wr(Qp(t,u));s=s.mul(i).add(wr(l))}else s=s.mul(o),s=s.add(wr(l))}return s.unsigned=e,s}Ue.fromString=Mx;function Er(r,e){return typeof r=="number"?wr(r,e):typeof r=="string"?Mx(r,e):We(r.low,r.high,typeof e=="boolean"?e:r.unsigned)}Ue.fromValue=Er;var av=65536,IO=1<<24,Ni=av*av,lv=Ni*Ni,iv=lv/2,uv=_s(IO),vr=_s(0);Ue.ZERO=vr;var Ts=_s(0,!0);Ue.UZERO=Ts;var Ci=_s(1);Ue.ONE=Ci;var pv=_s(1,!0);Ue.UONE=pv;var Px=_s(-1);Ue.NEG_ONE=Px;var cv=We(-1,2147483647,!1);Ue.MAX_VALUE=cv;var mv=We(-1,-1,!0);Ue.MAX_UNSIGNED_VALUE=mv;var Jt=We(0,-2147483648,!1);Ue.MIN_VALUE=Jt;var H=Ue.prototype;H.toInt=function(){return this.unsigned?this.low>>>0:this.low};H.toNumber=function(){return this.unsigned?(this.high>>>0)*Ni+(this.low>>>0):this.high*Ni+(this.low>>>0)};H.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Jt)){var t=wr(e),n=this.div(t),o=n.mul(t).sub(this);return n.toString(e)+o.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var s=wr(Qp(e,6),this.unsigned),a=this,u="";;){var l=a.div(s),i=a.sub(l.mul(s)).toInt()>>>0,p=i.toString(e);if(a=l,a.isZero())return p+u;for(;p.length<6;)p="0"+p;u=""+p+u}};H.getHighBits=function(){return this.high};H.getHighBitsUnsigned=function(){return this.high>>>0};H.getLowBits=function(){return this.low};H.getLowBitsUnsigned=function(){return this.low>>>0};H.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Jt)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&(e&1<<t)==0;t--);return this.high!=0?t+33:t+1};H.isZero=function(){return this.high===0&&this.low===0};H.eqz=H.isZero;H.isNegative=function(){return!this.unsigned&&this.high<0};H.isPositive=function(){return this.unsigned||this.high>=0};H.isOdd=function(){return(this.low&1)===1};H.isEven=function(){return(this.low&1)===0};H.equals=function(e){return er(e)||(e=Er(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low};H.eq=H.equals;H.notEquals=function(e){return!this.eq(e)};H.neq=H.notEquals;H.ne=H.notEquals;H.lessThan=function(e){return this.comp(e)<0};H.lt=H.lessThan;H.lessThanOrEqual=function(e){return this.comp(e)<=0};H.lte=H.lessThanOrEqual;H.le=H.lessThanOrEqual;H.greaterThan=function(e){return this.comp(e)>0};H.gt=H.greaterThan;H.greaterThanOrEqual=function(e){return this.comp(e)>=0};H.gte=H.greaterThanOrEqual;H.ge=H.greaterThanOrEqual;H.compare=function(e){if(er(e)||(e=Er(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1};H.comp=H.compare;H.negate=function(){return!this.unsigned&&this.eq(Jt)?Jt:this.not().add(Ci)};H.neg=H.negate;H.add=function(e){er(e)||(e=Er(e));var t=this.high>>>16,n=this.high&65535,o=this.low>>>16,s=this.low&65535,a=e.high>>>16,u=e.high&65535,l=e.low>>>16,i=e.low&65535,p=0,c=0,m=0,f=0;return f+=s+i,m+=f>>>16,f&=65535,m+=o+l,c+=m>>>16,m&=65535,c+=n+u,p+=c>>>16,c&=65535,p+=t+a,p&=65535,We(m<<16|f,p<<16|c,this.unsigned)};H.subtract=function(e){return er(e)||(e=Er(e)),this.add(e.neg())};H.sub=H.subtract;H.multiply=function(e){if(this.isZero())return vr;if(er(e)||(e=Er(e)),br){var t=br.mul(this.low,this.high,e.low,e.high);return We(t,br.get_high(),this.unsigned)}if(e.isZero())return vr;if(this.eq(Jt))return e.isOdd()?Jt:vr;if(e.eq(Jt))return this.isOdd()?Jt:vr;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(uv)&&e.lt(uv))return wr(this.toNumber()*e.toNumber(),this.unsigned);var n=this.high>>>16,o=this.high&65535,s=this.low>>>16,a=this.low&65535,u=e.high>>>16,l=e.high&65535,i=e.low>>>16,p=e.low&65535,c=0,m=0,f=0,d=0;return d+=a*p,f+=d>>>16,d&=65535,f+=s*p,m+=f>>>16,f&=65535,f+=a*i,m+=f>>>16,f&=65535,m+=o*p,c+=m>>>16,m&=65535,m+=s*i,c+=m>>>16,m&=65535,m+=a*l,c+=m>>>16,m&=65535,c+=n*p+o*i+s*l+a*u,c&=65535,We(f<<16|d,c<<16|m,this.unsigned)};H.mul=H.multiply;H.divide=function(e){if(er(e)||(e=Er(e)),e.isZero())throw Error("division by zero");if(br){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?br.div_u:br.div_s)(this.low,this.high,e.low,e.high);return We(t,br.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Ts:vr;var n,o,s;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return Ts;if(e.gt(this.shru(1)))return pv;s=Ts}else{if(this.eq(Jt)){if(e.eq(Ci)||e.eq(Px))return Jt;if(e.eq(Jt))return Ci;var a=this.shr(1);return n=a.div(e).shl(1),n.eq(vr)?e.isNegative()?Ci:Px:(o=this.sub(e.mul(n)),s=n.add(o.div(e)),s)}else if(e.eq(Jt))return this.unsigned?Ts:vr;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();s=vr}for(o=this;o.gte(e);){n=Math.max(1,Math.floor(o.toNumber()/e.toNumber()));for(var u=Math.ceil(Math.log(n)/Math.LN2),l=u<=48?1:Qp(2,u-48),i=wr(n),p=i.mul(e);p.isNegative()||p.gt(o);)n-=l,i=wr(n,this.unsigned),p=i.mul(e);i.isZero()&&(i=Ci),s=s.add(i),o=o.sub(p)}return s};H.div=H.divide;H.modulo=function(e){if(er(e)||(e=Er(e)),br){var t=(this.unsigned?br.rem_u:br.rem_s)(this.low,this.high,e.low,e.high);return We(t,br.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))};H.mod=H.modulo;H.rem=H.modulo;H.not=function(){return We(~this.low,~this.high,this.unsigned)};H.and=function(e){return er(e)||(e=Er(e)),We(this.low&e.low,this.high&e.high,this.unsigned)};H.or=function(e){return er(e)||(e=Er(e)),We(this.low|e.low,this.high|e.high,this.unsigned)};H.xor=function(e){return er(e)||(e=Er(e)),We(this.low^e.low,this.high^e.high,this.unsigned)};H.shiftLeft=function(e){return er(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?We(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):We(0,this.low<<e-32,this.unsigned)};H.shl=H.shiftLeft;H.shiftRight=function(e){return er(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?We(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):We(this.high>>e-32,this.high>=0?0:-1,this.unsigned)};H.shr=H.shiftRight;H.shiftRightUnsigned=function(e){if(er(e)&&(e=e.toInt()),e&=63,e===0)return this;var t=this.high;if(e<32){var n=this.low;return We(n>>>e|t<<32-e,t>>>e,this.unsigned)}else return e===32?We(t,0,this.unsigned):We(t>>>e-32,0,this.unsigned)};H.shru=H.shiftRightUnsigned;H.shr_u=H.shiftRightUnsigned;H.toSigned=function(){return this.unsigned?We(this.low,this.high,!1):this};H.toUnsigned=function(){return this.unsigned?this:We(this.low,this.high,!0)};H.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()};H.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]};H.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]};Ue.fromBytes=function(e,t,n){return n?Ue.fromBytesLE(e,t):Ue.fromBytesBE(e,t)};Ue.fromBytesLE=function(e,t){return new Ue(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)};Ue.fromBytesBE=function(e,t){return new Ue(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)}});var n0=lt(()=>{});var o0=lt(()=>{});var DS=lt((RS,my)=>{(function(r,e,t){function n(u){var l=this,i=a();l.next=function(){var p=2091639*l.s0+l.c*23283064365386963e-26;return l.s0=l.s1,l.s1=l.s2,l.s2=p-(l.c=p|0)},l.c=1,l.s0=i(" "),l.s1=i(" "),l.s2=i(" "),l.s0-=i(u),l.s0<0&&(l.s0+=1),l.s1-=i(u),l.s1<0&&(l.s1+=1),l.s2-=i(u),l.s2<0&&(l.s2+=1),i=null}function o(u,l){return l.c=u.c,l.s0=u.s0,l.s1=u.s1,l.s2=u.s2,l}function s(u,l){var i=new n(u),p=l&&l.state,c=i.next;return c.int32=function(){return i.next()*4294967296|0},c.double=function(){return c()+(c()*2097152|0)*11102230246251565e-32},c.quick=c,p&&(typeof p=="object"&&o(p,i),c.state=function(){return o(i,{})}),c}function a(){var u=4022871197,l=function(i){i=String(i);for(var p=0;p<i.length;p++){u+=i.charCodeAt(p);var c=.02519603282416938*u;u=c>>>0,c-=u,c*=u,u=c>>>0,c-=u,u+=c*4294967296}return(u>>>0)*23283064365386963e-26};return l}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.alea=s})(RS,typeof my=="object"&&my,typeof define=="function"&&define)});var OS=lt((FS,fy)=>{(function(r,e,t){function n(a){var u=this,l="";u.x=0,u.y=0,u.z=0,u.w=0,u.next=function(){var p=u.x^u.x<<11;return u.x=u.y,u.y=u.z,u.z=u.w,u.w^=u.w>>>19^p^p>>>8},a===(a|0)?u.x=a:l+=a;for(var i=0;i<l.length+64;i++)u.x^=l.charCodeAt(i)|0,u.next()}function o(a,u){return u.x=a.x,u.y=a.y,u.z=a.z,u.w=a.w,u}function s(a,u){var l=new n(a),i=u&&u.state,p=function(){return(l.next()>>>0)/4294967296};return p.double=function(){do var c=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(c+m)/(1<<21);while(f===0);return f},p.int32=l.next,p.quick=p,i&&(typeof i=="object"&&o(i,l),p.state=function(){return o(l,{})}),p}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.xor128=s})(FS,typeof fy=="object"&&fy,typeof define=="function"&&define)});var MS=lt((PS,dy)=>{(function(r,e,t){function n(a){var u=this,l="";u.next=function(){var p=u.x^u.x>>>2;return u.x=u.y,u.y=u.z,u.z=u.w,u.w=u.v,(u.d=u.d+362437|0)+(u.v=u.v^u.v<<4^(p^p<<1))|0},u.x=0,u.y=0,u.z=0,u.w=0,u.v=0,a===(a|0)?u.x=a:l+=a;for(var i=0;i<l.length+64;i++)u.x^=l.charCodeAt(i)|0,i==l.length&&(u.d=u.x<<10^u.x>>>4),u.next()}function o(a,u){return u.x=a.x,u.y=a.y,u.z=a.z,u.w=a.w,u.v=a.v,u.d=a.d,u}function s(a,u){var l=new n(a),i=u&&u.state,p=function(){return(l.next()>>>0)/4294967296};return p.double=function(){do var c=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(c+m)/(1<<21);while(f===0);return f},p.int32=l.next,p.quick=p,i&&(typeof i=="object"&&o(i,l),p.state=function(){return o(l,{})}),p}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.xorwow=s})(PS,typeof dy=="object"&&dy,typeof define=="function"&&define)});var BS=lt((LS,hy)=>{(function(r,e,t){function n(a){var u=this;u.next=function(){var i=u.x,p=u.i,c,m,f;return c=i[p],c^=c>>>7,m=c^c<<24,c=i[p+1&7],m^=c^c>>>10,c=i[p+3&7],m^=c^c>>>3,c=i[p+4&7],m^=c^c<<7,c=i[p+7&7],c=c^c<<13,m^=c^c<<9,i[p]=m,u.i=p+1&7,m};function l(i,p){var c,m,f=[];if(p===(p|0))m=f[0]=p;else for(p=""+p,c=0;c<p.length;++c)f[c&7]=f[c&7]<<15^p.charCodeAt(c)+f[c+1&7]<<13;for(;f.length<8;)f.push(0);for(c=0;c<8&&f[c]===0;++c);for(c==8?m=f[7]=-1:m=f[c],i.x=f,i.i=0,c=256;c>0;--c)i.next()}l(u,a)}function o(a,u){return u.x=a.x.slice(),u.i=a.i,u}function s(a,u){a==null&&(a=+new Date);var l=new n(a),i=u&&u.state,p=function(){return(l.next()>>>0)/4294967296};return p.double=function(){do var c=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(c+m)/(1<<21);while(f===0);return f},p.int32=l.next,p.quick=p,i&&(i.x&&o(i,l),p.state=function(){return o(l,{})}),p}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.xorshift7=s})(LS,typeof hy=="object"&&hy,typeof define=="function"&&define)});var US=lt((VS,gy)=>{(function(r,e,t){function n(a){var u=this;u.next=function(){var i=u.w,p=u.X,c=u.i,m,f;return u.w=i=i+1640531527|0,f=p[c+34&127],m=p[c=c+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=p[c]=f^m,u.i=c,f+(i^i>>>16)|0};function l(i,p){var c,m,f,d,g,h=[],x=128;for(p===(p|0)?(m=p,p=null):(p=p+"\0",m=0,x=Math.max(x,p.length)),f=0,d=-32;d<x;++d)p&&(m^=p.charCodeAt((d+32)%p.length)),d===0&&(g=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,d>=0&&(g=g+1640531527|0,c=h[d&127]^=m+g,f=c==0?f+1:0);for(f>=128&&(h[(p&&p.length||0)&127]=-1),f=127,d=512;d>0;--d)m=h[f+34&127],c=h[f=f+1&127],m^=m<<13,c^=c<<17,m^=m>>>15,c^=c>>>12,h[f]=m^c;i.w=g,i.X=h,i.i=f}l(u,a)}function o(a,u){return u.i=a.i,u.w=a.w,u.X=a.X.slice(),u}function s(a,u){a==null&&(a=+new Date);var l=new n(a),i=u&&u.state,p=function(){return(l.next()>>>0)/4294967296};return p.double=function(){do var c=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(c+m)/(1<<21);while(f===0);return f},p.int32=l.next,p.quick=p,i&&(i.X&&o(i,l),p.state=function(){return o(l,{})}),p}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.xor4096=s})(VS,typeof gy=="object"&&gy,typeof define=="function"&&define)});var GS=lt((WS,xy)=>{(function(r,e,t){function n(a){var u=this,l="";u.next=function(){var p=u.b,c=u.c,m=u.d,f=u.a;return p=p<<25^p>>>7^c,c=c-m|0,m=m<<24^m>>>8^f,f=f-p|0,u.b=p=p<<20^p>>>12^c,u.c=c=c-m|0,u.d=m<<16^c>>>16^f,u.a=f-p|0},u.a=0,u.b=0,u.c=-1640531527,u.d=1367130551,a===Math.floor(a)?(u.a=a/4294967296|0,u.b=a|0):l+=a;for(var i=0;i<l.length+20;i++)u.b^=l.charCodeAt(i)|0,u.next()}function o(a,u){return u.a=a.a,u.b=a.b,u.c=a.c,u.d=a.d,u}function s(a,u){var l=new n(a),i=u&&u.state,p=function(){return(l.next()>>>0)/4294967296};return p.double=function(){do var c=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(c+m)/(1<<21);while(f===0);return f},p.int32=l.next,p.quick=p,i&&(typeof i=="object"&&o(i,l),p.state=function(){return o(l,{})}),p}e&&e.exports?e.exports=s:t&&t.amd?t(function(){return s}):this.tychei=s})(WS,typeof xy=="object"&&xy,typeof define=="function"&&define)});var zS=lt(()=>{});var qS=lt((HS,Uc)=>{(function(r,e,t){var n=256,o=6,s=52,a="random",u=t.pow(n,o),l=t.pow(2,s),i=l*2,p=n-1,c;function m(I,T,k){var A=[];T=T==!0?{entropy:!0}:T||{};var D=h(g(T.entropy?[I,v(e)]:I??x(),3),A),F=new f(A),R=function(){for(var O=F.g(o),B=u,G=0;O<l;)O=(O+G)*n,B*=n,G=F.g(1);for(;O>=i;)O/=2,B/=2,G>>>=1;return(O+G)/B};return R.int32=function(){return F.g(4)|0},R.quick=function(){return F.g(4)/4294967296},R.double=R,h(v(F.S),e),(T.pass||k||function(O,B,G,K){return K&&(K.S&&d(K,F),O.state=function(){return d(F,{})}),G?(t[a]=O,B):O})(R,D,"global"in T?T.global:this==t,T.state)}function f(I){var T,k=I.length,A=this,D=0,F=A.i=A.j=0,R=A.S=[];for(k||(I=[k++]);D<n;)R[D]=D++;for(D=0;D<n;D++)R[D]=R[F=p&F+I[D%k]+(T=R[D])],R[F]=T;(A.g=function(O){for(var B,G=0,K=A.i,oe=A.j,ue=A.S;O--;)B=ue[K=p&K+1],G=G*n+ue[p&(ue[K]=ue[oe=p&oe+B])+(ue[oe]=B)];return A.i=K,A.j=oe,G})(n)}function d(I,T){return T.i=I.i,T.j=I.j,T.S=I.S.slice(),T}function g(I,T){var k=[],A=typeof I,D;if(T&&A=="object")for(D in I)try{k.push(g(I[D],T-1))}catch{}return k.length?k:A=="string"?I:I+"\0"}function h(I,T){for(var k=I+"",A,D=0;D<k.length;)T[p&D]=p&(A^=T[p&D]*19)+k.charCodeAt(D++);return v(T)}function x(){try{var I;return c&&(I=c.randomBytes)?I=I(n):(I=new Uint8Array(n),(r.crypto||r.msCrypto).getRandomValues(I)),v(I)}catch{var T=r.navigator,k=T&&T.plugins;return[+new Date,r,k,r.screen,v(e)]}}function v(I){return String.fromCharCode.apply(0,I)}if(h(t.random(),e),typeof Uc=="object"&&Uc.exports){Uc.exports=m;try{c=zS()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):t["seed"+a]=m})(typeof self<"u"?self:HS,[],Math)});var jS=lt((Lue,KS)=>{var j3=DS(),X3=OS(),Y3=MS(),Q3=BS(),Z3=US(),J3=GS(),Us=qS();Us.alea=j3;Us.xor128=X3;Us.xorwow=Y3;Us.xorshift7=Q3;Us.xor4096=Z3;Us.tychei=J3;KS.exports=Us});var yw=lt(()=>{});var bw=lt(()=>{});var KD=lt(()=>{});var jD=lt(()=>{});var XD=lt(()=>{});var YD=lt((Fd,vw)=>{var ww=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),(function(e){e=e||{};function t(){return Re.buffer!=It&&Ct(Re.buffer),Kl}function n(){return Re.buffer!=It&&Ct(Re.buffer),jl}function o(){return Re.buffer!=It&&Ct(Re.buffer),Xl}function s(){return Re.buffer!=It&&Ct(Re.buffer),Yl}function a(){return Re.buffer!=It&&Ct(Re.buffer),Ql}function u(){return Re.buffer!=It&&Ct(Re.buffer),Zl}function l(){return Re.buffer!=It&&Ct(Re.buffer),Jl}var i=typeof e<"u"?e:{},p,c;i.ready=new Promise(function(E,P){p=E,c=P});var m;typeof process<"u"&&process.listeners&&(m={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var f=Object.assign({},i),d=[],g="./this.program",h=(E,P)=>{throw P},x=typeof window=="object",v=typeof importScripts=="function",I=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",T=i.ENVIRONMENT_IS_PTHREAD||!1,k="";function A(E){return i.locateFile?i.locateFile(E,k):k+E}var D,F,R,O;function B(E){if(E instanceof Eo)return;le("exiting due to exception: "+E)}if(I){var G=yw(),K=bw();v?k=K.dirname(k)+"/":k=__dirname+"/",D=(P,z)=>(P=pa(P)?new URL(P):K.normalize(P),G.readFileSync(P,z?void 0:"utf8")),R=P=>{var z=D(P,!0);return z.buffer||(z=new Uint8Array(z)),z},F=(P,z,se)=>{P=pa(P)?new URL(P):K.normalize(P),G.readFile(P,function(fe,ce){fe?se(fe):z(ce.buffer)})},process.argv.length>1&&(g=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),process.on("uncaughtException",function(P){if(!(P instanceof Eo))throw P}),process.on("unhandledRejection",function(P){throw P}),h=(P,z)=>{if(_o())throw process.exitCode=P,z;B(z),process.exit(P)},i.inspect=function(){return"[Emscripten Module object]"};let E;try{E=KD()}catch(P){throw console.error('The "worker_threads" module is not supported in this node.js build - perhaps a newer version is needed?'),P}global.Worker=E.Worker}else(x||v)&&(v?k=self.location.href:typeof document<"u"&&document.currentScript&&(k=document.currentScript.src),typeof r<"u"&&r&&(k=r),k.indexOf("blob:")!==0?k=k.substr(0,k.replace(/[?#].*/,"").lastIndexOf("/")+1):k="",I||(D=E=>{var P=new XMLHttpRequest;return P.open("GET",E,!1),P.send(null),P.responseText},v&&(R=E=>{var P=new XMLHttpRequest;return P.open("GET",E,!1),P.responseType="arraybuffer",P.send(null),new Uint8Array(P.response)}),F=(E,P,z)=>{var se=new XMLHttpRequest;se.open("GET",E,!0),se.responseType="arraybuffer",se.onload=()=>{if(se.status==200||se.status==0&&se.response){P(se.response);return}z()},se.onerror=z,se.send(null)}),O=E=>document.title=E);I&&typeof performance>"u"&&(global.performance=jD().performance);var oe=console.log.bind(console),ue=console.warn.bind(console);I&&(oe=E=>G.writeSync(1,E+`
`),ue=E=>G.writeSync(2,E+`
`));var Ee=i.print||oe,le=i.printErr||ue;Object.assign(i,f),f=null,i.arguments&&(d=i.arguments),i.thisProgram&&(g=i.thisProgram),i.quit&&(h=i.quit);var Ae=4,Xe=Atomics.load,ut=Atomics.store,$t=Atomics.compareExchange,Je;i.wasmBinary&&(Je=i.wasmBinary);var nt=i.noExitRuntime||!0;typeof WebAssembly!="object"&&ko("no native wasm support detected");var Re,yr,ur=!1,tn;function Su(E,P){E||ko(P)}var Iu=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function Bd(E,P,z){P>>>=0;for(var se=P+z,fe=P;E[fe]&&!(fe>=se);)++fe;if(fe-P>16&&E.buffer&&Iu)return Iu.decode(E.buffer instanceof SharedArrayBuffer?E.slice(P,fe):E.subarray(P,fe));for(var ce="";P<fe;){var X=E[P++];if(!(X&128)){ce+=String.fromCharCode(X);continue}var te=E[P++]&63;if((X&224)==192){ce+=String.fromCharCode((X&31)<<6|te);continue}var Ye=E[P++]&63;if((X&240)==224?X=(X&15)<<12|te<<6|Ye:X=(X&7)<<18|te<<12|Ye<<6|E[P++]&63,X<65536)ce+=String.fromCharCode(X);else{var pr=X-65536;ce+=String.fromCharCode(55296|pr>>10,56320|pr&1023)}}return ce}function zl(E,P){return E>>>=0,E?Bd(n(),E,P):""}function Hl(E,P,z,se){if(z>>>=0,!(se>0))return 0;for(var fe=z,ce=z+se-1,X=0;X<E.length;++X){var te=E.charCodeAt(X);if(te>=55296&&te<=57343){var Ye=E.charCodeAt(++X);te=65536+((te&1023)<<10)|Ye&1023}if(te<=127){if(z>=ce)break;P[z++>>>0]=te}else if(te<=2047){if(z+1>=ce)break;P[z++>>>0]=192|te>>6,P[z++>>>0]=128|te&63}else if(te<=65535){if(z+2>=ce)break;P[z++>>>0]=224|te>>12,P[z++>>>0]=128|te>>6&63,P[z++>>>0]=128|te&63}else{if(z+3>=ce)break;P[z++>>>0]=240|te>>18,P[z++>>>0]=128|te>>12&63,P[z++>>>0]=128|te>>6&63,P[z++>>>0]=128|te&63}}return P[z>>>0]=0,z-fe}function ql(E,P,z){return Hl(E,n(),P,z)}var It,Kl,jl,Xl,Vd,Yl,Ql,Zl,Jl;T&&(It=i.buffer);function Ct(E){It=E,i.HEAP8=Kl=new Int8Array(E),i.HEAP16=Xl=new Int16Array(E),i.HEAP32=Yl=new Int32Array(E),i.HEAPU8=jl=new Uint8Array(E),i.HEAPU16=Vd=new Uint16Array(E),i.HEAPU32=Ql=new Uint32Array(E),i.HEAPF32=Zl=new Float32Array(E),i.HEAPF64=Jl=new Float64Array(E)}var ia=i.INITIAL_MEMORY||16777216;if(T)Re=i.wasmMemory,It=i.buffer;else if(i.wasmMemory)Re=i.wasmMemory;else if(Re=new WebAssembly.Memory({initial:ia/65536,maximum:65536,shared:!0}),!(Re.buffer instanceof SharedArrayBuffer))throw le("requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag"),I&&le("(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and/or recent version)"),Error("bad memory");Re&&(It=Re.buffer),ia=It.byteLength,Ct(It);var Nn,ep=[],tp=[],Tn=[],Ud=!1;function _o(){return nt}function ua(){if(i.preRun)for(typeof i.preRun=="function"&&(i.preRun=[i.preRun]);i.preRun.length;)Wd(i.preRun.shift());Nu(ep)}function Nt(){Ud=!0,!T&&Nu(tp)}function rp(){if(!T){if(i.postRun)for(typeof i.postRun=="function"&&(i.postRun=[i.postRun]);i.postRun.length;)Mw(i.postRun.shift());Nu(Tn)}}function Wd(E){ep.unshift(E)}function Gd(E){tp.unshift(E)}function Mw(E){Tn.unshift(E)}var _n=0,la=null,rn=null;function zd(E){_n++,i.monitorRunDependencies&&i.monitorRunDependencies(_n)}function np(E){if(_n--,i.monitorRunDependencies&&i.monitorRunDependencies(_n),_n==0&&(la!==null&&(clearInterval(la),la=null),rn)){var P=rn;rn=null,P()}}function ko(E){i.onAbort&&i.onAbort(E),E="Aborted("+E+")",le(E),ur=!0,tn=1,E+=". Build with -sASSERTIONS for more info.";var P=new WebAssembly.RuntimeError(E);throw c(P),P}var Hd="data:application/octet-stream;base64,";function op(E){return E.startsWith(Hd)}function pa(E){return E.startsWith("file://")}var Tt;Tt="tfjs-backend-wasm-threaded-simd.wasm",op(Tt)||(Tt=A(Tt));function sp(E){try{if(E==Tt&&Je)return new Uint8Array(Je);if(R)return R(E);throw"both async and sync fetching of the wasm failed"}catch(P){ko(P)}}function qd(){if(!Je&&(x||v)){if(typeof fetch=="function"&&!pa(Tt))return fetch(Tt,{credentials:"same-origin"}).then(function(E){if(!E.ok)throw"failed to load wasm binary file at '"+Tt+"'";return E.arrayBuffer()}).catch(function(){return sp(Tt)});if(F)return new Promise(function(E,P){F(Tt,function(z){E(new Uint8Array(z))},P)})}return Promise.resolve().then(function(){return sp(Tt)})}function Kd(){var E={env:yp,wasi_snapshot_preview1:yp};function P(X,te){var Ye=X.exports;if(i.asm=Ye,rh(i.asm._emscripten_tls_init),Nn=i.asm.__indirect_function_table,Gd(i.asm.__wasm_call_ctors),yr=te,!T){var pr=pe.unusedWorkers.length;pe.unusedWorkers.forEach(function(on){pe.loadWasmModuleToWorker(on,function(){--pr||np("wasm-instantiate")})})}}T||zd("wasm-instantiate");function z(X){P(X.instance,X.module)}function se(X){return qd().then(function(te){return WebAssembly.instantiate(te,E)}).then(function(te){return te}).then(X,function(te){le("failed to asynchronously prepare wasm: "+te),ko(te)})}function fe(){return!Je&&typeof WebAssembly.instantiateStreaming=="function"&&!op(Tt)&&!pa(Tt)&&!I&&typeof fetch=="function"?fetch(Tt,{credentials:"same-origin"}).then(function(X){var te=WebAssembly.instantiateStreaming(X,E);return te.then(z,function(Ye){return le("wasm streaming compile failed: "+Ye),le("falling back to ArrayBuffer instantiation"),se(z)})}):se(z)}if(i.instantiateWasm)try{var ce=i.instantiateWasm(E,P);return ce}catch(X){le("Module.instantiateWasm callback failed with error: "+X),c(X)}return fe().catch(c),{}}var Lw,Bw,ap={};function Eo(E){this.name="ExitStatus",this.message="Program terminated with exit("+E+")",this.status=E}function jd(E){var P=pe.pthreads[E];delete pe.pthreads[E],P.terminate(),yx(E),pe.runningWorkers.splice(pe.runningWorkers.indexOf(P),1),P.pthread_ptr=0}function Xd(E){var P=pe.pthreads[E];P.postMessage({cmd:"cancel"})}function Cu(E){var P=pe.pthreads[E];Su(P),pe.returnWorkerToPool(P)}function Yd(E){var P=pe.getNewWorker();if(!P)return 6;pe.runningWorkers.push(P),pe.pthreads[E.pthread_ptr]=P,P.pthread_ptr=E.pthread_ptr;var z={cmd:"run",start_routine:E.startRoutine,arg:E.arg,pthread_ptr:E.pthread_ptr};return P.runPthread=()=>{I&&P.ref(),P.postMessage(z,E.transferList),delete P.runPthread},P.loaded&&P.runPthread(),0}var ip={varargs:void 0,get:function(){ip.varargs+=4;var E=s()[ip.varargs-4>>>2];return E},getStr:function(E){var P=zl(E);return P}};function up(E){if(T)return kn(1,1,E);tn=E,_o()||(pe.terminateAllThreads(),i.onExit&&i.onExit(E),ur=!0),h(E,new Eo(E))}function Qd(E,P){if(tn=E,!P&&T)throw pp(E),"unwind";up(E)}var lp=Qd;function Zd(E){if(E instanceof Eo||E=="unwind")return tn;h(1,E)}var pe={unusedWorkers:[],runningWorkers:[],tlsInitFunctions:[],pthreads:{},init:function(){T?pe.initWorker():pe.initMainThread()},initMainThread:function(){for(var E=8;E--;)pe.allocateUnusedWorker()},initWorker:function(){nt=!1},setExitStatus:function(E){tn=E},terminateAllThreads:function(){for(var E of Object.values(pe.pthreads))pe.returnWorkerToPool(E);for(var E of pe.unusedWorkers)E.terminate();pe.unusedWorkers=[]},returnWorkerToPool:function(E){var P=E.pthread_ptr;delete pe.pthreads[P],pe.unusedWorkers.push(E),pe.runningWorkers.splice(pe.runningWorkers.indexOf(E),1),E.pthread_ptr=0,I&&E.unref(),yx(P)},receiveObjectTransfer:function(E){},threadInitTLS:function(){pe.tlsInitFunctions.forEach(E=>E())},loadWasmModuleToWorker:function(E,P){E.onmessage=ce=>{var X=ce.data,te=X.cmd;if(E.pthread_ptr&&(pe.currentProxiedOperationCallerThread=E.pthread_ptr),X.targetThread&&X.targetThread!=Cp()){var Ye=pe.pthreads[X.targetThread];Ye?Ye.postMessage(X,X.transferList):le('Internal error! Worker sent a message "'+te+'" to target pthread '+X.targetThread+", but that thread no longer exists!"),pe.currentProxiedOperationCallerThread=void 0;return}te==="processProxyingQueue"?Tu(X.queue):te==="spawnThread"?Yd(X):te==="cleanupThread"?Cu(X.thread):te==="killThread"?jd(X.thread):te==="cancelThread"?Xd(X.thread):te==="loaded"?(E.loaded=!0,I&&E.unref(),P&&P(E),E.runPthread&&E.runPthread()):te==="print"?Ee("Thread "+X.threadId+": "+X.text):te==="printErr"?le("Thread "+X.threadId+": "+X.text):te==="alert"?alert("Thread "+X.threadId+": "+X.text):X.target==="setimmediate"?E.postMessage(X):te==="callHandler"?i[X.handler](...X.args):te&&le("worker sent an unknown command "+te),pe.currentProxiedOperationCallerThread=void 0},E.onerror=ce=>{var X="worker sent an error!";throw le(X+" "+ce.filename+":"+ce.lineno+": "+ce.message),ce},I&&(E.on("message",function(ce){E.onmessage({data:ce})}),E.on("error",function(ce){E.onerror(ce)}),E.on("detachedExit",function(){}));var z=[],se=["onExit","onAbort","print","printErr"];for(var fe of se)i.hasOwnProperty(fe)&&z.push(fe);E.postMessage({cmd:"load",handlers:z,urlOrBlob:i.mainScriptUrlOrBlob||r,wasmMemory:Re,wasmModule:yr})},allocateUnusedWorker:function(){var E,P=A("tfjs-backend-wasm-threaded-simd.worker.js");E=new Worker(P),pe.unusedWorkers.push(E)},getNewWorker:function(){return pe.unusedWorkers.length==0&&(pe.allocateUnusedWorker(),pe.loadWasmModuleToWorker(pe.unusedWorkers[0])),pe.unusedWorkers.pop()}};i.PThread=pe;function Nu(E){for(;E.length>0;)E.shift()(i)}function Jd(){var E=Cp(),P=s()[E+52>>>2],z=s()[E+56>>>2],se=P-z;Hw(P,se),Np(P)}i.establishStackSpace=Jd;function pp(E){if(T)return kn(2,0,E);try{lp(E)}catch(P){Zd(P)}}var ca=[];function eh(E){var P=ca[E];return P||(E>=ca.length&&(ca.length=E+1),ca[E]=P=Nn.get(E)),P}function th(E,P){var z=eh(E)(P);_o()?pe.setExitStatus(z):zw(z)}i.invokeEntryPoint=th;function rh(E){pe.tlsInitFunctions.push(E)}function nh(E){Uw(E,!v,1,!x),pe.threadInitTLS()}function oh(E){T?postMessage({cmd:"cleanupThread",thread:E}):Cu(E)}function cp(E,P,z,se){return T?kn(3,1,E,P,z,se):mp(E,P,z,se)}function mp(E,P,z,se){if(typeof SharedArrayBuffer>"u")return le("Current environment does not support SharedArrayBuffer, pthreads are not available!"),6;var fe=[],ce=0;if(T&&(fe.length===0||ce))return cp(E,P,z,se);if(ce)return ce;var X={startRoutine:z,pthread_ptr:E,arg:se,transferList:fe};return T?(X.cmd="spawnThread",postMessage(X,fe),0):Yd(X)}function sh(){return 65536}var ah=!0;function ih(){return ah}function Tu(E){Atomics.store(s(),E>>2,1),Cp()&&Gw(E),Atomics.compareExchange(s(),E>>2,1,0)}i.executeNotifiedProxyingQueue=Tu;function uh(E,P,z,se){if(E==P)setTimeout(()=>Tu(se));else if(T)postMessage({targetThread:E,cmd:"processProxyingQueue",queue:se});else{var fe=pe.pthreads[E];if(!fe)return;fe.postMessage({cmd:"processProxyingQueue",queue:se})}return 1}function lh(E,P,z){return-1}function ph(){ko("")}function $o(E){$o.shown||($o.shown={}),$o.shown[E]||($o.shown[E]=1,I&&(E="warning: "+E),le(E))}function ch(){I||v||$o("Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread")}function mh(){return Date.now()}function fp(){return 4294901760}function fh(){return fp()}var _u;I?_u=()=>{var E=process.hrtime();return E[0]*1e3+E[1]/1e6}:_u=()=>performance.timeOrigin+performance.now();function dh(E,P,z){n().copyWithin(E>>>0,P>>>0,P+z>>>0)}function hh(){return I?XD().cpus().length:navigator.hardwareConcurrency}function gh(E){var P=bx(),z=E();return Np(P),z}function kn(E,P){var z=arguments.length-2,se=arguments;return gh(()=>{for(var fe=z,ce=Tp(fe*8),X=ce>>3,te=0;te<z;te++){var Ye=se[2+te];l()[X+te>>>0]=Ye}return Ww(E,fe,ce,P)})}var ku=[];function xh(E,P,z){ku.length=P;for(var se=z>>3,fe=0;fe<P;fe++)ku[fe]=l()[se+fe>>>0];var ce=E<0,X=ce?ap[-E-1]:Th[E];return X.apply(null,ku)}function yh(E){try{return Re.grow(E-It.byteLength+65535>>>16),Ct(Re.buffer),1}catch{}}function bh(E){var P=n().length;if(E=E>>>0,E<=P)return!1;var z=fp();if(E>z)return!1;let se=(Ye,pr)=>Ye+(pr-Ye%pr)%pr;for(var fe=1;fe<=4;fe*=2){var ce=P*(1+.2/fe);ce=Math.min(ce,E+100663296);var X=Math.min(z,se(Math.max(E,ce),65536)),te=yh(X);if(te)return!0}return!1}function wh(){throw"unwind"}function dp(E){return T?kn(4,1,E):52}function hp(E,P,z,se,fe){return T?kn(5,1,E,P,z,se,fe):70}var vh=[null,[],[]];function Sh(E,P){var z=vh[E];P===0||P===10?((E===1?Ee:le)(Bd(z,0)),z.length=0):z.push(P)}function gp(E,P,z,se){if(T)return kn(6,1,E,P,z,se);for(var fe=0,ce=0;ce<z;ce++){var X=a()[P>>>2],te=a()[P+4>>>2];P+=8;for(var Ye=0;Ye<te;Ye++)Sh(E,n()[X+Ye>>>0]);fe+=te}return a()[se>>>2]=fe,0}function xp(E){var P=i["_"+E];return P}function Ih(E,P){t().set(E,P>>>0)}function Ch(E,P,z,se,fe){var ce={string:Yt=>{var ha=0;if(Yt!=null&&Yt!==0){var jw=(Yt.length<<2)+1;ha=Tp(jw),ql(Yt,ha,jw)}return ha},array:Yt=>{var ha=Tp(Yt.length);return Ih(Yt,ha),ha}};function X(Yt){return P==="string"?zl(Yt):P==="boolean"?!!Yt:Yt}var te=xp(E),Ye=[],pr=0;if(se)for(var on=0;on<se.length;on++){var Kw=ce[z[on]];Kw?(pr===0&&(pr=bx()),Ye[on]=Kw(se[on])):Ye[on]=se[on]}var wx=te.apply(null,Ye);function KF(Yt){return pr!==0&&Np(pr),X(Yt)}return wx=KF(wx),wx}function Nh(E,P,z,se){z=z||[];var fe=z.every(X=>X==="number"||X==="boolean"),ce=P!=="string";return ce&&fe&&!se?xp(E):function(){return Ch(E,P,z,arguments,se)}}pe.init();var Th=[null,up,pp,cp,dp,hp,gp],yp={__emscripten_init_main_thread_js:nh,__emscripten_thread_cleanup:oh,__pthread_create_js:mp,_emscripten_default_pthread_stack_size:sh,_emscripten_get_now_is_monotonic:ih,_emscripten_notify_task_queue:uh,_emscripten_set_offscreencanvas_size:lh,abort:ph,emscripten_check_blocking_allowed:ch,emscripten_date_now:mh,emscripten_get_heap_max:fh,emscripten_get_now:_u,emscripten_memcpy_big:dh,emscripten_num_logical_cores:hh,emscripten_receive_on_main_thread_js:xh,emscripten_resize_heap:bh,emscripten_unwind_to_js_event_loop:wh,exit:lp,fd_close:dp,fd_seek:hp,fd_write:gp,memory:Re||i.wasmMemory},Vw=Kd(),_h=i.___wasm_call_ctors=function(){return(_h=i.___wasm_call_ctors=i.asm.__wasm_call_ctors).apply(null,arguments)},kh=i._init=function(){return(kh=i._init=i.asm.init).apply(null,arguments)},Eh=i._init_with_threads_count=function(){return(Eh=i._init_with_threads_count=i.asm.init_with_threads_count).apply(null,arguments)},$h=i._get_threads_count=function(){return($h=i._get_threads_count=i.asm.get_threads_count).apply(null,arguments)},Ah=i._register_tensor=function(){return(Ah=i._register_tensor=i.asm.register_tensor).apply(null,arguments)},Rh=i._dispose_data=function(){return(Rh=i._dispose_data=i.asm.dispose_data).apply(null,arguments)},Dh=i._dispose=function(){return(Dh=i._dispose=i.asm.dispose).apply(null,arguments)},Fh=i._Abs=function(){return(Fh=i._Abs=i.asm.Abs).apply(null,arguments)},Oh=i._Acos=function(){return(Oh=i._Acos=i.asm.Acos).apply(null,arguments)},Ph=i._Acosh=function(){return(Ph=i._Acosh=i.asm.Acosh).apply(null,arguments)},Mh=i._Add=function(){return(Mh=i._Add=i.asm.Add).apply(null,arguments)},Lh=i._AddN=function(){return(Lh=i._AddN=i.asm.AddN).apply(null,arguments)},Bh=i._All=function(){return(Bh=i._All=i.asm.All).apply(null,arguments)},Vh=i._Any=function(){return(Vh=i._Any=i.asm.Any).apply(null,arguments)},Uh=i._ArgMax=function(){return(Uh=i._ArgMax=i.asm.ArgMax).apply(null,arguments)},Wh=i._ArgMin=function(){return(Wh=i._ArgMin=i.asm.ArgMin).apply(null,arguments)},Gh=i._Asin=function(){return(Gh=i._Asin=i.asm.Asin).apply(null,arguments)},zh=i._Asinh=function(){return(zh=i._Asinh=i.asm.Asinh).apply(null,arguments)},Hh=i._Atan=function(){return(Hh=i._Atan=i.asm.Atan).apply(null,arguments)},qh=i._Atan2=function(){return(qh=i._Atan2=i.asm.Atan2).apply(null,arguments)},Kh=i._Atanh=function(){return(Kh=i._Atanh=i.asm.Atanh).apply(null,arguments)},jh=i._AvgPool=function(){return(jh=i._AvgPool=i.asm.AvgPool).apply(null,arguments)},Xh=i._AvgPool3D=function(){return(Xh=i._AvgPool3D=i.asm.AvgPool3D).apply(null,arguments)},Yh=i._AvgPool3DGrad=function(){return(Yh=i._AvgPool3DGrad=i.asm.AvgPool3DGrad).apply(null,arguments)},Qh=i._AvgPoolGrad=function(){return(Qh=i._AvgPoolGrad=i.asm.AvgPoolGrad).apply(null,arguments)},Zh=i._BatchMatMul=function(){return(Zh=i._BatchMatMul=i.asm.BatchMatMul).apply(null,arguments)},Jh=i._Bincount=function(){return(Jh=i._Bincount=i.asm.Bincount).apply(null,arguments)},eg=i._BitwiseAnd=function(){return(eg=i._BitwiseAnd=i.asm.BitwiseAnd).apply(null,arguments)},tg=i._Ceil=function(){return(tg=i._Ceil=i.asm.Ceil).apply(null,arguments)},rg=i._ClipByValue=function(){return(rg=i._ClipByValue=i.asm.ClipByValue).apply(null,arguments)},ng=i._Conv2D=function(){return(ng=i._Conv2D=i.asm.Conv2D).apply(null,arguments)},og=i._Conv2DBackpropInput=function(){return(og=i._Conv2DBackpropInput=i.asm.Conv2DBackpropInput).apply(null,arguments)},sg=i._Conv3D=function(){return(sg=i._Conv3D=i.asm.Conv3D).apply(null,arguments)},ag=i._Conv3DBackpropFilterV2=function(){return(ag=i._Conv3DBackpropFilterV2=i.asm.Conv3DBackpropFilterV2).apply(null,arguments)},ig=i._Conv3DBackpropInputV2=function(){return(ig=i._Conv3DBackpropInputV2=i.asm.Conv3DBackpropInputV2).apply(null,arguments)},ug=i._Cos=function(){return(ug=i._Cos=i.asm.Cos).apply(null,arguments)},lg=i._Cosh=function(){return(lg=i._Cosh=i.asm.Cosh).apply(null,arguments)},pg=i._CropAndResize=function(){return(pg=i._CropAndResize=i.asm.CropAndResize).apply(null,arguments)},cg=i._Cumprod=function(){return(cg=i._Cumprod=i.asm.Cumprod).apply(null,arguments)},mg=i._Cumsum=function(){return(mg=i._Cumsum=i.asm.Cumsum).apply(null,arguments)},fg=i._DenseBincount=function(){return(fg=i._DenseBincount=i.asm.DenseBincount).apply(null,arguments)},dg=i._DepthToSpace=function(){return(dg=i._DepthToSpace=i.asm.DepthToSpace).apply(null,arguments)},hg=i._DepthwiseConv2dNative=function(){return(hg=i._DepthwiseConv2dNative=i.asm.DepthwiseConv2dNative).apply(null,arguments)},gg=i._Diag=function(){return(gg=i._Diag=i.asm.Diag).apply(null,arguments)},xg=i._Dilation2D=function(){return(xg=i._Dilation2D=i.asm.Dilation2D).apply(null,arguments)},yg=i._Dilation2DBackpropFilter=function(){return(yg=i._Dilation2DBackpropFilter=i.asm.Dilation2DBackpropFilter).apply(null,arguments)},bg=i._Dilation2DBackpropInput=function(){return(bg=i._Dilation2DBackpropInput=i.asm.Dilation2DBackpropInput).apply(null,arguments)},wg=i._Elu=function(){return(wg=i._Elu=i.asm.Elu).apply(null,arguments)},vg=i._EluGrad=function(){return(vg=i._EluGrad=i.asm.EluGrad).apply(null,arguments)},Sg=i._Equal=function(){return(Sg=i._Equal=i.asm.Equal).apply(null,arguments)},Ig=i._Erf=function(){return(Ig=i._Erf=i.asm.Erf).apply(null,arguments)},Cg=i._Exp=function(){return(Cg=i._Exp=i.asm.Exp).apply(null,arguments)},Ng=i._Expm1=function(){return(Ng=i._Expm1=i.asm.Expm1).apply(null,arguments)},Tg=i._FlipLeftRight=function(){return(Tg=i._FlipLeftRight=i.asm.FlipLeftRight).apply(null,arguments)},_g=i._Floor=function(){return(_g=i._Floor=i.asm.Floor).apply(null,arguments)},kg=i._FloorDiv=function(){return(kg=i._FloorDiv=i.asm.FloorDiv).apply(null,arguments)},Eg=i._FusedBatchNorm=function(){return(Eg=i._FusedBatchNorm=i.asm.FusedBatchNorm).apply(null,arguments)},$g=i._FusedConv2D=function(){return($g=i._FusedConv2D=i.asm.FusedConv2D).apply(null,arguments)},Ag=i._FusedDepthwiseConv2D=function(){return(Ag=i._FusedDepthwiseConv2D=i.asm.FusedDepthwiseConv2D).apply(null,arguments)},Rg=i._Gather=function(){return(Rg=i._Gather=i.asm.Gather).apply(null,arguments)},Dg=i._GatherNd=function(){return(Dg=i._GatherNd=i.asm.GatherNd).apply(null,arguments)},Fg=i._Greater=function(){return(Fg=i._Greater=i.asm.Greater).apply(null,arguments)},Og=i._GreaterEqual=function(){return(Og=i._GreaterEqual=i.asm.GreaterEqual).apply(null,arguments)},Pg=i._IsFinite=function(){return(Pg=i._IsFinite=i.asm.IsFinite).apply(null,arguments)},Mg=i._IsInf=function(){return(Mg=i._IsInf=i.asm.IsInf).apply(null,arguments)},Lg=i._IsNan=function(){return(Lg=i._IsNan=i.asm.IsNan).apply(null,arguments)},Bg=i._LRN=function(){return(Bg=i._LRN=i.asm.LRN).apply(null,arguments)},Vg=i._LRNGrad=function(){return(Vg=i._LRNGrad=i.asm.LRNGrad).apply(null,arguments)},Ug=i._LeakyRelu=function(){return(Ug=i._LeakyRelu=i.asm.LeakyRelu).apply(null,arguments)},Wg=i._Less=function(){return(Wg=i._Less=i.asm.Less).apply(null,arguments)},Gg=i._LessEqual=function(){return(Gg=i._LessEqual=i.asm.LessEqual).apply(null,arguments)},zg=i._LinSpace=function(){return(zg=i._LinSpace=i.asm.LinSpace).apply(null,arguments)},Hg=i._Log=function(){return(Hg=i._Log=i.asm.Log).apply(null,arguments)},qg=i._Log1p=function(){return(qg=i._Log1p=i.asm.Log1p).apply(null,arguments)},Kg=i._LogicalAnd=function(){return(Kg=i._LogicalAnd=i.asm.LogicalAnd).apply(null,arguments)},jg=i._LogicalNot=function(){return(jg=i._LogicalNot=i.asm.LogicalNot).apply(null,arguments)},Xg=i._LogicalOr=function(){return(Xg=i._LogicalOr=i.asm.LogicalOr).apply(null,arguments)},Yg=i._LogicalXor=function(){return(Yg=i._LogicalXor=i.asm.LogicalXor).apply(null,arguments)},Qg=i._Max=function(){return(Qg=i._Max=i.asm.Max).apply(null,arguments)},Zg=i._MaxPool=function(){return(Zg=i._MaxPool=i.asm.MaxPool).apply(null,arguments)},Jg=i._MaxPool3D=function(){return(Jg=i._MaxPool3D=i.asm.MaxPool3D).apply(null,arguments)},ex=i._MaxPool3DGrad=function(){return(ex=i._MaxPool3DGrad=i.asm.MaxPool3DGrad).apply(null,arguments)},tx=i._MaxPoolGrad=function(){return(tx=i._MaxPoolGrad=i.asm.MaxPoolGrad).apply(null,arguments)},rx=i._MaxPoolWithArgmax=function(){return(rx=i._MaxPoolWithArgmax=i.asm.MaxPoolWithArgmax).apply(null,arguments)},nx=i._Maximum=function(){return(nx=i._Maximum=i.asm.Maximum).apply(null,arguments)},ox=i._Mean=function(){return(ox=i._Mean=i.asm.Mean).apply(null,arguments)},sx=i._Min=function(){return(sx=i._Min=i.asm.Min).apply(null,arguments)},ax=i._Minimum=function(){return(ax=i._Minimum=i.asm.Minimum).apply(null,arguments)},ix=i._MirrorPad=function(){return(ix=i._MirrorPad=i.asm.MirrorPad).apply(null,arguments)},ux=i._Mod=function(){return(ux=i._Mod=i.asm.Mod).apply(null,arguments)},lx=i._Multinomial=function(){return(lx=i._Multinomial=i.asm.Multinomial).apply(null,arguments)},px=i._Multiply=function(){return(px=i._Multiply=i.asm.Multiply).apply(null,arguments)},cx=i._Neg=function(){return(cx=i._Neg=i.asm.Neg).apply(null,arguments)},mx=i._NonMaxSuppressionV3=function(){return(mx=i._NonMaxSuppressionV3=i.asm.NonMaxSuppressionV3).apply(null,arguments)},fx=i._NonMaxSuppressionV4=function(){return(fx=i._NonMaxSuppressionV4=i.asm.NonMaxSuppressionV4).apply(null,arguments)},bp=i._NonMaxSuppressionV5=function(){return(bp=i._NonMaxSuppressionV5=i.asm.NonMaxSuppressionV5).apply(null,arguments)},wp=i._NotEqual=function(){return(wp=i._NotEqual=i.asm.NotEqual).apply(null,arguments)},Eu=i._OneHot=function(){return(Eu=i._OneHot=i.asm.OneHot).apply(null,arguments)},dx=i._PadV2=function(){return(dx=i._PadV2=i.asm.PadV2).apply(null,arguments)},hx=i._Pow=function(){return(hx=i._Pow=i.asm.Pow).apply(null,arguments)},ma=i._Prelu=function(){return(ma=i._Prelu=i.asm.Prelu).apply(null,arguments)},vp=i._Prod=function(){return(vp=i._Prod=i.asm.Prod).apply(null,arguments)},fa=i._RealDiv=function(){return(fa=i._RealDiv=i.asm.RealDiv).apply(null,arguments)},da=i._Reciprocal=function(){return(da=i._Reciprocal=i.asm.Reciprocal).apply(null,arguments)},gx=i._Relu=function(){return(gx=i._Relu=i.asm.Relu).apply(null,arguments)},L=i._Relu6=function(){return(L=i._Relu6=i.asm.Relu6).apply(null,arguments)},W=i._ResizeBilinear=function(){return(W=i._ResizeBilinear=i.asm.ResizeBilinear).apply(null,arguments)},ne=i._ResizeBilinearGrad=function(){return(ne=i._ResizeBilinearGrad=i.asm.ResizeBilinearGrad).apply(null,arguments)},_e=i._ResizeNearestNeighbor=function(){return(_e=i._ResizeNearestNeighbor=i.asm.ResizeNearestNeighbor).apply(null,arguments)},ze=i._ResizeNearestNeighborGrad=function(){return(ze=i._ResizeNearestNeighborGrad=i.asm.ResizeNearestNeighborGrad).apply(null,arguments)},He=i._Reverse=function(){return(He=i._Reverse=i.asm.Reverse).apply(null,arguments)},ve=i._RotateWithOffset=function(){return(ve=i._RotateWithOffset=i.asm.RotateWithOffset).apply(null,arguments)},be=i._Round=function(){return(be=i._Round=i.asm.Round).apply(null,arguments)},at=i._Rsqrt=function(){return(at=i._Rsqrt=i.asm.Rsqrt).apply(null,arguments)},lr=i._ScatterNd=function(){return(lr=i._ScatterNd=i.asm.ScatterNd).apply(null,arguments)},nn=i._SearchSorted=function(){return(nn=i._SearchSorted=i.asm.SearchSorted).apply(null,arguments)},Sp=i._SelectV2=function(){return(Sp=i._SelectV2=i.asm.SelectV2).apply(null,arguments)},$u=i._Selu=function(){return($u=i._Selu=i.asm.Selu).apply(null,arguments)},xx=i._Sigmoid=function(){return(xx=i._Sigmoid=i.asm.Sigmoid).apply(null,arguments)},At=i._Sign=function(){return(At=i._Sign=i.asm.Sign).apply(null,arguments)},En=i._Sin=function(){return(En=i._Sin=i.asm.Sin).apply(null,arguments)},Ip=i._Sinh=function(){return(Ip=i._Sinh=i.asm.Sinh).apply(null,arguments)},hF=i._Softmax=function(){return(hF=i._Softmax=i.asm.Softmax).apply(null,arguments)},gF=i._Softplus=function(){return(gF=i._Softplus=i.asm.Softplus).apply(null,arguments)},xF=i._SparseFillEmptyRows=function(){return(xF=i._SparseFillEmptyRows=i.asm.SparseFillEmptyRows).apply(null,arguments)},yF=i._SparseReshape=function(){return(yF=i._SparseReshape=i.asm.SparseReshape).apply(null,arguments)},bF=i._SparseSegmentReduction=function(){return(bF=i._SparseSegmentReduction=i.asm.SparseSegmentReduction).apply(null,arguments)},wF=i._SparseToDense=function(){return(wF=i._SparseToDense=i.asm.SparseToDense).apply(null,arguments)},vF=i._Sqrt=function(){return(vF=i._Sqrt=i.asm.Sqrt).apply(null,arguments)},SF=i._Square=function(){return(SF=i._Square=i.asm.Square).apply(null,arguments)},IF=i._SquaredDifference=function(){return(IF=i._SquaredDifference=i.asm.SquaredDifference).apply(null,arguments)},CF=i._Step=function(){return(CF=i._Step=i.asm.Step).apply(null,arguments)},NF=i._StridedSlice=function(){return(NF=i._StridedSlice=i.asm.StridedSlice).apply(null,arguments)},TF=i._Sub=function(){return(TF=i._Sub=i.asm.Sub).apply(null,arguments)},_F=i._Sum=function(){return(_F=i._Sum=i.asm.Sum).apply(null,arguments)},kF=i._Tan=function(){return(kF=i._Tan=i.asm.Tan).apply(null,arguments)},EF=i._Tanh=function(){return(EF=i._Tanh=i.asm.Tanh).apply(null,arguments)},$F=i._TensorScatterUpdate=function(){return($F=i._TensorScatterUpdate=i.asm.TensorScatterUpdate).apply(null,arguments)},AF=i._Tile=function(){return(AF=i._Tile=i.asm.Tile).apply(null,arguments)},RF=i._TopK=function(){return(RF=i._TopK=i.asm.TopK).apply(null,arguments)},DF=i._Transform=function(){return(DF=i._Transform=i.asm.Transform).apply(null,arguments)},FF=i._Transpose=function(){return(FF=i._Transpose=i.asm.Transpose).apply(null,arguments)},OF=i.__FusedMatMul=function(){return(OF=i.__FusedMatMul=i.asm._FusedMatMul).apply(null,arguments)},PF=i._malloc=function(){return(PF=i._malloc=i.asm.malloc).apply(null,arguments)},MF=i._free=function(){return(MF=i._free=i.asm.free).apply(null,arguments)},LF=i.__emscripten_tls_init=function(){return(LF=i.__emscripten_tls_init=i.asm._emscripten_tls_init).apply(null,arguments)},Cp=i._pthread_self=function(){return(Cp=i._pthread_self=i.asm.pthread_self).apply(null,arguments)},BF=i.___errno_location=function(){return(BF=i.___errno_location=i.asm.__errno_location).apply(null,arguments)},Uw=i.__emscripten_thread_init=function(){return(Uw=i.__emscripten_thread_init=i.asm._emscripten_thread_init).apply(null,arguments)},VF=i.__emscripten_thread_crashed=function(){return(VF=i.__emscripten_thread_crashed=i.asm._emscripten_thread_crashed).apply(null,arguments)},UF=i._emscripten_main_thread_process_queued_calls=function(){return(UF=i._emscripten_main_thread_process_queued_calls=i.asm.emscripten_main_thread_process_queued_calls).apply(null,arguments)},WF=i._emscripten_main_browser_thread_id=function(){return(WF=i._emscripten_main_browser_thread_id=i.asm.emscripten_main_browser_thread_id).apply(null,arguments)},Ww=i._emscripten_run_in_main_runtime_thread_js=function(){return(Ww=i._emscripten_run_in_main_runtime_thread_js=i.asm.emscripten_run_in_main_runtime_thread_js).apply(null,arguments)},GF=i._emscripten_dispatch_to_thread_=function(){return(GF=i._emscripten_dispatch_to_thread_=i.asm.emscripten_dispatch_to_thread_).apply(null,arguments)},Gw=i.__emscripten_proxy_execute_task_queue=function(){return(Gw=i.__emscripten_proxy_execute_task_queue=i.asm._emscripten_proxy_execute_task_queue).apply(null,arguments)},yx=i.__emscripten_thread_free_data=function(){return(yx=i.__emscripten_thread_free_data=i.asm._emscripten_thread_free_data).apply(null,arguments)},zw=i.__emscripten_thread_exit=function(){return(zw=i.__emscripten_thread_exit=i.asm._emscripten_thread_exit).apply(null,arguments)},Hw=i._emscripten_stack_set_limits=function(){return(Hw=i._emscripten_stack_set_limits=i.asm.emscripten_stack_set_limits).apply(null,arguments)},bx=i.stackSave=function(){return(bx=i.stackSave=i.asm.stackSave).apply(null,arguments)},Np=i.stackRestore=function(){return(Np=i.stackRestore=i.asm.stackRestore).apply(null,arguments)},Tp=i.stackAlloc=function(){return(Tp=i.stackAlloc=i.asm.stackAlloc).apply(null,arguments)},zF=i.dynCall_iijjiiii=function(){return(zF=i.dynCall_iijjiiii=i.asm.dynCall_iijjiiii).apply(null,arguments)},HF=i.dynCall_jiji=function(){return(HF=i.dynCall_jiji=i.asm.dynCall_jiji).apply(null,arguments)};i.keepRuntimeAlive=_o,i.wasmMemory=Re,i.cwrap=Nh,i.ExitStatus=Eo,i.PThread=pe;var _p;rn=function E(){_p||qw(),_p||(rn=E)};function qw(E){if(E=E||d,_n>0)return;if(T){p(i),Nt(),startWorker(i);return}if(ua(),_n>0)return;function P(){_p||(_p=!0,i.calledRun=!0,!ur&&(Nt(),p(i),i.onRuntimeInitialized&&i.onRuntimeInitialized(),rp()))}i.setStatus?(i.setStatus("Running..."),setTimeout(function(){setTimeout(function(){i.setStatus("")},1),P()},1)):P()}if(i.preInit)for(typeof i.preInit=="function"&&(i.preInit=[i.preInit]);i.preInit.length>0;)i.preInit.pop()();qw();var kp;m&&(kp={uncaughtException:process.listeners("uncaughtException").filter(function(E){return!m.uncaughtException.indexOf(E)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(E){return!m.unhandledRejection.indexOf(E)>-1})});var Ep;if(typeof WasmBackendModule<"u")Ep=WasmBackendModule;else if(typeof e<"u")Ep=e;else throw new Error("Could not find wasm module in post.js");if(kp){var qF=Ep._dispose;Ep._dispose=function(){qF(),kp.uncaughtException.forEach(function(E){process.removeListener("uncaughtException",E)}),kp.unhandledRejection.forEach(function(E){process.removeListener("unhandledRejection",E)})}}return e.ready})})();typeof Fd=="object"&&typeof vw=="object"?vw.exports=ww:typeof define=="function"&&define.amd?define([],function(){return ww}):typeof Fd=="object"&&(Fd.WasmBackendModuleThreadedSimd=ww)});var ZD=lt((Yot,QD)=>{QD.exports.wasmWorkerContents=`"use strict";var Module={};var ENVIRONMENT_IS_NODE=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";if(ENVIRONMENT_IS_NODE){var nodeWorkerThreads=require("worker_threads");var parentPort=nodeWorkerThreads.parentPort;parentPort.on("message",data=>onmessage({data:data}));var fs=require("fs");Object.assign(global,{self:global,require:require,Module:Module,location:{href:__filename},Worker:nodeWorkerThreads.Worker,importScripts:function(f){(0,eval)(fs.readFileSync(f,"utf8")+"//# sourceURL="+f)},postMessage:function(msg){parentPort.postMessage(msg)},performance:global.performance||{now:function(){return Date.now()}}})}var initializedJS=false;var pendingNotifiedProxyingQueues=[];function threadPrintErr(){var text=Array.prototype.slice.call(arguments).join(" ");if(ENVIRONMENT_IS_NODE){fs.writeSync(2,text+"
");return}console.error(text)}function threadAlert(){var text=Array.prototype.slice.call(arguments).join(" ");postMessage({cmd:"alert",text:text,threadId:Module["_pthread_self"]()})}var err=threadPrintErr;self.alert=threadAlert;Module["instantiateWasm"]=(info,receiveInstance)=>{var instance=new WebAssembly.Instance(Module["wasmModule"],info);receiveInstance(instance);Module["wasmModule"]=null;return instance.exports};self.onunhandledrejection=e=>{throw e.reason??e};self.startWorker=instance=>{Module=instance;postMessage({"cmd":"loaded"})};self.onmessage=e=>{try{if(e.data.cmd==="load"){Module["wasmModule"]=e.data.wasmModule;for(const handler of e.data.handlers){Module[handler]=function(){postMessage({cmd:"callHandler",handler:handler,args:[...arguments]})}}Module["wasmMemory"]=e.data.wasmMemory;Module["buffer"]=Module["wasmMemory"].buffer;Module["ENVIRONMENT_IS_PTHREAD"]=true;if(typeof e.data.urlOrBlob=="string"){importScripts(e.data.urlOrBlob)}else{var objectUrl=URL.createObjectURL(e.data.urlOrBlob);importScripts(objectUrl);URL.revokeObjectURL(objectUrl)}WasmBackendModuleThreadedSimd(Module)}else if(e.data.cmd==="run"){Module["__emscripten_thread_init"](e.data.pthread_ptr,0,0,1);Module["establishStackSpace"]();Module["PThread"].receiveObjectTransfer(e.data);Module["PThread"].threadInitTLS();if(!initializedJS){pendingNotifiedProxyingQueues.forEach(queue=>{Module["executeNotifiedProxyingQueue"](queue)});pendingNotifiedProxyingQueues=[];initializedJS=true}try{Module["invokeEntryPoint"](e.data.start_routine,e.data.arg)}catch(ex){if(ex!="unwind"){if(ex instanceof Module["ExitStatus"]){if(Module["keepRuntimeAlive"]()){}else{Module["__emscripten_thread_exit"](ex.status)}}else{throw ex}}}}else if(e.data.cmd==="cancel"){if(Module["_pthread_self"]()){Module["__emscripten_thread_exit"](-1)}}else if(e.data.target==="setimmediate"){}else if(e.data.cmd==="processProxyingQueue"){if(initializedJS){Module["executeNotifiedProxyingQueue"](e.data.queue)}else{pendingNotifiedProxyingQueues.push(e.data.queue)}}else if(e.data.cmd){err("worker.js received unknown command "+e.data.cmd);err(e.data)}}catch(ex){if(Module["__emscripten_thread_crashed"]){Module["__emscripten_thread_crashed"]()}throw ex}};`});var JD=lt((Od,Iw)=>{var Sw=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),(function(e){e=e||{};var t=typeof e<"u"?e:{},n,o;t.ready=new Promise(function(L,W){n=L,o=W});var s;typeof process<"u"&&process.listeners&&(s={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var a=Object.assign({},t),u=[],l="./this.program",i=(L,W)=>{throw W},p=typeof window=="object",c=typeof importScripts=="function",m=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",f="";function d(L){return t.locateFile?t.locateFile(L,f):f+L}var g,h,x,v;function I(L){if(L instanceof la)return;D("exiting due to exception: "+L)}if(m){var T=yw(),k=bw();c?f=k.dirname(f)+"/":f=__dirname+"/",g=(L,W)=>(L=ua(L)?new URL(L):k.normalize(L),T.readFileSync(L,W?void 0:"utf8")),x=L=>{var W=g(L,!0);return W.buffer||(W=new Uint8Array(W)),W},h=(L,W,ne)=>{L=ua(L)?new URL(L):k.normalize(L),T.readFile(L,function(_e,ze){_e?ne(_e):W(ze.buffer)})},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),process.on("uncaughtException",function(L){if(!(L instanceof la))throw L}),process.on("unhandledRejection",function(L){throw L}),i=(L,W)=>{if(jl())throw process.exitCode=L,W;I(W),process.exit(L)},t.inspect=function(){return"[Emscripten Module object]"}}else(p||c)&&(c?f=self.location.href:typeof document<"u"&&document.currentScript&&(f=document.currentScript.src),r&&(f=r),f.indexOf("blob:")!==0?f=f.substr(0,f.replace(/[?#].*/,"").lastIndexOf("/")+1):f="",g=L=>{var W=new XMLHttpRequest;return W.open("GET",L,!1),W.send(null),W.responseText},c&&(x=L=>{var W=new XMLHttpRequest;return W.open("GET",L,!1),W.responseType="arraybuffer",W.send(null),new Uint8Array(W.response)}),h=(L,W,ne)=>{var _e=new XMLHttpRequest;_e.open("GET",L,!0),_e.responseType="arraybuffer",_e.onload=()=>{if(_e.status==200||_e.status==0&&_e.response){W(_e.response);return}ne()},_e.onerror=ne,_e.send(null)},v=L=>document.title=L);var A=t.print||console.log.bind(console),D=t.printErr||console.warn.bind(console);Object.assign(t,a),a=null,t.arguments&&(u=t.arguments),t.thisProgram&&(l=t.thisProgram),t.quit&&(i=t.quit);var F=4,R;t.wasmBinary&&(R=t.wasmBinary);var O=t.noExitRuntime||!0;typeof WebAssembly!="object"&&Tn("no native wasm support detected");var B,G=!1,K;function oe(L,W){L||Tn(W)}var ue=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function Ee(L,W,ne){W>>>=0;for(var _e=W+ne,ze=W;L[ze]&&!(ze>=_e);)++ze;if(ze-W>16&&L.buffer&&ue)return ue.decode(L.subarray(W,ze));for(var He="";W<ze;){var ve=L[W++];if(!(ve&128)){He+=String.fromCharCode(ve);continue}var be=L[W++]&63;if((ve&224)==192){He+=String.fromCharCode((ve&31)<<6|be);continue}var at=L[W++]&63;if((ve&240)==224?ve=(ve&15)<<12|be<<6|at:ve=(ve&7)<<18|be<<12|at<<6|L[W++]&63,ve<65536)He+=String.fromCharCode(ve);else{var lr=ve-65536;He+=String.fromCharCode(55296|lr>>10,56320|lr&1023)}}return He}function le(L,W){return L>>>=0,L?Ee(Je,L,W):""}function Ae(L,W,ne,_e){if(ne>>>=0,!(_e>0))return 0;for(var ze=ne,He=ne+_e-1,ve=0;ve<L.length;++ve){var be=L.charCodeAt(ve);if(be>=55296&&be<=57343){var at=L.charCodeAt(++ve);be=65536+((be&1023)<<10)|at&1023}if(be<=127){if(ne>=He)break;W[ne++>>>0]=be}else if(be<=2047){if(ne+1>=He)break;W[ne++>>>0]=192|be>>6,W[ne++>>>0]=128|be&63}else if(be<=65535){if(ne+2>=He)break;W[ne++>>>0]=224|be>>12,W[ne++>>>0]=128|be>>6&63,W[ne++>>>0]=128|be&63}else{if(ne+3>=He)break;W[ne++>>>0]=240|be>>18,W[ne++>>>0]=128|be>>12&63,W[ne++>>>0]=128|be>>6&63,W[ne++>>>0]=128|be&63}}return W[ne>>>0]=0,ne-ze}function Xe(L,W,ne){return Ae(L,Je,W,ne)}var ut,$t,Je,nt,Re,yr,ur,tn,Su;function Iu(L){ut=L,t.HEAP8=$t=new Int8Array(L),t.HEAP16=nt=new Int16Array(L),t.HEAP32=yr=new Int32Array(L),t.HEAPU8=Je=new Uint8Array(L),t.HEAPU16=Re=new Uint16Array(L),t.HEAPU32=ur=new Uint32Array(L),t.HEAPF32=tn=new Float32Array(L),t.HEAPF64=Su=new Float64Array(L)}var Bd=t.INITIAL_MEMORY||16777216,zl,Hl=[],ql=[],It=[],Kl=!1;function jl(){return O}function Xl(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Ql(t.preRun.shift());rn(Hl)}function Vd(){Kl=!0,rn(ql)}function Yl(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Jl(t.postRun.shift());rn(It)}function Ql(L){Hl.unshift(L)}function Zl(L){ql.unshift(L)}function Jl(L){It.unshift(L)}var Ct=0,ia=null,Nn=null;function ep(L){Ct++,t.monitorRunDependencies&&t.monitorRunDependencies(Ct)}function tp(L){if(Ct--,t.monitorRunDependencies&&t.monitorRunDependencies(Ct),Ct==0&&(ia!==null&&(clearInterval(ia),ia=null),Nn)){var W=Nn;Nn=null,W()}}function Tn(L){t.onAbort&&t.onAbort(L),L="Aborted("+L+")",D(L),G=!0,K=1,L+=". Build with -sASSERTIONS for more info.";var W=new WebAssembly.RuntimeError(L);throw o(W),W}var Ud="data:application/octet-stream;base64,";function _o(L){return L.startsWith(Ud)}function ua(L){return L.startsWith("file://")}var Nt;Nt="tfjs-backend-wasm.wasm",_o(Nt)||(Nt=d(Nt));function rp(L){try{if(L==Nt&&R)return new Uint8Array(R);if(x)return x(L);throw"both async and sync fetching of the wasm failed"}catch(W){Tn(W)}}function Wd(){if(!R&&(p||c)){if(typeof fetch=="function"&&!ua(Nt))return fetch(Nt,{credentials:"same-origin"}).then(function(L){if(!L.ok)throw"failed to load wasm binary file at '"+Nt+"'";return L.arrayBuffer()}).catch(function(){return rp(Nt)});if(h)return new Promise(function(L,W){h(Nt,function(ne){L(new Uint8Array(ne))},W)})}return Promise.resolve().then(function(){return rp(Nt)})}function Gd(){var L={env:Cu,wasi_snapshot_preview1:Cu};function W(ve,be){var at=ve.exports;t.asm=at,B=t.asm.memory,Iu(B.buffer),zl=t.asm.__indirect_function_table,Zl(t.asm.__wasm_call_ctors),tp("wasm-instantiate")}ep("wasm-instantiate");function ne(ve){W(ve.instance)}function _e(ve){return Wd().then(function(be){return WebAssembly.instantiate(be,L)}).then(function(be){return be}).then(ve,function(be){D("failed to asynchronously prepare wasm: "+be),Tn(be)})}function ze(){return!R&&typeof WebAssembly.instantiateStreaming=="function"&&!_o(Nt)&&!ua(Nt)&&!m&&typeof fetch=="function"?fetch(Nt,{credentials:"same-origin"}).then(function(ve){var be=WebAssembly.instantiateStreaming(ve,L);return be.then(ne,function(at){return D("wasm streaming compile failed: "+at),D("falling back to ArrayBuffer instantiation"),_e(ne)})}):_e(ne)}if(t.instantiateWasm)try{var He=t.instantiateWasm(L,W);return He}catch(ve){D("Module.instantiateWasm callback failed with error: "+ve),o(ve)}return ze().catch(o),{}}var Mw,_n;function la(L){this.name="ExitStatus",this.message="Program terminated with exit("+L+")",this.status=L}function rn(L){for(;L.length>0;)L.shift()(t)}function zd(){Tn("")}function np(){return 4294901760}function ko(){return np()}function Hd(L,W,ne){Je.copyWithin(L>>>0,W>>>0,W+ne>>>0)}function op(L){try{return B.grow(L-ut.byteLength+65535>>>16),Iu(B.buffer),1}catch{}}function pa(L){var W=Je.length;L=L>>>0;var ne=np();if(L>ne)return!1;let _e=(at,lr)=>at+(lr-at%lr)%lr;for(var ze=1;ze<=4;ze*=2){var He=W*(1+.2/ze);He=Math.min(He,L+100663296);var ve=Math.min(ne,_e(Math.max(L,He),65536)),be=op(ve);if(be)return!0}return!1}var Tt={varargs:void 0,get:function(){Tt.varargs+=4;var L=yr[Tt.varargs-4>>>2];return L},getStr:function(L){var W=le(L);return W}};function sp(L){return 52}function qd(L,W,ne,_e,ze){return 70}var Kd=[null,[],[]];function Lw(L,W){var ne=Kd[L];W===0||W===10?((L===1?A:D)(Ee(ne,0)),ne.length=0):ne.push(W)}function Bw(L,W,ne,_e){for(var ze=0,He=0;He<ne;He++){var ve=ur[W>>>2],be=ur[W+4>>>2];W+=8;for(var at=0;at<be;at++)Lw(L,Je[ve+at>>>0]);ze+=be}return ur[_e>>>2]=ze,0}function ap(L){var W=t["_"+L];return W}function Eo(L,W){$t.set(L,W>>>0)}function jd(L,W,ne,_e,ze){var He={string:At=>{var En=0;if(At!=null&&At!==0){var Ip=(At.length<<2)+1;En=Eu(Ip),Xe(At,En,Ip)}return En},array:At=>{var En=Eu(At.length);return Eo(At,En),En}};function ve(At){return W==="string"?le(At):W==="boolean"?!!At:At}var be=ap(L),at=[],lr=0;if(_e)for(var nn=0;nn<_e.length;nn++){var Sp=He[ne[nn]];Sp?(lr===0&&(lr=bp()),at[nn]=Sp(_e[nn])):at[nn]=_e[nn]}var $u=be.apply(null,at);function xx(At){return lr!==0&&wp(lr),ve(At)}return $u=xx($u),$u}function Xd(L,W,ne,_e){ne=ne||[];var ze=ne.every(ve=>ve==="number"||ve==="boolean"),He=W!=="string";return He&&ze&&!_e?ap(L):function(){return jd(L,W,ne,arguments,_e)}}var Cu={abort:zd,emscripten_get_heap_max:ko,emscripten_memcpy_big:Hd,emscripten_resize_heap:pa,fd_close:sp,fd_seek:qd,fd_write:Bw},Yd=Gd(),ip=t.___wasm_call_ctors=function(){return(ip=t.___wasm_call_ctors=t.asm.__wasm_call_ctors).apply(null,arguments)},up=t._init=function(){return(up=t._init=t.asm.init).apply(null,arguments)},Qd=t._init_with_threads_count=function(){return(Qd=t._init_with_threads_count=t.asm.init_with_threads_count).apply(null,arguments)},lp=t._get_threads_count=function(){return(lp=t._get_threads_count=t.asm.get_threads_count).apply(null,arguments)},Zd=t._register_tensor=function(){return(Zd=t._register_tensor=t.asm.register_tensor).apply(null,arguments)},pe=t._dispose_data=function(){return(pe=t._dispose_data=t.asm.dispose_data).apply(null,arguments)},Nu=t._dispose=function(){return(Nu=t._dispose=t.asm.dispose).apply(null,arguments)},Jd=t._Abs=function(){return(Jd=t._Abs=t.asm.Abs).apply(null,arguments)},pp=t._Acos=function(){return(pp=t._Acos=t.asm.Acos).apply(null,arguments)},ca=t._Acosh=function(){return(ca=t._Acosh=t.asm.Acosh).apply(null,arguments)},eh=t._Add=function(){return(eh=t._Add=t.asm.Add).apply(null,arguments)},th=t._AddN=function(){return(th=t._AddN=t.asm.AddN).apply(null,arguments)},rh=t._All=function(){return(rh=t._All=t.asm.All).apply(null,arguments)},nh=t._Any=function(){return(nh=t._Any=t.asm.Any).apply(null,arguments)},oh=t._ArgMax=function(){return(oh=t._ArgMax=t.asm.ArgMax).apply(null,arguments)},cp=t._ArgMin=function(){return(cp=t._ArgMin=t.asm.ArgMin).apply(null,arguments)},mp=t._Asin=function(){return(mp=t._Asin=t.asm.Asin).apply(null,arguments)},sh=t._Asinh=function(){return(sh=t._Asinh=t.asm.Asinh).apply(null,arguments)},ah=t._Atan=function(){return(ah=t._Atan=t.asm.Atan).apply(null,arguments)},ih=t._Atan2=function(){return(ih=t._Atan2=t.asm.Atan2).apply(null,arguments)},Tu=t._Atanh=function(){return(Tu=t._Atanh=t.asm.Atanh).apply(null,arguments)},uh=t._AvgPool=function(){return(uh=t._AvgPool=t.asm.AvgPool).apply(null,arguments)},lh=t._AvgPool3D=function(){return(lh=t._AvgPool3D=t.asm.AvgPool3D).apply(null,arguments)},ph=t._AvgPool3DGrad=function(){return(ph=t._AvgPool3DGrad=t.asm.AvgPool3DGrad).apply(null,arguments)},$o=t._AvgPoolGrad=function(){return($o=t._AvgPoolGrad=t.asm.AvgPoolGrad).apply(null,arguments)},ch=t._BatchMatMul=function(){return(ch=t._BatchMatMul=t.asm.BatchMatMul).apply(null,arguments)},mh=t._Bincount=function(){return(mh=t._Bincount=t.asm.Bincount).apply(null,arguments)},fp=t._BitwiseAnd=function(){return(fp=t._BitwiseAnd=t.asm.BitwiseAnd).apply(null,arguments)},fh=t._Ceil=function(){return(fh=t._Ceil=t.asm.Ceil).apply(null,arguments)},_u=t._ClipByValue=function(){return(_u=t._ClipByValue=t.asm.ClipByValue).apply(null,arguments)},dh=t._Conv2D=function(){return(dh=t._Conv2D=t.asm.Conv2D).apply(null,arguments)},hh=t._Conv2DBackpropInput=function(){return(hh=t._Conv2DBackpropInput=t.asm.Conv2DBackpropInput).apply(null,arguments)},gh=t._Conv3D=function(){return(gh=t._Conv3D=t.asm.Conv3D).apply(null,arguments)},kn=t._Conv3DBackpropFilterV2=function(){return(kn=t._Conv3DBackpropFilterV2=t.asm.Conv3DBackpropFilterV2).apply(null,arguments)},ku=t._Conv3DBackpropInputV2=function(){return(ku=t._Conv3DBackpropInputV2=t.asm.Conv3DBackpropInputV2).apply(null,arguments)},xh=t._Cos=function(){return(xh=t._Cos=t.asm.Cos).apply(null,arguments)},yh=t._Cosh=function(){return(yh=t._Cosh=t.asm.Cosh).apply(null,arguments)},bh=t._CropAndResize=function(){return(bh=t._CropAndResize=t.asm.CropAndResize).apply(null,arguments)},wh=t._Cumprod=function(){return(wh=t._Cumprod=t.asm.Cumprod).apply(null,arguments)},dp=t._Cumsum=function(){return(dp=t._Cumsum=t.asm.Cumsum).apply(null,arguments)},hp=t._DenseBincount=function(){return(hp=t._DenseBincount=t.asm.DenseBincount).apply(null,arguments)},vh=t._DepthToSpace=function(){return(vh=t._DepthToSpace=t.asm.DepthToSpace).apply(null,arguments)},Sh=t._DepthwiseConv2dNative=function(){return(Sh=t._DepthwiseConv2dNative=t.asm.DepthwiseConv2dNative).apply(null,arguments)},gp=t._Diag=function(){return(gp=t._Diag=t.asm.Diag).apply(null,arguments)},xp=t._Dilation2D=function(){return(xp=t._Dilation2D=t.asm.Dilation2D).apply(null,arguments)},Ih=t._Dilation2DBackpropFilter=function(){return(Ih=t._Dilation2DBackpropFilter=t.asm.Dilation2DBackpropFilter).apply(null,arguments)},Ch=t._Dilation2DBackpropInput=function(){return(Ch=t._Dilation2DBackpropInput=t.asm.Dilation2DBackpropInput).apply(null,arguments)},Nh=t._Elu=function(){return(Nh=t._Elu=t.asm.Elu).apply(null,arguments)},Th=t._EluGrad=function(){return(Th=t._EluGrad=t.asm.EluGrad).apply(null,arguments)},yp=t._Equal=function(){return(yp=t._Equal=t.asm.Equal).apply(null,arguments)},Vw=t._Erf=function(){return(Vw=t._Erf=t.asm.Erf).apply(null,arguments)},_h=t._Exp=function(){return(_h=t._Exp=t.asm.Exp).apply(null,arguments)},kh=t._Expm1=function(){return(kh=t._Expm1=t.asm.Expm1).apply(null,arguments)},Eh=t._FlipLeftRight=function(){return(Eh=t._FlipLeftRight=t.asm.FlipLeftRight).apply(null,arguments)},$h=t._Floor=function(){return($h=t._Floor=t.asm.Floor).apply(null,arguments)},Ah=t._FloorDiv=function(){return(Ah=t._FloorDiv=t.asm.FloorDiv).apply(null,arguments)},Rh=t._FusedBatchNorm=function(){return(Rh=t._FusedBatchNorm=t.asm.FusedBatchNorm).apply(null,arguments)},Dh=t._FusedConv2D=function(){return(Dh=t._FusedConv2D=t.asm.FusedConv2D).apply(null,arguments)},Fh=t._FusedDepthwiseConv2D=function(){return(Fh=t._FusedDepthwiseConv2D=t.asm.FusedDepthwiseConv2D).apply(null,arguments)},Oh=t._Gather=function(){return(Oh=t._Gather=t.asm.Gather).apply(null,arguments)},Ph=t._GatherNd=function(){return(Ph=t._GatherNd=t.asm.GatherNd).apply(null,arguments)},Mh=t._Greater=function(){return(Mh=t._Greater=t.asm.Greater).apply(null,arguments)},Lh=t._GreaterEqual=function(){return(Lh=t._GreaterEqual=t.asm.GreaterEqual).apply(null,arguments)},Bh=t._IsFinite=function(){return(Bh=t._IsFinite=t.asm.IsFinite).apply(null,arguments)},Vh=t._IsInf=function(){return(Vh=t._IsInf=t.asm.IsInf).apply(null,arguments)},Uh=t._IsNan=function(){return(Uh=t._IsNan=t.asm.IsNan).apply(null,arguments)},Wh=t._LRN=function(){return(Wh=t._LRN=t.asm.LRN).apply(null,arguments)},Gh=t._LRNGrad=function(){return(Gh=t._LRNGrad=t.asm.LRNGrad).apply(null,arguments)},zh=t._LeakyRelu=function(){return(zh=t._LeakyRelu=t.asm.LeakyRelu).apply(null,arguments)},Hh=t._Less=function(){return(Hh=t._Less=t.asm.Less).apply(null,arguments)},qh=t._LessEqual=function(){return(qh=t._LessEqual=t.asm.LessEqual).apply(null,arguments)},Kh=t._LinSpace=function(){return(Kh=t._LinSpace=t.asm.LinSpace).apply(null,arguments)},jh=t._Log=function(){return(jh=t._Log=t.asm.Log).apply(null,arguments)},Xh=t._Log1p=function(){return(Xh=t._Log1p=t.asm.Log1p).apply(null,arguments)},Yh=t._LogicalAnd=function(){return(Yh=t._LogicalAnd=t.asm.LogicalAnd).apply(null,arguments)},Qh=t._LogicalNot=function(){return(Qh=t._LogicalNot=t.asm.LogicalNot).apply(null,arguments)},Zh=t._LogicalOr=function(){return(Zh=t._LogicalOr=t.asm.LogicalOr).apply(null,arguments)},Jh=t._LogicalXor=function(){return(Jh=t._LogicalXor=t.asm.LogicalXor).apply(null,arguments)},eg=t._Max=function(){return(eg=t._Max=t.asm.Max).apply(null,arguments)},tg=t._MaxPool=function(){return(tg=t._MaxPool=t.asm.MaxPool).apply(null,arguments)},rg=t._MaxPool3D=function(){return(rg=t._MaxPool3D=t.asm.MaxPool3D).apply(null,arguments)},ng=t._MaxPool3DGrad=function(){return(ng=t._MaxPool3DGrad=t.asm.MaxPool3DGrad).apply(null,arguments)},og=t._MaxPoolGrad=function(){return(og=t._MaxPoolGrad=t.asm.MaxPoolGrad).apply(null,arguments)},sg=t._MaxPoolWithArgmax=function(){return(sg=t._MaxPoolWithArgmax=t.asm.MaxPoolWithArgmax).apply(null,arguments)},ag=t._Maximum=function(){return(ag=t._Maximum=t.asm.Maximum).apply(null,arguments)},ig=t._Mean=function(){return(ig=t._Mean=t.asm.Mean).apply(null,arguments)},ug=t._Min=function(){return(ug=t._Min=t.asm.Min).apply(null,arguments)},lg=t._Minimum=function(){return(lg=t._Minimum=t.asm.Minimum).apply(null,arguments)},pg=t._MirrorPad=function(){return(pg=t._MirrorPad=t.asm.MirrorPad).apply(null,arguments)},cg=t._Mod=function(){return(cg=t._Mod=t.asm.Mod).apply(null,arguments)},mg=t._Multinomial=function(){return(mg=t._Multinomial=t.asm.Multinomial).apply(null,arguments)},fg=t._Multiply=function(){return(fg=t._Multiply=t.asm.Multiply).apply(null,arguments)},dg=t._Neg=function(){return(dg=t._Neg=t.asm.Neg).apply(null,arguments)},hg=t._NonMaxSuppressionV3=function(){return(hg=t._NonMaxSuppressionV3=t.asm.NonMaxSuppressionV3).apply(null,arguments)},gg=t._NonMaxSuppressionV4=function(){return(gg=t._NonMaxSuppressionV4=t.asm.NonMaxSuppressionV4).apply(null,arguments)},xg=t._NonMaxSuppressionV5=function(){return(xg=t._NonMaxSuppressionV5=t.asm.NonMaxSuppressionV5).apply(null,arguments)},yg=t._NotEqual=function(){return(yg=t._NotEqual=t.asm.NotEqual).apply(null,arguments)},bg=t._OneHot=function(){return(bg=t._OneHot=t.asm.OneHot).apply(null,arguments)},wg=t._PadV2=function(){return(wg=t._PadV2=t.asm.PadV2).apply(null,arguments)},vg=t._Pow=function(){return(vg=t._Pow=t.asm.Pow).apply(null,arguments)},Sg=t._Prelu=function(){return(Sg=t._Prelu=t.asm.Prelu).apply(null,arguments)},Ig=t._Prod=function(){return(Ig=t._Prod=t.asm.Prod).apply(null,arguments)},Cg=t._RealDiv=function(){return(Cg=t._RealDiv=t.asm.RealDiv).apply(null,arguments)},Ng=t._Reciprocal=function(){return(Ng=t._Reciprocal=t.asm.Reciprocal).apply(null,arguments)},Tg=t._Relu=function(){return(Tg=t._Relu=t.asm.Relu).apply(null,arguments)},_g=t._Relu6=function(){return(_g=t._Relu6=t.asm.Relu6).apply(null,arguments)},kg=t._ResizeBilinear=function(){return(kg=t._ResizeBilinear=t.asm.ResizeBilinear).apply(null,arguments)},Eg=t._ResizeBilinearGrad=function(){return(Eg=t._ResizeBilinearGrad=t.asm.ResizeBilinearGrad).apply(null,arguments)},$g=t._ResizeNearestNeighbor=function(){return($g=t._ResizeNearestNeighbor=t.asm.ResizeNearestNeighbor).apply(null,arguments)},Ag=t._ResizeNearestNeighborGrad=function(){return(Ag=t._ResizeNearestNeighborGrad=t.asm.ResizeNearestNeighborGrad).apply(null,arguments)},Rg=t._Reverse=function(){return(Rg=t._Reverse=t.asm.Reverse).apply(null,arguments)},Dg=t._RotateWithOffset=function(){return(Dg=t._RotateWithOffset=t.asm.RotateWithOffset).apply(null,arguments)},Fg=t._Round=function(){return(Fg=t._Round=t.asm.Round).apply(null,arguments)},Og=t._Rsqrt=function(){return(Og=t._Rsqrt=t.asm.Rsqrt).apply(null,arguments)},Pg=t._ScatterNd=function(){return(Pg=t._ScatterNd=t.asm.ScatterNd).apply(null,arguments)},Mg=t._SearchSorted=function(){return(Mg=t._SearchSorted=t.asm.SearchSorted).apply(null,arguments)},Lg=t._SelectV2=function(){return(Lg=t._SelectV2=t.asm.SelectV2).apply(null,arguments)},Bg=t._Selu=function(){return(Bg=t._Selu=t.asm.Selu).apply(null,arguments)},Vg=t._Sigmoid=function(){return(Vg=t._Sigmoid=t.asm.Sigmoid).apply(null,arguments)},Ug=t._Sign=function(){return(Ug=t._Sign=t.asm.Sign).apply(null,arguments)},Wg=t._Sin=function(){return(Wg=t._Sin=t.asm.Sin).apply(null,arguments)},Gg=t._Sinh=function(){return(Gg=t._Sinh=t.asm.Sinh).apply(null,arguments)},zg=t._Softmax=function(){return(zg=t._Softmax=t.asm.Softmax).apply(null,arguments)},Hg=t._Softplus=function(){return(Hg=t._Softplus=t.asm.Softplus).apply(null,arguments)},qg=t._SparseFillEmptyRows=function(){return(qg=t._SparseFillEmptyRows=t.asm.SparseFillEmptyRows).apply(null,arguments)},Kg=t._SparseReshape=function(){return(Kg=t._SparseReshape=t.asm.SparseReshape).apply(null,arguments)},jg=t._SparseSegmentReduction=function(){return(jg=t._SparseSegmentReduction=t.asm.SparseSegmentReduction).apply(null,arguments)},Xg=t._SparseToDense=function(){return(Xg=t._SparseToDense=t.asm.SparseToDense).apply(null,arguments)},Yg=t._Sqrt=function(){return(Yg=t._Sqrt=t.asm.Sqrt).apply(null,arguments)},Qg=t._Square=function(){return(Qg=t._Square=t.asm.Square).apply(null,arguments)},Zg=t._SquaredDifference=function(){return(Zg=t._SquaredDifference=t.asm.SquaredDifference).apply(null,arguments)},Jg=t._Step=function(){return(Jg=t._Step=t.asm.Step).apply(null,arguments)},ex=t._StridedSlice=function(){return(ex=t._StridedSlice=t.asm.StridedSlice).apply(null,arguments)},tx=t._Sub=function(){return(tx=t._Sub=t.asm.Sub).apply(null,arguments)},rx=t._Sum=function(){return(rx=t._Sum=t.asm.Sum).apply(null,arguments)},nx=t._Tan=function(){return(nx=t._Tan=t.asm.Tan).apply(null,arguments)},ox=t._Tanh=function(){return(ox=t._Tanh=t.asm.Tanh).apply(null,arguments)},sx=t._TensorScatterUpdate=function(){return(sx=t._TensorScatterUpdate=t.asm.TensorScatterUpdate).apply(null,arguments)},ax=t._Tile=function(){return(ax=t._Tile=t.asm.Tile).apply(null,arguments)},ix=t._TopK=function(){return(ix=t._TopK=t.asm.TopK).apply(null,arguments)},ux=t._Transform=function(){return(ux=t._Transform=t.asm.Transform).apply(null,arguments)},lx=t._Transpose=function(){return(lx=t._Transpose=t.asm.Transpose).apply(null,arguments)},px=t.__FusedMatMul=function(){return(px=t.__FusedMatMul=t.asm._FusedMatMul).apply(null,arguments)},cx=t._malloc=function(){return(cx=t._malloc=t.asm.malloc).apply(null,arguments)},mx=t._free=function(){return(mx=t._free=t.asm.free).apply(null,arguments)},fx=t.___errno_location=function(){return(fx=t.___errno_location=t.asm.__errno_location).apply(null,arguments)},bp=t.stackSave=function(){return(bp=t.stackSave=t.asm.stackSave).apply(null,arguments)},wp=t.stackRestore=function(){return(wp=t.stackRestore=t.asm.stackRestore).apply(null,arguments)},Eu=t.stackAlloc=function(){return(Eu=t.stackAlloc=t.asm.stackAlloc).apply(null,arguments)},dx=t.dynCall_iijjiiii=function(){return(dx=t.dynCall_iijjiiii=t.asm.dynCall_iijjiiii).apply(null,arguments)},hx=t.dynCall_jiji=function(){return(hx=t.dynCall_jiji=t.asm.dynCall_jiji).apply(null,arguments)};t.cwrap=Xd;var ma;Nn=function L(){ma||vp(),ma||(Nn=L)};function vp(L){if(L=L||u,Ct>0||(Xl(),Ct>0))return;function W(){ma||(ma=!0,t.calledRun=!0,!G&&(Vd(),n(t),t.onRuntimeInitialized&&t.onRuntimeInitialized(),Yl()))}t.setStatus?(t.setStatus("Running..."),setTimeout(function(){setTimeout(function(){t.setStatus("")},1),W()},1)):W()}if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.pop()();vp();var fa;s&&(fa={uncaughtException:process.listeners("uncaughtException").filter(function(L){return!s.uncaughtException.indexOf(L)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(L){return!s.unhandledRejection.indexOf(L)>-1})});var da;if(typeof e<"u")da=e;else if(typeof WasmBackendModuleThreadedSimd<"u")da=WasmBackendModuleThreadedSimd;else throw new Error("Could not find wasm module in post.js");if(fa){var gx=da._dispose;da._dispose=function(){gx(),fa.uncaughtException.forEach(function(L){process.removeListener("uncaughtException",L)}),fa.unhandledRejection.forEach(function(L){process.removeListener("unhandledRejection",L)})}}return e.ready})})();typeof Od=="object"&&typeof Iw=="object"?Iw.exports=Sw:typeof define=="function"&&define.amd?define([],function(){return Sw}):typeof Od=="object"&&(Od.WasmBackendModule=Sw)});var Ao=class{constructor(e,t){this.backend=e,this.dataMover=t,this.data=new WeakMap,this.dataIdsCount=0}get(e){return this.data.has(e)||this.dataMover.moveData(this.backend,e),this.data.get(e)}set(e,t){this.dataIdsCount++,this.data.set(e,t)}has(e){return this.data.has(e)}delete(e){return this.dataIdsCount--,this.data.delete(e)}numDataIds(){return this.dataIdsCount}},sn=class{refCount(e){return Qt("refCount")}incRef(e){return Qt("incRef")}timerAvailable(){return!0}time(e){return Qt("time")}read(e){return Qt("read")}readSync(e){return Qt("readSync")}readToGPU(e,t){return Qt("readToGPU")}numDataIds(){return Qt("numDataIds")}disposeData(e,t){return Qt("disposeData")}write(e,t,n){return Qt("write")}move(e,t,n,o,s){return Qt("move")}createTensorFromGPUData(e,t,n){return Qt("createTensorFromGPUData")}memory(){return Qt("memory")}floatPrecision(){return Qt("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return Qt("dispose")}};function Qt(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function Xw(r){let e=r.length,t=0;for(;e>0;)t=Math.random()*e|0,e--,$p(r,e,t)}function eO(r,e){if(r.length!==e.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${e.length}`);let t=r.length,n=0;for(;t>0;)n=Math.random()*t|0,t--,$p(r,t,n),$p(e,t,n)}function ga(r,e,t){return Math.max(r,Math.min(e,t))}function tO(r){return r%2===0?r:r+1}function $p(r,e,t){let n=r[e];r[e]=r[t],r[t]=n}function rO(r){let e=0;for(let t=0;t<r.length;t++)e+=r[t];return e}function nO(r,e){let t=Math.random();return e*t+(1-t)*r}function oO(r,e){let t=0;for(let n=0;n<r.length;n++){let o=Number(r[n])-Number(e[n]);t+=o*o}return t}function _(r,e){if(!r)throw new Error(typeof e=="string"?e:e())}function qe(r,e,t=""){_(Zt(r,e),()=>t+` Shapes ${r} and ${e} must match`)}function cr(r){_(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function de(r){if(r.length===0)return 1;let e=r[0];for(let t=1;t<r.length;t++)e*=r[t];return e}function sO(r){return r.length===0}function Sx(r,e){if(r===e)return!0;if(r==null||e==null||r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==null&&e[t]!==null&&r[t]!==e[t])return!1;return!0}function Zt(r,e){if(r===e)return!0;if(r==null||e==null||r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0}function an(r){return r%1===0}function aO(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let e=Math.exp(2*r);return(e-1)/(e+1)}}function iO(r){let e=Math.ceil(Math.sqrt(r));return[e,Math.ceil(r/e)]}function uO(r){let e=new Uint32Array(r);for(let t=0;t<r;++t)e[t]=t;return Xw(e),e}function Do(r,e){return e<=r.length?r:r+" ".repeat(e-r.length)}function lO(r,e=o=>0,t,n){return new Promise((o,s)=>{let a=0,u=()=>{if(r()){o();return}a++;let l=e(a);if(t!=null&&a>=t){s();return}n!=null?n(u,l):setTimeout(u,l)};u()})}function pO(r,e){let t=1,n=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)t*=r[s];else if(r[s]===-1){if(n!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${n} and dim ${s}`);n=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(n===-1){if(e>0&&e!==t)throw Error(`Size(${e}) must match the product of shape ${r}`);return r}if(t===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(e%t!==0)throw Error(`The implicit shape can't be a fractional number. Got ${e} / ${t}`);let o=r.slice();return o[n]=e/t,o}function $n(r,e){let t=e.length;return r=r==null?e.map((n,o)=>o):[].concat(r),_(r.every(n=>n>=-t&&n<t),()=>`All values in axis param must be in range [-${t}, ${t}) but got axis ${r}`),_(r.every(n=>an(n)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(n=>n<0?t+n:n)}function Ix(r,e){let t=[],n=[],o=e!=null&&Array.isArray(e)&&e.length===0,s=e==null||o?null:$n(e,r).sort(),a=0;for(let u=0;u<r.length;++u){if(s!=null){if(s[a]===u&&r[u]!==1)throw new Error(`Can't squeeze axis ${u} since its dim '${r[u]}' is not 1`);(s[a]==null||s[a]>u)&&r[u]===1&&(t.push(r[u]),n.push(u)),s[a]<=u&&a++}r[u]!==1&&(t.push(r[u]),n.push(u))}return{newShape:t,keptDims:n}}function Cx(r,e){return Ap(r,e)}function Ap(r,e){let t=null;if(r==null||r==="float32")t=new Float32Array(e);else if(r==="int32")t=new Int32Array(e);else if(r==="bool")t=new Uint8Array(e);else if(r==="string")t=new Array(e);else throw new Error(`Unknown data type ${r}`);return t}function Nx(r,e){for(let t=0;t<r.length;t++){let n=r[t];if(isNaN(n)||!isFinite(n))throw Error(`A tensor of type ${e} being uploaded contains ${n}.`)}}function Tx(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function cO(r,e){return!(e==="complex64"||e==="float32"&&r!=="complex64"||e==="int32"&&r!=="float32"&&r!=="complex64"||e==="bool"&&r==="bool")}function xa(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function _x(r){if(r==null)return 0;let e=0;return r.forEach(t=>e+=t.length),e}function ya(r){return typeof r=="string"||r instanceof String}function Yw(r){return typeof r=="boolean"}function Qw(r){return typeof r=="number"}function An(r){return Array.isArray(r)?An(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":Qw(r)?"float32":ya(r)?"string":Yw(r)?"bool":"float32"}function ba(r){return!!(r&&r.constructor&&r.call&&r.apply)}function wa(r,e){for(let t=e;t<r;++t)if(r%t===0)return t;return r}function Lr(r){let e=r.length;if(e<2)return[];let t=new Array(e-1);t[e-2]=r[e-1];for(let n=e-3;n>=0;--n)t[n]=t[n+1]*r[n+1];return t}function Zw(r,e,t,n=!1){let o=new Array;if(e.length===1){let s=e[0]*(n?2:1);for(let a=0;a<s;a++)o[a]=t[r+a]}else{let s=e[0],a=e.slice(1),u=a.reduce((l,i)=>l*i)*(n?2:1);for(let l=0;l<s;l++)o[l]=Zw(r+l*u,a,t,n)}return o}function Ro(r,e,t=!1){if(r.length===0)return e[0];let n=r.reduce((o,s)=>o*s)*(t?2:1);if(n===0)return[];if(n!==e.length)throw new Error(`[${r}] does not match the input size ${e.length}${t?" for a complex tensor":""}.`);return Zw(0,r,e,t)}function mO(r,e){if(Array.isArray(r))return r;if(e==="float32")return r instanceof Float32Array?r:new Float32Array(r);if(e==="int32")return r instanceof Int32Array?r:new Int32Array(r);if(e==="bool"||e==="string")return Uint8Array.from(new Int32Array(r));throw new Error(`Unknown dtype ${e}`)}function Ru(r,e){let t=va(r,e);for(let n=0;n<t.length;n++)t[n]=1;return t}function va(r,e){if(e==null||e==="float32"||e==="complex64")return new Float32Array(r);if(e==="int32")return new Int32Array(r);if(e==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${e}`)}function fO(r,e){let t=r.reduce((n,o)=>n*o,1);if(e==null||e==="float32")return Ro(r,new Float32Array(t));if(e==="int32")return Ro(r,new Int32Array(t));if(e==="bool")return Ro(r,new Uint8Array(t));throw new Error(`Unknown data type ${e}`)}function Le(r){r.forEach(e=>{_(Number.isInteger(e)&&e>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function dO(r,e,t){if(e===0)return 0;if(e===1)return r[0];let n=r[r.length-1];for(let o=0;o<r.length-1;++o)n+=t[o]*r[o];return n}function hO(r,e,t){if(e===0)return[];if(e===1)return[r];let n=new Array(e);for(let o=0;o<n.length-1;++o)n[o]=Math.floor(r/t[o]),r-=n[o]*t[o];return n[n.length-1]=r,n}function Fo(r){return r&&r.then&&typeof r.then=="function"}var Jw="tfjsflags",Du=class{constructor(e){this.global=e,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=xO,this.populateURLFlags()}setPlatform(e,t){this.platform!=null&&($().getBool("IS_TEST")||$().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${e}.`)),this.platformName=e,this.platform=t}registerFlag(e,t,n){if(this.flagRegistry[e]={evaluationFn:t,setHook:n},this.urlFlags[e]!=null){let o=this.urlFlags[e];$().getBool("IS_TEST")||$().getBool("PROD")||console.warn(`Setting feature override from URL ${e}: ${o}.`),this.set(e,o)}}async getAsync(e){return e in this.flags?this.flags[e]:(this.flags[e]=await this.evaluateFlag(e),this.flags[e])}get(e){if(e in this.flags)return this.flags[e];let t=this.evaluateFlag(e);if(Fo(t))throw new Error(`Flag ${e} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[e]=t,this.flags[e]}getNumber(e){return this.get(e)}getBool(e){return this.get(e)}getString(e){return this.get(e)}getFlags(){return this.flags}get features(){return this.flags}set(e,t){if(this.flagRegistry[e]==null)throw new Error(`Cannot set flag ${e} as it has not been registered.`);this.flags[e]=t,this.flagRegistry[e].setHook!=null&&this.flagRegistry[e].setHook(t)}evaluateFlag(e){if(this.flagRegistry[e]==null)throw new Error(`Cannot evaluate flag '${e}': no evaluation function found.`);return this.flagRegistry[e].evaluationFn()}setFlags(e){this.flags=Object.assign({},e)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let e=this.getQueryParams(this.global.location.search);Jw in e&&e[Jw].split(",").forEach(n=>{let[o,s]=n.split(":");this.urlFlags[o]=bO(o,s)})}};function xO(r){let e={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(t,...n)=>(yO(e,n[0],n[1]),n.join("="))),e}function yO(r,e,t){r[decodeURIComponent(e)]=decodeURIComponent(t||"")}function bO(r,e){let t=e.toLowerCase();return t==="true"||t==="false"?t==="true":`${+t}`===t?+t:e}function $(){return kx}var kx=null;function ev(r){kx=r}var Ex;function $x(){if(Ex==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");Ex=r}return Ex}function wO(){let r=$x();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function Fu(r,e){let t=wO();if(t.has(r))return t.get(r);{let n=e();return t.set(r,n),t.get(r)}}var Sa="Acos",Ia="Acosh";var Oo="AddN";var Ca="ArgMax",Na="ArgMin",Ta="Asin",_a="Asinh",ka="Atan",Ea="Atanh",$a="Atan2",Po="AvgPool",Rp="AvgPoolGrad",Aa="AvgPool3D",Dp="AvgPool3DGrad",Mo="BatchMatMul",Ra="BatchToSpaceND",Lo="Bincount",Rn="BitwiseAnd";var Da="BroadcastArgs",un="Cast",Dn="Ceil",Bo="ClipByValue",Ou="Complex",Fp="ComplexAbs",Fa="Concat",Vo="Conv2D",Op="Conv2DBackpropFilter",Uo="Conv2DBackpropInput",Wo="Conv3D",Pu="Conv3DBackpropFilterV2",Go="Conv3DBackpropInputV2";var Oa="Cosh",zo="Cumprod",Ho="Cumsum",qo="CropAndResize",Pa="DenseBincount",Ko="DepthToSpace",jo="DepthwiseConv2dNative",Pp="DepthwiseConv2dNativeBackpropFilter",Mp="DepthwiseConv2dNativeBackpropInput",Ma="Diag",Xo="Dilation2D",Ax="Dilation2DBackpropInput",Rx="Dilation2DBackpropFilter",Dx="Draw",La="RealDiv",Lp="Einsum";var Mu="EluGrad";var Fn="Equal";var Ba="ExpandDims",On="Expm1";var Va="Fill",Yo="FlipLeftRight",Pn="Floor",Mn="FloorDiv",Qo="FusedBatchNorm",Ua="GatherV2",Zo="GatherNd",Ln="Greater",Bn="GreaterEqual",ln="Identity",Bp="IFFT",Vp="Imag",Wa="IsFinite",Ga="IsInf",za="IsNan",Jo="LeakyRelu",Vn="Less",Un="LessEqual",es="LinSpace";var Ha="Log1p",qa="LogicalAnd",Ka="LogicalNot",ja="LogicalOr",tv="LogicalXor";var Lu="LRNGrad";var Wn="Maximum",ts="MaxPool",Up="MaxPoolGrad",Xa="MaxPool3D",Wp="MaxPool3DGrad",Ya="MaxPoolWithArgmax",rs="Mean";var Gn="Minimum",ns="MirrorPad";var os="Multinomial",zn="Multiply";var Hn="NotEqual",ss="NonMaxSuppressionV3",as="NonMaxSuppressionV4",is="NonMaxSuppressionV5",Qa="OnesLike",us="OneHot",Za="Pack",ls="PadV2";var ps="Prelu",qn="Prod",Gp="RaggedGather",zp="RaggedRange",Hp="RaggedTensorToTensor",Ja="Range",Bu="Real",ei="Reciprocal",ti="Relu",ri="Reshape",cs="ResizeNearestNeighbor",Vu="ResizeNearestNeighborGrad",ms="ResizeBilinear",Uu="ResizeBilinearGrad",ni="Relu6",fs="Reverse",oi="Round",Kn="Rsqrt",ds="ScatterNd",hs="TensorScatterUpdate",gs="SearchSorted",si="Select",ai="Selu",xs="Slice";var ii="Sinh",ui="Sign",jn="Sigmoid",li="Softplus",Xn="Sqrt";var pi="SpaceToBatchND",ci="SplitV",ys="Softmax",mi="SparseFillEmptyRows",bs="SparseReshape",fi="SparseSegmentMean",di="SparseSegmentSum",ws="SparseToDense",Yn="SquaredDifference",qp="Square",hi="StaticRegexReplace",vs="StridedSlice",gi="StringNGrams",xi="StringSplit",yi="StringToHashBucketFast";var bi="Tanh",pn="Tile",Ss="TopK",Is="Transform",cn="Transpose",wi="Unique",vi="Unpack",Kp="UnsortedSegmentSum";var Si="ZerosLike",Cs="Step",Wu="FromPixels",Ns="RotateWithOffset",Qn="_FusedMatMul",Zn="FusedConv2D",Jn="FusedDepthwiseConv2D";function mn(...r){$().getBool("IS_TEST")||$().getBool("PROD")||console.warn(...r)}function vO(...r){$().getBool("IS_TEST")||$().getBool("PROD")||console.log(...r)}var jp=Fu("kernelRegistry",()=>new Map),SO=Fu("gradRegistry",()=>new Map);function Ii(r,e){let t=nv(r,e);return jp.get(t)}function Fx(r){return SO.get(r)}function Ox(r){let e=jp.entries(),t=[];for(;;){let{done:n,value:o}=e.next();if(n)break;let[s,a]=o,[u]=s.split("_");u===r&&t.push(a)}return t}function Xp(r){let{kernelName:e,backendName:t}=r,n=nv(e,t);jp.has(n)&&mn(`The kernel '${e}' for backend '${t}' is already registered`),jp.set(n,r)}function nv(r,e){return`${e}_${r}`}var b={};$e(b,{arraysEqual:()=>Zt,arraysEqualWithNull:()=>Sx,assert:()=>_,assertNonNegativeIntegerDimensions:()=>Le,assertNonNull:()=>cr,assertShapesMatch:()=>qe,bytesFromStringArray:()=>_x,bytesPerElement:()=>xa,checkConversionForErrors:()=>Nx,clamp:()=>ga,computeStrides:()=>Lr,convertBackendValuesAndArrayBuffer:()=>mO,createScalarValue:()=>EO,createShuffledIndices:()=>uO,decodeString:()=>ki,distSquared:()=>oO,encodeString:()=>_i,fetch:()=>AO,fingerPrint64:()=>kO,flatten:()=>to,getArrayFromDType:()=>Ap,getTypedArrayFromDType:()=>Cx,hasEncodingLoss:()=>cO,hexToLong:()=>Gu,indexToLoc:()=>hO,inferDtype:()=>An,inferFromImplicitShape:()=>pO,isBoolean:()=>Yw,isFunction:()=>ba,isInt:()=>an,isNumber:()=>Qw,isPromise:()=>Fo,isScalarShape:()=>sO,isString:()=>ya,isTypedArray:()=>_t,isValidDtype:()=>Tx,locToIndex:()=>dO,makeOnesTypedArray:()=>Ru,makeZerosNestedTypedArray:()=>fO,makeZerosTypedArray:()=>va,nearestDivisor:()=>wa,nearestLargerEven:()=>tO,now:()=>$s,parseAxisParam:()=>$n,randUniform:()=>nO,repeatedTry:()=>lO,rightPad:()=>Do,shuffle:()=>Xw,shuffleCombo:()=>eO,sizeFromShape:()=>de,sizeToSquarishShape:()=>iO,squeezeShape:()=>Ix,sum:()=>rO,swap:()=>$p,tanh:()=>aO,toNestedArray:()=>Ro,toTypedArray:()=>Ti});function Yp(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}var Bx=Au(dv());var Es=Bx.default||Bx;function Gu(r){return Es.fromString(r,!0,16)}var gv=Gu("c3a5c85c97cb3127"),ks=Gu("b492b66fbe98f273"),Rt=Gu("9ae16a3b2f90404f");function Lx(r){return r.xor(r.shru(47))}function xv(r,e,t){let n=r.slice(e,e+t);return Es.fromBytes(Array.from(n),!0,!0)}function Be(r,e){return xv(r,e,8)}function hv(r,e){return xv(r,e,4)}function mt(r,e){return e===0?r:r.shru(e).or(r.shl(64-e))}function eo(r,e,t=Gu("9ddfea08eb382d69")){let n=r.xor(e).mul(t);n=n.xor(n.shru(47));let o=e.xor(n).mul(t);return o=o.xor(o.shru(47)),o=o.mul(t),o}function CO(r,e,t,n,o,s){o=o.add(r),s=mt(s.add(o).add(n),21);let a=o;return o=o.add(e),o=o.add(t),s=s.add(mt(o,44)),[o.add(n),s.add(a)]}function Zp(r,e,t,n){return CO(Be(r,e),Be(r,e+8),Be(r,e+16),Be(r,e+24),t,n)}function NO(r,e=r.length){if(e>=8){let t=Rt.add(e*2),n=Be(r,0).add(Rt),o=Be(r,e-8),s=mt(o,37).mul(t).add(n),a=mt(n,25).add(o).mul(t);return eo(s,a,t)}if(e>=4){let t=Rt.add(e*2),n=hv(r,0);return eo(n.shl(3).add(e),hv(r,e-4),t)}if(e>0){let t=r[0],n=r[e>>1],o=r[e-1],s=t+(n<<8),a=e+(o<<2);return Lx(Rt.mul(s).xor(gv.mul(a))).mul(Rt)}return Rt}function TO(r,e=r.length){let t=Rt.add(e*2),n=Be(r,0).mul(ks),o=Be(r,8),s=Be(r,e-8).mul(t),a=Be(r,e-16).mul(Rt);return eo(mt(n.add(o),43).add(mt(s,30)).add(a),n.add(mt(o.add(Rt),18)).add(s),t)}function _O(r,e=r.length){let t=Rt.add(e*2),n=Be(r,0).mul(Rt),o=Be(r,8),s=Be(r,e-8).mul(t),a=Be(r,e-16).mul(Rt),u=mt(n.add(o),43).add(mt(s,30)).add(a),l=eo(u,n.add(mt(o.add(Rt),18)).add(s),t),i=Be(r,16).mul(t),p=Be(r,24),c=u.add(Be(r,e-32)).mul(t),m=l.add(Be(r,e-24)).mul(t);return eo(mt(i.add(p),43).add(mt(c,30)).add(m),i.add(mt(p.add(n),18)).add(c),t)}function kO(r,e=r.length){let t=Es.fromNumber(81,!0);if(e<=32)return e<=16?NO(r,e):TO(r,e);if(e<=64)return _O(r,e);let n=t,o=t.mul(ks).add(113),s=Lx(o.mul(Rt).add(113)).mul(Rt),a=[Es.UZERO,Es.UZERO],u=[Es.UZERO,Es.UZERO];n=n.mul(Rt).add(Be(r,0));let l=0,i=(e-1>>6)*64,p=i+(e-1&63)-63;do n=mt(n.add(o).add(a[0]).add(Be(r,l+8)),37).mul(ks),o=mt(o.add(a[1]).add(Be(r,l+48)),42).mul(ks),n=n.xor(u[1]),o=o.add(a[0]).add(Be(r,l+40)),s=mt(s.add(u[0]),33).mul(ks),a=Zp(r,l,a[1].mul(ks),n.add(u[0])),u=Zp(r,l+32,s.add(u[1]),o.add(Be(r,l+16))),[s,n]=[n,s],l+=64;while(l!==i);let c=ks.add(s.and(255).shl(1));return l=p,u[0]=u[0].add(e-1&63),a[0]=a[0].add(u[0]),u[0]=u[0].add(a[0]),n=mt(n.add(o).add(a[0]).add(Be(r,l+8)),37).mul(c),o=mt(o.add(a[1]).add(Be(r,l+48)),42).mul(c),n=n.xor(u[1].mul(9)),o=o.add(a[0].mul(9).add(Be(r,l+40))),s=mt(s.add(u[0]),33).mul(c),a=Zp(r,l,a[1].mul(c),n.add(u[0])),u=Zp(r,l+32,s.add(u[1]),o.add(Be(r,l+16))),[s,n]=[n,s],eo(eo(a[0],u[0],c).add(Lx(o).mul(gv)).add(s),eo(a[1],u[1],c).add(n),c)}function EO(r,e){return e==="string"?_i(r):Ti([r],e)}function $O(r,e){return r instanceof Float32Array&&e==="float32"||r instanceof Int32Array&&e==="int32"||r instanceof Uint8Array&&e==="bool"}function Ti(r,e){if(e==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=to(r)),$().getBool("DEBUG")&&Nx(r,e),$O(r,e))return r;if(e==null||e==="float32"||e==="complex64")return new Float32Array(r);if(e==="int32")return new Int32Array(r);if(e==="bool"){let t=new Uint8Array(r.length);for(let n=0;n<t.length;++n)Math.round(r[n])!==0&&(t[n]=1);return t}else throw new Error(`Unknown data type ${e}`)}function $s(){return $().platform.now()}function AO(r,e){return $().platform.fetch(r,e)}function _i(r,e="utf-8"){return e=e||"utf-8",$().platform.encode(r,e)}function ki(r,e="utf-8"){return e=e||"utf-8",$().platform.decode(r,e)}function _t(r){return $().platform.isTypedArray!=null?$().platform.isTypedArray(r):Yp(r)}function to(r,e=[],t=!1){if(e==null&&(e=[]),typeof r=="boolean"||typeof r=="number"||typeof r=="string"||Fo(r)||r==null||_t(r)&&t)e.push(r);else if(Array.isArray(r)||_t(r))for(let n=0;n<r.length;++n)to(r[n],e,t);else{let n=-1;for(let o of Object.keys(r))/^([1-9]+[0-9]*|0)$/.test(o)&&(n=Math.max(n,Number(o)));for(let o=0;o<=n;o++)to(r[o],e,t)}return e}var Jp=class{constructor(e,t){this.backendTimer=e,this.logger=t,t==null&&(this.logger=new Vx)}profileKernel(e,t,n){let o,s=()=>{o=n()},a,u=$s();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let i of o)i.dataSync();a=Promise.resolve({kernelMs:$s()-u})}if($().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let i=0;i<o.length;i++){let p=o[i];p.data().then(c=>{RO(c,p.dtype,e)})}return{kernelName:e,outputs:o,inputs:t,timeMs:a.then(i=>i.kernelMs),extraInfo:a.then(i=>i.getExtraProfileInfo!=null?i.getExtraProfileInfo():"")}}logKernelProfile(e){let{kernelName:t,outputs:n,timeMs:o,inputs:s,extraInfo:a}=e;n.forEach(u=>{Promise.all([u.data(),o,a]).then(l=>{this.logger.logKernelProfile(t,u,l[0],l[1],s,l[2])})})}};function RO(r,e,t){if(e!=="float32")return!1;for(let n=0;n<r.length;n++){let o=r[n];if(isNaN(o)||!isFinite(o))return console.warn(`Found ${o} in the result of '${t}'`),!0}return!1}var Vx=class{logKernelProfile(e,t,n,o,s,a){let u=typeof o=="number"?Do(`${o}ms`,9):o.error,l=Do(e,25),i=t.rank,p=t.size,c=Do(t.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let g=d.shape||t.shape,h=g.length;m+=`${f}: ${h}D ${h>0?g:""} `}}console.log(`%c${l}	%c${u}	%c${i}D ${c}	%c${p}	%c${m}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function yv(r,e,t){let n={},o={};for(let l=0;l<e.length;l++)n[e[l].id]=!0;for(let l=0;l<r.length;l++){let i=r[l],p=i.inputs;for(let c in p){let m=p[c],f=!1;for(let d=0;d<e.length;d++)if(n[m.id]){i.outputs.forEach(g=>n[g.id]=!0),f=!0,o[i.id]=!0;break}if(f)break}}let s={};s[t.id]=!0;let a={};for(let l=r.length-1;l>=0;l--){let i=r[l],p=i.inputs;for(let c=0;c<i.outputs.length;c++)if(s[i.outputs[c].id]){for(let m in p)s[p[m].id]=!0,a[i.id]=!0;break}}let u=[];for(let l=0;l<r.length;l++){let i=r[l];if(o[i.id]&&a[i.id]){let p={};for(let m in i.inputs){let f=i.inputs[m];n[f.id]&&(p[m]=f)}let c=Object.assign({},i);c.inputs=p,c.outputs=i.outputs,u.push(c)}}return u}function bv(r,e,t,n){for(let o=e.length-1;o>=0;o--){let s=e[o],a=[];if(s.outputs.forEach(l=>{let i=r[l.id];i!=null?a.push(i):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let u=s.gradient(a);for(let l in s.inputs){if(!(l in u))throw new Error(`Cannot backprop through input ${l}. Available gradients found: ${Object.keys(u)}.`);let i=t(()=>u[l]());if(i.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${l} must have 'float32' dtype, but has '${i.dtype}'`);let p=s.inputs[l];if(!Zt(i.shape,p.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${l}' has shape '${i.shape}', which does not match the shape of the input '${p.shape}'`);if(r[p.id]==null)r[p.id]=i;else{let c=r[p.id];r[p.id]=n(c,i),c.dispose()}}}}var wv=20,zu=3,Ux=7;function vv(r,e,t,n){let o=Lr(e),s=DO(r,e,t,o),a=e.length,u=ec(r,e,t,o,s),l=["Tensor"];return n&&(l.push(`  dtype: ${t}`),l.push(`  rank: ${a}`),l.push(`  shape: [${e}]`),l.push("  values:")),l.push(u.map(i=>"    "+i).join(`
`)),l.join(`
`)}function DO(r,e,t,n){let o=de(e),s=n[n.length-1],a=new Array(s).fill(0),u=e.length,l=t==="complex64"?qu(r):r;if(u>1)for(let i=0;i<o/s;i++){let p=i*s;for(let c=0;c<s;c++)a[c]=Math.max(a[c],Hu(l[p+c],0,t).length)}return a}function Hu(r,e,t){let n;return Array.isArray(r)?n=`${parseFloat(r[0].toFixed(Ux))} + ${parseFloat(r[1].toFixed(Ux))}j`:ya(r)?n=`'${r}'`:t==="bool"?n=Sv(r):n=parseFloat(r.toFixed(Ux)).toString(),Do(n,e)}function Sv(r){return r===0?"false":"true"}function ec(r,e,t,n,o,s=!0){let a=t==="complex64"?2:1,u=e[0],l=e.length;if(l===0){if(t==="complex64"){let g=qu(r);return[Hu(g[0],0,t)]}return t==="bool"?[Sv(r[0])]:[r[0].toString()]}if(l===1){if(u>wv){let h=zu*a,x=Array.from(r.slice(0,h)),v=Array.from(r.slice((u-zu)*a,u*a));return t==="complex64"&&(x=qu(x),v=qu(v)),["["+x.map((I,T)=>Hu(I,o[T],t)).join(", ")+", ..., "+v.map((I,T)=>Hu(I,o[u-zu+T],t)).join(", ")+"]"]}return["["+(t==="complex64"?qu(r):Array.from(r)).map((h,x)=>Hu(h,o[x],t)).join(", ")+"]"]}let i=e.slice(1),p=n.slice(1),c=n[0]*a,m=[];if(u>wv){for(let g=0;g<zu;g++){let h=g*c,x=h+c;m.push(...ec(r.slice(h,x),i,t,p,o,!1))}m.push("...");for(let g=u-zu;g<u;g++){let h=g*c,x=h+c;m.push(...ec(r.slice(h,x),i,t,p,o,g===u-1))}}else for(let g=0;g<u;g++){let h=g*c,x=h+c;m.push(...ec(r.slice(h,x),i,t,p,o,g===u-1))}let f=l===2?",":"";m[0]="["+(u>0?m[0]+f:"");for(let g=1;g<m.length-1;g++)m[g]=" "+m[g]+f;let d=`,
`;for(let g=2;g<l;g++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function qu(r){let e=[];for(let t=0;t<r.length;t+=2)e.push([r[t],r[t+1]]);return e}var mr=class{constructor(e,t,n){if(this.dtype=t,this.shape=e.slice(),this.size=de(e),n!=null){let o=n.length;_(o===this.size,()=>`Length of values '${o}' does not match the size inferred by the shape '${this.size}'.`)}if(t==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=n||Ap(t,this.size),this.strides=Lr(e)}set(e,...t){t.length===0&&(t=[0]),_(t.length===this.rank,()=>`The number of provided coordinates (${t.length}) must match the rank (${this.rank})`);let n=this.locToIndex(t);this.values[n]=e}get(...e){e.length===0&&(e=[0]);let t=0;for(let o of e){if(o<0||o>=this.shape[t]){let s=`Requested out of range element at ${e}.   Buffer shape=${this.shape}`;throw new Error(s)}t++}let n=e[e.length-1];for(let o=0;o<e.length-1;++o)n+=this.strides[o]*e[o];return this.values[n]}locToIndex(e){if(this.rank===0)return 0;if(this.rank===1)return e[0];let t=e[e.length-1];for(let n=0;n<e.length-1;++n)t+=this.strides[n]*e[n];return t}indexToLoc(e){if(this.rank===0)return[];if(this.rank===1)return[e];let t=new Array(this.shape.length);for(let n=0;n<t.length-1;++n)t[n]=Math.floor(e/this.strides[n]),e-=t[n]*this.strides[n];return t[t.length-1]=e,t}get rank(){return this.shape.length}toTensor(){return $r().makeTensor(this.values,this.shape,this.dtype)}},$r=null,Ei=null,FO=null;function Iv(r){$r=r}function Cv(r){Ei=r}function Nv(r){FO=r}var Fe=class{constructor(e,t,n,o){this.kept=!1,this.isDisposedInternal=!1,this.shape=e.slice(),this.dtype=t||"float32",this.size=de(e),this.strides=Lr(e),this.dataId=n,this.id=o,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let e=await this.data();return Ei.buffer(this.shape,this.dtype,e)}bufferSync(){return Ei.buffer(this.shape,this.dtype,this.dataSync())}async array(){let e=await this.data();return Ro(this.shape,e,this.dtype==="complex64")}arraySync(){return Ro(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let e=$r().read(this.dataId);if(this.dtype==="string"){let t=await e;try{return t.map(n=>ki(n))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return e}dataToGPU(e){return this.throwIfDisposed(),$r().readToGPU(this.dataId,e)}dataSync(){this.throwIfDisposed();let e=$r().readSync(this.dataId);if(this.dtype==="string")try{return e.map(t=>ki(t))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return e}async bytes(){this.throwIfDisposed();let e=await $r().read(this.dataId);return this.dtype==="string"?e:new Uint8Array(e.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),$r().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(e=!1){return Ei.print(this,e)}clone(){return this.throwIfDisposed(),Ei.clone(this)}toString(e=!1){let t=this.dataSync();return vv(t,this.shape,this.dtype,e)}cast(e){return this.throwIfDisposed(),Ei.cast(this,e)}variable(e=!0,t,n){return this.throwIfDisposed(),$r().makeVariable(this,e,t,n)}};Object.defineProperty(Fe,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function Wx(){return Fu("Tensor",()=>Fe)}Wx();var fn=class extends Fe{constructor(e,t,n,o){super(e.shape,e.dtype,e.dataId,o),this.trainable=t,this.name=n}assign(e){if(e.dtype!==this.dtype)throw new Error(`dtype of the new value (${e.dtype}) and previous value (${this.dtype}) must match`);if(!Zt(e.shape,this.shape))throw new Error(`shape of the new value (${e.shape}) and previous value (${this.shape}) must match`);$r().disposeTensor(this),this.dataId=e.dataId,$r().incRef(this,null)}dispose(){$r().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(fn,Symbol.hasInstance,{value:r=>r instanceof Fe&&r.assign!=null&&r.assign instanceof Function});var Gx;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Gx||(Gx={}));var zx;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(zx||(zx={}));var Hx;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(Hx||(Hx={}));var qx;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(qx||(qx={}));var Kx;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(Kx||(Kx={}));var OO={float32:qx,int32:zx,bool:Hx,complex64:Kx};function kt(r,e){if(r==="string"||e==="string"){if(r==="string"&&e==="string")return"string";throw new Error(`Can not upcast ${r} with ${e}`)}return OO[r][e]}function As(r){return kt(r,"int32")}function tc(r){return r!=null&&typeof r=="object"&&"texture"in r&&r.texture instanceof WebGLTexture}function rc(r){return typeof GPUBuffer<"u"&&r!=null&&typeof r=="object"&&"buffer"in r&&r.buffer instanceof GPUBuffer}function me(r,e){if(r.dtype===e.dtype)return[r,e];let t=kt(r.dtype,e.dtype);return[r.cast(t),e.cast(t)]}function Tv(r,e){_(r.dtype===e.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${e.dtype}) input must match`)}function nc(r){let e=[];return _v(r,e,new Set),e}function _v(r,e,t){if(r==null)return;if(r instanceof Fe){e.push(r);return}if(!PO(r))return;let n=r;for(let o in n){let s=n[o];t.has(s)||(t.add(s),_v(s,e,t))}}function PO(r){return Array.isArray(r)||typeof r=="object"}function jx(r){return r.kernelName!=null}var oc=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(e=>e.name)))}}}dispose(){for(let e in this.registeredVariables)this.registeredVariables[e].dispose()}},Ku=class r{constructor(e){this.ENV=e,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new oc}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let n=e[t];if(await this.initializeBackend(n).success){await this.setBackend(n);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:e,asyncInit:t}=this.initializeBackendsAndReturnBest();if(t)throw new Error(`The highest priority backend '${e}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(e)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(e){if(!(e in this.registry))if(e in this.registryFactory){let{asyncInit:t}=this.initializeBackend(e);if(t)return null}else return null;return this.registry[e]}findBackendFactory(e){return e in this.registryFactory?this.registryFactory[e].factory:null}registerBackend(e,t,n=1){return e in this.registryFactory?(mn(`${e} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[e]={factory:t,priority:n},!0)}async setBackend(e){if(this.registryFactory[e]==null)throw new Error(`Backend name '${e}' not found in registry`);if(this.backendName=e,this.registry[e]==null){this.backendInstance=null;let{success:t,asyncInit:n}=this.initializeBackend(e);if(!(n?await t:t))return!1}return this.backendInstance=this.registry[e],this.setupRegisteredKernels(),this.profiler=new Jp(this.backendInstance),!0}setupRegisteredKernels(){Ox(this.backendName).forEach(t=>{t.setupFunc!=null&&t.setupFunc(this.backendInstance)})}disposeRegisteredKernels(e){Ox(e).forEach(n=>{n.disposeFunc!=null&&n.disposeFunc(this.registry[e])})}initializeBackend(e){let t=this.registryFactory[e];if(t==null)throw new Error(`Cannot initialize backend ${e}, no registration found.`);try{let n=t.factory();if(n&&!(n instanceof sn)&&typeof n.then=="function"){let o=++this.pendingBackendInitId,s=n.then(a=>o<this.pendingBackendInitId?!1:(this.registry[e]=a,this.pendingBackendInit=null,!0)).catch(a=>(o<this.pendingBackendInitId||(this.pendingBackendInit=null,mn(`Initialization of backend ${e} failed`),mn(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[e]=n,{success:!0,asyncInit:!1}}catch(n){return mn(`Initialization of backend ${e} failed`),mn(n.stack||n.message),{success:!1,asyncInit:!1}}}removeBackend(e){if(!(e in this.registryFactory))throw new Error(`${e} backend not found in registry`);this.backendName===e&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,e in this.registry&&(this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e]),delete this.registryFactory[e],this.backendName===e&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((e,t)=>this.registryFactory[t].priority-this.registryFactory[e].priority)}initializeBackendsAndReturnBest(){let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let n=e[t],{success:o,asyncInit:s}=this.initializeBackend(n);if(s||o)return{name:n,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(e,t){let n=this.state.tensorInfo.get(t),o=n.backend,s=this.readSync(t),a=o.refCount(t);o.disposeData(t,!0),n.backend=e,e.move(t,s,n.shape,n.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(e,t){let n=null;if(t==null){if(typeof e!="function")throw new Error("Please provide a function to tidy()");t=e}else{if(typeof e!="string"&&!(e instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof t!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");n=e}let o;return this.scopedRun(()=>this.startScope(n),()=>this.endScope(o),()=>(o=t(),o instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),o))}scopedRun(e,t,n){e();try{let o=n();return t(),o}catch(o){throw t(),o}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(e){let t=C.runKernel(ln,{x:e}),n={x:e},o=a=>({x:()=>{let u="float32",l={x:a},i={dtype:u};return C.runKernel(un,l,i)}}),s=[];return this.addTapeNode(this.state.activeScope.name,n,[t],o,s,{}),t}runKernel(e,t,n){if(this.backendName==null&&this.backend,!(Ii(e,this.backendName)!=null))throw new Error(`Kernel '${e}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:e,inputs:t,attrs:n})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(e,t,n){let o=this.backend.numDataIds(),s=0;n.forEach(l=>{s+=l.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],u=o-t-s-a;if(u>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${u} data ids) after running '${e}'`)}runKernelFunc(e){let t,n=[],o=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let u;this.backendName==null&&this.backend;let l,i=jx(e)?e.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(jx(e)){let{kernelName:d,inputs:g,attrs:h}=e;this.backendName==null&&this.backend;let x=Ii(d,this.backendName);_(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),u=()=>{let v=this.backend.numDataIds();l=x.kernelFunc({inputs:g,attrs:h,backend:this.backend});let I=Array.isArray(l)?l:[l];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,v,I);let T=I.map(k=>k.rank!=null?k:this.makeTensorFromTensorInfo(k));if(o){let k=this.getTensorsForGradient(d,g,T);n=this.saveTensorsForBackwardMode(k)}return T}}else{let{forwardFunc:d}=e,g=h=>{o&&(n=h.map(x=>this.keep(this.clone(x))))};u=()=>{let h=this.backend.numDataIds();l=this.tidy(()=>d(this.backend,g));let x=Array.isArray(l)?l:[l];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(i,h,x),x}}let{inputs:p,attrs:c}=e,m=jx(e)?null:e.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?t=u():(f=this.profiler.profileKernel(i,p,()=>u()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),t=f.outputs)}),o&&this.addTapeNode(i,p,t,m,n,c),this.state.profiling&&this.state.activeProfile.kernels.push({name:i,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(p).map(d=>p[d]!=null?p[d].shape:null),outputShapes:t.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(l)?t:t[0]}saveTensorsForBackwardMode(e){return e.map(n=>this.keep(this.clone(n)))}getTensorsForGradient(e,t,n){let o=Fx(e);if(o!=null){let s=o.inputsToSave||[],a=o.outputsToSave||[],u;o.saveAllInputs?(_(Array.isArray(t),()=>"saveAllInputs is true, expected inputs to be an array."),u=Object.keys(t).map(i=>t[i])):u=s.map(i=>t[i]);let l=n.filter((i,p)=>a[p]);return u.concat(l)}return[]}makeTensor(e,t,n,o){if(e==null)throw new Error("Values passed to engine.makeTensor() are null");n=n||"float32",o=o||this.backend;let s=e;n==="string"&&ya(e[0])&&(s=e.map(l=>_i(l)));let a=o.write(s,t,n),u=new Fe(t,n,a,this.nextTensorId());if(this.trackTensor(u,o),n==="string"){let l=this.state.tensorInfo.get(a),i=_x(s);this.state.numBytes+=i-l.bytes,l.bytes=i}return u}makeTensorFromDataId(e,t,n,o){n=n||"float32";let s={dataId:e,shape:t,dtype:n};return this.makeTensorFromTensorInfo(s,o)}makeTensorFromTensorInfo(e,t){let{dataId:n,shape:o,dtype:s}=e,a=new Fe(o,s,n,this.nextTensorId());return this.trackTensor(a,t),a}makeVariable(e,t=!0,n,o){n=n||this.nextVariableId().toString(),o!=null&&o!==e.dtype&&(e=e.cast(o));let s=new fn(e,t,n,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(e,t){this.state.numTensors++,e.dtype==="string"&&this.state.numStringTensors++;let n=0;e.dtype!=="complex64"&&e.dtype!=="string"&&(n=e.size*xa(e.dtype)),this.state.numBytes+=n,this.state.tensorInfo.has(e.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(e.dataId,{backend:t||this.backend,dtype:e.dtype,shape:e.shape,bytes:n})),e instanceof fn||this.track(e)}incRef(e,t){this.trackTensor(e,t),this.backend.incRef(e.dataId)}removeDataId(e,t){this.state.tensorInfo.has(e)&&this.state.tensorInfo.get(e).backend===t&&(this.state.tensorInfo.delete(e),this.state.numDataBuffers--)}disposeTensor(e){if(!this.state.tensorInfo.has(e.dataId))return;let t=this.state.tensorInfo.get(e.dataId);if(this.state.numTensors--,e.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=t.bytes),e.dtype!=="complex64"&&e.dtype!=="string"){let n=e.size*xa(e.dtype);this.state.numBytes-=n}t.backend.disposeData(e.dataId)&&this.removeDataId(e.dataId,t.backend)}disposeVariables(){for(let e in this.state.registeredVariables){let t=this.state.registeredVariables[e];this.disposeVariable(t)}}disposeVariable(e){this.disposeTensor(e),this.state.registeredVariables[e.name]!=null&&delete this.state.registeredVariables[e.name]}memory(){let e=this.backend.memory();return e.numTensors=this.state.numTensors,e.numDataBuffers=this.state.numDataBuffers,e.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(e.unreliable=!0,e.reasons==null&&(e.reasons=[]),e.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),e}async profile(e){this.state.profiling=!0;let t=this.state.numBytes,n=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await e(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(o=>o.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-t,this.state.activeProfile.newTensors=this.state.numTensors-n;for(let o of this.state.activeProfile.kernels)o.kernelTimeMs=await o.kernelTimeMs,o.extraInfo=await o.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(e,t,n,o,s,a){let u={id:this.state.nextTapeNodeId++,kernelName:e,inputs:t,outputs:n,saved:s},l=Fx(e);l!=null&&(o=l.gradFunc),o!=null&&(u.gradient=i=>(i=i.map((p,c)=>{if(p==null){let m=n[c],f=va(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return p}),o(i.length>1?i:i[0],s,a))),this.state.activeTape.push(u)}keep(e){return e.kept=!0,e}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(e){let t={track:[],name:"unnamed scope",id:this.state.nextScopeId++};e&&(t.name=e),this.state.scopeStack.push(t),this.state.activeScope=t}endScope(e){let t=nc(e),n=new Set(t.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!n.has(a.id)&&a.dispose()}let o=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],t.forEach(s=>{!s.kept&&s.scopeId===o.id&&this.track(s)})}gradients(e,t,n,o=!1){if(_(t.length>0,()=>"gradients() received an empty list of xs."),n!=null&&n.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${n.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",e));_(s instanceof Fe,()=>"The result y returned by f() must be a tensor.");let a=yv(this.state.activeTape,t,s);if(!o&&a.length===0&&t.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let u={};u[s.id]=n??MO(s.shape),bv(u,a,i=>this.tidy(i),LO);let l=t.map(i=>u[i.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(i=>{for(let p of i.saved)p.dispose()}),this.state.activeTape=null),{value:s,grads:l}})}customGrad(e){return _(ba(e),()=>"The f passed in customGrad(f) must be a function."),(...t)=>{_(t.every(u=>u instanceof Fe),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let n,o={};t.forEach((u,l)=>{o[l]=u});let s=(u,l)=>(n=e(...t,l),_(n.value instanceof Fe,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),_(ba(n.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),n.value),a=(u,l)=>{let i=n.gradFunc(u,l),p=Array.isArray(i)?i:[i];_(p.length===t.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),_(p.every(m=>m instanceof Fe),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let c={};return p.forEach((m,f)=>{c[f]=()=>m}),c};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:o})}}readSync(e){return this.state.tensorInfo.get(e).backend.readSync(e)}read(e){return this.state.tensorInfo.get(e).backend.read(e)}readToGPU(e,t){return this.state.tensorInfo.get(e).backend.readToGPU(e,t)}async time(e){let t=$s(),n=await this.backend.time(e);return n.wallMs=$s()-t,n}track(e){return this.state.activeScope!=null&&(e.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(e)),e}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new oc;for(let e in this.registry)this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};Ku.nextTensorId=0;Ku.nextVariableId=0;function MO(r){let e=Ru(de(r),"float32");return C.makeTensor(e,r,"float32")}function Xx(){let r=$x();if(r._tfengine==null){let e=new Du(r);r._tfengine=new Ku(e)}return ev(r._tfengine.ENV),Iv(()=>r._tfengine),r._tfengine}var C=Xx();function LO(r,e){let t={a:r,b:e};return C.runKernel("Add",t)}var no={};$e(no,{isBrowser:()=>Qx,isMobile:()=>UO,mockIsMobile:()=>VO});function BO(){return typeof navigator<"u"&&navigator!=null}var Yx;function VO(r){Yx=r}function UO(r){if(Yx!==void 0)return Yx;if(r||BO()){if(r||(r=navigator),r.product==="ReactNative")return!0;let e=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!e){let t=r;return t.userAgentData&&t.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(e)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(e.substr(0,4))}return!1}function Qx(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var Mt=$();Mt.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});Mt.registerFlag("IS_BROWSER",()=>Qx());Mt.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");Mt.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));Mt.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));Mt.registerFlag("PROD",()=>!1);Mt.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>Mt.getBool("DEBUG"));Mt.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);Mt.registerFlag("IS_TEST",()=>!1);Mt.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>Mt.getBool("DEBUG"));Mt.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);Mt.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);Mt.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function Lt(r,e){let t=r;if(_t(r))return e==="string"?[]:[r.length];if(tc(r)){let o=r.channels||"RGBA";return[r.height,r.width*o.length]}else if(rc(r))return[r.buffer.size/(e==null?4:xa(e))];if(!Array.isArray(r))return[];let n=[];for(;Array.isArray(t)||_t(t)&&e!=="string";)n.push(t.length),t=t[0];return Array.isArray(r)&&$().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&Ev(r,n,[]),n}function Ev(r,e,t){if(t=t||[],!Array.isArray(r)&&!_t(r)){_(e.length===0,()=>`Element arr[${t.join("][")}] is a primitive, but should be an array/TypedArray of ${e[0]} elements`);return}_(e.length>0,()=>`Element arr[${t.join("][")}] should be a primitive, but is an array of ${r.length} elements`),_(r.length===e[0],()=>`Element arr[${t.join("][")}] should have ${e[0]} elements, but has ${r.length} elements`);let n=e.slice(1);for(let o=0;o<r.length;++o)Ev(r[o],n,t.concat(o))}function kv(r,e,t,n){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==e||r==="numeric"&&e==="string")throw new Error(`Argument '${t}' passed to '${n}' must be ${r} tensor, but got ${e} tensor`)}}function w(r,e,t,n="numeric"){if(r instanceof Wx())return kv(n,r.dtype,e,t),r;let o=An(r);if(o!=="string"&&["bool","int32","float32"].indexOf(n)>=0&&(o=n),kv(n,o,e,t),r==null||!_t(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let l=r==null?"null":r.constructor.name;throw new Error(`Argument '${e}' passed to '${t}' must be a Tensor or TensorLike, but got '${l}'`)}let s=Lt(r,o);!_t(r)&&!Array.isArray(r)&&(r=[r]);let u=o!=="string"?Ti(r,o):to(r,[],!0);return C.makeTensor(u,s,o)}function Rs(r,e,t,n="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${e} passed to ${t} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>w(s,`${e}[${a}]`,t,n))}var Zx="__op";function S(r){let e=Object.keys(r);if(e.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${e.length} keys.`);let t=e[0],n=r[t];t.endsWith("_")&&(t=t.substring(0,t.length-1)),t=t+Zx;let o=(...s)=>{C.startScope(t);try{let a=n(...s);return Fo(a)&&console.error("Cannot return a Promise inside of tidy."),C.endScope(a),a}catch(a){throw C.endScope(null),a}};return Object.defineProperty(o,"name",{value:t,configurable:!0}),o}function WO(r,e){let t=w(r,"real","complex"),n=w(e,"imag","complex");qe(t.shape,n.shape,`real and imag shapes, ${t.shape} and ${n.shape}, must match in call to tf.complex().`);let o={real:t,imag:n};return C.runKernel(Ou,o)}var Bt=S({complex_:WO});function Dt(r,e,t,n){if(n==null)n=An(r);else if(n==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(rc(r)||tc(r)){if(n!=="float32"&&n!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${n}.`);return C.backend.createTensorFromGPUData(r,e||t,n)}if(!_t(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(e!=null){Le(e);let o=de(e),s=de(t);_(o===s,()=>`Based on the provided shape, [${e}], the tensor should have ${o} values but has ${s}`);for(let a=0;a<t.length;++a){let u=t[a],l=a===t.length-1?u!==de(e.slice(a)):!0;_(t[a]===e[a]||!l,()=>`Error creating a new Tensor. Inferred shape (${t}) does not match the provided shape (${e}). `)}}return!_t(r)&&!Array.isArray(r)&&(r=[r]),e=e||t,r=n!=="string"?Ti(r,n):to(r,[],!0),C.makeTensor(r,e,n)}function yt(r,e,t){let n=Lt(r,t);return Dt(r,e,n,t)}var dn={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var bt=class r{static join(e){return new r(e).slice()}constructor(e){if(this.shards=[],this.previousShardIndex=0,e==null||(e instanceof Array||(e=[e]),e=e.map(n=>_t(n)?n.buffer:n),e.length===0))return;this.bufferUniformSize=e[0].byteLength;let t=0;for(let n=0;n<e.length;n++){let o=e[n];n!==e.length-1&&o.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=t+o.byteLength;this.shards.push({buffer:o,start:t,end:s}),t=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(e=0,t=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(e=isNaN(Number(e))?0:e,t=isNaN(Number(t))?0:t,e=Math.max(0,e),t=Math.min(this.byteLength,t),t<=e)return new ArrayBuffer(0);let n=this.findShardForByte(e);if(n===-1)throw new Error(`Could not find start shard for byte ${e}`);let o=t-e,s=new ArrayBuffer(o),a=new Uint8Array(s),u=0;for(let l=n;l<this.shards.length;l++){let i=this.shards[l],c=e+u-i.start,m=u,d=Math.min(t,i.end)-i.start,g=new Uint8Array(i.buffer,c,d-c);if(a.set(g,m),u+=g.length,t<i.end)break}return s}findShardForByte(e){if(this.shards.length===0||e<0||e>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(e/this.bufferUniformSize),this.previousShardIndex;function t(o){return e<o.start?-1:e>=o.end?1:0}if(t(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let n=GO(this.shards,t);return n===-1?-1:(this.previousShardIndex=n,this.previousShardIndex)}};function GO(r,e){let t=0,n=r.length;for(;t<=n;){let o=Math.floor((n-t)/2)+t,s=e(r[o]);if(s===0)return o;s<0?n=o:t=o+1}return-1}function $v(r){$().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}Nv($v);function Ar(){return C}function ie(r,e){return C.tidy(r,e)}function Qe(r){nc(r).forEach(t=>t.dispose())}function Vt(r){return C.keep(r)}function Av(r){return C.setBackend(r)}function Rv(){return C.ready()}function Dv(){return C.backendName}function sc(r,e,t=1){return C.registerBackend(r,e,t)}function Fv(){return C.backend}var oo=4;async function Mv(r,e){let t=[],n=[],o=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<o.length;++a){let u=o[a],l=Array.isArray(r)?r[a].tensor:r[u];if(l.dtype!=="float32"&&l.dtype!=="int32"&&l.dtype!=="bool"&&l.dtype!=="string"&&l.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${u}': ${l.dtype}`);let i={name:u,shape:l.shape,dtype:l.dtype};if(l.dtype==="string"){let p=new Promise(async c=>{let m=await l.bytes(),f=m.reduce((h,x)=>h+x.length,0)+oo*m.length,d=new Uint8Array(f),g=0;for(let h=0;h<m.length;h++){let x=m[h],v=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(v,g),g+=oo,d.set(x,g),g+=x.length}c(d)});n.push(p)}else n.push(l.data());e!=null&&(i.group=e),t.push(i)}let s=await Promise.all(n);return{data:qO(s),specs:t}}function ac(r,e){let t=new bt(r),n={},o=0;for(let s of e){let a=zO(s,(u,l)=>t.slice(o+u,o+l));n[s.name]=Lv(s,t.slice(o,o+a)),o+=a}return n}function zO(r,e){let t=de(r.shape),n;if("quantization"in r){let o=r.quantization;n=dn[o.dtype]}else if(r.dtype==="string"){let o=0;for(let s=0;s<t;s++)o+=oo+new Uint32Array(e(o,o+oo))[0];return o}else n=dn[r.dtype];return t*n}async function HO(r,e){let t=de(r.shape),n;if("quantization"in r){let o=r.quantization;n=dn[o.dtype]}else if(r.dtype==="string"){let o=0;for(let s=0;s<t;s++)o+=oo+new Uint32Array(await e(o,o+oo))[0];return o}else n=dn[r.dtype];return t*n}function Lv(r,e){let t=r.name,n=r.dtype,o=r.shape,s=de(o),a,u=0;if("quantization"in r){let l=r.quantization;if(l.dtype==="uint8"||l.dtype==="uint16"){if(!("min"in l&&"scale"in l))throw new Error(`Weight ${r.name} with quantization ${l.dtype} doesn't have corresponding metadata min and scale.`)}else if(l.dtype==="float16"){if(n!=="float32")throw new Error(`Weight ${r.name} is quantized with ${l.dtype} which only supports weights of type float32 not ${n}.`)}else throw new Error(`Weight ${r.name} has unknown quantization dtype ${l.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let i=dn[l.dtype],p=l.dtype==="uint8"?new Uint8Array(e):new Uint16Array(e);if(n==="float32")if(l.dtype==="uint8"||l.dtype==="uint16"){a=new Float32Array(p.length);for(let c=0;c<p.length;c++){let m=p[c];a[c]=m*l.scale+l.min}}else if(l.dtype==="float16")a=YO()(p);else throw new Error(`Unsupported quantization type ${l.dtype} for weight type float32.`);else if(n==="int32"){if(l.dtype!=="uint8"&&l.dtype!=="uint16")throw new Error(`Unsupported quantization type ${l.dtype} for weight type int32.`);a=new Int32Array(p.length);for(let c=0;c<p.length;c++){let m=p[c];a[c]=Math.round(m*l.scale+l.min)}}else throw new Error(`Unsupported dtype in weight '${t}': ${n}`);u+=s*i}else if(n==="string"){let l=de(r.shape);a=[];for(let i=0;i<l;i++){let p=new Uint32Array(e.slice(u,u+oo))[0];u+=oo;let c=new Uint8Array(e.slice(u,u+p));a.push(c),u+=p}}else{let l=dn[n];if(n==="float32")a=new Float32Array(e);else if(n==="int32")a=new Int32Array(e);else if(n==="bool")a=new Uint8Array(e);else if(n==="complex64"){a=new Float32Array(e);let i=new Float32Array(a.length/2),p=new Float32Array(a.length/2);for(let d=0;d<i.length;d++)i[d]=a[d*2],p[d]=a[d*2+1];let c=yt(i,o,"float32"),m=yt(p,o,"float32"),f=Bt(c,m);return c.dispose(),m.dispose(),f}else throw new Error(`Unsupported dtype in weight '${t}': ${n}`);u+=s*l}return yt(a,o,n)}async function Ov(r,e,t){let n=new Uint8Array(e);for(;n.byteLength<t;){let{done:o,value:s}=await r.read();if(o&&s==null){let u=t-n.byteLength;throw new Error(`Reader is done but ${u} bytes are still expected`)}let a=new Uint8Array(n.length+s.byteLength);a.set(n,0),a.set(new Uint8Array(s),n.length),n=a}return n.buffer}async function ic(r,e){let t={},n=r.getReader(),o=new ArrayBuffer(0);for(let s of e){let a=await HO(s,async(i,p)=>(o=await Ov(n,o,p),o.slice(i,p)));o=await Ov(n,o,a);let u=o.slice(0,a);o=o.slice(a);let l=Lv(s,u);if(t[s.name]=l,Dv()==="webgpu"){let i=Fv();"uploadToGPU"in i&&de(l.shape)>=$().get("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD")&&i.uploadToGPU(l.dataId)}}return t}function qO(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let e=0,t=[];r.forEach(s=>{if(e+=s.byteLength,t.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let n=new Uint8Array(e),o=0;return t.forEach(s=>{n.set(new Uint8Array(s.buffer),o),o+=s.byteLength}),n.buffer}var Jx=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function Pv(r){return Jx?Buffer.byteLength(r,"utf8"):new Blob([r]).size}function Bv(r){if(Jx)return Buffer.from(r).toString("base64");let e=new Uint8Array(r),t="";for(let n=0,o=e.length;n<o;n++)t+=String.fromCharCode(e[n]);return btoa(t)}function Vv(r){if(Jx){let n=Buffer.from(r,"base64");return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength)}let e=atob(r),t=new Uint8Array(e.length);for(let n=0;n<e.length;++n)t.set([e.charCodeAt(n)],n);return t.buffer}function Uv(r){return bt.join(r)}function ey(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let t=r.split("/");return t[t.length-1]}function uc(r,e){let t={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:e};return r.signature!=null&&(t.signature=r.signature),r.userDefinedMetadata!=null&&(t.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(t.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(t.initializerSignature=r.initializerSignature),r.trainingConfig!=null&&(t.trainingConfig=r.trainingConfig),t}function ty(r,e,t){let n={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(n.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!e)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!t)throw new Error("modelJSON has weightsManifest but weightData is null");n.weightSpecs=e,n.weightData=t}return r.signature!=null&&(n.signature=r.signature),r.userDefinedMetadata!=null&&(n.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(n.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(n.initializerSignature=r.initializerSignature),n}async function $i(r,e){let t,n;return r.weightsManifest!=null&&([t,n]=await e(r.weightsManifest)),ty(r,t,n)}function Br(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:Pv(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:Pv(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:new bt(r.weightData).byteLength}}function ju(r){let e=[];for(let t of r)e.push(...t.weights);return e}function KO(){let r=t=>{let n=t<<13,o=0;for(;(n&8388608)===0;)o-=8388608,n<<=1;return n&=-8388609,o+=947912704,n|o},e=new Uint32Array(2048);e[0]=0;for(let t=1;t<1024;t++)e[t]=r(t);for(let t=1024;t<2048;t++)e[t]=939524096+(t-1024<<13);return e}function jO(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let e=1;e<31;e++)r[e]=e<<23;for(let e=33;e<63;e++)r[e]=2147483648+(e-32<<23);return r}function XO(){let r=new Uint32Array(64);for(let e=0;e<64;e++)r[e]=1024;return r[0]=r[32]=0,r}function YO(){let r=KO(),e=jO(),t=XO();return n=>{let o=new ArrayBuffer(4*n.length),s=new Uint32Array(o);for(let a=0;a<n.length;a++){let u=n[a],l=r[t[u>>10]+(u&1023)]+e[u>>10];s[a]=l}return new Float32Array(o)}}var pt=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(e){r.getInstance().saveRouters.push(e)}static registerLoadRouter(e){r.getInstance().loadRouters.push(e)}static getSaveHandlers(e){return r.getHandlers(e,"save")}static getLoadHandlers(e,t){return r.getHandlers(e,"load",t)}static getHandlers(e,t,n){let o=[];return(t==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let u=a(e,n);u!==null&&o.push(u)}),o}},Wv=r=>pt.registerSaveRouter(r),Gv=r=>pt.registerLoadRouter(r),zv=r=>pt.getSaveHandlers(r),Hv=(r,e)=>pt.getLoadHandlers(r,e);var ry="tensorflowjs",ny=1,Ds="models_store",so="model_info_store";function qv(){if(!$().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,e=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(e==null)throw new Error("The current browser does not appear to support IndexedDB.");return e}function oy(r){let e=r.result;e.createObjectStore(Ds,{keyPath:"modelPath"}),e.createObjectStore(so,{keyPath:"modelPath"})}var Vr=class{constructor(e){if(this.indexedDB=qv(),e==null||!e)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=e}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,e)}async load(){return this.databaseAction(this.modelPath)}databaseAction(e,t){return new Promise((n,o)=>{let s=this.indexedDB.open(ry,ny);s.onupgradeneeded=()=>oy(s),s.onsuccess=()=>{let a=s.result;if(t==null){let u=a.transaction(Ds,"readonly"),i=u.objectStore(Ds).get(this.modelPath);i.onsuccess=()=>{if(i.result==null)return a.close(),o(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));n(i.result.modelArtifacts)},i.onerror=p=>(a.close(),o(i.error)),u.oncomplete=()=>a.close()}else{t.weightData=bt.join(t.weightData);let u=Br(t),l=a.transaction(so,"readwrite"),i=l.objectStore(so),p;try{p=i.put({modelPath:this.modelPath,modelArtifactsInfo:u})}catch(m){return o(m)}let c;p.onsuccess=()=>{c=a.transaction(Ds,"readwrite");let m=c.objectStore(Ds),f;try{f=m.put({modelPath:this.modelPath,modelArtifacts:t,modelArtifactsInfo:u})}catch(d){return o(d)}f.onsuccess=()=>n({modelArtifactsInfo:u}),f.onerror=d=>{i=l.objectStore(so);let g=i.delete(this.modelPath);g.onsuccess=()=>(a.close(),o(f.error)),g.onerror=h=>(a.close(),o(f.error))}},p.onerror=m=>(a.close(),o(p.error)),l.oncomplete=()=>{c==null?a.close():c.oncomplete=()=>a.close()}}},s.onerror=a=>o(s.error)})}};Vr.URL_SCHEME="indexeddb://";var Kv=r=>$().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Vr.URL_SCHEME)?QO(r.slice(Vr.URL_SCHEME.length)):null;pt.registerSaveRouter(Kv);pt.registerLoadRouter(Kv);function QO(r){return new Vr(r)}function ZO(r){return r.startsWith(Vr.URL_SCHEME)?r.slice(Vr.URL_SCHEME.length):r}var lc=class{constructor(){this.indexedDB=qv()}async listModels(){return new Promise((e,t)=>{let n=this.indexedDB.open(ry,ny);n.onupgradeneeded=()=>oy(n),n.onsuccess=()=>{let o=n.result,s=o.transaction(so,"readonly"),u=s.objectStore(so).getAll();u.onsuccess=()=>{let l={};for(let i of u.result)l[i.modelPath]=i.modelArtifactsInfo;e(l)},u.onerror=l=>(o.close(),t(u.error)),s.oncomplete=()=>o.close()},n.onerror=o=>t(n.error)})}async removeModel(e){return e=ZO(e),new Promise((t,n)=>{let o=this.indexedDB.open(ry,ny);o.onupgradeneeded=()=>oy(o),o.onsuccess=()=>{let s=o.result,a=s.transaction(so,"readwrite"),u=a.objectStore(so),l=u.get(e),i;l.onsuccess=()=>{if(l.result==null)return s.close(),n(new Error(`Cannot find model with path '${e}' in IndexedDB.`));{let p=u.delete(e),c=()=>{i=s.transaction(Ds,"readwrite");let f=i.objectStore(Ds).delete(e);f.onsuccess=()=>t(l.result.modelArtifactsInfo),f.onerror=d=>n(l.error)};p.onsuccess=c,p.onerror=m=>(c(),s.close(),n(l.error))}},l.onerror=p=>(s.close(),n(l.error)),a.oncomplete=()=>{i==null?s.close():i.oncomplete=()=>s.close()}},o.onerror=s=>n(o.error)})}};var hn="/",Ai="tensorflowjs_models",jv="info",JO="model_topology",eP="weight_specs",tP="weight_data",rP="model_metadata";function Xv(r){return{info:[Ai,r,jv].join(hn),topology:[Ai,r,JO].join(hn),weightSpecs:[Ai,r,eP].join(hn),weightData:[Ai,r,tP].join(hn),modelMetadata:[Ai,r,rP].join(hn)}}function Yv(r){for(let e of Object.values(r))window.localStorage.removeItem(e)}function nP(r){let e=r.split(hn);if(e.length<3)throw new Error(`Invalid key format: ${r}`);return e.slice(1,e.length-1).join(hn)}function oP(r){return r.startsWith(Ur.URL_SCHEME)?r.slice(Ur.URL_SCHEME.length):r}var Ur=class{constructor(e){if(!$().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,e==null||!e)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=e,this.keys=Xv(this.modelPath)}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let t=JSON.stringify(e.modelTopology),n=JSON.stringify(e.weightSpecs),o=Br(e),s=bt.join(e.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(o)),this.LS.setItem(this.keys.topology,t),this.LS.setItem(this.keys.weightSpecs,n),this.LS.setItem(this.keys.weightData,Bv(s));let a={format:e.format,generatedBy:e.generatedBy,convertedBy:e.convertedBy,signature:e.signature!=null?e.signature:void 0,userDefinedMetadata:e.userDefinedMetadata!=null?e.userDefinedMetadata:void 0,modelInitializer:e.modelInitializer!=null?e.modelInitializer:void 0,initializerSignature:e.initializerSignature!=null?e.initializerSignature:void 0,trainingConfig:e.trainingConfig!=null?e.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(a)),{modelArtifactsInfo:o}}catch{throw Yv(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${o.modelTopologyBytes}, weightSpecsBytes=${o.weightSpecsBytes}, weightDataBytes=${o.weightDataBytes}.`)}}}async load(){let e=JSON.parse(this.LS.getItem(this.keys.info));if(e==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(e.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let t={},n=JSON.parse(this.LS.getItem(this.keys.topology));if(n==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);t.modelTopology=n;let o=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(o==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);t.weightSpecs=o;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let u=JSON.parse(s);t.format=u.format,t.generatedBy=u.generatedBy,t.convertedBy=u.convertedBy,u.signature!=null&&(t.signature=u.signature),u.userDefinedMetadata!=null&&(t.userDefinedMetadata=u.userDefinedMetadata),u.modelInitializer!=null&&(t.modelInitializer=u.modelInitializer),u.initializerSignature!=null&&(t.initializerSignature=u.initializerSignature),u.trainingConfig!=null&&(t.trainingConfig=u.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return t.weightData=Vv(a),t}};Ur.URL_SCHEME="localstorage://";var Qv=r=>$().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Ur.URL_SCHEME)?sP(r.slice(Ur.URL_SCHEME.length)):null;pt.registerSaveRouter(Qv);pt.registerLoadRouter(Qv);function sP(r){return new Ur(r)}var pc=class{constructor(){_($().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),_(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let e={},t=Ai+hn,n=hn+jv;for(let o=0;o<this.LS.length;++o){let s=this.LS.key(o);if(s.startsWith(t)&&s.endsWith(n)){let a=nP(s);e[a]=JSON.parse(this.LS.getItem(s))}}return e}async removeModel(e){e=oP(e);let t=Xv(e);if(this.LS.getItem(t.info)==null)throw new Error(`Cannot find model at path '${e}'`);let n=JSON.parse(this.LS.getItem(t.info));return Yv(t),n}};var Ri="://",Rr=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(e,t){_(e!=null,()=>"scheme must not be undefined or null."),e.endsWith(Ri)&&(e=e.slice(0,e.indexOf(Ri))),_(e.length>0,()=>"scheme must not be an empty string.");let n=r.getInstance();_(n.managers[e]==null,()=>`A model store manager is already registered for scheme '${e}'.`),n.managers[e]=t}static getManager(e){let t=r.getInstance().managers[e];if(t==null)throw new Error(`Cannot find model manager for scheme '${e}'`);return t}static getSchemes(){return Object.keys(r.getInstance().managers)}};function cc(r){if(r.indexOf(Ri)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${Rr.getSchemes().join(",")}`);return{scheme:r.split(Ri)[0],path:r.split(Ri)[1]}}async function Zv(r,e,t=!1){_(r!==e,()=>`Old path and new path are the same: '${r}'`);let n=pt.getLoadHandlers(r);_(n.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),_(n.length<2,()=>`Copying failed because more than one (${n.length}) load handlers for source URL ${r}.`);let o=n[0],s=pt.getSaveHandlers(e);_(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${e}.`),_(s.length<2,()=>`Copying failed because more than one (${n.length}) save handlers for destination URL ${e}.`);let a=s[0],u=cc(r).scheme,l=cc(r).path,i=u===cc(r).scheme,p=await o.load();t&&i&&await Rr.getManager(u).removeModel(l);let c=await a.save(p);return t&&!i&&await Rr.getManager(u).removeModel(l),c.modelArtifactsInfo}async function Jv(){let r=Rr.getSchemes(),e={};for(let t of r){let n=await Rr.getManager(t).listModels();for(let o in n){let s=t+Ri+o;e[s]=n[o]}}return e}async function e0(r){let e=cc(r);return Rr.getManager(e.scheme).removeModel(e.path)}async function t0(r,e){return Zv(r,e,!1)}async function r0(r,e){return Zv(r,e,!0)}var sy=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(e,t){return fetch(e,t)}now(){return performance.now()}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${t}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(e)}decode(e,t){return new TextDecoder(t).decode(e)}setTimeoutCustom(e,t){if(typeof window>"u"||!$().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(e,t);return}this.functionRefs.push(e),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},t),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",n=>{if(n.source===window&&n.data.name===this.messageName){n.stopPropagation();let o=this.functionRefs[n.data.index];o(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(e){return Yp(e)}};if($().get("IS_BROWSER")){$().setPlatform("browser",new sy);try{Rr.registerManager(Ur.URL_SCHEME,new pc)}catch{}try{Rr.registerManager(Vr.URL_SCHEME,new lc)}catch{}}var aP={importFetch:()=>n0()},ay;var iy=class{constructor(){this.util=o0(),this.textEncoder=new this.util.TextEncoder}fetch(e,t){return $().global.fetch!=null?$().global.fetch(e,t):(ay==null&&(ay=aP.importFetch()),ay(e,t))}now(){let e=process.hrtime();return e[0]*1e3+e[1]/1e6}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${t}`);return this.textEncoder.encode(e)}decode(e,t){return e.length===0?"":new this.util.TextDecoder(t).decode(e)}isTypedArray(e){return this.util.types.isFloat32Array(e)||this.util.types.isInt32Array(e)||this.util.types.isUint8Array(e)||this.util.types.isUint8ClampedArray(e)}};$().get("IS_NODE")&&!$().get("IS_BROWSER")&&$().setPlatform("node",new iy);function he(r,e="float32",t){return e=e||"float32",Le(r),new mr(r,e,t)}function iP(r,e){let t=w(r,"x","cast");if(!Tx(e))throw new Error(`Failed to cast to unknown dtype ${e}`);if(e==="string"&&t.dtype!=="string"||e!=="string"&&t.dtype==="string")throw new Error("Only strings can be casted to strings");let n={x:t},o={dtype:e};return C.runKernel(un,n,o)}var ge=S({cast_:iP});function uP(r){let t={x:w(r,"x","clone","string_or_numeric")};return C.runKernel(ln,t)}var tr=S({clone_:uP});function mc(r,e=!1){console.log(r.toString(e))}Xx();var lP={buffer:he,cast:ge,clone:tr,print:mc};Cv(lP);function pP(r,e){let t=w(r,"a","add"),n=w(e,"b","add");[t,n]=me(t,n);let o={a:t,b:n};return C.runKernel("Add",o)}var Q=S({add_:pP});function cP(r,e){let t=w(r,"a","floorDiv"),n=w(e,"b","floorDiv");[t,n]=me(t,n);let o={a:t,b:n};return C.runKernel(Mn,o)}var fc=S({floorDiv_:cP});function mP(r,e){let t=w(r,"a","div"),n=w(e,"b","div");if([t,n]=me(t,n),t.dtype==="int32"&&n.dtype==="int32")return fc(t,n);let o={a:t,b:n},s={};return C.runKernel(La,o,s)}var xe=S({div_:mP});function fP(r,e){let t=w(r,"a","mul"),n=w(e,"b","mul");[t,n]=me(t,n);let o={a:t,b:n};return C.runKernel(zn,o)}var U=S({mul_:fP});function dP(r){let e=w(r,"x","abs");if(e.dtype==="complex64"){let t={x:e};return C.runKernel(Fp,t)}else{let t={x:e};return C.runKernel("Abs",t)}}var ft=S({abs_:dP});function hP(r){let t={x:w(r,"x","acos")};return C.runKernel(Sa,t)}var s0=S({acos_:hP});function gP(r){let t={x:w(r,"x","acosh")};return C.runKernel(Ia,t)}var a0=S({acosh_:gP});function xP(r){_(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),_(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let e=r.map((o,s)=>w(o,`tensors${s}`,"addN")),t=e[0];e.forEach(o=>{if(o.dtype!==t.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),e.forEach(o=>{if(!Zt(o.shape,t.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let n=e;return C.runKernel(Oo,n)}var i0=S({addN_:xP});function yP(r,e=null,t=!1){let o={x:w(r,"x","all","bool")},s={axis:e,keepDims:t};return C.runKernel("All",o,s)}var u0=S({all_:yP});function bP(r,e=null,t=!1){let o={x:w(r,"x","any","bool")},s={axis:e,keepDims:t};return C.runKernel("Any",o,s)}var l0=S({any_:bP});function wP(r,e=0){let n={x:w(r,"x","argMax")},o={axis:e};return C.runKernel(Ca,n,o)}var p0=S({argMax_:wP});function vP(r,e=0){let n={x:w(r,"x","argMin")},o={axis:e};return C.runKernel(Na,n,o)}var c0=S({argMin_:vP});function SP(r){let t={x:w(r,"x","asin")};return C.runKernel(Ta,t)}var m0=S({asin_:SP});function IP(r){let t={x:w(r,"x","asinh")};return C.runKernel(_a,t)}var f0=S({asinh_:IP});function CP(r){let t={x:w(r,"x","atan")};return C.runKernel(ka,t)}var d0=S({atan_:CP});function NP(r,e){let t=w(r,"a","atan2"),n=w(e,"b","atan2");[t,n]=me(t,n);let o={a:t,b:n};return C.runKernel($a,o)}var h0=S({atan2_:NP});function TP(r){let t={x:w(r,"x","atanh")};return C.runKernel(Ea,t)}var g0=S({atanh_:TP});function _P(r,e,t,n,o="NHWC",s){let a=r[3],u=[...e,a],l=y0(o);return Os(r,u,t,s,n,null,null,l)}function ly(r,e,t,n,o,s,a="channelsLast"){let[u,l]=Qu(e),i;if(a==="channelsLast")i=[u,l,r[3],r[3]];else if(a==="channelsFirst")i=[u,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return Os(r,i,t,n,o,s,!1,a)}function kP(r,e,t,n,o,s,a="NDHWC"){let[u,l,i]=uy(e),p,c;if(a==="NDHWC")c="channelsLast",p=[u,l,i,r[4],r[4]];else if(a==="NCDHW")c="channelsFirst",p=[u,l,i,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return x0(r,p,t,n,o,!1,c,s)}function Os(r,e,t,n,o,s,a=!1,u="channelsLast"){let[l,i,p,c]=[-1,-1,-1,-1];if(u==="channelsLast")[l,i,p,c]=r;else if(u==="channelsFirst")[l,c,i,p]=r;else throw new Error(`Unknown dataFormat ${u}`);let[m,f,,d]=e,[g,h]=Qu(t),[x,v]=Qu(n),I=Fi(m,x),T=Fi(f,v),{padInfo:k,outHeight:A,outWidth:D}=AP(o,i,p,g,h,I,T,s,u),F=a?d*c:d,R;return u==="channelsFirst"?R=[l,F,A,D]:u==="channelsLast"&&(R=[l,A,D,F]),{batchSize:l,dataFormat:u,inHeight:i,inWidth:p,inChannels:c,outHeight:A,outWidth:D,outChannels:F,padInfo:k,strideHeight:g,strideWidth:h,filterHeight:m,filterWidth:f,effectiveFilterHeight:I,effectiveFilterWidth:T,dilationHeight:x,dilationWidth:v,inShape:r,outShape:R,filterShape:e}}function x0(r,e,t,n,o,s=!1,a="channelsLast",u){let[l,i,p,c,m]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[l,i,p,c,m]=r;else if(a==="channelsFirst")[l,m,i,p,c]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,d,g,,h]=e,[x,v,I]=uy(t),[T,k,A]=uy(n),D=Fi(f,T),F=Fi(d,k),R=Fi(g,A),{padInfo:O,outDepth:B,outHeight:G,outWidth:K}=RP(o,i,p,c,x,v,I,D,F,R,u),oe=s?h*m:h,ue;return a==="channelsFirst"?ue=[l,oe,B,G,K]:a==="channelsLast"&&(ue=[l,B,G,K,oe]),{batchSize:l,dataFormat:a,inDepth:i,inHeight:p,inWidth:c,inChannels:m,outDepth:B,outHeight:G,outWidth:K,outChannels:oe,padInfo:O,strideDepth:x,strideHeight:v,strideWidth:I,filterDepth:f,filterHeight:d,filterWidth:g,effectiveFilterDepth:D,effectiveFilterHeight:F,effectiveFilterWidth:R,dilationDepth:T,dilationHeight:k,dilationWidth:A,inShape:r,outShape:ue,filterShape:e}}function EP(r,e,t,n,o){n==null&&(n=py(r,e,t));let s=r[0],a=r[1],u=Zu((s-e+2*n)/t+1,o),l=Zu((a-e+2*n)/t+1,o);return[u,l]}function $P(r,e,t,n,o,s){o==null&&(o=py(r,e[0],n[0]));let a=[0,0,0,t];for(let u=0;u<3;u++)r[u]+2*o>=e[u]&&(a[u]=Zu((r[u]-e[u]+2*o)/n[u]+1,s));return a}function py(r,e,t,n=1){let o=Fi(e,n);return Math.floor((r[0]*(t-1)-t+o)/2)}function Qu(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function uy(r){return typeof r=="number"?[r,r,r]:r}function Fi(r,e){return e<=1?r:r+(r-1)*(e-1)}function AP(r,e,t,n,o,s,a,u,l){let i,p,c;if(typeof r=="number"){i={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=EP([e,t],s,n,r,u);p=f[0],c=f[1]}else if(r==="same"){p=Math.ceil(e/n),c=Math.ceil(t/o);let m=Math.max(0,(p-1)*n+s-e),f=Math.max(0,(c-1)*o+a-t),d=Math.floor(m/2),g=m-d,h=Math.floor(f/2),x=f-h;i={top:d,bottom:g,left:h,right:x,type:"SAME"}}else if(r==="valid")i={top:0,bottom:0,left:0,right:0,type:"VALID"},p=Math.ceil((e-s+1)/n),c=Math.ceil((t-a+1)/o);else if(typeof r=="object"){let m=l==="channelsLast"?r[1][0]:r[2][0],f=l==="channelsLast"?r[1][1]:r[2][1],d=l==="channelsLast"?r[2][0]:r[3][0],g=l==="channelsLast"?r[2][1]:r[3][1];i={top:m,bottom:f,left:d,right:g,type:m===0&&f===0&&d===0&&g===0?"VALID":"EXPLICIT"},p=Zu((e-s+m+f)/n+1,u),c=Zu((t-a+d+g)/o+1,u)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:i,outHeight:p,outWidth:c}}function RP(r,e,t,n,o,s,a,u,l,i,p){let c,m,f,d;if(r==="valid"&&(r=0),typeof r=="number"){c={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let h=$P([e,t,n,1],[u,l,i],1,[o,s,a],r,p);m=h[0],f=h[1],d=h[2]}else if(r==="same"){m=Math.ceil(e/o),f=Math.ceil(t/s),d=Math.ceil(n/a);let g=(m-1)*o+u-e,h=(f-1)*s+l-t,x=(d-1)*a+i-n,v=Math.floor(g/2),I=g-v,T=Math.floor(h/2),k=h-T,A=Math.floor(x/2),D=x-A;c={top:T,bottom:k,left:A,right:D,front:v,back:I,type:"SAME"}}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:c,outDepth:m,outHeight:f,outWidth:d}}function Zu(r,e){if(!e)return Math.trunc(r);switch(e){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${e}`)}}function Fs(r){let[e,t,n]=Qu(r);return e===1&&t===1&&n===1}function Et(r,e){return Fs(r)||Fs(e)}function Wr(r){return Qu(r).every(e=>e>0)}function y0(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function et(r,e,t){if(t!=null){if(typeof e=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);if(typeof e=="number")_(an(e),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);else if(typeof e=="object")e.forEach(n=>{n.forEach(o=>{_(an(o),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${o}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${e}`)}}function DP(r,e){let n={x:w(r,"x","reshape","string_or_numeric")},o={shape:e};return C.runKernel(ri,n,o)}var M=S({reshape_:DP});function FP(r,e,t,n,o){let s=w(r,"x","avgPool","float32"),a=1;_(Et(t,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${t} and dilations '${a}'`);let u=s,l=!1;s.rank===3&&(l=!0,u=M(s,[1,s.shape[0],s.shape[1],s.shape[2]])),_(u.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${u.rank}.`),et("avgPool",n,o);let i={x:u},p={filterSize:e,strides:t,pad:n,dimRoundingMode:o},c=C.runKernel(Po,i,p);return c=ge(c,s.dtype),l?M(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var Oi=S({avgPool_:FP});function OP(r,e,t,n,o,s="NDHWC"){let a=w(r,"x","avgPool3d","float32"),u=a,l=!1;a.rank===4&&(l=!0,u=M(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),_(u.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${u.rank}.`),_(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),_(typeof t=="number"&&t>0||Array.isArray(t)&&t[0]>0&&t[1]>0&&t[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${t}'`),et("avgPool3d",n,o);let i={x:u},p={filterSize:e,strides:t,pad:n,dimRoundingMode:o,dataFormat:s},c=C.runKernel(Aa,i,p);return c=ge(c,u.dtype),l?M(c,[c.shape[1],c.shape[2],c.shape[3],c.shape[4]]):c}var b0=S({avgPool3d_:OP});function PP(r,e=0){_(r.length>=1,()=>"Pass at least one tensor to concat");let t=Rs(r,"tensors","concat","string_or_numeric");if(t[0].dtype==="complex64"&&t.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),t.length===1)return tr(t[0]);let n=t,o={axis:e};return C.runKernel(Fa,n,o)}var Oe=S({concat_:PP});function MP(r,e,t=!1,n=!1){let o=w(r,"a","matMul"),s=w(e,"b","matMul");[o,s]=me(o,s);let a={a:o,b:s},u={transposeA:t,transposeB:n};return C.runKernel(Mo,a,u)}var Ce=S({matMul_:MP});function LP(r){let t={x:w(r,"x","sigmoid","float32")};return C.runKernel(jn,t)}var zr=S({sigmoid_:LP});function BP(r,e,t){let n=w(r,"x","slice","string_or_numeric");if(n.rank===0)throw new Error("Slicing scalar is not possible");let o={x:n},s={begin:e,size:t};return C.runKernel(xs,o,s)}var we=S({slice_:BP});function VP(r){let t={x:w(r,"x","tanh","float32")};return C.runKernel(bi,t)}var Ju=S({tanh_:VP});function UP(r,e,t,n,o,s){let a=w(r,"forgetBias","basicLSTMCell"),u=w(e,"lstmKernel","basicLSTMCell"),l=w(t,"lstmBias","basicLSTMCell"),i=w(n,"data","basicLSTMCell"),p=w(o,"c","basicLSTMCell"),c=w(s,"h","basicLSTMCell"),m=Oe([i,c],1),f=Ce(m,u),d=Q(f,l),g=d.shape[0],h=d.shape[1]/4,x=[g,h],v=we(d,[0,0],x),I=we(d,[0,h],x),T=we(d,[0,h*2],x),k=we(d,[0,h*3],x),A=Q(U(zr(v),Ju(I)),U(p,zr(Q(a,T)))),D=U(Ju(A),zr(k));return[A,D]}var w0=S({basicLSTMCell_:UP});function WP(r,e,t){let n=w(r,"x","batchToSpaceND"),o=e.reduce((u,l)=>u*l);_(n.rank>=1+e.length,()=>`input rank is ${n.rank} but should be > than blockShape.length ${e.length}`),_(t.length===e.length,()=>`crops.length is ${t.length} but should be equal to blockShape.length  ${e.length}`),_(n.shape[0]%o===0,()=>`input tensor batch is ${n.shape[0]} but is not divisible by the product of the elements of blockShape ${e.join(" * ")} === ${o}`);let s={x:n},a={blockShape:e,crops:t};return C.runKernel(Ra,s,a)}var dc=S({batchToSpaceND_:WP});function v0(r){let e;return r.rank===0||r.rank===1?e=M(r,[1,1,1,r.size]):r.rank===2?e=M(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?e=M(r,[1,r.shape[0],r.shape[1],r.shape[2]]):e=r,e}function GP(r,e,t,n,o,s){s==null&&(s=.001);let a=w(r,"x","batchNorm"),u=w(e,"mean","batchNorm"),l=w(t,"variance","batchNorm"),i;o!=null&&(i=w(o,"scale","batchNorm"));let p;n!=null&&(p=w(n,"offset","batchNorm")),_(u.rank===l.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),_(p==null||u.rank===p.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),_(i==null||u.rank===i.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:v0(a),scale:i,offset:p,mean:u,variance:l},f={varianceEpsilon:s},d=C.runKernel(Qo,m,f);return M(d,a.shape)}var ao=S({batchNorm_:GP});function zP(r,e,t,n,o,s){let a=w(r,"x","batchNorm"),u=w(e,"mean","batchNorm"),l=w(t,"variance","batchNorm"),i;o!=null&&(i=w(o,"scale","batchNorm"));let p;return n!=null&&(p=w(n,"offset","batchNorm")),_(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),_(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${u.rank}.`),_(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${l.rank}.`),i!=null&&_(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${i.rank}.`),p!=null&&_(p.rank===2||p.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${p.rank}.`),ao(a,u,l,p,i,s)}var S0=S({batchNorm2d_:zP});function HP(r,e,t,n,o,s){let a=w(r,"x","batchNorm"),u=w(e,"mean","batchNorm"),l=w(t,"variance","batchNorm"),i;o!=null&&(i=w(o,"scale","batchNorm"));let p;return n!=null&&(p=w(n,"offset","batchNorm")),_(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),_(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${u.rank}.`),_(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${l.rank}.`),i!=null&&_(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${i.rank}.`),p!=null&&_(p.rank===3||p.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${p.rank}.`),ao(a,u,l,p,i,s)}var I0=S({batchNorm3d_:HP});function qP(r,e,t,n,o,s){let a=w(r,"x","batchNorm"),u=w(e,"mean","batchNorm"),l=w(t,"variance","batchNorm"),i;o!=null&&(i=w(o,"scale","batchNorm"));let p;return n!=null&&(p=w(n,"offset","batchNorm")),_(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),_(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${u.rank}.`),_(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${l.rank}.`),i!=null&&_(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${i.rank}.`),p!=null&&_(p.rank===4||p.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${p.rank}.`),ao(a,u,l,p,i,s)}var C0=S({batchNorm4d_:qP});function KP(r,e,t){let n=w(r,"x","bincount"),o=w(e,"weights","bincount");_(n.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${n.dtype}`),_(t>=0,()=>`size must be non-negative, but got ${t}.`),_(o.size===n.size||o.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${n.shape}, weights shape: ${o.shape}.`);let s={x:n,weights:o},a={size:t};return C.runKernel(Lo,s,a)}var hc=S({bincount_:KP});function jP(r,e){let t=w(r,"x","bitwiseAnd"),n=w(e,"y","bitwiseAnd");if(!Zt(t.shape,n.shape))throw new Error(`BitwiseAnd: Tensors must have the same shape. x: ${t.shape}, y: ${n.shape}`);if(t.dtype!=="int32"||n.dtype!=="int32")throw new Error(`BitwiseAnd: Only supports 'int32' values in tensor, found type of x: ${t.dtype} and type of y: ${n.dtype}`);let o={a:t,b:n};return C.runKernel(Rn,o)}var N0=S({bitwiseAnd_:jP});function XP(r,e){let t=w(r,"s0","broadcastArgs","int32"),n=w(e,"s1","broadcastArgs","int32");if(t.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${t.rank}`);if(n.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${n.rank}`);let o={s0:t,s1:n};return C.runKernel(Da,o)}var T0=S({broadcastArgs_:XP});function YP(r,e){let t=w(r,"broadcastTo","x"),n=t.shape;if(Le(e),e.length<t.rank)throw new Error(`broadcastTo(): shape.length=${e.length} < input.rank=${t.rank}.`);if(e.length>t.rank){let i=t.shape.slice();for(;i.length<e.length;)i.unshift(1);t=M(t,i)}let o=t.shape,s=Array.from(e);for(let i=e.length-1;i>=0;i--)if(o[i]===e[i])s[i]=1;else if(t.shape[i]!==1)throw new Error(`broadcastTo(): [${n}] cannot be broadcast to [${e}].`);if(s.map((i,p)=>i>1?p:-1).filter(i=>i>=0).length===0)return tr(t);let u={x:t},l={reps:s};return C.runKernel(pn,u,l)}var io=S({broadcastTo_:YP});function QP(r){let t={x:w(r,"x","ceil","float32")};return C.runKernel(Dn,t)}var _0=S({ceil_:QP});function Hr(r,e,t){Le(r),t=t||An(e);let n={shape:r,value:e,dtype:t};return C.runKernel(Va,{},n)}function ZP(r,e,t){let n=w(r,"x","clipByValue");if(_(e<=t,()=>`Error in clip: min (${e}) must be less than or equal to max (${t}).`),e===t)return Hr(n.shape,e,n.dtype);let o={x:n},s={clipValueMin:e,clipValueMax:t};return C.runKernel(Bo,o,s)}var k0=S({clipByValue_:ZP});function JP(r){return Oe(r,0)}var E0=S({concat1d_:JP});function eM(r,e){return Oe(r,e)}var $0=S({concat2d_:eM});function tM(r,e){return Oe(r,e)}var A0=S({concat3d_:tM});function rM(r,e){return Oe(r,e)}var R0=S({concat4d_:rM});function nM(r,e,t,n,o="NHWC",s=[1,1],a){let u=w(r,"x","conv2d","float32"),l=w(e,"filter","conv2d","float32"),i=u,p=!1;u.rank===3&&(p=!0,i=M(u,[1,u.shape[0],u.shape[1],u.shape[2]])),_(i.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${i.rank}.`),_(l.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${l.rank}.`),et("conv2d",n,a);let c=o==="NHWC"?i.shape[3]:i.shape[1];_(c===l.shape[2],()=>`Error in conv2d: depth of input (${c}) must match input depth for filter ${l.shape[2]}.`),_(Et(t,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),_(Wr(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),_(Wr(t),()=>"Error in conv2D: Strides should be larger than 0.");let m={x:i,filter:l},f={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a},d=C.runKernel(Vo,m,f);return p?M(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var uo=S({conv2d_:nM});function oM(r,e,t,n,o="NWC",s=1,a){let u=w(r,"x","conv1d"),l=w(e,"filter","conv1d"),i=u,p=!1;u.rank===2&&(p=!0,i=M(u,[1,u.shape[0],u.shape[1]])),_(i.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${i.rank}.`),_(l.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${l.rank}.`),et("conv1d",n,a),_(i.shape[2]===l.shape[1],()=>`Error in conv1d: depth of input (${i.shape[2]}) must match input depth for filter ${l.shape[1]}.`),_(Et(t,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${t} and dilation '${s}'`),_(Wr(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),_(Wr(t),()=>"Error in conv1D: Stride should be larger than 0."),_(o==="NWC",()=>`Error in conv1d: got dataFormat of ${o} but only NWC is currently supported.`);let c=M(l,[1,l.shape[0],l.shape[1],l.shape[2]]),m=M(i,[i.shape[0],1,i.shape[1],i.shape[2]]),h=uo(m,c,[1,t],n,"NHWC",[1,s],a);return p?M(h,[h.shape[2],h.shape[3]]):M(h,[h.shape[0],h.shape[2],h.shape[3]])}var D0=S({conv1d_:oM});function sM(r,e,t,n,o,s="NHWC",a){_(r.length===e.rank,()=>`Length of inShape (${r.length}) and rank of dy (${e.rank}) must match`);let u=r,l=e,i=!1;e.rank===3&&(i=!0,l=M(e,[1,e.shape[0],e.shape[1],e.shape[2]]),u=[1,r[0],r[1],r[2]]),_(u.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${u.length}.`),_(l.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${l.rank}`),_(t.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${t.rank}`);let p=s==="NHWC"?u[3]:u[1],c=s==="NHWC"?l.shape[3]:l.shape[1];_(p===t.shape[2],()=>`Error in conv2dDerInput: depth of input (${p}) must match input depth for filter ${t.shape[2]}.`),_(c===t.shape[3],()=>`Error in conv2dDerInput: depth of output (${c}) must match output depth for filter ${t.shape[3]}.`),et("conv2dDerInput",o,a);let m={dy:l,filter:t},f={strides:n,pad:o,dataFormat:s,dimRoundingMode:a,inputShape:u},d=C.runKernel(Uo,m,f);return i?M(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var gc=S({conv2DBackpropInput_:sM});function aM(r,e,t,n,o,s){let a=w(r,"x","conv2dTranspose"),u=w(e,"filter","conv2dTranspose");return gc(t,a,u,n,o,"NHWC",s)}var F0=S({conv2dTranspose_:aM});function iM(r,e,t,n,o="NDHWC",s=[1,1,1]){let a=w(r,"x","conv3d"),u=w(e,"filter","conv3d"),l=a,i=!1;a.rank===4&&(i=!0,l=M(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),_(l.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${l.rank}.`),_(u.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${u.rank}.`),_(l.shape[4]===u.shape[3],()=>`Error in conv3d: depth of input (${l.shape[4]}) must match input depth for filter ${u.shape[3]}.`),_(Et(t,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),_(o==="NDHWC",()=>`Error in conv3d: got dataFormat of ${o} but only NDHWC is currently supported.`),_(Wr(s),()=>"Error in conv3D: Dilated rates should be larger than 0."),_(Wr(t),()=>"Error in conv3D: Strides should be larger than 0.");let p={x:l,filter:u},c={strides:t,pad:n,dataFormat:o,dilations:s},m=C.runKernel(Wo,p,c);return i?M(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var O0=S({conv3d_:iM});function uM(r,e,t,n,o){_(r.length===e.rank,()=>`Length of inShape (${r.length}) and rank of dy (${e.rank}) must match`);let s=r,a=e,u=!1;e.rank===4&&(u=!0,a=M(e,[1,e.shape[0],e.shape[1],e.shape[2],e.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let l=s[4],i=a.shape[4];_(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),_(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),_(t.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${t.rank}`),_(l===t.shape[3],()=>`Error in conv3dDerInput: depth of input (${l}) must match input depth for filter ${t.shape[3]}.`),_(i===t.shape[4],()=>`Error in conv3dDerInput: depth of output (${i}) must match output depth for filter ${t.shape[4]}.`);let p={dy:a,filter:t},c={pad:o,strides:n,inputShape:s},m=C.runKernel(Go,p,c);return u?M(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var P0=S({conv3DBackpropInput_:uM});function lM(r,e,t,n,o){let s=w(r,"x","conv3dTranspose"),a=w(e,"filter","conv3dTranspose");return P0(t,s,a,n,o)}var M0=S({conv3dTranspose_:lM});function pM(r){let t={x:w(r,"x","cos","float32")};return C.runKernel("Cos",t)}var L0=S({cos_:pM});function cM(r){let t={x:w(r,"x","cosh","float32")};return C.runKernel(Oa,t)}var B0=S({cosh_:cM});function mM(r,e=0,t=!1,n=!1){let s={x:w(r,"x","cumprod")},a={axis:e,exclusive:t,reverse:n};return C.runKernel(zo,s,a)}var V0=S({cumprod_:mM});function fM(r,e=0,t=!1,n=!1){let s={x:w(r,"x","cumsum")},a={axis:e,exclusive:t,reverse:n};return C.runKernel(Ho,s,a)}var U0=S({cumsum_:fM});function dM(r,e,t,n=!1){let o=w(r,"x","denseBincount"),s=w(e,"weights","denseBincount");_(o.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${o.dtype}`),_(o.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${o.rank}.`),_(t>=0,()=>`size must be non-negative, but got ${t}.`),_(s.size===o.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${o.shape}, weights shape: ${s.shape}.`);let a={x:o,weights:s},u={size:t,binaryOutput:n};return C.runKernel(Pa,a,u)}var W0=S({denseBincount_:dM});function hM(r,e,t="NHWC"){let n=w(r,"x","depthToSpace","float32"),o=t==="NHWC"?n.shape[1]:n.shape[2],s=t==="NHWC"?n.shape[2]:n.shape[3],a=t==="NHWC"?n.shape[3]:n.shape[1];_(e>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${e}`),_(o*e>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${o} and ${e}  for depthToSpace with input shape
    ${n.shape}`),_(s*e>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${e} for depthToSpace with input shape
        ${n.shape}`),_(a%(e*e)===0,()=>`Dimension size must be evenly divisible by ${e*e} but is ${a} for depthToSpace with input shape ${n.shape}`);let u={x:n},l={blockSize:e,dataFormat:t};return C.runKernel(Ko,u,l)}var G0=S({depthToSpace_:hM});function gM(r,e,t,n,o="NHWC",s=[1,1],a){let u=w(r,"x","depthwiseConv2d","float32"),l=w(e,"filter","depthwiseConv2d","float32"),i=u,p=!1;u.rank===3&&(p=!0,i=M(u,[1,u.shape[0],u.shape[1],u.shape[2]])),_(i.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${i.rank}.`),_(l.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${l.rank}.`);let c=o==="NHWC"?i.shape[3]:i.shape[1];_(c===l.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${c}) must match the inChannels dimension in filter ${l.shape[2]}.`),et("depthwiseConv2d",n,a);let m={x:i,filter:l},f={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a},d=C.runKernel(jo,m,f);return p?M(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Pi=S({depthwiseConv2d_:gM});function xM(r){let t={x:w(r,"x","diag")};return C.runKernel(Ma,t)}var z0=S({diag_:xM});function yM(r,e,t,n,o=[1,1],s="NHWC"){let a=w(r,"x","dilation2d"),u=w(e,"filter","dilation2d");_(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),_(u.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${u.rank}.`),_(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let l=a,i=!1;a.rank===3&&(l=M(a,[1,a.shape[0],a.shape[1],a.shape[2]]),i=!0),_(l.shape[3]===u.shape[2],()=>`Error in dilation2d:  input and filter must have the same depth: ${l.shape[3]} vs ${u.shape[2]}`);let p={x:l,filter:u},c={strides:t,pad:n,dilations:o},m=C.runKernel(Xo,p,c);return i?M(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var H0=S({dilation2d_:yM});var Sr={};$e(Sr,{assertAndGetBroadcastShape:()=>Ie,getBroadcastDims:()=>q0,getReductionAxes:()=>yc});function q0(r,e){let t=r.length,n=[];for(let o=0;o<t;o++){let s=t-1-o,a=r[s]||1;(e[e.length-1-o]||1)>1&&a===1&&n.unshift(s)}return n}function yc(r,e){let t=[];for(let n=0;n<e.length;n++){let o=r[r.length-n-1],s=e.length-n-1,a=e[s];(o==null||o===1&&a>1)&&t.unshift(s)}return t}function Ie(r,e){let t=Math.max(r.length,e.length),n=new Array(t);for(let o=0;o<t;o++){let s=r[r.length-o-1];s==null&&(s=1);let a=e[e.length-o-1];if(a==null&&(a=1),s===1)n[t-o-1]=a;else if(a===1)n[t-o-1]=s;else if(s!==a){let u=`Operands could not be broadcast together with shapes ${r} and ${e}.`;throw Error(u)}else n[t-o-1]=s}return n}function bM(r,e){let t=w(r,"a","equal","string_or_numeric"),n=w(e,"b","equal","string_or_numeric");[t,n]=me(t,n),Ie(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Fn,o)}var bc=S({equal_:bM});function wM(r,e,t){let n=w(e,"a","where"),o=w(t,"b","where"),s=w(r,"condition","where","bool"),a=Ie(Ie(s.shape,n.shape),o.shape),u=io(s,a),l=io(n,a),i=io(o,a),p={condition:u,t:l,e:i};return C.runKernel(si,p)}var fr=S({where_:wM});function vM(r){let t={x:w(r,"x","zerosLike")};return C.runKernel(Si,t)}var it=S({zerosLike_:vM});function SM(r,e){let t=w(r,"a","div"),n=w(e,"b","div");[t,n]=me(t,n);let o=xe(t,n),s=it(o),a=bc(n,s);return fr(a,s,o)}var K0=S({divNoNan_:SM});function IM(r,e){let t=w(r,"t1","dot"),n=w(e,"t2","dot");_((t.rank===1||t.rank===2)&&(n.rank===1||n.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${t.rank} and ${n.rank}.`);let o=t.rank===1?t.size:t.shape[1],s=n.rank===1?n.size:n.shape[0];if(_(o===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${o} and ${s}.`),t.rank===1&&n.rank===1){let a=M(t,[1,-1]),u=M(n,[-1,1]),l=Ce(a,u);return M(l,[])}else if(t.rank===1&&n.rank===2){let a=M(t,[1,-1]),u=M(n,[n.shape[0],n.shape[1]]),l=Ce(a,u);return M(l,[l.size])}else if(t.rank===2&&n.rank===1){let a=M(n,[-1,1]),u=Ce(t,a);return M(u,[u.size])}else{let a=M(n,[n.shape[0],n.shape[1]]);return Ce(t,a)}}var j0=S({dot_:IM});function CM(r,...e){let t=e.map((o,s)=>w(o,`tensors${s}`,"einsum")),n={equation:r};return C.runKernel(Lp,t,n)}var lo=S({einsum_:CM});function NM(r){let t={x:w(r,"x","elu","float32")};return C.runKernel("Elu",t)}var vc=S({elu_:NM});function TM(r,e){let t=w(r,"x","ensureShape","string_or_numeric");if(!Sx(t.shape,e))throw new Error(`EnsureShape: Shape of tensor ${t.shape} is not compatible with expected shape ${e}`);return r}var X0=S({ensureShape_:TM});function _M(r){let e=w(r,"x","erf");_(e.dtype==="int32"||e.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),e.dtype==="int32"&&(e=ge(e,"float32"));let t={x:e};return C.runKernel("Erf",t)}var Y0=S({erf_:_M});function cy(r,e){for(let t=0;t<r.length;++t)if(r[r.length-t-1]!==e-1-t)return!1;return!0}function Q0(r,e,t){let n=r.length+e.length,o=[],s=0,a=0;for(let u=0;u<n;u++)t.indexOf(u)===-1?o.push(r[s++]):o.push(e[a++]);return o}function kM(r,e){let t=[],n=r.length;for(let s=0;s<n;s++)e.indexOf(s)===-1&&t.push(r[s]);let o=e.map(s=>r[s]);return[t,o]}function gn(r,e){let t=e.map(n=>1);return Q0(r,t,e)}function EM(r,e,t){_(cy(e,t),()=>`${r} supports only inner-most axes for now. Got axes ${e} and rank-${t} input.`)}function $M(r,e){if(cy(r,e))return null;let t=[];for(let n=0;n<e;++n)r.indexOf(n)===-1&&t.push(n);return r.forEach(n=>t.push(n)),t}function AM(r){return r.map((e,t)=>[t,e]).sort((e,t)=>e[1]-t[1]).map(e=>e[0])}function RM(r,e){let t=[];for(let n=e-r;n<e;++n)t.push(n);return t}function FM(r,e=null,t=!1){let o={x:w(r,"x","max")},s={reductionIndices:e,keepDims:t};return C.runKernel("Max",o,s)}var qr=S({max_:FM});function OM(r,e=null,t=!1){let o={x:w(r,"x","min")},s={axis:e,keepDims:t};return C.runKernel("Min",o,s)}var rl=S({min_:OM});function PM(r,e){let t=w(r,"base","pow"),n=w(e,"exp","pow");[t,n]=me(t,n);let o={a:t,b:n};return C.runKernel("Pow",o)}var xn=S({pow_:PM});function ee(r,e){if((_t(r)&&e!=="string"||Array.isArray(r))&&e!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(e==="string"&&_t(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Dt(r,[],[],e)}function MM(r){let t={x:w(r,"x","sqrt","float32")};return C.runKernel(Xn,t)}var Ut=S({sqrt_:MM});function LM(r){let e=w(r,"x","square"),t={};return C.runKernel("Square",{x:e},t)}var dt=S({square_:LM});function BM(r,e=null,t=!1){let n=w(r,"x","sum");n.dtype==="bool"&&(n=ge(n,"int32"));let o={x:n},s={axis:e,keepDims:t};return C.runKernel("Sum",o,s)}var Ne=S({sum_:BM});function VM(r,e="euclidean",t=null,n=!1){r=w(r,"x","norm");let o=Z0(r,e,t),s=o.shape;if(n){let a=$n(t,r.shape);s=gn(o.shape,a)}return M(o,s)}function Z0(r,e,t=null){if(r.rank===0)return ft(r);if(r.rank!==1&&t===null)return Z0(M(r,[-1]),e,t);if(r.rank===1||typeof t=="number"||Array.isArray(t)&&t.length===1){if(e===1)return Ne(ft(r),t);if(e===1/0)return qr(ft(r),t);if(e===-1/0)return rl(ft(r),t);if(e==="euclidean"||e===2)return Ut(Ne(xn(ft(r),ee(2,"int32")),t));throw new Error(`Error in norm: invalid ord value: ${e}`)}if(Array.isArray(t)&&t.length===2){if(e===1)return qr(Ne(ft(r),t[0]),t[1]-1);if(e===1/0)return qr(Ne(ft(r),t[1]),t[0]);if(e===-1/0)return rl(Ne(ft(r),t[1]),t[0]);if(e==="fro"||e==="euclidean")return Ut(Ne(dt(r),t));throw new Error(`Error in norm: invalid ord value: ${e}`)}throw new Error(`Error in norm: invalid axis: ${t}`)}var Ps=S({norm_:VM});function UM(r,e=null,t=!1){return Ps(r,"euclidean",e,t)}var J0=S({euclideanNorm_:UM});function WM(r){let t={x:w(r,"x","exp")};return C.runKernel("Exp",t)}var Ir=S({exp_:WM});function GM(r,e=0){let t=w(r,"x","expandDims","string_or_numeric");_(e<=t.rank,()=>"Axis must be <= rank of the tensor");let n={input:t},o={dim:e};return C.runKernel(Ba,n,o)}var rr=S({expandDims_:GM});function zM(r){let t={x:w(r,"x","expm1")};return C.runKernel(On,t)}var eS=S({expm1_:zM});function HM(r,e){let t=w(r,"x","tile","string_or_numeric");_(t.rank===e.length,()=>`Error in transpose: rank of input ${t.rank} must match length of reps ${e}.`);let n={x:t},o={reps:e};return C.runKernel(pn,n,o)}var po=S({tile_:HM});function qM(r,e,t,n="float32"){e==null&&(e=r);let o=he([r,e],n),s=r<=e?r:e;for(let u=0;u<s;++u)o.set(1,u,u);let a=M(o.toTensor(),[r,e]);if(t==null)return a;if(t.length===1)return po(rr(a,0),[t[0],1,1]);if(t.length===2)return po(rr(rr(a,0),0),[t[0],t[1],1,1]);if(t.length===3)return po(rr(rr(rr(a,0),0),0),[t[0],t[1],t[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${t.length}D.`)}var Cc=S({eye_:qM});function KM(r){let t={x:w(r,"x","floor","float32")};return C.runKernel(Pn,t)}var Nc=S({floor_:KM});function jM(r,e,t=0,n=0){let o=w(r,"x","gather"),s=w(e,"indices","gather","int32"),a={x:o,indices:s},u={axis:t,batchDims:n};return C.runKernel(Ua,a,u)}var Tc=S({gather_:jM});function XM(r,e){let t=w(r,"a","greater","string_or_numeric"),n=w(e,"b","greater","string_or_numeric");[t,n]=me(t,n),Ie(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Ln,o)}var Ms=S({greater_:XM});function YM(r,e){let t=w(r,"a","greaterEqual","string_or_numeric"),n=w(e,"b","greaterEqual","string_or_numeric");[t,n]=me(t,n),Ie(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Bn,o)}var _c=S({greaterEqual_:YM});function QM(r){let t={input:w(r,"input","imag")};return C.runKernel(Vp,t)}var co=S({imag_:QM});function ZM(r){let t={x:w(r,"x","isFinite")};return C.runKernel(Wa,t)}var tS=S({isFinite_:ZM});function JM(r){let t={x:w(r,"x","isInf")};return C.runKernel(Ga,t)}var rS=S({isInf_:JM});function e3(r){let t={x:w(r,"x","isNaN")};return C.runKernel(za,t)}var nS=S({isNaN_:e3});function t3(r,e=.2){let n={x:w(r,"x","leakyRelu")},o={alpha:e};return C.runKernel(Jo,n,o)}var kc=S({leakyRelu_:t3});function r3(r,e){let t=w(r,"a","less","string_or_numeric"),n=w(e,"b","less","string_or_numeric");[t,n]=me(t,n),Ie(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Vn,o)}var ol=S({less_:r3});function n3(r,e){let t=w(r,"a","lessEqual","string_or_numeric"),n=w(e,"b","lessEqual","string_or_numeric");[t,n]=me(t,n),Ie(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Un,o)}var Li=S({lessEqual_:n3});function oS(r,e,t){if(t<=0)throw new Error("The number of values should be positive.");let n={start:r,stop:e,num:t};return C.runKernel(es,{},n)}function o3(r,e=5,t=1,n=1,o=.5){let s=w(r,"x","localResponseNormalization");_(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),_(an(e),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${e}.`);let a=s,u=!1;s.rank===3&&(u=!0,a=M(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let l={x:a},i={depthRadius:e,bias:t,alpha:n,beta:o},p=C.runKernel("LRN",l,i);return u?M(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var sS=S({localResponseNormalization_:o3});function s3(r){let t={x:w(r,"x","log","float32")};return C.runKernel("Log",t)}var yn=S({log_:s3});function a3(r){let t={x:w(r,"x","log1p")};return C.runKernel(Ha,t)}var Ec=S({log1p_:a3});function aS(r,e){_(ba(r),()=>"The f passed in variableGrads(f) must be a function"),_(e==null||Array.isArray(e)&&e.every(i=>i instanceof fn),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let t=e!=null;if(!t){e=[];for(let i in C.registeredVariables)e.push(C.registeredVariables[i])}let n=t?e.filter(i=>!i.trainable):null,o=e.length;e=e.filter(i=>i.trainable),_(e.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${o} variables is trainable.`);let s=!0,{value:a,grads:u}=C.gradients(r,e,null,s);_(u.some(i=>i!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),_(a.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${a.rank} tensor`);let l={};return e.forEach((i,p)=>{u[p]!=null&&(l[i.name]=u[p])}),n!=null&&n.forEach(i=>l[i.name]=null),{value:a,grads:l}}function Wt(r){return C.customGrad(r)}function i3(r){let t={x:w(r,"x","neg")};return C.runKernel("Neg",t)}var wt=S({neg_:i3});function u3(r){let t={x:w(r,"x","softplus")};return C.runKernel(li,t)}var $c=S({softplus_:u3});function l3(r){let e=w(r,"x","logSigmoid");return Wt(n=>({value:wt($c(wt(n))),gradFunc:a=>U(a,zr(wt(n)))}))(e)}var iS=S({logSigmoid_:l3});function p3(r,e){let t=w(r,"a","sub"),n=w(e,"b","sub");[t,n]=me(t,n);let o={a:t,b:n};return C.runKernel("Sub",o)}var re=S({sub_:p3});function c3(r,e=-1){let t=w(r,"logits","logSoftmax");if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${t.rank} and axis was ${e}`);return Wt((o,s)=>{let u=qr(o,e,!0),l=re(o,u),i=re(ge(l,"float32"),yn(Ne(Ir(l),e,!0)));return s([i]),{value:i,gradFunc:(c,m)=>{let[f]=m,d=!0,g=Ir(f);return re(c,U(Ne(c,e,d),g))}}})(t)}var uS=S({logSoftmax_:c3});function m3(r,e=null,t=!1){let n=w(r,"x","logSumExp"),o=$n(e,n.shape),s=qr(n,o,!0),a=re(n,s),u=Ir(a),l=Ne(u,o),i=yn(l),p=Q(M(s,i.shape),i);if(t){let c=gn(p.shape,o);return M(p,c)}return p}var Ac=S({logSumExp_:m3});function f3(r,e){let t=w(r,"a","logicalAnd","bool"),n=w(e,"b","logicalAnd","bool");Ie(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(qa,o)}var Ls=S({logicalAnd_:f3});function d3(r){let t={x:w(r,"x","logicalNot","bool")};return C.runKernel(Ka,t)}var Rc=S({logicalNot_:d3});function h3(r,e){let t=w(r,"a","logicalOr","bool"),n=w(e,"b","logicalOr","bool");Ie(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(ja,o)}var Dc=S({logicalOr_:h3});function g3(r,e){let t=w(r,"a","logicalXor","bool"),n=w(e,"b","logicalXor","bool");return Ie(t.shape,n.shape),Ls(Dc(r,e),Rc(Ls(r,e)))}var lS=S({logicalXor_:g3});var Fc=2147483648;function x3(r,e,t="left"){let n=w(r,"sortedSequence","searchSorted"),o=w(e,"values","searchSorted"),s=n.shape[n.shape.length-1],a=o.shape[o.shape.length-1],u=M(n,[-1,s]),l=M(o,[-1,a]);if(u.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(u.shape[0]!==l.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(de(l.shape)>=Fc)throw new Error(`values tensor size must less than ${Fc}`);if(u.shape[1]>=Fc)throw new Error(`trailing dim_size must less than ${Fc} for int32 output type, was ${u.shape[1]}`);let i={sortedSequence:u,values:l},p={side:t};return C.runKernel(gs,i,p)}var il=S({searchSorted_:x3});function pS(r,e){return il(r,e,"left")}function y3(r,e,t,n,o){let s=w(r,"x","maxPool"),a=1,u=s,l=!1;s.rank===3&&(l=!0,u=M(s,[1,s.shape[0],s.shape[1],s.shape[2]])),_(u.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${u.rank}.`),_(Et(t,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${t} and dilations '${a}'`),et("maxPool",n,o);let i={x:u},p={filterSize:e,strides:t,pad:n,dimRoundingMode:o},c=C.runKernel(ts,i,p);return l?M(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var Oc=S({maxPool_:y3});function b3(r,e=[1,1,1],t,n,o,s="NDHWC"){let a=w(r,"x","maxPool3d"),u=a,l=!1;a.rank===4&&(l=!0,u=M(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),_(u.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${u.rank}.`),_(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),et("maxPool3d",n,o);let i={x:u},p={filterSize:e,strides:t,pad:n,dimRoundingMode:o,dataFormat:s},c=C.runKernel(Xa,i,p);return l?M(c,[c.shape[1],c.shape[2],c.shape[3],c.shape[4]]):c}var cS=S({maxPool3d_:b3});function w3(r,e,t,n,o=!1){let a={x:w(r,"x","maxPoolWithArgmax")},u={filterSize:e,strides:t,pad:n,includeBatchInIndex:o},l=C.runKernel(Ya,a,u);return{result:l[0],indexes:l[1]}}var mS=S({maxPoolWithArgmax_:w3});function v3(r,e){let t=w(r,"a","maximum"),n=w(e,"b","maximum");[t,n]=me(t,n),t.dtype==="bool"&&(t=ge(t,"int32"),n=ge(n,"int32")),Ie(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Wn,o)}var Pc=S({maximum_:v3});function S3(r,e=null,t=!1){let o={x:w(r,"x","mean")},s={axis:e,keepDims:t};return C.runKernel(rs,o,s)}var Bs=S({mean_:S3});function Cr(r,e="float32"){if(Le(r),e==="complex64"){let n=Cr(r,"float32"),o=Cr(r,"float32");return Bt(n,o)}let t=va(de(r),e);return C.makeTensor(t,r,e)}function Kr(r,e="float32"){if(Le(r),e==="complex64"){let n=Kr(r,"float32"),o=Cr(r,"float32");return Bt(n,o)}let t=Ru(de(r),e);return C.makeTensor(t,r,e)}function fS(r,e,{indexing:t="xy"}={}){if(t!=="xy"&&t!=="ij")throw new TypeError(`${t} is not a valid third argument to meshgrid`);if(r===void 0)return[];let n=w(r,"x","meshgrid",r instanceof Fe?r.dtype:"float32");if(e===void 0)return[n];let o=w(e,"y","meshgrid",e instanceof Fe?e.dtype:"float32"),s=de(n.shape),a=de(o.shape);return t==="xy"?(n=M(n,[1,-1]),o=M(o,[-1,1]),[Ce(Kr([a,1],n.dtype),n),Ce(o,Kr([1,s],o.dtype))]):(n=M(n,[-1,1]),o=M(o,[1,-1]),[Ce(n,Kr([1,a],n.dtype)),Ce(Kr([s,1],o.dtype),o)])}function I3(r,e){let t=w(r,"a","minimum"),n=w(e,"b","minimum");[t,n]=me(t,n),t.dtype==="bool"&&(t=ge(t,"int32"),n=ge(n,"int32")),Ie(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Gn,o)}var Vs=S({minimum_:I3});function C3(r,e,t){_(t==="reflect"||t==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${t}.`);let n=w(r,"x","mirrorPad");if(n.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");_(e.length===n.rank,()=>`Padding doesn't match input. Must be ${n.rank}. Got ${e.length}.`);let o=t==="reflect"?1:0;for(let u=0;u<n.rank;u++)_(e[u].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),_(e[u][0]>=0&&e[u][0]<=n.shape[u]-o&&e[u][1]>=0&&e[u][1]<=n.shape[u]-o,()=>`Padding in dimension ${u} cannot be greater than or equal to ${n.shape[u]-o} or less than 0 for input of shape ${n.shape}`);let s={paddings:e,mode:t},a={x:n};return C.runKernel(ns,a,s)}var dS=S({mirrorPad_:C3});function N3(r,e){let t=w(r,"a","mod"),n=w(e,"b","mod");[t,n]=me(t,n);let o={a:t,b:n};return C.runKernel("Mod",o)}var hS=S({mod_:N3});function T3(r,e=null,t=!1){r=w(r,"x","moments");let n=$n(e,r.shape),o=Bs(r,n,t),s=o.shape;t||(s=gn(o.shape,n));let a=dt(re(ge(r,"float32"),M(o,s))),u=Bs(a,n,t);return{mean:o,variance:u}}var gS=S({moments_:T3});function _3(r,e,t,n){let o=w(e,"data","multiRNNCell"),s=Rs(t,"c","multiRNNCell"),a=Rs(n,"h","multiRNNCell"),u=o,l=[];for(let c=0;c<r.length;c++){let m=r[c](u,s[c],a[c]);l.push(m[0]),l.push(m[1]),u=m[1]}let i=[],p=[];for(let c=0;c<l.length;c+=2)i.push(l[c]),p.push(l[c+1]);return[i,p]}var xS=S({multiRNNCell_:_3});function k3(r,e,t,n=!1){let o=w(r,"logits","multinomial"),s=o.size,a=o.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);t=t||Math.random();let l={logits:a===1?M(o,[1,-1]):o},i={numSamples:e,seed:t,normalized:n},p=C.runKernel(os,l,i);return a===1?M(p,[p.size]):p}var yS=S({multinomial_:k3});function E3(r,e){let t=w(r,"a","notEqual","string_or_numeric"),n=w(e,"b","notEqual","string_or_numeric");[t,n]=me(t,n),Ie(t.shape,n.shape);let o={a:t,b:n};return C.runKernel(Hn,o)}var Lc=S({notEqual_:E3});function $3(r,e,t=1,n=0,o="int32"){if(e<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${e}`);let a={indices:w(r,"indices","oneHot","int32")},u={dtype:o,depth:e,onValue:t,offValue:n};return C.runKernel(us,a,u)}var bS=S({oneHot_:$3});function A3(r){let t={x:w(r,"x","onesLike")};return C.runKernel(Qa,t)}var wS=S({onesLike_:A3});function R3(r,e){let t=w(r,"v1","outerProduct"),n=w(e,"v2","outerProduct");_(t.rank===1&&n.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${t.rank} and ${n.rank}.`);let o=M(t,[-1,1]),s=M(n,[1,-1]);return Ce(o,s)}var vS=S({outerProduct_:R3});function D3(r,e,t=0){let n=w(r,"x","pad");if(n.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let o={paddings:e,constantValue:t},s={x:n};return C.runKernel(ls,s,o)}var jr=S({pad_:D3});function F3(r,e,t=0){return _(e.length===2,()=>"Invalid number of paddings. Must be length of 2."),jr(r,[e],t)}var SS=S({pad1d_:F3});function O3(r,e,t=0){return _(e.length===2&&e[0].length===2&&e[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),jr(r,e,t)}var IS=S({pad2d_:O3});function P3(r,e,t=0){return _(e.length===3&&e[0].length===2&&e[1].length===2&&e[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),jr(r,e,t)}var CS=S({pad3d_:P3});function M3(r,e,t=0){return _(e.length===4&&e[0].length===2&&e[1].length===2&&e[2].length===2&&e[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),jr(r,e,t)}var NS=S({pad4d_:M3});function L3(r,e,t){let n=w(r,"x","spaceToBatchND");_(n.rank>=1+e.length,()=>`input rank ${n.rank} should be > than [blockShape] ${e.length}`),_(t.length===e.length,()=>`paddings.shape[0] ${t.length} must be equal to [blockShape] ${e.length}`),_(n.shape.reduce((a,u,l)=>l>0&&l<=e.length?a&&(u+t[l-1][0]+t[l-1][1])%e[l-1]===0:a,!0),()=>`input spatial dimensions ${n.shape.slice(1)} with paddings ${t.toString()} must be divisible by blockShapes ${e.toString()}`);let o={x:n},s={blockShape:e,paddings:t};return C.runKernel(pi,o,s)}var Bc=S({spaceToBatchND_:L3});function B3(r,e,t,n,o,s,a){o==null&&(o=[1,1]),s==null&&(s=1),n===0&&(n="valid");let u=w(r,"x","maxPool"),l=u,i=!1;u.rank===3&&(i=!0,l=M(u,[1,u.shape[0],u.shape[1],u.shape[2]])),_(Et(s,o),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${o}'`);let p=ly(l.shape,e,s,o,n),c=[p.dilationHeight,p.dilationWidth],m;n==="same"?m=U3([p.filterHeight,p.filterWidth],c):m=[[0,0],[0,0]];let f=c[0]===1&&c[1]===1,[d,g]=V3([p.inHeight,p.inWidth],c,m),h=f?n:"valid",x=f?l:Bc(l,c,d),I=(t==="avg"?()=>Oi(x,e,s,h,a):()=>Oc(x,e,s,h,a))(),T=f?I:dc(I,c,g);return i?M(T,[T.shape[1],T.shape[2],T.shape[3]]):T}function V3(r,e,t){let n=t.map(p=>p[0]),o=t.map(p=>p[1]),s=r.concat(n,o),a=e.map((p,c)=>(p-s[c]%p)%p),u=o.map((p,c)=>p+a[c]),l=e.map((p,c)=>[n[c],u[c]]),i=e.map((p,c)=>[0,a[c]]);return[l,i]}function U3(r,e){let n=r.map((a,u)=>a+(a-1)*(e[u]-1)).map(a=>a-1),o=n.map(a=>Math.floor(a/2)),s=n.map((a,u)=>a-o[u]);return n.map((a,u)=>[o[u],s[u]])}var TS=S({pool_:B3});function W3(r,e){let t=w(r,"x","prelu"),n=w(e,"alpha","prelu"),o={x:t,alpha:n};return C.runKernel(ps,o)}var Vc=S({prelu_:W3});function G3(r,e=null,t=!1){let n=w(r,"x","prod");n.dtype==="bool"&&(n=ge(n,"int32"));let o={x:n},s={axis:e,keepDims:t};return C.runKernel(qn,o,s)}var _S=S({prod_:G3});function z3(r,e,t,n){let o=r.map((p,c)=>w(p,`tensors${c}`,"raggedGather","int32")),s=w(e,"paramsDenseValues","raggedGather"),a=w(t,"indices","raggedGather","int32"),u={paramsNestedSplits:o,paramsDenseValues:s,indices:a},l={outputRaggedRank:n},i=C.runKernel(Gp,u,l);return{outputNestedSplits:i.slice(0,i.length-1),outputDenseValues:i[i.length-1]}}var kS=S({raggedGather_:z3});function H3(r,e,t){let n=w(r,"starts","raggedRange"),o=w(e,"limits","raggedRange",n.dtype),s=w(t,"deltas","raggedRange",n.dtype),a={starts:n,limits:o,deltas:s},u=C.runKernel(zp,a);return{rtNestedSplits:u[0],rtDenseValues:u[1]}}var ES=S({raggedRange_:H3});function q3(r,e,t,n,o){let s=w(r,"shape","raggedTensorToTensor","int32"),a=w(e,"values","raggedTensorToTensor"),u=w(t,"defaultValue","raggedTensorToTensor",a.dtype),l=n.map((c,m)=>w(c,`tensors${m}`,"raggedTensorToTensor","int32")),i={shape:s,values:a,defaultValue:u,rowPartitionTensors:l},p={rowPartitionTypes:o};return C.runKernel(Hp,i,p)}var $S=S({raggedTensorToTensor_:q3});function K3(r,e,t){Le(r);let n=de(r),o=null;if(t==null||t==="float32")o=new Float32Array(n);else if(t==="int32")o=new Int32Array(n);else if(t==="bool")o=new Uint8Array(n);else throw new Error(`Unknown data type ${t}`);for(let s=0;s<n;s++)o[s]=e();return C.makeTensor(o,r,t)}var AS=S({rand_:K3});var zc=Au(jS());var Ws=class{constructor(e,t,n,o,s){this.mean=e,this.stdDev=t,this.dtype=n,this.nextVal=NaN,this.truncated=o,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=zc.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let o=this.nextVal;return this.nextVal=NaN,o}let e,t,n=!1;for(;!n;){let o,s,a;do o=2*this.random()-1,s=2*this.random()-1,a=o*o+s*s;while(a>=1||a===0);let u=Math.sqrt(-2*Math.log(a)/a);e=this.mean+this.stdDev*o*u,t=this.mean+this.stdDev*s*u,(!this.truncated||this.isValidTruncated(e))&&(n=!0)}return(!this.truncated||this.isValidTruncated(t))&&(this.nextVal=this.convertValue(t)),this.convertValue(e)}convertValue(e){return this.dtype==null||this.dtype==="float32"?e:Math.round(e)}isValidTruncated(e){return e<=this.upper&&e>=this.lower}},Wc=class{constructor(e,t,n,o){this.alpha=e,this.beta=1/t,this.dtype=n;let s=o||Math.random();this.randu=zc.alea(s.toString()),this.randn=new Ws(0,1,n,!1,this.randu()),e<1?this.d=e+2/3:this.d=e-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let e,t,n,o,s,a;for(;;){do o=this.randn.nextValue(),a=1+this.c*o;while(a<=0);if(a*=a*a,e=o*o,t=1-.331*e*e,n=.5*e+this.d*(1-a+Math.log(a)),s=this.randu(),s<t||Math.log(s)<n)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(e){return this.dtype==="float32"?e:Math.round(e)}},Gc=class{constructor(e=0,t=1,n,o){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=e,this.range=t-e,this.dtype=n,o==null&&(o=Math.random()),typeof o=="number"&&(o=o.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${e} - ${t} <= 1 and dtype is not float`);this.random=zc.alea(o)}convertValue(e){return this.canReturnFloat()?e:Math.round(e)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function eL(r,e,t=1,n="float32",o){if(Le(r),t==null&&(t=1),n==null&&(n="float32"),n!=="float32"&&n!=="int32")throw new Error(`Unsupported data type ${n}`);let s=new Wc(e,t,n,o),a=he(r,n);for(let u=0;u<a.values.length;u++)a.values[u]=s.nextValue();return a.toTensor()}var XS=S({randomGamma_:eL});function tL(r,e=0,t=1,n,o){if(Le(r),n!=null&&n==="bool")throw new Error(`Unsupported data type ${n}`);let s=new Ws(e,t,n,!1,o),a=he(r,n);for(let u=0;u<a.values.length;u++)a.values[u]=s.nextValue();return a.toTensor()}var Hc=S({randomNormal_:tL});function rL(r,e,t){if(e!=null&&e==="bool")throw new Error(`Unsupported data type ${e}`);return Hc(r,0,1,e,t)}var YS=S({randomStandardNormal_:rL});function nL(r,e=0,t=1,n="float32",o){Le(r);let s=he(r,n),a=new Gc(e,t,null,o);for(let u=0;u<s.values.length;u++)s.values[u]=a.nextValue();return s.toTensor()}var Ui=S({randomUniform_:nL});function oL(r,e,t,n){return Ui(r,e,t,"int32",n)}var QS=S({randomUniformInt_:oL});function mo(r,e,t=1,n="float32"){if(t===0)throw new Error("Cannot have a step of zero");let o={start:r,stop:e,step:t,dtype:n};return C.runKernel(Ja,{},o)}function sL(r){let t={input:w(r,"input","real")};return C.runKernel(Bu,t)}var bn=S({real_:sL});function aL(r){let t={x:w(r,"x","reciprocal")};return C.runKernel(ei,t)}var ZS=S({reciprocal_:aL});function iL(r){let t={x:w(r,"x","relu")};return C.runKernel(ti,t)}var fo=S({relu_:iL});function uL(r){let t={x:w(r,"x","relu6")};return C.runKernel(ni,t)}var qc=S({relu6_:uL});function lL(r,e){let n={x:w(r,"x","reverse")},o={dims:e};return C.runKernel(fs,n,o)}var dr=S({reverse_:lL});function pL(r){let e=w(r,"x","reverse");return _(e.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${e.rank}.`),dr(e,0)}var JS=S({reverse1d_:pL});function cL(r,e){let t=w(r,"x","reverse");return _(t.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${t.rank}.`),dr(t,e)}var eI=S({reverse2d_:cL});function mL(r,e){let t=w(r,"x","reverse");return _(t.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${t.rank}.`),dr(t,e)}var tI=S({reverse3d_:mL});function fL(r,e){let t=w(r,"x","reverse");return _(t.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${t.rank}.`),dr(t,e)}var rI=S({reverse4d_:fL});function dL(r){let t={x:w(r,"x","round")};return C.runKernel(oi,t)}var Kc=S({round_:dL});function hL(r){let t={x:w(r,"x","rsqrt","float32")};return C.runKernel(Kn,t)}var nI=S({rsqrt_:hL});function gL(r){let t={x:w(r,"x","selu")};return C.runKernel(ai,t)}var oI=S({selu_:gL});function xL(r,e,t,n,o,s=[1,1],a="NHWC"){let u=w(r,"x","separableConv2d"),l=w(e,"depthwiseFilter","separableConv2d"),i=w(t,"pointwiseFilter","separableConv2d"),p=u,c=!1;if(u.rank===3&&(c=!0,p=M(u,[1,u.shape[0],u.shape[1],u.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");_(p.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${p.rank}.`),_(l.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${l.rank}.`),_(i.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${l.rank}.`),_(i.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${i.shape[0]}.`),_(i.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${i.shape[1]}.`);let m=l.shape[2],f=l.shape[3];_(i.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${i.shape[2]}.`);let d=Pi(p,l,n,o,a,s),h=uo(d,i,1,"valid",a);return c?M(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var sI=S({separableConv2d_:xL});async function yL(r,e){let t=w(r,"x","setdiff1d"),n=w(e,"y","setdiff1d");_(t.dtype===n.dtype,()=>`x and y should have the same dtype, but got x (${t.dtype}) and y (${n.dtype}).`),_(t.rank===1,()=>`x should be 1D tensor, but got x (${t.shape}).`),_(n.rank===1,()=>`y should be 1D tensor, but got y (${n.shape}).`);let o=await t.data(),s=await n.data(),a=new Set(s),u=0;for(let p=0;p<o.length;p++)a.has(o[p])||u++;let l=new mr([u],t.dtype),i=new mr([u],"int32");for(let p=0,c=0;p<o.length;p++)a.has(o[p])||(l.values[c]=o[p],i.values[c]=p,c++);return[l.toTensor(),i.toTensor()]}var aI=yL;function bL(r){let t={x:w(r,"x","sign")};return C.runKernel(ui,t)}var iI=S({sign_:bL});function wL(r){let t={x:w(r,"x","sin","float32")};return C.runKernel("Sin",t)}var uI=S({sin_:wL});function vL(r){let t={x:w(r,"x","sinh")};return C.runKernel(ii,t)}var lI=S({sinh_:vL});function SL(r,e,t){let n=w(r,"x","slice1d");return _(n.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${n.rank} tensor`),we(n,[e],[t])}var pI=S({slice1d_:SL});function IL(r,e,t){let n=w(r,"x","slice2d");return _(n.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${n.rank} tensor`),we(n,e,t)}var cI=S({slice2d_:IL});function CL(r,e,t){let n=w(r,"x","slice3d");return _(n.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${n.rank} tensor`),we(n,e,t)}var mI=S({slice3d_:CL});function NL(r,e,t){let n=w(r,"x","slice4d");return _(n.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${n.rank} tensor`),we(n,e,t)}var fI=S({slice4d_:NL});function TL(r,e=-1){let t=w(r,"logits","softmax","float32");if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${t.rank} and dim was ${e}`);let n={logits:t},o={dim:e};return C.runKernel(ys,n,o)}var dI=S({softmax_:TL});function _L(r){_(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let e={input:r};return C.runKernel("FFT",e)}var Wi=S({fft_:_L});function kL(r){_(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let e={input:r};return C.runKernel(Bp,e)}var Gs=S({ifft_:kL});function EL(r){let e=r.shape[r.shape.length-1],t=r.size/e,n;if(e<=2){let o=M(r,[t,e]);n=Gs(o)}else{let o=[t,2*(e-1)],s=M(bn(r),[t,e]),a=M(co(r),[t,e]),u=dr(we(s,[0,1],[t,e-2]),1),l=U(dr(we(a,[0,1],[t,e-2]),1),ee(-1)),i=Oe([s,u],1),p=Oe([a,l],1),c=M(Bt(i,p),[o[0],o[1]]);n=Gs(c)}if(n=bn(n),r.rank===3&&r.shape[0]!==0){let o=n,s=r.shape[0];n=M(n,[s,n.shape[0]/s,n.shape[1]]),o.dispose()}return n}var Xc=S({irfft_:EL});function $L(r,e,t=0){let o={x:w(r,"x","split")},s={numOrSizeSplits:e,axis:t};return C.runKernel(ci,o,s)}var wn=S({split_:$L});function AL(r,e){_(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let t=r.shape[r.shape.length-1],n=r.size/t,o;if(e!=null&&e<t){let d=r.shape.map(h=>0),g=r.shape.map(h=>h);g[r.shape.length-1]=e,o=we(r,d,g),t=e}else if(e!=null&&e>t){let d=r.shape.map(g=>g);d[r.shape.length-1]=e-t,o=Oe([r,Cr(d)],r.shape.length-1),t=e}else o=r;let s=it(o),a=M(Bt(o,s),[n,t]),u=Wi(a),l=Math.floor(t/2)+1,i=bn(u),p=co(u),c=wn(i,[l,t-l],i.shape.length-1),m=wn(p,[l,t-l],p.shape.length-1),f=o.shape.slice();return f[o.shape.length-1]=l,M(Bt(c[0],m[0]),f)}var Gi=S({rfft_:AL});function RL(r,e){let t=w(r,"a","squaredDifference"),n=w(e,"b","squaredDifference");[t,n]=me(t,n),Ie(t.shape,n.shape);let o={a:t,b:n},s={};return C.runKernel(Yn,o,s)}var Yc=S({squaredDifference_:RL});function DL(r,e){let t=w(r,"x","squeeze","string_or_numeric");return M(t,Ix(t.shape,e).newShape)}var ho=S({squeeze_:DL});function FL(r,e=0){let t=Rs(r,"tensors","stack","string_or_numeric");_(t.length>=1,()=>"Pass at least one tensor to tf.stack"),t.length>0&&_(e<=t[0].rank,()=>"Axis must be <= rank of the tensor");let n=t,o={axis:e};return C.runKernel(Za,n,o)}var Ft=S({stack_:FL});function OL(r,e=0){let n={x:w(r,"x","step")},o={alpha:e};return C.runKernel(Cs,n,o)}var Qc=S({step_:OL});function PL(r,e,t,n,o=0,s=0,a=0,u=0,l=0){let p={x:w(r,"x","stridedSlice","string_or_numeric")},c={begin:e,end:t,strides:n,beginMask:o,endMask:s,ellipsisMask:a,newAxisMask:u,shrinkAxisMask:l};return C.runKernel(vs,p,c)}var gI=S({stridedSlice_:PL});function ML(r){let t={x:w(r,"x","tan","float32")};return C.runKernel("Tan",t)}var xI=S({tan_:ML});function ht(r,e){cr(r);let t=Lt(r,e);if(t.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Dt(r,null,t,e)}function go(r,e,t){if(cr(r),e!=null&&e.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let n=Lt(r,t);if(n.length!==2&&n.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Dt(r,e,n,t)}function Jc(r,e,t){if(cr(r),e!=null&&e.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let n=Lt(r,t);if(n.length!==3&&n.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Dt(r,e,n,t)}function yI(r,e,t){if(cr(r),e!=null&&e.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let n=Lt(r,t);if(n.length!==4&&n.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return Dt(r,e,n,t)}function bI(r,e,t){if(cr(r),e!=null&&e.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let n=Lt(r,t);if(n.length!==5&&n.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return Dt(r,e,n,t)}function wI(r,e,t){if(cr(r),e!=null&&e.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let n=Lt(r,t);if(n.length!==6&&n.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(n.length===1&&e==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return e=e||n,Dt(r,e,n,t)}var xo={};$e(xo,{calculateShapes:()=>vI,validateInput:()=>zi,validateUpdateShape:()=>yy});function yy(r,e,t){let n=e.rank>1?e.shape[e.rank-1]:1,o=e.rank>1?e.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${t.shape}, indices.shape: ${e.shape}, shape: ${r}, sliceDim: ${n}, and batchDim: ${o}.`;if(t.rank<o)throw new Error(s+` update.rank < ${o}. `);if(r.length<n+(t.rank-o))throw new Error(s+` Output shape length < ${n+(t.rank-o)}`);if(t.rank!==o+r.length-n)throw new Error(s+` update.rank != ${o+r.length-n}`);for(let a=0;a<o;++a)if(t.shape[a]!==e.shape[a])throw new Error(s+` updates.shape[${a}] (${t.shape[a]}) != indices.shape[${a}] (${e.shape[a]}).`);for(let a=0;a<t.rank-o;++a)if(t.shape[a+o]!==r[a+n])throw new Error(s+` updates.shape[${a+o}] (${t.shape[a+o]}) != shape[${a+o}] (${r[a+o]})`)}function zi(r,e,t){if(e.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${e.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(e.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${e.dtype}`);if(t.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${t}`);if(t.length===0){if(e.size===0)throw new Error(`Indices specified for empty output. indices shape: ${e.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}yy(t,e,r)}function vI(r,e,t){let n=e.shape.length,o=n>1?e.shape[n-1]:1,s=t.length,a=1;for(let c=o;c<s;++c)a*=t[c];let u=o<1?1:o,l=de(e.shape)/u,i=[...Lr(t.slice(0,o)),1],p=de(t);return{sliceRank:o,numUpdates:l,sliceSize:a,strides:i,outputSize:p}}function LL(r,e,t){let n=w(r,"tensor","tensorScatterupdate"),o=w(e,"indices","tensorScatterupdate","int32"),s=w(t,"updates","tensorScatterupdate");if(zi(s,o,n.shape),n.dtype!==s.dtype)throw new Error(`tensor and updates must have the same dtype, instead they are ${n.dtype} and ${s.dtype}.`);let a={tensor:n,indices:o,updates:s},u={};return C.runKernel(hs,a,u)}var SI=S({tensorScatterUpdate_:LL});function BL(r,e=1,t=!0){let n=w(r,"x","topk");if(n.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let o=n.shape[n.shape.length-1];if(e<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${e}`);if(e>o)throw new Error(`'k' passed to topk() must be <= the last dimension (${o}) but got ${e}`);let s={x:n},a={k:e,sorted:t},[u,l]=C.runKernel(Ss,s,a);return{values:u,indices:l}}var II=S({topk_:BL});function VL(r,e=0,t=1,n,o){if(Le(r),n!=null&&n==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new Ws(e,t,n,!0,o),a=he(r,n);for(let u=0;u<a.values.length;u++)a.values[u]=s.nextValue();return a.toTensor()}var CI=S({truncatedNormal_:VL});function UL(r,e=0){let t=w(r,"x","unique","string_or_numeric");_(t.rank>0,()=>"The input tensor must be at least 1D");let n={x:t},o={axis:e},[s,a]=C.runKernel(wi,n,o);return{values:s,indices:a}}var NI=S({unique_:UL});function WL(r,e,t){let n=w(r,"x","unsortedSegmentSum"),o=w(e,"segmentIds","unsortedSegmentSum","int32");_(an(t),()=>"numSegments must be of dtype int");let s={x:n,segmentIds:o},a={numSegments:t};return C.runKernel(Kp,s,a)}var TI=S({unsortedSegmentSum_:WL});function GL(r,e=0){let t=w(r,"x","unstack","string_or_numeric");_(e>=-t.shape.length&&e<t.shape.length,()=>`Axis = ${e} is not in [-${t.shape.length}, ${t.shape.length})`);let n={value:t},o={axis:e};return C.runKernel(vi,n,o)}var hr=S({unstack_:GL});function _I(r,e){return il(r,e,"right")}function kI(r,e=!0,t,n){return C.makeVariable(r,e,t,n)}function em(r,e){let t=[];for(let s=0;s<e.length;s++)e[s]&&t.push(s);let n=he(r,"int32"),o=he([t.length,r.length],"int32");for(let s=0;s<t.length;s++){let a=n.indexToLoc(t[s]),u=s*r.length;o.values.set(a,u)}return o.toTensor()}async function zL(r){let e=w(r,"condition","whereAsync","bool"),t=await e.data(),n=em(e.shape,t);return r!==e&&e.dispose(),n}var tm=zL;async function HL(r,e,t){let n=w(r,"tensor","boolMask"),o=w(e,"mask","boolMask","bool"),s=t??0,a=o.rank,u=n.shape;_(a>0,()=>"mask cannot be scalar"),qe(u.slice(s,s+a),o.shape,"mask's shape must match the first K dimensions of tensor's shape,");let l=1;for(let g=s;g<s+a;g++)l*=u[g];let i=u.slice(0,s).concat([l],u.slice(s+a)),p=M(n,i),c=M(o,[-1]),m=await tm(c),f=ho(m,[1]),d=Tc(p,f,s);return r!==n&&n.dispose(),e!==o&&o.dispose(),f.dispose(),p.dispose(),c.dispose(),m.dispose(),d}var qL=HL;function KL(r,e,t){let n=w(r,"x","transpose");if(e==null&&(e=n.shape.map((a,u)=>u).reverse()),_(n.rank===e.length,()=>`Error in transpose: rank of input ${n.rank} must match length of perm ${e}.`),e.forEach(a=>{_(a>=0&&a<n.rank,()=>`All entries in 'perm' must be between 0 and ${n.rank-1} but got ${e}`)}),n.rank<=1)return n.clone();let o={x:n},s={perm:e};return n.dtype==="complex64"?ie(()=>{let a=bn(n),u=co(n);return a=C.runKernel(cn,{x:a},s),u=C.runKernel(cn,{x:u},s),t&&(u=wt(u)),Bt(a,u)}):C.runKernel(cn,o,s)}var rm=S({transpose_:KL});function jL(r,e,t,n,o=!0){let s=w(r,"v","movingAverage"),a=w(e,"x","movingAverage"),u=w(t,"decay","movingAverage");Tv(s,a),_(Zt(s.shape,a.shape),()=>"Shape mismatch in v and x");let l=ee(1),i=re(l,u),p=U(re(a,s),i);if(o){_(n!=null,()=>"When using zeroDebias: true, step is required.");let c=w(n,"step","movingAverage");p=xe(p,re(l,xn(u,c)))}return Q(s,p)}var XL=S({movingAverage_:jL});function YL(r,e,t){Le(t);let n=w(r,"indices","scatterND","int32"),o=w(e,"updates","scatterND");zi(o,n,t);let s={indices:n,updates:o},a={shape:t};return C.runKernel(ds,s,a)}var QL=S({scatterND_:YL});function EI(r,e,t,n){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let o=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(t.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${t.length}, should be: ${s}.`);let a=e.size;if(!(e.rank===0||e.rank===1&&a===o))throw new Error(`sparseValues has incorrect shape ${e.shape}, should be [] or [${o}]`);if(e.dtype!==n.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}function JL(r,e,t,n=0){Le(t);let o=w(r,"sparseIndices","sparseToDense","int32"),s=w(e,"sparseValues","sparseToDense","string_or_numeric"),a=w(n,"defaultValue","sparseToDense",s.dtype);EI(o,s,t,a);let u={sparseIndices:o,sparseValues:s,defaultValue:a},l={outputShape:t};return C.runKernel(ws,u,l)}var eB=S({sparseToDense_:JL});function tB(r,e){let t=w(e,"indices","gatherND","int32"),o={params:w(r,"x","gatherND","string_or_numeric"),indices:t};return C.runKernel(Zo,o)}var rB=S({gatherND_:tB});function $I(r,e){if(e==null)return r.shape.slice();if(Zt(r.shape,e))return e;if(r.shape.length===e.length){let t=[];for(let n=0;n<r.shape.length;n++)e[n]==null&&r.shape[n]!=null?t.push(r.shape[n]):t.push(e[n]);return t}return e}function nB(r,e,t,n){let o=w(r,"x","dropout");if(_(o.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${o.dtype} tensor instead.`),_(e>=0&&e<1,()=>`rate must be a float in the range [0, 1), but got ${e}.`),e===0)return r instanceof Fe?o.clone():o;let s=$I(o,t),a=1-e,u=xe(Nc(Q(Ui(s,0,1,"float32",n),a)),a);return U(o,u)}var oB=S({dropout_:nB});function by(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function ul(r,e,t){let n=1-r%2,o=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+n-1);o[s]=e-t*Math.cos(a)}return ht(o,"float32")}async function sB(r,e,t=1){let n=w(r,"predictions","inTopK"),o=w(e,"targets","inTopK");_(n.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${n.rank}`),_(n.rank-1===o.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${n.rank} and targets rank ${o.rank}`),qe(n.shape.slice(0,n.shape.length-1),o.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=n.shape[n.shape.length-1];_(t>0&&t<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${t}`);let a=await n.data(),u=await o.data(),[l,i]=[a.length/s,s],p=Cx("bool",l);for(let c=0;c<l;c++){let m=c*i,f=a.subarray(m,m+i),d=[];for(let g=0;g<f.length;g++)d.push({value:f[g],index:g});d.sort((g,h)=>h.value-g.value),p[c]=0;for(let g=0;g<t;g++)if(d[g].index===u[c]){p[c]=1;break}}return r!==n&&n.dispose(),e!==o&&o.dispose(),yt(p,o.shape,"bool")}var aB=sB;var wy={};$e(wy,{conv2d:()=>RI,depthwiseConv2d:()=>OI,matMul:()=>PI});function iB(r,e,t,n,o,s="NHWC",a){let u=r;r.rank===3&&(u=M(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=e;l.rank===3&&(l=M(e,[1,e.shape[0],e.shape[1],e.shape[2]])),_(u.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${u.shape}.`),_(l.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${l.shape}.`),_(t.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${t}.`);let i=s==="NHWC"?u.shape[3]:u.shape[1],p=s==="NHWC"?l.shape[3]:l.shape[1];_(i===t[2],()=>`Error in conv2dDerFilter: depth of input ${i}) must match input depth in filter (${t[2]}.`),_(p===t[3],()=>`Error in conv2dDerFilter: depth of dy (${p}) must match output depth for filter (${t[3]}).`),et("conv2dDerFilter",o,a);let c={x:u,dy:l},m={strides:n,pad:o,dataFormat:s,dimRoundingMode:a,filterShape:t};return C.runKernel(Op,c,m)}var AI=S({conv2DBackpropFilter_:iB});function zs(r,e,t){if(t==null||t==="linear")return r;if(t==="relu")return U(r,Qc(e));throw new Error(`Cannot compute gradient for fused activation ${t}.`)}function Hs(r,e){let t=e,n=yc(r.shape,e.shape);return n.length>0&&(t=Ne(t,n)),M(t,r.shape)}function qs(r,e,t,n){if(e==="linear")return r;if(e==="relu")return fo(r);if(e==="elu")return vc(r);if(e==="relu6")return qc(r);if(e==="prelu")return Vc(r,t);if(e==="leakyrelu")return kc(r,n);if(e==="sigmoid")return zr(r);throw new Error(`Unknown fused activation ${e}.`)}var Ks=(r,e)=>!(r>0)||e==="linear";function uB({x:r,filter:e,strides:t,pad:n,dataFormat:o="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:u,activation:l="linear",preluActivationWeights:i,leakyreluAlpha:p}){if(l=l||"linear",Ks(C.state.gradientDepth,l)===!1){_(o==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${o} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let A=uo(r,e,t,n,o,s,a);return u!=null&&(A=Q(A,u)),qs(A,l,i,p)}let c=w(r,"x","conv2d","float32"),m=w(e,"filter","conv2d","float32"),f=c,d=!1;c.rank===3&&(d=!0,f=M(c,[1,c.shape[0],c.shape[1],c.shape[2]])),_(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),_(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),et("fused conv2d",n,a);let g=o==="NHWC"?f.shape[3]:f.shape[1];_(m.shape[2]===g,()=>`Error in conv2d: depth of input (${g}) must match input depth for filter ${m.shape[2]}.`),_(Et(t,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`);let h=Os(f.shape,m.shape,t,s,n,a),x;u!=null&&(x=w(u,"bias","fused conv2d"),[x]=me(x,c),o==="NHWC"?Ie(h.outShape,x.shape):(_(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),_(x.shape.length===0||x.shape[0]===h.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${h.outChannels})`)));let v;if(i!=null){let A=i.shape;if(_(A.length<=1||A.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${A.length}.`),A.length===1)_(A[0]===1||A[0]===h.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${A}) is not compatible with the number of output channels (${h.outChannels}).`);else if(A.length===3)try{Ie(A,h.outShape)}catch{let F=`Error in fused conv2d: PReLU activation weights (${A}) is not compatible with the output shape of the conv2d (${h.outShape}).`;throw Error(F)}v=w(i,"prelu weights","fused conv2d")}let I=(A,D)=>{_(o==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${o} but only NHWC is currently supported.`);let[F,R,O,B]=D,G=zs(A,O,l);_(Fs(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let K=gc(R.shape,G,F,t,n),oe=AI(R,G,F.shape,t,n),ue=[K,oe];if(B!=null){let Ee=Hs(B,G);ue.push(Ee)}return ue},T={x:f,filter:m,bias:x,preluActivationWeights:v},k={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a,activation:l,leakyreluAlpha:p};return u==null?Wt((D,F,R)=>{let O=C.runKernel(Zn,T,k);return R([F,D,O]),d&&(O=M(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:I}})(f,m):Wt((D,F,R,O)=>{let B=C.runKernel(Zn,T,k);return O([F,D,B,R]),d&&(B=M(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:I}})(f,m,x)}var RI=S({fusedConv2d_:uB});function lB(r,e,t,n,o,s=[1,1],a){let u=r;r.rank===3&&(u=M(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=e;l.rank===3&&(l=M(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let i={x:u,dy:l},p={strides:n,pad:o,dimRoundingMode:a,dilations:s,filterShape:t};return C.runKernel(Pp,i,p)}var DI=S({depthwiseConv2dNativeBackpropFilter_:lB});function pB(r,e,t,n,o,s=[1,1],a){let u=e,l=!1;e.rank===3&&(l=!0,u=M(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let i={dy:u,filter:t},p={strides:n,pad:o,dimRoundingMode:a,dilations:s,inputShape:r},c=C.runKernel(Mp,i,p);return l?M(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var FI=S({depthwiseConv2dNativeBackpropInput_:pB});function cB({x:r,filter:e,strides:t,pad:n,dataFormat:o="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:u,activation:l="linear",preluActivationWeights:i,leakyreluAlpha:p}){if(Ks(C.state.gradientDepth,l)===!1){let k=Pi(r,e,t,n,o,s,a);return u!=null&&(k=Q(k,u)),qs(k,l,i,p)}let c=w(r,"x","depthwiseConv2d","float32"),m=w(e,"filter","depthwiseConv2d","float32"),f=c,d=!1;c.rank===3&&(d=!0,f=M(c,[1,c.shape[0],c.shape[1],c.shape[2]])),_(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),_(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),_(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),_(Et(t,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),et("fused depthwiseConv2d",n,a);let g=Os(f.shape,m.shape,t,s,n,a,!0),h;u!=null&&(h=w(u,"bias","fused conv2d"),[h]=me(h,c),Ie(g.outShape,h.shape));let x;i!=null&&(x=w(i,"prelu weights","fused depthwiseConv2d"));let v=(k,A)=>{_(Fs(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[D,F,R,O]=A,B=zs(k,R,l),G=FI(F.shape,B,D,t,n,s,a),K=DI(F,B,D.shape,t,n,s,a);if(O!=null){let oe=Hs(h,B);return[G,K,oe]}return[G,K]},I={x:f,filter:m,bias:h,preluActivationWeights:x},T={strides:t,pad:n,dataFormat:o,dilations:s,dimRoundingMode:a,activation:l,leakyreluAlpha:p};return u==null?Wt((A,D,F)=>{let R=C.runKernel(Jn,I,T);return F([D,A,R]),d&&(R=M(R,[R.shape[1],R.shape[2],R.shape[3]])),{value:R,gradFunc:v}})(f,m):Wt((A,D,F,R)=>{let O=C.runKernel(Jn,I,T);return R([D,A,O,F]),d&&(O=M(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:v}})(f,m,h)}var OI=S({fusedDepthwiseConv2d_:cB});function mB({a:r,b:e,transposeA:t=!1,transposeB:n=!1,bias:o,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:u=.2}){if(Ks(C.state.gradientDepth,s)===!1){let B=Ce(r,e,t,n);return o!=null&&(B=Q(B,o)),qs(B,s,a,u)}let l=w(r,"a","fused matMul"),i=w(e,"b","fused matMul");[l,i]=me(l,i);let p=t?l.shape[l.rank-2]:l.shape[l.rank-1],c=n?i.shape[i.rank-1]:i.shape[i.rank-2],m=t?l.shape[l.rank-1]:l.shape[l.rank-2],f=n?i.shape[i.rank-2]:i.shape[i.rank-1],d=l.shape.slice(0,-2),g=i.shape.slice(0,-2),h=de(d),x=de(g);_(p===c,()=>`Error in fused matMul: inner shapes (${p}) and (${c}) of Tensors with shapes ${l.shape} and ${i.shape} and transposeA=${t} and transposeB=${n} must match.`);let I=Ie(l.shape.slice(0,-2),i.shape.slice(0,-2)).concat([m,f]),T=t?M(l,[h,p,m]):M(l,[h,m,p]),k=n?M(i,[x,f,c]):M(i,[x,c,f]),A;o!=null&&(A=w(o,"bias","fused matMul"),[A]=me(A,l),Ie(I,A.shape));let D;a!=null&&(D=w(a,"prelu weights","fused matMul"));let F=(B,G)=>{let[K,oe,ue,Ee]=G,le=zs(M(B,ue.shape),ue,s),Ae,Xe;if(!t&&!n?(Ae=Ce(le,oe,!1,!0),Xe=Ce(K,le,!0,!1)):!t&&n?(Ae=Ce(le,oe,!1,!1),Xe=Ce(le,K,!0,!1)):t&&!n?(Ae=Ce(oe,le,!1,!0),Xe=Ce(K,le,!1,!1)):(Ae=Ce(oe,le,!0,!0),Xe=Ce(le,K,!0,!0)),o!=null){let ut=Hs(Ee,le);return[Ae,Xe,ut]}else return[Ae,Xe]},R={a:T,b:k,bias:A,preluActivationWeights:D},O={transposeA:t,transposeB:n,activation:s,leakyreluAlpha:u};return o==null?Wt((G,K,oe)=>{let ue=C.runKernel(Qn,R,O);return oe([G,K,ue]),{value:M(ue,I),gradFunc:F}})(T,k):Wt((G,K,oe,ue)=>{let Ee=C.runKernel(Qn,R,O);return ue([G,K,Ee,oe]),{value:M(Ee,I),gradFunc:F}})(T,k,A)}var PI=S({fusedMatMul_:mB});function fB(r){return ul(r,.54,.46)}var MI=S({hammingWindow_:fB});function dB(r){return ul(r,.5,.5)}var nm=S({hannWindow_:dB});function hB(r,e,t,n=!1,o=0){let s=0,a=[];for(;s+e<=r.size;)a.push(we(r,s,e)),s+=t;if(n)for(;s<r.size;){let u=s+e-r.size,l=Oe([we(r,s,e-u),Hr([u],o)]);a.push(l),s+=t}return a.length===0?go([],[0,e]):M(Oe(a),[a.length,e])}var om=S({frame_:hB});function gB(r,e,t,n,o=nm){n==null&&(n=by(e));let s=om(r,e,t),a=U(s,o(e));return Gi(a,n)}var LI=S({stft_:gB});function xB(r,e,t,n,o="bilinear",s=0){let a=w(r,"image","cropAndResize"),u=w(e,"boxes","cropAndResize","float32"),l=w(t,"boxInd","cropAndResize","int32"),i=u.shape[0];_(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),_(u.rank===2&&u.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${i},4] but had shape ${u.shape}.`),_(l.rank===1&&l.shape[0]===i,()=>`Error in cropAndResize: boxInd must be have size [${i}] but had shape ${u.shape}.`),_(n.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${n.length}.`),_(n[0]>=1&&n[1]>=1,()=>`cropSize must be atleast [1,1], but was ${n}`),_(o==="bilinear"||o==="nearest",()=>`method must be bilinear or nearest, but was ${o}`);let p={image:a,boxes:u,boxInd:l},c={method:o,extrapolationValue:s,cropSize:n};return C.runKernel(qo,p,c)}var BI=S({cropAndResize_:xB});function yB(r){let e=w(r,"image","flipLeftRight","float32");_(e.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${e.rank}.`);let t={image:e};return C.runKernel(Yo,t,{})}var VI=S({flipLeftRight_:yB});function bB(r){let e=w(r,"image","grayscaleToRGB"),t=e.rank-1,n=e.shape[t];_(e.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${e.rank}.`),_(n===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${n}.`);let o=new Array(e.rank);return o.fill(1,0,t),o[t]=3,po(e,o)}var UI=S({grayscaleToRGB_:bB});function wB(r){let e=w(r,"image","RGBToGrayscale"),t=e.rank-1,n=e.shape[t];_(e.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${e.rank}.`),_(n===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${n}.`);let o=e.dtype,s=ge(e,"float32"),a=ht([.2989,.587,.114]),u;switch(e.rank){case 2:u=lo("ij,j->i",s,a);break;case 3:u=lo("ijk,k->ij",s,a);break;case 4:u=lo("ijkl,l->ijk",s,a);break;case 5:u=lo("ijklm,m->ijkl",s,a);break;case 6:u=lo("ijklmn,n->ijklm",s,a);break;default:throw new Error("Not a valid tensor rank.")}return u=rr(u,-1),ge(u,o)}var WI=S({rgbToGrayscale_:wB});function vB(r,e,t=0,n=.5){let o=w(r,"image","rotateWithOffset","float32");_(o.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${o.rank}.`);let s={image:o},a={radians:e,fillValue:t,center:n};return C.runKernel(Ns,s,a)}var GI=S({rotateWithOffset_:vB});function Nr(r,e,t,n,o,s){n==null&&(n=.5),o==null&&(o=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return t=Math.min(t,a),_(0<=n&&n<=1,()=>`iouThreshold must be in [0, 1], but was '${n}'`),_(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),_(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),_(e.rank===1,()=>"scores must be a 1D tensor"),_(e.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${e.shape[0]}`),_(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:t,iouThreshold:n,scoreThreshold:o,softNmsSigma:s}}function SB(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY){let s=w(r,"boxes","nonMaxSuppression","float32"),a=w(e,"scores","nonMaxSuppression","float32"),u=Nr(s,a,t,n,o);t=u.maxOutputSize,n=u.iouThreshold,o=u.scoreThreshold;let l={maxOutputSize:t,iouThreshold:n,scoreThreshold:o};return C.runKernel(ss,{boxes:s,scores:a},l)}var zI=S({nonMaxSuppression_:SB});function HI(r,e,t){let n=IB(r,e,t),o=n<0?-(n+1):n;r.splice(o,0,e)}function IB(r,e,t){return NB(r,e,t||CB)}function CB(r,e){return r>e?1:r<e?-1:0}function NB(r,e,t){let n=0,o=r.length,s=0,a=!1;for(;n<o;){s=n+(o-n>>>1);let u=t(e,r[s]);u>0?n=s+1:(o=s,a=!u)}return a?n:-n-1}function sm(r,e,t,n,o){return vy(r,e,t,n,o,0)}function am(r,e,t,n,o,s){return vy(r,e,t,n,o,0,!1,s,!0)}function im(r,e,t,n,o,s){return vy(r,e,t,n,o,s,!0)}function vy(r,e,t,n,o,s,a=!1,u=!1,l=!1){let i=[];for(let h=0;h<e.length;h++)e[h]>o&&i.push({score:e[h],boxIndex:h,suppressBeginIndex:0});i.sort(qI);let p=s>0?-.5/s:0,c=[],m=[];for(;c.length<t&&i.length>0;){let h=i.pop(),{score:x,boxIndex:v,suppressBeginIndex:I}=h;if(x<o)break;let T=!1;for(let k=c.length-1;k>=I;--k){let A=TB(r,v,c[k]);if(A>=n){T=!0;break}if(h.score=h.score*_B(n,p,A),h.score<=o)break}h.suppressBeginIndex=c.length,T||(h.score===x?(c.push(v),m.push(h.score)):h.score>o&&HI(i,h,qI))}let f=c.length,d=t-f;u&&d>0&&(c.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let g={selectedIndices:c};return a&&(g.selectedScores=m),l&&(g.validOutputs=f),g}function TB(r,e,t){let n=r.subarray(e*4,e*4+4),o=r.subarray(t*4,t*4+4),s=Math.min(n[0],n[2]),a=Math.min(n[1],n[3]),u=Math.max(n[0],n[2]),l=Math.max(n[1],n[3]),i=Math.min(o[0],o[2]),p=Math.min(o[1],o[3]),c=Math.max(o[0],o[2]),m=Math.max(o[1],o[3]),f=(u-s)*(l-a),d=(c-i)*(m-p);if(f<=0||d<=0)return 0;let g=Math.max(s,i),h=Math.max(a,p),x=Math.min(u,c),v=Math.min(l,m),I=Math.max(x-g,0)*Math.max(v-h,0);return I/(f+d-I)}function _B(r,e,t){let n=Math.exp(e*t*t);return t<=r?n:0}function qI(r,e){return r.score-e.score||r.score===e.score&&e.boxIndex-r.boxIndex}async function kB(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY){let s=w(r,"boxes","nonMaxSuppressionAsync"),a=w(e,"scores","nonMaxSuppressionAsync"),u=Nr(s,a,t,n,o);t=u.maxOutputSize,n=u.iouThreshold,o=u.scoreThreshold;let l=await Promise.all([s.data(),a.data()]),i=l[0],p=l[1],{selectedIndices:c}=sm(i,p,t,n,o);return s!==r&&s.dispose(),a!==e&&a.dispose(),ht(c,"int32")}var KI=kB;function EB(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=0){let a=w(r,"boxes","nonMaxSuppression"),u=w(e,"scores","nonMaxSuppression"),l=Nr(a,u,t,n,o,s);t=l.maxOutputSize,n=l.iouThreshold,o=l.scoreThreshold,s=l.softNmsSigma;let i={boxes:a,scores:u},p={maxOutputSize:t,iouThreshold:n,scoreThreshold:o,softNmsSigma:s},c=C.runKernel(is,i,p);return{selectedIndices:c[0],selectedScores:c[1]}}var jI=S({nonMaxSuppressionWithScore_:EB});async function $B(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=0){let a=w(r,"boxes","nonMaxSuppressionAsync"),u=w(e,"scores","nonMaxSuppressionAsync"),l=Nr(a,u,t,n,o,s);t=l.maxOutputSize,n=l.iouThreshold,o=l.scoreThreshold,s=l.softNmsSigma;let i=await Promise.all([a.data(),u.data()]),p=i[0],c=i[1],{selectedIndices:m,selectedScores:f}=im(p,c,t,n,o,s);return a!==r&&a.dispose(),u!==e&&u.dispose(),{selectedIndices:ht(m,"int32"),selectedScores:ht(f)}}var XI=$B;function AB(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=!1){let a=w(r,"boxes","nonMaxSuppression"),u=w(e,"scores","nonMaxSuppression"),l=Nr(a,u,t,n,o,null),i=l.maxOutputSize,p=l.iouThreshold,c=l.scoreThreshold,m={boxes:a,scores:u},f={maxOutputSize:i,iouThreshold:p,scoreThreshold:c,padToMaxOutputSize:s},d=C.runKernel(as,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var YI=S({nonMaxSuppressionPadded_:AB});async function RB(r,e,t,n=.5,o=Number.NEGATIVE_INFINITY,s=!1){let a=w(r,"boxes","nonMaxSuppressionAsync"),u=w(e,"scores","nonMaxSuppressionAsync"),l=Nr(a,u,t,n,o,null),i=l.maxOutputSize,p=l.iouThreshold,c=l.scoreThreshold,[m,f]=await Promise.all([a.data(),u.data()]),{selectedIndices:d,validOutputs:g}=am(m,f,i,p,c,s);return a!==r&&a.dispose(),u!==e&&u.dispose(),{selectedIndices:ht(d,"int32"),validOutputs:ee(g,"int32")}}var QI=RB;function DB(r,e,t=!1,n=!1){let o=w(r,"images","resizeBilinear");_(o.rank===3||o.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${o.rank}.`),_(e.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${e}.`),_(n===!1||t===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=o,a=!1;o.rank===3&&(a=!0,s=M(o,[1,o.shape[0],o.shape[1],o.shape[2]]));let[]=e,u={images:s},l={alignCorners:t,halfPixelCenters:n,size:e},i=C.runKernel(ms,u,l);return a?M(i,[i.shape[1],i.shape[2],i.shape[3]]):i}var ZI=S({resizeBilinear_:DB});function FB(r,e,t=!1,n=!1){let o=w(r,"images","resizeNearestNeighbor");_(o.rank===3||o.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${o.rank}.`),_(e.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${e}.`),_(o.dtype==="float32"||o.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),_(n===!1||t===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=o,a=!1;o.rank===3&&(a=!0,s=M(o,[1,o.shape[0],o.shape[1],o.shape[2]]));let[]=e,u={images:s},l={alignCorners:t,halfPixelCenters:n,size:e},i=C.runKernel(cs,u,l);return a?M(i,[i.shape[1],i.shape[2],i.shape[3]]):i}var JI=S({resizeNearestNeighbor_:FB});function OB(r,e="binary",t=!1,n=.5){let o=w(r,"image","threshold"),s=.2989,a=.587,u=.114,l=o.shape[0]*o.shape[1],i=U(ht([n]),255),p,c,m,f;if(_(o.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${o.rank}.`),_(o.shape[2]===3||o.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${o.shape[2]}.`),_(o.dtype==="int32"||o.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${o.dtype}.`),_(e==="otsu"||e==="binary",()=>`Method must be binary or otsu, but was ${e}`),o.shape[2]===3){[p,c,m]=wn(o,[1,1,1],-1);let h=U(p,s),x=U(c,a),v=U(m,u);f=Q(Q(h,x),v)}else f=r;if(e==="otsu"){let h=hc(ge(Kc(f),"int32"),yt([]),256);i=PB(h,l)}let d=t?Li(f,i):Ms(f,i);return ge(U(d,255),"int32")}function PB(r,e){let t=ht([-1]),n=ht([0]),o=ht([0]),s,a,u,l,i,p;for(let c=0;c<r.size-1;c++){s=we(r,0,c+1),a=we(r,c+1),i=xe(Ne(s),e),p=xe(Ne(a),e);let m=Ne(U(s,mo(0,s.size)));u=xe(m,Ne(s));let f=Hr(a.shape,s.size),d=Q(mo(0,a.size),f),g=U(a,d);l=xe(Ne(g),Ne(a));let h=re(u,l),x=re(u,l),v=U(i,p);o=U(U(v,h),x);let I=Ms(o,n);n=fr(I,o,n),t=fr(I,ht([c]),t)}return t}var eC=S({threshold_:OB});function MB(r,e,t="nearest",n="constant",o=0,s){let a=w(r,"image","transform","float32"),u=w(e,"transforms","transform","float32");_(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),_(u.rank===2&&(u.shape[0]===a.shape[0]||u.shape[0]===1)&&u.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),_(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let l={image:a,transforms:u},i={interpolation:t,fillMode:n,fillValue:o,outputShape:s};return C.runKernel(Is,l,i)}var tC=S({transform_:MB});function LB(r,e,t){let n=w(r,"a","bandPart");_(n.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${n.rank}.`);let o=n.shape,[s,a]=n.shape.slice(-2),u,l;typeof e=="number"?(_(e%1===0,()=>`bandPart(): numLower must be an integer, got ${e}.`),_(e<=s,()=>`bandPart(): numLower (${e}) must not be greater than the number of rows (${s}).`),u=w(e<0?s:e,"numLower","bandPart")):(_(e.dtype==="int32",()=>"bandPart(): numLower's dtype must be an int32."),u=fr(ol(e,0),s,Vs(e,s))),typeof t=="number"?(_(t%1===0,()=>`bandPart(): numUpper must be an integer, got ${t}.`),_(t<=a,()=>`bandPart(): numUpper (${t}) must not be greater than the number of columns (${a}).`),l=w(t<0?a:t,"numUpper","bandPart")):(_(t.dtype==="int32",()=>"bandPart(): numUpper's dtype must be an int32."),l=fr(ol(t,0),a,Vs(t,a)));let i=M(mo(0,s,1,"int32"),[-1,1]),p=mo(0,a,1,"int32"),c=re(i,p),m=Ls(Li(c,u),_c(c,wt(l))),f=Cr([s,a],n.dtype);return M(Ft(hr(M(n,[-1,s,a])).map(d=>fr(m,d,f))),o)}var rC=S({bandPart_:LB});function BB(r){let e;if(Array.isArray(r)){e=!1,_(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let o=r[0].shape[0];for(let s=1;s<r.length;++s)_(r[s].shape[0]===o,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${o})`)}else e=!0,r=wn(r,r.shape[0],0).map(o=>ho(o,[0]));_(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let t=[],n=r;for(let o=0;o<r.length;++o)t.push(C.tidy(()=>{let s=n[o];if(o>0)for(let a=0;a<o;++a){let u=U(Ne(U(t[a],s)),t[a]);s=re(s,u)}return xe(s,Ps(s,"euclidean"))}));return e?Ft(t,0):t}var nC=S({gramSchmidt_:BB});function VB(r,e=!1){if(_(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return oC(r,e);{let t=r.shape.slice(0,r.shape.length-2).reduce((l,i)=>l*i),n=hr(M(r,[t,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),o=[],s=[];n.forEach(l=>{let[i,p]=oC(l,e);o.push(i),s.push(p)});let a=M(Ft(o,0),r.shape),u=M(Ft(s,0),r.shape);return[a,u]}}function oC(r,e=!1){return C.tidy(()=>{_(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let t=r.shape[0],n=r.shape[1],o=Cc(t),s=tr(r),a=go([[1]],[1,1]),u=tr(a),l=t>=n?n:t;for(let i=0;i<l;++i){let p=s,c=u,m=o;[u,s,o]=C.tidy(()=>{let f=we(s,[i,i],[t-i,1]),d=Ps(f),g=we(s,[i,i],[1,1]),h=fr(Ms(g,0),go([[-1]]),go([[1]])),x=re(g,U(h,d)),v=xe(f,x);v.shape[0]===1?u=tr(a):u=Oe([a,we(v,[1,0],[v.shape[0]-1,v.shape[1]])],0);let I=wt(xe(Ce(h,x),d)),T=we(s,[i,0],[t-i,n]),k=U(I,u),A=rm(u);if(i===0)s=re(T,Ce(k,Ce(A,T)));else{let R=re(T,Ce(k,Ce(A,T)));s=Oe([we(s,[0,0],[i,n]),R],0)}let D=rm(k),F=we(o,[0,i],[t,o.shape[1]-i]);if(i===0)o=re(F,Ce(Ce(F,u),D));else{let R=re(F,Ce(Ce(F,u),D));o=Oe([we(o,[0,0],[t,i]),R],1)}return[u,s,o]}),Qe([p,c,m])}return!e&&t>n&&(o=we(o,[0,0],[t,n]),s=we(s,[0,0],[n,n])),[o,s]})}var sC=S({qr_:VB});var Ze;(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(Ze||(Ze={}));function UB(r,e,t=Ze.SUM_BY_NONZERO_WEIGHTS){let n=w(r,"losses","computeWeightedLoss"),o=null;e!=null&&(o=w(e,"weights","computeWeightedLoss"));let s=o==null?n:U(n,o);if(t===Ze.NONE)return s;if(t===Ze.SUM)return Ne(s);if(t===Ze.MEAN){if(o==null)return Bs(s);{let a=n.size/o.size,u=xe(Ne(s),Ne(o));return a>1?xe(u,ee(a)):u}}if(t===Ze.SUM_BY_NONZERO_WEIGHTS){if(o==null)return xe(Ne(s),ee(n.size));{let a=U(o,Kr(n.shape)),u=ge(Ne(Lc(a,ee(0))),"float32");return xe(Ne(s),u)}}throw Error(`Unknown reduction: ${t}`)}var vt=S({computeWeightedLoss_:UB});function WB(r,e,t,n=Ze.SUM_BY_NONZERO_WEIGHTS){let o=w(r,"labels","absoluteDifference"),s=w(e,"predictions","absoluteDifference"),a=null;t!=null&&(a=w(t,"weights","absoluteDifference")),qe(o.shape,s.shape,"Error in absoluteDifference: ");let u=ft(re(o,s));return vt(u,a,n)}var aC=S({absoluteDifference_:WB});function GB(r,e,t,n,o=Ze.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","cosineDistance"),a=w(e,"predictions","cosineDistance"),u=null;n!=null&&(u=w(n,"weights","cosineDistance")),qe(s.shape,a.shape,"Error in cosineDistance: ");let l=ee(1),i=re(l,Ne(U(s,a),t,!0));return vt(i,u,o)}var iC=S({cosineDistance_:GB});function zB(r,e,t,n=Ze.SUM_BY_NONZERO_WEIGHTS){let o=w(r,"labels","hingeLoss"),s=w(e,"predictions","hingeLoss"),a=null;t!=null&&(a=w(t,"weights","hingeLoss")),qe(o.shape,s.shape,"Error in hingeLoss: ");let u=ee(1);o=re(U(ee(2),o),u);let l=fo(re(u,U(o,s)));return vt(l,a,n)}var uC=S({hingeLoss_:zB});function HB(r,e,t,n=1,o=Ze.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","huberLoss"),a=w(e,"predictions","huberLoss"),u=null;t!=null&&(u=w(t,"weights","huberLoss")),qe(s.shape,a.shape,"Error in huberLoss: ");let l=ee(n),i=ft(re(a,s)),p=Vs(i,l),c=re(i,p),m=Q(U(ee(.5),dt(p)),U(l,c));return vt(m,u,o)}var lC=S({huberLoss_:HB});function qB(r,e,t,n=1e-7,o=Ze.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","logLoss"),a=w(e,"predictions","logLoss"),u=null;t!=null&&(u=w(t,"weights","logLoss")),qe(s.shape,a.shape,"Error in logLoss: ");let l=ee(1),i=ee(n),p=wt(U(s,yn(Q(a,i)))),c=U(re(l,s),yn(Q(re(l,a),i))),m=re(p,c);return vt(m,u,o)}var pC=S({logLoss_:qB});function KB(r,e,t,n=Ze.SUM_BY_NONZERO_WEIGHTS){let o=w(r,"labels","meanSquaredError"),s=w(e,"predictions","meanSquaredError"),a=null;t!=null&&(a=w(t,"weights","meanSquaredError")),qe(o.shape,s.shape,"Error in meanSquaredError: ");let u=Yc(o,s);return vt(u,a,n)}var cC=S({meanSquaredError_:KB});function jB(r,e){let t=w(r,"labels","sigmoidCrossEntropyWithLogits"),n=w(e,"logits","sigmoidCrossEntropyWithLogits");qe(t.shape,n.shape,"Error in sigmoidCrossEntropyWithLogits: ");let o=fo(n),s=U(n,t),a=Ec(Ir(wt(ft(n))));return Q(re(o,s),a)}function XB(r,e,t,n=0,o=Ze.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"multiClassLabels","sigmoidCrossEntropy"),a=w(e,"logits","sigmoidCrossEntropy"),u=null;if(t!=null&&(u=w(t,"weights","sigmoidCrossEntropy")),qe(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),n>0){let i=ee(n),p=ee(1),c=ee(.5);s=Q(U(s,re(p,i)),U(c,i))}let l=jB(s,a);return vt(l,u,o)}var mC=S({sigmoidCrossEntropy_:XB});function YB(r,e,t=-1){if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${e.rank} and dim was ${t}`);return Wt((o,s,a)=>{let l=Ac(s,[t],!0),i=re(ge(s,"float32"),l);a([o,i]);let p=wt(U(i,o));return{value:Ne(p,[t]),gradFunc:(f,d)=>{let[g,h]=d,x=gn(f.shape,[t]);return[U(M(f,x),re(ge(g,"float32"),Ir(h))),U(M(f,x),re(Ir(h),ge(g,"float32")))]}}})(r,e)}function QB(r,e,t,n=0,o=Ze.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"onehotLabels","softmaxCrossEntropy"),a=w(e,"logits","softmaxCrossEntropy"),u=null;if(t!=null&&(u=w(t,"weights","softmaxCrossEntropy")),qe(s.shape,a.shape,"Error in softmaxCrossEntropy: "),n>0){let i=ee(n),p=ee(1),c=ee(s.shape[1]);s=Q(U(s,re(p,i)),xe(i,c))}let l=YB(s,a);return vt(l,u,o)}var fC=S({softmaxCrossEntropy_:QB});function ZB(r,e,t,n){let o=w(r,"indices","sparseFillEmptyRows","int32"),s=w(e,"values","sparseFillEmptyRows"),a=w(t,"denseShape","sparseFillEmptyRows","int32"),u=w(n,"defaultValue","sparseFillEmptyRows",s.dtype);if(o.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${o.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(u.rank!==0)throw new Error(`Default value should be a scalar but received shape ${u.shape}`);let l={indices:o,values:s,denseShape:a,defaultValue:u},i=C.runKernel(mi,l);return{outputIndices:i[0],outputValues:i[1],emptyRowIndicator:i[2],reverseIndexMap:i[3]}}var dC=S({sparseFillEmptyRows_:ZB});function JB(r,e,t){let n=w(r,"inputIndices","sparseReshape","int32"),o=w(e,"inputShape","sparseReshape","int32"),s=w(t,"newShape","sparseReshape","int32");if(n.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${n.shape}`);if(o.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${o.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:n,inputShape:o,newShape:s},u=C.runKernel(bs,a);return{outputIndices:u[0],outputShape:u[1]}}var hC=S({sparseReshape_:JB});function eV(r,e,t){let n=w(r,"data","sparseSegmentMean"),o=w(e,"indices","sparseSegmentMean","int32"),s=w(t,"segmentIds","sparseSegmentMean","int32");if(n.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${o.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:n,indices:o,segmentIds:s};return C.runKernel(fi,a)}var gC=S({sparseSegmentMean_:eV});function tV(r,e,t){let n=w(r,"data","sparseSegmentSum"),o=w(e,"indices","sparseSegmentSum","int32"),s=w(t,"segmentIds","sparseSegmentSum","int32");if(n.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${o.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:n,indices:o,segmentIds:s};return C.runKernel(di,a)}var xC=S({sparseSegmentSum_:tV});function rV(r,e,t,n,o,s,a,u){let l=w(r,"data","stringNGrams","string");if(l.dtype!=="string")throw new Error("Data must be of datatype string");if(l.shape.length!==1)throw new Error(`Data must be a vector, saw: ${l.shape}`);let i=w(e,"dataSplits","stringNGrams");if(i.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let p={separator:t,nGramWidths:n,leftPad:o,rightPad:s,padWidth:a,preserveShortSequences:u},c={data:l,dataSplits:i},m=C.runKernel(gi,c,p);return{nGrams:m[0],nGramsSplits:m[1]}}var yC=S({stringNGrams_:rV});function nV(r,e,t=!0){let n=w(r,"input","stringSplit","string"),o=w(e,"delimiter","stringSplit","string");if(n.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${n.shape}`);if(o.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${o.shape}`);let s={skipEmpty:t},a={input:n,delimiter:o},u=C.runKernel(xi,a,s);return{indices:u[0],values:u[1],shape:u[2]}}var bC=S({stringSplit_:nV});function oV(r,e){let t=w(r,"input","stringToHashBucketFast","string"),n={numBuckets:e};if(e<=0)throw new Error("Number of buckets must be at least 1");let o={input:t};return C.runKernel(yi,o,n)}var wC=S({stringToHashBucketFast_:oV});function sV(r,e,t,n=!0){let o=w(r,"input","staticRegexReplace","string"),s={pattern:e,rewrite:t,replaceGlobal:n};return C.runKernel(hi,{x:o},s)}var vC=S({staticRegexReplace_:sV});var aV={fft:Wi,ifft:Gs,rfft:Gi,irfft:Xc},iV={hammingWindow:MI,hannWindow:nm,frame:om,stft:LI},uV={flipLeftRight:VI,grayscaleToRGB:UI,resizeNearestNeighbor:JI,resizeBilinear:ZI,rgbToGrayscale:WI,rotateWithOffset:GI,cropAndResize:BI,nonMaxSuppression:zI,nonMaxSuppressionAsync:KI,nonMaxSuppressionWithScore:jI,nonMaxSuppressionWithScoreAsync:XI,nonMaxSuppressionPadded:YI,nonMaxSuppressionPaddedAsync:QI,threshold:eC,transform:tC},lV={bandPart:rC,gramSchmidt:nC,qr:sC},pV={absoluteDifference:aC,computeWeightedLoss:vt,cosineDistance:iC,hingeLoss:uC,huberLoss:lC,logLoss:pC,meanSquaredError:cC,sigmoidCrossEntropy:mC,softmaxCrossEntropy:fC},cV={sparseFillEmptyRows:dC,sparseReshape:hC,sparseSegmentMean:gC,sparseSegmentSum:xC},mV={stringNGrams:yC,stringSplit:bC,stringToHashBucketFast:wC,staticRegexReplace:vC};var fV=new Map,dV=new Map,um=class{getClassName(){return this.constructor.className}static fromConfig(e,t){return new e(t)}},Sy=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(e){r.getMap().classNameMap[e.className]=[e,e.fromConfig]}};function SC(r,e,t){_(r.className!=null,()=>"Class being registered does not have the static className property defined."),_(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),_(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof e>"u"&&(e="Custom"),typeof t>"u"&&(t=r.className);let n=t,o=e+">"+n;return Sy.register(r),fV.set(o,r),dV.set(r,o),r}var Gt=class extends um{minimize(e,t=!1,n){let{value:o,grads:s}=this.computeGradients(e,n);if(n!=null){let a=n.map(u=>({name:u.name,tensor:s[u.name]}));this.applyGradients(a)}else this.applyGradients(s);return Qe(s),t?o:(o.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(e,t){return aS(e,t)}dispose(){this.iterations_!=null&&Qe(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:ee(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(e){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(e){return this.iterations_=(await e[0].tensor.data())[0],e.slice(1)}};Object.defineProperty(Gt,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var lm=class extends Gt{static get className(){return"Adadelta"}constructor(e,t,n=null){super(),this.learningRate=e,this.rho=t,this.epsilon=n,this.accumulatedGrads=[],this.accumulatedUpdates=[],n==null&&(this.epsilon=C.backend.epsilon())}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=C.registeredVariables[n],a=!1;this.accumulatedGrads[o]==null&&(this.accumulatedGrads[o]={originalName:`${n}/accum_grad`,variable:ie(()=>it(s).variable(a))}),this.accumulatedUpdates[o]==null&&(this.accumulatedUpdates[o]={originalName:`${n}/accum_var`,variable:ie(()=>it(s).variable(a))});let u=Array.isArray(e)?e[o].tensor:e[n];if(u==null)return;let l=this.accumulatedGrads[o].variable,i=this.accumulatedUpdates[o].variable;ie(()=>{let p=Q(U(l,this.rho),U(dt(u),1-this.rho)),c=U(xe(Ut(Q(i,this.epsilon)),Ut(Q(l,this.epsilon))),u),m=Q(U(i,this.rho),U(dt(c),1-this.rho));l.assign(p),i.assign(m);let f=Q(U(c,-this.learningRate),s);s.assign(f)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(Qe(this.accumulatedGrads.map(e=>e.variable)),Qe(this.accumulatedUpdates.map(e=>e.variable)))}async getWeights(){let e=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=e.length/2,n=!1;this.accumulatedGrads=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedUpdates=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.rho,t.epsilon)}};var pm=class extends Gt{static get className(){return"Adagrad"}constructor(e,t=.1){super(),this.learningRate=e,this.initialAccumulatorValue=t,this.accumulatedGrads=[]}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=C.registeredVariables[n];this.accumulatedGrads[o]==null&&(this.accumulatedGrads[o]={originalName:`${n}/accumulator`,variable:ie(()=>Hr(s.shape,this.initialAccumulatorValue).variable(!1))});let a=Array.isArray(e)?e[o].tensor:e[n];if(a==null)return;let u=this.accumulatedGrads[o].variable;ie(()=>{let l=Q(u,dt(a));u.assign(l);let i=Q(U(xe(a,Ut(Q(l,C.backend.epsilon()))),-this.learningRate),s);s.assign(i)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&Qe(this.accumulatedGrads.map(e=>e.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulatedGrads=e.map(n=>({originalName:n.name,variable:n.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(e,t){return new e(t.learningRate,t.initialAccumulatorValue)}};var cm=class extends Gt{static get className(){return"Adam"}constructor(e,t,n,o=null){super(),this.learningRate=e,this.beta1=t,this.beta2=n,this.epsilon=o,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],ie(()=>{this.accBeta1=ee(t).variable(),this.accBeta2=ee(n).variable()}),o==null&&(this.epsilon=C.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(n=>n.name):Object.keys(e);ie(()=>{let n=re(1,this.accBeta1),o=re(1,this.accBeta2);t.forEach((s,a)=>{let u=C.registeredVariables[s],l=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:ie(()=>it(u).variable(l))}),this.accumulatedSecondMoment[a]==null&&(this.accumulatedSecondMoment[a]={originalName:`${s}/v`,variable:ie(()=>it(u).variable(l))});let i=Array.isArray(e)?e[a].tensor:e[s];if(i==null)return;let p=this.accumulatedFirstMoment[a].variable,c=this.accumulatedSecondMoment[a].variable,m=Q(U(p,this.beta1),U(i,1-this.beta1)),f=Q(U(c,this.beta2),U(dt(i),1-this.beta2)),d=xe(m,n),g=xe(f,o);p.assign(m),c.assign(f);let h=Q(U(xe(d,Q(Ut(g),this.epsilon)),-this.learningRate),u);u.assign(h)}),this.accBeta1.assign(U(this.accBeta1,this.beta1)),this.accBeta2.assign(U(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&Qe(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedSecondMoment!=null&&Qe(this.accumulatedSecondMoment.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e),ie(()=>{this.accBeta1.assign(xn(this.beta1,this.iterations_+1)),this.accBeta2.assign(xn(this.beta2,this.iterations_+1))});let t=e.length/2,n=!1;this.accumulatedFirstMoment=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedSecondMoment=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon)}};var mm=class extends Gt{static get className(){return"Adamax"}constructor(e,t,n,o=null,s=0){super(),this.learningRate=e,this.beta1=t,this.beta2=n,this.epsilon=o,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],ie(()=>{this.iteration=ee(0).variable(),this.accBeta1=ee(t).variable()}),o==null&&(this.epsilon=C.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(n=>n.name):Object.keys(e);ie(()=>{let n=re(1,this.accBeta1),o=xe(-this.learningRate,Q(U(this.iteration,this.decay),1));t.forEach((s,a)=>{let u=C.registeredVariables[s],l=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:it(u).variable(l)}),this.accumulatedWeightedInfNorm[a]==null&&(this.accumulatedWeightedInfNorm[a]={originalName:`${s}/v`,variable:it(u).variable(l)});let i=Array.isArray(e)?e[a].tensor:e[s];if(i==null)return;let p=this.accumulatedFirstMoment[a].variable,c=this.accumulatedWeightedInfNorm[a].variable,m=Q(U(p,this.beta1),U(i,1-this.beta1)),f=U(c,this.beta2),d=ft(i),g=Pc(f,d);p.assign(m),c.assign(g);let h=Q(U(xe(o,n),xe(m,Q(g,this.epsilon))),u);u.assign(h)}),this.iteration.assign(Q(this.iteration,1)),this.accBeta1.assign(U(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&Qe(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedWeightedInfNorm!=null&&Qe(this.accumulatedWeightedInfNorm.map(e=>e.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(e){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon,t.decay)}};var Hi=class extends Gt{static get className(){return"SGD"}constructor(e){super(),this.learningRate=e,this.setLearningRate(e)}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=Array.isArray(e)?e[o].tensor:e[n];if(s==null)return;let a=C.registeredVariables[n];ie(()=>{let u=Q(U(this.c,s),a);a.assign(u)})}),this.incrementIterations()}setLearningRate(e){this.learningRate=e,this.c!=null&&this.c.dispose(),this.c=Vt(ee(-e))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(e){if(e=await this.extractIterations(e),e.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(e,t){return new e(t.learningRate)}};var fm=class extends Hi{static get className(){return"Momentum"}constructor(e,t,n=!1){super(e),this.learningRate=e,this.momentum=t,this.useNesterov=n,this.accumulations=[],this.m=ee(this.momentum)}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=C.registeredVariables[n];this.accumulations[o]==null&&(this.accumulations[o]={originalName:`${n}/momentum`,variable:ie(()=>it(s).variable(!1))});let a=this.accumulations[o].variable,u=Array.isArray(e)?e[o].tensor:e[n];u!=null&&ie(()=>{let l,i=Q(U(this.m,a),u);this.useNesterov?l=Q(U(this.c,Q(u,U(i,this.m))),s):l=Q(U(this.c,i),s),a.assign(i),s.assign(l)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&Qe(this.accumulations.map(e=>e.variable))}setMomentum(e){this.momentum=e}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulations=e.map(n=>({originalName:n.name,variable:n.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(e,t){return new e(t.learningRate,t.momentum,t.useNesterov)}};var dm=class extends Gt{static get className(){return"RMSProp"}constructor(e,t=.9,n=0,o=null,s=!1){if(super(),this.learningRate=e,this.decay=t,this.momentum=n,this.epsilon=o,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,o==null&&(this.epsilon=C.backend.epsilon()),e==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(e){(Array.isArray(e)?e.map(n=>n.name):Object.keys(e)).forEach((n,o)=>{let s=C.registeredVariables[n],a=!1;this.accumulatedMeanSquares[o]==null&&(this.accumulatedMeanSquares[o]={originalName:`${n}/rms`,variable:ie(()=>it(s).variable(a))}),this.accumulatedMoments[o]==null&&(this.accumulatedMoments[o]={originalName:`${n}/momentum`,variable:ie(()=>it(s).variable(a))}),this.accumulatedMeanGrads[o]==null&&this.centered&&(this.accumulatedMeanGrads[o]={originalName:`${n}/mg`,variable:ie(()=>it(s).variable(a))});let u=Array.isArray(e)?e[o].tensor:e[n];if(u==null)return;let l=this.accumulatedMeanSquares[o].variable,i=this.accumulatedMoments[o].variable;ie(()=>{let p=Q(U(l,this.decay),U(dt(u),1-this.decay));if(this.centered){let c=this.accumulatedMeanGrads[o].variable,m=Q(U(c,this.decay),U(u,1-this.decay)),f=xe(U(u,this.learningRate),Ut(re(p,Q(dt(m),this.epsilon)))),d=Q(U(i,this.momentum),f);l.assign(p),c.assign(m),i.assign(d);let g=re(s,d);s.assign(g)}else{let c=Q(U(l,this.decay),U(dt(u),1-this.decay)),m=Q(U(i,this.momentum),xe(U(u,this.learningRate),Ut(Q(c,this.epsilon))));l.assign(c),i.assign(m);let f=re(s,m);s.assign(f)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&Qe(this.accumulatedMeanSquares.map(e=>e.variable)),this.accumulatedMeanGrads!=null&&this.centered&&Qe(this.accumulatedMeanGrads.map(e=>e.variable)),this.accumulatedMoments!=null&&Qe(this.accumulatedMoments.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&e.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=this.centered?e.length/3:e.length/2,n=!1;this.accumulatedMeanSquares=e.slice(0,t).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.accumulatedMoments=e.slice(t,t*2).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})),this.centered&&(this.accumulatedMeanGrads=e.slice(t*2,t*3).map(o=>({originalName:o.name,variable:o.tensor.variable(n)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(e,t){return new e(t.learningRate,t.decay,t.momentum,t.epsilon,t.centered)}};var hV=[lm,pm,cm,mm,fm,dm,Hi];function IC(){for(let r of hV)SC(r)}var cl={};$e(cl,{CompositeArrayBuffer:()=>bt,browserFiles:()=>NC,browserHTTPRequest:()=>EC,concatenateArrayBuffers:()=>Uv,copyModel:()=>t0,decodeWeights:()=>ac,decodeWeightsStream:()=>ic,encodeWeights:()=>Mv,fromMemory:()=>$C,fromMemorySync:()=>ky,getLoadHandlers:()=>Hv,getModelArtifactsForJSON:()=>$i,getModelArtifactsForJSONSync:()=>ty,getModelArtifactsInfoForJSON:()=>Br,getSaveHandlers:()=>zv,getWeightSpecs:()=>ju,http:()=>gm,isHTTPScheme:()=>hm,listModels:()=>Jv,loadWeights:()=>_C,moveModel:()=>r0,registerLoadRouter:()=>Gv,registerSaveRouter:()=>Wv,removeModel:()=>e0,weightsLoaderFactory:()=>Ty,withSaveHandler:()=>AC,withSaveHandlerSync:()=>RC});var gV="model",xV=".json",yV=".weights.bin";function CC(r){return new Promise(e=>setTimeout(e)).then(r)}var qi=class r{constructor(e){if(!$().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");e.startsWith(r.URL_SCHEME)&&(e=e.slice(r.URL_SCHEME.length)),(e==null||e.length===0)&&(e=gV),this.modelJsonFileName=e+xV,this.weightDataFileName=e+yV}async save(e){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let t=bt.join(e.weightData),n=window.URL.createObjectURL(new Blob([t],{type:"application/octet-stream"}));if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:e.weightSpecs}],s=uc(e,o),a=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),u=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(u.download=this.modelJsonFileName,u.href=a,await CC(()=>u.dispatchEvent(new MouseEvent("click"))),e.weightData!=null){let l=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;l.download=this.weightDataFileName,l.href=n,await CC(()=>l.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:Br(e)}}}};qi.URL_SCHEME="downloads://";var Iy=class{constructor(e){if(e==null||e.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${e}`);this.jsonFile=e[0],this.weightsFiles=e.slice(1)}async load(){return new Promise((e,t)=>{let n=new FileReader;n.onload=o=>{let s=JSON.parse(o.target.result),a=s.modelTopology;if(a==null){t(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){t(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){e({modelTopology:a});return}let l=$i(s,i=>this.loadWeights(i));e(l)},n.onerror=o=>t(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),n.readAsText(this.jsonFile)})}loadWeights(e){let t=[],n=[];for(let a of e)t.push(...a.weights),n.push(...a.paths);let o=this.checkManifestAndWeightFiles(e),s=n.map(a=>this.loadWeightsFile(a,o[a]));return Promise.all(s).then(a=>[t,a])}loadWeightsFile(e,t){return new Promise((n,o)=>{let s=new FileReader;s.onload=a=>{let u=a.target.result;n(u)},s.onerror=a=>o(`Failed to weights data from file of path '${e}'.`),s.readAsArrayBuffer(t)})}checkManifestAndWeightFiles(e){let t=[],n=this.weightsFiles.map(s=>ey(s.name)),o={};for(let s of e)s.paths.forEach(a=>{let u=ey(a);if(t.indexOf(u)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${u}'`);if(t.push(u),n.indexOf(u)===-1)throw new Error(`Weight file with basename '${u}' is not provided.`);o[a]=this.weightsFiles[n.indexOf(u)]});if(t.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${t.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return o}},bV=r=>$().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(qi.URL_SCHEME)?wV(r.slice(qi.URL_SCHEME.length)):null;pt.registerSaveRouter(bV);function wV(r="model"){return new qi(r)}function NC(r){return new Iy(r)}function Cy(r,e,t,n){a(r),t=t??0,n=n??1,u(t,n);let o=0,s=l=>(l.then(i=>{let p=t+ ++o/r.length*(n-t);return e(p),i}),l);function a(l){_(l!=null&&Array.isArray(l)&&l.length>0,()=>"promises must be a none empty array")}function u(l,i){_(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${l}`),_(i>=0&&i<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${i}`),_(i>=l,()=>`startFraction must be no more than endFraction, but got startFraction ${l} and endFraction ${i}`)}return Promise.all(r.map(s))}async function Ny(r,e){e==null&&(e={});let t=e.fetchFunc==null?$().platform.fetch:e.fetchFunc,n=r.map(c=>t(c,e.requestInit,{isBinary:!0})),u=(e.onProgress==null?await Promise.all(n):await Cy(n,e.onProgress,0,.5)).map(c=>c.arrayBuffer());return e.onProgress==null?await Promise.all(u):await Cy(u,e.onProgress,.5,1)}function TC(r,e){var t;let n=e.fetchFunc==null?$().platform.fetch:e.fetchFunc,o=0,s;return(t=e.onProgress)===null||t===void 0||t.call(e,0),new ReadableStream({pull:async a=>{for(var u;o<r.length;){s||(s=(await n(r[o],e.requestInit,{isBinary:!0})).body.getReader());let{done:l,value:i}=await s.read();if(l){o++,s=void 0,(u=e.onProgress)===null||u===void 0||u.call(e,o/r.length);continue}a.enqueue(i);return}a.close()}})}async function _C(r,e="",t,n){return Ty(a=>Ny(a,{requestInit:n}))(r,e,t)}function Ty(r){return async(e,t="",n)=>{let o=e.map(()=>!1),s={},a=n!=null?n.map(()=>!1):[],u=[];if(e.forEach((f,d)=>{let g=0;f.weights.forEach(h=>{let x="quantization"in h?h.quantization.dtype:h.dtype,v=dn[x]*de(h.shape),I=()=>{o[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:h,groupOffset:g,sizeBytes:v})};n!=null?n.forEach((T,k)=>{T===h.name&&(I(),a[k]=!0)}):I(),u.push(h.name),g+=v})}),!a.every(f=>f)){let f=n.filter((d,g)=>!a[g]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${u.join(", ")}.`)}let l=o.reduce((f,d,g)=>(d&&f.push(g),f),[]),i=[];l.forEach(f=>{e[f].paths.forEach(d=>{let g=t+(t.endsWith("/")?"":"/")+d;i.push(g)})});let p=await r(i),c={},m=0;return l.forEach(f=>{let d=e[f].paths.length,g=new bt(p.slice(m,m+d));s[f].forEach(x=>{let v=g.slice(x.groupOffset,x.groupOffset+x.sizeBytes),I=ac(v,[x.manifestEntry]);for(let T in I)c[T]=I[T]}),m+=d}),c}}var vV="application/octet-stream",SV="application/json",ll=class{constructor(e,t){if(this.DEFAULT_METHOD="POST",t==null&&(t={}),this.weightPathPrefix=t.weightPathPrefix,this.weightUrlConverter=t.weightUrlConverter,t.fetchFunc!=null?(_(typeof t.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=t.fetchFunc):this.fetch=$().platform.fetch,_(e!=null&&e.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(e)&&_(e.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${e.length}).`),this.path=e,t.requestInit!=null&&t.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=t.requestInit||{},this.loadOptions=t}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let t=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);t.body=new FormData;let n=[{paths:["./model.weights.bin"],weights:e.weightSpecs}],o=uc(e,n);if(t.body.append("model.json",new Blob([JSON.stringify(o)],{type:SV}),"model.json"),e.weightData!=null){let a=bt.join(e.weightData);t.body.append("model.weights.bin",new Blob([a],{type:vV}),"model.weights.bin")}let s=await this.fetch(this.path,t);if(s.ok)return{modelArtifactsInfo:Br(e),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let e=await this.fetch(this.path,this.requestInit);if(!e.ok)throw new Error(`Request to ${this.path} failed with status code ${e.status}. Please verify this URL points to the model JSON of the model to load.`);let t;try{t=await e.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let n=t.modelTopology,o=t.weightsManifest;if(n==null&&o==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return t}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let e=await this.loadModelJSON();return $i(e,t=>this.loadWeights(t))}async loadStream(){let e=await this.loadModelJSON(),t=await this.getWeightUrls(e.weightsManifest),n=ju(e.weightsManifest),o=()=>TC(t,this.loadOptions);return Object.assign(Object.assign({},e),{weightSpecs:n,getWeightStream:o})}async getWeightUrls(e){let t=Array.isArray(this.path)?this.path[1]:this.path,[n,o]=IV(t),s=this.weightPathPrefix||n,a=[],u=[];for(let l of e)for(let i of l.paths)this.weightUrlConverter!=null?u.push(this.weightUrlConverter(i)):a.push(s+i+o);return this.weightUrlConverter&&a.push(...await Promise.all(u)),a}async loadWeights(e){let t=await this.getWeightUrls(e),n=ju(e),o=await Ny(t,this.loadOptions);return[n,o]}};ll.URL_SCHEME_REGEX=/^https?:\/\//;function IV(r){let e=r.lastIndexOf("/"),t=r.lastIndexOf("?"),n=r.substring(0,e),o=t>e?r.substring(t):"";return[n+"/",o]}function hm(r){return r.match(ll.URL_SCHEME_REGEX)!=null}var kC=(r,e)=>{if(typeof fetch>"u"&&(e==null||e.fetchFunc==null))return null;{let t=!0;if(Array.isArray(r)?t=r.every(n=>hm(n)):t=hm(r),t)return gm(r,e)}return null};pt.registerSaveRouter(kC);pt.registerLoadRouter(kC);function gm(r,e){return new ll(r,e)}function EC(r,e){return gm(r,e)}var pl=class{constructor(e){this.modelArtifacts=e}load(){return this.modelArtifacts}},xm=class{constructor(e){this.saveHandler=e}save(e){return this.saveHandler(e)}},_y=class{constructor(e){e.load&&(this.load=()=>Promise.resolve(e.load())),e.save&&(this.save=t=>Promise.resolve(e.save(t)))}};function $C(r,e,t,n){let o=arguments;return new _y(ky(...o))}function ky(r,e,t,n){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new pl(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new pl({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new pl({modelTopology:r,weightSpecs:e,weightData:t,trainingConfig:n}))}function AC(r){return new xm(r)}function RC(r){return new xm(r)}var ym={};$e(ym,{draw:()=>AV,fromPixels:()=>RV,fromPixelsAsync:()=>kV,toPixels:()=>$V});var js,DC=!1;function FC(r,e=3){if(e>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let t=!1,n=!1,o=!1,s=!1,a=!1,u=!1;if(r.data instanceof Uint8Array)t=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)n=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)o=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)a=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)u=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(Ii(Wu,C.backendName)!=null){let d={pixels:r},g={numChannels:e};return C.runKernel(Wu,d,g)}let[i,p]=o?[r.videoWidth,r.videoHeight]:[r.width,r.height],c;if(a)c=r.getContext("2d").getImageData(0,0,i,p).data;else if(n||t)c=r.data;else if(s||o||u){if(js==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")js=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else js=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});js.canvas.width=i,js.canvas.height=p,js.drawImage(r,0,0,i,p),c=js.getImageData(0,0,i,p).data}let m;if(e===4)m=new Int32Array(c);else{let d=i*p;m=new Int32Array(d*e);for(let g=0;g<d;g++)for(let h=0;h<e;++h)m[g*e+h]=c[g*4+h]}return Jc(m,[p,i,e],"int32")}function CV(r){return r!=null&&r.data instanceof Uint8Array}function NV(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function TV(r){return r!=null&&r.width!==0&&r.height!==0}function _V(r){return NV()&&!(r instanceof ImageBitmap)&&TV(r)&&!CV(r)}async function kV(r,e=3){let t=null;if($().getBool("WRAP_TO_IMAGEBITMAP")&&_V(r)){let n;try{n=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{n=null}n!=null&&n.width===r.width&&n.height===r.height?t=n:t=r}else t=r;return FC(t,e)}function OC(r){if(r.rank!==2&&r.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${r.rank}.`);let e=r.rank===2?1:r.shape[2];if(e>4||e===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${e}`);if(r.dtype!=="float32"&&r.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${r.dtype}. Please use float32 or int32 tensors.`)}function EV(r){let e=(r==null?void 0:r.alpha)||1;if(e>1||e<0)throw new Error(`Alpha value ${e} is suppoed to be in range [0 - 1].`)}async function $V(r,e){let t=w(r,"img","toPixels");if(!(r instanceof Fe)){let i=t;t=ge(i,"int32"),i.dispose()}OC(t);let[n,o]=t.shape.slice(0,2),s=t.rank===2?1:t.shape[2],a=await t.data(),u=t.dtype==="float32"?255:1,l=new Uint8ClampedArray(o*n*4);for(let i=0;i<n*o;++i){let p=[0,0,0,255];for(let m=0;m<s;m++){let f=a[i*s+m];if(t.dtype==="float32"){if(f<0||f>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${f}.`)}else if(t.dtype==="int32"&&(f<0||f>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${f}.`);s===1?(p[0]=f*u,p[1]=f*u,p[2]=f*u):p[m]=f*u}let c=i*4;l[c+0]=Math.round(p[0]),l[c+1]=Math.round(p[1]),l[c+2]=Math.round(p[2]),l[c+3]=Math.round(p[3])}if(e!=null){DC||Ii(Dx,C.backendName)!=null&&(console.warn("tf.browser.toPixels is not efficient to draw tensor on canvas. Please try tf.browser.draw instead."),DC=!0),e.width=o,e.height=n;let i=e.getContext("2d"),p=new ImageData(l,o,n);i.putImageData(p,0,0)}return t!==r&&t.dispose(),l}function AV(r,e,t){let n=w(r,"img","draw");if(!(r instanceof Fe)){let a=n;n=ge(a,"int32"),a.dispose()}OC(n),EV(t==null?void 0:t.imageOptions);let o={image:n},s={canvas:e,options:t};C.runKernel(Dx,o,s)}var RV=S({fromPixels_:FC});var bm={};$e(bm,{prepareAndValidate:()=>PC});function PC(r,e){let t=r.shape.length,n=e.shape.length;if(t<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${t}.`);if(n<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${n}.`);if(e.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${e.dtype}.`);if(e.shape[n-1]>t)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${e.shape[n-1]} vs. ${t}`);if(de(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let o=e.shape,s=o[o.length-1],a=1;for(let c=0;c<o.length-1;++c)a*=o[c];let u=r.shape,l=o.slice();l.pop();let i=1;for(let c=s;c<t;++c)i*=u[c],l.push(u[c]);let p=[...Lr(r.shape).map(c=>c/i),1].slice(0,s);return[l,a,i,p]}var ot={};$e(ot,{assertParamsValid:()=>FV,computeFlatOffset:()=>BV,computeOutShape:()=>PV,getNormalizedAxes:()=>MV,isSliceContinous:()=>LV,maskToAxes:()=>OV,parseSliceParams:()=>VV,sliceInfo:()=>UV,startForAxis:()=>zC,startIndicesWithElidedDims:()=>UC,stopForAxis:()=>HC,stopIndicesWithElidedDims:()=>WC,stridesForAxis:()=>GC,stridesWithElidedDims:()=>LC});var Ey=-2,DV=-1;function FV(r,e,t){let n=r.shape.length;_(n===e.length,()=>`Error in slice${n}D: Length of begin ${e} must match the rank of the array (${n}).`),_(n===t.length,()=>`Error in slice${n}D: Length of size ${t} must match the rank of the array (${n}).`);for(let o=0;o<n;++o)_(e[o]+t[o]<=r.shape[o],()=>`Error in slice${n}D: begin[${o}] + size[${o}] (${e[o]+t[o]}) would overflow input.shape[${o}] (${r.shape[o]})`)}function OV(r){let e=[],t=0;for(;r>0;)r&1&&e.push(t),r/=2,t++;return e}function PV(r,e,t){let n=[];for(let o=0;o<r.length;o++)n[o]=Math.ceil((e[o]-r[o])/t[o]);return n}function LC(r,e,t,n){let o=[...r];for(let s=o.length;s<n.length;s++)o.push(1);for(let s=0;s<t;s++)s===0?o[e]=1:(o.splice(e,0,1),o.pop());return o}function BC(r,e,t){return t<=r?t:t-(e-1)}function VC(r,e){let t=[];for(let n=0;n<r;n++)t.push(e+n);return t}function MV(r,e,t,n,o,s,a,u,l){let i=r.length,p=new Array(i),c=new Array(i),m=new Array(i);if(e.length&&t>0){let f=e[0],d=t+1;p=UC(a,f,d,n,r),c=WC(u,f,d,o,r),m=LC(s,f,d,r)}else for(let f=0;f<i;f++)p[f]=zC(a,n,s,r,f,l),c[f]=HC(u,o,s,r,f,l),m[f]=GC(s,f,l);return{begin:p,end:c,strides:m}}function UC(r,e,t,n,o){let s=[...o],a=VC(t,e);for(let u=0;u<s.length;u++)if(a.indexOf(u)>-1)s[u]=0;else{let l=BC(e,t,u),i=n[l];r&1<<l&&(i=0),s[u]=i}return s}function WC(r,e,t,n,o){let s=[...o],a=VC(t,e);for(let u=0;u<s.length;u++)if(a.indexOf(u)>-1)s[u]=Number.MAX_SAFE_INTEGER;else{let l=BC(e,t,u),i=n[l];r&1<<l&&(i=Number.MAX_SAFE_INTEGER),s[u]=i}for(let u=0;u<s.length;u++){let l=o[u];s[u]<0&&(s[u]+=l),s[u]=ga(0,s[u],o[u])}return s}function GC(r,e,t){let n=r[e];return(t&1<<e||n==null)&&(n=1),n}function zC(r,e,t,n,o,s){let a=e[o],u=t[o]||1;(r&1<<o||s&1<<o||a==null)&&(u>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let l=n[o];return a<0&&(a+=l),a=ga(0,a,l-1),a}function HC(r,e,t,n,o,s){let a=e[o],u=t[o]||1;(r&1<<o||s&1<<o||a==null)&&(u>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let l=n[o];return a<0&&(a+=l),u>0?a=ga(0,a,l):a=ga(-1,a,l-1),a}function LV(r,e,t){let n=t.length;for(let o=0;o<t.length;o++)if(t[o]>1){n=o;break}for(let o=n+1;o<t.length;o++)if(e[o]>0||t[o]!==r[o])return!1;return!0}function BV(r,e){let t=r.length>0?r[r.length-1]:1;for(let n=0;n<r.length-1;n++)t+=r[n]*e[n];return t}function VV(r,e,t){let n,o=r.shape.length;typeof e=="number"?n=[e,...new Array(o-1).fill(0)]:e.length<o?n=e.concat(new Array(o-e.length).fill(0)):n=e.slice(),n.forEach(a=>{_(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return t==null?s=new Array(o).fill(-1):typeof t=="number"?s=[t,...new Array(o-1).fill(-1)]:t.length<o?s=t.concat(new Array(o-t.length).fill(-1)):s=t,s=s.map((a,u)=>a>=0?a:(_(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${u}.`),r.shape[u]-n[u])),[n,s]}function UV(r,e,t,n,o,s,a,u,l){let i;if(n==null?(i=new Array(e.length),i.fill(1)):i=n,a!=null&&(a&a-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let p=!1,c={dims:i.length,numAddAxisAfterEllipsis:0,begin:e.slice(),end:t.slice(),strides:i.slice(),beginMask:o,endMask:s,ellipsisMask:a,newAxisMask:u,shrinkAxisMask:l};for(let I=0;I<c.dims;I++)p&&(1<<I&u)!==0&&c.numAddAxisAfterEllipsis++,1<<I&a&&(p=!0);p||(c.ellipsisMask|=1<<c.dims,c.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};WV(c,m);let f=!0,d=!0,g=!0,h=[],x=[];for(let I=0;I<r.length;++I){if(m.strides[I]===0)throw Error(`strides[${I}] must be non-zero`);let T=!!(m.shrinkAxisMask&1<<I),k=r[I];if(k===-1){h.push(T?1:-1);continue}let A=[m.beginMask&1<<I,m.endMask&1<<I],D=[m.strides[I]>0?0:-1,m.strides[I]>0?k:k-1];if(T&&m.strides[I]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&m.strides[I]===1;let F=!!(m.beginMask&1<<I&&m.endMask&1<<I);if(m.beginValid&&m.endValid){if(T){let G=m.begin[I]<0?k+m.begin[I]:m.begin[I];if(m.begin[I]=G,m.end[I]=m.begin[I]+1,G<0||G>=k)throw Error(`slice index ${m.begin[I]} of dimension ${I} out of bounds.`)}else m.begin[I]=MC(m.begin[I],0,m.strides[I],k,A,D),m.end[I]=MC(m.end[I],1,m.strides[I],k,A,D);let B=m.strides[I]===1&&m.begin[I]===0&&m.end[I]===k;f=f&&B,d=d&&(I===0&&m.strides[I]===1||B)}else f=f&&m.strides[I]===1&&F,d=d&&(I===0&&m.strides[I]===1||F);let R,O=!1;if(m.beginValid&&m.endValid?(R=m.end[I]-m.begin[I],O=!0):T?(R=1,O=!0):F&&k>=0&&(m.strides[I]<0?R=-k:R=k,O=!0),O){let B;R===0||R<0!=m.strides[I]<0?B=0:B=Math.trunc(R/m.strides[I])+(R%m.strides[I]!==0?1:0),h.push(B)}else h.push(-1)}for(let I=0;I<m.finalShapeGatherIndices.length;++I){let T=m.finalShapeGatherIndices[I];T>=0?x.push(h[T]):T===Ey&&x.push(1)}return{finalShapeSparse:x.filter((I,T)=>m.finalShapeGatherIndices[T]!==Ey),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:g,begin:m.begin,end:m.end,strides:m.strides}}function WV(r,e){e.beginMask=0,e.endMask=0,e.shrinkAxisMask=0;let t=0;e.beginValid=r.begin!=null,e.endValid=r.end!=null,e.begin=new Array(e.dims),e.end=new Array(e.dims),e.strides=new Array(e.dims),e.finalShapeGatherIndices=[],e.finalShapeGatherIndicesSparse=[],e.inputShapeGatherIndicesSparse=new Array(e.dims);for(let n=0;n<r.dims;n++)if(1<<n&r.ellipsisMask){let o=Math.min(e.dims-(r.dims-n)+1+r.numAddAxisAfterEllipsis,e.dims);for(;t<o;t++)e.begin[t]=0,e.end[t]=0,e.strides[t]=1,e.beginMask|=1<<t,e.endMask|=1<<t,e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(-1),e.inputShapeGatherIndicesSparse[t]=n}else if(1<<n&r.newAxisMask)e.finalShapeGatherIndices.push(Ey),e.finalShapeGatherIndicesSparse.push(-1);else{if(t===e.begin.length)throw Error(`Index out of range using input dim ${t}; input has only ${e.dims} dims, ${e.begin.length}.`);r.begin!=null&&(e.begin[t]=r.begin[n]),r.end!=null&&(e.end[t]=r.end[n]),e.strides[t]=r.strides[n],r.beginMask&1<<n&&(e.beginMask|=1<<t),r.endMask&1<<n&&(e.endMask|=1<<t),r.shrinkAxisMask&1<<n?(e.finalShapeGatherIndices.push(DV),e.finalShapeGatherIndicesSparse.push(-1),e.shrinkAxisMask|=1<<t):(e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(n)),e.inputShapeGatherIndicesSparse[t]=n,t++}}function MC(r,e,t,n,o,s){if(o[e])return t>0?s[e]:s[e+1&1];{let a=r<0?n+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}var GV=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function $y(){return new Promise(r=>GV(()=>r()))}var N={};$e(N,{ERF_A1:()=>aU,ERF_A2:()=>iU,ERF_A3:()=>uU,ERF_A4:()=>lU,ERF_A5:()=>pU,ERF_P:()=>sU,PARALLELIZE_THRESHOLD:()=>wm,RowPartitionType:()=>Xr,SELU_SCALE:()=>oU,SELU_SCALEALPHA:()=>nU,applyActivation:()=>qs,assertAndGetBroadcastShape:()=>Ie,assertAxesAreInnerMostDims:()=>EM,assertParamsConsistent:()=>zV,assignToTypedArray:()=>gU,axesAreInnerMostDims:()=>cy,calculateShapes:()=>vI,checkEinsumDimSizes:()=>SU,checkPadOnDimRoundingMode:()=>et,combineLocations:()=>Q0,combineRaggedTensorToTensorShapes:()=>qV,complexWithEvenIndex:()=>fU,complexWithOddIndex:()=>dU,computeConv2DInfo:()=>Os,computeConv3DInfo:()=>x0,computeDefaultPad:()=>py,computeDilation2DInfo:()=>_P,computeOptimalWindowSize:()=>YV,computeOutAndReduceShapes:()=>kM,computeOutShape:()=>HV,computePool2DInfo:()=>ly,computePool3DInfo:()=>kP,convertConv2DDataFormat:()=>y0,decodeEinsumEquation:()=>wU,eitherStridesOrDilationsAreOne:()=>Et,expandShapeToKeepDim:()=>gn,exponent:()=>yU,exponents:()=>xU,fromStringArrayToUint8:()=>GU,fromUint8ToStringArray:()=>WU,getAxesPermutation:()=>$M,getBroadcastDims:()=>q0,getComplexWithIndex:()=>hU,getEinsumComputePath:()=>IU,getEinsumPermutation:()=>vU,getFusedBiasGradient:()=>Hs,getFusedDyActivation:()=>zs,getImageCenter:()=>QV,getInnerMostAxes:()=>RM,getPermuted:()=>JV,getRaggedRank:()=>jV,getReductionAxes:()=>yc,getReshaped:()=>ZV,getReshapedPermuted:()=>eU,getRowPartitionTypesHelper:()=>KV,getSliceBeginCoords:()=>tU,getSliceSize:()=>rU,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>_U,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>kU,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>EU,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>RU,getSparseReshapeInputOutputMismatchErrorMessage:()=>FU,getSparseReshapeInputOutputMultipleErrorMessage:()=>DU,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>$U,getSparseReshapeNegativeOutputDimErrorMessage:()=>AU,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>LU,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>OU,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>PU,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>MU,getUndoAxesPermutation:()=>AM,isIdentityPermutation:()=>CU,log:()=>vO,mergeRealAndImagArrays:()=>cU,prepareAndValidate:()=>PC,prepareSplitSize:()=>TU,segment_util:()=>Ry,shouldFuse:()=>Ks,slice_util:()=>ot,splitRealAndImagArrays:()=>mU,stridesOrDilationsArePositive:()=>Wr,tupleValuesAreOne:()=>Fs,upcastType:()=>kt,validateDefaultValueShape:()=>XV,validateInput:()=>zi,validateUpdateShape:()=>yy,warn:()=>mn});function zV(r,e){let t=r[0].length;r.forEach((o,s)=>{_(o.length===t,()=>`Error in concat${t}D: rank of tensors[${s}] must be the same as the rank of the rest (${t})`)}),_(e>=0&&e<t,()=>`Error in concat${t}D: axis must be between 0 and ${t-1}.`);let n=r[0];r.forEach((o,s)=>{for(let a=0;a<t;a++)_(a===e||o[a]===n[a],()=>`Error in concat${t}D: Shape of tensors[${s}] (${o}) does not match the shape of the rest (${n}) along the non-concatenated axis ${s}.`)})}function HV(r,e){let t=r[0].slice();for(let n=1;n<r.length;n++)t[e]+=r[n][e];return t}var Xr;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(Xr||(Xr={}));function qV(r,e,t){let n=new Array;if(t==null&&e==null)return n;if(e==null)for(;n.length<r+t.length;)n.push(-1);else n=e.slice();if(t==null)return n;if(r+t.length!==n.length)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.rank = ${r+t.length}, but shape.rank = ${n.length}`);for(let o=1;o<t.length;++o){let s=t[o],a=n[n.length-t.length+o],u=n[a];if(s>=0)if(u>=0){if(u!==s)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.shape[${o+r}] = ${s} but shape[${o+r}] = ${u}`)}else n[a]=s}return n}function KV(r){let e={FIRST_DIM_SIZE:Xr.FIRST_DIM_SIZE,VALUE_ROWIDS:Xr.VALUE_ROWIDS,ROW_LENGTHS:Xr.ROW_LENGTHS,ROW_SPLITS:Xr.ROW_SPLITS,ROW_LIMITS:Xr.ROW_LIMITS,ROW_STARTS:Xr.ROW_STARTS},t=[];for(let n of r)if(n in e)t.push(e[n]);else break;return t}function jV(r){return r.length===0?0:r[0]===Xr.FIRST_DIM_SIZE?r.length-1:r.length}function XV(r,e){if(r==null||e==null)return;let t=r.length,n=e.length;if(t>=n)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${e}, are incompatible: defaultValue.rank = ${t} must be less than ragged tensor input flatValues.rank = ${n})`);for(let o=0;o<Math.min(t,n-1);++o){let s=r[o],a=e[o+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${e} are incompatible: defaultValue.shape[${o-r.length}] = ${s} but ragged tensor input.flatValues.shape[${o-r.length}] = ${a}`)}}var wm=30;function YV(r){return r<=wm?r:wa(r,Math.floor(Math.sqrt(r)))}function QV(r,e,t){let n=t*(typeof r=="number"?r:r[0]),o=e*(typeof r=="number"?r:r[1]);return[n,o]}function ZV(r,e,t,n=!0){let o=[];if(n)o=o.concat(e.slice(0)),o.push(r[0]/t),o=o.concat(r.slice(1));else{o=o.concat(r[0]);let s=e.length;for(let a=0;a<s;++a)o=o.concat([r[a+1]/e[a],e[a]]);o=o.concat(r.slice(s+1))}return o}function JV(r,e,t=!0){let n=[];if(t){n.push(e);for(let o=e+1;o<r;++o)o<=2*e?(n.push(o),n.push(o-(e+1))):n.push(o)}else{let o=[],s=[];for(let a=1;a<r;++a)a>=e*2+1||a%2===1?s.push(a):o.push(a);n.push(...o),n.push(0),n.push(...s)}return n}function eU(r,e,t,n=!0){let o=[];n?o.push(r[0]/t):o.push(r[0]*t);for(let s=1;s<r.length;++s)s<=e.length?n?o.push(e[s-1]*r[s]):o.push(r[s]/e[s-1]):o.push(r[s]);return o}function tU(r,e){let t=[0];for(let n=0;n<e;++n)t.push(r[n][0]);return t}function rU(r,e,t){let n=r.slice(0,1);for(let o=0;o<t;++o)n.push(r[o+1]-e[o][0]-e[o][1]);return n}var nU=1.7580993408473768,oU=1.0507009873554805;var sU=.3275911,aU=.254829592,iU=-.284496736,uU=1.421413741,lU=-1.453152027,pU=1.061405429;function cU(r,e){if(r.length!==e.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${e.length}.`);let t=new Float32Array(r.length*2);for(let n=0;n<t.length;n+=2)t[n]=r[n/2],t[n+1]=e[n/2];return t}function mU(r){let e=new Float32Array(r.length/2),t=new Float32Array(r.length/2);for(let n=0;n<r.length;n+=2)e[n/2]=r[n],t[n/2]=r[n+1];return{real:e,imag:t}}function fU(r){let e=Math.ceil(r.length/4),t=new Float32Array(e),n=new Float32Array(e);for(let o=0;o<r.length;o+=4)t[Math.floor(o/4)]=r[o],n[Math.floor(o/4)]=r[o+1];return{real:t,imag:n}}function dU(r){let e=Math.floor(r.length/4),t=new Float32Array(e),n=new Float32Array(e);for(let o=2;o<r.length;o+=4)t[Math.floor(o/4)]=r[o],n[Math.floor(o/4)]=r[o+1];return{real:t,imag:n}}function hU(r,e){let t=r[e*2],n=r[e*2+1];return{real:t,imag:n}}function gU(r,e,t,n){r[n*2]=e,r[n*2+1]=t}function xU(r,e){let t=new Float32Array(r/2),n=new Float32Array(r/2);for(let o=0;o<Math.ceil(r/2);o++){let s=(e?2:-2)*Math.PI*(o/r);t[o]=Math.cos(s),n[o]=Math.sin(s)}return{real:t,imag:n}}function yU(r,e,t){let n=(t?2:-2)*Math.PI*(r/e),o=Math.cos(n),s=Math.sin(n);return{real:o,imag:s}}var Ay="->",bU=/->/g,qC=",",KC="...";function wU(r,e){r=r.replace(/\s/g,"");let t=(r.length-r.replace(bU,"").length)/Ay.length;if(t<1)throw new Error("Equations without an arrow are not supported.");if(t>1)throw new Error(`Equation must contain exactly one arrow ("${Ay}").`);let[n,o]=r.split(Ay);_(n.indexOf(KC)===-1,()=>`The ellipsis notation ("${KC}") is not supported yet.`);let s=n.split(qC),a=s.length;if(e!==a)throw new Error(`Expected ${a} input tensors, received ${e}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let u=[];for(let m=0;m<o.length;++m){let f=o[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);u.indexOf(f)===-1&&u.push(f)}for(let m=0;m<n.length;++m){let f=n[m];u.indexOf(f)===-1&&f!==qC&&u.push(f)}let l=new Array(s.length);for(let m=0;m<a;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);l[m]=[];for(let f=0;f<s[m].length;++f)l[m].push(u.indexOf(s[m][f]))}let i=u.length,p=o.length,c=[];for(let m=p;m<i;++m)c.push(m);return{allDims:u,summedDims:c,idDims:l}}function vU(r,e){let t=new Array(r);t.fill(-1);for(let o=0;o<e.length;++o)t[e[o]]=o;let n=[];for(let o=0;o<r;++o)t[o]===-1&&n.push(o);return t=t.filter(o=>o!==-1),{permutationIndices:t,expandDims:n}}function SU(r,e,t){let n=new Array(r);for(let o=0;o<t.length;++o){let s=t[o].shape;for(let a=0;a<e[o].length;++a)n[e[o][a]]===void 0?n[e[o][a]]=s[a]:_(n[e[o][a]]===s[a],()=>`Expected dimension ${n[e[o][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function IU(r,e){let t=r,n=[],o=0;r.length===0&&t.push(-1),o=r.length+1;for(let a=0;a<o;++a)n.push([]);let s=[];for(let a=0;a<t.length;++a){let u=t[a],l=NU(e,u);for(let i of l)s.indexOf(i)===-1&&(n[a].push(i),s.push(i))}return{path:t,steps:n}}function CU(r){return r.every((e,t)=>e===t)}function NU(r,e){let t=[];for(let n=0;n<r.length;++n)(r[n].length===0||r[n].indexOf(e)!==-1||e===-1)&&t.push(n);return t}function TU(r,e,t=0){let n=[];if(typeof e=="number")_(r.shape[t]%e===0,()=>"Number of splits must evenly divide the axis."),n=new Array(e).fill(r.shape[t]/e);else{let o=e.reduce((a,u)=>(u===-1&&(a+=1),a),0);_(o<=1,()=>"There should be only one negative value in split array.");let s=e.indexOf(-1);if(s!==-1){let a=e.reduce((u,l)=>l>0?u+l:u);e[s]=r.shape[t]-a}_(r.shape[t]===e.reduce((a,u)=>a+u),()=>"The sum of sizes must match the size of the axis dimension."),n=e}return n}function _U(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function kU(r,e){return`indices(${r}, 0) is invalid: ${e} < 0`}function EU(r,e,t){return`indices(${r}, 0) is invalid: ${e} >= ${t}`}function $U(r,e){return`only one output dimension may be -1, not both ${r} and ${e}`}function AU(r,e){return`size ${r} must be non-negative, not ${e}`}function RU(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function DU(r,e){let t=de(r),n=de(e);return`Input to reshape is a SparseTensor with ${t}
  dense values, but the requested shape requires a multiple of ${n}. inputShape=${r} outputShape= ${e}`}function FU(r,e){let t=de(r),n=de(e);return`Input to reshape is a tensor with ${t} dense values, but the requested shape has ${n}. inputShape=${r} outputShape=${e}`}function OU(){return"segment ids must be >= 0"}function PU(){return"segment ids are not increasing"}function MU(r,e){return`Segment id ${r} out of range [0, ${e}), possibly because segmentIds input is not sorted.`}function LU(r,e,t){return`Bad: indices[${r}] == ${e} out of range [0, ${t})`}var Ry={};$e(Ry,{collectGatherOpShapeInfo:()=>UU,computeOutShape:()=>VU,segOpComputeOptimalWindowSize:()=>BU});function BU(r,e){let t=!1,n;for(r<=wm?(n=r,t=!0):n=wa(r,Math.floor(Math.sqrt(r)));!t;)n>e||n===r?t=!0:n=wa(r,n+1);return n}function VU(r,e,t){let n=[],o=r.length;for(let s=0;s<o;s++)s!==e?n.push(r[s]):n.push(t);return n}function UU(r,e,t,n){let o=e.shape.length,s=r.shape.length;if(n!==0&&(n<-o||n>o))throw new Error(`Expect batchDims in the range of [-${o}, ${o}], but got ${n}`);if(n<0&&(n+=o),n>s)throw new Error(`batchDims (${n}) must be less than rank(x) (
    ${s}).`);if(t<n)throw new Error(`batchDims (${n}) must be less than or equal to axis (${t}).`);for(let c=0;c<n;++c)if(r.shape[c]!==e.shape[c])throw new Error(`x.shape[${c}]: ${r.shape[c]} should be equal to indices.shape[${c}]: ${e.shape[c]}.`);let a=r.shape[t],u=[],l=1,i=1,p=1;for(let c=0;c<n;++c)u.push(r.shape[c]),l*=r.shape[c];for(let c=n;c<t;c++)u.push(r.shape[c]),i*=r.shape[c];for(let c=n;c<o;c++)u.push(e.shape[c]);for(let c=t+1;c<s;c++)u.push(r.shape[c]),p*=r.shape[c];return{batchSize:l,sliceSize:p,outerSize:i,dimSize:a,outputShape:u}}function WU(r){try{return r.map(e=>ki(e))}catch(e){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${e}`)}}function GU(r){return r.map(e=>_i(e))}var Yr={};$e(Yr,{nonMaxSuppressionV3Impl:()=>sm,nonMaxSuppressionV4Impl:()=>am,nonMaxSuppressionV5Impl:()=>im,whereImpl:()=>em});IC();var zU=$();zU.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});var zt;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(zt||(zt={}));var jC;(function(r){let e;(function(t){t[t.LEGACY=0]="LEGACY",t[t.V1=1]="V1",t[t.V2=2]="V2"})(e=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(jC||(jC={}));var qU={};function vm(r){return qU[r]}function y(r,e,t,n,o){let s=e.inputParams[r];if(s&&s.inputIndexStart!==void 0){let u=s.inputIndexStart,l=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?u+1:s.inputIndexEnd,i=u<0?e.inputNames.length+u:u;if(s.type==="tensor")return tt(e.inputNames[i],t,n,o);if(s.type==="tensors"){let m=e.inputs.slice(u,l);return e.inputNames.slice(u,l).filter((d,g)=>{var h;return((h=m[g])===null||h===void 0?void 0:h.op)!=="NoOp"}).map(d=>tt(d,t,n,o))}let p=tt(e.inputNames[i],t,n,o),c=p.dataSync();return s.type==="number"?c[0]:b.toNestedArray(p.shape,c)}let a=e.attrParams[r];return a&&a.value}function tt(r,e,t,n){let[o,s]=Ot(r,t);if(n!=null){let u=n.getHashTableHandleByName(o);if(u!=null)return u}let a=t.currentContextIds.find(u=>!!e[Sm(o,u)]);return a!==void 0?e[Sm(o,a)][s]:void 0}function Fy(r,e,t){return e[Sm(r,t.currentContextId)]}function Dr(r,e){let[t,n,o]=Ot(r,e);return[Sm(t,e&&e.currentContextId),n,o]}function Sm(r,e){return e?`${r}-${e}`:r}function Ot(r,e){if(r==="")return["",0,void 0];let t=e!=null&&e.parseNodeNameCache!=null;if(t){let s=e.parseNodeNameCache.get(r);if(s!=null)return s}let n=r.split(":"),o;if(n.length===1)o=[r,0,void 0];else{let s=n[0],a=n.length===3?n[1]:void 0,u=Number(n[n.length-1]);o=[s,u,a]}return t&&e.parseNodeNameCache.set(r,o),o}function ml(r,e,t){let n=y("pad",r,e,t);if(n==="explicit"){n=y("explicitPaddings",r,e,t);let o=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)o[s][0]=n[s*2],o[s][1]=n[s*2+1];return o}return n}function Fr(r){return r.kept?r:tr(r)}var Oy={};$e(Oy,{json:()=>KU});var KU=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Py={};$e(Py,{json:()=>jU});var jU=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsFinite",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsInf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var My={};$e(My,{json:()=>XU});var XU=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}];var Ly={};$e(Ly,{json:()=>YU});var YU=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}];var By={};$e(By,{json:()=>QU});var QU=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniformInt",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number"},{tfName:"maxval",name:"maxval",type:"number"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}];var Vy={};$e(Vy,{json:()=>ZU});var ZU=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Uy={};$e(Uy,{json:()=>JU});var JU=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}];var Wy={};$e(Wy,{json:()=>eW});var eW=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}];var Gy={};$e(Gy,{json:()=>tW});var tW=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"InitializeTable",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]},{tfOpName:"InitializeTableV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]}];var zy={};$e(zy,{json:()=>rW});var rW=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}];var Hy={};$e(Hy,{json:()=>nW});var nW=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BitwiseAnd",category:"logical",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}]}];var qy={};$e(qy,{json:()=>oW});var oW=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"MatrixBandPart",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"numLower",type:"tensor"},{start:1,name:"numUpper",type:"tensor"}]}];var Ky={};$e(Ky,{json:()=>sW});var sW=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]}];var jy={};$e(jy,{json:()=>aW});var aW=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}];var Xy={};$e(Xy,{json:()=>iW});var iW=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]},{tfOpName:"TensorScatterUpdate",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"values",type:"tensor"}]}];var Yy={};$e(Yy,{json:()=>uW});var uW=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}];var Qy={};$e(Qy,{json:()=>lW});var lW=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}];var Zy={};$e(Zy,{json:()=>pW});var pW=[{tfOpName:"StaticRegexReplace",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"pattern",name:"pattern",type:"string"},{tfName:"rewrite",name:"rewrite",type:"string"},{tfName:"replace_global",name:"replaceGlobal",type:"bool"}]},{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}];var Jy={};$e(Jy,{json:()=>cW});var cW=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"EnsureShape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}];var fl=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let e=[Oy,Py,My,Ly,By,Vy,Uy,Wy,Gy,zy,Hy,qy,Ky,jy,Xy,Yy,Qy,Zy,Jy],t=[].concat(...e.map(n=>n.json));this.opMappers=t.reduce((n,o)=>(n[o.tfOpName]=o,n),{})}transformGraph(e,t={}){let n=e.node,o=[],s=[],a=[],u=n.reduce((g,h)=>(g[h.name]=this.mapNode(h),h.op.startsWith("Placeholder")?o.push(g[h.name]):h.op==="Const"?s.push(g[h.name]):(h.input==null||h.input.length===0)&&a.push(g[h.name]),g),{}),l=[],i=[],p={},c={};t!=null&&(p=this.mapSignatureEntries(t.inputs),c=this.mapSignatureEntries(t.outputs));let m=Object.keys(u);m.forEach(g=>{let h=u[g];h.inputNames.forEach((x,v)=>{let[I,,T]=Dr(x),k=u[I];if(k.outputs!=null){let A=k.outputs.indexOf(T);if(A!==-1){let D=`${I}:${A}`;h.inputNames[v]=D}}h.inputs.push(k),k.children.push(h)})}),Object.keys(c).length===0?m.forEach(g=>{let h=u[g];h.children.length===0&&i.push(h)}):Object.keys(c).forEach(g=>{let[h]=Dr(g),x=u[h];x!=null&&(x.signatureKey=c[g],i.push(x))}),Object.keys(p).length>0?Object.keys(p).forEach(g=>{let[h]=Dr(g),x=u[h];x&&(x.signatureKey=p[g],l.push(x))}):l=o;let f={};e.library!=null&&e.library.function!=null&&(f=e.library.function.reduce((g,h)=>(g[h.signature.name]=this.mapFunction(h),g),{}));let d={nodes:u,inputs:l,outputs:i,weights:s,placeholders:o,signature:t,functions:f};return a.length>0&&(d.initNodes=a),d}mapSignatureEntries(e){return Object.keys(e||{}).reduce((t,n)=>(t[e[n].name]=n,t),{})}mapNode(e){let t=vm(e.op)||this.opMappers[e.op]||{};e.attr==null&&(e.attr={});let n={name:e.name,op:e.op,category:t.category,inputNames:(e.input||[]).map(o=>o.startsWith("^")?o.slice(1):o),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:e.attr,outputs:t.outputs};return t.inputs!=null&&(n.inputParams=t.inputs.reduce((o,s)=>(o[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},o),{})),t.attrs!=null&&(n.attrParams=t.attrs.reduce((o,s)=>{let a=s.type,u;switch(s.type){case"string":u=Im(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Im(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":u=$m(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=$m(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":u=Nm(e.attr,s.tfName,s.defaultValue||0),u===void 0&&s.tfDeprecatedName&&(u=Nm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":u=Em(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Em(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":u=Cm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Cm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":u=Rm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Rm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":u=km(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=km(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":u=Am(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Am(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":u=Tm(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=Tm(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":u=_m(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=_m(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":u=XC(e.attr,s.tfName,s.defaultValue),u===void 0&&s.tfDeprecatedName&&(u=XC(e.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${e.op}`)}return o[s.name]={value:u,type:a},o},{})),n}mapFunction(e){let t=e.nodeDef,n=[],o=[],s={};t!=null&&(s=t.reduce((c,m)=>(c[m.name]=this.mapNode(m),m.op==="Const"&&o.push(c[m.name]),c),{}));let a=[],u=[];e.signature.inputArg.forEach(c=>{let[m]=Dr(c.name),f={name:m,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:eb(c.type),type:"dtype"}},children:[]};f.signatureKey=c.name,a.push(f),s[m]=f}),Object.keys(s).forEach(c=>{let m=s[c];m.inputNames.forEach((f,d)=>{let[g,,h]=Dr(f),x=s[g];if(x.outputs!=null){let v=x.outputs.indexOf(h);if(v!==-1){let I=`${g}:${v}`;m.inputNames[d]=I}}m.inputs.push(x),x.children.push(m)})});let i=e.ret;e.signature.outputArg.forEach(c=>{let[m,f]=Dr(i[c.name]),d=s[m];d!=null&&(d.defaultOutput=f,u.push(d))});let p=this.mapArgsToSignature(e);return{nodes:s,inputs:a,outputs:u,weights:o,placeholders:n,signature:p}}mapArgsToSignature(e){return{methodName:e.signature.name,inputs:e.signature.inputArg.reduce((t,n)=>(t[n.name]=this.mapArgToTensorInfo(n),t),{}),outputs:e.signature.outputArg.reduce((t,n)=>(t[n.name]=this.mapArgToTensorInfo(n,e.ret),t),{})}}mapArgToTensorInfo(e,t){let n=e.name;return t!=null&&(n=t[n]),{name:n,dtype:e.type}}};function mW(r){let e=$().global;if(typeof e.atob<"u")return e.atob(r);if(typeof Buffer<"u")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function YC(r,e){let t=Array.isArray(r)?String.fromCharCode.apply(null,r):mW(r);return e?t:t.toLowerCase()}function Im(r,e,t,n=!1){let o=r[e];return o!=null?YC(o.s,n):t}function Cm(r,e,t){let n=r[e];return n?n.b:t}function Nm(r,e,t){let n=r[e]||{},o=n.i!=null?n.i:n.f!=null?n.f:t;return typeof o=="number"?o:parseInt(o,10)}function eb(r){switch(typeof r=="string"&&(r=zt[r]),r){case zt.DT_FLOAT:case zt.DT_HALF:return"float32";case zt.DT_INT32:case zt.DT_INT64:case zt.DT_INT8:case zt.DT_UINT8:return"int32";case zt.DT_BOOL:return"bool";case zt.DT_DOUBLE:return"float32";case zt.DT_STRING:return"string";case zt.DT_COMPLEX64:case zt.DT_COMPLEX128:return"complex64";default:return null}}function XC(r,e,t){let n=r[e];return n&&n.func?n.func.name:t}function Tm(r,e,t){let n=r[e];return n&&n.type?eb(n.type):t}function _m(r,e,t){let n=r[e];return n&&n.list&&n.list.type?n.list.type.map(o=>eb(o)):t}function QC(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(e=>typeof e.size=="number"?e.size:parseInt(e.size,10)):[]}function km(r,e,t){let n=r[e];return n&&n.shape?QC(n.shape):t}function Em(r,e,t){let n=r[e];return n?((n.list.f&&n.list.f.length?n.list.f:n.list.i)||[]).map(o=>typeof o=="number"?o:parseInt(o,10)):t}function $m(r,e,t,n=!1){let o=r[e];return o&&o.list&&o.list.s?o.list.s.map(s=>YC(s,n)):t}function Am(r,e,t){let n=r[e];return n&&n.list&&n.list.shape?n.list.shape.map(o=>QC(o)):t}function Rm(r,e,t){let n=r[e];return n&&n.list&&n.list.b?n.list.b:t}var Dm=class{constructor(e,t,n){this.node=e,this.tensorMap=t,this.context=n,this.inputs=[],this.attrs={},this.inputs=e.inputNames.map(o=>this.getInput(o)),e.rawAttrs!=null&&(this.attrs=Object.keys(e.rawAttrs).reduce((o,s)=>(o[s]=this.getAttr(s),o),{}))}getInput(e){return tt(e,this.tensorMap,this.context)}getAttr(e,t){let n=this.node.rawAttrs[e];if(n.tensor!=null)return tt(e,this.tensorMap,this.context);if(n.i!=null||n.f!=null)return Nm(this.node.rawAttrs,e,t);if(n.s!=null)return Im(this.node.rawAttrs,e,t);if(n.b!=null)return Cm(this.node.rawAttrs,e,t);if(n.shape!=null)return km(this.node.rawAttrs,e,t);if(n.type!=null)return Tm(this.node.rawAttrs,e,t);if(n.list!=null){if(n.list.i!=null||n.list.f!=null)return Em(this.node.rawAttrs,e,t);if(n.list.s!=null)return $m(this.node.rawAttrs,e,t);if(n.list.shape!=null)return Am(this.node.rawAttrs,e,t);if(n.list.b!=null)return Rm(this.node.rawAttrs,e,t);if(n.list.type!=null)return _m(this.node.rawAttrs,e,t)}return t}};var Se={};$e(Se,{OP_SCOPE_SUFFIX:()=>Zx,abs:()=>ft,acos:()=>s0,acosh:()=>a0,add:()=>Q,addN:()=>i0,all:()=>u0,any:()=>l0,argMax:()=>p0,argMin:()=>c0,asin:()=>m0,asinh:()=>f0,atan:()=>d0,atan2:()=>h0,atanh:()=>g0,avgPool:()=>Oi,avgPool3d:()=>b0,basicLSTMCell:()=>w0,batchNorm:()=>ao,batchNorm2d:()=>S0,batchNorm3d:()=>I0,batchNorm4d:()=>C0,batchToSpaceND:()=>dc,bincount:()=>hc,bitwiseAnd:()=>N0,booleanMaskAsync:()=>qL,broadcastArgs:()=>T0,broadcastTo:()=>io,buffer:()=>he,cast:()=>ge,ceil:()=>_0,clipByValue:()=>k0,clone:()=>tr,complex:()=>Bt,concat:()=>Oe,concat1d:()=>E0,concat2d:()=>$0,concat3d:()=>A0,concat4d:()=>R0,conv1d:()=>D0,conv2d:()=>uo,conv2dTranspose:()=>F0,conv3d:()=>O0,conv3dTranspose:()=>M0,cos:()=>L0,cosh:()=>B0,cosineWindow:()=>ul,cumprod:()=>V0,cumsum:()=>U0,denseBincount:()=>W0,depthToSpace:()=>G0,depthwiseConv2d:()=>Pi,diag:()=>z0,dilation2d:()=>H0,div:()=>xe,divNoNan:()=>K0,dot:()=>j0,dropout:()=>oB,einsum:()=>lo,elu:()=>vc,enclosingPowerOfTwo:()=>by,ensureShape:()=>X0,equal:()=>bc,erf:()=>Y0,euclideanNorm:()=>J0,exp:()=>Ir,expandDims:()=>rr,expm1:()=>eS,eye:()=>Cc,fft:()=>Wi,fill:()=>Hr,floor:()=>Nc,floorDiv:()=>fc,fused:()=>wy,gather:()=>Tc,gatherND:()=>rB,greater:()=>Ms,greaterEqual:()=>_c,ifft:()=>Gs,imag:()=>co,image:()=>uV,inTopKAsync:()=>aB,irfft:()=>Xc,isFinite:()=>tS,isInf:()=>rS,isNaN:()=>nS,leakyRelu:()=>kc,less:()=>ol,lessEqual:()=>Li,linalg:()=>lV,linspace:()=>oS,localResponseNormalization:()=>sS,log:()=>yn,log1p:()=>Ec,logSigmoid:()=>iS,logSoftmax:()=>uS,logSumExp:()=>Ac,logicalAnd:()=>Ls,logicalNot:()=>Rc,logicalOr:()=>Dc,logicalXor:()=>lS,losses:()=>pV,lowerBound:()=>pS,matMul:()=>Ce,max:()=>qr,maxPool:()=>Oc,maxPool3d:()=>cS,maxPoolWithArgmax:()=>mS,maximum:()=>Pc,mean:()=>Bs,meshgrid:()=>fS,min:()=>rl,minimum:()=>Vs,mirrorPad:()=>dS,mod:()=>hS,moments:()=>gS,movingAverage:()=>XL,mul:()=>U,multiRNNCell:()=>xS,multinomial:()=>yS,neg:()=>wt,norm:()=>Ps,notEqual:()=>Lc,oneHot:()=>bS,ones:()=>Kr,onesLike:()=>wS,op:()=>S,outerProduct:()=>vS,pad:()=>jr,pad1d:()=>SS,pad2d:()=>IS,pad3d:()=>CS,pad4d:()=>NS,pool:()=>TS,pow:()=>xn,prelu:()=>Vc,print:()=>mc,prod:()=>_S,raggedGather:()=>kS,raggedRange:()=>ES,raggedTensorToTensor:()=>$S,rand:()=>AS,randomGamma:()=>XS,randomNormal:()=>Hc,randomStandardNormal:()=>YS,randomUniform:()=>Ui,randomUniformInt:()=>QS,range:()=>mo,real:()=>bn,reciprocal:()=>ZS,relu:()=>fo,relu6:()=>qc,reshape:()=>M,reverse:()=>dr,reverse1d:()=>JS,reverse2d:()=>eI,reverse3d:()=>tI,reverse4d:()=>rI,rfft:()=>Gi,round:()=>Kc,rsqrt:()=>nI,scalar:()=>ee,scatterND:()=>QL,searchSorted:()=>il,selu:()=>oI,separableConv2d:()=>sI,setdiff1dAsync:()=>aI,sigmoid:()=>zr,sign:()=>iI,signal:()=>iV,sin:()=>uI,sinh:()=>lI,slice:()=>we,slice1d:()=>pI,slice2d:()=>cI,slice3d:()=>mI,slice4d:()=>fI,softmax:()=>dI,softplus:()=>$c,spaceToBatchND:()=>Bc,sparse:()=>cV,sparseToDense:()=>eB,spectral:()=>aV,split:()=>wn,sqrt:()=>Ut,square:()=>dt,squaredDifference:()=>Yc,squeeze:()=>ho,stack:()=>Ft,step:()=>Qc,stridedSlice:()=>gI,string:()=>mV,sub:()=>re,sum:()=>Ne,tan:()=>xI,tanh:()=>Ju,tensor:()=>yt,tensor1d:()=>ht,tensor2d:()=>go,tensor3d:()=>Jc,tensor4d:()=>yI,tensor5d:()=>bI,tensor6d:()=>wI,tensorScatterUpdate:()=>SI,tile:()=>po,topk:()=>II,transpose:()=>rm,truncatedNormal:()=>CI,unique:()=>NI,unsortedSegmentSum:()=>TI,unstack:()=>hr,upperBound:()=>_I,variable:()=>kI,where:()=>fr,whereAsync:()=>tm,zeros:()=>Cr,zerosLike:()=>it});var ZC=(r,e,t,n=Se)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[n.add(y("a",r,e,t),y("b",r,e,t))];case"AddN":return[n.addN(y("tensors",r,e,t))];case"FloorMod":case"Mod":return[n.mod(y("a",r,e,t),y("b",r,e,t))];case"Mul":return[n.mul(y("a",r,e,t),y("b",r,e,t))];case"RealDiv":case"Div":return[n.div(y("a",r,e,t),y("b",r,e,t))];case"DivNoNan":return[n.divNoNan(y("a",r,e,t),y("b",r,e,t))];case"FloorDiv":return[n.floorDiv(y("a",r,e,t),y("b",r,e,t))];case"Sub":return[n.sub(y("a",r,e,t),y("b",r,e,t))];case"Minimum":return[n.minimum(y("a",r,e,t),y("b",r,e,t))];case"Maximum":return[n.maximum(y("a",r,e,t),y("b",r,e,t))];case"Pow":return[n.pow(y("a",r,e,t),y("b",r,e,t))];case"SquaredDifference":return[n.squaredDifference(y("a",r,e,t),y("b",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var JC=(r,e,t,n=Se)=>{switch(r.op){case"Abs":case"ComplexAbs":return[n.abs(y("x",r,e,t))];case"Acos":return[n.acos(y("x",r,e,t))];case"Acosh":return[n.acosh(y("x",r,e,t))];case"Asin":return[n.asin(y("x",r,e,t))];case"Asinh":return[n.asinh(y("x",r,e,t))];case"Atan":return[n.atan(y("x",r,e,t))];case"Atan2":return[n.atan2(y("x",r,e,t),y("y",r,e,t))];case"Atanh":return[n.atanh(y("x",r,e,t))];case"Ceil":return[n.ceil(y("x",r,e,t))];case"Complex":return[n.complex(y("real",r,e,t),y("imag",r,e,t))];case"Cos":return[n.cos(y("x",r,e,t))];case"Cosh":return[n.cosh(y("x",r,e,t))];case"Elu":return[n.elu(y("x",r,e,t))];case"Erf":return[n.erf(y("x",r,e,t))];case"Exp":return[n.exp(y("x",r,e,t))];case"Expm1":return[n.expm1(y("x",r,e,t))];case"Floor":return[n.floor(y("x",r,e,t))];case"Log":return[n.log(y("x",r,e,t))];case"Log1p":return[n.log1p(y("x",r,e,t))];case"Imag":return[n.imag(y("x",r,e,t))];case"Neg":return[n.neg(y("x",r,e,t))];case"Reciprocal":return[n.reciprocal(y("x",r,e,t))];case"Real":return[n.real(y("x",r,e,t))];case"Relu":return[n.relu(y("x",r,e,t))];case"Round":return[n.round(y("x",r,e,t))];case"Selu":return[n.selu(y("x",r,e,t))];case"Sigmoid":return[n.sigmoid(y("x",r,e,t))];case"Sin":return[n.sin(y("x",r,e,t))];case"Sign":return[n.sign(y("x",r,e,t))];case"Sinh":return[n.sinh(y("x",r,e,t))];case"Softplus":return[n.softplus(y("x",r,e,t))];case"Sqrt":return[n.sqrt(y("x",r,e,t))];case"Square":return[n.square(y("x",r,e,t))];case"Tanh":return[n.tanh(y("x",r,e,t))];case"Tan":return[n.tan(y("x",r,e,t))];case"ClipByValue":return[n.clipByValue(y("x",r,e,t),y("clipValueMin",r,e,t),y("clipValueMax",r,e,t))];case"Relu6":return[n.relu6(y("x",r,e,t))];case"Rsqrt":return[n.rsqrt(tt(r.inputNames[0],e,t))];case"LeakyRelu":return[n.leakyRelu(y("x",r,e,t),y("alpha",r,e,t))];case"Prelu":return[n.prelu(y("x",r,e,t),y("alpha",r,e,t))];case"IsNan":return[n.isNaN(tt(r.inputNames[0],e,t))];case"IsInf":return[n.isInf(tt(r.inputNames[0],e,t))];case"IsFinite":return[n.isFinite(tt(r.inputNames[0],e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function nr(r,e,t=""){if(!(typeof r=="number"||typeof e=="number")){b.assert(r.length===e.length,()=>t+` Shapes ${r} and ${e} must match`);for(let n=0;n<r.length;n++){let o=r[n],s=e[n];b.assert(o<0||s<0||o===s,()=>t+` Shapes ${r} and ${e} must match`)}}}function eN(r){return!(typeof r=="number"||r.some(e=>e<0))}function Ki(r,e,t){let n=Fm(r,t),o=!eN(n);if(o&&e.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${n}`);if(o&&e.forEach(s=>{n=Fm(s.shape,n)}),!eN(n))throw new Error(`Non-fully-defined elementShape: ${n}`);return n}function Fm(r,e){if(typeof r=="number")return e;if(typeof e=="number")return r;if(r.length!==e.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${e}`);let t=[];for(let n=0;n<r.length;++n){let o=r[n],s=e[n];if(o>=0&&s>=0&&o!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${e}`);t[n]=o>=0?o:s}return t}var Om=class{constructor(e,t,n,o,s,a,u){this.name=e,this.dtype=t,this.maxSize=n,this.elementShape=o,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=u,this.tensors=[],this.closed_=!1,this.idTensor=ee(0),Vt(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(e){this.tensors.forEach(t=>{(e==null||!e.has(t.tensor.id))&&t.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(e<0||e>=this.size())throw new Error(`Tried to read from index ${e}, but array size is: ${this.size()}`);let t=this.tensors[e];if(t.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${e} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(t.cleared=!0),t.read=!0,t.tensor}readMany(e){return e.map(t=>this.read(t))}write(e,t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(e<0||!this.dynamicSize&&e>=this.maxSize)throw new Error(`Tried to write to index ${e}, but array is not resizeable and size is: ${this.maxSize}`);let n=this.tensors[e]||{};if(t.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e},
          because the value dtype is ${t.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=t.shape),nr(this.elementShape,t.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${e}.`),n.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e}, because it has already been read.`);if(n.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e}, because it has already been written.`);n.tensor=t,Vt(t),n.written=!0,this.tensors[e]=n}writeMany(e,t){if(e.length!==t.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${e.length} is not the same as tensors size: ${t.length}.`);e.forEach((n,o)=>this.write(n,t[o]))}gather(e,t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${t}`);if(e)e=e.slice(0,this.size());else{e=[];for(let o=0;o<this.size();o++)e.push(o)}if(e.length===0)return yt([],[0].concat(this.elementShape));let n=this.readMany(e);return nr(this.elementShape,n[0].shape,"TensorArray shape mismatch: "),Ft(n,0)}concat(e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${e}`);if(this.size()===0)return yt([],[0].concat(this.elementShape));let t=[];for(let o=0;o<this.size();o++)t.push(o);let n=this.readMany(t);return nr(this.elementShape,n[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${n[0].shape})`),Oe(n,0)}scatter(e,t){if(t.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${t.dtype}`);if(e.length!==t.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${e.length} vs. ${t.shape[0]}`);let n=Math.max(...e);if(!this.dynamicSize&&n>=this.maxSize)throw new Error(`Max index must be < array size (${n}  vs. ${this.maxSize})`);this.writeMany(e,hr(t,0))}split(e,t){if(t.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${t.dtype}`);let n=0,o=e.map(l=>(n+=l,n));if(n!==t.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${n}, and tensor's shape is: ${t.shape}`);if(!this.dynamicSize&&e.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${e.length}), and the TensorArray is not marked as dynamically resizeable`);let s=n===0?0:t.size/n,a=[];ie(()=>{t=M(t,[1,n,s]);for(let l=0;l<e.length;++l){let p=[0,l===0?0:o[l-1],0],c=[1,e[l],s];a[l]=M(we(t,p,c),this.elementShape)}return a});let u=[];for(let l=0;l<e.length;l++)u[l]=l;this.writeMany(u,a)}};var ji=class r{get id(){return this.idTensor.id}constructor(e,t,n,o=-1){this.tensors=e,this.elementShape=t,this.elementDtype=n,e!=null&&e.forEach(s=>{if(n!==s.dtype)throw new Error(`Invalid data types; op elements ${n}, but list elements ${s.dtype}`);nr(t,s.shape,"TensorList shape mismatch: "),Vt(s)}),this.idTensor=ee(0),this.maxNumElements=o,Vt(this.idTensor)}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(e){this.tensors.forEach(t=>{(e==null||!e.has(t.id))&&t.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(e,t,n=-1){if(t!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);if(n!==-1&&this.tensors.length!==n)throw new Error(`Operation expected a list with ${n} elements but got a list with ${this.tensors.length} elements.`);nr(e,this.elementShape,"TensorList shape mismatch: ");let o=Ki(this.elementShape,this.tensors,e);return ie(()=>{let s=this.tensors.map(a=>M(a,o));return Ft(s,0)})}popBack(e,t){if(t!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let n=Ki(this.elementShape,this.tensors,e),o=this.tensors.pop();return o.kept=!1,nr(o.shape,e,"TensorList shape mismatch: "),M(o,n)}pushBack(e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(nr(e.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");Vt(e),this.tensors.push(e)}resize(e){if(e<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${e}`);if(this.maxNumElements!==-1&&e>this.maxNumElements)throw new Error(`TensorListResize input size ${e} is greater maxNumElement ${this.maxNumElements}.`);let t=new r([],this.elementShape,this.elementDtype,this.maxNumElements);t.tensors.length=e;for(let n=0;n<Math.min(this.tensors.length,e);++n)t.tensors[n]=this.tensors[n];return t}getItem(e,t,n){if(n!==this.elementDtype)throw new Error(`Invalid data types; op elements ${n}, but list elements ${this.elementDtype}`);if(e<0||e>this.tensors.length)throw new Error(`Trying to access element ${e} in a list with ${this.tensors.length} elements.`);if(this.tensors[e]==null)throw new Error(`element at index ${e} is null.`);nr(this.tensors[e].shape,t,"TensorList shape mismatch: ");let o=Ki(this.elementShape,this.tensors,t);return M(this.tensors[e],o)}setItem(e,t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(e<0||this.maxNumElements!==-1&&e>=this.maxNumElements)throw new Error(`Trying to set element ${e} in a list with max ${this.maxNumElements} elements.`);nr(this.elementShape,t.shape,"TensorList shape mismatch: "),Vt(t),this.tensors[e]!=null&&(this.tensors[e].kept=!1),this.tensors[e]=t}gather(e,t,n){if(t!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);nr(this.elementShape,n,"TensorList shape mismatch: "),e=e.slice(0,this.size());let o=Ki(this.elementShape,this.tensors,n);return e.length===0?yt([],[0].concat(o)):ie(()=>{let s=e.map(a=>M(this.tensors[a],o));return Ft(s,0)})}concat(e,t){if(e&&e!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${e}`);nr(this.elementShape,t,"TensorList shape mismatch: ");let n=Ki(this.elementShape,this.tensors,t);return this.size()===0?yt([],[0].concat(n)):ie(()=>{let o=this.tensors.map(s=>M(s,n));return Oe(o,0)})}};function tN(r,e,t){let n=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==t)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${t}`);let o=r.shape.slice(1);nr(o,e,"TensorList shape mismatch: ");let s=hr(r);return new ji(s,e,n)}function rN(r,e,t,n){return new ji([],r,e,n)}function nN(r,e,t,n){if(e.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${e.length} vs. ${r.shape[0]}`);let o=Math.max(...e);if(n!=null&&n!==-1&&o>=n)throw new Error(`Max index must be < array size (${o}  vs. ${n})`);let s=new ji([],t,r.dtype,n),a=hr(r,0);return e.forEach((u,l)=>{s.setItem(u,a[l])}),s}function oN(r,e,t){let n=0,o=e.map(p=>(n+=p,n));if(n!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${n}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=Fm(s,t),u=n===0?0:r.size/n,l=ie(()=>{let p=[];r=M(r,[1,n,u]);for(let c=0;c<e.length;++c){let f=[0,c===0?0:o[c-1],0],d=[1,e[c],u];p[c]=M(we(r,f,d),a)}return r.dispose(),p}),i=new ji([],t,r.dtype,e.length);for(let p=0;p<l.length;p++)i.setItem(p,l[p]);return i}var sN=async(r,e,t)=>{switch(r.op){case"If":case"StatelessIf":{let n=y("thenBranch",r,e,t),o=y("elseBranch",r,e,t),s=y("cond",r,e,t),a=y("args",r,e,t);return(await s.data())[0]?t.functionMap[n].executeFunctionAsync(a,t.tensorArrayMap,t.tensorListMap):t.functionMap[o].executeFunctionAsync(a,t.tensorArrayMap,t.tensorListMap)}case"While":case"StatelessWhile":{let n=y("body",r,e,t),o=y("cond",r,e,t),s=y("args",r,e,t),a=await t.functionMap[o].executeFunctionAsync(s,t.tensorArrayMap,t.tensorListMap),u=s.map(p=>p.id),l=await a[0].data();a.forEach(p=>{!p.kept&&u.indexOf(p.id)===-1&&p.dispose()});let i=s;for(;l[0];){let p=i;i=await t.functionMap[n].executeFunctionAsync(i,t.tensorArrayMap,t.tensorListMap);let c=i.map(f=>f.id);p.forEach(f=>{!f.kept&&u.indexOf(f.id)===-1&&c.indexOf(f.id)===-1&&f.dispose()});let m=await t.functionMap[o].executeFunctionAsync(i,t.tensorArrayMap,t.tensorListMap);l=await m[0].data(),m.forEach(f=>{!f.kept&&u.indexOf(f.id)===-1&&c.indexOf(f.id)===-1&&f.dispose()})}return i}case"LoopCond":{let n=y("pred",r,e,t);return[Fr(n)]}case"Switch":{let n=y("pred",r,e,t),o=y("data",r,e,t);return o.kept||(o=Fr(o)),(await n.data())[0]?[void 0,o]:[o,void 0]}case"Merge":{let n=r.inputNames.find(o=>tt(o,e,t)!==void 0);if(n){let o=tt(n,e,t);return[Fr(o)]}return}case"Enter":{let n=y("frameName",r,e,t),o=y("tensor",r,e,t);return t.enterFrame(n),[Fr(o)]}case"Exit":{let n=y("tensor",r,e,t);return t.exitFrame(),[Fr(n)]}case"NextIteration":{let n=y("tensor",r,e,t);return t.nextIteration(),[Fr(n)]}case"TensorArrayV3":{let n=y("size",r,e,t),o=y("dtype",r,e,t),s=y("elementShape",r,e,t),a=y("dynamicSize",r,e,t),u=y("clearAfterRead",r,e,t),l=y("identicalElementShapes",r,e,t),i=y("name",r,e,t),p=new Om(i,o,n,s,l,a,u);return t.addTensorArray(p),[p.idTensor,ee(1)]}case"TensorArrayWriteV3":{let n=y("tensorArrayId",r,e,t),o=y("index",r,e,t),s=y("tensor",r,e,t),a=t.getTensorArray(n.id);return a.write(o,s),[a.idTensor]}case"TensorArrayReadV3":{let n=y("tensorArrayId",r,e,t),o=y("index",r,e,t);return[t.getTensorArray(n.id).read(o)]}case"TensorArrayGatherV3":{let n=y("tensorArrayId",r,e,t),o=y("indices",r,e,t),s=y("dtype",r,e,t);return[t.getTensorArray(n.id).gather(o,s)]}case"TensorArrayScatterV3":{let n=y("tensorArrayId",r,e,t),o=y("indices",r,e,t),s=y("tensor",r,e,t),a=t.getTensorArray(n.id);return a.scatter(o,s),[a.idTensor]}case"TensorArrayConcatV3":{let n=y("tensorArrayId",r,e,t),o=t.getTensorArray(n.id),s=y("dtype",r,e,t);return[o.concat(s)]}case"TensorArraySplitV3":{let n=y("tensorArrayId",r,e,t),o=y("tensor",r,e,t),s=y("lengths",r,e,t),a=t.getTensorArray(n.id);return a.split(s,o),[a.idTensor]}case"TensorArraySizeV3":{let n=y("tensorArrayId",r,e,t),o=t.getTensorArray(n.id);return[ee(o.size(),"int32")]}case"TensorArrayCloseV3":{let n=y("tensorArrayId",r,e,t),o=t.getTensorArray(n.id);return o.clearAndClose(),[o.idTensor]}case"TensorListSetItem":{let n=y("tensorListId",r,e,t),o=y("index",r,e,t),s=y("tensor",r,e,t),a=t.getTensorList(n.id);return a.setItem(o,s),[a.idTensor]}case"TensorListGetItem":{let n=y("tensorListId",r,e,t),o=y("index",r,e,t),s=y("elementShape",r,e,t),a=y("elementDType",r,e,t);return[t.getTensorList(n.id).getItem(o,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let n=y("indices",r,e,t),o=y("tensor",r,e,t),s=y("elementShape",r,e,t),a=y("numElements",r,e,t),u=nN(o,n,s,a);return t.addTensorList(u),[u.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let n=y("elementShape",r,e,t),o=y("elementDType",r,e,t),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=y(s,r,e,t),u=r.op==="TensorListReserve"?-1:a,l=rN(n,o,a,u);return t.addTensorList(l),[l.idTensor]}case"TensorListGather":{let n=y("tensorListId",r,e,t),o=y("indices",r,e,t),s=y("elementShape",r,e,t),a=y("elementDType",r,e,t);return[t.getTensorList(n.id).gather(o,a,s)]}case"TensorListStack":{let n=y("tensorListId",r,e,t),o=y("elementShape",r,e,t),s=y("elementDType",r,e,t),a=y("numElements",r,e,t);return[t.getTensorList(n.id).stack(o,s,a)]}case"TensorListFromTensor":{let n=y("tensor",r,e,t),o=y("elementShape",r,e,t),s=y("elementDType",r,e,t),a=tN(n,o,s);return t.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let n=y("tensorListId",r,e,t),o=t.getTensorList(n.id),s=y("dtype",r,e,t),a=y("elementShape",r,e,t);return[o.concat(s,a)]}case"TensorListPushBack":{let n=y("tensorListId",r,e,t),o=y("tensor",r,e,t),s=t.getTensorList(n.id);return s.pushBack(o),[s.idTensor]}case"TensorListPopBack":{let n=y("tensorListId",r,e,t),o=y("elementShape",r,e,t),s=y("elementDType",r,e,t);return[t.getTensorList(n.id).popBack(o,s)]}case"TensorListSplit":{let n=y("tensor",r,e,t),o=y("elementShape",r,e,t),s=y("lengths",r,e,t),a=oN(n,s,o);return t.addTensorList(a),[a.idTensor]}case"TensorListLength":{let n=y("tensorListId",r,e,t),o=t.getTensorList(n.id);return[ee(o.size(),"int32")]}case"TensorListResize":{let n=y("tensorListId",r,e,t),o=y("size",r,e,t),a=t.getTensorList(n.id).resize(o);return t.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};function aN(r,e,t){let[n,o]=y("fusedOps",r,e,t),s=n==="biasadd",a=!s,u=o==="prelu",l=n==="fusedbatchnorm",i=y("numArgs",r,e,t);if(s){if(u&&i!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!u&&s&&i!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(l)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let p=y("strides",r,e,t),c=ml(r,e,t),m=y("dataFormat",r,e,t).toUpperCase(),f=y("dilations",r,e,t),[d,g]=y("args",r,e,t);a&&(g=d,d=void 0);let h=y("leakyreluAlpha",r,e,t);return{stride:p,pad:c,dataFormat:m,dilations:f,biasArg:d,preluArg:g,activationFunc:o,leakyreluAlpha:h}}var iN=(r,e,t,n=Se)=>{switch(r.op){case"Conv1D":{let o=y("stride",r,e,t),s=y("pad",r,e,t),a=y("dataFormat",r,e,t).toUpperCase(),u=y("dilation",r,e,t);return[n.conv1d(y("x",r,e,t),y("filter",r,e,t),o,s,a,u)]}case"Conv2D":{let o=y("strides",r,e,t),s=ml(r,e,t),a=y("dataFormat",r,e,t).toUpperCase(),u=y("dilations",r,e,t);return[n.conv2d(y("x",r,e,t),y("filter",r,e,t),[o[1],o[2]],s,a,[u[1],u[2]])]}case"_FusedConv2D":{let{stride:o,pad:s,dataFormat:a,dilations:u,biasArg:l,preluArg:i,activationFunc:p,leakyreluAlpha:c}=aN(r,e,t);return[n.fused.conv2d({x:y("x",r,e,t),filter:y("filter",r,e,t),strides:[o[1],o[2]],pad:s,dataFormat:a,dilations:[u[1],u[2]],bias:l,activation:p,preluActivationWeights:i,leakyreluAlpha:c})]}case"FusedDepthwiseConv2dNative":{let{stride:o,pad:s,dataFormat:a,dilations:u,biasArg:l,preluArg:i,activationFunc:p,leakyreluAlpha:c}=aN(r,e,t);return[n.fused.depthwiseConv2d({x:y("x",r,e,t),filter:y("filter",r,e,t),strides:[o[1],o[2]],pad:s,dataFormat:a,dilations:[u[1],u[2]],bias:l,activation:p,preluActivationWeights:i,leakyreluAlpha:c})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let o=y("outputShape",r,e,t),s=y("strides",r,e,t),a=ml(r,e,t);return[n.conv2dTranspose(y("x",r,e,t),y("filter",r,e,t),o,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let o=y("strides",r,e,t),s=ml(r,e,t),a=y("dilations",r,e,t),u=y("dataFormat",r,e,t).toUpperCase();return[n.depthwiseConv2d(y("input",r,e,t),y("filter",r,e,t),[o[1],o[2]],s,u,[a[1],a[2]])]}case"Conv3D":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("dataFormat",r,e,t).toUpperCase(),u=y("dilations",r,e,t);return[n.conv3d(y("x",r,e,t),y("filter",r,e,t),[o[1],o[2],o[3]],s,a,[u[1],u[2],u[3]])]}case"AvgPool":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("kernelSize",r,e,t);return[n.avgPool(y("x",r,e,t),[a[1],a[2]],[o[1],o[2]],s)]}case"MaxPool":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("kernelSize",r,e,t);return[n.maxPool(y("x",r,e,t),[a[1],a[2]],[o[1],o[2]],s)]}case"MaxPoolWithArgmax":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("kernelSize",r,e,t),u=y("includeBatchInIndex",r,e,t),{result:l,indexes:i}=n.maxPoolWithArgmax(y("x",r,e,t),[a[1],a[2]],[o[1],o[2]],s,u);return[l,i]}case"AvgPool3D":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("kernelSize",r,e,t);return[n.avgPool3d(y("x",r,e,t),[a[1],a[2],a[3]],[o[1],o[2],o[3]],s)]}case"MaxPool3D":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("kernelSize",r,e,t);return[n.maxPool3d(y("x",r,e,t),[a[1],a[2],a[3]],[o[1],o[2],o[3]],s)]}case"Dilation2D":{let o=y("strides",r,e,t),s=y("pad",r,e,t),a=y("dilations",r,e,t),u=o[1],l=o[2],i=a[1],p=a[2];return[n.dilation2d(y("x",r,e,t),y("filter",r,e,t),[u,l],s,[i,p],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var uN=(r,e,t,n=Se)=>{switch(r.op){case"Fill":{let o=y("shape",r,e,t),s=y("dtype",r,e,t),a=y("value",r,e,t);return[n.fill(o,a,s)]}case"LinSpace":{let o=y("start",r,e,t),s=y("stop",r,e,t),a=y("num",r,e,t);return[n.linspace(o,s,a)]}case"Multinomial":{let o=y("logits",r,e,t),s=y("numSamples",r,e,t),a=y("seed",r,e,t);return[n.multinomial(o,s,a)]}case"OneHot":{let o=y("indices",r,e,t),s=y("depth",r,e,t),a=y("onValue",r,e,t),u=y("offValue",r,e,t),l=y("dtype",r,e,t);return[n.oneHot(o,s,a,u,l)]}case"Ones":return[n.ones(y("shape",r,e,t),y("dtype",r,e,t))];case"OnesLike":return[n.onesLike(y("x",r,e,t))];case"RandomStandardNormal":return[n.randomStandardNormal(y("shape",r,e,t),y("dtype",r,e,t),y("seed",r,e,t))];case"RandomUniform":return[n.randomUniform(y("shape",r,e,t),y("minval",r,e,t),y("maxval",r,e,t),y("dtype",r,e,t))];case"RandomUniformInt":return[n.randomUniformInt(y("shape",r,e,t),y("minval",r,e,t),y("maxval",r,e,t),y("seed",r,e,t))];case"Range":{let o=y("start",r,e,t),s=y("stop",r,e,t),a=y("step",r,e,t);return[n.range(o,s,a,y("dtype",r,e,t))]}case"TruncatedNormal":{let o=y("shape",r,e,t),s=y("mean",r,e,t),a=y("stdDev",r,e,t),u=y("seed",r,e,t);return[n.truncatedNormal(o,s,a,y("dtype",r,e,t),u)]}case"Zeros":return[n.zeros(y("shape",r,e,t),y("dtype",r,e,t))];case"ZerosLike":return[n.zerosLike(y("x",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function tb(r,e,t){let n=y("boxes",r,e,t),o=y("scores",r,e,t),s=y("maxOutputSize",r,e,t),a=y("iouThreshold",r,e,t),u=y("scoreThreshold",r,e,t),l=y("softNmsSigma",r,e,t);return{boxes:n,scores:o,maxOutputSize:s,iouThreshold:a,scoreThreshold:u,softNmsSigma:l}}var lN=async(r,e,t,n,o=Se)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:u,iouThreshold:l,scoreThreshold:i,softNmsSigma:p}=tb(r,e,t),c=await o.image.nonMaxSuppressionWithScoreAsync(s,a,u,l,i,p);return[c.selectedIndices,c.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:u,iouThreshold:l,scoreThreshold:i}=tb(r,e,t),p=y("padToMaxOutputSize",r,e,t),c=await o.image.nonMaxSuppressionPaddedAsync(s,a,u,l,i,p);return[c.selectedIndices,c.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:u,iouThreshold:l,scoreThreshold:i}=tb(r,e,t);return[await o.image.nonMaxSuppressionAsync(s,a,u,l,i)]}case"Where":{let s=o.cast(y("condition",r,e,t),"bool"),a=[await o.whereAsync(s)];return s.dispose(),a}case"ListDiff":return o.setdiff1dAsync(y("x",r,e,t),y("y",r,e,t));default:throw TypeError(`Node type ${r.op} is not implemented`)}};var pN=(r,e,t,n=Se)=>{switch(r.op){case"LowerBound":{let o=y("sortedSequence",r,e,t),s=y("values",r,e,t);return[n.lowerBound(o,s)]}case"TopKV2":{let o=y("x",r,e,t),s=y("k",r,e,t),a=y("sorted",r,e,t),u=n.topk(o,s,a);return[u.values,u.indices]}case"UpperBound":{let o=y("sortedSequence",r,e,t),s=y("values",r,e,t);return[n.upperBound(o,s)]}case"Unique":{let o=y("x",r,e,t),s=n.unique(o);return[s.values,s.indices]}case"UniqueV2":{let o=y("x",r,e,t),s=y("axis",r,e,t),a=n.unique(o,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var cN=(r,e,t,n=Se)=>{switch(r.op){case"Const":return e[r.name];case"PlaceholderWithDefault":let o=y("default",r,e,t);return[tt(r.name,e,t)||o];case"Placeholder":return[tt(r.name,e,t)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let p=y("x",r,e,t);return[Fr(p)]}case"IdentityN":return y("x",r,e,t).map(p=>Fr(p));case"Snapshot":let s=y("x",r,e,t);return[Fr(s)];case"Shape":return[n.tensor1d(y("x",r,e,t).shape,"int32")];case"ShapeN":return y("x",r,e,t).map(p=>n.tensor1d(p.shape));case"Size":return[n.scalar(y("x",r,e,t).size,"int32")];case"Rank":return[n.scalar(y("x",r,e,t).rank,"int32")];case"NoOp":return[n.scalar(1)];case"Print":let a=y("x",r,e,t),u=y("data",r,e,t),l=y("message",r,e,t),i=y("summarize",r,e,t);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(l);for(let p=0;p<u.length;p++)console.log(Array.prototype.slice.call(u[p].dataSync()).slice(0,i));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Pm=class{get id(){return this.handle.id}constructor(e,t){this.keyDType=e,this.valueDType=t,this.handle=ee(0),this.tensorMap=new Map,Vt(this.handle)}clearAndClose(){this.tensorMap.forEach(e=>e.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return ee(this.size(),"int32")}async import(e,t){this.checkKeyAndValueTensor(e,t);let n=await e.data();return this.tensorMap.forEach(o=>o.dispose()),this.tensorMap.clear(),ie(()=>{let o=hr(t),s=n.length,a=o.length;b.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let u=0;u<s;u++){let l=n[u],i=o[u];Vt(i),this.tensorMap.set(l,i)}return this.handle})}async find(e,t){this.checkKeyAndValueTensor(e,t);let n=await e.data();return ie(()=>{let o=[];for(let s=0;s<n.length;s++){let a=n[s],u=this.findWithDefault(a,t);o.push(u)}return Ft(o)})}findWithDefault(e,t){let n=this.tensorMap.get(e);return n??t}checkKeyAndValueTensor(e,t){if(e.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${e.dtype}`);if(t.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${t.dtype}`)}};var mN=async(r,e,t,n)=>{switch(r.op){case"HashTable":case"HashTableV2":{let o=n.getHashTableHandleByName(r.name);if(o!=null)return[o];{let s=y("keyDType",r,e,t),a=y("valueDType",r,e,t),u=new Pm(s,a);return n.addHashTable(r.name,u),[u.handle]}}case"InitializeTable":case"InitializeTableV2":case"LookupTableImport":case"LookupTableImportV2":{let o=y("tableHandle",r,e,t,n),s=y("keys",r,e,t),a=y("values",r,e,t);return[await n.getHashTableById(o.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let o=y("tableHandle",r,e,t,n),s=y("keys",r,e,t),a=y("defaultValue",r,e,t);return[await n.getHashTableById(o.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let o=y("tableHandle",r,e,t,n);return[n.getHashTableById(o.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var fN=(r,e,t,n=Se)=>{switch(r.op){case"ResizeBilinear":{let o=y("images",r,e,t),s=y("size",r,e,t),a=y("alignCorners",r,e,t),u=y("halfPixelCenters",r,e,t);return[n.image.resizeBilinear(o,[s[0],s[1]],a,u)]}case"ResizeNearestNeighbor":{let o=y("images",r,e,t),s=y("size",r,e,t),a=y("alignCorners",r,e,t),u=y("halfPixelCenters",r,e,t);return[n.image.resizeNearestNeighbor(o,[s[0],s[1]],a,u)]}case"CropAndResize":{let o=y("image",r,e,t),s=y("boxes",r,e,t),a=y("boxInd",r,e,t),u=y("cropSize",r,e,t),l=y("method",r,e,t),i=y("extrapolationValue",r,e,t);return[n.image.cropAndResize(o,s,a,u,l,i)]}case"ImageProjectiveTransformV3":{let o=y("images",r,e,t),s=y("transforms",r,e,t),a=y("outputShape",r,e,t),u=y("fillValue",r,e,t),l=y("interpolation",r,e,t),i=y("fillMode",r,e,t);return[n.image.transform(o,s,l.toLowerCase(),i.toLowerCase(),u,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var dN=(r,e,t,n=Se)=>{switch(r.op){case"Equal":return[n.equal(y("a",r,e,t),y("b",r,e,t))];case"NotEqual":return[n.notEqual(y("a",r,e,t),y("b",r,e,t))];case"Greater":return[n.greater(y("a",r,e,t),y("b",r,e,t))];case"GreaterEqual":return[n.greaterEqual(y("a",r,e,t),y("b",r,e,t))];case"Less":return[n.less(y("a",r,e,t),y("b",r,e,t))];case"LessEqual":return[n.lessEqual(y("a",r,e,t),y("b",r,e,t))];case"LogicalAnd":return[n.logicalAnd(y("a",r,e,t),y("b",r,e,t))];case"LogicalNot":return[n.logicalNot(y("a",r,e,t))];case"LogicalOr":return[n.logicalOr(y("a",r,e,t),y("b",r,e,t))];case"Select":case"SelectV2":return[n.where(y("condition",r,e,t),y("a",r,e,t),y("b",r,e,t))];case"BitwiseAnd":return[n.bitwiseAnd(y("a",r,e,t),y("b",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var hN=(r,e,t,n=Se)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[n.matMul(y("a",r,e,t),y("b",r,e,t),y("transposeA",r,e,t),y("transposeB",r,e,t))];case"Einsum":return[n.einsum(y("equation",r,e,t),...y("tensors",r,e,t))];case"Transpose":return[n.transpose(y("x",r,e,t),y("perm",r,e,t))];case"_FusedMatMul":let[o,s]=y("fusedOps",r,e,t),a=o==="biasadd",u=s==="prelu",l=y("numArgs",r,e,t),i=y("leakyreluAlpha",r,e,t);if(a){if(u&&l!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!u&&l!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[p,c]=y("args",r,e,t);return[n.fused.matMul({a:y("a",r,e,t),b:y("b",r,e,t),transposeA:y("transposeA",r,e,t),transposeB:y("transposeB",r,e,t),bias:p,activation:s,preluActivationWeights:c,leakyreluAlpha:i})];case"MatrixBandPart":return[n.linalg.bandPart(y("a",r,e,t),y("numLower",r,e,t),y("numUpper",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var gN=(r,e,t,n=Se)=>{switch(r.op){case"EuclideanNorm":return[n.euclideanNorm(y("x",r,e,t),y("axis",r,e,t),y("keepDims",r,e,t))];case"FusedBatchNorm":case"FusedBatchNormV2":return[n.batchNorm(y("x",r,e,t),y("mean",r,e,t),y("variance",r,e,t),y("offset",r,e,t),y("scale",r,e,t),y("epsilon",r,e,t))];case"FusedBatchNormV3":return[n.batchNorm(y("x",r,e,t),y("mean",r,e,t),y("variance",r,e,t),y("offset",r,e,t),y("scale",r,e,t),y("epsilon",r,e,t))];case"LRN":return[n.localResponseNormalization(y("x",r,e,t),y("radius",r,e,t),y("bias",r,e,t),y("alpha",r,e,t),y("beta",r,e,t))];case"Softmax":return[n.softmax(y("x",r,e,t))];case"LogSoftmax":return[n.logSoftmax(y("x",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var xN=(r,e,t,n=Se)=>{switch(r.op){case"RaggedGather":{let{outputNestedSplits:o,outputDenseValues:s}=n.raggedGather(y("paramsNestedSplits",r,e,t),y("paramsDenseValues",r,e,t),y("indices",r,e,t),y("outputRaggedRank",r,e,t));return o.concat(s)}case"RaggedRange":{let{rtNestedSplits:o,rtDenseValues:s}=n.raggedRange(y("starts",r,e,t),y("limits",r,e,t),y("splits",r,e,t));return[o,s]}case"RaggedTensorToTensor":return[n.raggedTensorToTensor(y("shape",r,e,t),y("values",r,e,t),y("defaultValue",r,e,t),y("rowPartitionTensors",r,e,t),y("rowPartitionTypes",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var yN=(r,e,t,n=Se)=>{switch(r.op){case"Max":{let u=y("axis",r,e,t),l=y("keepDims",r,e,t);return[n.max(y("x",r,e,t),u,l)]}case"Mean":{let u=y("axis",r,e,t),l=y("keepDims",r,e,t);return[n.mean(y("x",r,e,t),u,l)]}case"Min":{let u=y("axis",r,e,t),l=y("keepDims",r,e,t);return[n.min(y("x",r,e,t),u,l)]}case"Sum":{let u=y("axis",r,e,t),l=y("keepDims",r,e,t);return[n.sum(y("x",r,e,t),u,l)]}case"All":{let u=y("axis",r,e,t),l=y("keepDims",r,e,t);return[n.all(y("x",r,e,t),u,l)]}case"Any":{let u=y("axis",r,e,t),l=y("keepDims",r,e,t);return[n.any(y("x",r,e,t),u,l)]}case"ArgMax":{let u=y("axis",r,e,t);return[n.argMax(y("x",r,e,t),u)]}case"ArgMin":{let u=y("axis",r,e,t);return[n.argMin(y("x",r,e,t),u)]}case"Prod":{let u=y("axis",r,e,t),l=y("keepDims",r,e,t);return[n.prod(y("x",r,e,t),u,l)]}case"Cumprod":{let u=y("axis",r,e,t),l=y("exclusive",r,e,t),i=y("reverse",r,e,t);return[n.cumprod(y("x",r,e,t),u,l,i)]}case"Cumsum":{let u=y("axis",r,e,t),l=y("exclusive",r,e,t),i=y("reverse",r,e,t);return[n.cumsum(y("x",r,e,t),u,l,i)]}case"Bincount":let o=y("x",r,e,t),s=y("weights",r,e,t),a=y("size",r,e,t);return[n.bincount(o,s,a)];case"DenseBincount":{let u=y("x",r,e,t),l=y("weights",r,e,t),i=y("size",r,e,t),p=y("binaryOutput",r,e,t);return[n.denseBincount(u,l,i,p)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var bN=(r,e,t,n=Se)=>{switch(r.op){case"ConcatV2":case"Concat":{let o=y("n",r,e,t),s=y("axis",r,e,t),a=y("tensors",r,e,t);return a=a.slice(0,o),[n.concat(a,s)]}case"Gather":{let o=y("x",r,e,t),s=y("indices",r,e,t);return[n.gather(o,n.cast(s,"int32"),0)]}case"GatherV2":{let o=y("axis",r,e,t),s=y("batchDims",r,e,t),a=y("x",r,e,t),u=y("indices",r,e,t);return[n.gather(a,n.cast(u,"int32"),o,s)]}case"Reverse":{let o=y("dims",r,e,t),s=[];for(let u=0;u<o.length;u++)o[u]&&s.push(u);let a=y("x",r,e,t);return[n.reverse(a,s)]}case"ReverseV2":{let o=y("axis",r,e,t),s=y("x",r,e,t);return[n.reverse(s,o)]}case"Slice":{let o=y("begin",r,e,t),s=y("size",r,e,t);return[n.slice(y("x",r,e,t),o,s)]}case"StridedSlice":{let o=y("begin",r,e,t),s=y("end",r,e,t),a=y("strides",r,e,t),u=y("beginMask",r,e,t),l=y("endMask",r,e,t),i=y("ellipsisMask",r,e,t),p=y("newAxisMask",r,e,t),c=y("shrinkAxisMask",r,e,t),m=y("x",r,e,t);return[n.stridedSlice(m,o,s,a,u,l,i,p,c)]}case"Pack":return ie(()=>{let o=y("axis",r,e,t),s=y("tensors",r,e,t),a=s[0].shape,u=n.squeeze(s[0]).shape,l=s.map(i=>{let p=b.arraysEqual(i.shape,a);if(!p&&!b.arraysEqual(n.squeeze(i).shape,u))throw new Error("the input tensors shape does not match");return p?i:n.reshape(i,a)});return[n.stack(l,o)]});case"Unpack":{let o=y("axis",r,e,t),s=y("tensor",r,e,t);return n.unstack(s,o)}case"Tile":{let o=y("reps",r,e,t);return[n.tile(y("x",r,e,t),o)]}case"Split":case"SplitV":{let o=y("axis",r,e,t),s=y("numOrSizeSplits",r,e,t),a=y("x",r,e,t);return n.split(a,s,o)}case"ScatterNd":{let o=y("indices",r,e,t),s=y("values",r,e,t),a=y("shape",r,e,t);return[n.scatterND(o,s,a)]}case"GatherNd":{let o=y("x",r,e,t),s=y("indices",r,e,t);return[n.gatherND(o,s)]}case"SparseToDense":{let o=y("sparseIndices",r,e,t),s=y("outputShape",r,e,t),a=y("sparseValues",r,e,t),u=y("defaultValue",r,e,t);return[n.sparseToDense(o,a,s,a.dtype===u.dtype?u:n.cast(u,a.dtype))]}case"TensorScatterUpdate":{let o=y("indices",r,e,t),s=y("values",r,e,t),a=y("tensor",r,e,t);return[n.tensorScatterUpdate(a,o,s)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var wN=(r,e,t,n=Se)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:o,outputValues:s,emptyRowIndicator:a,reverseIndexMap:u}=n.sparse.sparseFillEmptyRows(y("indices",r,e,t),y("values",r,e,t),y("denseShape",r,e,t),y("defaultValue",r,e,t));return[o,s,a,u]}case"SparseReshape":{let{outputIndices:o,outputShape:s}=n.sparse.sparseReshape(y("inputIndices",r,e,t),y("inputShape",r,e,t),y("newShape",r,e,t));return[o,s]}case"SparseSegmentMean":return[n.sparse.sparseSegmentMean(y("data",r,e,t),y("indices",r,e,t),y("segmentIds",r,e,t))];case"SparseSegmentSum":return[n.sparse.sparseSegmentSum(y("data",r,e,t),y("indices",r,e,t),y("segmentIds",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var vN=(r,e,t,n=Se)=>{switch(r.op){case"FFT":return[n.fft(y("x",r,e,t))];case"IFFT":return[n.ifft(y("x",r,e,t))];case"RFFT":return[n.rfft(y("x",r,e,t))];case"IRFFT":return[n.irfft(y("x",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var SN=(r,e,t,n=Se)=>{switch(r.op){case"StaticRegexReplace":return[n.string.staticRegexReplace(y("input",r,e,t),y("pattern",r,e,t),y("rewrite",r,e,t),y("replaceGlobal",r,e,t))];case"StringNGrams":{let{nGrams:o,nGramsSplits:s}=n.string.stringNGrams(y("data",r,e,t),y("dataSplits",r,e,t),y("separator",r,e,t),y("nGramWidths",r,e,t),y("leftPad",r,e,t),y("rightPad",r,e,t),y("padWidth",r,e,t),y("preserveShortSequences",r,e,t));return[o,s]}case"StringSplit":{let{indices:o,values:s,shape:a}=n.string.stringSplit(y("input",r,e,t),y("delimiter",r,e,t),y("skipEmpty",r,e,t));return[o,s,a]}case"StringToHashBucketFast":return[n.string.stringToHashBucketFast(y("input",r,e,t),y("numBuckets",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var IN=(r,e,t,n=Se)=>{switch(r.op){case"Cast":return[n.cast(y("x",r,e,t),y("dtype",r,e,t))];case"ExpandDims":{let o=y("axis",r,e,t);return[n.expandDims(y("x",r,e,t),o)]}case"Squeeze":{let o=y("axis",r,e,t);return[n.squeeze(y("x",r,e,t),o)]}case"Reshape":return[n.reshape(y("x",r,e,t),y("shape",r,e,t))];case"EnsureShape":return[n.ensureShape(y("x",r,e,t),y("shape",r,e,t))];case"MirrorPad":return[n.mirrorPad(y("x",r,e,t),y("padding",r,e,t),y("mode",r,e,t))];case"PadV2":case"Pad":return[n.pad(y("x",r,e,t),y("padding",r,e,t),y("constantValue",r,e,t))];case"SpaceToBatchND":{let o=y("blockShape",r,e,t),s=y("paddings",r,e,t);return[n.spaceToBatchND(y("x",r,e,t),o,s)]}case"BatchToSpaceND":{let o=y("blockShape",r,e,t),s=y("crops",r,e,t);return[n.batchToSpaceND(y("x",r,e,t),o,s)]}case"DepthToSpace":{let o=y("blockSize",r,e,t),s=y("dataFormat",r,e,t).toUpperCase();return[n.depthToSpace(y("x",r,e,t),o,s)]}case"BroadcastTo":return[n.broadcastTo(y("x",r,e,t),y("shape",r,e,t))];case"BroadcastArgs":return[n.broadcastArgs(y("s0",r,e,t),y("s1",r,e,t))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function rb(r,e,t,n,o=ie){let s=((a,u,l)=>{switch(a.category){case"arithmetic":return o(()=>ZC(a,u,l));case"basic_math":return o(()=>JC(a,u,l));case"control":return sN(a,u,l);case"convolution":return o(()=>iN(a,u,l));case"creation":return o(()=>uN(a,u,l));case"dynamic":return lN(a,u,l);case"evaluation":return o(()=>pN(a,u,l));case"image":return o(()=>fN(a,u,l));case"graph":return o(()=>cN(a,u,l));case"logical":return o(()=>dN(a,u,l));case"matrices":return o(()=>hN(a,u,l));case"normalization":return o(()=>gN(a,u,l));case"ragged":return o(()=>xN(a,u,l));case"reduction":return o(()=>yN(a,u,l));case"slice_join":return o(()=>bN(a,u,l));case"sparse":return o(()=>wN(a,u,l));case"spectral":return o(()=>vN(a,u,l));case"string":return o(()=>SN(a,u,l));case"transformation":return o(()=>IN(a,u,l));case"hash_table":return mN(a,u,l,n);case"custom":let i=vm(a.op);if(i&&i.customExecutor)return i.customExecutor(new Dm(a,u,l));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,e,t);return b.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}var dl=class{constructor(e={},t={},n={},o={},s){this.weightMap=e,this.tensorArrayMap=t,this.tensorListMap=n,this.functionMap=o,this.parseNodeNameCache=s,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(e,t){return{id:e,frameName:t,iterationId:0}}set currentContext(e){this.contexts!==e&&(this.contexts=e,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let e=[];for(let t=0;t<this.contexts.length-1;t++){let n=this.contexts.slice(0,this.contexts.length-t);e.push(this.contextIdforContexts(n))}e.push(""),this._currentContextIds=e}contextIdforContexts(e){return e?e.map(t=>t.id===0&&t.iterationId===0?"":`${t.frameName}-${t.iterationId}`).join("/"):""}enterFrame(e){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,e)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let e=Object.assign({},this.contexts[this.contexts.length-1]);e.iterationId+=1,e.id=this.lastId,this.contexts.splice(-1,1,e),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(e){return this.weightMap[e]}addTensorArray(e){this.tensorArrayMap[e.id]=e}getTensorArray(e){return this.tensorArrayMap[e]}addTensorList(e){this.tensorListMap[e.id]=e}getTensorList(e){return this.tensorListMap[e]}dispose(e){for(let t in this.tensorArrayMap)this.tensorArrayMap[t].clearAndClose(e);for(let t in this.tensorListMap)this.tensorListMap[t].clearAndClose(e)}};function nb(r,e,t,n){let o=new Set,s=[],a=null,u=null,l=new Set,i=new Set(Object.keys(r).map(m=>Ot(m)[0]));n=n||[];let p=new Set(n.map(m=>Ot(m.name)[0])),c=[...e];for(;c.length>0;){let m=c.pop();if((yo(m)||LW(m)||BW(m))&&a==null&&(a=m,u=a.children.map(f=>f.name).filter(f=>o.has(f))),o.add(m.name),t[m.name]==null&&!i.has(m.name)&&!p.has(m.name)){if(m.inputs.length===0){s.push(m.name);continue}m.inputs.forEach(f=>{l.has(f.name)||(l.add(f.name),c.push(f))})}}return{inputs:r,outputs:e,usedNodes:o,missingInputs:s,dynamicNode:a,syncInputs:u}}function CN(r,e){let{usedNodes:t,inputs:n}=e,o=Object.keys(n).map(h=>Ot(h)[0]).map(h=>r.nodes[h]),s=r.initNodes||[],a=h=>t.has(typeof h=="string"?h:h.name);function u(h){return[...new Map(h.map(x=>[x.name,x])).values()]}let l=u([...o,...r.weights,...s]).filter(a),i=u([...l,...Object.values(r.nodes)]).filter(a),p=new Map(i.map(h=>[h.name,h])),c={};for(let h of i){c[h.name]=c[h.name]||0;for(let x of h.children)a(x)||(c[x.name]=Number.POSITIVE_INFINITY),c[x.name]=(c[x.name]||0)+1}let m=Object.entries(c).filter(([,h])=>h===0).map(([h])=>h),f=[...m];for(;m.length>0;){let h=m.pop(),x=p.get(h);for(let v of x.children.filter(a))--c[v.name]===0&&(f.push(v.name),m.push(v.name))}let d=f.map(h=>p.get(h)),g=DW(d,l);return FW(g,l),g}function DW(r,e){let t=new Map(r.map(a=>[a.name,a])),n=e.map(a=>a.name),o=new Set(n);for(;n.length>0;){let a=n.pop(),u=t.get(a);for(let l of u.children)!t.has(l.name)||o.has(l.name)||(o.add(l.name),n.push(l.name))}return r.filter(a=>o.has(a.name))}var Xi=class extends Error{constructor(e){super(`NodesExecutionOrderError: ${e}`)}};function FW(r,e){let t=new Map(r.map((u,l)=>[u.name,l])),n=new Set(e.map(u=>u.name)),o=u=>n.has(typeof u=="string"?u:u.name),s=new Set(r.map(u=>u.name)),a=u=>s.has(typeof u=="string"?u:u.name);for(let u of r){for(let l of u.children.filter(a)){if(!t.has(l.name))throw new Xi(`Child ${l.name} of node ${u.name} is unreachable.`);if(t.get(u.name)>t.get(l.name))throw new Xi(`Node ${u.name} is scheduled to run after its child ${l.name}.`)}if(!o(u))for(let l of u.inputs){if(!t.has(l.name))throw new Xi(`Input ${l.name} of node ${u.name} is unreachable.`);if(t.get(l.name)>t.get(u.name))throw new Xi(`Node ${u.name} is scheduled to run before its input ${l.name}.`)}}}function NN(r){let e=new Map(r.map((u,l)=>[u.name,l])),t=Number.MAX_SAFE_INTEGER,n=r.map((u,l)=>yo(u)?t:l),o=u=>{let l=n[e.get(u.name)];return l??-1},s=r.map((u,l)=>u.children.map(o).reduce((i,p)=>Math.max(i,p),n[l])),a=new Map;for(let u=0;u<r.length;++u){let l=s[u];if(l===t)continue;let i=r[u],p=r[l];a.has(p.name)||a.set(p.name,[]),a.get(p.name).push(i)}return a}var OW=new Set(["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"]),PW=new Set(["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"]),MW=new Set(["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"]);function yo(r){return OW.has(r.op)}function LW(r){return PW.has(r.op)}function BW(r){return MW.has(r.op)}var hl=class r{get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(e){let t=Object.keys(e).map(n=>e[n].map(o=>o.id));this._weightIds=[].concat(...t),this._weightMap=e}set resourceManager(e){this._resourceManager=e}get inputs(){return this._inputs.map(e=>({name:e.name,shape:e.attrParams.shape?e.attrParams.shape.value:void 0,dtype:e.attrParams.dtype?e.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(e=>({name:e.name,shape:e.attrParams.shape?e.attrParams.shape.value:void 0,dtype:e.attrParams.dtype?e.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(e=>e.signatureKey||e.name)}get outputNodes(){return this._outputs.map(e=>{let t=e.signatureKey||e.name;return e.defaultOutput?`${t}:${e.defaultOutput}`:t})}get functions(){return Object.keys(this._functions).reduce((e,t)=>(e[t]=this._functions[t].signature,e),{})}constructor(e,t){this.graph=e,this.parent=t,this.compiledMap=new Map,this.parseNodeNameCache=new Map,this._weightMap={},this.SEPARATOR=",",this._functions={},this._functionExecutorMap={},this.keepIntermediateTensors=!1,this._outputs=e.outputs,this._inputs=e.inputs,this._initNodes=e.initNodes,this._signature=e.signature,this._functions=e.functions,e.functions!=null&&Object.keys(e.functions).forEach(n=>{this._functionExecutorMap[n]=new r(e.functions[n],this)})}getCompilationKey(e,t){let n=e.map(s=>s.name).sort(),o=t.map(s=>s.name).sort();return n.join(this.SEPARATOR)+"--"+o.join(this.SEPARATOR)}compile(e,t){let n=nb(e,t,this.weightMap,this._initNodes),{missingInputs:o,dynamicNode:s,syncInputs:a}=n;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(o.length>0){let i=t.map(c=>c.name),p=Object.keys(e);throw new Error(`Cannot compute the outputs [${i}] from the provided inputs [${p}]. Missing the following inputs: [${o}]`)}let u=CN(this.graph,n),l=NN(u);return{orderedNodes:u,nodeLiveUntilMap:l}}cloneAndKeepTensor(e){if(e==null)return null;let t=e.clone();return Vt(t),t}cloneTensorList(e){return e?e.map(n=>this.cloneAndKeepTensor(n)):null}cloneTensorMap(e){return Object.fromEntries(Object.entries(e).map(([t,n])=>[t,this.cloneTensorList(n)]))}execute(e,t){this.disposeIntermediateTensors(),e=this.mapInputs(e);let n=Object.keys(e).sort();this.checkInputs(e),this.checkInputShapeAndType(e),t=this.mapOutputs(t),this.checkOutputs(t);let o=n.map(m=>this.graph.nodes[Ot(m)[0]]),s=t.map(m=>Ot(m)[0]),a=new Set(s),u=s.map(m=>this.graph.nodes[m]);u.length===0&&(u=this._outputs);let l=this.getCompilationKey(o,u),i=this.compiledMap.get(l);i==null&&(i=this.compile(e,u),this.compiledMap.set(l,i));try{this.keepIntermediateTensors=$().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(m){this.keepIntermediateTensors=!1,console.warn(m.message)}let p={},c={};return ie(()=>{let m=new dl(this.weightMap,p,c,this.functionExecutorMap,this.parseNodeNameCache),f=Object.assign({},this.weightMap);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap)),Object.keys(e).forEach(x=>{let[v,I]=Ot(x,m),T=[];T[I]=e[x],f[v]=T,this.keepIntermediateTensors&&(this.clonedTensorsMap[v]=this.cloneTensorList(T))});let d=this.getFrozenTensorIds(f),{orderedNodes:g,nodeLiveUntilMap:h}=i;for(let x of g){if(f[x.name])continue;let v=rb(x,f,m,this._resourceManager);if(b.isPromise(v))throw new Error(`The execution of the op '${x.op}' returned a promise. Please use model.executeAsync() instead.`);f[x.name]=v,this.keepIntermediateTensors&&(this.clonedTensorsMap[x.name]=this.cloneTensorList(v)),this.checkTensorForDisposalWithNodeLiveUntilInfo(x,f,m,d,a,h.get(x.name))}return this.parent==null&&m.dispose(d),t.map(x=>tt(x,f,m))})}getFrozenTensorIds(e){let t=[].concat.apply([],Object.keys(e).map(n=>e[n]).map(n=>n.map(o=>o.id)));return new Set(t)}checkTensorForDisposal(e,t,n,o,s,a,u){if(!(yo(t)||a.has(e))){for(let l of n[e])l!=null&&(u[l.id]=(u[l.id]||0)+t.children.length);for(let l of t.inputs){if(yo(l))continue;let i=Fy(l.name,n,o);if(i!=null)for(let p of i){if(!p||p.kept||s.has(p.id))continue;let c=u[p.id];c===1?(p.dispose(),delete u[p.id]):c!=null&&u[p.id]--}}}}checkTensorForDisposalWithNodeLiveUntilInfo(e,t,n,o,s,a){function u(l){return yo(l)||s.has(l.name)}if(!(yo(e)||a==null))for(let l of a){if(u(l))continue;let i=Fy(l.name,t,n);for(let p of i)!p||p.kept||o.has(p.id)||p.dispose()}}async executeAsync(e,t){return this._executeAsync(e,t)}disposeIntermediateTensors(){this.clonedTensorsMap&&(Object.values(this.clonedTensorsMap).forEach(e=>{for(let t of e)t&&!t.isDisposed&&t.dispose()}),this.clonedTensorsMap=null)}getIntermediateTensors(){return this.clonedTensorsMap}async _executeAsync(e,t,n=!1,o={},s={}){this.disposeIntermediateTensors(),n||(e=this.mapInputs(e),this.checkInputs(e),this.checkInputShapeAndType(e),t=this.mapOutputs(t),this.checkOutputs(t));try{this.keepIntermediateTensors=$().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(m){this.keepIntermediateTensors=!1,console.warn(m.message)}let a=new dl(this.weightMap,o,s,this.functionExecutorMap,this.parseNodeNameCache);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap));let u=await this.executeWithControlFlow(e,a,t,n),l=t.map(m=>tt(m,u,a)),i=l.map(m=>m.id),p=Object.keys(e).map(m=>e[m].id),c=new Set([...i,...p,...this.weightIds]);return Object.values(u).forEach(m=>{m.forEach(f=>{f&&!f.isDisposed&&!c.has(f.id)&&f.dispose()})}),this.parent==null&&a.dispose(c),l}async executeFunctionAsync(e,t,n){let o=e.reduce((s,a,u)=>(s[this.inputs[u].name]=a,s),{});return this._executeAsync(o,this.outputNodes,!0,t,n)}async executeWithControlFlow(e,t,n,o){let s=Object.keys(e),a=s.map(T=>this.graph.nodes[Ot(T)[0]]),u=n.map(T=>Ot(T)[0]),l=new Set(u),i=u.map(T=>this.graph.nodes[T]);i.length===0&&(i=this._outputs);let{usedNodes:p,missingInputs:c,dynamicNode:m,syncInputs:f}=nb(e,i,this.weightMap,this._initNodes),d=[...a,...this.graph.weights,...this._initNodes||[]].map(T=>({node:T,contexts:t.currentContext})),g=Object.assign({},this.weightMap);Object.keys(e).forEach(T=>{let[k,A]=Ot(T),D=[];D[A]=e[T],g[k]=D});let h={},x=this.getFrozenTensorIds(g),v={};for(;d.length>0;){let T=this.processStack(a,d,t,g,v,x,l,h,p);await Promise.all(T)}m==null&&!o&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let I=i.filter(T=>!yo(T)&&!tt(T.name,g,t)).map(T=>T.name);if(I.length>0){let T="";throw m!=null&&(T=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${f}]`),new Error(`Cannot compute the outputs [${I}] from the provided inputs [${s}]. Consider providing the following inputs: [${c}]. ${T}`)}return g}processStack(e,t,n,o,s,a,u,l,i){let p=[];for(;t.length>0;){let c=t.pop();n.currentContext=c.contexts;let m="";if(c.node.op==="Enter"&&y("isConstant",c.node,o,n)&&([m]=Dr(c.node.name,n)),o[c.node.name]==null){let f=rb(c.node,o,n,this._resourceManager);m||([m]=Dr(c.node.name,n));let d=n.currentContext;b.isPromise(f)?p.push(f.then(g=>(o[m]=g,this.keepIntermediateTensors&&(this.clonedTensorsMap[m]=this.cloneTensorList(g)),n.currentContext=d,this.checkTensorForDisposal(m,c.node,o,n,a,u,l),this.processChildNodes(c.node,t,n,o,s,i),g))):(o[m]=f,this.keepIntermediateTensors&&(this.clonedTensorsMap[m]=this.cloneTensorList(f)),this.checkTensorForDisposal(m,c.node,o,n,a,u,l),this.processChildNodes(c.node,t,n,o,s,i))}else this.processChildNodes(c.node,t,n,o,s,i)}return p}processChildNodes(e,t,n,o,s,a){e.children.forEach(u=>{let[l]=Dr(u.name,n);s[l]||!a.has(u.name)||(u.op==="Merge"?u.inputNames.some(i=>!!tt(i,o,n))&&(s[l]=!0,t.push({contexts:n.currentContext,node:u})):u.inputNames.every(i=>!!tt(i,o,n))&&(s[l]=!0,t.push({contexts:n.currentContext,node:u})))})}dispose(){Object.keys(this.weightMap).forEach(e=>this.weightMap[e].forEach(t=>t.dispose()))}checkInputShapeAndType(e){Object.keys(e).forEach(t=>{let n=e[t],[o]=Ot(t),s=this.graph.nodes[o];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,u=a.length===n.shape.length&&n.shape.every((l,i)=>a[i]===-1||a[i]===l);b.assert(u,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${n.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&b.assert(n.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${n.dtype}`)})}mapInputs(e){var t,n;let o={};for(let s in e){let a=(n=(t=this._signature)===null||t===void 0?void 0:t.inputs)===null||n===void 0?void 0:n[s];a!=null?o[a.name]=e[s]:o[s]=e[s]}return o}checkInputs(e){let t=Object.keys(e).filter(n=>{let[o]=Ot(n);return this.graph.nodes[o]==null});if(t.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${t}] that are not part of graph`)}mapOutputs(e){return e.map(t=>{var n,o;let s=(o=(n=this._signature)===null||n===void 0?void 0:n.outputs)===null||o===void 0?void 0:o[t];return s!=null?s.name:t},{})}checkOutputs(e){e.forEach(t=>{let[n]=Ot(t);if(!this.graph.nodes[n])throw new Error(`The output '${t}' is not found in the graph`)})}};var Mm=class{constructor(e={},t={}){this.hashTableNameToHandle=e,this.hashTableMap=t}addHashTable(e,t){this.hashTableNameToHandle[e]=t.handle,this.hashTableMap[t.id]=t}getHashTableHandleByName(e){return this.hashTableNameToHandle[e]}getHashTableById(e){return this.hashTableMap[e]}dispose(){for(let e in this.hashTableMap)this.hashTableMap[e].clearAndClose(),delete this.hashTableMap[e];for(let e in this.hashTableNameToHandle)this.hashTableNameToHandle[e].dispose(),delete this.hashTableNameToHandle[e]}};var VW="?tfjs-format=file",UW="model.json",Lm=class{get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}constructor(e,t={},n=cl){this.modelUrl=e,this.loadOptions=t,this.version="n/a",this.io=n,t==null&&(this.loadOptions={}),this.resourceManager=new Mm}findIOHandler(){let e=this.modelUrl;if(e.load!=null)this.handler=e;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(e,this.loadOptions);else{let t=this.io.getLoadHandlers(e,this.loadOptions);if(t.length===0)t.push(this.io.browserHTTPRequest(e,this.loadOptions));else if(t.length>1)throw new Error(`Found more than one (${t.length}) load handlers for URL '${[e]}'`);this.handler=t[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let e=this.handler.load();return b.isPromise(e)?e.then(t=>t.getWeightStream==null?this.loadSync(t):this.loadStreaming(t)):this.loadSync(e)}loadSync(e){let t=this.io.decodeWeights(e.weightData,e.weightSpecs);return this.loadWithWeightMap(e,t)}async loadStreaming(e){if(e.getWeightStream==null)throw new Error("Model artifacts missing streamWeights function");let t=await ic(e.getWeightStream(),e.weightSpecs);return this.loadWithWeightMap(e,t)}loadWithWeightMap(e,t){this.artifacts=e;let n=this.artifacts.modelTopology,o=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(o=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}if(this.signature=o,this.version=`${n.versions.producer}.${n.versions.minConsumer}`,this.executor=new hl(fl.Instance.transformGraph(n,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(t),this.executor.resourceManager=this.resourceManager,e.modelInitializer!=null&&e.modelInitializer.node!=null){let s=fl.Instance.transformGraph(e.modelInitializer);this.initializer=new hl(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializerSignature=e.initializerSignature}return!0}async save(e,t){if(typeof e=="string"){let n=this.io.getSaveHandlers(e);if(n.length===0)throw new Error(`Cannot find any save handlers for URL '${e}'`);if(n.length>1)throw new Error(`Found more than one (${n.length}) save handlers for URL '${e}'`);e=n[0]}if(e.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return e.save(this.artifacts)}addStructuredOutputNames(e){if(this.structuredOutputKeys){let t=e instanceof Fe?[e]:e,n={};return t.forEach((o,s)=>n[this.structuredOutputKeys[s]]=o),n}return e}predict(e,t){let n=this.execute(e,this.outputNodes);return this.addStructuredOutputNames(n)}async predictAsync(e,t){let n=await this.executeAsync(e,this.outputNodes);return this.addStructuredOutputNames(n)}normalizeInputs(e){var t;if(!(e instanceof Fe)&&!Array.isArray(e)){let s=(t=this.signature)===null||t===void 0?void 0:t.inputs;if(s!=null)for(let a in s){let u=s[a];u.resourceId!=null&&(e[a]=this.resourceIdToCapturedInput[u.resourceId])}return e}e=Array.isArray(e)?e:[e];let n=Object.keys(this.resourceIdToCapturedInput).length;if(e.length+n!==this.inputNodes.length)throw new Error(`Input tensor count mismatch, the graph model has ${this.inputNodes.length-n} non-resource placeholders, while there are ${e.length} input tensors provided.`);let o=0;return this.inputNodes.reduce((s,a)=>{var u,l,i;let p=(i=(l=(u=this.signature)===null||u===void 0?void 0:u.inputs)===null||l===void 0?void 0:l[a])===null||i===void 0?void 0:i.resourceId;return p!=null?s[a]=this.resourceIdToCapturedInput[p]:s[a]=e[o++],s},{})}normalizeOutputs(e){return e=e||this.outputNodes,Array.isArray(e)?e:[e]}executeInitializerGraph(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.execute({},[]):this.initializer.execute({},Object.keys(this.initializerSignature.outputs))}async executeInitializerGraphAsync(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.executeAsync({},[]):this.initializer.executeAsync({},Object.keys(this.initializerSignature.outputs))}setResourceIdToCapturedInput(e){if(this.resourceIdToCapturedInput={},this.initializerSignature){let t=this.initializerSignature.outputs,n=Object.keys(t);for(let o=0;o<n.length;o++){let s=n[o],a=t[s];this.resourceIdToCapturedInput[a.resourceId]=e[o]}}}execute(e,t){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(this.executeInitializerGraph()),e=this.normalizeInputs(e),t=this.normalizeOutputs(t);let n=this.executor.execute(e,t);return n.length>1?n:n[0]}async executeAsync(e,t){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(await this.executeInitializerGraphAsync()),e=this.normalizeInputs(e),t=this.normalizeOutputs(t);let n=await this.executor.executeAsync(e,t);return n.length>1?n:n[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(e){return Object.keys(e).reduce((t,n)=>(t[n]=[e[n]],t),{})}dispose(){this.executor.dispose(),this.initializer&&(this.initializer.dispose(),this.resourceIdToCapturedInput&&Qe(this.resourceIdToCapturedInput)),this.resourceManager.dispose()}};async function ob(r,e={},t=cl){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");e==null&&(e={}),e.fromTFHub&&typeof r=="string"&&(r=WW(r));let n=new Lm(r,e,t);return await n.load(),n}function WW(r){return r.endsWith("/")||(r=r+"/"),`${r}${UW}${VW}`}var Xs={},Bm={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function TN(r,e){Xs[r]=e}function or(r,e){if(!(r in Xs)||e!=null){let n=zW(r,e);if(n!==null)Xs[r]=n;else return console.log("Could not get context for WebGL version",r),null}let t=Xs[r];return t==null||t.isContextLost()?(delete Xs[r],or(r)):(t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.BLEND),t.disable(t.DITHER),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SAMPLE_COVERAGE),t.enable(t.SCISSOR_TEST),t.enable(t.CULL_FACE),t.cullFace(t.BACK),Xs[r])}function GW(r){if(!$().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function zW(r,e){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let t=e??GW(r);return t.addEventListener("webglcontextlost",n=>{n.preventDefault(),delete Xs[r]},!1),$().getBool("SOFTWARE_WEBGL_ENABLED")&&(Bm.failIfMajorPerformanceCaveat=!1),r===1?t.getContext("webgl",Bm)||t.getContext("experimental-webgl",Bm):t.getContext("webgl2",Bm)}var bo;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(bo||(bo={}));var St;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(St||(St={}));var gt;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(gt||(gt={}));function Ys(r,e){return[e,r]}function _N(r,e){return r*e}function gl(r){let e=b.sizeFromShape(r),t=Math.ceil(e/4);return b.sizeToSquarishShape(t)}function Qr(r,e){return[Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(r/2))]}function kN(r,e){let[t,n]=Qr(r,e);return t*n*4}function xl(r,e){let t=r,n,o,s,a,u,l,i,p,c,m;return $().getNumber("WEBGL_VERSION")===2?(n=t.R32F,o=t.R16F,s=t.RGBA16F,a=t.RGBA32F,u=t.RED,i=4,p=1,c=t.HALF_FLOAT,m=t.FLOAT,l=t.RGBA8):(n=r.RGBA,o=r.RGBA,s=r.RGBA,a=t.RGBA,u=r.RGBA,i=4,p=4,c=e!=null?e.HALF_FLOAT_OES:null,m=r.FLOAT,l=r.RGBA),{internalFormatFloat:n,internalFormatHalfFloat:o,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:u,downloadTextureFormat:l,downloadUnpackNumChannels:i,defaultNumChannels:p,textureTypeHalfFloat:c,textureTypeFloat:m}}function q(r,e){let t=e();return $().getBool("DEBUG")&&HW(r),t}function HW(r){let e=r.getError();if(e!==r.NO_ERROR)throw new Error("WebGL Error: "+jW(r,e))}var qW=596e-10,KW=65504;function EN(r){return!!($().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||qW<Math.abs(r)&&Math.abs(r)<KW)}function jW(r,e){switch(e){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${e}`}}function yl(r,e){return vn(r,()=>r.getExtension(e),'Extension "'+e+'" not supported on this browser.')}function $N(r,e){let t=vn(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(q(r,()=>r.shaderSource(t,e)),q(r,()=>r.compileShader(t)),r.getShaderParameter(t,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(t)),new Error("Failed to compile vertex shader.");return t}function AN(r,e){let t=vn(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(q(r,()=>r.shaderSource(t,e)),q(r,()=>r.compileShader(t)),$().get("ENGINE_COMPILE_ONLY"))return t;if(r.getShaderParameter(t,r.COMPILE_STATUS)===!1)throw lb(e,r.getShaderInfoLog(t)),new Error("Failed to compile fragment shader.");return t}var XW=/ERROR: [0-9]+:([0-9]+):/g;function lb(r,e){let t=XW.exec(e);if(t==null){console.log(`Couldn't parse line number in error: ${e}`),console.log(r);return}let n=+t[1],o=r.split(`
`),s=o.length.toString().length+2,a=o.map((c,m)=>b.rightPad((m+1).toString(),s)+c),u=0;for(let c=0;c<a.length;c++)u=Math.max(a[c].length,u);let l=a.slice(0,n-1),i=a.slice(n-1,n),p=a.slice(n);console.log(l.join(`
`)),console.log(e.split(`
`)[0]),console.log(`%c ${b.rightPad(i[0],u)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(p.join(`
`))}function RN(r){return vn(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function DN(r,e){if(q(r,()=>r.linkProgram(e)),!$().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(e,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(e)),new Error("Failed to link vertex and fragment shaders.")}function Um(r,e){if(q(r,()=>r.validateProgram(e)),r.getProgramParameter(e,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(e)),new Error("Shader program validation failed.")}function FN(r,e){let t=vn(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return q(r,()=>r.bindBuffer(r.ARRAY_BUFFER,t)),q(r,()=>r.bufferData(r.ARRAY_BUFFER,e,r.STATIC_DRAW)),t}function ON(r,e){let t=vn(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return q(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t)),q(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,e,r.STATIC_DRAW)),t}function PN(r){return vn(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function MN(r,e){let t=$().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||e<=0){let n=`[${r}x${e}]`;throw new Error("Requested texture size "+n+" is invalid.")}if(r>t||e>t){let n=`[${r}x${e}]`,o=`[${t}x${t}]`;throw new Error("Requested texture size "+n+" greater than WebGL maximum on this browser / GPU "+o+".")}}function LN(r){return vn(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function pb(r,e,t,n,o,s,a){let u=r.getAttribLocation(e,t);return u===-1?!1:(q(r,()=>r.bindBuffer(r.ARRAY_BUFFER,n)),q(r,()=>r.vertexAttribPointer(u,o,r.FLOAT,!1,s,a)),q(r,()=>r.enableVertexAttribArray(u)),!0)}function YW(r,e,t){ZW(r,t),q(r,()=>r.activeTexture(r.TEXTURE0+t)),q(r,()=>r.bindTexture(r.TEXTURE_2D,e))}function BN(r,e,t){return vn(r,()=>r.getUniformLocation(e,t),'uniform "'+t+'" not present in program.')}function VN(r,e,t){return r.getUniformLocation(e,t)}function UN(r,e,t,n){q(r,()=>YW(r,e,n)),q(r,()=>r.uniform1i(t,n))}function Wm(r,e,t){q(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),q(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0))}function cb(r,e){q(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),q(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function bl(r){let e=r.checkFramebufferStatus(r.FRAMEBUFFER);if(e!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+QW(r,e))}function QW(r,e){switch(e){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${e}`}}function vn(r,e,t){let n=q(r,()=>e());if(n==null)throw new Error(t);return n}function ZW(r,e){let t=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,n=e+r.TEXTURE0;if(n<r.TEXTURE0||n>t){let o=`[gl.TEXTURE0, gl.TEXTURE${t}]`;throw new Error(`textureUnit must be in ${o}.`)}}function wo(r,e=2){return b.sizeFromShape(r.slice(0,r.length-e))}function vo(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function wl(r){let e=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(e=[wo(r),...vo(r)]),e}function WN(r,e=!1){let t=$().getNumber("WEBGL_MAX_TEXTURE_SIZE"),n=$().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");n===1/0&&$().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(n=t/2),e&&(t=t*2,n=n*2,r=r.map((u,l)=>l>=r.length-2?b.nearestLargerEven(r[l]):r[l]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=b.squeezeShape(r).newShape);let o=b.sizeFromShape(r),s=null;r.length<=1&&o<=t?s=[1,o]:r.length===2&&r[0]<=t&&r[1]<=t?s=r:r.length===3&&r[0]*r[1]<=t&&r[2]<=t?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=t&&r[1]*r[2]<=t?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=t&&r[3]<=t?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=t&&r[1]*r[2]*r[3]<=t&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>n&&Math.min(...s)<=(e?2:1)&&Math.min(...s)>0;if(s==null||a)if(e){let u=wo(r),l=2,i=2;r.length&&([l,i]=vo(r)),o=u*(l/2)*(i/2),s=b.sizeToSquarishShape(o).map(p=>p*2)}else s=b.sizeToSquarishShape(o);return s}function Vm(r){return r%2===0}function Qs(r,e){if(r=r.slice(-2),e=e.slice(-2),b.arraysEqual(r,e)||!r.length||!e.length||r[0]===0||r[1]===0||e[0]===0||e[1]===0)return!0;if(r.length!==e.length){let t=r[r.length-1],n=e[e.length-1];if(t===n||Vm(t)&&Vm(n)&&(r[0]===1||e[0]===1))return!0}return r[1]===e[1]&&Vm(r[0])&&Vm(e[0])}var ab,ib;function GN(r){if(ab==null){let e=or(r);ab=e.getParameter(e.MAX_TEXTURE_SIZE)}return ab}function zN(r){if(ib==null){let e=or(r);ib=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,ib)}function HN(r){if(r===0)return 0;let e,t=or(r);return gr(t,"EXT_disjoint_timer_query_webgl2")&&r===2?e=2:gr(t,"EXT_disjoint_timer_query")?e=1:e=0,e}function gr(r,e){return r.getExtension(e)!=null}function mb(r){try{if(or(r)!=null)return!0}catch(e){return console.log("Error when getting WebGL context: ",e),!1}return!1}function qN(r){if(r===0)return!1;let e=or(r);if(r===1){if(!gr(e,"OES_texture_float"))return!1}else if(!gr(e,"EXT_color_buffer_float"))return!1;return ub(e)}function KN(r){if(r===0)return!1;let e=or(r);if(r===1){if(!gr(e,"OES_texture_float")||!gr(e,"WEBGL_color_buffer_float"))return!1}else{if(gr(e,"EXT_color_buffer_float"))return ub(e);let n="EXT_color_buffer_half_float";if(gr(e,n)){let o=e.getExtension(n);return JW(e,o)}return!1}return ub(e)}function ub(r){let e=xl(r),t=r.createTexture();r.bindTexture(r.TEXTURE_2D,t),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatFloat,1,1,0,e.textureFormatFloat,e.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(t),r.deleteFramebuffer(s),a}function JW(r,e){let t=xl(r,e),n=r.createTexture();r.bindTexture(r.TEXTURE_2D,n),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatHalfFloat,1,1,0,t.textureFormatFloat,t.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,n,0);let u=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(n),r.deleteFramebuffer(a),u}function jN(r){return r!==2?!1:or(r).fenceSync!=null}function Zr(r,e){Array.isArray(r)||(r=[r]),r.forEach(t=>{t!=null&&b.assert(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the WebGL backend.`)})}var J=$();J.registerFlag("HAS_WEBGL",()=>J.getNumber("WEBGL_VERSION")>0);J.registerFlag("WEBGL_VERSION",()=>mb(2)?2:mb(1)?1:0);J.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);J.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>J.get("WEBGL_VERSION")===2);J.registerFlag("WEBGL_CPU_FORWARD",()=>!0);J.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);J.registerFlag("WEBGL_PACK",()=>J.getBool("HAS_WEBGL"));J.registerFlag("WEBGL_PACK_NORMALIZATION",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_CLIP",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_REDUCE",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_LAZILY_UNPACK",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_CONV_IM2COL",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>J.getBool("WEBGL_PACK"));J.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>GN(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>zN(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=J.getNumber("WEBGL_VERSION");return r===0?0:HN(r)});J.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>J.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!no.isMobile());J.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>qN(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>J.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:J.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));J.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>KN(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_FENCE_API_ENABLED",()=>jN(J.getNumber("WEBGL_VERSION")));J.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>J.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);J.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});J.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>no.isMobile()?1:-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});J.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);J.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);J.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);J.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);J.registerFlag("WEBGL_EXP_CONV",()=>!1);J.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>J.getBool("IS_TEST"));J.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);J.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);J.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);J.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function Ve(){let r,e,t,n,o,s,a,u,l,i;return $().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",e="in",t="out",n="in",o="texture",s="outputColor",a="out vec4 outputColor;",u=$().getBool("WEBGL2_ISNAN_CUSTOM")?`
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
    `),{version:r,attribute:e,varyingVs:t,varyingFs:n,texture2D:o,output:s,defineOutput:a,defineSpecialNaN:u,defineSpecialInf:l,defineRound:i}}function Or(r,e,t="index"){let n=b.computeStrides(e);return n.map((o,s)=>{let a=`int ${r[s]} = ${t} / ${o}`,u=s===n.length-1?`int ${r[s+1]} = ${t} - ${r[s]} * ${o}`:`index -= ${r[s]} * ${o}`;return`${a}; ${u};`}).join("")}function Zs(r,e,t="index"){let n=b.computeStrides(e);return n.map((o,s)=>{let a=`int ${r[s]} = ${t} / outShapeStrides[${s}]`,u=s===n.length-1?`int ${r[s+1]} = ${t} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${u};`}).join("")}function eG(r,e){let t=r.length,n=r.map(s=>`${e}[${s}]`),o=new Array(t-1);o[t-2]=n[t-1];for(let s=t-3;s>=0;--s)o[s]=`(${o[s+1]} * ${n[s+1]})`;return o}function XN(r,e,t="index"){let n=r.map((s,a)=>a),o=eG(n,e);return o.map((s,a)=>{let u=`int ${r[a]} = ${t} / ${o[a]}`,l=a===o.length-1?`int ${r[a+1]} = ${t} - ${r[a]} * ${o[a]}`:`index -= ${r[a]} * ${o[a]}`;return`${u}; ${l};`}).join("")}function Yi(r){let e=b.computeStrides(r).map(t=>t.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${e[0]} + coords.y * ${e[1]} + coords.z;
  }
`}function Qi(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var zm=`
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
`;var{getBroadcastDims:YN}=N;function QN(r,e,t){let n=[];if(r.forEach(f=>{let d=b.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?n.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(n.push(`uniform sampler2D ${f.name};`),n.push(`uniform int offset${f.name};`)),t.enableShapeUniforms){let{uniformShape:g}=Hm(t.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(g.length){case 1:n.push(`uniform int ${f.name}Shape;`);break;case 2:n.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:n.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:n.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}n.push(`uniform ivec2 ${f.name}TexShape;`)}}),t.enableShapeUniforms){switch(e.logicalShape.length){case 1:n.push("uniform int outShape;");break;case 2:n.push("uniform ivec2 outShape;"),n.push("uniform int outShapeStrides;");break;case 3:n.push("uniform ivec3 outShape;"),n.push("uniform ivec2 outShapeStrides;");break;case 4:n.push("uniform ivec4 outShape;"),n.push("uniform ivec3 outShapeStrides;");break;default:break}n.push("uniform ivec2 outTexShape;")}t.customUniforms&&t.customUniforms.forEach(f=>{n.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let o=n.join(`
`),s=r.map(f=>tG(f,e,t.packedInputs,t.enableShapeUniforms)).join(`
`),a=e.texShape,u=Ve(),l=oG(u),i,p,c=iG(u);return e.isPacked?(i=rG(e.logicalShape,a,t.enableShapeUniforms),p=aG(u)):(i=nG(e.logicalShape,a,t.enableShapeUniforms),p=sG(u)),t.packedInputs&&(c+=cG),[c,l,p,o,i,s,t.userCode].join(`
`)}function Ji(r,e=!1){let t=r.shapeInfo.logicalShape;switch(t.length){case 0:return IG(r,e);case 1:return NG(r,e);case 2:return _G(r,e);case 3:return EG(r,e);case 4:return AG(r,e);case 5:return RG(r);case 6:return DG(r);default:throw new Error(`${t.length}-D input sampling is not yet supported`)}}function ZN(r,e){switch(r.shapeInfo.logicalShape.length){case 0:return SG(r);case 1:return CG(r,e);case 2:return TG(r,e);case 3:return kG(r,e);default:return $G(r,e)}}function tG(r,e,t=!1,n){let o="";t?o+=ZN(r,n):o+=Ji(r,n);let s=r.shapeInfo.logicalShape,a=e.logicalShape;return s.length<=a.length&&(t?o+=FG(r,e):o+=OG(r,e)),o}function rG(r,e,t){switch(r.length){case 0:return JN();case 1:return mG(r,e,t);case 2:return wG(r,e,t);case 3:return dG(r,e,t);default:return gG(r,e,t)}}function nG(r,e,t){switch(r.length){case 0:return JN();case 1:return fG(r,e,t);case 2:return vG(r,e,t);case 3:return hG(r,e,t);case 4:return xG(r,e,t);case 5:return yG(r,e);case 6:return bG(r,e);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function oG(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function sG(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function aG(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function iG(r){return`${r.version}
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

    ${uG}
    ${lG}
    ${pG}
  `}var uG=`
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
`,lG=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,pG=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,cG=`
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
`;function JN(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function mG(r,e,t){let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];return n[0]===1?t?`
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
  `}function fG(r,e,t){return e[0]===1?t?`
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
  `}function dG(r,e,t){if(t)return`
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
  `}function hG(r,e,t){if(t)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${Zs(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let n=Or(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${n}
      return ivec3(r, c, d);
    }
  `}function gG(r,e,t){if(t)return`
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
  `}function xG(r,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${Zs(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let n=Or(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${n}
      return ivec4(r, c, d, d2);
    }
  `}function yG(r,e){let t=Or(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${e[0]},
                             ${e[1]}));

      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function bG(r,e){let t=Or(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function wG(r,e,t){let n=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];if(b.arraysEqual(r,e))return t?`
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
  `}function vG(r,e,t){return b.arraysEqual(r,e)?t?`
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
  `}function Js(r){return`offset${r}`}function SG(r){let e=r.name,t="get"+e.charAt(0).toUpperCase()+e.slice(1),n=Ve();return`
    vec4 ${t}() {
      return ${n.texture2D}(${e}, halfCR);
    }
  `}function IG(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1);if(r.shapeInfo.isUniform)return`float ${n}() {return ${t};}`;let[o,s]=r.shapeInfo.texShape;if(o===1&&s===1)return`
      float ${n}() {
        return sampleTexture(${t}, halfCR);
      }
    `;let a=Js(t);if(e)return`
    float ${n}() {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], ${a});
      return sampleTexture(${t}, uv);
    }
  `;let[u,l]=r.shapeInfo.texShape;return`
    float ${n}() {
      vec2 uv = uvFromFlat(${u}, ${l}, ${a});
      return sampleTexture(${t}, uv);
    }
  `}function CG(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=r.shapeInfo.texShape,s=Ve();if(e)return`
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
  `}function NG(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1);if(r.shapeInfo.isUniform)return`
      float ${n}(int index) {
        ${eu(r)}
      }
    `;let o=r.shapeInfo.texShape,s=o[0],a=o[1];if(a===1&&s===1)return`
      float ${n}(int index) {
        return sampleTexture(${t}, halfCR);
      }
    `;let u=Js(t);return a===1?e?`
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
  `}function TG(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape,a=s[0],u=s[1],l=Ve();if(s!=null&&b.arraysEqual(t,s))return e?`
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
  `;let i=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],p=Math.ceil(t[1]/2);return`
    vec4 ${o}(int row, int col) {
      vec2 uv = packedUVfrom2D(${p}, ${i[0]}, ${i[1]}, row, col);
      return ${l.texture2D}(${n}, uv);
    }
  `}function _G(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape;if(s!=null&&b.arraysEqual(t,s)){if(e)return`
      float ${o}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${n}TexShape[1], ${n}TexShape[0]);
        return sampleTexture(${n}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${o}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${n}, uv);
    }
  `}let{newShape:a,keptDims:u}=b.squeezeShape(t),l=a;if(l.length<t.length){let m=tu(r,l),f=["row","col"];return`
      ${Ji(m,e)}
      float ${o}(int row, int col) {
        return ${o}(${ru(f,u)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${t[1]}, 1)));
        ${eu(r)}
      }
    `;let i=s[0],p=s[1],c=Js(n);return p===1?e?`
      float ${o}(int row, int col) {
        float index = dot(vec3(row, col, ${c}), vec3(${n}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${n}TexShape[0]));
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col) {
      float index = dot(vec3(row, col, ${c}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${i}.0);
      return sampleTexture(${n}, uv);
    }
  `:i===1?e?`
      float ${o}(int row, int col) {
        float index = dot(vec3(row, col, ${c}), vec3(${n}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${n}TexShape[1]), 0.5);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${o}(int row, int col) {
      float index = dot(vec3(row, col, ${c}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${p}.0, 0.5);
      return sampleTexture(${n}, uv);
    }
  `:e?`
      float ${o}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${n}Shape[1] + col + ${c};
        vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index);
        return sampleTexture(${n}, uv);
      }
    `:`
  float ${o}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${t[1]} + col + ${c};
    vec2 uv = uvFromFlat(${i}, ${p}, index);
    return sampleTexture(${n}, uv);
  }
`}function kG(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(t[0]===1){let m=t.slice(1),f=[1,2],d=tu(r,m),g=["b","row","col"];return`
        ${ZN(d,e)}
        vec4 ${o}(int b, int row, int col) {
          return ${o}(${ru(g,f)});
        }
      `}let u=Ve();if(e)return`
    vec4 ${o}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${n}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${n}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${u.texture2D}(${n}, uv);
    }
  `;let l=a[0],i=a[1],p=Math.ceil(t[2]/2),c=p*Math.ceil(t[1]/2);return`
    vec4 ${o}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${l}, ${i}, ${c}, ${p}, b, row, col);
      return ${u.texture2D}(${n}, uv);
    }
  `}function EG(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=t[1]*t[2],a=t[2],{newShape:u,keptDims:l}=b.squeezeShape(t),i=u;if(i.length<t.length){let g=tu(r,i),h=["row","col","depth"];return`
        ${Ji(g,e)}
        float ${o}(int row, int col, int depth) {
          return ${o}(${ru(h,l)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${eu(r)}
      }
    `;let p=r.shapeInfo.texShape,c=p[0],m=p[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return e?`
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
                     vec2(${m}.0, ${c}.0);
          return sampleTexture(${n}, uv);
        }
      `;if(m===a&&f==null)return e?`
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
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${c}.0);
      return sampleTexture(${n}, uv);
    }
  `;let d=Js(n);return e?`
    float ${o}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${n}Shape[1] * ${n}Shape[2];
      int stride1 = ${n}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index);
      return sampleTexture(${n}, uv);
    }
    `:`
      float ${o}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${d};
        vec2 uv = uvFromFlat(${c}, ${m}, index);
        return sampleTexture(${n}, uv);
      }
  `}function $G(r,e){let t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=Ve();if(e)return`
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
  `;let s=r.shapeInfo.logicalShape,a=s.length,u=r.shapeInfo.texShape,l=[Math.ceil(u[0]/2),Math.ceil(u[1]/2)],i=l[0],p=l[1],c=Math.ceil(s[a-1]/2),m=c*Math.ceil(s[a-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${c} + (col / 2)`;for(let g=2;g<a-1;g++)f=`int b${g}, `+f,m*=s[a-g-1],d=`b${g} * ${m} + `+d;return`
    vec4 ${n}(${f}) {
      int index = ${d};
      int texR = index / ${p};
      int texC = index - texR * ${p};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${p}, ${i});
      return ${o.texture2D}(${t}, uv);
    }
  `}function AG(r,e){let t=r.shapeInfo.logicalShape,n=r.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1),s=t[3],a=t[2]*s,u=t[1]*a,{newShape:l,keptDims:i}=b.squeezeShape(t);if(l.length<t.length){let v=tu(r,l),I=["row","col","depth","depth2"];return`
      ${Ji(v,e)}
      float ${o}(int row, int col, int depth, int depth2) {
        return ${o}(${ru(I,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${u}, ${a}, ${s}, 1)));
        ${eu(r)}
      }
    `;let p=r.shapeInfo.flatOffset,c=r.shapeInfo.texShape,m=c[0],f=c[1],d=`int stride2 = ${n}Shape[3];`,g=`int stride1 = ${n}Shape[2] * stride2;`,h=`int stride0 = ${n}Shape[1] * stride1;`;if(f===u&&p==null)return e?`
      float ${o}(int row, int col, int depth, int depth2) {
        ${d}
        ${g}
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
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${n}, uv);
      }
    `;if(f===s&&p==null)return e?`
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
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${n}, uv);
      }
    `;let x=Js(n);return e?`
    float ${o}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${g}
      ${h}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index + ${x});
      return sampleTexture(${n}, uv);
    }
  `:`
    float ${o}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${n}, uv);
    }
  `}function RG(r){let e=r.shapeInfo.logicalShape,t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),o=e[4],s=e[3]*o,a=e[2]*s,u=e[1]*a,{newShape:l,keptDims:i}=b.squeezeShape(e);if(l.length<e.length){let g=tu(r,l),h=["row","col","depth","depth2","depth3"];return`
      ${Ji(g)}
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        return ${n}(${ru(h,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${a}, ${s}, ${o})) +
          depth3;
        ${eu(r)}
      }
    `;let p=r.shapeInfo.flatOffset,c=r.shapeInfo.texShape,m=c[0],f=c[1];if(f===u&&p==null)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${o}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(f===o&&p==null)return`
      float ${n}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]},
               ${e[2]*e[3]}, ${e[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${t}, uv);
      }
    `;let d=Js(t);return`
    float ${n}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${a} + depth * ${s} +
          depth2 * ${o} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${t}, uv);
    }
  `}function DG(r){let e=r.shapeInfo.logicalShape,t=r.name,n="get"+t.charAt(0).toUpperCase()+t.slice(1),{newShape:o,keptDims:s}=b.squeezeShape(e);if(o.length<e.length){let h=tu(r,o),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${Ji(h)}
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${n}(${ru(x,s)});
      }
    `}let a=e[5],u=e[4]*a,l=e[3]*u,i=e[2]*l,p=e[1]*i;if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${p}, ${i}, ${l}, ${u})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${eu(r)}
      }
    `;let c=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1];if(d===p&&c==null)return`
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${i}, ${l}, ${u}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(d===a&&c==null)return`
      float ${n}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]*e[4]},
               ${e[2]*e[3]*e[4]},
               ${e[3]*e[4]},
               ${e[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${t}, uv);
      }
    `;let g=Js(t);return`
    float ${n}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${p} + col * ${i} + depth * ${l} +
          depth2 * ${u} + depth3 * ${a} + depth4 + ${g};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${t}, uv);
    }
  `}function eu(r){let e=r.name,t=b.sizeFromShape(r.shapeInfo.logicalShape);return t<2?`return ${e};`:`
    for (int i = 0; i < ${t}; i++) {
      if (i == index) {
        return ${e}[i];
      }
    }
  `}function FG(r,e){let t=r.name,n=t.charAt(0).toUpperCase()+t.slice(1),o="get"+n+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=e.logicalShape.length,u=YN(r.shapeInfo.logicalShape,e.logicalShape),l=ae(a),i=a-s,p,c=["x","y","z","w","u","v"];s===0?p="":a<2&&u.length>=1?p="coords = 0;":p=u.map(v=>`coords.${c[v+i]} = 0;`).join(`
`);let m="";a<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((v,I)=>`coords.${c[I+i]}`).join(", ");let f="return outputValue;",g=b.sizeFromShape(r.shapeInfo.logicalShape)===1,x=b.sizeFromShape(e.logicalShape)===1;if(s===1&&!g&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(g&&!x)a===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(u.length){let v=s-2,I=s-1;u.indexOf(v)>-1&&u.indexOf(I)>-1?f="return vec4(outputValue.x);":u.indexOf(v)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":u.indexOf(I)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${o}() {
      ${l} coords = getOutputCoords();
      ${p}
      vec4 outputValue = get${n}(${m});
      ${f}
    }
  `}function OG(r,e){let t=r.name,n=t.charAt(0).toUpperCase()+t.slice(1),o="get"+n+"AtOutCoords",s=e.texShape,a=r.shapeInfo.texShape,u=r.shapeInfo.logicalShape.length,l=e.logicalShape.length;if(!r.shapeInfo.isUniform&&u===l&&r.shapeInfo.flatOffset==null&&b.arraysEqual(a,s))return`
      float ${o}() {
        return sampleTexture(${t}, resultUV);
      }
    `;let i=ae(l),p=YN(r.shapeInfo.logicalShape,e.logicalShape),c=l-u,m,f=["x","y","z","w","u","v"];u===0?m="":l<2&&p.length>=1?m="coords = 0;":m=p.map(g=>`coords.${f[g+c]} = 0;`).join(`
`);let d="";return l<2&&u>0?d="coords":d=r.shapeInfo.logicalShape.map((g,h)=>`coords.${f[h+c]}`).join(", "),`
    float ${o}() {
      ${i} coords = getOutputCoords();
      ${m}
      return get${n}(${d});
    }
  `}function ae(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function Hm(r,e,t){let{newShape:n,keptDims:o}=b.squeezeShape(e),s=e.length,a=r&&s===3&&e[0]===1,u=a?e.slice(1):n,l=!r&&s>1&&!b.arraysEqual(e,t)&&n.length<s||a;return{useSqueezeShape:l,uniformShape:l?u:e,keptDims:o}}function tu(r,e){let t=JSON.parse(JSON.stringify(r));return t.shapeInfo.logicalShape=e,t}function ru(r,e){return e.map(t=>r[t]).join(", ")}function tT(r,e,t,n){let o=t.map((p,c)=>{let m={logicalShape:p.shape,texShape:p.isUniform?null:p.texData.texShape,isUniform:p.isUniform,isPacked:p.isUniform?!1:p.texData.isPacked,flatOffset:null};return p.texData!=null&&p.texData.slice!=null&&p.texData.slice.flatOffset>0&&(m.flatOffset=p.texData.slice.flatOffset),{name:e.variableNames[c],shapeInfo:m}}),s=o.map(p=>p.shapeInfo),a={logicalShape:n.shape,texShape:n.texData.texShape,isUniform:!1,isPacked:n.texData.isPacked,flatOffset:null},u=QN(o,a,e),l=AN(r.gl,u),i=r.createProgram(l);return $().get("ENGINE_COMPILE_ONLY")?{program:e,fragmentShader:l,source:u,webGLProgram:i,inShapeInfos:s,outShapeInfo:a,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(r.buildVao(i),Object.assign({program:e,fragmentShader:l,source:u,webGLProgram:i,inShapeInfos:s,outShapeInfo:a},fb(r,e,i)))}function fb(r,e,t){let n=[],o=[],s,a,u,l=null,i=null;i=r.getUniformLocation(t,"NAN",!1),$().getNumber("WEBGL_VERSION")===1&&(l=r.getUniformLocation(t,"INFINITY",!1));let p=!1;for(let c of e.variableNames){let m={name:c,uniform:r.getUniformLocation(t,c,p),offset:r.getUniformLocation(t,`offset${c}`,p)};e.enableShapeUniforms&&(m.shape=r.getUniformLocation(t,`${c}Shape`,p),m.texShape=r.getUniformLocation(t,`${c}TexShape`,p)),n.push(m)}if(e.enableShapeUniforms&&(s=r.getUniformLocation(t,"outShape",p),u=r.getUniformLocation(t,"outShapeStrides",p),a=r.getUniformLocation(t,"outTexShape",p)),e.customUniforms)for(let c of e.customUniforms)o.push(r.getUniformLocation(t,c.name,p));return{variablesLocations:n,customUniformLocations:o,infLoc:l,nanLoc:i,outShapeLocation:s,outShapeStridesLocation:u,outTexShapeLocation:a}}function eT(r,e){if(r.length!==e.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${e.length} inputs`);r.forEach((t,n)=>{let o=t.logicalShape,s=e[n],a=s.shape;if(!b.arraysEqual(o,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${o} and ${a} must match`);if(t.isUniform&&s.isUniform)return;let u=t.texShape,l=s.isUniform?null:s.texData.texShape;if(!b.arraysEqual(u,l))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${u} and ${l} must match`)})}function rT(r,e,t,n,o){e.program.enableShapeUniforms||(eT(e.inShapeInfos,t),eT([e.outShapeInfo],[n]));let s=n.texData.texture,a=n.texData.texShape;n.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(e.webGLProgram),r.bindVertexArray(e.webGLProgram.vao),$().getNumber("WEBGL_VERSION")===1&&e.infLoc!==null&&r.gl.uniform1f(e.infLoc,1/0),e.nanLoc!==null&&r.gl.uniform1f(e.nanLoc,NaN);for(let l=0;l<t.length;++l){let i=t[l],{uniform:p,offset:c,shape:m,texShape:f}=e.variablesLocations[l];if(m){let{uniformShape:d}=Hm(e.program.packedInputs,i.shape,i.texData.texShape);switch(d.length){case 1:r.gl.uniform1iv(m,new Int32Array(d));break;case 2:r.gl.uniform2iv(m,new Int32Array(d));break;case 3:r.gl.uniform3iv(m,new Int32Array(d));break;case 4:r.gl.uniform4iv(m,new Int32Array(d));break;default:break}}if(f&&r.gl.uniform2i(f,i.texData.texShape[0],i.texData.texShape[1]),p!=null){if(i.isUniform){if(b.sizeFromShape(i.shape)<2)r.gl.uniform1f(p,i.uniformValues[0]);else{let d=i.uniformValues;d instanceof Float32Array||(d=new Float32Array(d)),r.gl.uniform1fv(p,d)}continue}i.texData.slice!=null&&c!=null&&r.gl.uniform1i(c,i.texData.slice.flatOffset),r.setInputMatrixTexture(i.texData.texture.texture,p,l)}}let u=e.outShapeLocation;if(u)switch(n.shape.length){case 1:r.gl.uniform1iv(u,new Int32Array(n.shape));break;case 2:r.gl.uniform2iv(u,new Int32Array(n.shape));break;case 3:r.gl.uniform3iv(u,new Int32Array(n.shape));break;case 4:r.gl.uniform4iv(u,new Int32Array(n.shape));break;default:break}if(e.outShapeStridesLocation){let l=b.computeStrides(n.shape);switch(n.shape.length){case 2:r.gl.uniform1iv(e.outShapeStridesLocation,new Int32Array(l));break;case 3:r.gl.uniform2iv(e.outShapeStridesLocation,new Int32Array(l));break;case 4:r.gl.uniform3iv(e.outShapeStridesLocation,new Int32Array(l));break;default:break}}if(e.outTexShapeLocation&&r.gl.uniform2i(e.outTexShapeLocation,n.texData.texShape[0],n.texData.texShape[1]),e.program.customUniforms&&o)for(let l=0;l<e.program.customUniforms.length;++l){let i=e.program.customUniforms[l],p=e.customUniformLocations[l],c=o[l];if(i.type==="float")r.gl.uniform1fv(p,c);else if(i.type==="vec2")r.gl.uniform2fv(p,c);else if(i.type==="vec3")r.gl.uniform3fv(p,c);else if(i.type==="vec4")r.gl.uniform4fv(p,c);else if(i.type==="int")r.gl.uniform1iv(p,c);else if(i.type==="ivec2")r.gl.uniform2iv(p,c);else if(i.type==="ivec3")r.gl.uniform3iv(p,c);else if(i.type==="ivec4")r.gl.uniform4iv(p,c);else throw Error(`uniform type ${i.type} is not supported yet.`)}r.executeProgram()}function nT(r,e,t){let n="";e.concat(t).forEach(a=>{let u=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let l=a.texData.texShape,{useSqueezeShape:i,uniformShape:p,keptDims:c}=Hm(r.packedInputs,a.shape,l),m="",f="",d="";if(p.length===1&&r.packedInputs){let k=[Math.ceil(l[0]/2),Math.ceil(l[1]/2)];m=`${k[0]>1}_${k[1]>1}`}else if(p.length===2&&!r.packedInputs)f=`${p[0]>1}_${p[1]>1}`;else if(p.length>2&&!r.packedInputs){let k=b.computeStrides(p);d=`${k[0]===l[1]}_${k[k.length-1]===l[1]}`}let g=a.shape.length,h=p.length===2&&b.arraysEqual(a.shape,l),x=b.sizeFromShape(a.shape)===1,v=N.getBroadcastDims(a.shape,t.shape),I=!r.packedInputs&&g===t.shape.length&&b.arraysEqual(l,t.texData.texShape),T=r.packedInputs||p.length>2?"":`${l[0]>1}_${l[1]>1}`;n+=`${g}_${I}_${i?c:""}_${p.length}_${x}_${v}_${h}_${m}_${f}_${d}_${T}_${u}`}else{let l=a.isUniform?"uniform":a.texData.texShape;n+=`${a.shape}_${l}_${u}`}});let o=r.userCode,s=r.constructor.name;return s+="_"+n+"_"+o+`${$().getNumber("WEBGL_VERSION")}`,s}function ke(r){return $().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var qm=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=bo.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=Ve();this.outputShape=e,this.enableShapeUniforms=ke(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Zs(["r","c","d"],e):Or(["r","c","d"],e)}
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
    `}};var Km=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=bo.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=Ve();this.outputShape=e,this.enableShapeUniforms=ke(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Zs(["r","c","d"],e):Or(["r","c","d"],e)}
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
    `}};var jm=class{constructor(e){this.variableNames=["A"],this.outTexUsage=St.DOWNLOAD;let t=Ve();this.outputShape=e,this.userCode=`
      ${zm}

      void main() {
        float x = getAAtOutCoords();
        ${t.output} = encode_float(x);
      }
    `}};var Xm=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=St.DOWNLOAD;let t=Ve();this.outputShape=e,this.userCode=`
      ${zm}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${t.output} = encode_float(x);
      }
    `}};var LG={R:0,G:1,B:2,A:3},vl=class{constructor(e,t=!1,n="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=Ve();this.outputShape=e,this.enableShapeUniforms=ke(this.outputShape.length);let s="result";t&&(s="floor(result * 255. + 0.5)");let a="";for(let u=0;u<n.length;u++){let l=n[u];a+=`
          if(offset == ${u}) {
            result = values[${LG[l]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?Qi():Yi(e)}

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
    `}};var Ym=class{constructor(e,t=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=Ve();this.outputShape=e,this.enableShapeUniforms=ke(this.outputShape.length);let o="",s="result";t&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let u=0;u<=1;u++){let l=a*2+u;o+=`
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
        ${this.enableShapeUniforms?Qi():Yi(e)}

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
    `}};function oT(r){let e=Ve(),t=`${e.version}
    precision highp float;
    ${e.attribute} vec3 clipSpacePos;
    ${e.attribute} vec2 uv;
    ${e.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return $N(r,t)}function sT(r){let e=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return FN(r,e)}function aT(r){let e=new Uint16Array([0,1,2,2,1,3]);return ON(r,e)}function Sl(r,e,t,n,o,s){MN(e,t);let a=PN(r),u=r.TEXTURE_2D;return q(r,()=>r.bindTexture(u,a)),q(r,()=>r.texParameteri(u,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),q(r,()=>r.texParameteri(u,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),q(r,()=>r.texParameteri(u,r.TEXTURE_MIN_FILTER,r.NEAREST)),q(r,()=>r.texParameteri(u,r.TEXTURE_MAG_FILTER,r.NEAREST)),$().getNumber("WEBGL_VERSION")===1?q(r,()=>r.texImage2D(u,0,n,e,t,0,o,s,null)):q(r,()=>r.texStorage2D(u,1,n,e,t)),q(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[t,e]}}function db(r){return r.internalFormatFloat}function iT(r,e,t,n){let[o,s]=Ys(e,t);return Sl(r,o,s,db(n),n.textureFormatFloat,r.FLOAT)}function hb(r){return r.internalFormatHalfFloat}function uT(r,e,t,n){let[o,s]=Ys(e,t);return Sl(r,o,s,hb(n),n.textureFormatFloat,n.textureTypeHalfFloat)}function gb(r){return r.downloadTextureFormat}function lT(r,e,t,n){let[o,s]=Ys(e,t);return Sl(r,o,s,gb(n),r.RGBA,r.UNSIGNED_BYTE)}function xb(r){return r.internalFormatPackedFloat}function pT(r,e,t,n){let[o,s]=Qr(e,t);return Sl(r,o,s,xb(n),r.RGBA,r.FLOAT)}function yb(r){return r.internalFormatPackedHalfFloat}function cT(r,e,t,n){let[o,s]=Qr(e,t);return Sl(r,o,s,yb(n),r.RGBA,n.textureTypeHalfFloat)}function mT(r,e,t){return q(r,()=>r.bindBuffer(r.ARRAY_BUFFER,t)),pb(r,e,"clipSpacePos",t,3,20,0)&&pb(r,e,"uv",t,2,20,12)}function fT(r,e,t,n,o,s){q(r,()=>r.bindTexture(r.TEXTURE_2D,e));let a,u,l;o instanceof Uint8Array?(a=new Uint8Array(t*n*4),u=r.UNSIGNED_BYTE,l=r.RGBA):(a=new Float32Array(t*n*4),u=r.FLOAT,l=s.internalFormatPackedFloat),a.set(o),$().getNumber("WEBGL_VERSION")===2?q(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,t,n,r.RGBA,u,a)):q(r,()=>r.texImage2D(r.TEXTURE_2D,0,l,t,n,0,r.RGBA,u,a)),q(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function dT(r,e,t){q(r,()=>r.bindTexture(r.TEXTURE_2D,e)),t.data instanceof Uint8Array?$().getNumber("WEBGL_VERSION")===2?q(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,t.width,t.height,r.RGBA,r.UNSIGNED_BYTE,t.data)):q(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,t.width,t.height,0,r.RGBA,r.UNSIGNED_BYTE,t.data)):$().getNumber("WEBGL_VERSION")===2?q(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,t)):q(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t)),q(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function hT(r,e,t,n){let o=r.createBuffer();q(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,o));let u=4*4*e*t;return q(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,u,r.STREAM_READ)),q(r,()=>r.readPixels(0,0,t,e,r.RGBA,r.FLOAT,0)),q(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),o}function gT(r,e,t){let n=r,o=new Float32Array(t);return n.bindBuffer(n.PIXEL_PACK_BUFFER,e),n.getBufferSubData(n.PIXEL_PACK_BUFFER,0,o),n.bindBuffer(n.PIXEL_PACK_BUFFER,null),o}function xT(r,e,t,n){let[o,s]=Ys(e,t),a=4,u=new Uint8Array(_N(e*t,a));return q(r,()=>r.readPixels(0,0,o,s,n.downloadTextureFormat,r.UNSIGNED_BYTE,u)),new Float32Array(u.buffer)}function yT(r,e,t,n,o,s,a,u){let l=r,i=new Float32Array(kN(s,a));return l.bindBuffer(l.PIXEL_PACK_BUFFER,e),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,i),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),i}function bT(r,e,t){let n=new Float32Array(e*t*4);return q(r,()=>r.readPixels(0,0,t,e,r.RGBA,r.FLOAT,n)),n}var nu=class{constructor(e){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let t=$().getNumber("WEBGL_VERSION");if(e!=null?(this.gl=e,TN(t,e)):this.gl=or(t),e=this.gl,$().getNumber("WEBGL_VERSION")===2){let s=e;this.createVertexArray=()=>q(s,()=>s.createVertexArray()),this.bindVertexArray=a=>q(s,()=>s.bindVertexArray(a)),this.deleteVertexArray=a=>q(s,()=>s.deleteVertexArray(a)),this.getVertexArray=()=>q(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(e!=null){let s=e.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>q(e,()=>s.createVertexArrayOES()),this.bindVertexArray=a=>q(e,()=>s.bindVertexArrayOES(a)),this.deleteVertexArray=a=>q(e,()=>s.deleteVertexArrayOES(a)),this.getVertexArray=()=>q(e,()=>e.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let n="WEBGL_color_buffer_float",o="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),$().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=yl(this.gl,s),gr(this.gl,a))this.textureHalfFloatExtension=yl(this.gl,a);else if($().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(n),gr(this.gl,o))this.colorBufferHalfFloatExtension=yl(this.gl,o);else if($().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(n="EXT_color_buffer_float",gr(this.gl,n))this.colorBufferFloatExtension=this.gl.getExtension(n);else if(gr(this.gl,o))this.colorBufferHalfFloatExtension=this.gl.getExtension(o);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=sT(this.gl),this.indexBuffer=aT(this.gl),this.framebuffer=LN(this.gl),this.textureConfig=xl(this.gl,this.textureHalfFloatExtension)}get debug(){return $().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let e=this.gl;q(e,()=>e.finish()),q(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,null)),q(e,()=>e.deleteFramebuffer(this.framebuffer)),q(e,()=>e.bindBuffer(e.ARRAY_BUFFER,null)),q(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)),q(e,()=>e.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(e,t){return this.throwIfDisposed(),iT(this.gl,e,t,this.textureConfig)}createFloat16MatrixTexture(e,t){return this.throwIfDisposed(),uT(this.gl,e,t,this.textureConfig)}createUnsignedBytesMatrixTexture(e,t){return this.throwIfDisposed(),lT(this.gl,e,t,this.textureConfig)}uploadPixelDataToTexture(e,t){this.throwIfDisposed(),dT(this.gl,e,t)}uploadDenseMatrixToTexture(e,t,n,o){this.throwIfDisposed(),fT(this.gl,e,t,n,o,this.textureConfig)}createFloat16PackedMatrixTexture(e,t){return this.throwIfDisposed(),cT(this.gl,e,t,this.textureConfig)}createPackedMatrixTexture(e,t){return this.throwIfDisposed(),pT(this.gl,e,t,this.textureConfig)}deleteMatrixTexture(e){this.throwIfDisposed(),this.outputTexture===e&&(cb(this.gl,this.framebuffer),this.outputTexture=null),q(this.gl,()=>this.gl.deleteTexture(e))}downloadByteEncodedFloatMatrixFromOutputTexture(e,t,n){return this.downloadMatrixDriver(e,()=>xT(this.gl,t,n,this.textureConfig))}downloadPackedMatrixFromBuffer(e,t,n,o,s,a){return yT(this.gl,e,t,n,o,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(e,t){return gT(this.gl,e,t)}createBufferFromTexture(e,t,n){this.bindTextureToFrameBuffer(e);let o=hT(this.gl,t,n,this.textureConfig);return this.unbindTextureToFrameBuffer(),o}createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n;if($().getBool("WEBGL_FENCE_API_ENABLED")){let o=e,s=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush(),n=()=>{let a=o.clientWaitSync(s,0,0);return a===o.ALREADY_SIGNALED||a===o.CONDITION_SATISFIED},t=s}else $().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(t=this.beginQuery(),this.endQuery(),n=()=>this.isQueryAvailable(t,$().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):n=()=>!0;return{query:t,isFencePassed:n}}downloadMatrixFromPackedTexture(e,t,n){return this.downloadMatrixDriver(e,()=>bT(this.gl,t,n))}createProgram(e){this.throwIfDisposed();let t=this.gl;this.vertexShader==null&&(this.vertexShader=oT(t));let n=RN(t);q(t,()=>t.attachShader(n,this.vertexShader)),q(t,()=>t.attachShader(n,e)),DN(t,n);let o=Object.assign(n,{vao:this.createVertexArray()});return this.debug&&Um(t,o),o}buildVao(e){this.setProgram(e),this.bindVertexArray(e.vao);let t=this.gl;q(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),mT(t,e,this.vertexBuffer)}deleteProgram(e){this.throwIfDisposed(),e===this.program&&(this.program=null),e!=null&&(q(this.gl,()=>this.gl.deleteProgram(e)),this.deleteVertexArray(e.vao))}setProgram(e){this.throwIfDisposed(),this.program=e,this.program!=null&&this.debug&&Um(this.gl,this.program),q(this.gl,()=>this.gl.useProgram(e))}getUniformLocation(e,t,n=!0){return this.throwIfDisposed(),n?BN(this.gl,e,t):VN(this.gl,e,t)}getAttributeLocation(e,t){return this.throwIfDisposed(),q(this.gl,()=>this.gl.getAttribLocation(e,t))}getUniformLocationNoThrow(e,t){return this.throwIfDisposed(),this.gl.getUniformLocation(e,t)}setInputMatrixTexture(e,t,n){this.throwIfDisposed(),this.throwIfNoProgram(),UN(this.gl,e,t,n)}setOutputMatrixTexture(e,t,n){this.setOutputMatrixTextureDriver(e,n,t)}setOutputPackedMatrixTexture(e,t,n){this.throwIfDisposed();let[o,s]=Qr(t,n);this.setOutputMatrixTextureDriver(e,o,s)}setOutputMatrixWriteRegion(e,t,n,o){this.setOutputMatrixWriteRegionDriver(n,e,o,t)}setOutputPackedMatrixWriteRegion(e,t,n,o){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&Um(this.gl,this.program),bl(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let e=this.gl;if(this.debug){let t=this.getVertexArray();console.assert(t===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}q(e,()=>e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),q(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=yl(this.gl,$().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if($().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let n=this.gl,o=this.getQueryTimerExtensionWebGL2(),s=n.createQuery();return n.beginQuery(o.TIME_ELAPSED_EXT,s),s}let e=this.getQueryTimerExtensionWebGL1(),t=e.createQueryEXT();return e.beginQueryEXT(e.TIME_ELAPSED_EXT,t),t}endQuery(){if($().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let t=this.gl,n=this.getQueryTimerExtensionWebGL2();t.endQuery(n.TIME_ELAPSED_EXT);return}let e=this.getQueryTimerExtensionWebGL1();e.endQueryEXT(e.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(e){return await b.repeatedTry(()=>this.disposed||this.isQueryAvailable(e,$().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(e,$().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(e,t){if(t===0)return null;if(t===2){let n=this.gl;return n.getQueryParameter(e,n.QUERY_RESULT)/1e6}else{let n=this.getQueryTimerExtensionWebGL1();return n.getQueryObjectEXT(e,n.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(e,t){if(t===0)return!0;if(t===2){let n=this.gl,o=this.getQueryTimerExtensionWebGL2(),s=n.getQueryParameter(e,n.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let n=this.getQueryTimerExtensionWebGL1(),o=n.getQueryObjectEXT(e,n.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),o&&!this.disjoint}}pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=VG(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:n}=this.itemsToPoll[t];n()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}addItemToPoll(e,t){if(this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),this.itemsToPoll.length>1)return;let n;"setTimeoutCustom"in $().platform&&(n=$().platform.setTimeoutCustom.bind($().platform)),b.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,n)}bindTextureToFrameBuffer(e){this.throwIfDisposed(),Wm(this.gl,e,this.framebuffer),this.debug&&bl(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(Wm(this.gl,this.outputTexture,this.framebuffer),this.debug&&bl(this.gl)):cb(this.gl,this.framebuffer)}downloadMatrixDriver(e,t){this.bindTextureToFrameBuffer(e);let n=t();return this.unbindTextureToFrameBuffer(),n}setOutputMatrixTextureDriver(e,t,n){this.throwIfDisposed();let o=this.gl;Wm(o,e,this.framebuffer),this.debug&&bl(o),this.outputTexture=e,q(o,()=>o.viewport(0,0,t,n)),q(o,()=>o.scissor(0,0,t,n))}setOutputMatrixWriteRegionDriver(e,t,n,o){this.throwIfDisposed(),q(this.gl,()=>this.gl.scissor(e,t,n,o))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function VG(r){let e=0;for(;e<r.length&&r[e]();++e);return e-1}var Gb={};$e(Gb,{addImpl:()=>vb,bincountImpl:()=>ST,bincountReduceImpl:()=>IT,bitwiseAndImpl:()=>Sb,castImpl:()=>wb,ceilImpl:()=>Ib,concatImpl:()=>Cl,equalImpl:()=>Cb,expImpl:()=>Nb,expm1Impl:()=>Tb,floorDivImpl:()=>kb,floorImpl:()=>_b,gatherNdImpl:()=>CT,gatherV2Impl:()=>NT,greaterEqualImpl:()=>$b,greaterImpl:()=>Eb,lessEqualImpl:()=>Rb,lessImpl:()=>Ab,linSpaceImpl:()=>TT,logImpl:()=>Db,maxImpl:()=>_T,maximumImpl:()=>Fb,minimumImpl:()=>Ob,multiplyImpl:()=>Nl,negImpl:()=>kT,notEqualImpl:()=>Pb,prodImpl:()=>$T,raggedGatherImpl:()=>RT,raggedRangeImpl:()=>FT,raggedTensorToTensorImpl:()=>MT,rangeImpl:()=>Tl,rsqrtImpl:()=>Lb,scatterImpl:()=>LT,sigmoidImpl:()=>BT,simpleAbsImpl:()=>wT,sliceImpl:()=>au,sparseFillEmptyRowsImpl:()=>VT,sparseReshapeImpl:()=>UT,sparseSegmentReductionImpl:()=>WT,sqrtImpl:()=>GT,squaredDifferenceImpl:()=>Bb,staticRegexReplaceImpl:()=>Vb,stridedSliceImpl:()=>zT,stringNGramsImpl:()=>_l,stringSplitImpl:()=>kl,stringToHashBucketFastImpl:()=>El,subImpl:()=>Wb,tileImpl:()=>HT,topKImpl:()=>KT,transposeImpl:()=>ET,uniqueImpl:()=>Al});function Qm(r,e){Array.isArray(r)||(r=[r]),r.forEach(t=>{t!=null&&b.assert(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the CPU backend.`)})}function wT(r){let e=new Float32Array(r.length);for(let t=0;t<r.length;++t)e[t]=Math.abs(r[t]);return e}function De(r){return(e,t,n,o,s)=>{let a=N.assertAndGetBroadcastShape(e,t),u=a.length,l=b.computeStrides(a),i=b.sizeFromShape(a),p=b.getTypedArrayFromDType(s,i),c=e.length,m=t.length,f=b.computeStrides(e),d=b.computeStrides(t),g=N.getBroadcastDims(e,a),h=N.getBroadcastDims(t,a);if(g.length+h.length===0)for(let x=0;x<p.length;++x)p[x]=r(n[x%n.length],o[x%o.length]);else for(let x=0;x<p.length;++x){let v=b.indexToLoc(x,u,l),I=v.slice(-c);g.forEach(D=>I[D]=0);let T=b.locToIndex(I,c,f),k=v.slice(-m);h.forEach(D=>k[D]=0);let A=b.locToIndex(k,m,d);p[x]=r(n[T],o[A])}return[p,a]}}function ou(r){let{inputs:e,backend:t}=r,{real:n,imag:o}=e,s=t.data.get(n.dataId).values,a=t.data.get(o.dataId).values,u=t.makeTensorInfo(n.shape,"complex64"),l=t.data.get(u.dataId);return l.complexTensorInfos={real:t.makeTensorInfo(n.shape,"float32",s),imag:t.makeTensorInfo(o.shape,"float32",a)},u}function Zm(r,e,t="float32"){if(t==="complex64"){let o=Zm(r,e,"float32"),s=Zm(r,e,"float32");return ou({inputs:{real:o,imag:s},backend:r})}let n=b.makeZerosTypedArray(b.sizeFromShape(e),t);return r.makeTensorInfo(e,t,n)}function bb(r){let{inputs:e,backend:t}=r,{x:n}=e;return t.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}function vT(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.data.get(n.dataId).complexTensorInfos.real,s=t.data.get(o.dataId).values;return t.makeTensorInfo(o.shape,o.dtype,s)}function wb(r,e,t,n){if(n==="int32"){let o=Int32Array.from(r);return[e,"int32",o]}if(n==="bool"){let o=b.toTypedArray([0],t),[s,a]=De((u,l)=>u!==l?1:0)(e,[],r,o,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${t} to ${n}`)}function Il(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dtype:s}=n;if(s==="complex64"){if(o.dtype==="complex64")return bb({inputs:{x:o},backend:t});let p=Zm(t,o.shape,o.dtype),c=Il({inputs:{x:o},backend:t,attrs:{dtype:"float32"}}),m=ou({inputs:{real:c,imag:p},backend:t});return t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(c),m}if(o.dtype==="complex64"){let p=vT({inputs:{input:o},backend:t}),c=Il({inputs:{x:p},backend:t,attrs:{dtype:s}});return t.disposeIntermediateTensorInfo(p),c}if(!b.hasEncodingLoss(o.dtype,s)){let p=bb({inputs:{x:o},backend:t});return{dataId:p.dataId,shape:p.shape,dtype:s}}let a=t.data.get(o.dataId).values,[u,l,i]=wb(a,o.shape,o.dtype,s);return t.makeTensorInfo(u,l,i)}function Pe(r,e,t,n){return t==null?({inputs:o,backend:s})=>{let{a,b:u}=o,l=s;Qm([a,u],r);let i=l.data.get(a.dataId).values,p=l.data.get(u.dataId).values,c=a.dtype==="string"?N.fromUint8ToStringArray(i):i,m=a.dtype==="string"?N.fromUint8ToStringArray(p):p,f=n||a.dtype,[d,g]=e(a.shape,u.shape,c,m,f);return l.makeTensorInfo(g,f,d)}:({inputs:o,backend:s})=>{let{a,b:u}=o,l=s;if(a.dtype==="complex64"||u.dtype==="complex64"){let i=Il({inputs:{x:a},backend:l,attrs:{dtype:"complex64"}}),p=l.data.get(i.dataId),c=p.complexTensorInfos.real,m=p.complexTensorInfos.imag,f=l.data.get(c.dataId).values,d=l.data.get(m.dataId).values,g=Il({inputs:{x:u},backend:l,attrs:{dtype:"complex64"}}),h=l.data.get(g.dataId),x=h.complexTensorInfos.real,v=h.complexTensorInfos.imag,I=l.data.get(x.dataId).values,T=l.data.get(v.dataId).values,[k,A,D]=t(a.shape,u.shape,f,d,I,T),F=l.makeTensorInfo(D,"float32",k),R=l.makeTensorInfo(D,"float32",A),O=ou({inputs:{real:F,imag:R},backend:l});return l.disposeIntermediateTensorInfo(i),l.disposeIntermediateTensorInfo(g),l.disposeIntermediateTensorInfo(F),l.disposeIntermediateTensorInfo(R),O}else{let i=l.data.get(a.dataId).values,p=l.data.get(u.dataId).values,c=n||a.dtype,[m,f]=e(a.shape,u.shape,i,p,c);return l.makeTensorInfo(f,c,m)}}}function su(r){return(e,t,n,o,s,a)=>{let u=N.assertAndGetBroadcastShape(e,t),l=b.sizeFromShape(u),i=u.length,p=b.computeStrides(u),c=b.getTypedArrayFromDType("float32",l),m=b.getTypedArrayFromDType("float32",l),f=N.getBroadcastDims(e,u),d=N.getBroadcastDims(t,u),g=N.mergeRealAndImagArrays(n,o),h=N.mergeRealAndImagArrays(s,a),x=e.length,v=b.computeStrides(e),I=t.length,T=b.computeStrides(t);if(f.length+d.length===0)for(let k=0;k<c.length;k++){let A=k%g.length,D=k%h.length,F=r(g[A*2],g[A*2+1],h[D*2],h[D*2+1]);c[k]=F.real,m[k]=F.imag}else for(let k=0;k<c.length;k++){let A=b.indexToLoc(k,i,p),D=A.slice(-x);f.forEach(G=>D[G]=0);let F=b.locToIndex(D,x,v),R=A.slice(-I);d.forEach(G=>R[G]=0);let O=b.locToIndex(R,I,T),B=r(g[F*2],g[F*2+1],h[O*2],h[O*2+1]);c[k]=B.real,m[k]=B.imag}return[c,m,u]}}var vb=De(((r,e)=>r+e)),UG=su(((r,e,t,n)=>({real:r+t,imag:e+n}))),M2e=Pe("Add",vb,UG);function ST(r,e,t,n,o){let s=b.sizeFromShape(n),a=b.makeZerosTypedArray(o,t);for(let u=0;u<r.length;u++){let l=r[u];if(l<0)throw new Error("Input x must be non-negative!");l>=o||(s>0?a[l]+=e[u]:a[l]+=1)}return a}function IT(r,e,t,n=!1){let o=r.shape[0],s=r.shape[1],a=he([o,t],e.dtype);for(let u=0;u<o;u++)for(let l=0;l<s;l++){let i=r.get(u,l);if(i<0)throw new Error("Input x must be non-negative!");i>=t||(n?a.set(1,u,i):e.size>0?a.set(a.get(u,i)+e.get(u,l),u,i):a.set(a.get(u,i)+1,u,i))}return a}var Sb=De(((r,e)=>r&e)),z2e=Pe(Rn,Sb);function ct(r){return(e,t,n)=>{let o=b.getArrayFromDType(t,e.length);for(let s=0;s<e.length;++s)o[s]=r(e[s],n);return o}}function Jm(r,e,t){let n=ct(e);return Ht(r,n,t)}function Ht(r,e,t){return({inputs:n,attrs:o,backend:s})=>{let{x:a}=n;Qm(a,r);let u=s,l=u.data.get(a.dataId).values,i;if(a.dtype==="string"){if(!Array.isArray(l))throw new Error("String tensor's value was not an instance of Array");i=N.fromUint8ToStringArray(l)}else i=l;let p=t||a.dtype,c=e(i,p,o);return u.makeTensorInfo(a.shape,p,c)}}var Ib=ct(r=>Math.ceil(r)),t$e=Ht(Dn,Ib);function Cl(r,e,t,n){let o=b.getArrayFromDType(t,b.sizeFromShape(e));if(n&&t!=="string"){let s=0;r.forEach(a=>{let u=b.sizeFromShape(a.shape);o.set(a.vals,s),s+=u})}else{let s=0;r.forEach(a=>{let u=t==="string"?N.fromUint8ToStringArray(a.vals):a.vals,l=0;for(let i=0;i<a.shape[0];++i){let p=i*e[1]+s;for(let c=0;c<a.shape[1];++c)o[p+c]=u[l++]}s+=a.shape[1]})}return o}var Cb=De((r,e)=>r===e?1:0),u$e=Pe(Fn,Cb,null,"bool");var Nb=ct(r=>Math.exp(r)),f$e=Ht("Exp",Nb,"float32");var Tb=ct(r=>Math.expm1(r)),y$e=Ht(On,Tb);var _b=ct(r=>Math.floor(r)),I$e=Ht(Pn,_b);var kb=De((r,e)=>Math.floor(r/e)),k$e=Pe(Mn,kb,null,"int32");function CT(r,e,t,n,o,s,a,u,l){let i=he([n,s],t);for(let p=0;p<n;p++){let c=[],m=0;for(let f=0;f<o;f++){let d=r[p*o+f];m+=d*a[f],c.push(d)}if(m<0||m>=l/s)throw new Error(`Invalid indices: ${c} does not index into ${u}`);for(let f=0;f<s;f++)i.values[p*s+f]=e.get(...e.indexToLoc(m*s+f))}return i}function NT(r,e,t){let n=he(t,r.dtype);for(let o=0;o<n.size;++o){let a=n.indexToLoc(o).slice(),u=a[0],l=a[2],i=e.locToIndex([u,l]);a[2]=e.values[i];let p=r.locToIndex(a);0<=p&&p<r.values.length&&(n.values[o]=r.values[p])}return n}var Eb=De((r,e)=>r>e?1:0),M$e=Pe(Ln,Eb,null,"bool");var $b=De((r,e)=>r>=e?1:0),W$e=Pe(Bn,$b,null,"bool");var Ab=De((r,e)=>r<e?1:0),K$e=Pe(Vn,Ab,null,"bool");var Rb=De((r,e)=>r<=e?1:0),Z$e=Pe(Un,Rb,null,"bool");function TT(r,e,t){let n=(e-r)/(t-1),o=b.makeZerosTypedArray(t,"float32");o[0]=r;for(let s=1;s<o.length;s++)o[s]=o[s-1]+n;return o}var Db=ct(r=>Math.log(r)),sAe=Ht("Log",Db);function _T(r,e,t,n){let o=b.getTypedArrayFromDType(n,b.sizeFromShape(t));for(let s=0;s<o.length;++s){let a=s*e,u=r[a];for(let l=0;l<e;++l){let i=r[a+l];(Number.isNaN(i)||i>u)&&(u=i)}o[s]=u}return o}var Fb=De(((r,e)=>Math.max(r,e))),mAe=Pe(Wn,Fb);var Ob=De(((r,e)=>Math.min(r,e))),xAe=Pe(Gn,Ob);var Nl=De(((r,e)=>r*e)),WG=su(((r,e,t,n)=>({real:r*t-e*n,imag:r*n+e*t}))),SAe=Pe(zn,Nl,WG);function kT(r,e,t){let n=b.createScalarValue(-1,t);return Nl([],e,n,r,t)}var Pb=De(((r,e)=>r!==e?1:0)),$Ae=Pe(Hn,Pb,null,"bool");function ET(r,e,t,n,o){let s=e.length,a=b.sizeFromShape(e),u=b.computeStrides(e),l=b.computeStrides(o),i=b.getTypedArrayFromDType(t,b.sizeFromShape(o));for(let p=0;p<a;++p){let c=b.indexToLoc(p,s,u),m=new Array(c.length);for(let d=0;d<m.length;d++)m[d]=c[n[d]];let f=b.locToIndex(m,s,l);i[f]=r[p]}return i}function $T(r,e,t,n){let[o,s]=N.computeOutAndReduceShapes(r,n),a=kt(e,"int32"),u=b.makeZerosTypedArray(b.sizeFromShape(o),a),l=b.sizeFromShape(s);for(let i=0;i<u.length;++i){let p=i*l,c=1;for(let m=0;m<l;++m)c*=t[p+m];u[i]=c}return{outVals:u,outShape:o,outDtype:a}}function GG(r,e,t){r.forEach((n,o)=>{if(n<0||n>=t){let s=b.indexToLoc(o,e.length,b.computeStrides(e)).join(",");throw new Error(`indices[${s}] = ${n} is not in [0, ${t})`)}})}function zG(r,e){for(let t=0;t<r.length;++t){let n=r[t],o=t===r.length-1?e:r[t+1].length;if(n.length===0)throw new Error("Ragged splits may not be empty");if(n[0]<0)throw new Error("Ragged splits must be non-negative");if(n[n.length-1]>o)throw new Error("Ragged splits must not point past values");for(let s=1;s<n.length;++s)if(n[s-1]>n[s])throw new Error("Ragged splits must be sorted in ascending order")}}function HG(r,e,t,n){let o=[],s=0,a=e.length-1+t.length,u=new Array(a).fill(null).map(()=>[0]);zG(t,n);let l=1;for(let i=0;i<e.length-1;++i){l*=e[i];let p=e[i+1];for(let c=1;c<l+1;++c)u[i].push(c*p)}for(let i=0;i<r.length;++i){let p=r[i],c=r[i]+1;for(let m=0;m<t.length;++m){let f=t[m],d=m+e.length-1;if(d>=0){let g=u[d],h=g[g.length-1]-f[p];for(let x=p;x<c;++x)u[d].push(f[x+1]+h)}p=f[p],c=f[c]}c!==p&&(o.push([p,c]),s+=c-p)}return{outSplits:u,valueSlices:o,numValues:s}}function qG(r){let e=[];for(let t=0;t<r.length;++t){let n=r[t].length,o=b.getArrayFromDType("int32",n);e.push(o),r[t].forEach((s,a)=>o[a]=s)}return e}function AT(r,e){let t=r.slice(0,e);for(;t.length<e;)t.push(1);for(let n=e;n<r.length;n++)t[e-1]*=r[n];return t}function KG(r,e,t,n,o,s){let a=AT(e,2)[1],u=AT(s,2)[1],l=0;for(let i of t)for(let p=i[0];p<i[1];++p){for(let c=0;c<n;++c)o[l*u+c]=r[p*a+c];++l}}function jG(r,e,t,n,o){let s=e.slice();s[0]=o;let a=b.getArrayFromDType(t,b.sizeFromShape(s)),u=r.length,l=u===0?0:u/e[0];return KG(r,e,n,l,a,s),[a,s]}function RT(r,e,t,n,o,s,a,u){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(e[0].length===0)throw new Error("Split tensors must not be scalars");let l=e[0][0]-1;if(GG(s,a,l),n.length===0)throw new Error("params.rank must be nonzero");let i=n[0],{outSplits:p,valueSlices:c,numValues:m}=HG(s,a,r,i),f=qG(p),d=jG(t,n,o,c,m);return[f,d[0],d[1]]}var DT=2147483647;function FT(r,e,t,n,o,s,a){if(e.length>1)throw new Error("starts must be a scalar or vector");if(o.length>1)throw new Error("limits must be a scalar or vector");if(a.length>1)throw new Error("deltas must be a scalar or vector");let u=e.length===0,l=o.length===0,i=a.length===0,p=[];u||p.push(e[0]),l||p.push(o[0]),i||p.push(a[0]);for(let h=1;h<p.length;++h)if(p[h]!==p[h-1])throw new Error("starts, limits, and deltas must have the same shape");let c=p.length===0?1:p[0],m=b.getArrayFromDType("int32",c+1);m[0]=0;for(let h=0;h<c;++h){let x=u?r[0]:r[h],v=l?n[0]:n[h],I=i?s[0]:s[h];if(I===0)throw new Error("Requires delta != 0");let T;if(I>0&&v<x||I<0&&v>x)T=0;else if(T=Math.ceil(Math.abs((v-x)/I)),T>DT)throw new Error(`Requires ((limit - start) / delta) <= ${DT}`);m[h+1]=m[h]+T}let f=m[c],d=b.getArrayFromDType(t,f),g=0;for(let h=0;h<c;++h){let x=m[h+1]-m[h],v=u?r[0]:r[h],I=i?s[0]:s[h];for(let T=0;T<x;++T)d[g++]=v,v+=I}return[m,d]}var Tr=N.RowPartitionType,Mb=class r{constructor(e,t,n,o,s,a,u,l,i,p){this.shape=e,this.shapeShape=t,this.values=n,this.valuesShape=o,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=u,this.rowPartitionValues=l,this.rowPartitionValuesShapes=i,this.rowPartitionTypes=N.getRowPartitionTypesHelper(p),this.raggedRank=N.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(e){return this.rowPartitionTypes[0]===Tr.FIRST_DIM_SIZE?this.rowPartitionTypes[e+1]:this.rowPartitionTypes[e]}getRowPartitionTensor(e){return this.rowPartitionTypes[0]===Tr.FIRST_DIM_SIZE?this.rowPartitionValues[e+1]:this.rowPartitionValues[e]}getMaxWidth(e){let t=this.getRowPartitionTensor(e-1);switch(this.getRowPartitionTypeByDimension(e-1)){case Tr.VALUE_ROWIDS:return r.getMaxWidthValueRowID(t);case Tr.ROW_SPLITS:return r.getMaxWidthRowSplit(t);default:throw new Error(`Cannot handle partition type ${Tr[this.getRowPartitionTypeByDimension(e-1)]}`)}}static getMaxWidthRowSplit(e){let t=e.length;if(t===0||t===1)return 0;let n=0;for(let o=0;o<t-1;++o){let s=e[o+1]-e[o];s>n&&(n=s)}return n}static getMaxWidthValueRowID(e){let t=e.length;if(t===0)return 0;let n=0,o=e[0],s=0;for(let a=1;a<t;++a){let u=e[a];u!==o&&(o=u,s=Math.max(a-n,s),n=a)}return Math.max(t-n,s)}tensorShapeFromTensor(e,t,n=!0){if(t.length===0){if(e[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return PT(e,n)}calculateOutputSize(e){let t=this.valuesShape,n=this.defaultValueShape;N.validateDefaultValueShape(n,t);let o=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=N.combineRaggedTensorToTensorShapes(this.raggedRank,o,t);a[0]<0&&(a[0]=e);for(let u=1;u<=this.raggedRank;++u)a[u]<0&&(a[u]=this.getMaxWidth(u));return a}calculateFirstParentOutputIndex(e,t,n){let o=Math.min(e,n),s=[],a=0;for(let u=0;u<o;++u,a+=t)s.push(a);for(let u=o;u<e;++u)s.push(-1);return b.assert(s.length===e,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(e,t,n,o){let s=e.length,a=[];for(let u=0;u<s-1;++u){let l=e[u+1]-e[u],i=Math.min(o,l),p=t[u];p===-1&&(i=0);for(let c=0;c<i;++c)a.push(p),p+=n;for(let c=0;c<l-i;++c)a.push(-1)}if(s>0&&a.length!==e[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(e,t,n,o){let s=e.length,a=[];if(s===0)return[];let u=0,l=e[0];if(l>=t.length)throw new Error(`Got currentValueRowId=${l}, which is not less than ${t.length}`);let i=t[l];a.push(i);for(let p=1;p<s;++p){let c=e[p];if(c===l)i>=0&&(++u,u<o?i+=n:i=-1);else{if(u=0,l=c,c>=t.length)throw new Error(`Got nextValueRowId=${c} which is not less than ${t.length}`);i=t[c]}a.push(i)}if(a.length!==e.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(e,t,n,o){let s=this.getRowPartitionTensor(e),a=this.getRowPartitionTypeByDimension(e);switch(a){case Tr.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,t,n,o);case Tr.ROW_SPLITS:if(s.length-1>t.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${t.length}`);return this.calculateOutputIndexRowSplit(s,t,n,o);default:throw new Error(`Unsupported partition type: ${Tr[a]}`)}}getFirstDimensionSize(){let e=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let t=this.rowPartitionTypes[0];switch(t){case Tr.FIRST_DIM_SIZE:return e[0];case Tr.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case Tr.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${Tr[t]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let t=this.getFirstDimensionSize(),n=this.calculateOutputSize(t),o=new Array(this.raggedRank+1);o[o.length-1]=1;for(let l=o.length-2;l>=0;--l)o[l]=o[l+1]*n[l+1];let s=PT(n,!1),a=b.getArrayFromDType(this.valuesDType,b.sizeFromShape(s));if(o[0]*n[0]>0){let l=this.calculateFirstParentOutputIndex(t,o[0],n[0]);for(let i=1;i<=this.raggedRank;++i)l=this.calculateOutputIndex(i-1,l,o[i],n[i]);this.setOutput(this.raggedRank,l,a,s)}return[s,a]}setOutput(e,t,n,o){if(n.length===0)return;let s=this.values,a=n,u=o.slice();u=u.slice(e+1);let l=b.sizeFromShape(u),i=t.length,p=this.defaultValue;if(p.length!==l&&p.length!==1){let d=this.defaultValueShape;ie(()=>{let g=M(p,d);p=io(g,u).dataSync()})}let c=0,m=0,f=0;for(let d=0;d<=i;++d){let g=d<i?t[d]:-1;if(g===f){++f;continue}if(m<f){let h=s.subarray(c*l),x=a.subarray(m*l),v=(f-m)*l;OT(x,h,v)}if(d>=i){let h=n.length;g=Math.floor(h/l)}if(g>f)if(this.defaultValue.length===1)a.subarray(f*l,g*l).fill(this.defaultValue[0]),f=g;else for(;g>f;){let h=a.slice(f*l);OT(h,p,l),++f}g<0?(c=d+1,m=f):(c=d,m=f,f=m+1)}}};function OT(r,e,t){for(let n=0;n<t;n++)r[n]=e[n]}function PT(r,e){let t=[];for(let n of r){if(n<0){if(!e)throw new Error(`Dimension ${n} must be >= 0`);if(n<-1)throw new Error(`Dimension ${n} must be >= -1`);n=-1}t.push(n)}return t}function MT(r,e,t,n,o,s,a,u,l,i){return new Mb(r,e,t,n,o,s,a,u,l,i).compute()}function Tl(r,e,t,n){let o=r===e,s=r<e&&t<0,a=e<r&&t>1;if(o||s||a)return b.makeZerosTypedArray(0,n);let u=Math.abs(Math.ceil((e-r)/t)),l=b.makeZerosTypedArray(u,n);e<r&&t===1&&(t=-1),l[0]=r;for(let i=1;i<l.length;i++)l[i]=l[i-1]+t;return l}var Lb=ct(r=>1/Math.sqrt(r)),KAe=Ht(Kn,Lb);function LT(r,e,t,n,o,s,a,u,l,i){let p=[n/o,o],c=r.values,m=e.values;if(n===0)return he(t,e.dtype);let f=l instanceof mr?l:he(p,e.dtype);typeof l=="string"||typeof l=="number"?f.values.fill(l):typeof l=="boolean"&&f.values.fill(+l);for(let d=0;d<s;d++){let g=[],h=0;for(let x=0;x<a;x++){let v=c[d*a+x];g.push(v),h+=v*u[x]}if(h<0||h>=n/o)throw new Error(`Invalid indices: ${g} does not index into ${t}`);for(let x=0;x<o;x++)i?f.values[h*o+x]+=m[d*o+x]:f.values[h*o+x]=e.rank===0?m[0]:m[d*o+x]}return f}var BT=ct(r=>1/(1+Math.exp(-r))),eRe=Jm(jn,r=>1/(1+Math.exp(-r)));function au(r,e,t,n,o){let s=ot.isSliceContinous(n,e,t),a=b.sizeFromShape(t),u=b.computeStrides(n);if(s){let c=ot.computeFlatOffset(e,u);return o==="string"?r.slice(c,c+a):r.subarray(c,c+a)}let l=o==="string"?N.fromUint8ToStringArray(r):r,i=he(n,o,l),p=he(t,o);for(let c=0;c<p.size;++c){let m=p.indexToLoc(c),f=m.map((d,g)=>d+e[g]);p.set(i.get(...f),...m)}return o==="string"?N.fromStringArrayToUint8(p.values):p.values}function VT(r,e,t,n,o,s,a){let u=e[0],l=s[0],i=new Array(l),p=new Array(u),c=e[1];if(l===0){if(u!==0)throw new Error(N.getSparseFillEmptyRowsIndicesDenseShapeMismatch(u));let h=b.getArrayFromDType(t,0),x=b.getArrayFromDType(o,0);return[h,[0,c],x,i,p]}let m=!0,f=0,d=new Array(l).fill(0);for(let h=0;h<u;++h){let x=r[h*c];if(x<0)throw new Error(N.getSparseFillEmptyRowsNegativeIndexErrorMessage(h,x));if(x>=l)throw new Error(N.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(h,x,l));++d[x],m=m&&x>=f,f=x}let g=!0;for(let h=0;h<l;++h){let x=d[h]===0;i[h]=x,g=g&&!x,d[h]=Math.max(d[h],1),h>0&&(d[h]+=d[h-1])}if(g&&m){let h=r,x=n;for(let v=0;v<u;++v)p[v]=v;return[h,[u,c],x,i,p]}else{let h=d[l-1],x=b.getArrayFromDType(t,h*c),v=b.getArrayFromDType(o,h),I=new Array(l).fill(0);for(let T=0;T<u;++T){let k=r[T*c],A=I[k],D=(k===0?0:d[k-1])+A;I[k]++;for(let F=0;F<c;++F)x[D*c+F]=r[T*c+F];v[D]=n[T],p[T]=D}for(let T=0;T<l;++T)if(I[T]===0){let A=T===0?0:d[T-1];x[A*c+0]=T;for(let D=1;D<c;++D)x[A*c+D]=0;v[A]=a}return[x,[h,c],v,i,p]}}function UT(r,e,t,n,o){let s=b.sizeFromShape(n),a=e[0],u=o.length,l=[],i=1,p=-1;for(let h=0;h<u;++h){let x=o[h];if(x===-1){if(p!==-1)throw new Error(N.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(p,h));p=h,l.push(1)}else{if(x<0)throw new Error(N.getSparseReshapeNegativeOutputDimErrorMessage(h,x));i*=x,l.push(x)}}if(p!==-1){if(i<=0)throw new Error(N.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let h=Math.trunc(s/i);if(i*h!==s)throw new Error(N.getSparseReshapeInputOutputMultipleErrorMessage(n,l));l[p]=h}if(b.sizeFromShape(l)!==s)throw new Error(N.getSparseReshapeInputOutputMismatchErrorMessage(n,l));let m=n.length,f=[];if(m>0){f[m-1]=1;for(let h=m-2;h>=0;--h)f[h]=f[h+1]*n[h+1]}let d=[];if(u>0){d[u-1]=1;for(let h=u-2;h>=0;--h)d[h]=d[h+1]*l[h+1]}let g=b.getArrayFromDType(t,a*u);for(let h=0;h<a;++h){let x=0;for(let v=0;v<m;++v)x+=r[h*m+v]*f[v];for(let v=0;v<u;++v)g[h*u+v]=Math.trunc(x/d[v]),x%=d[v]}return[g,[a,u],l]}function WT(r,e,t,n,o,s=!1,a=0){let u=n.length,l=[e[0],r.length/e[0]],i=l[1],c=u>0?o[u-1]+1:0;if(c<0)throw new Error(N.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=e.slice();m[0]=c;let f=m.reduce((I,T)=>I*T,1),d=b.getArrayFromDType(t,f);if(u===0)return c>0&&d.fill(a),[d,m];if(c<=0)throw new Error(N.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let g=0,h=1,x=0,v=o[g];for(;;){let I=0;if(h<u){if(I=o[h],v===I){++h;continue}if(v>=I)throw new Error(N.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(v<0||v>=c)throw new Error(N.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(v,c));v>x&&d.fill(a,x*i,v*i);for(let T=g;T<h;++T){let k=n[T];if(k<0||k>=l[0])throw new Error(N.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(T,n[T],l[0]));for(let A=0;A<i;A++)d[v*i+A]+=r[k*i+A]}if(s)for(let T=0;T<i;T++)d[v*i+T]/=h-g;if(g=h,++h,x=v+1,v=I,h>u)break}return x<c&&d.fill(a,x*i,c*i),[d,m]}var GT=ct(r=>Math.sqrt(r)),fRe=Jm(Xn,r=>Math.sqrt(r));var Bb=De(((r,e)=>{let t=r-e;return t*t})),yRe=Pe(Yn,Bb);var Vb=ct((r,e)=>{let{pattern:t,replaceGlobal:n,rewrite:o}=e;return r.replace(new RegExp(t,n?"g":""),o)}),IRe=Ht(hi,Vb);function zT(r,e,t,n){let o=he(r,e.dtype);for(let s=0;s<o.size;s++){let a=o.indexToLoc(s),u=new Array(a.length);for(let l=0;l<u.length;l++)u[l]=a[l]*t[l]+n[l];o.set(e.get(...u),...a)}return o}var Ub=class{constructor(e,t,n,o,s,a){this.separator=b.encodeString(e),this.nGramWidths=t,this.leftPad=b.encodeString(n),this.rightPad=b.encodeString(o),this.padWidth=s,this.preserveShort=a}getPadWidth(e){return Math.min(this.padWidth<0?e-1:this.padWidth,e-1)}getNumNGrams(e,t){let n=this.getPadWidth(t);return Math.max(0,e+2*n-t+1)}createNGrams(e,t,n,o,s,a){for(let u=0;u<s;++u){let l=this.getPadWidth(a),i=Math.max(0,l-u),p=Math.max(0,l-(s-(u+1))),c=a-(i+p),m=t+(i>0?0:u-l),f=0;f+=i*this.leftPad.length;for(let v=0;v<c;++v)f+=e[m+v].length;f+=p*this.rightPad.length;let d=i+p+c-1;f+=d*this.separator.length,n[o+u]=new Uint8Array(f);let g=n[o+u],h=0,x=v=>v.forEach(I=>g[h++]=I);for(let v=0;v<i;++v)x(this.leftPad),x(this.separator);for(let v=0;v<c-1;++v)x(e[m+v]),x(this.separator);if(c>0){x(e[m+c-1]);for(let v=0;v<p;++v)x(this.separator),x(this.rightPad)}else{for(let v=0;v<p-1;++v)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(e,t){let n=e.length,o=t.length;if(o>0){let l=t[0];if(l!==0)throw new Error(`First split value must be 0, got ${l}`);for(let i=1;i<o;++i){let p=t[i]>=l;if(p=p&&t[i]<=n,!p)throw new Error(`Invalid split value ${t[i]}, must be in [${l}, ${n}]`);l=t[i]}if(l!==n)throw new Error(`Last split value must be data size. Expected ${n}, got ${l}`)}let s=o-1,a=b.getArrayFromDType("int32",o);if(n===0||o===0){let l=new Array(n);for(let i=0;i<=s;++i)a[i]=0;return[l,a]}a[0]=0;for(let l=1;l<=s;++l){let i=t[l]-t[l-1],p=0;this.nGramWidths.forEach(c=>{p+=this.getNumNGrams(i,c)}),this.preserveShort&&i>0&&p===0&&(p=1),a[l]=a[l-1]+p}let u=new Array(a[s]);for(let l=0;l<s;++l){let i=t[l],p=a[l];if(this.nGramWidths.forEach(c=>{let m=t[l+1]-t[l],f=this.getNumNGrams(m,c);this.createNGrams(e,i,u,p,f,c),p+=f}),this.preserveShort&&p===a[l]){let c=t[l+1]-t[l];if(c===0)continue;let m=c+2*this.padWidth;this.createNGrams(e,i,u,p,1,m)}}return[u,a]}};function _l(r,e,t,n,o,s,a,u){return new Ub(t,n,o,s,a,u).compute(r,e)}function XG(r,e,t,n){if(!r.length)return;if(e.length===0){for(let s=0;s<r.length;++s)n.push(r.subarray(s,s+1));return}if(e.length===1){let s=e[0],a=r.indexOf(s);for(;a!==-1;){let u=r.subarray(0,a);(!t||u.length!==0)&&n.push(u),r=r.subarray(a+1),a=r.indexOf(s)}(!t||r.length!==0)&&n.push(r);return}let o=0;for(let s=0;s<r.length+1;s++)if(s===r.length||e.indexOf(r[s])!==-1){let a=r.subarray(o,s);(!t||a.length!==0)&&n.push(a),o=s+1}}function kl(r,e,t){let n=r.length,o=[],s=0,a=0,u=new Array(n);for(let m=0;m<n;++m){let f=o.length;XG(r[m],e,t,o);let d=o.length-f;u[m]=d,s+=d,a=Math.max(a,d)}let l=b.getArrayFromDType("int32",s*2),i=new Array(s),p=[n,a],c=0;for(let m=0;m<n;++m)for(let f=0;f<u[m];++f)l[c*2]=m,l[c*2+1]=f,i[c]=o[c],++c;return[l,i,p]}function El(r,e){let t=b.getArrayFromDType("int32",r.length);for(let n=0;n<r.length;++n)t[n]=b.fingerPrint64(r[n]).modulo(e).getLowBitsUnsigned();return t}var Wb=De(((r,e)=>r-e)),YG=su(((r,e,t,n)=>({real:r-t,imag:e-n}))),PRe=Pe("Sub",Wb,YG);function HT(r,e){let t=new Array(r.rank);for(let o=0;o<t.length;o++)t[o]=r.shape[o]*e[o];let n=he(t,r.dtype);for(let o=0;o<n.values.length;++o){let s=n.indexToLoc(o),a=new Array(r.rank);for(let l=0;l<a.length;l++)a[l]=s[l]%r.shape[l];let u=r.locToIndex(a);n.values[o]=r.values[u]}return n}var $l=(r,e)=>{let t=e.value-r.value;return t===0?r.index-e.index:t};function qT(r,e,t=0,n=r.length-1){for(;n>t;){if(n-t>600){let u=n-t+1,l=e-t+1,i=Math.log(u),p=.5*Math.exp(2*i/3),c=.5*Math.sqrt(i*p*(u-p)/u)*Math.sign(l-u/2),m=Math.max(t,Math.floor(e-l*p/u+c)),f=Math.min(n,Math.floor(e+(u-l)*p/u+c));qT(r,e,m,f)}let o=r[e],s=t,a=n;for(b.swap(r,t,e),$l(r[n],o)>0&&b.swap(r,t,n);s<a;){for(b.swap(r,s,a),s++,a--;$l(r[s],o)<0;)s=s+1;for(;$l(r[a],o)>0;)a=a-1}$l(r[t],o)===0?b.swap(r,t,a):(a=a+1,b.swap(r,a,n)),a<=e&&(t=a+1),e<=a&&(n=a-1)}}function KT(r,e,t,n,o){let s=e[e.length-1],[a,u]=[r.length/s,s],l=b.getTypedArrayFromDType(t,a*n),i=b.getTypedArrayFromDType("int32",a*n);for(let c=0;c<a;c++){let m=c*u,f=r.subarray(m,m+u),d=new Array(f.length);f.forEach((v,I)=>d[I]={value:v,index:I}),n<d.length&&(qT(d,n),d=d.slice(0,n)),o&&d.sort($l);let g=c*n,h=l.subarray(g,g+n),x=i.subarray(g,g+n);for(let v=0;v<n;v++)h[v]=d[v].value,x[v]=d[v].index}let p=e.slice();return p[p.length-1]=n,[he(p,t,l),he(p,"int32",i)]}function Al(r,e,t,n){let o=b.parseAxisParam(e,t)[0],s=[1,t[0],1];for(let d=0;d<o;d++)s[0]*=t[d];s[1]=t[o];for(let d=o+1;d<t.length;d++)s[2]*=t[d];let a=new Map,u=new Int32Array(t[o]),l=new mr(s,n,r),i=[],p=s[0]===1&&s[2]===1;for(let d=0;d<t[o];d++){let g;if(p)g=r[d].toString();else{let x=[];for(let v=0;v<s[0];v++)for(let I=0;I<s[2];I++)x.push(l.get(v,d,I));g=x.join(",")}let h=a.get(g);if(h!=null)u[d]=h;else{let x=a.size;a.set(g,x),u[d]=x,i.push(d)}}let c=s.slice();c[1]=a.size;let m=new mr(c,n);i.forEach((d,g)=>{for(let h=0;h<s[0];h++)for(let x=0;x<s[2];x++)m.set(l.get(h,d,x),h,g,x)});let f=t.slice();return f[o]=c[1],{outputValues:m.values,outputShape:f,indices:u}}var{addImpl:jT,bincountImpl:ef,bincountReduceImpl:XT,bitwiseAndImpl:YT,castImpl:QT,ceilImpl:ZT,concatImpl:JT,equalImpl:e1,expImpl:t1,expm1Impl:r1,floorImpl:n1,gatherNdImpl:o1,gatherV2Impl:s1,greaterImpl:a1,greaterEqualImpl:i1,lessImpl:u1,lessEqualImpl:l1,linSpaceImpl:p1,logImpl:c1,maxImpl:m1,maximumImpl:f1,minimumImpl:d1,multiplyImpl:h1,negImpl:g1,notEqualImpl:x1,prodImpl:y1,raggedGatherImpl:b1,raggedRangeImpl:w1,raggedTensorToTensorImpl:v1,rangeImpl:S1,rsqrtImpl:I1,scatterImpl:C1,sigmoidImpl:N1,simpleAbsImpl:tf,sliceImpl:T1,sparseFillEmptyRowsImpl:_1,sparseReshapeImpl:k1,sparseSegmentReductionImpl:rf,sqrtImpl:E1,staticRegexReplaceImpl:$1,stridedSliceImpl:A1,stringNGramsImpl:R1,stringSplitImpl:D1,stringToHashBucketFastImpl:F1,subImpl:O1,tileImpl:P1,topKImpl:M1,transposeImpl:ea,uniqueImpl:L1}=Gb;function zb(r,e){return["x","y","z","w","u","v"].slice(0,e).map(t=>`${r}.${t}`)}function Ke(r,e){return e===1?[r]:zb(r,e)}function B1(r,e){if(r===1)return"rc";let t="";for(let n=0;n<r;n++)t+=e[n],n<r-1&&(t+=",");return t}var nf=class{constructor(e){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.enableShapeUniforms=ke(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let t=Ke("rc",this.rank),n=ae(this.rank),o=this.getOutOfBoundsCondition(t),s=this.getSetup(t),a=this.getOutput(t);this.userCode=`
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
            rEdge || cEdge ? 0. : getA(${t[3]})`}};var iu=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=e,this.enableShapeUniforms=ke(this.outputShape.length);let n="";for(let o=0;o<4;o++){let s="thisRC = rc;";o%2===1&&(s+="thisRC.z += 1;"),o>1&&(s+="thisRC.y += 1;"),n+=`
        ${s}
        ${o>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${o}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${o>0?"}":""}
      `}this.userCode=`
      ${QG(t,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?Qi():Yi(e)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":e[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":e[2]};

        ${n}

        setOutput(result);
      }
    `}};function QG(r,e){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${e?XN(["r","c","d"],"inputShape"):Or(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var of=class{constructor(e){this.gpgpu=e,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(e,t,n){let o=U1(t,n),s=W1(e,o,n);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=V1(e,o,this.gpgpu.gl,this.gpgpu.textureConfig,n);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let l=this.freeTextures[s].pop();return this.usedTextures[s].push(l),l}let u;return o===gt.PACKED_2X2_FLOAT32?u=this.gpgpu.createPackedMatrixTexture(e[0],e[1]):o===gt.PACKED_2X2_FLOAT16?u=this.gpgpu.createFloat16PackedMatrixTexture(e[0],e[1]):o===gt.UNPACKED_FLOAT32?u=this.gpgpu.createFloat32MatrixTexture(e[0],e[1]):o===gt.UNPACKED_FLOAT16?u=this.gpgpu.createFloat16MatrixTexture(e[0],e[1]):o===gt.PACKED_4X1_UNSIGNED_BYTE&&(u=this.gpgpu.createUnsignedBytesMatrixTexture(e[0],e[1])),this.usedTextures[s].push(u),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),u}releaseTexture(e,t,n,o){if(this.freeTextures==null)return;let s=U1(n,o),a=W1(t,s,o);a in this.freeTextures||(this.freeTextures[a]=[]);let u=V1(t,s,this.gpgpu.gl,this.gpgpu.textureConfig,o),l=$().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");l!==-1&&this._numBytesAllocated>l?(this.gpgpu.deleteMatrixTexture(e.texture),this._numBytesAllocated-=u):(this.freeTextures[a].push(e),this.numFreeTextures++,this._numBytesFree+=u),this.numUsedTextures--;let i=this.usedTextures[a],p=i&&i.indexOf(e);if(p==null||p<0)throw new Error("Cannot release a texture that was never provided by this texture manager");i[p]=i[i.length-1],i.pop(),this.log()}log(){if(!this.logEnabled)return;let e=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${e})`);let t=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*t)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let e in this.freeTextures)this.freeTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});for(let e in this.usedTextures)this.usedTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function ZG(r,e){let t=r;if(e===t.R32F)return 4;if(e===t.R16F)return 2;if(e===t.RGBA32F)return 16;if(e===r.RGBA)return 16;if(e===t.RGBA16F)return 8;if(e===t.RGBA8)return 4;throw new Error(`Unknown internal format ${e}`)}function V1(r,e,t,n,o){let s=JG(e,n),a;if(o){let[l,i]=Qr(r[0],r[1]);a=l*i}else{let[l,i]=Ys(r[0],r[1]);a=l*i}let u=ZG(t,s);return a*u}function JG(r,e){switch(r){case gt.PACKED_2X2_FLOAT32:return xb(e);case gt.PACKED_2X2_FLOAT16:return yb(e);case gt.UNPACKED_FLOAT32:return db(e);case gt.UNPACKED_FLOAT16:return hb(e);case gt.PACKED_4X1_UNSIGNED_BYTE:return gb(e);default:throw new Error(`Unknown physical texture type ${r}`)}}function ez(r){return $().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?gt.PACKED_2X2_FLOAT32:gt.UNPACKED_FLOAT32:r?gt.PACKED_2X2_FLOAT16:gt.UNPACKED_FLOAT16}function U1(r,e){if(r===St.UPLOAD)return gt.PACKED_2X2_FLOAT32;if(r===St.RENDER||r==null)return ez(e);if(r===St.DOWNLOAD||r===St.PIXELS)return gt.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function W1(r,e,t){return`${r[0]}_${r[1]}_${e}_${t}`}var xt=class{constructor(e,t){this.variableNames=["A"],this.outputShape=e,this.enableShapeUniforms=ke(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${t}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},st="if (isnan(x)) return x;",G1="return x;",Hb="return abs(x);";var z1="return (x >= 0.0) ? x : (exp(x) - 1.0);",H1=st+`
  return (x < 0.0) ? 0.0 : x;
`,q1=st+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,Jr="return x;",K1="return 1.0 / (1.0 + exp(-1.0 * x));";var X1="return x;",Y1=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,Q1=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Z1=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,J1="return 1.0 / (1.0 + exp(-1.0 * x));",qt=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.enableShapeUniforms=ke(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${t}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var sf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=e,this.enableShapeUniforms=ke(this.outputShape.length);let t=e.length,n=Ke("rc",t),o=ae(t),s=B1(t,n),a=n.slice(-2),u=t<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${o} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${u}));
      }
    `}};var rz=Yr.whereImpl,nz=1e-7,oz=1e-4,af={};function sz(r){return r in af||(af[r]={}),af[r]}var az=$().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),iz=600;function uz(){return $().global.screen==null?1024:$().global.screen.height*$().global.screen.width*window.devicePixelRatio*iz/1024/1024}var Rl=class r extends sn{nextDataId(){return r.nextDataId++}constructor(e){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!$().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let t;if(e!=null){if(e instanceof nu)t=e;else{let n=or($().getNumber("WEBGL_VERSION"),e);t=new nu(n)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let n=or($().getNumber("WEBGL_VERSION"));t=new nu(n),this.binaryCache=sz($().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=t,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new of(this.gpgpu),this.numMBBeforeWarning=uz(),this.texData=new Ao(this,Ar())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(e,t,n,o,s,a){let u=this.makeTensorInfo(t,n),l=this.texData.get(u.dataId);l.isPacked=!1,l.texture={texture:e,texShape:[o,s]},l.texShape=[o,s];let i=wl(t),p=new vl(i,!1,a),c=this.runWebGLProgram(p,[u],n,[[o,s]]);return c.shape=t,l.texture=null,this.disposeIntermediateTensorInfo(u),c.dataId}write(e,t,n){if(($().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||$().getBool("DEBUG"))&&this.checkNumericalProblems(e),n==="complex64"&&e!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let o={id:this.nextDataId()};return this.texData.set(o,{shape:t,dtype:n,values:e,usage:St.UPLOAD,refCount:1}),o}refCount(e){return this.texData.has(e)?this.texData.get(e).refCount:0}incRef(e){let t=this.texData.get(e);t.refCount++}decRef(e){if(this.texData.has(e)){let t=this.texData.get(e);t.refCount--}}move(e,t,n,o,s){if($().getBool("DEBUG")&&this.checkNumericalProblems(t),o==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(e,{shape:n,dtype:o,values:t,usage:St.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(e){this.disposeData(e.dataId)}readSync(e){let t=this.texData.get(e),{values:n,dtype:o,complexTensorInfos:s,slice:a,shape:u,isPacked:l}=t;if(a!=null){let m;l?m=new qt(u,Jr):m=new xt(u,Jr);let f=this.runWebGLProgram(m,[{dataId:e,shape:u,dtype:o}],o),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(n!=null)return this.convertAndCacheOnCPU(e);if(o==="string")return n;let i=this.activeTimers!=null,p;i&&(p=b.now());let c;if(o==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);c=N.mergeRealAndImagArrays(m,f)}else c=this.getValuesFromTexture(e);return i&&(this.downloadWaitMs+=b.now()-p),this.convertAndCacheOnCPU(e,c)}async read(e){if(this.pendingRead.has(e)){let d=this.pendingRead.get(e);return new Promise(g=>d.push(g))}let t=this.texData.get(e),{values:n,shape:o,slice:s,dtype:a,complexTensorInfos:u,isPacked:l}=t;if(s!=null){let d;l?d=new qt(o,Jr):d=new xt(o,Jr);let g=this.runWebGLProgram(d,[{dataId:e,shape:o,dtype:a}],a),h=this.read(g.dataId);return this.disposeIntermediateTensorInfo(g),h}if(n!=null)return this.convertAndCacheOnCPU(e);if($().getBool("DEBUG")&&!$().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&$().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let i=null,p;if(a!=="complex64"&&$().get("WEBGL_BUFFER_SUPPORTED")){p=this.decode(e);let d=this.texData.get(p.dataId);i=this.gpgpu.createBufferFromTexture(d.texture.texture,...gl(o))}this.pendingRead.set(e,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let c;if(a==="complex64"){let d=await Promise.all([this.read(u.real.dataId),this.read(u.imag.dataId)]),g=d[0],h=d[1];c=N.mergeRealAndImagArrays(g,h)}else if(i==null)c=this.getValuesFromTexture(e);else{let d=b.sizeFromShape(o);c=this.gpgpu.downloadFloat32MatrixFromBuffer(i,d)}if(p!=null&&this.disposeIntermediateTensorInfo(p),i!=null){let d=this.gpgpu.gl;q(d,()=>d.deleteBuffer(i))}let m=this.convertAndCacheOnCPU(e,c),f=this.pendingRead.get(e);return this.pendingRead.delete(e),f.forEach(d=>d(m)),this.pendingDisposal.has(e)&&(this.pendingDisposal.delete(e),this.disposeData(e)&&Ar().removeDataId(e,this),this.pendingDeletes--),m}readToGPU(e,t={}){let n=this.texData.get(e),{values:o,shape:s,slice:a,dtype:u,isPacked:l,texture:i}=n;if(u==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let f;l?f=new qt(s,Jr):f=new xt(s,Jr);let d=this.runWebGLProgram(f,[{dataId:e,shape:s,dtype:u}],u),g=this.readToGPU(d,t);return this.disposeIntermediateTensorInfo(d),g}if(i==null)throw o!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let p=this.decode(e,t.customTexShape),c=Ar().makeTensorFromTensorInfo(p),m=this.texData.get(p.dataId);return Object.assign({tensorRef:c},m.texture)}bufferSync(e){let t=this.readSync(e.dataId);if(e.dtype==="string")try{let n=t.map(o=>b.decodeString(o));return he(e.shape,e.dtype,n)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return he(e.shape,e.dtype,t)}checkNumericalProblems(e){if(e!=null)for(let t=0;t<e.length;t++){let n=e[t];if(!EN(n))throw $().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${n} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${n} cannot be represented on this device.`)}}getValuesFromTexture(e){let{shape:t,dtype:n,isPacked:o}=this.texData.get(e),s=b.sizeFromShape(t);if($().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(e),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...gl(t)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let a=$().getBool("WEBGL_PACK")&&o===!0,u=a?wl(t):t,l=a?new Xm(u):new jm(u),i=this.runWebGLProgram(l,[{shape:u,dtype:n,dataId:e}],"float32"),p=this.texData.get(i.dataId),c=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(p.texture.texture,p.texShape[0],p.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(i),c}timerAvailable(){return $().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(e){let t=this.activeTimers,n=[],o=!1;this.programTimersStack==null?(this.programTimersStack=n,o=!0):this.activeTimers.push(n),this.activeTimers=n,e();let s=b.flatten(this.activeTimers.map(l=>l.query)).filter(l=>l!=null),a=b.flatten(this.activeTimers.map(l=>l.name)).filter(l=>l!=null);this.activeTimers=t,o&&(this.programTimersStack=null);let u={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if($().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let l=await Promise.all(s);u.kernelMs=b.sum(l),u.getExtraProfileInfo=()=>l.map((i,p)=>({name:a[p],ms:i})).map(i=>`${i.name}: ${i.ms}`).join(", ")}else u.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,u})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return $().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:b.now(),endMs:null}}endTimer(e){return $().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),e):(e.endMs=b.now(),e)}async getQueryTime(e){if($().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(e);let t=e;return t.endMs-t.startMs}disposeData(e,t=!1){if(this.pendingDisposal.has(e))return!1;if(!this.texData.has(e))return!0;if(t?this.texData.get(e).refCount=0:this.texData.get(e).refCount--,!t&&this.texData.get(e).refCount>0)return!1;if(this.pendingRead.has(e))return this.pendingDisposal.add(e),this.pendingDeletes++,!1;this.releaseGPUData(e);let{complexTensorInfos:n}=this.texData.get(e);return n!=null&&(this.disposeData(n.real.dataId,t),this.disposeData(n.imag.dataId,t)),this.texData.delete(e),!0}releaseGPUData(e){let{texture:t,dtype:n,texShape:o,usage:s,isPacked:a,slice:u}=this.texData.get(e),l=u&&u.origDataId||e,i=this.dataRefCount.get(l);i>1?this.dataRefCount.set(l,i-1):(this.dataRefCount.delete(l),t!=null&&(this.numBytesInGPU-=this.computeBytes(o,n),this.textureManager.releaseTexture(t,o,s,a)));let p=this.texData.get(e);p.texture=null,p.texShape=null,p.isPacked=!1,p.slice=null}getTexture(e){return this.uploadToGPU(e),this.texData.get(e).texture.texture}getDataInfo(e){return this.texData.get(e)}shouldExecuteOnCPU(e,t=az){return $().getBool("WEBGL_CPU_FORWARD")&&e.every(n=>this.texData.get(n.dataId).texture==null&&b.sizeFromShape(n.shape)<t)}getGPGPUContext(){return this.gpgpu}where(e){N.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let t=e.dataSync();return rz(e.shape,t)}packedUnaryOp(e,t,n){let o=new qt(e.shape,t),s=this.compileAndRun(o,[e],n);return Ar().makeTensorFromTensorInfo(s)}abs(e){if(this.shouldExecuteOnCPU([e])&&e.dtype!=="complex64"){let o=tf(this.texData.get(e.dataId).values);return this.makeOutput(e.shape,e.dtype,o)}if($().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(e,Hb,e.dtype);let t=new xt(e.shape,Hb),n=this.compileAndRun(t,[e]);return Ar().makeTensorFromTensorInfo(n)}makeTensorInfo(e,t,n){let o;if(t==="string"&&n!=null&&n.length>0&&b.isString(n[0])){let s=n.map(a=>b.encodeString(a));o=this.write(s,e,t)}else o=this.write(n,e,t);return this.texData.get(o).usage=null,{dataId:o,shape:e,dtype:t}}makeOutput(e,t,n){return Ar().makeTensorFromTensorInfo(this.makeTensorInfo(e,t,n),this)}unpackTensor(e){let t=new sf(e.shape);return this.runWebGLProgram(t,[e],e.dtype)}packTensor(e){let t=new nf(e.shape);return this.runWebGLProgram(t,[e],e.dtype,null,!0)}packedReshape(e,t){let n=[wo(e.shape),...vo(e.shape)],o={dtype:e.dtype,shape:n,dataId:e.dataId},s=[wo(t),...vo(t)],a=new iu(s,n),u=!0,l=[n],i=this.runWebGLProgram(a,[o],e.dtype,l,u);return{dataId:i.dataId,shape:t,dtype:i.dtype}}decode(e,t){let n=this.texData.get(e),{isPacked:o,shape:s,dtype:a}=n;if(t!=null){let m=b.sizeFromShape(s),f=t[0]*t[1]*4;b.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let u=wl(s),l;o?l=new Km(u):l=new qm(u);let i=!0,p=[t??gl(u)],c=this.runWebGLProgram(l,[{shape:u,dtype:a,dataId:e}],a,p,i,t);return{dtype:a,shape:s,dataId:c.dataId}}runWebGLProgram(e,t,n,o,s=!1,a){let u=this.makeTensorInfo(e.outputShape,n),l=this.texData.get(u.dataId);if(e.packedOutput&&(l.isPacked=!0),e.outPackingScheme===bo.DENSE){let x=a??gl(e.outputShape);l.texShape=x.map(v=>v*2)}if(e.outTexUsage!=null&&(l.usage=e.outTexUsage),b.sizeFromShape(u.shape)===0)return l.values=b.getTypedArrayFromDType(u.dtype,0),u;let i=[],p=t.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let v=this.texData.get(x.dataId);if(v.texture==null){if(!e.packedInputs&&b.sizeFromShape(x.shape)<=$().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:v.values};e.packedInputs&&(v.isPacked=!0,v.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!v.isPacked!=!!e.packedInputs)x=v.isPacked?this.unpackTensor(x):this.packTensor(x),i.push(x),v=this.texData.get(x.dataId);else if(v.isPacked&&!Qs(v.shape,x.shape)){let I=x,T=x.shape;x.shape=v.shape,x=this.packedReshape(x,T),i.push(x),v=this.texData.get(x.dataId),I.shape=T}return{shape:x.shape,texData:v,isUniform:!1}});this.uploadToGPU(u.dataId);let c={shape:u.shape,texData:l,isUniform:!1},m=nT(e,p,c),f=this.getAndSaveBinary(m,()=>tT(this.gpgpu,e,p,c)),d=this.activeTimers!=null,g;d&&(g=this.startTimer()),$().get("ENGINE_COMPILE_ONLY")||rT(this.gpgpu,f,p,c,o),i.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(g=this.endTimer(g),this.activeTimers.push({name:e.constructor.name,query:this.getQueryTime(g)}));let h=$().getNumber("WEBGL_FLUSH_THRESHOLD");if(h>0){let x=b.now();x-this.lastGlFlushTime>h&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!$().getBool("WEBGL_LAZILY_UNPACK")&&l.isPacked&&s===!1){let x=this.unpackTensor(u);return this.disposeIntermediateTensorInfo(u),x}return u}compileAndRun(e,t,n,o,s=!1){return n=n||t[0].dtype,this.runWebGLProgram(e,t,n,o,s)}getAndSaveBinary(e,t){return e in this.binaryCache||(this.binaryCache[e]=t()),this.binaryCache[e]}getTextureManager(){return this.textureManager}dispose(){this.disposed||($().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(t=>{this.gpgpu.deleteProgram(this.binaryCache[t].webGLProgram),delete this.binaryCache[t]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=ie(()=>{if(!$().get("WEBGL_RENDER_FLOAT32_ENABLED")){let e=$().getBool("DEBUG");$().set("DEBUG",!1);let t=this.abs(ee(1e-8)).dataSync()[0];if($().set("DEBUG",e),t>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?nz:oz}uploadToGPU(e){let t=this.texData.get(e),{shape:n,dtype:o,values:s,texture:a,usage:u,isPacked:l}=t;if(a!=null)return;let i=this.activeTimers!=null,p;i&&(p=b.now());let c=t.texShape;if(c==null&&(c=WN(n,l),t.texShape=c),s!=null){let m=wl(n),f,d=c[1],g=c[0],h=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(l||!h)&&([d,g]=Qr(c[0],c[1])),l?f=new Ym(m,h):f=new vl(m,h);let x=h?[g,d]:c,v=this.makeTensorInfo(x,o),I=this.texData.get(v.dataId);h?I.usage=St.PIXELS:I.usage=St.UPLOAD,I.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(v.dataId),d,g,s);let T=[[g,d]],A=this.runWebGLProgram(f,[v],o,T,!0),D=this.texData.get(A.dataId);t.texShape=D.texShape,t.isPacked=D.isPacked,t.usage=D.usage,$().get("ENGINE_COMPILE_ONLY")?this.disposeData(A.dataId):(t.texture=D.texture,t.values=null,this.texData.delete(A.dataId)),this.disposeIntermediateTensorInfo(v),i&&(this.uploadWaitMs+=b.now()-p)}else{let m=this.acquireTexture(c,u,o,l);t.texture=m}}convertAndCacheOnCPU(e,t){let n=this.texData.get(e),{dtype:o}=n;return t!=null&&(n.values=lz(t,o)),n.values}acquireTexture(e,t,n,o){if(this.numBytesInGPU+=this.computeBytes(e,n),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(e,t,o)}computeBytes(e,t){return e[0]*e[1]*b.bytesPerElement(t)}checkCompileCompletion(){for(let[,e]of Object.entries(this.binaryCache))this.checkCompletion_(e)}async checkCompileCompletionAsync(){let e=[];if(this.gpgpu.parallelCompilationExtension){for(let[,t]of Object.entries(this.binaryCache))e.push(this.checkCompletionAsync_(t));return Promise.all(e)}else{for(let[,t]of Object.entries(this.binaryCache)){let n=new Promise(o=>{try{this.checkCompletion_(t),o(!0)}catch(s){throw s}});e.push(n)}return Promise.all(e)}}async checkCompletionAsync_(e){return this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(e):(await $y(),this.checkCompletionAsync_(e))}checkCompletion_(e){if(this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(e.webGLProgram)),this.gpgpu.gl.getShaderParameter(e.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(lb(e.source,this.gpgpu.gl.getShaderInfoLog(e.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let e of Object.values(this.binaryCache)){this.gpgpu.buildVao(e.webGLProgram);let{variablesLocations:t,customUniformLocations:n,infLoc:o,nanLoc:s,outShapeLocation:a,outShapeStridesLocation:u,outTexShapeLocation:l}=fb(this.gpgpu,e.program,e.webGLProgram);e.variablesLocations=t,e.customUniformLocations=n,e.infLoc=o,e.nanLoc=s,e.outShapeLocation=a,e.outShapeStridesLocation=u,e.outTexShapeLocation=l}}createTensorFromGPUData(e,t,n){e.channels=e.channels||"RGBA";let{texture:o,height:s,width:a,channels:u}=e,l=Ar().backend;if(!l.gpgpu.gl.isTexture(o))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let i=l.writeTexture(o,t,n,s,a,u);return Ar().makeTensorFromDataId(i,t,n,l)}};Rl.nextDataId=0;function lz(r,e){if(e==="float32"||e==="complex64")return r;if(e==="int32"||e==="bool"){let t=e==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let n=0;n<t.length;++n)t[n]=Math.round(r[n]);return t}else throw new Error(`Unknown dtype ${e}`)}no.isBrowser()&&sc("webgl",()=>new Rl,2);var uu=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var Kt=class{constructor(e,t,n){this.variableNames=["A","B"],this.outputShape=N.assertAndGetBroadcastShape(t,n),this.enableShapeUniforms=ke(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${e}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var ar=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var sr=class{constructor(e,t,n,o=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=N.assertAndGetBroadcastShape(t,n);let s=this.outputShape.length;this.enableShapeUniforms=ke(s);let a="";if(o)if(s===0||b.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${ae(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let l=Ke("coords",s);this.enableShapeUniforms?a+=`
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
    `}};function je(r){let{inputs:e,backend:t}=r,{x:n}=e;return t.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}var e_={kernelName:ln,backendName:"webgl",kernelFunc:je};function jt(r){let{inputs:e,backend:t}=r,{real:n,imag:o}=e,s=t.makeTensorInfo(n.shape,"complex64"),a=t.texData.get(s.dataId),u=je({inputs:{x:n},backend:t}),l=je({inputs:{x:o},backend:t});return a.complexTensorInfos={real:u,imag:l},s}var t_={kernelName:Ou,backendName:"webgl",kernelFunc:jt};var qb="return (a < 0.) ? b * a : a;",Kb=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function pz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{alpha:s}=n,a=t.makeTensorInfo([],"float32",b.createScalarValue(s,"float32")),u=$().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new sr(Kb,o.shape,a.shape):new Kt(qb,o.shape,a.shape),l=t.runWebGLProgram(u,[o,a],"float32");return t.disposeIntermediateTensorInfo(a),l}var r_={kernelName:Jo,backendName:"webgl",kernelFunc:pz};var jb="return (a < 0.) ? b * a : a;",Xb=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function cz(r){let{inputs:e,backend:t}=r,{x:n,alpha:o}=e,s=$().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new sr(Xb,n.shape,o.shape):new Kt(jb,n.shape,o.shape);return t.runWebGLProgram(s,[n,o],"float32")}var n_={kernelName:ps,backendName:"webgl",kernelFunc:cz};var _r="if (isnan(x)) return x;";function Y({opSnippet:r,packedOpSnippet:e,cpuKernelImpl:t,dtype:n}){return({inputs:o,backend:s})=>{let{x:a}=o,u=s,l=n||a.dtype;if(u.shouldExecuteOnCPU([a])&&t!=null){let c=u.texData.get(a.dataId),m=t(c.values,l);return u.makeTensorInfo(a.shape,l,m)}let i=$().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&e!=null,p;return i?p=new qt(a.shape,e):p=new xt(a.shape,r),u.runWebGLProgram(p,[a],l)}}function Te({opSnippet:r,packedOpSnippet:e,checkOutOfBounds:t=!1,supportsComplex:n=!1,cpuKernelImpl:o,dtype:s}){return({inputs:a,backend:u})=>{let{a:l,b:i}=a,p=u;if(n&&l.dtype==="complex64"){let d=p.texData.get(l.dataId),g=p.texData.get(i.dataId),[h,x]=[[d.complexTensorInfos.real,g.complexTensorInfos.real],[d.complexTensorInfos.imag,g.complexTensorInfos.imag]].map(I=>{let[T,k]=I,A={dataId:T.dataId,dtype:T.dtype,shape:l.shape},D={dataId:k.dataId,dtype:k.dtype,shape:i.shape},F=new Kt(r,l.shape,i.shape);return p.runWebGLProgram(F,[A,D],kt(T.dtype,k.dtype))}),v=jt({inputs:{real:h,imag:x},backend:p});return p.disposeIntermediateTensorInfo(h),p.disposeIntermediateTensorInfo(x),v}let c=s||kt(l.dtype,i.dtype);if((l.dtype==="string"||i.dtype==="string"||p.shouldExecuteOnCPU([l,i]))&&o!=null){let d=p.texData.get(l.dataId).values,g=p.texData.get(i.dataId).values,h=l.dtype==="string"?N.fromUint8ToStringArray(d):d,x=l.dtype==="string"?N.fromUint8ToStringArray(g):g,[v,I]=o(l.shape,i.shape,h,x,c),T=p.makeTensorInfo(I,c),k=p.texData.get(T.dataId);return k.values=v,T}let m=$().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&e!=null,f;return m?f=new sr(e,l.shape,i.shape,t):f=new Kt(r,l.shape,i.shape),p.runWebGLProgram(f,[l,i],c)}}function Sn(r,e=!1){if(r==="linear")return e?X1:G1;if(r==="relu")return e?Q1:H1;if(r==="elu")return e?Y1:z1;if(r==="relu6")return e?Z1:q1;if(r==="prelu")return e?Xb:jb;if(r==="leakyrelu")return e?Kb:qb;if(r==="sigmoid")return e?J1:K1;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var lu=class{constructor(e,t,n,o=!1,s=!1,a=!1,u=null,l=!1,i=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=n,this.enableShapeUniforms=ke(this.outputShape.length);let p=o?e[1]:e[2],c=Math.ceil(p/2),m=o?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=o?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],g=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],h="",x="";u&&(l?h=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${u}
        }`:i?h=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${u}
        }`:h=`vec4 activation(vec4 x) {
          ${u}
        }`,x="result = activation(result);");let v=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),l&&this.variableNames.push("preluActivationWeights"),i&&this.variableNames.push("leakyreluAlpha");let I="rc.x",T="rc.x";e[0]<t[0]?I=`imod(rc.x, ${e[0]})`:t[0]<e[0]&&(T=`imod(rc.x, ${t[0]})`),this.userCode=`
      ${h}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${c}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${I};
        int batchB = ${T};
        for (int i = 0; i < ${c}; i++) {
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${g[0]});
          result += (${d[1]} * ${g[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${v}

        ${x}

        setOutput(result);
      }
    `}};var Yb={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},Dl=class{constructor(e,t,n){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=N.assertAndGetBroadcastShape(t,n),this.userCode=`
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
    `}};var o_="return a * b;";function Fl(r){let{inputs:e,backend:t}=r,{a:n,b:o}=e,s=N.upcastType(n.dtype,o.dtype);if(n.dtype==="complex64"){let u=t.texData.get(n.dataId),l=t.texData.get(o.dataId),i=new Dl(Yb.REAL,n.shape,o.shape),p=new Dl(Yb.IMAG,n.shape,o.shape),c=[{dataId:u.complexTensorInfos.real.dataId,dtype:u.complexTensorInfos.real.dtype,shape:n.shape},{dataId:u.complexTensorInfos.imag.dataId,dtype:u.complexTensorInfos.imag.dtype,shape:n.shape},{dataId:l.complexTensorInfos.real.dataId,dtype:l.complexTensorInfos.real.dtype,shape:o.shape},{dataId:l.complexTensorInfos.imag.dataId,dtype:l.complexTensorInfos.imag.dtype,shape:o.shape}],m=t.runWebGLProgram(i,c,"float32"),f=t.runWebGLProgram(p,c,"float32"),d=jt({inputs:{real:m,imag:f},backend:t});return t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(f),d}if(t.shouldExecuteOnCPU([n,o])){let u=t.texData.get(n.dataId),l=t.texData.get(o.dataId),[i,p]=h1(n.shape,o.shape,u.values,l.values,s),c=t.makeTensorInfo(p,s),m=t.texData.get(c.dataId);return m.values=i,c}let a;return $().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new sr(o_,n.shape,o.shape):a=new Kt(o_,n.shape,o.shape),t.runWebGLProgram(a,[n,o],s)}var s_={kernelName:zn,backendName:"webgl",kernelFunc:Fl};function a_(r,e,t){let n=[wo(r.shape),...vo(r.shape)],o={dtype:r.dtype,shape:n,dataId:r.dataId},s=[wo(e),...vo(e)],a=new iu(s,n),u=!0,l=[n],i=t.runWebGLProgram(a,[o],r.dtype,l,u);return{dataId:i.dataId,shape:e,dtype:i.dtype}}function V(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{shape:s}=n,a=t,u=b.sizeFromShape(o.shape),l=b.inferFromImplicitShape(s,u),i=b.sizeFromShape(l);b.assert(u===i,()=>`The new shape (${l}) has ${i} elements and the old shape (${o.shape}) has ${u} elements. The new shape and old shape must have the same number of elements.`);let p=a.texData.get(o.dataId);return p.isPacked&&!Qs(o.shape,l)&&!(p.texture!==null&&Qs(p.shape,l))?a_(o,l,a):(a.incRef(o.dataId),{dataId:o.dataId,shape:l,dtype:o.dtype})}var i_={kernelName:ri,backendName:"webgl",kernelFunc:V};var Ol=class{constructor(e,t){this.variableNames=["x"];let{windowSize:n,batchSize:o,inSize:s,outSize:a}=e;this.outputShape=[o,a];let u=Math.floor(n/4)*4,l=n%4,i="sumValue += dot(values, ones);";if(t!=null){let c=1/t;i=`sumValue += dot(values * ${b.isInt(c)?c.toPrecision(2):c}, ones);`}let p="";s%n>0&&(p=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${p}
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
    `}};var uf=class{constructor(e,t){this.variableNames=["x"];let{windowSize:n,batchSize:o,inSize:s,outSize:a}=e;this.outputShape=[o,a];let u="0.0",l="";t==="prod"?u="1.0":t==="min"?(u="1.0 / 1e-20",l="min"):t==="max"&&(u="-1.0 / 1e-20",l="max");let i=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="sum"?i="sumValue":t==="prod"?i="prodValue":t==="all"?i="allValue":t==="any"&&(i="anyValue");let p=Math.floor(n/4)*4,c=n%4,m=`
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
    `,f="vec4";t==="all"?(u="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):t==="any"&&(u="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%n>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${u};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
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

        for (int i = 0; i < ${p}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${p};
        if (${c===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${c===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${c===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${i});
      }
    `}};function fz(r){let e=[];for(;e.length===0||e[e.length-1].outSize!==1;){let t=e.length?e[e.length-1].outSize:r[1],n=N.computeOptimalWindowSize(t);e.push({inSize:t,windowSize:n,outSize:Math.ceil(t/n)})}return e}function ir(r,e,t,n){let o=fz(r.shape),s=r;for(let a=0;a<o.length;a++){let{inSize:u,windowSize:l,outSize:i}=o[a],p,c;t==="mean"?p=a===0?new Ol({windowSize:l,inSize:u,batchSize:r.shape[0],outSize:i},u):new Ol({windowSize:l,inSize:u,batchSize:r.shape[0],outSize:i}):p=new uf({windowSize:l,inSize:u,batchSize:r.shape[0],outSize:i},t),c=s,s=n.runWebGLProgram(p,[s],e),c.dataId!==r.dataId&&n.disposeIntermediateTensorInfo(c)}return s}var lf=class{constructor(e,t){this.variableNames=["A"];let n=new Array(e.length);for(let a=0;a<n.length;a++)n[a]=e[t[a]];this.outputShape=n,this.rank=n.length;let o=ae(this.rank),s=dz(t);this.userCode=`
    void main() {
      ${o} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function dz(r){let e=r.length;if(e>6)throw Error(`Transpose for rank ${e} is not yet supported`);let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],n=new Array(e);for(let o=0;o<r.length;o++)n[r[o]]=t[o];return n.join()}var pf=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let n=new Array(e.length);for(let p=0;p<n.length;p++)n[p]=e[t[p]];if(this.outputShape=n,this.rank=n.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let o=ae(this.rank),s=zb("rc",this.rank),a=new Array(this.rank);for(let p=0;p<t.length;p++)a[t[p]]=s[p];let u=`vec2(${a.slice(-2).join()})`,l=`++${s[this.rank-1]} < ${n[this.rank-1]}`,i=`getChannel(getA(${a.join()}), ${u})`;this.userCode=`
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
    `}};function So(r,e,t){let n=$().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new pf(r.shape,e):new lf(r.shape,e);return t.runWebGLProgram(n,[r],r.dtype)}function u_(r,e,t,n){let o=e,s=r.shape.length,a=b.parseAxisParam(o,r.shape),u=a,l=N.getAxesPermutation(u,s),i=l!=null,p=r;i&&(p=So(r,l,n),u=N.getInnerMostAxes(u.length,s)),N.assertAxesAreInnerMostDims("sum",u,s);let[c,m]=N.computeOutAndReduceShapes(p.shape,u),f=c;t&&(f=N.expandShapeToKeepDim(c,a));let d=b.sizeFromShape(m),h=b.sizeFromShape(r.shape)/d,x=V({inputs:{x:p},attrs:{shape:[h,d]},backend:n}),v=As(r.dtype),I=ir(x,v,"sum",n),T=V({inputs:{x:I},attrs:{shape:f},backend:n});return n.disposeIntermediateTensorInfo(x),n.disposeIntermediateTensorInfo(I),i&&n.disposeIntermediateTensorInfo(p),T}function ta(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n;return u_(o,s,a,t)}var l_={kernelName:"Sum",backendName:"webgl",kernelFunc:ta};function Me(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{perm:s}=n,a=t,u=o.shape.length,l=new Array(u);for(let p=0;p<l.length;p++)l[p]=o.shape[s[p]];let i;if(a.shouldExecuteOnCPU([o])){let c=a.texData.get(o.dataId).values,m=ea(c,o.shape,o.dtype,s,l);i=a.makeTensorInfo(l,o.dtype);let f=a.texData.get(i.dataId);f.values=m}else i=So(o,s,a);return i}var p_={kernelName:cn,backendName:"webgl",kernelFunc:Me};var Qb=1e3;function ra({a:r,b:e,transposeA:t,transposeB:n,backend:o,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:u=0,activation:l=null}){let i=r.shape.length,p=e.shape.length,c=t?r.shape[i-2]:r.shape[i-1],m=n?e.shape[p-1]:e.shape[p-2],f=t?r.shape[i-1]:r.shape[i-2],d=n?e.shape[p-2]:e.shape[p-1],g=r.shape.slice(0,-2),h=e.shape.slice(0,-2),x=b.sizeFromShape(g),v=b.sizeFromShape(h),T=Sr.assertAndGetBroadcastShape(r.shape.slice(0,-2),e.shape.slice(0,-2)).concat([f,d]);b.assert(c===m,()=>`Error in matMul: inner shapes (${c}) and (${m}) of Tensors with shapes ${r.shape} and ${e.shape} and transposeA=${t} and transposeB=${n} must match.`);let k=t?[x,c,f]:[x,f,c],A=n?[v,d,m]:[v,m,d],D=V({inputs:{x:r},backend:o,attrs:{shape:k}}),F=V({inputs:{x:e},backend:o,attrs:{shape:A}}),R=[D,F],O=Math.max(x,v),B=t?D.shape[1]:D.shape[2],G=s!=null,K=a!=null,oe=l==="leakyrelu",ue=l!=null?Sn(l,!0):null,Ee=G||K||oe||ue!=null,le;if((f===1||d===1)&&B>Qb&&Ee===!1){let Xe=D,ut=F;t&&(Xe=Me({inputs:{x:D},backend:o,attrs:{perm:[0,2,1]}}),R.push(Xe)),n&&(ut=Me({inputs:{x:F},backend:o,attrs:{perm:[0,2,1]}}),R.push(ut));let $t=d!==1,Je=d===1,nt=Xe;$t&&(nt=V({inputs:{x:Xe},backend:o,attrs:{shape:[O,B,1]}}),R.push(nt));let Re=d===1?2:1,yr=ut;Je&&(yr=V({inputs:{x:ut},backend:o,attrs:{shape:[O,1,B]}}),R.push(yr));let ur=Fl({inputs:{a:nt,b:yr},backend:o});le=ta({inputs:{x:ur},backend:o,attrs:{axis:Re,keepDims:!0}}),R.push(ur)}else{let Xe=kt(r.dtype,e.dtype),ut=new lu(k,A,[O,f,d],t,n,G,ue,K,oe),$t=[D,F];if(s!=null&&$t.push(s),K&&$t.push(a),oe){let Je=o.makeTensorInfo([],"float32",b.createScalarValue(u,"float32"));$t.push(Je),R.push(Je)}le=o.runWebGLProgram(ut,$t,Xe)}let Ae=V({inputs:{x:le},backend:o,attrs:{shape:T}});R.push(le);for(let Xe of R)o.disposeIntermediateTensorInfo(Xe);return Ae}function hz(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s,bias:a,preluActivationWeights:u}=e,{transposeA:l,transposeB:i,activation:p,leakyreluAlpha:c}=n;return ra({a:o,b:s,transposeA:l,transposeB:i,backend:t,bias:a,preluActivationWeights:u,leakyreluAlpha:c,activation:p})}var c_={kernelName:Qn,backendName:"webgl",kernelFunc:hz};var m_="return abs(x);";function gz(r){let{inputs:e,backend:t}=r,{x:n}=e;if(t.shouldExecuteOnCPU([n])&&n.dtype!=="complex64"){let s=t.texData.get(n.dataId),a=tf(s.values);return t.makeTensorInfo(n.shape,n.dtype,a)}let o;return $().getBool("WEBGL_PACK_UNARY_OPERATIONS")?o=new qt(n.shape,m_):o=new xt(n.shape,m_),t.runWebGLProgram(o,[n],n.dtype)}var f_={kernelName:"Abs",backendName:"webgl",kernelFunc:gz};var xz=st+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,yz=Y({opSnippet:xz}),d_={kernelName:Sa,backendName:"webgl",kernelFunc:yz};var bz=st+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,wz=Y({opSnippet:bz}),h_={kernelName:Ia,backendName:"webgl",kernelFunc:wz};var g_="return a + b;",vz=Te({opSnippet:g_,packedOpSnippet:g_,supportsComplex:!0,cpuKernelImpl:jT}),x_={kernelName:"Add",backendName:"webgl",kernelFunc:vz};var cf=class{constructor(e,t){this.outputShape=[],this.outputShape=e,this.variableNames=t.map((s,a)=>`T${a}`);let n=[];this.variableNames.forEach(s=>{n.push(`float v${s} = get${s}AtOutCoords();`)});let o=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${n.join(`
        `)}

        float result = ${o};
        setOutput(result);
      }
    `}};var mf=class{constructor(e,t){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.variableNames=t.map((s,a)=>`T${a}`);let n=[];this.variableNames.forEach(s=>{n.push(`vec4 v${s} = get${s}AtOutCoords();`)});let o=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${n.join(`
        `)}

        vec4 result = ${o};
        setOutput(result);
      }
    `}};function ff(r){let{inputs:e,backend:t}=r,n=e;if(n.length===1)return je({inputs:{x:n[0]},backend:t});if(n.length>$().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let l=Math.floor(n.length/2),i=ff({inputs:n.slice(0,l),backend:t}),p=ff({inputs:n.slice(l),backend:t});return ff({inputs:[i,p],backend:t})}let o=n.map(l=>l.dtype).reduce((l,i)=>kt(l,i)),s=n.map(l=>l.shape),u=$().getBool("WEBGL_PACK")?new mf(n[0].shape,s):new cf(n[0].shape,s);return t.runWebGLProgram(u,n,o)}var y_={kernelName:Oo,backendName:"webgl",kernelFunc:ff};function Sz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n,u=o.shape.length,l=b.parseAxisParam(s,o.shape),i=l,p=N.getAxesPermutation(i,u),c=o;p!=null&&(c=Me({inputs:{x:o},backend:t,attrs:{perm:p}}),i=N.getInnerMostAxes(i.length,u)),N.assertAxesAreInnerMostDims("all",i,u);let[m,f]=N.computeOutAndReduceShapes(c.shape,i),d=b.sizeFromShape(f),g=V({inputs:{x:c},backend:t,attrs:{shape:[-1,d]}}),h=ir(g,g.dtype,"all",t),x;if(a){let v=N.expandShapeToKeepDim(m,l);x=V({inputs:{x:h},backend:t,attrs:{shape:v}})}else x=V({inputs:{x:h},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(h),p!=null&&t.disposeIntermediateTensorInfo(c),x}var b_={kernelName:"All",backendName:"webgl",kernelFunc:Sz};function Iz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n,u=o.shape.length,l=b.parseAxisParam(s,o.shape),i=l,p=N.getAxesPermutation(i,u),c=o;p!=null&&(c=Me({inputs:{x:o},backend:t,attrs:{perm:p}}),i=N.getInnerMostAxes(i.length,u)),N.assertAxesAreInnerMostDims("any",i,u);let[m,f]=N.computeOutAndReduceShapes(c.shape,i),d=b.sizeFromShape(f),g=V({inputs:{x:c},backend:t,attrs:{shape:[-1,d]}}),h=ir(g,g.dtype,"any",t),x;if(a){let v=N.expandShapeToKeepDim(m,l);x=V({inputs:{x:h},backend:t,attrs:{shape:v}})}else x=V({inputs:{x:h},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(h),p!=null&&t.disposeIntermediateTensorInfo(c),x}var w_={kernelName:"Any",backendName:"webgl",kernelFunc:Iz};var df=class{constructor(e,t,n){this.variableNames=["A"];let{windowSize:o,batchSize:s,outSize:a}=e;n||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let u=t==="max"?">":"<",l=n?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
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
    `}};var hf=class{constructor(e,t,n,o){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,b.assert(e.length>2,()=>`Packed arg${n.charAt(0).toUpperCase()+n.slice(1)} supports only inputs with rank above 2.`);let s=e[e.length-1],a=Math.ceil(s/t);this.outputShape=e.slice(0,-1),a>1&&this.outputShape.push(a),o||this.variableNames.push("bestIndicesA");let u=this.outputShape,l=u.length,i=ae(l),p=Ke("coords",l),c,m;if(a===1){m=l+1;let F=ae(m);c=`
        ${F} sourceLocR = ${F}(${p.join()}, 0);
        ++${p[l-1]};
        ${F} sourceLocG = ${F}(${p.join()}, 0);
        ++${p[l-2]};
        ${F} sourceLocA = ${F}(${p.join()}, 0);
        --${p[l-1]};
        ${F} sourceLocB = ${F}(${p.join()}, 0);
        --${p[l-2]};`}else m=l,c=`
        ${i} sourceLocR = coords;
        ++${p[l-1]};
        ${i} sourceLocG = coords;
        ++${p[l-2]};
        ${i} sourceLocA = coords;
        --${p[l-1]};
        ${i} sourceLocB = coords;
        --${p[l-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],g=f.map(F=>"int "+F),h=Ke("sourceLocR",m-1).concat("inIdx.r"),x=Ke("sourceLocG",m-1).concat("inIdx.g"),v=Ke("sourceLocB",m-1).concat("inIdx.b"),I=Ke("sourceLocA",m-1).concat("inIdx.a"),T=n==="max"?"greaterThan":"lessThan",k=o?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${h.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${v.join()}),
                             getBestIndicesAChannel(${I.join()})));`,A=`vec4(
            getAChannel(${h.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${v.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${I.join()}) : 0.)`,D=o?"":`
      float getBestIndicesAChannel(${g.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${g.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${D}
      void main() {
        ${i} coords = getOutputCoords();
        bool hasNextCol = ${p[l-1]} < ${u[l-1]-1};
        bool hasNextRow = ${p[l-2]} < ${u[l-2]-1};
        ${c}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${t};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${A};

        for (int i = 0; i < ${t}; i++) {
          inIdx = srcIdx;
          ${k}
          vec4 candidate = ${A};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${T}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function v_(r,e,t,n=null){let o=e.shape[0],s=e.shape[1];n!=null&&(o=n.shape[0],s=n.shape[1]);let a=N.computeOptimalWindowSize(s),u={windowSize:a,inSize:s,batchSize:o,outSize:Math.ceil(s/a)},l=new df(u,t,n==null),i=[e];n!=null&&i.push(n);let p=r.runWebGLProgram(l,i,"int32");if(p.shape[1]===1)return p;let c=v_(r,e,t,p);return r.disposeIntermediateTensorInfo(p),c}function S_(r,e,t,n=null){let o=n!=null?n.shape:e.shape,s=o[o.length-1],a=N.computeOptimalWindowSize(s),u=new hf(o,a,t,n==null),l=n==null?[e]:[e,n],i=r.runWebGLProgram(u,l,"int32");if(i.shape.length===e.shape.length){let p=S_(r,e,t,i);return r.disposeIntermediateTensorInfo(i),p}return i}function gf(r,e,t,n){let o=[t];if(N.assertAxesAreInnerMostDims("arg"+n.charAt(0).toUpperCase()+n.slice(1),o,e.shape.length),!$().getBool("WEBGL_PACK_REDUCE")||e.shape.length<=2){let s=[],a=r.texData.get(e.dataId),u=a!==null&&a.isPacked,l=e;u&&(l=r.unpackTensor(e),s.push(l));let[i,p]=N.computeOutAndReduceShapes(l.shape,o),c=b.sizeFromShape(p),m=V({inputs:{x:l},backend:r,attrs:{shape:[-1,c]}});s.push(m);let f=v_(r,m,n);s.push(f);let d=V({inputs:{x:f},backend:r,attrs:{shape:i}});return s.forEach(g=>r.disposeIntermediateTensorInfo(g)),d}return S_(r,e,n)}function Cz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s}=n,a=b.parseAxisParam(s,o.shape),u=N.getAxesPermutation(a,o.shape.length),l=o,i=[];u!=null&&(l=Me({inputs:{x:o},backend:t,attrs:{perm:u}}),i.push(l),a=N.getInnerMostAxes(a.length,l.shape.length)),N.assertAxesAreInnerMostDims("argMax",[a[0]],l.shape.length);let p=gf(t,l,a[0],"max");return i.forEach(c=>t.disposeIntermediateTensorInfo(c)),p}var I_={kernelName:Ca,backendName:"webgl",kernelFunc:Cz};function Nz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s}=n,a=b.parseAxisParam(s,o.shape),u=N.getAxesPermutation(a,o.shape.length),l=o,i=[];u!=null&&(l=Me({inputs:{x:o},backend:t,attrs:{perm:u}}),i.push(l),a=N.getInnerMostAxes(a.length,l.shape.length)),N.assertAxesAreInnerMostDims("argMin",[a[0]],l.shape.length);let p=gf(t,l,a[0],"min");return i.forEach(c=>t.disposeIntermediateTensorInfo(c)),p}var C_={kernelName:Na,backendName:"webgl",kernelFunc:Nz};var Tz=st+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,_z=Y({opSnippet:Tz}),N_={kernelName:Ta,backendName:"webgl",kernelFunc:_z};var kz=st+"return log(x + sqrt(x * x + 1.0));",Ez=Y({opSnippet:kz}),T_={kernelName:_a,backendName:"webgl",kernelFunc:Ez};var $z=st+`
  return atan(x);
`,Az=Y({opSnippet:$z}),__={kernelName:ka,backendName:"webgl",kernelFunc:Az};var Rz=uu+`
  return atan(a, b);
`,Dz=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+ar+`
  return result;
`,Fz=Te({opSnippet:Rz,packedOpSnippet:Dz}),k_={kernelName:$a,backendName:"webgl",kernelFunc:Fz};var Oz=st+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,Pz=Y({opSnippet:Oz}),E_={kernelName:Ea,backendName:"webgl",kernelFunc:Pz};var Pr=class{constructor(e,t,n,o=!1,s=!1){if(this.variableNames=["x"],t==="avg"&&n)throw new Error("Cannot compute positions for average pool.");let a=e.filterWidth,u=e.strideHeight,l=e.strideWidth,i=e.dilationHeight,p=e.dilationWidth,c=e.effectiveFilterHeight,m=e.effectiveFilterWidth,f=e.padInfo.top,d=e.padInfo.left;this.outputShape=e.outShape;let g=t==="avg",h=`((batch  * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + d`,x=`(xR * ${e.inWidth} + xC) * ${e.inChannels} + d`,v="0.0";if(g||(v="-1.0 / 1e-20"),n){this.userCode=`
        const ivec2 strides = ivec2(${u}, ${l});
        const ivec2 pads = ivec2(${f}, ${d});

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

          for (int wR = 0; wR < ${c};
              wR += ${i}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${p}) {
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
                minMaxPosition = ${o?s?h:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let I="max",T=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(T="avgValue / max(count, 1.0)");let k=Math.floor(a/4)*4,A=a%4,D=`
      if (${g}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${I}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${u}, ${l});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${v};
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
        vec4 minMaxValue = vec4(${v});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${c};
            wR += ${i}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${k}; wC += 4) {
            int xC = xCCorner + wC * ${p};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${p}, d),
              getValue(batch, xR, xC + 2 * ${p}, d),
              getValue(batch, xR, xC + 3 * ${p}, d)
            );

            ${D}
          }

          int xC = xCCorner + ${k};
          if (${A===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${D}
          } else if (${A===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${p}, d),
              initializationValue,
              initializationValue
            );

            ${D}
          } else if (${A===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${p}, d),
              getValue(batch, xR, xC + 2 * ${p}, d),
              initializationValue
            );

            ${D}
          }
        }
        setOutput(${T});
      }
    `}},Io=class{constructor(e,t,n,o=!1,s=!1){if(this.variableNames=["x"],t==="avg"&&n)throw new Error("Cannot compute positions for average pool.");let a=e.filterWidth,u=e.strideDepth,l=e.strideHeight,i=e.strideWidth,p=e.dilationDepth,c=e.dilationHeight,m=e.dilationWidth,f=e.effectiveFilterDepth,d=e.effectiveFilterHeight,g=e.effectiveFilterWidth,h=e.padInfo.front,x=e.padInfo.top,v=e.padInfo.left;this.outputShape=e.outShape;let I=t==="avg",T="0.0";if(I||(T="-1.0 / 1e-20"),n){this.userCode=`
        const ivec3 strides =
            ivec3(${u}, ${l}, ${i});
        const ivec3 pads = ivec3(${h}, ${x}, ${v});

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

          for (int wD = 0; wD < ${f};
              wD += ${p}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${e.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${c}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${g};
                  wC += ${m}) {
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
                  minMaxPosition = ${o?s?`(((batch * ${e.inDepth} + xD) * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`((xD * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`wD * ${d} * ${g} +
                      wR * ${g} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let k="max",A=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(A="avgValue / max(count, 1.0)");let D=Math.floor(a/4)*4,F=a%4,R=`
      if (${I}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${k}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${u}, ${l}, ${i});
      const ivec3 pads = ivec3(${h}, ${x}, ${v});
      const float initializationValue = ${T};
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
        vec4 minMaxValue = vec4(${T});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${p}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${c}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${D}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${R}
            }

            int xC = xCCorner + ${D};
            if (${F===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${R}
            } else if (${F===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${R}
            } else if (${F===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${R}
            }
          }
        }
        setOutput(${A});
      }
    `}};function Mz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;Zr(o,"avgPool");let{filterSize:s,strides:a,pad:u,dimRoundingMode:l}=n,i=1;b.assert(N.eitherStridesOrDilationsAreOne(a,i),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let p=N.computePool2DInfo(o.shape,s,a,i,u,l);if(p.filterWidth===1&&p.filterHeight===1&&b.arraysEqual(p.inShape,p.outShape))return je({inputs:{x:o},backend:t});let c=new Pr(p,"avg",!1);return t.runWebGLProgram(c,[o],"float32")}var $_={kernelName:Po,backendName:"webgl",kernelFunc:Mz};function Lz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,dimRoundingMode:l,dataFormat:i}=n,p=[1,1,1],c=N.computePool3DInfo(o.shape,s,a,p,u,l,i),m=new Io(c,"avg",!1);return t.runWebGLProgram(m,[o],"float32")}var A_={kernelName:Aa,backendName:"webgl",kernelFunc:Lz};var xf=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,a=e.dilationHeight,u=e.dilationWidth,l=e.effectiveFilterHeight,i=e.effectiveFilterWidth,p=l-1-e.padInfo.top,c=i-1-e.padInfo.left,m=1/(t*n);this.userCode=`
      const ivec2 pads = ivec2(${p}, ${c});
      const float avgMultiplier = float(${m});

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
    `}},yf=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterDepth,n=e.filterHeight,o=e.filterWidth,s=e.strideDepth,a=e.strideHeight,u=e.strideWidth,l=e.dilationDepth,i=e.dilationHeight,p=e.dilationWidth,c=e.effectiveFilterDepth,m=e.effectiveFilterHeight,f=e.effectiveFilterWidth,d=c-1-e.padInfo.front,g=m-1-e.padInfo.top,h=f-1-e.padInfo.left,x=1/(t*n*o);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${g}, ${h});
      const float avgMultiplier = float(${x});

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

        for (int wD = 0; wD < ${c};
            wD += ${l}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${i}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${p}) {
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
    `}};function Bz(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,a=s,{filterSize:u,strides:l,pad:i,dimRoundingMode:p}=n,c=[1,1,1],m=N.computePool3DInfo(a.shape,u,l,c,i,p),f=new yf(m);return t.runWebGLProgram(f,[o],a.dtype)}var R_={kernelName:Dp,backendName:"webgl",kernelFunc:Bz};function Vz(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,a=s;Zr([o,s],"avgPoolGrad");let{filterSize:u,strides:l,pad:i}=n,p=N.computePool2DInfo(a.shape,u,l,1,i),c=new xf(p);return t.runWebGLProgram(c,[o],a.dtype)}var D_={kernelName:Rp,backendName:"webgl",kernelFunc:Vz};function Uz(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s}=e,{transposeA:a,transposeB:u}=n;return ra({a:o,b:s,transposeA:a,transposeB:u,backend:t})}var F_={kernelName:Mo,backendName:"webgl",kernelFunc:Uz};var bf=class{constructor(e,t,n,o,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],N.assertAndGetBroadcastShape(e,t),N.assertAndGetBroadcastShape(e,n);let u="0.0";o!=null&&(N.assertAndGetBroadcastShape(e,o),this.variableNames.push("offset"),u="getOffsetAtOutCoords()");let l="1.0";s!=null&&(N.assertAndGetBroadcastShape(e,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${u};
        float scale = ${l};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var wf=class{constructor(e,t,n,o,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],N.assertAndGetBroadcastShape(e,t),N.assertAndGetBroadcastShape(e,n);let u="vec4(0.0)";o!=null&&(N.assertAndGetBroadcastShape(e,o),this.variableNames.push("offset"),u="getOffsetAtOutCoords()");let l="vec4(1.0)";s!=null&&(N.assertAndGetBroadcastShape(e,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        vec4 offset = ${u};
        vec4 scale = ${l};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var Wz=({inputs:r,backend:e,attrs:t})=>{let{x:n,mean:o,variance:s,offset:a,scale:u}=r;b.assert(o.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(a==null||o.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(u==null||o.shape.length===u.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:l}=t;l==null&&(l=.001);let i=[n,o,s],p=null;a!=null&&(p=a.shape,i.push(a));let c=null;u!=null&&(c=u.shape,i.push(u));let m=$().getBool("WEBGL_PACK_NORMALIZATION")?new wf(n.shape,o.shape,s.shape,p,c,l):new bf(n.shape,o.shape,s.shape,p,c,l);return e.runWebGLProgram(m,i,i[0].dtype)},O_={kernelName:Qo,backendName:"webgl",kernelFunc:Wz};var vf=class{constructor(e){this.variableNames=["source"],this.outputShape=e,this.rank=e.length;let t=ae(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let n=Gz(this.rank),o,s=e.map((a,u)=>`sourceLoc.${Zb[u]} = start[${u}] + coords.${Zb[u]};`);o=`
        ${t} sourceLoc;
        ${t} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${o}
        setOutput(getSource(${n}));
      }
    `}},Zb=["x","y","z","w","u","v"];function Gz(r){if(r===1)return"sourceLoc";if(r<=6)return Zb.slice(0,r).map(e=>"sourceLoc."+e).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var Sf=class{constructor(e){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let t=ae(this.rank),n=Ke("coords",this.rank),o=Ke("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${o.slice(-2).join()})`,a=`getChannel(getSource(${o.join()}), ${s})`,u=`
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
            ${t}(${e.map((p,c)=>`start[${c}]`).join()});`:e.map((p,c)=>`${o[c]} = ${n[c]} + start[${c}];`).join(`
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
    `}};function zz(r,e,t,n){let o=n.texData.get(r.dataId),s=n.makeTensorInfo(t,r.dtype),a=n.texData.get(s.dataId);Object.assign(a,o),a.refCount=1,a.shape=t,a.dtype=r.dtype;let u=ot.computeFlatOffset(e,b.computeStrides(r.shape));o.slice&&(u+=o.slice.flatOffset),a.slice={flatOffset:u,origDataId:o.slice&&o.slice.origDataId||r.dataId};let l=n.dataRefCount.get(a.slice.origDataId)||1;return n.dataRefCount.set(a.slice.origDataId,l+1),s}function Mr(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{begin:s,size:a}=n,[u,l]=ot.parseSliceParams(o,s,a);if(ot.assertParamsValid(o,u,l),b.sizeFromShape(l)===0)return t.makeTensorInfo(l,o.dtype,[]);if(t.shouldExecuteOnCPU([o])||o.dtype==="string"){let c=t.texData.get(o.dataId),m=T1(c.values,u,l,o.shape,o.dtype);return t.makeTensorInfo(l,o.dtype,m)}let{isPacked:i}=t.texData.get(o.dataId),p=ot.isSliceContinous(o.shape,u,l);if(i||!p){let c=$().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Sf(l):new vf(l),m=[u];return t.runWebGLProgram(c,[o],o.dtype,m)}return t.uploadToGPU(o.dataId),zz(o,u,l,t)}var P_={kernelName:xs,backendName:"webgl",kernelFunc:Mr};var Hz=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,crops:a}=n;b.assert(o.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let u=s.reduce((v,I)=>v*I),l=N.getReshaped(o.shape,s,u),i=N.getPermuted(l.length,s.length),p=N.getReshapedPermuted(o.shape,s,u),c=N.getSliceBeginCoords(a,s.length),m=N.getSliceSize(p,a,s.length),f=[],d=V({inputs:{x:o},backend:t,attrs:{shape:l}}),g=Me({inputs:{x:d},backend:t,attrs:{perm:i}}),h=V({inputs:{x:g},backend:t,attrs:{shape:p}}),x=Mr({inputs:{x:h},backend:t,attrs:{begin:c,size:m}});return f.push(d),f.push(g),f.push(h),f.forEach(v=>t.disposeIntermediateTensorInfo(v)),x},M_={kernelName:Ra,backendName:"webgl",kernelFunc:Hz};function qz(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,weights:s}=e,{size:a}=n,u=t.readSync(o.dataId),l=t.readSync(s.dataId),i=ef(u,l,s.dtype,s.shape,a);return t.makeTensorInfo([a],s.dtype,i)}var L_={kernelName:Lo,backendName:"webgl",kernelFunc:qz};var Kz=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,jz=`
  return float(int(a.r) & int(b.r));
`;function Xz(r){let{inputs:e,backend:t}=r,{a:n,b:o}=e,s=$().getBool("WEBGL_PACK_BINARY_OPERATIONS"),a=$().getNumber("WEBGL_VERSION");if(t.shouldExecuteOnCPU([n,o])||a===1){let l=t.texData.get(n.dataId).values,i=t.texData.get(o.dataId).values,[p,c]=YT(n.shape,o.shape,l,i,n.dtype),m=t.makeTensorInfo(c,n.dtype),f=t.texData.get(m.dataId);return f.values=p,m}let u;return s?u=new sr(Kz,n.shape,o.shape,!1):u=new Kt(jz,n.shape,o.shape),t.runWebGLProgram(u,[n,o],n.dtype)}var B_={kernelName:Rn,backendName:"webgl",kernelFunc:Xz};function Yz(r){let{inputs:e,backend:t}=r,{s0:n,s1:o}=e,s=t.readSync(n.dataId),a=t.readSync(o.dataId),u=N.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return t.makeTensorInfo([u.length],"int32",Int32Array.from(u))}var V_={kernelName:Da,backendName:"webgl",kernelFunc:Yz};var Qz="return float(a != b);",Jb=Te({opSnippet:Qz,cpuKernelImpl:x1,dtype:"bool"}),U_={kernelName:Hn,backendName:"webgl",kernelFunc:Jb};function In(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.texData.get(n.dataId);return je({inputs:{x:o.complexTensorInfos.real},backend:t})}var W_={kernelName:Bu,backendName:"webgl",kernelFunc:In};var Zz="return float(int(x));";function G_(r,e){let t=new xt(r.shape,Zz),n=e.runWebGLProgram(t,[r],"int32");return{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}function ew(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dtype:s}=n;if(s==="complex64"){if(o.dtype==="complex64")return je({inputs:{x:o},backend:t});let a=Cr(o.shape),u=ew({inputs:{x:o},backend:t,attrs:{dtype:"float32"}}),l=jt({inputs:{real:u,imag:a},backend:t});return a.dispose(),t.disposeIntermediateTensorInfo(u),l}if(o.dtype==="complex64"){let a=In({inputs:{input:o},backend:t}),u=ew({inputs:{x:a},backend:t,attrs:{dtype:s}});return t.disposeIntermediateTensorInfo(a),u}if(!b.hasEncodingLoss(o.dtype,s)){let a=je({inputs:{x:o},backend:t});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(t.shouldExecuteOnCPU([o])){let a=t.texData.get(o.dataId).values,[u,l,i]=QT(a,o.shape,o.dtype,s);return t.makeTensorInfo(u,l,i)}if(s==="int32")return G_(o,t);if(s==="bool"){let a=t.makeTensorInfo([],"bool",b.getTypedArrayFromDType("bool",1)),l=Jb({inputs:{a:o,b:a},backend:t});return t.disposeIntermediateTensorInfo(a),l}throw new Error(`Error in Cast: failed to cast ${o.dtype} to ${s}`)}var z_={kernelName:un,backendName:"webgl",kernelFunc:ew};var H_="return ceil(x);",Jz=Y({opSnippet:H_,packedOpSnippet:H_,cpuKernelImpl:ZT}),q_={kernelName:Dn,backendName:"webgl",kernelFunc:Jz};var If=class{constructor(e){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var Cf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function e4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{clipValueMin:s,clipValueMax:a}=n,u;$().getBool("WEBGL_PACK_CLIP")?u=new Cf(o.shape):u=new If(o.shape);let l=[[s],[a]];return t.runWebGLProgram(u,[o],o.dtype,l)}var K_={kernelName:Bo,backendName:"webgl",kernelFunc:e4};var Nf=class{constructor(e){this.variableNames=["real","imag"],this.outputShape=e,this.userCode=`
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
    `}};function j_(r,e){return{dataId:e.dataId,dtype:e.dtype,shape:r.shape}}function t4(r){let{inputs:e,backend:t}=r,{x:n}=e,o=t.texData.get(n.dataId),s=new Nf(n.shape),a=[j_(n,o.complexTensorInfos.real),j_(n,o.complexTensorInfos.imag)];return t.runWebGLProgram(s,a,a[0].dtype)}var X_={kernelName:Fp,backendName:"webgl",kernelFunc:t4};var Tf=class{constructor(e){this.outputShape=[],this.outputShape=N.computeOutShape(e,1),this.variableNames=e.map((a,u)=>`T${u}`);let t=new Array(e.length-1);t[0]=e[0][1];for(let a=1;a<t.length;a++)t[a]=t[a-1]+e[a][1];let n=[`if (yC < ${t[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<t.length;a++){let u=t[a-1];n.push(`else if (yC < ${t[a]}) setOutput(getT${a}(yR, yC-${u}));`)}let o=t.length,s=t[t.length-1];n.push(`else setOutput(getT${o}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${n.join(`
        `)}
      }
    `}};var kf=class{constructor(e,t){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=N.computeOutShape(e,t);let n=this.outputShape,o=n.length,s=ae(o),a=Ke("coords",o),u=["x","y","z","w","u","v"].slice(0,o);this.variableNames=e.map((g,h)=>`T${h}`);let l=new Array(e.length-1);l[0]=e[0][t];for(let g=1;g<l.length;g++)l[g]=l[g-1]+e[g][t];let i=u[t],p=u.slice(-2),c=u.join(),m=`if (${i} < ${l[0]}) {
        return getChannel(
            getT0(${c}), vec2(${p.join()}));
        }`;for(let g=1;g<l.length;g++){let h=l[g-1];m+=`
        if (${i} < ${l[g]}  && ${i} >= ${l[g-1]}) {
          return getChannel(
            getT${g}(${_f(u,i,h)}),
            vec2(${_f(p,i,h)}));
        }`}let f=l.length,d=l[l.length-1];m+=`
        return getChannel(
          getT${f}(${_f(u,i,d)}),
          vec2(${_f(p,i,d)}));`,this.userCode=`
      float getValue(${u.map(g=>"int "+g)}) {
        ${m}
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
    `}};function _f(r,e,t){let n=r.indexOf(e);return r.map((s,a)=>a===n?`${s} - ${t}`:s).join()}function na(r){let{inputs:e,backend:t}=r,{input:n}=e,o=t.texData.get(n.dataId);return je({inputs:{x:o.complexTensorInfos.imag},backend:t})}var Y_={kernelName:Vp,backendName:"webgl",kernelFunc:na};function pu(r,e,t){let n=r[0].dtype;if(n==="complex64"){let f=r.map(v=>In({inputs:{input:v},backend:t})),d=r.map(v=>na({inputs:{input:v},backend:t})),g=pu(f,e,t),h=pu(d,e,t),x=jt({inputs:{real:g,imag:h},backend:t});return f.forEach(v=>t.disposeIntermediateTensorInfo(v)),d.forEach(v=>t.disposeIntermediateTensorInfo(v)),t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(h),x}let o=t.shouldExecuteOnCPU(r);if(n==="string"&&(o=!0),o){let f=r.map(T=>{let A=[-1,b.sizeFromShape(T.shape.slice(e))];return V({inputs:{x:T},backend:t,attrs:{shape:A}})}),d=f.map(T=>({vals:t.readSync(T.dataId),shape:T.shape})),g=N.computeOutShape(f.map(T=>T.shape),1),h=f[0].shape[0]===1,x=JT(d,g,n,h),v=N.computeOutShape(r.map(T=>T.shape),e),I=t.makeTensorInfo(v,n,x);return f.forEach(T=>t.disposeIntermediateTensorInfo(T)),I}let s=r.filter(f=>b.sizeFromShape(f.shape)>0),a=$().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let f=a?new xt(r[0].shape,Jr):new qt(r[0].shape,Jr);return t.runWebGLProgram(f,r,n)}let u=$().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>u){let f=[];for(let g=0;g<s.length;g+=u){let h=s.slice(g,g+u);f.push(pu(h,e,t))}let d=pu(f,e,t);for(let g of f)t.disposeIntermediateTensorInfo(g);return d}if(a){let f=new kf(s.map(d=>d.shape),e);return t.runWebGLProgram(f,s,n)}let{tensors2D:l,outShape:i}=r4(s,e,t),p=new Tf(l.map(f=>f.shape)),c=t.runWebGLProgram(p,l,n);l.forEach(f=>t.disposeIntermediateTensorInfo(f));let m=V({inputs:{x:c},attrs:{shape:i},backend:t});return t.disposeIntermediateTensorInfo(c),m}function r4(r,e,t){let n=N.computeOutShape(r.map(s=>s.shape),e);return{tensors2D:r.map(s=>V({inputs:{x:s},attrs:{shape:[-1,b.sizeFromShape(s.shape.slice(e))]},backend:t})),outShape:n}}function tw(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n,s=b.parseAxisParam(o,e[0].shape)[0],a=e.map(i=>i.shape);N.assertParamsConsistent(a,s);let u=N.computeOutShape(e.map(i=>i.shape),s);if(b.sizeFromShape(u)===0)return t.makeTensorInfo(u,e[0].dtype,[]);let l=e.filter(i=>b.sizeFromShape(i.shape)>0);return l.length===1?je({inputs:{x:l[0]},backend:t}):pu(l,s,t)}var Q_={kernelName:Fa,backendName:"webgl",kernelFunc:tw};var cu=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.outputShape=e.outShape;let a=e.padInfo.top,u=e.padInfo.left,l=e.strideHeight,i=e.strideWidth,p=e.dilationHeight,c=e.dilationWidth,m=e.filterHeight,f=e.filterWidth,d=Math.floor(e.inChannels/4)*4,g=e.inChannels%4,h=e.dataFormat==="channelsLast",x=h?1:2,v=h?2:3,I=h?3:1,T="",k="";n&&(o?T=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?T=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:T=`
          float activation(float x) {
            ${n}
          }
        `,k="result = activation(result);");let A=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${T}

      const ivec2 strides = ivec2(${l}, ${i});
      const ivec2 pads = ivec2(${a}, ${u});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${I}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${v}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${p};

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${c};

            if (xC < 0 || xC >= ${e.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${h}) {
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

            if (${g===1}) {

              if (${h}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${g===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${h}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${g===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${h}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${A}
        ${k}
        setOutput(result);
      }
    `}},Ef=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let t=e.padInfo.front,n=e.padInfo.top,o=e.padInfo.left,s=e.strideDepth,a=e.strideHeight,u=e.strideWidth,l=e.dilationDepth,i=e.dilationHeight,p=e.dilationWidth,c=e.filterDepth,m=e.filterHeight,f=e.filterWidth,d=Math.floor(e.inChannels/4)*4,g=e.inChannels%4;this.userCode=`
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
        for (int wF = 0; wF < ${c}; wF++) {
          int xF = xFCorner + wF * ${l};

          if (xF < 0 || xF >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${i};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${p};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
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

              if (${g===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${g===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${g===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var mu=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=ke(this.outputShape.length);let a=e.padInfo.left,u=e.strideWidth,l=e.dilationWidth,i=e.filterHeight,p=e.filterWidth,c=p,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let h=0;h<p;h++)m+=`
           vec4 xTexelC${h*2};
           int xTexelC${h*2}Ready;
           vec4 xTexelC${h*2+1};
           int xTexelC${h*2+1}Ready;
           vec4 xC${h};`;m+=`
     for (int r = 0; r < ${i}; r++) {
      for (int d1 = 0; d1 < ${e.inChannels}; d1 += 2) {
       `;for(let h=0;h<p;h++)m+=`
           xTexelC${h*2} = vec4(0.0);
           xTexelC${h*2}Ready = 0;
           xTexelC${h*2+1} = vec4(0.0);
           xTexelC${h*2+1}Ready = 0;
           xC${h} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let h=0;h<(c+1)/2;h++){let x=h*2;if(m+=`
           xC = xCCorner + ${x*l};
           `,u===1){if(x<p&&(a%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,l===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<p)){let v=a%2===0?b.nearestLargerEven(l):l;l%2===0&&a%2===1||l%2!==0&&a%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${v};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,l>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):v===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${v};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<p&&(a%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<p&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<p&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<p&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${e.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<p&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${e.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";n&&(o?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${n}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${n}
         }`:f=`vec4 activation(vec4 x) {
           ${n}
         }`,d="result = activation(result);");let g=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${g}
         ${d}
         setOutput(result);
       }
     `}};var $f=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=e,this.enableShapeUniforms=ke(this.outputShape.length);let{dataFormat:n}=t,o=Ve(),s=n==="channelsLast",a=s?1:2,u=s?2:3,l=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${e[2]} && pos < ${e[1]}) {`,i="";for(let p=0;p<=1;p++)for(let c=0;c<=1;c++)i+=`
          blockIndex = rc.z + ${c};
          pos = rc.y + ${p};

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
                  result[${p*2+c}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${p*2+c}] = getChannel(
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
    `}};function Af(r,e){let t=r.length;return t>=3?e?[...r.slice(0,-3),r[t-3]*r[t-2],r[t-1]]:[...r.slice(0,-3),r[t-3],r[t-2]*r[t-1]]:!e&&t===1&&r[0]>1?[r[0],1]:null}function Rf({x:r,filter:e,convInfo:t,backend:n,bias:o=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:u=null}){let l=r.shape,i=n.texData.get(r.dataId),p=t.inChannels,c=l[0]*l[1]*l[2],m=t.outChannels,f=t.dataFormat==="channelsLast",d=!1,g=!1,h,x=[];if(s!=null){let T=Af(s.shape,f);T!=null&&(s=V({inputs:{x:s},backend:n,attrs:{shape:T}}),x.push(s))}if(o!=null){let T=Af(o.shape,f);T!=null&&(o=V({inputs:{x:o},backend:n,attrs:{shape:T}}),x.push(o))}if(!((c===1||m===1)&&p>Qb)&&i.isPacked&&f&&i.texture!=null&&l[2]%2!==0&&b.arraysEqual(i.shape.slice(-3),l.slice(-3))){let T=l[0]*l[1]*(l[2]+1),k={dataId:r.dataId,shape:[1,T,t.inChannels],dtype:r.dtype},A=i.shape;i.shape=i.shape.slice(),i.shape[i.shape.length-2]++,b.assert(Qs(i.shape,k.shape),()=>`packed reshape ${i.shape} to ${k.shape} isn't free`);let D=V({inputs:{x:e},backend:n,attrs:{shape:[1,t.inChannels,t.outChannels]}});x.push(D);let F=ra({a:k,b:D,backend:n,transposeA:d,transposeB:g,bias:o,activation:u,preluActivationWeights:s,leakyreluAlpha:a}),R=n.texData.get(F.dataId);b.assert(R.isPacked,()=>"batchMatMul result is expected to be packed"),i.shape=A,R.shape=t.outShape,h=je({inputs:{x:F},backend:n}),h.shape=t.outShape,x.push(F)}else{let T=t.outHeight*t.outWidth,k=V({inputs:{x:r},backend:n,attrs:{shape:f?[t.batchSize,T,t.inChannels]:[t.batchSize,t.inChannels,T]}}),A=V({inputs:{x:e},backend:n,attrs:{shape:[1,t.inChannels,t.outChannels]}}),D=ra({a:f?k:A,b:f?A:k,transposeA:!f,transposeB:g,backend:n,bias:o,activation:u,preluActivationWeights:s,leakyreluAlpha:a});h=V({inputs:{x:D},backend:n,attrs:{shape:t.outShape}}),x.push(k),x.push(A),x.push(D)}for(let T of x)n.disposeIntermediateTensorInfo(T);return h}function Df({x:r,filter:e,convInfo:t,backend:n,bias:o=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:u=null}){let{filterWidth:l,filterHeight:i,inChannels:p,outWidth:c,outHeight:m,dataFormat:f}=t,d=f==="channelsLast",g=l*i*p,h=m*c,x=[t.batchSize,g,h],v=!0,I=!1,T=[];if(s!=null){let Ae=Af(s.shape,d);Ae!=null&&(s=V({inputs:{x:s},backend:n,attrs:{shape:Ae}}),T.push(s))}if(o!=null){let Ae=Af(o.shape,d);Ae!=null&&(o=V({inputs:{x:o},backend:n,attrs:{shape:Ae}}),T.push(o))}let k=V({inputs:{x:e},backend:n,attrs:{shape:[1,g,b.sizeFromShape(e.shape)/g]}});T.push(k);let A=new $f(x,t),D=[r.shape,[t.padInfo.top,t.padInfo.left],[t.strideHeight,t.strideWidth],[t.dilationHeight,t.dilationWidth],[t.inChannels],[t.filterWidth*t.inChannels],[t.outWidth]],F=n.runWebGLProgram(A,[r],"float32",D),R=V({inputs:{x:F},backend:n,attrs:{shape:x}});T.push(F),T.push(R);let O=o!=null,B=s!=null,G=u==="leakyrelu",K=u?Sn(u,!0):null,oe=new lu(d?R.shape:k.shape,d?k.shape:R.shape,d?[t.batchSize,h,t.outChannels]:[t.batchSize,t.outChannels,h],v,I,O,K,B,G),ue=d?[R,k]:[k,R];if(o&&ue.push(o),B&&ue.push(s),G){let Ae=n.makeTensorInfo([],"float32",b.createScalarValue(a,"float32"));ue.push(Ae),T.push(Ae)}let Ee=n.runWebGLProgram(oe,ue,"float32"),le=V({inputs:{x:Ee},backend:n,attrs:{shape:t.outShape}});T.push(Ee);for(let Ae of T)n.disposeIntermediateTensorInfo(Ae);return le}function n4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dataFormat:l,dilations:i,dimRoundingMode:p}=n,c=N.convertConv2DDataFormat(l),m=N.computeConv2DInfo(o.shape,s.shape,a,i,u,p,!1,c),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=Rf({x:o,filter:s,convInfo:m,backend:t});else if(m.strideWidth<=2&&c==="channelsLast"&&$().getBool("WEBGL_EXP_CONV")){let g=new mu(m),h=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=t.runWebGLProgram(g,[o,s],"float32",h)}else if($().getBool("WEBGL_CONV_IM2COL"))f=Df({x:o,filter:s,convInfo:m,backend:t});else{let g=new cu(m);f=t.runWebGLProgram(g,[o,s],"float32")}let d=V({inputs:{x:f},backend:t,attrs:{shape:m.outShape}});return t.disposeIntermediateTensorInfo(f),d}var Z_={kernelName:Vo,backendName:"webgl",kernelFunc:n4};var Ff=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,n=e.strideWidth,o=e.padInfo.top,s=e.padInfo.left,a=e.dataFormat==="channelsLast";this.userCode=`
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
    `}},Of=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,a=e.dataFormat==="channelsLast",u=t-1-e.padInfo.top,l=n-1-e.padInfo.left,i=a?1:2,p=a?2:3,c=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${u}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${c}];

        ivec2 dyCorner = ivec2(coords[${i}], coords[${p}]) - pads;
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
    `}},Pf=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideDepth,n=e.strideHeight,o=e.strideWidth,s=e.padInfo.front,a=e.padInfo.top,u=e.padInfo.left;this.userCode=`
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
    `}},Mf=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterDepth,n=e.filterHeight,o=e.filterWidth,s=e.strideDepth,a=e.strideHeight,u=e.strideWidth,l=t-1-e.padInfo.front,i=n-1-e.padInfo.top,p=o-1-e.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${l}, ${i}, ${p});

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
    `}};function o4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:a,pad:u,dataFormat:l,dimRoundingMode:i,filterShape:p}=n,c=N.convertConv2DDataFormat(l),m=N.computeConv2DInfo(o.shape,p,a,1,u,i,!1,c),f=new Ff(m);return t.runWebGLProgram(f,[o,s],"float32")}var J_={kernelName:Op,backendName:"webgl",kernelFunc:o4};var Lf=class{constructor(e){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=e.inShape,this.enableShapeUniforms=ke(this.outputShape.length);let t=e.filterHeight,n=e.filterWidth,o=t-1-e.padInfo.top,s=n-1-e.padInfo.left;this.userCode=`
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
    `}};function s4(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{inputShape:a,strides:u,pad:l,dataFormat:i,dimRoundingMode:p}=n,c=N.convertConv2DDataFormat(i),m=N.computeConv2DInfo(a,s.shape,u,1,l,p,!1,c);if($().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&c==="channelsLast"){let f=[[m.strideHeight,m.strideWidth]],d=new Lf(m);return t.runWebGLProgram(d,[o,s],"float32",f)}else{let f=new Of(m);return t.runWebGLProgram(f,[o,s],"float32")}}var ek={kernelName:Uo,backendName:"webgl",kernelFunc:s4};function a4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:l}=n,i=N.computeConv3DInfo(o.shape,s.shape,a,l,u),p=new Ef(i);return t.runWebGLProgram(p,[o,s],"float32")}var tk={kernelName:Wo,backendName:"webgl",kernelFunc:a4};function i4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:a,pad:u,filterShape:l}=n,i=N.computeConv3DInfo(o.shape,l,a,1,u),p=new Pf(i);return t.runWebGLProgram(p,[o,s],"float32")}var rk={kernelName:Pu,backendName:"webgl",kernelFunc:i4};function u4(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{pad:a,strides:u,inputShape:l}=n,i=N.computeConv3DInfo(l,s.shape,u,1,a),p=new Mf(i);return t.runWebGLProgram(p,[o,s],"float32")}var nk={kernelName:Go,backendName:"webgl",kernelFunc:u4};var l4=_r+`
  return cos(x);
`,p4=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${ar}
  return result;
`,c4=Y({opSnippet:l4,packedOpSnippet:p4}),ok={kernelName:"Cos",backendName:"webgl",kernelFunc:c4};var m4=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,f4=Y({opSnippet:m4}),sk={kernelName:Oa,backendName:"webgl",kernelFunc:f4};var Bf=class{constructor(e,t,n,o,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,u,l,i]=e,[p]=t,[c,m]=n;this.outputShape=[p,c,m,i];let f=o==="bilinear"?1:0,[d,g]=[`${u-1}.0`,`${l-1}.0`],[h,x,v]=c>1?[`${(u-1)/(c-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[I,T,k]=m>1?[`${(l-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${g} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${g}`];this.userCode=`
      const float height_ratio = float(${h});
      const float width_ratio = float(${I});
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

        float height_scale = ${x};
        float width_scale = ${T};

        float in_y = ${v};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${k};
        if( in_x < 0.0 || in_x > ${g} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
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
    `}};var d4=r=>{let{inputs:e,backend:t,attrs:n}=r,{image:o,boxes:s,boxInd:a}=e,{cropSize:u,method:l,extrapolationValue:i}=n,p=new Bf(o.shape,s.shape,u,l,i);return t.runWebGLProgram(p,[o,s,a],"float32")},ak={kernelName:qo,backendName:"webgl",kernelFunc:d4};var oa;(function(r){r.Prod="*",r.Sum="+"})(oa||(oa={}));var Pl=class{constructor(e,t,n,o){this.op=e,this.outputShape=t,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===oa.Prod?"1.0":"0.0",u=n?a:`getX(${ik(s,"coords",this.op)})`,l=this.outputShape[this.outputShape.length-1],i="",p="";n?(i=o?`end != ${l-1}`:"end != 0",p=o?"end + 1":"end - 1"):(i=o?`end + pow2 < ${l}`:"end >= pow2",p=o?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${ae(s)} coords = getOutputCoords();
        int end = ${uk(s,"coords",this.op)};
        float val = ${u};
        int pow2 = int(pow(2.0, index));
        if (${i}) {
          int idx = ${p};
          ${uk(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${ik(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function ik(r,e,t){if(r===1)return`${e}`;if(r===2)return`${e}.x, ${e}.y`;if(r===3)return`${e}.x, ${e}.y, ${e}.z`;if(r===4)return`${e}.x, ${e}.y, ${e}.z, ${e}.w`;throw new Error(`Cumulative ${t} for rank ${r} is not yet supported`)}function uk(r,e,t){if(r===1)return`${e}`;if(r===2)return`${e}.y`;if(r===3)return`${e}.z`;if(r===4)return`${e}.w`;throw new Error(`Cumulative ${t} for rank ${r} is not yet supported`)}function Vf(r,e,t,n,o,s){let a=e.shape.length,u=N.getAxesPermutation([n],a),l=e;u!=null&&(l=Me({inputs:{x:e},backend:t,attrs:{perm:u}}));let i=N.getInnerMostAxes(1,a)[0];if(i!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${e.shape.length-1} but got axis=${n}`);let p=l.shape[i],c=je({inputs:{x:l},backend:t});for(let m=0;m<=Math.ceil(Math.log2(p))-1;m++){let f=new Pl(r,l.shape,!1,s),d=[[m]],g=c;c=t.runWebGLProgram(f,[c],c.dtype,d),t.disposeIntermediateTensorInfo(g)}if(o){let m=new Pl(r,l.shape,o,s),f=c;c=t.runWebGLProgram(m,[c],c.dtype),t.disposeIntermediateTensorInfo(f)}if(u!=null){let m=N.getUndoAxesPermutation(u),f=Me({inputs:{x:c},backend:t,attrs:{perm:m}});return t.disposeIntermediateTensorInfo(c),t.disposeIntermediateTensorInfo(l),f}return c}function h4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:a,reverse:u}=n;return Vf(oa.Prod,o,t,s,a,u)}var lk={kernelName:zo,backendName:"webgl",kernelFunc:h4};function g4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:a,reverse:u}=n;return Vf(oa.Sum,o,t,s,a,u)}var pk={kernelName:Ho,backendName:"webgl",kernelFunc:g4};function x4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,weights:s}=e,{size:a,binaryOutput:u}=n;if(o.shape.length===1){let l=t.readSync(o.dataId),i=t.readSync(s.dataId),p=ef(l,i,s.dtype,s.shape,a);return t.makeTensorInfo([a],s.dtype,p)}else if(o.shape.length===2){let l=t.bufferSync(o),i=t.bufferSync(s),p=XT(l,i,a,u);return t.makeTensorInfo(p.shape,s.dtype,p.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${o.shape.length}.`)}var ck={kernelName:Pa,backendName:"webgl",kernelFunc:x4};var Uf=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=[],this.outputShape=e,this.blockSize=t,this.dataFormat=n,this.userCode=`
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
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function y4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockSize:s,dataFormat:a}=n,u=o.shape[0],l=a==="NHWC"?o.shape[1]:o.shape[2],i=a==="NHWC"?o.shape[2]:o.shape[3],p=a==="NHWC"?o.shape[3]:o.shape[1],c=l*s,m=i*s,f=p/(s*s),d=a==="NHWC"?[u,c,m,f]:[u,f,c,m],g=new Uf(d,s,a);return t.runWebGLProgram(g,[o],o.dtype)}var mk={kernelName:Ko,backendName:"webgl",kernelFunc:y4};var fu=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=ke(this.outputShape.length);let a=e.filterHeight,u=e.filterWidth,l=e.outChannels/e.inChannels,i="",p="";n&&(o?i=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:s?i=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:i=`
          float activation(float x) {
            ${n}
          }
        `,p="result = activation(result);");let c=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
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
        ${c}
        ${p}
        setOutput(result);
      }
    `}};var du=class{constructor(e,t=!1,n=null,o=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=ke(this.outputShape.length);let a=e.outChannels/e.inChannels,u=e.padInfo.left,l=e.strideWidth,i=e.dilationWidth,p=e.filterHeight,c=e.filterWidth,m=c,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<c;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${p}; r++) {
      `;for(let x=0;x<c;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let v=x*2;if(f+=`
          xC = xCCorner + ${v*i};
          `,l===1){if(v<c&&(u%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v}Ready == 0) {
                  xTexelC${v} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${v}.zw = vec2(0.0);
                  }
                  xTexelC${v}Ready = 1;
                }
              `,i===1&&v>0?f+=`
                xC${v} = vec4(xTexelC${v-2}.zw, xTexelC${v}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${v} = vec4(previous.zw, xTexelC${v}.xy);
                  } else {
                    xC${v} = vec4(0.0, 0.0, xTexelC${v}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${v}Ready == 0) {
                  xTexelC${v} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${v}.zw = vec2(0.0);
                  }
                  xTexelC${v}Ready = 1;
                }

                xC${v} = xTexelC${v};
                `,v+1<c)){let I=u%2===0?b.nearestLargerEven(i):i;i%2===0&&u%2===1||i%2!==0&&u%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${I};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v+1}Ready == 0) {
                    xTexelC${v+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${v+1}.zw = vec2(0.0);
                    }
                    xTexelC${v+1}Ready = 1;
                  }
                  `,i>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${v+1} = vec4(previous.zw, xTexelC${v+1}.xy);
                    } else {
                     xC${v+1} = vec4(0.0, 0.0, xTexelC${v+1}.xy);
                    }
                    `:f+=`
                    xC${v+1} = vec4(xTexelC${v}.zw, xTexelC${v+1}.xy);
                    `):I===1?f+=`
                    xC${v+1} = xTexelC${v};
                    `:f+=`
                    xCOffset = xC + ${I};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v+1}Ready == 0) {
                      xTexelC${v+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${v+1}.zw = vec2(0.0);
                      }
                      xTexelC${v+1}Ready = 1;
                    }

                    xC${v+1} = xTexelC${v+1};
                    `}}else v<c&&(u%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v}Ready == 0) {
                  xTexelC${v} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${v}.zw = vec2(0.0);
                  }
                  xTexelC${v}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${v+1}Ready == 0) {
                  xTexelC${v+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${v+1}.zw = vec2(0.0);
                  }
                  xTexelC${v+1}Ready = 1;
                }

                xC${v} = vec4(xTexelC${v}.zw, xTexelC${v+1}.zw);
              `,v+1<c&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${v+1} = vec4(xTexelC${v+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${v}Ready == 0) {
                  xTexelC${v} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${v}.zw = vec2(0.0);
                  }
                  xTexelC${v}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${v+1}Ready == 0) {
                  xTexelC${v+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${v+1}.zw = vec2(0.);
                  }
                  xTexelC${v+1}Ready = 1;
                }

                xC${v} = vec4(
                  xTexelC${v}.xy, xTexelC${v+1}.xy);
              `,v+1<c&&(f+=`
                  xC${v+1} = vec4(xTexelC${v}.zw, xTexelC${v+1}.zw);
                `)));v<c&&(f+=`
            wTexel = getW(r, ${v}, d1, q);
            dotProd += xC${v} * vec4(wTexel.xz, wTexel.xz);
          `,v+1<c&&(f+=`
              wTexel = getW(r, ${v+1}, d1, q);
              dotProd += xC${v+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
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
        }`,g="result = activation(result);");let h=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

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

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${h}
        ${g}
        setOutput(result);
      }
    `}};function b4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:l,dimRoundingMode:i}=n,p=l;p==null&&(p=[1,1]),b.assert(N.eitherStridesOrDilationsAreOne(a,p),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${p}'`);let c=N.computeConv2DInfo(o.shape,s.shape,a,p,u,i,!0),m;$().getBool("WEBGL_PACK_DEPTHWISECONV")&&c.strideWidth<=2&&c.outChannels/c.inChannels===1?m=new du(c):m=new fu(c);let f=[[c.padInfo.top,c.padInfo.left],[c.strideHeight,c.strideWidth],[c.dilationHeight,c.dilationWidth],[c.inHeight,c.inWidth]];return t.runWebGLProgram(m,[o,s],"float32",f)}var fk={kernelName:jo,backendName:"webgl",kernelFunc:b4};var Wf=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,n=e.strideWidth,o=e.padInfo.top,s=e.padInfo.left,a=e.outChannels/e.inChannels;this.userCode=`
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
    `}},Gf=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,o=e.strideHeight,s=e.strideWidth,a=t-1-e.padInfo.top,u=n-1-e.padInfo.left,l=e.outChannels/e.inChannels;this.userCode=`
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
    `}};function w4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:a,dilations:u,pad:l,dimRoundingMode:i,filterShape:p}=n,c=N.computeConv2DInfo(o.shape,p,a,u,l,i,!0),m=new Wf(c);return t.runWebGLProgram(m,[o,s],"float32")}var dk={kernelName:Pp,backendName:"webgl",kernelFunc:w4};function v4(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{strides:a,dilations:u,pad:l,dimRoundingMode:i,inputShape:p}=n,c=N.computeConv2DInfo(p,s.shape,a,u,l,i,!0),m=new Gf(c);return t.runWebGLProgram(m,[o,s],"float32")}var hk={kernelName:Mp,backendName:"webgl",kernelFunc:v4};var zf=class{constructor(e){this.variableNames=["X"],this.outputShape=[e,e],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function S4(r){let{inputs:e,backend:t}=r,{x:n}=e,o=[...n.shape,...n.shape],s=b.sizeFromShape(n.shape),a=V({inputs:{x:n},backend:t,attrs:{shape:[s]}}),u=new zf(s),l=t.runWebGLProgram(u,[a],a.dtype),i=V({inputs:{x:l},backend:t,attrs:{shape:o}});return t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(l),i}var gk={kernelName:Ma,backendName:"webgl",kernelFunc:S4};var Hf=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let{inHeight:t,inWidth:n,padInfo:o,strideHeight:s,strideWidth:a,filterHeight:u,filterWidth:l,dilationHeight:i,dilationWidth:p}=e,{top:c,left:m}=o;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${c}, ${m});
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
              int wIn = wBeg + w * ${p};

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
    `}};function I4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:l}=n,i=N.computeDilation2DInfo(o.shape,s.shape,a,u,"NHWC",l),p,c=new Hf(i);p=t.runWebGLProgram(c,[o,s],"float32");let m=V({inputs:{x:p},backend:t,attrs:{shape:i.outShape}});return t.disposeIntermediateTensorInfo(p),m}var xk={kernelName:Xo,backendName:"webgl",kernelFunc:I4};function C4(r){let{inputs:e,backend:t,attrs:n}=r,{equation:o}=n,s=e,{allDims:a,summedDims:u,idDims:l}=N.decodeEinsumEquation(o,s.length);N.checkEinsumDimSizes(a.length,l,s);let{path:i,steps:p}=N.getEinsumComputePath(u,l),c=p.length,m=null,f=a.length,d=[];for(let g=0;g<c;++g){for(let h of p[g]){let{permutationIndices:x,expandDims:v}=N.getEinsumPermutation(f,l[h]),I;N.isIdentityPermutation(x)?I=s[h]:(I=Me({inputs:{x:s[h]},backend:t,attrs:{perm:x}}),d.push(I));let T=I.shape.slice();for(let k=0;k<v.length;++k)T.splice(v[k],0,1);b.arraysEqual(I.shape,T)||(I=V({inputs:{x:I},backend:t,attrs:{shape:T}}),d.push(I)),m===null?m=I:(m=Fl({inputs:{a:I,b:m},backend:t}),d.push(m))}g<c-1&&(i[g]>=0&&(m=ta({inputs:{x:m},backend:t,attrs:{axis:i[g]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&t.disposeIntermediateTensorInfo(g);return m}var yk={kernelName:Lp,backendName:"webgl",kernelFunc:C4};var N4="return (x >= 0.0) ? x : (exp(x) - 1.0);",T4=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,_4=Y({opSnippet:N4,packedOpSnippet:T4}),bk={kernelName:"Elu",backendName:"webgl",kernelFunc:_4};var k4="return (b >= 0.0) ? a : a * (b + 1.0);",E4=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,$4=r=>{let{inputs:e,backend:t}=r,{dy:n,y:o}=e,s=$().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new sr(E4,n.shape,o.shape):new Kt(k4,n.shape,o.shape);return t.runWebGLProgram(s,[n,o],n.dtype)},wk={kernelName:Mu,backendName:"webgl",kernelFunc:$4};var A4=`
  return vec4(equal(a, b));
`,R4="return float(a == b);",D4=Te({opSnippet:R4,packedOpSnippet:A4,dtype:"bool",cpuKernelImpl:e1}),vk={kernelName:Fn,backendName:"webgl",kernelFunc:D4};var F4=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${N.ERF_P};
  float a1 = ${N.ERF_A1};
  float a2 = ${N.ERF_A2};
  float a3 = ${N.ERF_A3};
  float a4 = ${N.ERF_A4};
  float a5 = ${N.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,O4=Y({opSnippet:F4}),Sk={kernelName:"Erf",backendName:"webgl",kernelFunc:O4};var P4=_r+`
  return exp(x);
`,M4=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,rw=Y({opSnippet:P4,packedOpSnippet:M4,cpuKernelImpl:t1,dtype:"float32"}),Ik={kernelName:"Exp",backendName:"webgl",kernelFunc:rw};function qf(r){let{inputs:e,attrs:t,backend:n}=r,{dim:o}=t,{input:s}=e,a=s.shape.length,u=s.shape.slice(),l=o;return o<0&&(b.assert(-(a+1)<=o,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),l=a+o+1),u.splice(l,0,1),V({inputs:{x:s},backend:n,attrs:{shape:u}})}var Ck={kernelName:Ba,backendName:"webgl",kernelFunc:qf};var Nk="return exp(x) - 1.0;",L4=Y({opSnippet:Nk,packedOpSnippet:Nk,cpuKernelImpl:r1}),Tk={kernelName:On,backendName:"webgl",kernelFunc:L4};var Ml=class{constructor(e,t,n){this.variableNames=["real","imag"];let o=t[1];this.outputShape=t;let s=n?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=n?`${o}.0`:"1.0",u;if(e==="real")u="return real * expR - imag * expI;";else if(e==="imag")u="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${e}.`);this.userCode=`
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
    `}};function Kf(r,e,t){let n=t.texData.get(r.dataId),o=b.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=o/s,u=V({inputs:{x:r},backend:t,attrs:{shape:[a,s]}}),l=u.shape,i=new Ml("real",l,e),p=new Ml("imag",l,e),c=[{dataId:n.complexTensorInfos.real.dataId,dtype:n.complexTensorInfos.real.dtype,shape:l},{dataId:n.complexTensorInfos.imag.dataId,dtype:n.complexTensorInfos.imag.dtype,shape:l}],m=t.runWebGLProgram(i,c,"float32"),f=t.runWebGLProgram(p,c,"float32"),d=jt({inputs:{real:m,imag:f},backend:t});t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(f);let g=V({inputs:{x:d},backend:t,attrs:{shape:r.shape}});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(d),g}function B4(r){let{inputs:e,backend:t}=r,{input:n}=e;return Kf(n,!1,t)}var _k={kernelName:"FFT",backendName:"webgl",kernelFunc:B4};var jf=class{constructor(e,t){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=e,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Cn(r){let{backend:e,attrs:t}=r,{shape:n,value:o}=t,{dtype:s}=t;if(s=s||b.inferDtype(o),s==="string"){let a=b.getArrayFromDType(s,b.sizeFromShape(n));return a.fill(o),e.makeTensorInfo(n,s,a)}else{let a=new jf(n,o),u=[[o]];return e.runWebGLProgram(a,[],s,u)}}var kk={kernelName:Va,backendName:"webgl",kernelFunc:Cn};var Xf=class{constructor(e){this.variableNames=["Image"],this.outputShape=[];let t=e[2];this.outputShape=e,this.userCode=`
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
    `}};var Ek={kernelName:Yo,backendName:"webgl",kernelFunc:({inputs:r,backend:e})=>{let{image:t}=r,n=e,o=new Xf(t.shape);return n.runWebGLProgram(o,[t],t.dtype)}};var $k="return floor(x);",V4=Y({opSnippet:$k,packedOpSnippet:$k,cpuKernelImpl:n1}),Ak={kernelName:Pn,backendName:"webgl",kernelFunc:V4};var U4=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,W4=`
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
`,G4=Te({opSnippet:U4,packedOpSnippet:W4,dtype:"int32"}),Rk={kernelName:Mn,backendName:"webgl",kernelFunc:G4};var Yf=class{constructor(e){this.variableNames=["A"];let t=Ve(),[n,o]=e;this.outputShape=e,this.userCode=`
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
    `}};var Qf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let t=Ve(),[n,o]=e;this.outputShape=e,this.userCode=`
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
    `}};var Dk={kernelName:Wu,backendName:"webgl",kernelFunc:z4},hu,nw=$().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function z4(r){let{inputs:e,backend:t,attrs:n}=r,{pixels:o}=e,{numChannels:s}=n,a=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement,u=typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement,[l,i]=a?[o.videoWidth,o.videoHeight]:[o.width,o.height],p=[i,l],c=[i,l,s];if(u||a){let g=$().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(hu==null||g!==nw)&&(nw=g,hu=document.createElement("canvas").getContext("2d",{willReadFrequently:nw})),hu.canvas.width=l,hu.canvas.height=i,hu.drawImage(o,0,0,l,i),o=hu.canvas}let m=t.makeTensorInfo(p,"int32");t.texData.get(m.dataId).usage=St.PIXELS,t.gpgpu.uploadPixelDataToTexture(t.getTexture(m.dataId),o);let f=$().getBool("WEBGL_PACK")?new Qf(c):new Yf(c),d=t.runWebGLProgram(f,[m],"int32");return t.disposeData(m.dataId),d}function H4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=e,{strides:l,pad:i,dataFormat:p,dilations:c,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=n,g=N.convertConv2DDataFormat(p),h=N.computeConv2DInfo(o.shape,s.shape,l,c,i,m,!1,g),x,v=[],I=a!=null,T=u!=null,k=f==="leakyrelu",A=()=>{let F=[o,s],R=(O,B)=>{if(B==="NCHW"&&O.shape.length===1&&O.shape[0]!==1){let G=V({inputs:{x:O},backend:t,attrs:{shape:[O.shape[0],1,1]}});return v.push(G),G}return O};if(I&&F.push(R(a,p)),T&&F.push(R(u,p)),k){let O=t.makeTensorInfo([],"float32",b.createScalarValue(d,"float32"));F.push(O),v.push(O)}return F};if(h.filterHeight===1&&h.filterWidth===1&&h.dilationHeight===1&&h.dilationWidth===1&&h.strideHeight===1&&h.strideWidth===1&&(h.padInfo.type==="SAME"||h.padInfo.type==="VALID"))x=Rf({x:o,filter:s,convInfo:h,backend:t,bias:a,activation:f,preluActivationWeights:u,leakyreluAlpha:d});else if(h.strideWidth<=2&&g==="channelsLast"&&$().getBool("WEBGL_EXP_CONV")){let F=f?Sn(f,!0):null,R=new mu(h,I,F,T,k),O=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],B=A();x=t.runWebGLProgram(R,B,"float32",O)}else if($().getBool("WEBGL_CONV_IM2COL"))x=Df({x:o,filter:s,convInfo:h,backend:t,bias:a,activation:f,preluActivationWeights:u,leakyreluAlpha:d});else{let F=f?Sn(f,!1):null,R=new cu(h,I,F,T,k),O=A();x=t.runWebGLProgram(R,O,"float32")}let D=V({inputs:{x},backend:t,attrs:{shape:h.outShape}});return v.push(x),v.forEach(F=>t.disposeIntermediateTensorInfo(F)),D}var Fk={kernelName:Zn,backendName:"webgl",kernelFunc:H4};function q4(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=e,{strides:l,pad:i,dilations:p,dimRoundingMode:c,activation:m,leakyreluAlpha:f}=n,d=[],g=p;g==null&&(g=[1,1]),b.assert(N.eitherStridesOrDilationsAreOne(l,g),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${l} and dilations '${g}'`);let h=N.computeConv2DInfo(o.shape,s.shape,l,g,i,c,!0),x=$().getBool("WEBGL_PACK_DEPTHWISECONV")&&h.strideWidth<=2&&h.outChannels/h.inChannels===1,v=m?Sn(m,x):null,I=[o,s],T=a!=null,k=u!=null,A=m==="leakyrelu";if(T&&I.push(a),k&&I.push(u),A){let O=t.makeTensorInfo([],"float32",b.createScalarValue(f,"float32"));I.push(O),d.push(O)}let D;x?D=new du(h,T,v,k,A):D=new fu(h,T,v,k,A);let F=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],R=t.runWebGLProgram(D,I,"float32",F);return d.forEach(O=>t.disposeIntermediateTensorInfo(O)),R}var Ok={kernelName:Jn,backendName:"webgl",kernelFunc:q4};var Zf=class{constructor(e,t,n,o){this.sliceDim=e,this.strides=t,this.paramsShape=o,this.variableNames=["x","indices"],this.outputShape=n;let s=ae(n.length),a=`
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
      `}};function K4(r){let{inputs:e,backend:t}=r,{params:n,indices:o}=e,s=o.shape,a=s[s.length-1],u=b.sizeFromShape(n.shape),[l,i,p,c]=N.prepareAndValidate(n,o),m=V({inputs:{x:o},backend:t,attrs:{shape:[i,a]}}),f=V({inputs:{x:n},backend:t,attrs:{shape:[b.sizeFromShape(n.shape)/p,p]}});if(t.shouldExecuteOnCPU([n,o])||n.dtype==="string"){let x=t.readSync(o.dataId),v=t.bufferSync(n),I=o1(x,v,n.dtype,i,a,p,c,n.shape,u);return t.makeTensorInfo(l,n.dtype,I.values)}let d=new Zf(a,c,[i,p],n.shape),g=t.runWebGLProgram(d,[f,m],f.dtype),h=V({inputs:{x:g},backend:t,attrs:{shape:l}});return t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(g),h}var Pk={kernelName:Zo,backendName:"webgl",kernelFunc:K4};var Jf=class{constructor(e,t){this.variableNames=["A","indices"],this.outputShape=t,this.rank=t.length;let n=ae(this.rank),o=j4(e,2);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${e[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${o}));
      }
    `}};function j4(r,e){let t=["resRC.x","resRC.y","resRC.z","resRC.w"],n=[];for(let o=0;o<r.length;o++)o===2?n.push("index"):n.push(`${t[o]}`);return n.join()}function ow(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,indices:s}=e,{axis:a,batchDims:u}=n,l=b.parseAxisParam(a,o.shape)[0];if($().get("DEBUG")){let v=t.readSync(s.dataId),I=o.shape[l];for(let T=0;T<v.length;++T){let k=v[T];b.assert(k<=I-1&&k>=0,()=>`GatherV2: the index value ${k} is not in [0, ${I-1}]`)}}let i=N.segment_util.collectGatherOpShapeInfo(o,s,l,u),p=b.sizeFromShape(s.shape),c=[],m=V({inputs:{x:o},backend:t,attrs:{shape:[i.batchSize,i.outerSize,i.dimSize,i.sliceSize]}}),f=V({inputs:{x:s},backend:t,attrs:{shape:[i.batchSize,p/i.batchSize]}});c.push(m),c.push(f);let d=[i.batchSize,i.outerSize,p/i.batchSize,i.sliceSize];if(t.shouldExecuteOnCPU([o,s])||o.dtype==="string"){let v=t.bufferSync(f),I=t.bufferSync(m),T=s1(I,v,d);return c.forEach(k=>t.disposeIntermediateTensorInfo(k)),t.makeTensorInfo(i.outputShape,T.dtype,T.values)}let g=new Jf(m.shape,d),h=t.runWebGLProgram(g,[m,f],m.dtype);c.push(h);let x=V({inputs:{x:h},backend:t,attrs:{shape:i.outputShape}});return c.forEach(v=>t.disposeIntermediateTensorInfo(v)),x}var Mk={kernelName:Ua,backendName:"webgl",kernelFunc:ow};var X4="return float(a > b);",Y4=`
  return vec4(greaterThan(a, b));
`,Q4=Te({opSnippet:X4,packedOpSnippet:Y4,cpuKernelImpl:a1,dtype:"bool"}),Lk={kernelName:Ln,backendName:"webgl",kernelFunc:Q4};var Z4="return float(a >= b);",J4=`
  return vec4(greaterThanEqual(a, b));
`,eH=Te({opSnippet:Z4,packedOpSnippet:J4,dtype:"bool",cpuKernelImpl:i1}),Bk={kernelName:Bn,backendName:"webgl",kernelFunc:eH};function tH(r){let{inputs:e,backend:t}=r,{input:n}=e;return Kf(n,!0,t)}var Vk={kernelName:Bp,backendName:"webgl",kernelFunc:tH};var rH="return float(!isnan(x) && !isinf(x));",nH=Y({opSnippet:rH,dtype:"bool"}),Uk={kernelName:Wa,backendName:"webgl",kernelFunc:nH};var oH="return float(isinf(x));",sH=Y({opSnippet:oH,dtype:"bool"}),Wk={kernelName:Ga,backendName:"webgl",kernelFunc:sH};var aH="return float(isnan(x));",iH=Y({opSnippet:aH,dtype:"bool"}),Gk={kernelName:za,backendName:"webgl",kernelFunc:iH};var uH="return float(a < b);",lH=`
  return vec4(lessThan(a, b));
`,pH=Te({opSnippet:uH,packedOpSnippet:lH,cpuKernelImpl:u1,dtype:"bool"}),zk={kernelName:Vn,backendName:"webgl",kernelFunc:pH};var cH="return float(a <= b);",mH=`
  return vec4(lessThanEqual(a, b));
`,fH=Te({opSnippet:cH,packedOpSnippet:mH,cpuKernelImpl:l1,dtype:"bool"}),Hk={kernelName:Un,backendName:"webgl",kernelFunc:fH};function dH(r){let{backend:e,attrs:t}=r,{start:n,stop:o,num:s}=t,a=p1(n,o,s);return e.makeTensorInfo([a.length],"float32",a)}var qk={kernelName:es,backendName:"webgl",kernelFunc:dH};var hH=_r+`
  return x < 0.0 ? 0./0. : log(x);
`,gH=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,xH=Y({opSnippet:hH,packedOpSnippet:gH,cpuKernelImpl:c1}),Kk={kernelName:"Log",backendName:"webgl",kernelFunc:xH};var yH=_r+`
  return log(1.0 + x);
`,bH=Y({opSnippet:yH}),jk={kernelName:Ha,backendName:"webgl",kernelFunc:bH};var wH="return float(a >= 1.0 && b >= 1.0);",vH=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,SH=Te({opSnippet:wH,packedOpSnippet:vH,dtype:"bool"}),Xk={kernelName:qa,backendName:"webgl",kernelFunc:SH};var IH="return float(!(x >= 1.0));",CH=Y({opSnippet:IH}),Yk={kernelName:Ka,backendName:"webgl",kernelFunc:CH};var NH="return float(a >= 1.0 || b >= 1.0);",TH=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,_H=Te({opSnippet:NH,packedOpSnippet:TH,dtype:"bool"}),Qk={kernelName:ja,backendName:"webgl",kernelFunc:_H};var ed=class{constructor(e,t,n,o,s){this.variableNames=["x"],this.outputShape=[];let a=t,u=e[3]-1;this.outputShape=e;let l,i=`float(${n}) + float(${o}) * sum`;s===.5?l=`inversesqrt(${i})`:s===1?l=`1.0/(${i})`:l=`exp(log(${i}) * float(-${s}));`,this.userCode=`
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
    `}};var td=class{constructor(e,t,n,o,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=t,u=e[3]-1;this.outputShape=e;let l,i=`float(${n}) + float(${o}) * sum`;s===.5?l=`inversesqrt(${i})`:s===1?l=`1.0/(${i})`:l=`exp(log(${i}) * float(-${s}));`,this.userCode=`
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
    `}};var kH=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{depthRadius:s,bias:a,alpha:u,beta:l}=n,i=$().getBool("WEBGL_PACK_NORMALIZATION")?new td(o.shape,s,a,u,l):new ed(o.shape,s,a,u,l);return t.runWebGLProgram(i,[o],o.dtype)},Zk={kernelName:"LRN",backendName:"webgl",kernelFunc:kH};var rd=class{constructor(e,t,n,o,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=e,this.depth=e[3],this.depthRadius=t,this.bias=n,this.alpha=o,this.beta=s,this.userCode=`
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
    `}};var EH=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o,y:s,dy:a}=e,{depthRadius:u,bias:l,alpha:i,beta:p}=n,c=new rd(o.shape,u,l,i,p);return t.runWebGLProgram(c,[o,s,a],o.dtype)},Jk={kernelName:Lu,backendName:"webgl",kernelFunc:EH};function eE(r,e,t,n){let o=b.sizeFromShape(e),a=b.sizeFromShape(r.shape)/o,u=V({inputs:{x:r},attrs:{shape:[a,o]},backend:n}),l=ir(u,r.dtype,"max",n),i=V({inputs:{x:l},attrs:{shape:t},backend:n});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(l),i}function sw(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{reductionIndices:s,keepDims:a}=n,u=o.shape.length,l=b.parseAxisParam(s,o.shape),i=l,p=N.getAxesPermutation(i,u),c=p!=null,m=t.shouldExecuteOnCPU([o]),f=o;if(c){if(m){let I=t.texData.get(f.dataId).values,T=new Array(u);for(let D=0;D<T.length;D++)T[D]=o.shape[p[D]];let k=ea(I,o.shape,o.dtype,p,T);f=t.makeTensorInfo(T,o.dtype);let A=t.texData.get(f.dataId);A.values=k}else f=So(o,p,t);i=N.getInnerMostAxes(i.length,u)}N.assertAxesAreInnerMostDims("max",i,u);let[d,g]=N.computeOutAndReduceShapes(f.shape,i),h=d;a&&(h=N.expandShapeToKeepDim(d,l));let x;if(m){let I=t.texData.get(f.dataId).values,T=m1(I,b.sizeFromShape(g),h,o.dtype);x=t.makeTensorInfo(h,o.dtype);let k=t.texData.get(x.dataId);k.values=T}else x=eE(f,g,h,t);return c&&t.disposeIntermediateTensorInfo(f),x}var tE={kernelName:"Max",backendName:"webgl",kernelFunc:sw};var $H=uu+`
  return max(a, b);
`,AH=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+ar+`
  return result;
`,RH=Te({opSnippet:$H,packedOpSnippet:AH,cpuKernelImpl:f1}),rE={kernelName:Wn,backendName:"webgl",kernelFunc:RH};function DH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;Zr(o,"maxPool");let{filterSize:s,strides:a,pad:u,dimRoundingMode:l}=n,i=1;b.assert(N.eitherStridesOrDilationsAreOne(a,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let p=N.computePool2DInfo(o.shape,s,a,i,u,l);if(p.filterWidth===1&&p.filterHeight===1&&b.arraysEqual(p.inShape,p.outShape))return je({inputs:{x:o},backend:t});let c=new Pr(p,"max",!1);return t.runWebGLProgram(c,[o],o.dtype)}var nE={kernelName:ts,backendName:"webgl",kernelFunc:DH};function FH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,dataFormat:l,dimRoundingMode:i}=n,p=[1,1,1],c=N.computePool3DInfo(o.shape,s,a,p,u,i,l),m=new Io(c,"max",!1);return t.runWebGLProgram(m,[o],o.dtype)}var oE={kernelName:Xa,backendName:"webgl",kernelFunc:FH};var nd=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideHeight,n=e.strideWidth,o=e.dilationHeight,s=e.effectiveFilterHeight,a=e.effectiveFilterWidth,u=s-1-e.padInfo.top,l=a-1-e.padInfo.left,i=s*a-1;this.userCode=`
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
    `}},od=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideDepth,n=e.strideHeight,o=e.strideWidth,s=e.dilationDepth,a=e.dilationHeight,u=e.dilationWidth,l=e.effectiveFilterDepth,i=e.effectiveFilterHeight,p=e.effectiveFilterWidth,c=l-1-e.padInfo.front,m=i-1-e.padInfo.top,f=p-1-e.padInfo.left,d=l*i*p-1;this.userCode=`
      const ivec3 pads = ivec3(${c}, ${m}, ${f});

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

            for (int wC = 0; wC < ${p};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${o}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${i} * ${p} +
                  wR * ${p} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function OH(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,a=s,{filterSize:u,strides:l,pad:i,dimRoundingMode:p}=n,c=[1,1,1],m=N.computePool3DInfo(a.shape,u,l,c,i,p),f=new Io(m,"max",!0),d=t.runWebGLProgram(f,[a],a.dtype),g=new od(m),h=t.runWebGLProgram(g,[o,d],a.dtype);return t.disposeIntermediateTensorInfo(d),h}var sE={kernelName:Wp,backendName:"webgl",kernelFunc:OH};function PH(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s,output:a}=e,u=s;Zr([s,a],"maxPoolGrad");let{filterSize:l,strides:i,pad:p,dimRoundingMode:c}=n,m=N.computePool2DInfo(u.shape,l,i,1,p,c),f=!0,d=new Pr(m,"max",f),g=t.runWebGLProgram(d,[u],u.dtype),h=new nd(m),x=t.runWebGLProgram(h,[o,g],u.dtype);return t.disposeIntermediateTensorInfo(g),x}var aE={kernelName:Up,backendName:"webgl",kernelFunc:PH};function iE(r,e,t,n){let o=new Pr(t,"max",!1),s=n.runWebGLProgram(o,[r],"float32");o=new Pr(t,"max",!0,!0,e);let a=n.runWebGLProgram(o,[r],"float32");return[s,a]}var uE={kernelName:Ya,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{x:n}=r,{filterSize:o,strides:s,pad:a,includeBatchInIndex:u}=e,l=t;b.assert(n.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${n.shape.length}.`);let i=[1,1];b.assert(N.eitherStridesOrDilationsAreOne(s,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${i}'`);let p=N.computePool2DInfo(n.shape,o,s,i,a),[c,m]=iE(n,u,p,l);return[c,m]}};function lE(r,e,t,n){let o=b.sizeFromShape(e),a=b.sizeFromShape(r.shape)/o,u=V({inputs:{x:r},attrs:{shape:[a,o]},backend:n}),l=ir(u,"float32","mean",n),i=V({inputs:{x:l},attrs:{shape:t},backend:n});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(l),i}var pE={kernelName:rs,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{x:n}=r,{keepDims:o,axis:s}=e,a=t,u=n.shape.length,l=b.parseAxisParam(s,n.shape),i=l,p=N.getAxesPermutation(i,u),c=p!=null,m=a.shouldExecuteOnCPU([n]),f=[],d=n;if(c){if(m){let T=a.texData.get(d.dataId).values,k=new Array(u);for(let F=0;F<k.length;F++)k[F]=n.shape[p[F]];let A=ea(T,n.shape,n.dtype,p,k);d=a.makeTensorInfo(k,n.dtype);let D=a.texData.get(d.dataId);D.values=A}else d=So(n,p,a);f.push(d),i=N.getInnerMostAxes(i.length,u)}N.assertAxesAreInnerMostDims("sum",i,u);let[g,h]=N.computeOutAndReduceShapes(d.shape,i),x=g;o&&(x=N.expandShapeToKeepDim(g,l));let v=lE(d,h,x,a);for(let I of f)a.disposeIntermediateTensorInfo(I);return v}};function MH(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n,u=o.shape.length,l=b.parseAxisParam(s,o.shape),i=l,p=N.getAxesPermutation(i,u),c=o;p!=null&&(c=Me({inputs:{x:o},backend:t,attrs:{perm:p}}),i=N.getInnerMostAxes(i.length,o.shape.length)),N.assertAxesAreInnerMostDims("min",i,u);let[m,f]=N.computeOutAndReduceShapes(c.shape,i),d=b.sizeFromShape(f),g=V({inputs:{x:c},backend:t,attrs:{shape:[-1,d]}}),h=ir(g,g.dtype,"min",t),x;if(a){let v=N.expandShapeToKeepDim(m,l);x=V({inputs:{x:h},backend:t,attrs:{shape:v}})}else x=V({inputs:{x:h},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(h),p!=null&&t.disposeIntermediateTensorInfo(c),x}var cE={kernelName:"Min",backendName:"webgl",kernelFunc:MH};var LH=uu+`
  return min(a, b);
`,BH=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+ar+`
  return result;
`,VH=Te({opSnippet:LH,packedOpSnippet:BH,cpuKernelImpl:d1}),mE={kernelName:Gn,backendName:"webgl",kernelFunc:VH};var sd=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=t.map((p,c)=>p[0]+e[c]+p[1]);let o=e.length,s=ae(o),a=t.map(p=>p[0]).join(","),u=t.map((p,c)=>p[0]+e[c]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,o),i=n==="reflect"?0:1;if(o===1){this.userCode=`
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
    `}};var ad=class{constructor(e,t,n){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t.map((d,g)=>d[0]+e[g]+d[1]);let o=e.length,s=ae(o),a=t.map(d=>d[0]).join(","),u=t.map((d,g)=>d[0]+e[g]).join(","),l=Ke("rc",o),i=Ke("source",o),p=`${l[o-1]} < ${this.outputShape[o-1]}`,c=o===1?"source":`vec2(${i.slice(-2).join()})`,m=n==="reflect"?0:1,f="";if(o===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${i.join()}), ${c});
        ${l[o-1]} += 1;
        if(${p}) {
          ${d}
          result[1] = getChannel(getX(${i.join()}), ${c});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${i.join()}), ${c});
        ${l[o-1]} += 1;
        if(${p}) {
          ${d}
          result[1] = getChannel(getX(${i.join()}), ${c});
        }
        rc = outputLoc;
        ${l[o-2]} += 1;
        if(${l[o-2]} < ${this.outputShape[o-2]}) {
          ${d}
          result[2] = getChannel(getX(${i.join()}), ${c});
          ${l[o-1]} += 1;
          if(${p}) {
            ${d}
            result[3] = getChannel(getX(${i.join()}), ${c});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${u});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var UH=({inputs:r,backend:e,attrs:t})=>{let{x:n}=r,{paddings:o,mode:s}=t,a=$().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new ad(n.shape,o,s):new sd(n.shape,o,s);return e.runWebGLProgram(a,[n],n.dtype)},fE={kernelName:ns,backendName:"webgl",kernelFunc:UH};var WH=`if (b == 0.0) return NAN;
  return mod(a, b);`,GH=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+ar+`
  return result;
`,zH=Te({opSnippet:WH,packedOpSnippet:GH}),dE={kernelName:"Mod",backendName:"webgl",kernelFunc:zH};var id=class{constructor(e,t,n){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[e,n],this.userCode=`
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
    `}};var HH=`
if (a == b) {
  return 1.0;
};
return a / b;`,qH=`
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
`,aw=Te({opSnippet:HH,packedOpSnippet:qH,checkOutOfBounds:!0}),hE={kernelName:La,backendName:"webgl",kernelFunc:aw};var gE="return a - b;",iw=Te({opSnippet:gE,packedOpSnippet:gE,supportsComplex:!0,cpuKernelImpl:O1}),xE={kernelName:"Sub",backendName:"webgl",kernelFunc:iw};function uw(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{dim:s}=n,a=b.parseAxisParam([s],o.shape),u=sw({inputs:{x:o},backend:t,attrs:{reductionIndices:a,keepDims:!1}}),l=N.expandShapeToKeepDim(u.shape,a),i=V({inputs:{x:u},backend:t,attrs:{shape:l}}),p=iw({inputs:{a:o,b:i},backend:t}),c=rw({inputs:{x:p},backend:t}),m=ta({inputs:{x:c},backend:t,attrs:{axis:a,keepDims:!1}}),f=V({inputs:{x:m},backend:t,attrs:{shape:l}}),d=aw({inputs:{a:c,b:f},backend:t});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(c),t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(f),d}var yE={kernelName:ys,backendName:"webgl",kernelFunc:uw};function KH(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{numSamples:s,seed:a,normalized:u}=n,l=u?o:uw({inputs:{logits:o},backend:t,attrs:{dim:o.shape.length-1}}),i=l.shape[0],p=l.shape[1],c=new id(i,p,s),m=[[a]],f=t.runWebGLProgram(c,[l],"int32",m);return u||t.disposeIntermediateTensorInfo(l),f}var bE={kernelName:os,backendName:"webgl",kernelFunc:KH};var jH=st+`
  return -x;
`,XH=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function YH(r){let{inputs:e,backend:t}=r,{x:n}=e;if(t.shouldExecuteOnCPU([n])){let s=t.texData.get(n.dataId),[a,u]=g1(s.values,n.shape,n.dtype);return t.makeTensorInfo(u,n.dtype,a)}let o;return $().getBool("WEBGL_PACK_UNARY_OPERATIONS")?o=new qt(n.shape,XH):o=new xt(n.shape,jH),t.runWebGLProgram(o,[n],n.dtype)}var wE={kernelName:"Neg",backendName:"webgl",kernelFunc:YH};var QH=Yr.nonMaxSuppressionV3Impl;function ZH(r){N.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:a,iouThreshold:u,scoreThreshold:l}=n,i=t.readSync(o.dataId),p=t.readSync(s.dataId),{selectedIndices:c}=QH(i,p,a,u,l);return t.makeTensorInfo([c.length],"int32",new Int32Array(c))}var vE={kernelName:ss,backendName:"webgl",kernelFunc:ZH};var JH=Yr.nonMaxSuppressionV4Impl;function eq(r){N.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:a,iouThreshold:u,scoreThreshold:l,padToMaxOutputSize:i}=n,p=t.readSync(o.dataId),c=t.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=JH(p,c,a,u,l,i);return[t.makeTensorInfo([m.length],"int32",new Int32Array(m)),t.makeTensorInfo([],"int32",new Int32Array([f]))]}var SE={kernelName:as,backendName:"webgl",kernelFunc:eq};var tq=Yr.nonMaxSuppressionV5Impl;function rq(r){N.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:n}=r,{boxes:o,scores:s}=e,{maxOutputSize:a,iouThreshold:u,scoreThreshold:l,softNmsSigma:i}=n,p=t.readSync(o.dataId),c=t.readSync(s.dataId),m=a,f=u,d=l,g=i,{selectedIndices:h,selectedScores:x}=tq(p,c,m,f,d,g);return[t.makeTensorInfo([h.length],"int32",new Int32Array(h)),t.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var IE={kernelName:is,backendName:"webgl",kernelFunc:rq};var ud=class{constructor(e,t,n,o){this.variableNames=["indices"],this.outputShape=[e,t],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${o}), float(${n}),
                      float(index == coords.y)));
      }
    `}};var nq=r=>{let{inputs:e,backend:t,attrs:n}=r,{indices:o}=e,{dtype:s,depth:a,onValue:u,offValue:l}=n,i=b.sizeFromShape(o.shape),p=new ud(i,a,u,l),c=V({inputs:{x:o},backend:t,attrs:{shape:[i]}}),m=t.runWebGLProgram(p,[c],s);t.disposeIntermediateTensorInfo(c);let f=[...o.shape,a],d=V({inputs:{x:m},backend:t,attrs:{shape:f}});return t.disposeIntermediateTensorInfo(m),d},CE={kernelName:us,backendName:"webgl",kernelFunc:nq};function Ll(r){let{inputs:e,backend:t}=r,{x:n}=e;if(n.dtype==="complex64"){let o=In({inputs:{input:n},backend:t}),s=Ll({inputs:{x:o},backend:t}),a=na({inputs:{input:n},backend:t}),u=Ll({inputs:{x:a},backend:t}),l=jt({inputs:{real:s,imag:u},backend:t});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(s),t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(u),l}else return Cn({attrs:{shape:n.shape,dtype:n.dtype,value:n.dtype==="string"?"":0},backend:t})}var NE={kernelName:Si,backendName:"webgl",kernelFunc:Ll};function TE(r){let{inputs:e,backend:t}=r,{x:n}=e;if(n.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(n.dtype==="complex64"){let o=In({inputs:{input:n},backend:t}),s=TE({inputs:{x:o},backend:t}),a=na({inputs:{input:n},backend:t}),u=Ll({inputs:{x:a},backend:t}),l=jt({inputs:{real:s,imag:u},backend:t});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(s),t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(u),l}else return Cn({attrs:{shape:n.shape,dtype:n.dtype,value:1},backend:t})}var _E={kernelName:Qa,backendName:"webgl",kernelFunc:TE};function oq(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n;if(e.length===1)return qf({inputs:{input:e[0]},backend:t,attrs:{dim:o}});let s=e[0].shape,a=e[0].dtype;e.forEach(p=>{b.assertShapesMatch(s,p.shape,"All tensors passed to stack must have matching shapes"),b.assert(a===p.dtype,()=>"All tensors passed to stack must have matching dtypes")});let u=[],l=e.map(p=>{let c=qf({inputs:{input:p},backend:t,attrs:{dim:o}});return u.push(c),c}),i=tw({inputs:l,backend:t,attrs:{axis:o}});return u.forEach(p=>t.disposeIntermediateTensorInfo(p)),i}var kE={kernelName:Za,backendName:"webgl",kernelFunc:oq};var ld=class{constructor(e,t,n){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((i,p)=>i[0]+e[p]+i[1]);let o=e.length,s=ae(o),a=t.map(i=>i[0]).join(","),u=t.map((i,p)=>i[0]+e[p]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,o);if(o===1){this.userCode=`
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
    `}};var pd=class{constructor(e,t,n){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((g,h)=>g[0]+e[h]+g[1]);let o=e.length,s=ae(o),a=t.map(g=>g[0]).join(","),u=t.map((g,h)=>g[0]+e[h]).join(","),l=Ke("rc",o),i=Ke("source",o),p=`${l[o-1]} < ${this.outputShape[o-1]}`,c=o===1?"source":`vec2(${i.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${l[o-1]} += 1;
       if(${p}) {
      `,o===1?"":`}
       rc = outputLoc;
       ${l[o-2]} += 1;
       if(${l[o-2]} < ${this.outputShape[o-2]}) {`,o===1?"":`  ${l[o-1]} += 1;
         if(${p}) {`],f=o===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let g=0,h=o===1?2:4;g<h;g++)d+=`
        ${m[g]}
        if (${f}) {
          result[${g}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${g}] = getChannel(getX(${i.join()}), ${c});
        }
      `;d+=o===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${u});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var lw=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{paddings:s,constantValue:a}=n;if(b.sizeFromShape(o.shape)===0){let i=s.map((p,c)=>p[0]+o.shape[c]+p[1]);return Cn({backend:t,attrs:{shape:i,value:a,dtype:o.dtype}})}let u=$().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new pd(o.shape,s,a):new ld(o.shape,s,a),l=[[a]];return t.runWebGLProgram(u,[o],o.dtype,l)},EE={kernelName:ls,backendName:"webgl",kernelFunc:lw};var sq=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,aq=`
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
  `+ar+`
  return result;
`,iq=Te({opSnippet:sq,packedOpSnippet:aq}),$E={kernelName:"Pow",backendName:"webgl",kernelFunc:iq};function uq(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,keepDims:a}=n,u=o.shape.length,l=[],i=b.parseAxisParam(s,o.shape),p=i,c=N.getAxesPermutation(p,u),m=o;c!=null&&(m=Me({inputs:{x:o},backend:t,attrs:{perm:c}}),p=N.getInnerMostAxes(p.length,u),l.push(m)),N.assertAxesAreInnerMostDims("prod",p,u);let f;if(t.shouldExecuteOnCPU([m])){let d=t.texData.get(m.dataId).values,{outVals:g,outShape:h,outDtype:x}=y1(m.shape,m.dtype,d,p);f=t.makeTensorInfo(h,x,g)}else{let[d,g]=N.computeOutAndReduceShapes(m.shape,p),h=b.sizeFromShape(g),x=V({inputs:{x:m},backend:t,attrs:{shape:[-1,h]}}),v=As(o.dtype),I=ir(x,v,"prod",t);f=V({inputs:{x:I},backend:t,attrs:{shape:d}}),l.push(x),l.push(I)}if(a){l.push(f);let d=N.expandShapeToKeepDim(f.shape,i);f=V({inputs:{x:f},backend:t,attrs:{shape:d}})}return l.forEach(d=>t.disposeIntermediateTensorInfo(d)),f}var AE={kernelName:qn,backendName:"webgl",kernelFunc:uq};function lq(r){let{inputs:e,backend:t,attrs:n}=r,{paramsNestedSplits:o,paramsDenseValues:s,indices:a}=e,{outputRaggedRank:u}=n,l=o.map(x=>t.readSync(x.dataId)),i=o.map(x=>x.shape),p=t.readSync(s.dataId),c=t.readSync(a.dataId),[m,f,d]=b1(l,i,p,s.shape,s.dtype,c,a.shape,u),g=m.map(x=>t.makeTensorInfo([x.length],"int32",x)),h=t.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var RE={kernelName:Gp,backendName:"webgl",kernelFunc:lq};function pq(r){let{inputs:e,backend:t}=r,{starts:n,limits:o,deltas:s}=e,a=t.readSync(n.dataId),u=t.readSync(o.dataId),l=t.readSync(s.dataId),[i,p]=w1(a,n.shape,n.dtype,u,o.shape,l,s.shape),c=t.makeTensorInfo([i.length],"int32",i),m=t.makeTensorInfo([p.length],n.dtype,p);return[c,m]}var DE={kernelName:zp,backendName:"webgl",kernelFunc:pq};function cq(r){let{inputs:e,backend:t,attrs:n}=r,{shape:o,values:s,defaultValue:a,rowPartitionTensors:u}=e,{rowPartitionTypes:l}=n,i=t.readSync(o.dataId),p=t.readSync(s.dataId),c=t.readSync(a.dataId),m=u.map(h=>t.readSync(h.dataId)),f=u.map(h=>h.shape),[d,g]=v1(i,o.shape,p,s.shape,s.dtype,c,a.shape,m,f,l);return t.makeTensorInfo(d,s.dtype,g)}var FE={kernelName:Hp,backendName:"webgl",kernelFunc:cq};var pw=r=>{let{backend:e,attrs:t}=r,{start:n,stop:o,step:s,dtype:a}=t,u=S1(n,o,s,a);return e.makeTensorInfo([u.length],a,u)},OE={kernelName:Ja,backendName:"webgl",kernelFunc:pw};var mq="return 1.0 / x;",fq=Y({opSnippet:mq}),PE={kernelName:ei,backendName:"webgl",kernelFunc:fq};var dq=st+`
  return (x < 0.0) ? 0.0 : x;
`,hq=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,gq=Y({opSnippet:dq,packedOpSnippet:hq}),ME={kernelName:ti,backendName:"webgl",kernelFunc:gq};var xq=st+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,yq=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,bq=Y({opSnippet:xq,packedOpSnippet:yq}),LE={kernelName:ni,backendName:"webgl",kernelFunc:bq};var cd=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.outputShape=[];let[a,u,l,i]=e;this.outputShape=[a,t,n,i];let p=[o&&t>1?u-1:u,o&&n>1?l-1:l],c=[o&&t>1?t-1:t,o&&n>1?n-1:n],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${p[0]/c[0]},
          ${p[1]/c[1]});
      const vec2 inputShapeRC = vec2(${u}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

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
    `}};var md=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,u,l,i]=e;this.outputShape=[a,t,n,i];let p=[o&&t>1?u-1:u,o&&n>1?l-1:l],c=[o&&t>1?t-1:t,o&&n>1?n-1:n],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${p[0]/c[0]},
          ${p[1]/c[1]},
          ${p[1]/c[1]});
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
        vec3 sourceFracIndexRC = ${m};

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
    `}};function wq(r){let{inputs:e,backend:t,attrs:n}=r,{images:o}=e,{alignCorners:s,halfPixelCenters:a,size:u}=n,[l,i]=u,p=$().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new md(o.shape,l,i,s,a):new cd(o.shape,l,i,s,a);return t.runWebGLProgram(p,[o],"float32")}var BE={kernelName:ms,backendName:"webgl",kernelFunc:wq};var fd=class{constructor(e,t,n){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,o,s]=t,[,a,u]=e,l=[n&&a>1?o-1:o,n&&u>1?s-1:s],i=[n&&a>1?a-1:a,n&&u>1?u-1:u],p=l[0]/i[0],c=l[1]/i[1],m=1/p,f=1/c,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${p});
        const float widthScale = float(${c});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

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
    `}};function vq(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:a}=n,u=new fd(s.shape,o.shape,a);return t.runWebGLProgram(u,[s],s.dtype)}var VE={kernelName:Uu,backendName:"webgl",kernelFunc:vq};var dd=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.outputShape=[];let[a,u,l,i]=e;this.outputShape=[a,t,n,i];let p=[o&&t>1?u-1:u,o&&n>1?l-1:l],c=[o&&t>1?t-1:t,o&&n>1?n-1:n],m=o?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${p[0]/c[0]},
          ${p[1]/c[1]});
      const vec2 inputShapeRC = vec2(${u}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var hd=class{constructor(e,t,n,o,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,u,l,i]=e;this.outputShape=[a,t,n,i];let p=[o&&t>1?u-1:u,o&&n>1?l-1:l],c=[o&&t>1?t-1:t,o&&n>1?n-1:n],m=o?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${p[0]/c[0]},
          ${p[1]/c[1]},
          ${p[1]/c[1]});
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

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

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
    `}};function Sq(r){let{inputs:e,backend:t,attrs:n}=r,{images:o}=e,{alignCorners:s,halfPixelCenters:a,size:u}=n,[l,i]=u,p=$().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new hd(o.shape,l,i,s,a):new dd(o.shape,l,i,s,a);return t.runWebGLProgram(p,[o],o.dtype)}var UE={kernelName:cs,backendName:"webgl",kernelFunc:Sq};var gd=class{constructor(e,t,n){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,o,s]=t,[,a,u]=e,l=[n&&a>1?o-1:o,n&&u>1?s-1:s],i=[n&&a>1?a-1:a,n&&u>1?u-1:u],p=l[0]/i[0],c=l[1]/i[1],m=1/p,f=1/c,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${p});
        const float widthScale = float(${c});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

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
    `}};function Iq(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:a}=n,u=new gd(s.shape,o.shape,a);return t.runWebGLProgram(u,[s],s.dtype)}var WE={kernelName:Vu,backendName:"webgl",kernelFunc:Iq};var xd=class{constructor(e,t){this.variableNames=["x"];let n=e.length;if(n>4)throw new Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);if(this.outputShape=e,n===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${e[0]} - coord - 1));
        }
      `;return}let o=u=>t.indexOf(u)!==-1&&e[u]!==1?`${e[u]} - coords[${u}] - 1`:`coords[${u}]`,s=e.map((u,l)=>o(l)).join(","),a=ae(n);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var yd=class{constructor(e,t){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let n=e.length;if(n>4)throw new Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);this.outputShape=e;let o=Ke("rc",n),s=`${o[n-1]} + 1 < ${this.outputShape[n-1]}`,a=`${o[n-2]} + 1 < ${this.outputShape[n-2]}`,u=ae(n);n===1?this.userCode=`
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
            result.b = ${p(o.slice())};
            if(${s}) {
              result.a = ${c(o.slice())};
            }
          }
          setOutput(result);
        }
    `;function l(d){return m(d)}function i(d){return d[n-1]="("+d[n-1]+" + 1)",m(d)}function p(d){return d[n-2]="("+d[n-2]+" + 1)",m(d)}function c(d){return d[n-1]="("+d[n-1]+" + 1)",d[n-2]="("+d[n-2]+" + 1)",m(d)}function m(d){let g=e.map((v,I)=>f(I,d)),h=g.join(","),x=g.slice(-2).join(",");return`getChannel(getX(${h}), vec2(${x}))`}function f(d,g){return t.indexOf(d)!==-1&&e[d]!==1?`${e[d]} - ${g[d]} - 1`:`${g[d]}`}}};function Cq(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dims:s}=n,a=o.shape.length,u=b.parseAxisParam(s,o.shape);if(a===0)return je({inputs:{x:o},backend:t});let l=$().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new yd(o.shape,u):new xd(o.shape,u);return t.runWebGLProgram(l,[o],o.dtype)}var GE={kernelName:fs,backendName:"webgl",kernelFunc:Cq};var bd=class{constructor(e,t){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let n=e[1],o=e[2];this.outputShape=e;let s="";typeof t=="number"?s=`float outputValue = ${t.toFixed(2)};`:s=`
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
    `}};var zE={kernelName:Ns,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{image:n}=r,{radians:o,fillValue:s,center:a}=e,u=t,l=new bd(n.shape,s),[i,p]=N.getImageCenter(a,n.shape[1],n.shape[2]),c=[[i,p,Math.sin(o),Math.cos(o)]];return u.runWebGLProgram(l,[n],n.dtype,c)}};var Nq=`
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
`,Tq=Y({opSnippet:Nq}),HE={kernelName:oi,backendName:"webgl",kernelFunc:Tq};var _q="return inversesqrt(x);",kq=Y({opSnippet:_q,cpuKernelImpl:I1}),qE={kernelName:Kn,backendName:"webgl",kernelFunc:kq};var Co=class{constructor(e,t,n,o,s,a,u=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let i=ae(s.length),p=ae(a.length),c="";n===1?c="i":n===2&&(c="i, j");let m=`getIndices(${c})`,f="";o===1?f="i":o===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,g="";l&&(g="coords[0], coords[1]");let h=`getDefaultValue(${g})`,x=t>1?"strides[j]":"strides";this.userCode=`
        ${i} strides = ${i}(${s});

        void main() {
          ${p} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${e}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${t}; j++) {
              int index = round(${m});
              flattenedIndex += index * ${x};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${d};
              found = true;
            }
          }
          setOutput(mix(${h}, sum, float(found)));
        }
      `}};var wd=class{constructor(e,t,n,o,s,a,u=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=a;let i=ae(s.length),p=ae(a.length),c="";n===1?c="i":n===2&&(c="i, j");let m=`getIndices(${c})`,f="";o===1?f="i":o===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,g="";l&&(g="coords[0], coords[1]");let h=`getDefaultValue(${g})`,x=t>1?"strides[j]":"strides",v=t>1?"strides[j + 1]":"strides";this.userCode=`
        ${i} strides = ${i}(${s});

        void main() {
          ${p} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${e}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${t}; j+=2) {
              ivec4 index = round(${m});
              flattenedIndex += index.xz * ${x};
              if (j + 1 < ${t}) {
                flattenedIndex += index.yw * ${v};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${d};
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
          setOutput(mix(${h}, sum, found));
        }
      `}};function Eq(r){let{inputs:e,backend:t,attrs:n}=r,{indices:o,updates:s}=e,{shape:a}=n,{sliceRank:u,numUpdates:l,sliceSize:i,strides:p,outputSize:c}=N.calculateShapes(s,o,a),m=[c/i,i];if(c===0)return t.makeTensorInfo(a,o.dtype);let f=V({inputs:{x:o},backend:t,attrs:{shape:[l,u]}}),d=V({inputs:{x:s},backend:t,attrs:{shape:[l,i]}}),g=t.makeTensorInfo([],"float32",new Float32Array([0])),h;$().getBool("WEBGL_PACK")?h=new wd(l,u,f.shape.length,d.shape.length,p,m):h=new Co(l,u,f.shape.length,d.shape.length,p,m);let x=t.runWebGLProgram(h,[d,f,g],d.dtype),v=V({inputs:{x},backend:t,attrs:{shape:a}});return t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(x),t.disposeIntermediateTensorInfo(g),v}var KE={kernelName:ds,backendName:"webgl",kernelFunc:Eq};var vd=class{constructor(e,t,n,o){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[e,n];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(t+1))}; ++i) { if (left >= right) break;`,u=$().getNumber("WEBGL_VERSION")===2?s:a,l=o==="left"?"<":"<=";this.userCode=`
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
     `}};function $q(r){let{inputs:e,backend:t,attrs:n}=r,{sortedSequence:o,values:s}=e,{side:a}=n,u=new vd(o.shape[0],o.shape[1],s.shape[1],a),l=[[o.shape[1]]];return t.runWebGLProgram(u,[o,s],"int32",l)}var jE={kernelName:gs,backendName:"webgl",kernelFunc:$q};var Sd=class{constructor(e,t,n){this.variableNames=["c","a","b"],this.outputShape=t;let o,s;if(n>4)throw Error(`Where for rank ${n} is not yet supported`);if(n===1)s="resRC",o="resRC";else{let u=["resRC.x","resRC.y","resRC.z","resRC.w"],l=[],i=[];for(let p=0;p<t.length;p++)i.push(`${u[p]}`),p<e&&l.push(`${u[p]}`);o=l.join(),s=i.join()}let a=ae(n);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${o});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function Aq(r){let{inputs:e,backend:t}=r,{condition:n,t:o,e:s}=e,a=new Sd(n.shape.length,o.shape,o.shape.length);return t.runWebGLProgram(a,[n,o,s],kt(o.dtype,s.dtype))}var XE={kernelName:si,backendName:"webgl",kernelFunc:Aq};var Rq=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${N.SELU_SCALEALPHA};
  float scale = ${N.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,Dq=Y({opSnippet:Rq}),YE={kernelName:ai,backendName:"webgl",kernelFunc:Dq};var Fq=_r+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,Oq=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Pq=Y({opSnippet:Fq,packedOpSnippet:Oq,cpuKernelImpl:N1}),QE={kernelName:jn,backendName:"webgl",kernelFunc:Pq};var Mq=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,Lq=Y({opSnippet:Mq}),ZE={kernelName:ui,backendName:"webgl",kernelFunc:Lq};var Bq=_r+`
  return sin(x);
`,Vq=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${ar}
  return result;
`,Uq=Y({opSnippet:Bq,packedOpSnippet:Vq}),JE={kernelName:"Sin",backendName:"webgl",kernelFunc:Uq};var Wq=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,Gq=Y({opSnippet:Wq}),e2={kernelName:ii,backendName:"webgl",kernelFunc:Gq};var zq=`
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
`,Hq=Y({opSnippet:zq}),t2={kernelName:li,backendName:"webgl",kernelFunc:Hq};var qq=r=>{let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,paddings:a}=n;b.assert(o.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let u=s.reduce((x,v)=>x*v),l=[[0,0]];l.push(...a);for(let x=1+s.length;x<o.shape.length;++x)l.push([0,0]);let i=[],p=lw({inputs:{x:o},backend:t,attrs:{paddings:l,constantValue:0}}),c=N.getReshaped(p.shape,s,u,!1),m=N.getPermuted(c.length,s.length,!1),f=N.getReshapedPermuted(p.shape,s,u,!1),d=V({inputs:{x:p},backend:t,attrs:{shape:c}}),g=Me({inputs:{x:d},backend:t,attrs:{perm:m}}),h=V({inputs:{x:g},backend:t,attrs:{shape:f}});return i.push(p),i.push(d),i.push(g),i.forEach(x=>t.disposeIntermediateTensorInfo(x)),h},r2={kernelName:pi,backendName:"webgl",kernelFunc:qq};function Kq(r){let{inputs:e,backend:t}=r,{indices:n,values:o,denseShape:s,defaultValue:a}=e;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(n.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${n.shape}`);if(o.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${o.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let u=t.readSync(n.dataId),l=t.readSync(o.dataId),i=t.readSync(s.dataId),p=t.readSync(a.dataId)[0],[c,m,f,d,g]=_1(u,n.shape,n.dtype,l,o.dtype,i,p);return[t.makeTensorInfo(m,n.dtype,c),t.makeTensorInfo([m[0]],o.dtype,f),t.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),t.makeTensorInfo([g.length],n.dtype,new Int32Array(g))]}var n2={kernelName:mi,backendName:"webgl",kernelFunc:Kq};function jq(r){let{inputs:e,backend:t}=r,{inputIndices:n,inputShape:o,newShape:s}=e;if(n.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${n.shape}`);if(o.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${o.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(t.readSync(o.dataId)),u=t.readSync(n.dataId),l=Array.from(t.readSync(s.dataId)),[i,p,c]=k1(u,n.shape,n.dtype,a,l);return[t.makeTensorInfo(p,n.dtype,i),t.makeTensorInfo([c.length],s.dtype,new Int32Array(c))]}var o2={kernelName:bs,backendName:"webgl",kernelFunc:jq};function Xq(r){let{inputs:e,backend:t}=r,{data:n,indices:o,segmentIds:s}=e;if(n.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${o.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=t.readSync(n.dataId),u=t.readSync(o.dataId),l=t.readSync(s.dataId),[i,p]=rf(a,n.shape,n.dtype,u,l,!0);return t.makeTensorInfo(p,n.dtype,i)}var s2={kernelName:fi,backendName:"webgl",kernelFunc:Xq};function Yq(r){let{inputs:e,backend:t}=r,{data:n,indices:o,segmentIds:s}=e;if(n.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(o.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${o.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=t.readSync(n.dataId),u=t.readSync(o.dataId),l=t.readSync(s.dataId),[i,p]=rf(a,n.shape,n.dtype,u,l);return t.makeTensorInfo(p,n.dtype,i)}var a2={kernelName:di,backendName:"webgl",kernelFunc:Yq};function Qq(r){let{inputs:e,backend:t,attrs:n}=r,{sparseIndices:o,sparseValues:s,defaultValue:a}=e,{outputShape:u}=n,{sliceRank:l,numUpdates:i,sliceSize:p,strides:c,outputSize:m}=N.calculateShapes(s,o,u),f=!1;if(s.dtype==="string"){let x=t.bufferSync(o),v=t.bufferSync(s),I=b.decodeString(t.readSync(a.dataId)[0]),T=C1(x,v,u,m,p,i,l,c,I,f);return t.makeTensorInfo(u,T.dtype,T.values)}let d=new Co(i,l,o.shape.length,s.shape.length,c,[m,1],f),g=t.runWebGLProgram(d,[s,o,a],s.dtype),h=V({inputs:{x:g},backend:t,attrs:{shape:u}});return t.disposeIntermediateTensorInfo(g),h}var i2={kernelName:ws,backendName:"webgl",kernelFunc:Qq};function Zq(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{numOrSizeSplits:s,axis:a}=n,u=b.parseAxisParam(a,o.shape)[0],l=N.prepareSplitSize(o,s,u),i=o.shape.length,p=new Array(i).fill(0),c=o.shape.slice();return l.map(m=>{let f=[...c];f[u]=m;let d=Mr({inputs:{x:o},backend:t,attrs:{begin:p,size:f}});return p[u]+=m,d})}var u2={kernelName:ci,backendName:"webgl",kernelFunc:Zq};var l2="return sqrt(x);",Jq=Y({opSnippet:l2,packedOpSnippet:l2,cpuKernelImpl:E1}),p2={kernelName:Xn,backendName:"webgl",kernelFunc:Jq};var eK="return x * x;",tK=Y({opSnippet:eK}),c2={kernelName:qp,backendName:"webgl",kernelFunc:tK};var m2="return (a - b) * (a - b);",rK=Te({opSnippet:m2,packedOpSnippet:m2}),f2={kernelName:Yn,backendName:"webgl",kernelFunc:rK};function nK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e;if(o.dtype!=="string")throw new Error("Input must be of datatype string");let s=t.readSync(o.dataId),a=N.fromUint8ToStringArray(s),u=$1(a,"string",n);return t.makeTensorInfo(o.shape,"string",u)}var d2={kernelName:hi,backendName:"webgl",kernelFunc:nK};function oK({inputs:r,attrs:e,backend:t}){let{x:n}=r,o=st+`
    return x > 0.0 ? 1.0 : float(${e.alpha});
  `,s=new xt(n.shape,o);return t.runWebGLProgram(s,[n],n.dtype)}var h2={kernelName:Cs,backendName:"webgl",kernelFunc:oK};var Id=class{constructor(e,t,n){this.variableNames=["x"],this.outputShape=n;let o=n.length,s=ae(n.length),a=ae(n.length),u="";if(o===1)u="coords * strides + begin";else{let l=0;u=n.map((i,p)=>(l++,n.length===1?`coords * strides[${p}] + begin[${p}]`:`coords[${l-1}] * strides[${p}] + begin[${p}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${e});
      ${s} strides = ${s}(${t});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${u}));
      }
    `}};function sK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{begin:s,end:a,strides:u,beginMask:l,endMask:i,ellipsisMask:p,newAxisMask:c,shrinkAxisMask:m}=n,{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:v,end:I,strides:T}=ot.sliceInfo(o.shape,s,a,u,l,i,p,c,m),k;if(g)k=V({inputs:{x:o},backend:t,attrs:{shape:d}});else if(h||x){b.assert(o.shape.length>=1,()=>`Input must have rank at least 1, got: ${o.shape.length}`);let D=ot.computeOutShape(v,I,T),F=Mr({inputs:{x:o},backend:t,attrs:{begin:v,size:D}});k=V({inputs:{x:F},backend:t,attrs:{shape:d}}),t.disposeIntermediateTensorInfo(F)}else if(t.shouldExecuteOnCPU([o])){let F=t.readSync(o.dataId),R=he(o.shape,o.dtype,F),O=A1(f,R,T,v);k=t.makeTensorInfo(d,o.dtype,O.values)}else{let F=new Id(v,T,f);k=t.runWebGLProgram(F,[o],o.dtype)}let A=V({inputs:{x:k},backend:t,attrs:{shape:d}});return t.disposeIntermediateTensorInfo(k),A}var g2={kernelName:vs,backendName:"webgl",kernelFunc:sK};function aK(r){let{inputs:e,backend:t,attrs:n}=r,{separator:o,nGramWidths:s,leftPad:a,rightPad:u,padWidth:l,preserveShortSequences:i}=n,{data:p,dataSplits:c}=e,m=t.readSync(p.dataId),f=t.readSync(c.dataId),[d,g]=R1(m,f,o,s,a,u,l,i);return[t.makeTensorInfo([d.length],"string",d),t.makeTensorInfo(c.shape,"int32",g)]}var x2={kernelName:gi,backendName:"webgl",kernelFunc:aK};function iK(r){let{inputs:e,backend:t,attrs:n}=r,{skipEmpty:o}=n,{input:s,delimiter:a}=e;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let u=t.readSync(s.dataId),l=t.readSync(a.dataId)[0],[i,p,c]=D1(u,l,o),m=p.length;return[t.makeTensorInfo([m,2],"int32",i),t.makeTensorInfo([m],"string",p),t.makeTensorInfo([2],"int32",new Int32Array(c))]}var y2={kernelName:xi,backendName:"webgl",kernelFunc:iK};function uK(r){let{inputs:e,backend:t,attrs:n}=r,{numBuckets:o}=n,{input:s}=e;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(o<=0)throw new Error("Number of buckets must be at least 1");let a=t.readSync(s.dataId),u=F1(a,o);return t.makeTensorInfo(s.shape,"int32",u)}var b2={kernelName:yi,backendName:"webgl",kernelFunc:uK};var lK="return tan(x);",pK=Y({opSnippet:lK}),w2={kernelName:"Tan",backendName:"webgl",kernelFunc:pK};var cK=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,mK=Y({opSnippet:cK}),v2={kernelName:bi,backendName:"webgl",kernelFunc:mK};function fK(r){let{inputs:e,backend:t,attrs:n}=r,{tensor:o,indices:s,updates:a}=e,{}=n,{sliceRank:u,numUpdates:l,sliceSize:i,strides:p,outputSize:c}=N.calculateShapes(a,s,o.shape),m=[c/i,i];if(c===0)return t.makeTensorInfo(o.shape,s.dtype);let f=V({inputs:{x:s},backend:t,attrs:{shape:[l,u]}}),d=V({inputs:{x:a},backend:t,attrs:{shape:[l,i]}}),g=V({inputs:{x:o},backend:t,attrs:{shape:m}}),h=new Co(l,u,f.shape.length,d.shape.length,p,m,!1,!0),x=t.runWebGLProgram(h,[d,f,g],g.dtype),v=V({inputs:{x},backend:t,attrs:{shape:o.shape}});return t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(x),v}var S2={kernelName:hs,backendName:"webgl",kernelFunc:fK};var Cd=class{constructor(e,t){this.variableNames=["A"];let n=new Array(e.length);for(let a=0;a<n.length;a++)n[a]=e[a]*t[a];this.outputShape=n,this.rank=n.length;let o=ae(this.rank),s=dK(e);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function dK(r){let e=r.length;if(e>5)throw Error(`Tile for rank ${e} is not yet supported`);if(e===1)return`imod(resRC, ${r[0]})`;let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],n=[];for(let o=0;o<r.length;o++)n.push(`imod(${t[o]}, ${r[o]})`);return n.join()}function cw(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{reps:s}=n;if(o.dtype==="string"||o.shape.length>5){let l=t.readSync(o.dataId),i=o.dtype==="string"?l.map(m=>b.decodeString(m)):l,p=he(o.shape,o.dtype,i),c=P1(p,s);return t.makeTensorInfo(c.shape,c.dtype,c.values)}let a=new Cd(o.shape,s);return t.runWebGLProgram(a,[o],o.dtype)}var I2={kernelName:pn,backendName:"webgl",kernelFunc:cw};var Nd=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=e,this.userCode=`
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
     `}},Td=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=e,this.userCode=`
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
     `}};function sa(r,e){e!==null&&r.disposeIntermediateTensorInfo(e)}function C2(r){let e=1;for(;e<r;)e*=2;return e}function hK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{k:s,sorted:a}=n,u=$().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),l=$().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),i=o.shape,p=i[i.length-1];if(t.shouldExecuteOnCPU([o])||p<u||s>l){let O=t.readSync(o.dataId),[B,G]=M1(O,i,o.dtype,s,a);return[t.makeTensorInfo(B.shape,B.dtype,B.values),t.makeTensorInfo(G.shape,G.dtype,G.values)]}if(s===0)return i[i.length-1]=0,[t.makeTensorInfo(i,o.dtype,[]),t.makeTensorInfo(i,"int32",[])];if(p===1)return[o,Cn({attrs:{shape:i,dtype:"int32",value:0},backend:t})];let c=t.texData.get(o.dataId),m=c!==null&&c.isPacked,f=m?t.unpackTensor(o):o,g=b.sizeFromShape(i)/p,h=V({inputs:{x:f},attrs:{shape:[g,p]},backend:t});m&&sa(t,f);let x=C2(s),v=C2(p),I=null,T=()=>I===null?[h,h]:[h,I],k=(O,B,G)=>{let K=T(),oe=new Nd(G),Ee=[[p],[I===null?1:0],[Number.NEGATIVE_INFINITY],[O],[B]],le=I;I=t.runWebGLProgram(oe,K,"int32",Ee),sa(t,le)};for(let O=1;O<x;O*=2){let B=O*2;for(let G=O;G>=1;G/=2)k(B,G,[g,v])}for(let O=v;O>x;O/=2){let B=T(),G=new Td([g,O/2]),oe=[[p],[I===null?1:0],[x]],ue=I;I=t.runWebGLProgram(G,B,"int32",oe),sa(t,ue);let Ee=x/2,le=Ee*2;for(let Ae=Ee;Ae>=1;Ae/=2)k(le,Ae,I.shape)}let A=I;I=Mr({inputs:{x:I},backend:t,attrs:{begin:0,size:[g,s]}}),sa(t,A);let D=ow({inputs:{x:h,indices:I},backend:t,attrs:{axis:1,batchDims:1}});sa(t,h);let F=i.slice(0,-1);F.push(s),A=I,I=V({inputs:{x:I},attrs:{shape:F},backend:t}),sa(t,A);let R=D;return D=V({inputs:{x:D},attrs:{shape:F},backend:t}),sa(t,R),[D,I]}var N2={kernelName:Ss,backendName:"webgl",kernelFunc:hK};var _d=class{constructor(e,t,n,o,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let u=n==="nearest"?1:2,l;switch(o){case"constant":l=1;break;case"reflect":l=2;break;case"wrap":l=3;break;case"nearest":l=4;break;default:l=1;break}this.userCode=`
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
        `}};function gK(r){let{inputs:e,backend:t,attrs:n}=r,{image:o,transforms:s}=e,{interpolation:a,fillMode:u,fillValue:l,outputShape:i}=n,[p,c,m,f]=o.shape,[d,g]=i??[c,m],h=[p,d,g,f],x=new _d(c,m,a,u,l,h);return t.runWebGLProgram(x,[o,s],"float32")}var T2={kernelName:Is,backendName:"webgl",kernelFunc:gK};function xK(r){let{inputs:e,attrs:t,backend:n}=r,{axis:o}=t,{x:s}=e;Zr(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=n.readSync(s.dataId),{outputValues:u,outputShape:l,indices:i}=L1(a,o,s.shape,s.dtype);return[n.makeTensorInfo(l,s.dtype,u),n.makeTensorInfo([i.length],"int32",i)]}var _2={kernelName:wi,backendName:"webgl",kernelFunc:xK};function yK(r){let{inputs:e,backend:t,attrs:n}=r,{value:o}=e,{axis:s}=n;s<0&&(s+=o.shape.length);let a=o,u=a.shape.length,l=o.shape[s],i=new Array(u-1),p=0;for(let g=0;g<u;g++)g!==s&&(i[p++]=a.shape[g]);let c=[],m=new Array(u).fill(0),f=a.shape.slice();f[s]=1;let d=new Array(l);for(let g=0;g<d.length;g++){m[s]=g;let h=Mr({inputs:{x:a},backend:t,attrs:{begin:m,size:f}}),x=V({inputs:{x:h},backend:t,attrs:{shape:i}});d[g]=x,c.push(h)}return c.forEach(g=>t.disposeIntermediateTensorInfo(g)),d}var k2={kernelName:vi,backendName:"webgl",kernelFunc:yK};var kd=class{constructor(e,t){this.variableNames=["x","segmentIds"];let n=e.windowSize,o=e.batchSize,s=e.inSize,a=e.numSegments,u=a*Math.ceil(s/n);this.outputShape=[o,u];let l="0.0",i="sumValue",p=Math.floor(n/4)*4,c=n%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%n>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%n>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${l};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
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

        for (int i = 0; i < ${p}; i += 4) {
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

          ${m}
        }

        int inIdx = inOffset + ${p};
        if (${c===1}) {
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

          ${m}
        } else if (${c===2}) {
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

          ${m}
        } else if (${c===3}) {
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

          ${m}
        }
        setOutput(${i});
      }
    `}};function bK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,segmentIds:s}=e,{numSegments:a}=n,u=o.shape.length,l=[],i=0,p=N.getAxesPermutation([i],u),c=o;p!=null&&(c=Me({inputs:{x:o},backend:t,attrs:{perm:p}}),l.push(c),i=N.getInnerMostAxes(1,u)[0]);let m=N.segment_util.computeOutShape(c.shape,i,a),f=b.sizeFromShape([c.shape[i]]),d=V({inputs:{x:c},backend:t,attrs:{shape:[-1,f]}});l.push(d);let g=As(o.dtype),h=(T,k,A,D,F)=>{let R=T.shape[0],O=T.shape[1],B=N.segment_util.segOpComputeOptimalWindowSize(O,F),G={windowSize:B,inSize:O,batchSize:R,numSegments:F},K=new kd(G,k),oe=t.compileAndRun(K,[T,A],D);if(l.push(oe),oe.shape[1]===F)return oe;let ue=pw({backend:t,attrs:{start:0,stop:F,step:1,dtype:"float32"}}),Ee=cw({inputs:{x:ue},backend:t,attrs:{reps:[O/B]}});return l.push(ue),l.push(Ee),h(oe,k,Ee,D,F)},x=h(d,"unsortedSegmentSum",s,g,a),v=V({inputs:{x},backend:t,attrs:{shape:m}}),I=v;if(p!=null){l.push(v);let T=N.getUndoAxesPermutation(p);I=Me({inputs:{x:I},backend:t,attrs:{perm:T}})}return l.forEach(T=>t.disposeIntermediateTensorInfo(T)),I}var E2={kernelName:Kp,backendName:"webgl",kernelFunc:bK};var wK=[c_,f_,d_,h_,x_,y_,b_,w_,I_,C_,N_,T_,__,k_,E_,$_,A_,R_,D_,F_,O_,M_,L_,B_,V_,z_,q_,K_,t_,X_,Q_,Z_,J_,ek,tk,rk,nk,ok,sk,ak,lk,pk,ck,mk,fk,dk,hk,gk,xk,yk,bk,wk,vk,Sk,Ik,Ck,Tk,_k,kk,Ek,Ak,Rk,Dk,Fk,Ok,Pk,Mk,Lk,Bk,e_,Vk,Y_,Uk,Wk,Gk,r_,zk,Hk,qk,Kk,jk,Xk,Yk,Qk,Zk,Jk,tE,rE,nE,oE,sE,aE,uE,pE,cE,mE,fE,dE,bE,s_,wE,vE,SE,IE,U_,CE,_E,kE,EE,$E,n_,AE,RE,DE,FE,OE,W_,hE,PE,ME,LE,i_,BE,VE,UE,WE,GE,zE,HE,qE,KE,jE,XE,YE,QE,ZE,JE,e2,P_,yE,t2,r2,n2,o2,s2,a2,i2,u2,p2,c2,f2,d2,h2,g2,x2,y2,b2,xE,l_,w2,v2,S2,I2,N2,T2,p_,_2,k2,E2,NE];for(let r of wK)Xp(r);var Z;(function(r){r[r.float32=0]="float32",r[r.int32=1]="int32",r[r.bool=2]="bool",r[r.string=3]="string",r[r.complex64=4]="complex64"})(Z||(Z={}));var No;(function(r){r[r.linear=0]="linear",r[r.relu=1]="relu",r[r.relu6=2]="relu6",r[r.prelu=3]="prelu",r[r.leakyrelu=4]="leakyrelu",r[r.sigmoid=5]="sigmoid",r[r.elu=6]="elu"})(No||(No={}));var $2;function vK(r){$2=r.wasm.cwrap(Qn,null,["number","array","number","number","array","number","number","number","number","number","number","number","number"])}function SK(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s,bias:a,preluActivationWeights:u}=e;if(o.dtype!=="float32"||s.dtype!=="float32")throw new Error("_FusedMatMul for non non-float32 tensors not yet supported.");let{transposeA:l,transposeB:i,activation:p,leakyreluAlpha:c}=n,m=t.dataIdMap.get(o.dataId).id,f=t.dataIdMap.get(s.dataId).id,d=0;if(a!=null){let F=t.dataIdMap.get(a.dataId);if(F.shape.length!==1)throw new Error(`_FusedMatMul only supports rank-1 bias but got rank ${F.shape.length}.`);d=F.id}let g=u==null?0:t.dataIdMap.get(u.dataId).id,h=No[p];if(h==null)throw new Error(`${p} activation not yet supported for FusedConv2D in the wasm backend.`);let x=l?o.shape[2]:o.shape[1],v=i?s.shape[1]:s.shape[2],I=Sr.assertAndGetBroadcastShape(o.shape.slice(0,-2),s.shape.slice(0,-2)),T=t.makeOutput([...I,x,v],o.dtype),k=t.dataIdMap.get(T.dataId).id,A=new Uint8Array(new Int32Array(o.shape).buffer),D=new Uint8Array(new Int32Array(s.shape).buffer);return $2(m,A,o.shape.length,f,D,s.shape.length,l,i,h,d,g,c||0,k),T}var A2={kernelName:Qn,backendName:"wasm",setupFunc:vK,kernelFunc:SK};function j(r,e){let t;function n(s){t=s.wasm.cwrap(r,null,["number","number","number"])}function o(s){let{backend:a,inputs:{x:u}}=s,l=a.dataIdMap.get(u.dataId).id,i=a.makeOutput(u.shape,e||u.dtype),p=a.dataIdMap.get(i.dataId).id;return b.sizeFromShape(i.shape)===0||t(l,Z[u.dtype],p),i}return{kernelName:r,backendName:"wasm",setupFunc:n,kernelFunc:o}}var R2=j("Abs");var D2=j(Sa);var F2=j(Ia);function ye(r,e,t){let n;function o(a){n=a.wasm.cwrap(r,null,["number","array","number","number","array","number","number","number"])}function s(a){let{backend:u,inputs:l}=a,{a:i,b:p}=l,c=u.dataIdMap.get(i.dataId).id,m=u.dataIdMap.get(p.dataId).id,f=t??i.dtype,d=N.assertAndGetBroadcastShape(i.shape,p.shape),g=u.makeOutput(d,f);if(b.sizeFromShape(d)===0)return g;let h=new Uint8Array(new Int32Array(i.shape).buffer),x=new Uint8Array(new Int32Array(p.shape).buffer),v=u.dataIdMap.get(g.dataId).id;return n(c,h,i.shape.length,m,x,p.shape.length,Z[i.dtype],v),g}return{kernelName:r,backendName:"wasm",setupFunc:o,kernelFunc:s}}var IK=!0,O2=ye("Add",IK);var P2;function CK(r){P2=r.wasm.cwrap(Oo,null,["array","number","number","number"])}function NK(r){let{inputs:e,backend:t}=r,n=t.makeOutput(e[0].shape,e[0].dtype);if(b.sizeFromShape(n.shape)===0)return n;let o=e.map(u=>t.dataIdMap.get(u.dataId).id),s=new Uint8Array(new Int32Array(o).buffer),a=t.dataIdMap.get(n.dataId).id;return P2(s,o.length,Z[n.dtype],a),n}var M2={kernelName:Oo,backendName:"wasm",setupFunc:CK,kernelFunc:NK};function aa(r){let{inputs:{x:e},backend:t}=r;if(e.dtype==="string")return yt(t.readSync(e.dataId),e.shape,e.dtype);let n=t.makeOutput(e.shape,e.dtype),o=t.typedArrayFromHeap(e);return t.typedArrayFromHeap(n).set(o),n}var L2={kernelName:ln,backendName:"wasm",kernelFunc:aa};var B2;function TK(r){B2=r.wasm.cwrap(cn,null,["number","array","number","number","number","array","number"])}function xr(r){let{inputs:e,backend:t,attrs:n}=r,[o,s]=kK(e.x.shape,n.perm),a=!0;for(let d=0;d<s.length;d++)s[d]!==d&&(a=!1);let u=_K(e.x.shape,n.perm),l={dataId:e.x.dataId,shape:o,dtype:e.x.dtype};if(a){let d=aa({inputs:e,backend:t});return d.shape=u,d}let i=t.makeOutput(u,l.dtype),p=t.dataIdMap.get(l.dataId).id,c=t.dataIdMap.get(i.dataId).id,m=new Uint8Array(new Int32Array(s).buffer),f=new Uint8Array(new Int32Array(l.shape).buffer);return B2(p,f,l.shape.length,Z[l.dtype],c,m,s.length),i}function _K(r,e){let t=new Array(r.length);for(let n=0;n<t.length;n++)t[n]=r[e[n]];return t}function kK(r,e){let t=[],n=[];for(let o=0;o<r.length;++o)r[o]!==1&&t.push(r[o]),r[e[o]]!==1&&n.push(e[o]);for(let o=0;o<n.length;++o){let s=-1;for(let a=0;a<n.length;++a)n[a]>=o&&(s===-1||n[s]>n[a])&&(s=a);n[s]=o}return[t,n]}var V2={kernelName:cn,backendName:"wasm",kernelFunc:xr,setupFunc:TK};function Pt(r,e,t){let n=r.shape,o=r.shape.length,s=b.parseAxisParam(e,n),a=s,u=N.getAxesPermutation(a,o),l=null,i=!1;if(u!=null){let p=new Array(o);for(let f=0;f<p.length;f++)p[f]=n[u[f]];a=N.getInnerMostAxes(a.length,o),l=xr({inputs:{x:r},attrs:{perm:u},backend:t});let c=t.dataIdMap.get(r.dataId).id;t.dataIdMap.get(l.dataId).id!==c&&(i=!0)}return{transposed:l,originalAxes:s,axes:a,inputWasTransposed:i}}var U2;function EK(r){U2=r.wasm.cwrap("All",null,["number, number, number"])}function $K(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,l=e.dataIdMap.get(a.dataId).id,i=a,{transposed:p,axes:c,originalAxes:m,inputWasTransposed:f}=Pt(a,o,e);if(f){let I=e.dataIdMap.get(p.dataId).id;i=p,l=I}let d=i.shape.length;N.assertAxesAreInnerMostDims("all",c,d);let[g,h]=N.computeOutAndReduceShapes(i.shape,c),x=b.sizeFromShape(h),v=e.makeOutput(g,a.dtype);if(b.sizeFromShape(i.shape)!==0){let I=e.dataIdMap.get(v.dataId).id;U2(l,x,I)}if(f&&e.disposeData(p.dataId),s){let I=N.expandShapeToKeepDim(v.shape,m);v.shape=I}return v}var W2={kernelName:"All",backendName:"wasm",setupFunc:EK,kernelFunc:$K};var G2;function AK(r){G2=r.wasm.cwrap("Any",null,["number, number, number"])}function RK(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,l=e.dataIdMap.get(a.dataId).id,i=a,{transposed:p,axes:c,originalAxes:m,inputWasTransposed:f}=Pt(a,o,e);if(f){let I=e.dataIdMap.get(p.dataId).id;i=p,l=I}let d=i.shape.length;N.assertAxesAreInnerMostDims("any",c,d);let[g,h]=N.computeOutAndReduceShapes(i.shape,c),x=b.sizeFromShape(h),v=e.makeOutput(g,a.dtype);if(b.sizeFromShape(i.shape)!==0){let I=e.dataIdMap.get(v.dataId).id;G2(l,x,I)}if(f&&e.disposeData(p.dataId),s){let I=N.expandShapeToKeepDim(v.shape,m);v.shape=I}return v}var z2={kernelName:"Any",backendName:"wasm",setupFunc:AK,kernelFunc:RK};function Ed(r){let e;function t(o){e=o.wasm.cwrap(r,null,["number","number","number","number","number"])}function n(o){let{backend:s,inputs:a,attrs:u}=o,{axis:l}=u,{x:i}=a,p=s.dataIdMap.get(i.dataId).id,c=p,m=i,{transposed:f,axes:d,inputWasTransposed:g}=Pt(i,l,s);if(g){let k=s.dataIdMap.get(f.dataId).id;k!==p&&(m=f,c=k)}let h=m.shape.slice(0,-1),x=s.makeOutput(h,"int32"),v=s.dataIdMap.get(x.dataId).id,I=b.sizeFromShape(x.shape),T=m.shape[d[0]];return e(c,Z[m.dtype],I,T,v),g&&s.disposeData(f.dataId),x}return{kernelName:r,backendName:"wasm",setupFunc:t,kernelFunc:n}}var H2=Ed(Ca);var q2=Ed(Na);var K2=j(Ta);var j2=j(_a);var X2=j(ka);var Y2=ye($a,!1);var Q2=j(Ea);var Z2;function DK(r){Z2=r.wasm.cwrap(Po,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function FK(r){let{inputs:e,attrs:t,backend:n}=r,o=e.x,s=n.dataIdMap.get(o.dataId).id,{filterSize:a,strides:u,pad:l,dimRoundingMode:i}=t,p=N.computePool2DInfo(o.shape,a,u,1,l,i),c=p.filterHeight,m=p.filterWidth,f=p.padInfo.top,d=p.padInfo.right,g=p.padInfo.bottom,h=p.padInfo.left,x=p.strideHeight,v=p.strideWidth,I=p.inChannels;if(p.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${p.dataFormat}'. Please use 'channelsLast'.`);if(p.dilationWidth!==1||p.dilationHeight!==1)throw new Error(`was backend only supports average pooling with dilation = [1, 1], got [${p.dilationHeight}, ${p.dilationWidth}].`);let T=n.makeOutput(p.outShape,"float32"),k=n.dataIdMap.get(T.dataId).id;return Z2(s,o.shape[0],o.shape[1],o.shape[2],c,m,f,d,g,h,x,v,I,k),T}var J2={kernelName:Po,backendName:"wasm",setupFunc:DK,kernelFunc:FK};var e$;function OK(r){e$=r.wasm.cwrap("AvgPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function PK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,dimRoundingMode:l,dataFormat:i}=n,p=N.computePool3DInfo(o.shape,s,a,1,u,l,i),c=t.makeOutput(p.outShape,o.dtype);return e$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(c.dataId).id,p.batchSize,p.inChannels,p.inDepth,p.inHeight,p.inWidth,p.outDepth,p.outHeight,p.outWidth,p.strideDepth,p.strideHeight,p.strideWidth,p.dilationDepth,p.dilationHeight,p.dilationWidth,p.effectiveFilterDepth,p.effectiveFilterHeight,p.effectiveFilterWidth,p.padInfo.front,p.padInfo.top,p.padInfo.left),c}var t$={kernelName:Aa,backendName:"wasm",setupFunc:OK,kernelFunc:PK};var r$;function MK(r){r$=r.wasm.cwrap("AvgPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function LK(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:a,strides:u,pad:l,dimRoundingMode:i}=n,p=N.computePool3DInfo(s.shape,a,u,1,l,i),c=t.makeOutput(s.shape,s.dtype);return r$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(c.dataId).id,p.batchSize,p.inChannels,p.inDepth,p.inHeight,p.inWidth,p.outDepth,p.outHeight,p.outWidth,p.strideDepth,p.strideHeight,p.strideWidth,p.dilationDepth,p.dilationHeight,p.dilationWidth,p.effectiveFilterDepth,p.effectiveFilterHeight,p.effectiveFilterWidth,p.padInfo.front,p.padInfo.top,p.padInfo.left,p.filterDepth,p.filterHeight,p.filterWidth),c}var n$={kernelName:Dp,backendName:"wasm",setupFunc:MK,kernelFunc:LK};var o$;function BK(r){o$=r.wasm.cwrap("AvgPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function VK(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:a,strides:u,pad:l}=n,i=N.computePool2DInfo(s.shape,a,u,1,l),p=t.makeOutput(s.shape,s.dtype);return o$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,i.batchSize,i.inChannels,i.inHeight,i.inWidth,i.outHeight,i.outWidth,i.strideHeight,i.strideWidth,i.dilationHeight,i.dilationWidth,i.effectiveFilterHeight,i.effectiveFilterWidth,i.padInfo.top,i.padInfo.left,i.filterHeight,i.filterWidth),p}var s$={kernelName:Rp,backendName:"wasm",setupFunc:BK,kernelFunc:VK};function rt(r){let{inputs:e,attrs:t}=r,{x:n}=e,{shape:o}=t,s=b.sizeFromShape(n.shape),a=b.inferFromImplicitShape(o,s);return b.assert(s===b.sizeFromShape(a),()=>`new shape: ${a}, old shape: ${n.shape}. New shape and old shape must have the same number of elements.`),r.backend.incRef(n.dataId),{dataId:n.dataId,shape:a,dtype:n.dtype}}var a$={kernelName:ri,backendName:"wasm",kernelFunc:rt};var i$;function UK(r){i$=r.wasm.cwrap(Mo,null,["number","array","number","number","array","number","number","number","number"])}function WK(r){let{inputs:e,backend:t,attrs:n}=r,{a:o,b:s}=e,{transposeA:a,transposeB:u}=n;if(o.dtype!=="float32"||s.dtype!=="float32")throw new Error("BatchMatMul for non non-float32 tensors not yet supported.");let l=o.shape.length,i=s.shape.length,p=a?o.shape[l-2]:o.shape[l-1],c=u?s.shape[i-1]:s.shape[i-2],m=a?o.shape[l-1]:o.shape[l-2],f=u?s.shape[i-2]:s.shape[i-1],d=o.shape.slice(0,-2),g=s.shape.slice(0,-2),h=b.sizeFromShape(d),x=b.sizeFromShape(g),I=Sr.assertAndGetBroadcastShape(o.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);b.assert(p===c,()=>`Error in matMul: inner shapes (${p}) and (${c}) of Tensors with shapes ${o.shape} and ${s.shape} and transposeA=${a} and transposeB=${u} must match.`);let T=a?[h,p,m]:[h,m,p],k=u?[x,f,c]:[x,c,f],A=rt({inputs:{x:o},backend:t,attrs:{shape:T}}),D=rt({inputs:{x:s},backend:t,attrs:{shape:k}}),F=t.dataIdMap.get(A.dataId).id,R=t.dataIdMap.get(D.dataId).id,O=a?A.shape[2]:A.shape[1],B=u?D.shape[1]:D.shape[2],G=Math.max(h,x),K=t.makeOutput([G,O,B],A.dtype),oe=t.dataIdMap.get(K.dataId).id,ue=new Uint8Array(new Int32Array(A.shape).buffer),Ee=new Uint8Array(new Int32Array(D.shape).buffer);return i$(F,ue,A.shape.length,R,Ee,D.shape.length,a,u,oe),t.disposeData(A.dataId),t.disposeData(D.dataId),K.shape=I,K}var u$={kernelName:Mo,backendName:"wasm",setupFunc:UK,kernelFunc:WK};function kr(r){let{inputs:{x:e},attrs:{begin:t,size:n},backend:o}=r,[s,a]=ot.parseSliceParams(e,t,n),u=ot.isSliceContinous(e.shape,s,a),l=o.readSync(e.dataId),i=o.makeOutput(a,e.dtype),p=b.computeStrides(e.shape),c=o.dataIdMap.get(i.dataId);if(u){let d=ot.computeFlatOffset(s,p);return e.dtype==="string"?c.stringBytes=l.slice(d,d+b.sizeFromShape(a)):o.typedArrayFromHeap(i).set(l.subarray(d,d+b.sizeFromShape(a))),i}if(e.dtype==="string"){let d=au(l,s,a,e.shape,e.dtype);return c.stringBytes=d,i}let m=o.typedArrayFromHeap(i),f=e.shape.length;if(f===2)GK(l,p[0],m,s,a);else if(f===3)zK(l,p[0],p[1],m,s,a);else if(f===4)HK(l,p[0],p[1],p[2],m,s,a);else{let d=au(l,s,a,e.shape,e.dtype);m.set(d)}return i}function GK(r,e,t,n,o){let s=0,a=n[0],u=n[1],l=a+o[0];for(let i=a;i<l;i++){let p=i*e+u;t.set(r.subarray(p,p+o[1]),s),s+=o[1]}}function zK(r,e,t,n,o,s){let a=0,u=o[0],l=o[1],i=o[2],p=u+s[0],c=l+s[1];for(let m=u;m<p;m++)for(let f=l;f<c;f++){let d=m*e+f*t+i;n.set(r.subarray(d,d+s[2]),a),a+=s[2]}}function HK(r,e,t,n,o,s,a){let u=0,l=s[0],i=s[1],p=s[2],c=l+a[0],m=i+a[1],f=p+a[2],d=s[3];for(let g=l;g<c;g++)for(let h=i;h<m;h++)for(let x=p;x<f;x++){let v=g*e+h*t+x*n+d;o.set(r.subarray(v,v+a[3]),u),u+=a[3]}}var l$={kernelName:xs,backendName:"wasm",kernelFunc:kr};function qK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,crops:a}=n,u=s.reduce((x,v)=>x*v),l=N.getReshaped(o.shape,s,u),i=N.getPermuted(l.length,s.length),p=N.getReshapedPermuted(o.shape,s,u),c=N.getSliceBeginCoords(a,s.length),m=N.getSliceSize(p,a,s.length),f=rt({inputs:{x:o},backend:t,attrs:{shape:l}}),d=xr({inputs:{x:f},backend:t,attrs:{perm:i}}),g=rt({inputs:{x:d},backend:t,attrs:{shape:p}}),h=kr({inputs:{x:g},backend:t,attrs:{begin:c,size:m}});return t.disposeData(f.dataId),t.disposeData(d.dataId),t.disposeData(g.dataId),h}var p$={kernelName:Ra,backendName:"wasm",kernelFunc:qK};var c$;function KK(r){c$=r.wasm.cwrap(Lo,null,["number","number","boolean","number","number","number"])}function jK(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,weights:s}=t,{size:a}=n,u=s.shape.reduce((c,m)=>c*m,1)!==0,l=o.shape.length===1?[a]:[o.shape[0],a],i=e.makeOutput(l,s.dtype);function p(c){return e.dataIdMap.get(c.dataId).id}return c$(p(o),a,u,p(s),Z[s.dtype],p(i)),i}var m$={kernelName:Lo,backendName:"wasm",setupFunc:KK,kernelFunc:jK};var XK=!0,f$=ye(Rn,XK);function YK(r){let{inputs:e,backend:t}=r,{s0:n,s1:o}=e,s=t.typedArrayFromHeap(n),a=t.typedArrayFromHeap(o),u=N.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return t.makeOutput([u.length],"int32",void 0,new Int32Array(u))}var d$={kernelName:Da,backendName:"wasm",kernelFunc:YK};function Xt(r){let{inputs:{x:e},attrs:{dtype:t},backend:n}=r,o=n.makeOutput(e.shape,t),s=n.typedArrayFromHeap(e);return n.typedArrayFromHeap(o).set(s),o}var h$={kernelName:un,backendName:"wasm",kernelFunc:Xt};var g$=j(Dn);var x$;function QK(r){x$=r.wasm.cwrap(Bo,null,["number","number","number","number"])}function ZK(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{clipValueMin:s,clipValueMax:a}=n,u=t.dataIdMap.get(o.dataId).id,l=t.makeOutput(o.shape,o.dtype),i=t.dataIdMap.get(l.dataId).id;return x$(u,s,a,i),l}var y$={kernelName:Bo,backendName:"wasm",setupFunc:QK,kernelFunc:ZK};function mw(r){let{inputs:e,backend:t}=r,n=b.parseAxisParam(r.attrs.axis,e[0].shape)[0],o=e.map(f=>f.shape);N.assertParamsConsistent(o,n);let s=N.computeOutShape(e.map(f=>f.shape),n),a=e.filter(f=>b.sizeFromShape(f.shape)>0);if(a.length===1)return aa({inputs:{x:a[0]},backend:t});let u=t.makeOutput(s,e[0].dtype);if(b.sizeFromShape(s)===0)return u;if(a[0].dtype==="string"){let f=a.map(I=>{let k=[-1,b.sizeFromShape(I.shape.slice(n))];return rt({inputs:{x:I},backend:t,attrs:{shape:k}})}),d=f.map(I=>({vals:t.readSync(I.dataId),shape:I.shape}));s=N.computeOutShape(f.map(I=>I.shape),1);let g=f[0].shape[0]===1,h=Cl(d,s,e[0].dtype,g),x=N.computeOutShape(a.map(I=>I.shape),n);u.shape=x;let v=t.dataIdMap.get(u.dataId);return v.stringBytes=N.fromStringArrayToUint8(h),f.forEach(I=>t.disposeData(I.dataId)),u}let l=b.sizeFromShape(a[0].shape.slice(0,n)),i=0,p=a.map(f=>{let d=b.sizeFromShape(f.shape.slice(n));return i+=d,d}),c=a.map(f=>t.typedArrayFromHeap(f)),m=t.typedArrayFromHeap(u);for(let f=0;f<l;f++){let d=f*i;for(let g=0;g<c.length;g++){let h=p[g],x=f*h,v=c[g].subarray(x,x+h);m.set(v,d),d+=h}}return u}var b$={kernelName:Fa,backendName:"wasm",kernelFunc:mw};var w$;function JK(r){w$=r.wasm.cwrap(Vo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function e6(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s}=e,a=n.dataIdMap.get(o.dataId).id,u=n.dataIdMap.get(s.dataId).id,{strides:l,dilations:i,pad:p,dimRoundingMode:c,dataFormat:m}=t,f=N.convertConv2DDataFormat(m),d=N.computeConv2DInfo(o.shape,s.shape,l,i,p,c,!1,f),g=d.filterHeight,h=d.filterWidth,x=d.padInfo.top,v=d.padInfo.right,I=d.padInfo.bottom,T=d.padInfo.left,k=d.dilationHeight,A=d.dilationWidth,D=d.strideHeight,F=d.strideWidth,R=d.inChannels,O=d.outChannels,B=d.padInfo.type==="SAME"?1:0;if(d.dataFormat!=="channelsLast")throw new Error(`wasm backend Conv2D does not support dataFormat:'${d.dataFormat}'. Please use 'channelsLast'.`);let G=n.makeOutput(d.outShape,"float32"),K=n.dataIdMap.get(G.dataId).id;return w$(a,o.shape[0],o.shape[1],o.shape[2],u,g,h,x,v,I,T,B,k,A,D,F,R,O,K),G}var v$={kernelName:Vo,backendName:"wasm",setupFunc:JK,kernelFunc:e6};var S$;function t6(r){S$=r.wasm.cwrap(Uo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function r6(r){let{backend:e,inputs:t,attrs:n}=r,{dy:o,filter:s}=t,{strides:a,pad:u,dataFormat:l,dimRoundingMode:i,inputShape:p}=n,c=1,m=N.convertConv2DDataFormat(l),f=N.computeConv2DInfo(p,s.shape,a,c,u,i,!1,m),{batchSize:d,filterHeight:g,filterWidth:h,inChannels:x,inHeight:v,inWidth:I,outChannels:T,outHeight:k,outWidth:A,strideHeight:D,strideWidth:F}=f,R=g-1-f.padInfo.top,O=h-1-f.padInfo.left,B=f.dataFormat==="channelsLast",G=b.computeStrides(f.inShape),K=b.computeStrides(o.shape),[oe,ue,Ee]=b.computeStrides(s.shape),le=G[0],Ae=B?G[1]:G[2],Xe=B?G[2]:1,ut=B?1:G[1],$t=K[0],Je=B?K[1]:K[2],nt=B?K[2]:1,Re=B?1:K[1],yr=e.makeOutput(f.inShape,"float32"),ur=e.dataIdMap.get(yr.dataId).id,tn=e.dataIdMap.get(o.dataId).id,Su=e.dataIdMap.get(s.dataId).id;return S$(tn,Su,d,g,h,v,I,x,k,A,T,D,F,R,O,oe,ue,Ee,le,Ae,Xe,ut,$t,Je,nt,Re,ur),yr}var I$={kernelName:Uo,backendName:"wasm",setupFunc:t6,kernelFunc:r6};var C$;function n6(r){C$=r.wasm.cwrap(Wo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function o6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:l}=n;if(o.dtype!=="float32")throw new Error(`Tensor x must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let i=N.computeConv3DInfo(o.shape,s.shape,a,l,u),p=t.makeOutput(i.outShape,o.dtype);return C$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(p.dataId).id,i.batchSize,i.inDepth,i.inHeight,i.inWidth,i.inChannels,i.outDepth,i.outHeight,i.outWidth,i.outChannels,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.filterDepth,i.filterHeight,i.filterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),p}var N$={kernelName:Wo,backendName:"wasm",setupFunc:n6,kernelFunc:o6};var T$;function s6(r){T$=r.wasm.cwrap(Pu,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function a6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,dy:s}=e,{strides:a,pad:u,filterShape:l}=n;if(o.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let i=N.computeConv3DInfo(o.shape,l,a,1,u),p=t.makeOutput(i.filterShape,s.dtype);return T$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(p.dataId).id,i.batchSize,i.inDepth,i.inHeight,i.inWidth,i.inChannels,i.outDepth,i.outHeight,i.outWidth,i.outChannels,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.filterDepth,i.filterHeight,i.filterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),p}var _$={kernelName:Pu,backendName:"wasm",setupFunc:s6,kernelFunc:a6};var k$;function i6(r){k$=r.wasm.cwrap(Go,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function u6(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,filter:s}=e,{pad:a,strides:u,inputShape:l}=n;if(o.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${o.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let i=N.computeConv3DInfo(l,s.shape,u,1,a),p=t.makeOutput(i.inShape,o.dtype);return k$(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(p.dataId).id,i.batchSize,i.inDepth,i.inHeight,i.inWidth,i.inChannels,i.outDepth,i.outHeight,i.outWidth,i.outChannels,i.strideDepth,i.strideHeight,i.strideWidth,i.dilationDepth,i.dilationHeight,i.dilationWidth,i.filterDepth,i.filterHeight,i.filterWidth,i.padInfo.front,i.padInfo.top,i.padInfo.left),p}var E$={kernelName:Go,backendName:"wasm",setupFunc:i6,kernelFunc:u6};var $$=j("Cos");var A$=j(Oa);var fw;(function(r){r[r.bilinear=0]="bilinear",r[r.nearest=1]="nearest"})(fw||(fw={}));var R$;function l6(r){R$=r.wasm.cwrap(qo,null,["number","number","number","number","array","number","number","number","number","number"])}function p6(r){let{backend:e,inputs:t,attrs:n}=r,{method:o,extrapolationValue:s,cropSize:a}=n,{image:u,boxes:l,boxInd:i}=t,p=l.shape[0],[c,m]=a,f=[p,c,m,u.shape[3]],d=e.dataIdMap.get(u.dataId),g;u.dtype!=="float32"&&(g=Xt({backend:e,inputs:{x:u},attrs:{dtype:"float32"}}),d=e.dataIdMap.get(g.dataId));let h=d.id,x=e.dataIdMap.get(l.dataId).id,v=e.dataIdMap.get(i.dataId).id,I=e.makeOutput(f,"float32"),T=e.dataIdMap.get(I.dataId).id,k=new Uint8Array(new Int32Array(u.shape).buffer);return R$(h,x,v,p,k,c,m,fw[o],s,T),g!=null&&e.disposeData(g.dataId),I}var D$={kernelName:qo,backendName:"wasm",setupFunc:l6,kernelFunc:p6};var F$;function c6(r){F$=r.wasm.cwrap(zo,null,["number","number","number","number","number","number"])}function m6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:a,reverse:u}=n,l=o.shape.length;b.assert(o.dtype==="float32"||o.dtype==="int32",()=>`cumprod does not support ${o.dtype} tensors in the WASM backend`);let i=N.getAxesPermutation([s],l),p=o;i!==null&&(p=xr({inputs:{x:o},attrs:{perm:i},backend:t}));let c=N.getInnerMostAxes(1,l)[0];N.assertAxesAreInnerMostDims("cumprod",[c],l);let m=t.makeOutput(p.shape,p.dtype),f=p.shape[c],d=t.dataIdMap.get(p.dataId).id,g=t.dataIdMap.get(m.dataId).id;F$(d,a?1:0,u?1:0,f,g,Z[o.dtype]);let h=m;if(i!==null){let x=N.getUndoAxesPermutation(i);h=xr({inputs:{x:m},attrs:{perm:x},backend:t}),t.disposeData(p.dataId),t.disposeData(m.dataId)}return h}var O$={kernelName:zo,backendName:"wasm",setupFunc:c6,kernelFunc:m6};var P$;function f6(r){P$=r.wasm.cwrap(Ho,null,["number","number","number","number","number","number"])}function d6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{axis:s,exclusive:a,reverse:u}=n,l=o.shape.length;b.assert(o.dtype==="float32"||o.dtype==="int32",()=>`cumsum does not support ${o.dtype} tensors in the WASM backend`);let i=N.getAxesPermutation([s],l),p=o;i!==null&&(p=xr({inputs:{x:o},attrs:{perm:i},backend:t}));let c=N.getInnerMostAxes(1,l)[0];N.assertAxesAreInnerMostDims("cumsum",[c],l);let m=t.makeOutput(p.shape,p.dtype),f=p.shape[c],d=t.dataIdMap.get(p.dataId).id,g=t.dataIdMap.get(m.dataId).id;P$(d,a?1:0,u?1:0,f,g,Z[o.dtype]);let h=m;if(i!==null){let x=N.getUndoAxesPermutation(i);h=xr({inputs:{x:m},attrs:{perm:x},backend:t}),t.disposeData(p.dataId),t.disposeData(m.dataId)}return h}var M$={kernelName:Ho,backendName:"wasm",setupFunc:f6,kernelFunc:d6};var L$;function h6(r){L$=r.wasm.cwrap("DenseBincount",null,["number","array","number","number","boolean","number","number","boolean","number"])}function g6(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,weights:s}=t,{size:a,binaryOutput:u}=n,l=s.shape.reduce((m,f)=>m*f,1)!==0,i=o.shape.length===1?[a]:[o.shape[0],a],p=e.makeOutput(i,s.dtype);function c(m){return e.dataIdMap.get(m.dataId).id}return L$(c(o),new Uint8Array(new Int32Array(o.shape).buffer),o.shape.length,a,l,c(s),Z[s.dtype],u,c(p)),p}var B$={kernelName:Pa,backendName:"wasm",setupFunc:h6,kernelFunc:g6};var V$;function x6(r){V$=r.wasm.cwrap(Ko,null,["number","number","number","array","number","array","array","number","number"])}function y6(r){let{backend:e,inputs:t,attrs:n}=r,{x:o}=t,{blockSize:s,dataFormat:a}=n,u=o.shape[0],l=a==="NHWC"?o.shape[1]:o.shape[2],i=a==="NHWC"?o.shape[2]:o.shape[3],p=a==="NHWC"?o.shape[3]:o.shape[1],c=l*s,m=i*s,f=p/(s*s),d=a==="NHWC"?[u,c,m,f]:[u,f,c,m],g=e.makeOutput(d,"float32"),x=e.dataIdMap.get(o.dataId).id,v=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),I=new Uint8Array(new Int32Array(d).buffer),T=new Uint8Array(new Int32Array(b.computeStrides(d)).buffer),k=e.dataIdMap.get(g.dataId).id;return V$(x,s,a==="NHWC"?1:0,v,o.shape.length-1,I,T,d.length,k),g}var U$={kernelName:Ko,backendName:"wasm",setupFunc:x6,kernelFunc:y6};var W$;function b6(r){W$=r.wasm.cwrap(jo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function w6(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s}=e,a=n.dataIdMap.get(o.dataId).id,u=n.dataIdMap.get(s.dataId).id,{strides:l,dilations:i,pad:p,dimRoundingMode:c}=t,m=i??[1,1],f=N.computeConv2DInfo(o.shape,s.shape,l,m,p,c,!0),d=f.filterHeight,g=f.filterWidth,h=f.padInfo.top,x=f.padInfo.right,v=f.padInfo.bottom,I=f.padInfo.left,T=f.dilationHeight,k=f.dilationWidth,A=f.strideHeight,D=f.strideWidth,F=f.inChannels,R=f.outChannels,O=f.padInfo.type==="SAME"?1:0;if(f.dataFormat!=="channelsLast")throw new Error(`wasm backend DepthwiseConv2dNative does not support dataFormat:'${f.dataFormat}'. Please use 'channelsLast'.`);let B=n.makeOutput(f.outShape,"float32"),G=n.dataIdMap.get(B.dataId).id;return W$(a,o.shape[0],o.shape[1],o.shape[2],u,d,g,h,x,v,I,O,T,k,A,D,F,R,G),B}var G$={kernelName:jo,backendName:"wasm",setupFunc:b6,kernelFunc:w6};var z$;function v6(r){z$=r.wasm.cwrap("Diag",null,["number","number","number","number"])}function S6(r){let{inputs:e,backend:t}=r,{x:n}=e,o=b.sizeFromShape(n.shape),s=t.makeOutput([...n.shape,...n.shape],n.dtype);return z$(t.dataIdMap.get(n.dataId).id,Z[n.dtype],o,t.dataIdMap.get(s.dataId).id),s}var H$={kernelName:Ma,backendName:"wasm",setupFunc:v6,kernelFunc:S6};var q$;function I6(r){q$=r.wasm.cwrap(Xo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function C6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s}=e,{strides:a,pad:u,dilations:l}=n;if(o.dtype!==s.dtype)throw new Error(`Dilation2D error: x must have the same dtype as filter. Got ${o.dtype} and ${s.dtype}`);let i=N.computeDilation2DInfo(o.shape,s.shape,a,u,"NHWC",l),p=t.makeOutput(i.outShape,o.dtype);return q$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(p.dataId).id,Z[o.dtype],i.batchSize,i.inChannels,i.inHeight,i.inWidth,i.outHeight,i.outWidth,i.strideHeight,i.strideWidth,i.dilationHeight,i.dilationWidth,i.filterHeight,i.filterWidth,i.padInfo.top,i.padInfo.left),p}var K$={kernelName:Xo,backendName:"wasm",setupFunc:I6,kernelFunc:C6};var j$;function N6(r){j$=r.wasm.cwrap(Rx,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function T6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,dy:a}=e,{strides:u,pad:l,dilations:i}=n;if(o.dtype!==s.dtype||o.dtype!==a.dtype)throw new Error(`Dilation2DBackpropFilter error: x must have the same dtype as filter and dy. Got ${o.dtype}, ${s.dtype}, and ${a.dtype}`);let p=N.computeDilation2DInfo(o.shape,s.shape,u,l,"NHWC",i),c=t.makeOutput(s.shape,s.dtype);return j$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(a.dataId).id,t.dataIdMap.get(c.dataId).id,Z[o.dtype],p.batchSize,p.inChannels,p.inHeight,p.inWidth,p.outHeight,p.outWidth,p.strideHeight,p.strideWidth,p.dilationHeight,p.dilationWidth,p.filterHeight,p.filterWidth,p.padInfo.top,p.padInfo.left),c}var X$={kernelName:Rx,backendName:"wasm",setupFunc:N6,kernelFunc:T6};var Y$;function _6(r){Y$=r.wasm.cwrap(Ax,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function k6(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,filter:s,dy:a}=e,{strides:u,pad:l,dilations:i}=n;if(o.dtype!==s.dtype||o.dtype!==a.dtype)throw new Error(`Dilation2DBackpropInput error: x must have the same dtype as filter and dy. Got ${o.dtype}, ${s.dtype}, and ${a.dtype}`);let p=N.computeDilation2DInfo(o.shape,s.shape,u,l,"NHWC",i),c=t.makeOutput(o.shape,o.dtype);return Y$(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(a.dataId).id,t.dataIdMap.get(c.dataId).id,Z[o.dtype],p.batchSize,p.inChannels,p.inHeight,p.inWidth,p.outHeight,p.outWidth,p.strideHeight,p.strideWidth,p.dilationHeight,p.dilationWidth,p.filterHeight,p.filterWidth,p.padInfo.top,p.padInfo.left),c}var Q$={kernelName:Ax,backendName:"wasm",setupFunc:_6,kernelFunc:k6};var Z$=j("Elu");var J$;function E6(r){J$=r.wasm.cwrap(Mu,null,["number","number","number"])}function $6(r){let{inputs:e,backend:t}=r,{dy:n,y:o}=e,s=t.makeOutput(o.shape,"float32"),a=u=>t.dataIdMap.get(u.dataId).id;return J$(a(o),a(n),a(s)),s}var eA={kernelName:Mu,backendName:"wasm",setupFunc:E6,kernelFunc:$6};var A6=!1,tA=ye(Fn,A6,"bool");var rA=j("Erf");var nA=j("Exp","float32");function $d(r){let{inputs:e,attrs:t,backend:n}=r,{input:o}=e,{dim:s}=t,a=o.shape.length,u=o.shape.slice(),l=s;return s<0&&(b.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),l=a+s+1),u.splice(l,0,1),rt({inputs:{x:o},backend:n,attrs:{shape:u}})}var oA={kernelName:Ba,backendName:"wasm",kernelFunc:$d};var sA=j(On,"float32");function dw(r){let{attrs:{shape:e,value:t},backend:n}=r,{attrs:{dtype:o}}=r;o=o||b.inferDtype(t);let s=n.makeOutput(e,o);return n.typedArrayFromHeap(s).fill(t),s}var aA={kernelName:Va,backendName:"wasm",kernelFunc:dw};var iA;function R6(r){iA=r.wasm.cwrap(Yo,null,["number","number","number","number","number","number"])}function D6(r){let{inputs:e,backend:t}=r,{image:n}=e,o=t.makeOutput(n.shape,n.dtype),s=t.dataIdMap.get(n.dataId).id,a=t.dataIdMap.get(o.dataId).id,[u,l,i,p]=n.shape;return iA(s,u,l,i,p,a),o}var uA={kernelName:Yo,backendName:"wasm",kernelFunc:D6,setupFunc:R6};var lA=j(Pn);var F6=!1,pA=ye(Mn,F6);var cA;function O6(r){cA=r.wasm.cwrap(Qo,null,["number","number","number","number","number","number","number"])}function P6(r){let{backend:e,inputs:t,attrs:n}=r,{varianceEpsilon:o}=n,{x:s,mean:a,variance:u,offset:l,scale:i}=t,p=e.dataIdMap.get(s.dataId).id,c=e.dataIdMap.get(a.dataId).id,m=e.dataIdMap.get(u.dataId).id,f=l!=null?e.dataIdMap.get(l.dataId).id:0,d=i!=null?e.dataIdMap.get(i.dataId).id:0,g=e.makeOutput(s.shape,s.dtype);if(b.sizeFromShape(s.shape)===0)return g;let h=e.dataIdMap.get(g.dataId).id;return cA(p,c,m,f,d,o,h),g}var mA={kernelName:Qo,backendName:"wasm",setupFunc:O6,kernelFunc:P6};var fA;function M6(r){fA=r.wasm.cwrap(Zn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function L6(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=e,{strides:l,pad:i,dilations:p,dataFormat:c,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=t,g=N.computeConv2DInfo(o.shape,s.shape,l,p,i,m),h=No[f];if(h==null)throw new Error(`${f} activation not yet supported for FusedConv2D in the wasm backend.`);let x=n.dataIdMap.get(o.dataId).id,v=n.dataIdMap.get(s.dataId).id,I=g.outChannels,T=0;if(a!=null){let nt=n.dataIdMap.get(a.dataId);if(nt.shape.length!==1)throw new Error(`FusedConv2D only supports rank-1 bias but got rank ${nt.shape.length}.`);if(nt.shape[0]!==I)throw new Error(`FusedConv2D bias shape (${nt.shape}) does not match the number of output channels (${I})`);T=nt.id}let k=g.filterHeight,A=g.filterWidth,D=g.padInfo.top,F=g.padInfo.right,R=g.padInfo.bottom,O=g.padInfo.left,B=g.dilationHeight,G=g.dilationWidth,K=g.strideHeight,oe=g.strideWidth,ue=g.inChannels,Ee=g.padInfo.type==="SAME"?1:0,le=g.batchSize,Ae=g.inHeight,Xe=g.inWidth;if(c!=="NHWC")throw new Error(`wasm backend FusedConv2D does not support dataFormat:'${c}'. Please use 'NHWC'.`);let ut=n.makeOutput(g.outShape,"float32"),$t=n.dataIdMap.get(ut.dataId).id,Je=u==null?0:n.dataIdMap.get(u.dataId).id;return fA(x,le,Ae,Xe,v,k,A,T,D,F,R,O,Ee,B,G,K,oe,ue,I,h,Je,d||0,$t),ut}var dA={kernelName:Zn,backendName:"wasm",setupFunc:M6,kernelFunc:L6};var hA;function B6(r){hA=r.wasm.cwrap(Jn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function V6(r){let{inputs:e,attrs:t,backend:n}=r,{x:o,filter:s,bias:a,preluActivationWeights:u}=e,{strides:l,pad:i,dilations:p,dataFormat:c,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=t,g=N.computeConv2DInfo(o.shape,s.shape,l,p,i,m,!0),h=No[f];if(h==null)throw new Error(`${f} activation not yet supported for FusedDepthwiseConv2D in the wasm backend.`);let x=n.dataIdMap.get(o.dataId).id,v=n.dataIdMap.get(s.dataId).id,I=g.outChannels,T=0;if(a!=null){let nt=n.dataIdMap.get(a.dataId);if(nt.shape.length!==1)throw new Error(`FusedDepthwiseConv2D only supports rank-1 bias but got rank ${nt.shape.length}.`);if(nt.shape[0]!==I)throw new Error(`FusedDepthwiseConv2D bias shape (${nt.shape}) does not match the number of output channels (${I})`);T=nt.id}let k=g.filterHeight,A=g.filterWidth,D=g.padInfo.top,F=g.padInfo.right,R=g.padInfo.bottom,O=g.padInfo.left,B=g.dilationHeight,G=g.dilationWidth,K=g.strideHeight,oe=g.strideWidth,ue=g.inChannels,Ee=g.padInfo.type==="SAME"?1:0,le=g.batchSize,Ae=g.inHeight,Xe=g.inWidth;if(c!=="NHWC")throw new Error(`wasm backend FusedDepthwiseConv2D does not support dataFormat:'${c}'. Please use 'NHWC'.`);let ut=n.makeOutput(g.outShape,"float32"),$t=n.dataIdMap.get(ut.dataId).id,Je=u==null?0:n.dataIdMap.get(u.dataId).id;return hA(x,le,Ae,Xe,v,k,A,T,D,F,R,O,Ee,B,G,K,oe,ue,I,h,Je,d||0,$t),ut}var gA={kernelName:Jn,backendName:"wasm",setupFunc:B6,kernelFunc:V6};var xA;function U6(r){xA=r.wasm.cwrap(Zo,null,["number","number","number","number","number","number","array","number"])}function W6(r){let{backend:e,inputs:t}=r,{params:n,indices:o}=t,[s,a,u,l]=bm.prepareAndValidate(n,o),i=e.makeOutput(s,n.dtype);if(a===0)return i;let p=o.shape,c=p[p.length-1],f=e.dataIdMap.get(n.dataId).id,g=e.dataIdMap.get(o.dataId).id,h=new Uint8Array(new Int32Array(l).buffer),x=e.dataIdMap.get(i.dataId).id;return xA(f,Z[n.dtype],g,a,c,u,h,x),i}var yA={kernelName:Zo,backendName:"wasm",setupFunc:U6,kernelFunc:W6};var bA;function G6(r){bA=r.wasm.cwrap("Gather",null,["number","number","array","number","number","number","array","number"])}function z6(r){let{backend:e,inputs:t,attrs:n}=r,{x:o,indices:s}=t,{axis:a,batchDims:u}=n,l=b.parseAxisParam(a,o.shape)[0],i=e.readSync(s.dataId),p=o.shape[l];for(let R=0;R<i.length;++R){let O=i[R];b.assert(O<=p-1&&O>=0,()=>`GatherV2: the index value ${O} is not in [0, ${p-1}]`)}let c=N.segment_util.collectGatherOpShapeInfo(o,s,l,u),m=rt({inputs:{x:o},attrs:{shape:[c.batchSize,c.outerSize,c.dimSize,c.sliceSize]},backend:e}),f=b.sizeFromShape(s.shape),d=rt({inputs:{x:s},attrs:{shape:[c.batchSize,f/c.batchSize]},backend:e}),g=[c.batchSize,c.outerSize,f/c.batchSize,c.sliceSize],h=e.makeOutput(g,o.dtype);if(b.sizeFromShape(o.shape)===0)return h;let x=m.shape.length-1,I=e.dataIdMap.get(m.dataId).id,k=e.dataIdMap.get(d.dataId).id,A=e.dataIdMap.get(h.dataId).id,D=new Uint8Array(new Int32Array(b.computeStrides(m.shape)).buffer),F=new Uint8Array(new Int32Array(b.computeStrides(g)).buffer);return bA(I,Z[o.dtype],D,x,k,c.batchSize,F,A),e.disposeData(m.dataId),e.disposeData(d.dataId),h.shape=c.outputShape,h}var wA={kernelName:Ua,backendName:"wasm",setupFunc:G6,kernelFunc:z6};var H6=!1,vA=ye(Ln,H6,"bool");var q6=!1,SA=ye(Bn,q6,"bool");var IA=j(Wa,"bool");var CA=j(Ga,"bool");var NA=j(za,"bool");var TA;function K6(r){TA=r.wasm.cwrap(Jo,null,["number","number","number","number"])}function j6(r){let{inputs:{x:e},attrs:{alpha:t},backend:n}=r,o=n.dataIdMap.get(e.dataId).id,s=n.makeOutput(e.shape,"float32");if(b.sizeFromShape(e.shape)!==0){let a=n.dataIdMap.get(s.dataId).id;TA(o,Z[e.dtype],t,a)}return s}var _A={kernelName:Jo,backendName:"wasm",setupFunc:K6,kernelFunc:j6};var X6=!1,kA=ye(Vn,X6,"bool");var Y6=!1,EA=ye(Un,Y6,"bool");var $A;function Q6(r){$A=r.wasm.cwrap(es,null,["number","number","number","number"])}function Z6(r){let{attrs:e,backend:t}=r,{start:n,stop:o,num:s}=e,a=Math.floor(s),u=t.makeOutput([a],"float32");return $A(t.dataIdMap.get(u.dataId).id,n,o,a),u}var AA={kernelName:es,backendName:"wasm",setupFunc:Q6,kernelFunc:Z6};var RA=j("Log");var DA=j(Ha);var J6=!1,FA=ye(qa,J6,"bool");var OA=j(Ka);var ej=!1,PA=ye(ja,ej,"bool");var tj=!1,MA=ye(tv,tj,"bool");var LA;function rj(r){LA=r.wasm.cwrap("LRN",null,["number","number","number","number","number","number","number"])}function nj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{depthRadius:s,bias:a,alpha:u,beta:l}=n;if(o.dtype!=="float32")throw new Error("LRN error: x must have dtype float32");let i=t.makeOutput(o.shape,o.dtype);return LA(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(i.dataId).id,o.shape[3],s,a,u,l),i}var BA={kernelName:"LRN",backendName:"wasm",setupFunc:rj,kernelFunc:nj};var VA;function oj(r){VA=r.wasm.cwrap(Lu,null,["number","number","number","number","number","number","number","number","number"])}function sj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o,y:s,dy:a}=e,{depthRadius:u,bias:l,alpha:i,beta:p}=n;if(o.dtype!=="float32"||s.dtype!=="float32"||a.dtype!=="float32")throw new Error("LRNGrad error: x, y, and dy must have dtype float32");let c=t.makeOutput(o.shape,o.dtype);return VA(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(a.dataId).id,t.dataIdMap.get(c.dataId).id,a.shape[3],u,l,i,p),c}var UA={kernelName:Lu,backendName:"wasm",setupFunc:oj,kernelFunc:sj};var WA;function aj(r){WA=r.wasm.cwrap("Max",null,["number","number","number","number"])}function ij(r){let{backend:e,inputs:t,attrs:n}=r,{reductionIndices:o,keepDims:s}=n,{x:a}=t,l=e.dataIdMap.get(a.dataId).id,i=a,{transposed:p,axes:c,originalAxes:m,inputWasTransposed:f}=Pt(a,o,e);if(f){let I=e.dataIdMap.get(p.dataId).id;i=p,l=I}let d=i.shape.length;N.assertAxesAreInnerMostDims("max",c,d);let[g,h]=N.computeOutAndReduceShapes(i.shape,c),x=b.sizeFromShape(h),v=e.makeOutput(g,a.dtype);if(b.sizeFromShape(i.shape)!==0){let I=e.dataIdMap.get(v.dataId).id;WA(l,Z[a.dtype],x,I)}if(f&&e.disposeData(p.dataId),s){let I=N.expandShapeToKeepDim(v.shape,m);v.shape=I}return v}var GA={kernelName:"Max",backendName:"wasm",setupFunc:aj,kernelFunc:ij};var uj=!1,zA=ye(Wn,uj);var HA;function lj(r){HA=r.wasm.cwrap(ts,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function pj(r){let{inputs:e,attrs:t,backend:n}=r,o=e.x,s=n.dataIdMap.get(o.dataId).id;b.assert(o.dtype==="float32",()=>`Error in MaxPool: only float32 input is supported. Got ${o.dtype}.`);let{filterSize:a,strides:u,pad:l,dimRoundingMode:i}=t,p=N.computePool2DInfo(o.shape,a,u,1,l,i),c=p.filterHeight,m=p.filterWidth,f=p.padInfo.top,d=p.padInfo.right,g=p.padInfo.bottom,h=p.padInfo.left,x=p.dilationHeight,v=p.dilationWidth,I=p.strideHeight,T=p.strideWidth,k=p.inChannels,A=p.outChannels;if(p.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${p.dataFormat}'. Please use 'channelsLast'.`);let D=n.makeOutput(p.outShape,"float32"),F=n.dataIdMap.get(D.dataId).id;return HA(s,o.shape[0],o.shape[1],o.shape[2],c,m,f,d,g,h,x,v,I,T,k,A,F),D}var qA={kernelName:ts,backendName:"wasm",setupFunc:lj,kernelFunc:pj};var KA;function cj(r){KA=r.wasm.cwrap("MaxPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function mj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,dimRoundingMode:l,dataFormat:i}=n,p=N.computePool3DInfo(o.shape,s,a,1,u,l,i),c=t.makeOutput(p.outShape,o.dtype);return KA(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(c.dataId).id,p.batchSize,p.inChannels,p.inDepth,p.inHeight,p.inWidth,p.outDepth,p.outHeight,p.outWidth,p.strideDepth,p.strideHeight,p.strideWidth,p.dilationDepth,p.dilationHeight,p.dilationWidth,p.effectiveFilterDepth,p.effectiveFilterHeight,p.effectiveFilterWidth,p.padInfo.front,p.padInfo.top,p.padInfo.left),c}var jA={kernelName:Xa,backendName:"wasm",setupFunc:cj,kernelFunc:mj};var XA;function fj(r){XA=r.wasm.cwrap("MaxPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function dj(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:a,strides:u,pad:l,dimRoundingMode:i}=n,p=N.computePool3DInfo(s.shape,a,u,1,l,i),c=t.makeOutput(s.shape,s.dtype);return XA(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(c.dataId).id,p.batchSize,p.inChannels,p.inDepth,p.inHeight,p.inWidth,p.outDepth,p.outHeight,p.outWidth,p.strideDepth,p.strideHeight,p.strideWidth,p.dilationDepth,p.dilationHeight,p.dilationWidth,p.effectiveFilterDepth,p.effectiveFilterHeight,p.effectiveFilterWidth,p.padInfo.front,p.padInfo.top,p.padInfo.left),c}var YA={kernelName:Wp,backendName:"wasm",setupFunc:fj,kernelFunc:dj};var QA;function hj(r){QA=r.wasm.cwrap("MaxPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function gj(r){let{inputs:e,backend:t,attrs:n}=r,{dy:o,input:s}=e,{filterSize:a,strides:u,pad:l,dimRoundingMode:i}=n,p=N.computePool2DInfo(s.shape,a,u,1,l,i),c=t.makeOutput(s.shape,s.dtype);return QA(t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(c.dataId).id,p.batchSize,p.inChannels,p.inHeight,p.inWidth,p.outHeight,p.outWidth,p.strideHeight,p.strideWidth,p.dilationHeight,p.dilationWidth,p.effectiveFilterHeight,p.effectiveFilterWidth,p.padInfo.top,p.padInfo.left),c}var ZA={kernelName:Up,backendName:"wasm",setupFunc:hj,kernelFunc:gj};var JA;function xj(r){JA=r.wasm.cwrap("MaxPoolWithArgmax",null,["number","number","number","number","boolean","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function yj(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{filterSize:s,strides:a,pad:u,includeBatchInIndex:l}=n;b.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let i=[1,1];b.assert(N.eitherStridesOrDilationsAreOne(a,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let p=N.computePool2DInfo(o.shape,s,a,[1,1],u),c=t.makeOutput(p.outShape,o.dtype),m=t.makeOutput(p.outShape,"int32");return JA(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(c.dataId).id,t.dataIdMap.get(m.dataId).id,Z[o.dtype],l,p.batchSize,p.inChannels,p.inHeight,p.inWidth,p.outHeight,p.outWidth,p.strideHeight,p.strideWidth,p.dilationHeight,p.dilationWidth,p.effectiveFilterHeight,p.effectiveFilterWidth,p.padInfo.top,p.padInfo.left),[c,m]}var eR={kernelName:Ya,backendName:"wasm",setupFunc:xj,kernelFunc:yj};var tR;function bj(r){tR=r.wasm.cwrap(rs,null,["number, number, number"])}function wj(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,u=e.dataIdMap.get(a.dataId).id,l=u,i=a,{transposed:p,axes:c,originalAxes:m,inputWasTransposed:f}=Pt(a,o,e),d=c;if(f){let T=e.dataIdMap.get(p.dataId).id;T!==u&&(i=p,l=T,d=N.getInnerMostAxes(d.length,i.shape.length))}N.assertAxesAreInnerMostDims("mean",d,i.shape.length);let[g,h]=N.computeOutAndReduceShapes(i.shape,d),x=b.sizeFromShape(h),v=i;i.dtype!=="float32"&&(v=Xt({backend:e,inputs:{x:i},attrs:{dtype:"float32"}}),l=e.dataIdMap.get(v.dataId).id);let I=e.makeOutput(g,"float32");if(b.sizeFromShape(i.shape)!==0){let T=e.dataIdMap.get(I.dataId).id;tR(l,x,T)}if(f&&e.disposeData(p.dataId),s){let T=N.expandShapeToKeepDim(I.shape,m);I.shape=T}return i.dtype!=="float32"&&e.disposeData(v.dataId),I}var rR={kernelName:rs,backendName:"wasm",setupFunc:bj,kernelFunc:wj};var nR;function vj(r){nR=r.wasm.cwrap("Min",null,["number","number","number","number"])}function Sj(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,u=e.dataIdMap.get(a.dataId).id,l=u,i=a,{transposed:p,axes:c,originalAxes:m,inputWasTransposed:f}=Pt(a,o,e);if(f){let I=e.dataIdMap.get(p.dataId).id;I!==u&&(i=p,l=I)}let d=i.shape.length;N.assertAxesAreInnerMostDims("min",c,d);let[g,h]=N.computeOutAndReduceShapes(i.shape,c),x=b.sizeFromShape(h),v=e.makeOutput(g,i.dtype);if(b.sizeFromShape(i.shape)!==0){let I=e.dataIdMap.get(v.dataId).id;nR(l,Z[a.dtype],x,I)}if(f&&e.disposeData(p.dataId),s){let I=N.expandShapeToKeepDim(v.shape,m);v.shape=I}return v}var oR={kernelName:"Min",backendName:"wasm",setupFunc:vj,kernelFunc:Sj};var Ij=!1,sR=ye(Gn,Ij);var hw;(function(r){r[r.reflect=0]="reflect",r[r.symmetric=1]="symmetric"})(hw||(hw={}));var aR;function Cj(r){aR=r.wasm.cwrap(ns,null,["number","array","number","number","array","array","number","number"])}function Nj(r){let{inputs:{x:e},backend:t,attrs:{paddings:n,mode:o}}=r,s=n.map((d,g)=>d[0]+e.shape[g]+d[1]),a=t.dataIdMap.get(e.dataId).id,u=t.makeOutput(s,e.dtype),l=t.dataIdMap.get(u.dataId).id,i=new Uint8Array(new Int32Array(e.shape).buffer),p=n.map(d=>d[0]),c=n.map(d=>d[1]),m=new Uint8Array(new Int32Array(p).buffer),f=new Uint8Array(new Int32Array(c).buffer);return aR(a,i,e.shape.length,Z[e.dtype],m,f,hw[o],l),u}var iR={kernelName:ns,backendName:"wasm",kernelFunc:Nj,setupFunc:Cj};var uR;function Tj(r){uR=r.wasm.cwrap(ys,null,["number","number","number","number"])}function gw(r){let{backend:e,inputs:{logits:t},attrs:{dim:n}}=r,o=e.dataIdMap.get(t.dataId).id,s=e.makeOutput(t.shape,t.dtype),a=e.dataIdMap.get(s.dataId).id,u=t.shape[n],l=b.sizeFromShape(t.shape)/u;return b.sizeFromShape(s.shape)===0||uR(o,a,u,l),s}var lR={kernelName:ys,backendName:"wasm",setupFunc:Tj,kernelFunc:gw};var pR;function _j(r){pR=r.wasm.cwrap(os,null,["number","number","number","number","number","number"])}function kj(r){let{inputs:e,backend:t,attrs:n}=r,{logits:o}=e,{numSamples:s,seed:a,normalized:u}=n;if(o.dtype!=="float32")throw new Error(`Tensor logits must have dtype float32, got ${o.dtype}`);let l=u?o:gw({inputs:{logits:o},backend:t,attrs:{dim:o.shape.length-1}}),[i,p]=l.shape,c=t.makeOutput([i,s],"int32");return pR(t.dataIdMap.get(l.dataId).id,i,p,s,a,t.dataIdMap.get(c.dataId).id),u||t.disposeData(l.dataId),c}var cR={kernelName:os,backendName:"wasm",setupFunc:_j,kernelFunc:kj};var mR=ye("Mod",!0);var Ej=!0,fR=ye(zn,Ej);var dR=j("Neg");function gu(r,e){let t=new Int32Array(r.wasm.HEAPU8.buffer,e,4),n=t[0],o=t[1],s=t[2],a=t[3];return r.wasm._free(e),{pSelectedIndices:n,selectedSize:o,pSelectedScores:s,pValidOutputs:a}}var hR;function $j(r){hR=r.wasm.cwrap(ss,"number",["number","number","number","number","number"])}function Aj(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:a}=n,{boxes:u,scores:l}=t,i=e.dataIdMap.get(u.dataId).id,p=e.dataIdMap.get(l.dataId).id,c=hR(i,p,s,o,a),{pSelectedIndices:m,selectedSize:f,pSelectedScores:d,pValidOutputs:g}=gu(e,c);return e.wasm._free(d),e.wasm._free(g),e.makeOutput([f],"int32",m)}var gR={kernelName:ss,backendName:"wasm",setupFunc:$j,kernelFunc:Aj};var xR;function Rj(r){xR=r.wasm.cwrap(as,"number",["number","number","number","number","number","bool"])}function Dj(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:a,padToMaxOutputSize:u}=n,{boxes:l,scores:i}=t,p=e.dataIdMap.get(l.dataId).id,c=e.dataIdMap.get(i.dataId).id,m=xR(p,c,s,o,a,u),{pSelectedIndices:f,selectedSize:d,pSelectedScores:g,pValidOutputs:h}=gu(e,m);e.wasm._free(g);let x=e.makeOutput([d],"int32",f),v=e.makeOutput([],"int32",h);return[x,v]}var yR={kernelName:as,backendName:"wasm",setupFunc:Rj,kernelFunc:Dj};var bR;function Fj(r){bR=r.wasm.cwrap(is,"number",["number","number","number","number","number","number"])}function Oj(r){let{backend:e,inputs:t,attrs:n}=r,{iouThreshold:o,maxOutputSize:s,scoreThreshold:a,softNmsSigma:u}=n,{boxes:l,scores:i}=t,p=e.dataIdMap.get(l.dataId).id,c=e.dataIdMap.get(i.dataId).id,m=bR(p,c,s,o,a,u),{pSelectedIndices:f,selectedSize:d,pSelectedScores:g,pValidOutputs:h}=gu(e,m);e.wasm._free(h);let x=e.makeOutput([d],"int32",f),v=e.makeOutput([d],"float32",g);return[x,v]}var wR={kernelName:is,backendName:"wasm",setupFunc:Fj,kernelFunc:Oj};var Pj=!1,vR=ye(Hn,Pj,"bool");var SR;function Mj(r){SR=r.wasm.cwrap(us,null,["number","number","number","number","number"])}function Lj(r){let{inputs:e,backend:t,attrs:n}=r,{indices:o}=e,{dtype:s,depth:a,onValue:u,offValue:l}=n,i=t.makeOutput([...o.shape,a],s),p=t.dataIdMap.get(i.dataId).id,m=t.dataIdMap.get(o.dataId).id;return SR(m,a,u,l,p),i}var IR={kernelName:us,backendName:"wasm",setupFunc:Mj,kernelFunc:Lj};function Bj(r){let{inputs:{x:e},backend:t}=r,n=t.makeOutput(e.shape,e.dtype);return t.typedArrayFromHeap(n).fill(1),n}var CR={kernelName:Qa,backendName:"wasm",kernelFunc:Bj};function Vj(r){let{inputs:e,backend:t,attrs:n}=r,{axis:o}=n;if(e.length===1)return $d({inputs:{input:e[0]},backend:t,attrs:{dim:o}});let s=e[0].shape,a=e[0].dtype;e.forEach(p=>{b.assertShapesMatch(s,p.shape,"All tensors passed to stack must have matching shapes"),b.assert(a===p.dtype,()=>"All tensors passed to stack must have matching dtypes")});let u=[],l=e.map(p=>{let c=$d({inputs:{input:p},backend:t,attrs:{dim:o}});return u.push(c),c}),i=mw({inputs:l,backend:t,attrs:{axis:o}});return u.forEach(p=>t.disposeData(p.dataId)),i}var NR={kernelName:Za,backendName:"wasm",kernelFunc:Vj};var TR;function Uj(r){TR=r.wasm.cwrap(ls,null,["number","array","number","number","array","array","number","number"])}function Wj(r){let{inputs:{x:e},backend:t,attrs:{paddings:n,constantValue:o}}=r,s=n.map((g,h)=>g[0]+e.shape[h]+g[1]);if(b.sizeFromShape(e.shape)===0)return dw({backend:t,attrs:{shape:s,value:o,dtype:e.dtype}});let a=t.dataIdMap.get(e.dataId).id,u=t.makeOutput(s,e.dtype),i=t.dataIdMap.get(u.dataId).id,p=new Uint8Array(new Int32Array(e.shape).buffer),c=n.map(g=>g[0]),m=n.map(g=>g[1]),f=new Uint8Array(new Int32Array(c).buffer),d=new Uint8Array(new Int32Array(m).buffer);return TR(a,p,e.shape.length,Z[e.dtype],f,d,o,i),u}var Ad={kernelName:ls,backendName:"wasm",kernelFunc:Wj,setupFunc:Uj};var Gj=!1,_R=ye("Pow",Gj);var kR;function zj(r){kR=r.wasm.cwrap(ps,null,["number","number","number"])}function Hj(r){let{inputs:e,backend:t}=r,{x:n,alpha:o}=e,s=t.dataIdMap.get(n.dataId).id,a=t.dataIdMap.get(o.dataId).id,u=s,l=n,i=l;l.dtype!=="float32"&&(i=Xt({backend:t,inputs:{x:n},attrs:{dtype:"float32"}}),u=t.dataIdMap.get(i.dataId).id);let p=t.makeOutput(n.shape,"float32"),c=t.dataIdMap.get(p.dataId).id;return kR(u,a,c),l.dtype!=="float32"&&t.disposeData(i.dataId),p}var ER={kernelName:ps,backendName:"wasm",setupFunc:zj,kernelFunc:Hj};var $R;function qj(r){$R=r.wasm.cwrap(qn,null,["number","number","number","number"])}function Kj(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,u=e.dataIdMap.get(a.dataId).id,l=u,i=a,{transposed:p,axes:c,originalAxes:m,inputWasTransposed:f}=Pt(a,o,e),d=c;if(f){let I=e.dataIdMap.get(p.dataId).id;I!==u&&(i=p,l=I,d=N.getInnerMostAxes(d.length,i.shape.length))}N.assertAxesAreInnerMostDims("prod",d,i.shape.length);let[g,h]=N.computeOutAndReduceShapes(i.shape,d),x=b.sizeFromShape(h),v=e.makeOutput(g,i.dtype);if(b.sizeFromShape(i.shape)!==0){let I=e.dataIdMap.get(v.dataId).id;$R(l,x,Z[v.dtype],I)}if(f&&e.disposeData(p.dataId),s){let I=N.expandShapeToKeepDim(v.shape,m);v.shape=I}return v}var AR={kernelName:qn,backendName:"wasm",setupFunc:qj,kernelFunc:Kj};var jj=r=>{let{backend:e,attrs:t}=r,{start:n,stop:o,step:s,dtype:a}=t,u=Tl(n,o,s,a),l=e.makeOutput([u.length],a);return e.typedArrayFromHeap(l).set(u),l},RR={kernelName:Ja,backendName:"wasm",kernelFunc:jj};var Xj=!0,DR=ye(La,Xj);var FR=j(ei);var OR=j(ti);var PR=j(ni);var MR;function Yj(r){MR=r.wasm.cwrap(ms,null,["number","number","number","number","number","number","number","number","number","number"])}function Qj(r){let{backend:e,inputs:t,attrs:n}=r,{images:o}=t,{alignCorners:s,halfPixelCenters:a,size:u}=n,[l,i]=u,[p,c,m,f]=o.shape,d=[p,l,i,f],g=e.dataIdMap.get(o.dataId),h;g.dtype!=="float32"&&(h=Xt({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),g=e.dataIdMap.get(h.dataId));let x=g.id,v=e.makeOutput(d,"float32");if(b.sizeFromShape(o.shape)===0)return v;let I=e.dataIdMap.get(v.dataId).id;return MR(x,p,c,m,f,l,i,s?1:0,a?1:0,I),h!=null&&e.disposeData(h.dataId),v}var LR={kernelName:ms,backendName:"wasm",setupFunc:Yj,kernelFunc:Qj};var BR;function Zj(r){BR=r.wasm.cwrap(Uu,null,["number","number","number","array","array","boolean"])}function Jj(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:a}=n,u=t.makeOutput(o.shape,"float32"),l=t.dataIdMap.get(o.dataId),i;return l.dtype!=="float32"&&(i=Xt({backend:t,inputs:{x:o},attrs:{dtype:"float32"}}),l=t.dataIdMap.get(i.dataId)),BR(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(o.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),a),i!=null&&t.disposeData(i.dataId),u}var VR={kernelName:Uu,backendName:"wasm",setupFunc:Zj,kernelFunc:Jj};var UR;function e5(r){UR=r.wasm.cwrap(cs,null,["number","number","number","number","number","number","number","number","number","number"])}function t5(r){let{backend:e,inputs:t,attrs:n}=r,{images:o}=t,{alignCorners:s,halfPixelCenters:a,size:u}=n,[l,i]=u,[p,c,m,f]=o.shape,d=[p,l,i,f],g=e.makeOutput(d,"float32");if(b.sizeFromShape(o.shape)===0)return g;let h=e.dataIdMap.get(o.dataId),x;h.dtype!=="float32"&&(x=Xt({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),h=e.dataIdMap.get(x.dataId));let v=h.id,I=e.dataIdMap.get(g.dataId).id;return UR(v,p,c,m,f,l,i,s?1:0,a?1:0,I),x!=null&&e.disposeData(x.dataId),g}var WR={kernelName:cs,backendName:"wasm",setupFunc:e5,kernelFunc:t5};var GR;function r5(r){GR=r.wasm.cwrap(Vu,null,["number","number","number","array","array","boolean"])}function n5(r){let{inputs:e,backend:t,attrs:n}=r,{images:o,dy:s}=e,{alignCorners:a}=n,u=t.makeOutput(o.shape,"float32"),l=t.dataIdMap.get(o.dataId),i;return l.dtype!=="float32"&&(i=Xt({backend:t,inputs:{x:o},attrs:{dtype:"float32"}}),l=t.dataIdMap.get(i.dataId)),GR(t.dataIdMap.get(o.dataId).id,t.dataIdMap.get(s.dataId).id,t.dataIdMap.get(u.dataId).id,new Uint8Array(new Int32Array(o.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),a),i!=null&&t.disposeData(i.dataId),u}var zR={kernelName:Vu,backendName:"wasm",setupFunc:r5,kernelFunc:n5};var HR;function o5(r){HR=r.wasm.cwrap(fs,null,["number","array","number","array","number","number"])}function s5(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{dims:s}=n,a=b.parseAxisParam(s,o.shape);if(o.shape.length===0)return aa({inputs:{x:o},backend:t});let u=t.makeOutput(o.shape,o.dtype),l=t.dataIdMap.get(o.dataId).id,i=t.dataIdMap.get(u.dataId).id,p=new Uint8Array(new Int32Array(a).buffer),c=new Uint8Array(new Int32Array(o.shape).buffer);HR(l,p,a.length,c,o.shape.length,i);let m=rt({inputs:{x:u},attrs:{shape:o.shape},backend:t});return t.disposeData(u.dataId),m}var qR={kernelName:fs,backendName:"wasm",kernelFunc:s5,setupFunc:o5};var KR;function a5(r){KR=r.wasm.cwrap(Ns,null,["number","number","number","number","number","number","number","number","array","number","number"])}function i5(r){let{inputs:e,backend:t,attrs:n}=r,{image:o}=e,{radians:s,fillValue:a,center:u}=n,l=t.makeOutput(o.shape,o.dtype),i=t.dataIdMap.get(o.dataId).id,p=t.dataIdMap.get(l.dataId).id,[c,m,f,d]=o.shape,[g,h]=N.getImageCenter(u,m,f),x=a===0,v=255,I=typeof a=="number"?[a,a,a,x?0:v]:[...a,v],T=new Uint8Array(new Int32Array(I).buffer);return KR(i,c,m,f,d,s,g,h,T,I.length,p),l}var jR={kernelName:Ns,backendName:"wasm",kernelFunc:i5,setupFunc:a5};var XR=j(oi);var YR=j(Kn);var QR;function u5(r){QR=r.wasm.cwrap(ds,null,["number","number","number","number","number","number","array","number","number"])}function l5(r){let{backend:e,inputs:t,attrs:n}=r,{indices:o,updates:s}=t,{shape:a}=n,u=e.makeOutput(a,s.dtype);if(b.sizeFromShape(a)===0)return u;let{sliceRank:l,numUpdates:i,sliceSize:p,strides:c,outputSize:m}=xo.calculateShapes(s,o,a),d=e.dataIdMap.get(o.dataId).id,h=e.dataIdMap.get(s.dataId).id,x=new Uint8Array(new Int32Array(c).buffer),v=e.dataIdMap.get(u.dataId).id;return QR(d,h,Z[s.dtype],l,i,p,x,m,v),u}var ZR={kernelName:ds,backendName:"wasm",setupFunc:u5,kernelFunc:l5};var JR;function p5(r){JR=r.wasm.cwrap(gs,null,["number","number","number","number","number","number","bool","number"])}function c5(r){let{inputs:e,backend:t,attrs:n}=r,{sortedSequence:o,values:s}=e,{side:a}=n;if(o.dtype!==s.dtype)throw new Error(`SearchSorted error: sorted_sequence must have the same dtype as values. Got ${o.dtype} and ${s.dtype}`);let u=t.makeOutput(s.shape,"int32");function l(i){return t.dataIdMap.get(i.dataId).id}return JR(l(o),l(s),o.shape[0],o.shape[1],s.shape[1],Z[o.dtype],a==="left",l(u)),u}var eD={kernelName:gs,backendName:"wasm",setupFunc:p5,kernelFunc:c5};var tD;function m5(r){tD=r.wasm.cwrap("SelectV2",null,["number","number","number","number","number"])}function f5(r){let{inputs:e,backend:t}=r,{condition:n,t:o,e:s}=e,a=t.dataIdMap.get(n.dataId).id,u=t.dataIdMap.get(o.dataId).id,l=t.dataIdMap.get(s.dataId).id,i=t.makeOutput(o.shape,o.dtype),p=t.dataIdMap.get(i.dataId).id,c=n.shape.length,m=o.shape.length,f=c===0||c>1||m===1?1:b.sizeFromShape(o.shape.slice(1));return tD(a,u,l,f,p),i}var rD={kernelName:si,backendName:"wasm",kernelFunc:f5,setupFunc:m5};var nD=j(ai);var oD;function d5(r){oD=r.wasm.cwrap(jn,null,["number","number"])}function h5(r){let{backend:e,inputs:{x:t}}=r,n=e.dataIdMap.get(t.dataId).id,o=e.makeOutput(t.shape,t.dtype),s=e.dataIdMap.get(o.dataId).id;return b.sizeFromShape(o.shape)===0||oD(n,s),o}var sD={kernelName:"Sigmoid",backendName:"wasm",setupFunc:d5,kernelFunc:h5};var aD=j(ui);var iD=j("Sin");var uD=j(ii);var lD=j(li);function g5(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,{blockShape:s,paddings:a}=n,u=b.sizeFromShape(s),l=[[0,0]];l.push(...a);for(let A=1+s.length;A<o.shape.length;++A)l.push([0,0]);let i=Ad.kernelFunc({inputs:{x:o},backend:t,attrs:{paddings:l,constantValue:0}}),p=N.getReshaped(i.shape,s,u,!1),c=N.getPermuted(p.length,s.length,!1),m=N.getReshapedPermuted(i.shape,s,u,!1),g=rt({inputs:{x:i},backend:t,attrs:{shape:p}}),v=xr({inputs:{x:g},backend:t,attrs:{perm:c}}),k=rt({inputs:{x:v},backend:t,attrs:{shape:m}});return t.disposeData(i.dataId),t.disposeData(g.dataId),t.disposeData(v.dataId),k}var pD={kernelName:pi,backendName:"wasm",kernelFunc:g5};var cD;function x5(r){cD=r.wasm.cwrap("SparseFillEmptyRows","number",["number","number","number","number","number","number","number","number","number","number","number","number"])}function y5(r){let{backend:e,inputs:t}=r,{indices:n,values:o,denseShape:s,defaultValue:a}=t,u=n.shape[0],l=n.shape[1],i=e.readSync(s.dataId)[0],p=[u+i,l],c=e.dataIdMap.get(n.dataId).id,m=e.dataIdMap.get(o.dataId).id,f=e.dataIdMap.get(a.dataId).id,d=e.makeOutput(p,n.dtype),g=e.dataIdMap.get(d.dataId).id,h=e.makeOutput(p.slice(0,1),o.dtype),x=e.dataIdMap.get(h.dataId).id,v=e.makeOutput([i],"bool"),I=e.dataIdMap.get(v.dataId).id,T=e.makeOutput([u],n.dtype),k=e.dataIdMap.get(T.dataId).id,A=e.makeOutput([4],"int32"),D=e.dataIdMap.get(A.dataId).id,F=cD(c,m,Z[o.dtype],u,i,l,f,g,x,I,k,D),R=e.readSync(A.dataId),O;switch(R[0]){case 1:{O=N.getSparseFillEmptyRowsIndicesDenseShapeMismatch(R[1]);break}case 2:{O=N.getSparseFillEmptyRowsNegativeIndexErrorMessage(R[1],R[2]);break}case 3:O=N.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(R[1],R[2],R[3]);break;default:O=""}if(e.disposeData(A.dataId),O)throw e.disposeData(d.dataId),e.disposeData(h.dataId),e.disposeData(v.dataId),e.disposeData(T.dataId),new Error(O);let B=d,G=h;return F!==p[0]&&(B=kr({inputs:{x:d},attrs:{begin:0,size:[F,l]},backend:e}),G=kr({inputs:{x:h},attrs:{begin:0,size:F},backend:e}),e.disposeData(d.dataId),e.disposeData(h.dataId)),[B,G,v,T]}var mD={kernelName:mi,backendName:"wasm",setupFunc:x5,kernelFunc:y5};var fD;function b5(r){fD=r.wasm.cwrap(bs,null,["number","number","number","number","number","number","number"])}function w5(r){let{backend:e,inputs:t}=r,{inputIndices:n,inputShape:o,newShape:s}=t;if(n.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${n.shape}`);if(o.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${o.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=e.dataIdMap.get(n.dataId).id,u=e.dataIdMap.get(o.dataId).id,l=e.dataIdMap.get(s.dataId).id,i=n.shape[0],p=b.sizeFromShape(s.shape),c=e.makeOutput([i,p],n.dtype),m=e.dataIdMap.get(c.dataId).id,f=e.makeOutput([p],s.dtype),d=e.dataIdMap.get(f.dataId).id,g=e.makeOutput([3],"int32"),h=e.dataIdMap.get(g.dataId).id;fD(a,u,l,i,m,d,h);let x=e.readSync(g.dataId),v;switch(x[0]){case 0:{v=N.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(x[1],x[2]);break}case 1:{v=N.getSparseReshapeNegativeOutputDimErrorMessage(x[1],x[2]);break}case 2:v=N.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage();break;case 3:{let I=Array.from(e.readSync(o.dataId)),T=Array.from(e.readSync(f.dataId));v=N.getSparseReshapeInputOutputMultipleErrorMessage(I,T);break}case 4:{let I=Array.from(e.readSync(o.dataId)),T=Array.from(e.readSync(f.dataId));v=N.getSparseReshapeInputOutputMismatchErrorMessage(I,T);break}default:v=""}if(e.disposeData(g.dataId),v)throw e.disposeData(c.dataId),e.disposeData(f.dataId),new Error(v);return[c,f]}var dD={kernelName:bs,backendName:"wasm",setupFunc:b5,kernelFunc:w5};var hD;function Rd(r){hD=r.wasm.cwrap("SparseSegmentReduction",null,["number","number","number","number","number","number","number","number","number"])}function Dd(r,e){let{backend:t,inputs:n}=r,{data:o,indices:s,segmentIds:a}=n,u=s.shape[0],l=t.readSync(a.dataId,u-1,u)[0],p=u>0?l+1:0;if(p<0)throw new Error(N.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let c=o.shape.slice();c[0]=p;let m=t.dataIdMap.get(o.dataId).id,f=t.dataIdMap.get(s.dataId).id,d=t.dataIdMap.get(a.dataId).id,g=t.makeOutput(c,o.dtype),h=t.dataIdMap.get(g.dataId).id,x=t.makeOutput([4],"int32"),v=t.dataIdMap.get(x.dataId).id;hD(m,Z[o.dtype],o.shape[0],f,d,h,v,e,0);let I=t.readSync(x.dataId),T;switch(I[0]){case 0:{T=N.getSparseSegmentReductionNegativeSegmentIdsErrorMessage();break}case 1:{T=N.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage();break}case 2:T=N.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(I[1],I[2]);break;case 3:T=N.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(I[1],I[2],I[3]);break;default:T=""}if(t.disposeData(x.dataId),T)throw t.disposeData(g.dataId),new Error(T);return g}function v5(r){return Dd(r,!0)}var gD={kernelName:fi,backendName:"wasm",setupFunc:Rd,kernelFunc:v5};function S5(r){return Dd(r,!1)}var xD={kernelName:di,backendName:"wasm",setupFunc:Rd,kernelFunc:S5};var yD;function I5(r){yD=r.wasm.cwrap(ws,null,["number","number","number","number","number","number","number","number","array","number","number"])}function C5(r){let{backend:e,inputs:t,attrs:n}=r,{sparseIndices:o,sparseValues:s,defaultValue:a}=t,{outputShape:u}=n,l=e.makeOutput(u,a.dtype);if(b.sizeFromShape(u)===0)return l;let{sliceRank:i,numUpdates:p,sliceSize:c,strides:m,outputSize:f}=N.calculateShapes(s,o,u),d=e.dataIdMap.get(o.dataId).id,g=e.dataIdMap.get(s.dataId).id,h=e.dataIdMap.get(a.dataId).id,x=new Uint8Array(new Int32Array(m).buffer),v=e.dataIdMap.get(l.dataId).id;return yD(d,g,s.shape.length,h,Z[a.dtype],i,p,c,x,f,v),l}var bD={kernelName:ws,backendName:"wasm",setupFunc:I5,kernelFunc:C5};function N5(r){let{inputs:e,attrs:t,backend:n}=r,{x:o}=e,{numOrSizeSplits:s,axis:a}=t,u=b.parseAxisParam(a,o.shape)[0],l=N.prepareSplitSize(o,s,u),i=new Array(o.shape.length).fill(0),p=o.shape.slice();return l.map(c=>{let m=[...p];m[u]=c;let f=kr({inputs:{x:o},attrs:{begin:i,size:m},backend:n});return i[u]+=c,f})}var wD={kernelName:ci,backendName:"wasm",kernelFunc:N5};var vD=j(Xn);var SD=j(qp);var T5=!0,ID=ye(Yn,T5);var CD;function _5(r){CD=r.wasm.cwrap(Cs,null,["number","number","number","number"])}function k5(r){let{backend:e,inputs:t,attrs:n}=r,{alpha:o}=n,{x:s}=t,a=e.dataIdMap.get(s.dataId).id,u=e.makeOutput(s.shape,s.dtype),l=e.dataIdMap.get(u.dataId).id;return CD(a,o,Z[s.dtype],l),u}var ND={kernelName:Cs,backendName:"wasm",setupFunc:_5,kernelFunc:k5};var TD;function E5(r){TD=r.wasm.cwrap(vs,null,["number","array","number","array","array","array","array","array","number","number"])}function $5(r){let{backend:e,inputs:t,attrs:n}=r,{x:o}=t,{begin:s,end:a,strides:u,beginMask:l,endMask:i,ellipsisMask:p,newAxisMask:c,shrinkAxisMask:m}=n,{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:v,end:I,strides:T}=ot.sliceInfo(o.shape,s,a,u,l,i,p,c,m),k;if(g)k=rt({inputs:{x:o},backend:e,attrs:{shape:d}});else if(h||x){b.assert(o.shape.length>=1,()=>`Input must have rank at least 1, got: ${o.shape.length}`);let A=ot.computeOutShape(v,I,T),D=kr({inputs:{x:o},backend:e,attrs:{begin:v,size:A}});k=rt({inputs:{x:D},backend:e,attrs:{shape:d}}),e.disposeData(D.dataId)}else{let A=e.makeOutput(f,"float32"),D=e.dataIdMap.get(o.dataId).id,F=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),R=new Uint8Array(new Int32Array(v).buffer),O=new Uint8Array(new Int32Array(I).buffer),B=new Uint8Array(new Int32Array(T).buffer),G=new Uint8Array(new Int32Array(f).buffer),K=new Uint8Array(new Int32Array(b.computeStrides(f)).buffer),oe=e.dataIdMap.get(A.dataId).id;TD(D,F,o.shape.length,R,O,B,G,K,f.length,oe),k=rt({inputs:{x:A},backend:e,attrs:{shape:d}}),e.disposeData(A.dataId)}return k}var _D={kernelName:vs,backendName:"wasm",setupFunc:E5,kernelFunc:$5};function A5(r){let{backend:e,inputs:t,attrs:n}=r,{data:o,dataSplits:s}=t,{separator:a,nGramWidths:u,leftPad:l,rightPad:i,padWidth:p,preserveShortSequences:c}=n,m=e.readSync(o.dataId),f=e.readSync(s.dataId),[d,g]=_l(m,f,a,u,l,i,p,c),h=e.makeOutput([d.length],"string"),x=e.dataIdMap.get(h.dataId);x.stringBytes=d;let v=e.makeOutput(s.shape,"int32");return e.typedArrayFromHeap(v).set(g),[h,v]}var kD={kernelName:gi,backendName:"wasm",kernelFunc:A5};function R5(r){let{backend:e,inputs:t,attrs:n}=r,{input:o,delimiter:s}=t,{skipEmpty:a}=n,u=e.readSync(o.dataId),l=e.readSync(s.dataId),[i,p,c]=kl(u,l[0],a),m=p.length,f=e.makeOutput([m,2],"int32");e.typedArrayFromHeap(f).set(i);let g=e.makeOutput([m],"string"),h=e.dataIdMap.get(g.dataId);h.stringBytes=p;let x=e.makeOutput([2],"int32");return e.typedArrayFromHeap(x).set(c),[f,g,x]}var ED={kernelName:xi,backendName:"wasm",kernelFunc:R5};function D5(r){let{backend:e,inputs:t,attrs:n}=r,{input:o}=t,{numBuckets:s}=n,a=e.readSync(o.dataId),u=El(a,s),l=e.makeOutput(o.shape,"int32");return e.typedArrayFromHeap(l).set(u),l}var $D={kernelName:yi,backendName:"wasm",kernelFunc:D5};var F5=!0,AD=ye("Sub",F5);var RD;function O5(r){RD=r.wasm.cwrap("Sum",null,["number","number","number","number"])}function P5(r){let{backend:e,inputs:t,attrs:n}=r,{axis:o,keepDims:s}=n,{x:a}=t,u=e.dataIdMap.get(a.dataId).id,l=u,i=a,{transposed:p,axes:c,originalAxes:m,inputWasTransposed:f}=Pt(a,o,e),d=c;if(f){let I=e.dataIdMap.get(p.dataId).id;I!==u&&(i=p,l=I,d=N.getInnerMostAxes(d.length,i.shape.length))}N.assertAxesAreInnerMostDims("sum",d,i.shape.length);let[g,h]=N.computeOutAndReduceShapes(i.shape,d),x=b.sizeFromShape(h),v=e.makeOutput(g,i.dtype);if(b.sizeFromShape(i.shape)!==0){let I=e.dataIdMap.get(v.dataId).id;RD(l,x,Z[v.dtype],I)}if(f&&e.disposeData(p.dataId),s){let I=N.expandShapeToKeepDim(v.shape,m);v.shape=I}return v}var DD={kernelName:"Sum",backendName:"wasm",setupFunc:O5,kernelFunc:P5};var FD=j("Tan");var OD=j(bi);var PD;function M5(r){PD=r.wasm.cwrap(hs,null,["number","number","number","number","number","number","array","number","number","number"])}function L5(r){let{backend:e,inputs:t,attrs:n}=r,{tensor:o,indices:s,updates:a}=t,{}=n,u=e.makeOutput(o.shape,o.dtype);if(b.sizeFromShape(o.shape)===0)return u;let{sliceRank:l,numUpdates:i,sliceSize:p,strides:c,outputSize:m}=xo.calculateShapes(a,s,o.shape),d=e.dataIdMap.get(s.dataId).id,h=e.dataIdMap.get(a.dataId).id,v=e.dataIdMap.get(o.dataId).id,I=new Uint8Array(new Int32Array(c).buffer),T=e.dataIdMap.get(u.dataId).id;return PD(d,h,Z[a.dtype],l,i,p,I,m,T,v),u}var MD={kernelName:hs,backendName:"wasm",setupFunc:M5,kernelFunc:L5};var LD;function B5(r){LD=r.wasm.cwrap(pn,null,["number","array","number","array","number","number"])}function V5(r){let{inputs:e,backend:t,attrs:n}=r,{x:o}=e,s=t.dataIdMap.get(o.dataId).id,{reps:a}=n,u=new Array(o.shape.length);for(let m=0;m<u.length;m++)u[m]=o.shape[m]*a[m];let l=new Uint8Array(new Int32Array(o.shape).buffer),i=new Uint8Array(new Int32Array(u).buffer),p=t.makeOutput(u,o.dtype),c=t.dataIdMap.get(p.dataId).id;return LD(s,l,o.shape.length,i,u.length,Z[p.dtype],c),p}var BD={kernelName:pn,backendName:"wasm",setupFunc:B5,kernelFunc:V5};var VD;function U5(r){VD=r.wasm.cwrap(Ss,null,["number","array","number","number","number","bool","number","number"])}var W5=({inputs:r,backend:e,attrs:t})=>{let{x:n}=r,{k:o,sorted:s}=t,a=e.dataIdMap.get(n.dataId).id,u=new Uint8Array(new Int32Array(n.shape).buffer),l=n.shape.slice();l[l.length-1]=o;let i=e.makeOutput(l,n.dtype),p=e.dataIdMap.get(i.dataId).id,c=e.makeOutput(l,"int32"),m=e.dataIdMap.get(c.dataId).id;return VD(a,u,n.shape.length,Z[n.dtype],o,s,p,m),[i,c]},UD={kernelName:Ss,backendName:"wasm",setupFunc:U5,kernelFunc:W5};var WD;function G5(r){WD=r.wasm.cwrap(Is,null,["number","number","bool","number","number","number","number","number","number","array","number","array","number","number","number","number","number"])}function z5(r){let{backend:e,inputs:t,attrs:n}=r,{image:o,transforms:s}=t,{interpolation:a,fillMode:u,fillValue:l,outputShape:i}=n,[p,c,m,f]=o.shape,[d,g]=i??[c,m],h=[p,d,g,f],x=new Uint8Array(new Int32Array(b.computeStrides(o.shape)).buffer),v=new Uint8Array(new Int32Array(b.computeStrides(h)).buffer),I=e.makeOutput(h,o.dtype),T=e.dataIdMap.get(I.dataId).id,A=e.dataIdMap.get(o.dataId).id,F=e.dataIdMap.get(s.dataId).id,R=a==="nearest"?1:2,O;switch(u){case"constant":O=1;break;case"reflect":O=2;break;case"wrap":O=3;break;case"nearest":O=4;break;default:O=1;break}return WD(A,F,s.shape[0]>1,p,d,g,f,m,c,x,o.shape.length-1,v,h.length-1,R,O,l,T),I}var GD={kernelName:Is,backendName:"wasm",setupFunc:G5,kernelFunc:z5};function H5(r){let{inputs:e,attrs:t,backend:n}=r,{axis:o}=t,{x:s}=e,{outputValues:a,outputShape:u,indices:l}=Al(n.readSync(s.dataId),o,s.shape,s.dtype);return[n.makeOutput(u,s.dtype,void 0,a),n.makeOutput([l.length],"int32",void 0,l)]}var zD={kernelName:wi,backendName:"wasm",kernelFunc:H5};function q5(r){let{inputs:e,backend:t,attrs:n}=r,{value:o}=e,{axis:s}=n;s<0&&(s+=o.shape.length);let a=o.shape[s],u=o.shape.length,l=new Array(u-1),i=0;for(let f=0;f<u;f++)f!==s&&(l[i++]=o.shape[f]);let p=new Array(a),c=new Array(u).fill(0),m=o.shape.slice();m[s]=1;for(let f=0;f<p.length;f++)c[s]=f,p[f]=kr({inputs:{x:o},attrs:{begin:c,size:m},backend:t});return p.map(({dataId:f,dtype:d})=>({dataId:f,dtype:d,shape:l}))}var HD={kernelName:vi,backendName:"wasm",kernelFunc:q5};function K5(r){let{inputs:{x:e},backend:t}=r,n=t.makeOutput(e.shape,e.dtype);return t.typedArrayFromHeap(n).fill(0),n}var qD={kernelName:Si,backendName:"wasm",kernelFunc:K5};var j5=[A2,R2,D2,F2,O2,M2,W2,z2,H2,q2,K2,j2,X2,Y2,Q2,J2,s$,t$,n$,u$,p$,m$,f$,d$,h$,g$,y$,b$,v$,I$,N$,_$,E$,$$,A$,D$,O$,M$,B$,U$,G$,H$,K$,X$,Q$,Z$,eA,tA,rA,nA,oA,sA,aA,uA,lA,pA,mA,dA,gA,yA,wA,vA,SA,L2,IA,CA,NA,_A,kA,EA,AA,DA,RA,FA,OA,PA,MA,BA,UA,GA,zA,qA,jA,YA,ZA,eR,rR,oR,sR,iR,cR,mR,fR,dR,gR,yR,wR,vR,IR,CR,NR,Ad,_R,ER,AR,RR,DR,FR,OR,PR,a$,LR,VR,WR,zR,qR,jR,XR,YR,ZR,eD,rD,nD,sD,aD,iD,uD,l$,lR,lD,pD,mD,dD,gD,xD,bD,wD,vD,SD,ID,ND,_D,kD,ED,$D,AD,DD,FD,OD,MD,BD,UD,GD,V2,zD,HD,qD];for(let r of j5)Xp(r);var xw=$();xw.registerFlag("WASM_HAS_SIMD_SUPPORT",async()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]))}catch{return!1}});xw.registerFlag("WASM_HAS_MULTITHREAD_SUPPORT",async()=>{if(xw.get("IS_NODE"))return!1;try{return new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}});var Nw=Au(YD()),rF=Au(ZD()),Tw=Au(JD());var eF=Nw.default||Nw,X5=Tw.default||Tw,Ul=class extends sn{constructor(e){super(),this.wasm=e,this.dataIdNextNumber=1,this.wasm.tfjs.initWithThreadsCount(J5),eX=this.wasm.tfjs.getThreadsCount(),this.dataIdMap=new Ao(this,Ar())}write(e,t,n){let o={id:this.dataIdNextNumber++};return this.move(o,e,t,n,1),o}numDataIds(){return this.dataIdMap.numDataIds()}async time(e){let t=b.now();return e(),{kernelMs:b.now()-t}}move(e,t,n,o,s){let a=this.dataIdNextNumber++;if(o==="string"){let p=t;this.dataIdMap.set(e,{id:a,stringBytes:p,shape:n,dtype:o,memoryOffset:null,refCount:s});return}let u=b.sizeFromShape(n),l=u*b.bytesPerElement(o),i=this.wasm._malloc(l)>>>0;this.dataIdMap.set(e,{id:a,memoryOffset:i,shape:n,dtype:o,refCount:s}),this.wasm.tfjs.registerTensor(a,u,i),t!=null&&this.wasm.HEAPU8.set(new Uint8Array(t.buffer,t.byteOffset,l),i)}async read(e){return this.readSync(e)}readSync(e,t,n){let{memoryOffset:o,dtype:s,shape:a,stringBytes:u}=this.dataIdMap.get(e);if(s==="string")return(t==null||t===0)&&(n==null||n>=u.length)?u:u.slice(t,n);t=t||0,n=n||b.sizeFromShape(a);let l=b.bytesPerElement(s),i=this.wasm.HEAPU8.slice(o+t*l,o+n*l);return Q5(i.buffer,s)}disposeData(e,t=!1){if(this.dataIdMap.has(e)){let n=this.dataIdMap.get(e);if(n.refCount--,!t&&n.refCount>0)return!1;this.wasm._free(n.memoryOffset),this.wasm.tfjs.disposeData(n.id),this.dataIdMap.delete(e)}return!0}refCount(e){return this.dataIdMap.has(e)?this.dataIdMap.get(e).refCount:0}incRef(e){let t=this.dataIdMap.get(e);t!=null&&t.refCount++}floatPrecision(){return 32}getMemoryOffset(e){return this.dataIdMap.get(e).memoryOffset}dispose(){this.wasm.tfjs.dispose(),"PThread"in this.wasm&&this.wasm.PThread.terminateAllThreads(),this.wasm=null}memory(){return{unreliable:!1}}makeOutput(e,t,n,o){let s;if(n==null)s=this.write(o??null,e,t);else{let a=this.dataIdNextNumber++;s={id:a},this.dataIdMap.set(s,{id:a,memoryOffset:n,shape:e,dtype:t,refCount:1});let u=b.sizeFromShape(e);this.wasm.tfjs.registerTensor(a,u,n)}return{dataId:s,shape:e,dtype:t}}typedArrayFromHeap({shape:e,dtype:t,dataId:n}){let o=this.wasm.HEAPU8.buffer,{memoryOffset:s}=this.dataIdMap.get(n),a=b.sizeFromShape(e);switch(t){case"float32":return new Float32Array(o,s,a);case"int32":return new Int32Array(o,s,a);case"bool":return new Uint8Array(o,s,a);default:throw new Error(`Unknown dtype ${t}`)}}};function Y5(r){return(e,t)=>(b.fetch(r,{credentials:"same-origin"}).then(n=>{n.ok||e.env.a(`failed to load wasm binary file at '${r}'`),n.arrayBuffer().then(o=>{WebAssembly.instantiate(o,e).then(s=>{t(s.instance,s.module)})})}),{})}function tF(r,e,t){if(Cw!=null)return Cw;let n="tfjs-backend-wasm.wasm";return r&&e?n="tfjs-backend-wasm-threaded-simd.wasm":r&&(n="tfjs-backend-wasm-simd.wasm"),Vl!=null&&Vl[n]!=null?Vl[n]:t+n}async function nF(){let[r,e]=await Promise.all([$().getAsync("WASM_HAS_SIMD_SUPPORT"),$().getAsync("WASM_HAS_MULTITHREAD_SUPPORT")]);return new Promise((t,n)=>{let o={};o.locateFile=(u,l)=>{if(u.endsWith(".worker.js")){let i=rF.wasmWorkerContents.replace(/\n/g,"\\n"),p=new Blob([i],{type:"application/javascript"});return URL.createObjectURL(p)}return u.endsWith(".wasm")?tF(r,e,Bl??l):l+u},oF&&(o.instantiateWasm=Y5(tF(r,e,Bl??"")));let s=!1;o.onAbort=()=>{if(s||Pd)return;Pd=!0,n({message:"Make sure the server can serve the `.wasm` file relative to the bundled js file. For more details see https://github.com/tensorflow/tfjs/blob/master/tfjs-backend-wasm/README.md#using-bundlers"})};let a;e&&r&&Cw==null?(o.mainScriptUrlOrBlob=new Blob(["var WasmBackendModuleThreadedSimd = "+eF.toString()],{type:"text/javascript"}),a=eF(o)):a=X5(o),a.then(u=>{s=!0,Pd=!1;let l=null;u.tfjs={init:u.cwrap("init",null,[]),initWithThreadsCount:u.cwrap("init_with_threads_count",null,["number"]),getThreadsCount:u.cwrap("get_threads_count","number",[]),registerTensor:u.cwrap("register_tensor",null,["number","number","number"]),disposeData:u.cwrap("dispose_data",l,["number"]),dispose:u.cwrap("dispose",l,[])},t({wasm:u})}).catch(n)})}function Q5(r,e){switch(e){case"float32":return new Float32Array(r);case"int32":return new Int32Array(r);case"bool":return new Uint8Array(r);default:throw new Error(`Unknown dtype ${e}`)}}var Z5=["tfjs-backend-wasm.wasm","tfjs-backend-wasm-simd.wasm","tfjs-backend-wasm-threaded-simd.wasm"],Cw=null,Bl=null,Vl={},Pd=!1,oF=!1;function _w(r,e=!1){if(Pd)throw new Error("The WASM backend was already initialized. Make sure you call `setWasmPaths()` before you call `tf.setBackend()` or `tf.ready()`");if(typeof r=="string")Bl=r;else{Vl=r;let t=Z5.filter(n=>Vl[n]==null);if(t.length>0)throw new Error(`There were no entries found for the following binaries: ${t.join(",")}. Please either call setWasmPaths with a map providing a path for each binary, or with a string indicating the directory where all the binaries can be found.`)}oF=e}var J5=-1,eX=-1;var tX=2;sc("wasm",async()=>{let{wasm:r}=await nF();return new Ul(r)},tX);var rX=["chest","belly","sleeves","legs"];function sF(r,e,t,n,o){let s=Math.max(e,t,n),a=Math.min(e,t,n),u=s-a,l=s?u/s:0,i=Math.max(0,Math.min(1,(l-.14)/.22))*Math.max(0,Math.min(1,(s-26)/40));if(i>0){let p=s===e?((t-n)/u+6)%6:s===t?(n-e)/u+2:(e-t)/u+4;p=p/6*14;let c=Math.floor(p),m=p-c;r[c%14]+=i*(1-m),r[(c+1)%14]+=i*m}if(i<1){let p=Math.max(0,Math.min(4.999,(.55*s+.45*Math.min(255,s*110/o))/255*5)),c=Math.floor(p),m=p-c;r[14+c]+=(1-i)*(1-m),r[14+c+1]+=(1-i)*m}}function aF(r,e,t){let{data:n,width:o,height:s}=r,a=e.k,u=e.size,l=rX.map(()=>null),i=[],p=(h,x)=>{let[v,I]=t(h,x),T=(Math.round(I)*o+Math.round(v))*4;return v<0||I<0||v>=o-1||I>=s-1?null:[n[T],n[T+1],n[T+2]]},c=(h,x,v)=>[h[0]+(x[0]-h[0])*v,h[1]+(x[1]-h[1])*v],m=h=>a[h][2]>.25,f=[[],[],[],[]],d=Math.max(Math.abs(a[5][0]-a[6][0])/2,u*.2)*.72;for(let h=.16;h<.98;h+=.055)for(let x=-1;x<=1;x+=.2){let v=c(e.sh,e.hp,h),I=p(v[0]+x*d*(1-.12*h),v[1]);I&&f[h<.55?0:1].push(I)}for(let[h,x]of[[5,7],[6,8]])if(m(h)&&m(x))for(let v=.2;v<1;v+=.1)for(let I of[-.045,0,.045]){let T=c(a[h],a[x],v),k=p(T[0]+I*u,T[1]);k&&f[2].push(k)}for(let[h,x]of[[11,13],[12,14]])if(m(h)&&m(x))for(let v=.2;v<1;v+=.07)for(let I of[-.07,0,.07]){let T=c(a[h],a[x],v),k=p(T[0]+I*u,T[1]);k&&f[3].push(k)}for(let h of f)for(let x of h)i.push(Math.max(...x));if(i.length<40)return null;i.sort((h,x)=>h-x);let g=Math.max(40,i[Math.floor(i.length*.6)]);return f.forEach((h,x)=>{if(h.length<(x<2?30:12))return;let v=new Float32Array(20);for(let T of h)sF(v,...T,g);let I=0;for(let T of v)I+=T;l[x]=v.map(T=>Math.sqrt(T/I))}),l[0]?l:null}function iF(r){if(r.length<24)return null;let e=r.map(s=>Math.max(...s)).sort((s,a)=>s-a),t=Math.max(40,e[Math.floor(e.length*.6)]),n=new Float32Array(20);for(let s of r)sF(n,...s,t);let o=0;for(let s of n)o+=s;return n.map(s=>Math.sqrt(s/o))}var yu=192,kw=(r,e)=>{if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(r,e);let t=document.createElement("canvas");return t.width=r,t.height=e,t},wu=null,Rw=null,Dw,To,Md=1,Ew=0,Fw,bu,uF,Ld,en={ms:0,backend:""},xu=(r,e,t,n)=>{let o=n[0]-t[0],s=n[1]-t[1],a=o*o+s*s,u=a?Math.max(0,Math.min(1,((r-t[0])*o+(e-t[1])*s)/a)):0;return Math.hypot(r-t[0]-u*o,e-t[1]-u*s)};function oX(r,e=0){let n=R=>r[R]&&r[R][2]>=.24,o=(R,O)=>[(r[R][0]+r[O][0])/2,(r[R][1]+r[O][1])/2];if(!(n(5)||n(6)))return null;let s=[5,6,11,12].map(R=>r[R][2]),a=s.reduce((R,O)=>R+O)/4,u=r.reduce((R,O)=>R+O[2],0)/17;if(a<.38||u<.24)return null;let l=o(5,6),i=o(11,12),p=Math.hypot(l[0]-i[0],l[1]-i[1]),c=Math.hypot(r[5][0]-r[6][0],r[5][1]-r[6][1]),m=Math.max(p,c*1.25);if(m<.035||m>1.6||l[1]>i[1]+m*.4)return null;let f=(l[0]-i[0])/(p||1),d=(l[1]-i[1])/(p||1),g=[l[0]+f*m*.42,l[1]+d*m*.42],h=g[0]*.7,x=g[1]*.7,v=.7,I=(R,O,B,G)=>{let K=Math.hypot(R-g[0],O-g[1])/m;K<G&&(B*=1-K/G*.6,h+=R*B,x+=O*B,v+=B)};for(let R of[0,1,2,3,4])n(R)&&I(r[R][0],r[R][1]-(R?0:m*.05),r[R][2]*.8,.5);if(r[9][2]>.3&&r[10][2]>.3&&Math.hypot(r[9][0]-r[10][0],r[9][1]-r[10][1])<m*.8){let R=o(9,10);I(R[0],R[1]-m*.1,.7,.42)}let T=[h/v,x/v],k={part:"",d:1e9},A=(R,O)=>{O<k.d&&(k={part:R,d:O})},D=Math.hypot(T[0],(T[1]+m*.06)*.8)-m*.235;A("head",D);let F=Math.max(c/2,m*.27);A("body",xu(0,0,[l[0],l[1]+m*.05],i)-F),A("body",xu(0,0,r[5],r[6])-m*.13);for(let[R,O,B]of[[5,7,9],[6,8,10]])n(R)&&n(O)&&A("arm",xu(0,0,r[R],r[O])-m*.13),n(O)&&n(B)&&A("arm",xu(0,0,r[O],r[B])-m*.12);for(let[R,O,B]of[[11,13,15],[12,14,16]])n(R)&&n(O)&&A("leg",xu(0,0,r[R],r[O])-m*.18),n(O)&&n(B)&&A("leg",xu(0,0,r[O],r[B])-m*.14);return D<=Math.min(e,m*.05)&&(k={part:"head",d:D}),{hit:k.d<=e,part:k.part,off:k.d,conf:a,size:m,head:T,sh:l,hp:i,k:r}}var lF=r=>ob({load:async()=>{let e=r.json;return{modelTopology:e.modelTopology,weightSpecs:e.weightsManifest.flatMap(t=>t.weights),weightData:r.bin,signature:e.signature,userDefinedMetadata:e.userDefinedMetadata}}}),cF=(r,e)=>ym.fromPixels(e.getImageData(0,0,r.width,r.height));async function Ow(){let r=ie(()=>wu.execute({[wu.inputs[0].name]:ge(rr(cF(Fw,bu),0),wu.inputs[0].dtype)})),e=await r.data();return r.dispose(),e}async function mF(r){if(wu)return en;Fw=kw(yu,yu),bu=Fw.getContext("2d",{willReadFrequently:!0}),bu.fillStyle="#777",bu.fillRect(0,0,yu,yu),uF=kw(96,128),Ld=uF.getContext("2d",{willReadFrequently:!0}),Dw=kw(256,256),To=Dw.getContext("2d",{willReadFrequently:!0}),To.fillRect(0,0,256,256);for(let e of[bu,Ld,To])e.imageSmoothingQuality="medium";_w(r.wasm,!0),$().set("WASM_HAS_MULTITHREAD_SUPPORT",!1);for(let e of["wasm","webgl"])try{if(!await Av(e))continue;await Rv(),wu=await lF(r.pose),Rw=await lF(r.seg),await Ow(),await Pw();let t=performance.now();return await Ow(),await Pw(),en.ms=performance.now()-t,en.backend=e,en}catch(t){console.warn("AI "+e,t),wu=Rw=null}throw Error("no backend")}async function Pw(){let r=ie(()=>{let t=Rw.execute(xe(ge(rr(cF(Dw,To),0),"float32"),255));return ho(Oi(Array.isArray(t)?t[0]:t,4,4,"valid"))}),e=await r.data();return r.dispose(),e}var Ge=64;function sX(r,e=1.6){let t=(F,R)=>F>=0&&R>=0&&F<Ge&&R<Ge&&r[R*Ge+F]>.5,o=-1,s=-1,a=1e9;for(let F=20;F<44;F++)for(let R=20;R<44;R++)if(t(R,F)){let O=Math.hypot(R-31.5,F-31.5);O<a&&(a=O,o=R,s=F)}if(o<0)return null;let u=(F,R)=>{for(let O=1;O<=8;O++)if(t(Math.round(31.5+F*O),Math.round(31.5+R*O)))return 1;return 0},l=u(-1,0)+u(1,0),i=u(0,-1)+u(0,1),p=l+i>=3,c=new Uint8Array(Ge*Ge),m=[s*Ge+o];c[m[0]]=1;let f=0,d=Ge,g=0,h=Ge,x=0,v=new Int16Array(Ge).fill(Ge),I=new Int16Array(Ge).fill(-1);for(;m.length;){let F=m.pop(),R=F%Ge,O=F/Ge|0;f++,R<v[O]&&(v[O]=R),R>I[O]&&(I[O]=R),R<d&&(d=R),R>g&&(g=R),O<h&&(h=O),O>x&&(x=O);for(let[B,G]of[[R+1,O],[R-1,O],[R,O+1],[R,O-1]])t(B,G)&&!c[G*Ge+B]&&(c[G*Ge+B]=1,m.push(G*Ge+B))}if(f<9)return null;let T="body",k=0,A=0,D=0;if(h>0){let F=K=>I[K]-v[K]+1,R=Math.min(5,x-h),O=[];for(let K=1;K<=R;K++)O.push(F(h+K));O.sort((K,oe)=>K-oe),k=Math.max(2,O[O.length>>1]||F(h));let B=h;for(;B<x&&F(B)<k*1.75;)B++;let G=Math.min(Math.max(B-h,k*1.15),k*1.75);D=(v[Math.min(Ge-1,h+1)]+I[Math.min(Ge-1,h+1)])/2,A=h+G*.5,g-d+1>=k*.8&&31.5>=h-e&&31.5<=h+G&&Math.abs(31.5-D)<=k*.72+e&&k<34&&(B<x||x-h<k*2.1)&&(T="head")}return{d:p?0:Math.max(0,a-.7),n:f,x0:d,x1:g,y0:h,y1:x,part:T,hx:D,hy:A,hw:k,cut:h===0,seen:c}}var Wl=1,$w=1,aX=0,Aw=0,pF=0,Gl=null;async function fF(r,e,t,n){let o=t,s=Math.min(e,o),a=performance.now(),u=Aw?[1,.6,.4][aX++%3]:$w,l=s*u;To.filter=Wl>1.08?`brightness(${Wl.toFixed(2)})`:"none",To.drawImage(r,(e-l)/2,(t-l)/2,l,l,0,0,256,256);let i=l/o/Ge,p=sX(await Pw());if(pF%6===0){let d=To.getImageData(0,0,256,256).data,g=0;for(let h=0;h<d.length;h+=1028)g+=d[h]*.3+d[h+1]*.59+d[h+2]*.11;g/=d.length/1028*Wl,Wl=Wl*.5+.5*Math.max(1,Math.min(3,105/Math.max(12,g)))}p&&p.n>Ge*Ge*.93&&(p=null),p?(Aw=0,$w=Math.max(.36,Math.min(1,$w*.55+.45*u*Math.max((p.y1-p.y0+1)/Ge*1.45,(p.x1-p.x0+1)/Ge*1.2)))):Aw++;let c=Gl&&a-Gl.t<170?Gl.p:null,m=null;if(n||pF++%2===0){let d=s*Md;bu.drawImage(r,(e-d)/2,(t-d)/2,d,d,0,0,yu,yu);let g=await Ow(),h=d/o,x=[];for(let v=0;v<17;v++)x.push([(g[v*3+1]-.5)*h,(g[v*3]-.5)*h,g[v*3+2]]);if(c=oX(x),c){Ew=0;let v=Math.min(c.head[1],c.sh[1])-c.size*.3,I=Math.max(c.hp[1]+c.size*1.05,v+.05),T=Math.min(...[5,6,7,8,11,12].map(A=>c.k[A][0]))-c.size*.2,k=Math.max(...[5,6,7,8,11,12].map(A=>c.k[A][0]))+c.size*.2;Ld.drawImage(r,e/2+T*o,t/2+v*o,(k-T)*o,(I-v)*o,0,0,96,128),m=aF(Ld.getImageData(0,0,96,128),c,(A,D)=>[(A-T)/(k-T)*96,(D-v)/(I-v)*128]),Md=Math.max(.34,Math.min(1,Md*.6+.4*c.size*3.4)),Gl={p:c,t:a}}else Ew++,Md=[1,.62,.38][Ew%3],Gl=null}let f=null;if(p||c){let d=Math.min(p?p.d*i:1,c&&c.conf>.45?Math.max(0,c.off):1),g=c&&(!p||c.off<.12)?c:null,h=g&&(g.off<=0||g.part==="head")?g.part:(p==null?void 0:p.part)||"body",x=g?g.head:p&&!p.cut?[(p.hx-31.5)*i,(p.hy-31.5)*i]:null,v=g?g.size:p?p.cut||p.hw>30?Math.max(.12,(p.x1-p.x0)*i*.9):Math.max(.05,p.hw*i*2.7):0;if(f={at:d,part:g&&p&&p.part==="head"&&g.off>0?"head":h,head:x,size:v,pose:g,sure:!!g&&g.off<.05,k:c==null?void 0:c.k,sh:c==null?void 0:c.sh,hp:c==null?void 0:c.hp},p&&d<.06){let I=To.getImageData(0,0,256,256).data,T=[];for(let k=0;k<220;k++){let A=Math.random()*6.28,D=Math.sqrt(Math.random())*13,F=Math.round(31.5+Math.cos(A)*D),R=Math.round(31.5+Math.sin(A)*D);if(F<0||R<0||F>=Ge||R>=Ge||!p.seen[R*Ge+F]||R<p.y0+(p.cut?0:p.hw*1.2))continue;let O=((R*4+2)*256+F*4+2)*4;T.push([I[O],I[O+1],I[O+2]])}f.patch=iF(T)}}return en.ms=en.ms*.8+(performance.now()-a)*.2,{person:f,pose:c,look:m,at:a}}var vu,dF;onmessage=async({data:r})=>{var e,t;try{if(r.t==="init")await mF(r.files),postMessage({t:"ready",ms:en.ms,backend:en.backend});else if(r.t==="look"){let n=r.bmp,o=n.displayWidth||n.width,s=n.displayHeight||n.height;(!vu||vu.width!==o||vu.height!==s)&&(vu=new OffscreenCanvas(o,s),dF=vu.getContext("2d",{willReadFrequently:!0})),dF.drawImage(n,0,0),n.close();let a=await fF(vu,o,s,r.full);postMessage({t:"look",id:r.id,r:a,ms:en.ms})}}catch(n){(t=(e=r.bmp)==null?void 0:e.close)==null||t.call(e),postMessage({t:"error",id:r.id,e:String((n==null?void 0:n.message)||n)})}};})();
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
