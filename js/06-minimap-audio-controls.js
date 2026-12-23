// ---------- minimap ----------
const mm=$('mm'),mx=mm.getContext('2d'),MB=mk(640,190,x=>{x.translate(400,0);x.fillStyle='#4f5c33';x.fillRect(-400,0,640,190);x.fillStyle='#2f6f8c';x.fillRect(-140,0,70,190);x.fillRect(190,0,50,190);x.fillStyle='#9a835f';x.fillRect(0,0,190,190);x.fillRect(-400,0,190,190);x.fillStyle='#ccc';x.fillRect(-215,90,220,10);x.fillStyle='#5a4228';R.forEach(r=>x.fillRect(r.x,r.z,r.w,r.h))});
function drawMap(){const k=1.7,c=130,th=-Math.PI/2-car.a;mx.clearRect(0,0,260,260);mx.save();mx.fillStyle='#1c130d';mx.fillRect(0,0,260,260);
 mx.translate(c,c);mx.rotate(th);mx.scale(k,k);mx.translate(-car.x,-car.z);mx.drawImage(MB,-420,-260);
 const tg=state=='pickup'?pax:dest,col=state=='pickup'?'#ffd600':'#ff5a28';
 if(tg){mx.fillStyle=col;mx.beginPath();mx.arc(tg.x,tg.z,4,0,7);mx.fill();mx.strokeStyle='#fff';mx.lineWidth=1;mx.stroke()}
 mx.fillStyle='#fff';cows.forEach(w=>{mx.fillRect(w.x-1,w.z-1,2,2)});
 if(cop.on){mx.fillStyle='#3060ff';mx.fillRect(cop.x-3,cop.z-3,6,6)}
 mx.restore();
 mx.fillStyle='#fff';mx.beginPath();mx.moveTo(c,c-10);mx.lineTo(c-6,c+7);mx.lineTo(c+6,c+7);mx.closePath();mx.fill();mx.strokeStyle='#f28c18';mx.lineWidth=2;mx.stroke();
 if(tg){const dx=tg.x-car.x,dz=tg.z-car.z,sx=(dx*Math.cos(th)-dz*Math.sin(th))*k,sy=(dx*Math.sin(th)+dz*Math.cos(th))*k;
  if(Math.abs(sx)>c-12||Math.abs(sy)>c-12){const m=Math.max(Math.abs(sx),Math.abs(sy))/(c-14);mx.fillStyle=col;mx.beginPath();mx.arc(c+sx/m,c+sy/m,8,0,7);mx.fill();mx.strokeStyle='#fff';mx.lineWidth=2;mx.stroke()}}
 mx.strokeStyle='#fff';mx.font='bold 14px Georgia';mx.fillStyle='#fff';mx.fillText('N',8,18)}
// ---------- audio ----------
let actx,eo,eg,lg;function beep(f,d,t,v){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();o.type=t||'square';o.frequency.value=f;g.gain.value=v||.06;o.connect(g);g.connect(actx.destination);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+d*1.5);o.start();o.stop(actx.currentTime+d*1.5);if(f==420){const h=actx.createOscillator();h.type=o.type;h.frequency.value=523;h.connect(g);h.start();h.stop(actx.currentTime+d)}}catch(e){}}
function engine(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();eo=actx.createOscillator();eo.type='sawtooth';const lp=actx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=260;eg=actx.createGain();eg.gain.value=.03;
 const lf=actx.createOscillator();lf.frequency.value=9;lg=actx.createGain();lg.gain.value=.02;lf.connect(lg);lg.connect(eg.gain);eo.connect(lp);lp.connect(eg);eg.connect(actx.destination);eo.start();lf.start();window._lf=lf}catch(e){}}
// ---------- controls ----------
const K={gas:0,brake:0,l:0,r:0},km={ArrowUp:'gas',w:'gas',ArrowDown:'brake',s:'brake',ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r'};
let view=0;
addEventListener('keydown',e=>{if(km[e.key])K[km[e.key]]=1;const k=e.key.toLowerCase();if(k===' '||k=='h')honk();if(k=='c')view=1-view});
addEventListener('keyup',e=>{if(km[e.key])K[km[e.key]]=0});
['gas','brake'].forEach(id=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);K[id]=1;b.classList.add('on')});
 ['pointerup','pointercancel'].forEach(t=>b.addEventListener(t,()=>{K[id]=0;b.classList.remove('on')}))});
$('honk').addEventListener('pointerdown',e=>{e.preventDefault();honk()});
$('view').addEventListener('pointerdown',e=>{e.preventDefault();view=1-view});
let lite=false;$('gfx').addEventListener('pointerdown',e=>{e.preventDefault();lite=!lite;sun.castShadow=!lite;rd.setPixelRatio(lite?.8:Math.min(devicePixelRatio||1,1.25));rs();$('gfx').textContent=lite?'Full':'Lite'});
let wa=0,held=false,w0=0,wb=0;const wl=$('wheel');
function ang(e){const r=wl.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/Math.PI}
wl.addEventListener('pointerdown',e=>{e.preventDefault();wl.setPointerCapture(e.pointerId);held=true;w0=ang(e);wb=wa});
wl.addEventListener('pointermove',e=>{if(!held)return;let d=ang(e)-w0;if(d>180)d-=360;if(d<-180)d+=360;wa=Math.max(-135,Math.min(135,wb+d))});
['pointerup','pointercancel'].forEach(t=>wl.addEventListener(t,()=>held=false));
