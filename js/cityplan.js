/* City planner: pure layout logic (no DOM, no three.js). Used by v11.js.
   Grid is 16x16, index = y*16+x, Town Hall at (8,8), south gate at the bottom of column 8.
   Doors face local +z, so rotation r: 0 = south, 1 = east, 2 = north, 3 = west. */
window.CP=(function(){
const N=16,H=8,ix=(x,y)=>y*N+x;
const TIER=[null,
{n:'Village Plan',xr:3,Y:[8,11,14],perk:'Main avenue, cross streets and street lights. Every building faces a street.'},
{n:'District Plan',xr:5,Y:[5,8,11,14],cost:{wood:300,stone:150,gold:60},hall:3,perk:'A wider district: one more street, more building plots and more lights.'},
{n:'Grand City',xr:6,Y:[2,5,8,11,14],cost:{wood:800,stone:500,gold:250},hall:5,pave:1,perk:'Paved stone streets and the biggest grid, with room for every building.'}];
/* nearer to the Hall sorts first; nearer to the gate for dg */
const dh=i=>{const x=i%N,y=i/N|0;return(x-H)*(x-H)+(y-H)*(y-H)+(x+y*.01)*.001};
const dg=i=>{const x=i%N,y=i/N|0;return(x-H)*(x-H)+(y-15)*(y-15)+i*1e-6};
/* order buildings are given the plots nearest the Hall */
const PRI=['post','police','rescue','market','bank','ware','station','well','fire','cabin','house','apt','farm','forage','lumber','nursery','quarry','industry'];
const DIRS=[[0,1,0],[0,-1,2],[1,0,1],[-1,0,3]];

function plan(t){
 const T=TIER[t],xmin=H-T.xr,xmax=H+T.xr,Y=T.Y,ys=new Set(Y),rows=[];
 for(let y=0;y<15;y++)if(!ys.has(y)&&(ys.has(y+1)||ys.has(y-1)))rows.push(y);
 const ymin=rows[0],road=new Set(),plots=[],ring=[],lamp=[],beac=[];
 Y.forEach(y=>{for(let x=xmin;x<=xmax;x++)road.add(ix(x,y))});
 for(let y=ymin;y<N;y++)road.add(ix(H,y));
 road.delete(ix(H,H));
 rows.forEach(y=>{for(let x=xmin;x<=xmax;x++)if(x!=H)plots.push(ix(x,y))});
 const rx0=Math.max(0,xmin-1),rx1=Math.min(N-1,xmax+1),ry0=Math.max(0,ymin-1),ry1=N-1;
 for(let y=ry0;y<=ry1;y++)for(let x=rx0;x<=rx1;x++){if(x==rx0||x==rx1||y==ry0||y==ry1){const i=ix(x,y);if(!road.has(i)&&!(y==ry1&&(x==7||x==8)))ring.push(i)}}
 Y.forEach(y=>{for(let x=xmin;x<=xmax;x++)if(x!=H&&Math.abs(x-H)%3==2)lamp.push(ix(x,y))});
 for(let y=ymin;y<N;y++)if(y!=H&&Math.abs(y-H)%3==2)lamp.push(ix(H,y));
 Y.forEach(y=>{beac.push(ix(xmin,y),ix(xmax,y))});
 lamp.sort((a,b)=>dh(a)-dh(b));beac.sort((a,b)=>dh(a)-dh(b));ring.sort((a,b)=>dg(a)-dg(b));
 return{road:[...road],plots,ring,lamp,beac,rect:[rx0,rx1,ry0,ry1]};
}

/* Rearranges array m (g.m) in place into the planned city of tier t. B is the building table (for the el flag).
   Nothing is deleted except free planned pieces and old roads, which are regenerated. */
function arrange(m,t,B){
 const T=TIER[t],P=plan(t),pave=!!T.pave,pool=[],over=[],mkO=(k,x)=>Object.assign({k,l:1,d:0,u:0,s:0},x||{});
 let refund=0,wood=0;
 for(let i=0;i<m.length;i++){const o=m[i];if(!o||o===1||o.k=='hall')continue;m[i]=0;if(o.p||o.k=='mud')continue;if(o.k=='road'){refund+=4;continue}pool.push(o)}
 const[rx0,rx1,ry0,ry1]=P.rect;
 for(let y=ry0;y<=ry1;y++)for(let x=rx0;x<=rx1;x++){const i=ix(x,y);if(m[i]===1){m[i]=0;wood+=3}}
 P.road.forEach(i=>{m[i]=mkO(pave?'road':'mud',{p:1})});
 /* lights sit inside the streets, on a road base */
 const rdv=pave?2:1,beac=pool.filter(o=>o.k=='beacon'),lamps=pool.filter(o=>o.k=='lamp'),taken=new Set();
 P.beac.forEach(i=>{if(!beac.length)return;const o=beac.shift();o.rd=rdv;m[i]=o;taken.add(i)});
 const q=[...beac,...lamps];
 P.lamp.forEach(i=>{if(taken.has(i))return;const o=q.length?q.shift():mkO('lamp',{p:1});o.rd=rdv;m[i]=o;taken.add(i)});
 q.forEach(o=>over.push(o));
 /* towers guard the gate, then civic, homes and production by priority */
 const towers=pool.filter(o=>o.k=='tower'),fen=pool.filter(o=>o.k=='fence'||o.k=='slope').sort((a,b)=>(a.k=='slope'?0:1)-(b.k=='slope'?0:1)),
 rank=k=>{const j=PRI.indexOf(k);return j<0?99:j},
 bl=pool.filter(o=>!['tower','lamp','beacon','fence','slope'].includes(o.k)).sort((a,b)=>rank(a.k)-rank(b.k));
 const byGate=P.plots.slice().sort((a,b)=>dg(a)-dg(b)),plots=P.plots.slice().sort((a,b)=>dh(a)-dh(b));
 towers.forEach(o=>{const i=byGate.find(j=>m[j]===0);if(i==null)over.push(o);else m[i]=o});
 let pi=0;
 bl.forEach(o=>{while(pi<plots.length&&m[plots[pi]]!==0)pi++;if(pi<plots.length)m[plots[pi++]]=o;else over.push(o)});
 let ri=0;
 fen.forEach(o=>{while(ri<P.ring.length&&m[P.ring[ri]]!==0)ri++;if(ri<P.ring.length)m[P.ring[ri++]]=o;else over.push(o)});
 /* anything left goes to the nearest free land outside the plan */
 if(over.length){const out=[];for(let i=0;i<m.length;i++){const x=i%N,y=i/N|0;if(x>=rx0&&x<=rx1&&y>=ry0&&y<=ry1)continue;out.push(i)}out.sort((a,b)=>dh(a)-dh(b));
  over.forEach(o=>{const i=out.find(j=>m[j]===0||m[j]===1);if(i==null)return;if(m[i]===1)wood+=3;m[i]=o})}
 /* every building faces the street nearest the Hall */
 const isRoad=i=>{const o=m[i];return !!(o&&o!==1&&(o.k=='mud'||o.k=='road'||o.rd))};
 for(let i=0;i<m.length;i++){const o=m[i];if(!o||o===1||o.k=='hall')continue;
  if(B[o.k]&&B[o.k].el){delete o.r;continue}
  const x=i%N,y=i/N|0;let best=null,bd=1e9;
  for(const[dx,dy,r]of DIRS){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;const j=ix(nx,ny);if(isRoad(j)){const d=dh(j);if(d<bd-1e-9){bd=d;best=r}}}
  if(best==null){const dx=H-x,dy=H-y;best=Math.abs(dy)>=Math.abs(dx)?(dy>0?0:2):(dx>0?1:3)}
  if(best)o.r=best;else delete o.r}
 return{wood,refund,rect:P.rect,over:over.length,roads:P.road.length,plots:P.plots.length};
}
return{TIER,plan,arrange,N};
})();
