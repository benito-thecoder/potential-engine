// load less, draw less: merge static scenery into a few meshes per area, keep only nearby areas switched on,
// and make cows and people cheaper to draw. Runs last, once everything is built.
(()=>{
const CELL=64,FAR=205;
sc.updateMatrixWorld(true);
// ---- 1. static batching: small solid props -> one mesh per (area, material)
const OK=new Set(['BoxGeometry','CylinderGeometry','ConeGeometry','SphereGeometry','CircleGeometry','LatheGeometry']);
const skip=new Set([rick,cop.g,hero,waiting.g,sky,sunSp,bP,bD,mark,...coins.map(c=>c.m)]);
const mkey=m=>[m.type,m.color&&m.color.getHex(),m.roughness,m.metalness,m.map&&m.map.uuid,m.emissive&&m.emissive.getHex(),m.side,m.alphaTest,m.bumpMap&&m.bumpMap.uuid,m.userData&&m.userData.eb].join('|');
const canon=new Map();
function merge(list){let vc=0,ic=0;list.forEach(g=>{vc+=g.attributes.position.count;ic+=g.index?g.index.count:g.attributes.position.count});
 const P=new Float32Array(vc*3),N=new Float32Array(vc*3),U=new Float32Array(vc*2),I=new(vc>65535?Uint32Array:Uint16Array)(ic);let vo=0,io=0;
 list.forEach(g=>{const p=g.attributes.position,u=g.attributes.uv;P.set(p.array,vo*3);N.set(g.attributes.normal.array,vo*3);if(u)U.set(u.array,vo*2);
  if(g.index){for(let i=0;i<g.index.count;i++)I[io+i]=g.index.array[i]+vo;io+=g.index.count}else{for(let i=0;i<p.count;i++)I[io+i]=vo+i;io+=p.count}vo+=p.count});
 const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.BufferAttribute(P,3));m.setAttribute('normal',new THREE.BufferAttribute(N,3));m.setAttribute('uv',new THREE.BufferAttribute(U,2));m.setIndex(new THREE.BufferAttribute(I,1));return m}
const groups=new Map();let before=0;
sc.children.slice().forEach(o=>{
 if(!o.isMesh||o.isInstancedMesh||skip.has(o)||!o.visible||Array.isArray(o.material)||!OK.has(o.geometry.type))return;
 const m=o.material;if(m.isShaderMaterial||m.transparent||o.position.y>40)return;
 const k=mkey(m);if(!canon.has(k))canon.set(k,m);
 const key=Math.floor(o.position.x/CELL)+'_'+Math.floor(o.position.z/CELL)+'|'+k;
 if(!groups.has(key))groups.set(key,{m:canon.get(k),l:[],cx:Math.floor(o.position.x/CELL),cz:Math.floor(o.position.z/CELL),cast:false});
 const G=groups.get(key),g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);G.l.push(g);G.cast=G.cast||o.castShadow;sc.remove(o);before++});
groups.forEach(G=>{const mesh=new THREE.Mesh(merge(G.l),G.m);mesh.castShadow=G.cast;mesh.receiveShadow=true;sc.add(mesh);
 chunkAdd(mesh,(G.cx+.5)*CELL,(G.cz+.5)*CELL,CELL*.75)});
// forget removed scenery in the old distance-culling list
if(typeof CULL!='undefined')for(let i=CULL.length;i--;)if(!CULL[i].o.parent)CULL.splice(i,1);
// ---- 2. cows never change pose: one mesh per material instead of ~28 meshes per cow
function bake(g){const by=new Map();g.children.slice().forEach(o=>{if(!o.isMesh||Array.isArray(o.material))return;o.updateMatrix();const x=o.geometry.clone();x.applyMatrix4(o.matrix);
  if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(x);g.remove(o)});
 by.forEach((l,m)=>{const me=new THREE.Mesh(merge(l),m);me.castShadow=me.receiveShadow=true;g.add(me)})}
cows.forEach(c=>bake(c.g));
// ---- 3. people: beyond ~38 units a person is drawn as one simple mesh instead of ~20; shadows only when close
const tier=new Map();let ta=0;
const setShadow=(g,on)=>g.traverse(m=>{if(m.isMesh)m.castShadow=on});
const pcol=(g,y0,y1,def)=>{let c=def;g.children.forEach(m=>{if(m.isMesh&&m.position.y>y0&&m.position.y<y1&&m.material&&m.material.color)c=m.material.color.getHex()});return new THREE.Color(c)};
const proxyG=(shirt,pants,skin)=>{const parts=[[.5,.85,.32,1.5,shirt],[.3,.3,.3,2.1,skin],[.42,.95,.3,.5,pants]].map(([w,h,d,y,c])=>{const g=new THREE.BoxGeometry(w,h,d);g.translate(0,y,0);const n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));return g});
 const m=merge(parts),cs=[];parts.forEach(g=>cs.push(g.attributes.color.array));let o=0;const all=new Float32Array(m.attributes.position.count*3);cs.forEach(a=>{all.set(a,o);o+=a.length});m.setAttribute('color',new THREE.BufferAttribute(all,3));return m};
const pm=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9});
peds.forEach(p=>{const g=p.g,real=g.children.slice(),px=new THREE.Mesh(proxyG(pcol(g,1.45,1.8,0x884433),pcol(g,.7,1.2,0x333344),pcol(g,1.9,2.2,0x8d5a3b)),pm);px.visible=false;g.add(px);p.real=real;p.proxy=px});
// ---- 4. only nearby areas are switched on
const v3=new THREE.Vector3();let acc=1;
function stream(){cam.getWorldDirection(v3);const fx=v3.x,fz=v3.z,cx=cam.position.x,cz=cam.position.z,far=typeof lite!='undefined'&&lite?150:FAR;let n=0;
 CHUNKS.forEach(c=>{const dx=c.x-cx,dz=c.z-cz,d=Math.hypot(dx,dz);let on=d<far+c.r;if(on&&d>c.r+60&&(dx*fx+dz*fz)/d<-.3)on=false;c.o.visible=on;if(on)n++});window.__chunksOn=n}
hooks.push(dt=>{acc+=dt;if(acc<.25)return;acc=0;stream();
 if((ta+=.25)>=.5){ta=0;cows.concat(peds).forEach(o=>{if(!o.g.visible)return;const d=Math.hypot(o.x-car.x,o.z-car.z),near=d<42;if(tier.get(o)!==near){tier.set(o,near);setShadow(o.g,near)}if(o.proxy){const far=d>38;if(o.proxy.visible!==far){o.proxy.visible=far;o.real.forEach(m=>m.visible=!far)}}})}});
stream();
window.__stream={merged:before,meshes:groups.size,chunks:CHUNKS.length,materials:canon.size};
})();
