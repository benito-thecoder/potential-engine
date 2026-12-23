// direction arrows that follow the roads: a graph of every highway and city street, searched with Dijkstra
(()=>{
const N=[],E=[],keys=new Map();
const inside=(x,z)=>R.some(r=>x>r.x+.2&&x<r.x+r.w-.2&&z>r.z+.2&&z<r.z+r.h-.2);
const clear=(a,b)=>{const n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/2);for(let i=1;i<n;i++){const u=i/n;if(inside(a.x+(b.x-a.x)*u,a.z+(b.z-a.z)*u))return false}return true};
const node=(x,z,line)=>{const k=Math.round(x/2)+'_'+Math.round(z/2);let i=keys.get(k);if(i==null){i=N.length;keys.set(k,i);N.push({x,z,line});E.push([])}return i};
const link=(a,b)=>{if(a===b||E[a].some(e=>e[0]===b))return;const d=Math.hypot(N[a].x-N[b].x,N[a].z-N[b].z);E[a].push([b,d]);E[b].push([a,d])};
let line=0;const ends=[];
function addLine(pts){line++;let prev=-1,first=-1;pts.forEach(p=>{if(inside(p.x,p.z)){prev=-1;return}const i=node(p.x,p.z,line);if(first<0)first=i;if(prev>=0)link(prev,i);prev=i});if(first>=0)ends.push([first,line]);if(prev>=0)ends.push([prev,line])}
// city streets run between the building blocks
[[0,0,7],[-400,0,7],[-170,-240,5],[-170,300,5]].forEach(([ox,oz,n])=>{for(let k=0;k<n;k++){const h=[],v=[];for(let d=5;d<=C(n-1);d+=5){h.push({x:ox+d,z:oz+C(k)});v.push({x:ox+C(k),z:oz+d})}addLine(h);addLine(v)}});
curves.forEach(c=>addLine(c.getSpacedPoints(Math.ceil(c.getLength()/5))));
// junctions: roads that touch, then road ends that stop a little short of the next road
for(let a=0;a<N.length;a++)for(let b=a+1;b<N.length;b++)if(N[a].line!==N[b].line&&Math.hypot(N[a].x-N[b].x,N[a].z-N[b].z)<6)link(a,b);
ends.forEach(([a,l])=>{let best=-1,bd=30;N.forEach((q,i)=>{const d=Math.hypot(q.x-N[a].x,q.z-N[a].z);if(q.line!==l&&d<bd&&clear(N[a],q)){bd=d;best=i}});if(best>=0)link(a,best)});
function nearest(p){const c=N.map((q,i)=>[Math.hypot(q.x-p.x,q.z-p.z),i]).sort((a,b)=>a[0]-b[0]);const hit=c.slice(0,12).find(([,i])=>clear(p,N[i]));return(hit||c[0])[1]}
// one search from the goal gives the way there from everywhere, so it is kept until the goal changes
const cache=new Map();
function tree(g){if(cache.has(g))return cache.get(g);const dist=new Float64Array(N.length).fill(1e12),next=new Int32Array(N.length).fill(-1),heap=[[0,g]];dist[g]=0;
 const push=v=>{let i=heap.push(v)-1;while(i){const p=(i-1)>>1;if(heap[p][0]<=v[0])break;heap[i]=heap[p];i=p}heap[i]=v};
 const pop=()=>{const top=heap[0],v=heap.pop();if(heap.length){let i=0;for(;;){let c=2*i+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[c][0]>=v[0])break;heap[i]=heap[c];i=c}heap[i]=v}return top};
 while(heap.length){const[d,a]=pop();if(d>dist[a])continue;for(const[b,w]of E[a])if(d+w<dist[b]){dist[b]=d+w;next[b]=a;push([d+w,b])}}
 if(cache.size>12)cache.clear();cache.set(g,next);return next}
window.roadRoute=(a,b)=>{if(Math.hypot(b.x-a.x,b.z-a.z)<18&&clear(a,b))return[b];
 const g=nearest(b),next=tree(g),out=[];for(let i=nearest(a);i>=0;i=next[i])out.push(N[i]);out.push(b);
 // never send the player backwards to a point already passed
 while(out.length>1&&Math.hypot(out[1].x-a.x,out[1].z-a.z)<=Math.hypot(out[1].x-out[0].x,out[1].z-out[0].z)&&clear(a,out[1]))out.shift();
 return out};
window.__roads={N,E};
// the top arrow and the small map follow the same road path
const goal=()=>state=='pickup'&&pax?pax:state=='drop'?dest:null;
let path=[],tick=1;
hooks.push(dt=>{const g=goal(),w=man.on?man:car;if(!g||window.fly){path=[];return}if((tick+=dt)>.4){tick=0;path=roadRoute(w,g)}
 if(!path.length)return;let px=w.x,pz=w.z,left=14,x=px,z=pz;
 for(const q of path){const L=Math.hypot(q.x-px,q.z-pz);if(L>=left){x=px+(q.x-px)*left/L;z=pz+(q.z-pz)*left/L;break}left-=L;x=px=q.x;z=pz=q.z}
 $('arrow').style.transform='rotate('+(Math.atan2(z-w.z,x-w.x)-w.a)+'rad)'});
const map0=drawMap;drawMap=()=>{map0();if(!path.length)return;mx.save();mx.translate(130,130);mx.rotate(-Math.PI/2-car.a);mx.scale(1.7,1.7);mx.translate(-car.x,-car.z);
 mx.strokeStyle=state=='pickup'?'#ffd600':'#ff5a28';mx.lineWidth=2.5;mx.lineJoin='round';mx.beginPath();mx.moveTo(car.x,car.z);path.forEach(p=>mx.lineTo(p.x,p.z));mx.stroke();mx.restore()};
})();
