/* Sky domes (Grab3D Cozy Sky, CC0), collect-all, auto-claim, haptics */
(function(){const HC=[[0.784, 0.886, 0.882], [0.89, 0.722, 0.749], [0.259, 0.235, 0.482]],tl=new THREE.TextureLoader(),T=n=>{const t=tl.load('assets/sky/sky-'+n+'.jpg');t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;return t};
const SK=new THREE.Mesh(new THREE.SphereGeometry(80,32,16),new THREE.ShaderMaterial({uniforms:{a:{value:T('day')},b:{value:T('sunset')},c:{value:T('night')},w:{value:new THREE.Vector3(0,1,0)}},side:THREE.BackSide,depthWrite:false,fog:false,
vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform sampler2D a,b,c;uniform vec3 w;varying vec3 d;void main(){vec2 u=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.1415927+.5);gl_FragColor=texture2D(a,u)*w.x+texture2D(b,u)*w.y+texture2D(c,u)*w.z;}'}));
SK.renderOrder=-1;SK.frustumCulled=false;sc.add(SK);const fc=new THREE.Color(),cl=v=>Math.max(0,Math.min(1,v));
window.skyUp=function(d,k){const n=cl((.45-d)/.2),dy=cl((d-.55)/.2);let x=dy*(1-k),z=n*(1-k),y=(1-n-dy)*(1-k)+k;SK.material.uniforms.w.value.set(x,y,z);SK.position.copy(cam.position);
fc.setRGB(HC[0][0]*x+HC[1][0]*y+HC[2][0]*z,HC[0][1]*x+HC[1][1]*y+HC[2][1]*z,HC[0][2]*x+HC[1][2]*y+HC[2][2]*z);sc.background.copy(fc);sc.fog.color.copy(fc)};
const ps=sc.children.find(o=>o.isSprite);if(ps){const cv=document.createElement('canvas');cv.width=cv.height=128;const tx=new THREE.CanvasTexture(cv),im=new Image();im.onload=()=>{const c=cv.getContext('2d');c.fillStyle='rgba(15,35,20,.85)';c.beginPath();c.arc(64,64,60,0,7);c.fill();c.strokeStyle='#f2b84b';c.lineWidth=6;c.stroke();c.drawImage(im,26,26,76,76);tx.needsUpdate=true};im.src=GIsrc('water');ps.material.map=tx;ps.material.needsUpdate=true}
const _t=tap;tap=function(i){if(navigator.vibrate)navigator.vibrate(10);_t(i)};
const _d=draw;let ac=0;draw=function(){_d();let b=$('ca');if(!b){b=document.createElement('button');b.id='ca';b.className='p';b.innerHTML=GI('gold')+' Collect all';b.style.cssText='pointer-events:auto;display:none';b.onclick=()=>{getRent();g.m.forEach((o,i)=>{if(o&&o!==1&&!o.d&&B[o.k].pr&&o.s>=1)collect(i)});draw()};$('top').appendChild(b)}
b.style.display=(g.rent|0)>=1||g.m.some(o=>o&&o!==1&&!o.d&&B[o.k].pr&&o.s>=1)?'':'none';const q=Q[g.q];if(q&&q[1]()&&!ac)ac=setTimeout(()=>{ac=0;claim()},700)};
})();
