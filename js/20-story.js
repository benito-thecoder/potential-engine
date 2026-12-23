// story jobs, health, cash pickups
const hp=$('hud').appendChild(document.createElement('div'));hp.style.cssText='font-size:13px;color:#ff8a80';
const job=$('hud').appendChild(document.createElement('div'));job.style.cssText='font-size:12px;color:#8fd3ff';
const JOBS=[['Sharma ji (dhaba)','Get milk to my dhaba fast!',[35,65],[-130,70],60,400],['Meena (bride)','I am late for my wedding!',[95,125],[C(2)-400,3],90,700],['Inspector Yadav','A thief is on the highway. Catch him!',[5,95],null,70,1000],['Guddu (shopkeeper)','Take these sarees to Lucknow.',[65,35],[-105,295],100,900]];
let J=0,leg=0,left=0,health=100,hurt=0,pv=0,ti=0;
try{J=+localStorage.getItem('kashi-job')||0}catch(e){}
const mark=new THREE.Mesh(new THREE.CylinderGeometry(2,2,30,16,1,true),bm('#38bdf8'));sc.add(mark);
const coins=[];for(let i=0;i<18;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.9,.5,.5),M('#2ecc71',.3,{emissive:'#0a5a2a'}));sc.add(m);coins.push({m,t:0});place(coins[i])}
function place(o){const p=pick(pick(PATHS).p);o.m.position.set(p.x,1,p.z)}
function die(){health=100;money=Math.max(0,money-200);man.on=false;hero.visible=false;car.x=car.z=C(0);car.a=car.v=0;calm();newPax();say('Wasted! Hospital bill ₹200')}
hooks.push((dt,t)=>{if(!started)return;const who=man.on?man:car,dist=(x,z)=>Math.hypot(who.x-x,who.z-z);
 const loss=Math.abs(pv)-Math.abs(car.v);pv=car.v;hurt-=dt;if(loss>7&&!man.on)health-=loss*1.2;
 if(man.on&&!window.fly&&hurt<0&&CARS.some(v=>dist(v.x,v.z)<1.6)){health-=35;hurt=1.5;say('You were hit!')}
 if(STATIONS.some(s=>dist(s.x,s.z)<9)&&Math.abs(car.v)<1&&health<100&&money>0){health=Math.min(100,health+20*dt);money=Math.max(0,money-1)}
 health=Math.max(5,health);
 coins.forEach(o=>{o.m.rotation.y+=dt*2;if(dist(o.m.position.x,o.m.position.z)<2.5){const c=50+Math.floor(rnd(0,5))*10;money+=c;say('+₹'+c);beep(988,.1);place(o)}});
 const j=JOBS[J%JOBS.length];let x,z;
 if(!leg){[x,z]=j[2];job.textContent='Story: meet '+j[0];if(dist(x,z)<5){leg=1;left=j[4];ti=0;say(j[1])}}
 else{if(j[3])[x,z]=j[3];else{const p=PATHS[0].p;ti+=dt*3.5;const k=Math.floor(ti)%(p.length*2-2),q=p[k<p.length?k:p.length*2-2-k];x=q.x;z=q.z}
  left-=dt;job.textContent=j[0]+': '+Math.ceil(left)+'s, '+Math.round(dist(x,z))+' m';
  if(dist(x,z)<5){money+=j[5];say('Job done! +₹'+j[5]);J++;leg=0;try{localStorage.setItem('kashi-job',J)}catch(e){}}else if(left<=0){leg=0;say('Job failed. Meet them again')}}
 mark.position.set(x,15,z);hp.textContent='Health '+Math.max(0,Math.round(health))+'%';$('money').textContent='₹'+money});
