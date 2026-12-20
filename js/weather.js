/* Weather (clear/cloudy/rain), realistic night fire light, auto quality */
(function(){const LQ=!!LOW,WX=window.WX={o:0,r:0,to:0,tr:0,nx:Date.now()+100000};
const N=LQ?160:380,pos=new Float32Array(N*6),vel=new Float32Array(N),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
const rain=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({fog:false,color:0xb8d4f0,transparent:true,opacity:0,depthWrite:false}));rain.frustumCulled=false;rain.visible=false;sc.add(rain);
function drop(i,init){const x=oc.target.x+(Math.random()-.5)*26,z=oc.target.z+(Math.random()-.5)*26,y=init?Math.random()*14:14+Math.random()*3;pos.set([x,y,z,x+.05,y-.55,z+.02],i*6);vel[i]=16+Math.random()*6}
for(let i=0;i<N;i++)drop(i,1);
const gt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,205,120,1)');r.addColorStop(.25,'rgba(255,150,60,.5)');r.addColorStop(1,'rgba(255,100,20,0)');x.fillStyle=r;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
fm.map=gt;fm.blending=THREE.AdditiveBlending;fm.size=.32;fm.needsUpdate=true;const GS=[],PL=[],MG=LQ?14:30,V=new THREE.Vector3(),mp=()=>({map:gt,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:0});
for(let i=0;i<MG;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial(mp())),p=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial(mp()));p.rotation.x=-Math.PI/2;s.visible=p.visible=false;sc.add(s,p);GS.push([s,p])}
if(!LQ)for(let i=0;i<3;i++){const l=new THREE.PointLight(0xffa24a,0,9,1.5);sc.add(l);PL.push(l)}
let fq=0,LC=[];const vis=o=>{while(o){if(!o.visible)return false;o=o.parent}return true};
window.wxUp=function(dt,d){const now=Date.now(),T=now/1000;
if(LB.on)WX.to=WX.tr=0;else if(now>WX.nx){const r=Math.random();WX.to=r<.55?0:r<.8?.6:1;WX.tr=WX.to==1?1:0;WX.nx=now+(120+Math.random()*180)*1000;if(WX.to==1)toast('Rain is coming. Rain fills your water')}
WX.o+=(WX.to-WX.o)*Math.min(1,dt*.3);WX.r+=(WX.tr*(WX.o>.7?1:0)-WX.r)*Math.min(1,dt*.5);
hemi.intensity*=1-.3*WX.o;sun.intensity*=1-.65*WX.o;sc.fog.near=22-9*WX.o;sc.fog.far=50-18*WX.o;
rain.visible=WX.r>.02;if(rain.visible){rain.material.opacity=.5*WX.r;for(let i=0;i<N;i++){const k=i*6,y=pos[k+1]-vel[i]*dt;if(y<0)drop(i);else{pos[k+1]=y;pos[k+4]=y-.55}}geo.attributes.position.needsUpdate=true;if(g.wt!=null&&WX.r>.5)g.wt=Math.min(100,g.wt+dt*.05)}
const n=Math.min(1,fm.opacity);if(n<.03){GS.forEach(([s,p])=>s.visible=p.visible=false);PL.forEach(l=>l.intensity=0);return}
if(fq++%20==0){LC=[];for(const f of FL){if(!vis(f))continue;f.getWorldPosition(V);LC.push([Math.hypot(V.x-oc.target.x,V.z-oc.target.z),V.x,V.y,V.z,f.userData.gs||1])}LC.sort((a,b)=>a[0]-b[0])}const L=LC;
GS.forEach(([s,p],i)=>{const e=L[i];if(!e){s.visible=p.visible=false;return}const k=1+.12*Math.sin(T*13+i*2.1)+.06*Math.sin(T*29+i);s.visible=p.visible=true;s.position.set(e[1],e[2]+.12,e[3]);s.scale.setScalar(1.7*k*e[4]);s.material.opacity=.8*n;p.position.set(e[1],.06,e[3]);p.scale.setScalar(4.2*k*e[4]);p.material.opacity=.4*n});
PL.forEach((l,i)=>{const e=L[i];if(!e){l.intensity=0;return}l.position.set(e[1],e[2]+.6,e[3]);l.intensity=n*(1.9+.35*Math.sin(T*17+i*3))*(e[4]>1?1.4:1)})};
let fN=0,fT=performance.now(),bad=0,done=0;(function q(){requestAnimationFrame(q);fN++;const t=performance.now();if(t-fT>2000){const f=fN*1000/(t-fT);fN=0;fT=t;if(document.hidden)return;if(f<26){if(++bad>=2&&!done){done=1;sun.castShadow=false;PL.forEach(l=>l.visible=false);sc.traverse(o=>{if(o.material)o.material.needsUpdate=true})}}else bad=0}})();
})();
