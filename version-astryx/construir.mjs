// Exporta cada página con Astryx y la deja lista en ../dist.
import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync} from 'node:fs';

const PAGINAS = {index: 'index', alex: 'alex-cardona', yeny: 'yeny-maldonado'};

const astryx = (...args) =>
  execFileSync(process.execPath, ['node_modules/@astryxdesign/cli/clients/cli/bin/astryx.mjs', ...args], {stdio: 'inherit'});

astryx('theme', 'build', 'src/themes/yeny/yenyTheme.ts', 'src/themes/alex/alexTheme.ts');

for (const [fuente, destino] of Object.entries(PAGINAS)) {
  const salida = `salida/${destino}.html`;
  astryx('experimental', 'export', `src/${fuente}.tsx`, '--out', salida);
  let html = readFileSync(salida, 'utf8');
  const cambiar = (de, a) => {
    if (!html.includes(de)) throw new Error(`El exportador cambió: no se encontró ${de}`);
    html = html.replace(de, () => a);
  };
  cambiar('<html lang="en"', '<html lang="es"'); // el exportador fija "en"
  // El exportador deja estas etiquetas en el cuerpo; WhatsApp y los buscadores las leen de la cabecera.
  const etiquetas = html.match(/<link rel="icon"[^>]*>|<meta (?:name="(?:robots|description)"|property="og:[^"]*")[^>]*>/g) ?? [];
  const esperadas = fuente === 'index' ? 3 : 10; // las de los doctores suman 7 de vista previa
  if (etiquetas.length !== esperadas) throw new Error(`Se esperaban ${esperadas} etiquetas de cabecera y hay ${etiquetas.length}`);
  for (const etiqueta of etiquetas) cambiar(etiqueta, '');
  cambiar('</head>', `${etiquetas.join('')}</head>`);
  writeFileSync(`../dist/${destino}.html`, html);
}
