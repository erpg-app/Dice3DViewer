var Y=d=>{let e=2166136261;for(let t=0;t<d.length;t++)e^=d.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0},T=d=>{let e=Y(d)||2654435769,t=()=>{e+=1831565813;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:t,range:(n,a)=>n+(a-n)*t()}};var ce=Object.freeze(["sparkle","fire","arcane","frost","dust","confetti","electric","smoke","lava","storm","holy","shadow","poison","nature","cosmic","lightning","blizzard","hearts","sakura","bubbles","vortex","meteor","crystal","moonlight"]),de=Object.freeze(["soft","spark","star","ring","confetti","smoke","bolt","arc","flame","snowflake","heart","diamond","triangle","cross","bubble","petal","shard","moon","comet","drop"]),ue=Object.freeze(["random","upright","motion"]),R=Object.freeze(["trail","ground","impact","collision","settle","aura","explode","critical","link"]),fe=Object.freeze(["volume","ring","shell"]),he=Object.freeze(["steady","pulse","flicker","heartbeat","rainbow"]),me=Object.freeze(["none","pop","twirl"]);var C=(d,e)=>{let t=d?.[e];return t?Array.isArray(t)?t:[t]:[]},O=d=>{if(typeof d!="string"||!/^#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.test(d))return null;let e=d.length===4?d.slice(1).split("").map(n=>n+n).join(""):d.slice(1),t=n=>parseInt(e.slice(n*2,n*2+2),16)/255;return[t(0),t(1),t(2),e.length===8?t(3):1]};var L=(d,e,t)=>.299*d+.587*e+.114*t,k=d=>Math.round(Math.max(0,Math.min(1,d))*255).toString(16).padStart(2,"0"),z=(d,e)=>{let[t,n,a,s]=O(d)??[1,1,1,1],o=L(t,n,a),i=Math.max(.05,L(e[0],e[1],e[2])),r=l=>o<=i?l*o/i:l+(1-l)*(o-i)/Math.max(.001,1-i)*.75;return`#${k(r(e[0]))}${k(r(e[1]))}${k(r(e[2]))}${k(s)}`},F=new WeakMap,Q=(d,e)=>{let t=e.size??1,n=e.moments??{};if(!e.color&&!e.shape&&t===1&&!Object.values(n).includes(!1))return d;let a=JSON.stringify([e.color??"",e.shape??"",t,R.map(c=>n[c]!==!1)]),s=F.get(d);s||F.set(d,s=new Map);let o=s.get(a);if(o)return o;let i=e.color?O(e.color):null,r={};d.auraSeconds!==void 0&&(r.auraSeconds=d.auraSeconds),d.linkDistance!==void 0&&(r.linkDistance=d.linkDistance),d.linkSeconds!==void 0&&(r.linkSeconds=d.linkSeconds);for(let c of R){let f=C(d,c);if(!f.length||n[c]===!1)continue;let b=f.map(h=>({...h,size:[h.size[0]*t,h.size[1]*t],...e.shape?{shape:e.shape}:{},...i?{colors:h.colors.map(y=>z(y,i)),...h.palette?{palette:h.palette.map(y=>z(y,i))}:{}}:{}}));r[c]=b.length===1?b[0]:b}let l=Object.freeze(r);return s.set(a,l),l};var N=(d,e)=>{if(typeof document>"u")return new OffscreenCanvas(d,e);let t=document.createElement("canvas");return t.width=d,t.height=e,t},_=(d,e)=>d.getContext("2d",e),H=d=>"naturalWidth"in d?{width:d.naturalWidth,height:d.naturalHeight}:d;var G=d=>new Promise((e,t)=>{let n=new Image;n.crossOrigin="anonymous",n.decoding="async",n.onload=()=>e(n),n.onerror=()=>t(new Error(`Unable to load image '${d}'.`)),n.src=d});var P=4,x=256,I=x/16,V=P*P,D=class{source;version=0;#n;#r;#t=new Map;#e=new Array(V).fill(null);#o=new Set;#c;constructor(e,t=G){this.source=N(P*x,P*x);let n=_(this.source);if(!n)throw new Error("Unable to create the particle image atlas.");this.#n=n,this.#c=e,this.#r=t}prepare(e){let t=e?R.flatMap(n=>C(e,n).map(a=>a.image)).filter(n=>!!n):[];this.#o=new Set(t);for(let n of t)this.slot(n)}slot(e){let t=this.#t.get(e);if(t!==void 0)return t;let n=this.#e.indexOf(null);if(n<0&&(n=this.#e.findIndex(s=>s!==null&&!this.#o.has(s))),n<0)return-1;let a=this.#e[n];return a&&this.#t.delete(a),this.#e[n]=e,this.#t.set(e,n),this.#d(n),this.#r(e).then(s=>{this.#e[n]===e&&this.#a(n,s)}).catch(()=>{this.#e[n]===e&&this.#a(n,null)}),n}#d(e){let t=e%P*x,n=Math.floor(e/P)*x;this.#n.clearRect(t,n,x,x),this.version++}#a(e,t){let n=this.#n,a=e%P*x+I,s=Math.floor(e/P)*x+I,o=x-I*2;n.clearRect(a-I,s-I,x,x);let i=t&&H(t);if(t&&i&&i.width>0&&i.height>0){let r=o/Math.max(i.width,i.height),l=i.width*r,c=i.height*r;n.drawImage(t,a+(o-l)/2,s+(o-c)/2,l,c)}else{let r=n.createRadialGradient(a+o/2,s+o/2,0,a+o/2,s+o/2,o/2);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(a,s,o,o)}this.version++,this.#c()}};var X=`attribute vec2 aCorner;
attribute vec3 aPos;
attribute float aSize;
attribute vec4 aColor;
attribute float aShape,aAngle;
attribute vec2 aExtra;
uniform mat4 uViewProj;
uniform float uPixelScale;
uniform vec2 uViewport;
uniform float uTime;
varying vec4 vColor;
varying float vShape;
varying vec3 vTurn;
varying vec2 vCoord;
varying float vSeed;
varying vec3 vFx;
void main(){
vec4 a=uViewProj*vec4(aPos,1.);
float c=max(1.,aExtra.x);
float b=max(1.,aSize*uPixelScale/a.w);
a.xy+=aCorner*b*c/uViewport*a.w;
gl_Position=a;
vColor=aColor;
vShape=aShape;
vTurn=vec3(cos(aAngle),sin(aAngle),abs(cos(aAngle*1.7+.6)));
vCoord=vec2(aCorner.x,-aCorner.y);
vSeed=mod(floor(uTime*14.)+floor(fract(aAngle*.159155)*211.),211.);
vFx=vec3(c,aExtra.y,2./b);
}`,Z=`precision mediump float;
#ifdef GL_FRAGMENT_PRECISION_HIGH
#define HASHP highp
#else
#define HASHP mediump
#endif
varying vec4 vColor;
varying float vShape;
varying vec3 vTurn;
varying vec2 vCoord;
varying float vSeed;
varying vec3 vFx;
uniform float uAdditive;
uniform sampler2D uAtlas;
float I(HASHP float n){
HASHP float v=sin(n*12.9898+4.1414)*43758.5453;
return fract(v);
}
//Distance to a jagged H Y x from P to W:eight segments whose inner
//joints move C to Z to either L;the ends stay on the axis.
float Q(vec2 p,float P,float W,float Z,float al){
float ai=max(P-p.x,p.x-W);
if(ai>.0)return length(vec2(ai,p.y));
float t=(p.x-P)/(W-P)*8.;
float i=min(floor(t),7.);
float y0=i<.5?.0:(I(i+al*7.)*2.-1.)*Z;
float y1=i>6.5?.0:(I(i+1.+al*7.)*2.-1.)*Z;
float an=(y1-y0)*8./(W-P);
return abs(p.y-mix(y0,y1,t-i))/sqrt(1.+an*an);
}
//x:the thin r of a M,y:the G around it.
vec2 M(float d,float r,float G){
return vec2(1.-smoothstep(r*.45,r,d),exp(-d/G));
}
//Signed distance to a aA with its tip at the origin and its top near y=1.1.
float aA(vec2 p){
p.x=abs(p.x);
if(p.x+p.y>1.)return length(p-vec2(.25,.75))-.353553;
vec2 a=p-vec2(.0,1.);
vec2 b=p-.5*max(p.x+p.y,.0);
return sqrt(min(dot(a,a),dot(b,b)))*sign(p.x-p.y);
}
vec2 V(vec2 p,float w){
float c=cos(w),s=sin(w);
return vec2(p.x*c+p.y*s,p.y*c-p.x*s);
}
void main(){
vec2 p=vCoord;
vec2 q=vec2(p.x*vTurn.x+p.y*vTurn.y,(p.y*vTurn.x-p.x*vTurn.y)*vFx.x);
float u=dot(q,q);
float a=.0;
float E=1.;
float D=.0;
if(vShape>31.5){
if(max(abs(q.x),abs(q.y))>1.)discard;
//Rounded:the interpolated index may land a hair below the whole number.
float ao=floor(vShape-31.5);
float ak=floor((ao+.5)/4.);
vec2 ay=vec2(ao-ak*4.,ak);
vec2 uv=vec2(.5+.5*q.y,.5-.5*q.x);
vec4 as=texture2D(uAtlas,(ay+.0625+uv*.875)*.25);
if(as.a<=.003)discard;
vec4 ag=vColor*as;
gl_FragColor=uAdditive>.5?vec4(ag.rgb,.0):ag;
return;
}
if(vShape<.5){
a=pow(max(.0,1.-u),1.5);
}else if(vShape<1.5){
float Y=max(.0,1.-abs(q.x));
float X=q.y*6.;
a=Y*sqrt(Y)*max(.0,1.-X*X);
}else if(vShape<2.5){
float r=max(.0,1.-u*5.);
float aC=max(.0,1.-abs(q.y)*10.)*(1.-abs(q.x))+max(.0,1.-abs(q.x)*10.)*(1.-abs(q.y));
a=min(1.,r*r+aC+.22*pow(max(.0,1.-u),3.));
}else if(vShape<3.5){
float ac=max(.0,1.-abs(sqrt(u)-.72)*5.);
a=ac*ac;
}else if(vShape<4.5){
vec2 s=abs(q)/vec2(.85,max(.08,.5*vTurn.z));
a=1.-smoothstep(.8,1.,max(s.x,s.y));
E=.55+.45*vTurn.z;
}else if(vShape<5.5){
float w=atan(q.y,q.x);
float ah=.78+.22*sin(w*3.)*sin(w*5.+1.3);
a=pow(max(.0,1.-u/(ah*ah)),1.4);
}else if(vShape<6.5){
//About two pixels of white r whatever the length,inside a soft colored G.
float r=clamp(vFx.z*2.,.01,.06);
float G=clamp(vFx.z*7.,.035,.14);
float aI=Q(q,-.95,.95,.2,vSeed);
float L=I(vSeed+.5)<.5?-1.:1.;
float at=I(vSeed+2.5)*.5-.45;
float az=Q(V(q-vec2(at,.0),.55*L),.0,.5,.1,vSeed+31.);
float aJ=Q(V(q-vec2(at+.45,.0),-.7*L),.0,.3,.07,vSeed+57.);
float aG=1.-smoothstep(.7,.95,abs(q.x));
vec2 aE=M(aI,r,G);
vec2 R=max(M(az,r*.7,G*.6),M(aJ,r*.6,G*.5))*.75;
vec2 H=max(aE,R)*aG;
a=max(H.x,H.y*.6);
D=H.x;
}else if(vShape<7.5){
float r=clamp(vFx.z*1.3,.008,.05);
float G=clamp(vFx.z*5.,.03,.1);
float d=10.;
for(int k=0;k<3;k++){
float N=float(k);
float w=vSeed*.37+N*2.094+(I(N+vSeed*3.)-.5)*1.2;
float aD=.6+.35*I(N+11.+vSeed*5.);
d=min(d,Q(V(q,w),.0,aD,.16,vSeed+N*13.));
}
vec2 H=M(d,r,G)*(1.-smoothstep(.6,1.,sqrt(u)));
float aq=exp(-u*30.);
a=max(max(H.x,H.y*.55),aq);
D=max(H.x,aq*.7);
}else if(vShape<8.5){
//Round ad behind,a aH that sways toward the tip ahead;the r burns brighter.
float C=q.x+.35;
float L=q.y+.08*sin(q.x*7.+vSeed*.9)*max(.0,C);
float ad=length(vec2(L,C))-.48;
float aH=max(abs(L)-.48*pow(clamp(1.-C/1.28,.0,1.),1.6),C-1.28);
float m=C<.0?ad:min(ad,aH);
a=1.-smoothstep(-.05,.02,m);
E=.6+.4*clamp(-m*5.,.0,1.);
}else if(vShape<9.5){
float O=sqrt(u);
float w=mod(atan(q.y,q.x)+.5236,1.0472)-.5236;
vec2 f=vec2(cos(w),abs(sin(w)))*O;
float ax=max(abs(f.y)-.055,f.x-.92);
vec2 b=f-vec2(.5,.0);
float R=max(abs(b.y-b.x*.9)/1.345-.045,max(-b.x,b.x-.28));
float m=min(ax,R);
a=max(1.-smoothstep(.0,.05,m),exp(-u*8.)*.35);
}else if(vShape<10.5){
float d=aA(vec2(q.y,q.x+.86)*.66)/.66;
a=1.-smoothstep(-.04,.02,d);
E=.75+.25*clamp(-d*4.,.0,1.);
}else if(vShape<11.5){
float m=abs(q.y)/.62+abs(q.x)/.95;
a=1.-smoothstep(.9,1.,m);
E=q.x>.0?1.:.72+.28*step(.0,q.y);
}else if(vShape<12.5){
float m=max(-q.x-.475,q.x*.5+abs(q.y)*.866-.475);
a=1.-smoothstep(-.03,.03,m);
}else if(vShape<13.5){
float m=min(max(abs(q.y)-.17,abs(q.x)-.78),max(abs(q.x)-.17,abs(q.y)-.78));
a=max(1.-smoothstep(-.03,.03,m),exp(-max(m,.0)*22.)*.3);
}else if(vShape<14.5){
float O=sqrt(u);
float aj=max(.0,1.-abs(O-.82)*9.);
float am=exp(-dot(q-vec2(.36,-.36),q-vec2(.36,-.36))*26.);
a=max(max(aj*aj,am),.14*(1.-smoothstep(.78,.86,O)));
D=am;
}else if(vShape<15.5){
//Two circles overlapping:pointed at both ends,a crease Y the middle.
float m=max(length(q-vec2(.0,.62)),length(q+vec2(.0,.62)))-1.06;
a=1.-smoothstep(-.05,.02,m);
E=.72+.28*smoothstep(.0,.1,abs(q.y))-.12*q.x;
}else if(vShape<16.5){
float ap=min(q.x+.9,(.95-q.x)/.85);
float m=max(q.y-.3*ap,-q.y-.18*ap);
a=1.-smoothstep(-.03,.02,m);
E=q.y>.0?1.:.58;
}else if(vShape<17.5){
float m=max(sqrt(u)-.85,.7-length(q-vec2(.36,.0)));
a=1.-smoothstep(-.04,.02,m);
}else if(vShape<18.5){
vec2 h=q-vec2(.62,.0);
float T=exp(-dot(h,h)*22.);
float ab=clamp((.62-q.x)/1.6,.0,1.);
float au=.16*(1.-ab)+.015;
float aF=q.x<.62?pow(1.-ab,1.6)*max(.0,1.-q.y*q.y/(au*au)):.0;
a=max(T,aF*.8);
D=T*T;
}else if(vShape<19.5){
//Round end behind(falling first),tip ahead.
float C=q.x+.38;
float m=C<.0?length(vec2(q.y,C))-.46:abs(q.y)-.46*pow(clamp(1.-C/1.3,.0,1.),1.25);
a=1.-smoothstep(-.05,.02,m);
vec2 g=q-vec2(-.42,-.16);
D=exp(-dot(g,g)*40.)*.8;
E=.8+.2*clamp(-m*4.,.0,1.);
}
if(a<=.003)discard;
vec4 c=vColor*a;
c.rgb*=E;
//Heat lights the dense middle of the sprite white.
D=clamp(max(D,vFx.y*a*a),.0,1.);
c.rgb+=(vec3(c.a)-c.rgb)*D;
gl_FragColor=uAdditive>.5?vec4(c.rgb,.0):c;
}`;var m=4e3,q=12,J=(d,e)=>d==="max"?e.value===e.sides:d==="min"?e.value===1:d.includes(e.value),K=[],ee={volume:0,ring:1,shell:2},$=[0,0,0],te={up:0,out:1,sphere:2,back:3},ne={random:0,upright:1,motion:2},ae=1,W=2,ie={soft:0,spark:1,star:2,ring:3,confetti:4,smoke:5,bolt:6,arc:7,flame:8,snowflake:9,heart:10,diamond:11,triangle:12,cross:13,bubble:14,petal:15,shard:16,moon:17,comet:18,drop:19},re=32,se=new Set(["spark","bolt","comet","drop"]),oe=-Math.PI/2,B=class{#n=0;#r=new Float32Array(m);#t=new Float32Array(m);#e=new Float32Array(m);#o=new Float32Array(m);#c=new Float32Array(m);#d=new Float32Array(m);#a=new Float32Array(m);#b=new Float32Array(m);#f=new Float32Array(m);#y=new Float32Array(m);#u=new Float32Array(m);#x=new Float32Array(m);#v=new Float32Array(m);#S=new Float32Array(m);#w=new Float32Array(m);#i=new Float32Array(m*3);#h=new Uint16Array(m);#s=[];#E=new Map;#R=new WeakMap;#I=new Float32Array(m*q);#k=new Float32Array(m*q);#A=new Uint32Array(m);#z=(e,t)=>this.#t[e]-this.#t[t];#P=T("particles");#m=null;#p=1;#C=0;#q=new WeakMap;#O=new WeakMap;#T;constructor(e){this.#T=e}get count(){return this.#n}get auraSeconds(){return this.#l("aura").length?Math.max(0,this.#m.auraSeconds??2.5):0}get linkSeconds(){return this.hasLink?Math.max(0,this.#m.linkSeconds??2):0}get hasLink(){return this.#l("link").length>0}get hasTrail(){return this.#l("trail").length>0||this.#l("ground").length>0}#l(e){return this.#m?C(this.#m,e):K}configure(e,t,n){this.#m=e,this.#p=Math.max(0,t),this.#P=T(`${n}:particles`),this.#O=new WeakMap,this.#n===0&&this.#s.length>48&&(this.#s.length=0,this.#E.clear())}clear(){this.#n=0}trail(e,t,n,a,s,o){if(a<=0)return;let i=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);for(let r of this.#l("trail"))this.#g(r,o,e,void 0,i,!0)&&this.#M(e,r,r.amount*this.#p*Math.min(1.5,i/6)*a,t,n,s*.55)}ground(e,t,n,a,s,o){if(a<=0)return;let i=Math.sqrt(n[0]*n[0]+n[2]*n[2]);for(let r of this.#l("ground"))this.#g(r,o,e,void 0,i,!0)&&this.#M(e,r,r.amount*this.#p*(i*a),[t[0],.012,t[2]],n,s*.3,!0)}aura(e,t,n,a,s,o,i=!1){if(!(n<=0||s<=0))for(let r of this.#l("aura"))!i&&!this.#g(r,o,e,void 0,void 0,!0)||this.#M(e,r,r.amount*this.#p*s*n,t,$,a*.6)}link(e,t,n,a,s,o){let i=this.#l("link");if(!i.length||a<=0||s<=0)return;let r=n[0]-t[0],l=n[2]-t[2],c=Math.sqrt(r*r+l*l);if(c<.001||c>Math.max(0,this.#m?.linkDistance??5))return;let f=[(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2],b={gap:c,angle:Math.atan2(l,r)};for(let h of i)this.#g(h,o,e,void 0,void 0,!0)&&this.#M(e,h,h.amount*this.#p*s*a,f,$,0,!1,b)}burst(e,t,n,a={}){for(let s of this.#l(e)){if(!a.always&&!this.#g(s,a.subject,a.key,a.force,void 0,!1))continue;let o=Math.round(s.amount*this.#p*Math.max(0,a.strength??1));o>0&&this.#L(this.#$(s),o,t,$,n*(e==="impact"||e==="collision"?.35:.5),!1)}}#g(e,t,n,a,s,o){let i=e.when;if(!i)return!0;if(i.minForce!==void 0&&a!==void 0&&a<i.minForce||i.minSpeed!==void 0&&s!==void 0&&s<i.minSpeed)return!1;if(t&&(i.sides||i.faces!==void 0)){let r="sides"in t?[t]:t,l=i.faces;if(!r.some(c=>(!i.sides||i.sides.includes(c.sides))&&(l===void 0||J(l,c))))return!1}if(i.chance!==void 0&&i.chance<1){if(o&&n){let r=this.#O.get(n);r||this.#O.set(n,r=new Map);let l=r.get(e);if(l===void 0&&r.set(e,l=this.#P.next()<i.chance),!l)return!1}else if(this.#P.next()>=i.chance)return!1}if(i.cooldown&&n&&!o){let r=this.#q.get(n);r||this.#q.set(n,r=new Map);let l=r.get(e);if(l!==void 0&&this.#C-l<i.cooldown)return!1;r.set(e,this.#C)}return!0}update(e){if(!(e<=0)){this.#C+=e;for(let t=0;t<this.#n;t++){let n=this.#a[t]+e;if(n<0){this.#a[t]=n;continue}if(n>=this.#b[t]){this.#F(this.#n-1,t),this.#n--,t--;continue}this.#a[t]=n;let a=this.#s[this.#h[t]],s=this.#o[t],o=this.#c[t]-a.gravity*e,i=this.#d[t];if(a.drag>0){let l=Math.max(0,1-a.drag*e);s*=l,o*=l,i*=l}if(a.attract!==0){let l=a.attract*e;s+=(this.#v[t]-this.#r[t])*l,o+=(this.#S[t]-this.#t[t])*l,i+=(this.#w[t]-this.#e[t])*l}if(a.turbulence!==0){let l=a.turbulence*e,c=this.#y[t];s+=Math.sin(n*3.1+c)*l,o+=Math.sin(n*2.3+c*1.7)*l*.5,i+=Math.cos(n*2.7+c*2.3)*l}if(a.swirl!==0){let l=a.swirl*e,c=Math.cos(l),f=Math.sin(l),b=s*c-i*f;i=s*f+i*c,s=b}let r=this.#t[t]+o*e;r<.012&&(r=.012,o<0&&(o*=-a.bounce),s*=.7,i*=.7),this.#r[t]=this.#r[t]+s*e,this.#t[t]=r,this.#e[t]=this.#e[t]+i*e,this.#o[t]=s,this.#c[t]=o,this.#d[t]=i,a.orient===W&&s*s+i*i>.0025?this.#u[t]=Math.atan2(i,s):this.#u[t]=this.#u[t]+this.#x[t]*e}}}build(){let e=0,t=0,n=0;for(let a=0;a<this.#n;a++){let s=this.#s[this.#h[a]];s.additive?this.#D(this.#I,e*q,a,s)&&e++:this.#A[n++]=a}n>1&&this.#A.subarray(0,n).sort(this.#z);for(let a=0;a<n;a++){let s=this.#A[a];this.#D(this.#k,t*q,s,this.#s[this.#h[s]])&&t++}return{additive:this.#I,additiveCount:e,alpha:this.#k,alphaCount:t}}#D(e,t,n,a){if(this.#a[n]<0)return!1;let s=this.#a[n]/this.#b[n],o=a.stops,i=o.length/4-1,r=s*i,l=Math.min(i-1,Math.floor(r)),c=i>0?r-l:0,f=Math.max(0,l)*4,b=Math.min(i,l+1)*4,h=o[f+3]+(o[b+3]-o[f+3])*c;if(h*=Math.min(1,s/.06),a.flicker>0&&(h*=1-a.flicker*.5*(1+Math.sin(this.#a[n]*26+this.#y[n]))),h<=.004)return!1;let y,M,u;a.palette.length?(y=this.#i[n*3],M=this.#i[n*3+1],u=this.#i[n*3+2]):(y=o[f]+(o[b]-o[f])*c,M=o[f+1]+(o[b+1]-o[f+1])*c,u=o[f+2]+(o[b+2]-o[f+2])*c),e[t]=this.#r[n],e[t+1]=this.#t[n],e[t+2]=this.#e[n],e[t+3]=this.#f[n]*(1+(a.grow-1)*s),e[t+4]=y*h,e[t+5]=M*h,e[t+6]=u*h,e[t+7]=h,e[t+8]=a.shape,e[t+9]=this.#u[n];let p=this.#o[n],v=this.#d[n];return e[t+10]=a.stretch>0?1+Math.min(7,a.stretch*Math.sqrt(p*p+v*v)):1,e[t+11]=a.heat,!0}#M(e,t,n,a,s,o,i=!1,r){let l=this.#R.get(e);l||this.#R.set(e,l=new Map);let c=(l.get(t)??0)+n,f=Math.floor(c);l.set(t,c-f),f>0&&this.#L(this.#$(t),f,a,s,o,i,r)}#$(e){let t=this.#E.get(e);if(t!==void 0&&(!e.image||this.#s[t].shape===this.#j(e.image)))return t;let n=e.colors.map(i=>O(i)??[1,1,1,1]),a=(e.palette??[]).map(i=>O(i)??[1,1,1,1]),s=e.shape??"soft",o={options:e,stops:Float32Array.from(n.length>1?n.flat():[...n[0],...n[0]]),palette:Float32Array.from(a.flatMap(i=>[i[0],i[1],i[2]])),additive:(e.blend??"add")==="add",direction:te[e.direction??"sphere"]??2,gravity:e.gravity??0,drag:e.drag??0,swirl:e.swirl??0,grow:e.grow??.3,flicker:e.flicker??0,shape:e.image?this.#j(e.image):ie[s]??0,orient:ne[e.orient??(!e.image&&se.has(s)||e.stretch?"motion":"random")]??0,spin:e.spin??0,turbulence:e.turbulence??0,attract:e.attract??0,stretch:e.stretch??0,bounce:e.bounce??.25,heat:e.heat??0,spawn:ee[e.spawn??"volume"]??0,spread:e.spread??1};return this.#s.push(o),this.#E.set(e,this.#s.length-1),this.#s.length-1}#j(e){let t=this.#T?.(e)??-1;return t>=0?re+t:0}#L(e,t,n,a,s,o,i){let r=this.#s[e],l=r.options,c=this.#P,f=Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]),b=r.palette.length/3,h=l.delay,y=r.spawn?Math.max(s,.2)*2.6*r.spread:s*r.spread;for(let M=0;M<t;M++){let u=this.#n;if(u<m?this.#n++:u=Math.floor(c.next()*m),r.spawn&&!i){let g=c.next()*Math.PI*2,A=r.spawn===2?c.next()*2-1:0,j=Math.sqrt(1-A*A);this.#r[u]=n[0]+Math.cos(g)*j*y,this.#t[u]=o?n[1]:Math.max(.012,n[1]+A*y),this.#e[u]=n[2]+Math.sin(g)*j*y}else this.#r[u]=n[0]+(c.next()*2-1)*y,this.#t[u]=o?n[1]:Math.max(.012,n[1]+(c.next()*2-1)*y),this.#e[u]=n[2]+(c.next()*2-1)*y;this.#v[u]=n[0],this.#S[u]=n[1],this.#w[u]=n[2];let p=c.range(l.speed[0],l.speed[1]),v,E,S,w=c.next()*Math.PI*2;if(r.direction===0){let g=p*.45*c.next();v=Math.cos(w)*g,S=Math.sin(w)*g,E=p*(.6+.4*c.next())}else if(r.direction===1)v=Math.cos(w)*p,S=Math.sin(w)*p,E=p*.25*c.next();else if(r.direction===3&&f>.001)v=-a[0]/f*p+Math.cos(w)*p*.35,E=-a[1]/f*p+(c.next()*2-1)*p*.35,S=-a[2]/f*p+Math.sin(w)*p*.35;else{let g=c.next()*2-1,A=Math.sqrt(1-g*g);v=Math.cos(w)*A*p,E=g*p,S=Math.sin(w)*A*p}o&&(E=0),this.#o[u]=v,this.#c[u]=E,this.#d[u]=S,this.#a[u]=h?-c.range(h[0],h[1]):0,this.#b[u]=c.range(l.life[0],l.life[1]),this.#f[u]=c.range(l.size[0],l.size[1]),this.#y[u]=c.next()*Math.PI*2;let U=c.next()*Math.PI*2;if(this.#u[u]=r.orient===ae?oe:r.orient===W&&v*v+S*S>.0025?Math.atan2(S,v):U,this.#x[u]=r.spin*(.5+c.next())*(c.next()<.5?-1:1),i&&(this.#f[u]=this.#f[u]*i.gap,this.#u[u]=i.angle+(c.next()<.5?0:Math.PI)),b){let g=Math.floor(c.next()*b)*3;this.#i[u*3]=r.palette[g],this.#i[u*3+1]=r.palette[g+1],this.#i[u*3+2]=r.palette[g+2]}this.#h[u]=e}}#F(e,t){e!==t&&(this.#r[t]=this.#r[e],this.#t[t]=this.#t[e],this.#e[t]=this.#e[e],this.#o[t]=this.#o[e],this.#c[t]=this.#c[e],this.#d[t]=this.#d[e],this.#a[t]=this.#a[e],this.#b[t]=this.#b[e],this.#f[t]=this.#f[e],this.#y[t]=this.#y[e],this.#u[t]=this.#u[e],this.#x[t]=this.#x[e],this.#v[t]=this.#v[e],this.#S[t]=this.#S[e],this.#w[t]=this.#w[e],this.#i[t*3]=this.#i[e*3],this.#i[t*3+1]=this.#i[e*3+1],this.#i[t*3+2]=this.#i[e*3+2],this.#h[t]=this.#h[e])}};export{re as IMAGE_SHAPE_BASE,V as PARTICLE_ATLAS_SLOTS,m as PARTICLE_CAPACITY,Z as PARTICLE_FRAGMENT,q as PARTICLE_STRIDE,X as PARTICLE_VERTEX,D as ParticleAtlas,B as ParticleSystem,ie as SHAPES,Q as customizeEffect};
