/* Tasks + Rewards buttons with popups (replaces the top goal bar) */
(function(){
GII.sun='<circle cx="12" cy="12" r="5" fill="#f2b84b"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="#f2b84b" stroke-width="2" stroke-linecap="round"/>';
GII.cloud='<path d="M7 18a4.5 4.5 0 01-.5-9 6 6 0 0111.4 1.6A3.7 3.7 0 0117.5 18z" fill="#c7d3e0"/>';
GII.rain='<path d="M7 14a4.5 4.5 0 01-.5-9 6 6 0 0111.4 1.6A3.7 3.7 0 0117.5 14z" fill="#9fb2c6"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3" stroke="#4aa8e8" stroke-width="2" stroke-linecap="round"/>';
const q=()=>Q[g.q],prod=()=>g.m.reduce((n,o)=>n+(o&&o!==1&&!o.d&&B[o.k].pr&&o.s>=1?1:0),0),cc=c=>chips(c).replace(/class="no"/g,'');
window.collectAll=()=>{getRent();g.m.forEach((o,i)=>{if(o&&o!==1&&!o.d&&B[o.k].pr&&o.s>=1)collect(i)});draw()};
window.openTasks=()=>{const cur=g.q,t=Q.length;let h=`<h2 style="margin:0 0 8px">${GI('list')} Tasks</h2>`;
if(!q())h+='<p>All goals complete. Keep growing your city!</p>';else{h+=`<div class="tk on">${GI('target')} <b>${q()[0]}</b><div class="cost" style="width:100%">Reward: ${cc(q()[2])}</div>${q()[1]()?'<div class="cost" style="width:100%">Done! Open Rewards to claim it.</div>':''}</div>`;
for(let i=cur+1;i<Math.min(t,cur+4);i++)h+=`<div class="tk">${GI('lock')} ${Q[i][0]}</div>`}
modal(h+`<div class="cost" style="margin-top:8px">Goal ${Math.min(cur+1,t)} of ${t}</div>`)};
window.openRewards=()=>{const c=q()&&q()[1](),r=g.rent|0,p=prod();let h=`<h2 style="margin:0 0 8px">${GI('star')} Rewards</h2>`;
if(c)h+=`<div class="tk on">${GI('trophy')} <b>${q()[0]}</b><div class="cost" style="width:100%">${cc(q()[2])}</div><button class="p" onclick="claim();openRewards()">Claim goal reward</button></div>`;
if(r>=1)h+=`<div class="tk">${GI('gold')} Rent ready: <b>${r}</b> <button class="p" onclick="getRent();openRewards()">Collect</button></div>`;
if(p)h+=`<div class="tk">${GI('hammer')} ${p} building${p>1?'s':''} ready <button class="p" onclick="collectAll();openRewards()">Collect all</button></div>`;
if(!c&&r<1&&!p)h+='<p class="cost">Nothing to collect yet. Finished goals, rent and production show up here.</p>';modal(h)};
const _d=draw;draw=function(){_d();let b=$('qb');if(!b){b=document.createElement('div');b.id='qb';b.innerHTML=`<button id="qt" onclick="openTasks()">${GI('list')}<span>Tasks</span></button><button id="qr" onclick="openRewards()">${GI('star')}<span>Rewards</span><i class="bd"></i></button><div id="wxc"></div>`;document.body.appendChild(b)}
$('qr').classList.toggle('has',!!((q()&&q()[1]())||(g.rent|0)>=1||prod()>0));const w=window.WX?(WX.r>.3?'rain':WX.o>.4?'cloud':'sun'):'sun',e=$('wxc');if(e._k!==w){e._k=w;e.innerHTML=GI(w)}};
})();

/* merged header, warehouse auto-store, light items */
(function(){const TT=['Survivor','Village Head','Village Head','Councillor','Councillor','Mayor','Mayor','Mayor','Mayor','Great Mayor'],ware=()=>cnt('ware')>0;
Object.assign(B,{lamp:{n:'Street Lamp',e:'💡',u:1,c:{wood:12},t:1,el:1},beacon:{n:'Beacon Light',e:'🏮',u:2,c:{wood:40,stone:20},t:1,el:1}});
Object.assign(DS,{lamp:'Warm light at night. Less crime',beacon:'Big light. Much less crime'});
CATS.find(c=>c[0]=='civic')[3][0][1].splice(1,0,'lamp','beacon');
const _b=bld;bld=function(o,nb){if(o.k!='lamp'&&o.k!='beacon')return _b(o,nb);const big=o.k=='beacon',h=big?1.1:.62,t=new THREE.Group(),cx=t.userData.ctx={fl:[],lt:[]};
t.add(bx(.07,h,.07,0x3a2f25,h/2),bx(.22,.05,.22,0x3a2f25,.03));if(big)t.add(bx(.3,.06,.3,0x555555,h));
const f=new THREE.Mesh(new THREE.SphereGeometry(big?.1:.065,8,6),flM);f.position.y=h+.08;f.userData.gs=big?2.2:1;t.add(f,cn(.13,.1,0x3a2f25,h+.2,4));cx.fl.push(f);return t};
window.HX=function(){const tn=ten(),bd=beds(),wt=g.wt==null?70:g.wt|0,R=g.rent|0,hg=g.res.food<=0&&tn>0;
return `<span class="st">🎖️ ${TT[hl()-1]}</span><span class="st">💧 ${wt}%</span><span class="st">🦹 ${g.cr|0}%</span><span class="st">🧑 ${tn}/${bd} · +${(tn*RENT()).toFixed(1)} 🪙/min</span>`+(hg?'<b class="no">No food!</b>':'')+
(g.ad?`<span class="st">📢 ${f((g.ad.e-g.t)/1000)} · ${g.ad.n}</span>`:vac()>0?`<button onclick="pubAd()">📢 ${adCost()?adCost()+' 🪙':'Free'}</button>`:'')+(!ware()&&R>=1?`<button class="p" onclick="getRent()">Collect ${R} 🪙</button>`:'')};
const _s=step;step=function(s){_s(s);if(ware()){const a=Math.min(g.rent|0,cap()-(g.res.gold|0));if(a>=1){g.res.gold+=a;g.rent-=a}
g.m.forEach(o=>{if(o&&o!==1&&!o.d&&B[o.k].pr&&o.s>=1){const r=B[o.k].pr[0],a=Math.min(o.s|0,cap()-(g.res[r]|0));if(a>=1){g.res[r]+=a;o.s-=a}}})}
const L=Math.min(10,cnt('lamp')+3*cnt('beacon'));if(L)g.cr=Math.max(0,g.cr-L*.1*s/60)};
const _r=openRewards;openRewards=window.openRewards=function(){if(!ware())return _r();const c=q2();let h=`<h2 style="margin:0 0 8px">${GI('star')} Rewards</h2>`;
if(c)h+=`<div class="tk on">${GI('trophy')} <b>${Q[g.q][0]}</b><button class="p" onclick="claim();openRewards()">Claim goal reward</button></div>`;
modal(h+`<p class="cost">${GI('ware')} Your Warehouse stores rent and production automatically.</p>`)};
function q2(){const q=Q[g.q];return q&&q[1]()}
const _d=draw;draw=function(){_d();const b=$('qr');if(b)b.classList.toggle('has',!!(q2()||(!ware()&&((g.rent|0)>=1||g.m.some(o=>o&&o!==1&&!o.d&&B[o.k].pr&&o.s>=1)))))};
})();
