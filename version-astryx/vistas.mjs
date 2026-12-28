// Fotografía la portada de cada landing ya construida: es la imagen que muestra WhatsApp al compartir el enlace.
// Correr después de `npm run build`, solo si cambia la portada. Usa el Chrome instalado (o el de la variable CHROME).
import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORTADA = '[aria-label="Presentación"]';
// Solo la portada, a sangre y sin botones.
const ESTILO = `<style>
  nav, footer, ${PORTADA} ~ *, ${PORTADA} :has(> a) {display: none !important}
  ${PORTADA} {margin: 0 !important; border-radius: 0 !important}
  ${PORTADA} * {animation: none !important}
  ${PORTADA} > div {padding-inline: 64px !important}
  ${PORTADA} :has(> div > div > h1) {min-height: 630px !important}
</style></head>`;

for (const pagina of ['alex-cardona', 'yeny-maldonado']) {
  const copia = resolve(`salida/vista-${pagina}.html`);
  const imagen = resolve(`../dist/media/vista-${pagina}.jpg`);
  writeFileSync(copia, readFileSync(`../dist/${pagina}.html`, 'utf8').replace('</head>', () => ESTILO));
  execFileSync(CHROME, [
    '--headless', '--hide-scrollbars', '--window-size=1200,630', '--virtual-time-budget=3000',
    `--screenshot=${imagen}`, pathToFileURL(copia).href,
  ], {stdio: 'inherit'});
}
