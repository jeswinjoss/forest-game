/* Livelihood layer: survival start, civic buildings, crime, construction sites, level looks */
(function(){
const bx2=bx,fn=()=>g.m.filter(o=>o&&o.k=='fence').length,TT=['Survivor','Village Head','Village Head','Councillor','Councillor','Mayor','Mayor','Mayor','Mayor','Great Mayor'];
HT.push(172800,345600,604800);HP.push(400,600,900);ERA.push('Capital','Grand Capital','Global City');
Object.assign(B,{fire:{n:'Campfire',e:'🔥',u:1,c:{wood:8},t:2},well:{n:'Well',e:'🪣',u:1,c:{wood:30},t:10},
road:{n:'Road',e:'🛣️',u:2,c:{stone:4},t:1,el:1},police:{n:'Police Station',e:'🚓',u:2,c:{wood:120,stone:60},t:90},
rescue:{n:'Fire & Rescue',e:'🚒',u:2,c:{wood:140,stone:70},t:100},post:{n:'Post Office',e:'📮',u:3,c:{wood:150,stone:80,gold:30},t:150,pr:['gold',5]},
industry:{n:'Industry',e:'🏭',u:5,c:{wood:300,stone:250,gold:100},t:600,pr:['gold',30]},station:{n:'Railway Station',e:'🚉',u:6,c:{wood:500,stone:400,gold:300},t:1200,pr:['gold',45]}});

Object.assign(K,{fire:[0x4a3a2a,0,.1,'f'],well:[0x8d9096,0x7a2f2f,.35,'p'],road:[0x4a4c52,0,.02,'f'],police:[0xcfd8e8,0x2a4a9a,.8,'p'],rescue:[0xd9453a,0x888888,.8,'f'],post:[0xf0e0c0,0xc0392b,.6,'p'],industry:[0x8a8f98,0x444444,.9,'f'],station:[0xe8dcc8,0x7a2f2f,.8,'p']});
Object.assign(DS,{lumber:'Makes logs · helps the forest regrow',fire:'Warmth · saves food',well:'Water for your people',cabin:'Shelter · +5 beds · max 4 before Town Hall',road:'Links up. Needs stone',police:'Cuts crime',rescue:'Stops fire damage',post:'Small gold income',industry:'Big gold income',station:'Visitors + gold'});
RI.water='💧';
CATS.length=0;CATS.push(['build','🏠','Homes',[['Shelter',['cabin','house','apt','fire','well']],['Production',['lumber','forage','quarry','farm','industry']],['Trade',['ware','market','bank','post']]],[]],
['civic','🏛️','Civic',[['Services',['road','police','rescue','station']]],[]],['sec','🧱','Security',[['Fencing',['fence','slope']],['Towers',['tower']]],[]]);
Q.length=0;Q.push(['Chop 5 trees for logs',()=>(g.chop|0)>=5,{wood:15}],['Find 3 fruits: chop trees, some hold food',()=>(g.fruit|0)>=3,{food:10}],
['Drink at the pond (top right 💧)',()=>(g.drank|0)>=1,{wood:10}],['Build your first House to shelter',()=>cnt('cabin')>=1,{wood:20}],['Build a Campfire',()=>cnt('fire')>=1,{wood:15}],
['Build 6 fence pieces from your logs',()=>fn()>=6,{wood:20}],['Publish your first ad',()=>(g.ads|0)>=1,{wood:25}],
['Welcome 3 people (population 4)',()=>g.pop>=4,{gold:20}],['Build 4 Houses (the limit for now)',()=>cnt('cabin')>=4,{wood:60}],
['Build the Town Hall: tap the camp, Build Town Hall',()=>hl()>=2,{stone:30,gold:30}],['Build a Quarry, then 4 Roads',()=>cnt('road')>=4,{stone:40}],
['Crime is rising: build a Police Station',()=>cnt('police')>=1,{gold:40}],['Build Fire & Rescue',()=>cnt('rescue')>=1,{gold:40}],['Build a Bank',()=>cnt('bank')>=1,{gold:80}],
['Build a Post Office',()=>cnt('post')>=1,{gold:80}],['Build an Industry',()=>cnt('industry')>=1,{gold:150}],['Build a Railway Station',()=>cnt('station')>=1,{gold:300}],
['Town Hall level 5',()=>hl()>=5,{gold:500}],['Town Hall level 10: a great city',()=>hl()>=10,{gold:5000}]);
function lv(s){if(g.wt==null)g.wt=70;if(g.cr==null)g.cr=0;const W=cnt('well'),F=Math.min(3,cnt('fire')),P=cnt('police'),R=cnt('rescue'),p=s/60;
g.wt=Math.max(0,Math.min(100,g.wt+(4*W-(1.3+.15*Math.max(0,g.pop-1)))*p));
if(g.wt<=0){g.res.food=Math.max(0,g.res.food-1.5*p);g.dry=(g.dry|0)+s;while(g.dry>=120&&g.pop>=2){g.pop--;g.dry-=60;note='😞 A tenant left: no water'}}else g.dry=0;
g.res.food=Math.min(cap(),g.res.food+F*.15*p);
const tg=Math.min(100,Math.max(0,(g.pop-5)*3))*(1-Math.min(.9,.3*P+(hl()>=2?.1:0)));g.cr+=(tg-g.cr)*Math.min(1,p*.3);
if(!window.OFFL&&g.cr>35&&Math.random()<p*.25){const a=Math.round(g.res.gold*.12);if(a>0){g.res.gold-=a;note='🦹 Thieves stole '+a+' 🪙! Build a Police Station'}}
if(!window.OFFL&&g.cr>70&&g.pop>=2&&Math.random()<p*.2){g.pop--;note='😨 A tenant left: too much crime'}
if(!window.OFFL&&g.pop>8&&Math.random()<p*.12){if(R)note='🚒 Fire & Rescue put out a fire';else{const a=Math.round(g.res.wood*.2),b=Math.round(g.res.stone*.2);g.res.wood-=a;g.res.stone-=b;note='🔥 Fire destroyed '+a+' 🪵 '+b+' 🪨! Build Fire & Rescue'}}}
const _st=step;step=function(s){_st(s);lv(s)};
const _tap=tap;tap=function(i){const w=g.m[i]===1;_tap(i);if(w&&g.m[i]===0&&Math.random()<.35){const[x,z]=wp(i);g.res.food=Math.min(cap(),g.res.food+4);g.fruit=(g.fruit|0)+1;setTimeout(()=>pop('+4 🍎',x,z),250)}};
const _pl=place;place=function(i){if(sel=='cabin'&&hl()<2&&g.m.filter(o=>o&&o.k=='cabin').length>=4){toast('Only 4 houses until the Town Hall is built');return}_pl(i)};
const _bi=bottomInfo;bottomInfo=function(){_bi();const o=g.m[info];if(o&&o.k=='hall'&&hl()<2){const e=$('bot');e.innerHTML=e.innerHTML.replace('>Upgrade<','>Build Town Hall<')}};
const P3=(m,x,z)=>{m.position.x=x;m.position.z=z;return m},Y=0xf2b84b;
function site(o){const t=new THREE.Group(),c=K[o.k]?K[o.k][0]:0xc9a46a;t.add(bx2(.98,.03,.98,0x7a5c3a,.015));
[[-.46,-.46],[.46,-.46],[-.46,.46],[.46,.46]].forEach(([x,z])=>t.add(P3(bx2(.04,.3,.04,Y,.15),x,z)));
[[0,-.46,0],[0,.46,0],[-.46,0,1],[.46,0,1]].forEach(([x,z,r])=>{const m=P3(bx2(.92,.03,.02,0xd33a2a,.28),x,z);if(r)m.rotation.y=Math.PI/2;t.add(m)});
const m=new THREE.Mesh(new THREE.BoxGeometry(.7,.7,.7),new THREE.MeshLambertMaterial({color:c,transparent:true,opacity:.85}));t.add(m);t.userData.sc=m;
t.add(P3(bx2(.05,1.1,.05,Y,.55),-.38,-.38),P3(bx2(.8,.04,.04,Y,1.1),-.02,-.38),P3(bx2(.01,.3,.01,0x333333,.95),.3,-.38));
const wk=new THREE.Group();wk.add(mk(new THREE.CylinderGeometry(.05,.05,.16,6),0xe0883a,.08),mk(new THREE.SphereGeometry(.045,6,5),0xf0c8a0,.2),mk(new THREE.SphereGeometry(.05,6,5),0xffd34d,.24));wk.position.set(.32,0,.32);t.add(wk);t.userData.bb=wk;
const b=cn(.1,.2,Y,1.25,4);b.rotation.x=Math.PI;b.position.set(-.38,0,-.38);t.add(b);t.userData.sp=b;return t}
function scaf(t){[[-.47,-.47],[.47,-.47],[-.47,.47],[.47,.47]].forEach(([x,z])=>t.add(P3(bx2(.04,1.3,.04,0xb08a52,.65),x,z)));
[.45,.9].forEach(y=>[[.98,.03,0,.47],[.98,.03,0,-.47],[.03,.98,.47,0],[.03,.98,-.47,0]].forEach(([w,d,x,z])=>t.add(P3(bx2(w,.03,d,0xb08a52,y),x,z))))}
function camp(){const t=new THREE.Group(),cx=t.userData.ctx={fl:[],lt:[]};for(let j=0;j<6;j++){const a=j*1.047,m=mk(new THREE.CylinderGeometry(.06,.06,.4,6),0x6b4423,.07);m.rotation.z=Math.PI/2;m.rotation.y=-a;m.position.set(Math.cos(a)*.3,0,Math.sin(a)*.3);t.add(m)}
const f=fireG(0,0,0,cx,0);f.scale.setScalar(1.8);t.add(f,P3(bx2(.05,.9,.05,0x8a6a3f,.45),.38,-.3),P3(bx2(.3,.18,.02,0xc0392b,.8),.52,-.3));return t}
const _bld=bld;bld=function(o,nb){if(o.k=='road'){const t=new THREE.Group();t.add(bx2(1,.03,1,0x4a4c52,.015),bx2(.06,.01,.3,0xf2d96b,.035));return t}
if(o.d)return site(o);if(o.k=='hall'&&o.l<2){const t=camp();if(o.u)scaf(t);return t}const t=_bld(o,nb);if(o.u)scaf(t);return t};
const _ex=extras;extras=function(t,k,w,h,l){_ex(t,k,w,h,l);const cx=t.userData.ctx,A=(...a)=>a.forEach(m=>t.add(m));
if(k=='fire'){[0,1,2].forEach(j=>{const m=mk(new THREE.CylinderGeometry(.05,.05,.4,6),0x6b4423,.06);m.rotation.z=Math.PI/2;m.rotation.y=j*1.05;t.add(m)});const f=fireG(0,.05,0,cx,0);f.scale.setScalar(2);A(f)}
if(k=='police')A(P3(mk(new THREE.SphereGeometry(.07,6,5),0x2a6aff,h+.5),0,0));
if(k=='rescue')A(P3(bx2(.3,.3,.02,0xf5d34a,.2),0,w/2+.012));
if(k=='post')A(P3(bx2(.12,.2,.1,0xc0392b,.1),.32,.32));
if(k=='industry')A(P3(bx2(.14,.7,.14,0x555555,h+.35),.2,-.2),P3(mk(new THREE.SphereGeometry(.12,6,5),0xcfcfcf,h+.85),.2,-.2));
if(k=='station')A(P3(bx2(.9,.06,.2,0xbfbab0,.03),0,.4),P3(bx2(1,.02,.04,0x555555,.02),-0,.48));
if(l>=2&&!B[k].el&&k!='tent'&&k!='fire'){for(let j=1;j<Math.min(l,5);j++)A(P3(bx2(w+.05,.035,w+.05,j%2?0xd4a640:0xa07a2a,h*j/l),0,0));
if(l>=4)A(P3(bx2(.2,.4,.2,0xb9a982,h+.4),-w*.3,-w*.3));if(l>=6)A(P3(mk(new THREE.SphereGeometry(.14,8,6),0xf2c744,h+.75),0,0))}};
const _dr=draw;draw=function(){_dr();let e=$('lvx');if(!e){e=document.createElement('div');e.id='lvx';e.style.cssText='display:flex;gap:10px;flex-wrap:wrap;font:700 12px Nunito,sans-serif;color:#fff;padding:2px 8px;pointer-events:none;text-shadow:0 1px 2px #000';$('top').appendChild(e)}
const wt=g.wt==null?70:g.wt|0,h=`<span>🎖️ ${TT[hl()-1]}</span><span>💧 ${wt}%${wt<20?' · drink at the pond':''}</span><span>🦹 Crime ${g.cr|0}%</span>`;if(e._h!==h){e._h=h;e.innerHTML=h}
if(!LB.on&&g.m.some(o=>o&&o!==1&&(o.d||o.u)&&!B[o.k].el))snd(180+Math.random()*50,.04,'square')};
const psp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex('water'),depthTest:false}));psp.position.set(11,1.2,-5);sc.add(psp);
(function an2(){requestAnimationFrame(an2);const w=hl()>=2?1:.001;PER.scale.y+=(w-PER.scale.y)*.02;PER.visible=PER.scale.y>.02;psp.position.y=1.2+Math.sin(performance.now()/400)*.15})();
cv.addEventListener('pointerup',e=>{if(LB.on||LB.tw||!pd||Math.hypot(e.clientX-pd[0],e.clientY-pd[1])>6)return;const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);
if(ray.intersectObjects([pond,psp])[0]){g.wt=Math.min(100,(g.wt==null?70:g.wt)+40);g.drank=(g.drank|0)+1;snd(480,.15);toast('💧 You drink fresh pond water');draw()}});
})();
