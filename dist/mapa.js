// Mapa real del noroeste de Honduras: relieve, carreteras y ruta entre las ciudades donde atiende la doctora.
// Se carga solo cuando la sección se acerca; si falla (sin red o sin WebGL) queda la imagen fija del mismo mapa.
import * as maplibre from './maplibre/maplibre-gl.mjs';

const seccion = document.querySelector('[data-mapa]');
const lienzo = seccion.querySelector('[data-lienzo]');
const botones = [...seccion.querySelectorAll('[data-ciudad]')];
const recorrer = seccion.querySelector('[data-recorrer]');
const quieto = matchMedia('(prefers-reduced-motion: reduce)');

const TINTA = '#0b1f2a', MAR = '#0f3346', PAPEL = '#f9f9f9', RUTA = '#f7d046';
// "tramo" es la fracción de la ruta por carretera en la que se llega a cada ciudad.
const CIUDADES = botones.map(b => ({
  boton: b,
  nombre: b.dataset.ciudad,
  centro: [Number(b.dataset.lon), Number(b.dataset.lat)],
  tramo: Number(b.dataset.tramo),
  lado: b.dataset.lado,
}));
const REGION = [[-88.62, 14.72], [-87.2, 15.98]];

const lineas = (id, clases, color, ancho, opacidad = 1) => ({
  id, type: 'line', source: 'osm', 'source-layer': 'transportation',
  filter: ['match', ['get', 'class'], clases, true, false],
  layout: {'line-cap': 'round', 'line-join': 'round'},
  paint: {'line-color': color, 'line-width': ['interpolate', ['exponential', 1.5], ['zoom'], ...ancho], 'line-opacity': opacidad},
});

const RELIEVE = {
  type: 'raster-dem', encoding: 'terrarium', tileSize: 256, maxzoom: 13,
  tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
  attribution: 'Relieve: <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">Tilezen Joerd</a>',
};

const ESTILO = {
  version: 8,
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: {
    osm: {type: 'vector', url: 'https://tiles.openfreemap.org/planet'},
    relieve: RELIEVE,
    terreno: RELIEVE, // aparte: MapLibre dibuja mejor el sombreado si no comparte fuente con el 3D
    ruta: {type: 'geojson', data: 'media/ruta.json', lineMetrics: true},
  },
  layers: [
    {id: 'fondo', type: 'background', paint: {'background-color': '#24594f'}},
    {id: 'altura', type: 'color-relief', source: 'relieve', paint: {'color-relief-color': ['interpolate', ['linear'], ['elevation'],
      0, '#1f5a50', 60, '#2b6a59', 300, '#4a8566', 800, '#86a578', 1400, '#c3bf8d', 2100, '#eee3bd', 2800, '#ffffff']}},
    {id: 'sombras', type: 'hillshade', source: 'relieve', paint: {
      'hillshade-exaggeration': 0.62, 'hillshade-shadow-color': '#06202a', 'hillshade-highlight-color': '#fff6d8',
      'hillshade-accent-color': '#0b2c33', 'hillshade-illumination-direction': 315}},
    {id: 'urbano', type: 'fill', source: 'osm', 'source-layer': 'landuse', filter: ['==', ['get', 'class'], 'residential'],
      paint: {'fill-color': '#f3ead0', 'fill-opacity': 0.34}},
    {id: 'agua', type: 'fill', source: 'osm', 'source-layer': 'water', paint: {'fill-color': MAR}},
    {id: 'rios', type: 'line', source: 'osm', 'source-layer': 'waterway', filter: ['==', ['get', 'class'], 'river'],
      paint: {'line-color': '#2f7f9a', 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.8, 13, 3]}},
    {id: 'frontera', type: 'line', source: 'osm', 'source-layer': 'boundary',
      filter: ['all', ['==', ['get', 'admin_level'], 2], ['!=', ['get', 'maritime'], 1]],
      paint: {'line-color': PAPEL, 'line-width': 1.4, 'line-dasharray': [3, 2], 'line-opacity': 0.7}},
    lineas('calles', ['minor', 'service', 'tertiary'], PAPEL, [11, 0.3, 15, 3], 0.45),
    lineas('vias', ['secondary', 'primary'], PAPEL, [7, 0.5, 13, 3.4], 0.65),
    lineas('troncales', ['trunk', 'motorway'], PAPEL, [6, 0.9, 13, 5], 0.9),
    {id: 'ruta-borde', type: 'line', source: 'ruta', layout: {'line-cap': 'round', 'line-join': 'round'},
      paint: {'line-color': TINTA, 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 6, 13, 13], 'line-opacity': 0.55}},
    {id: 'ruta', type: 'line', source: 'ruta', layout: {'line-cap': 'round', 'line-join': 'round'},
      paint: {'line-width': ['interpolate', ['linear'], ['zoom'], 7, 3.4, 13, 8], 'line-gradient': degradado(1)}},
    {id: 'poblados', type: 'symbol', source: 'osm', 'source-layer': 'place', minzoom: 8.6,
      filter: ['all', ['match', ['get', 'class'], ['town', 'village'], true, false],
        ['match', ['get', 'name'], CIUDADES.map(c => c.nombre), false, true]],
      layout: {'text-field': ['get', 'name'], 'text-font': ['Noto Sans Regular'], 'text-size': 13, 'text-padding': 14},
      paint: {'text-color': PAPEL, 'text-halo-color': TINTA, 'text-halo-width': 1.4}},
    {id: 'mar', type: 'symbol', source: 'osm', 'source-layer': 'water_name', filter: ['match', ['get', 'class'], ['sea', 'ocean', 'bay'], true, false],
      layout: {'text-field': ['coalesce', ['get', 'name:es'], ['get', 'name']], 'text-font': ['Noto Sans Italic'], 'text-size': 15, 'text-max-width': 9},
      paint: {'text-color': '#a9d3f0', 'text-halo-color': MAR, 'text-halo-width': 1}},
  ],
  terrain: {source: 'terreno', exaggeration: 1.7},
  sky: {'sky-color': '#a9d3f0', 'horizon-color': '#dcebf3', 'fog-color': '#a9c7cf', 'fog-ground-blend': 0.85, 'sky-horizon-blend': 0.6},
};

// Pinta la ruta hasta la fracción "t"; el resto queda insinuado.
function degradado(t) {
  if (t >= 1) return ['interpolate', ['linear'], ['line-progress'], 0, RUTA, 1, RUTA];
  return ['step', ['line-progress'], RUTA, Math.max(t, 0.0001), 'rgba(247,208,70,0.22)'];
}

maplibre.setWorkerUrl(new URL('./maplibre/maplibre-gl-worker.mjs', import.meta.url).href);

const angosto = () => lienzo.clientWidth < 600;
const encuadre = () => ({padding: angosto() ? {top: 40, bottom: 30, left: 30, right: 30} : {top: 90, bottom: 60, left: 70, right: 90}});

const mapa = new maplibre.Map({
  container: lienzo,
  style: ESTILO,
  bounds: REGION,
  fitBoundsOptions: encuadre(),
  pitch: 48,
  bearing: -8,
  minZoom: 6.5,
  maxZoom: 15,
  maxPitch: 70,
  scrollZoom: false, // la rueda sigue desplazando la página; para acercar están los botones y el doble clic
  cooperativeGestures: matchMedia('(pointer: coarse)').matches, // y en el teléfono, un dedo también
  attributionControl: {compact: true},
  locale: {
    'CooperativeGesturesHandler.MobileHelpText': 'Use dos dedos para mover el mapa',
    'NavigationControl.ZoomIn': 'Acercar',
    'NavigationControl.ZoomOut': 'Alejar',
    'NavigationControl.ResetBearing': 'Orientar al norte',
    'AttributionControl.ToggleAttribution': 'Créditos del mapa',
    'Map.Title': 'Mapa de las ciudades donde atiende la doctora',
  },
});
mapa.addControl(new maplibre.NavigationControl({visualizePitch: true}), 'top-right');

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
  mapa.flyTo({center: c.centro, zoom: angosto() ? 11 : 11.6, pitch: 62, bearing: c.lado === 'izquierda' ? -28 : 24, duration, curve: 1.3, essential: false});
}

function region() {
  mapa.fitBounds(REGION, {...encuadre(), pitch: 48, bearing: -8, duration: quieto.matches ? 0 : 2200});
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
