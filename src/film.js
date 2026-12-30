import {flex,THREE,clamp,lerp,ease,seg,M,box,cyl,ball,grp,mesh,canvasTex,person,reset,at,walk,sit,idle,watchFace} from './lib.js';
import * as S from './sets.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
await document.fonts.load('800 40px M');
const W=innerWidth,H=innerHeight,$=id=>document.getElementById(id),V=(x,y,z)=>new THREE.Vector3(x,y,z),PI=Math.PI;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;document.body.prepend(R.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,W/H,.1,600);
const hemi=new THREE.HemisphereLight(0xffffff,0x8a8f80,1.5),sun=new THREE.DirectionalLight(0xffffff,2);scene.add(hemi,sun,sun.target);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.05;Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,far:200});
const comp=new EffectComposer(R,new THREE.WebGLRenderTarget(W,H,{samples:4,type:THREE.HalfFloatType}));comp.addPass(new RenderPass(scene,cam));comp.addPass(new UnrealBloomPass(new THREE.Vector2(W/3,H/3),.28,.35,.92));comp.addPass(new OutputPass());
const sky=(a,b)=>canvasTex(4,512,g=>{const l=g.createLinearGradient(0,0,0,512);l.addColorStop(0,a);l.addColorStop(.75,b);g.fillStyle=l;g.fillRect(0,0,4,512)}).t;
const LOOK={morning:[sky('#2f8fe8','#cfeeff'),1.5,0xfff1d6,2.1,[.45,.8,.55]],indoor:[sky('#fff4dc','#fff4dc'),1.8,0xffffff,1.3,[.2,.9,.5]],
 warm:[sky('#5a8fd8','#ffd9a8'),1.3,0xffc27a,2.2,[-.55,.5,.65]],late:[sky('#4f86cf','#ffdcae'),1.3,0xffd29a,2,[-.5,.6,.6]],
 drama:[sky('#161d38','#54607f'),.75,0x9fb4ff,1.7,[-.8,.45,.35]],sunset:[sky('#6b4a9c','#ff9d55'),1.05,0xff8a3c,2.9,[-.6,.4,.6]],golden:[sky('#6b4a9c','#ff9d55'),1.1,0xff8a3c,3,[-1,.3,.12]]};
function look(n,f){const[bg,h,c,i,d]=LOOK[n];scene.background=bg;hemi.intensity=h;sun.color.set(c);sun.intensity=i;sun.target.position.copy(f);sun.position.copy(f).addScaledVector(V(...d).normalize(),90);}

/* sets */
const town=S.town(scene),XS=1000,sl=S.slope(scene,XS),cor=S.corridor(scene,2000),crt=S.court(scene,3000),caf=S.cafeteria(scene,4000),stp=S.steps(scene,5000);
const SETS={town:[town.s,0],slope:[sl.s,XS],cor:[cor,2000],court:[crt,3000],caf:[caf,4000],steps:[stp,5000]};
/* cast */
const P=o=>person(scene,o);
const jay=P({name:'jay',skin:0xf0b98c,hair:0x121014,style:'messy',top:0x1f6fe5,trim:0x1650ad,pants:0x262a36,shoes:0xf4f4f4,hood:true,watch:0x22a8ff});
const nia=P({name:'nia',scale:.8,skin:0xf3c096,hair:0x6b3f22,style:'pony',top:0xff6fae,trim:0xd94c8c,pants:0x6c7bd6,shoes:0xffffff,hood:true,watch:0xff4fb4});
const max=P({name:'max',skin:0xd99a6a,hair:0x6a4024,style:'short',top:0x17181d,trim:0x2c2e36,pants:0x35476b,zip:true});
const mum=P({name:'mum',scale:1.1,skin:0xf0b98c,hair:0x4a2c1c,style:'bun',top:0x2fb3a0,trim:0xffffff,pants:0x4a4f63,watch:0x52e08a});
const ex=[[0xf4c29a,0x2a1d24,0xe8453c,'short'],[0x9c6240,0x161214,0xffc21c,'bun'],[0xd99a6a,0xb0562e,0x8e5bd0,'messy'],[0xf0b98c,0xd8b46a,0x3fae55,'pony'],[0x7d4a2e,0x222222,0xf28a2e,'short']]
 .map(([skin,hair,top,style],i)=>P({name:'x'+i,skin,hair,style,top,pants:i%2?0x35476b:0x44464f,watch:[0xffd23f,0x8aff6a,0xff7a45,0xb98cff,0x4dffe1][i]}));
const CAST=[jay,nia,max,mum,...ex];
/* props */
const cup=S.cup(scene),dog=S.dog(scene),rideB=S.bike(scene),cycB=S.bike(scene,0x2faa55),van=S.vehicle(scene,{body:0xf4f6fa,len:7,h:3.8,text:'SPEEDY DELIVERY'});
const red=grp(scene);ball(.55,0xe8262b,red,0,0,0);box(.3,.08,.3,0xff9a9a,red,.2,.48,.2,.03);
const banana=grp(scene);for(let i=0;i<4;i++){const b=box(1.1,.18,.34,0xffd42a,banana,0,.14,0,.08);b.position.set(Math.cos(i*1.57)*.45,.14,Math.sin(i*1.57)*.45);b.rotation.y=-i*1.57;}ball(.28,0xffe45c,banana,0,.3,0);
const bb=grp(scene);ball(.75,0xe8761f,bb,0,0,0);for(const r of[0,PI/2]){const t=mesh(new THREE.TorusGeometry(.755,.035,6,32),0x1c1208,bb);t.rotation.y=r;}
const tray=grp(scene);box(2.4,.18,1.5,0x2f62b8,tray,0,0,0,.06);const food=[grp(tray,-.6,.35,0),grp(tray,.2,.55,0),grp(tray,.8,.35,.2)];
cyl(.45,.45,.2,0xd9963f,food[0],0,-.1,0);cyl(.47,.47,.12,0x6b3418,food[0],0,.06,0);ball(.45,0xe8a84d,food[0],0,.18,0).scale.y=.55;cyl(.28,.22,.9,0xe8453c,food[1],0,0,0);box(.07,.7,.07,0xffffff,food[1],.1,.6,0);ball(.32,0x7ac943,food[2],0,0,0);
const PROPS=[cup,dog.g,rideB.g,cycB.g,van.g,red,banana,bb,tray];
const dust=Array.from({length:90},(_,i)=>{const m=box(.16,.16,.16,M(0xffffff,1),scene,0,0,0,0);m.castShadow=false;return m});
function sparks(c,p,t,r,n=90,size=1){const mat=M(c,1.8);for(let i=0;i<n;i++){const d=dust[i],a=i*2.4+t*2.5*(1+i%3*.3),h=((i*.137+t*.25)%1);d.visible=true;d.material=mat;d.position.set(p.x+Math.cos(a)*r*(.4+(i%7)/9),p.y+h*7-1,p.z+Math.sin(a)*r*(.4+(i%5)/7));d.rotation.set(a,a*.7,0);d.scale.setScalar((.5+(i%4)*.3)*size);}}
/* helpers */
let camUp=V(0,1,0);
function C(p,t,fov=42){cam.position.copy(p);cam.fov=fov;camUp.set(0,1,0);cam.up.copy(camUp);cam.lookAt(t);cam.updateProjectionMatrix();}
const mv=(u,p0,p1,t0,t1,f0=42,f1=f0)=>{u=ease(u);C(p0.clone().lerp(p1,u),t0.clone().lerp(t1,u),lerp(f0,f1,u))};
const head=c=>{c.g.updateMatrixWorld(true);return c.head.getWorldPosition(V(0,0,0))};
function close(c,d=7,side=0,fov=36,lift=.3){const h=head(c),a=c.g.rotation.y+c.hips.rotation.y+c.head.rotation.y+side;C(h.clone().add(V(Math.sin(a)*d,lift,Math.cos(a)*d)),h.clone().add(V(0,-.35,0)),fov);}
function watchCam(c,d){scene.updateMatrixWorld(true);const o=c.watch.obj,p=o.getWorldPosition(V(0,0,0)),q=o.getWorldQuaternion(new THREE.Quaternion());return{p,pos:p.clone().addScaledVector(V(0,0,1).applyQuaternion(q),d),up:V(0,1,0).applyQuaternion(q)};}
function wcu(c,d=3.6,u=1,from){const w=watchCam(c,d);const e=ease(u);const p=from?from.p.clone().lerp(w.pos,e):w.pos,t=from?from.t.clone().lerp(w.p,e):w.p;cam.position.copy(p);cam.fov=36;cam.up.copy(V(0,1,0).lerp(w.up,e).normalize());cam.lookAt(t);cam.updateProjectionMatrix();}
const hud=(txt,col,a=.22)=>{$('hud').textContent=txt;$('tint').style.background=`radial-gradient(circle,transparent 35%,${col})`;$('tint').style.opacity=a;};
const rew=(left,col='#1d8fff')=>hud(`⏪ REWIND\n${left.toFixed(1)}s`,col,.7);
const flash=(col,a)=>{$('tint').style.background=col;$('tint').style.opacity=a;};
const F=(c,e)=>c.expr=e;
const show=(o,x,y,z)=>{o.visible=true;o.position.set(x,y,z);return o;};
const raise=(c,a=-1.45)=>{c.armL.rotation.x=a;c.armL.rotation.z=-.15;};
const tap=(c,t)=>{raise(c,-1.25);c.armR.rotation.set(-1.25-.15*Math.abs(Math.sin(t*9)),0,.75);};

/* ---------------- SCENE 1: the rule ---------------- */
function townLife(t){const b=town.bus;b.g.visible=true;b.g.position.set(-34+t*3,0,-2.8);b.roll(t*3);town.lights.forEach((l,i)=>l.material=M([0xff3b30,0xffc400,0x32d158][i%3],((Math.floor(t/3)+2)%3)===i%3?1.8:.08));
 ex.forEach((c,i)=>{const x=-22+i*11+((i%2?-1:1)*t*1.3);at(c,x,.15,i%2?-9:9.3,i%2?-PI/2:PI/2);walk(c,t*5+i);F(c,{mouth:'smile'});});}
function s_aerial(t){look('morning',V(0,0,0));townLife(t);at(jay,0,.15,8.5);idle(jay,t);F(jay,{mouth:'grin'});mv(t/3,V(-34,42,48),V(-10,22,38),V(0,0,-8),V(0,3,0),52,48);}
const clearLane=()=>ex.forEach(c=>{if(Math.abs(c.g.position.x)<9&&c.g.position.z>0)c.g.visible=false});
function s_push(t){look('morning',V(0,0,8));townLife(t);clearLane();at(jay,0,.15,8.5);raise(jay);F(jay,{eyes:'open',ly:1,mouth:'grin'});watchFace(jay.watch,'ready',1);
 const u=seg(t,3,5);if(u<1)wcu(jay,3.2,u*u,{p:V(-6,16,34),t:V(0,3,8)});else wcu(jay,3.2-(t-5)*.5);}
function s_people(t){look('morning',V(0,0,8));townLife(t);const g=[ex[0],ex[1],mum,ex[2],ex[3]];
 g.forEach((c,i)=>{reset(c);at(c,-4.6+i*2.3,.15,8+(i%2)*1.4,(2-i)*.12);tap(c,t+i*.2);const on=t>6.4+i*.18;F(c,{mouth:on?'grin':'smile',eyes:on?'happy':'open',ly:on?0:1});if(on)ball_(c,t);});
 hud('EVERY MORNING ⏪ 10s','transparent',0);mv(seg(t,5.6,8),V(-3,9,31),V(2,7,27),V(0,3,8),V(0,3.5,8),44);}
const ball_=(c,t)=>{const w=c.watch.group.getWorldPosition(V(0,0,0));const p=dust[CAST.indexOf(c)];p.visible=true;p.material=M(0x9fe8ff,2.5);p.position.copy(w).add(V(0,.7+Math.sin(t*8)*.1,0));p.scale.setScalar(1.8);p.rotation.set(t*5,t*4,0);};
function s_coffee(t){look('morning',V(-4,0,8));townLife(t);const c=reset(ex[1])||ex[1];at(c,-4,.15,9);c.armR.rotation.x=-1.3;
 const τ=t<9.1?seg(t,8.4,9.1):1-seg(t,9.2,9.9);const hand=V(-4.95,3.1,10.55);show(cup,lerp(hand.x,-6,τ),lerp(hand.y,.55,τ*τ),hand.z+τ*.6);cup.rotation.z=τ*2.2;
 if(τ>.6)for(let i=0;i<14;i++){const d=dust[i+20];d.visible=true;d.material=M(0x6b3a1a);d.position.set(-6-Math.cos(i)*(τ-.6)*4,.4+Math.abs(Math.sin(i*3))*(1-τ)*3,11+Math.sin(i)*(τ-.6)*3);d.scale.setScalar(1.3);}
 F(c,{eyes:t>9.9?'happy':'wide',mouth:t>9.9?'grin':'o'});if(t>9.2&&t<9.9)rew((9.9-t)*14);mv(seg(t,8,10.2),V(-3,5.5,25),V(-4,5,22),V(-4.6,2.8,9),V(-4.6,2.8,9),40);}
function s_cyclist(t){look('morning',V(2,0,6));townLife(t);const τ=t<11.2?seg(t,10.2,11.2):1-seg(t,11.25,12);const x=-3+τ*7,z=9-τ*τ*6.5;const c=reset(ex[2])||ex[2];
 show(cycB.g,x,.15,z);cycB.g.rotation.set(0,τ*.55,0);cycB.roll(x*1);at(c,x-.55*Math.cos(τ*.55),.9,z+.55*Math.sin(τ*.55),PI/2+τ*.55);sit(c);c.legL.rotation.x+=Math.sin(x*3)*.35;c.legR.rotation.x-=Math.sin(x*3)*.35;c.hips.rotation.x=.25;c.armL.rotation.x=c.armR.rotation.x=-1.25;
 F(c,{eyes:τ>.6?'wide':'open',mouth:τ>.6?'o':'smile'});if(t>11.25)rew(Math.max(0,12-t)*13);C(V(x+7,8,27),V(x,2.2,z-.5),44);}
function s_dog(t){look('morning',V(0,0,8));townLife(t);const c=reset(ex[3])||ex[3];at(c,-1.2,.15,8.5,.5);c.armL.rotation.x=c.armR.rotation.x=-1.35;
 const τ=t<13.1?seg(t,12.5,13.1):1-seg(t,13.2,13.95);show(dog.g,lerp(-.3,1.7,τ),lerp(2.75,.15,τ)+Math.sin(PI*τ)*1.6+(τ>.99?0:0),lerp(10,10.6,τ));dog.g.rotation.set(0,-.2,0);dog.tail.rotation.z=.6+Math.sin(t*18)*.4;
 F(c,{eyes:t>13.9?'happy':τ>.2?'wide':'open',mouth:t>13.9?'grin':'o'});if(t>13.2&&t<13.95)rew((13.95-t)*13);mv(seg(t,12.2,14.2),V(4,6,27),V(2,5,23),V(.6,2.6,9),V(.4,2.8,9),40);}
function s_show(t){look('morning',V(0,0,8));townLife(t);clearLane();at(jay,0,.15,9,0);const u=seg(t,14.2,15);jay.armL.rotation.set(-1.9*u,0,.35*u);jay.armR.rotation.z=-.5;jay.head.rotation.z=-.08;
 F(jay,{eyes:'open',brow:'smug',mouth:'grin'});sparks(0x39b8ff,V(0,1,9),t,3,30);mv(seg(t,14.2,17),V(4,6,25),V(1,5.2,18),V(0,3.4,9),V(0,3.6,9),40);}

/* ---------------- SCENE 2: Jay wastes it ---------------- */
function s_banana(t){look('indoor',V(2000,0,0));const X=2000;show(banana,X,0,0);
 at(max,X+4.6,0,-3.6,-.5);idle(max,t,2);max.armL.rotation.set(-1.1,0,-.8);max.armR.rotation.set(-1,0,.8);F(max,{eyes:'half',mouth:'flat'});
 let τ=t<20.3?t-17:3.3-seg(t,20.3,21.8)*1.8, v=seg(t,21.8,23.6);
 if(t<21.8){const x=-8+Math.min(τ,2)*3.8,u=seg(τ,2,3.2);at(jay,X+x+u*1.4,Math.sin(PI*u)*1.4,0,PI/2);if(u>0){jay.hips.rotation.x=-1.45*u;jay.hips.position.y=2-1.3*u*u;jay.legL.rotation.x=-.7*u;jay.legR.rotation.x=-.2*u;jay.armL.rotation.set(-2.6*u,0,.7);jay.armR.rotation.set(-1.8*u,0,-.9);F(jay,{eyes:'wide',brow:'up',mouth:'o'});}else{walk(jay,τ*7.5);F(jay,{mouth:'smile'});}}
 else{const x=lerp(-4.4,4,v),j=seg(x,-1.8,1.8);at(jay,X+x,Math.sin(PI*j)*1.7,0,PI/2);walk(jay,x*2);F(jay,{brow:'smug',mouth:'grin'});}
 if(t>20.3&&t<21.8){rew((21.8-t)*6.6);sparks(0x39b8ff,jay.g.position,-t,1.6,45);}
 if(t>=19.3&&t<20.3){C(V(X+6,4,13),V(X+1,2,0),40);}else if(t>=23.2){jay.g.visible=false;close(max,8,0,36);F(max,{eyes:'half',brow:'flat',mouth:'flat',lx:-1});}else C(V(X-1+seg(t,17,24),5,22),V(X-1.5+seg(t,17,24)*1.5,2.8,0),42);}
function s_hoop(t){look('indoor',V(3004,0,0));const X=3000,rim=V(X+9,9.8,-3);
 at(jay,X-1.5,0,0,PI/2+.25);at(max,X+4,0,2.6,-.4);const H0=V(X+.4,4.6,-.4),M0=V(X+3.9,5.3,2.7);
 const arc=(a,b,u,h)=>a.clone().lerp(b,u).add(V(0,Math.sin(PI*u)*h,0));let p,τ=t<27?t:27-seg(t,27,28.3)*2.6;
 if(t<28.3){if(τ<25)p=H0;else if(τ<25.9)p=arc(H0,M0,seg(τ,25,25.9),2);else p=arc(M0,V(X+7,.75,6),seg(τ,25.9,27),2.5);}
 else{const u=seg(t,28.9,30);p=t<28.9?H0:u<1?arc(H0,rim.clone().add(V(0,.4,0)),u,4.5):V(rim.x,Math.max(.75,rim.y-seg(t,30,30.8)*9),rim.z);}
 show(bb,p.x,p.y,p.z);bb.rotation.z=-τ*7;
 const thrown=(τ>25&&t<28.3)||t>28.9;jay.armL.rotation.x=jay.armR.rotation.x=thrown?-2.5:-1.6;
 const hit=t>=25.9&&t<27;if(hit){max.head.rotation.z=.45*Math.sin(PI*seg(t,25.9,27));max.hips.rotation.x=-.25;max.armR.rotation.set(-2.4,0,.4);}
 F(jay,{mouth:hit?'o':'smile',eyes:hit?'wide':'open',brow:hit?'worried':'flat'});F(max,hit?{eyes:'closed',brow:'angry',mouth:'o'}:{eyes:'half',mouth:'flat'});
 if(t>30.2){jay.armL.rotation.set(0,0,2.7);jay.armR.rotation.set(0,0,-2.7);jay.hips.position.y=2+Math.abs(Math.sin(t*9))*.8;F(jay,{eyes:'happy',mouth:'grin'});sparks(0xffd23f,V(X-1.5,1,0),t,2,30);}
 if(t>27&&t<28.3){rew((28.3-t)*7.7);}
 if(hit)close(max,9,.2,40);else if(t<25.9)mv(seg(t,24,25.9),V(X-5,7,28),V(X-3,7,27),V(X+3,4.5,0),V(X+4,5,0),47);else C(V(X-4,8,28),V(X+4,5.2,-1),47);}
function s_tray(t){look('indoor',V(4000,0,0));const X=4000;at(max,X+3.2,0,-1,-.55);idle(max,t,1);
 const τ=t<33.4?seg(t,32.5,33.3):1-seg(t,33.5,34.6);const x=t<32.5?-7+(t-31.5)*4.4:-2.6;at(jay,X+x,0,1,PI/2-.35);
 if(t<32.5)walk(jay,t*8);if(τ>0){jay.hips.rotation.x=.75*τ;jay.legR.rotation.x=.6*τ;}jay.armL.rotation.x=jay.armR.rotation.x=-1.35;
 show(tray,X+x+1.5+τ*2.2,3+Math.sin(PI*τ)*1.4-τ*2.3,1-.5+τ*.3);tray.rotation.set(τ*.5,-.35,-τ*1.3);
 food.forEach((f,i)=>f.position.set([-.6,.2,.8][i]+τ*[-.3,.8,1.2][i],[.35,.55,.35][i]+τ*[1.3,1.8,.9][i],i==2?.2:0));
 F(jay,τ>.05?{eyes:'wide',brow:'worried',mouth:'o'}:{mouth:t>34.6?'grin':'smile',brow:t>34.6?'smug':'flat'});F(max,{eyes:'half',brow:'flat',mouth:'flat'});
 if(t>33.5&&t<34.6){rew((34.6-t)*9);sparks(0x39b8ff,V(X+x+1.5,1,1),-t,1.5,40);}
 if(t<35.2)C(V(X+2,6,21),V(X-1,2.8,.5),42);
 else if(t<38){max.armR.rotation.set(-1.3,0,-.5+Math.sin(t*5)*.15);F(max,{eyes:'half',brow:'smug',mouth:'smile',lx:-1});close(max,9,0,38);}
 else{jay.hips.rotation.x=0;jay.armL.rotation.set(-.5,0,1);jay.armR.rotation.set(-.5,0,-1);tray.visible=false;F(jay,{brow:'smug',mouth:'grin'});close(jay,8.5,.25,38);}}

/* ---------------- SCENE 3: the little sister ---------------- */
function s_steps(t){look('warm',V(5000,0,-3));const X=5000;at(nia,X-1,.2,-3.2,0);sit(nia);nia.armL.rotation.set(-.85,0,-.2);nia.armR.rotation.set(-.6,0,.15);nia.head.rotation.x=t<48?.3:-.08;idleHead(nia,t);
 watchFace(nia.watch,'ready',1);F(nia,{eyes:t>55.5&&t<57?'open':'open',ly:t<48?1:0,lx:t<48?.3:.6,mouth:'smile'});
 if(t>=47){const leave=seg(t,56.3,58);at(jay,X+3+leave*7,0,-.6+leave*3,leave>0?PI/2-.3:-PI/2+.45);if(leave>0){walk(jay,t*8);F(jay,{eyes:'happy',mouth:'grin'});jay.head.rotation.x=-.25+Math.sin(t*18)*.06;}else{idle(jay,t);F(jay,{brow:'smug',mouth:'smile'});if(t>52.4){jay.armL.rotation.z=1.2;jay.armR.rotation.z=-1.2;}}}
 const g=sparks;g(0xff6fc0,V(X-.2,1,-2.4),t*.25,1.3,10,.3);
 if(t<47.8)mv(seg(t,39,47.8),V(X-7,7,20),V(X+.5,4.2,7.5),V(X-1,2.8,-3),V(X-1,3,-3),42,38);
 else if(t<50.6)close(jay,9,.6,38);else if(t<52.5)close(nia,7,.35,36);else if(t<55.5)close(jay,8,.5,38);else if(t<56.3)close(nia,5.6,.15,34);
 else{const u=seg(t,56.3,57.8);wcu(nia,2.6,u,{p:V(X+3,6,8),t:V(X-.5,2.8,-2)});}}
const idleHead=(c,t)=>{c.head.rotation.z=Math.sin(t*.8)*.05;};

/* ---------------- SCENES 4-6: the street ---------------- */
const Y=x=>sl.Y(x)+.18,KZ=6,YC=sl.Y(11);
const gy=x=>x>11?YC+.06:Y(x);
/* story time τ (seconds): 0 Jay sets off, 3.4 ball drops, 11 the van is about to hit */
const curve=(t,pts)=>{if(t<=pts[0][0])return pts[0][1];for(let i=1;i<pts.length;i++){const[a,x]=pts[i-1],[b,y]=pts[i];if(t<=b)return lerp(x,y,(t-a)/(b-a));}return pts[pts.length-1][1];};
const jayX=τ=>curve(τ,[[-5,-7],[0,3],[3,9]]),niaX=τ=>curve(τ,[[-5,-10],[0,1],[3.4,3.6],[4,3.6],[9,14.4],[11,14.8]]);
const ballX=τ=>curve(τ,[[3.4,4.4],[5,9],[6.5,13],[8,15.6],[11,17.2]]);
function vanAt(z){show(van.g,XS+16,YC,z);van.g.rotation.y=-PI/2;van.roll(z);}
function ballAt(τ){let x,y,z=KZ;if(τ<3.4){x=niaX(τ)+.75;y=Y(niaX(τ))+2.2;z=KZ+1;}else{x=ballX(τ);const k=τ-3.4;y=gy(x)+.55+Math.abs(Math.sin(k*3.6+1.2))*2*Math.exp(-k*.42);z=KZ+1*Math.exp(-k*3);}show(red,XS+x,y,z);red.rotation.z=-x*1.8;}
function story(τ,anim=true){const jx=jayX(τ),nx=niaX(τ);ballAt(τ);vanAt(-1-(11-τ)*6);
 /* Nia */ if(τ<3.4){at(nia,XS+nx,Y(nx),KZ,PI/2-.25);if(anim)walk(nia,nx*2.2,.5);nia.armL.rotation.x=nia.armR.rotation.x=-1.2;F(nia,{mouth:'smile'});}
 else if(τ<4){at(nia,XS+nx,Y(nx),KZ,PI/2-.25);nia.armL.rotation.x=nia.armR.rotation.x=-1;nia.head.rotation.x=.35;F(nia,{eyes:'wide',brow:'worried',mouth:'o',ly:1});}
 else{at(nia,XS+nx,gy(nx),KZ,PI/2);if(τ<9){walk(nia,nx*2.6,1);nia.hips.rotation.x=.15;F(nia,{eyes:'open',brow:'worried',mouth:'open',open:.3});}else{const b=seg(τ,9,9.6);nia.hips.rotation.x=.6*b;nia.armR.rotation.x=-1.3*b;F(nia,{eyes:'open',ly:1,mouth:'smile'});if(τ>10.3){nia.hips.rotation.x=lerp(.6,0,seg(τ,10.3,10.8));nia.g.rotation.y=lerp(PI/2,-.6,seg(τ,10.3,10.8));F(nia,{eyes:'wide',brow:'worried',mouth:'o'});}}}
 /* bike + Jay */ const bx=τ<0?jx+1.8:Math.min(jx,9);show(rideB.g,XS+bx,Y(bx),KZ-(τ<0?1.4:0));rideB.g.rotation.set(0,0,-Math.atan(.11));rideB.roll(bx);
 if(τ<0){at(jay,XS+jx,Y(jx),KZ,PI/2);walk(jay,jx*1.7,.45);jay.armL.rotation.x=-1;F(jay,{mouth:'smile'});}
 else if(τ<8.6){at(jay,XS+jx-.55,Y(jx)+.9,KZ,PI/2);sit(jay);const p=τ<3?jx*2.5:0;jay.legL.rotation.x+=Math.sin(p)*.35;jay.legR.rotation.x-=Math.sin(p)*.35;jay.hips.rotation.x=.25;jay.armL.rotation.x=jay.armR.rotation.x=-1.25;F(jay,{mouth:'grin'});
  if(τ>6){const k=seg(τ,6,6.6);jay.head.rotation.y=1.15*k;jay.hips.rotation.y=.35*k;F(jay,{eyes:'wide',brow:'worried',mouth:'o',lx:.5});}}
 else{const u=seg(τ,8.6,11),x=lerp(8.5,13.3,u);at(jay,XS+x,lerp(Y(9)+.9,gy(13)+1.4,u)+Math.sin(PI*u)*1.1,KZ,PI/2);jay.hips.rotation.x=1.3*ease(u*2.2);jay.armL.rotation.x=jay.armR.rotation.x=-2.85*ease(u*2);jay.legL.rotation.x=.35;jay.legR.rotation.x=-.1;F(jay,{eyes:'wide',brow:'worried',mouth:'open'});}}
function s_walkHome(t){look('late',V(XS-4,0,4));const τ=t-63;story(τ);van.g.visible=false;const x=jayX(τ);
 if(t<63)C(V(XS+x+10,Y(x)+8,27),V(XS+x-2,Y(x)+2.5,5),42);else C(V(XS+x+12,Y(x)+6,23),V(XS+x-1.5,Y(x)+2.8,6),40);}
function s_drop(t){look('late',V(XS+4,0,4));const τ=curve(t,[[66,3],[67,3.4],[68.5,4]]);story(τ);van.g.visible=false;C(V(XS+10,6,19),V(XS+4,1.6,6),38);if(t<67.2)close(nia,10,-.8,40);}
function s_bounce(t){look('late',V(XS+9,0,4));const τ=curve(t,[[68.5,4],[70.5,5.6],[72,6.2]]);story(τ);van.g.visible=false;const x=ballX(τ);
 if(t<70.5)C(V(XS+x+6,gy(x)+3,17),V(XS+x-1,gy(x)+1.2,6),42);else C(V(XS+19,6,26),V(XS+8,1.5,5),46);}
function s_warning(t){look('late',V(XS+10,0,0));const τ=curve(t,[[72,6.2],[74,7.2],[76,7.6]]);story(τ);
 if(t>=73.3){F(jay,{eyes:'wide',brow:'worried',mouth:'open',open:1});jay.armR.rotation.set(-2,0,.5);}
 if(t<73.3)C(V(XS-3,9,20),V(XS+14,1.5,-8),50);else if(t<74){nia.g.visible=false;close(jay,6.5,-.35,40);}
 else if(t<74.7){const h=head(jay);F(jay,{eyes:'wide',brow:'worried',mouth:'o'});const a=jay.g.rotation.y+jay.head.rotation.y+jay.hips.rotation.y;C(h.clone().add(V(Math.sin(a)*7,.2,Math.cos(a)*7)),h.clone().add(V(0,-.3,0)),32);}
 else if(t<75.3){const bx=Math.min(jayX(τ),9);rideB.roll(t*9);nia.g.visible=false;C(V(XS+bx+6,Y(bx)+3.2,KZ+12),V(XS+bx+1,Y(bx)+1.8,KZ),38);}
 else C(V(XS+ballX(τ)+3,YC+1.2,13),V(XS+ballX(τ),YC+.9,6),40);}
function s_used(t){look('drama',V(XS+10,0,2));const τ=curve(t,[[76,7.6],[86.5,8.2],[88.5,8.6],[91,9.7],[95,10.6]]);story(τ,false);
 watchFace(jay.watch,t<79?'ready':'used',t<79?0:1);
 if(t<86.5||(t>=87.8&&t<88.5)){jay.head.rotation.y=t<81?.5:0;jay.head.rotation.x=t<81?.2:.3;jay.hips.rotation.y=0;raise(jay,-1.3);if(t>=84&&t<86.5){tap(jay,t*1.6);F(jay,{eyes:'wide',brow:'worried',mouth:'frown',ly:1});}else F(jay,{eyes:'wide',brow:'worried',mouth:'o',ly:1});}
 if(t<81)mv(seg(t,76,81),V(XS+19,6,18),V(XS+15,5,14),V(XS+8.5,2.8,6),V(XS+8.5,3,6),40);
 else if(t<84){wcu(jay,3.4-seg(t,81,84));hud('REWIND USED','#ff2030',.55);}
 else if(t<86.5){const n=Math.floor((t-84)/.6);wcu(jay,5.2);if((t-84)%.6<.2){flash('#ff2030',.35);}hud('✖ NOTHING','transparent',0);if(t<84.8)hud('','transparent',0);}
 else if(t<87.8){C(V(XS+19,YC+1.4,9),V(XS+16,YC+2.6,-9),48);vanAt(curve(t,[[86.5,-22],[87.8,-12]]));}
 else if(t<88.5){F(jay,{eyes:'wide',brow:'worried',mouth:'open',open:1});nia.g.visible=false;close(jay,6,-.35,38);}
 else if(t<91){F(jay,{eyes:'wide',brow:'angry',mouth:'open',open:1});const x=jay.g.position.x;C(V(x+2,6,20),V(x+1,2.4,4),44);}
 else mv(seg(t,91,95),V(XS+10,5,31),V(XS+12,4,25),V(XS+14,1.8,2),V(XS+14.5,2,3),46,40);}
/* Nia's hand is placed exactly on Jay's near wrist */
function grab(k){nia.g.rotation.y=-.75;nia.hips.rotation.x=0;jay.armR.rotation.set(-2.7,0,-.1);scene.updateMatrixWorld(true);
 const w=jay.armR.localToWorld(V(0,-1.3,0)),sh=nia.armR.localToWorld(V(0,0,0)),L=1.6*nia.scale;
 nia.armR.rotation.set(-Math.acos(clamp((sh.y-w.y)/L,-.9,1))*k,0,0);scene.updateMatrixWorld(true);
 const h=nia.armR.localToWorld(V(0,-1.6,0));nia.g.position.x+=(w.x-h.x)*k;nia.g.position.z+=(w.z-h.z)*k;
 nia.armL.rotation.set(-.3,0,.2);F(nia,{eyes:'open',brow:'angry',mouth:'smile'});scene.updateMatrixWorld(true);return w;}
function s_secret(t){look('drama',V(XS+13,0,3));const τ=curve(t,[[95,10.6],[97,10.92],[100.5,11]]);story(τ,false);watchFace(jay.watch,'used',1);const wr=grab(ease(seg(t,95,96.2)));watchFace(nia.watch,'ready',1);
 sparks(0xff5fc0,V(XS+14.6,gy(14)+1,6),t*.3,.9,12,.4);
 if(t<97)mv(seg(t,95,97),wr.clone().add(V(2,2,15)),wr.clone().add(V(.5,1,10)),wr,wr,36);
 else if(t<99.5){jay.g.visible=false;nia.armR.rotation.set(-.5,0,0);close(nia,7.5,.25,36);}
 else{raise(nia,-1.5);nia.armR.rotation.set(-1.4,0,.7*seg(t,99.5,100.2));wcu(nia,3);if(t>100.2)flash('#ff7ac8',seg(t,100.2,100.5)*.8);}}
function orbit(a,x,h=7,d=22){C(V(x+Math.sin(a)*d,h,4+Math.cos(a)*d),V(x,2.2,4),46);}
function s_freeze(t){look('drama',V(XS+13,0,3));story(11,false);watchFace(jay.watch,'used',1);grab(1);watchFace(nia.watch,'used',0);watchFace(nia.watch,'ready',1);
 sparks(0xff7acb,V(XS+14,1,4),0,6,90);hud('⏸ FROZEN','#c13c93',.6);orbit(lerp(-.55,.45,ease(seg(t,100.5,102.5))),XS+13.5,lerp(5,8,seg(t,100.5,102.5)),lerp(17,23,seg(t,100.5,102.5)));if(t<100.75)flash('#ffd0ee',1-seg(t,100.5,100.75));}
function s_rewind(t){look('drama',V(XS+8,0,3));const u=seg(t,102.5,108.5),τ=11-10*u;story(τ,true);watchFace(jay.watch,τ>7.5?'used':'ready',τ>7.5?0:1);
 if(τ>10.2)grab(1);const x=lerp(13.5,4,ease(u));rew(10*(1-u),'#e0409f');sparks(0xff7acb,V(XS+x,1,4),-t,6,90);orbit(lerp(.45,0,u),XS+x,lerp(8,7,u),lerp(23,26,u));}
/* the new ten seconds: Nia catches Jay at the kerb */
function s_safe(t){look('late',V(XS+8,0,4));const jx=curve(t,[[108.5,5],[109.6,9.6],[110.4,8.4]]),nx=curve(t,[[108.5,1.8],[109.6,7],[110.4,5.8]]);
 watchFace(nia.watch,'used',1);watchFace(jay.watch,'ready',1);show(rideB.g,XS+2.2,Y(2.2),KZ-1.6);rideB.g.rotation.set(0,0,-Math.atan(.11));
 at(jay,XS+jx,Y(jx),KZ,curve(t,[[108.5,PI/2],[109.4,PI/2],[110,0]]));at(nia,XS+nx,Y(nx),KZ,curve(t,[[108.5,PI/2],[109.6,PI/2],[110.4,0]]));
 if(t<110.4){walk(jay,t*9,.5);walk(nia,t*11,.7);}else{idle(jay,t);idle(nia,t,1);}
 const hold=seg(t,109.2,109.6);jay.armR.rotation.set(0,0,-.75*hold);nia.armL.rotation.set(0,0,.95*hold);nia.armR.rotation.x=-1.2;
 show(red,XS+nx-.7,Y(nx)+1.9,KZ+.9);vanAt(curve(t,[[108.5,-40],[112,44]]));
 F(jay,{eyes:'wide',brow:'worried',mouth:t<110.4?'o':'flat',lx:-.8});F(nia,{mouth:'smile',lx:.6});
 if(t>=113.8)F(jay,{eyes:'open',brow:'worried',mouth:'flat',lx:-.8});if(t>=116)F(nia,{eyes:'happy',mouth:'smile'});
 const mx=XS+(jx+nx)/2,y=Y((jx+nx)/2);
 if(t<111)C(V(mx+1,y+6,27),V(mx+1.5,y+2.5,4),46);else if(t<113)close(jay,9,-.35,38);else if(t<113.8)close(nia,7,.35,36);else if(t<116.2)close(jay,8,-.3,38);else mv(seg(t,116.2,117),V(mx,y+5,22),V(mx,y+4.6,19),V(mx,y+3,6),V(mx,y+3.2,6),40);}

/* ---------------- SCENE 7: the ending ---------------- */
function s_end(t){const x=curve(t,[[117,6],[135,-18]]),y=Y(x),gold=t>=128;look(gold?'golden':'sunset',V(XS+x+4,0,5));
 const turn=-PI/2;at(jay,XS+x,y,KZ-1.2,turn);at(nia,XS+x,Y(x),KZ+1.2,turn);walk(jay,x*2.2,.42);walk(nia,x*2.8,.5);
 jay.armR.rotation.set(0,0,0);watchFace(jay.watch,'ready',1);watchFace(nia.watch,'used',1);F(jay,{mouth:'smile'});F(nia,{mouth:'smile'});
 if(t<119){raise(jay,-1.3);jay.head.rotation.x=.3;F(jay,{ly:1,mouth:'flat'});if(t<117.9)C(V(XS+x-1,y+6,27),V(XS+x,y+2.5,6),40);else wcu(jay,4.2);}
 else if(t<124.2){if(t<123){jay.head.rotation.y=-.5;F(jay,{brow:'up',mouth:'smile',lx:-1});C(V(XS+x-17,y+5.5,KZ+7),V(XS+x,y+3,KZ),34);}else{nia.head.rotation.y=.35;F(nia,{eyes:'happy',mouth:'smile'});const h=head(nia);C(h.clone().add(V(-6,.3,3.2)),h.clone().add(V(0,-.4,0)),36);}}
 else if(!gold){jay.head.rotation.y=-.6;F(jay,{mouth:'smile',lx:-1,brow:'up'});mv(seg(t,124.2,128),V(XS+x-15,y+5,KZ+10),V(XS+x-11,y+4.4,KZ+8),V(XS+x,y+2.8,KZ),V(XS+x,y+3.1,KZ),36);}
 else{const u=ease(seg(t,128,133));const nx=x;nia.armL.rotation.set(0,0,0);C(V(XS+nx+lerp(13,26,u),Y(nx)+lerp(7,17,u),KZ+1),V(XS+nx-lerp(1,4,u),Y(nx)+lerp(1.5,0,u),KZ),44);}
 $('fade').style.opacity=seg(t,132.6,133.2);if(t>=133){$('card').style.opacity=seg(t,133,133.5);}}

const SHOTS=[[0,s_aerial],[3,s_push],[5.6,s_people],[8,s_coffee],[10.2,s_cyclist],[12.2,s_dog],[14.2,s_show],[17,s_banana],[24,s_hoop],[31.5,s_tray],[39,s_steps],[58,s_walkHome],[66,s_drop],[68.5,s_bounce],[72,s_warning],[76,s_used],[95,s_secret],[100.5,s_freeze],[102.5,s_rewind],[108.5,s_safe],[117,s_end]];
const words=await (await fetch('/out/words.json')).json().catch(()=>[]);
$('card').textContent='Who would YOU save\nyour rewind for?';
const chunks=[];for(const w of words){const c=chunks.at(-1);if(c&&c[3]===w[3]&&w[0]-c[1]<.3&&c.n<3&&(c[2]+' '+w[2]).length<=16){c[1]=w[1];c[2]+=' '+w[2];c.n++}else{const x=[...w];x.n=1;chunks.push(x)}}
const JOINTS=['hips','head','armL','armR','legL','legR'];
const shotAt=t=>{let i=SHOTS.length-1;while(i>0&&t<SHOTS[i][0])i--;return i;};
function pose(t){CAST.forEach(c=>{reset(c);c.g.visible=false;c.expr={}});PROPS.forEach(p=>p.visible=false);dust.forEach(d=>d.visible=false);
 $('hud').textContent='';$('tint').style.opacity=0;$('fade').style.opacity=0;$('card').style.opacity=0;
 SHOTS[shotAt(t)][1](t);}
window.renderFrame=t=>{
 /* ease joints over the last 0.16s so poses flow instead of snapping */
 const past=[];for(const d of[.16,.08])if(t-d>=0&&shotAt(t-d)===shotAt(t)){pose(t-d);past.push(CAST.map(c=>JOINTS.map(j=>[c[j].rotation.x,c[j].rotation.y,c[j].rotation.z])));}
 pose(t);
 CAST.forEach((c,n)=>{JOINTS.forEach((j,k)=>{const r=c[j].rotation;['x','y','z'].forEach((ax,q)=>r[ax]=(r[ax]+past.reduce((s,p)=>s+p[n][k][q],0))/(past.length+1))});flex(c)});
 const w=words.find(w=>t>=w[0]&&t<w[1]),cap=chunks.find(c=>t>=c[0]&&t<c[1]);$('cap').textContent=cap&&t<133?cap[2]:'';
 for(const c of CAST){let e=c.expr;const frozen=t>=100.5&&t<102.5;if(w&&w[3]===c.name&&!frozen)e={...e,mouth:'open',open:.2+.8*Math.abs(Math.sin(t*17))};c.face(e);}
 /* whip blur on fast comedy cuts */
 const whip=[19.3,23.2,24,25.9,31.5,35.2,38].some(c=>Math.abs(t-c)<.07);R.domElement.style.filter=whip?'blur(14px)':'';
 comp.render();};
window.ready=true;
