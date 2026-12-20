/* ---------- 3D ---------- */

const M={},mat=c=>M[c]||(M[c]=new THREE.MeshLambertMaterial({color:c}));
const mk=(geo,c,y)=>{const m=new THREE.Mesh(geo,mat(c));m.position.y=y;m.castShadow=true;return m};
const bx=(w,h,d,c,y)=>{const m=mk(new THREE.BoxGeometry(w,h,d),c,y);m.receiveShadow=true;return m},cn=(r,h,c,y,s)=>mk(new THREE.ConeGeometry(r,h,s||8),c,y);
const GT=new THREE.CylinderGeometry(.07,.07,.3,6),GC1=new THREE.ConeGeometry(.32,.55,7),GC2=new THREE.ConeGeometry(.24,.45,7);
const K={fence:[0x8a6a3f,0x555555,.4,'f'],tent:[0xe0883a,0,.7,'c'],lumber:[0x8b5a2b,0x5b3a1a,.4,'p'],forage:[0x7a9b3a,0xb0413e,.35,'p'],cabin:[0xa9743f,0x6b3a2a,.5,'p'],quarry:[0x8a8f98,0x555555,.3,'f'],farm:[0xd9b84a,0x6a8f2a,.12,'f'],ware:[0xb5a38a,0x7a4b3a,.5,'p'],house:[0xe9e2d0,0xb23a3a,.6,'p'],market:[0xf0c987,0x3a7bd5,.45,'p'],apt:[0xcfd6e0,0x777777,1.5,'f'],bank:[0xf3efe6,0xb8962e,.9,'f'],tower:[0x9a8f80,0x7a2f2f,1.1,'f'],hall:[0xd8c9a8,0x2f6fb0,1,'p'],slope:[0x8a8478,0x555555,.7,'f']};
const AUTO_LOW=(window.matchMedia&&matchMedia('(pointer:coarse)').matches)||Math.min(innerWidth,innerHeight)<700,LOW=SET.q=='low'?true:SET.q=='high'?false:AUTO_LOW,LB={on:true,k:1,tw:null,look:new THREE.Vector3(.2,.8,11.8)};
const W=$('w');let ren;try{ren=new THREE.WebGLRenderer({antialias:!LOW,powerPreference:'high-performance'})}catch(e){throw new Error('WebGL is not available in this viewer. Open the link in Chrome or Safari.')}
const PRM=Math.min(devicePixelRatio||1,LOW?1.25:1.75);let PR=PRM;ren.setPixelRatio(PR);ren.shadowMap.enabled=!LOW;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;let shF=0;W.appendChild(ren.domElement);
const sc=new THREE.Scene();sc.background=new THREE.Color(0x9fd8ef);sc.fog=new THREE.Fog(0x9fd8ef,22,50);
const cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.set(8,10,13);
const oc=new THREE.OrbitControls(cam,ren.domElement);oc.target.set(.5,0,.5);oc.enableDamping=true;oc.maxPolarAngle=1.35;oc.minDistance=5;oc.maxDistance=24;
const hemi=new THREE.HemisphereLight(0xffffff,0x4a7a4a,.8),sun=new THREE.DirectionalLight(0xfff2d0,.8);sc.add(hemi,sun);
sun.castShadow=true;sun.shadow.mapSize.set(LOW?1024:1536,LOW?1024:1536);sun.shadow.bias=-.0004;const sh=sun.shadow.camera;sh.left=sh.bottom=-12;sh.right=sh.top=12;
const gd=new THREE.Mesh(new THREE.PlaneGeometry(120,120),mat(0x4a7d3f));gd.rotation.x=-Math.PI/2;gd.position.y=-.03;sc.add(gd);
const pond=new THREE.Mesh(new THREE.CylinderGeometry(3,3,.05,24),new THREE.MeshLambertMaterial({color:0x3b8fd0,transparent:true,opacity:.85}));pond.position.set(11,-.08,-5);sc.add(pond);
const winM=new THREE.MeshBasicMaterial({color:0x4a4a40}),root=new THREE.Group(),G=[],cur=[],spin=[],bob=[],sway=[],VL=[];sc.add(root);
const TG=new THREE.BoxGeometry(1,.04,1),ta=new THREE.InstancedMesh(TG,mat(0x4a7d3f),N*N/2),tb=new THREE.InstancedMesh(TG,mat(0x447838),N*N/2),_o=new THREE.Object3D();let ia=0,ib=0;
for(let i=0;i<N*N;i++){const x=i%N,y=i/N|0,c=new THREE.Group();c.position.set(x-7.5,0,y-7.5);c.userData.i=i;_o.position.set(x-7.5,-.02,y-7.5);_o.updateMatrix();if((x+y)%2)ta.setMatrixAt(ia++,_o.matrix);else tb.setMatrixAt(ib++,_o.matrix);root.add(c);G.push(c)}
ta.receiveShadow=tb.receiveShadow=true;ta.frustumCulled=tb.frustumCulled=false;sc.add(ta,tb);
const ring=new THREE.Mesh(new THREE.RingGeometry(.4,.5,24),new THREE.MeshBasicMaterial({color:0xffd34d,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.visible=false;sc.add(ring);
const GS=new THREE.SphereGeometry(.28,8,6),GC3=new THREE.ConeGeometry(.17,.38,7);
const DEC=[],WK=q=>q===0||!!(q&&q!==1&&(q.k=='road'||q.k=='mud'||q.rd));
/* ---------- GLB models (trees, ferns, rocks, stone slope) ---------- */
const KEEP=new WeakSet(),MD={},MQ=[],MF=['tree_large','tree_small','tree_palm','fern','rock','stone_slope','sapling'];let mReady=false,mFail=false,PGN=0;const PGT=MF.length;function PRG(){PGN++;if(window.onProgress)window.onProgress(PGN/PGT)}
/* forest tree mix: [model, weight]. Palm is off by default (set weight > 0 to use it) */
const TREE_MIX=[['tree_large',50],['tree_small',50],['tree_palm',0]];
function onModels(f){mReady?f():MQ.push(f)}
function modelMesh(k,h){const d=MD[k],m=new THREE.Mesh(d.geo,d.m);m.scale.setScalar(h/d.h);m.castShadow=true;return m}
function loadModels(){if(!THREE.GLTFLoader){mFail=true;return}const L=new THREE.GLTFLoader();let n=MF.length;
MF.forEach(k=>L.load('assets/models/'+k+'.glb',gl=>{PRG();let me;gl.scene.updateMatrixWorld(true);gl.scene.traverse(o=>{if(o.isMesh&&!me)me=o});
const geo=me.geometry.clone();geo.applyMatrix4(me.matrixWorld);geo.computeBoundingBox();const b=geo.boundingBox;geo.translate(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);geo.computeBoundingSphere();
const map=me.material.map;if(map){map.encoding=THREE.LinearEncoding;map.needsUpdate=true}
KEEP.add(geo);MD[k]={geo,h:b.max.y-b.min.y,m:new THREE.MeshLambertMaterial({map,side:THREE.DoubleSide})};
if(--n==0){mReady=true;buildForest();MQ.splice(0).forEach(f=>f())}},undefined,e=>{mFail=true;console.error('Model failed: '+k,e);const go=$('go');if(go)go.textContent='Models failed to load. Open via http(s), not file://'}))}
function pickTree(i){const tot=TREE_MIX.reduce((a,m)=>a+m[1],0);let r=((i*2654435761>>>0)%1000)/1000*tot;for(const[m,w]of TREE_MIX){if((r-=w)<0)return m}return TREE_MIX[0][0]}
const treeH=(i,k)=>k=='tree_small'?1+(i*7%5)/12:k=='tree_palm'?1.3:1.15+(i*7%5)/12;
const TI={},FXL=[],SI={};let tk='',sk2='';
/* free GPU memory of a removed building/object (shared geometries are in KEEP) */
function disp(o){o.traverse(m=>{if(m.geometry&&!KEEP.has(m.geometry))m.geometry.dispose()})}
/* saplings: instanced, size follows growth progress (FG.prog from js/v12.js) */
function updSaps(){if(!mReady||!MD.sapling)return;const d=MD.sapling,sp=g.sp||{},ks=Object.keys(sp).filter(i=>g.m[i]===0),pr=window.FG&&FG.prog?FG.prog:()=>0;
const key=ks.map(i=>i+':'+((pr(i)*8)|0)).join();if(key===sk2)return;sk2=key;
let im=SI.im;if(!im){im=SI.im=new THREE.InstancedMesh(d.geo,d.m,N*N);im.frustumCulled=false;im.castShadow=!LOW;sc.add(im)}
const o3=new THREE.Object3D();ks.forEach((k,j)=>{const i=+k,[x,z]=wp(i);o3.position.set(x,0,z);o3.rotation.set(0,i,0);o3.scale.setScalar((.28+.55*pr(i))/d.h);o3.updateMatrix();im.setMatrixAt(j,o3.matrix)});im.count=ks.length;im.instanceMatrix.needsUpdate=true}
function updTrees(){if(!mReady)return;const key=g.m.map(o=>o===1?1:0).join('');if(key==tk)return;tk=key;const L={};g.m.forEach((o,i)=>{if(o===1){const k=pickTree(i);(L[k]=L[k]||[]).push(i)}});
const o3=new THREE.Object3D();TREE_MIX.filter(m=>m[1]>0).forEach(([k])=>{const d=MD[k];let im=TI[k];if(!im){im=TI[k]=new THREE.InstancedMesh(d.geo,d.m,N*N);im.frustumCulled=false;im.castShadow=!LOW;sc.add(im)}
const a=L[k]||[];a.forEach((i,j)=>{const[x,z]=wp(i);o3.position.set(x,0,z);o3.rotation.set(0,i,0);o3.scale.setScalar(treeH(i,k)/d.h);o3.updateMatrix();im.setMatrixAt(j,o3.matrix)});im.count=a.length;im.instanceMatrix.needsUpdate=true})}
function chopFx(i){if(!mReady)return;const k=pickTree(i),[x,z]=wp(i),w=new THREE.Group(),m=modelMesh(k,treeH(i,k));m.castShadow=false;w.add(m);w.position.set(x,0,z);w.rotation.y=i;w.userData.t=0;sc.add(w);FXL.push(w)}
function buildForest(){const r=rnd(11),q=rnd(33),B2={},add=(k,x,z,h,ry,sy)=>(B2[k]=B2[k]||[]).push([x,z,h,ry,sy||1]);
const ok=(x,z)=>!(Math.abs(x)<8.3&&Math.abs(z)<8.3)&&Math.hypot(x-11,z+5)>=3.6&&!(x>-6.8&&x<5.8&&z>8.2&&z<13.2)&&!(x>-7&&x<7&&z>13&&z<26),
ring=(lo,span)=>{for(let t=0;t<9;t++){const a=r()*6.283,d=lo+r()*span,x=Math.cos(a)*d,z=Math.sin(a)*d;if(ok(x,z))return[x,z]}return null};
for(let k=0;k<(LOW?95:150);k++){const p=ring(8.6,10);if(!p)continue;const m=pickTree(k*3+1);add(m,p[0],p[1],(m=='tree_small'?1.2:1.55)*(.85+r()*.6),r()*6.283)}
for(let k=0;k<(LOW?24:60);k++){const p=ring(8.5,8);if(p)add('fern',p[0],p[1],.35+r()*.3,r()*6.283)}
for(let k=0;k<55;k++){const p=ring(8.6,11);if(p)add('rock',p[0],p[1],.3+r()*r()*1.1,r()*6.283,.65+r()*.5)}
for(let k=0;k<22;k++){add('rock',Math.floor(q()*16)-7.5+(q()<.5?-.42:.42),Math.floor(q()*16)-7.5+(q()<.5?-.42:.42),.2+q()*.2,q()*6.283,.7+q()*.5)}
for(let k=0;k<(LOW?10:26);k++){add('fern',Math.floor(q()*16)-7.5+(q()<.5?-.4:.4),Math.floor(q()*16)-7.5+(q()<.5?-.4:.4),.3+q()*.2,q()*6.283)}
const o=new THREE.Object3D();for(const k in B2){const L=B2[k],d=MD[k],im=new THREE.InstancedMesh(d.geo,d.m,L.length);
L.forEach(([x,z,h,ry,sy],j)=>{const s=h/d.h;o.position.set(x,k=='rock'?-h*.08:0,z);o.rotation.set(0,ry,0);o.scale.set(s,s*sy,s);o.updateMatrix();im.setMatrixAt(j,o.matrix)});
im.frustumCulled=false;DEC.push({im,pts:L.map(q=>[q[0],q[1]])});sc.add(im)}}
onModels(()=>{updTrees();updSaps()});
loadModels();
/* ---------- characters: procedural NPCs (see chars.js) ---------- */
/* lobby cast: the boy and a handful of neighbours posing in the clearing in front of the camp */
const CAST=new THREE.Group();sc.add(CAST);
[['elder',-2.9,11.5,.3],['lumberjack',-1.7,12.0,.18],['girl',-.8,11.2,.1],['boy',.2,12.5,0,1.15],['farmer',1.9,12.0,-.18],['traveler',3.1,11.5,-.3]].forEach(([k,x,z,ry,s],i)=>{const ch=CHR.make(CHR.PRESET[k]);ch.scale.multiplyScalar(1.35*(s||1));const w=new THREE.Group();w.add(ch);w.position.set(x,0,z);w.rotation.y=ry;w.userData={ch,i};CAST.add(w)});
CAST.userData.out=0;
const FN=90,fp=new Float32Array(FN*3),fg=new THREE.BufferGeometry(),fm=new THREE.PointsMaterial({color:0xffee88,size:.14,transparent:true,opacity:0,depthWrite:false});
{const r=rnd(3);for(let i=0;i<FN;i++){fp[i*3]=(r()-.5)*20;fp[i*3+1]=.3+r()*1.6;fp[i*3+2]=(r()-.5)*20}fg.setAttribute('position',new THREE.BufferAttribute(fp,3));sc.add(new THREE.Points(fg,fm))}
const RG=new THREE.RingGeometry(.43,.5,28);KEEP.add(RG);KEEP.add(GT);KEEP.add(GC1);KEEP.add(GC2);KEEP.add(GS);KEEP.add(GC3);const RC={wood:0xe0a050,stone:0xc4ccd8,food:0xa8e05a,gold:0xffd34d},RM={},ringMat=r=>RM[r]||(RM[r]=new THREE.MeshBasicMaterial({color:RC[r]||0xffd34d,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));
const TX={};function tex(r){if(TX[r])return TX[r];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='rgba(15,35,20,.9)';x.beginPath();x.arc(32,32,29,0,7);x.fill();x.strokeStyle='#f2b84b';x.lineWidth=4;x.stroke();x.font='32px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(RI[r],32,35);return TX[r]=new THREE.CanvasTexture(c)}
function bld(o,nb){nb=nb|0;const k=o.k,[bc,rc,h0,rt]=K[k],l=o.l,t=new THREE.Group();
if(o.d){const m=new THREE.Mesh(new THREE.BoxGeometry(.7,.7,.7),new THREE.MeshLambertMaterial({color:0xffd34d,transparent:true,opacity:.6}));t.add(m);t.userData.sc=m;return t}
if(k=='slope'){const e=new THREE.Group();e.rotation.y=((nb&5)&&!(nb&10))?Math.PI/2:0;t.add(e);onModels(()=>e.add(modelMesh('stone_slope',.72)));return t}
if(k=='fence'){const fc=0x8a6a3f,rl=(x,z,r)=>[.16,.32].forEach(y=>{const m=bx(.5,.05,.06,fc,y);m.position.x=x;m.position.z=z;m.rotation.y=r;t.add(m)});t.add(bx(.12,.46,.12,fc,.23));
if(!(nb&15)){rl(.2,0,0);rl(-.2,0,0)}else{if(nb&2)rl(.25,0,0);if(nb&8)rl(-.25,0,0);if(nb&1)rl(0,-.25,Math.PI/2);if(nb&4)rl(0,.25,Math.PI/2)}return t}
const w=k=='hall'?.9:k=='farm'?.92:.7,h=h0*(1+.12*(l-1));
if(rt=='c')t.add(cn(.42,h,bc,h/2,6));else{t.add(bx(w,h,w,bc,h/2));if(rt=='p'){const r=cn(w*.78,.4,rc,h+.2,4);r.rotation.y=Math.PI/4;t.add(r)}else t.add(bx(w+.06,.06,w+.06,rc,h+.03))}
if(rt!='c'&&k!='farm'&&k!='quarry'){const wn=new THREE.Mesh(new THREE.BoxGeometry(.16,.14,.02),winM);wn.position.set(0,Math.min(h*.5,.35),w/2+.01);t.add(wn)}
if(k=='hall')t.add(bx(.3,1.5,.3,0xb9a982,.75),cn(.3,.4,0x2f6fb0,1.7,4));
if(k=='farm')for(let j=-1;j<2;j++)t.add(bx(.8,.06,.12,0x4a9a3a,h+.08).translateZ(j*.25));
if(o.u){const s=cn(.15,.3,0xffd34d,h+.9,4);s.rotation.x=Math.PI;t.add(s);t.userData.sp=s}
if(o.s>=3){const rg=new THREE.Mesh(RG,ringMat(B[k].pr[0]));rg.rotation.x=-Math.PI/2;rg.position.y=.04;t.add(rg);t.userData.bb=rg}
extras(t,k,w,h,l);return t}
function chest(){const t=new THREE.Group();t.add(bx(.4,.25,.28,0xb8731f,.13),bx(.42,.06,.3,0xf2b84b,.28));const s=cn(.1,.2,0xffe08a,.6,4);t.add(s);t.userData.sp=s;return t}
function mkV(idx){const ch=CHR.make(idx==0?CHR.PRESET.boy:CHR.random()),v=new THREE.Group();v.add(ch);v.userData={ch,ph:Math.random()*6};v.visible=!LB.on;
if(idx==0)v.position.set(.2,0,11.4);else v.position.set(-1.5+Math.random()*3,0,9.4+Math.random()*2.4);return v}
function sync3d(){spin.length=0;bob.length=0;FL.length=0;FL.push(...FIX.fl);TW.length=0;
const LK=k=>k=='fence'||k=='slope'?1:k=='road'||k=='mud'?2:0,isEl=(j,t)=>{const q=g.m[j];return q&&q!==1&&!q.d&&(LK(q.k)==t||(t==2&&(q.rd||q.k=='hall')))},nbm=(i,t)=>{const x=i%N;return(i>=N&&isEl(i-N,t)?1:0)|(x<N-1&&isEl(i+1,t)?2:0)|(i<N*N-N&&isEl(i+N,t)?4:0)|(x>0&&isEl(i-1,t)?8:0)};
g.m.forEach((o,i)=>{const c=G[i],nb=o&&o!==1&&LK(o.k)?nbm(i,LK(o.k)):0,s=o===0?'0':o===1?'t':o.k+o.l+(o.d?'c':o.u?'u':'')+(o.s>=3?'b':'')+(nb?'n'+nb:'')+(o.r?'r'+o.r:'')+(o.rd?'d'+o.rd:'');
if(cur[i]!==s){cur[i]=s;if(c.userData.ct){c.remove(c.userData.ct);disp(c.userData.ct)}const n=o===0||o===1?null:bld(o,nb);c.userData.ct=n;if(n)c.add(n)}
const ct=c.userData.ct;if(ct){if(ct.userData.ctx)FL.push(...ct.userData.ctx.fl);if(o&&o.d){const p=Math.max(.08,1-(o.d-g.t)/(tm(o.k,0)*1000));ct.userData.sc.scale.y=p;ct.userData.sc.position.y=.35*p}if(ct.userData.sp)spin.push(ct.userData.sp);if(o&&o.k=='tower'&&!o.d){const[tx,tz]=wp(i);TW.push([tx,tz,B.tower.r+(o.l-1)*.5])}if(ct.userData.bb)bob.push(ct.userData.bb)}
const w=g.ch&&g.ch.i==i;if(w&&!c.userData.cc){c.userData.cc=chest();c.add(c.userData.cc)}else if(!w&&c.userData.cc){c.remove(c.userData.cc);disp(c.userData.cc);c.userData.cc=null}
if(c.userData.cc)spin.push(c.userData.cc.userData.sp)});
const want=Math.min(12,g.pop|0);while(VL.length<want){const v=mkV(VL.length);VL.push(v);sc.add(v)}while(VL.length>want)sc.remove(VL.pop());
updTrees();updSaps();ring.visible=info!=null;if(info!=null){const[x,z]=wp(info);ring.position.set(x,.07,z)}}
function rs(){const w=W.clientWidth,h=W.clientHeight;if(!w||!h)return;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
if(window.ResizeObserver)new ResizeObserver(rs).observe(W);addEventListener('resize',rs);rs();
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),cv=ren.domElement,hit=new THREE.Vector3(),pls=[.9,.45,0].map(h=>new THREE.Plane(new THREE.Vector3(0,1,0),-h));let pd;
function cellAt(pl){if(!ray.ray.intersectPlane(pl,hit))return-1;const x=Math.floor(hit.x+8),z=Math.floor(hit.z+8);return x<0||z<0||x>=N||z>=N?-1:z*N+x}
cv.addEventListener('pointerdown',e=>{pd=[e.clientX,e.clientY]});
cv.addEventListener('pointerup',e=>{if(LB.on||LB.tw||!pd||Math.hypot(e.clientX-pd[0],e.clientY-pd[1])>6)return;const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);const wh=ray.intersectObjects(WG,true)[0];if(wh){let p=wh.object;while(p&&!p.userData.w)p=p.parent;if(p&&!p.dead)scare(p);return}
let ci=-1;for(const pl of pls){const c=cellAt(pl);if(c>=0&&(g.m[c]!==0||(g.ch&&g.ch.i==c))){ci=c;break}}if(ci<0)ci=cellAt(pls[2]);if(ci>=0)tap(ci)});
const flM=new THREE.MeshBasicMaterial({color:0xffa733}),FIX={fl:[],lt:[]},FL=[],LT=FIX.lt;
function fireG(x,y,z,cx,l){const q=new THREE.Group();q.position.set(x,y,z);q.add(mk(new THREE.CylinderGeometry(.07,.05,.1,6),0x3a3a3a,.05));const f=new THREE.Mesh(new THREE.ConeGeometry(.055,.16,5),flM);f.position.y=.18;q.add(f);cx.fl.push(f);if(l&&!LOW){const p=new THREE.PointLight(0xffa24a,0,l);p.position.y=.5;q.add(p);cx.lt.push(p)}return q}
function lamp(x,z){const q=new THREE.Group(),b=new THREE.Mesh(new THREE.SphereGeometry(.05,6,5),winM);b.position.y=.43;q.add(mk(new THREE.CylinderGeometry(.015,.015,.4,5),0x3a2f25,.2),b);q.position.set(x,0,z);return q}
function extras(t,k,w,h,l){const cx=t.userData.ctx={fl:[],lt:[]},A=(...a)=>a.forEach(m=>t.add(m)),P3=(m,x,z)=>{m.position.x=x;m.position.z=z;return m};
const rk=(x,z,r)=>P3(mk(new THREE.DodecahedronGeometry(r),0x8d9096,r*.7),x,z),lg=(y,z)=>{const m=mk(new THREE.CylinderGeometry(.06,.06,.4,6),0x7a4a22,y);m.rotation.z=Math.PI/2;m.position.z=z;return m},ms=(x,z)=>P3(mk(new THREE.SphereGeometry(.07,6,5),0xc0392b,.08),x,z);
if(K[k][3]=='p'&&k!='hall')A(P3(bx(.14,.22,.02,0x4a2f1b,.11),0,w/2+.012),P3(bx(.1,.3,.1,0x7a6a5a,h+.3),w*.28,-w*.2));
if('house cabin market ware bank apt'.includes(k))A(lamp(.4,.4));
if(k=='tent')A(fireG(.4,0,.35,cx));
if(k=='lumber')A(lg(.06,.34),lg(.06,.44),lg(.15,.39));
if(k=='quarry')A(rk(.3,.3,.12),rk(.4,.15,.09),rk(.18,.4,.07));
if(k=='forage')A(ms(.3,.3),ms(.38,.2),ms(.2,.38));
if(k=='farm')A(P3(cn(.2,.4,0xd9b84a,.2,8),.32,-.32));
if(k=='ware')A(P3(bx(.2,.2,.2,0x9a6b3a,.1),.34,.3),P3(bx(.2,.2,.2,0x8a5b2a,.3),.34,.3),P3(bx(.18,.18,.18,0xa8793f,.09),.15,.4));
if(k=='market'){[-.25,0,.25].forEach((x,j)=>{const m=bx(.25,.04,.3,j%2?0xf5f0e0:0xc0392b,h*.8);m.position.x=x;m.position.z=w/2+.12;m.rotation.x=.4;t.add(m)});A(P3(bx(.16,.12,.16,0x9a6b3a,.06),.3,.42),P3(mk(new THREE.SphereGeometry(.06,6,5),0xdd3333,.16),.3,.42))}
if(k=='bank'){[-.24,-.08,.08,.24].forEach(x=>{const m=mk(new THREE.CylinderGeometry(.035,.035,h,8),0xf5f5f0,h/2);m.position.x=x;m.position.z=w/2+.05;t.add(m)});A(P3(bx(.8,.05,.12,0xbfbab0,.025),0,w/2+.1))}
if(k=='apt')for(let r=0;r<3;r++)[-.22,.22].forEach(x=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.14,.14,.02),winM);m.position.set(x,.35+r*.4,w/2+.01);t.add(m)});
if(k=='hall'){const fg=bx(.25,.15,.02,0xc0392b,2.2);fg.position.x=.13;A(P3(bx(.8,.05,.2,0xbfbab0,.025),0,.55),fireG(-.5,0,.58,cx),fireG(.5,0,.58,cx),mk(new THREE.CylinderGeometry(.012,.012,.4,5),0x333333,2.1),fg)}
if(k=='tower'){const rf=cn(.35,.3,0x7a2f2f,h+.5,4);rf.rotation.y=Math.PI/4;A(bx(.9,.07,.9,0x6b4a2b,h+.04),bx(.4,.3,.4,0x8a6a3f,h+.22),rf,fireG(.36,h+.08,.36,cx),fireG(-.36,h+.08,-.36,cx))}}
const PER=new THREE.Group();PER.visible=false;PER.scale.y=.001;sc.add(PER);
{const R=8.2,fc=0x8a6a3f,pg=new THREE.BoxGeometry(.1,.45,.1),rg=new THREE.BoxGeometry(1,.05,.06),
PO=[],RL=[],put=(L,u,y,s,sy)=>{const a=s*Math.PI/2;L.push([u*Math.cos(a)+R*Math.sin(a),y,-u*Math.sin(a)+R*Math.cos(a),a,sy||1])};
for(let s=0;s<4;s++)for(let i=-8;i<=8;i++){const tall=s==0&&Math.abs(i)==1;
if(!(s==0&&i==0))put(PO,i,tall?.9:.225,s,tall?4:1);
if(i<8&&!(s==0&&(i==-1||i==0)))[.16,.34].forEach(y=>put(RL,i+.5,y,s))}
{const o=new THREE.Object3D(),mkI=(geo,L)=>{const im=new THREE.InstancedMesh(geo,mat(fc),L.length);L.forEach((q,j)=>{o.position.set(q[0],q[1],q[2]);o.rotation.set(0,q[3],0);o.scale.set(1,q[4],1);o.updateMatrix();im.setMatrixAt(j,o.matrix)});im.castShadow=!LOW;im.frustumCulled=false;PER.add(im)};mkI(pg,PO);mkI(rg,RL)}
const gb=new THREE.Mesh(new THREE.BoxGeometry(2.2,.1,.12),mat(fc));gb.position.set(0,1.75,R);PER.add(gb);
[[-1,R,1],[1,R,1],[-R,-R,1],[R,-R,1],[-R,R,0],[R,R,0]].forEach(([x,z,l])=>PER.add(fireG(x,x==1||x==-1?1.8:.45,z,FIX,l?7:0)));
if(!LOW){const hp=new THREE.PointLight(0xffa24a,0,6);hp.position.set(.5,.9,1.3);sc.add(hp);LT.push(hp)}
const pth=new THREE.Mesh(new THREE.BoxGeometry(.55,.01,12.2),mat(0x8a7a55));pth.position.set(.25,.006,6.4);pth.rotation.y=Math.atan2(-.5,12);pth.receiveShadow=true;sc.add(pth);
const wl=new THREE.Group();wl.add(mk(new THREE.CylinderGeometry(.35,.35,.4,10),0x8d9096,.2),mk(new THREE.CylinderGeometry(.27,.27,.05,10),0x3b8fd0,.38),bx(.05,.7,.05,fc,.5).translateX(-.3),bx(.05,.7,.05,fc,.5).translateX(.3));const wr=cn(.5,.3,0x7a2f2f,.95,4);wr.rotation.y=Math.PI/4;wl.add(wr);wl.position.set(-2.6,0,9.6);sc.add(wl);
[[2.4,9.5],[2.7,9.6],[2.55,9.9]].forEach(([x,z])=>{const m=mk(new THREE.CylinderGeometry(.12,.12,.25,8),0x7a4a22,.125);m.position.x=x;m.position.z=z;sc.add(m)});
[[3.8,9.8],[4.3,10.3]].forEach(([x,z])=>{const m=cn(.35,.6,0xd9b84a,.3,8);m.position.x=x;m.position.z=z;sc.add(m)});
[-1.4,1.4].forEach(x=>{const q=lamp(x,10.5);q.scale.setScalar(2.2);sc.add(q)});
const sp=bx(.05,.7,.05,fc,.35);sp.position.x=1.5;sp.position.z=9.4;const sb=bx(.5,.18,.04,0xb08a52,.6);sb.position.x=1.5;sb.position.z=9.4;sc.add(sp,sb);
[0,1,2].forEach(j=>{const m=mk(new THREE.CylinderGeometry(.05,.05,.45,6),0x5a3d22,.07);m.rotation.z=Math.PI/2;m.rotation.y=j*1.05;m.position.x=-4;m.position.z=10.5;sc.add(m)});
for(let j=0;j<6;j++){const m=mk(new THREE.DodecahedronGeometry(.08),0x8d9096,.06);m.position.x=-4+Math.cos(j)*.38;m.position.z=10.5+Math.sin(j)*.38;sc.add(m)}
sc.add(fireG(-4,.1,10.5,FIX,7));
}
{const r=rnd(21),fcs=[0xffffff,0xffd34d,0xff8fb0,0xb58aff],sg=new THREE.SphereGeometry(.035,5,4),bg=new THREE.SphereGeometry(.13,6,5),cg=new THREE.ConeGeometry(.04,.14,4),o=new THREE.Object3D(),L=[[],[],[],[],[],[]];
for(let k=0;k<200;k++){const x=Math.floor(r()*16)-7.5+(r()<.5?-.4:.4),z=Math.floor(r()*16)-7.5+(r()<.5?-.4:.4),v=r();if(v<.7)L[k%4].push([x,.06,z]);else if(v<.85)L[4].push([x,.1,z]);else L[5].push([x,.07,z])}
L.forEach((A,gi)=>{if(!A.length)return;const geo=gi<4?sg:gi==4?bg:cg,im=new THREE.InstancedMesh(geo,mat(gi<4?fcs[gi]:gi==4?0x2f7a30:0x3f9a3a),A.length);A.forEach((q,j)=>{o.position.set(q[0],q[1],q[2]);o.updateMatrix();im.setMatrixAt(j,o.matrix)});im.frustumCulled=false;im.castShadow=gi==4&&!LOW;DEC.push({im,pts:A.map(q=>[q[0],q[2]])});sc.add(im)})}
const WG=[],TW=[],_wq=new THREE.Vector3();let nw=Date.now()+60000,wt=0;
function mkW(){const w=new THREE.Group();w.add(bx(.34,.18,.16,0x666a73,.2),bx(.14,.14,.14,0x80858f,.26).translateX(.22),cn(.04,.08,0x40444c,.38,4).translateX(.24));w.userData.w=1;w.scale.setScalar(1.8);return w}
function scare(w,auto){if((w.hp||1)>1){if(auto){const n=performance.now();if(n<(w.nt||0))return;w.nt=n+900}w.hp--;pop('💥',w.position.x,w.position.z);snd(300,.08,'square');return}
w.dead=1;const gd=(4+hl())*(w.big?6:1);g.res.gold=Math.min(cap(),g.res.gold+gd);g.ws=(g.ws|0)+1;if(w.big)g.alpha=(g.alpha|0)+1;pop((auto?'🗼 ':'')+'+'+gd+'🪙',w.position.x,w.position.z);snd(auto?500:420,.1,'square')}
function daily(){const t=new Date().toDateString(),y=new Date(Date.now()-864e5).toDateString();if(g.dl&&g.dl.d==t)return;const n=g.dl&&g.dl.d==y?g.dl.n+1:1,k=Math.min(n,7),gd=20*k,wd=30*k;g.dl={d:t,n};g.res.gold=Math.min(cap(),g.res.gold+gd);g.res.wood=Math.min(cap(),g.res.wood+wd);setTimeout(()=>toast('Daily reward! Day '+n+' streak: +'+gd+' 🪙 +'+wd+' 🪵'),1800);snd(700,.3)}
const dayC=new THREE.Color(0x9fd8ef),nightC=new THREE.Color(0x0b1530),tmp=new THREE.Color(),wD=new THREE.Color(0x4a4a40),sunGold=new THREE.Color(0xffc98a),wL=new THREE.Color(0xffd27a),clk=new THREE.Clock();
const _lp=new THREE.Vector3(),_ll=new THREE.Vector3(),CAM0=new THREE.Vector3(8,10,13),LK0=new THREE.Vector3(.5,0,.5),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function setLobby(on){if(on){LB.on=true;LB.tw=null;oc.enabled=false;CAST.visible=true;CAST.userData.out=0;CAST.children.forEach(c=>c.scale.setScalar(1));VL.forEach(v=>v.visible=false);info=null}
else{LB.on=false;oc.enabled=false;VL.forEach(v=>v.visible=true);CAST.userData.out=.5;LB.tw={t:0,p0:cam.position.clone(),l0:LB.look.clone()}}}
oc.enabled=false;
function camStep(dt,T){const w=W.clientWidth,h=W.clientHeight,asp=w/h;
if(LB.on){const a=Math.sin(T*.11)*.5,dist=asp<.8?9.5:asp<1.3?8:6.8;LB.look.set(.2+Math.sin(T*.07)*.4,.75,11.9);cam.position.set(LB.look.x+Math.sin(a)*dist,1.35+Math.sin(T*.17)*.12,LB.look.z+Math.cos(a)*dist);cam.lookAt(LB.look)}
else if(LB.tw){const u=LB.tw;u.t+=dt/1.9;const e=ease(Math.min(1,u.t));cam.position.lerpVectors(u.p0,CAM0,e);_ll.lerpVectors(u.l0,LK0,e);cam.lookAt(_ll);if(u.t>=1){LB.tw=null;oc.target.copy(LK0);oc.enabled=true;oc.update()}}
else{oc.update();oc.target.x=Math.max(-8,Math.min(8,oc.target.x));oc.target.z=Math.max(-8,Math.min(8,oc.target.z))}
const tk=LB.on?1:0;LB.k+=(tk-LB.k)*Math.min(1,dt*(LB.on?4:1.6));if(!LB.on&&LB.k<.003)LB.k=0;
if(LB.k>0){cam.setViewOffset(w,h,asp>1.25?-w*.13*LB.k:0,asp<.8?h*.1*LB.k:0,w,h);LB.vo=1}else if(LB.vo){cam.clearViewOffset();LB.vo=0}}
let fpsN=0,fpsT=0,fpsS=0,hiT=0;const fpsEl=document.createElement('div');fpsEl.style.cssText='position:fixed;left:6px;bottom:6px;z-index:20;font:11px monospace;color:#bfe;background:#0008;padding:2px 6px;border-radius:6px;display:none;pointer-events:none';document.body.appendChild(fpsEl);
function perf(dt){fpsN++;fpsT+=dt;if(fpsT<1)return;const fps=fpsN/fpsT;fpsN=0;fpsT=0;fpsEl.style.display=SET.fps?'block':'none';if(SET.fps)fpsEl.textContent=fps.toFixed(0)+' fps · '+PR.toFixed(2)+'x';
if(document.hidden)return;if(fps<38&&PR>1){PR=Math.max(1,PR-.25);ren.setPixelRatio(PR);rs();hiT=0}else if(fps>57&&PR<PRM){if(++hiT>=8){PR=Math.min(PRM,PR+.25);ren.setPixelRatio(PR);rs();hiT=0}}else hiT=0}
(function an(){requestAnimationFrame(an);const dt=Math.min(clk.getDelta(),.1),T=clk.elapsedTime;
camStep(dt,T);
spin.forEach(s=>s.rotation.y+=dt*3);{const k=1+Math.sin(T*3)*.07;bob.forEach(s=>s.scale.set(k,k,1))}for(let j=FXL.length;j--;){const w=FXL[j],u=w.userData;u.t+=dt;w.rotation.z=Math.min(1.5,u.t*u.t*6);if(u.t>.5)w.scale.setScalar(Math.max(.001,1-(u.t-.5)*3));if(u.t>.85){sc.remove(w);FXL.splice(j,1)}}
const ph=(Date.now()%240000)/240000*6.283,dr=Math.max(.1,Math.min(1,.5+.7*Math.sin(ph))),d=dr*(1-LB.k)+.92*LB.k;if(((T*2)|0)!=fpsS){fpsS=(T*2)|0;AU.setDay(LB.on?1:dr)}sun.color.setHex(0xfff2d0).lerp(sunGold,LB.k);
tmp.copy(nightC).lerp(dayC,d);sc.background.copy(tmp);sc.fog.color.copy(tmp);if(window.skyUp)skyUp(d,LB.k);hemi.intensity=.2+.6*d;sun.intensity=.05+.85*d;sun.position.set(Math.cos(ph)*12,6+8*d,Math.sin(ph)*8);
fm.opacity=Math.min(1,(1-d)*1.5);if(window.wxUp)wxUp(dt,d);winM.color.copy(wD).lerp(wL,1-d);
if(fm.opacity>.01){for(let i=0;i<FN;i++){fp[i*3]+=Math.cos(T+i)*.003;fp[i*3+1]+=Math.sin(T*1.5+i)*.002}fg.attributes.position.needsUpdate=true}
if(!LB.on)VL.forEach((v,k)=>{const u=v.userData;if(!u.tg||v.position.distanceTo(u.tg)<.1){u.wait=(u.wait||0)-1;if(u.wait>0){}else{let i,n=0;do i=Math.random()*N*N|0;while(!WK(g.m[i])&&++n<30);const[x,z]=wp(i);const camp=Math.random()<.4;u.tg=(camp?_lp.set(-3+Math.random()*7,0,9+Math.random()*3.5):_lp.set(x+(Math.random()-.5)*.4,0,z+(Math.random()-.5)*.4)).clone();u.wait=0;u.rest=Math.random()<.45?1+Math.random()*2.5:0}}
if(u.rest>0){u.rest-=dt;v.position.y=0;CHR.anim(u.ch,T,dt,false,u.ph);return}
if(!u.tg)return;_ll.copy(u.tg).sub(v.position);_ll.y=0;const L=_ll.length();if(L>.01){const st=dt*.55,nx=v.position.x+_ll.x/L*st,nz=v.position.z+_ll.z/L*st,cx=Math.floor(nx+8),cz=Math.floor(nz+8);
if((cx>=0&&cz>=0&&cx<N&&cz<N&&!WK(g.m[cz*N+cx]))||((v.position.z<8.2)!=(nz<8.2)&&Math.abs(nx)>.9)){u.tg=null;u.rest=.4;return}
v.position.x=nx;v.position.z=nz;const ty=Math.atan2(_ll.x,_ll.z);let dy=ty-v.rotation.y;dy=Math.atan2(Math.sin(dy),Math.cos(dy));v.rotation.y+=dy*Math.min(1,dt*8)}
const wv=Math.sin(T*9+u.ph);v.position.y=Math.abs(wv)*.012;CHR.anim(u.ch,T,dt,L>.01,u.ph)});
if(CAST.visible){const o=CAST.userData.out;if(o>0){CAST.userData.out=o-dt;const q=Math.max(0,CAST.userData.out/.5);CAST.children.forEach(c=>c.scale.setScalar(q||.001));if(CAST.userData.out<=0)CAST.visible=false}
else CAST.children.forEach(c=>{const i=c.userData.i;c.scale.y=1+Math.sin(T*1.7+i*1.3)*.012;c.rotation.z=Math.sin(T*.9+i)*.015;CHR.anim(c.userData.ch,T,dt,false,i*1.7)})}
FL.forEach((f,k)=>f.scale.y=.8+.5*Math.abs(Math.sin(T*13+k*2.1)));LT.forEach((p,k)=>p.intensity=(1-d)*(1.6+.4*Math.sin(T*17+k*3)));
{if(d<.4&&!LB.on&&!document.hidden&&WG.length<3&&Date.now()>nw){const w=mkW(),a=(Math.random()-.5)*1.4;if(wt%5==4){w.hp=3;w.big=1;w.scale.setScalar(3.1);toast('🐺 An ALPHA wolf is coming! Tap it 3 times')}w.position.set(Math.sin(a)*13,0,Math.cos(a)*13);WG.push(w);sc.add(w);nw=Date.now()+(40+Math.random()*50)*1000;if(!wt++)toast('🐺 Wolves come through the south gate! Tap them or build a Watchtower near it')}
for(const w of WG){if(w.dead)continue;const tx=w.in?.5:0,tz=w.in?.5:8.2,q=_wq.set(tx-w.position.x,0,tz-w.position.z),L=q.length();if(!w.in&&L<.6){w.in=1;continue}
if(L<.8){const m=w.big?2:1,a=g.res.food*.15*m|0,b=g.res.wood*.15*m|0;g.res.food-=a;g.res.wood-=b;pop('-'+a+'🌾 -'+b+'🪵',w.position.x,w.position.z);snd(150,.3,'sawtooth');w.dead=1;continue}
q.multiplyScalar(dt*1.3/L);w.position.add(q);w.rotation.y=Math.atan2(-q.z,q.x);w.position.y=Math.abs(Math.sin(T*10))*.05;
for(const q of TW){if(!w.dead&&Math.hypot(w.position.x-q[0],w.position.z-q[1])<q[2])scare(w,1)}}
for(let i=WG.length;i--;)if(WG[i].dead){sc.remove(WG[i]);disp(WG[i]);WG.splice(i,1)}}
perf(dt);if(!(++shF&1))ren.shadowMap.needsUpdate=true;ren.render(sc,cam)})();
