// ---------- highway, Vrindavan, signs ----------
const flat=(w,d,m,x,y,z)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);p.rotation.x=-Math.PI/2;p.position.set(x,y,z);p.receiveShadow=true;sc.add(p)};
function sign(t,x,y,z,ry){const c=mk(512,128,a=>{a.fillStyle='#0b6b3a';a.fillRect(0,0,512,128);a.strokeStyle='#fff';a.lineWidth=6;a.strokeRect(6,6,500,116);a.fillStyle='#fff';a.font='bold 40px Georgia';a.textAlign='center';a.fillText(t,256,78,480)});
 const g=new THREE.Group(),f=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}),e=M('#c9ced3',.4,{metalness:.6});g.position.set(x,y,z);g.rotation.y=ry;sc.add(g);
 g.add(new THREE.Mesh(new THREE.BoxGeometry(8,2,.35),[e,e,e,e,f,f]));if(y<8)[-3.4,3.4].forEach(k=>box(.22,y,.22,e,k,-y/2,0,g))}
flat(200,200,M('#f3dfd0',1,{map:roadT}),-305,.02,95);
for(let i=0;i<6;i++)for(let j=0;j<6;j++){const x=i*30-390,z=j*30+10,h=6+(i+j*2)%4*2,col=['#f6c1b4','#fff1d6','#f4a6c0','#bfe0c8','#ffd27a'][(i*2+j)%5],big=i==2&&j==2;
 box(20,h,20,M(col,.9,{map:fm[(i+j)%8]}),x+10,h/2,z+10);box(21,.6,21,'#fff',x+10,h+.3,z+10);
 if(big||(i+j)%3==0){const n=big?3:1;for(let q=0;q<n;q++){const d=new THREE.Mesh(new THREE.SphereGeometry(big?4:3,16,10,0,7,0,Math.PI/2),M(big?'#fff':'#e8832a',.4));d.position.set(x+10+(q-(n-1)/2)*7,h+.6,z+10);d.scale.y=q==1?2:1.4;sc.add(d)}}
 R.push({x,z,w:20,h:20})}
['Banke Bihari','Prem Mandir','ISKCON','Nidhivan','Radha Raman'].forEach((n,i)=>sign(n,C(i+1)-400,5,4+i%2,0));
['Chai ☕ Banarasi','Paan Bhandar','Silk Sarees','Lassi Corner','Godowlia Chowk','BHU Road','Sweets & Kachori','Lanka Market'].forEach((t,i)=>sign(t,30*(i%5)+20,3.6,30*(i%6)+9.8,0));
const trees=[];for(const o of [0,-400])for(let i=0;i<7;i++)for(let j=0;j<7;j++)if((i*3+j)%4==1){const x=i*30+o+(i<6?9:1),z=j*30+(j<6?9:1);trees.push({x,z,r:.3});box(.4,3,.4,'#6a4a30',x,1.5,z);ell(1.6,1.5,1.6,M((i+j)%2?'#3f7d3a':'#6a9a2f',1),x,4,z,sc)}
