/* v14: Village button joins the side rail, name signs on buildings, Colonise builds a complete city. */
(function(){
const _d=draw;draw=function(){_d();const q=$('qb'),v=$('vbtn');if(q&&v&&v.parentNode!==q)q.appendChild(v);
 const show=!LB.on&&cam.position.distanceTo(oc.target)<19;for(const k in SG)SG[k].visible=show};
/* name signs so every building is easy to recognise */
const SG={};
function sign(text){if(SG[text])return SG[text];const c=document.createElement('canvas');c.width=256;c.height=56;const x=c.getContext('2d');
 x.font='800 28px Nunito,sans-serif';const w=Math.min(252,x.measureText(text).width+28);x.fillStyle='rgba(16,38,24,.88)';x.fillRect((256-w)/2,6,w,44);x.fillStyle='#f2c35a';x.fillRect((256-w)/2,46,w,4);
 x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(text,128,28,240);
 return SG[text]=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthWrite:false})}
const _b=bld;bld=function(o,nb){const t=_b(o,nb);
 if(!B[o.k]||B[o.k].el||o.d||o.k=='lamp'||o.k=='beacon'||o.k=='mud')return t;
 const s=new THREE.Sprite(sign(B[o.k].n+(o.l>1?' '+o.l:'')));s.scale.set(1.15,.25,1);s.position.y=o.k=='hall'?2.35:1.55;s.raycast=()=>{};t.add(s);return t};
/* Colonise: add every missing building (highest priority first), then let the planner lay them out */
const WANT=[['well',1,2,3],['fire',1,1,2],['police',1,1,2],['rescue',1,1,2],['market',1,2,3],['ware',1,2,3],['cabin',4,4,4],['farm',2,4,6],['lumber',1,2,3],['forage',1,2,2],['quarry',1,2,3],['bank',1,1,2],['post',1,1,2],['nursery',1,1,2],['tower',2,2,4],['house',4,12,20],['station',1,1,1],['industry',1,2,4],['apt',2,8,20]];
const _a=CP.arrange;CP.arrange=function(m,t,bt){
 const plots=CP.plan(t).plots.length,have=k=>m.filter(o=>o&&o!==1&&o.k==k).length,
 total=()=>m.filter(o=>o&&o!==1&&o.k!='hall'&&o.k!='lamp'&&o.k!='beacon'&&!(B[o.k]&&B[o.k].el)&&o.k!='mud').length;
 let added=0;const add=k=>{let i=m.lastIndexOf(0);if(i<0)i=m.lastIndexOf(1);if(i<0||total()>=plots-2)return false;m[i]={k,l:1,d:0,u:0,s:0};added++;return true};
 WANT.forEach(w=>{const k=w[0];if(!B[k]||hl()<B[k].u)return;for(let n=have(k);n<w[t];n++)if(!add(k))break});
 const home=hl()>=B.house.u?'house':'cabin';while(total()<plots*.8&&add(home));
 const r=_a(m,t,bt);if(added)setTimeout(()=>toast('🏙️ City built: '+added+' new buildings, roads and lights'),400);return r};
})();
