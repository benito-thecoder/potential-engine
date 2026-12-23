// particle system: vehicle smoke, river mist, splash spray
const NP=TOUCH?350:700,PP=[],pa=new Float32Array(NP*3),ps=new Float32Array(NP),pq=new Float32Array(NP),pc=new Float32Array(NP*3),pg=new THREE.BufferGeometry();
for(let i=0;i<NP;i++)PP.push({l:0,m:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s0:1,s1:1,a:1,c:[1,1,1]});
[['position',pa,3],['aS',ps,1],['aA',pq,1],['aC',pc,3]].forEach(([k,a,n])=>pg.setAttribute(k,new THREE.BufferAttribute(a,n).setUsage(THREE.DynamicDrawUsage)));
const pm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{k:{value:600}},vertexShader:'attribute float aS,aA;attribute vec3 aC;varying float vA;varying vec3 vC;uniform float k;void main(){vA=aA;vC=aC;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=aS*k/-m.z;gl_Position=projectionMatrix*m;}',fragmentShader:'varying float vA;varying vec3 vC;void main(){float a=(1.-smoothstep(.15,1.,length(gl_PointCoord-.5)*2.))*vA;if(a<.01)discard;gl_FragColor=vec4(vC,a);}'});
const pts=new THREE.Points(pg,pm);pts.frustumCulled=false;sc.add(pts);let pi=0;
function emit(x,y,z,vx,vy,vz,life,s0,s1,a,c){const p=PP[pi++%NP];Object.assign(p,{l:life,m:life,x,y,z,vx,vy,vz,s0,s1,a,c})}
const GREY=[.55,.55,.55],BLACK=[.18,.18,.18],MIST=[.85,.92,.97],SPRAY=[.95,.98,1];let acc=0,sprayed=false;const sz3=new THREE.Vector2();
hooks.push((dt,t)=>{if(!started)return;acc+=dt;const near2=(x,z)=>Math.hypot(x-car.x,z-car.z)<60;
 if(!man.on&&acc>.05){const sp=Math.abs(car.v),r=Math.cos(car.a),s=Math.sin(car.a);emit(car.x-r*2.4,.6,car.z-s*2.4,-r*sp*.15+rnd(-.3,.3),rnd(.5,1),-s*sp*.15+rnd(-.3,.3),1.3,.5,2.4,.35,GREY)}
 if(acc>.2)CARS.forEach(v=>{if(near2(v.x,v.z)){const r=Math.cos(v.a),s=Math.sin(v.a),b=v.type=='truck'||v.type=='bus';emit(v.x-r*LEN[v.type]*1.9,b?3.6:.6,v.z-s*LEN[v.type]*1.9,rnd(-.2,.2),rnd(.6,1.2),rnd(-.2,.2),1.8,.6,3,b?.5:.25,b?BLACK:GREY)}});
 if(acc>.2){acc=0;for(let i=0;i<3;i++){const x=car.x+rnd(-55,55),z=car.z+rnd(-55,55);if(inWater(x,z))emit(x,rnd(.2,.8),z,rnd(-.3,.3)+(x>192?0:.6),0,x>192?.9:rnd(-.2,.2),6,6,12,.2,MIST)}}
 if(sink>0&&sink<.5&&!sprayed){sprayed=true;for(let i=0;i<45;i++)emit(car.x+rnd(-1.5,1.5),.5,car.z+rnd(-1.5,1.5),rnd(-4,4),rnd(3,8),rnd(-4,4),1.1,.7,.3,.8,SPRAY)}if(!sink)sprayed=false;
 rd.getDrawingBufferSize(sz3);pm.uniforms.k.value=sz3.y/(2*Math.tan(cam.fov*.00872665));
 PP.forEach((p,i)=>{if(p.l>0){p.l-=dt;const u=1-p.l/p.m;p.vy-=p.m<2?0:0;if(p.m<1.5&&p.c===SPRAY)p.vy-=9*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;pa.set([p.x,p.y,p.z],i*3);ps.set([p.s0+(p.s1-p.s0)*u],i);pq[i]=p.a*Math.min(1,u*6)*(1-u);pc.set(p.c,i*3)}else pq[i]=0});
 ['position','aS','aA','aC'].forEach(k=>pg.attributes[k].needsUpdate=true)});
