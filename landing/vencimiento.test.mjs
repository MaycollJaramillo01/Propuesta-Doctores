// `npm test`: qué recibe el doctor antes y después de la fecha.
import assert from 'node:assert/strict';
import {mock, test} from 'node:test';
import middleware, {VENCE, config} from '../middleware.js';

const pedir = (ruta, ahora) => {
  mock.timers.enable({apis: ['Date'], now: Date.parse(ahora)});
  const r = middleware({url: `https://x.test${ruta}`});
  mock.timers.reset();
  return r ? `${r.status} ${new URL(r.headers.get('location')).pathname}` : 'sigue';
};

for (const [pagina, dia] of Object.entries(VENCE)) test(pagina, () => {
  const antes = `${dia}T23:59:00-06:00`, despues = new Date(Date.parse(antes) + 120_000).toISOString();
  assert.ok(config.matcher.includes(`/${pagina}`) && config.matcher.includes(`/${pagina}-vencida`));
  assert.equal(pedir(`/${pagina}`, antes), 'sigue');
  assert.equal(pedir(`/${pagina}-vencida`, antes), `307 /${pagina}`);
  assert.equal(pedir(`/${pagina}`, despues), `307 /${pagina}-vencida`);
  assert.equal(pedir(`/${pagina}/`, despues), `307 /${pagina}-vencida`);
  assert.equal(pedir(`/${pagina}-vencida`, despues), 'sigue');
});
