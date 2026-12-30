import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {THREE};
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const lerp=(a,b,u)=>a+(b-a)*u;
export const ease=u=>{u=clamp(u);return u*u*(3-2*u)};
export const seg=(t,a,b)=>clamp((t-a)/(b-a));
const mats={},geos={};
export const M=(c,glow=0)=>mats[c+'_'+glow]??=new THREE.MeshStandardMaterial({color:c,roughness:.75,emissive:glow?c:0,emissiveIntensity:glow});
export function mesh(geo,mat,p,x=0,y=0,z=0){const m=new THREE.Mesh(geo,typeof mat==='number'?M(mat):mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m;}
export function box(w,h,d,c,p,x,y,z,r=.06){const k=[w,h,d,r].join();const rr=Math.min(r,w/2.1,h/2.1,d/2.1);geos[k]??=rr>.012?new RoundedBoxGeometry(w,h,d,2,rr):new THREE.BoxGeometry(w,h,d);return mesh(geos[k],c,p,x,y,z);}
export const cyl=(a,b,h,c,p,x,y,z,n=20)=>mesh(new THREE.CylinderGeometry(a,b,h,n),c,p,x,y,z);
export const ball=(r,c,p,x,y,z)=>mesh(new THREE.SphereGeometry(r,20,14),c,p,x,y,z);
export const grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g;};
export function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw&&draw(g);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return {c,g,t};}
export function sign(text,w,h,bg,fg,p,x,y,z){const {t}=canvasTex(1024,Math.round(1024*h/w),g=>{const H=g.canvas.height;g.fillStyle=bg;g.fillRect(0,0,1024,H);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';let s=H*.66;do{g.font=`800 ${s}px M`;s-=2}while(g.measureText(text).width>940);g.fillText(text,512,H/2)});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,y,z);p.add(m);return m;}

/* ---------- blocky people ---------- */
function drawFace(g,e){g.clearRect(0,0,256,256);const ink='#1a1210';g.strokeStyle=g.fillStyle=ink;g.lineCap='round';
 const lx=e.lx||0,ly=e.ly||0;
 for(const s of[-1,1]){const x=128+s*48,y=112;
  if(e.eyes==='closed'||e.eyes==='happy'){g.lineWidth=9;g.beginPath();if(e.eyes==='happy')g.arc(x,y+8,18,Math.PI*1.15,Math.PI*1.85);else{g.moveTo(x-17,y);g.lineTo(x+17,y)}g.stroke();}
  else{const wide=e.eyes==='wide';g.fillStyle='#fff';g.beginPath();g.ellipse(x,y,wide?27:22,wide?30:e.eyes==='half'?13:23,0,0,7);g.fill();g.lineWidth=4;g.stroke();
   g.fillStyle=ink;g.beginPath();g.ellipse(x+lx*9,y+ly*8,wide?10:13,e.eyes==='half'?9:wide?11:16,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+lx*9+4,y+ly*8-5,4,0,7);g.fill();}
  const b={flat:[0,0],up:[-13,-13],angry:[-8,12],worried:[12,-9],smug:s>0?[-14,-14]:[4,4]}[e.brow||'flat'];
  g.strokeStyle=ink;g.lineWidth=11;g.beginPath();g.moveTo(x+s*24,72+b[0]);g.lineTo(x-s*22,72+b[1]);g.stroke();}
 g.lineWidth=9;g.fillStyle='#571821';const m=e.mouth||'smile';g.beginPath();
 if(m==='smile'){g.arc(128,155,32,.2*Math.PI,.8*Math.PI);g.stroke();}
 else if(m==='flat'){g.moveTo(106,183);g.lineTo(150,183);g.stroke();}
 else if(m==='frown'){g.arc(128,206,30,1.2*Math.PI,1.8*Math.PI);g.stroke();}
 else if(m==='grin'){g.moveTo(86,165);g.quadraticCurveTo(128,230,170,165);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(100,168,56,11);}
 else{const o=m==='o'?1:(e.open??1);g.ellipse(128,184,m==='o'?17:24,5+22*o,0,0,7);g.fill();g.stroke();}}
export function watchFace(w,mode,p){const {g,t}=w,key=mode+Math.round(p*100);if(w.key===key)return;w.key=key;const col=mode==='used'?'#ff3344':w.color;
 g.fillStyle='#08101e';g.fillRect(0,0,256,256);g.lineWidth=22;g.strokeStyle='#26324a';g.beginPath();g.arc(128,128,108,0,7);g.stroke();
 g.strokeStyle=col;g.beginPath();g.arc(128,128,108,-Math.PI/2,-Math.PI/2+Math.PI*2*(mode==='used'?1:p));g.stroke();g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';
 if(mode==='used'){g.font='800 40px M';g.fillText('REWIND',128,106);g.font='800 54px M';g.fillText('USED',128,158);}else{g.font='800 96px M';g.fillText(String(Math.ceil(p*10)),128,122);g.font='800 26px M';g.fillText('SEC',128,184);}
 t.needsUpdate=true;}
export function person(scene,o){const g=grp(scene),hips=grp(g,0,2,0),body=grp(hips,0,-2,0),c={g,hips,body,name:o.name,scale:o.scale||1};g.scale.setScalar(c.scale);
 for(const s of[-1,1]){const leg=grp(body,s*.5,2,0);box(.98,1.06,.98,o.pants,leg,0,-.45,0,.3);const knee=grp(leg,0,-.9,0);box(.94,1,.94,o.pants,knee,0,-.4,0,.3);box(1,.38,1.16,o.shoes??0x222228,knee,0,-.92,.08,.16);c[s<0?'legR':'legL']=leg;c[s<0?'kneeR':'kneeL']=knee;
  const arm=grp(body,s*1.52,3.8,0);box(.96,1.1,.98,o.top,arm,0,-.32,0,.34);const el=grp(arm,0,-.75,0);box(.9,.75,.92,o.top,el,0,-.26,0,.3);box(.86,.55,.86,o.skin,el,0,-.87,0,.24);box(.96,.14,.98,o.trim??o.top,el,0,-.58,0,.06);c[s<0?'armR':'armL']=arm;c[s<0?'elR':'elL']=el;}
 box(2,2,1.05,o.top,body,0,3,0,.14);if(o.hood){box(1.5,.55,.5,o.top,body,0,3.9,-.62,.22);for(const s of[-1,1])box(.07,.7,.05,0xffffff,body,s*.25,3.55,.55);box(1.3,.5,.08,o.trim,body,0,2.45,.53);}
 if(o.zip){box(.55,1.9,.05,0xf2f2f2,body,0,3,.53);}
 const head=c.head=grp(body,0,4.66,0);const R=.74;mesh(new RoundedBoxGeometry(1.48,1.36,1.4,4,.46),o.skin,head,0,0,0);
 const f=canvasTex(256,256),fm=new THREE.MeshBasicMaterial({map:f.t,transparent:true,depthWrite:false,toneMapped:false});
 const fp=new THREE.Mesh(new THREE.PlaneGeometry(1.34,1.34),fm);fp.position.set(0,-.04,.706);head.add(fp);let last='';
 c.face=e=>{const k=JSON.stringify(e);if(k===last)return;last=k;drawFace(f.g,e);f.t.needsUpdate=true};c.face({});
 const h=o.hair;box(1.6,.5,1.55,h,head,0,.66,-.03,.24);box(1.58,1.05,.45,h,head,0,.2,-.62,.2);for(const s of[-1,1])box(.2,.8,1,h,head,s*.73,.3,-.2,.09);
 if(o.style==='messy'){for(let i=0;i<9;i++){const a=i*2.4;const b=box(.5,.4,.55,h,head,Math.sin(a)*.5,.9+(i%3)*.07,Math.cos(a)*.4-.05,.13);b.rotation.set(Math.sin(i)*.45,a,Math.cos(i*2)*.45);}box(.8,.25,.3,h,head,.2,.63,.66,.1).rotation.z=-.22;}
 if(o.style==='messy'||o.style==='short')for(let i=0;i<26;i++){const a=i*2.4,r=.2+(i%5)*.14,x=Math.sin(a)*r,z=Math.cos(a)*r-.15;const k=cyl(0,.19,.62,h,head,x,.95-r*.25,z,7);k.rotation.set(z*.9+(z>.2?.5:0),0,-x*1.1);}
 if(o.style==='pony'){box(.9,.22,.2,h,head,-.2,.6,.68,.1);ball(.3,o.top,head,0,.55,-.8).scale.set(1,1,.6);const tail=c.tail=grp(head,0,.5,-.95);box(.52,1.5,.45,h,tail,0,-.65,-.12,.22).rotation.x=.18;}
 if(o.style==='bun')ball(.45,h,head,0,1.05,-.25);
 if(o.style==='short'){box(1.45,.28,.3,h,head,0,.62,.62,.12);}
 if(o.watch){const w=grp(c.elL,0,-.55,0);box(1.06,.3,1.08,0x1b1d28,w,0,0,0,.05);box(1.09,.07,1.11,M(o.watch,1.6),w,0,.19,0,.02);
  const s=canvasTex(256,256);s.color='#'+new THREE.Color(o.watch).getHexString();const face=new THREE.Mesh(new THREE.CircleGeometry(.4,32),new THREE.MeshBasicMaterial({map:s.t,toneMapped:false}));face.position.set(0,0,.6);w.add(face);
  cyl(.45,.45,.1,M(o.watch,1.2),w,0,0,.54).rotation.x=Math.PI/2;c.watch={...s,obj:face,group:w};watchFace(c.watch,'ready',1);}
 return c;}
export function reset(c){c.g.visible=true;c.g.rotation.set(0,0,0);c.g.scale.setScalar(c.scale);c.hips.rotation.set(0,0,0);c.hips.position.set(0,2,0);c.head.rotation.set(0,0,0);
 for(const l of[c.legL,c.legR])l.rotation.set(0,0,0);c.armL.rotation.set(0,0,.06);c.armR.rotation.set(0,0,-.06);if(c.tail)c.tail.rotation.set(0,0,0);}
export function flex(c){for(const s of['L','R']){c['knee'+s].rotation.x=Math.min(1.5,Math.abs(c['leg'+s].rotation.x)*.9);c['el'+s].rotation.x=-Math.min(.4,.14+Math.abs(c['arm'+s].rotation.x)*.14);}}
export const at=(c,x,y,z,ry=0)=>{c.g.visible=true;c.g.position.set(x,y,z);c.g.rotation.y=ry;return c;};
export function walk(c,ph,amp=.6){const s=Math.sin(ph);c.legL.rotation.x=s*amp;c.legR.rotation.x=-s*amp;c.armL.rotation.x=-s*amp*.9;c.armR.rotation.x=s*amp*.9;c.hips.position.y=2+Math.abs(s)*.12*amp;if(c.tail)c.tail.rotation.x=.25+Math.abs(s)*.4*amp;}
export const sit=c=>{c.legL.rotation.x=c.legR.rotation.x=-1.5;};
export const idle=(c,t,ph=0)=>{c.hips.position.y=2+Math.sin(t*2.2+ph)*.03;c.head.rotation.z=Math.sin(t*.9+ph)*.04;};
