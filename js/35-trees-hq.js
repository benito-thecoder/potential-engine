// better trees: every tree in the world (old round-blob trees, cone palms, heavy fractal trees) is replaced by
// textured broadleaf and coconut-palm models. Each model is one cheap mesh, drawn instanced, grouped in chunks.
(()=>{
let sd=91;const rs=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+rs()*(b-a);
const up=new V3(0,1,0);
function atlas(draw){const t=new THREE.CanvasTexture(cv(256,draw));t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
const bark=(g,n)=>{g.fillStyle='#4b3526';g.fillRect(0,206,n,50);for(let i=0;i<70;i++){g.fillStyle='rgba('+(rs()<.5?'18,10,5':'130,98,66')+','+rr(.12,.4)+')';g.fillRect(rr(0,n),206,rr(1,4),50)}};
const leafA=atlas((g,n)=>{bark(g,n);for(let i=0;i<520;i++){const a=rr(0,6.28),d=Math.sqrt(rs())*(1-.12*rs()),x=128+Math.cos(a)*d*120,y=100+Math.sin(a)*d*88,t=(y-12)/176;
 g.save();g.translate(x,y);g.rotate(rr(0,6.28));g.fillStyle='hsl('+rr(76,112)+','+rr(36,58)+'%,'+(rr(14,30)+(1-t)*12)+'%)';g.beginPath();g.ellipse(0,0,rr(9,14),rr(4,6.5),0,0,7);g.fill();
 g.strokeStyle='rgba(15,35,8,.55)';g.lineWidth=.8;g.beginPath();g.moveTo(-9,0);g.lineTo(9,0);g.stroke();g.restore()}});
const palmA=atlas((g,n)=>{bark(g,n);g.strokeStyle='#3d6a22';g.lineWidth=3;g.beginPath();g.moveTo(4,100);g.quadraticCurveTo(128,92,252,100);g.stroke();
 for(let i=1;i<44;i++){const t=i/44,x=6+t*240,L=Math.sin(Math.PI*(.08+.92*t))*70*(1-.2*t)+8;[-1,1].forEach(s=>{g.strokeStyle='hsl('+(100+t*22)+',48%,'+(20+t*16)+'%)';g.lineWidth=3.4*(1-.5*t)+1;g.beginPath();g.moveTo(x,100);g.quadraticCurveTo(x+9,100+s*L*.5,x+20,100+s*L);g.stroke()})}});
const mat=t=>new THREE.MeshStandardMaterial({map:t,alphaTest:.45,side:THREE.DoubleSide,roughness:.9}),dep=t=>new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:t,alphaTest:.45});
const barkUV=g=>{const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*2,.015+u.getY(i)*.19)};
function seg(P,a,b,r0,r1,sides){const d=b.clone().sub(a),L=d.length(),g=new THREE.CylinderGeometry(r1,r0,L,sides,1,true);
 g.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(up,d.normalize()),new V3(1,1,1)));barkUV(g);P.push(g)}
function puff(P,c,s){for(const [rx,ry] of [[0,0],[0,.785],[0,1.57],[0,2.36],[-.9,.4],[.9,1.9]]){const g=new THREE.PlaneGeometry(s,s*.85);g.rotateX(rx);g.rotateY(ry);g.translate(c.x,c.y,c.z);
 const u=g.attributes.uv,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<u.count;i++){u.setXY(i,u.getX(i),.27+u.getY(i)*.71);
  const v=new V3(p.getX(i)-c.x,p.getY(i)-c.y+s*.25,p.getZ(i)-c.z).normalize();n.setXYZ(i,v.x,v.y,v.z)}P.push(g)}}
function broad(){const P=[],lean=rr(-.5,.5),lz=rr(-.5,.5),top=new V3(lean,4.4,lz);
 seg(P,new V3(0,0,0),new V3(0,.9,0),.8,.5,8);seg(P,new V3(0,.9,0),new V3(lean*.4,2.4,lz*.4),.5,.38,8);seg(P,new V3(lean*.4,2.4,lz*.4),top,.38,.26,8);
 const nb=5+Math.floor(rs()*2);for(let i=0;i<nb;i++){const a=i*6.28/nb+rr(0,.6),R=rr(2.1,3.3),s=new V3(lean*(.5+i%3*.12),rr(3,4),lz*(.5+i%3*.12)),e=new V3(Math.cos(a)*R,rr(5.2,6.6),Math.sin(a)*R);
  seg(P,s,e,.17,.07,5);puff(P,e.clone().add(new V3(0,.4,0)),rr(3.7,4.7))}
 puff(P,top.clone().add(new V3(0,2,0)),5.2);puff(P,new V3(-1.2,4.4,.8),3.3);puff(P,new V3(1.3,4.2,-.9),3.3);return merge(P)}
function frond(P,ang,len,dr,top){const N=7,pos=[],uv=[],nor=[],idx=[],dx=Math.cos(ang),dz=Math.sin(ang);
 for(let i=0;i<=N;i++){const s=i/N,r=len*s,y=top.y+len*(.4*s-dr*s*s),w=Math.sin(Math.PI*(.12+.88*s))*len*.2;
  [-1,1].forEach((k,j)=>{pos.push(top.x+dx*r-dz*w*k,y,top.z+dz*r+dx*w*k);nor.push(0,1,0);uv.push(s,j?.9:.3)});if(i){const a=(i-1)*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);P.push(g)}
function palm(){const P=[],h=rr(6.6,8.4),bend=rr(.8,2),pt=t=>new V3(bend*t*t,h*t,bend*.3*t*t);let p0=pt(0);
 for(let i=1;i<=11;i++){const p1=pt(i/11),r=.34-.15*(i/11);seg(P,p0,p1,r*(i%2?1.1:1),r*(i%2?1:1.1)*.9,7);p0=p1}
 const top=pt(1);for(let i=0;i<13;i++)frond(P,i*6.28/13+rr(0,.3),rr(3.6,4.6),rr(.7,1.5),top);
 for(let i=0;i<4;i++){const g=new THREE.SphereGeometry(.27,6,5),a=i*1.57;g.translate(top.x+Math.cos(a)*.35,top.y-.3,top.z+Math.sin(a)*.35);const u=g.attributes.uv;for(let k=0;k<u.count;u.setXY(k++,.5,.1));P.push(g)}return merge(P)}
const M1=mat(leafA),M2=mat(palmA),D1=dep(leafA),D2=dep(palmA),KIND=[{g:[broad(),broad()],m:M1,d:D1},{g:[palm(),palm()],m:M2,d:D2}];
// ---- collect where the old trees stand, then remove them
const spots=[];const add=(x,z,k,s)=>spots.push({x,z,k,s});
VAR.forEach(V=>{const a=V.t.instanceMatrix.array;for(let i=0;i<V.n;i++)add(a[i*16+12],a[i*16+14],0,Math.hypot(a[i*16],a[i*16+1],a[i*16+2]));[V.t,V.l,V.v].forEach(o=>o&&sc.remove(o))});
sc.children.slice().forEach(o=>{
 if(o.isMesh&&!o.isInstancedMesh&&o.geometry===EG&&o.position.y>3.9&&o.position.y<4.4&&o.scale.x>=1.5){add(o.position.x,o.position.z,0,o.scale.x/1.7);sc.remove(o)}
 else if(o.isMesh&&o.geometry.type=='BoxGeometry'&&o.geometry.parameters.width==.4&&o.geometry.parameters.height==3&&o.geometry.parameters.depth==.4)sc.remove(o);
 else if(o.isInstancedMesh&&o.geometry.type=='CylinderGeometry'&&o.geometry.parameters.height==7){const a=o.instanceMatrix.array;for(let i=0;i<o.count;i++)add(a[i*16+12],a[i*16+14],1,1);sc.remove(o)}
 else if(o.isInstancedMesh&&o.geometry.type=='ConeGeometry'&&o.geometry.parameters.height==3.6)sc.remove(o)});
// ---- instanced chunks
const CELL=140,groups=new Map(),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),col=new THREE.Color();
spots.forEach(s=>{const K=KIND[s.k],v=Math.floor(rs()*K.g.length),key=s.k+'_'+v+'_'+Math.floor(s.x/CELL)+'_'+Math.floor(s.z/CELL);if(!groups.has(key))groups.set(key,{k:s.k,v,l:[]});groups.get(key).l.push(s)});
groups.forEach(G=>{const K=KIND[G.k],o=new THREE.InstancedMesh(K.g[G.v],K.m,G.l.length);o.customDepthMaterial=K.d;o.castShadow=o.receiveShadow=true;o.frustumCulled=false;
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
 G.l.forEach((s,i)=>{const k=s.s*rr(.85,1.3),h=k*rr(.9,1.18);m4.compose(new V3(s.x,0,s.z),q.setFromAxisAngle(up,rr(0,6.28)),new V3(k,h,k));o.setMatrixAt(i,m4);
  col.setRGB(rr(.8,1.05),rr(.88,1.1),rr(.74,1));o.setColorAt(i,col);x0=Math.min(x0,s.x);x1=Math.max(x1,s.x);z0=Math.min(z0,s.z);z1=Math.max(z1,s.z)});
 o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true;sc.add(o);chunkAdd(o,(x0+x1)/2,(z0+z1)/2,Math.hypot(x1-x0,z1-z0)/2+12)});
window.__trees={count:spots.length,chunks:groups.size};
})();
