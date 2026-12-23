// zigzag highways, Kanpur, Lucknow, temples, fuel stations
flat(440,720,M('#7d8a4a',1),-210,-.04,95);
const domeG=new THREE.SphereGeometry(1,14,8,0,7,0,Math.PI/2);
function dome(x,y,z,r,c){const d=new THREE.Mesh(domeG,M(c,.4));d.position.set(x,y,z);d.scale.set(r,r*1.3,r);sc.add(d)}
function city(name,ox,oz,cols){WALK.push([ox,ox+130,oz,oz+130]);flat(130,130,M('#d9c9ae',1,{map:roadT}),ox+65,.03,oz+65);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(i==1&&j==1)continue;const x=ox+i*30+10,z=oz+j*30+10,h=7+(i+j*2)%4*2;
  box(20,h,20,M(cols[(i+j)%cols.length],.9,{map:fm[(i*3+j)%8]}),x+10,h/2,z+10);box(21,.6,21,'#eee',x+10,h+.3,z+10);if((i+j)%3==0)dome(x+10,h+.5,z+10,3,'#fff1d6');R.push({x,z,w:20,h:20})}
 sign('Welcome to '+name,ox+65,7,oz+(oz<0?128:2),0);
 for(let n=0;n<4;n++){const g=new THREE.Group(),h=n%2==0,c=C(1+n%3);makeCow(g,n%3);g.scale.setScalar(.55);sc.add(g);cows.push({g,h,o:ox,oz,max:122,x:ox+(h?rnd(20,110):c),z:oz+(h?c:rnd(20,110)),d:1,p:0})}
 for(let n=0;n<8;n++){const g=new THREE.Group(),h=n%2==0,c=C(1+n%3)+3.4,limbs=makeHuman(g,'#8d5a3b');g.scale.setScalar(.82);sc.add(g);peds.push({g,h,o:ox,oz,max:122,limbs,c:0,n:0,cd:0,dead:0,x:ox+(h?rnd(10,115):c),z:oz+(h?c:rnd(10,115)),d:1,s:rnd(.9,1.5),p:0,t:n})}}
city('Kanpur',-170,-240,['#c9a27a','#b0b7a8','#d8b28c']);city('Lucknow',-170,300,['#e8cf9a','#f0dfb8','#d9a86c']);
// paan stains on Kanpur roads
const stainG=new THREE.CircleGeometry(1,7),stainM=new THREE.MeshBasicMaterial({color:'#8e1b12'});
for(let n=0;n<220;n++){const v=rnd(2,128),c=C(Math.floor(rnd(0,5))),h=n%2,p=new THREE.Mesh(stainG,stainM);p.rotation.x=-Math.PI/2;p.scale.set(rnd(.15,.7),rnd(.1,.45),1);p.position.set(-170+(h?v:c+rnd(-4,4)),.1,-240+(h?c+rnd(-4,4):v));sc.add(p)}
// Rumi Darwaza over the road into Lucknow
const gate=new THREE.Group();gate.position.set(-80,0,288);sc.add(gate);
ext([[-13,0],[-13,13],[-11,21,0,24],[11,21,13,13],[13,0],[7,0],[7,8],[6,13,0,15],[-6,13,-7,8],[-7,0]],3,'#d3ad72',gate);
for(let k=-5;k<=5;k++)dome(-80+k*2.3,22.5-k*k*.35,288,.8,'#e6c58c');dome(-80,25,288,2,'#e6c58c');sign('Rumi Darwaza',-80,17.5,286,0);
// temples behind every drop point, facing the road
function temple(x,z,ry,wall,top){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;sc.add(g);
 box(9,.8,8,'#c9b48a',0,.4,0,g);box(6,4,4,wall,0,2.8,-1.5,g);box(1.6,2.6,.1,'#3a1e10',0,2.1,.55,g);box(8,.4,3,wall,0,4.6,2,g);[-3.6,-1.4,1.4,3.6].forEach(k=>box(.35,3.6,.35,'#f1e2c0',k,2.6,3.2,g));
 const sh=new THREE.Mesh(new THREE.ConeGeometry(2.6,7,8),M(top,.6));sh.position.set(0,8.3,-1.5);g.add(sh);box(.1,2,.1,'#222',0,12.6,-1.5,g);box(1.4,.7,.06,'#e53935',.7,13.2,-1.5,g)}
for(let i=0;i<7;i++)temple(195,C(i),-Math.PI/2,['#e9d3a5','#d98c5f'][i%2],'#e8832a');
for(let i=0;i<5;i++){temple(C(i+1)-400,-7,0,'#fff1e0',['#fff','#f4a6c0'][i%2])}
const PLACES={Kanpur:['JK Temple','Moti Jheel Mandir','Green Park Mandir'],Lucknow:['Hanuman Setu','Chowk Haveli','Aminabad Mandir']};
[['Kanpur',-170,-240],['Lucknow',-170,300]].forEach(([n,ox,oz])=>PLACES[n].forEach((p,i)=>{const x=ox+C(i+1),z=oz-7;flat(12,14,M('#d9c9ae',1),x,.02,z);temple(x,z,0,'#f0dfb8','#b5483a');sign(p,x,5,oz-1.5,0)}));
// fuel stations take over one building block in each city
function station(x0,z0){for(let i=R.length;i--;)if(R[i].x>=x0&&R[i].x<x0+20&&R[i].z>=z0&&R[i].z<z0+20)R.splice(i,1);
 sc.children.filter(m=>m.isMesh&&!(m.geometry.parameters.width>=10&&m.geometry.type=='PlaneGeometry')&&m.position.x>x0-1&&m.position.x<x0+21&&m.position.z>z0-1&&m.position.z<z0+21).forEach(m=>sc.remove(m));
 flat(20,20,M('#8b8b90',.9),x0+10,.09,z0+10);const x=x0+10,z=z0+10;
 box(16,.6,11,'#f5f5f5',x,5,z);box(16.1,.25,11.1,'#1f8a4c',x,4.75,z);
 [[-7,-4],[7,-4],[-7,4],[7,4]].forEach(p=>{box(.4,4.8,.4,'#ddd',x+p[0],2.4,z+p[1]);poles.push({x:x+p[0],z:z+p[1],r:.3})});
 [[-3,'#1f8a4c'],[3,'#e8832a']].forEach(p=>{box(1,1.8,.7,p[1],x+p[0],.9,z);box(.7,.5,.75,'#111',x+p[0],1.4,z);poles.push({x:x+p[0],z,r:.6})});
 box(14,3.5,4,'#e8e0c8',x,1.75,z+8);R.push({x:x-7,z:z+6,w:14,h:4});sign('PETROL + CNG',x,6.3,z-5.6,Math.PI);STATIONS.push({x,z:z-3})}
[[70,70],[-360,100],[-130,-200],[-130,340]].forEach(p=>station(...p));
// bookings across all four cities
const CITIES=[{n:'Kashi',ox:0,oz:0,s:7},{n:'Vrindavan',ox:-400,oz:0,s:6,d:temples},{n:'Kanpur',ox:-170,oz:-240,s:5,d:PLACES.Kanpur},{n:'Lucknow',ox:-170,oz:300,s:5,d:PLACES.Lucknow}];
book=()=>{const here=CITIES.reduce((a,c)=>{const d=q=>Math.hypot(q.ox+q.s*15-car.x,q.oz+q.s*15-car.z);return d(c)<d(a)?c:a});
 const to=Math.random()<.35?pick(CITIES.filter(c=>c!=here)):here;let a,b,n=0;do{a=here.ox+C(Math.floor(rnd(0,here.s-1)));b=here.oz+C(Math.floor(rnd(0,here.s)))}while(Math.hypot(a-car.x,b-car.z)<50&&n++<20);
 const i=Math.floor(rnd(0,to.d?to.d.length:7));offer={x:a,z:b,n:pick(names),dest:to.d?{x:to.ox+C(i+1),z:to.oz+5,n:to.d[i]}:{x:185,z:C(i),n:ghats[i]+' Ghat'}};
 $('rt').textContent=offer.n+' wants a ride to '+offer.dest.n+', '+to.n;$('dot').style.display='block';beep(1200,.12,'sine',.15);setTimeout(()=>beep(1600,.2,'sine',.15),130)};
// minimap for the bigger world
MB.width=660;MB.height=710;{const m=MB.getContext('2d');m.translate(420,260);m.fillStyle='#4f5c33';m.fillRect(-420,-260,660,710);m.fillStyle='#2f6f8c';m.fillRect(190,-260,50,710);
 m.fillStyle='#b9a47d';WALK.forEach(([a,b,c,d])=>m.fillRect(a,c,b-a,d-c));m.fillStyle='#5a4228';R.forEach(r=>m.fillRect(r.x,r.z,r.w,r.h));m.fillStyle='#2ecc55';STATIONS.forEach(s=>m.fillRect(s.x-5,s.z-5,10,10))}
