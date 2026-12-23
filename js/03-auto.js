// ---------- rickshaw ----------
const car={x:C(0),z:C(0),a:0,v:0},rick=new THREE.Group(),Y='#f2c200',G='#1f6b3a';
function ext(pts,d,c,p){const h=new THREE.Shape();h.moveTo(...pts[0]);pts.slice(1).forEach(q=>q.length>2?h.quadraticCurveTo(...q):h.lineTo(...q));
 const g=new THREE.ExtrudeGeometry(h,{depth:d,bevelThickness:.07,bevelSize:.06,bevelSegments:3});g.translate(0,0,-d/2);const m=new THREE.Mesh(g,M(c,.35,{metalness:.25}));m.castShadow=true;p.add(m);return m}
ext([[-2,.55],[-1.9,.5,-1.9,.95],[-1.45,1.05,-1,.95],[-.9,.55],[.6,.55],[.6,.7],[-2,.7]],1.85,G,rick);
ext([[-2,.95],[-1.45,1.15,-.85,.95],[-.5,.65],[.2,.65],[-.2,1.4],[-2,1.45]],1.85,Y,rick);
ext([[1.1,.6],[1.75,.6],[2.1,1.05,2.45,.75],[2.5,1.35,1.75,1.45],[1.4,1.5],[1.1,1.4]],1.1,Y,rick);
ext([[-2.05,1.45],[-2.1,2.6,-1.5,2.7],[1.35,2.72],[1.65,2.7,1.55,2.6],[1.3,2.62],[-1.5,2.58],[-1.9,2.45,-1.9,1.45]],1.95,'#181818',rick);
box(.3,.08,2,Y,1.3,2.74,0,rick);box(2.7,.07,1.9,G,-.35,.6,0,rick);
[-.93,.93].forEach(z=>box(.06,1.2,.06,'#111',1.52,2.0,z,rick,false));[-.95,.95].forEach(z=>{box(.06,1.4,.06,'#111',-.55,1.75,z,rick,false);box(1.9,.05,.05,'#bbb',-1,1.55,z,rick,false)});
box(1.1,.3,1.6,'#5a2a1a',-1.1,1.3,0,rick);box(.2,.8,1.6,'#5a2a1a',-1.65,1.75,0,rick);
const lamp=(c,x,y,z,r)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);rick.add(m)};
lamp('#fff6c0',2.32,1.12,0,.17);[-1,1].forEach(k=>{lamp('#ff9d00',2.15,1.15,k*.5,.08);lamp('#e11',-2.08,1.1,k*.75,.1);box(.05,.2,.28,'#111',1.62,2.0,k*1.12,rick,false)});
box(.04,.22,.6,'#f5f5f5',-2.1,.75,0,rick);box(.12,.14,1.9,'#999',-2.08,.55,0,rick);
ext([[1.55,.75],[1.75,1.05,2.1,1],[2.5,1,2.65,.7],[2.45,.8],[2.1,.9,1.75,.75]],.42,G,rick);
const fW=wheel(.42,.3,2.1,.42,0,rick),rL=wheel(.42,.34,-1.45,.42,-1.02,rick),rR=wheel(.42,.34,-1.45,.42,1.02,rick);
// handlebar + dash
const hb=new THREE.Group();hb.position.set(.95,1.62,0);
box(.06,.06,1.3,'#222',0,0,0,hb,false);
[-1,1].forEach(s=>{box(.1,.1,.3,'#0d0d0d',0,0,s*.7,hb,false);box(.22,.15,.22,'#b07850',-.02,.06,s*.64,hb,false);box(1.0,.13,.13,'#b07850',-.6,-.04,s*.6,hb,false);box(.3,.04,.06,'#999',.12,.05,s*.5,hb,false)});
rick.add(hb);
const spC=document.createElement('canvas');spC.width=128;spC.height=64;const spX=spC.getContext('2d'),spT=new THREE.CanvasTexture(spC);spT.encoding=THREE.sRGBEncoding;
const sp=new THREE.Mesh(new THREE.PlaneGeometry(.5,.25),new THREE.MeshBasicMaterial({map:spT}));sp.rotation.set(0,-Math.PI/2,0);sp.position.set(1.3,1.55,0);rick.add(sp);
function speedo(k){spX.fillStyle='#0b1410';spX.fillRect(0,0,128,64);spX.fillStyle='#7dff9a';spX.font='bold 40px monospace';spX.textAlign='center';spX.fillText(k,64,44);spX.font='11px monospace';spX.fillText('km/h',64,60);spT.needsUpdate=true}
sc.add(rick);
