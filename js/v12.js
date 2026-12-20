/* v12: auto tree regrowth, Tree Nursery, seasons, Mayor's decrees, Trading Post + travelling merchant, achievements, Town hub.
   Loaded after v11.js. All new state lives on g (saved with the game); old saves are upgraded on load. */
(function(){
const live=o=>o&&o!==1,cityRectCache={};
/* ---------- save upgrade ---------- */
g.sp=g.sp||{};g.fx=g.fx||{};g.dc=g.dc||{};g.ach=g.ach||{};
if(g.sn==null)g.sn=g.t+30000;
if(g.nm==null)g.nm=g.t+(300+Math.random()*300)*1000;
g.ss=g.ss|0;g.watered=g.watered|0;g.grown=g.grown|0;g.trades=g.trades|0;g.decrees=g.decrees|0;g.ws=g.ws|0;g.alpha=g.alpha|0;

/* ---------- icons ---------- */
Object.assign(GII,{
 snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" stroke="#cfeaf7" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="12" r="2.2" fill="#fff"/>',
 leaf:'<path d="M5 19C4 9 10 4 20 4c0 10-5 16-15 15z" fill="#e0883a"/><path d="M5 19L15 9" stroke="#8a4a1a" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
 bloom:'<circle cx="12" cy="12" r="3" fill="#ffd34d"/><circle cx="12" cy="6" r="3" fill="#ff9fc0"/><circle cx="17.5" cy="10" r="3" fill="#ff9fc0"/><circle cx="15.5" cy="16.5" r="3" fill="#ff9fc0"/><circle cx="8.5" cy="16.5" r="3" fill="#ff9fc0"/><circle cx="6.5" cy="10" r="3" fill="#ff9fc0"/>',
 cart:'<rect x="3" y="8" width="14" height="8" rx="1.5" fill="#b9793a"/><path d="M3 8l2-4h10l2 4z" fill="#e8dcc0"/><circle cx="7" cy="19" r="2.2" fill="#555"/><circle cx="15" cy="19" r="2.2" fill="#555"/><path d="M17 11h4" stroke="#8a5a2b" stroke-width="2" stroke-linecap="round"/>',
 scroll:'<path d="M6 4h11a2 2 0 012 2v12a2 2 0 01-2 2H8a2 2 0 01-2-2z" fill="#f4e8d0"/><path d="M9 8h7M9 11h7M9 14h4" stroke="#8a5a2b" stroke-width="1.5" stroke-linecap="round"/><circle cx="6" cy="6" r="2" fill="#d9453a"/>',
 nursery:'<rect x="3" y="15" width="18" height="6" rx="1.5" fill="#8a5a2b"/><path d="M12 15V9" stroke="#3f7a2f" stroke-width="2" stroke-linecap="round"/><path d="M12 11c-4 0-6-2-6-5 4 0 6 2 6 5zM12 9c0-3 2-5 6-5 0 3-2 5-6 5z" fill="#5aa84a"/>'});

/* ---------- Tree Nursery building ---------- */
Object.assign(B,{nursery:{n:'Tree Nursery',e:'🌱',u:2,c:{wood:60,stone:10},t:40,pr:['wood',3]}});
K.nursery=[0x7fae52,0x3f7a2f,.4,'p'];
DS.nursery='Grows saplings faster · makes a little wood';
CATS.find(c=>c[0]=='build')[3][1][1].push('nursery');
const _ex=extras;extras=function(t,k,w,h,l){_ex(t,k,w,h,l);
 if(k=='nursery')[[-.26,.3],[0,.34],[.26,.3]].forEach(([x,z],j)=>{const c=cn(.09,.2+j%2*.06,0x4f9a3f,h+.1,6);c.position.x=x;c.position.z=z;t.add(c)})};
const nurL=()=>g.m.reduce((n,o)=>n+(live(o)&&!o.d&&o.k=='nursery'?o.l:0),0);

/* ---------- seasons ---------- */
const SLEN=1200000,
SEA=[{n:'Spring',ic:'bloom',gr:1.4,pr:{food:1.15},tint:[0x5aa046,0x529840],tip:'Trees grow 40% faster. Foragers and farms make 15% more.'},
{n:'Summer',ic:'sun',gr:1,pr:{food:1.25,gold:1.1},tint:[0x4a7d3f,0x447838],tip:'Long sunny days: farms +25%, gold buildings +10%.'},
{n:'Autumn',ic:'leaf',gr:.9,pr:{food:1.4,wood:1.1},tint:[0x8a7f3a,0x7d7335],tip:'Harvest time: food buildings +40%, wood buildings +10%.'},
{n:'Winter',ic:'snow',gr:.5,pr:{},cold:.25,tint:[0xdfe7ea,0xd0dbe0],tip:'Trees grow at half speed and your people eat 25% more.'}],
sI=()=>(g.t/SLEN|0)%4,sLeft=()=>SLEN-g.t%SLEN;
const merch=()=>(g.mc||0)>g.t,feast=()=>(g.fx.feast||0)>g.t,rainOn=()=>(window.WX&&WX.r>.5)||(g.fx.rain||0)>g.t;
const GM=[M[0x4a7d3f],M[0x447838]],tmpC=new THREE.Color();
function tint(now){const t=SEA[sI()].tint;GM.forEach((m,j)=>{if(!m)return;if(now)m.color.setHex(t[j]);else m.color.lerp(tmpC.setHex(t[j]),.25)})}
const cityRect=l=>cityRectCache[l]||(cityRectCache[l]=CP.plan(l).rect);

/* ---------- simulation step ---------- */
let emWarn=0;
const _s=step;step=function(s){_s(s);
 const si=sI(),se=SEA[si];g.ss|=1<<si;
 /* seasonal and feast bonuses on every producer (works with warehouse auto-collect) */
 const fx=feast()?2:1;
 g.m.forEach(o=>{if(!live(o)||o.d)return;const p=B[o.k].pr;if(!p)return;const m=(se.pr[p[0]]||1)*fx;if(m>1){const r=p[1]*mu(o.l),add=r*s/60*(m-1),c=o.s||0;o.s=Math.min(c+add,Math.max(c,r*30))}});
 if(se.cold)g.res.food=Math.max(0,g.res.food-(.8+.4*Math.max(0,g.pop-1))*(cnt('cabin')?1:2)*se.cold*s/60);
 /* forest */
 const lc=cnt('lumber'),nl=nurL(),fr=FG.step(g,s,{rect:g.city&&g.city.l?cityRect(g.city.l):null,rate:se.gr*(rainOn()?1.5:1)*(1+.25*nl),seedMul:1+.3*lc+.6*nl,cap:Math.min(14,4+2*lc+3*nl),target:Math.min(40,10+4*lc+8*nl),lumber:lc,off:!!g.noRg});
 if(s<=20){if(fr.grown&&g.grown<=3)note='🌳 A tree grew back from a sapling!';if(fr.em&&!emWarn){emWarn=1;note='🌱 Wood is nearly gone. New saplings are sprouting: tap them to water!'}if(!fr.em)emWarn=0}
 /* travelling merchant */
 if(g.t>=g.nm){if(cnt('market')>0&&!merch()){g.mc=g.t+180000;if(s<=20)note='🧳 A travelling merchant is in town! Better trade rates for 3 minutes'}g.nm=g.t+(480+Math.random()*360)*1000}
 for(const k in g.fx)if(g.fx[k]<=g.t)delete g.fx[k]};
const _adv=adv;adv=function(dt){window.OFFL=dt>20;try{_adv(dt)}finally{window.OFFL=false}};
FG.prog=i=>FG.progOf(g,i);

/* tap a sapling (with nothing selected) to water it */
const _t=tap;tap=function(i){
 if(g.m[i]===0&&g.sp[i]&&!sel&&!(window.isMoving&&isMoving())&&!(g.ch&&g.ch.i==i)){const[x,z]=wp(i);
  if(FG.water(g,i)){pop('💧 '+Math.round(FG.prog(g,i)*100)+'%',x,z);snd(480,.12);if(navigator.vibrate)navigator.vibrate(8)}else{pop('🌱 '+Math.round(FG.prog(g,i)*100)+'%',x,z);toast('This sapling is already well watered')}
  draw();return}
 _t(i)};

/* ---------- decrees ---------- */
const DC=[
{id:'rain',n:'Rain Ritual',ic:'rain',u:2,cost:{gold:40},cd:600000,d:'Calls rain for 2 minutes. Refills water and trees grow 50% faster.',fn(){g.fx.rain=g.t+120000;if(window.WX){WX.to=1;WX.tr=1;WX.nx=Date.now()+120000}toast('🌧️ Rain begins to fall')}},
{id:'timber',n:'Timber Rush',ic:'wood',u:2,cost:{gold:30},cd:480000,d:'Every sapling in your forest shoots up into a full tree at once.',can:()=>Object.keys(g.sp).length>0,no:'You have no saplings growing right now',fn(){const n=FG.matureAll(g);toast('🌳 '+n+' tree'+(n>1?'s':'')+' grew at once!')}},
{id:'feast',n:'Harvest Feast',ic:'food',u:3,cost:{gold:60,food:30},cd:900000,d:'All production buildings make double for 3 minutes.',fn(){g.fx.feast=g.t+180000;toast('🌾 Feast! Production is doubled for 3 minutes')}}];
function useDecree(id){const d=DC.find(x=>x.id==id);if(!d)return;if(hl()<d.u){toast('Needs Town Hall level '+d.u);return}if((g.dc[id]||0)>g.t){toast('Still recharging');return}
 if(d.can&&!d.can()){toast(d.no);return}if(!afford(d.cost)){toast('Not enough resources');snd(180);return}
 pay(d.cost);g.dc[id]=g.t+d.cd;g.decrees++;d.fn();snd(660,.3);draw();openTown()}
window.useDecree=useDecree;

/* ---------- trading post ---------- */
const VAL={wood:.5,stone:1.2,food:.7},PK={wood:40,stone:20,food:30},ST=()=>SEA[sI()].n=='Winter'?1.2:1,
 pBuy=r=>Math.max(1,Math.ceil(PK[r]*VAL[r]*(merch()?1:1.35)*(r=='stone'?1:ST()))),pSell=r=>Math.floor(PK[r]*VAL[r]*(merch()?1.25:.7));
function trade(r,buy){if(!cnt('market')){toast('Build a Market first');return}
 if(buy){const c=pBuy(r);if(g.res.gold<c){toast('Need '+c+' gold');snd(180);return}if(g.res[r]+PK[r]>cap()){toast('Storage full. Build a Warehouse');snd(180);return}g.res.gold-=c;g.res[r]+=PK[r]}
 else{if(g.res[r]<PK[r]){toast('Need '+PK[r]+' '+r+' to sell');snd(180);return}g.res[r]-=PK[r];g.res.gold=Math.min(cap(),g.res.gold+pSell(r))}
 g.trades++;snd(520,.1);draw();openTown()}
window.tradeRes=trade;

/* ---------- achievements ---------- */
const bldN=()=>g.m.filter(o=>live(o)&&!B[o.k].el).length;
const AC=[
['lj1','Lumberjack','Chop 50 trees',()=>g.chop|0,50,{wood:60}],['lj2','Woodcutter','Chop 250 trees',()=>g.chop|0,250,{gold:60}],
['gt1','Green Thumb','Let 10 trees grow back',()=>g.grown,10,{wood:80}],['gt2','Reforester','Let 50 trees grow back',()=>g.grown,50,{gold:120}],
['wc','Water Carrier','Water 15 saplings',()=>g.watered,15,{food:40}],['fo','Forester','Build a Tree Nursery',()=>cnt('nursery'),1,{gold:40}],
['ww','Wolf Whisperer','Scare off 10 wolves',()=>g.ws,10,{gold:50}],['ah','Alpha Hunter','Defeat an alpha wolf',()=>g.alpha,1,{gold:100}],
['mf','Merchant Friend','Make 5 trades',()=>g.trades,5,{gold:80}],['sw','Season Watcher','See all 4 seasons',()=>[0,1,2,3].filter(i=>g.ss>>i&1).length,4,{gold:120}],
['dc','By Decree','Use 3 decrees',()=>g.decrees,3,{gold:60}],['me','Mayor Elect','Reach Town Hall level 3',hl,3,{gold:100}],
['mb','Master Builder','Have 20 buildings',bldN,20,{gold:150}],['cp','Crowd','Reach population 25',()=>g.pop|0,25,{gold:150}],['cf','City Founder','Colonise your city',()=>(g.city&&g.city.l)|0,1,{gold:200}]];
const acReady=()=>AC.filter(a=>!g.ach[a[0]]&&a[3]()>=a[4]);
function claimAch(id){const a=AC.find(x=>x[0]==id);if(!a||g.ach[id]||a[3]()<a[4])return;g.ach[id]=1;for(const r in a[5])g.res[r]=Math.min(cap(),g.res[r]+a[5][r]);toast('🏅 '+a[1]+' reward collected!');snd(660,.3);draw();openTown()}
window.claimAch=claimAch;

/* ---------- Town hub ---------- */
let tab='town';
const cc=c=>chips(c).replace(/class="no"/g,'');
window.openTown=function(t){if(t)tab=t;modal(hub())};
window.toggleRegrow=function(){g.noRg=!g.noRg;openTown()};
function mmss(ms){const s=Math.max(0,Math.ceil(ms/1000));return(s/60|0)+':'+String(s%60).padStart(2,'0')}
function hub(){const rd=acReady().length,T=[['town','Town'],['dec','Decrees'],['trade','Trade'],['ach','Awards'+(rd?' ('+rd+')':'')]];
 let h=`<h2>${GI('hall')} Town</h2><div class="seg">${T.map(([k,l])=>`<button class="${k==tab?'on':''}" onclick="openTown('${k}')">${l}</button>`).join('')}</div>`;
 if(tab=='town'){const se=SEA[sI()],nx=SEA[(sI()+1)%4],c=FG.counts(g);
  h+=`<div class="tk on sea">${GI(se.ic)}<span><b>${se.n}</b> · ${nx.n} in ${mmss(sLeft())}<br><small class="cost">${se.tip}</small></span></div>`;
  h+=`<h3>Forest</h3><div class="kv"><b>Trees standing</b><span>${c.trees}</span><b>Saplings growing</b><span>${c.saps}</span><b>Trees regrown</b><span>${g.grown}</span><b>Nurseries</b><span>${cnt('nursery')}</span></div>`;
  h+=`<p class="note2">When the forest runs low, saplings sprout on old tree spots outside your planned city. Tap a sapling to water it (twice) and it grows faster. Lumber Camps and Tree Nurseries speed it up, and rain and spring help too.${g.em?' <b class="no">Wood is nearly gone: saplings are growing extra fast.</b>':''}</p>`;
  h+=`<div class="mact"><button class="${g.noRg?'':'p'}" onclick="toggleRegrow()">Auto-regrow: ${g.noRg?'OFF':'ON'}</button></div>`;
  h+=`<h3>Right now</h3><div class="kv"><b>Merchant</b><span>${merch()?'In town for '+mmss((g.mc-g.t)):cnt('market')?'Away':'Build a Market'}</span><b>Harvest Feast</b><span>${feast()?mmss(g.fx.feast-g.t)+' left':'Off'}</span><b>Rain Ritual</b><span>${(g.fx.rain||0)>g.t?mmss(g.fx.rain-g.t)+' left':'Off'}</span></div>`}
 else if(tab=='dec'){h+=`<p class="note2">Mayor's decrees are powerful one-time boosts. They recharge after use.</p>`;
  DC.forEach(d=>{const lk=hl()<d.u,cd=(g.dc[d.id]||0)-g.t;h+=`<div class="tk">${GI(d.ic)}<span style="flex:1;min-width:150px"><b>${d.n}</b><br><small class="cost">${d.d}</small><br>${chips(d.cost)}</span>${lk?`<span class="cost">Hall L${d.u}</span>`:cd>0?`<span class="cost">${mmss(cd)}</span>`:`<button class="p" onclick="useDecree('${d.id}')">Decree</button>`}</div>`})}
 else if(tab=='trade'){if(!cnt('market'))h+=`<p class="note2">Build a Market to open the Trading Post.</p>`;
  else{h+=`<p class="note2">${merch()?'<b>A merchant is in town: great rates!</b> ('+mmss(g.mc-g.t)+' left)':'Trade in packs. A travelling merchant visits now and then with much better rates.'}</p>`;
   ['wood','stone','food'].forEach(r=>{h+=`<div class="tk">${GI(r)}<b>${PK[r]} ${r}</b><span style="flex:1"></span><button onclick="tradeRes('${r}',1)">Buy ${pBuy(r)} ${GI('gold')}</button><button onclick="tradeRes('${r}',0)">Sell +${pSell(r)} ${GI('gold')}</button></div>`})}}
 else{AC.forEach(a=>{const v=Math.min(a[4],a[3]()),done=!!g.ach[a[0]],rdy=!done&&v>=a[4];h+=`<div class="tk${rdy?' on':''}">${GI(done?'trophy':rdy?'star':'lock')}<span style="flex:1;min-width:140px"><b>${a[1]}</b><br><small class="cost">${a[2]} · ${done?'Done':v+'/'+a[4]}</small></span>${done?'':rdy?`<button class="p" onclick="claimAch('${a[0]}')">Claim ${cc(a[5])}</button>`:`<span class="cost">${cc(a[5])}</span>`}</div>`})}
 return h}

/* ---------- draw hook: Town button, season tint, notifications ---------- */
let lastS=-1,seenR={};tint(true);
const _d=draw;draw=function(){_d();
 const qb=$('qb');if(qb){let b=$('qh');if(!b){b=document.createElement('button');b.id='qh';b.onclick=()=>openTown();b._i=document.createElement('span');b._i.style.display='contents';const sp=document.createElement('span');sp.textContent='Town';const bd=document.createElement('i');bd.className='bd';b.append(b._i,sp,bd);qb.insertBefore(b,$('qc')||$('wxc'))}
  const si=sI(),rd=acReady();if(b._k!==si){b._k=si;b._i.innerHTML=GI(SEA[si].ic)}b.classList.toggle('ready',rd.length>0||merch())}
 const si=sI();if(lastS!=si){if(lastS>=0&&!LB.on)toast(SEA[si].n+' has arrived. '+SEA[si].tip);lastS=si}tint();
 acReady().forEach(a=>{if(!seenR[a[0]]){seenR[a[0]]=1;if(!LB.on)setTimeout(()=>toast('🏅 Achievement ready: '+a[1]+' (Town, Awards)'),600)}})};
})();
