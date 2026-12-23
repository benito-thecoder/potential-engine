// get out, walk, get in (E or button)
document.head.insertAdjacentHTML('beforeend','<style>.gx{position:fixed;top:206px;height:44px;border-radius:22px;border:2px solid var(--saffron);background:var(--panel);color:var(--ink);font:13px Georgia;z-index:5}#req{top:258px}</style>');
const btn=(t,left,w,fn)=>{const b=document.body.insertBefore(document.createElement('button'),$('intro'));b.className='gx';b.textContent=t;b.style.cssText='left:'+left+'px;width:'+w+'px';b.onclick=fn;return b};
window.man={on:false,x:0,z:0,a:0,t:0};
if(!owned[using]){using='auto';apply()}
const hero=new THREE.Group(),legs=makeHuman(hero,'#8d5a3b');hero.scale.setScalar(.9);hero.visible=false;sc.add(hero);
let mine=using;
function enter(){if(!started||paused||roll>=0)return;
 if(!man.on){if(Math.abs(car.v)>2)return say('Stop first');man.on=true;man.a=car.a;man.x=car.x+Math.sin(car.a)*2.4;man.z=car.z-Math.cos(car.a)*2.4;hero.visible=true;return}
 const v=CARS.find(v=>/hatch|sedan|suv/.test(v.type)&&Math.hypot(v.x-man.x,v.z-man.z)<4.5);
 if(Math.hypot(car.x-man.x,car.z-man.z)>4.5){if(!v)return say('Walk up to your vehicle or a car');
  if(owned[using])mine=using;using=v.type=='suv'?'suv':'hatch';car.x=v.x;car.z=v.z;car.a=v.a;drop(v);apply();fuel=V.tank;callPolice();say('Car taken! Police are coming')}
 man.on=false;hero.visible=false}
const eb=btn('Get out',10,96,enter);addEventListener('keydown',e=>{if(e.key.toLowerCase()=='e'&&!e.repeat)enter()});
const update0=update;update=(dt,t)=>{if(!man.on)return update0(dt,t);const k=Object.assign({},K);for(const q in K)K[q]=0;car.v=0;update0(dt,t);Object.assign(K,k);
 man.a+=(K.r-K.l)*2.6*dt;const s=(K.gas?6:K.brake?-3:0)*dt,x=man.x+Math.cos(man.a)*s,z=man.z+Math.sin(man.a)*s;
 if(!R.some(r=>x>r.x-.5&&x<r.x+r.w+.5&&z>r.z-.5&&z<r.z+r.h+.5)){man.x=x;man.z=z}man.t+=Math.abs(s)*1.8;const w=s?Math.sin(man.t)*.6:0;legs.forEach((l,i)=>l.rotation.z=[w,-w,-w,w][i]);
 hero.position.set(man.x,0,man.z);hero.rotation.y=-man.a};
const render0=rd.render.bind(rd);rd.render=(s,c)=>{if(man.on&&!window.fly){driver.g.visible=false;c.position.set(man.x-Math.cos(man.a)*6,3.6,man.z-Math.sin(man.a)*6);c.lookAt(man.x,1.4,man.z)}render0(s,c)};

