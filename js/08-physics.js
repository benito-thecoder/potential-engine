// ---------- solid bodies: nothing overlaps, nothing shoves the auto ----------
const CAR=[-1.25,.15,1.55],CR=1.08,COW=[-.55,.35,1.15],poles=[];
for(let i=0;i<7;i++)for(let j=0;j<7;j++)if((i+j)%2==0)poles.push({x:i*30+9,z:j*30+9,r:.15});
const heading=c=>c.h?(c.d>0?0:Math.PI):(c.d>0?Math.PI/2:-Math.PI/2);
const cowParts=(c,x,z,d)=>{const a=heading({h:c.h,d});return COW.map(o=>({x:x+Math.cos(a)*o,z:z+Math.sin(a)*o,r:.55}))};
const carParts=(x,z,a)=>CAR.map(o=>({x:x+Math.cos(a)*o,z:z+Math.sin(a)*o}));
const over=(parts,q)=>parts.reduce((m,p)=>Math.max(m,CR+q.r-Math.hypot(p.x-q.x,p.z-q.z)),0);
function contacts(x,z,a){const P=carParts(x,z,a),out=[];const add=(o,v,type)=>{if(v>0)out.push({o,v,type})};
 let w=0;P.forEach(p=>{R.forEach(r=>{w=Math.max(w,CR-Math.hypot(p.x-Math.max(r.x,Math.min(p.x,r.x+r.w)),p.z-Math.max(r.z,Math.min(p.z,r.z+r.h))))});w=Math.max(w,Math.min(...WALK.map(([a,b,c,d])=>Math.max(0,a+CR-p.x,p.x+CR-b,c+CR-p.z,p.z+CR-d))))});add(null,w,'wall');
 poles.concat(trees).forEach(q=>add(q,over(P,q),'wall'));
 cows.forEach(c=>Math.abs(c.x-x)<8&&Math.abs(c.z-z)<8&&add(c,cowParts(c,c.x,c.z,c.d).reduce((m,q)=>Math.max(m,over(P,q)),0),'cow'));
 peds.forEach(p=>{if(!p.dead)add(p,over(P,{x:p.x,z:p.z,r:.32}),'ped')});
 if(cop.on)add(cop,over(P,{x:cop.x,z:cop.z,r:1.3}),'cop');
 return out}
const depth=l=>l.reduce((s,h)=>s+h.v,0);
function drive(nx,nz,na){const cur=depth(contacts(car.x,car.z,car.a)),first=contacts(nx,nz,na);
 if(depth(first)<=cur+1e-4){car.x=nx;car.z=nz;car.a=na;return []}
 for(const [x,z,a] of [[nx,car.z,na],[car.x,nz,na],[nx,car.z,car.a],[car.x,nz,car.a]])
  if(Math.hypot(x-car.x,z-car.z)>.01&&depth(contacts(x,z,a))<=cur+1e-4){car.x=x;car.z=z;car.a=a;car.v*=.96;return first}
 car.v=0;return first}
