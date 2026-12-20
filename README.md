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
- js/game.js: game data, economy, building rules, HUD and panels
- js/scene.js: three.js scene, buildings, day/night, villagers, wolves
- js/main.js: save/load, offline progress, game loop start

## Notes
- three.js is loaded from cdnjs/jsdelivr. To self-host, download three.min.js (r128) and OrbitControls.js (r128) into a js/vendor folder and change the two script tags in index.html.
- Progress is saved in the browser (localStorage key `forestRealm1`).
