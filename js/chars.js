/* Forest Realm NPCs: low-poly characters built from primitives (no model files).
   Every character is 5 draw calls (body + 2 arms + 2 legs) using vertex colours, so a whole village stays cheap.
   makeChar(spec) builds one. randomSpec() rolls a new villager. charAnim() swings arms and legs. */
const CHM=new THREE.MeshLambertMaterial({vertexColors:true});
const CHR=(function(){
const T=THREE,E=new T.Euler(),Q=new T.Quaternion(),V=new T.Vector3(),S=new T.Vector3(),PI=Math.PI;
const cyl=(a,b,h,s)=>new T.CylinderGeometry(a,b,h,s||8),sph=(r,w,h,ps,pl,ts,tl)=>new T.SphereGeometry(r,w||10,h||8,ps||0,pl||PI*2,ts||0,tl||PI),box=(w,h,d)=>new T.BoxGeometry(w,h,d),cone=(r,h,s)=>new T.ConeGeometry(r,h,s||10);
const P=(g,c,x,y,z,r,s)=>{E.set(r?r[0]:0,r?r[1]:0,r?r[2]:0);Q.setFromEuler(E);V.set(x||0,y||0,z||0);S.set(s?s[0]:1,s?s[1]:1,s?s[2]:1);return{g,c,m:new T.Matrix4().compose(V,Q,S)}};
const shade=(h,f)=>new T.Color(h).multiplyScalar(f).getHex();
function merge(parts){const gs=parts.map(p=>{const g=p.g.index?p.g.toNonIndexed():p.g.clone();g.applyMatrix4(p.m);return[g,p.c]});let n=0;gs.forEach(([g])=>n+=g.attributes.position.count);
const pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3),c=new T.Color();let o=0;
gs.forEach(([g,hex])=>{const k=g.attributes.position.count;pos.set(g.attributes.position.array,o*3);nor.set(g.attributes.normal.array,o*3);c.setHex(hex);for(let i=0;i<k;i++){col[(o+i)*3]=c.r;col[(o+i)*3+1]=c.g;col[(o+i)*3+2]=c.b}o+=k;g.dispose()});
const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(pos,3));G.setAttribute('normal',new T.BufferAttribute(nor,3));G.setAttribute('color',new T.BufferAttribute(col,3));return G}
/* ---- palettes ---- */
const PAL={skin:[0xf6d3b3,0xe9b78e,0xd9a07a,0xc98e64,0x9a6542,0x6b4429],hair:[0x2b1d14,0x4a2f1d,0x7a4a26,0xb5772f,0xd9b45a,0xa33a22,0x1d1d22],
cloth:[0xc0392b,0x2f6fb0,0x3f8f4a,0xd9a02b,0x8e5aa8,0xe0783a,0x2f8f8a,0xb04a6a,0x6a7a3a,0xe8dcc0],pants:[0x3b3a4a,0x5a4630,0x2f4a6a,0x4a5a3a,0x6a5a4a,0x7a6a50],hat:[0xd9b45a,0x3f7a3a,0x2f4a8a,0x8a3a30,0x6a5030,0xe8d9a8]};
/* ---- one character ---- */
function build(sp){
const kid=!!sp.kid,legL=kid?.3:.42,tH=kid?.27:.33,hR=kid?.15:.12,tr=kid?.108:.13,tb=kid?.125:.15,hip=legL,sh=hip+tH-.03,hy=hip+tH+hR*.82,skin=sp.skin,boot=0x4a3220;
const B=[];
/* torso, hips, belt, neck */
B.push(P(cyl(tr,tb,tH,10),sp.shirt,0,hip+tH/2,0),P(cyl(tb+.004,tb+.004,.1,10),sp.pants,0,hip,0),P(cyl(tb+.008,tb+.008,.028,10),0x3a2a1c,0,hip+.055,0),P(cyl(.04,.045,.06,8),skin,0,hip+tH+.0,0));
const ov=sp.ov||sp.vest;if(ov){const rr=(tr+tb)/2+.008;B.push(P(cyl(rr-.004,tb+.01,tH*.72,10),ov,0,hip+tH*.37+.03,0));if(sp.ov)[-1,1].forEach(x=>B.push(P(box(.034,tH*.8,.012),ov,x*.06,hip+tH*.62,(tr+tb)/2-.004)))}
if(sp.scarf){B.push(P(cyl(tr+.022,tr+.03,.065,10),sp.scarf,0,sh+.035,0),P(box(.05,.15,.02),sp.scarf,.05,sh-.06,tr+.035))}
if(sp.pack=='pack'){B.push(P(box(.2,.24,.1),0x7a5230,0,sh-.12,-(tr+.065)),P(box(.21,.08,.105),0x5a3a20,0,sh-.03,-(tr+.065)),P(cyl(.04,.04,.24,8),0x9a8a60,0,sh+.04,-(tr+.1),[0,0,PI/2]))}
if(sp.pack=='bag')B.push(P(box(.12,.1,.06),0x7a5230,tb+.035,hip+.0,.03),P(box(.018,.36,.01),0x5a3a20,0,hip+tH*.5,.0,[0,0,.55],[1,1,1]));
/* head */
B.push(P(sph(hR,12,10),skin,0,hy,0,null,[1,1.02,1]));
[-1,1].forEach(x=>B.push(P(sph(hR*.14,6,5),0x222222,x*hR*.38,hy+hR*.08,hR*.93),P(sph(hR*.13,5,4),0xe58a80,x*hR*.62,hy-hR*.24,hR*.72),P(sph(hR*.16,6,5),skin,x*hR*1.0,hy,0)));
B.push(P(sph(hR*.16,6,5),shade(skin,.88),0,hy-hR*.12,hR*.98),P(box(hR*.35,hR*.07,hR*.05),0x8a3a30,0,hy-hR*.42,hR*.89));
/* hair */
const hc=sp.hair,hs=sp.hs||'short',capH=()=>P(sph(hR*1.07,12,8,0,PI*2,0,PI*.42),hc,0,hy+hR*.02,-hR*.03),fr=()=>P(sph(hR*.4,6,5),hc,0,hy+hR*.6,hR*.7,null,[1.5,.45,.6]),back=()=>P(sph(hR*1.06,12,5,2.44,4.54,PI*.3,PI*.34),hc,0,hy,0);
if(hs=='short')B.push(capH(),fr(),back());
else if(hs=='long')B.push(capH(),fr(),back(),P(box(hR*1.9,hR*2.2,hR*.5),hc,0,hy-hR*.6,-hR*.8));
else if(hs=='bun')B.push(capH(),fr(),back(),P(sph(hR*.42,8,6),hc,0,hy+hR*.95,-hR*.55));
else if(hs=='pigtails')B.push(capH(),fr(),back(),P(sph(hR*.34,6,5),hc,-hR*1.08,hy-hR*.35,-hR*.1,null,[1,1.7,1]),P(sph(hR*.34,6,5),hc,hR*1.08,hy-hR*.35,-hR*.1,null,[1,1.7,1]));
else if(hs=='sides')B.push(P(sph(hR*1.06,12,5,2.44,4.54,PI*.38,PI*.26),hc,0,hy,0));
if(sp.beard){B.push(P(sph(hR*.55,8,6),sp.beard,0,hy-hR*.78,hR*.5,null,[1.2,1,.7]),P(box(hR*.75,hR*.13,hR*.16),sp.beard,0,hy-hR*.3,hR*.97))}
/* hat */
const h=sp.hat;if(h){const c=h.c,y0=hy+hR*.62;
if(h.t=='straw')B.push(P(cyl(hR*1.8,hR*1.8,.016,14),c,0,y0,0),P(cyl(hR*.98,hR*1.02,hR*.6,12),c,0,y0+hR*.3,0),P(cyl(hR*1.04,hR*1.04,.022,12),0x7a3a2a,0,y0+.03,0));
else if(h.t=='wide')B.push(P(cyl(hR*2.0,hR*2.0,.014,14),c,0,y0,0),P(cone(hR*.95,hR*.95,12),c,0,y0+hR*.47,0),P(cyl(hR*1.0,hR*1.0,.022,12),shade(c,.6),0,y0+.025,0));
else if(h.t=='beanie')B.push(P(sph(hR*1.12,12,8,0,PI*2,0,PI*.4),c,0,hy+hR*.05,0),P(cyl(hR*1.1,hR*1.1,hR*.2,12),shade(c,.8),0,hy+hR*.3,0),P(sph(hR*.26,6,5),shade(c,1.25),0,hy+hR*1.18,0));
else if(h.t=='cap')B.push(P(sph(hR*1.12,12,8,0,PI*2,0,PI*.4),c,0,hy+hR*.05,0),P(box(hR*1.5,.012,hR*.9),c,0,hy+hR*.33,hR*1.15,[.15,0,0]));
else if(h.t=='hard')B.push(P(sph(hR*1.14,12,8,0,PI*2,0,PI*.4),0xf2c230,0,hy+hR*.05,0),P(cyl(hR*1.22,hR*1.22,.012,12),0xf2c230,0,hy+hR*.36,0),P(box(.02,hR*.16,hR*1.7),0xe0ab18,0,hy+hR*1.1,0))}
const body=new T.Mesh(merge(B),CHM);body.castShadow=!LOW;
/* legs */
const legG=merge([P(cyl(.052,.048,legL,8),sp.pants,0,-legL/2,0),P(box(.1,.056,.17),boot,0,-legL+.028,.035)]);
/* arms (x+ and x-), tool goes in the x- hand, light things in the x+ hand */
const armX=tr+.047,mkArm=side=>{const A=[P(cyl(.047,.042,.27,8),sp.shirt,0,-.135,0),P(sph(.045,8,6),skin,0,-.285,0)];
if(side<0){const t=sp.tool;
if(t=='axe')A.push(P(cyl(.015,.015,.42,6),0x7a4a22,0,-.285,0),P(box(.02,.1,.13),0x9aa0a8,0,-.1,.06));
else if(t=='shovel')A.push(P(cyl(.015,.015,.6,6),0x7a4a22,0,-.2,0),P(box(.11,.14,.015),0x9aa0a8,0,-.58,0));
else if(t=='hammer')A.push(P(cyl(.016,.016,.3,6),0x7a4a22,0,-.285,0),P(box(.08,.055,.055),0x555a62,0,-.14,0));
else if(t=='cane')A.push(P(cyl(.013,.013,.55,6),0x7a4a22,0,-.455,0),P(sph(.026,6,5),0x7a4a22,0,-.19,0))}
else{const t=sp.tool;
if(t=='basket')A.push(P(cyl(.1,.08,.09,10),0xb98a4a,0,-.34,0),P(sph(.04,6,5),0xc0392b,-.03,-.3,0),P(sph(.04,6,5),0xd9a02b,.03,-.3,.02));
else if(t=='lantern')A.push(P(box(.07,.09,.07),0xffd27a,0,-.37,0),P(box(.08,.015,.08),0x3a2a1c,0,-.32,0),P(box(.08,.015,.08),0x3a2a1c,0,-.42,0))}
const pv=new T.Group();pv.position.set(side*armX,sh,0);pv.add(new T.Mesh(merge(A),CHM));return pv},
mkLeg=side=>{const pv=new T.Group();pv.position.set(side*.075,hip,0);pv.add(new T.Mesh(legG,CHM));return pv};
const w=new T.Group(),lP=mkLeg(1),lN=mkLeg(-1),aP=mkArm(1),aN=mkArm(-1);w.add(body,lP,lN,aP,aN);
const S=(kid?.78:.72)*(sp.s||1);w.scale.setScalar(S);
const tn=sp.tool,rt=tn=='axe'||tn=='shovel'||tn=='hammer'||tn=='cane',lt=tn=='basket'||tn=='lantern';
w.userData={limbs:{lP,lN,aP,aN},hR:rt,hL:lt,wave:!!sp.wave,h:(hy+hR*1.4)*S};return w}
/* ---- specs ---- */
const PRESET={
boy:{kid:1,skin:0xf0c7a0,hair:0x5a3418,hs:'short',shirt:0xf3ead0,pants:0x4a3a2a,ov:0x3a6fb0,scarf:0xc0392b,hat:{t:'straw',c:0xe0b85a},pack:'pack',s:1.05},
lumberjack:{skin:0xd9a07a,hair:0x3a2414,hs:'short',beard:0x3a2414,shirt:0xb8352b,pants:0x3b3a4a,hat:{t:'beanie',c:0x3f7a3a},tool:'axe'},
farmer:{skin:0xe9b78e,hair:0xb5772f,hs:'long',shirt:0xe0c050,pants:0x4a5a3a,ov:0x2f6fb0,hat:{t:'straw',c:0xe8d9a8},tool:'shovel',wave:1},
forager:{skin:0x9a6542,hair:0x1d1d22,hs:'bun',shirt:0x3f8f4a,pants:0x5a4630,vest:0x8a5a2b,tool:'basket'},
elder:{skin:0xf6d3b3,hair:0xe8e8e8,hs:'sides',beard:0xe8e8e8,shirt:0x7a5a3a,pants:0x4a4a52,vest:0x4a3a2a,tool:'cane',s:.95},
builder:{skin:0xc98e64,hair:0x2b1d14,hs:'short',shirt:0x6a7a8a,pants:0x5a4a3a,vest:0xe0783a,hat:{t:'hard'},pack:'bag',tool:'hammer'},
girl:{kid:1,skin:0xe9b78e,hair:0xa33a22,hs:'pigtails',shirt:0xe58aa0,pants:0x2f4a6a,tool:'basket'},
traveler:{skin:0xd9a07a,hair:0x4a2f1d,hs:'short',shirt:0x2f8f8a,pants:0x6a5a4a,scarf:0xd9a02b,hat:{t:'wide',c:0x6a5030},pack:'pack',tool:'lantern'}};
function randomSpec(r){r=r||Math.random;const pk=a=>a[r()*a.length|0],kid=r()<.2,eld=!kid&&r()<.12,man=!kid&&!eld&&r()<.5,hc=eld?0xe8e8e8:pk(PAL.hair);
const hs=eld?'sides':kid?pk(['short','pigtails','short']):pk(['short','long','bun','short','long']),hats=['straw','beanie','cap','wide'];
const sp={kid,skin:pk(PAL.skin),hair:hc,hs,beard:(man||eld)&&r()<(eld?.7:.35)?hc:0,shirt:pk(PAL.cloth),pants:pk(PAL.pants),s:.94+r()*.1};
const x=r();if(x<.28)sp.vest=pk(PAL.cloth);else if(x<.5)sp.ov=pk(PAL.cloth);if(r()<.22)sp.scarf=pk(PAL.cloth);
if(!eld&&r()<.6)sp.hat={t:pk(hats),c:pk(PAL.hat)};if(!kid&&r()<.15)sp.hat={t:'hard'};
const tl=pk([0,0,'axe','shovel','basket','hammer','lantern',0]);sp.tool=eld&&r()<.7?'cane':kid?pk([0,0,'basket']):tl;sp.pack=r()<.2?'pack':r()<.15?'bag':0;return sp}
/* ---- animation: swing limbs while walking, relax when still ---- */
function anim(w,T,dt,moving,ph){const u=w.userData,L=u.limbs,k=Math.min(1,dt*12),sw=moving?Math.sin(T*9+ph)*.65:0,to=(m,v)=>{m.rotation.x+=(v-m.rotation.x)*k},tz=(m,v)=>{m.rotation.z+=(v-m.rotation.z)*k};
to(L.lP,sw);to(L.lN,-sw);to(L.aP,u.hL?-.4:-sw*.85);to(L.aN,u.hR?-.4-sw*.15:sw*.85);tz(L.aP,.07);tz(L.aN,-.07);
if(u.wave){L.aN.rotation.x=-2.55;L.aN.rotation.z=-.3+Math.sin(T*6+ph)*.35}}
return{make:build,random:randomSpec,anim,PRESET,PAL}})();
