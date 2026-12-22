// passenger mood
const stat=document.body.appendChild(document.createElement('div'));
stat.style.cssText='position:fixed;right:12px;top:150px;color:#fff;font:bold 14px Georgia;text-align:right;text-shadow:0 1px 3px #000;pointer-events:none;white-space:pre-line';
let mood=100,lastV=0,shout=0,lastState='';
const tip=()=>Math.round(mood>40?(mood-40)*2:0);
hooks.push(dt=>{if(state!=lastState){if(state=='drop')mood=80;lastState=state}
 const loss=Math.abs(lastV)-Math.abs(car.v);lastV=car.v;shout-=dt;
 if(state!='drop')return;
 let hurt=loss>7?18:loss>V.brk*dt*.8&&Math.abs(car.v)>8?14*dt:0;
 if(roll>=0||chase>0)hurt+=4*dt;
 mood=Math.max(0,Math.min(100,mood-hurt+(hurt?0:(Math.abs(car.v)>9?2.5:0)*dt+(owned.music?1.5*dt:0))));
 if(shout<=0&&(hurt>5||mood<35)){say(pick(['Bhaiya, dheere chalao!','Arre! Meri kamar!','Sambhal ke, bhaiya!']));shout=5}
 else if(shout<=0&&mood>95){say('Wah! Kya chalate ho!');shout=12}});
