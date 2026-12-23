// procedural textures (grain, cracks) and displacement-mapped roads
const TOUCH=matchMedia('(pointer:coarse)').matches,V3=THREE.Vector3;
const cv=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);return c};
const ptex=(c,r)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(r)t.repeat.set(r,r);t.anisotropy=4;return t};
const grainC=cv(256,(g,n)=>{const d=g.createImageData(n,n);for(let i=0;i<n*n;i++){const v=165+Math.random()*90|0;d.data.set([v,v,v,255],i*4)}g.putImageData(d,0,0)});
const crackC=cv(512,(g,n)=>{g.fillStyle='#c8c8c8';g.fillRect(0,0,n,n);for(let i=0;i<40;i++){g.fillStyle=`rgba(${pick([120,255])},${pick([120,255])},${pick([120,255])},.08)`;g.beginPath();g.arc(rnd(0,n),rnd(0,n),rnd(8,40),0,7);g.fill()}
 g.lineCap='round';g.strokeStyle='#202020';const walk=(x,y,a,len,w)=>{if(len<10||w<.4)return;g.lineWidth=w;g.beginPath();g.moveTo(x,y);for(let i=0;i<len;i+=5){a+=rnd(-.45,.45);x+=Math.cos(a)*5;y+=Math.sin(a)*5;g.lineTo(x,y)}g.stroke();walk(x,y,a+rnd(.5,1.1),len*.6,w*.7);if(Math.random()<.5)walk(x,y,a-rnd(.5,1.1),len*.5,w*.7)};
 for(let i=0;i<7;i++)walk(rnd(0,n),rnd(0,n),rnd(0,6.3),rnd(150,300),3)});
const coarseC=cv(64,(g,n)=>{g.imageSmoothingEnabled=true;g.drawImage(crackC,0,0,n,n)});
const grainT=ptex(grainC),crackT=ptex(crackC),coarseT=ptex(coarseC);
// roads: rebuild each ribbon with 9 columns and 1.5 unit rows so the displacement map has vertices to move
const asphalt=new THREE.MeshStandardMaterial({color:'#4a4a52',roughness:.92,map:grainT,bumpMap:crackT,bumpScale:3,displacementMap:coarseT,displacementScale:.13,displacementBias:-.12});
sc.children.filter(o=>o.isMesh&&o.material&&o.material.color&&o.material.color.getHex()==0x404047).forEach(o=>{const p=o.geometry.attributes.position,n=p.count/2,C=8,R=(n-1)*2,v=[],u=[],nm=[],ix=[],L=new V3,Rr=new V3;
 for(let r=0;r<=R;r++){const i=Math.min(n-2,r>>1),t=r/2-i;for(let c=0;c<=C;c++){const a=new V3().fromBufferAttribute(p,2*i).lerp(new V3().fromBufferAttribute(p,2*i+2),t),b=new V3().fromBufferAttribute(p,2*i+1).lerp(new V3().fromBufferAttribute(p,2*i+3),t),q=a.lerp(b,c/C);v.push(q.x,q.y,q.z);nm.push(0,1,0);u.push(r*.19,c/C*1.9)}}
 for(let r=0;r<R;r++)for(let c=0;c<C;c++){const a=r*(C+1)+c,b=a+C+1;ix.push(a,a+1,b,a+1,b+1,b)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nm,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);o.geometry.dispose();o.geometry=g;o.material=asphalt});
// grass: grain from code, uv from world position so every slab shares one scale
sc.updateMatrixWorld(true);land.map=ptex(grainC);land.bumpMap=grainT;land.bumpScale=1.5;land.needsUpdate=true;
sc.children.filter(o=>o.material===land).forEach(o=>{const p=o.geometry.attributes.position,u=new Float32Array(p.count*2),w=new V3;for(let i=0;i<p.count;i++){w.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);u[i*2]=w.x*.12;u[i*2+1]=w.z*.12}o.geometry.setAttribute('uv',new THREE.BufferAttribute(u,2))});
