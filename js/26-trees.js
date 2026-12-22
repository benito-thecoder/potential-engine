// fractal trees (branches split into smaller branches), alpha-masked leaf, fern and vine cards
const A=(c,f)=>{const t=new THREE.CanvasTexture(cv(c,f));t.encoding=THREE.sRGBEncoding;return t};
const leafT=A(128,(g,n)=>{for(let i=0;i<90;i++){g.save();g.translate(rnd(10,n-10),rnd(10,n-10));g.rotate(rnd(0,6.3));g.fillStyle=pick(['#2f6b2a','#3f7d3a','#5a9a35','#27571f']);g.beginPath();g.ellipse(0,0,10,4,0,0,7);g.fill();g.restore()}});
const fernT=A(128,(g,n)=>{g.strokeStyle='#2f7a35';g.lineCap='round';g.lineWidth=2.5;g.beginPath();g.moveTo(64,126);g.quadraticCurveTo(56,70,76,6);g.stroke();for(let i=1;i<18;i++){const t=i/18,x=64+Math.sin(t*3)*-4+t*12,y=126-t*120,l=34*(1-t*.8);g.lineWidth=1.8;[-1,1].forEach(s=>{g.beginPath();g.moveTo(x,y);g.lineTo(x+s*l,y-l*.5);g.stroke()})}});
const vineT=A(64,(g,n)=>{g.fillStyle=g.strokeStyle='#2c6a2a';g.lineWidth=2;g.beginPath();for(let y=0;y<n;y+=2)g.lineTo(32+Math.sin(y*.12)*7,y);g.stroke();for(let y=8;y<n;y+=11){const x=32+Math.sin(y*.12)*7,s=y%22<11?1:-1;g.beginPath();g.ellipse(x+s*7,y,7,3.5,s*.5,0,7);g.fill()}});
const bark=M('#5a4030',1,{bumpMap:crackT,bumpScale:4}),card=(t,o)=>new THREE.MeshStandardMaterial(Object.assign({map:t,alphaTest:.5,side:THREE.DoubleSide,roughness:.9},o||{}));
const lm=card(leafT),z_fm=card(fernT),vm=card(vineT),dm=t=>new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:t,alphaTest:.5});
function cat(gs,k){const a=gs.map(g=>g.attributes[k].array),o=new Float32Array(a.reduce((s,x)=>s+x.length,0));let i=0;a.forEach(x=>{o.set(x,i);i+=x.length});return o}
function merge(gs){const f=gs.map(g=>g.index?g.toNonIndexed():g),g=new THREE.BufferGeometry();['position','normal','uv'].forEach((k,i)=>g.setAttribute(k,new THREE.BufferAttribute(cat(f,k),i<2?3:2)));return g}
function treeGeo(){const T=[],L=[],Vn=[],up=new V3(0,1,0),q=new THREE.Quaternion(),m=new THREE.Matrix4(),pl=(w,h,x,y,z,r)=>{const g=new THREE.PlaneGeometry(w,h);g.rotateY(r);g.translate(x,y,z);return g};
 (function br(p,d,len,r,k){const e=p.clone().addScaledVector(d,len),g=new THREE.CylinderGeometry(r*.62,r,len,5);q.setFromUnitVectors(up,d);m.compose(p.clone().addScaledVector(d,len/2),q,new V3(1,1,1));g.applyMatrix4(m);T.push(g);
  if(k<2){L.push(pl(3.4,3.4,e.x,e.y,e.z,rnd(0,3)));if(!k){L.push(pl(3.4,3.4,e.x,e.y,e.z,rnd(0,3)+1.57));if(Math.random()<.3)Vn.push(pl(.9,3.6,e.x+rnd(-.5,.5),e.y-1.8,e.z+rnd(-.5,.5),rnd(0,3)))}}
  if(!k)return;const n=k>2?3:2;for(let i=0;i<n;i++){const ph=i*6.283/n+rnd(0,1),nd=d.clone().applyAxisAngle(new V3(Math.cos(ph),0,Math.sin(ph)),rnd(.45,.85));nd.y+=.22;br(e,nd.normalize(),len*.74,r*.66,k-1)}})(new V3(0,0,0),new V3(0,1,0),2.6,.24,4);
 return{t:merge(T),l:merge(L),v:Vn.length?merge(Vn):null}}
const CAP=TOUCH?35:70,IM=(g,m,n,dep)=>{const o=new THREE.InstancedMesh(g,m,n);o.count=0;o.frustumCulled=false;o.castShadow=true;o.receiveShadow=true;if(dep)o.customDepthMaterial=dep;sc.add(o);return o};
const VAR=[0,1,2].map(()=>{const g=treeGeo();return{t:IM(g.t,bark,CAP),l:IM(g.l,lm,CAP,dm(leafT)),v:g.v&&IM(g.v,vm,CAP,dm(vineT)),n:0}});
const fg=merge([0,1].map(i=>{const g=new THREE.PlaneGeometry(2.2,1.7);g.rotateY(i*1.57);g.translate(0,.8,0);return g})),FERN=IM(fg,z_fm,TOUCH?120:240,dm(fernT));FERN.castShadow=false;
const z_mx=new THREE.Matrix4(),qy=new THREE.Quaternion(),yA=new V3(0,1,0),put=(o,i,x,z,s)=>{z_mx.compose(new V3(x,0,z),qy.setFromAxisAngle(yA,rnd(0,6.3)),new V3(s,s,s));o.setMatrixAt(i,z_mx)};
curves.forEach(c=>{const Ln=c.getLength();for(let d=10;d<Ln;d+=rnd(12,22)){const u=d/Ln,p=c.getPointAt(u),t=c.getTangentAt(u),k=(Math.random()<.5?-1:1)*rnd(17,42),x=p.x-t.z*k,z=p.z+t.x*k,V=VAR[Math.floor(rnd(0,3))%3];
 if(!free(x,z)||x>185||V.n>=CAP)continue;const s=rnd(.85,1.5);put(V.t,V.n,x,z,s);z_mx.compose(new V3(x,0,z),qy,new V3(s,s,s));[V.t,V.l,V.v].forEach(o=>o&&o.setMatrixAt(V.n,z_mx));V.n++;poles.push({x,z,r:.7});
 for(let i=0;i<3&&FERN.count<FERN.instanceMatrix.count;i++)put(FERN,FERN.count++,x+rnd(-5,5),z+rnd(-5,5),rnd(.7,1.4))}});
VAR.forEach(V=>[V.t,V.l,V.v].forEach(o=>{if(o){o.count=V.n;o.instanceMatrix.needsUpdate=true}}));FERN.instanceMatrix.needsUpdate=true;
