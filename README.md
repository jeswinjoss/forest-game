# Forest Realm

A 3D forest city-builder (three.js r128, plain JavaScript, no build step).

## Run locally
Serve the folder with any static server, for example:

    python3 -m http.server 8080

then open http://localhost:8080

## Deploy (static hosting)
Upload the whole folder to any static host:
- Netlify / Cloudflare Pages: drag and drop the folder (publish directory = this folder, no build command).
- Vercel: `vercel --prod` from this folder (framework: Other).
- GitHub Pages: push the folder to a repo and enable Pages on the main branch.

## Structure
- index.html: page shell and script loading order
- css/style.css: UI styles
- js/errors.js: on-screen error overlay
- js/chars.js: procedural low-poly NPCs (presets, random villagers, walk animation)
- js/audio.js: generated forest ambience + music (no audio files) and the saved settings
- js/lobby.js: lobby, What's New, How to Play, Settings, About and the in-game pause menu
- js/game.js: game data, economy, building rules, HUD and panels
- js/scene.js: three.js scene, buildings, day/night, villagers, wolves
- js/main.js: save/load, offline progress, game loop start

## Assets
- assets/models: trees, ferns, rocks, stone slope.
- No character model files: all NPCs are generated in code by js/chars.js.

## UI
- Lobby: a live 3D backdrop with the cast, Play/Continue, New Game, What's New, How to Play, Settings and About. The ☰ button in the game's top bar opens the pause menu.
- Settings: music, ambience and effects volume, Auto/High/Battery-saver graphics, FPS counter. Saved under `forestRealmSet`.
- The 3D view fills the whole screen. Tap the round + button (bottom right) to open the build menu: Buildings, Security (fencing) and Defence tabs.
- The ⛶ button in the top bar toggles full screen where the browser supports it.
- On phones/tablets (coarse pointer or small screens) the game runs in a lighter mode: no shadows, no point lights, fewer background trees.

## 3D models
- assets/models/*.glb: tree_large, tree_small, tree_palm, fern, rock, stone_slope (optimised from the original uploads: 512px JPEG textures, simplified meshes).
- Models load over HTTP, so run a local server (python3 -m http.server); opening index.html straight from disk will not load them.
- Forest mix is set by TREE_MIX at the top of the model section in js/scene.js (palm is off by default).
- stone_slope is the 'Stone Slope' building element (Hall L2), the base piece for fences and walls.

## Notes
- three.js is loaded from cdnjs/jsdelivr. To self-host, download three.min.js, OrbitControls.js and GLTFLoader.js (all r128) into a js/vendor folder and change the two script tags in index.html.
- Progress is saved in the browser (localStorage key `forestRealm1`).

## Livelihood layer (js/livelihood.js)
Survival start (dense forest, pond water, fruit, campfire, tents), 4-house limit, fences, Town Hall (Hall L2), roads, police, fire & rescue, post, industry, railway, crime and fire events, construction sites, level looks, Hall up to L10. Save key: `livelihood7`.

## v8
Tent removed (houses only). Sky: assets/sky (Grab3D Cozy Sky day/sunset/night, CC0) blended by time of day in js/polish.js. js/icons.js swaps every emoji for an SVG icon (edit the I map to restyle). Mobile layout, Collect all, auto-claim quests.

## v11 (js/cityplan.js, js/v11.js)
- Compact header: one slim row (wood, stone, food, gold, population) plus a level badge. Tap the badge to drop down water, crime, tenants, rent, builders, storage, alerts, Collect, Publish ad, City, sound, full screen and Menu. A red dot on the badge means something needs attention.
- Free Dirt Road (Civic tab): no cost, limit = 20 + 10 per Town Hall level (30 at L1, 40 at L2 ... 120 at L10). Planned city streets do not count against the limit. Dirt roads count for the "4 Roads" goal.
- Move: tap any building, light, road or fence, press Move, then tap an empty tile. Free. The Town Hall cannot be moved.
- Colonise (City button under Rewards, or the drop-down): unlocks when the charter is complete (Hall L2, 4 houses, well, campfire, 4 lamps, 6 roads, police, fire and rescue). It rearranges every building into a planned grid (avenue from the gate, cross streets, free street lights, fence ring, towers by the gate, civic near the Hall, homes in the middle, production outside), clears trees in the area for wood, and turns each building to face the nearest street. Undo is available.
- City upgrades: Village Plan (free) -> District Plan (Hall L3, 300 wood, 150 stone, 60 gold) -> Grand City (Hall L5, 800 wood, 500 stone, 250 gold, paved stone streets). Each tier gives +10% rent and slowly lowers crime.
- Layout logic is pure JS in js/cityplan.js (CP.plan, CP.arrange) and can be tested in Node.
- Villagers can now walk on roads.

## v12 (js/regrow.js, js/v12.js)
- **Auto tree regrowth** (fixes the zero-wood dead end): when the forest runs low, saplings sprout on OLD TREE SPOTS only (tiles of the original forest), never on occupied tiles, never inside the planned city, preferring the outskirts. They grow into trees in about 2.5 min (about 1 min in an emergency: wood under 20 and no Lumber Camp). Tap a sapling to water it (2 times, faster). Lumber Camps, Tree Nurseries, rain and spring speed it up. Toggle in Town. Pure logic in js/regrow.js (`FG`), tuned by `FG.T`.
- **Tree Nursery** (Hall L2): faster saplings plus a little wood.
- **Seasons**: 20 min of game time each (Spring, Summer, Autumn, Winter): growth and production bonuses, a hungrier winter, tinted ground.
- **Town hub** (right-side button): season, forest stats, Decrees (Rain Ritual, Timber Rush, Harvest Feast), Trading Post with a travelling merchant, 15 Achievements.
- **Alpha wolves**: every 5th wolf has 3 HP and a 6x bounty.
- **Fixes and perf**: geometries of rebuilt buildings are now disposed (GPU memory leak), fewer per-frame allocations, shadows update every other frame, no theft/fire/crime losses while away (`window.OFFL`), wrong "tent" hint removed.
- New save fields (all optional, old saves upgrade on load): `sp, sn, fx, dc, ach, ss, grown, watered, trades, decrees, ws, alpha, mc, nm, noRg`.
