const quieto = matchMedia('(prefers-reduced-motion: reduce)');

// Entradas: cada pieza aparece una vez; las que llegan juntas se escalonan.
const ojo = new IntersectionObserver(entradas => {
  entradas.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.setProperty('--turno', Math.min(i, 6));
    e.target.classList.add('visto');
    ojo.unobserve(e.target);
  });
}, {rootMargin: '0px 0px -8% 0px'});
document.querySelectorAll('[data-entra], [data-abre], [data-mes]').forEach(el => ojo.observe(el));

// Las fotos se piden una pantalla antes: tapadas por su animación, el navegador no las cargaría a tiempo.
const cerca = new IntersectionObserver(entradas => {
  for (const e of entradas) if (e.isIntersecting) {
    e.target.querySelectorAll('img').forEach(foto => { foto.loading = 'eager'; });
    cerca.unobserve(e.target);
  }
}, {rootMargin: '100% 0px'});
document.querySelectorAll('.campo').forEach(c => cerca.observe(c));

// La cabecera toma el color del campo que tiene debajo.
const cabecera = document.querySelector('.cabecera');
let franja;
const vigilar = () => {
  franja?.disconnect();
  franja = new IntersectionObserver(entradas => {
    for (const e of entradas) if (e.isIntersecting) cabecera.dataset.campo = e.target.dataset.campo;
  }, {rootMargin: `-65px 0px ${66 - innerHeight}px 0px`});
  document.querySelectorAll('.campo').forEach(c => franja.observe(c));
};
vigilar();
addEventListener('resize', vigilar);

// Las fotografías grandes derivan un poco con el desplazamiento.
const derivas = [...document.querySelectorAll('[data-deriva]')];
if (!quieto.matches) {
  let pedido = 0;
  const mover = () => {
    pedido = 0;
    for (const el of derivas) {
      const {top, height} = el.parentElement.getBoundingClientRect();
      if (top > innerHeight || top + height < 0) continue;
      el.style.translate = `0 ${((top + height / 2 - innerHeight / 2) / innerHeight * -5).toFixed(2)}%`;
    }
  };
  addEventListener('scroll', () => { pedido ||= requestAnimationFrame(mover); }, {passive: true});
}

// Preguntas: elegir una cambia la portada del video; si nadie toca, avanzan solas mientras se ven.
const bloque = document.querySelector('[data-preguntas]');
if (bloque) {
  const botones = [...bloque.querySelectorAll('li button')];
  const tomas = [...bloque.querySelectorAll('.toma')];
  const pantalla = bloque.querySelector('.pantalla');
  const pausa = bloque.querySelector('[data-pausa]');
  const avance = bloque.querySelector('.avance i');
  let actual = 0, enMarcha = !quieto.matches, visible = false;

  const mostrar = i => {
    tomas.forEach(t => t.classList.remove('sale'));
    if (i !== actual) tomas[actual].classList.add('sale');
    actual = i;
    tomas.forEach((t, k) => t.classList.toggle('activa', k === i));
    botones.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    avance.style.animation = 'none';
    void avance.offsetWidth; // reinicia la barra
    avance.style.animation = '';
  };
  const marcha = si => {
    enMarcha = si;
    pausa.setAttribute('aria-label', si ? 'Pausar los ejemplos' : 'Reproducir los ejemplos');
    estado();
  };
  const estado = () => bloque.classList.toggle('en-marcha', enMarcha && visible);

  avance.addEventListener('animationend', () => mostrar((actual + 1) % tomas.length));
  pausa.addEventListener('click', () => marcha(!enMarcha));
  botones.forEach((b, i) => b.addEventListener('click', () => {
    marcha(false);
    mostrar(i);
    pantalla.scrollIntoView({block: 'nearest', behavior: quieto.matches ? 'auto' : 'smooth'});
  }));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; estado(); }, {threshold: 0.3}).observe(pantalla);
  marcha(enMarcha);
}

// El mapa pesa: se pide cuando falta una pantalla para llegar.
const mapa = document.querySelector('[data-mapa]');
if (mapa) {
  new IntersectionObserver((entradas, este) => {
    if (!entradas.some(e => e.isIntersecting)) return;
    este.disconnect();
    const hoja = Object.assign(document.createElement('link'), {rel: 'stylesheet', href: 'maplibre/maplibre-gl.css'});
    document.head.append(hoja);
    import('./mapa.js').catch(error => {
      console.warn('El mapa interactivo no cargó; queda la imagen fija.', error);
      mapa.classList.add('sin-mapa');
    });
  }, {rootMargin: '100% 0px'}).observe(mapa);
}
