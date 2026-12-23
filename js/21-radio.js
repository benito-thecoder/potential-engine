// radio: three original loops (R or button)
const FM=[['Radio off'],['Ghat FM',[262,294,330,392,440,392,330,294],.42,'sine'],['Highway Beats',[131,131,196,131,175,175,233,196],.22,'square'],['Banaras Raga',[294,311,370,392,440,392,370,311],.3,'triangle']];
let ch=0,rt=0,ni=0;const nextFM=()=>{ch=(ch+1)%FM.length;rb2.textContent='📻 '+(ch?ch:'off');say(FM[ch][0])};
const rb2=btn('📻 off',112,70,nextFM);addEventListener('keydown',e=>{if(e.key.toLowerCase()=='r'&&!e.repeat)nextFM()});
hooks.push(dt=>{const s=FM[ch];if(ch&&(rt+=dt)>s[2]){rt=0;const n=s[1][(ni++)%8];beep(n,s[2],s[3],.03);if(ni%4==0)beep(n/2,.3,'sine',.05)}});
