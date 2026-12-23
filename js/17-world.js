// open world, curved highways, bridges, roadside, riders, water, missions, mobile
WALK.push([-3000,3000,-3000,3000]);
const RIV=[-90,235],road=[],curves=[];
const slab=(x0,x1,z0,z1,m,y)=>flat(x1-x0,z1-z0,m,(x0+x1)/2,y,(z0+z1)/2);
const land=M('#7d8a4a',1),water=M('#2f7f9c',.2,{metalness:.2});
[[-1500,-1500,-101],[-101,-79,0],[-79,224],[224,246,0],[246,1500]].forEach(a=>{const [z0,z1]=a.length==3&&a[0]==-1500?[a[1],a[2]]:a;if(a.length==3&&a[2]==0)slab(-1500,191,z0,z1,water,.0);else slab(-1500,z0>=0&&z1<=224?0:10,z0,z1,land,-.08)});
slab(10,190,-1500,-101,land,-.08);slab(10,190,-79,0,land,-.08);slab(10,190,190,224,land,-.08);slab(10,190,246,1500,land,-.08);
slab(191,1500,-1500,1500,water,-2.7);
function ribbon(pts,w,m,y){const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],0,p[1]))),n=Math.ceil(c.getLength()/3),v=[],ix=[];
 for(let i=0;i<=n;i++){const p=c.getPointAt(i/n),t=c.getTangentAt(i/n);v.push(p.x-t.z*w,y,p.z+t.x*w,p.x+t.z*w,y,p.z-t.x*w);if(i<n){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=new THREE.Mesh(g,m);o.material.side=THREE.DoubleSide;o.receiveShadow=true;sc.add(o);return c}
[[[5,95],[-45,78],[-80,120],[-130,70],[-175,112],[-212,95]],[[5,5],[-30,-15],[-22,-55],[-75,-75],[-65,-112]],
 [[-168,-175],[-230,-150],[-258,-90],[-312,-55],[-300,2]],[[5,185],[-35,205],[-22,252],[-90,268],[-80,302]],
 [[-168,365],[-240,348],[-262,280],[-325,240],[-300,188]],[[-80,120],[-50,160],[-75,210],[-60,258],[-90,268]],
 [[-285,-55],[-420,-130],[-540,40],[-500,260],[-390,330],[-325,240]],[[-130,70],[-105,20],[-160,-25],[-225,-20],[-285,-55]]].forEach((r,i)=>{const c=ribbon(r,7.5,M('#404047',.9),.12+i*.004);ribbon(r,.15,M('#f5e9a0',1),.16);curves.push(c);c.getSpacedPoints(Math.ceil(c.getLength()/3)).forEach(p=>road.push(p))});
ribbon([0,1,2,3,4,5,6,7,8].map(i=>[95+55*Math.sin(i*24/35),i*24]),4,M('#55504a',.9),.08);
const near=(x,z,d)=>road.some(p=>Math.abs(p.x-x)<d&&Math.abs(p.z-z)<d&&Math.hypot(p.x-x,p.z-z)<d);
// bridges wherever a road crosses a river
road.forEach((p,i)=>{if(!RIV.some(r=>Math.abs(p.z-r)<13))return;const q=road[i+1]||road[i-1],a=Math.atan2(q.z-p.z,q.x-p.x);
 [-8,8].forEach(k=>{const x=p.x-Math.sin(a)*k,z=p.z+Math.cos(a)*k;box(3.3,.35,.3,'#d9d2c3',x,1.2,z).rotation.y=-a;box(.35,1.3,.35,'#b5483a',x,.65,z)})});
// roadside: dhabas, shops, bus stops, billboards, pumps, trees
const inTown=(x,z)=>(x>-12&&z>-12&&z<200)||(x<-200&&z>-20&&z<210)||(x>-182&&x<-28&&(z<-100||z>290));
const free=(x,z)=>!inTown(x,z)&&!near(x,z,11)&&!RIV.some(r=>Math.abs(z-r)<18);
function hut(x,z,a,name,col){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=a;sc.add(g);box(6,3,4,'#e8d6b0',0,1.5,0,g);box(7,.3,5.6,col,0,3.2,.5,g);box(4,1,.6,'#6a4a30',0,.5,2.6,g);[-1.4,0,1.4].forEach(k=>box(.5,.5,.4,pick(['#d33','#fc3','#3a6']),k,1.25,2.6,g));
 const s=sc.children.length;sign(name,0,4.3,0,0);const b=sc.children[s];g.add(b);b.scale.set(.75,.75,1);b.position.set(0,4.3,2);poles.push({x,z,r:3})}
let n=0;curves.forEach((c,j)=>{for(let d=18;d<c.getLength()-10;d+=17){const u=d/c.getLength(),p=c.getPointAt(u),t=c.getTangentAt(u),k=n++%2?15:-15,x=p.x-t.z*k,z=p.z+t.x*k;if(!free(x,z))continue;
 const a=Math.atan2(t.z*k,-t.x*k),face=Math.atan2(p.x-x,p.z-z),type=n%6;
 if(type==0)hut(x,z,face,pick(['Sharma Dhaba','Chai Point','Lassi & Paan','Puncture Repair','Kirana Store','Medical Store']),pick(['#c0392b','#1f8a4c','#2f6fb0']));
 else if(type==3){hut(x,z,face,'Bus Stop','#f2a91a')}
 else if(type==5){sign(pick(['Banaras Silk ➜ 2 km','Drive slow, reach safe','Kashi Sweets']),x,5,z,face);poles.push({x,z,r:.4})}
 else{box(.4,3,.4,'#6a4a30',x,1.5,z);ell(1.8,1.9,1.8,M(pick(['#3f7d3a','#6a9a2f','#557f2c']),1),x,4.2,z,sc);poles.push({x,z,r:.4});if(free(x+4,z+4))box(.5,.9,.3,'#fff',x+4,.45,z+4)}}});
[[0,.45],[4,.5],[2,.8]].forEach(([j,u])=>{const p=curves[j].getPointAt(u),t=curves[j].getTangentAt(u);for(const k of [15,-15]){const x=p.x-t.z*k,z=p.z+t.x*k;if(!free(x,z))continue;
 box(9,.5,7,'#f5f5f5',x,4.6,z);box(9.1,.3,7.1,'#e8832a',x,4.25,z);[-4,4].forEach(q=>{box(.3,4.4,.3,'#ddd',x+q,2.2,z);poles.push({x:x+q,z,r:.3})});box(1,1.8,.7,'#1f8a4c',x,.9,z);poles.push({x,z,r:.6});sign('HIGHWAY PUMP',x,5.8,z,0);STATIONS.push({x,z});break}});
[['Kashi ➜',-22,88],['Vrindavan ➜',-195,118],['Kanpur ➜',-40,-66],['Lucknow ➜',-40,215]].forEach(([t,x,z])=>sign(t,x,6,z,Math.PI/2));
{const m=MB.getContext('2d');m.fillStyle='#2f6f8c';RIV.forEach(r=>m.fillRect(-420,r-11,610,22));m.strokeStyle='#ddd';m.lineWidth=10;curves.forEach(c=>{m.beginPath();c.getSpacedPoints(60).forEach((p,i)=>i?m.lineTo(p.x,p.z):m.moveTo(p.x,p.z));m.stroke()})}
// driver, waiting customer, seated rider
function person(x,y,z,sit,p){const g=new THREE.Group(),l=makeHuman(g,'#8d5a3b');g.scale.setScalar(.72);g.position.set(x,y,z);if(sit)l.forEach((j,i)=>j.rotation.z=i%2?.9:1.45);(p||sc).add(g);return{g,l}}
const driver=person(.35,.55,0,true,rick),rider=person(-1.1,.6,.3,true,rick),waiting=person(0,0,0,false);
// water and missions
const ov=document.body.appendChild(document.createElement('div'));ov.id='wasted';ov.textContent='WASTED';
const mis=$('hud').appendChild(document.createElement('div'));mis.style.cssText='font-size:12px;color:#9fe39f';
const MS=[['Complete 1 ride','r',1,100],['Complete 10 rides','r',10,1000],['Drive 3 km','d',3000,500],['Visit all 4 cities','c',4,800],['Cross 3 bridges','b',3,400],['Complete 25 rides','r',25,3000]];
let P={i:0,r:0,d:0,c:[1],b:0};try{P=JSON.parse(localStorage.getItem('kashi-mis'))||P}catch(e){}
const inWater=(x,z)=>x>192||(RIV.some(r=>Math.abs(z-r)<10)&&!near(x,z,9));
let sink=0,prev='',cash=0,onB=false,keep=0;
hooks.push((dt,t)=>{if(!started)return;const x=car.x,z=car.z,wet=RIV.some(r=>Math.abs(z-r)<11)&&x<191;
 if(!sink&&!man.on&&carParts(x,z,car.a).every(p=>inWater(p.x,p.z))){sink=.01;ov.style.display='flex';beep(90,1,'sawtooth',.15)}
 if(sink){sink+=dt;car.v=0;if(sink>3){sink=0;ov.style.display='none';car.x=car.z=C(0);car.a=0;money=Math.max(0,money-100);calm();endChase();newPax()}}
 if(prev=='drop'&&state=='idle'&&money>cash)P.r++;prev=state;cash=money;
 P.d+=Math.abs(car.v)*dt;const b=wet&&near(x,z,9);if(onB&&!b&&!sink)P.b++;onB=b;
 CITIES.forEach((c,i)=>{if(Math.hypot(c.ox+c.s*15-x,c.oz+c.s*15-z)<110&&!P.c.includes(i))P.c.push(i)});
 const m=MS[P.i];if(m){const v=m[1]=='c'?P.c.length:P[m[1]];mis.textContent='Mission: '+m[0]+' ('+Math.min(m[2],Math.floor(v))+'/'+m[2]+')';if(v>=m[2]){money+=m[3];P.i++;say('Mission done! +₹'+m[3])}}else mis.textContent='All missions done';
 if((keep+=dt)>3){keep=0;try{localStorage.setItem('kashi-mis',JSON.stringify(P))}catch(e){}}
 driver.g.visible=view==1;rider.g.visible=state=='drop';waiting.g.visible=state=='pickup'&&!!pax;
 if(waiting.g.visible){waiting.g.position.set(pax.x+1.5,0,pax.z);waiting.g.rotation.y=Math.atan2(pax.z-z,x-pax.x);waiting.l[3].rotation.z=2.6+Math.sin(t*.008)*.4}
 if(sink){car.v=0}});
const draw0=draw;draw=(t,dt)=>{draw0(t,dt);if(sink){rick.position.y=-Math.min(2.4,sink);rd.render(sc,cam)}};
// phone controls: arrows and screen rotation
document.head.insertAdjacentHTML('beforeend','<style>#wasted{display:none;position:fixed;inset:0;z-index:30;align-items:center;justify-content:center;background:rgba(60,0,0,.55);color:#ff3b30;font:bold 64px Georgia;backdrop-filter:grayscale(1)}.ar,#rot{display:none}@media (pointer:coarse){#wheel{display:none}.ar{display:block;position:fixed;bottom:calc(16px + env(safe-area-inset-bottom,0px));width:78px;height:78px;border-radius:50%;border:2px solid var(--saffron);background:var(--panel);color:var(--ink);font-size:32px;touch-action:none}.ar.on{background:var(--saffron);transform:scale(.93)}#rot{display:block;left:126px;top:150px;width:64px;right:auto}}body.rot{position:fixed;width:100vh;height:100vw;transform-origin:0 0;transform:translateX(100vw) rotate(90deg)}</style>');
[['l','◀',14],['r','▶',106]].forEach(([k,s,left])=>{const b=document.body.insertBefore(document.createElement('button'),$('intro'));b.className='ar';b.textContent=s;b.style.left=left+'px';b.setAttribute('aria-label',k=='l'?'Steer left':'Steer right');
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);K[k]=1;b.classList.add('on')};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{K[k]=0;b.classList.remove('on')}});
const rb=document.body.insertBefore(document.createElement('button'),$('intro'));rb.className='rb';rb.id='rot';rb.textContent='Rotate';
const fit=()=>{if(innerWidth>innerHeight)document.body.classList.remove('rot');const r=document.body.classList.contains('rot'),w=r?innerHeight:innerWidth,h=r?innerWidth:innerHeight;rd.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()};
rb.onclick=()=>{document.body.classList.toggle('rot');fit()};addEventListener('resize',fit);
const start0=window.__start;window.__start=()=>{start0();if(matchMedia('(pointer:coarse)').matches){try{document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}}};
