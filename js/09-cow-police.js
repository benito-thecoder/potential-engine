// ---------- cow anger, casualties, police ----------
let cowHits=0,cowCd=0,chase=0,chasers=[],trail=[],angry=null,roll=-1,wanted=false,lose=0,grab=0;
const cop={g:new THREE.Group(),x:0,z:0,tx:0,tz:0,a:0,on:false};
box(3.6,.9,1.8,'#f4f4f4',0,.95,0,cop.g);box(1.9,.8,1.7,'#24408f',-.4,1.8,0,cop.g);
const siren=box(.5,.25,1.1,new THREE.MeshBasicMaterial({color:'#ff2020'}),-.4,2.35,0,cop.g);
[[-1.2,-.9],[-1.2,.9],[1.2,-.9],[1.2,.9]].forEach(q=>wheel(.42,.3,q[0],.42,q[1],cop.g));cop.g.visible=false;sc.add(cop.g);
function callPolice(){if(wanted)return;wanted=true;lose=grab=0;
 cop.i=Math.max(0,trail.length-30);const q=trail[cop.i]||{x:C(3),z:C(3)};cop.x=q.x;cop.z=q.z;
cop.on=cop.g.visible=true}
function calm(){wanted=false;cop.on=cop.g.visible=false}
function kill(p){p.dead=12;p.g.rotation.z=Math.PI/2;say('A person was killed. Police are after you!');beep(110,.6,'sawtooth',.1);callPolice()}
function touch(h,speed){const o=h.o;
 if(h.type=='cow'){if(speed>3&&cowCd<=0&&roll<0){cowCd=1.5;moo();
   if(chase>0)join(o);else{o.p=1;if(++cowHits>=3){cowHits=0;chase=33;join(o);beep(200,.6,'sawtooth',.12)}else say('You hit a cow! '+cowHits+' of 3')}}}
 else if(h.type=='ped'){o.touched=true;if(speed>2&&o.cd<=0){o.cd=1.2;o.n++;if(o.n>=2)kill(o);else say('You hit a person! Dekh ke chalo!')}}
 else if(h.type=='wall'&&speed>10)say('Thok diya!')}
function join(c){if(!c.chase){c.chase=true;c.i=trail.length-1;c.home=[c.x,c.z,c.h,c.d];chasers.push(c)}}
function endChase(){chasers.forEach(c=>{c.chase=false;[c.x,c.z,c.h,c.d]=c.home});chasers=[];chase=0}
function follow(o,s){while(o.i<trail.length&&Math.hypot(trail[o.i].x-o.x,trail[o.i].z-o.z)<1)o.i++;const q=trail[o.i]||car,dx=q.x-o.x,dz=q.z-o.z,d=Math.hypot(dx,dz)||1,k=Math.min(1,s/d);return {x:o.x+dx*k,z:o.z+dz*k,dx,dz}}
function police(dt){if(!cop.on)return;const s=17*dt,far=Math.hypot(car.x-cop.x,car.z-cop.z);
 const n=follow(cop,17*dt);cop.a=Math.atan2(n.dz,n.dx);
 if(over(carParts(car.x,car.z,car.a),{x:n.x,z:n.z,r:1.3})<=0){cop.x=n.x;cop.z=n.z}
 grab=far<5.5&&Math.abs(car.v)<4?grab+dt:Math.max(0,grab-dt);
 lose=far>65?lose+dt:0;
 if(grab>1.5){calm();money=Math.max(0,money-300);car.v=0;newPax();say('Busted! Police fined you ₹300');beep(150,.5,'sawtooth')}
 else if(lose>8){calm();say('You escaped the police')}}
