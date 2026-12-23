// phone tuning: lower pixel ratio, and effects drop automatically when the frame rate is low
const TIER=[{reflect:0,ao:0,bloom:0,rays:0},{reflect:0,ao:0,bloom:1,rays:0},{reflect:0,ao:1,bloom:1,rays:0},{reflect:0,ao:1,bloom:1,rays:1},{reflect:1,ao:1,bloom:1,rays:1}];
let tier=TOUCH?3:4,qa=0,qn=0,qh=120;
if(TOUCH){rd.setPixelRatio(1);rs()}
const applyQ=()=>{Object.assign(GQ,TIER[tier]);if(!tier&&!lite){lite=true;sun.castShadow=false;rd.setPixelRatio(.8);rs()}};applyQ();
hooks.push(dt=>{if(!started||paused)return;if(qh>0){qh--;return}qa+=dt;if(++qn<90)return;const f=qn/qa;qa=qn=0;if(f<40&&tier>0){tier--;applyQ();qh=90;say('Graphics lowered for smoother play')}});
