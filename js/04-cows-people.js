// ---------- cows & people ----------
const hideTs=[0,1,2].map(i=>tex(mk(128,128,(x,w,h)=>{x.fillStyle=['#f2ebdf','#e7dcc8','#d9c7a8'][i];x.fillRect(0,0,w,h);for(let n=0;n<6;n++){x.fillStyle=['#6b4a2f','#2b2b2b','#8a5a36'][i];x.beginPath();x.ellipse(Math.random()*w,Math.random()*h,10+Math.random()*22,8+Math.random()*16,Math.random()*3,0,7);x.fill()}noise(x,w,h,300,.1)})));
const EG=new THREE.SphereGeometry(1,10,8);
function ell(rx,ry,rz,m,x,y,z,p,rot){const e=new THREE.Mesh(EG,m);e.scale.set(rx,ry,rz);e.position.set(x,y,z);if(rot)e.rotation.set(rot[0],rot[1],rot[2]);e.castShadow=e.receiveShadow=true;p.add(e);return e}
function makeCow(g,i){const hm=M('#fff',.9,{map:hideTs[i]}),sk=M('#d9b8a8',.8),dk=M('#2a1d15',.9),hf=M('#1d1d1d',.6),hn=M('#e8dfc8',.6);
 ell(1.75,.95,.95,hm,0,2.05,0,g);ell(.85,.85,.9,hm,-1.15,1.95,0,g);ell(.6,.55,.6,hm,.85,2.7,0,g);
 ell(.9,.5,.55,hm,1.7,2.3,0,g,[0,0,-.5]);ell(.62,.42,.42,hm,2.4,1.95,0,g,[0,0,-.6]);ell(.3,.27,.3,sk,2.8,1.65,0,g);
 ell(.6,.35,.25,hm,1.5,1.65,0,g);ell(.35,.25,.3,sk,-.6,1.2,0,g);
 [-1,1].forEach(s=>{ell(.32,.09,.17,hm,2.2,2.3,s*.52,g,[s*.4,0,0]);ell(.07,.32,.07,hn,2.15,2.55,s*.3,g,[s*.5,0,0]);ell(.07,.07,.07,dk,2.55,2.07,s*.3,g);
  [[1.1,s*.45],[-1.1,s*.5]].forEach(q=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.17,.11,1.1,8),hm);l.position.set(q[0],.6,q[1]);l.castShadow=true;g.add(l);const hv=new THREE.Mesh(new THREE.CylinderGeometry(.13,.14,.16,8),hf);hv.position.set(q[0],.08,q[1]);g.add(hv)})});
 const tl=new THREE.Mesh(new THREE.CylinderGeometry(.035,.03,1.6,6),dk);tl.position.set(-1.95,1.6,0);tl.rotation.z=.12;g.add(tl);ell(.13,.28,.13,dk,-2.05,.8,0,g)}
function makeHuman(g,sk){const col=pick(['#d33','#2a7','#e8a','#fc3','#39c','#eee','#f28c18']),pant=pick(['#223','#ddd','#754']),saree=Math.random()<.35,m=c=>M(c,.85),limbs=[];
 const cyl=(a,b,h,c,x,y,z,p)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,10),m(c));o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};
 [-1,1].forEach(k=>{[[.95,k*.13,.12,pant,sk],[1.6,k*.36,.08,col,sk]].forEach((d,i)=>{const j=new THREE.Group();j.position.set(0,d[0],d[1]);g.add(j);limbs.push(j);
  cyl(d[2],d[2]*.7,i?.45:.85,d[3],0,i?-.22:-.43,0,j);if(i){cyl(.055,.045,.35,sk,0,-.6,0,j);ell(.06,.08,.05,m(sk),0,-.82,0,j)}else ell(.19,.07,.11,m('#222'),.06,-.88,0,j)})});
 cyl(.27,.22,.75,col,0,1.32,0,g).scale.x=.65;if(saree)cyl(.24,.38,.8,col,0,.68,0,g).scale.x=.8;
 cyl(.07,.08,.14,sk,0,1.75,0,g);ell(.19,.23,.19,m(sk),0,2.0,0,g);ell(.21,.17,.21,m('#171010'),-.04,2.11,0,g);if(saree)ell(.13,.13,.13,m('#171010'),-.2,1.98,0,g);
 ell(.2,.17,.34,m(col),0,1.6,0,g);ell(.17,.14,.22,m(pant),0,.98,0,g);ell(.05,.04,.04,m(sk),.19,1.97,0,g);
 [-1,1].forEach(k=>ell(.025,.025,.025,m('#111'),.18,2.02,k*.07,g));return limbs}
const cows=[];for(let n=0;n<26;n++){const o=n<18?0:-400,h=n%2==0,k=Math.floor(rnd(0,7)),g=new THREE.Group();makeCow(g,n%3);
 g.scale.setScalar(.55);sc.add(g);cows.push({g,h,o,x:(h?rnd(15,165):C(k))+o,z:h?C(k):rnd(15,165),d:Math.random()<.5?-1:1,p:0})}
const peds=[];for(let n=0;n<44;n++){const o=n<30?0:-400,h=n%2==0,k=Math.floor(rnd(0,7)),g=new THREE.Group(),limbs=makeHuman(g,pick(['#8d5a3b','#a4693f','#6f4630']));
 g.scale.setScalar(.82);sc.add(g);peds.push({g,h,o,limbs,c:0,n:0,cd:0,dead:0,x:(h?rnd(8,172):C(k)+pick([-3.4,3.4]))+o,z:h?C(k)+pick([-3.4,3.4]):rnd(8,172),d:Math.random()<.5?-1:1,s:rnd(.9,1.5),p:0,t:rnd(0,6)})}
// markers
const bm=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false});
const bP=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,45,18,1,true),bm('#ffd600')),bD=new THREE.Mesh(new THREE.CylinderGeometry(3,3,45,18,1,true),bm('#ff5a28'));
bP.position.y=22;bD.position.y=22;sc.add(bP,bD);bP.visible=bD.visible=false;
