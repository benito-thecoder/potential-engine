// draw scenery only when it is close enough to see
const skip=new Set([sky,sunSp,sun,sun.target,rick,cop.g,rain,bP,bD,mark,hero,waiting.g,...cows.map(c=>c.g),...peds.map(p=>p.g)]),CULL=[],bb=new THREE.Box3(),sp3=new THREE.Sphere();
sc.updateMatrixWorld(true);sc.children.forEach(o=>{if(skip.has(o)||o.isLight)return;bb.setFromObject(o);if(bb.isEmpty())return;bb.getBoundingSphere(sp3);if(sp3.radius<60)CULL.push({o,x:sp3.center.x,z:sp3.center.z,r:sp3.radius})});
let ct=1;hooks.push(dt=>{if((ct+=dt)<.4)return;ct=0;const w=man.on?man:car,far=lite?120:175;CULL.forEach(c=>c.o.visible=Math.hypot(c.x-w.x,c.z-w.z)<far+c.r)});
