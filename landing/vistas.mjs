// Fotografía las páginas ya construidas: la vista previa que muestra WhatsApp y la imagen fija del mapa.
// Correr después de `npm run build`, solo si cambian la portada o el mapa. Usa el Chrome instalado (o el de CHROME).
import {execFile} from 'node:child_process';
import {createServer} from 'node:http';
import {copyFileSync, mkdtempSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {extname, join, resolve} from 'node:path';
import {promisify} from 'node:util';

const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const DIST = resolve('../dist');
const TIPOS = {'.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json'};
// Solo la portada, sin cabecera ni botones; o solo el mapa, sin marcas ni controles (van encima, en vivo).
const RECORTE = {
  portada: `.cabecera, .campo:not(.portada), .portada .acciones {display: none !important} * {animation: none !important}
    .vence {display: none !important} .nota {margin-top: 1.25rem !important} .portada {min-height: 631px !important} .escena {min-height: 0 !important}`,
  mapa: `.cabecera, .campo:not(.ciudades), .ciudades > :not(.mapa), .mapa-botones, .maplibregl-control-container, .marca-ciudad, .mapa-fijo {display: none !important}
    .campo, .mapa {padding: 0 !important; margin: 0 !important; display: block !important} .mapa-marco {height: 720px !important; max-height: none !important} * {transition: none !important}`,
};

const servidor = createServer((q, r) => {
  const {pathname, searchParams} = new URL(q.url, 'http://x');
  // La foto se toma al terminar la carga: esta imagen la retiene mientras el mapa dibuja.
  if (pathname === '/espera.png') return setTimeout(() => r.writeHead(204).end(), 15000);
  try {
    let cuerpo = readFileSync(join(DIST, pathname));
    const recorte = RECORTE[searchParams.get('recorte')];
    if (recorte) cuerpo = cuerpo.toString().replace('</head>', () => `<style>${recorte}</style></head>`);
    if (searchParams.get('recorte') === 'mapa') cuerpo = cuerpo.replace('</body>', '<img src="/espera.png"></body>');
    r.writeHead(200, {'content-type': TIPOS[extname(pathname)] ?? 'application/octet-stream'}).end(cuerpo);
  } catch { r.writeHead(404).end(); }
}).listen(0, '127.0.0.1');
await new Promise(ok => servidor.once('listening', ok));

const foto = async (ruta, medida, archivo, enVivo = false) => {
  await promisify(execFile)(CHROME, [
    '--headless', '--hide-scrollbars', '--enable-unsafe-swiftshader', `--user-data-dir=${mkdtempSync(join(tmpdir(), 'vista-'))}`,
    `--window-size=${medida}`, ...(enVivo ? ['--timeout=30000'] : ['--virtual-time-budget=5000']), `--screenshot=${join(DIST, 'media', archivo)}`,
    `http://127.0.0.1:${servidor.address().port}/${ruta}`,
  ], {timeout: 60000});
  console.log(archivo);
};
await Promise.all([
  foto('alex-cardona.html?recorte=portada', '1200,630', 'vista-alex-cardona.jpg'),
  foto('yeny-maldonado.html?recorte=portada', '1200,630', 'vista-yeny-maldonado.jpg'),
  foto('yeny-maldonado.html?recorte=mapa#mapa-fijo', '1440,720', 'mapa-fijo.jpg', true),
]);
copyFileSync(join(DIST, 'media/mapa-fijo.jpg'), 'src/media/mapa-fijo.jpg'); // para que `build` no la pise
servidor.close();
