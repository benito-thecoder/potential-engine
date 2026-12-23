// ---------- world ----------
const gr=new THREE.Mesh(new THREE.PlaneGeometry(S+60,S+60),M('#fff',1,{map:roadT}));gr.rotation.x=-Math.PI/2;gr.scale.x=.88;gr.position.set(80,0,S/2);gr.receiveShadow=true;sc.add(gr);
const gh=new THREE.Mesh(new THREE.PlaneGeometry(10,S),M('#fff',.9,{map:stoneT}));gh.rotation.x=-Math.PI/2;gh.position.set(185,.02,S/2);gh.receiveShadow=true;sc.add(gh);
const stoneM=M('#d8c6a0',.9);
for(let i=0;i<9;i++)box(1.3,3,S,stoneM,190.7+i*1.3,-.3*i-1.5,S/2);
riverT.offset.set(0,0);const river=new THREE.Mesh(new THREE.PlaneGeometry(260,S+160),M('#fff',.25,{map:riverT,metalness:.15,emissive:'#0a2430'}));river.rotation.x=-Math.PI/2;river.position.set(320,-2.5,S/2);river.receiveShadow=true;sc.add(river);
// buildings
const R=[],roofM=M('#5a3b24',.9);
for(let i=0;i<6;i++)for(let j=0;j<6;j++){const x=i*30+10,z=j*30+10,h=10+((i*7+j*5)%5)*2.6,k=(i*7+j*3)%8,t=fm[k].clone();t.repeat.set(2,h/10);t.needsUpdate=true;
 const W=rnd(13,20),D=rnd(13,20),X=x+rnd(0,20-W),Z=z+rnd(0,20-D);if(Math.abs(x+10-95-55*Math.sin((z+10)/35))<17)continue;
 const wm=M('#fff',.9,{map:t});const b=new THREE.Mesh(new THREE.BoxGeometry(W,h,D),[wm,wm,roofM,roofM,wm,wm]);b.position.set(X+W/2,h/2,Z+D/2);b.castShadow=b.receiveShadow=true;sc.add(b);
 box(W+1,.8,D+1,'#6a4a30',X+W/2,h+.4,Z+D/2);box(W+2,.35,D+2,'#e9dcc0',X+W/2,h-.2,Z+D/2);
 for(let s=0;s<3;s++)box(.5,2.2,.5,'#444',x+3+s*7,h+1.5,z+4,null,true);
 if((i*5+j*2)%7==0){const pts=[];for(let q=0;q<=12;q++){const u=q/12;pts.push(new THREE.Vector2(5.5*Math.pow(1-u,.7)+.12,u*14))}
  const sh=new THREE.Mesh(new THREE.LatheGeometry(pts,14),M('#e8832a',.7));sh.position.set(x+10,h+.8,z+10);sh.castShadow=true;sc.add(sh);
  const kal=new THREE.Mesh(new THREE.SphereGeometry(.9,10,8),M('#d4a017',.3,{metalness:.7}));kal.position.set(x+10,h+15.3,z+10);sc.add(kal);box(.12,3.5,.12,'#222',x+10,h+17.5,z+10);box(2.2,1.2,.08,'#d62828',x+11.2,h+18.6,z+10,null,false)}
 R.push({x:X,z:Z,w:W,h:D})}
// lamps
for(let i=0;i<7;i++)for(let j=0;j<7;j++)if((i+j)%2==0){const x=i*30+9,z=j*30+9;box(.18,5.5,.18,'#222',x,2.75,z);const b=new THREE.Mesh(new THREE.SphereGeometry(.35,8,6),new THREE.MeshBasicMaterial({color:'#ffd27a'}));b.position.set(x,5.7,z);sc.add(b)}
// ghat labels, chhatris
const ghats=['Assi','Tulsi','Harishchandra','Kedar','Dashashwamedh','Manikarnika','Panchganga'];
ghats.forEach((n,i)=>{const cv=mk(256,64,(x)=>{x.fillStyle='rgba(28,19,13,.82)';x.fillRect(0,0,256,64);x.fillStyle='#ffd27a';x.font='bold 30px Georgia';x.textAlign='center';x.fillText(n,128,42)});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv)}));s.scale.set(12,3,1);s.position.set(183,7,C(i));sc.add(s);
 const z=i*30+20;box(.25,3.2,.25,'#5a3b24',192,1.5,z);const cn=new THREE.Mesh(new THREE.ConeGeometry(2.8,1.5,10),M(pick(['#d94f4f','#e8a33d','#e8e0c8']),.9));cn.position.set(192,3.9,z);cn.castShadow=true;sc.add(cn)});
// boats
const boats=[];for(let i=0;i<7;i++){const g=new THREE.Group();box(7.5,.9,2.3,pick(['#2f7fb0','#d94f4f','#e8a33d','#3f9a6a']),0,.2,0,g);box(2,.9,2.1,'#eee',3.9,.5,0,g).rotation.y=0;box(1.6,.25,2.6,'#6a4a30',-1.2,.9,0,g);g.position.set(rnd(206,250),-2.2,i*27+8);g.rotation.y=rnd(-.2,.2);sc.add(g);boats.push({g,p:rnd(0,6)})}
