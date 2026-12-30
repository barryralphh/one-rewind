import {THREE,M,mesh,box,cyl,ball,grp,sign,canvasTex} from './lib.js';
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
export function house(p,x,z,ry,wall,roof,label,y=0){const g=grp(p,x,y,z);g.rotation.y=ry;
 box(10,9,7,wall,g,0,4.5,0,.15);box(10.8,.6,7.8,roof,g,0,9.2,0,.1);box(10.2,6,7.2,0xd8d2c8,g,0,-2.9,0);
 for(let i=1;i<9;i++)box(10.04,.05,7.04,0x000000+((wall&0xfefefe)>>1)+0x606060,g,0,i,0,.0);
 const win=(wx,wy)=>{box(2.1,2.3,.2,0xffffff,g,wx,wy,3.55);box(1.8,2,.1,M(0x22345c,.25),g,wx,wy,3.66,.02);box(.1,2,.08,0xffffff,g,wx,wy,3.72);box(1.8,.1,.08,0xffffff,g,wx,wy,3.72);};
 for(const wx of[-3.2,0,3.2])win(wx,6.6);win(-3.2,2.4);win(3.2,2.4);
 box(2.2,3.8,.25,label?0x20232b:0xc5352c,g,0,1.9,3.55);box(3.6,.35,1.8,0xffffff,g,0,4.2,4.1);ball(.14,0xffd34d,g,.7,1.9,3.72);
 for(let i=0;i<2;i++)box(3.4-i*.5,.25,1.6-i*.6,0xefe9df,g,0,.12+i*.25,4.3-i*.3);
 if(label)sign(label,8.4,1.2,'#ef4f93','#fff',g,0,4.85,5.05);
 for(const s of[-1,1])for(let i=0;i<4;i++){const bx=s*(2.3+i*.75);ball(.55,0x35a43a,g,bx,.35,4.1);ball(.13,[0xffd23f,0xff6fa8,0xffffff][i%3],g,bx,.82,4.35);}
 return g;}
export function tree(p,x,z,y=0){const g=grp(p,x,y,z);cyl(.4,.55,4,0x7a4b2a,g,0,2,0,8);ball(2,0x3fa845,g,0,5,0);ball(1.4,0x55bd4f,g,1.1,6,.3);}
export function lamp(p,x,z,y=0){const g=grp(p,x,y,z);cyl(.14,.2,8,0x1d2027,g,0,4,0,8);box(.7,.8,.7,M(0xffe6a3,.8),g,0,8.2,0);box(.9,.2,.9,0x1d2027,g,0,8.7,0);}
export function light(p,x,z,y=0,ry=0){const g=grp(p,x,y,z);g.rotation.y=ry;cyl(.18,.22,7,0x2a2d35,g,0,3.5,0,8);box(.9,2.4,.8,0x22252c,g,0,8,0,.15);
 const L=[0xff3b30,0xffc400,0x32d158].map((c,i)=>ball(.26,M(c,i==2?1.6:.08),g,0,8.7-i*.7,.42));return L;}
export function wheel(p,x,y,z,r=.9){const w=grp(p,x,y,z);const s=grp(w);cyl(r,r,.55,0x15161b,s,0,0,0,24).rotation.x=Math.PI/2;cyl(r*.55,r*.55,.6,0xd9dde4,s,0,0,0,16).rotation.x=Math.PI/2;
 box(r,.14,.64,0x555b66,s,0,0,0,.02);box(.14,r,.64,0x555b66,s,0,0,0,.02);return s;}
export function vehicle(p,{body,len,h,text,bus}){const g=grp(p);const W=[];box(len,h,4,body,g,len*0,.9+h/2,0,.45);
 const n=bus?5:1;for(let i=0;i<n;i++){const x=bus?-len/2+2+i*2.3:len/2-1.4;for(const s of[-1,1])box(1.7,1.4,.1,M(0x23304f,.2),g,x,.9+h-1.2,s*2.02,.04);}
 box(.12,1.6,3.3,M(0x8fd0f0,.15),g,len/2+.02,.9+h-1.25,0,.04);for(const s of[-1,1]){box(.15,.45,.7,M(0xfff3b0,1.5),g,len/2+.04,1.6,s*1.3);box(.15,.4,.6,M(0xff3030,.9),g,-len/2-.04,1.6,s*1.3);}
 box(.5,.45,4.2,0x2a2d35,g,len/2,1.05,0,.1);
 if(text)for(const s of[-1,1]){const t=sign(text,len*.55,1.1,bus?'#ffc21c':'#ffffff',bus?'#111':'#d8362f',g,bus?0:-1.2,bus?2:2.9,s*2.07);if(s<0)t.rotation.y=Math.PI;}
 for(const x of[-len/2+1.6,len/2-1.6])for(const z of[-1.9,1.9])W.push(wheel(g,x,.9,z));
 return {g,roll:d=>W.forEach(w=>w.rotation.z=-d/.9)};}
export function bike(p,col=0x1d6fe0){const g=grp(p);const W=[];for(const x of[-1.5,1.5]){const w=grp(g,x,1,0);const s=grp(w);mesh(new THREE.TorusGeometry(.95,.14,10,32),0x15161b,s);for(let i=0;i<4;i++)box(1.85,.05,.05,0xd0d5de,s,0,0,0,0).rotation.z=i*Math.PI/4;W.push(s);}
 const bar=(x1,y1,x2,y2)=>{const b=box(Math.hypot(x2-x1,y2-y1),.18,.18,col,g,(x1+x2)/2,(y1+y2)/2,0,.04);b.rotation.z=Math.atan2(y2-y1,x2-x1);};
 bar(-1.5,1,0,1);bar(0,1,-.6,2.1);bar(-1.5,1,-.6,2.1);bar(-.6,2.1,1,2.2);bar(0,1,1,2.2);bar(1.5,1,.95,2.6);box(.9,.2,.5,0x15161b,g,-.6,2.3,0);box(.2,.2,1.6,0x15161b,g,.95,2.7,0);
 return {g,roll:d=>W.forEach(w=>w.rotation.z=-d/.95)};}
export function dog(p){const g=grp(p);box(1.7,.9,.8,0xc98a45,g,0,1,0,.25);const head=grp(g,1,1.7,0);box(.85,.8,.8,0xc98a45,head,0,0,0,.25);box(.45,.35,.5,0xf0d9b5,head,.5,-.15,0,.1);ball(.1,0x111111,head,.76,-.05,0);
 for(const s of[-1,1]){ball(.08,0x111111,head,.43,.15,s*.22);box(.2,.55,.3,0x7a4b24,head,-.15,.35,s*.38,.08);}for(const x of[-.55,.55])for(const z of[-.25,.25])box(.25,.75,.25,0xc98a45,g,x,.38,z,.08);
 const tail=grp(g,-.85,1.3,0);box(.18,.75,.18,0x7a4b24,tail,0,.3,0,.07);tail.rotation.z=.6;return {g,tail};}
export function cup(p){const g=grp(p);cyl(.3,.24,.75,0xffffff,g,0,0,0);cyl(.31,.29,.28,0x8a4b25,g,0,0,0);cyl(.33,.33,.1,0x2a2d35,g,0,.42,0);return g;}

function ground(p,w,d,c,x=0,y=-.5,z=0){const m=box(w,1,d,c,p,x,y,z,0);m.castShadow=false;const tx=canvasTex(128,128,g=>{g.fillStyle='#fff';g.fillRect(0,0,128,128);for(let i=0;i<900;i++){const v=170+(i*53)%80;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect((i*37)%128,(i*91+i*i*7)%128,2,3)}}).t;tx.wrapS=tx.wrapT=1000;tx.repeat.set(w/4,d/4);m.material=m.material.clone();m.material.map=tx;return m;}
export function town(scene){const s=grp(scene);ground(s,220,160,0x55b947,0,-.55,0);ground(s,220,12,0x3c3f49,0,-.45,0);
 for(let x=-60;x<=60;x+=6)box(2.8,.04,.35,0xffd23f,s,x,.08,0,0);
 for(const z of[-8.5,8.5]){ground(s,220,5,0xe6e1d6,0,-.35,z);for(let x=-60;x<60;x+=3)box(.06,.02,5,0xbdb8ae,s,x,.16,z,0);}
 for(let i=0;i<7;i++)box(1.1,.04,11,0xffffff,s,14+i*1.9,.09,0,0);
 const cols=[0xfaf7f0,0xf4b8c4,0xbfe0c8,0xfaf7f0,0xbcd4f2,0xffe3a6,0xf4b8c4],roofs=[0x2c2f38,0xb6413a,0x2c2f38,0x3b5b8c];
 for(let i=-4;i<=4;i++){house(s,i*13,-18,0,cols[(i+7)%7],roofs[(i+4)%4]);tree(s,i*13+6.5,-19);}
 for(let i=-4;i<=4;i++)house(s,i*14,-38,0,cols[(i+9)%7],roofs[(i+5)%4]);
 const shop=(x,name,c)=>{const g=grp(s,x,0,24);box(12,7,7,c,g,0,3.5,0,.15);box(12.6,.6,7.6,0x2c2f38,g,0,7.2,0);const t=sign(name,10,1.4,'#c5352c','#fff',g,0,5.6,-3.56);t.rotation.y=Math.PI;box(9,3.2,.15,M(0x9fd8f5,.25),g,0,2,-3.55);
  for(let i=0;i<10;i++)box(1.1,.2,1.5,i%2?0xffffff:0xe8453c,g,-5+i*1.1,4.2,-4.1,0).rotation.x=-.3;};
 shop(-30,'BAKERY',0xfff0c9);shop(-15,'TOY SHOP',0xc9e6ff);shop(28,'BOOKS',0xd9f2d0);shop(42,'PIZZA',0xffd7c2);
 for(let x=-52;x<=52;x+=13)lamp(s,x+3,-7);
 const lights=[...light(s,12.6,-7,0,0),...light(s,28,7,0,-Math.PI/2)];
 const bus=vehicle(s,{body:0xffc21c,len:13,h:4,text:'SCHOOL BUS',bus:true});
 return {s,bus,lights};}

export function slope(scene,x0){const s=grp(scene,x0,0,0);const K=.11,Y=x=>-K*Math.min(x,11),A=Math.atan(K);
 const slab=(z,d,c,lift,from=-70,to=11)=>{const L=(to-from)/Math.cos(A);const m=box(L,1,d,c,s,(from+to)/2,Y((from+to)/2)+lift-.5,z,0);m.rotation.z=-A;m.castShadow=false;return m;};
 slab(0,8,0x3c3f49,0);slab(6,4,0xe6e1d6,.18);slab(-6,4,0xe6e1d6,.18);slab(33,50,0x55b947,0);slab(-33,50,0x55b947,0);
 for(let x=-60;x<8;x+=5)box(2.4,.04,.3,0xffd23f,s,x,Y(x)+.06,0,0).rotation.z=-A;
 const Yc=Y(11);ground(s,10,160,0x3c3f49,16,Yc-.5,0);for(let z=-40;z<=40;z+=5)if(Math.abs(z)>5)box(.3,.04,2.4,0xffd23f,s,16,Yc+.04,z,0);
 for(let i=0;i<5;i++)box(.9,.04,.7,0xffffff,s,12+i*2,Yc+.05,6,0);
 ground(s,5,160,0xe6e1d6,23.5,Yc-.3,0);ground(s,60,160,0x55b947,56,Yc-.55,0);
 const cols=[0xfaf7f0,0xf4b8c4,0xbcd4f2,0xffe3a6,0xbfe0c8];
 for(let i=0;i<5;i++){const x=-48+i*12.5;house(s,x,-16,0,cols[i%5],0x2c2f38,null,Y(x+5));tree(s,x+6.2,-17,Y(x+6));}
 for(let i=0;i<4;i++){const x=-52+i*13;house(s,x,27,Math.PI,cols[(i+2)%5],0xb6413a,null,Y(x+5));}
 for(const z of[-30,-16,18,32])house(s,32,z,-Math.PI/2,cols[Math.abs(z)%5],0x3b5b8c,null,Yc);
 for(let x=-40;x<8;x+=14)lamp(s,x,-8.4,Y(x));
 light(s,10.2,-8,Y(10),-Math.PI/2);light(s,22,8,Yc,-Math.PI/2);
 return {s,Y};}

function room(s,w,d,floorA,floorB,wall){for(let i=0;i<w/3;i++)for(let k=0;k<d/3;k++)ground(s,3,3,(i+k)%2?floorA:floorB,-w/2+1.5+i*3,-.5,-d/2+1.5+k*3);
 box(w,16,1,wall,s,0,8,-d/2,0);for(const x of[-w/2,w/2])box(1,16,d,wall,s,x,8,0,0);box(w,1.2,.2,0x2f62b8,s,0,9,-d/2+.6,0);}
export function corridor(scene,x0){const s=grp(scene,x0,0,0);room(s,60,18,0xf0ead8,0xd9d2bd,0xfff4dc);
 for(let x=-28;x<=28;x+=1.6){const c=Math.floor((x+28)/8)%2?0x3f8fe0:0xf0a02c;box(1.5,6.4,1.1,c,s,x,3.2,-7.9,.08);box(.8,.1,.05,0x1c2430,s,x,5.4,-7.33,0);box(.8,.1,.05,0x1c2430,s,x,5,-7.33,0);box(.14,.5,.14,0xdde3ea,s,x+.4,3.2,-7.3);}
 sign('GO ROCKETS!',9,1.6,'#c5352c','#fff',s,-6,8,-8.4);sign('CLASS 9B',5,1.2,'#1f2c4d','#fff',s,7,8,-8.4);
 return s;}
export function court(scene,x0){const s=grp(scene,x0,0,0);ground(s,70,50,0xd98c45,0,-.5,0);for(const z of[-10,8])box(44,.04,.25,0xffffff,s,0,.04,z,0);const r=mesh(new THREE.TorusGeometry(5,.14,6,48),0xffffff,s,0,.05,0);r.rotation.x=Math.PI/2;
 box(70,14,1,0xbfd4ee,s,0,7,-16,0);for(let i=0;i<6;i++)box(70,.8,2,i%2?0x2f62b8:0xc5352c,s,0,.6+i*1.1,-14.6+i*-.2,0);
 cyl(.35,.35,11,0x444a55,s,11,5.5,-3);box(.4,4,6,0xffffff,s,10.4,11.3,-3);box(.45,1.6,2.2,0xe2462f,s,10.35,10.8,-3,0);box(.42,1.2,1.8,0xffffff,s,10.3,10.8,-3,0);
 const rim=mesh(new THREE.TorusGeometry(1,.12,8,32),0xff5a1f,s,9,9.8,-3);rim.rotation.x=Math.PI/2;
 for(let i=0;i<10;i++){const a=i/10*6.283;const n=box(.05,1.6,.05,0xffffff,s,9+Math.cos(a)*.8,9,-3+Math.sin(a)*.8,0);}
 return s;}
export function cafeteria(scene,x0){const s=grp(scene,x0,0,0);room(s,48,30,0xf4f4f4,0xd8403a,0xfff0d0);box(16,3.4,2,0xc5352c,s,-8,1.7,-13,.2);box(16.6,.3,2.4,0xf1f1f1,s,-8,3.5,-13);
 sign('LUNCH',8,1.8,'#1d1f27','#ffd83d',s,-8,8,-14.4);for(let i=0;i<6;i++){box(1.6,.5,1.2,[0xffa53a,0x6fbf4a,0xe2462f][i%3],s,-14+i*2.4,3.9,-13,.2);}
 for(const[x,z]of[[-12,-5],[10,-6],[14,3],[-15,5]]){box(7,.35,3.6,0x3f8fe0,s,x,2.6,z,.1);box(.5,2.5,.5,0x555b66,s,x,1.3,z);for(const d of[-2.8,2.8])box(7,.3,1.1,0x2f62b8,s,x,1.5,z+d);}
 return s;}
export function steps(scene,x0){const s=grp(scene,x0,0,0);ground(s,90,60,0x55b947,0,-.55,0);ground(s,14,40,0xe6e1d6,0,-.45,10);
 for(let i=0;i<5;i++)box(16-i*.3,.7,7-i*1.3,i%2?0xe9e2d3:0xd8d0bf,s,0,.35+i*.7,-5-i*.65,.08);
 box(34,18,4,0xd9694c,s,0,9,-12,.2);box(35,.8,5,0xffffff,s,0,18.2,-12);box(6,8,.3,0x2b3448,s,0,7.4,-9.9);for(const x of[-5,5])cyl(.6,.6,9,0xffffff,s,x,7.9,-8.6);box(12,1,2.6,0xffffff,s,0,12.8,-8.9);
 sign('MAPLE HILL SCHOOL',15,1.8,'#1f2c4d','#fff',s,0,14.6,-9.9);for(const x of[-13,-8.5,8.5,13])for(const y of[5,11]){box(3,3.4,.2,0xffffff,s,x,y,-9.95);box(2.6,3,.1,M(0x35508a,.3),s,x,y,-9.82,.02);}
 for(const x of[-12,12])tree(s,x,-4);for(const x of[-9.5,9.5])for(let i=0;i<3;i++)ball(.9,0x35a43a,s,x+i*(x>0?1.2:-1.2),.6,-6);
 return s;}
