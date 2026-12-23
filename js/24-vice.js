// visible two-wheel rider, FM tuner, sounds, drift, foot police, neon city
(()=>{
const d2=(a,b,c,d)=>Math.hypot(a-c,b-d),two=()=>window.ride&&/cycle|bike/.test(ride.type);
// ---- rider on cycle and bike
const bk=new THREE.Group(),bl=makeHuman(bk,'#8d5a3b');bk.scale.setScalar(.75);bk.position.set(-.3,.38,0);rick.add(bk);let ped=0;
// ---- sound
let nb,skid;const ac=()=>actx=actx||new (window.AudioContext||window.webkitAudioContext)();
function hiss(f,q){const a=ac();if(!nb){nb=a.createBuffer(1,22050,22050);const d=nb.getChannelData(0);for(let i=0;i<22050;i++)d[i]=Math.random()*2-1}
 const s=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain();s.buffer=nb;s.loop=true;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b);b.connect(g);g.connect(a.destination);s.start();return{s,g,b}}
function tone(f,end,d,v,type,when){const a=ac(),t=a.currentTime+(when||0),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d)}
function burst(f,d,v,when){const h=hiss(f,1),t=ac().currentTime+(when||0);h.g.gain.setValueAtTime(v,t);h.g.gain.exponentialRampToValueAtTime(.001,t+d);h.s.stop(t+d)}
const beep0=beep;beep=(f,d,t,v)=>{if(f!=420)return beep0(f,d,t,v);try{[392,494,398].forEach(n=>tone(n,n*.99,.2,.07,'sawtooth'))}catch(e){}};
window.thud=hit=>{try{if(hit){tone(160,45,.16,.5,'sine');burst(900,.09,.6)}else burst(2200,.12,.12)}catch(e){}};
let sub2,rev=0;
// ---- FM radio with tuner
const ST=[[91.1,'Ghat FM',84,[0,3,5,7,10,7,5,3],'sine'],[94.3,'Vice Wave',112,[0,0,12,7,10,7,3,5],'sawtooth'],[98.3,'Banaras Raga',72,[0,1,4,5,7,8,11,12],'triangle'],[104,'Highway Beats',128,[0,7,3,7,5,10,7,12],'square']];
document.body.insertAdjacentHTML('beforeend','<div id="fm" class="sheet"><b>📻 FM <span id="fq"></span></b><input id="tune" type="range" min="88" max="108" step="0.1" value="94.3" style="width:100%;margin:14px 0;accent-color:#ff4fa3"><p id="sn"></p><p><label>Play your own song <input id="song" type="file" accept="audio/*" style="max-width:100%"></label></p><button id="pow">Radio off</button><button id="fmx">Close</button></div><div id="stars" style="position:fixed;left:50%;top:8px;transform:translateX(-50%);color:#ffd600;font-size:26px;text-shadow:0 2px 4px #000;pointer-events:none"></div><div id="ban" style="display:none;position:fixed;left:0;right:0;top:36%;text-align:center;font:italic bold 46px Georgia;color:#ff4fa3;text-shadow:3px 3px 0 #22d3ee,0 4px 12px #000;pointer-events:none;z-index:40"></div><style>#money{color:#ff6fb5!important;font-style:italic;text-shadow:2px 2px 0 #0e7490}#left #hud{border-color:#ff4fa3}</style>');
let on=false,freq=94.3,nt=0,step=0,stat2,song=null;
const station=()=>ST.find(s=>Math.abs(s[0]-freq)<.35);
function label(){const s=station();$('fq').textContent=freq.toFixed(1)+' MHz';$('sn').textContent=!on?'Radio is off':song?'Playing your song':s?'Now playing: '+s[1]:'Static. Keep tuning (91.1, 94.3, 98.3, 104.0)';$('pow').textContent=on?'Radio off':'Radio on'}
function power(v){on=v;try{ac().resume();if(!stat2)stat2=hiss(3000,.5);if(song)v?song.play():song.pause()}catch(e){}label()}
rb2.onclick=()=>{$('fm').style.display='block';power(true)};$('fmx').onclick=()=>$('fm').style.display='none';
$('pow').onclick=()=>power(!on);$('tune').oninput=e=>{freq=+e.target.value;if(song){song.pause();song=null}label()};
$('song').onchange=e=>{const f=e.target.files[0];if(!f)return;if(song)song.pause();song=new Audio(URL.createObjectURL(f));song.loop=true;power(true)};
function music(){const s=station();if(stat2)stat2.g.gain.value=on&&!s&&!song?.05:0;if(!on||!s||song){nt=0;return}
 const a=ac(),len=30/s[2];if(nt<a.currentTime)nt=a.currentTime+.05;
 while(nt<a.currentTime+.25){const w=nt-a.currentTime,n=s[3][(step+(step>>5))%8],f=220*Math.pow(2,n/12),i=step%8;
  tone(f*2,f*2,len*.9,.05,s[4],w);if(i%2==0){tone(f/2,f/2,len*1.6,.1,'triangle',w)}if(i%4==0)tone(140,40,.14,.25,'sine',w);if(i%4==2)burst(1800,.1,.14,w);burst(8000,.03,.05,w);
  if(i==0)[0,4,7].forEach(k=>{const c=220*Math.pow(2,(s[3][0]+k)/12);tone(c,c,len*7,.02,'sine',w)});nt+=len;step++}}
// ---- drift and skid marks
const sg=new THREE.PlaneGeometry(.9,.22),sm=new THREE.MeshBasicMaterial({color:'#111',transparent:true,opacity:.5,depthWrite:false}),marks=[...Array(160)].map(()=>{const m=new THREE.Mesh(sg,sm);m.rotation.order='YXZ';m.rotation.x=-Math.PI/2;m.visible=false;sc.add(m);return m});let mi=0,slip=0;
// ---- police on foot
const cops=window.cops=[0,1,2].map(()=>{const g=new THREE.Group(),l=makeHuman(g,'#a4693f');g.children.forEach(o=>{if(o.isMesh&&o.position.y>1.2&&o.position.y<1.65&&o.geometry.type=='CylinderGeometry')o.material=M('#a08a52')});ell(.24,.1,.24,M('#6b5a2c'),0,2.25,0,g);box(.14,.1,.5,'#111',0,1,0,g);g.visible=false;sc.add(g);return{g,l,x:0,z:0,dead:1e9,out:false,t:0,p:0,hp:0}});
const blocked=(x,z)=>R.some(r=>x>r.x-.4&&x<r.x+r.w+.4&&z>r.z-.4&&z<r.z+r.h+.4);
let grab=0,far=0;const pol=police;
police=dt=>{const foot=cop.on&&man.on&&!window.fly;
 if(!foot){cops.forEach(c=>{c.out=c.g.visible=false;c.dead=1e9});if(cop.on){cop.g.visible=true;if(cop.x>9e4){const q=trail[Math.max(0,trail.length-30)]||car;cop.x=q.x;cop.z=q.z;cop.i=Math.max(0,trail.length-30)}}return pol(dt)}
 cop.g.visible=false;cop.x=cop.z=1e5;let near1=1e9;
 cops.forEach((c,i)=>{if(!c.out){let k=0,a;do{a=rnd(0,6.3);c.x=man.x+Math.cos(a)*(16+i*3);c.z=man.z+Math.sin(a)*(16+i*3)}while(blocked(c.x,c.z)&&k++<20);c.out=c.g.visible=true;c.dead=c.hp=0}
  if(c.dead){c.g.position.set(c.x,.2,c.z);return}
  const dx=man.x-c.x,dz=man.z-c.z,d=Math.hypot(dx,dz)||1,s=d>1.2?4.8*dt:0;near1=Math.min(near1,d);
  const x=c.x+dx/d*s,z=c.z+dz/d*s;if(!blocked(x,z)){c.x=x;c.z=z}else if(!blocked(x,c.z))c.x=x+0;else if(!blocked(c.x,z))c.z=z;
  c.t+=s*2.2;const w=Math.sin(c.t)*.9;c.l.forEach((l,j)=>l.rotation.z=[w,-w,-w,w][j]);c.g.position.set(c.x,Math.abs(Math.sin(c.t))*.1,c.z);c.g.rotation.set(0,Math.atan2(-dz,dx),-.12)});
 grab=near1<1.8?grab+dt:0;far=near1>45?far+dt:0;
 if(grab>1.5){calm();money=Math.max(0,money-300);say('Busted! Police fined you ₹300')}else if(far>6){calm();say('You escaped the police')}};
// ---- banners
let bt=0;const say0=say;say=t=>{say0(t);const b=/^Busted/.test(t)?'BUSTED':/(Mission|Job) done|mission done/.test(t)?'MISSION PASSED':'';if(b){$('ban').textContent=b;$('ban').style.display='block';bt=3}};
// ---- neon rooftops and palms
const cols=['#ff2d95','#22d3ee','#a855f7','#facc15'],nm=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial(),R.length*2),o=new THREE.Object3D();let n=0;
R.forEach((r,i)=>{const h=new THREE.Box3();const hit=sc.children.find(m=>m.isMesh&&m.geometry.type=='BoxGeometry'&&d2(m.position.x,m.position.z,r.x+r.w/2,r.z+r.h/2)<.5&&m.geometry.parameters.height>5);if(!hit)return;
 [r.z-.15,r.z+r.h+.15].forEach(z=>{o.position.set(r.x+r.w/2,hit.geometry.parameters.height-.7,z);o.scale.set(r.w*.9,.18,.12);o.updateMatrix();nm.setMatrixAt(n,o.matrix);nm.setColorAt(n++,new THREE.Color(cols[i%4]))})});nm.count=n;nm.frustumCulled=false;sc.add(nm);
const spots=[];for(let i=0;i<900&&spots.length<90;i++){const p=pick(road),a=rnd(0,6.3),x=p.x+Math.cos(a)*11,z=p.z+Math.sin(a)*11;if(!near(x,z,9.5)&&!blocked(x,z)&&!RIV.some(r=>Math.abs(z-r)<13)&&x<188)spots.push({x,z})}
const tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(.18,.32,7,7),M('#8a6240',1),spots.length),lf=new THREE.InstancedMesh(new THREE.ConeGeometry(.55,3.6,4),M('#1f9d63',.8),spots.length*7);
spots.forEach((p,i)=>{o.scale.set(1,1,1);o.rotation.set(0,0,0);o.position.set(p.x,3.5,p.z);o.updateMatrix();tr.setMatrixAt(i,o.matrix);
 for(let k=0;k<7;k++){const a=k*.9;o.position.set(p.x+Math.cos(a)*1.5,6.9,p.z+Math.sin(a)*1.5);o.rotation.set(0,-a,-1.85);o.scale.set(1,1,.25);o.updateMatrix();lf.setMatrixAt(i*7+k,o.matrix)}poles.push({x:p.x,z:p.z,r:.3})});
tr.frustumCulled=lf.frustumCulled=false;sc.add(tr,lf);
// ---- per frame
hooks.push(dt=>{if(!started)return;const v=Math.abs(car.v),driving=!man.on&&!window.fly;
 music();
 bk.visible=!!two()&&driving&&view==1;if(two()){driver.g.visible=false;if(ride.type=='cycle')ped+=car.v*dt*1.6;const w=ride.type=='cycle'?Math.sin(ped)*.4:0;bl.forEach((l,i)=>l.rotation.z=[1.1+w,1.2,1.1-w,1.2][i])}
 if(eo){if(!sub2){sub2=ac().createOscillator();sub2.type='square';const g=ac().createGain();g.gain.value=.5;sub2.connect(g);g.connect(eg);sub2.start();skid=hiss(1400,6)}
  const gear=Math.min(4,v/8|0),rpm=gear==4?1:(v%8)/8;rev+=((K.gas?1:0)-rev)*Math.min(1,dt*4);const f=42+gear*9+rpm*70+rev*14;
  const quiet=!driving||(window.ride&&ride.type=='cycle');eo.frequency.value=f;sub2.frequency.value=f/2;eg.gain.value=quiet?0:.025+rev*.035;if(window._lf)window._lf.frequency.value=f/4}
 const drift=driving&&v>12&&Math.abs(st)>.55&&(K.brake||v>22);slip+=((drift?1:0)-slip)*Math.min(1,dt*5);
 if(slip>.1){const k=-st*slip*v*.16*dt;drive(car.x-Math.sin(car.a)*k,car.z+Math.cos(car.a)*k,car.a+st*slip*.7*dt)}
 if(skid){skid.g.gain.value=drift?.16*slip:0;skid.b.frequency.value=1200+v*20}
 if(drift)[-.8,.8].forEach(k=>{const m=marks[mi++%160];m.position.set(car.x-Math.cos(car.a)*1.4-Math.sin(car.a)*k,.2,car.z-Math.sin(car.a)*1.4+Math.cos(car.a)*k);m.rotation.y=-car.a;m.visible=true});
 peds.concat(cops).forEach(p=>{if(p.dead&&p.dead<1e8){p.fall=Math.min(1,(p.fall||0)+dt*2.5);p.g.rotation.z=p.fall*p.fall*Math.PI/2}else p.fall=0});
 $('stars').textContent=cop.on?'★★★':'';if(bt>0&&(bt-=dt)<=0)$('ban').style.display='none'});
const rr=rd.render.bind(rd);rd.render=(s,c)=>{if(two())rick.rotation.x=st*.3*Math.min(1,Math.abs(car.v)/15);if(man.on&&!window.fly){const w=K.gas||K.brake;hero.position.y=w?Math.abs(Math.sin(man.t))*.12:0;hero.rotation.z=w?-.1:0}rr(s,c)};
})();
