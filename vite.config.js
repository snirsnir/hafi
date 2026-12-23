import { defineConfig } from 'vite';
import fs from 'fs';
// The game rules were written as plain scripts that share one scope. They are joined here, in order, into one module.
const order = ['render', 'world', 'rally', 'actors', 'scene1', 'chapter', 'highway', 'sky', 'campaign', 'arena', 'race', 'raid', 'scene2', 'radio', 'sound', 'play'], dir = new URL('./src/game/', import.meta.url);
const game = { name: 'hafi-game', resolveId: (id) => (id === 'virtual:game' ? '\0game' : null), load(id) { if (id !== '\0game') return; const read = (n) => { const f = new URL(n + '.js', dir); this.addWatchFile(decodeURIComponent(f.pathname).replace(/^\/(\w:)/, '$1')); return fs.readFileSync(f, 'utf8'); };
  return "import * as THREE from 'three';import * as E from '/src/gfx/engine.js';import * as Folk from '/src/gfx/people.js';import * as Kit from '/src/gfx/build.js';import * as Props from '/src/gfx/props.js';import * as City from '/src/gfx/city.js';import * as World from '/src/gfx/kaplan.js';import * as Sets from '/src/gfx/sets.js';\n(function(){\n" + order.map(read).join('\n;\n') + '\n})();'; } };
export default defineConfig({ base: './', plugins: [game], optimizeDeps: { include: ['three', 'three/addons/geometries/RoundedBoxGeometry.js', 'three/addons/postprocessing/Pass.js'] }, build: { target: 'es2022', chunkSizeWarningLimit: 1500, assetsInlineLimit: 0 } });
