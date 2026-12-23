// petrol + CNG: one station serves every vehicle
const STATIONS=[];let paid=0,warned=false;
hooks.push(dt=>{fuel=Math.max(0,fuel-Math.abs(car.v)*dt*.012);
 const kind=FLEET.find(f=>f.id==using).car?'Petrol':'CNG',d=Math.min(...STATIONS.map(s=>Math.hypot(s.x-car.x,s.z-car.z)));
 if(d<9&&Math.abs(car.v)<1&&fuel<V.tank&&(money>0||fuel<25)){const add=Math.min(35*dt,V.tank-fuel);fuel+=add;paid+=add*.5;const c=Math.floor(paid);paid-=c;money=Math.max(0,money-c);$('money').textContent='₹'+money}
 if(fuel<V.tank*.2&&!warned){say('Low '+kind+'! Find a fuel station');warned=true}if(fuel>V.tank*.3)warned=false;
 stat.textContent=(state=='drop'?'Mood '+Math.round(mood)+'%\n':'')+kind+' '+Math.round(fuel/V.tank*100)+'%'+(fuel<V.tank*.3?' (pump '+Math.round(d)+' m)':'')+'\n'+sky_name});
