// street lamps on the highways and in every city, with glow, light on the ground and real light near you
(()=>{
const spots=[];
// Kashi already has posts (02-world.js): only add their light. (dx,dz) points from the post to the road.
for(let i=0;i<7;i++)for(let j=0;j<7;j++)if((i+j)%2==0)spots.push({x:i*30+9,z:j*30+9,dx:-1,dz:0,h:5.7,post:false});
[[-400,0,7],[-170,-240,5],[-170,300,5]].forEach(([ox,oz,n])=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((i+j)%2==0)spots.push({x:ox+i*30+9,z:oz+j*30+9,dx:-1,dz:0,h:5.7,post:true})});
const blocked=(x,z)=>inWater(x,z)||R.some(r=>x>r.x-1&&x<r.x+r.w+1&&z>r.z-1&&z<r.z+r.h+1);
let side=1;curves.forEach(c=>{const L=c.getLength();for(let d=8;d<L-6;d+=30){const u=d/L,p=c.getPointAt(u),t=c.getTangentAt(u);side=-side;
 const x=p.x-t.z*9*side,z=p.z+t.x*9*side;if(blocked(x,z)||near(x,z,8.4)||spots.some(s=>Math.hypot(s.x-x,s.z-z)<12))continue;
 spots.push({x,z,dx:t.z*side,dz:-t.x*side,h:6.2,post:true})}});
spots.forEach(s=>{const arm=s.post?1.4:0;s.lx=s.x+s.dx*arm;s.lz=s.z+s.dz*arm;if(s.post)poles.push({x:s.x,z:s.z,r:.2})});
const glow=new THREE.CanvasTexture(cv(64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}));
const add=(o)=>Object.assign({map:glow,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending},o);
const postM=M('#23262b',.6,{metalness:.5}),bulbM=new THREE.MeshBasicMaterial({color:'#ffd27a'}),
 poolM=new THREE.MeshBasicMaterial(add({color:'#ffb45a',opacity:0})),haloM=new THREE.PointsMaterial(add({color:'#ffcf7d',size:3.2,opacity:0}));
const postG=new THREE.CylinderGeometry(.09,.14,1,6),armG=new THREE.BoxGeometry(1,.1,.1),bulbG=new THREE.SphereGeometry(.28,8,6),poolG=new THREE.PlaneGeometry(14,14);poolG.rotateX(-Math.PI/2);
const cells=new Map();spots.forEach(s=>{const k=Math.floor(s.x/140)+'_'+Math.floor(s.z/140);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(s)});
const o=new THREE.Object3D();
cells.forEach(l=>{const group=new THREE.Group(),posts=l.filter(s=>s.post);
 const inst=(g,m,list,set)=>{if(!list.length)return;const im=new THREE.InstancedMesh(g,m,list.length);list.forEach((s,i)=>{o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.set(1,1,1);set(s);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.frustumCulled=false;group.add(im)};
 inst(postG,postM,posts,s=>{o.position.set(s.x,s.h/2,s.z);o.scale.y=s.h});
 inst(armG,postM,posts,s=>{o.position.set((s.x+s.lx)/2,s.h,(s.z+s.lz)/2);o.rotation.y=-Math.atan2(s.dz,s.dx);o.scale.x=1.5});
 inst(bulbG,bulbM,posts,s=>o.position.set(s.lx,s.h-.1,s.lz));
 inst(poolG,poolM,l,s=>o.position.set(s.x+s.dx*3,.36,s.z+s.dz*3));
 const hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.Float32BufferAttribute([].concat(...l.map(s=>[s.lx,s.h-.1,s.lz])),3));group.add(new THREE.Points(hg,haloM));
 const xs=l.map(s=>s.x),zs=l.map(s=>s.z),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs);
 sc.add(group);chunkAdd(group,(x0+x1)/2,(z0+z1)/2,Math.hypot(x1-x0,z1-z0)/2+12)});
// a few real lights that always sit on the lamps closest to you
const lights=[...Array(TOUCH?2:5)].map(()=>{const l=new THREE.PointLight('#ffbf6b',0,24,1.4);sc.add(l);return l});
let level=0,tick=1;
hooks.push(dt=>{const want={Night:1,Evening:.65,Monsoon:.4}[sky_name]||0;level+=(want-level)*Math.min(1,dt*1.5);
 poolM.opacity=level*.75;haloM.opacity=level;poolM.visible=haloM.visible=level>.02;
 bulbM.color.set('#8d8676').lerp(new THREE.Color('#fff0c4'),level);
 if((tick+=dt)>.3){tick=0;const w=man.on?man:car,d=s=>Math.hypot(s.lx-w.x-Math.cos(w.a)*8,s.lz-w.z-Math.sin(w.a)*8);
  spots.map(s=>[d(s),s]).sort((a,b)=>a[0]-b[0]).slice(0,lights.length).forEach(([,s],i)=>lights[i].position.set(s.lx,s.h-.4,s.lz))}
 lights.forEach(l=>l.intensity=level*4.5)});
window.__lamps={count:spots.length};
})();
