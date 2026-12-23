// automatic graphics: watches the real frame rate and moves quality down (or back up) to keep play smooth
(()=>{
// [pixel ratio, shadows (0 off, 1 every 2nd frame, 2 every frame), ambient occlusion, bloom, sun rays, water reflection, short view]
const LV=[[.65,0,0,0,0,0,1],[.8,0,0,0,0,0,1],[1,1,0,0,0,0,0],[1,2,0,1,0,0,0],[1.25,2,1,1,0,0,0],[1.25,2,1,1,1,1,0]];
const MODES=['Auto','Low','High'];let mode=0,level=TOUCH?2:4,max=LV.length-1,shadow=2,wait=3,t0=0,prev=0,frames=0,good=0,n=0;
try{mode=+localStorage.getItem('kashi-gfx')||0}catch(e){}
function set(l){level=l;const[px,sh,ao,bloom,rays,refl,short]=LV[l];Object.assign(GQ,{ao,bloom,rays,reflect:refl});lite=!!short;shadow=sh;
 sun.castShadow=sh>0;rd.shadowMap.autoUpdate=sh==2;rd.shadowMap.needsUpdate=true;
 rd.setPixelRatio(Math.min(px,Math.max(1,devicePixelRatio||1)));dispatchEvent(new Event('resize'))}
const old=$('gfx'),btn=old.cloneNode(true);old.replaceWith(btn);
function choose(m){mode=m;btn.textContent=MODES[m];set(m==1?1:m==2?4:level);wait=2;frames=good=0;try{localStorage.setItem('kashi-gfx',m)}catch(e){}}
btn.title='Graphics: Auto, Low or High';btn.addEventListener('pointerdown',e=>{e.preventDefault();choose((mode+1)%3);say('Graphics: '+MODES[mode])});
choose(mode);
hooks.push(dt=>{if(shadow==1&&++n%2==0)rd.shadowMap.needsUpdate=true;
 const now=performance.now(),gap=now-prev;prev=now;
 if(mode||!started||gap>500){frames=0;return}
 if(wait>0){wait-=dt;frames=0;return}
 if(!frames++){t0=now;return}
 const secs=(now-t0)/1000;if(secs<2)return;const fps=(frames-1)/secs;frames=0;
 if(fps<45&&level>0){max=level-1;set(Math.max(0,level-(fps<28?2:1)));wait=2;good=0}
 else if(fps>57&&level<max){if(++good>=4){set(level+1);wait=2;good=0}}else good=0});
window.__gfx={get level(){return level},set};
})();
