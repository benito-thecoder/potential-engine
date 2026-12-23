// road model textures on the highways: small cropped copies of the road_hd.glb textures, loaded after the scene is up
const RD=sc.children.filter(o=>o.isMesh&&o.material===asphalt);
RD.forEach(o=>{const g=o.geometry,p=g.attributes.position,u=g.attributes.uv,C=9,n=p.count/C;let d=0;for(let r=0;r<n;r++){if(r){const a=r*C+4,b=a-C;d+=Math.hypot(p.getX(a)-p.getX(b),p.getZ(a)-p.getZ(b))}for(let c=0;c<C;c++)u.setXY(r*C+c,d/26,c/8)}u.needsUpdate=true});
sc.children.filter(o=>o.isMesh&&o.material&&o.material.color&&o.material.color.getHex()==0xf5e9a0).forEach(o=>o.visible=false);
if(TOUCH){asphalt.displacementMap=null;asphalt.needsUpdate=true}
const tl=new THREE.TextureLoader(),setT=(t,s)=>{t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.anisotropy=4;if(s)t.encoding=THREE.sRGBEncoding;return t};
tl.load('assets/road_color.jpg',t=>{asphalt.map=setT(t,1);asphalt.color.set('#dcdcdc');asphalt.roughness=.85;asphalt.needsUpdate=true});
if(!TOUCH)tl.load('assets/road_normal.jpg',t=>{asphalt.normalMap=setT(t);asphalt.normalScale.set(.8,.8);asphalt.needsUpdate=true});
