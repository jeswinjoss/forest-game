/* ---------- start ---------- */
function save(){if(window.NOSAVE)return;g.real=Date.now();try{localStorage.setItem('forestRealm1',JSON.stringify(g))}catch(e){}}
{const dt=Math.min((Date.now()-g.real)/1000,604800);if(dt>30){adv(dt);window.pend='Welcome back! Away '+f(dt)+'. Your buildings have goods to collect'}}
lh=hl();last=Date.now();draw();
lobbyInit();
let n=0;setInterval(()=>{const now=Date.now();adv(Math.min((now-last)/1000,604800));last=now;if(hl()>lh){lh=hl();toast('Your settlement grew into a '+ERA[lh-1]+'!');snd(660,.4)}if(++n%5==0)save();draw();if(LB.on)lobbyStat()},1000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
window.onerror=function(m,s,l){var d=document.createElement('pre');d.style.cssText='position:fixed;top:0;left:0;right:0;background:#fff;color:#c00;z-index:99;padding:8px;white-space:pre-wrap;font-size:12px';d.textContent='Error: '+m+' (line '+l+')';document.body.appendChild(d)};
