// Último día en que se puede ver cada propuesta (hora de Honduras). Para renovar una: cambiar su fecha,
// correr `npm run build` en landing/ y publicar.
export const VENCE = {
  'alex-cardona': '2027-01-27',
  'yeny-maldonado': '2027-01-27',
};

export const config = {
  matcher: ['/alex-cardona', '/alex-cardona-vencida', '/yeny-maldonado', '/yeny-maldonado-vencida'],
};

// Corre en Vercel antes de entregar cada propuesta: si ya venció, lleva al aviso; si se renovó, saca del aviso.
export default function middleware(peticion) {
  const url = new URL(peticion.url);
  // Vercel también deja pasar la ruta con barra final.
  const pagina = url.pathname.replace(/^\/|\/$/g, '').replace('-vencida', '');
  const vencida = Date.now() > Date.parse(`${VENCE[pagina]}T23:59:59-06:00`);
  const destino = vencida ? `/${pagina}-vencida` : `/${pagina}`;
  if (destino === url.pathname) return; // sigue a la página pedida
  return new Response(null, {status: 307, headers: {location: new URL(destino, url).href, 'cache-control': 'no-store'}});
}
