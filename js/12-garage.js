// garage: vehicles and upgrades
const FLEET=[{id:'auto',n:'Classic auto',p:0,max:22,acc:13,turn:1.7,tank:100,c:['#f2c200','#1f6b3a']},
 {id:'erick',n:'Electric rickshaw',p:600,max:20,acc:18,turn:1.9,tank:170,c:['#2f8fd0','#e8e8e8']},
 {id:'royal',n:'Royal auto',p:1500,max:28,acc:17,turn:1.8,tank:130,c:['#8b1230','#d4a017']},
 {id:'hatch',n:'Hatchback car',p:3000,max:33,acc:19,turn:1.7,tank:160,car:'#d62828'},
 {id:'suv',n:'SUV',p:6000,max:38,acc:23,turn:1.6,tank:220,car:'#23262d'}];
const UPS=[{id:'engine',n:'Faster engine',p:500},{id:'brakes',n:'Better brakes',p:350},{id:'horn',n:'Loud horn',p:250},{id:'music',n:'Music system (happier riders)',p:400}];
let owned={auto:1},using='auto';
try{const d=JSON.parse(localStorage.getItem('kashi-save'));if(d){owned=d.owned;using=d.using;money=d.money}}catch(e){}
const save=()=>{try{localStorage.setItem('kashi-save',JSON.stringify({owned,using,money}))}catch(e){}};
// private paint so repainting never recolours the city
const autoParts=[...rick.children],paint=[[],[]];
['#f2c200','#1f6b3a'].forEach((hex,i)=>{const ref=M(hex).color.getHex();rick.traverse(m=>{if(m.isMesh&&m.material.color.getHex()==ref){m.material=m.material.clone();paint[i].push(m.material)}})});
const cars={},carWheels=[];
function buildCar(v){const g=new THREE.Group(),suv=v.id=='suv',er=v.id=='erick',r=er?.36:suv?.54:.46;
 const wh=(x,z,w)=>carWheels.push(wheel(r,w,x,r,z,g));
 if(er){const b='#1479c9',s=M('#dfe5ea',.3,{metalness:.7});box(3.3,.25,1.7,b,-.4,.65,0,g);box(1.4,.7,1.75,b,-1.4,1,0,g);ext([[1.2,.6],[2,.6],[2.15,1.5,1.7,1.65],[1.4,1.6]],1.2,b,g);
  [[1.35,.62],[-.2,.82],[-1.95,.82]].forEach(p=>[-p[1],p[1]].forEach(z=>box(.07,1.7,.07,s,p[0],1.75,z,g)));box(3.7,.1,1.9,'#f4f6f8',-.3,2.65,0,g);[-.7,.7].forEach(z=>box(2.8,.06,.06,s,-.5,2.85,z,g));box(.9,.45,1.2,'#1f9d55',-.3,.55,0,g);box(.5,.15,1.3,'#333',-1.3,1.45,0,g);wh(1.95,0,.2);wh(-1.35,-.95,.2);wh(-1.35,.95,.2)}
 else{const paint=M(v.car,.18,{metalness:.75}),glass=M('#8fb8d8',.05,{metalness:.6,transparent:true,opacity:.28,depthWrite:false});
  const body=ext([[-2.35,.45],[2.45,.45],[2.75,.55,2.7,.95],[2.5,1.15,1.2,1.28],[-1.7,1.32],[-2.4,1.3,-2.4,.9]],2.05,v.car,g);body.material=paint;
  ext([[-1.75,1.3],[-1.2,2.2,-.6,2.28],[.35,2.28],[.8,2.2,1.35,1.3]],1.75,'#000',g).material=glass;
  box(1.35,.09,1.8,paint,-.15,2.33,0,g);[-.9,.9].forEach(z=>{box(.08,1,.08,paint,-.2,1.8,z,g);box(3,.05,.05,'#e8e8e8',-.2,1.32,z*1.16,g);box(.25,.18,.3,paint,1.15,1.42,z*1.3,g)});
  box(.1,.3,1.1,'#111',2.68,.75,0,g);[-.7,.7].forEach(z=>{box(.1,.13,.5,M('#fff',.2,{emissive:'#fff3c0'}),2.66,.98,z,g);box(.08,.14,.55,M('#f22',.3,{emissive:'#900'}),-2.42,1.05,z,g)});
  if(suv)box(1.6,.07,1.4,'#999',-.2,2.46,0,g);const st=new THREE.Mesh(new THREE.TorusGeometry(.25,.04,8,24),M('#111'));st.position.set(.85,1.4,-.4);st.rotation.y=Math.PI/2;g.add(st);
  [[-1.45,-1.05],[-1.45,1.05],[1.65,-1.05],[1.65,1.05]].forEach(p=>wh(p[0],p[1],.36))}
 rick.add(g);return g}
function apply(){const v=FLEET.find(f=>f.id==using)||FLEET[0];
 V.max=v.max*(owned.engine?1.2:1);V.acc=v.acc*(owned.engine?1.2:1);V.turn=v.turn;V.tank=v.tank;fuel=Math.min(fuel,V.tank);
 autoParts.forEach(o=>o.visible=!(v.car||v.id=='erick'));
 if((v.car||v.id=='erick')&&!cars[v.id])cars[v.id]=buildCar(v);
 for(const k in cars)cars[k].visible=k==v.id;
 if(v.c)v.c.forEach((c,i)=>paint[i].forEach(m=>m.color.copy(M(c).color)))}
const oldHonk=honk;honk=()=>{oldHonk();if(owned.horn&&started){beep(300,.5,'sawtooth',.1);cows.forEach(c=>{if(!c.chase&&Math.hypot(c.x-car.x,c.z-car.z)<80)c.p=3});peds.forEach(p=>{if(Math.hypot(p.x-car.x,p.z-car.z)<60)p.p=2})}};
document.head.insertAdjacentHTML('beforeend','<style>#gbtn{position:fixed;left:68px;top:150px;width:48px;height:48px;border-radius:50%;background:var(--panel);border:2px solid var(--saffron);font-size:22px;z-index:5}#gar{display:none;position:fixed;inset:0;margin:auto;width:min(420px,92vw);height:fit-content;max-height:85vh;overflow:auto;background:#1c130d;color:#fff3dc;border:2px solid var(--saffron);border-radius:10px;padding:16px;z-index:20;font:15px Georgia}#gar button{float:right;padding:6px 12px}#gar p{clear:both;padding-top:6px}</style>');
document.body.insertAdjacentHTML('beforeend','<button id="gbtn" aria-label="Garage (G)" title="Garage (G)">🔧</button><div id="gar"></div>');
function garage(){const row=(o,label)=>`<p>${o.n} <button data-id="${o.id}">${label}</button></p>`;
 $('gar').innerHTML=`<button data-id="close">Close</button><h3>Garage: ₹${money}</h3><h4>Vehicles</h4>`+FLEET.map(v=>row(v,using==v.id?'Driving':owned[v.id]?'Drive':'Buy ₹'+v.p)).join('')+'<h4>Upgrades</h4>'+UPS.map(v=>row(v,owned[v.id]?'Fitted':'Buy ₹'+v.p)).join('')}
function toggle(){paused=!paused;$('gar').style.display=paused?'block':'none';if(paused){for(const k in K)K[k]=0;car.v=0;garage()}}
$('gbtn').onclick=toggle;addEventListener('keydown',e=>{if(e.key.toLowerCase()=='g')toggle()});
$('gar').onclick=e=>{const id=e.target.dataset.id;if(!id)return;if(id=='close')return toggle();
 const v=FLEET.find(f=>f.id==id),o=v||UPS.find(f=>f.id==id);
 if(!owned[id]){if(money<o.p){e.target.textContent='Need ₹'+(o.p-money)+' more';return}money-=o.p;owned[id]=1}
 if(v){using=id;apply();fuel=Math.max(fuel,V.tank*.5)}else apply();
 if(owned.brakes)V.brk=58;$('money').textContent='₹'+money;save();garage()};
apply();fuel=V.tank;if(owned.brakes)V.brk=58;$('money').textContent='₹'+money;
let tune=0,note=0,saveT=0;
hooks.push(dt=>{carWheels.forEach(w=>w.rotation.z-=car.v*dt/.45);
 if((saveT+=dt)>3){saveT=0;save()}
 if(owned.music&&started&&(tune+=dt)>.45){tune=0;beep([392,440,523,440,587,523,440,330][note++%8],.2,'triangle',.025)}});
