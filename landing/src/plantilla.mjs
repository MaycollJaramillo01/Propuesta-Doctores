// Una sola plantilla para las dos propuestas. Cada sección es un campo de color a sangre.
import {VENCE} from '../../middleware.js';
import {CREDITOS} from './doctores.mjs';

const SITIO = 'https://propuesta-doctores.vercel.app';
const CASOS = 'https://www.cluster.marketing/casos-de-exito';

const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const p = (t, clase = '') => `<p${clase && ` class="${clase}"`} data-entra>${esc(t)}</p>`;
const h2 = t => `<h2 data-entra>${esc(t)}</h2>`;
const fecha = ({pagina}) => {
  const texto = new Intl.DateTimeFormat('es-HN', {dateStyle: 'long', timeZone: 'UTC'}).format(new Date(VENCE[pagina]));
  return `<time datetime="${VENCE[pagina]}">${texto}</time>`;
};
const img = ({src, ancho, alto, alt = ''}, extra = 'loading="lazy"') =>
  `<img src="media/${src}" width="${ancho}" height="${alto}" alt="${esc(alt)}" ${extra}>`;
const externo = (href, texto, clase = '') =>
  `<a href="${href}" target="_blank" rel="noopener"${clase && ` class="${clase}"`}>${texto}</a>`;

// WhatsApp de Cluster Media, con el mensaje ya escrito.
const whatsapp = ({saludo}, mensaje = 'Vi la página que me prepararon y quiero conversar.') =>
  'https://wa.me/50495876851?text=' + encodeURIComponent(`Hola, soy ${saludo}. ${mensaje}`);

// Varias fotos piden nombrar a su autor (CC BY): la lista va en su propia página.
const enlaceCreditos = externo('creditos.html', 'Créditos de las fotos');

const LOGO = '<span class="logo"><i aria-hidden="true"></i><span><b>Cluster</b> Media</span></span>';

const campo = (color, id, titulo, dentro, clase = '') =>
  `<section class="campo ${clase}" data-campo="${color}" id="${id}" aria-label="${esc(titulo)}">${dentro}</section>`;

function documento({titulo, descripcion, tema, pagina, cuerpo, guiones = ''}) {
  const vista = pagina ? `
<meta property="og:type" content="website">
<meta property="og:url" content="${SITIO}/${pagina}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:image" content="${SITIO}/media/vista-${pagina}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">` : '';
  return `<!DOCTYPE html>
<html lang="es" data-tema="${tema}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="media/icono.png">${vista}
<link rel="preload" href="media/bebas-neue.ttf" as="font" type="font/ttf" crossorigin>
<link rel="preload" href="media/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="estilo.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
${cuerpo}
${guiones}
</body>
</html>
`;
}

const cabecera = d => `
<a class="saltar" href="#vision">Ir al contenido</a>
<header class="cabecera" data-campo="uno">
  <a href="#inicio" aria-label="Cluster Media, volver al inicio">${LOGO}</a>
  <nav aria-label="Principal">${d.menu.map(([t, id]) => `<a href="#${id}">${t}</a>`).join('')}</nav>
  ${externo(whatsapp(d), 'WhatsApp', 'boton acento')}
</header>`;

const portada = d => campo('uno', 'inicio', 'Presentación', `
  <h1><span>${d.nombre.join(' ')}</span></h1>
  <div class="portada-texto">
    <p class="lema">${esc(d.lema)}</p>
    <div class="acciones">
      <a class="boton" href="#vision">Ver cómo lo haremos</a>
      ${externo(CASOS, 'Ver casos de éxito', 'boton claro')}
    </div>
    <p class="nota">Posicionamiento y crecimiento digital | Cluster Media</p>
    <p class="nota vence">Propuesta vigente hasta el ${fecha(d)}</p>
  </div>
  <div class="escena">
    <div class="escena-fondo" data-deriva>${img(d.fondo, 'fetchpriority="high"')}</div>
    ${img(d.retrato, 'class="retrato"')}
  </div>`, 'portada');

const vision = ({vision: v}) => campo('papel', 'vision', 'Nuestra visión', `
  ${h2('Nuestra visión')}
  ${p(v.destacado, 'destacado')}
  <figure class="vision-imagen${v.imagen.vertical ? ' vertical' : ''}" data-abre>${img(v.imagen)}</figure>
  <div class="columnas">${v.parrafos.map(t => p(t)).join('')}</div>`, 'vision');

const descubrir = ({descubrir: v}) => campo('dos', 'descubrir', v.titulo, `
  ${h2(v.titulo)}
  <div class="texto">${v.parrafos.map(t => p(t)).join('')}${p(v.destacado, 'destacado')}</div>
  <figure data-abre>${img(v.imagen)}</figure>`, 'descubrir');

const contenido = d => {
  const {titulo, intro, piezas, cierre} = d.contenido;
  return campo('tinta', 'contenido', titulo, `
  <div class="preguntas" data-preguntas>
    ${h2(titulo)}
    ${p(intro, 'intro')}
    <ul>${piezas.map(([t], i) => `
      <li data-entra><button type="button" aria-pressed="${i === 0}">${esc(t)}</button></li>`).join('')}
    </ul>
    <figure class="pantalla" data-abre>
      <div class="video">
        ${piezas.map(([t, src], i) => `<div class="toma${i === 0 ? ' activa' : ''}${src ? '' : ' lisa'}" aria-hidden="true">
          ${src ? `<img class="toma-fondo" src="media/${src}" alt="" loading="lazy">` : ''}
          <img class="toma-retrato" src="media/${d.retrato.src}" alt="" loading="lazy">
          <p><span>${esc(t)}</span></p>
        </div>`).join('')}
        <div class="control">
          <button type="button" data-pausa aria-label="Pausar los ejemplos"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pausa" d="M6 4h4v16H6zM14 4h4v16h-4z"/><path class="sigue" d="M7 4l13 8-13 8z"/></svg></button>
          <span class="avance" aria-hidden="true"><i></i></span>
          <span>Portada de ejemplo</span>
        </div>
      </div>
    </figure>
    ${p(cierre, 'cierre-contenido')}
  </div>`, 'contenido');
};

const ciudades = ({ciudades: v}) => campo('mapa', 'ciudades', v.titulo, `
  ${h2(v.titulo)}
  ${p(v.destacado, 'destacado')}
  <div class="columnas">${v.parrafos.map(t => p(t)).join('')}</div>
  <div class="mapa" data-mapa>
    <div class="mapa-marco" data-ui>
      <img class="mapa-fijo" src="media/mapa-fijo.jpg" width="1440" height="720" loading="lazy" alt="Mapa del noroeste de Honduras con la ruta por carretera entre Santa Bárbara, San Pedro Sula, El Progreso y Tela">
      <div data-lienzo></div>
    </div>
    <div class="mapa-botones">
      ${v.lugares.map(l => `<button type="button" aria-pressed="false" data-ciudad="${l.nombre}" data-lon="${l.lon}" data-lat="${l.lat}" data-tramo="${l.tramo}" data-lado="${l.lado}">${l.nombre}</button>`).join('')}
      <button type="button" class="recorrer" aria-pressed="false" data-recorrer>Recorrer las ciudades</button>
    </div>
  </div>`, 'ciudades');

const voz = ({voz: v}) => campo('cuatro', 'voz', v.titulo, `
  ${h2(v.titulo)}
  ${p(v.destacado, 'destacado')}
  <div class="temas">${v.temas.map(([t, texto, src, alt]) => `
    <article>
      <figure data-abre><img src="media/${src}" alt="${esc(alt)}" loading="lazy"></figure>
      <h3 data-entra>${esc(t)}</h3>
      ${p(texto)}
    </article>`).join('')}
  </div>`, 'voz');

const identidad = ({identidad: v}) => campo('papel', 'identidad', v.titulo, `
  <figure class="franja" data-abre><div data-deriva>${img({src: 'estudio-podcast.webp', ancho: 1800, alto: 1350, alt: 'Micrófonos sobre la mesa de un estudio de podcast'})}</div></figure>
  ${h2(v.titulo)}
  ${p(v.destacado, 'destacado')}
  <div class="columnas">${v.parrafos.map(t => p(t)).join('')}</div>`, 'identidad');

const horas = d => campo('uno', 'tres-horas', 'Solo tres horas de su tiempo al mes', `
  ${h2('Solo tres horas de su tiempo al mes')}
  <div class="horas-texto">
    ${p(d.horas)}
    ${p('Su participación se concentrará en una jornada mensual de tres horas, mientras nosotros nos encargamos del resto del proceso creativo y operativo, en coordinación con usted.', 'destacado')}
  </div>
  <figure class="mes" data-mes>
    <div role="img" aria-label="Las 720 horas de un mes en cuadros, con solo tres marcadas">${'<i></i>'.repeat(720)}</div>
    <figcaption>Las 720 horas de un mes de 30 días. Las tres marcadas son las suyas.</figcaption>
  </figure>
  <div class="equipo">
    <h3 data-entra>Nuestro equipo se encargará de:</h3>
    <ul>${d.equipo.map(t => `<li data-entra>${esc(t)}</li>`).join('')}</ul>
  </div>`, 'horas');

const objetivos = ({objetivos: v}) => campo('papel', 'objetivos', 'Construyendo valor a largo plazo', `
  ${h2('Construyendo valor a largo plazo')}
  ${p(v.intro, 'intro')}
  <ul class="filas">${v.lista.map(t => `<li><span data-entra>${esc(t)}</span></li>`).join('')}</ul>`, 'objetivos');

const cierre = d => `
<footer class="campo cierre" data-campo="cierre" id="cierre">
  ${h2(d.invitacion)}
  <div class="cierre-texto">
    ${p('Su conocimiento tiene el potencial de llegar mucho más allá de su consultorio.', 'destacado')}
    <div class="acciones" data-entra>
      ${externo(whatsapp(d), 'Escribir por WhatsApp', 'boton acento')}
      ${externo(CASOS, 'Ver casos de éxito', 'boton claro')}
    </div>
    <p class="nota vence" data-entra>Propuesta vigente hasta el ${fecha(d)}</p>
    <p class="nota" data-entra>${enlaceCreditos}</p>
  </div>
  <div class="cierre-retrato" data-abre>${img({...d.retrato, alt: ''})}</div>
</footer>`;

export function landing(d) {
  const nombre = d.nombre.join(' ');
  return documento({
    titulo: `${nombre} | Cluster Media`,
    descripcion: `${d.lema}.`,
    tema: d.tema,
    pagina: d.pagina,
    cuerpo: `${cabecera(d)}
<main>
${[portada, vision, descubrir, contenido].map(f => f(d)).join('\n')}
${d.ciudades ? ciudades(d) : voz(d)}
${[identidad, horas, objetivos].map(f => f(d)).join('\n')}
</main>
${cierre(d)}`,
    guiones: '<script src="pagina.js" defer></script>',
  });
}

// Lo que ve el doctor cuando su propuesta venció (lo decide middleware.js, en el servidor).
export const aviso = d => documento({
  titulo: 'Propuesta vencida | Cluster Media',
  descripcion: 'Esta propuesta ya no está vigente.',
  tema: d.tema,
  cuerpo: `
<header class="cabecera" data-campo="uno">${LOGO}</header>
<main class="campo portada aviso" data-campo="uno">
  <h1><span>Esta propuesta venció</span></h1>
  <div class="portada-texto">
    <p class="lema">${esc(`${d.nombre.join(' ')}, su propuesta estuvo vigente hasta el `)}${fecha(d)}. Escríbanos y la retomamos con usted.</p>
    <div class="acciones">
      ${externo(whatsapp(d, 'Mi propuesta venció y quiero retomarla.'), 'Escribir por WhatsApp', 'boton')}
      ${externo(CASOS, 'Ver casos de éxito', 'boton claro')}
    </div>
    <p class="nota">${enlaceCreditos}</p>
  </div>
  <div class="escena">
    <div class="escena-fondo">${img(d.fondo, '')}</div>
    ${img({...d.retrato, alt: ''}, 'class="retrato"')}
  </div>
</main>`,
});

export const creditos = () => documento({
  titulo: 'Créditos de las fotos | Cluster Media',
  descripcion: 'Autores y licencias de las fotos.',
  tema: 'entrada',
  cuerpo: `
<header class="cabecera entrada-cabecera">${LOGO}</header>
<main class="creditos">
  <h1>Créditos de las fotos</h1>
  <ul>
    <li>Retratos: directorio médico del Hospital del Valle</li>${Object.values(CREDITOS).map(([obra, autor, url, [licencia, enlace], cambio]) => `
    <li>${externo(url, esc(obra))}, ${esc(autor)}, ${enlace ? externo(enlace, licencia) : licencia}${cambio ? ` (${cambio})` : ''}</li>`).join('')}
  </ul>
</main>`,
});

// Entrada para el equipo: un acceso a la propuesta de cada doctor.
export function entrada(doctores) {
  return documento({
    titulo: 'Cluster Media',
    descripcion: 'Posicionamiento y crecimiento digital.',
    tema: 'entrada',
    cuerpo: `
<header class="cabecera entrada-cabecera">${LOGO}</header>
<main class="entrada">
  <h1>Posicionamiento y crecimiento digital</h1>
  <div class="puertas">${doctores.map(d => `
    <a class="campo puerta" data-tema="${d.tema}" data-campo="uno" href="${d.pagina}.html">
      <span class="escena-fondo">${img(d.fondo, '')}</span>
      ${img({...d.retrato, alt: ''}, 'class="retrato"')}
      <span class="puerta-texto"><strong>${d.nombre.join(' ')}</strong><span>${d.especialidad}</span></span>
    </a>`).join('')}
  </div>
</main>`,
  });
}
