/* v11: compact header with drop-down, free Dirt Road, Move, Colonise + city upgrades */
(function(){
const ix=(x,y)=>y*N+x,CPT=CP.TIER,ware=()=>cnt('ware')>0,
TTL=['Survivor','Village Head','Village Head','Councillor','Councillor','Mayor','Mayor','Mayor','Mayor','Great Mayor'],
short=n=>{n=n|0;return n>=100000?(n/1000|0)+'k':n>=10000?(n/1000).toFixed(1)+'k':String(n)},
live=o=>o&&o!==1,cityL=()=>(g.city&&g.city.l)|0;

/* ================= Free Dirt Road ================= */
GII.mud='<rect x="2" y="6" width="20" height="12" rx="3" fill="#8b6a43"/><path d="M4 12h16" stroke="#5e4529" stroke-width="2" stroke-dasharray="3 3"/><circle cx="7" cy="9" r="1.2" fill="#a98558"/><circle cx="17" cy="15" r="1.2" fill="#a98558"/>';
Object.assign(B,{mud:{n:'Dirt Road',e:GI('mud'),u:1,c:{},t:1,el:1}});
K.mud=[0x8b6a43,0,.02,'f'];
CATS.find(c=>c[0]=='civic')[3][0][1].unshift('mud');
const mudN=()=>g.m.filter(o=>live(o)&&o.k=='mud'&&!o.p).length,mudMax=()=>20+10*hl();
Object.defineProperty(DS,'mud',{get:()=>'Free dirt path · '+mudN()+'/'+mudMax()+' used',configurable:true,enumerable:true});
DS.road='Stone road. Links up. Needs stone';
{const qi=Q.findIndex(q=>q[0].indexOf('4 Roads')>=0);if(qi>=0){Q[qi][0]='Build a Quarry, then lay 4 Roads (Dirt Road is free)';Q[qi][1]=()=>cnt('road')+cnt('mud')>=4}}
const _pl=place;place=function(i){if(sel=='mud'&&mudN()>=mudMax()){toast('Free dirt road limit reached ('+mudMax()+'). Upgrade the Town Hall for more, or lay stone Roads');snd(180);return}_pl(i)};

/* ================= 3D: road tiles, light bases, rotation ================= */
const fl=(w,h,d,c,y,x,z)=>{const m=bx(w,h,d,c,y);m.castShadow=false;m.position.x=x||0;m.position.z=z||0;return m};
function roadTile(o,nb){const t=new THREE.Group(),mud=o.k=='mud',hz=(nb&10)&&!(nb&5),vt=(nb&5)&&!(nb&10);
 t.add(fl(1,.03,1,mud?0x8b6a43:0x4a4c52,.015));
 if(mud){if(hz)t.add(fl(1,.012,.1,0x6f5333,.034,0,-.2),fl(1,.012,.1,0x6f5333,.034,0,.2));
  else if(vt)t.add(fl(.1,.012,1,0x6f5333,.034,-.2,0),fl(.1,.012,1,0x6f5333,.034,.2,0));
  else t.add(fl(.5,.012,.5,0x7d5f3b,.034));}
 else{if(hz)t.add(fl(.3,.01,.06,0xf2d96b,.035));else if(vt)t.add(fl(.06,.01,.3,0xf2d96b,.035))}
 return t}
const _b=bld;bld=function(o,nb){let t;
 if((o.k=='mud'||o.k=='road')&&!o.d)t=roadTile(o,nb|0);else t=_b(o,nb);
 if(o.rd&&(o.k=='lamp'||o.k=='beacon'))t.add(fl(1,.03,1,o.rd==2?0x4a4c52:0x8b6a43,.015));
 if(o.r)t.rotation.y=o.r*Math.PI/2;return t};

/* hide small decor (rocks, ferns, bushes, flowers) under the planned city */
function hideDecor(r){const z0=new THREE.Matrix4().makeScale(0,0,0);DEC.forEach(d=>{let c=0;d.pts.forEach(([x,z],j)=>{const cx=Math.floor(x+8),cy=Math.floor(z+8);if(cx>=r[0]&&cx<=r[1]&&cy>=r[2]&&cy<=r[3]){d.im.setMatrixAt(j,z0);c=1}});if(c)d.im.instanceMatrix.needsUpdate=true})}

/* ================= Move ================= */
let mv=null;window.isMoving=()=>!!mv;
const mvRing=new THREE.Mesh(new THREE.RingGeometry(.36,.5,28),new THREE.MeshBasicMaterial({color:0x66ccff,side:THREE.DoubleSide,transparent:true,opacity:.95,depthWrite:false}));mvRing.rotation.x=-Math.PI/2;mvRing.visible=false;sc.add(mvRing);
function clearBot(){const e=$('bot');e.innerHTML='';e._h=null;e._mv=null}
window.startMove=function(){const o=g.m[info];if(!live(o)||o.k=='hall')return;if(o.d||o.u){toast('Finish the work first, then move it');return}mv={i:info,o};info=null;sel=null;shop=false;draw()};
window.cancelMove=function(){mv=null;mvRing.visible=false;clearBot();draw()};
const _tap=tap;tap=function(i){
 if(mv){const o=g.m[i];if(i==mv.i){toast('Tap an empty tile to move it there');return}
  if(o===0){g.m[i]=mv.o;g.m[mv.i]=0;const[x,z]=wp(i);pop('Moved',x,z);snd(330);mv=null;mvRing.visible=false;clearBot();draw();return}
  toast(o===1?'Clear that tree first':'That tile is taken. Tap an empty tile');return}
 if(sel&&B[sel]&&B[sel].el&&live(g.m[i])&&B[g.m[i].k].el&&g.m[i].k==sel)return;
 _tap(i)};
const _bi=bottomInfo;bottomInfo=function(){_bi();const o=g.m[info];if(!live(o)||o.k=='hall')return;
 const r=document.querySelector('#bot #info .row:last-child');if(r&&!r.querySelector('[data-mv]')){const b=document.createElement('button');b.dataset.mv=1;b.textContent='Move';b.onclick=startMove;r.insertBefore(b,r.children[1]||null)}};

/* ================= Compact header + drop-down ================= */
const hd=document.createElement('div');hd.id='hd';$('top').insertBefore(hd,$('top').firstChild);
let ddOpen=false;
const prodN=()=>g.m.reduce((n,o)=>n+(live(o)&&!o.d&&B[o.k].pr&&o.s>=1?1:0),0);
function alerts(){const a=[],tn=ten(),wt=g.wt==null?70:g.wt|0;
 if(!cnt('cabin'))a.push('No shelter. Build a house');
 if(g.res.food<=0&&tn>0)a.push('No food! Tenants will leave');else if(g.res.food<10&&tn>0)a.push('Food is low');
 if(wt<20)a.push('Water is low. Build a Well or drink at the pond');
 if((g.cr|0)>50)a.push('Crime is high. Build Police and lights');
 return a}
const own=ks=>g.m.filter(o=>live(o)&&!o.d&&!o.p&&ks.includes(o.k)).length,homes=()=>cnt('cabin')+cnt('house')+cnt('apt'),
CHARTER=[['Town Hall level 2','hall',()=>Math.min(hl(),2),2],['4 Houses','house',()=>Math.min(homes(),4),4],['A Well','well',()=>Math.min(cnt('well'),1),1],['A Campfire','fire',()=>Math.min(cnt('fire'),1),1],
['4 Street Lamps','lamp',()=>Math.min(own(['lamp','beacon']),4),4],['6 Roads (Dirt Road is free)','road',()=>Math.min(own(['mud','road']),6),6],['Police Station','police',()=>Math.min(cnt('police'),1),1],['Fire and Rescue','rescue',()=>Math.min(cnt('rescue'),1),1]],
charterDone=()=>CHARTER.filter(c=>c[2]()>=c[3]).length,ready=()=>charterDone()==CHARTER.length;
function cityBtn(){const t=cityL();if(!t)return{l:ready()?'Colonise':'Colonise '+charterDone()+'/'+CHARTER.length,hot:ready()};
 const n=CPT[t+1];return{l:'City L'+t,hot:!!(n&&hl()>=n.hall&&afford(n.cost))}}
function hdHTML(){const c=cap(),R=g.rent|0,al=alerts(),tn=ten(),wt=g.wt==null?70:g.wt|0,P=prodN(),cb=cityBtn();
 const rc=r=>`<span class="rc${g.res[r]>=c?' full':''}${r=='food'&&g.res.food<=0&&tn>0?' bad':''}">${GI(r)}<b>${short(g.res[r])}</b></span>`;
 let h=`<div class="hx"><div class="rcs">${RS.map(rc).join('')}</div><span class="rc pc">${GI('people')}<b>${g.pop|0}/${housing()}</b></span><button class="hb${al.length?' al':''}" data-a="dd" aria-label="City details">L${hl()}<i class="ch">${ddOpen?'▴':'▾'}</i></button></div>`;
 if(ddOpen){h+=`<div class="dd"><div class="ddh">${GI('hall')}<span>${ERA[hl()-1]} · Hall L${hl()}</span><span class="rk">${GI('medal')} ${TTL[hl()-1]||'Great Mayor'}</span></div>
<div class="ddg"><div>${GI('water')}<span>Water</span><b>${wt}%</b></div><div>${GI('mask')}<span>Crime</span><b>${g.cr|0}%</b></div><div>${GI('people')}<span>Tenants</span><b>${tn}/${beds()}</b></div><div>${GI('gold')}<span>Rent</span><b>+${(tn*RENT()).toFixed(1)}/min</b></div><div>${GI('hammer')}<span>Builders</span><b>${bt()-bz()}/${bt()}</b></div><div>${GI('ware')}<span>Storage</span><b>${c}</b></div></div>`;
  al.forEach(a=>{h+=`<div class="al2">${a}</div>`});
  h+='<div class="dda">';
  if(!ware()&&(R>=1||P))h+=`<button class="p" data-a="collect">Collect ${R>=1?R+' '+GI('gold'):'goods'}</button>`;
  h+=g.ad?`<span class="cost">${GI('ad')} Ad live ${f((g.ad.e-g.t)/1000)} · ${g.ad.n} arrived</span>`:vac()>0?`<button data-a="ad">${GI('ad')} Publish ad · ${adCost()?adCost()+' '+GI('gold'):'Free'}</button>`:`<span class="cost">Fully booked. Build more houses</span>`;
  h+=`<button data-a="city" class="${cb.hot?'p':''}">${GI('hall')} ${cb.l}</button></div>`;
  h+=`<div class="ddb"><button data-a="mute" aria-label="Sound">${GI(mute?'mute':'sound')}</button>${FSOK?`<button data-a="fs" aria-label="Full screen">${GI('full')}</button>`:''}<button data-a="menu">${GI('menu')} Menu</button></div></div>`}
 return h}
function renderHd(){const h=hdHTML();if(hd._m!==h){hd._m=h;hd.innerHTML=h}}
hd.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 if(a=='dd')ddOpen=!ddOpen;
 else if(a=='collect')collectAll();
 else if(a=='ad')pubAd();
 else if(a=='city'){ddOpen=false;openCity()}
 else if(a=='mute'){mute=!mute;SET.mute=mute?1:0;saveSet();AU.setMuted(mute)}
 else if(a=='fs'){const d=document,el=d.documentElement;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else(el.requestFullscreen||el.webkitRequestFullscreen).call(el)}
 else if(a=='menu'){ddOpen=false;gameMenu()}
 draw()};
cv.addEventListener('pointerdown',()=>{if(ddOpen){ddOpen=false;renderHd()}});

/* ================= Colonise + city upgrades ================= */
function doPlan(t,cost){const b0=Object.assign({},g.res),pv={m:JSON.stringify(g.m),city:g.city?{l:g.city.l}:null};if(cost)pay(cost);
 const r=CP.arrange(g.m,t,B);g.res.wood=Math.min(cap(),g.res.wood+r.wood);g.res.stone=Math.min(cap(),g.res.stone+r.refund);hideDecor(r.rect);
 g.city={l:t};if(g.ch&&g.m[g.ch.i]!==0){const fr=[];g.m.forEach((o,i)=>o===0&&fr.push(i));if(fr.length)g.ch.i=fr[Math.random()*fr.length|0]}
 const d={};RS.forEach(k=>d[k]=g.res[k]-b0[k]);pv.d=d;g.pv=pv;info=null;sel=null;shop=false;mv=null;mvRing.visible=false;clearBot();return r}
window.doColonise=function(){const t=cityL();if(!t&&!ready()){toast('Finish the city charter first');return}const r=doPlan(t||1);snd(660,.4);toast('Your city is planned! +'+r.wood+' wood from cleared land');draw();openCity()};
window.upgradeCity=function(){const t=cityL(),n=CPT[t+1];if(!n)return;if(hl()<n.hall){toast('Needs Town Hall level '+n.hall);return}if(!afford(n.cost)){toast('Not enough resources');snd(180);return}
 doPlan(t+1,n.cost);snd(700,.4);toast('City upgraded to '+n.n+'!');draw();openCity()};
window.undoPlan=function(){const p=g.pv;if(!p)return;g.m=JSON.parse(p.m);g.city=p.city;RS.forEach(r=>g.res[r]=Math.max(0,Math.min(cap(),g.res[r]-p.d[r])));g.pv=null;info=null;mv=null;sel=null;clearBot();toast('Previous layout restored');draw();openCity()};
window.openCity=function(){ddOpen=false;const t=cityL();let h;
 if(!t){const done=charterDone(),ok=done==CHARTER.length,n=g.m.filter(o=>live(o)&&o.k!='hall'&&!o.p&&o.k!='mud'&&o.k!='road').length;
  h=`<h2>${GI('hall')} Colonise</h2><div class="sub2">Turn your camp into a planned, beautiful city.</div><h3>City charter · ${done}/${CHARTER.length}</h3>`+
  CHARTER.map(c=>{const hv=c[2](),k=hv>=c[3];return`<div class="cl${k?' ok':''}">${GI(c[1])}<span>${c[0]}</span><b>${k?'Done':hv+'/'+c[3]}</b></div>`}).join('')+
  (ok?`<p>Colonise arranges all <b>${n}</b> of your buildings into a planned grid: a main avenue from the gate, cross streets, free street lights, and every building facing the road. Trees in the area are cleared for wood. Nothing is lost, it costs nothing, and you can undo it.</p><div class="mact"><button class="p" onclick="doColonise()">Colonise my city</button></div>`:`<p class="note2">Build everything on the list to unlock Colonise. Dirt Roads are free in the Civic tab.</p>`)}
 else{const T=CPT[t],P=CP.plan(t),used=P.plots.filter(i=>live(g.m[i])).length,nx=CPT[t+1],lights=g.m.filter(o=>live(o)&&(o.k=='lamp'||o.k=='beacon')).length;
  h=`<h2>${GI('hall')} ${T.n}</h2><div class="sub2">City level ${t} of 3 · Rent +${t*10}% · calmer streets</div>
<div class="kv"><b>Streets</b><span>${P.road.length} tiles${T.pave?' (paved)':''}</span><b>Plots used</b><span>${used}/${P.plots.length}</span><b>Street lights</b><span>${lights}</span></div>`;
  if(nx){const lock=hl()<nx.hall;h+=`<h3>Upgrade to ${nx.n}</h3><p class="note2">${nx.perk}</p><div class="cost" style="margin:6px 0">${chips(nx.cost)} · Town Hall L${nx.hall}${lock?' <span class="no">locked</span>':''}</div><div class="mact"><button class="p" onclick="upgradeCity()">Upgrade city</button></div>`}
  else h+='<p>Your city is fully upgraded. Well done, Mayor!</p>';
  h+=`<div class="mact"><button onclick="doColonise()">Re-arrange city (free)</button>${g.pv?'<button onclick="undoPlan()">Undo last change</button>':''}</div><p class="note2">Tip: tap any building and press Move to fine-tune its place.</p>`}
 modal(h)};

/* ================= draw hook ================= */
const _d=draw;draw=function(){_d();
 if(mv&&g.m[mv.i]!==mv.o){mv=null;mvRing.visible=false;clearBot()}
 if(mv){const b=B[mv.o.k],h=`<div id="info"><h3>${b.e} Moving ${b.n}</h3><div>Tap an empty tile to put it there. Moving is free.</div><div class="row"><button onclick="cancelMove()">Cancel</button></div></div>`,e=$('bot');
  if(e._mv!==h){e._mv=h;e.innerHTML=h}const[x,z]=wp(mv.i);mvRing.position.set(x,.08,z);mvRing.visible=true}
 renderHd();
 const qb=$('qb');if(qb){let c=$('qc');if(!c){c=document.createElement('button');c.id='qc';c.onclick=openCity;const ic=document.createElement('span');ic.innerHTML=GI('hall');ic.style.display='contents';c._sp=document.createElement('span');const bd=document.createElement('i');bd.className='bd';c.appendChild(ic);c.appendChild(c._sp);c.appendChild(bd);qb.insertBefore(c,$('wxc'))}
  const cb=cityBtn(),sp=c._sp;if(sp.textContent!==cb.l)sp.textContent=cb.l;c.classList.toggle('ready',!!cb.hot)}};
const _s=step;step=function(s){_s(s);const L=cityL();if(L&&g.cr!=null)g.cr=Math.max(0,g.cr-L*.12*s/60)};
})();
