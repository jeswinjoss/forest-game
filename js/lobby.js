/* Livelihood lobby + menus: What's New, How to Play, Settings, About, pause menu. */
const VER='0.10.0';
const NEWS=[
['🏙️','Complete cities','Colonise now builds missing buildings and lays out an aligned city. Buildings have name signs, and buttons no longer overlap.'],
['🏡','Livelihood','New name, a unique model for every building, a village mood bonus, villager orders and a daily gift.'],
['🌱','Trees grow back','Never run out of wood again. When the forest runs low, saplings sprout on old tree spots outside your planned city and grow into trees. Tap a sapling to water it. Lumber Camps, Tree Nurseries, rain and spring speed it up. You can switch it off in Town.'],
['🌳','Tree Nursery','A new Hall L2 building that grows saplings faster and makes a little wood of its own.'],
['🍂','Four seasons','Spring, summer, autumn and winter change the land and your economy: faster trees in spring, big harvests in autumn, a hungry winter.'],
['📜','Mayor’s decrees','Rain Ritual, Timber Rush and Harvest Feast: powerful boosts with a cooldown. Open Town on the right side.'],
['🧳','Trading Post and merchant','Build a Market, then trade wood, stone and food for gold. A travelling merchant visits now and then with much better rates.'],
['🏅','Achievements','15 awards with rewards, from Lumberjack to City Founder. Check the Awards tab in Town.'],
['🐺','Alpha wolves','Every fifth wolf is a huge alpha. It takes 3 taps (or a few tower hits) and pays a big bounty, but steals twice as much if it gets in.'],
['🛠️','Fixes and speed-ups','Fixed a slow graphics-memory leak when buildings were rebuilt, fewer allocations every frame, half-rate shadow updates, no more theft or fires while you are away, and the wrong tent hint on the first screen.'],
['⚡','Compact header','Resources and population sit in one slim row. Tap the level badge to drop down the full city panel: water, crime, tenants, rent, builders, ads, sound and menu.'],
['🛣️','Free Dirt Road','Civic now starts with a free Dirt Road. You can lay 20 plus 10 per Town Hall level for free (40 at Hall L2). Dirt roads count for the road goal.'],
['🏠','Move anything','Tap any building, light, road or fence and press Move, then tap an empty tile. Moving is free.'],
['🏛️','Colonise your city','Build the charter (Hall L2, 4 houses, well, campfire, 4 lamps, 6 roads, police, fire and rescue) to unlock Colonise. It arranges the whole town into streets, lights and houses facing the road. Then upgrade it up to Grand City.'],
['🧑‍🌾','A brand-new cast','All the old characters are gone. The boy and every tenant are new low-poly villagers with their own walk cycle, and they wave, stand and chat in the camp.'],
['🎲','Every tenant is different','New tenants are rolled at random: skin, hair, hats, scarves, vests, overalls, backpacks, and tools such as axes, shovels, hammers, baskets and lanterns.'],
['🏞️','Lobby and menus','A living village backdrop, What’s New, How to Play, Settings and a pause menu (☰ in the top bar).'],
['🎧','Calm forest soundtrack','Wind, a brook, birdsong by day, crickets and owls by night, with gentle music. Separate volume sliders for music, ambience and effects.'],
['⚡','Lighter and faster','Characters are only 5 draw calls each and need no downloads, so the game loads about 3 MB less. Fences and flowers are batched and resolution adapts to your device.']];
const SOON=[['🚪','Gate and Stone Wall'],['🏹','Archer Tower and Wolf Trap'],['🌾','Farm with garden beds'],['📋','Tenant list and happiness']];
const $m=$('modal'),$b=$('mbody');
function modal(h){$b.innerHTML=h;$m.classList.add('on');$m.scrollTop=0}
function closeModal(){$m.classList.remove('on')}
const stat=()=>{const secs=g.t/1000;return hasSave||g.chop>0||g.pop>1||secs>60};
function newsHTML(){return`<h2>What’s New</h2><div class="sub2">Version ${VER}<span class="rel">Seasons &amp; Regrowth</span></div><ul>${NEWS.map(n=>`<li><i>${n[0]}</i><b>${n[1]}.</b> ${n[2]}</li>`).join('')}</ul><h3>Coming soon</h3><ul>${SOON.map(n=>`<li><i>${n[0]}</i>${n[1]}</li>`).join('')}</ul>`}
function howHTML(){return`<h2>How to Play</h2><div class="sub2">Start alone, end with a city.</div>
<h3>The first minutes</h3><ul><li><i>🌲</i>Tap trees to cut logs. Each one gives 3 🪵.</li><li><i>🏠</i>Tap <b>＋</b> and build a House. Without shelter the boy gets hungry twice as fast.</li><li><i>🌱</i>Out of wood? Saplings sprout on old tree spots. Tap one to water it and it grows faster.</li><li><i>📢</i>Publish an ad to invite tenants. Tenants pay rent, collect it from the bar at the top.</li><li><i>🌾</i>Keep food stocked. If it runs out, tenants leave after a short grace period.</li></ul>
<h3>Growing</h3><ul><li><i>🏛️</i>Upgrade the Town Hall to unlock bigger buildings and more builders.</li><li><i>✨</i>A glowing ring under a building means goods are ready. Tap it to collect.</li><li><i>🏚️</i>Warehouses raise your storage limit.</li><li><i>🐺</i>Wolves come at night through the south gate. Tap them, or build a Watchtower. Big alpha wolves need 3 taps.</li><li><i>🍂</i>Seasons change every 20 minutes of play. Open <b>Town</b> for decrees, trading and awards.</li></ul>
<h3>Controls</h3><ul><li><i>👆</i>Drag to rotate the view, pinch or scroll to zoom.</li><li><i>🎁</i>Tap treasure chests when they appear. Come back daily for a streak reward.</li><li><i>☰</i>The menu button in the top bar opens Settings and returns to the lobby.</li></ul>`}
function aboutHTML(){return`<h2>About</h2><div class="sub2">Livelihood v${VER}</div><p>A small forest city-builder. Your camp keeps working while you are away, and progress is saved on this device.</p><div class="kv"><b>Engine</b><span>three.js r128, plain JavaScript</span><b>Music</b><span>Generated live in your browser, no audio files</span><b>Saves</b><span>Local to this browser</span></div><h3>Playing time</h3><p>${f(g.t/1000)} of game time so far.</p>`}
function setHTML(){const sl=(k,l)=>`<label class="sl"><span>${l}</span><input type="range" min="0" max="100" value="${Math.round(SET[k]*100)}" data-s="${k}"><output>${Math.round(SET[k]*100)}%</output></label>`;
return`<h2>Settings</h2><div class="sub2">Saved automatically</div><h3>Sound</h3>${sl('music','🎵 Music')}${sl('amb','🌿 Ambience')}${sl('sfx','🔔 Effects')}
<h3>Graphics</h3><div class="seg">${[['auto','Auto'],['high','High'],['low','Battery saver']].map(([v,l])=>`<button data-q="${v}" class="${SET.q==v?'on':''}">${l}</button>`).join('')}</div><div class="note2" id="qn">${AUTO_LOW?'This device is using the light mode in Auto.':'This device is using full quality in Auto.'} Resolution also adapts on its own to keep things smooth.</div>
<div class="seg"><button data-fps="1" class="${SET.fps?'on':''}">Show FPS: ${SET.fps?'on':'off'}</button></div>
<div class="mact"><button class="danger" data-act="reset">Delete saved game</button></div>`}
function lobbyStat(){const el=$('lbStat');if(!stat()){el.innerHTML='A lone boy, a quiet forest and an empty clearing. Your story starts here.';return}
const q=Q[g.q];el.innerHTML=`🏕️ <b>${ERA[hl()-1]}</b> · Hall L${hl()} · 👥 <b>${g.pop|0}</b> · 🪵 ${g.res.wood|0} · 🪙 ${g.res.gold|0}<br>🎯 ${q?q[0]:'All goals complete'}`}
function lobbyInit(){$('lbVer').textContent='Livelihood v'+VER;$('lbBadge').hidden=SET.seen==VER;$('lbNew').hidden=!stat();lobbyStat();$('lbSnd').textContent=mute?'🔇':'🔊';
const go=$('go'),ld=$('lbLoad');const ready=()=>{if(mFail){go.textContent='Open via http(s) to load models';return}if(mReady){go.disabled=false;go.textContent=stat()?'CONTINUE':'PLAY';ld.classList.add('done')}};
window.onProgress=p=>{$('lbBar').style.width=Math.round(p*100)+'%'};if(typeof PGN!='undefined'&&PGN)window.onProgress(PGN/PGT);onModels(ready);ready()}
function enterGame(){if(!LB.on)return;AU.start();snd(440,.2);document.getElementById('lobby').classList.add('out');document.body.classList.remove('inlobby');setLobby(false);rs();daily();
setTimeout(()=>{if(window.pend){toast(window.pend);window.pend=null}else toast(cnt('cabin')?'Drag to rotate · pinch to zoom · tap ＋ to build':'You are alone in the forest. Tap trees for logs, then tap ＋ to build a house')},1800)}
function toLobby(){closeModal();save();const fd=$('fade');fd.classList.add('on');setTimeout(()=>{shop=false;sel=null;info=null;draw();document.body.classList.add('inlobby');setLobby(true);lobbyInit();document.getElementById('lobby').classList.remove('out');fd.classList.remove('on')},380)}
function gameMenu(){modal(`<h2>Paused</h2><div class="sub2">Your town keeps growing while the menu is open.</div><div class="mact"><button class="p" data-act="resume">▶ Resume</button><button data-m="set">⚙️ Settings</button><button data-m="how">📖 How to Play</button><button data-m="news">📰 What’s New</button><button data-act="lobby">🏠 Save and exit to lobby</button></div>`)}
function openM(k){if(k=='news'){SET.seen=VER;saveSet();$('lbBadge').hidden=true;modal(newsHTML())}else if(k=='how')modal(howHTML());else if(k=='set')modal(setHTML());else if(k=='about')modal(aboutHTML());else if(k=='new')modal(`<h2>Start a new game?</h2><p>Your current town (${ERA[hl()-1]}, ${g.pop|0} people) will be erased for good.</p><div class="mact"><button data-act="cancel">Keep my town</button><button class="danger" data-act="wipe">Erase and start over</button></div>`)}
function wipe(){window.NOSAVE=1;try{localStorage.removeItem('livelihood7')}catch(e){}location.reload()}
let rc=0;
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||!document.body.contains(t))return;const m=t.dataset.m,a=t.dataset.act;
if(m){AU.start();snd(520,.06);openM(m);return}
if(a=='resume'||a=='cancel'){closeModal();return}if(a=='lobby'){toLobby();return}if(a=='wipe'){wipe();return}
if(a=='reset'){if(++rc<2){t.textContent='Tap again to delete everything';return}rc=0;wipe();return}
if(t.dataset.q){SET.q=t.dataset.q;saveSet();modal(setHTML());$('qn').innerHTML='Graphics mode changes apply after a restart. <a href="#" id="rs" style="color:var(--ac)">Restart now</a>';return}
if(t.dataset.fps){SET.fps=SET.fps?0:1;saveSet();modal(setHTML());return}
if(t.id=='mx'){closeModal();return}
if(t.id=='lbSnd'){mute=!mute;SET.mute=mute?1:0;saveSet();AU.start();AU.setMuted(mute);t.textContent=mute?'🔇':'🔊';return}
if(t.id=='lbFs'){const d=document,el=d.documentElement;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else if(el.requestFullscreen||el.webkitRequestFullscreen)(el.requestFullscreen||el.webkitRequestFullscreen).call(el);return}
if(t.id=='go'){enterGame()}});
$m.addEventListener('click',e=>{if(e.target===$m)closeModal();if(e.target.id=='rs'){e.preventDefault();save();location.reload()}});
$b.addEventListener('input',e=>{const k=e.target.dataset.s;if(!k)return;SET[k]=e.target.value/100;e.target.nextElementSibling.textContent=e.target.value+'%';saveSet();AU.setVol();if(k=='sfx')AU.blip(520,.1)});
document.addEventListener('keydown',e=>{if(e.key=='Escape')closeModal()});
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>AU.start(),{once:true,passive:true}));
