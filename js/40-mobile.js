// phones: ask for landscape, stop the page zooming, and never leave a button stuck down
(()=>{
const stop=e=>e.preventDefault();
['gesturestart','gesturechange','gestureend','dblclick','contextmenu'].forEach(t=>document.addEventListener(t,stop,{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1||!e.target.closest('.sheet,#gar,#intro'))e.preventDefault()},{passive:false});
document.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
const release=()=>{for(const k in K)K[k]=0;document.querySelectorAll('.on').forEach(b=>b.classList.remove('on'))};
addEventListener('blur',release);document.addEventListener('visibilitychange',release);addEventListener('orientationchange',release);
if(!TOUCH)return;
document.body.insertAdjacentHTML('beforeend','<div id="turn"><div class="ph">📱</div><h2>Turn your phone sideways</h2><p>The game plays best in landscape. If the screen does not turn, switch off rotation lock.</p><button id="turnFs">Full screen landscape</button><button id="turnNo">Play upright anyway</button></div>');
const mq=matchMedia('(orientation:portrait)');let skip=false,mine=false;
function check(){const show=mq.matches&&!skip;$('turn').style.display=show?'flex':'none';
 if(show&&!paused){paused=mine=true;release();car.v=0}else if(!show&&mine){paused=mine=false}}
$('turnNo').onclick=()=>{skip=true;check()};
$('turnFs').onclick=()=>{const fail=()=>say('Please turn the phone by hand');try{document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(fail)}catch(e){fail()}};
mq.addEventListener?mq.addEventListener('change',check):mq.addListener(check);check();
})();
