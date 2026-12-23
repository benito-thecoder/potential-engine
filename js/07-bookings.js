// ---------- game ----------
let started=false,state='pickup',pax=null,dest=null,timer=0,money=0,tt=0,st=0;
const names=['Tourist from Delhi','Photographer','Pilgrim family','Backpacker','Sadhu baba','Bride and family'];
function say(t){const e=$('toast');e.textContent=t;e.style.opacity=1;tt=2.2}
let offer=null,wait=0;const temples=['Banke Bihari','Prem Mandir','ISKCON','Nidhivan','Radha Raman'];
function newPax(){pax=dest=offer=null;state='idle';wait=4;bP.visible=bD.visible=false;$('bar').style.display=$('req').style.display=$('dot').style.display='none';$('obj').textContent='Waiting for a booking';$('dist').textContent=''}
function book(){const o=car.x<-105?-400:0,away=Math.random()<.3,to=away?(o?0:-400):o;let a,b;do{a=C(Math.floor(rnd(0,6)))+o;b=C(Math.floor(rnd(0,7)))}while(Math.hypot(a-car.x,b-car.z)<50);
 const i=Math.floor(rnd(0,to?5:7));offer={x:a,z:b,n:pick(names),dest:to?{x:C(i+1)-400,z:C(0),n:temples[i]}:{x:185,z:C(i),n:ghats[i]+' Ghat'}};
 $('rt').textContent=offer.n+' wants a ride to '+offer.dest.n+(away?(to?' in Vrindavan':' in Kashi')+' (highway trip)':'');$('dot').style.display='block';beep(1200,.12,'sine',.15);setTimeout(()=>beep(1600,.2,'sine',.15),130)}
$('bell').onclick=()=>{if(offer)$('req').style.display=$('req').style.display=='block'?'none':'block';else say('No bookings yet')};
$('ok').onclick=()=>{pax=offer;offer=null;state='pickup';bP.visible=true;bP.position.x=pax.x;bP.position.z=pax.z;$('req').style.display=$('dot').style.display='none';say('Booking accepted: '+pax.n)};
$('no').onclick=newPax;
function honk(){if(!started)return;beep(420,.18,'square',.07);setTimeout(()=>beep(420,.25,'square',.07),230);cows.forEach(c=>{if(Math.hypot(c.x-car.x,c.z-car.z)<40)c.p=1.6});peds.forEach(p=>{if(Math.hypot(p.x-car.x,p.z-car.z)<30)p.p=1.5})}
window.__start=()=>{$('intro').style.display='none';started=true;engine();newPax();beep(520,.15)};
