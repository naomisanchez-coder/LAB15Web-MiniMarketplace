require('dotenv').config({ quiet: true });
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const base = process.env.API_URL || 'http://localhost:3001';
const results = [];
let createdId = null;
let adminToken;
function safe(value) {
  if (Array.isArray(value)) return value.map(safe);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).filter(([key]) => !['token', 'password', 'email'].includes(key)).map(([key, val]) => [key, safe(val)]));
  return value;
}
async function call(method, endpoint, body, expected, token) {
  const response = await fetch(base + endpoint, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(15000)
  });
  const json = await response.json();
  results.push({ method, endpoint, status: response.status, expected, response: safe(json) });
  assert.equal(response.status, expected, `${method} ${endpoint}`);
  return json;
}
(async () => {
  try {
    for (const role of ['ADMIN', 'CUSTOMER']) for (const field of ['EMAIL', 'PASSWORD']) assert.ok(process.env[`SEED_${role}_${field}`], `Falta variable privada SEED_${role}_${field}`);
    await call('GET', '/health', undefined, 200);
    const admin = await call('POST', '/api/auth/login', { email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD }, 200);
    adminToken = admin.data.token;
    assert.equal(admin.data.user.role, 'ADMIN');
    const customer = await call('POST', '/api/auth/login', { email: process.env.SEED_CUSTOMER_EMAIL, password: process.env.SEED_CUSTOMER_PASSWORD }, 200);
    const customerToken = customer.data.token;
    assert.equal(customer.data.user.role, 'CUSTOMER');
    await call('POST', '/api/auth/login', { email: process.env.SEED_CUSTOMER_EMAIL, password: crypto.randomBytes(24).toString('hex') }, 401);
    const password = crypto.randomBytes(24).toString('hex');
    const email = `test-lab15-${Date.now()}@example.invalid`;
    const registered = await call('POST', '/api/auth/register', { nombre: 'Prueba temporal de seguridad', email, password, role: 'ADMIN', RoleId: 999 }, 201);
    assert.equal(registered.data.user.role, 'CUSTOMER', 'El registro público neutraliza elevación de rol');
    await call('POST', '/api/auth/register', { nombre: 'Prueba duplicada', email, password }, 409);
    await call('GET', '/api/auth/me', undefined, 200, customerToken);
    await call('GET', '/api/products', undefined, 401);
    await call('GET', '/api/products', undefined, 200, customerToken);
    const categories = await call('GET', '/api/categories', undefined, 200, customerToken);
    assert.ok(categories.data.length, 'Faltan categorías seed');
    const CategoryId = categories.data[0].id;
    for (const method of ['POST', 'PUT', 'DELETE']) await call(method, method === 'POST' ? '/api/products' : '/api/products/1', method === 'DELETE' ? undefined : { nombre: 'Sin permisos', precio: 1 }, 403, customerToken);
    const product = await call('POST', '/api/products', { nombre: `Prueba temporal CRUD ${Date.now()}`, precio: '199.90', descripcion: 'Registro temporal para integración', CategoryId, ImageUrl: '/products/laptop.svg' }, 201, adminToken);
    createdId = product.data.id;
    const persisted = await call('GET', `/api/products/${createdId}`, undefined, 200, customerToken);
    assert.equal(persisted.data.CategoryId, CategoryId);
    assert.equal(persisted.data.ImageUrl, '/products/laptop.svg');
    await call('PUT', `/api/products/${createdId}`, { nombre: 'Prueba temporal actualizada', precio: '229.90', descripcion: 'Actualización temporal', CategoryId, ImageUrl: '/products/accessory.svg' }, 200, adminToken);
    const updated = await call('GET', `/api/products/${createdId}`, undefined, 200, customerToken);
    assert.equal(Number(updated.data.precio), 229.9);
    assert.equal(updated.data.ImageUrl, '/products/accessory.svg');
    const filtered = await call('GET', `/api/products?categoryId=${CategoryId}`, undefined, 200, customerToken);
    assert.ok(filtered.data.every(item => item.CategoryId === CategoryId));
    for (const precio of [-1, 0, 'abc', '1.001']) await call('POST', '/api/products', { nombre: 'Prueba inválida', precio }, 400, adminToken);
    await call('POST', '/api/products', { nombre: '  ', precio: 1 }, 400, adminToken);
    await call('GET', '/api/products/invalid', undefined, 400, customerToken);
    await call('DELETE', `/api/products/${createdId}`, undefined, 200, adminToken);
    await call('GET', `/api/products/${createdId}`, undefined, 404, customerToken);
    createdId = null;
    console.log(`Pruebas de integración real aprobadas: ${results.length}. Usuario temporal creado para comprobar registro y rol CUSTOMER; no se publica su contraseña.`);
  } catch (error) {
    console.error('Integración no completada:', error.message);
    process.exitCode = 1;
  } finally {
    if (createdId && adminToken) {
      try { await call('DELETE', `/api/products/${createdId}`, undefined, 200, adminToken); }
      catch { console.error(`Producto temporal pendiente de limpiar: ${createdId}`); }
    }
    fs.writeFileSync(process.env.INTEGRATION_REPORT || path.join(__dirname, '../../evidencias/04-Tarea-Final/resultados-integracion-final.json'), JSON.stringify({ completed: !process.exitCode, tests: results }, null, 2));
  }
})();
