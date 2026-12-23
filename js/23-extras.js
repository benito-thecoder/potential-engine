// any vehicle, fists, loot, bag, route arrows, healing, helicopter, big map, new HUD
(()=>{
const d2=(a,b,c,d)=>Math.hypot(a-c,b-d),me=()=>man.on?man:car,add=(h)=>document.body.insertAdjacentHTML('beforeend',h);
// ---- clear sign posts and poles off the highways
sc.children.slice().forEach(o=>{const p=o.position;
 if(o.isGroup&&o.children[0]&&o.children[0].geometry&&o.children[0].geometry.parameters.width==8&&p.y<8){
  const hit=()=>[-3.4,3.4].some(k=>near(p.x+Math.cos(o.rotation.y)*k,p.z-Math.sin(o.rotation.y)*k,8.5));if(!hit())return;
  const x=p.x,z=p.z;for(let r=2,ok=false;r<40&&!ok;r+=2)for(let a=0;a<6.3&&!ok;a+=.4){p.x=x+Math.cos(a)*r;p.z=z+Math.sin(a)*r;ok=!hit()}
  const c=CULL.find(c=>c.o==o);if(c){c.x+=p.x-x;c.z+=p.z-z}}
 else if(o.isMesh){const g=o.geometry.parameters||{};if(g.width<.7&&g.height>=2&&near(p.x,p.z,8.2)){sc.remove(o);for(let i=poles.length;i--;)if(d2(poles[i].x,poles[i].z,p.x,p.z)<.5)poles.splice(i,1)}}});
// ---- any vehicle
const STATS={cycle:[9,7,2.2],bike:[30,18,2.1],hatch:[33,19,1.7],sedan:[34,19,1.7],suv:[36,21,1.6],truck:[22,8,1.1],bus:[24,9,1.1]},parked=[];
let ride=null;
const strip=g=>{g.children.filter(c=>c.scale.x==.75).forEach(c=>g.remove(c));return g};
function park(v){v.g.position.set(v.x,0,v.z);v.g.rotation.y=-v.a;sc.add(v.g);v.pole={x:v.x,z:v.z,r:1};poles.push(v.pole);parked.push(v)}
[['cycle',5,14],['bike',5,20],['truck',5,50],['bus',65,20]].forEach(([type,x,z])=>park({type,g:strip(model(type)),x,z,a:Math.PI/2}));
const apply0=apply;apply=()=>{apply0();if(ride){autoParts.forEach(o=>o.visible=false);for(const k in cars)cars[k].visible=false;[V.max,V.acc,V.turn]=STATS[ride.type];V.tank=160}};
const gar=$('gar').onclick;$('gar').onclick=e=>{if(FLEET.some(f=>f.id==e.target.dataset.id)&&ride){rick.remove(ride.g);ride=null}gar(e)};
function leaveBehind(){if(ride){rick.remove(ride.g);park({type:ride.type,g:ride.g,x:car.x,z:car.z,a:car.a})}
 else{const g=new THREE.Group();(cars[using]&&cars[using].visible?[cars[using]]:autoParts).forEach(o=>g.add(o.clone()));park({type:'own',id:using,g,x:car.x,z:car.z,a:car.a})}}
function take(v){leaveBehind();const i=parked.indexOf(v);
 if(i>=0){parked.splice(i,1);poles.splice(poles.indexOf(v.pole),1);sc.remove(v.g)}else{drop(v);strip(v.g)}
 car.x=v.x;car.z=v.z;car.a=v.a;car.v=0;
 if(v.type=='own'){ride=null;using=v.id}else{ride={type:v.type,g:v.g};v.g.position.set(0,0,0);v.g.rotation.set(0,0,0);rick.add(v.g);view=1}
 apply();fuel=V.tank}
// ---- helicopter
const PAD={x:-390,z:-230},heli=new THREE.Group(),H={x:PAD.x,y:0,z:PAD.z,a:0};
flat(22,22,M('#55565c',.9),PAD.x,.2,PAD.z);[[-3,0,1.2,9],[3,0,1.2,9],[0,0,5,1.2]].forEach(q=>flat(q[2],q[3],M('#ffd600'),PAD.x+q[0],.24,PAD.z+q[1]));
sign('HELIPAD',PAD.x,4,PAD.z-13,0);
ell(2.2,1.2,1.1,M('#d62828',.3),0,1.8,0,heli);ell(1,.8,.95,M('#9fd4ff',.1),1.4,1.9,0,heli);box(3.6,.35,.35,'#d62828',-3.2,2,0,heli);box(.15,1.4,.8,'#eee',-5,2.3,0,heli);
[-1,1].forEach(k=>box(3.6,.12,.15,'#222',0,.35,k,heli));const rotor=box(8,.08,.35,'#222',0,3.25,0,heli);box(.35,.08,8,'#222',0,0,0,rotor);sc.add(heli);
const RINGS=[[185,C(4)],[-80,288],[-300,95],[PAD.x,PAD.z]],ring=new THREE.Mesh(new THREE.TorusGeometry(6,.5,8,28),new THREE.MeshBasicMaterial({color:'#4df3ff'}));sc.add(ring);ring.visible=false;
let fly=false,track=false,leg=0;
function door(){if(!started||paused||roll>=0)return;
 if(fly){if(H.y>1.5)return say('Hold ▼ to land first');fly=window.fly=false;man.x=H.x+4;man.z=H.z;hero.visible=true;return}
 if(!man.on){if(Math.abs(car.v)>2)return say('Stop first');man.on=true;man.a=car.a;man.x=car.x+Math.sin(car.a)*2.4;man.z=car.z-Math.cos(car.a)*2.4;hero.visible=true;return}
 const list=[{v:null,x:car.x,z:car.z},...CARS.concat(parked).map(v=>({v,x:v.x,z:v.z})),{v:heli,x:H.x,z:H.z}].sort((a,b)=>d2(a.x,a.z,man.x,man.z)-d2(b.x,b.z,man.x,man.z)),n=list[0];
 if(d2(n.x,n.z,man.x,man.z)>6)return say('Walk closer to a vehicle');
 if(n.v==heli){fly=window.fly=true;track=true;hero.visible=false;say('Gas: forward. Arrows: turn. ▲▼: height');return}
 if(n.v)take(n.v);man.on=false;hero.visible=false}
enter=door;eb.onclick=door;
const lift={u:0,d:0},up0=update;update=(dt,t)=>{if(!fly)return up0(dt,t);const k=Object.assign({},K);for(const q in K)K[q]=0;up0(dt,t);Object.assign(K,k);
 H.a+=(K.r-K.l)*1.6*dt;const s=(K.gas?28:K.brake?-10:0)*dt*(H.y>1?1:0);H.x+=Math.cos(H.a)*s;H.z+=Math.sin(H.a)*s;H.y=Math.max(0,Math.min(45,H.y+(lift.u-lift.d)*12*dt));man.x=H.x;man.z=H.z};
addEventListener('keydown',e=>{if(e.key=='PageUp'||e.key=='q')lift.u=1;if(e.key=='PageDown'||e.key=='z')lift.d=1});addEventListener('keyup',e=>{if(e.key=='PageUp'||e.key=='q')lift.u=0;if(e.key=='PageDown'||e.key=='z')lift.d=0});
const rr=rd.render.bind(rd);rd.render=(s,c)=>{if(fly){driver.g.visible=false;c.position.set(H.x-Math.cos(H.a)*14,H.y+8,H.z-Math.sin(H.a)*14);c.lookAt(H.x,H.y+2,H.z)}rr(s,c)};
const pol=police;police=dt=>{if(!man.on||!cop.on)return pol(dt);if(fly){lose+=dt;if(lose>6){calm();say('You escaped the police')}return}
 const x=man.x-cop.x,z=man.z-cop.z,d=Math.hypot(x,z)||1;if(d>3){cop.x+=x/d*7*dt;cop.z+=z/d*7*dt;cop.a=Math.atan2(z,x)}
 grab=d<3.5?grab+dt:0;lose=d>65?lose+dt:0;if(grab>2){calm();money=Math.max(0,money-300);say('Busted! Police fined you ₹300')}else if(lose>8){calm();say('You escaped the police')}};
// ---- fists, gun, loot, bag
const bag={food:0,gun:0,bullets:0};let copHits=0,swing=0;
function loot(){const got=[];const give=(k,n)=>{const q=Math.min(n,4-bag[k]);if(q){bag[k]+=q;got.push(k)}};
 if(Math.random()<.75){const c=20+Math.floor(rnd(0,9))*10;money+=c;got.push('₹'+c)}
 if(Math.random()<.4)give('bullets',2);if(Math.random()<.12)give('gun',1);if(Math.random()<.1)give('food',1);
 say(got.length?'Found '+got.join(', '):'Empty pockets')}
const down=p=>{p.hp=0;kill(p);loot()};
const closest=r=>{const w=me();return peds.concat(window.cops||[]).filter(p=>!p.dead&&d2(p.x,p.z,w.x,w.z)<r).sort((a,b)=>d2(a.x,a.z,w.x,w.z)-d2(b.x,b.z,w.x,w.z))[0]};
function punch(){if(!man.on||fly||paused)return;swing=.25;const p=closest(2.6);window.thud&&thud(p);if(!p)return;p.p=0;p.hp=(p.hp||0)+1;if(p.hp>=6)down(p);else say('Punch '+p.hp+' of 6')}
function shoot(){if(paused||!bag.gun)return;if(!bag.bullets)return say('No bullets');bag.bullets--;beep(90,.15,'sawtooth',.2);const w=me(),p=closest(28);
 if(cop.on&&d2(cop.x,cop.z,w.x,w.z)<28){if(++copHits>=3){copHits=0;calm();say('Police car stopped')}else say('Police hit '+copHits+' of 3')}else if(p)down(p);else say('Missed')}
// ---- healing spots
const HEAL=[{x:35,z:65,n:'Sharma dhaba'},{x:-130,z:70,n:'Highway dhaba'}];
[[-25,28,'Hospital ✚','#d62828'],[-28,58,'Dhaba','#e8832a'],[-190,-10,'Hospital ✚','#d62828']].forEach(([x,z,n,c])=>{hut(x,z,Math.PI/2,n,c);poles.pop();poles.push({x,z,r:2.6});HEAL.push({x:x+5,z,n})});
// ---- route arrows (grid search around buildings and water)
const G=5,X0=-560,Z0=-300,W=162,D=152,wall=new Uint8Array(W*D);
for(let j=0;j<D;j++)for(let i=0;i<W;i++){const x=X0+i*G,z=Z0+j*G;if(inWater(x,z)||R.some(r=>x>r.x-1.5&&x<r.x+r.w+1.5&&z>r.z-1.5&&z<r.z+r.h+1.5))wall[j*W+i]=1}
const cell=p=>Math.max(0,Math.min(D-1,Math.round((p.z-Z0)/G)))*W+Math.max(0,Math.min(W-1,Math.round((p.x-X0)/G)));
function route(a,b){const s=cell(a),t=cell(b),from=new Int32Array(W*D).fill(-1),q=[t];from[t]=t;
 for(let h=0;h<q.length&&from[s]<0;h++){const c=q[h],i=c%W;for(const o of [1,-1,W,-W,W+1,W-1,-W+1,-W-1]){const n=c+o;if(n<0||n>=W*D||from[n]>=0||Math.abs(n%W-i)>1||(wall[n]&&n!=s))continue;from[n]=c;q.push(n)}}
 const out=[];for(let c=s;from[c]>=0&&c!=t;c=from[c])out.push({x:X0+c%W*G,z:Z0+(c/W|0)*G});out.push(b);return out}
const am=new THREE.MeshBasicMaterial({color:'#ffd600',depthTest:false,transparent:true,opacity:.85}),shape=new THREE.Shape([[1,0],[-.6,.9],[-.2,0],[-.6,-.9]].map(p=>new THREE.Vector2(...p)));
const chev=[...Array(8)].map(()=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(shape),am);m.rotation.order='YXZ';m.rotation.x=-Math.PI/2;m.renderOrder=9;sc.add(m);return m});
let path=[],pt=0,goal=null;
// ---- layout
add(`<style>#left{position:fixed;left:8px;top:calc(8px + env(safe-area-inset-top,0px));width:236px;z-index:5}#left #hud{position:static;max-width:none;border:1px solid #f28c1866;border-radius:14px}#law{position:static!important}
.bar{display:flex;align-items:center;gap:6px;margin:4px 0;font:12px Georgia}.bar i{flex:1;height:11px;background:#0008;border-radius:6px;overflow:hidden}.bar b{display:block;height:100%;box-shadow:inset 0 4px 3px #fff6}
#dock{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}#dock button,.rb,.act{position:static;width:52px;height:52px;margin:0;border-radius:16px;border:1px solid #ffd9a0;background:linear-gradient(#6b4a30,#24170e);box-shadow:0 4px 0 #0d0805,0 6px 10px #0008,inset 0 2px 2px #fff5;font-size:25px;color:#fff3dc;padding:0;filter:drop-shadow(0 1px 1px #000)}
.rb{position:fixed}#dock button:active,.act:active{transform:translateY(3px);box-shadow:none}#req{top:120px!important;left:252px!important}
.act{position:fixed;right:14px;width:62px;height:62px;border-radius:50%;z-index:6}#punch{bottom:142px}#shoot{bottom:142px;right:90px}#lu{bottom:220px}#ld{bottom:220px;right:90px}
.sheet{display:none;position:fixed;inset:0;margin:auto;z-index:25;background:#1c130df5;border:2px solid var(--saffron);border-radius:14px;padding:14px;width:min(340px,90vw);height:fit-content}.sheet button{padding:8px 12px;margin-left:8px}#big{width:min(94vw,86vh);height:auto;padding:6px}#big canvas{position:static;width:100%;height:auto}#mm{pointer-events:auto;cursor:pointer}</style>
<div id="left"><div id="dock"></div></div><div id="bag" class="sheet"></div><div id="big" class="sheet"><canvas width="660" height="710"></canvas></div>
<button class="act" id="punch">👊</button><button class="act" id="shoot">🔫</button><button class="act" id="lu">▲</button><button class="act" id="ld">▼</button>`);
const dock=$('dock');$('left').prepend($('hud'));
const bars=document.createElement('div');bars.innerHTML='<div class="bar">❤️<i><b id="hb1"></b></i></div><div class="bar">⛽<i><b id="fb1"></b></i></div>';$('money').after(bars);hp.style.display='none';$('hud').appendChild($('law'));
const hm=$('hud').appendChild(document.createElement('div'));hm.style.cssText='font-size:12px;color:#4df3ff';
const bb=document.createElement('button');bb.textContent='🎒';const hc=document.createElement('button');hc.textContent='🚁';
[$('bell'),$('gbtn'),eb,bb,rb2,hc].forEach(b=>{b.removeAttribute('style');b.className='';dock.appendChild(b)});
$('bell').insertAdjacentText('afterbegin','🔔');$('bell').querySelector('svg').remove();$('bell').style.position='relative';
eb.innerHTML='🚪';eb.setAttribute('aria-label','Get in or out (E)');rb2.textContent='📻';
$('honk').textContent='📣';$('view').textContent='📷';
const items=()=>{$('bag').innerHTML='<b>🎒 Bag (4 of each)</b><p>🍛 Food '+bag.food+'/4<button data-a="eat">Eat</button></p><p>🔫 Gun '+bag.gun+'/4</p><p>🔸 Bullets '+bag.bullets+'/4</p><button data-a="x">Close</button>'};
bb.onclick=()=>{items();$('bag').style.display='block'};
$('bag').onclick=e=>{const a=e.target.dataset.a;if(a=='x')$('bag').style.display='none';if(a=='eat'&&bag.food){bag.food--;health=Math.min(100,health+35);items()}};
hc.onclick=()=>{track=!track;say(track?'Helicopter mission: follow the arrows':'Helicopter mission paused')};
const tap=(id,f)=>$(id).onpointerdown=e=>{e.preventDefault();f()};tap('punch',punch);tap('shoot',shoot);
[['lu','u'],['ld','d']].forEach(([id,k])=>{const b=$(id);b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);lift[k]=1};b.onpointerup=b.onpointercancel=()=>lift[k]=0});
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.key.toLowerCase();if(k=='f')punch();if(k=='x')shoot()});
// ---- full map
let was=false;
function bigMap(){const c=$('big').firstChild,x=c.getContext('2d'),dot=(p,col,t)=>{x.fillStyle=col;x.beginPath();x.arc(p.x+420,p.z+260,7,0,7);x.fill();if(t){x.font='bold 15px Georgia';x.fillStyle='#fff';x.fillText(t,p.x+429,p.z+265)}};
 x.drawImage(MB,0,0);x.strokeStyle='#ffd600';x.lineWidth=4;x.beginPath();path.forEach(p=>x.lineTo(p.x+420,p.z+260));x.stroke();
 CITIES.forEach(c=>dot({x:c.ox+c.s*15,z:c.oz+c.s*15},'#0000',c.n));HEAL.forEach(h=>dot(h,'#ff5a5a'));dot(PAD,'#4df3ff','Helipad');if(goal)dot(goal,'#ffd600');dot(me(),'#fff','You')}
tap('mm',()=>{was=paused;paused=true;bigMap();$('big').style.display='block'});tap('big',()=>{paused=was;$('big').style.display='none'});
hooks.push(dt=>{if(!started)return;const w=me();
 window.ride=ride;rotor.rotation.y+=dt*(fly?25:0);heli.position.set(H.x,H.y,H.z);heli.rotation.y=-H.a;
 swing-=dt;if(man.on&&swing>0)legs[1].rotation.z=1.6;
 if(ride){driver.g.visible=false;rider.g.visible=false;if(ride.type=='cycle')fuel=V.tank}
 if(!fly&&(man.on||Math.abs(car.v)<1)&&health<100&&HEAL.some(h=>d2(h.x,h.z,w.x,w.z)<10)){health=Math.min(100,health+25*dt);if(health==100)say('Health restored')}
 const r=RINGS[leg];ring.visible=fly;ring.position.set(r[0],leg<3?20:1,r[1]);ring.rotation.x=leg<3?0:Math.PI/2;ring.rotation.y+=leg<3?dt:0;
 if(fly&&d2(H.x,H.z,r[0],r[1])<8&&(leg<3?Math.abs(H.y+2-20)<10:H.y<1)){beep(880,.2);if(++leg>3){leg=0;track=false;money+=2000;say('Helicopter mission done! +₹2000')}else say('Ring '+leg+' of 3 cleared')}
 hm.textContent=track?'🚁 '+(!fly?'Go to the helipad and board':leg<3?'Fly through ring '+(leg+1)+' of 3 (mid height)':'Land on the helipad'):'';
 goal=state=='pickup'&&pax?pax:state=='drop'?dest:track?(fly?{x:r[0],z:r[1]}:PAD):{x:mark.position.x,z:mark.position.z};
 if((pt-=dt)<0){pt=.7;path=fly?[goal]:(window.roadRoute||route)(w,goal)}
 let n=0,acc=0,need=6,px=w.x,pz=w.z;for(const q of path){const L=d2(q.x,q.z,px,pz);while(L&&n<8&&acc+L>=need){const u=(need-acc)/L,m=chev[n++];m.position.set(px+(q.x-px)*u,fly?H.y:.5,pz+(q.z-pz)*u);m.rotation.y=-Math.atan2(q.z-pz,q.x-px);need+=4.5}acc+=L;px=q.x;pz=q.z}
 chev.forEach((m,i)=>m.visible=i<n);
 $('hb1').style.cssText='width:'+health+'%;background:'+(health<30?'#e53935':'#43c463');$('fb1').style.cssText='width:'+Math.min(100,fuel/V.tank*100)+'%;background:#38bdf8';
 $('punch').style.display=man.on&&!fly?'':'none';$('shoot').style.display=bag.gun?'':'none';$('lu').style.display=$('ld').style.display=fly?'':'none'});
})();
