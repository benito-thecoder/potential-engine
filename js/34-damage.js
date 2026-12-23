// hidden vehicle damage, kept separately for every vehicle: hits -> smoke -> flat tyres one by one -> black smoke -> explosion.
// Nothing about it is shown on screen (no bar, no counter), the player only sees and feels it.
(()=>{
let D=0,flat=0,dead=0,cd=0,shake=0,pull=1,rep=0,wasView=0,acc=0,fl=null,fx0=0;const base={max:0,turn:0},last={max:-1,turn:-1},deb=[];
const wheels=()=>{if(window.ride)return[];const v=FLEET.find(f=>f.id==using)||FLEET[0];if(v.car||v.id=='erick'){const g=cars[v.id];return g?carWheels.filter(w=>w.parent===g):[]}return[fW,rL,rR]};
const nW=()=>Math.max(1,wheels().length);
const setFlat=(w,on)=>{const u=w.userData;if(u.y0==null){u.y0=w.position.y;u.r=w.children[0].geometry.parameters.radiusTop}w.scale.y=on?.68:1;w.position.y=u.y0-(on?.3*u.r:0)};
const flatFor=d=>d<55?0:Math.min(nW(),1+Math.floor((d-55)/15));
function puncture(n){const first=!flat;flat=n;wheels().forEach((w,i)=>setFlat(w,i<flat));if(first)pull=Math.random()<.5?-1:1;
 say(flat>=nW()?'All tyres are gone!':flat==1?'Puncture!':'Another tyre blew out');beep(2600,.16,'sawtooth',.03);beep(1500,.32,'sawtooth',.03);beep(95,.18,'square',.08)}
function fixAll(){D=0;flat=0;pull=1;wheels().forEach(w=>setFlat(w,false))}
// each vehicle keeps its own damage: changing vehicle swaps the stored state
const SAVE=new Map(),TOUGH={suv:.7,truck:.45,bus:.45,bike:1.2,cycle:1.2};let key=using;
const vehicle=()=>window.ride?ride.g.uuid:using;
function sync(){const k=vehicle();if(k===key)return;SAVE.set(key,{D,flat,pull});key=k;({D,flat,pull}=SAVE.get(k)||{D:0,flat:0,pull:1});
 wheels().forEach((w,i)=>setFlat(w,i<flat));last.max=last.turn=-1;rep=0}
const apply1=apply;apply=()=>{apply1();last.max=last.turn=-1};
// only real crashes count: scraping past something (the vehicle keeps rolling) is much softer than a head-on stop
function hurt(h,speed){if(dead||cd>0||man.on||window.fly)return;
 const hit=Math.abs(car.v)<speed*.5?speed:speed*.35;if(hit<10)return;
 const w={wall:1,cop:1.2,cow:.25,ped:.1}[h.type]||0;if(!w)return;cd=1.2;const b=D;D+=(hit-9)*.6*w*(TOUGH[window.ride?ride.type:using]||1);
 if(D>=100)return boom();if(b<40&&D>=40)beep(150,.22,'triangle',.07);const f=flatFor(D);if(f>flat)puncture(f)}
const touch0=touch;touch=function(h,speed){touch0(h,speed);hurt(h,speed)};
// ---- explosion
const dm=new THREE.MeshStandardMaterial({color:'#222',roughness:.8}),dg=new THREE.BoxGeometry(.45,.25,.55);
function charr(on){rick.traverse(m=>{if(!m.isMesh)return;[].concat(m.material).forEach(t=>{if(!t||!t.color)return;if(on){if(t.userData.c0==null){t.userData.c0=t.color.getHex();t.color.multiplyScalar(.22)}}else if(t.userData.c0!=null){t.color.setHex(t.userData.c0);t.userData.c0=null}})})}
function boom(){dead=.001;D=100;flat=nW();wasView=view;view=1;K.gas=K.brake=0;car.v=0;shake=1;charr(true);rick.scale.set(1,.8,1);
 beep(55,1.2,'sawtooth',.25);beep(38,1.5,'square',.2);setTimeout(()=>beep(120,.5,'sawtooth',.15),120);
 for(let i=0;i<80;i++){const a=rnd(0,6.28),s=rnd(2,9);emit(car.x,rnd(.6,1.8),car.z,Math.cos(a)*s,rnd(2,9),Math.sin(a)*s,rnd(.6,1.4),1.2,rnd(3,6),.9,i%3?[1,.45,.1]:[1,.8,.2])}
 for(let i=0;i<60;i++){const a=rnd(0,6.28),s=rnd(1,5);emit(car.x,rnd(1,2),car.z,Math.cos(a)*s,rnd(3,8),Math.sin(a)*s,rnd(1.8,3.2),1.4,rnd(4,7),.55,BLACK)}
 for(let i=0;i<14;i++){const m=new THREE.Mesh(dg,dm);m.position.set(car.x,1.2,car.z);const a=rnd(0,6.28),s=rnd(3,10);m.userData={vx:Math.cos(a)*s,vy:rnd(5,12),vz:Math.sin(a)*s,rx:rnd(-6,6),rz:rnd(-6,6)};sc.add(m);deb.push(m)}
 if(!fl){fl=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv(128,(g,n)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,250,210,1)');r.addColorStop(.3,'rgba(255,170,60,.7)');r.addColorStop(1,'rgba(255,100,0,0)');g.fillStyle=r;g.fillRect(0,0,n,n)})),blending:THREE.AdditiveBlending,depthWrite:false,fog:false,transparent:true}));sc.add(fl)}
 fl.visible=true;fl.position.set(car.x,1.5,car.z);fl.scale.set(6,6,1)}
function deadStep(dt){dead+=dt;car.v=0;K.gas=K.brake=0;
 if(dead<2.6&&Math.random()<.7){emit(car.x+rnd(-1,1),rnd(.8,1.8),car.z+rnd(-1,1),rnd(-.5,.5),rnd(1.5,3),rnd(-.5,.5),rnd(.5,1),1,rnd(2,3.5),.85,Math.random()<.6?[1,.45,.1]:BLACK)}
 if(Math.random()<.5)emit(car.x+rnd(-1.2,1.2),1.6,car.z+rnd(-1.2,1.2),rnd(-.3,.3),rnd(1,2),rnd(-.3,.3),2.4,1.2,4,.5,BLACK);
 if(fl){const k=Math.max(0,1-dead/.6);fl.visible=k>0;fl.material.opacity=k;fl.scale.set(6+dead*40,6+dead*40,1)}
 deb.forEach(m=>{const u=m.userData;if(m.position.y>.15){u.vy-=22*dt;m.position.x+=u.vx*dt;m.position.y+=u.vy*dt;m.position.z+=u.vz*dt;m.rotation.x+=u.rx*dt;m.rotation.z+=u.rz*dt}else m.position.y=.15});
 if(dead>1.2)ov.style.display='flex';
 if(dead>4.2)respawn()}
function respawn(){dead=0;ov.style.display='none';fixAll();charr(false);rick.scale.set(1,1,1);deb.forEach(m=>sc.remove(m));deb.length=0;if(fl)fl.visible=false;shake=0;view=wasView;
 car.x=car.z=C(0);car.a=car.v=0;money=Math.max(0,money-300);calm();endChase();newPax();say('Your auto was destroyed. New one: ₹300')}
// ---- every frame
hooks.push((dt,t)=>{if(!started)return;cd-=dt;shake=Math.max(0,shake-dt*1.1);
 if(dead)return deadStep(dt);sync();if(man.on||window.fly)return;
 if(V.max!==last.max)base.max=V.max;if(V.turn!==last.turn)base.turn=V.turn;
 const n=nW(),sp=Math.abs(car.v);V.max=base.max*Math.max(.35,1-.14*flat-(D>=80?.12:0));V.turn=base.turn*(1-.05*flat);last.max=V.max;last.turn=V.turn;
 if(flat&&sp>2)car.a+=pull*.15*(.4+.6*flat/n)*Math.min(1,sp/14)*dt;
 const fx=Math.cos(car.a),fz=Math.sin(car.a);acc+=dt;
 if(D>=40&&acc>(D>=80?.05:.1)){acc=0;const bl=D>=80,x=car.x+fx*1.7,z=car.z+fz*1.7;
  emit(x+rnd(-.3,.3),1.3,z+rnd(-.3,.3),-fx*sp*.1+rnd(-.4,.4),rnd(.8,1.5),-fz*sp*.1+rnd(-.4,.4),bl?2.1:1.5,bl?.7:.5,bl?3.8:2.4,bl?.6:.38,bl?BLACK:GREY);
  if(D>=92&&Math.random()<.5)emit(x,1.25,z,rnd(-.4,.4),rnd(1,2),rnd(-.4,.4),.45,.5,.15,.9,[1,.5,.12])}
 if(flat>=n&&sp>3&&Math.random()<.6)[-1,1].forEach(k=>emit(car.x-fx*1.4-fz*k,.2,car.z-fz*1.4+fx*k,rnd(-2,2)-fx*3,rnd(1,3),rnd(-2,2)-fz*3,.35,.18,.05,.9,[1,.65,.2]));
 if(D>=80&&Math.random()<dt*.8){car.v*=.9;beep(70,.12,'sawtooth',.06)}
 if(D>0&&sp<1.2&&STATIONS.some(s=>Math.hypot(s.x-car.x,s.z-car.z)<9)){rep+=dt;if(rep>3.5){rep=0;fixAll();money=Math.max(0,money-150);say('Vehicle repaired: ₹150')}}else rep=0});
// ---- camera shake (explosion, and a little rumble on flat tyres)
const r0=rd.render.bind(rd);rd.render=(s,c)=>{const a=shake*.35+(flat&&!dead?Math.min(1,Math.abs(car.v)/12)*.012*flat:0);
 if(a>0){const dx=rnd(-a,a),dy=rnd(-a,a)*.7,dz=rnd(-a,a);c.position.x+=dx;c.position.y+=dy;c.position.z+=dz;r0(s,c);c.position.x-=dx;c.position.y-=dy;c.position.z-=dz}else r0(s,c)};
window.__dmg={hit:(type,speed)=>hurt({type},speed),get s(){return{D,flat,dead}},fix:fixAll};
})();
