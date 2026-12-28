// Mapa real del noroeste de Honduras, en 2D y con el norte arriba: carreteras, ríos y ruta entre las ciudades donde atiende la doctora.
// Se carga solo cuando la sección se acerca; si falla (sin red o sin WebGL) queda la imagen fija del mismo mapa.
import * as maplibre from './maplibre/maplibre-gl.mjs';

const seccion = document.querySelector('[data-mapa]');
const lienzo = seccion.querySelector('[data-lienzo]');
const botones = [...seccion.querySelectorAll('[data-ciudad]')];
const recorrer = seccion.querySelector('[data-recorrer]');
const quieto = matchMedia('(prefers-reduced-motion: reduce)');

const TINTA = '#111111', AGUA = '#a9d3f0', PAPEL = '#ffffff', RUTA = '#f7d046';
// "tramo" es la fracción de la ruta por carretera en la que se llega a cada ciudad.
const CIUDADES = botones.map(b => ({
  boton: b,
  nombre: b.dataset.ciudad,
  centro: [Number(b.dataset.lon), Number(b.dataset.lat)],
  tramo: Number(b.dataset.tramo),
  lado: b.dataset.lado,
}));
const REGION = [[-88.42, 14.86], [-87.3, 15.86]];

const lineas = (id, clases, color, ancho) => ({
  id, type: 'line', source: 'osm', 'source-layer': 'transportation',
  filter: ['match', ['get', 'class'], clases, true, false],
  layout: {'line-cap': 'round', 'line-join': 'round'},
  paint: {'line-color': color, 'line-width': ['interpolate', ['exponential', 1.5], ['zoom'], ...ancho]},
});

const ESTILO = {
  version: 8,
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: {
    osm: {type: 'vector', url: 'https://tiles.openfreemap.org/planet'},
    ruta: {type: 'geojson', data: 'media/ruta.json', lineMetrics: true},
  },
  layers: [
    {id: 'fondo', type: 'background', paint: {'background-color': '#edf2ea'}},
    {id: 'bosque', type: 'fill', source: 'osm', 'source-layer': 'landcover', filter: ['==', ['get', 'class'], 'wood'], paint: {'fill-color': '#cfe5c6'}},
    {id: 'urbano', type: 'fill', source: 'osm', 'source-layer': 'landuse', filter: ['==', ['get', 'class'], 'residential'], paint: {'fill-color': '#d9dedb'}},
    {id: 'agua', type: 'fill', source: 'osm', 'source-layer': 'water', paint: {'fill-color': AGUA}},
    {id: 'rios', type: 'line', source: 'osm', 'source-layer': 'waterway', filter: ['==', ['get', 'class'], 'river'],
      paint: {'line-color': '#84bde2', 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.8, 13, 3]}},
    {id: 'edificios', type: 'fill', source: 'osm', 'source-layer': 'building', minzoom: 13, paint: {'fill-color': '#dde3e0'}},
    {id: 'departamentos', type: 'line', source: 'osm', 'source-layer': 'boundary', filter: ['all', ['==', ['get', 'admin_level'], 4], ['!=', ['get', 'maritime'], 1]],
      paint: {'line-color': '#8c9a95', 'line-width': 0.8, 'line-dasharray': [4, 3]}},
    {id: 'frontera', type: 'line', source: 'osm', 'source-layer': 'boundary',
      filter: ['all', ['==', ['get', 'admin_level'], 2], ['!=', ['get', 'maritime'], 1]],
      paint: {'line-color': '#55625e', 'line-width': 1.6, 'line-dasharray': [3, 2]}},
    lineas('calles', ['minor', 'service', 'tertiary'], '#b7c3bd', [11, 0.4, 15, 5]),
    lineas('vias-borde', ['secondary', 'primary'], '#9aa8a3', [7, 1, 13, 5.4]),
    lineas('vias', ['secondary', 'primary'], PAPEL, [7, 0.2, 13, 3.8]),
    lineas('troncales-borde', ['trunk', 'motorway'], '#6f7f7a', [6, 1.8, 13, 7.4]),
    lineas('troncales', ['trunk', 'motorway'], PAPEL, [6, 0.6, 13, 5.2]),
    {id: 'ruta-borde', type: 'line', source: 'ruta', layout: {'line-cap': 'round', 'line-join': 'round'},
      paint: {'line-color': TINTA, 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 6.5, 13, 12]}},
    {id: 'ruta', type: 'line', source: 'ruta', layout: {'line-cap': 'round', 'line-join': 'round'},
      paint: {'line-width': ['interpolate', ['linear'], ['zoom'], 7, 3.4, 13, 8], 'line-gradient': degradado(1)}},
    {id: 'nombres-vias', type: 'symbol', source: 'osm', 'source-layer': 'transportation_name', minzoom: 11,
      layout: {'symbol-placement': 'line', 'text-field': ['get', 'name'], 'text-font': ['Noto Sans Regular'], 'text-size': 12, 'text-offset': [0, -1.1]}, // al lado de la vía, no encima de la ruta
      paint: {'text-color': '#3f4b47', 'text-halo-color': PAPEL, 'text-halo-width': 1.4}},
    {id: 'poblados', type: 'symbol', source: 'osm', 'source-layer': 'place',
      filter: ['all', ['match', ['get', 'class'], ['city', 'town', 'village'], true, false],
        ['match', ['get', 'name'], CIUDADES.map(c => c.nombre), false, true]],
      layout: {'text-field': ['get', 'name'], 'text-font': ['Noto Sans Regular'], 'text-size': 13, 'text-padding': 14},
      paint: {'text-color': TINTA, 'text-halo-color': PAPEL, 'text-halo-width': 1.6}},
    {id: 'mar', type: 'symbol', source: 'osm', 'source-layer': 'water_name', filter: ['match', ['get', 'class'], ['sea', 'ocean', 'bay'], true, false],
      layout: {'text-field': ['coalesce', ['get', 'name:es'], ['get', 'name']], 'text-font': ['Noto Sans Italic'], 'text-size': 15, 'text-max-width': 9},
      paint: {'text-color': '#1f5f8a'}},
  ],
};

// Pinta la ruta hasta la fracción "t"; en el resto se ve solo su borde oscuro.
function degradado(t) {
  if (t >= 1) return ['interpolate', ['linear'], ['line-progress'], 0, RUTA, 1, RUTA];
  return ['step', ['line-progress'], RUTA, Math.max(t, 0.0001), 'rgba(247,208,70,0)'];
}

maplibre.setWorkerUrl(new URL('./maplibre/maplibre-gl-worker.mjs', import.meta.url).href);

const angosto = () => lienzo.clientWidth < 600;
const encuadre = () => ({padding: angosto() ? {top: 40, bottom: 30, left: 30, right: 30} : {top: 90, bottom: 60, left: 70, right: 90}});

const mapa = new maplibre.Map({
  container: lienzo,
  style: ESTILO,
  bounds: REGION,
  fitBoundsOptions: encuadre(),
  minZoom: 6.5,
  maxZoom: 15,
  maxPitch: 0, // siempre plano: ni se inclina ni gira
  dragRotate: false,
  scrollZoom: false, // la rueda sigue desplazando la página; para acercar están los botones y el doble clic
  cooperativeGestures: matchMedia('(pointer: coarse)').matches, // y en el teléfono, un dedo también
  attributionControl: {compact: true},
  locale: {
    'CooperativeGesturesHandler.MobileHelpText': 'Use dos dedos para mover el mapa',
    'NavigationControl.ZoomIn': 'Acercar',
    'NavigationControl.ZoomOut': 'Alejar',
    'AttributionControl.ToggleAttribution': 'Créditos del mapa',
    'Map.Title': 'Mapa de las ciudades donde atiende la doctora',
  },
});
mapa.touchZoomRotate.disableRotation();
mapa.keyboard.disableRotation();
mapa.addControl(new maplibre.NavigationControl({showCompass: false}), 'top-right');

for (const c of CIUDADES) {
  const el = document.createElement('div');
  el.className = 'marca-ciudad';
  el.dataset.lado = c.lado;
  el.innerHTML = '<i></i><span></span>';
  el.lastChild.textContent = c.nombre;
  el.setAttribute('aria-hidden', 'true'); // los botones ya nombran cada ciudad
  c.marca = el;
  el.addEventListener('click', () => elegir(c));
  new maplibre.Marker({element: el, anchor: 'center'}).setLngLat(c.centro).addTo(mapa);
}

let turno = 0; // cada orden nueva cancela la anterior
let trazo = 1;
const pausa = ms => new Promise(r => setTimeout(r, ms));

function marcar(ciudad) {
  for (const c of CIUDADES) {
    c.boton.setAttribute('aria-pressed', String(c === ciudad));
    c.marca.classList.toggle('activa', c === ciudad);
  }
}

function trazar(hasta, ms, mio) {
  const desde = trazo, inicio = performance.now();
  const paso = ahora => {
    if (mio !== turno) return;
    const k = Math.min((ahora - inicio) / ms, 1);
    trazo = desde + (hasta - desde) * k;
    mapa.setPaintProperty('ruta', 'line-gradient', degradado(trazo));
    if (k < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}

function volar(c, duration) {
  mapa.flyTo({center: c.centro, zoom: 13, duration, curve: 1.3, essential: false});
}

function region() {
  mapa.fitBounds(REGION, {...encuadre(), duration: quieto.matches ? 0 : 2200});
}

function detener() {
  turno++;
  recorrer.textContent = 'Recorrer las ciudades';
  recorrer.setAttribute('aria-pressed', 'false');
  trazo = 1;
  mapa.setPaintProperty('ruta', 'line-gradient', degradado(1));
}

function elegir(c) {
  detener();
  marcar(c);
  volar(c, 2600);
}

async function recorrido() {
  const mio = ++turno;
  recorrer.textContent = 'Detener el recorrido';
  recorrer.setAttribute('aria-pressed', 'true');
  trazo = 0;
  mapa.setPaintProperty('ruta', 'line-gradient', degradado(0));
  for (const c of CIUDADES) {
    marcar(c);
    volar(c, 3400);
    if (c.tramo > trazo) trazar(c.tramo, 3200, mio);
    await pausa(5000);
    if (mio !== turno) return;
  }
  detener();
  marcar(null);
  region();
}

for (const c of CIUDADES) c.boton.addEventListener('click', () => elegir(c));
recorrer.addEventListener('click', () => {
  if (recorrer.getAttribute('aria-pressed') === 'true') { detener(); mapa.stop(); marcar(null); region(); } else recorrido();
});
// Si la persona toma el mapa, el recorrido se detiene donde está.
mapa.on('movestart', e => { if (e.originalEvent && recorrer.getAttribute('aria-pressed') === 'true') { detener(); marcar(null); } });

mapa.once('idle', () => {
  seccion.classList.add('lista');
  // Los créditos se ven al abrir y luego se pliegan en su botón.
  setTimeout(() => {
    const creditos = lienzo.querySelector('.maplibregl-ctrl-attrib');
    creditos?.classList.remove('maplibregl-compact-show');
    creditos?.removeAttribute('open');
  }, 6000);
  if (quieto.matches || location.hash === '#mapa-fijo') return;
  // El recorrido arranca solo, una vez, cuando el mapa está a la vista.
  new IntersectionObserver((entradas, ojo) => {
    if (!entradas.some(e => e.isIntersecting)) return;
    ojo.disconnect();
    if (turno === 0) recorrido();
  }, {threshold: 0.55}).observe(lienzo);
});
window.mapaDoctora = mapa; // para la foto fija de vistas.mjs
