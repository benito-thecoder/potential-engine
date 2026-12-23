// PCSS soft shadows + GTAO-style ambient occlusion (depth-only horizon sampling, half-res)
let shch=THREE.ShaderChunk.shadowmap_pars_fragment;
const pcss=`float pcD(sampler2D t,vec2 uv){return unpackRGBAToDepth(texture2D(t,uv));}
float PCSS(sampler2D t,vec2 sz,vec3 c){vec2 tx=1./sz;float nz=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283,bs=0.,bn=0.;
for(int i=0;i<9;i++){float a=float(i)*2.4+nz,r=sqrt((float(i)+.5)/9.);float d=pcD(t,c.xy+vec2(cos(a),sin(a))*r*tx*9.);if(d<c.z){bs+=d;bn+=1.;}}
if(bn<.5)return 1.;float w=clamp((c.z-bs/bn)*330.,1.,8.),s=0.;
for(int i=0;i<12;i++){float a=float(i)*2.4+nz,r=sqrt((float(i)+.5)/12.);s+=step(c.z,pcD(t,c.xy+vec2(cos(a),sin(a))*r*tx*w));}return s/12.;}
`;
shch=shch.replace('float getShadow(',pcss+'float getShadow(');const i0=shch.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'),i1=shch.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )');
if(i0>0&&i1>i0)THREE.ShaderChunk.shadowmap_pars_fragment=shch.slice(0,i0)+'#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\nshadow=PCSS(shadowMap,shadowMapSize,shadowCoord.xyz);\n'+shch.slice(i1);
sun.shadow.mapSize.set(TOUCH?1024:2048,TOUCH?1024:2048);
sc.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.material&&!o.material.isShaderMaterial&&!o.material.transparent){o.receiveShadow=true;o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere.radius<30)o.castShadow=true}});
const LF={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter},mkRT=()=>new THREE.WebGLRenderTarget(2,2,Object.assign({depthBuffer:false},LF));
const rtS=new THREE.WebGLRenderTarget(2,2,LF),rtA=mkRT(),rtB=mkRT(),rtC=mkRT(),rtR=mkRT(),GQ=window.GQ={ao:1,bloom:1,rays:1,reflect:1};
rtS.depthTexture=new THREE.DepthTexture(2,2);rtS.depthTexture.type=THREE.UnsignedIntType;rtS.texture.encoding=THREE.sRGBEncoding;
const qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),qs=new THREE.Scene(),qm=new THREE.Mesh(new THREE.PlaneGeometry(2,2));qm.frustumCulled=false;qs.add(qm);
const vs='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fsm=(u,f)=>new THREE.ShaderMaterial({depthTest:false,uniforms:u,vertexShader:vs,fragmentShader:f}),V2=THREE.Vector2;
const aoM=fsm({d:{value:rtS.depthTexture},pr:{value:new V3(.1,600,.7)},asp:{value:1}},`#include <packing>
varying vec2 vUv;uniform sampler2D d;uniform vec3 pr;uniform float asp;
vec3 P(vec2 uv){float z=perspectiveDepthToViewZ(texture2D(d,uv).x,pr.x,pr.y);return vec3((uv*2.-1.)*vec2(asp,1.)*pr.z*-z,z);}
void main(){vec3 p=P(vUv);if(p.z<-70.){gl_FragColor=vec4(1.);return;}vec3 n=normalize(cross(dFdx(p),dFdy(p)));if(n.z<0.)n=-n;
float an=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283,o=0.,S=1.5/(-p.z*pr.z*2.);
for(int i=0;i<4;i++){float a=an+float(i)*1.5708;vec2 dr=vec2(cos(a)/asp,sin(a));for(int j=1;j<=4;j++){vec3 v=P(vUv+dr*S*float(j)*.25)-p;float l=length(v);o+=max(0.,dot(n,v)/l-.12)*max(0.,1.-l/2.5);}}
gl_FragColor=vec4(vec3(mix(clamp(1.-o/7.,0.,1.),1.,smoothstep(-70.,-30.,p.z))),1.);}`);
const brM=fsm({c:{value:rtS.texture}},'varying vec2 vUv;uniform sampler2D c;void main(){vec3 k=texture2D(c,vUv).rgb;gl_FragColor=vec4(k*smoothstep(.8,1.,dot(k,vec3(.3,.59,.11))),1.);}');
const blM=fsm({t:{value:null},dir:{value:new V2()}},'varying vec2 vUv;uniform sampler2D t;uniform vec2 dir;void main(){vec3 s=texture2D(t,vUv).rgb*.227;for(int i=1;i<5;i++){float w=i==1?.194:i==2?.121:i==3?.054:.016;vec2 o=dir*float(i);s+=(texture2D(t,vUv+o).rgb+texture2D(t,vUv-o).rgb)*w;}gl_FragColor=vec4(s,1.);}');
const rayM=fsm({d:{value:rtS.depthTexture},sp:{value:new V2()},k:{value:new V3()}},'varying vec2 vUv;uniform sampler2D d;uniform vec2 sp;uniform vec3 k;void main(){vec2 dl=(sp-vUv)*.045,uv=vUv+dl*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);float a=0.,w=1.;for(int i=0;i<20;i++){uv+=dl;a+=step(.9995,texture2D(d,uv).x)*w;w*=.94;}gl_FragColor=vec4(k*a*.09,1.);}');
const cmM=fsm({c:{value:rtS.texture},a:{value:rtA.texture},b:{value:rtB.texture},r:{value:rtR.texture},px:{value:new V2()},f:{value:new THREE.Vector4()}},`varying vec2 vUv;uniform sampler2D c,a,b,r;uniform vec2 px;uniform vec4 f;
void main(){float s=1.;if(f.x>0.){s=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=texture2D(a,vUv+vec2(x,y)*px*2.).r;s=mix(1.,s/9.,.9);}
vec3 col=texture2D(c,vUv).rgb*s+texture2D(b,vUv).rgb*f.y+texture2D(r,vUv).rgb*f.z;gl_FragColor=vec4(col,1.);}`);
const rawR=(s,c)=>render0(s,c),prevR=rd.render.bind(rd),sz2=new V2(),sv=new V3(),p3=new V3(),pcssOrig=shch;let aoOff=!rd.capabilities.isWebGL2,nf=0;
function report(m){console.error(m);let e=document.getElementById('gfxerr');if(!e){e=document.body.appendChild(document.createElement('div'));e.id='gfxerr';e.style.cssText='position:fixed;left:8px;bottom:8px;max-width:90vw;max-height:40vh;overflow:auto;z-index:99;background:#300;color:#fdd;font:11px monospace;padding:6px;white-space:pre-wrap'}e.textContent='Graphics effect disabled:\n'+m.slice(0,900)}
function fallback(m){report(m);aoOff=true;THREE.ShaderChunk.shadowmap_pars_fragment=pcssOrig;if(typeof WS!='undefined')WS.forEach(o=>o.material=water);if(typeof pts!='undefined')pts.visible=false;sc.traverse(o=>[].concat(o.material||[]).forEach(x=>x.needsUpdate=true))}
const pass=(m,t)=>{qm.material=m;rd.setRenderTarget(t);rawR.call(rd,qs,qc)};
function post(s,c){rd.getDrawingBufferSize(sz2);const w=sz2.x,h=sz2.y,w4=w>>2,h4=h>>2;
 if(rtS.width!==w||rtS.height!==h){rtS.setSize(w,h);rtS.depthTexture.image.width=w;rtS.depthTexture.image.height=h;rtA.setSize(w>>1,h>>1);[rtB,rtC,rtR].forEach(r=>r.setSize(w4,h4));cmM.uniforms.px.value.set(1/w,1/h)}
 rd.setRenderTarget(rtS);rd.clear();prevR(s,c);
 if(GQ.ao){aoM.uniforms.pr.value.set(c.near,c.far,Math.tan(c.fov*.00872665));aoM.uniforms.asp.value=c.aspect;pass(aoM,rtA)}
 if(GQ.bloom){pass(brM,rtB);blM.uniforms.t.value=rtB.texture;blM.uniforms.dir.value.set(1/w4,0);pass(blM,rtC);blM.uniforms.t.value=rtC.texture;blM.uniforms.dir.value.set(0,1/h4);pass(blM,rtB)}
 let vis=0;if(GQ.rays){sv.copy(sun.position).sub(sun.target.position).normalize();p3.copy(c.position).addScaledVector(sv,100).project(c);
  vis=(p3.z<1&&sv.y>-.05?1:0)*Math.max(0,1-Math.max(0,Math.hypot(p3.x,p3.y)-1)/.8)*Math.min(1,sun.intensity/1.2);if(vis>0){rayM.uniforms.sp.value.set(p3.x*.5+.5,p3.y*.5+.5);rayM.uniforms.k.value.set(sun.color.r,sun.color.g,sun.color.b).multiplyScalar(vis);pass(rayM,rtR)}}
 cmM.uniforms.f.value.set(GQ.ao?1:0,GQ.bloom?1.1:0,vis>0?1:0,0);pass(cmM,null)}
rd.render=(s,c)=>{if(lite||s!==sc||aoOff||!(GQ.ao||GQ.bloom||GQ.rays))return prevR(s,c);try{post(s,c)}catch(e){rd.setRenderTarget(null);fallback('post: '+e.message);return prevR(s,c)}
 if(++nf<5&&rd.getContext().getError()==1286){fallback('framebuffer incomplete (depth texture unsupported)');return}
 if(nf==4){const bad=(rd.info.programs||[]).filter(p=>p.diagnostics&&p.diagnostics.runnable===false);if(bad.length){const d=bad[0].diagnostics;fallback('Shader '+bad[0].name+': '+(d.programLog||'')+(d.fragmentShader?d.fragmentShader.log:''))}}};
// emission: boost glowing materials so bloom picks them up
let et=0;hooks.push(dt=>{if((et-=dt)>0)return;et=3;sc.traverse(o=>[].concat(o.material||[]).forEach(m=>{if(m.emissive&&!m.userData.eb&&m.emissive.getHex()>0){m.userData.eb=1;m.emissiveIntensity*=2.4}}))});
