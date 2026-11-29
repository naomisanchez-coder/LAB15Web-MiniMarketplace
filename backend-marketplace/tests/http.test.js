const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
// Estas solicitudes llegan a Express real. No se sustituyen modelos ni respuestas MySQL.
const app = require('../src/app');
const sequelize = require('../src/config/database');
let server;
let base;
before(async () => {
  server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  await new Promise(resolve => server.close(resolve));
  await sequelize.close();
});

async function request(path, options = {}) {
  const response = await fetch(base + path, options);
  return { response, body: await response.json() };
}

test('raíz devuelve contrato JSON y oculta X-Powered-By', async () => {
  const { response, body } = await request('/');
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('x-powered-by'), null);
  assert.equal(body.success, true);
  assert.equal(typeof body.message, 'string');
  assert.equal(body.data, null);
});

test('ruta inexistente devuelve 404 JSON', async () => {
  const { response, body } = await request('/api/no-existe');
  assert.equal(response.status, 404);
  assert.equal(body.success, false);
});

test('CORS permite origen autorizado con credenciales', async () => {
  const { response } = await request('/', { headers: { Origin: 'http://localhost:3000' } });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:3000');
  assert.equal(response.headers.get('access-control-allow-credentials'), 'true');
});

test('CORS rechaza origen no autorizado sin publicar comodines', async () => {
  const { response, body } = await request('/', { headers: { Origin: 'https://untrusted.example' } });
  assert.equal(response.status, 403);
  assert.equal(response.headers.get('access-control-allow-origin'), null);
  assert.equal(body.success, false);
});

test('preflight permite PUT desde frontend autorizado', async () => {
  const response = await fetch(base + '/api/products/1', {
    method: 'OPTIONS', headers: {
      Origin: 'http://localhost:3000',
      'Access-Control-Request-Method': 'PUT',
      'Access-Control-Request-Headers': 'content-type,authorization'
    }
  });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:3000');
  assert.match(response.headers.get('access-control-allow-methods'), /PUT/);
  assert.match(response.headers.get('access-control-allow-headers'), /authorization/);
});

test('preflight rechaza frontend ajeno', async () => {
  const { response, body } = await request('/api/products/1', {
    method: 'OPTIONS', headers: { Origin: 'https://untrusted.example', 'Access-Control-Request-Method': 'DELETE' }
  });
  assert.equal(response.status, 403);
  assert.equal(body.success, false);
});

for (const id of ['0', '-1', 'abc', '1.5', '2147483648']) {
  test(`GET y DELETE rechazan ID inválido ${id} antes de consultar MySQL`, async () => {
    for (const method of ['GET', 'DELETE']) {
      const { response, body } = await request(`/api/products/${id}`, { method });
      assert.equal(response.status, 400);
      assert.equal(body.success, false);
      assert.match(body.message, /ID/);
    }
  });
}

for (const product of [
  {}, { nombre: '   ', precio: 5 }, { nombre: 'a'.repeat(101), precio: 5 },
  { nombre: 'Prueba', precio: -1 }, { nombre: 'Prueba', precio: 0 },
  { nombre: 'Prueba', precio: 'abc' }, { nombre: 'Prueba', precio: '1.005' },
  { nombre: 'Prueba', precio: 1, descripcion: {} }
]) {
  test(`POST y PUT validan cuerpo ${JSON.stringify(product).slice(0, 70)} antes de MySQL`, async () => {
    for (const [method, path] of [['POST', '/api/products'], ['PUT', '/api/products/1']]) {
      const { response, body } = await request(path, {
        method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(product)
      });
      assert.equal(response.status, 400);
      assert.equal(body.success, false);
      assert.equal(body.data, null);
    }
  });
}

test('JSON malformado produce 400 y conserva contrato de error', async () => {
  const { response, body } = await request('/api/products', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"nombre":'
  });
  assert.equal(response.status, 400);
  assert.equal(body.success, false);
});

test('cuerpo superior a 100 KB se rechaza antes de consultar MySQL', async () => {
  const { response, body } = await request('/api/products', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nombre: 'a'.repeat(110000), precio: 1 })
  });
  assert.equal(response.status, 413);
  assert.equal(body.success, false);
});
