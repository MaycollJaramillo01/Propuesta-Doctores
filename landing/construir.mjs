// Genera las páginas en ../dist a partir de src/. Correr `npm install` una vez y luego `npm run build`.
import {cpSync, mkdirSync, writeFileSync} from 'node:fs';
import {ALEX, YENY} from './src/doctores.mjs';
import {aviso, creditos, entrada, landing} from './src/plantilla.mjs';

const DIST = '../dist';
const paginas = {index: entrada([ALEX, YENY]), creditos: creditos()};
for (const d of [ALEX, YENY]) {
  paginas[d.pagina] = landing(d);
  paginas[`${d.pagina}-vencida`] = aviso(d);
}

for (const [nombre, html] of Object.entries(paginas)) {
  if (/undefined|\[object/.test(html)) throw new Error(`Falta un dato en ${nombre}.html`);
  if (/instagram/i.test(html)) throw new Error(`${nombre}.html menciona Instagram`);
  writeFileSync(`${DIST}/${nombre}.html`, html);
}
for (const archivo of ['estilo.css', 'pagina.js', 'mapa.js', 'media']) cpSync(`src/${archivo}`, `${DIST}/${archivo}`, {recursive: true});

mkdirSync(`${DIST}/maplibre`, {recursive: true});
for (const archivo of ['maplibre-gl.mjs', 'maplibre-gl-worker.mjs', 'maplibre-gl-shared.mjs', 'maplibre-gl.css']) {
  cpSync(`node_modules/maplibre-gl/dist/${archivo}`, `${DIST}/maplibre/${archivo}`);
}
cpSync('node_modules/maplibre-gl/LICENSE.txt', `${DIST}/maplibre/LICENSE.txt`);
console.log(`Listo: ${Object.keys(paginas).join(', ')}`);
