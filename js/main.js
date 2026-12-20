/* ---------- start ---------- */

function save(){g.real=Date.now();try{localStorage.setItem('forestRealm1',JSON.stringify(g))}catch(e){}}
{const dt=Math.min((Date.now()-g.real)/1000,604800);if(dt>30){adv(dt);setTimeout(()=>toast('Welcome back! Away '+f(dt)+'. Your buildings have goods to collect'),800)}}
lh=hl();last=Date.now();draw();
$('go').textContent=hasSave?'Continue':'Play';if(!mReady&&!mFail){$('go').disabled=true;$('go').textContent='Loading forest...';onModels(()=>{$('go').disabled=false;$('go').textContent=hasSave?'Continue':'Play'})}else if(mFail)$('go').textContent='Models failed to load';
$('go').onclick=()=>{$('start').remove();snd(440,.2);daily();setTimeout(()=>toast(cnt('tent')?'Drag to rotate · pinch to zoom · tap trees to clear them':'You are alone in the forest. Tap trees for logs, then build a tent'),400)};
let n=0;setInterval(()=>{const now=Date.now();adv(Math.min((now-last)/1000,604800));last=now;if(hl()>lh){lh=hl();toast('Your settlement grew into a '+ERA[lh-1]+'!');snd(660,.4)}if(++n%5==0)save();draw()},1000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
