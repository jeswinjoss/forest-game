/* v13 Livelihood: one unique model per building (merged to 1 draw call), village mood, orders board, daily gift. */
(function(){
const MAT=new THREE.MeshLambertMaterial({vertexColors:true});
const C=(rt,rb,h,s)=>new THREE.CylinderGeometry(rt,rb,h,s||8);
function kit(){const P=[],N=[],L=[],col=new THREE.Color();
 function add(geo,c,x,y,z){geo.translate(x,y,z);const q=geo.index?geo.toNonIndexed():geo,p=q.attributes.position.array,n=q.attributes.normal.array;col.setHex(c);
  for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i])}for(let i=0;i<p.length/3;i++)L.push(col.r,col.g,col.b);geo.dispose();if(q!==geo)q.dispose()}
 const k={
  box:(w,h,d,c,x,y,z,ry)=>{const q=new THREE.BoxGeometry(w,h,d);if(ry)q.rotateY(ry);add(q,c,x||0,(y||0)+h/2,z||0)},
  cyl:(rt,rb,h,c,x,y,z,s)=>add(C(rt,rb,h,s),c,x||0,(y||0)+h/2,z||0),
  log:(r,len,c,x,y,z,ry)=>{const q=C(r,r,len,7);q.rotateZ(Math.PI/2);if(ry)q.rotateY(ry);add(q,c,x,y,z)},
  ball:(r,c,x,y,z)=>add(new THREE.SphereGeometry(r,8,6),c,x,y,z),
  pyr:(w,h,c,x,y,z)=>{const q=new THREE.ConeGeometry(w*.707,h,4);q.rotateY(Math.PI/4);add(q,c,x||0,y+h/2,z||0)},
  gable:(w,d,h,c,x,y,z,ry)=>{const q=C(1,1,d,3);q.rotateX(-Math.PI/2);q.scale(w/1.732,h/1.5,1);if(ry)q.rotateY(ry);add(q,c,x||0,y+h/3,z||0)},
  mesh:()=>{const q=new THREE.BufferGeometry();[['position',P],['normal',N],['color',L]].forEach(([a,v])=>q.setAttribute(a,new THREE.Float32BufferAttribute(v,3)));const m=new THREE.Mesh(q,MAT);m.castShadow=m.receiveShadow=true;return m}};
 return k}
const WD=0x8a5a2b,DK=0x4a2f1b,ST=0x9a9ea6,WH=0xf3efe6,RED=0xb23a3a,GD=0xe0b33a,GR=0x4f9a3f,BL=0x2f6fb0;
/* each builder: k = geometry kit, win(x,y,z) = window that glows at night, fire(x,y,z) = flame */
const M={
hall(k,win){k.box(.95,.1,.95,ST);k.box(.7,.5,.55,0xe6d6ae,0,.1,-.08);k.gable(.8,.64,.3,BL,0,.6,-.08,Math.PI/2);
 [-.27,-.09,.09,.27].forEach(x=>k.cyl(.03,.035,.42,WH,x,.1,.27));k.gable(.66,.14,.16,WH,0,.52,.25);k.box(.22,.9,.22,0xd8c9a8,0,.6,-.15);k.pyr(.3,.3,BL,0,1.5,-.15);k.ball(.05,GD,0,1.84,-.15);
 k.box(.11,.11,.02,WH,0,1.28,-.03);k.box(.14,.26,.02,DK,0,.1,.2);win(-.22,.38,.2);win(.22,.38,.2)},
cabin(k,win){k.box(.66,.06,.6,ST);for(let i=0;i<5;i++){const y=.11+i*.08;k.log(.045,.7,WD,0,y,.25);k.log(.045,.7,WD,0,y,-.25);k.log(.045,.56,0xa9743f,-.31,y,0,Math.PI/2);k.log(.045,.56,0xa9743f,.31,y,0,Math.PI/2)}
 k.gable(.82,.68,.34,0x6b3a2a,0,.46,0,Math.PI/2);k.box(.09,.34,.09,ST,.2,.55,-.14);k.box(.14,.26,.03,DK,-.1,.06,.29);win(.14,.26,.3)},
house(k,win){k.box(.66,.58,.56,0xe9e2d0);k.gable(.76,.66,.34,RED,0,.58,0);k.box(.3,.34,.3,0xdcd2bc,.22,0,.26);k.gable(.36,.34,.18,RED,.22,.34,.26);k.box(.1,.2,.02,DK,.22,0,.42);
 k.box(.09,.34,.09,0x8a4a3a,-.2,.65,-.1);[-.38,-.28,-.18,-.08].forEach(x=>k.box(.03,.14,.03,WH,x,0,.42));k.box(.36,.025,.02,WH,-.23,.09,.42);win(-.17,.3,.29);win(0,.72,.34)},
apt(k,win){const T=[0xcfd6e0,0xd9b48a,0xcfd6e0];T.forEach((c,f)=>{const y=f*.38;k.box(.7,.36,.6,c,0,y,0);k.box(.76,.03,.66,0x777d88,0,y+.35,0);[-.2,.2].forEach(x=>{win(x,y+.2,.31);k.box(.2,.02,.1,ST,x,y+.08,.34)})});
 k.cyl(.11,.11,.18,0x55708a,-.18,1.18,-.1);k.box(.2,.12,.2,ST,.2,1.14,.1);k.box(.14,.22,.02,DK,0,0,.31)},
lumber(k){k.box(.94,.02,.94,0xb89a66);[[-.4,-.4],[.05,-.4],[-.4,0],[.05,0]].forEach(p=>k.box(.06,.44,.06,DK,p[0],0,p[1]));k.gable(.62,.54,.22,0x5b3a1a,-.17,.44,-.2);
 [[.22,.06],[.34,.06],[.28,.16]].forEach(p=>k.log(.065,.46,WD,-.14,p[1],p[0]));k.cyl(.11,.13,.14,0xc99a5c,.3,0,.1);k.box(.03,.24,.03,WD,.3,.12,.1);k.box(.12,.08,.02,ST,.34,.3,.1);k.cyl(.15,.15,.02,0xd0d4da,.28,.22,-.3,14);k.box(.3,.2,.14,WD,.28,0,-.3)},
forage(k){k.cyl(.3,.34,.3,0x9a8a4a,-.12,0,-.14);k.cyl(.02,.46,.34,0x7a9b3a,-.12,.3,-.14);k.box(.14,.2,.03,DK,-.12,0,.19);
 [[.28,.22],[.38,.02],[.14,.38]].forEach(p=>{k.cyl(.025,.03,.09,WH,p[0],0,p[1]);k.ball(.065,0xc0392b,p[0],.11,p[1])});[.3,-.34].forEach(x=>{k.cyl(.09,.07,.09,0xb9793a,x,0,.34);k.ball(.05,0x7a3aa0,x,.11,.34)});k.ball(.13,GR,.32,.1,-.3)},
farm(k){k.box(.96,.04,.96,0x6b4a2b);for(let r=0;r<4;r++){const z=.02+r*.13;k.box(.88,.04,.05,0x513620,0,.04,z);for(let i=0;i<8;i++)k.cyl(.004,.03,.13,r%2?0xe3c04f:GR,-.39+i*.11,.08,z,5)}
 k.box(.34,.26,.28,RED,-.26,.04,-.3);k.gable(.4,.34,.18,0x6b2a22,-.26,.3,-.3);k.box(.1,.16,.02,WH,-.26,.04,-.15);k.cyl(.1,.1,.42,ST,.04,.04,-.33);k.ball(.1,ST,.04,.46,-.33);
 k.box(.03,.3,.03,WD,.32,.04,-.26);k.box(.22,.03,.03,WD,.32,.25,-.26);k.ball(.055,0xf0c8a0,.32,.39,-.26);k.pyr(.14,.08,GD,.32,.43,-.26)},
well(k){k.cyl(.36,.38,.04,0x7d7f85,0,0,0,14);for(let i=0;i<10;i++){const a=i*.628;k.box(.15,.24,.08,i%2?ST:0x84878f,Math.sin(a)*.24,.04,Math.cos(a)*.24,a)}k.cyl(.2,.2,.02,0x3b8fd0,0,.2,0,12);
 [-.27,.27].forEach(x=>k.box(.05,.62,.05,WD,x,.04,0));k.log(.025,.58,DK,0,.5,0);k.gable(.66,.46,.22,0x7a2f2f,0,.64,0);k.box(.008,.16,.008,0xd8c9a8,.04,.34,0);k.cyl(.055,.045,.08,WD,.04,.27,0);k.cyl(.06,.05,.09,WD,.34,0,.28)},
ware(k){k.box(.9,.08,.7,ST,0,0,-.06);k.box(.82,.4,.6,0xb5a38a,0,.08,-.06);const q=.46;k.cyl(.01,.01,.01,WD);k.gable(.92,.68,.3,0x7a4b3a,0,q,-.06);k.box(.3,.3,.02,DK,0,.08,.25);k.box(.34,.02,.02,GD,0,.39,.26);
 [-.01,.01].forEach(x=>k.box(.015,.3,.02,GD,x,.08,.265));[[.32,0],[.32,.17],[-.34,0]].forEach(p=>k.box(.16,.16,.16,WD,p[0],p[1],.36));k.cyl(.07,.07,.16,0x8a6a3f,-.17,0,.38)},
market(k){k.box(.96,.03,.96,0xc9b48a);[[-.22,-.2,RED],[.24,-.2,BL],[0,.22,GR]].forEach(([x,z,c])=>{[-.15,.15].forEach(d=>k.box(.025,.42,.025,DK,x+d,0,z));k.box(.34,.16,.18,WD,x,.03,z);
 for(let i=0;i<4;i++)k.gable(.09,.3,.1,i%2?WH:c,x-.135+i*.09,.42,z);[-.09,0,.09].forEach((d,j)=>k.ball(.035,[0xdd3333,0xf2a02a,GR][j],x+d,.22,z+.03))})},
bank(k,win){k.box(.94,.06,.8,ST);k.box(.84,.05,.7,0xbfbab0,0,.06,0);k.box(.66,.5,.44,WH,0,.11,-.08);[-.3,-.1,.1,.3].forEach(x=>k.cyl(.04,.045,.5,0xffffff,x,.11,.24,10));k.box(.82,.07,.68,0xd8d2c4,0,.61,0);k.gable(.82,.68,.22,0xbfbab0,0,.68,0);
 k.cyl(.09,.09,.03,GD,0,.71,.34);k.ball(.17,0xb8962e,0,.86,-.08);k.box(.14,.3,.02,0xb8962e,0,.11,.15);win(-.22,.36,.15);win(.22,.36,.15)},
tower(k,win,fire){[[-.26,-.26],[.26,-.26],[-.26,.26],[.26,.26]].forEach(p=>k.box(.09,.95,.09,WD,p[0],0,p[1]));k.cyl(.3,.38,.3,ST,0,0,0,8);[.45,.7].forEach(y=>{k.box(.56,.04,.04,DK,0,y,.26);k.box(.56,.04,.04,DK,0,y,-.26)});
 k.box(.78,.07,.78,0x6b4a2b,0,.95,0);[-.36,.36].forEach(v=>{k.box(.78,.14,.04,WD,0,1.02,v);k.box(.04,.14,.78,WD,v,1.02,0)});[-.3,.3].forEach(v=>k.box(.04,.4,.04,DK,v,1.02,-v));k.pyr(.8,.32,0x7a2f2f,0,1.4,0);fire(.28,1.05,.28)},
police(k,win){k.box(.82,.46,.56,0xcfd8e8);k.box(.86,.09,.6,0x2a4a9a,0,.46,0);k.box(.28,.3,.28,0x2a4a9a,-.2,.55,0);k.ball(.06,0x2a6aff,-.26,.91,0);k.ball(.06,0xe0392b,-.14,.91,0);k.box(.14,.26,.02,DK,.12,0,.29);k.ball(.06,GD,.12,.37,.29);
 k.box(.34,.1,.18,0x222a3a,.22,.03,.4);k.box(.16,.08,.17,WH,.2,.13,.4);win(-.22,.26,.29);win(.32,.26,.29)},
rescue(k,win){k.box(.72,.48,.6,0xd9453a,.08,0,-.05);k.box(.76,.05,.64,0x888888,.08,.48,-.05);[-.08,.26].forEach(x=>{k.box(.28,.32,.02,0xdddddd,x,0,.26);[.08,.16,.24].forEach(y=>k.box(.28,.012,.01,0x999999,x,y,.275))});
 k.box(.22,.95,.22,0xb8362c,-.36,0,-.2);k.pyr(.28,.18,0x555555,-.36,.95,-.2);k.ball(.06,GD,-.36,.82,-.06);k.box(.16,.05,.02,WH,.08,.4,.26);k.box(.05,.16,.02,WH,.08,.35,.262);k.cyl(.04,.04,.12,0xe0392b,.4,0,.4)},
post(k,win){k.box(.68,.44,.52,0xf0e0c0);k.gable(.78,.62,.26,0xc0392b,0,.44,0,Math.PI/2);k.box(.3,.2,.02,WH,0,.5,.3);k.box(.2,.012,.01,RED,0,.6,.315);k.box(.14,.26,.02,DK,-.14,0,.27);win(.15,.25,.27);
 k.cyl(.07,.07,.24,0xc0392b,.34,0,.34);k.ball(.072,0xc0392b,.34,.24,.34);[[-.34,.36],[-.23,.4]].forEach(p=>k.box(.11,.08,.09,0xb08a52,p[0],0,p[1]))},
industry(k,win){k.box(.9,.4,.6,0x8a8f98,0,0,.06);[-.3,0,.3].forEach(x=>k.gable(.3,.6,.18,0x444a55,x,.4,.06));[[-.26,1.15],[.04,.9]].forEach(([x,h])=>{k.cyl(.07,.09,h,0x9a5a4a,x,0,-.34);k.cyl(.078,.078,.07,0x333333,x,h-.12,-.34);k.ball(.1,0xd8d8d8,x+.03,h+.12,-.34);k.ball(.14,0xe8e8e8,x+.1,h+.3,-.34)});
 k.cyl(.14,.14,.3,0x55708a,.32,0,-.32,12);k.box(.2,.24,.02,DK,.26,0,.37);win(-.26,.22,.37);win(0,.22,.37)},
station(k,win){k.box(.98,.08,.3,0xbfbab0,0,0,.12);[.34,.46].forEach(z=>k.box(1,.025,.025,0x555555,0,.01,z));for(let i=0;i<7;i++)k.box(.05,.015,.2,DK,-.45+i*.15,0,.4);
 k.box(.58,.42,.3,0xe8dcc8,-.14,0,-.24);k.gable(.4,.66,.22,0x7a3a2a,-.14,.42,-.24,Math.PI/2);[-.4,.4].forEach(x=>k.box(.03,.38,.03,DK,x,.08,.14));k.box(.94,.04,.3,0x7a3a2a,0,.46,.08);
 k.cyl(.08,.08,.03,WH,-.14,.52,-.07);win(-.3,.24,-.08);win(.02,.24,-.08);k.box(.2,.62,.18,0xd9c9a8,.34,0,-.3);k.pyr(.26,.18,0x7a3a2a,.34,.62,-.3)},
nursery(k){k.box(.94,.02,.94,0x6b4a2b);k.box(.46,.3,.4,0xbfe6e0,-.2,.02,-.22);k.gable(.5,.44,.2,0xd8f4f0,-.2,.32,-.22);[-.43,-.2,.03].forEach(x=>k.box(.02,.3,.02,WH,x,.02,-.01));
 [-.26,0,.26].forEach((x,i)=>{k.box(.2,.08,.34,WD,x,.02,.24);[.14,.32].forEach((z,j)=>{const h=.1+(i+j)%3*.05;k.cyl(.01,.015,.06,DK,x,.1,z);k.cyl(.002,.07,h,GR,x,.16,z,7)})});k.cyl(.07,.07,.14,0x3b8fd0,.3,.02,-.25)}};

const prev=bld;
bld=function(o,nb){const f=M[o.k];
 if(!f||o.d||(o.k=='hall'&&o.l<2))return prev(o,nb);
 const t=new THREE.Group(),cx=t.userData.ctx={fl:[],lt:[]},k=kit(),l=o.l,sy=1+.05*Math.min(l-1,6),wins=[],fires=[];
 f(k,(x,y,z)=>wins.push([x,y,z]),(x,y,z)=>fires.push([x,y,z]));
 for(let j=0;j<Math.min(l-1,5);j++)k.ball(.028,GD,-.4+j*.08,.05,.47);
 if(l>=4){k.box(.015,.5,.015,DK,.43,0,-.43);k.box(.16,.1,.012,l>=7?GD:RED,.35,.4,-.43)}
 const body=k.mesh();body.scale.y=sy;t.add(body);
 wins.forEach(([x,y,z])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.12,.11,.02),winM);m.position.set(x,y*sy,z);t.add(m)});
 fires.forEach(([x,y,z])=>t.add(fireG(x,y*sy,z,cx,0)));
 if(o.u){const s=cn(.13,.26,0xffd34d,1.9,4);s.rotation.x=Math.PI;t.add(s);t.userData.sp=s}
 else if(o.s>=3&&B[o.k].pr){const r=new THREE.Mesh(RG,ringMat(B[o.k].pr[0]));r.rotation.x=-Math.PI/2;r.position.y=.07;t.add(r);t.userData.bb=r}
 if(o.r)t.rotation.y=o.r*Math.PI/2;return t};

/* ---------- mood, orders, daily gift ---------- */
const mood=()=>[['Water above 40%',(g.wt==null?70:g.wt)>40,20],['Food in store',g.res.food>30,20],['Crime below 30%',(g.cr||0)<30,20],['A well',cnt('well'),10],['A campfire',cnt('fire'),10],['A market',cnt('market'),10],['Fire & Rescue',cnt('rescue'),10]];
const score=()=>mood().reduce((s,m)=>s+(m[1]?m[2]:0),0);
const _step=step;step=function(s){_step(s);if(score()<70)return;g.m.forEach(o=>{if(!o||o===1||o.d)return;const p=B[o.k].pr;if(!p)return;const r=p[1]*mu(o.l),c=o.s||0;o.s=Math.min(c+r*.2*s/60,Math.max(c,r*30))})};
const WHO=['The baker','A young family','The carpenter','The school','A passing caravan','The healer'],pick=a=>a[Math.random()*a.length|0];
function order(){const r=pick(hl()>=2?['wood','food','stone']:['wood','food']),n=Math.round((20+Math.random()*30)*(1+.4*(hl()-1))/5)*5;return{r,n,pay:Math.ceil(n*(r=='stone'?1.6:.9)),who:pick(WHO)}}
g.ord=g.ord||[order(),order(),order()];
const today=(d=0)=>new Date(Date.now()-d*864e5).toDateString(),gift=()=>g.day!==today();
window.lvGift=()=>{if(!gift())return;g.streak=g.day===today(1)?(g.streak|0)+1:1;g.day=today();const d=Math.min(g.streak,7),a={gold:15+10*d,wood:15+5*d,food:10+5*d};for(const r in a)g.res[r]=Math.min(cap(),g.res[r]+a[r]);save();toast('Day '+g.streak+' gift collected');snd(660,.3);draw();lvOpen()};
window.lvSend=i=>{const q=g.ord[i];if(g.res[q.r]<q.n){toast('Need '+q.n+' '+q.r);snd(180);return}if(g.res.gold+q.pay>cap()){toast('Gold storage is full');return}g.res[q.r]-=q.n;g.res.gold+=q.pay;g.ord[i]=order();g.done=(g.done|0)+1;if(g.done%5==0){g.res.gold=Math.min(cap(),g.res.gold+50);toast('5 orders delivered: +50 gold bonus')}else toast(q.who+' paid '+q.pay+' gold');snd(560,.2);save();draw();lvOpen()};
window.lvSkip=i=>{if(g.t<(g.skip||0)){toast('You can swap one order a minute');return}g.skip=g.t+60000;g.ord[i]=order();lvOpen()};
window.lvOpen=()=>{const s=score();modal(`<h2>Village</h2><div class="kv"><b>Mood</b><span>${s}% ${s>=70?'· happy, +20% output':'· reach 70% for +20% output'}</span></div>`+
 mood().filter(m=>!m[1]).map(m=>`<div class="cost">Missing: ${m[0]} (+${m[2]})</div>`).join('')+
 `<h3>Daily gift</h3><div class="mact"><button class="${gift()?'p':''}" onclick="lvGift()">${gift()?'Collect today’s gift':'Come back tomorrow · streak '+(g.streak|0)}</button></div><h3>Orders</h3>`+
 g.ord.map((q,i)=>`<div class="tk"><span style="flex:1"><b>${q.who}</b><br><small class="cost">${q.n} ${q.r} for ${q.pay} gold</small></span><button onclick="lvSend(${i})">Deliver</button><button onclick="lvSkip(${i})">Swap</button></div>`).join(''))};
const css=document.createElement('style');css.textContent='#vbtn{position:fixed;left:10px;bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:5;border:2px solid #f2c35a;border-radius:22px;padding:10px 14px;background:#16301c;color:#fff;font:800 13px Nunito,sans-serif}body.inlobby #vbtn{display:none}.logo h1{font-size:clamp(40px,11vw,72px)}';document.head.appendChild(css);
const vb=document.createElement('button');vb.id='vbtn';vb.onclick=()=>lvOpen();document.body.appendChild(vb);
const _draw=draw;draw=function(){_draw();const t='Village '+score()+'%'+(gift()||g.ord.some(q=>g.res[q.r]>=q.n)?' ●':'');if(vb.textContent!==t)vb.textContent=t};
})();
