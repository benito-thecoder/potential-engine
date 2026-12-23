// traffic: models are built on first use, cloned after, and only exist near you
const PATHS=curves.map(c=>({p:c.getSpacedPoints(Math.ceil(c.getLength()/3)),hw:1,off:3.6}));
[[0,0,7],[-400,0,7],[-170,-240,5],[-170,300,5]].forEach(([ox,oz,s])=>{for(let k=1;k<s-1;k++){const h=[],v=[];for(let d=0;d<=(s-1)*30;d+=3){h.push({x:ox+d,z:oz+C(k)});v.push({x:ox+C(k),z:oz+d})}PATHS.push({p:h,off:2.2},{p:v,off:2.2})}});
const solid=(c,f)=>{const m=M(c,.25,{metalness:.6});return o=>{o.material=m;return o}};
function model(type){const g=new THREE.Group(),glass=M('#1d2a36',.05,{metalness:.8}),W=(r,x,z,w)=>wheel(r,w||.3,x,r,z,g),col=pick(['#f4f4f4','#15171a','#b3121b','#1d4e89','#8d949c']);
 const body=(pts,d,c)=>solid(c)(ext(pts,d,c,g)),B=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,g);
 const lights=(f,r,y,w)=>[-w,w].forEach(z=>{B(.08,.14,.35,M('#fff',.2,{emissive:'#bba'}),f,y,z);B(.08,.16,.3,M('#d11',.3,{emissive:'#700'}),r,y,z)});
 if(type=='hatch'||type=='sedan'||type=='suv'){const s=type=='suv',sd=type=='sedan',y=s?1.45:1.15,top=s?2.35:1.85,back=sd?-1.2:-1.9,L=s?2.4:sd?2.3:1.9;
  body([[-L,.45],[L,.45],[L+.15,.6,L,.95],[L-.3,y-.1,.9,y],[-L,y]],1.85,col);
  ext([[back-.1,y],[back+.15,top,back+.6,top],[.3,top],[1.1,y]],1.7,'#1d2a36',g).material=glass;
  B(.3-back-.5,.08,1.74,col,(back+.9)/2,top+.04,0);B(.1,top-y,1.78,col,-.35,(y+top)/2,0);
  B(.06,s?.45:.25,s?1.1:.8,'#222',L+.14,.78,0);lights(L+.1,-L-.05,.95,.65);if(s){[-.75,.75].forEach(z=>B(1.8,.07,.07,'#bbb',-.6,top+.14,z));B(3,.1,2.05,'#333',0,.5,0)}
  [-L+.75,L-.75].forEach(x=>[-.92,.92].forEach(z=>W(s?.52:.42,x,z)))}
 else if(type=='truck'){B(5.2,2.3,2.4,pick(['#d97706','#14532d','#7f1d1d']),-1.3,2.3,0);B(5.3,.3,2.5,'#fbbf24',-1.3,3.55,0);body([[1.5,.9],[3.6,.9],[3.6,2],[3.2,3.1],[1.5,3.1]],2.35,'#c2410c');B(.1,.8,2,glass,3.45,2.45,0);B(7,.3,1.8,'#222',.1,.95,0);lights(3.7,-3.95,1.2,.8);[-3,-1.6,2.6].forEach(x=>[-1.15,1.15].forEach(z=>W(.6,x,z,.45)))}
 else if(type=='bus'){body([[-4,.7],[4,.7],[4.1,2.8,3.6,3.2],[-4,3.2]],2.4,pick(['#b91c1c','#1d4ed8']));B(7,.9,2.46,glass,-.2,2.2,0);lights(4.15,-4.05,1.1,.85);[-2.7,2.7].forEach(x=>[-1.15,1.15].forEach(z=>W(.58,x,z,.4)))}
 else{const c=type=='cycle';B(1.2,.08,.08,c?'#111':col,0,.8,0);if(!c){B(.7,.35,.34,col,.2,.95,0);B(.7,.14,.3,'#111',-.35,.98,0)}B(.08,.7,.08,'#999',.65,.9,0);B(.08,.08,.7,'#222',.65,1.25,0);[-.75,.75].forEach(x=>W(c?.45:.38,x,0,c?.07:.18));
  const h=new THREE.Group(),l=makeHuman(h,'#8d5a3b');h.scale.setScalar(.75);h.position.set(-.3,.35,0);l.forEach((j,i)=>j.rotation.z=i%2?1:1.2);g.add(h)}
 return g}
const protos={},CARS=[],LEN={truck:3,bus:3,suv:1.6,sedan:1.5,hatch:1.2,bike:.4,cycle:.4};
const MAXT=matchMedia('(pointer:coarse)').matches?10:18;
function drop(v){sc.remove(v.g);v.c.forEach(q=>{const i=poles.indexOf(q);if(i>=0)poles.splice(i,1)});CARS.splice(CARS.indexOf(v),1)}
function spawn(){const P=pick(PATHS),i=Math.floor(rnd(0,P.p.length-1)),p=P.p[i],d=Math.hypot(p.x-car.x,p.z-car.z);if(d<45||d>120||CARS.some(v=>Math.hypot(v.x-p.x,v.z-p.z)<14))return;
 const type=pick(P.hw?['hatch','sedan','suv','suv','truck','truck','bus','bike']:['hatch','sedan','suv','bike','bike','cycle','cycle']),key=type+Math.floor(rnd(0,3)),g=(protos[key]||(protos[key]=model(type))).clone();
 const v={g,type,P,i,d:pick([1,-1]),x:p.x,z:p.z,a:0,s:type=='cycle'?3:type=='truck'?9:rnd(8,13),c:(LEN[type]>1?[-1,1]:[0]).map(k=>({x:1e5,z:0,r:LEN[type]>1?1:.5,k:k*LEN[type]*.7}))};sc.add(g);poles.push(...v.c);CARS.push(v)}
let tk=0;hooks.push(dt=>{if((tk+=dt)>.3){tk=0;CARS.slice().forEach(v=>{if(Math.hypot(v.x-car.x,v.z-car.z)>150)drop(v)});if(CARS.length<MAXT)spawn()}
 CARS.slice().forEach(v=>{const P=v.P,n=v.i+v.d,a=P.p[Math.round(v.i)]||P.p[0];if(n<0||n>P.p.length-1){v.d*=-1;return}
  const j=Math.max(0,Math.min(P.p.length-2,Math.floor(v.i))),p=P.p[j],q=P.p[j+1],dx=(q.x-p.x)*v.d,dz=(q.z-p.z)*v.d,L=Math.hypot(dx,dz)||1,ux=dx/L,uz=dz/L,f=v.i-j;
  const ahead=o=>{const x=o.x-v.x,z=o.z-v.z,fw=x*ux+z*uz;return fw>0&&fw<9&&Math.abs(x*uz-z*ux)<2.2};
  const stop=ahead(car)||CARS.some(o=>o!==v&&ahead(o))||(window.man&&man.on&&ahead(man));if(!stop)v.i+=v.d*v.s*dt/L;
  v.x=p.x+(q.x-p.x)*f-uz*P.off;v.z=p.z+(q.z-p.z)*f+ux*P.off;const t=Math.atan2(uz,ux);v.a+=Math.atan2(Math.sin(t-v.a),Math.cos(t-v.a))*Math.min(1,dt*6);
  v.g.position.set(v.x,0,v.z);v.g.rotation.y=-v.a;v.c.forEach(c=>{c.x=v.x+ux*c.k;c.z=v.z+uz*c.k})})});
