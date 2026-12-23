// water: planar reflection (scene drawn again, mirrored) + flow map ripples and foam
const flowT=ptex(cv(128,(g,n)=>{const d=g.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=Math.sin(x*.19)*1.4+Math.sin(y*.13+x*.07)*1.2,s=.5+.5*Math.sin(x*.11-y*.17),i=(y*n+x)*4;d.data.set([128+Math.cos(a)*s*127,128+Math.sin(a)*s*127,0,255],i)}g.putImageData(d,0,0)}));
const rtW=new THREE.WebGLRenderTarget(TOUCH?256:512,TOUCH?256:512,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});rtW.texture.encoding=THREE.sRGBEncoding;
const TM=new THREE.Matrix4(),WU={uR:{value:rtW.texture},uF:{value:flowT},uTM:{value:TM},uT:{value:0},uCam:{value:new V3()},uFogC:{value:sc.fog.color},uFog:{value:new THREE.Vector2(sc.fog.near,sc.fog.far)},uSun:{value:new V3()}};
const wmat=(mode,base,y)=>new THREE.ShaderMaterial({uniforms:Object.assign({uMode:{value:mode},uBase:{value:new THREE.Vector2(...base)},uUse:{value:0},uY:{value:y}},WU),vertexShader:`varying vec3 w;varying vec4 rp;uniform mat4 uTM;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;rp=uTM*p;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 w;varying vec4 rp;uniform sampler2D uR,uF;uniform float uT,uMode,uUse;uniform vec3 uCam,uFogC,uSun;uniform vec2 uFog,uBase;
vec3 rip(vec2 p){float a=p.x*2.1+p.y*1.3,b=p.y*3.7-p.x*.8,c=(p.x+p.y)*5.3;return normalize(vec3(-(2.1*cos(a)-.48*cos(b)+2.1*cos(c))*.07,1.,-(1.3*cos(a)+2.2*cos(b)+2.1*cos(c))*.07));}
void main(){vec2 fl=(texture2D(uF,w.xz*.01).rg*2.-1.)*.6+uBase;float p0=fract(uT*.22),p1=fract(uT*.22+.5);vec2 q0=w.xz*.35-fl*p0*2.,q1=w.xz*.35-fl*p1*2.+.37;
vec3 n=normalize(mix(rip(q0),rip(q1),abs(p0*2.-1.)));vec3 v=normalize(uCam-w);float fr=pow(1.-max(dot(n,v),0.),4.);
vec2 uv=rp.xy/rp.w+n.xz*.03;vec3 rf=mix(uFogC,texture2D(uR,uv).rgb,uUse);vec3 col=mix(vec3(.10,.36,.45),vec3(.2,.5,.52),n.x*.5+.5);col=mix(col,rf,.22+.65*fr);
col+=pow(max(dot(reflect(-uSun,n),v),0.),80.)*.7;
float d=uMode<.5?w.x-191.:11.-min(abs(w.z+90.),abs(w.z-235.));float z_fm=(1.-smoothstep(0.,3.,d))*(.45+.55*sin(q0.x*6.+q0.y*4.+uT*1.5))+smoothstep(.97,1.,sin(q1.x*7.-q1.y*5.))*.35;col=mix(col,vec3(.95),clamp(z_fm,0.,1.)*.8);
gl_FragColor=vec4(mix(col,uFogC,smoothstep(uFog.x,uFog.y,length(w-uCam))),1.);}`});
const mG=wmat(0,[0,1],-2.7),mR=wmat(1,[1,0],0),WS=sc.children.filter(o=>o.material===water);WS.forEach(o=>o.material=o.position.y<-1?mG:mR);
const vc=new THREE.PerspectiveCamera(),pl=new THREE.Plane(new V3(0,1,0),0),nrm=new V3(0,1,0),rp=new V3(),z_cp=new V3(),la=new V3(),tg=new V3(),rot=new THREE.Matrix4();let fr=0,lastF=-1,PY=0,on=false;
function reflect(r,s,c){if(!on||!GQ.reflect||lite||lastF===fr||(fr&1))return;lastF=fr;rp.set(0,PY,0);z_cp.setFromMatrixPosition(c.matrixWorld);
 rp.set(0,PY,0);vc.position.set(z_cp.x,2*PY-z_cp.y,z_cp.z);rot.extractRotation(c.matrixWorld);la.set(0,0,-1).applyMatrix4(rot).add(z_cp);tg.set(la.x,2*PY-la.y,la.z);vc.up.set(0,1,0).applyMatrix4(rot);vc.up.y*=-1;vc.lookAt(tg);vc.far=c.far;vc.updateMatrixWorld();vc.projectionMatrix.copy(c.projectionMatrix);
 TM.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
 pl.constant=-PY+.05;rd.clippingPlanes=[pl];const au=rd.shadowMap.autoUpdate,old=r.getRenderTarget();rd.shadowMap.autoUpdate=false;WS.forEach(o=>o.visible=false);
 r.setRenderTarget(rtW);r.clear();rawR.call(r,s,vc);r.setRenderTarget(old);WS.forEach(o=>o.visible=true);rd.shadowMap.autoUpdate=au;rd.clippingPlanes=[]}
WS.forEach(o=>o.onBeforeRender=reflect);
hooks.push((dt,t)=>{fr++;const x=cam.position.x,z=cam.position.z;WU.uT.value=t*.001;WU.uCam.value.copy(cam.position);WU.uSun.value.copy(sun.position).sub(sun.target.position).normalize();
 PY=x>170?-2.7:0;on=GQ.reflect&&(x>170-110||RIV.some(q=>Math.abs(z-q)<110));mG.uniforms.uUse.value=PY<-1&&on?1:0;mR.uniforms.uUse.value=PY==0&&on?1:0});
