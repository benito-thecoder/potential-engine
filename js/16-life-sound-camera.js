// cow legs, sounds, 360 camera
function sweep(f0,f1,d,v,type,cut){try{actx=actx||new AudioContext();const t=actx.currentTime,o=actx.createOscillator(),g=actx.createGain(),l=actx.createBiquadFilter();o.type=type;l.frequency.value=cut;
 o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f0*1.25,t+d*.3);o.frequency.linearRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.12);g.gain.exponentialRampToValueAtTime(.001,t+d);
 o.connect(l);l.connect(g);g.connect(actx.destination);o.start();o.stop(t+d)}catch(e){}}
const moo=(v=.3)=>sweep(125,85,1.3,v,'sawtooth',520);
const bellRing=()=>[880,1318,2093].forEach((f,i)=>sweep(f,f,1.8-i*.4,.07,'sine',5000));
let mooT=4,dropT=0,was='';
hooks.push(dt=>{if((mooT-=dt)<0){mooT=rnd(3,8);const d=Math.min(...cows.map(c=>Math.hypot(c.x-car.x,c.z-car.z)));if(d<40)moo(.2*(1-d/45))}
 if(was=='drop'&&state=='idle')bellRing();was=state;
 if(sky_name=='Monsoon'&&(dropT-=dt)<0){dropT=.05;sweep(rnd(2000,5000),900,.05,.012,'triangle',6000)}});
cows.forEach(c=>{c.legs=c.g.children.filter(m=>m.geometry.type=='CylinderGeometry'&&(m.position.y==.6||m.position.y==.08)).map(m=>({m,x:m.position.x,len:m.position.y>.3?.55:1.07,s:(m.position.x>0)==(m.position.z>0)?1:-1}));c.walk=0;c.lx=c.x;c.lz=c.z});
hooks.push(()=>cows.forEach(c=>{const moved=Math.min(1,Math.hypot(c.x-c.lx,c.z-c.lz));c.lx=c.x;c.lz=c.z;c.walk+=moved*3.2;const a=moved>.001?Math.sin(c.walk)*.45:0;
 c.legs.forEach(l=>{const r=a*l.s;l.m.position.x=l.x+Math.sin(r)*l.len;l.m.position.y=1.15-Math.cos(r)*l.len;l.m.rotation.z=r})}));
// chase view circles the vehicle when you stop; drag the screen to look around
let still=0,drag=null,dragId=null;
rd.domElement.style.touchAction='none';rd.domElement.addEventListener('pointerdown',e=>{if(drag===null){drag=e.clientX;dragId=e.pointerId}});
['pointerup','pointercancel'].forEach(t=>addEventListener(t,e=>{if(e.pointerId===dragId)drag=null}));
addEventListener('pointermove',e=>{if(drag!==null&&e.pointerId===dragId){V.orbit+=(e.clientX-drag)*.01;drag=e.clientX;still=-2}});
hooks.push(dt=>{still=Math.abs(car.v)<.5?still+dt:0;if(view&&still>1.5&&drag===null)V.orbit+=.45*dt;else if(Math.abs(car.v)>.5){V.orbit=Math.atan2(Math.sin(V.orbit),Math.cos(V.orbit))*Math.max(0,1-3*dt)}});
