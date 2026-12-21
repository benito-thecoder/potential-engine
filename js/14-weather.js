// day, night and monsoon
var sky_name='Day';
const PHASES=[['Day',.95,1,false,75],['Evening',.75,.8,false,45],['Night',.38,.25,false,45],['Monsoon',.6,.55,true,75]];
const head=new THREE.SpotLight('#fff1c0',0,60,.55,.6,1);head.position.set(2.3,1.4,0);head.target.position.set(14,0,0);rick.add(head,head.target);
const drops=new Float32Array(1800);for(let i=0;i<600;i++)drops.set([rnd(-30,30),rnd(0,18),rnd(-30,30)],i*3);
const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(drops,3));
const rain=new THREE.Points(rg,new THREE.PointsMaterial({color:'#cfe4ff',size:.12,transparent:true,opacity:.7}));rain.visible=false;rain.frustumCulled=false;sc.add(rain);
let clock=0,phase=0;
hooks.push(dt=>{clock+=dt;const n=Math.floor(clock/PHASES[phase][4]);
 if(n){clock=0;phase=(phase+1)%4;say(['A new morning','Evening in the galis','Night falls, headlight on','Monsoon! Roads are slippery'][phase])}
 const [name,exp,light,wet]=PHASES[phase],k=Math.min(1,dt);sky_name=name;
 rd.toneMappingExposure+=(exp-rd.toneMappingExposure)*k;sc.fog.color.copy(new THREE.Color(HZ)).multiplyScalar(light);sky.material.color.setScalar(light);
 head.intensity=name=='Night'?4:0;V.grip=wet?.5:1;rain.visible=wet;
 if(wet){for(let i=1;i<1800;i+=3){drops[i]-=22*dt;if(drops[i]<0)drops[i]+=18}rg.attributes.position.needsUpdate=true;rain.position.set(car.x,0,car.z)}});
