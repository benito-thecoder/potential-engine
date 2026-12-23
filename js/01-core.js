window.onerror=function(m,s,l){window.__err=m+' (line '+l+')';var d=document.getElementById('err')||document.body.appendChild(document.createElement('div'));d.id='err';d.style.cssText='position:fixed;left:8px;right:8px;top:8px;z-index:99;background:#7a1010;color:#fff;padding:10px;border-radius:6px;font:13px monospace';d.textContent='Game error: '+m+' (line '+l+')'};
const $=id=>document.getElementById(id),S=190,C=k=>k*30+5,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const rd=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
rd.setPixelRatio(Math.min(devicePixelRatio||1,1.25));rd.outputEncoding=THREE.sRGBEncoding;rd.toneMapping=THREE.ACESFilmicToneMapping;rd.toneMappingExposure=.95;
rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;document.body.prepend(rd.domElement);
const AN=rd.capabilities.getMaxAnisotropy(),HZ='#ff9c8f';
const sc=new THREE.Scene();sc.fog=new THREE.Fog(HZ,45,190);
const cam=new THREE.PerspectiveCamera(74,1,.1,600);
function rs(){rd.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',rs);rs();
// ---------- procedural textures ----------
function mk(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c}
function tex(c,rx,ry){const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.encoding=THREE.sRGBEncoding;t.anisotropy=AN;return t}
function noise(x,w,h,n,a){for(let i=0;i<n;i++){x.fillStyle='rgba('+(Math.random()<.5?'0,0,0':'255,255,255')+','+Math.random()*a+')';x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3)}}
function facade(base){return mk(256,256,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);
 for(let i=0;i<50;i++){x.fillStyle='rgba(0,0,0,'+Math.random()*.07+')';x.fillRect(Math.random()*w,0,Math.random()*28,h)}
 for(let r=0;r<2;r++)for(let c=0;c<2;c++){const X=c*128+34,Y=r*128+28;
  x.fillStyle='rgba(0,0,0,.22)';x.fillRect(X-4,Y-4,68,88);
  x.fillStyle='#24170f';x.beginPath();x.moveTo(X,Y+80);x.lineTo(X,Y+16);x.arc(X+30,Y+16,30,Math.PI,0);x.lineTo(X+60,Y+80);x.fill();
  x.fillStyle=Math.random()<.5?'#2e6b57':'#8a3b2a';x.fillRect(X+2,Y+22,26,56);x.fillRect(X+32,Y+22,26,56);
  x.fillStyle='#eadfc4';x.fillRect(X-8,Y+80,76,7);
  if(Math.random()<.45){x.fillStyle=pick(['#d33','#39c','#fc3','#3a6','#e8e']);x.fillRect(X+6,Y+86,42,14)}}
 x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,0,w,4);x.fillRect(0,126,w,4);noise(x,w,h,700,.12)})}
function cobble(hue,l){return mk(256,256,(x,w,h)=>{x.fillStyle='#6d5a42';x.fillRect(0,0,w,h);for(let i=0;i<14;i++)for(let j=0;j<14;j++){x.fillStyle='hsl('+hue+','+(14+Math.random()*10)+'%,'+(l+Math.random()*14)+'%)';x.fillRect(i*18+(j%2)*7,j*18,16,16)}noise(x,w,h,1500,.16)})}
const roadT=tex(cobble(32,40),(S+60)/9,(S+60)/9),stoneT=tex(cobble(40,62),1,S/9);
const fm=['#e8b45a','#d98794','#6fa3cf','#ecd5a8','#cf6a4f','#8fbf7a','#b99bd3','#e7a05a'].map(c=>tex(facade(c),2,1));
const riverT=tex(mk(256,256,(x,w,h)=>{x.fillStyle='#2f6f8c';x.fillRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=2;for(let y=8;y<h;y+=18){x.beginPath();for(let i=0;i<=w;i+=8){const yy=y+Math.sin(i*.08+y)*3;i?x.lineTo(i,yy):x.moveTo(i,yy)}x.stroke()}noise(x,w,h,500,.1)}),12,22);
// ---------- sky, light ----------
const sky=new THREE.Mesh(new THREE.SphereGeometry(450,24,16),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(mk(8,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#241a5e');g.addColorStop(.3,'#7b3fa0');g.addColorStop(.43,'#ff5f9e');g.addColorStop(.5,'#ffb36b');g.addColorStop(1,'#ff9c8f');x.fillStyle=g;x.fillRect(0,0,w,h)})),side:THREE.BackSide,fog:false,depthWrite:false}));sc.add(sky);
const sunDir=new THREE.Vector3(-60,70,40).normalize();
const sunSp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(mk(128,128,(x)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(.2,'rgba(255,220,150,.7)');g.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=g;x.fillRect(0,0,128,128)})),fog:false,depthWrite:false,blending:THREE.AdditiveBlending}));sunSp.scale.set(160,160,1);sc.add(sunSp);
sc.add(new THREE.HemisphereLight('#cfe0ff','#8a6a4a',.6));
const sun=new THREE.DirectionalLight('#ffd7a0',1.7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006;
Object.assign(sun.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:260});sun.shadow.camera.updateProjectionMatrix();sc.add(sun,sun.target);
// ---------- helpers ----------
const M=(c,r,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:r==null?.8:r,metalness:0},o||{}));
function box(w,h,d,c,x,y,z,p,sh){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c=='string'?M(c):c);m.position.set(x,y,z);if(sh!==false){m.castShadow=true;m.receiveShadow=true}(p||sc).add(m);return m}
function wheel(r,wd,x,y,z,p){const g=new THREE.Group(),t=new THREE.Mesh(new THREE.CylinderGeometry(r,r,wd,16),M('#151515',.95));t.rotation.x=Math.PI/2;t.castShadow=true;g.add(t);
 const h=new THREE.Mesh(new THREE.CylinderGeometry(r*.5,r*.5,wd+.02,12),M('#b8b8b8',.4,{metalness:.6}));h.rotation.x=Math.PI/2;g.add(h);box(r*1.7,.06,wd+.03,'#777',0,0,0,g,false);g.position.set(x,y,z);p.add(g);return g}
