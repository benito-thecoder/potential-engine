function update(dt,t){
 const tk=(K.r-K.l)*110;if(!held)wa+=(tk-wa)*Math.min(1,dt*7);
 $('wheel').firstElementChild.style.transform='rotate('+wa+'deg)';
 st=Math.max(-1,Math.min(1,wa/105));
 if(!started)return;
 cowCd-=dt;
 if(tt>0){tt-=dt;if(tt<=0)$('toast').style.opacity=0}
 const last=trail[trail.length-1];
 if(!last||Math.hypot(car.x-last.x,car.z-last.z)>1.5){trail.push({x:car.x,z:car.z});if(trail.length>400){trail.shift();chasers.concat(cop).forEach(o=>o.i=Math.max(0,o.i-1))}}
 if(chase>0&&roll<0){chase-=dt;if(chase<=0){endChase();say('The cow forgot about you')}
  else if(chase<=30)for(const c of chasers){const n=follow(c,12*dt);c.h=Math.abs(n.dx)>Math.abs(n.dz);c.d=(c.h?n.dx:n.dz)>0?1:-1;
   if(Math.hypot(car.x-c.x,car.z-c.z)<3.2){angry=c;roll=0;say('The cow flipped your auto!');beep(80,.8,'sawtooth',.15);break}c.x=n.x;c.z=n.z}}
 $('warn').textContent=chase>30?'Run or the cow will flip your auto! '+Math.ceil(chase-30):'';
 if(roll>=0){roll+=dt;car.v=0;if(roll>4){roll=-1;angry=null;endChase();money=Math.max(0,money-100);newPax();say('Auto repaired: ₹100')}return}
 if(K.gas)car.v+=V.acc*dt;
 if(K.brake){if(car.v>.5)car.v=Math.max(0,car.v-V.brk*V.grip*dt);else car.v-=9*dt}
 if(!K.gas&&!K.brake)car.v-=Math.sign(car.v)*Math.min(Math.abs(car.v),6*V.grip*dt);
 car.v=Math.max(-7,Math.min(fuel>0?V.max:4,car.v));
 const na=car.a+st*V.turn*Math.max(-1,Math.min(1,car.v/7))*dt,speed=Math.abs(car.v);
 peds.forEach(p=>p.touched=false);
 drive(car.x+Math.cos(na)*car.v*dt,car.z+Math.sin(na)*car.v*dt,na).forEach(h=>touch(h,speed));
 const P=carParts(car.x,car.z,car.a),cowDepth=(c,x,z,d)=>cowParts(c,x,z,d).reduce((m,q)=>Math.max(m,over(P,q)),0);
 cows.forEach(c=>{if(c.chase)return;const s=(c.p>0?5:1.2)*dt;c.p=Math.max(0,c.p-dt);
  const step=d=>{let x=c.x,z=c.z;if(c.h)x+=d*s;else z+=d*s;if(cowDepth(c,x,z,d)>0)return false;c.x=x;c.z=z;c.d=d;return true};
  const v=c.h?c.x-c.o:c.z-(c.oz||0),d=v<8?1:v>(c.max||176)?-1:c.d;if(!step(d))step(-d)});
 peds.forEach(p=>{p.cd-=dt;
  if(p.dead){p.dead-=dt;if(p.dead<=0){p.dead=0;p.n=p.c=0;p.g.rotation.z=0;if(p.max)return;const v=car.x-p.o<90?rnd(110,170):rnd(10,70);if(p.h)p.x=v+p.o;else p.z=v}return}
  const s=p.p>0?p.s*2:p.s;p.p=Math.max(0,p.p-dt);
  let x=p.x,z=p.z;if(p.h){x+=p.d*s*dt;if(x-p.o<6||x-p.o>(p.max||176))p.d*=-1}else{z+=p.d*s*dt;if(z-(p.oz||0)<6||z-(p.oz||0)>(p.max||182))p.d*=-1}
  if(over(P,{x,z,r:.32})<=0){p.x=x;p.z=z;p.t+=dt*s*4}
  p.c=p.touched&&(K.gas||K.brake)?p.c+dt:Math.max(0,p.c-dt*2);if(p.c>=2)kill(p)});
 police(dt);
 let tg=null;
 if(state=='idle'&&!offer){wait-=dt;if(wait<=0)book()}
 $('arrow').style.display=state=='idle'?'none':'';
 if(state=='pickup'&&pax){tg=pax;if(Math.hypot(pax.x-car.x,pax.z-car.z)<5){dest=pax.dest;timer=22+Math.hypot(dest.x-car.x,dest.z-car.z)/(Math.hypot(dest.x-car.x,dest.z-car.z)>200?4:9);state='drop';bP.visible=false;bD.visible=true;bD.position.x=dest.x;bD.position.z=dest.z;$('bar').style.display='block';say('Take me to '+dest.n+'!');beep(660,.12)}}
 else if(state=='drop'){tg=dest;timer-=dt;$('fill').style.width=Math.max(0,Math.min(100,timer*2))+'%';$('fill').style.background=timer<8?'#e53935':'#7fb069';
  if(Math.hypot(dest.x-car.x,dest.z-car.z)<6){const f=Math.round(80+timer*6)+tip();money+=f;say('Delivered! +₹'+f);beep(784,.2);beep(988,.25);newPax()}
  else if(timer<=0){say('Aarti miss ho gayi. Fare lost');beep(150,.4,'sawtooth');newPax()}}
 $('money').textContent='₹'+money;
 if(tg&&state!='idle'){$('obj').textContent=state=='pickup'?'Pick up: '+tg.n:'Drop at '+dest.n+' ('+Math.ceil(Math.max(0,timer))+'s)';
  const rel=Math.atan2(tg.z-car.z,tg.x-car.x)-car.a;$('arrow').style.transform='rotate('+rel+'rad)';$('arrow').style.color=state=='pickup'?'#ffd600':'#ff7a45';$('dist').textContent=Math.round(Math.hypot(tg.x-car.x,tg.z-car.z))+' m'}
 $('law').textContent=(cowHits?'Cow hits: '+cowHits+'/3   ':'')+(chase>0&&chase<=30?'Cow chase: '+Math.ceil(chase)+'s   ':'')+(wanted?'WANTED: escape the police!':'');
 if(eo){const av=Math.abs(car.v);eo.frequency.value=48+av*4.5+(K.gas?10:0);eg.gain.value=.03+av*.0008;if(window._lf)window._lf.frequency.value=7+av*.9}
}
const cp=new THREE.Vector3();let init=false,lastK=-1;
function draw(t,dt){
 const q=roll<0?0:Math.min(1,roll/1.3),ra=q*Math.PI*2.5,off=-1.25*Math.sin(ra);
 rick.rotation.order='YXZ';rick.rotation.set(ra,-car.a,0);
 rick.position.set(car.x-Math.sin(car.a)*off,roll<0?0:1.25*Math.abs(Math.cos(ra))+1.05*Math.abs(Math.sin(ra))-1.25*Math.cos(ra)+Math.sin(q*Math.PI)*1.5,car.z+Math.cos(car.a)*off);
 cop.g.position.set(cop.x,0,cop.z);cop.g.rotation.y=-cop.a;siren.material.color.set(Math.floor(t/250)%2?'#ff2020':'#2050ff');hb.rotation.y=-st*.5;
 const sp2=car.v*dt/.42;fW.rotation.z-=sp2;rL.rotation.z-=sp2;rR.rotation.z-=sp2;fW.rotation.y=-st*.4;
 const kmh=Math.round(Math.abs(car.v)*3.6);if(kmh!==lastK){speedo(kmh);lastK=kmh}
 cows.forEach(c=>{c.g.position.set(c.x,0,c.z);c.g.rotation.y=c.h?(c.d>0?0:Math.PI):(c.d>0?-Math.PI/2:Math.PI/2)});
 peds.forEach(p=>{p.g.position.set(p.x,p.dead?.2:Math.abs(Math.sin(p.t))*.07,p.z);p.g.rotation.y=p.h?(p.d>0?0:Math.PI):(p.d>0?-Math.PI/2:Math.PI/2);const w=p.dead?0:Math.sin(p.t)*.5;p.limbs.forEach((l,i)=>l.rotation.z=[w,-w,-w,w][i])});
 boats.forEach(b=>{b.g.position.y=-2.2+Math.sin(t*.0015+b.p)*.1;b.g.rotation.z=Math.sin(t*.0012+b.p)*.03});
 riverT.offset.y-=dt*.01;if(bP.visible)bP.rotation.y+=dt;if(bD.visible)bD.rotation.y+=dt;
 const fx=Math.cos(car.a),fz=Math.sin(car.a),rx=-fz,rz=fx,av=Math.min(1,Math.abs(car.v)/27);
 if(view==0&&!angry){
  const bob=Math.sin(t*.018*(1+av*2))*.014*Math.min(1,Math.abs(car.v)/8)+Math.sin(t*.09)*.004*av;
  cam.position.set(car.x+fx*.05,1.92+bob,car.z+fz*.05);
  cam.lookAt(car.x+fx*30+rx*st*4*av,1.35-.1*av,car.z+fz*30+rz*st*4*av);cam.rotateZ(-st*.03*Math.min(1,Math.abs(car.v)/14));
  const f=76+av*8;if(Math.abs(cam.fov-f)>.2){cam.fov=f;cam.updateProjectionMatrix()}
 }else{
  const oa=car.a+V.orbit;let R0=11;while(R0>3&&R.some(r=>{const x=car.x-Math.cos(oa)*R0,z=car.z-Math.sin(oa)*R0;return x>r.x-.5&&x<r.x+r.w+.5&&z>r.z-.5&&z<r.z+r.h+.5}))R0--;const tx=car.x-Math.cos(oa)*R0,tz=car.z-Math.sin(oa)*R0,h=4.8+(11-R0)*.4;if(!init){cam.position.set(tx,h,tz);init=true}
  const k=Math.min(1,dt*5);cam.position.x+=(tx-cam.position.x)*k;cam.position.z+=(tz-cam.position.z)*k;cam.position.y=h;
  const ah=5*Math.max(0,Math.cos(V.orbit));cam.lookAt(car.x+fx*ah,1.4,car.z+fz*ah);const f=68;if(Math.abs(cam.fov-f)>.2){cam.fov=f;cam.updateProjectionMatrix()}
 }
 if(!(frame++%4))drawMap();
 const near=o=>{o.g.visible=Math.hypot(o.x-car.x,o.z-car.z)<100};cows.forEach(near);peds.forEach(near);sky.position.copy(cam.position);sunSp.position.copy(cam.position).addScaledVector(sunDir,400);
 sun.position.set(car.x-45,car.z*0+70,car.z+32);sun.target.position.set(car.x,0,car.z);
 rd.render(sc,cam);
}
let frame=0,last=0;function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!paused){update(dt,t);hooks.forEach(h=>h(dt,t))}draw(t,dt);requestAnimationFrame(loop)}
cows.concat(peds).forEach(o=>o.g.traverse(m=>{if(m.isMesh&&Math.max(m.scale.x,m.scale.y)<.5&&m.geometry===EG)m.castShadow=false}));

