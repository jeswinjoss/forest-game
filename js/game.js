if(typeof THREE=='undefined'||!THREE.OrbitControls)throw new Error('three.js failed to load. Check your internet connection, or open the link in a normal browser.');
const N=16,RS=['wood','stone','food','gold'],RI={wood:'🪵',stone:'🪨',food:'🌾',gold:'🪙'},$=id=>document.getElementById(id);
const B={hall:{n:'Town Hall',e:'🏛️'},
tent:{n:'Tent',e:'⛺',u:1,c:{wood:12},t:3,h:2},
lumber:{n:'Lumber Camp',e:'🪓',u:1,c:{wood:20},t:8,pr:['wood',8]},
forage:{n:'Forager',e:'🍄',u:1,c:{wood:15},t:8,pr:['food',8]},
cabin:{n:'Cabin',e:'🛖',u:1,c:{wood:40},t:20,h:5},
quarry:{n:'Quarry',e:'⛏️',u:2,c:{wood:50},t:30,pr:['stone',6]},
farm:{n:'Farm',e:'🌾',u:2,c:{wood:70,stone:10},t:45,pr:['food',18]},
tower:{n:'Watchtower',e:'🗼',u:3,c:{wood:90,stone:60,gold:10},t:90,r:3},
ware:{n:'Warehouse',e:'🏚️',u:2,c:{wood:80,stone:30},t:60,w:300},
house:{n:'House',e:'🏠',u:3,c:{wood:100,stone:50},t:120,h:8},
market:{n:'Market',e:'🏪',u:3,c:{wood:120,stone:60,gold:20},t:180,pr:['gold',6]},
apt:{n:'Apartments',e:'🏢',u:5,c:{wood:300,stone:200,gold:80},t:600,h:25},
bank:{n:'Bank',e:'🏦',u:5,c:{wood:400,stone:300,gold:150},t:900,pr:['gold',22]},
fence:{n:'Wooden Fence',e:'🪵',u:1,c:{wood:4},t:1,el:1},
slope:{n:'Stone Slope',e:'🧱',u:2,c:{stone:10},t:1,el:1}};
const CATS=[['build','🏠','Buildings',[['Housing',['tent','cabin','house','apt']],['Production',['lumber','forage','quarry','farm']],['Storage & Trade',['ware','market','bank']]],[]],
['sec','🧱','Security',[['Fencing',['fence','slope']]],[['🚪','Gate'],['🏰','Stone Wall']]],
['def','🛡️','Defence',[['Towers',['tower']]],[['🏹','Archer Tower'],['🪤','Wolf Trap']]]],
DS={tent:'Shelter · +2 beds',lumber:'Makes logs',forage:'Makes food',cabin:'+5 beds',quarry:'Makes stone',farm:'Lots of food',ware:'+300 storage',house:'+8 beds',market:'Makes gold',apt:'+25 beds',bank:'Big gold income',fence:'Links up. Place many',slope:'Stone wall. Links up',tower:'Scares wolves away'};
const HT=[20,150,900,5400,21600,64800],HP=[4,10,25,60,130,260],ERA=['Camp','Hamlet','Village','Town','Large Town','City','Metropolis'];
const Q=[['Tap 5 trees to collect logs',()=>(g.chop|0)>=5,{wood:15}],['Build a Tent so the boy can shelter',()=>cnt('tent')>=1,{wood:20,food:10}],['Publish your first ad to find tenants',()=>(g.ads|0)>=1,{wood:25}],['Welcome 2 tenants (population 3)',()=>g.pop>=3,{gold:20}],['Build a Lumber Camp',()=>cnt('lumber')>=1,{wood:40}],['Build 2 Tents',()=>cnt('tent')>=2,{wood:40}],['Reach 5 population',()=>g.pop>=5,{food:30}],['Upgrade the Town Hall to level 2',()=>hl()>=2,{wood:100}],['Build a Farm',()=>cnt('farm')>=1,{stone:40}],['Build a Market',()=>cnt('market')>=1,{gold:30}],['Reach 25 population',()=>g.pop>=25,{gold:60}],['Build a Watchtower (wolves prowl at night)',()=>cnt('tower')>=1,{stone:50}],['Town Hall level 4: a real town',()=>hl()>=4,{gold:150}],['Reach 100 population',()=>g.pop>=100,{gold:300}],['Town Hall level 6: a city!',()=>hl()>=6,{gold:1000}],['Reach 250 population',()=>g.pop>=250,{gold:2000}],['Town Hall level 7: a Metropolis!',()=>hl()>=7,{gold:5000}]];
let shop=false,tab='build',g,sel=null,info=null,last=Date.now(),rm=0,tt,mute=0,ac,lh=1;
function rnd(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function fresh(){const r=rnd(7),m=[];for(let i=0;i<N*N;i++){const x=i%N,y=i/N|0;m.push(Math.max(Math.abs(x-8),Math.abs(y-8))<=2?0:(r()<.62?1:0))}
m[8*N+8]={k:'hall',l:1,d:0,u:0};return{t:0,real:Date.now(),res:{wood:10,stone:0,food:25,gold:0},pop:1,m,q:0,v:3,chop:0,rent:0,ads:0,ad:null,ch:null,nc:90000}}
let hasSave=false;try{const s=localStorage.getItem('forestRealm1');if(s){g=JSON.parse(s);hasSave=true}}catch(e){}
if(!g||!g.m)g=fresh();
if(!g.v){g.v=2;g.q=(g.q|0)+2;g.chop=g.chop|0}
if(g.v<3){if(g.q>=2)g.q+=2;g.v=3;g.rent=g.rent||0;g.ads=g.ads|0;g.ad=null}
const hl=()=>g.m.find(o=>o&&o.k=='hall').l,cnt=k=>g.m.filter(o=>o&&o.k==k&&!o.d).length;
const bz=()=>g.m.filter(o=>o&&o.k&&(o.d||o.u)&&!B[o.k].el).length,bt=()=>1+(hl()>=3)+(hl()>=5),wp=i=>[i%N-7.5,(i/N|0)-7.5];
function cst(k,l){const o={};if(k=='hall'){o.wood=Math.round(100*Math.pow(2.3,l-1));if(l>1)o.stone=Math.round(50*Math.pow(2.3,l-2));if(l>2)o.gold=Math.round(30*Math.pow(2.3,l-3));return o}
const m=l?Math.pow(1.8,l):1;for(const r in B[k].c)o[r]=Math.round(B[k].c[r]*m);return o}
const tm=(k,l)=>k=='hall'?HT[l-1]:(l?B[k].t*Math.pow(2.2,l):B[k].t),mu=l=>1+.7*(l-1);
function cap(){let c=250*Math.pow(2,hl()-1);g.m.forEach(o=>{if(o&&o.k=='ware'&&!o.d)c+=B.ware.w*o.l});return c}
function housing(){let h=0;g.m.forEach(o=>{if(!o||o.d||o===1)return;if(o.k=='hall')h+=o.l;else if(B[o.k].h)h+=B[o.k].h*mu(o.l)|0});return h}
const RENT=()=>1+.2*hl(),ADT=120000,AGAP=9000;let note='';
const beds=()=>Math.max(0,housing()-1),ten=()=>Math.max(0,(g.pop|0)-1),vac=()=>Math.max(0,housing()-(g.pop|0)),adCost=()=>g.ads?2+vac():0;
function step(s){g.t+=s*1000;
g.m.forEach(o=>{if(!o||o===1)return;if(o.d&&g.t>=o.d){o.d=0;if(!B[o.k].el)note='🔨 '+B[o.k].n+' is ready!'}if(o.u&&g.t>=o.u){o.l++;o.u=0;note='⬆️ '+B[o.k].n+' upgraded to level '+o.l+'!'}});
g.m.forEach(o=>{if(!o||o===1||o.d)return;const p=B[o.k].pr;if(p){const r=p[1]*mu(o.l);o.s=Math.min((o.s||0)+r*s/60,r*30)}});
{const tn=Math.max(0,g.pop-1),mx=Math.max(20,tn*RENT()*180);if(g.rent<mx)g.rent=Math.min(mx,g.rent+tn*RENT()*s/60)}g.res.food-=(.8+.4*Math.max(0,g.pop-1))*(cnt('tent')?1:2)*s/60;const c=cap();for(const r of RS)g.res[r]=Math.min(c,g.res[r]);
if(g.res.food<=0){g.res.food=0;g.hung=(g.hung|0)+s;while(g.hung>=90&&g.pop>=2){g.pop=(g.pop|0)-1;g.hung-=45;note='😞 A tenant left because there is no food'}}else g.hung=0;{const h=housing();if(g.pop>h)g.pop=h}
if(g.ad){const a=g.ad;let v=housing()-(g.pop|0);while(v>=1&&g.t>=a.nx&&a.nx<a.e){g.pop=(g.pop|0)+1;a.n++;v--;a.nx+=AGAP;note='🧑 A tenant moved in!'}
if(v<1||g.t>=a.e){note=a.n?'📢 Ad finished: '+a.n+' new tenant'+(a.n>1?'s':'')+' moved in':'📢 Ad ended, no takers this time';g.ad=null}}
if(g.ch&&g.t>g.ch.e)g.ch=null;
if(!g.ch&&g.t>=g.nc){const fr=[];g.m.forEach((o,i)=>o===0&&fr.push(i));if(fr.length)g.ch={i:fr[Math.random()*fr.length|0],e:g.t+300000};g.nc=g.t+(150+Math.random()*150)*1000}}
function adv(dt){while(dt>0){const s=Math.min(dt,60);step(s);dt-=s}}
const afford=c=>RS.every(r=>(c[r]||0)<=g.res[r]),pay=c=>{for(const r in c)g.res[r]-=c[r]};
const chips=c=>Object.keys(c).filter(r=>c[r]).map(r=>`<span class="${c[r]>g.res[r]?'no':''}">${RI[r]}${c[r]}</span>`).join(' ');
function f(s){s=Math.ceil(s);if(s<60)return s+'s';if(s<3600)return(s/60|0)+'m '+s%60+'s';if(s<86400)return(s/3600|0)+'h '+(s%3600/60|0)+'m';return(s/86400|0)+'d '+(s%86400/3600|0)+'h'}
function toast(t){const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(tt);tt=setTimeout(()=>e.style.display='none',2800)}
function snd(fr,d=.12,ty='sine'){if(mute)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),v=ac.createGain();o.type=ty;o.frequency.value=fr;v.gain.value=.06;o.connect(v);v.connect(ac.destination);o.start();v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.stop(ac.currentTime+d)}catch(e){}}
function pop(t,x,z){const v=new THREE.Vector3(x,1,z).project(cam),e=document.createElement('div');e.className='pp';e.textContent=t;e.style.left=(v.x+1)/2*W.clientWidth+'px';e.style.top=(1-v.y)/2*W.clientHeight+'px';W.appendChild(e);setTimeout(()=>e.remove(),1200)}
function place(i){const b=B[sel];if(hl()<b.u)return;if(sel!='tent'&&!cnt('tent')){toast('Build a tent first. Shelter keeps the boy alive');sel=null;draw();return}if(!b.el&&bz()>=bt()){toast('All builders are busy');return}const c=cst(sel,0);if(!afford(c)){toast('Not enough resources');snd(180);return}
pay(c);g.m[i]={k:sel,l:1,d:b.el?0:g.t+tm(sel,0)*1000,u:0,s:0};snd(330);const[x,z]=wp(i);pop('🔨',x,z)}
function pubAd(){if(g.ad){toast('An ad is already running');return}if(vac()<1){toast('No free beds. Build or upgrade tents');return}if(g.res.food<10){toast('Stock some food first. Tenants leave when hungry');snd(180);return}const c=adCost();if(g.res.gold<c){toast('Need '+c+' 🪙 to publish the ad');snd(180);return}g.res.gold-=c;g.ads=(g.ads|0)+1;g.ad={e:g.t+ADT,nx:g.t+4000,n:0};snd(520,.2);toast('📢 Ad published online! Tenants will start arriving');draw()}
function getRent(){const a=Math.min(g.rent|0,cap()-g.res.gold|0);if(a<1){toast(g.rent>=1?'Storage full. Build a Warehouse':'No rent to collect yet');return}g.res.gold+=a;g.rent-=a;snd(520,.1);toast('Collected '+a+' 🪙 rent');draw()}
function collect(i){const o=g.m[i],p=B[o.k].pr,a=Math.min(o.s|0,cap()-g.res[p[0]]|0);if(a<1){toast('Storage full. Build a Warehouse or upgrade the Hall');return}
g.res[p[0]]+=a;o.s-=a;const[x,z]=wp(i);pop('+'+a+' '+RI[p[0]],x,z);snd(520,.1)}
function tap(i){const o=g.m[i];
if(g.ch&&g.ch.i==i){const gd=15+10*hl(),w=20*hl();g.res.gold=Math.min(cap(),g.res.gold+gd);g.res.wood=Math.min(cap(),g.res.wood+w);g.ch=null;const[x,z]=wp(i);pop('+'+gd+'🪙 +'+w+'🪵',x,z);snd(700,.3)}
else if(o===0){if(!sel){toast('Tap the ＋ button to pick something to build');return}place(i)}
else if(o===1){if(typeof chopFx=='function')chopFx(i);g.chop=(g.chop|0)+1;g.res.wood=Math.min(cap(),g.res.wood+3);g.m[i]=0;const[x,z]=wp(i);pop('+3 🪵',x,z);snd(260,.08,'triangle')}
else if(!o.d&&o.s>=1){collect(i);info=i}
else{info=i;sel=null}
draw()}
function upg(i){const o=g.m[i],ok=o.k=='hall'?(o.l<7&&g.pop>=HP[o.l-1]):(o.l<=hl()&&o.l<8);if(!ok||o.d||o.u)return;if(bz()>=bt()){toast('All builders are busy');return}
const c=cst(o.k,o.l);if(!afford(c)){toast('Not enough resources');return}pay(c);o.u=g.t+tm(o.k,o.l)*1000;snd(330);draw()}
function rush(i){const o=g.m[i],e=o.d||o.u,gc=Math.ceil((e-g.t)/60000);if(g.res.gold<gc){toast('Need '+gc+' gold');return}g.res.gold-=gc;if(o.d)o.d=g.t;else o.u=g.t;step(0);draw()}
function del(i){if(rm!=i){rm=i;toast('Tap Remove again to confirm');return}g.m[i]=0;info=null;rm=0;draw()}
function claim(){const q=Q[g.q];if(!q||!q[0]||!q[1]())return;for(const r in q[2])g.res[r]=Math.min(cap(),g.res[r]+q[2][r]);g.q++;toast('Goal complete! Reward collected');snd(660,.3);draw()}
const setH=(id,h)=>{const e=$(id);if(e._h!==h){e._h=h;e.innerHTML=h}};
const FSOK=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
function draw(){const c=cap(),q=Q[g.q];
setH('hud',`<div id="era"><span>🏕️ ${ERA[hl()-1]} · Hall L${hl()}${cnt('tent')?'':' · 🥶 No shelter'}</span><span>👥 ${g.pop|0}/${housing()} · 🔨 ${bt()-bz()}/${bt()} <button id="mt">${mute?'🔇':'🔊'}</button>${FSOK?' <button id="fs">⛶</button>':''}</span></div>`+RS.map(r=>`<div class="r${g.res[r]>=c?' full':''}">${RI[r]} ${g.res[r]|0}<small>/${c}</small></div>`).join(''));
setH('quest',q?`<span>🎯 ${q[0]}</span>`+(q[1]()?`<button class="p" onclick="claim()">Claim ${chips(q[2]).replace(/class="no"/g,'')}</button>`:''):'<span>🏆 All goals complete. Keep growing!</span>');
if(note){toast(note);note='';}
{const bd=beds(),tn=ten(),R=g.rent|0,hg=g.res.food<=0&&tn>0;setH('tn',!cnt('tent')?'':`<span>🧑‍🤝‍🧑 Tenants ${tn}/${bd} beds · rent +${(tn*RENT()).toFixed(1)}🪙/min${hg?' · <b class="no">🍽️ No food! Tenants will leave</b>':g.res.food<10&&tn>0?' · <b class="no">🍽️ Food low</b>':''}</span>`+(R>=1?`<button class="p" onclick="getRent()">Collect ${R} 🪙</button>`:'')+(g.ad?`<span class="cost">📢 Ad live ${f((g.ad.e-g.t)/1000)} · ${g.ad.n} arrived</span>`:vac()>0?`<button onclick="pubAd()">📢 Publish ad · ${adCost()?adCost()+' 🪙':'free'}</button>`:'<span class="cost">Fully booked. Build more tents</span>'))}
const fb=$('fab');fb.textContent=shop?'✕':'＋';fb.className=!shop&&!sel&&!cnt('tent')&&g.res.wood>=12?'pulse':'';
shopDraw();
const o=info!=null&&g.m[info];if(o&&o!==1)bottomInfo();else{info=null;bottomPal()}sync3d()}
function bottomPal(){setH('bot',sel?`<div>Placing <b>${B[sel].n}</b> · ${B[sel].el?'tap tiles to place pieces':'tap the grass'} · <a href="#" style="color:var(--ac)" onclick="sel=null;draw();return false">${B[sel].el?'done':'cancel'}</a></div>`:'')}
function card(k){const b=B[k],nt=k!='tent'&&!cnt('tent'),lk=hl()<b.u||nt;return`<button class="cd ${lk?'l':''} ${sel==k?'on':''}" data-k="${k}"><div class="e">${b.e}</div><b>${b.n}</b><div class="ds">${DS[k]||''}</div><div class="cost">${lk?(nt?'🔒 Build a tent first':'🔒 Hall L'+b.u):chips(cst(k,0))}</div></button>`}
function shopDraw(){const s=$('shop');s.className=shop?'on':'';if(!shop){setH('sp','');return}const C=CATS.find(x=>x[0]==tab)||CATS[0];
setH('sp',`<div class="tabs">${CATS.map(x=>`<button class="tab ${x[0]==tab?'on':''}" data-tab="${x[0]}">${x[1]} ${x[2]}</button>`).join('')}</div><div class="sc">`+
C[3].map(([h,ks])=>`<div class="sub">${h}</div><div class="grid">${ks.map(card).join('')}</div>`).join('')+
(C[4].length?`<div class="sub">Coming soon</div><div class="grid">${C[4].map(([e,n])=>`<div class="cd soon"><div class="e">${e}</div><b>${n}</b><div class="cost">Coming soon</div></div>`).join('')}</div>`:'')+'</div>')}
function bottomInfo(){const o=g.m[info],b=B[o.k],l=o.l;let d='';
if(o.k=='hall')d=`Housing +${l} · levelling up unlocks new buildings`;else if(b.pr)d=`Makes ${RI[b.pr[0]]} ${(b.pr[1]*mu(l)).toFixed(1)}/min · stock ${o.s|0}`;else if(b.h)d=`Housing +${b.h*mu(l)|0}`+(l<=hl()&&l<8?` → +${b.h*mu(l+1)|0} at L${l+1}`:'');else if(b.r)d=`Scares wolves within ${(b.r+(l-1)*.5).toFixed(1)} tiles`;else if(b.el)d='Security piece · links up with neighbouring pieces';else d=`Storage +${b.w*l}`;
const busy=o.d||o.u,mx=o.k=='hall'?l>=7:(l>hl()||l>=8),pr=o.k=='hall'&&g.pop<HP[l-1];let a='';
if(busy){const gc=Math.ceil((busy-g.t)/60000);a=`<div>${o.d?'Under construction':'Upgrading'}: ${f((busy-g.t)/1000)}</div><div class="row"><button class="p" onclick="rush(${info})">Rush ${gc} 🪙</button></div>`}
else if(b.el)a='<div class="cost">Element piece · no upgrades</div>';
else if(mx)a=`<div class="cost">${o.k=='hall'?'Max level':'Upgrade the Town Hall to go further'}</div>`;
else a=`<div class="cost">Upgrade to L${l+1}: ${chips(cst(o.k,l))} · ${f(tm(o.k,l))}${pr?` · <span class="no">needs ${HP[l-1]} pop</span>`:''}</div><div class="row"><button class="p" onclick="upg(${info})">Upgrade</button></div>`;
setH('bot',`<div id="info"><h3>${b.e} ${b.n} · Level ${l}</h3><div>${d}</div>${a}<div class="row"><button onclick="info=null;draw()">Close</button>${o.k!='hall'?`<button onclick="del(${info})">Remove</button>`:''}</div></div>`)}
$('hud').onclick=e=>{if(e.target.id=='mt'){mute=!mute;draw()}else if(e.target.id=='fs'){const d=document,el=d.documentElement;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else(el.requestFullscreen||el.webkitRequestFullscreen).call(el)}};
$('fab').onclick=()=>{shop=!shop;if(shop){info=null;snd(440,.08)}draw()};
$('shop').onclick=e=>{if(e.target.id=='shop'){shop=false;draw();return}const t=e.target.closest('[data-tab]');if(t){tab=t.dataset.tab;snd(500,.05);draw();return}const b=e.target.closest('[data-k]');if(b){const k=b.dataset.k;if(k!='tent'&&!cnt('tent')){toast('Build a tent first');return}if(hl()<B[k].u){toast('Unlocks at Town Hall level '+B[k].u);return}sel=sel==k?null:k;shop=false;draw()}};
