/* Forest regrowth core: pure logic, no DOM and no three.js (tested in Node).
   State kept in the save:  g.sp = { tileIndex: {p: progressMs, w: timesWatered} }, g.sn = next seed time (game ms).
   Saplings only sprout on OLD TREE SPOTS (tiles that were part of the original forest), never on occupied tiles,
   never inside the planned city, and only when the forest is running low, so building land stays free. */
window.FG=(function(){
const N=16,T={grow:150000,seed:30000,emerg:.4,water:25000,maxWater:2};
function rnd32(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let ORIG=null;
/* the original forest, rebuilt from the same seed game.js uses in fresh() */
function orig(){if(ORIG)return ORIG;const r=rnd32(7);ORIG=[];for(let i=0;i<N*N;i++){const x=i%N,y=i/N|0;ORIG.push(Math.max(Math.abs(x-8),Math.abs(y-8))<=1?0:(r()<.93?1:0))}return ORIG}
function counts(g){let t=0;for(let i=0;i<g.m.length;i++)if(g.m[i]===1)t++;return{trees:t,saps:Object.keys(g.sp).length}}
function inRect(i,rc){const x=i%N,y=i/N|0;return x>=rc[0]&&x<=rc[1]&&y>=rc[2]&&y<=rc[3]}
/* may tile i hold (or keep) a sapling? */
function ok(g,i,rect){if(!orig()[i]||g.m[i]!==0)return false;if(g.ch&&g.ch.i==i)return false;if(rect&&inRect(i,rect))return false;return true}
/* choose a tile: free old tree spots, preferring the outskirts (far from the Town Hall) */
function pick(g,rect,rand){const L=[];for(let i=0;i<N*N;i++)if(ok(g,i,rect)&&!g.sp[i]){const x=i%N-8,y=(i/N|0)-8;L.push([i,x*x+y*y])}
if(!L.length)return-1;L.sort((a,b)=>b[1]-a[1]);const k=Math.max(1,Math.ceil(L.length*.4));return L[Math.min(k-1,Math.floor(rand()*k))][0]}
const need=g=>T.grow*(g.em?T.emerg:1);
const prog=(g,i)=>{const s=g.sp&&g.sp[i];return s?Math.min(1,s.p/need(g)):0};
/* env: {rect, rate (growth speed), seedMul, cap (max saplings), target (forest floor), lumber, off, rand} */
function step(g,s,env){if(!g.sp)g.sp={};if(g.sn==null)g.sn=g.t+T.seed;const ms=s*1000,rand=env.rand||Math.random;let grown=0;
const c0=counts(g),em=!env.off&&g.res.wood<20&&c0.trees<3&&!env.lumber;g.em=em?1:0;const nd=need(g);
for(const k of Object.keys(g.sp)){const i=+k,sp=g.sp[k];if(!ok(g,i,env.rect)){delete g.sp[k];continue}
if(env.off)continue;sp.p+=ms*env.rate;if(sp.p>=nd){g.m[i]=1;delete g.sp[k];grown++;g.grown=(g.grown|0)+1}}
if(!env.off){let guard=0;while(g.t>=g.sn&&guard++<40){const n=counts(g);g.sn+=(em?6000:T.seed)/Math.max(.2,env.seedMul);
if(n.saps>=(em?Math.max(env.cap,4):env.cap)||(!em&&n.trees+n.saps>=env.target))continue;
const t=pick(g,env.rect,rand);if(t>=0)g.sp[t]={p:0,w:0}}
if(g.sn<g.t)g.sn=g.t}
return{grown,em}}
/* tapping a sapling: a little water speeds it up (max 2 times each) */
function water(g,i){const s=g.sp&&g.sp[i];if(!s||s.w>=T.maxWater)return false;s.w++;s.p+=T.water;g.watered=(g.watered|0)+1;return true}
/* decree: every sapling becomes a tree now */
function matureAll(g){let n=0;for(const k of Object.keys(g.sp)){const i=+k;if(g.m[i]===0){g.m[i]=1;n++;g.grown=(g.grown|0)+1}delete g.sp[k]}return n}
return{T,orig,counts,ok,pick,prog:null,progOf:prog,need,step,water,matureAll}
})();
