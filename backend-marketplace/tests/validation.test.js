const {test}=require('node:test');const assert=require('node:assert/strict');const {productData,validId}=require('../src/middlewares/validation');
test('acepta precio decimal y normaliza nombre',()=>assert.deepEqual(productData({nombre:' Laptop ',precio:'199.90'}),{nombre:'Laptop',precio:'199.90',descripcion:null}));
for(const precio of [-1,0,NaN,Infinity,'',null,{},'1.001',100000000,'1e2'])test(`rechaza precio ${String(precio)}`,()=>assert.throws(()=>productData({nombre:'Producto',precio})));
for(const nombre of ['', '   ', 'a'.repeat(101),null,42])test(`rechaza nombre ${String(nombre).slice(0,12)}`,()=>assert.throws(()=>productData({nombre,precio:1})));
test('IDs válidos y límites',()=>{assert.ok(validId('1'));for(const id of ['0','-1','a','1.2','9999999999999999'])assert.equal(validId(id),false);});
