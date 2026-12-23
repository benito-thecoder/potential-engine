// keeps solid scenery out of the roads, and makes temples solid (runs once, after the world is built)
const CHUNKS=[];function chunkAdd(o,x,z,r){CHUNKS.push({o,x,z,r})}
(()=>{
const roadD=(x,z)=>{let m=1e9;for(let i=0;i<road.length;i++){const d=Math.hypot(road[i].x-x,road[i].z-z);if(d<m)m=d}return m};
const inRect=(x,z,m)=>R.some(r=>x>r.x-m&&x<r.x+r.w+m&&z>r.z-m&&z<r.z+r.h+m);
// ---- temples: platform is 9 x 8. Move any that sit on a highway, then give every temple a solid footprint
const temples=sc.children.filter(o=>o.isGroup&&o.children.length==11&&o.children[0].geometry&&o.children[0].geometry.parameters.width==9);
const foot=(x,z,ry)=>{const c=Math.cos(ry),s=Math.sin(ry),o=[];for(const a of [-4.5,0,4.5])for(const b of [-4,0,4])o.push([x+a*c+b*s,z-a*s+b*c]);return o};
const inTown=(x,z)=>WALK.some(w=>w[1]-w[0]<=210&&x>w[0]-1.5&&x<w[1]+1.5&&z>w[2]-1.5&&z<w[3]+1.5);
const clearAt=(x,z,ry,self)=>foot(x,z,ry).every(p=>roadD(p[0],p[1])>=9&&!inRect(p[0],p[1],1.5)&&!inWater(p[0],p[1])&&!inTown(p[0],p[1]))&&temples.every(t=>t===self||Math.hypot(t.position.x-x,t.position.z-z)>11);
let moved=0;
temples.forEach(o=>{const ry=o.rotation.y,p=o.position;
 if(foot(p.x,p.z,ry).every(q=>roadD(q[0],q[1])>=8.5))return;
 const x0=p.x,z0=p.z;let done=false;
 for(let r=2;r<44&&!done;r+=1.5)for(let a=0;a<6.28&&!done;a+=.26){const x=x0+Math.cos(a)*r,z=z0+Math.sin(a)*r;if(clearAt(x,z,ry,o)){p.x=x;p.z=z;done=true}}
 if(done){moved++;const c=typeof CULL!='undefined'&&CULL.find(c=>c.o==o);if(c){c.x+=p.x-x0;c.z+=p.z-z0}}});
temples.forEach(o=>{const f=foot(o.position.x,o.position.z,o.rotation.y),xs=f.map(q=>q[0]),zs=f.map(q=>q[1]);
 R.push({x:Math.min(...xs),z:Math.min(...zs),w:Math.max(...xs)-Math.min(...xs),h:Math.max(...zs)-Math.min(...zs)})});
// ---- bridge rails and posts that end up inside a lane on tight bends
let rails=0;
sc.children.slice().forEach(o=>{if(!o.isMesh||o.geometry.type!='BoxGeometry')return;const g=o.geometry.parameters,p=o.position;
 if((g.width==3.3&&g.height==.35&&g.depth==.3||g.width==.35&&g.height==1.3&&g.depth==.35)&&near(p.x,p.z,6.9)){sc.remove(o);rails++}});
window.__roadFix={temples:temples.length,moved,rails};
})();
